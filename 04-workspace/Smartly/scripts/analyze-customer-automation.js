// Airtable Automation Script: "Analyze Customer" (for Interface Button)
// Updated: 2026-01-21
// Trigger: "When a button is clicked" (Interface button)
// Input Variable: recordId - Customer record ID from trigger (Customers table)
//
// SETUP:
// 1. Create automation with trigger "When a button is clicked"
// 2. Add action "Run a script"
// 3. Add input variable: recordId → Airtable record ID (from Customers table)
// 4. Paste this script
// 5. In Interface, add button → Run automation → Select this automation
//
// This script finds ALL invoices linked to the customer and sends each to Beam AI.

/**********************************************************************
 * CONFIG
 *********************************************************************/
const ENDPOINT =
  'https://api.beamstudio.ai/agent-tasks/da590bf6-b577-432e-b32d-f16906c8bc29/webhook/17b7015d-c769-4d23-b653-280a16588b8d';

/**********************************************************************
 * GET THE CUSTOMER RECORD FROM INPUT
 *********************************************************************/
let { recordId } = input.config();
let customersTable = base.getTable('Customers');
let scriptDataTable = base.getTable('ScriptData');

let customerRec = await customersTable.selectRecordAsync(recordId);

if (!customerRec) {
  throw new Error(`Customer record ${recordId} not found.`);
}

let customerId = customerRec.getCellValueAsString('CUSTOMER_ID');
let customerName = customerRec.getCellValueAsString('FULL_NAME');
console.log(`Processing customer: ${customerName} (${customerId})`);

/**********************************************************************
 * GET ALL INVOICES FOR THIS CUSTOMER
 *********************************************************************/
let allInvoices = await scriptDataTable.selectRecordsAsync({
  fields: [
    'INVOICE_ID', 'TRANSACTION_TYPE', 'SMARTLY_COMPANY_ID', 'CUSTOMER_ID',
    'FULL_NAME', 'AMOUNT', 'AMOUNT_EUR', 'BILLING_PERIOD', 'LINE_DESCRIPTION',
    'MEMO', 'SUBSIDIARY_ID', 'BASE_CURRENCY_ID', 'EXCHANGE_RATE',
    'ACCOUNTING_PERIOD_ID', 'TRANDATE', 'CREATE_DATE', 'STATUS', 'DUE_DATE',
    'DAYS_OVERDUE', 'LAST_PAYMENT_DATE', 'AVG_DAYS_PAYMENT_LATE',
    'last_analyzed_date', 'EMAIL', 'STA_REMINDER_CUSTOMER_CC_EMAIL',
    'STA_REMINDER_CUSTOMER_PRIMARY'
  ]
});

// Filter invoices for this customer
let customerInvoices = allInvoices.records.filter(rec =>
  rec.getCellValueAsString('CUSTOMER_ID') === customerId
);

if (customerInvoices.length === 0) {
  console.log(`No invoices found for customer ${customerName} (${customerId})`);
  output.set('status', 'no_invoices');
  output.set('message', `No invoices found for customer ${customerId}`);
  return;
}

console.log(`Found ${customerInvoices.length} invoices for customer ${customerId}`);

/**********************************************************************
 * PROCESS EACH INVOICE
 *********************************************************************/
let successCount = 0;
let errorCount = 0;

for (let rec of customerInvoices) {
  let invoiceId = rec.getCellValueAsString('INVOICE_ID');

  try {
    // Clear last_analyzed_date
    await scriptDataTable.updateRecordAsync(rec.id, {
      'last_analyzed_date': null
    });

    // Build task payload
    let task = {
      id:                              rec.id,
      INVOICE_ID:                      rec.getCellValueAsString('INVOICE_ID'),
      TRANSACTION_TYPE:                rec.getCellValueAsString('TRANSACTION_TYPE'),
      SMARTLY_COMPANY_ID:              rec.getCellValueAsString('SMARTLY_COMPANY_ID'),
      CUSTOMER_ID:                     rec.getCellValueAsString('CUSTOMER_ID'),
      FULL_NAME:                       rec.getCellValueAsString('FULL_NAME'),
      AMOUNT:                          rec.getCellValue('AMOUNT'),
      AMOUNT_EUR:                      rec.getCellValue('AMOUNT_EUR'),
      BILLING_PERIOD:                  rec.getCellValueAsString('BILLING_PERIOD'),
      LINE_DESCRIPTION:                rec.getCellValueAsString('LINE_DESCRIPTION'),
      MEMO:                            rec.getCellValueAsString('MEMO'),
      SUBSIDIARY_ID:                   rec.getCellValueAsString('SUBSIDIARY_ID'),
      BASE_CURRENCY_ID:                rec.getCellValueAsString('BASE_CURRENCY_ID'),
      EXCHANGE_RATE:                   rec.getCellValue('EXCHANGE_RATE'),
      ACCOUNTING_PERIOD_ID:            rec.getCellValueAsString('ACCOUNTING_PERIOD_ID'),
      TRANDATE:                        rec.getCellValueAsString('TRANDATE'),
      CREATE_DATE:                     rec.getCellValueAsString('CREATE_DATE'),
      STATUS:                          rec.getCellValueAsString('STATUS'),
      DUE_DATE:                        rec.getCellValueAsString('DUE_DATE'),
      DAYS_OVERDUE:                    rec.getCellValue('DAYS_OVERDUE'),
      LAST_PAYMENT_DATE:               rec.getCellValueAsString('LAST_PAYMENT_DATE'),
      AVG_DAYS_PAYMENT_LATE:           rec.getCellValue('AVG_DAYS_PAYMENT_LATE'),
      last_analyzed_date:              null,
      EMAIL:                           rec.getCellValueAsString('EMAIL'),
      STA_REMINDER_CUSTOMER_CC_EMAIL:  rec.getCellValueAsString('STA_REMINDER_CUSTOMER_CC_EMAIL'),
      STA_REMINDER_CUSTOMER_PRIMARY:   rec.getCellValueAsString('STA_REMINDER_CUSTOMER_PRIMARY'),
      createdAt:                       new Date().toISOString(),
    };

    let payload = {
      Purpose: "Analyze the below provided customer record",
      task: task
    };

    // Send to Beam (automations can use regular fetch)
    let resp = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (resp.ok) {
      successCount++;
      console.log(`✓ Sent invoice ${invoiceId}`);
    } else {
      errorCount++;
      console.error(`✗ Failed to send invoice ${invoiceId}: ${resp.status}`);
    }

  } catch (err) {
    errorCount++;
    console.error(`✗ Error processing invoice ${invoiceId}: ${err.message}`);
  }
}

/**********************************************************************
 * OUTPUT SUMMARY
 *********************************************************************/
let summary = `Customer ${customerName} (${customerId}): Sent ${successCount}/${customerInvoices.length} invoices to Beam AI`;
if (errorCount > 0) {
  summary += ` (${errorCount} errors)`;
}
console.log(`✅ ${summary}`);
output.set('status', 'success');
output.set('invoicesSent', successCount);
output.set('invoicesTotal', customerInvoices.length);
output.set('errors', errorCount);
output.set('message', summary);

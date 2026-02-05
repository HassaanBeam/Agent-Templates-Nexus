// Airtable Automation Script: "Generate Customer Email" (for Interface Button)
// Updated: 2026-01-21
// Trigger: "When a button is clicked" (Interface button)
// Input Variable: recordId - Customer record ID from trigger (Customers table)
//
// This script collects ANALYZED invoice data for a customer and sends to Beam AI
// for generating a consolidated email. Only sends required columns (not raw data).
//
// PREREQUISITE: All invoices for the customer should already be analyzed

/**********************************************************************
 * CONFIG - UPDATE THIS WEBHOOK URL FOR THE EMAIL GENERATION AGENT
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

// Customer info for the payload (including record ID for posting back)
let customerData = {
  airtable_record_id:  customerRec.id,  // IMPORTANT: For posting back the generated email
  CUSTOMER_ID:         customerRec.getCellValueAsString('CUSTOMER_ID'),
  FULL_NAME:           customerRec.getCellValueAsString('FULL_NAME'),
  primary_email:       customerRec.getCellValueAsString('primary_email'),
  cc_email:            customerRec.getCellValueAsString('cc_email'),
  customer_insight:    customerRec.getCellValueAsString('customer_insight'),
  risk_level:          customerRec.getCellValueAsString('risk_level'),
  typical_payment_days: customerRec.getCellValue('typical_payment_days'),
};

console.log(`Processing customer: ${customerData.FULL_NAME} (${customerData.CUSTOMER_ID})`);

/**********************************************************************
 * GET ALL INVOICES FOR THIS CUSTOMER (only required columns)
 *********************************************************************/
let allInvoices = await scriptDataTable.selectRecordsAsync({
  fields: [
    'INVOICE_ID',
    'CUSTOMER_ID',
    'FULL_NAME',
    'AMOUNT_EUR',
    'DAYS_OVERDUE',
    'DUE_DATE',
    'STATUS',
    'recommended_action',
    'invoice_comment',
    'EMAIL',
    'STA_REMINDER_CUSTOMER_PRIMARY'
  ]
});

// Filter invoices for this customer
let customerInvoices = allInvoices.records.filter(rec =>
  rec.getCellValueAsString('CUSTOMER_ID') === customerData.CUSTOMER_ID
);

if (customerInvoices.length === 0) {
  console.log(`No invoices found for customer ${customerData.FULL_NAME}`);
  output.set('status', 'no_invoices');
  output.set('message', `No invoices found for customer ${customerData.CUSTOMER_ID}`);
  return;
}

console.log(`Found ${customerInvoices.length} invoices for customer`);

/**********************************************************************
 * BUILD INVOICE SUMMARY (only relevant columns for email generation)
 *********************************************************************/
let invoicesData = [];
let totalAmountEur = 0;
let maxDaysOverdue = 0;
let analyzedCount = 0;

for (let rec of customerInvoices) {
  let recommendedAction = rec.getCellValue('recommended_action');
  let actionName = recommendedAction ? recommendedAction.name : null;
  let commentOnInvoice = rec.getCellValueAsString('invoice_comment');
  let amountEur = rec.getCellValue('AMOUNT_EUR') || 0;
  let daysOverdue = rec.getCellValue('DAYS_OVERDUE') || 0;

  // Track if invoice has been analyzed
  if (actionName || commentOnInvoice) {
    analyzedCount++;
  }

  // Build invoice object with only required fields
  invoicesData.push({
    INVOICE_ID:          rec.getCellValueAsString('INVOICE_ID'),
    AMOUNT_EUR:          amountEur,
    DAYS_OVERDUE:        daysOverdue,
    DUE_DATE:            rec.getCellValueAsString('DUE_DATE'),
    STATUS:              rec.getCellValueAsString('STATUS'),
    recommended_action:  actionName,
    Comment_on_invoice:  commentOnInvoice,
  });

  // Calculate totals
  totalAmountEur += amountEur;
  if (daysOverdue > maxDaysOverdue) {
    maxDaysOverdue = daysOverdue;
  }
}

// Warn if not all invoices are analyzed
if (analyzedCount < customerInvoices.length) {
  console.log(`⚠️ Warning: Only ${analyzedCount}/${customerInvoices.length} invoices have been analyzed`);
}

/**********************************************************************
 * BUILD PAYLOAD FOR BEAM AI
 *********************************************************************/
let payload = {
  Purpose: "Generate consolidated customer email",
  customer: customerData,
  invoices: invoicesData,
  summary: {
    total_amount_eur:   Math.round(totalAmountEur * 100) / 100,
    invoice_count:      customerInvoices.length,
    analyzed_count:     analyzedCount,
    max_days_overdue:   maxDaysOverdue,
  },
  generated_at: new Date().toISOString(),
};

console.log(`Payload summary: ${payload.summary.invoice_count} invoices, €${payload.summary.total_amount_eur} total`);

/**********************************************************************
 * SEND TO BEAM AI
 *********************************************************************/
console.log(`Sending to Beam AI for email generation...`);

let resp = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(payload),
});

if (!resp.ok) {
  let text = await resp.text();
  console.error(`Error: ${text}`);
  throw new Error(`Webhook failed: ${resp.status}`);
}

/**********************************************************************
 * OUTPUT SUMMARY
 *********************************************************************/
console.log(`✅ Sent ${customerData.FULL_NAME} to Beam AI for email generation`);
output.set('status', 'success');
output.set('invoiceCount', customerInvoices.length);
output.set('analyzedCount', analyzedCount);
output.set('totalAmountEur', payload.summary.total_amount_eur);
output.set('message', `Sent ${customerInvoices.length} invoices for email generation`);

// Airtable Automation Script: "Analyze Invoice" (for Interface Button)
// Updated: 2026-01-21
// Trigger: "When a button is clicked" (Interface button)
// Input Variable: recordId - Airtable record ID from trigger
//
// SETUP:
// 1. Create automation with trigger "When a button is clicked"
// 2. Add action "Run a script"
// 3. Add input variable: recordId → Airtable record ID
// 4. Paste this script
// 5. In Interface, add button → Run automation → Select this automation

/**********************************************************************
 * CONFIG
 *********************************************************************/
const ENDPOINT =
  'https://api.beamstudio.ai/agent-tasks/da590bf6-b577-432e-b32d-f16906c8bc29/webhook/17b7015d-c769-4d23-b653-280a16588b8d';

/**********************************************************************
 * GET THE RECORD FROM INPUT
 *********************************************************************/
let { recordId } = input.config();
let table = base.getTable('ScriptData');
let rec = await table.selectRecordAsync(recordId);

if (!rec) {
  throw new Error(`Record ${recordId} not found. Please re-test the trigger.`);
}

console.log(`Processing invoice: ${rec.getCellValueAsString('INVOICE_ID')}`);

/**********************************************************************
 * CLEAR last_analyzed_date (to bypass skip-recent-analysis check)
 *********************************************************************/
await table.updateRecordAsync(recordId, {
  'last_analyzed_date': null
});
console.log(`✓ Cleared last_analyzed_date to force fresh analysis`);

/**********************************************************************
 * BUILD TASK PAYLOAD
 *********************************************************************/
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

/**********************************************************************
 * SEND TO BEAM AI
 *********************************************************************/
let payload = {
  Purpose: "Analyze the below provided customer record",
  task: task
};

console.log(`Sending to Beam AI...`);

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

console.log(`✅ Invoice ${task.INVOICE_ID} sent to Beam AI for analysis!`);
output.set('webhookStatus', 'ok');

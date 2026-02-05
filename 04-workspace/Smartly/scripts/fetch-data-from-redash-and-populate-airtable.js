// Airtable Automation Script: "Fetch data from redash and populate Airtable"
// Updated: 2026-01-21
// Trigger: User clicks "Run Query" button in Airtable interface
// Input Variable: RedashQuery - Full URL to the Redash query CSV endpoint
//
// CHANGE LOG:
// - Added deduplication: checks existing INVOICE_IDs before creating records
// - Only creates invoices that don't already exist in ScriptData table

// Configuration
const API_KEY = "xQCxGsjM84ZqrBCIQ0G6psveynb5M5gvvXMq20PV";

// Get the query URL from the input variable
const inputConfig = input.config();
const REDASH_URL = inputConfig.RedashQuery;

// Validate that we have a query URL
if (!REDASH_URL) {
    throw new Error("No RedashQuery provided. Please ensure the automation passes the query URL.");
}

console.log(`Using Redash Query: ${REDASH_URL}`);

const scriptDataTable = base.getTable('ScriptData');
const customersTable = base.getTable('Customers');

// Fetch CSV
const response = await fetch(REDASH_URL, {
    method: 'GET',
    headers: { 'Authorization': `Key ${API_KEY}` }
});
const csvText = await response.text();

// Parse CSV
function parseCSV(text) {
    const lines = text.trim().split('\n');
    const headers = lines[0].split(',').map(h => h.trim().replace(/"/g, ''));
    const records = [];
    for (let i = 1; i < lines.length; i++) {
        const line = lines[i];
        if (!line.trim()) continue;
        const values = [];
        let current = '', inQuotes = false;
        for (let char of line) {
            if (char === '"') inQuotes = !inQuotes;
            else if (char === ',' && !inQuotes) { values.push(current.trim().replace(/"/g, '')); current = ''; }
            else current += char;
        }
        values.push(current.trim().replace(/"/g, ''));
        const record = {};
        headers.forEach((h, i) => record[h] = values[i] || '');
        records.push(record);
    }
    return records;
}

const parsedRecords = parseCSV(csvText);
console.log(`Parsed ${parsedRecords.length} records from Redash`);

// Step 1: Get existing customers
const existingCustomers = await customersTable.selectRecordsAsync({ fields: ['CUSTOMER_ID'] });
const customerMap = {};
for (const c of existingCustomers.records) {
    customerMap[c.getCellValueAsString('CUSTOMER_ID')] = c.id;
}
console.log(`Found ${existingCustomers.records.length} existing customers`);

// Step 2: Get existing invoice IDs (DEDUPLICATION)
const existingInvoices = await scriptDataTable.selectRecordsAsync({ fields: ['INVOICE_ID'] });
const existingInvoiceIds = new Set();
for (const inv of existingInvoices.records) {
    const invoiceId = inv.getCellValueAsString('INVOICE_ID');
    if (invoiceId) {
        existingInvoiceIds.add(invoiceId);
    }
}
console.log(`Found ${existingInvoiceIds.size} existing invoices in ScriptData`);

// Step 3: Filter out duplicates from parsed records
const newRecords = parsedRecords.filter(row => {
    const invoiceId = row.TRANID || '';
    return invoiceId && !existingInvoiceIds.has(invoiceId);
});
const skippedCount = parsedRecords.length - newRecords.length;
console.log(`Skipping ${skippedCount} duplicate invoices (already exist)`);
console.log(`Will create ${newRecords.length} new invoices`);

// Step 4: Find unique new customers from new records only
const newCustomers = {};
for (const row of newRecords) {
    const custId = row.CUSTOMER_ID;
    if (custId && !customerMap[custId] && !newCustomers[custId]) {
        newCustomers[custId] = {
            'CUSTOMER_ID': custId,
            'FULL_NAME': row.FULL_NAME,
            'typical_payment_days': row.AVG_DAYS_PAYMENT_LATE ? Math.round(parseFloat(row.AVG_DAYS_PAYMENT_LATE)) : null,
            'primary_email': row.STA_REMINDER_CUSTOMER_PRIMARY || '',
            'cc_email': row.STA_REMINDER_CUSTOMER_CC_EMAI || ''
        };
    }
}

// Step 5: Create new customers in batches
const newCustArray = Object.values(newCustomers).map(c => ({ fields: c }));
for (let i = 0; i < newCustArray.length; i += 50) {
    const batch = newCustArray.slice(i, i + 50);
    const created = await customersTable.createRecordsAsync(batch);
    created.forEach((id, idx) => {
        customerMap[batch[idx].fields.CUSTOMER_ID] = id;
    });
}
console.log(`Created ${newCustArray.length} new customers`);

// Step 6: Create ScriptData records with Customer links (only new invoices)
if (newRecords.length === 0) {
    console.log(`✅ No new invoices to create. All ${parsedRecords.length} invoices already exist.`);
} else {
    const airtableRecords = newRecords.map(row => ({
        fields: {
            'INVOICE_ID': row.TRANID || '',
            'TRANSACTION_TYPE': row.TRANSACTION_TYPE || '',
            'SMARTLY_COMPANY_ID': row.SMARTLY_COMPANY_ID || '',
            'CUSTOMER_ID': row.CUSTOMER_ID || '',
            'FULL_NAME': row.FULL_NAME || '',
            'AMOUNT': row.AMOUNT ? parseFloat(row.AMOUNT) : null,
            'AMOUNT_EUR': row.AMOUNT_EUR ? parseFloat(row.AMOUNT_EUR) : null,
            'BILLING_PERIOD': row.BILLING_PERIOD || '',
            'LINE_DESCRIPTION': row.LINE_DESCRIPTION || '',
            'MEMO': row.MEMO || '',
            'SUBSIDIARY_ID': row.SUBSIDIARY_ID || '',
            'BASE_CURRENCY_ID': row.BASE_CURRENCY_ID || '',
            'EXCHANGE_RATE': row.EXCHANGE_RATE ? parseFloat(row.EXCHANGE_RATE) : null,
            'ACCOUNTING_PERIOD_ID': row.ACCOUNTING_PERIOD_ID || '',
            'TRANDATE': row.TRANDATE || null,
            'CREATE_DATE': row.CREATE_DATE || null,
            'STATUS': row.STATUS || '',
            'DUE_DATE': row.DUE_DATE || null,
            'DAYS_OVERDUE': row.DAYS_OVERDUE ? parseInt(row.DAYS_OVERDUE) : null,
            'LAST_PAYMENT_DATE': row.LAST_PAYMENT_DATE || null,
            'AVG_DAYS_PAYMENT_LATE': row.AVG_DAYS_PAYMENT_LATE ? parseFloat(row.AVG_DAYS_PAYMENT_LATE) : null,
            'EMAIL': row.EMAIL || '',
            'STA_REMINDER_CUSTOMER_CC_EMAIL': row.STA_REMINDER_CUSTOMER_CC_EMAI || '',
            'STA_REMINDER_CUSTOMER_PRIMARY': row.STA_REMINDER_CUSTOMER_PRIMARY || '',
            'Customer_Link': customerMap[row.CUSTOMER_ID] ? [{ id: customerMap[row.CUSTOMER_ID] }] : []
        }
    }));

    // Create in batches
    let created = 0;
    const recordsToCreate = [...airtableRecords];
    while (recordsToCreate.length > 0) {
        const batch = recordsToCreate.splice(0, 50);
        await scriptDataTable.createRecordsAsync(batch);
        created += batch.length;
    }
    console.log(`✅ Created ${created} new invoice records (linked to customers)`);
    console.log(`📊 Summary: ${parsedRecords.length} total from Redash → ${skippedCount} skipped (duplicates) → ${created} created`);
}

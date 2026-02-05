// Airtable Automation Script: "Run Query from Webhook"
// Updated: 2026-01-28
// Trigger: When webhook received (from Beam AI)
//
// Expected webhook payload:
// {
//   "Query_Name": "Beam Run2",
//   "Query": "https://bi-redash.smartly.io/api/queries/19642/results.csv"
// }
//
// Input Variables (configure in automation):
// - Query_Name: Map to webhook field "Query_Name"
// - Query: Map to webhook field "Query"
//
// Flow:
// 1. Receive Query_Name and Query URL from webhook inputs
// 2. Create a new record in QueryRuns table with status "Running"
// 3. Execute the Redash query and populate ScriptData table
// 4. Update QueryRuns record with run summary

// Configuration
const API_KEY = "xQCxGsjM84ZqrBCIQ0G6psveynb5M5gvvXMq20PV";

// Get input variables (mapped from webhook fields)
const inputConfig = input.config();
const queryName = inputConfig.Query_Name;
const queryUrl = inputConfig.Query;

// Validate required fields
if (!queryName || !queryUrl) {
    throw new Error(`Missing required fields. Got Query_Name: ${queryName}, Query: ${queryUrl}`);
}

console.log(`Webhook received - Query: ${queryName}`);
console.log(`URL: ${queryUrl}`);

// Get table references
const queryRunsTable = base.getTable('QueryRuns');
const scriptDataTable = base.getTable('ScriptData');
const customersTable = base.getTable('Customers');

// Step 1: Create QueryRun record with "Running" status
const queryRunId = await queryRunsTable.createRecordAsync({
    'Query_Name': queryName,
    'Query': queryUrl,
    'Status': { name: 'Running' },
    'Run_Timestamp': new Date().toISOString()
});
console.log(`Created QueryRun record: ${queryRunId}`);

// Initialize summary stats
let summary = {
    totalFromRedash: 0,
    recordsCreated: 0,
    recordsSkipped: 0,
    customersCreated: 0,
    status: 'Completed',
    message: ''
};

try {
    // Step 2: Fetch CSV from Redash
    console.log('Fetching data from Redash...');
    const response = await fetch(queryUrl, {
        method: 'GET',
        headers: { 'Authorization': `Key ${API_KEY}` }
    });

    if (!response.ok) {
        throw new Error(`Redash API error: ${response.status} ${response.statusText}`);
    }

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
    summary.totalFromRedash = parsedRecords.length;
    console.log(`Parsed ${parsedRecords.length} records from Redash`);

    // Step 3: Get existing customers
    const existingCustomers = await customersTable.selectRecordsAsync({ fields: ['CUSTOMER_ID'] });
    const customerMap = {};
    for (const c of existingCustomers.records) {
        customerMap[c.getCellValueAsString('CUSTOMER_ID')] = c.id;
    }

    // Step 4: Get existing invoice IDs (deduplication)
    const existingInvoices = await scriptDataTable.selectRecordsAsync({ fields: ['INVOICE_ID'] });
    const existingInvoiceIds = new Set();
    for (const inv of existingInvoices.records) {
        const invoiceId = inv.getCellValueAsString('INVOICE_ID');
        if (invoiceId) {
            existingInvoiceIds.add(invoiceId);
        }
    }

    // Step 5: Filter out duplicates
    const newRecords = parsedRecords.filter(row => {
        const invoiceId = row.TRANID || '';
        return invoiceId && !existingInvoiceIds.has(invoiceId);
    });
    summary.recordsSkipped = parsedRecords.length - newRecords.length;

    // Step 6: Find and create new customers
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

    const newCustArray = Object.values(newCustomers).map(c => ({ fields: c }));
    for (let i = 0; i < newCustArray.length; i += 50) {
        const batch = newCustArray.slice(i, i + 50);
        const created = await customersTable.createRecordsAsync(batch);
        created.forEach((id, idx) => {
            customerMap[batch[idx].fields.CUSTOMER_ID] = id;
        });
    }
    summary.customersCreated = newCustArray.length;

    // Step 7: Create ScriptData records
    if (newRecords.length > 0) {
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

        const recordsToCreate = [...airtableRecords];
        while (recordsToCreate.length > 0) {
            const batch = recordsToCreate.splice(0, 50);
            await scriptDataTable.createRecordsAsync(batch);
            summary.recordsCreated += batch.length;
        }
    }

    summary.message = `Successfully processed query "${queryName}". ` +
        `${summary.totalFromRedash} records from Redash → ` +
        `${summary.recordsCreated} created, ${summary.recordsSkipped} skipped (duplicates). ` +
        `${summary.customersCreated} new customers created.`;

} catch (error) {
    summary.status = 'Failed';
    summary.message = `Error: ${error.message}`;
    console.error(`Query run failed: ${error.message}`);
}

// Step 8: Update QueryRuns record with summary
const runSummaryText = `${summary.message}

Run Details:
- Total from Redash: ${summary.totalFromRedash}
- Records Created: ${summary.recordsCreated}
- Records Skipped: ${summary.recordsSkipped}
- Customers Created: ${summary.customersCreated}
- Completed: ${new Date().toISOString()}`;

await queryRunsTable.updateRecordAsync(queryRunId, {
    'Status': { name: summary.status },
    'Run_Summary': runSummaryText,
    'Records_Created': summary.recordsCreated,
    'Records_Skipped': summary.recordsSkipped,
    'Total_From_Redash': summary.totalFromRedash,
    'Customers_Created': summary.customersCreated
});

console.log(`\n✅ ${summary.message}`);
console.log(`QueryRun record updated: ${queryRunId}`);

// Set output for downstream automations if needed
output.set('queryRunId', queryRunId);
output.set('status', summary.status);
output.set('recordsCreated', summary.recordsCreated);
output.set('message', summary.message);

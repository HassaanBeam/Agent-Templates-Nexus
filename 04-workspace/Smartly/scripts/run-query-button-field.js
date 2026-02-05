// Airtable Button Field Script: "Run Query" in QueryRuns table
// Updated: 2026-01-28
// Trigger: Button field click in QueryRuns table grid view
//
// Flow:
// 1. Get the Query URL from the current record
// 2. Update status to "Running"
// 3. Execute the Redash query and populate ScriptData table
// 4. Update the record with run summary
//
// Required QueryRuns table columns:
// - Query_Name (Single line text)
// - Query (URL or Single line text)
// - Status (Single select: Pending, Running, Completed, Failed)
// - Run_Summary (Long text)
// - Records_Created (Number)
// - Records_Skipped (Number)
// - Total_From_Redash (Number)
// - Customers_Created (Number)
// - Run_Timestamp (Date/Time)

// Configuration
const API_KEY = "xQCxGsjM84ZqrBCIQ0G6psveynb5M5gvvXMq20PV";

// Get table references
const queryRunsTable = base.getTable('QueryRuns');
const scriptDataTable = base.getTable('ScriptData');
const customersTable = base.getTable('Customers');

// Get the current record (the row where button was clicked)
const record = await input.recordAsync('Select QueryRun to execute', queryRunsTable);

if (!record) {
    console.log('No record selected');
    throw new Error('No record selected');
}

// Get query details from the record
const queryName = record.getCellValueAsString('Query_Name');
const queryUrl = record.getCellValueAsString('Query');
const queryRunId = record.id;

if (!queryUrl) {
    throw new Error('No Query URL found in this record');
}

console.log(`Running query: ${queryName}`);
console.log(`URL: ${queryUrl}`);

// Update status to "Running"
await queryRunsTable.updateRecordAsync(queryRunId, {
    'Status': { name: 'Running' },
    'Run_Timestamp': new Date().toISOString()
});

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
    // Fetch CSV from Redash
    console.log('Fetching data from Redash...');
    const response = await remoteFetchAsync(queryUrl, {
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

    // Get existing customers
    const existingCustomers = await customersTable.selectRecordsAsync({ fields: ['CUSTOMER_ID'] });
    const customerMap = {};
    for (const c of existingCustomers.records) {
        customerMap[c.getCellValueAsString('CUSTOMER_ID')] = c.id;
    }

    // Get existing invoice IDs (deduplication)
    const existingInvoices = await scriptDataTable.selectRecordsAsync({ fields: ['INVOICE_ID'] });
    const existingInvoiceIds = new Set();
    for (const inv of existingInvoices.records) {
        const invoiceId = inv.getCellValueAsString('INVOICE_ID');
        if (invoiceId) {
            existingInvoiceIds.add(invoiceId);
        }
    }

    // Filter out duplicates
    const newRecords = parsedRecords.filter(row => {
        const invoiceId = row.TRANID || '';
        return invoiceId && !existingInvoiceIds.has(invoiceId);
    });
    summary.recordsSkipped = parsedRecords.length - newRecords.length;

    // Find and create new customers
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

    // Create ScriptData records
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

// Update QueryRuns record with summary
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

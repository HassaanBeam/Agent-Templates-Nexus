# Smartly AR Automation Agent - Architecture & Build Notes

**Last Updated:** 2026-01-28
**Status:** Testing (User Feedback Phase)
**Agent ID:** `da590bf6-b577-432e-b32d-f16906c8bc29`
**Graph ID:** `db183031-726d-4c25-9853-9e7078651159`
**Workspace ID:** `0853f6d5-c912-4a47-8101-c965c282d46f`

---

## Overview

AI agent for automating Accounts Receivable follow-ups. Analyzes overdue invoices, fetches customer communication history from Zendesk, and recommends actions.

**Schedule:** Monday, Wednesday, Friday @ 9 AM UK time

---

## Data Architecture

### Tables (Airtable)

**Base ID:** `appKK7xXcY6FH9FO1`

#### 1. ScriptData (Invoices)
**Table ID:** `tblmfDM8vmVhROnzj`

| Field | Type | Source |
|-------|------|--------|
| INVOICE_ID | text | Redash TRANID column (unique invoice ID) |
| TRANSACTION_TYPE | text | Redash |
| SMARTLY_COMPANY_ID | text | Redash |
| CUSTOMER_ID | text | Redash |
| FULL_NAME | text | Redash |
| AMOUNT | number | Redash |
| AMOUNT_EUR | number | Redash |
| BILLING_PERIOD | text | Redash |
| LINE_DESCRIPTION | text | Redash |
| MEMO | text | Redash |
| SUBSIDIARY_ID | text | Redash |
| BASE_CURRENCY_ID | text | Redash |
| EXCHANGE_RATE | number | Redash |
| ACCOUNTING_PERIOD_ID | text | Redash |
| TRANDATE | date | Redash |
| CREATE_DATE | date | Redash |
| STATUS | text | Redash |
| DUE_DATE | date | Redash |
| DAYS_OVERDUE | number | Redash |
| LAST_PAYMENT_DATE | date | Redash |
| AVG_DAYS_PAYMENT_LATE | number | Redash |
| EMAIL | text | Redash (contact emails, semicolon separated) |
| STA_REMINDER_CUSTOMER_CC_EMAIL | text | Redash |
| STA_REMINDER_CUSTOMER_PRIMARY | text | Redash |
| invoice_comment | text | Agent output - Invoice-specific comments |
| recommended_action | select | Agent output - SKIP / SOFT_REMINDER / FIRM_REMINDER / ESCALATE / NEAR_OVERDUE |
| generated_email | long text | Agent output - Complete email draft (CLI-4266) |
| talking_points | long text | Agent output - Key points for communication |
| last_analyzed_date | date | When this invoice was last analyzed by agent |
| Days_Since_Analysis | formula | Auto-calculated days since analysis (or "Not analyzed yet") |
| Customer_Link | linked record | Links to Customers table |

#### 2. Customers (Unique Customers)
**Table ID:** `tblTtiEcrM41mL0Ig`

| Field | Type | Purpose |
|-------|------|---------|
| CUSTOMER_ID | text (primary) | Unique identifier |
| FULL_NAME | text | Customer name |
| risk_level | select | Low / Medium / High |
| typical_payment_days | number | Average days late |
| customer_insight | text | AI-generated analysis |
| customer_comment | text | Agent output - customer-level comment |
| Customer Email | long text | Generated consolidated email for customer |
| last_analyzed_date | date | When agent last processed |
| next_review_date | date | Skip until this date |
| primary_email | text | Primary contact |
| cc_email | text | CC contact |
| ScriptData | linked records | Reverse link to invoices |
| invoice_count | count | Number of linked invoices |
| total_overdue_eur | rollup | SUM of AMOUNT_EUR |
| max_days_overdue | rollup | MAX of DAYS_OVERDUE |

#### 3. QueryRuns (Query Execution Log)
**Table ID:** `tblFGBy5UxeJqE0gr`

| Field | Type | Purpose |
|-------|------|---------|
| Query_Name | singleLineText | Name/label for the query run |
| Query | multilineText | Redash query URL |
| Created_Time | createdTime | When record was created (auto) |
| Status | singleSelect | Pending / Running / Completed / Failed |
| Run_Summary | multilineText | Detailed summary of the run |
| Records_Created | number | Count of new invoices created |
| Records_Skipped | number | Count of duplicates skipped |
| Total_From_Redash | number | Total records fetched from Redash |
| Customers_Created | number | New customers created during run |
| Run_Timestamp | dateTime | When the query was executed |

**Triggers:**
- Webhook from Beam AI → Creates record + auto-runs query
- Button field in table → Manual re-run of existing query

---

## Data Flow

### Query Execution Flow (Beam Webhook or Manual)

```
┌─────────────────┐      ┌─────────────────┐
│   Beam AI       │      │  QueryRuns      │
│   Webhook       │      │  Button Click   │
└────────┬────────┘      └────────┬────────┘
         │                        │
         └──────────┬─────────────┘
                    ▼
         ┌─────────────────────┐
         │  QueryRuns Table    │  ← Status: "Running"
         │  (Create/Update)    │
         └──────────┬──────────┘
                    │
                    ▼
         ┌─────────────────────┐
         │  Redash Query       │  ← Fetch CSV data
         │  (19642)            │
         └──────────┬──────────┘
                    │
                    ├──► Creates/updates Customers (unique only)
                    │
                    ▼
         ┌─────────────────────┐
         │  ScriptData Table   │  ← Deduplication by INVOICE_ID
         │  (New invoices)     │
         └──────────┬──────────┘
                    │
                    ▼
         ┌─────────────────────┐
         │  QueryRuns Table    │  ← Status: "Completed"
         │  (Update Summary)   │     Run_Summary populated
         └─────────────────────┘
```

### Invoice Analysis Flow (Per-Invoice Processing)

```
┌─────────────────┐
│   ScriptData    │  ← Each invoice = 1 row
│   (Invoices)    │     Linked to Customer record
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Airtable       │  ← Triggers on new row
│  Automation     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   Beam Agent    │  ← 1 task per invoice
│   (per invoice) │
└─────────────────┘
```

---

## Key Design Decisions

### 1. Per-Invoice Processing (Not Batch)
**Problem:** Beam doesn't support looping. If we send 1,390 invoices as one task, it treats it as a single output.

**Solution:** Airtable automation triggers Beam agent separately for EACH row. 1,390 invoices = 1,390 separate Beam tasks.

### 2. Two-Level Analysis
**Client Requirement (Ross, Nov 26):**
> "We contact customers on the customer level, but we want to analyze them on the invoice level because that's where the granular data is."

**Implementation:**
- **Invoice level:** Specific to that invoice (disputed, specific issues)
- **Customer level:** Overall behavior pattern (pays 40 days late, responsive)

### 3. Separate Customers Table
**Why not just columns in ScriptData?**
- Customer with 29 invoices = 29 duplicate "customer insights" (wasteful)
- Customer state persists across agent runs
- Single source of truth for customer-level decisions
- Agent can check "already processed today?" before calling Zendesk

### 4. Linked Records
Each invoice in ScriptData links to its Customer record. This enables:
- Click-through navigation
- Reverse lookup (see all invoices for a customer)
- Rollup fields (sum amounts, count invoices)
- Agent can fetch customer insight without re-analyzing

---

## Agent Logic (Current Flow - v4)

*Updated: 2026-02-05 based on actual Beam graph visualization*

### Entry Points

The agent has three entry branches from the ENTRY node:
1. **Redash Query Run** (left) - Scheduled trigger for batch queries
2. **Customer Record Analysis** (center) - Per-invoice processing flow (main flow)
3. **Generate Customer Email** (right) - Email generation branch

### Full Flow Diagram

**Note:** The three entry branches are CONDITIONAL - only ONE path executes per input based on the trigger type.

```mermaid
flowchart TD
    ENTRY["🔵 ENTRY NODE"]

    %% Three conditional entry branches - only ONE runs per execution
    ENTRY -->|"Redash Query Run"| AQ["Run airtable query for fetching data<br/>📦 Airtable POST"]
    ENTRY -->|"Customer Record Analysis"| EXT["Extract information from received record<br/>🔧 Data Extraction Tool 78.13%"]
    ENTRY -->|"Generate Customer Email"| GEN["Generate new email for customer<br/>🔧 Customer Email Generator 50%"]

    %% Redash branch ends
    AQ --> EXIT1["🔴 EXIT"]

    %% Generate Email branch ends
    GEN --> EXIT2["🔴 EXIT"]

    %% Main Customer Analysis flow
    EXT --> COND1{"Proceed with<br/>Customer Analysis?"}
    COND1 -->|"Skip Recent Analysis"| EXIT3["🔴 EXIT"]
    COND1 -->|"Proceed"| FETCH["Fetch Airtable records for customer<br/>📦 Retrieve Airtable Records"]

    %% Side branch from Fetch: direct customer update
    FETCH -.->|"direct update path"| UPD_SIDE["Update customer status<br/>📦 Update Airtable Record"]
    UPD_SIDE --> EXIT4["🔴 EXIT"]

    %% Main flow continues
    FETCH --> ZEN["Fetch customer communication history from Zendesk<br/>🎫 Search Tickets"]

    ZEN --> COND2{"Process Found<br/>Tickets"}

    %% NO tickets found → Search Slack instead (fallback)
    COND2 -->|"No Tickets Found"| SLACK["Search Slack for invoice info<br/>💬 Fetch Channel Messages"]

    %% Tickets found → Extract and fetch comments
    COND2 -->|"Tickets Found"| CONS["Consolidate extracted ticket IDs<br/>🔧 Ticket ID Consolidator 89.50%"]
    CONS --> COMMENTS["Fetch comments on all tickets<br/>📋 List Ticket Comments"]

    %% BOTH paths converge at Payment Pattern Analyzer
    SLACK --> ANALYZE["Analyze payment patterns<br/>🔧 Payment Pattern Analyzer 85.36%"]
    COMMENTS --> ANALYZE

    ANALYZE --> ACTION["Generate comment on invoice<br/>🔧 Action Classifier 100%"]

    ACTION --> UPD_INV["Update invoice status in Airtable<br/>📦 Update Airtable Record"]

    UPD_INV --> EVAL["Check if customer comment needs change<br/>🔧 Comment Change Evaluator"]

    EVAL --> COND3{"Customer Update<br/>Needed?"}
    COND3 -->|"No customer Update"| EXIT6["🔴 EXIT"]
    COND3 -->|"Customer customer Update"| UPD_CUST["Update customer status<br/>📦 Update Airtable Record"]

    UPD_CUST --> EXIT7["🔴 EXIT"]
```

### Flow Logic Summary

| Branch | Trigger | Purpose |
|--------|---------|---------|
| **Redash Query Run** | Scheduled/manual batch | Fetches invoice data from Redash into Airtable |
| **Customer Record Analysis** | Per-invoice webhook | Main analysis flow for individual invoices |
| **Generate Customer Email** | Email generation request | Creates customer communication |

**Key Decision Points:**
1. **Skip Recent Analysis** - Skips if customer analyzed within 2 days (saves credits)
2. **Process Found Tickets** - If no Zendesk tickets → fallback to Slack search
3. **Customer Update Needed** - Only updates customer record if insights changed

### Tool Accuracy Scores (from Beam - Feb 2026)

| Tool | Accuracy |
|------|----------|
| Data Extraction Tool | 78.13% |
| Ticket ID Consolidator | 89.50% |
| Payment Pattern Analyzer | 85.36% |
| Action Classifier | 100% |
| Customer Email Generator | 50% |

### Key Decision Nodes

#### 1. Invoice Analysis (GPT-based)
**Purpose:** Decide if this invoice needs detailed analysis or can be skipped

**Criteria to SKIP analysis:**
- Customer already analyzed today (`last_analyzed_date` = today)
- Invoice within normal payment window (DAYS_OVERDUE < typical_payment_days + buffer)
- Customer has `next_review_date` in the future

**Criteria to ANALYZE:**
- New customer (no prior analysis)
- Invoice significantly overdue beyond typical pattern
- Customer flagged as high-risk

**Output:** `{needs_analysis: boolean, reasoning: string}`

#### 2. Action Classifier
**Purpose:** Determine the recommended next action for this invoice

**Actions:**
- **Skip** - Within normal range, no action needed
- **Soft Reminder** - First follow-up, friendly tone
- **Firm Reminder** - Multiple follow-ups, direct tone
- **Escalate** - Significant overdue, needs manager attention

#### 3. Comment Change Evaluator
**Purpose:** Avoid updating customer record with same insight

**Logic:**
- Compare new customer analysis vs existing `customer_insight`
- Only update if materially different or new information discovered
- Prevents unnecessary writes and preserves audit trail

---

## Still Needed

### Agent Flow
- [x] Write results back to Airtable (Comment on invoice, Comment on customer) - **DONE** (nodes added)
- [ ] Draft communication generation (future phase)
- [x] Check if customer already analyzed today (avoid duplicate Zendesk calls) - **DONE** (Invoice Analysis node)
- [x] Update Customer record with insights - **DONE** (Comment Change Evaluator → Update node)

### GPT Node Prompts
- [x] Extract Invoice Data prompt - **DONE**
- [x] Invoice Analysis Decision prompt - **DONE**
- [x] Payment Pattern Analyzer prompt - **DONE**
- [x] Action Classifier prompt - **DONE**
- [x] Comment Change Evaluator prompt - **DONE**

*All prompts use consolidated output parameters for easier linking between tools.*

### Airtable
- [x] Rollup fields in Customers - **DONE** (created manually in UI)
  - `invoice_count` (Count of ScriptData)
  - `total_overdue_eur` (Rollup SUM of AMOUNT_EUR)
  - `max_days_overdue` (Rollup MAX of DAYS_OVERDUE)
- [x] Test the combined CSV import + customer creation script - **DONE**
- [x] Airtable automation webhook script - **DONE** (sends each record to Beam)

### Integrations
- [x] Zendesk UI access (for validation) - **NOW AVAILABLE**
- [ ] Test sample cases with real Zendesk data
- [ ] Validate ticket search by CUSTOMER_ID in subject

### Pending
- [ ] Airtable Interface - Client-facing search by Invoice ID / Customer ID to view comments

---

## Scripts

### Airtable: CSV Import + Customer Sync

**Trigger:** User clicks "Run Query" button in Airtable interface after selecting a query from the Queries table.

**Input Variable:** `RedashQuery` - Full URL to the Redash query CSV endpoint (e.g., `https://bi-redash.smartly.io/api/queries/19642/results.csv`)

```javascript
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
console.log(`Parsed ${parsedRecords.length} records`);

// Step 1: Get existing customers
const existingCustomers = await customersTable.selectRecordsAsync({ fields: ['CUSTOMER_ID'] });
const customerMap = {};
for (const c of existingCustomers.records) {
    customerMap[c.getCellValueAsString('CUSTOMER_ID')] = c.id;
}

// Step 2: Find unique new customers from CSV
const newCustomers = {};
for (const row of parsedRecords) {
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

// Step 3: Create new customers in batches
const newCustArray = Object.values(newCustomers).map(c => ({ fields: c }));
for (let i = 0; i < newCustArray.length; i += 50) {
    const batch = newCustArray.slice(i, i + 50);
    const created = await customersTable.createRecordsAsync(batch);
    created.forEach((id, idx) => {
        customerMap[batch[idx].fields.CUSTOMER_ID] = id;
    });
}
console.log(`Created ${newCustArray.length} new customers`);

// Step 4: Create ScriptData records with Customer links
const airtableRecords = parsedRecords.map(row => ({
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
while (airtableRecords.length > 0) {
    const batch = airtableRecords.splice(0, 50);
    await scriptDataTable.createRecordsAsync(batch);
    created += batch.length;
}
console.log(`✅ Created ${created} invoice records (linked to customers)`);
```

### Airtable: Send Record to Beam Webhook (Automation Script)

```javascript
// Airtable Automation Script - Send ScriptData record to Beam AI
// Trigger: When new record is created in ScriptData table
// Input: recordId (Record ID from trigger)

const recordId = input.config().recordId;
const table = base.getTable('ScriptData');
const record = await table.selectRecordAsync(recordId);

if (!record) {
    console.error(`❌ Record not found: ${recordId}`);
    return;
}

const BEAM_WEBHOOK_URL = "YOUR_BEAM_WEBHOOK_URL_HERE"; // Replace with actual webhook

// Build payload with all ScriptData fields
const payload = {
    data: {
        // Record identifier
        airtable_record_id: record.id,

        // Core invoice fields (from Redash)
        INVOICE_ID: record.getCellValueAsString("INVOICE_ID"),
        TRANSACTION_TYPE: record.getCellValueAsString("TRANSACTION_TYPE"),
        SMARTLY_COMPANY_ID: record.getCellValueAsString("SMARTLY_COMPANY_ID"),
        CUSTOMER_ID: record.getCellValueAsString("CUSTOMER_ID"),
        FULL_NAME: record.getCellValueAsString("FULL_NAME"),
        AMOUNT: record.getCellValue("AMOUNT"),
        AMOUNT_EUR: record.getCellValue("AMOUNT_EUR"),
        BILLING_PERIOD: record.getCellValueAsString("BILLING_PERIOD"),
        LINE_DESCRIPTION: record.getCellValueAsString("LINE_DESCRIPTION"),
        MEMO: record.getCellValueAsString("MEMO"),
        SUBSIDIARY_ID: record.getCellValueAsString("SUBSIDIARY_ID"),
        BASE_CURRENCY_ID: record.getCellValueAsString("BASE_CURRENCY_ID"),
        EXCHANGE_RATE: record.getCellValue("EXCHANGE_RATE"),
        ACCOUNTING_PERIOD_ID: record.getCellValueAsString("ACCOUNTING_PERIOD_ID"),
        TRANDATE: record.getCellValueAsString("TRANDATE"),
        CREATE_DATE: record.getCellValueAsString("CREATE_DATE"),
        STATUS: record.getCellValueAsString("STATUS"),
        DUE_DATE: record.getCellValueAsString("DUE_DATE"),
        DAYS_OVERDUE: record.getCellValue("DAYS_OVERDUE"),
        LAST_PAYMENT_DATE: record.getCellValueAsString("LAST_PAYMENT_DATE"),
        AVG_DAYS_PAYMENT_LATE: record.getCellValue("AVG_DAYS_PAYMENT_LATE"),

        // Contact email fields
        EMAIL: record.getCellValueAsString("EMAIL"),
        STA_REMINDER_CUSTOMER_CC_EMAIL: record.getCellValueAsString("STA_REMINDER_CUSTOMER_CC_EMAIL"),
        STA_REMINDER_CUSTOMER_PRIMARY: record.getCellValueAsString("STA_REMINDER_CUSTOMER_PRIMARY"),

        // Customer link - extract linked record ID if exists
        Customer_Link_ID: (() => {
            const linkedRecords = record.getCellValue("Customer_Link");
            return linkedRecords && linkedRecords.length > 0 ? linkedRecords[0].id : null;
        })()
    }
};

// Send to Beam webhook
const response = await fetch(BEAM_WEBHOOK_URL, {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
});

if (response.ok) {
    console.log(`✅ Sent record ${record.id} (${payload.data.INVOICE_ID}) to Beam`);
} else {
    console.error(`❌ Failed to send: ${response.status} ${response.statusText}`);
}
```

### Airtable: Run Query from Webhook (Beam AI Trigger)

**Script file:** `scripts/run-query-webhook-automation.js`

**Trigger:** When webhook received (from Beam AI)

**Input Variables:**
- `Query_Name` - Map to webhook field "Query_Name"
- `Query` - Map to webhook field "Query" (Redash URL)

**Webhook Payload (from Beam):**
```json
{
  "Query_Name": "Beam Run2",
  "Query": "https://bi-redash.smartly.io/api/queries/19642/results.csv"
}
```

**Flow:**
1. Receive Query_Name and Query URL from webhook inputs
2. Create a new record in QueryRuns table with status "Running"
3. Execute the Redash query and populate ScriptData table (with deduplication)
4. Update QueryRuns record with run summary

**Output:** Updates QueryRuns record with:
- Status: Completed/Failed
- Run_Summary: Detailed text summary
- Records_Created, Records_Skipped, Total_From_Redash, Customers_Created

### Airtable: Run Query Button Field (Manual Trigger)

**Script file:** `scripts/run-query-button-field.js`

**Trigger:** Button field click in QueryRuns table grid view

**Flow:**
1. Get the Query URL from the current record
2. Update status to "Running"
3. Execute the Redash query and populate ScriptData table
4. Update the record with run summary

**Usage:** Click the "Run Query" button on any row in QueryRuns table to re-execute that query.

---

## API References

### Redash (Invoice Data)
```
GET https://bi-redash.smartly.io/api/queries/19642/results.csv
Authorization: Key xQCxGsjM84ZqrBCIQ0G6psveynb5M5gvvXMq20PV
```

### Zendesk
- Connected via Beam integration
- Search tickets by CUSTOMER_ID in subject line
- Fetch ticket comments for communication history

### Slack
- Connected via Beam integration (Fetch Channel Messages tool)
- **Fallback source** when no Zendesk tickets found for customer
- Searches for invoice-related communications in Slack channels
- Output feeds into Payment Pattern Analyzer (same as Zendesk path)

---

## Client Requirements Summary

From meeting transcripts:

1. **Analysis level:** Per-invoice (granular, no averaging)
2. **Communication level:** Per-customer (one message per customer)
3. **Decision logic:** Compare current overdue days vs typical payment pattern
4. **Human-in-loop:** Agent drafts, human sends (for POC)
5. **Goal:** "Scale collection efforts without fully automating"
6. **Bonus:** Discover insights they haven't thought of

---

## GPT Custom Tool Prompts (Beam AI)

All tools use consolidated output parameters for easier linking between nodes.

---

### Tool 1: Extract Invoice Data

**Tool Name:** `extract_invoice_data`

**Input Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| invoice_record | Object | Raw invoice record from Airtable webhook containing all invoice fields |

**Prompt:**
```
You are a data extraction assistant for an Accounts Receivable automation system. Your task is to extract and normalize invoice data from an Airtable record.

@invoice_record
{{invoice_record}}
@EndInvoiceRecord

Extract the following fields from the invoice record. If a field is missing or null, use appropriate defaults:

1. **transaction_id** (INVOICE_ID): The unique invoice identifier
2. **customer_id** (CUSTOMER_ID): The customer's unique ID
3. **customer_name** (FULL_NAME): The customer's name
4. **amount_eur** (AMOUNT_EUR): Invoice amount in EUR (number)
5. **days_overdue** (DAYS_OVERDUE): Number of days past due (number, default 0)
6. **due_date** (DUE_DATE): When payment was due
7. **transaction_date** (TRANDATE): When invoice was created
8. **status** (STATUS): Current invoice status
9. **avg_days_payment_late** (AVG_DAYS_PAYMENT_LATE): Historical average days late for this customer (number, default null)
10. **primary_email** (STA_REMINDER_CUSTOMER_PRIMARY): Primary contact email
11. **cc_email** (STA_REMINDER_CUSTOMER_CC_EMAIL): CC email addresses
12. **airtable_record_id**: The Airtable record ID for updates
13. **invoice_memo** (MEMO): Any notes or memo on the invoice
14. **days_since_analysis_raw** (Days_Since_Analysis): The raw value from Airtable - either "Not analyzed yet" or a number representing days since last analysis
15. **skip_recent_analysis**: Boolean - Set to `true` ONLY if days_since_analysis_raw is a number AND that number is 0, 1, or 2. Set to `false` if the value is "Not analyzed yet" OR if the number is greater than 2.

Output each field with its extracted/normalized value. For the consolidated summary, format as:
"Invoice [transaction_id] for [customer_name] (ID: [customer_id]): €[amount_eur] overdue by [days_overdue] days. Due: [due_date]. Status: [status]. Avg late: [avg_days_payment_late] days. Contact: [primary_email]. Last analyzed: [days_since_analysis_raw]. Skip: [skip_recent_analysis]"
```

**Output Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| transaction_id | String | Unique invoice ID (INVOICE_ID) |
| customer_id | String | Customer's unique identifier |
| customer_name | String | Customer's full name |
| amount_eur | Number | Invoice amount in EUR |
| days_overdue | Number | Days past due date |
| due_date | String | Payment due date |
| transaction_date | String | Invoice creation date |
| status | String | Current invoice status |
| avg_days_payment_late | Number | Historical average days late |
| primary_email | String | Primary contact email |
| cc_email | String | CC email addresses |
| airtable_record_id | String | Airtable record ID |
| invoice_memo | String | Notes/memo on the invoice |
| days_since_analysis_raw | String | Raw value: "Not analyzed yet" or number of days |
| **skip_recent_analysis** | Boolean | **True if analyzed within 2 days (for branching)** |
| **invoice_summary** | String | **Consolidated output for linking** |

---

### Tool 2: Invoice Analysis Decision

**Tool Name:** `invoice_analysis_decision`

**Input Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| invoice_data | String | Consolidated invoice summary from Extract Invoice Data tool |
| customer_record | Object | Customer record from Airtable Customers table (nullable) |
| current_date | String | Today's date in YYYY-MM-DD format |

**Prompt:**
```
You are a decision-making assistant for an Accounts Receivable automation system. Determine whether this invoice requires detailed Zendesk analysis or can be skipped.

@invoice_data
{{invoice_data}}
@EndInvoiceData

@customer_record
{{customer_record}}
@EndCustomerRecord

@current_date
{{current_date}}
@EndCurrentDate

## Decision Criteria

**SKIP analysis if ANY of these conditions are true:**
1. Customer was already analyzed today (last_analyzed_date = current_date)
2. Customer has next_review_date in the future (next_review_date > current_date)
3. Invoice is within normal payment window: DAYS_OVERDUE < (typical_payment_days + 10 day buffer)
4. Invoice amount is very small (< €100) AND days_overdue < 60

**ANALYZE if ANY of these conditions are true:**
1. New customer (no customer_record or no customer_insight)
2. Invoice significantly overdue: DAYS_OVERDUE > (typical_payment_days + 15 days)
3. Customer is flagged as high-risk (risk_level = "High")
4. Large invoice amount (> €10,000) regardless of days overdue
5. No typical_payment_days data available (need to establish baseline)

## Output Requirements

Determine:
- **needs_analysis**: true or false
- **reasoning**: Brief explanation of why
- **skip_reason_code**: If skipping, one of: "ALREADY_ANALYZED_TODAY", "FUTURE_REVIEW_DATE", "WITHIN_NORMAL_WINDOW", "SMALL_AMOUNT", or null if analyzing
- **priority_score**: 1-10 (10 = highest priority, for ordering if multiple invoices)

Format decision_summary as:
"Decision: [ANALYZE/SKIP] | Reason: [skip_reason_code or 'Needs Analysis'] | [reasoning] | Priority: [priority_score]/10"
```

**Output Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| needs_analysis | Boolean | Whether to proceed with Zendesk analysis |
| reasoning | String | Explanation for the decision |
| skip_reason_code | String | Code indicating why skipped (nullable) |
| priority_score | Number | Priority ranking 1-10 |
| **decision_summary** | String | **Consolidated output for linking** |

---

### Tool 3: Payment Pattern Analyzer

**Tool Name:** `payment_pattern_analyzer`

**Input Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| invoice_data | String | Consolidated invoice summary from Extract Invoice Data |
| customer_record | Object | Customer record from Airtable (nullable) |
| zendesk_comments | String | Concatenated Zendesk ticket comments/communications |
| ticket_count | Number | Number of Zendesk tickets found for this customer |

**Prompt:**
```
You are an AR analyst assistant. Analyze the customer's communication history from Zendesk to understand their payment behavior and responsiveness.

@invoice_data
{{invoice_data}}
@EndInvoiceData

@customer_record
{{customer_record}}
@EndCustomerRecord

@zendesk_comments
{{zendesk_comments}}
@EndZendeskComments

@ticket_count
{{ticket_count}}
@EndTicketCount

## Analysis Tasks

Analyze the Zendesk communications to determine:

1. **Payment Behavior Summary**: How does this customer typically handle payments?
   - Do they pay on time, slightly late, or significantly late?
   - Do they respond to reminders quickly or require multiple follow-ups?
   - Any patterns in when they pay (end of month, after specific follow-up, etc.)?

2. **Responsiveness Rating**: Rate 1-5
   - 5: Highly responsive (replies within 1-2 days)
   - 4: Responsive (replies within a week)
   - 3: Average (replies but may need follow-up)
   - 2: Slow (requires multiple follow-ups)
   - 1: Unresponsive (rarely replies)

3. **Risk Assessment**: Low / Medium / High
   - Low: Reliable payer, minor delays at most
   - Medium: Occasional issues, but eventually pays
   - High: Frequent issues, disputes, or very late payments

4. **Dispute Detection**: Is there any ongoing dispute?
   - Look for mentions of: dispute, incorrect, wrong, credit note, adjustment, complaint

5. **Key Contact**: Who is the best person to contact?

6. **Communication Sentiment**: Overall tone of past communications

7. **Special Circumstances**: Any noted circumstances (cash flow issues, seasonal business, etc.)

8. **Typical Payment Days**: Based on communications, estimate typical days late

## Output

Provide analysis for each field. For pattern_summary, format as:
"BEHAVIOR: [payment_behavior_summary] | RESPONSIVENESS: [rating]/5 | RISK: [risk_level] | SENTIMENT: [sentiment] | DISPUTE: [Yes/No] | CONTACT: [key_contact] | SPECIAL: [circumstances] | TYPICAL DAYS: [estimated_typical_days] | INSIGHT: [customer_insight]"
```

**Output Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| payment_behavior_summary | String | Summary of payment behavior |
| responsiveness_rating | Number | Rating 1-5 |
| risk_level | String | Low / Medium / High |
| has_active_dispute | Boolean | Whether dispute is ongoing |
| dispute_details | String | Details of any dispute (nullable) |
| key_contact_name | String | Best contact person |
| key_contact_email | String | Contact email |
| communication_sentiment | String | Overall sentiment |
| special_circumstances | String | Any noted circumstances |
| estimated_typical_days | Number | Estimated typical days late |
| customer_insight | String | Overall insight for customer record |
| last_communication_date | String | Date of most recent communication |
| total_communications | Number | Count of communications analyzed |
| **pattern_summary** | String | **Consolidated output for linking** |

---

### Tool 4: Action Classifier

**Tool Name:** `action_classifier`

**Input Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| invoice_summary | String | Consolidated invoice summary from Extract Invoice Data |
| pattern_summary | String | Consolidated pattern analysis from Payment Pattern Analyzer |
| existing_customer_insight | String | Current customer_insight from Customers table (nullable) |
| current_date | String | Today's date in YYYY-MM-DD format |

**Prompt:**
```
You are an AR action recommendation assistant. Based on the invoice details and payment pattern analysis, recommend the appropriate collection action.

@invoice_summary
{{invoice_summary}}
@EndInvoiceSummary

@pattern_summary
{{pattern_summary}}
@EndPatternSummary

@existing_customer_insight
{{existing_customer_insight}}
@EndExistingCustomerInsight

@current_date
{{current_date}}
@EndCurrentDate

## Available Actions

1. **SKIP** - Invoice is within acceptable range, no follow-up needed
2. **SOFT_REMINDER** - Friendly first reminder, polite tone
3. **FIRM_REMINDER** - Direct tone, emphasize urgency
4. **ESCALATE** - Flag for escalation, needs attention
5. **NEAR_OVERDUE** - Invoice NOT YET DUE but approaching due date (friendly heads-up) *(NEW - CLI-4226/4265)*

## Decision Logic

Consider these factors:
- Days overdue vs typical payment pattern (NOTE: DAYS_OVERDUE can be NEGATIVE for not-yet-due invoices)
- Customer responsiveness rating
- Risk level
- Invoice amount
- Any active disputes
- Communication sentiment history

**General Guidelines:**

**For NOT YET DUE invoices (DAYS_OVERDUE is negative or zero):**
- If due within 7 days AND customer typically pays late (typical_days > 10): NEAR_OVERDUE
- If due within 14 days AND high-risk customer: NEAR_OVERDUE
- If due within 14 days AND large amount (> €10,000): NEAR_OVERDUE
- Otherwise: SKIP

**For OVERDUE invoices (DAYS_OVERDUE > 0):**
- If DAYS_OVERDUE < typical_days + 5: SKIP
- If DAYS_OVERDUE is 5-30 days beyond typical: SOFT_REMINDER
- If DAYS_OVERDUE is 30-60 days beyond typical: FIRM_REMINDER
- If DAYS_OVERDUE > 60 days beyond typical: ESCALATE
- If amount > €50,000 and overdue > 30 days: ESCALATE
- If active dispute: SKIP (until resolved)
- High-risk customers: Escalate sooner

## Output Requirements

Generate:
- **recommended_action**: One of the 5 action types (SKIP, SOFT_REMINDER, FIRM_REMINDER, ESCALATE, NEAR_OVERDUE)
- **confidence_score**: 1-10 confidence in recommendation
- **suggested_contact**: Who to contact
- **suggested_tone**: Friendly / Professional / Direct / Formal
- **suggested_follow_up_date**: When to follow up if no response
- **escalation_trigger_days**: Days until auto-escalation
- **requires_human_review**: Flag for complex cases
- **invoice_comment**: Comment to write to "Comment on invoice" field in Airtable
- **talking_points**: Key points to mention in communication (bullet points)
- **generated_email**: Complete, copy-paste ready email draft based on the talking points *(NEW - CLI-4266)*
- **analysis_date**: Today's date in YYYY-MM-DD format (to update Last_Analyzed_Date in Airtable)

For generated_email, create a professional email with:
- Subject line
- Greeting (use customer name)
- Body (based on talking points, appropriate tone)
- Call to action (what you want them to do)
- Closing and signature placeholder

For action_summary, format as:
"ACTION: [action] | CONFIDENCE: [score]/10 | CONTACT: [contact] | TONE: [tone] | FOLLOW-UP: [date] | ESCALATE IN: [days] days | FLAG: [Yes/No] | COMMENT: [invoice_comment] | TALKING POINTS: [talking_points]"
```

**Output Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| recommended_action | String | SKIP / SOFT_REMINDER / FIRM_REMINDER / ESCALATE / NEAR_OVERDUE |
| confidence_score | Number | Confidence 1-10 |
| suggested_contact | String | Who to contact |
| suggested_tone | String | Communication tone |
| suggested_follow_up_date | String | Follow-up date |
| escalation_trigger_days | Number | Days until escalation |
| requires_human_review | Boolean | Flag for review |
| invoice_comment | String | Comment for invoice record |
| talking_points | String | Key points for communication |
| **generated_email** | String | **Complete email draft (NEW - CLI-4266)** |
| **analysis_date** | String | **Current date YYYY-MM-DD (for Last_Analyzed_Date)** |
| **action_summary** | String | **Consolidated output for linking** |

---

### Tool 5: Comment Change Evaluator

**Tool Name:** `comment_change_evaluator`

**Input Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| invoice_summary | String | Consolidated invoice summary from Extract Invoice Data |
| pattern_summary | String | Consolidated pattern analysis from Payment Pattern Analyzer |
| action_summary | String | Consolidated action recommendation from Action Classifier |
| existing_customer_insight | String | Current customer_insight field value (nullable) |
| existing_risk_level | String | Current risk_level value (nullable) |
| existing_typical_days | Number | Current typical_payment_days value (nullable) |
| current_date | String | Today's date in YYYY-MM-DD format |

**Prompt:**
```
You are a change detection assistant for AR automation. Determine whether the customer record should be updated based on new analysis.

@invoice_summary
{{invoice_summary}}
@EndInvoiceSummary

@pattern_summary
{{pattern_summary}}
@EndPatternSummary

@action_summary
{{action_summary}}
@EndActionSummary

@existing_customer_insight
{{existing_customer_insight}}
@EndExistingCustomerInsight

@existing_risk_level
{{existing_risk_level}}
@EndExistingRiskLevel

@existing_typical_days
{{existing_typical_days}}
@EndExistingTypicalDays

@current_date
{{current_date}}
@EndCurrentDate

## Evaluation Criteria

**UPDATE the customer record if ANY of these are true:**

1. **New Customer**: No existing_customer_insight (first analysis)
2. **Risk Level Change**: New risk level differs from existing_risk_level
3. **Significant Insight Change**: New analysis reveals materially different information:
   - New dispute discovered
   - Payment behavior changed significantly
   - New contact information identified
   - Responsiveness changed by 2+ points
4. **Typical Days Update**: New estimated_typical_days differs by >5 days from existing
5. **Time-Based Refresh**: It's been >30 days since last meaningful update

**DO NOT UPDATE if:**
- New insight is essentially the same as existing (just rephrased)
- Only minor variations in wording
- No new actionable information discovered

## Output Requirements

Determine:
- **should_update**: true or false
- **change_type**: "NEW" | "RISK_CHANGE" | "INSIGHT_CHANGE" | "TYPICAL_DAYS_CHANGE" | "REFRESH" | "NO_CHANGE"
- **reasoning**: Brief explanation
- **customer_comment**: New comment for "Comment on customer" field
- **customer_insight_final**: Final customer_insight to write (new or existing)
- **risk_level_final**: Final risk_level to write
- **typical_payment_days_final**: Final typical_payment_days to write
- **fields_to_update**: List of fields that need updating

For evaluation_summary, format as:
"UPDATE: [Yes/No] | TYPE: [change_type] | REASON: [reasoning] | FIELDS: [fields_to_update] | COMMENT: [customer_comment] | RISK: [risk_level_final] | DAYS: [typical_payment_days_final]"
```

**Output Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| should_update | Boolean | Whether to update customer record |
| change_type | String | Type of change detected |
| reasoning | String | Explanation for decision |
| customer_comment | String | Comment for customer record |
| customer_insight_final | String | Final insight to write |
| risk_level_final | String | Final risk level |
| typical_payment_days_final | Number | Final typical days |
| fields_to_update | String | Comma-separated field names |
| **evaluation_summary** | String | **Consolidated output for linking** |

---

## Live Agent Configuration (from Beam API)

*Auto-generated from `getAgentGraph` API call on 2025-12-10*

### Node Configuration Summary

| Node | Tool Function | Model | Purpose |
|------|--------------|-------|---------|
| Extract Invoice Data | `GPTAction_Custom_ExtractInvoiceData_*` | GEMINI_3_PRO | Parse incoming invoice record |
| Invoice Analysis Decision | `GPTAction_Custom_InvoiceAnalysisDecision_*` | GEMINI_3_PRO | Skip/Analyze branch decision |
| Payment Pattern Analyzer | `GPTAction_Custom_PaymentPatternAnalyzer_*` | GEMINI_3_PRO | Analyze Zendesk communications |
| Action Classifier | `GPTAction_Custom_ActionClassifier_BRWc` | GEMINI_3_PRO | Recommend AR action |
| Comment Change Evaluator | `GPTAction_Custom_CommentChangeEvaluator_rqkj` | GEMINI_3_PRO | Customer update decision |
| Update Invoice Status | `AirtableAction_RecordUpdate` | N/A | Write invoice_comment to ScriptData |
| Update Customer Status | `AirtableAction_RecordUpdate` | N/A | Write customer_comment to Customers |

### Key Node IDs

| Node | ID |
|------|-----|
| Action Classifier | `884de91e-6d46-467e-98aa-1d77d89f9c64` |
| Update Invoice Status | `8f95a601-4296-4d60-8f66-5c7a042a7abb` |
| Comment Change Evaluator | `39968a5b-4b0e-46ea-901a-63f516653f4f` |
| Update Customer Status | `70de40ac-2ed7-437e-92a2-e34ddb44e766` |
| End Node (No Update) | `b31c9221-994c-42c4-b8c2-3e217c9b6058` |

### Branching Logic

**Comment Change Evaluator Branches:**
- `should_update = true` → **Update Customer Status** (edge: `e6a94f27-eda3-407e-85bf-7929f1ffa716`)
- `should_update = false` → **End Node** (edge: `b6a437f7-aec5-4794-844e-3c77da1efab8`)

### Airtable Table References

| Table | Table ID | Used By |
|-------|----------|---------|
| ScriptData (Invoices) | `tblmfDM8vmVhROnzj` | Update Invoice Status |
| Customers | `tblTtiEcrM41mL0Ig` | Update Customer Status |
| Base ID | `appKK7xXcY6FH9FO1` | All Airtable nodes |

---

## Execution History

### Task: 226693c1-3296-4052-b4f8-5d0263ae921e

**Date:** 2025-12-10
**Status:** COMPLETED
**Custom ID:** ACC-1395

**Test Case:**
- **Invoice:** INV1300066478
- **Customer:** CUST08827 (Pandora Brazil)
- **Amount:** €884.16
- **Days Overdue:** 800 days

**Results:**

| Step | Output |
|------|--------|
| Zendesk Tickets | 41 tickets retrieved |
| Communication Analysis | Identified bouncing email (oktsv@pandora.net), Basware registration issue |
| Risk Level | High |
| Recommended Action | ESCALATE |
| Invoice Comment | `[ESCALATE] - Invoice is 800 days overdue with high risk due to historical communication breakdown. Customer requires Basware registration to pay. Verify Basware status immediately; if not resolved within 48 hours, requires senior intervention.` |
| Customer Update | `should_update = true` (NEW_CIRCUMSTANCE) |
| Customer Comment | `ESCALATE: Primary email (oktsv) is bouncing; verify secondary contacts (cfabiani, ralves) immediately. Resend invoices manually to resolve Basware transition/delivery dispute.` |

**Key Findings:**
1. Agent successfully identified communication breakdown pattern
2. Correctly flagged as high-risk due to 800 days overdue
3. Identified Basware system requirement for payment processing
4. Updated both invoice and customer records in Airtable

---

## Change Log

| Date | Change | Author |
|------|--------|--------|
| 2026-02-05 | Updated flow diagram to v4 with Mermaid (Slack as fallback when no Zendesk tickets, conditional entry branches, both paths converge at Payment Analyzer) | Claude/Hassaan |
| 2026-01-28 | Added Beam webhook integration for query runs (run-query-webhook-automation.js) | Claude/Hassaan |
| 2026-01-28 | Added manual query run button script (run-query-button-field.js) | Claude/Hassaan |
| 2026-01-28 | Added QueryRuns table schema with Status, Run_Summary, and stats fields | Claude/Hassaan |
| 2026-01-16 | Added skip-recently-analyzed branch to reduce credit consumption | Claude/Hassaan |
| 2026-01-16 | Added Last_Analyzed_Date and Days_Since_Analysis fields to ScriptData | Claude/Hassaan |
| 2026-01-16 | Updated Data Extraction Tool with skip_recent_analysis output | Claude/Hassaan |
| 2026-01-16 | CLI-4266: Added generated_email output to Action Classifier | Claude/Hassaan |
| 2026-01-16 | CLI-4265/4226: Added NEAR_OVERDUE action type for proactive reminders | Claude/Hassaan |
| 2026-01-16 | Updated workflow diagram to match actual Beam agent structure | Claude/Hassaan |
| 2025-12-10 | First successful execution, documented live configuration | Claude/Hassaan |
| 2025-12-10 | All 5 GPT tools completed, Airtable rollups created | Hassaan |
| 2025-11-26 | Initial architecture design, data flow established | Hassaan |

---

## Pending Changes (CLI-4265, CLI-4266, CLI-4226)

### Summary

These three tickets are related and implement proactive invoice management:

| Ticket | Feature | Status |
|--------|---------|--------|
| CLI-4266 | Generate full email drafts from talking points | In Progress |
| CLI-4265 | Add "near overdue" status category | In Progress |
| CLI-4226 | Add proactive reminder action for not-yet-due invoices | In Progress |

### Changes Required

#### 1. Action Classifier Tool (Beam AI)
- [x] Add `NEAR_OVERDUE` action type (documented above)
- [x] Add `generated_email` output field with complete email draft
- [x] **Deploy updated prompt to Beam AI agent** - **DONE**

#### 2. Airtable ScriptData Table
- [x] Add `Generated_Email` field (Long Text) - **DONE**
- [x] Add `NEAR_OVERDUE` option to `Recommended_Action` field - **DONE**
- [x] Add `Last_Analyzed_Date` field (Date) - **DONE**
- [x] Add `Days_Since_Analysis` formula field - **DONE**

#### 3. Update Invoice Airtable Node (Beam AI)
- [x] Map `generated_email` → `Generated_Email` field - **DONE**
- [x] Map `analysis_date` → `Last_Analyzed_Date` field - **DONE**

#### 4. Redash Query (CLI-4265)
- [ ] Update query to include non-overdue invoices (DAYS_OVERDUE <= 0)
- [ ] Or: Create separate query for "near due" invoices (due within 14 days)

---

## Skip Recently-Analyzed Optimization

### Purpose
Reduce credit consumption by skipping invoices that were analyzed within the past 2 days.

### Implementation Status

| Component | Status |
|-----------|--------|
| Airtable: `Last_Analyzed_Date` field | ✅ Done |
| Airtable: `Days_Since_Analysis` formula | ✅ Done |
| Data Extraction Tool: Extract `days_since_analysis_raw` | ✅ Done |
| Data Extraction Tool: Output `skip_recent_analysis` boolean | ✅ Done |
| Beam: Conditional branch after Data Extraction Tool | ✅ Done |
| Action Classifier: Output `analysis_date` | ✅ Done |
| Update Invoice Node: Map `analysis_date` → `Last_Analyzed_Date` | ✅ Done |

### Airtable Formula
```
IF(
  Last_Analyzed_Date,
  IF(
    IS_SAME(Last_Analyzed_Date, TODAY(), 'day'),
    "0",
    DATETIME_DIFF(TODAY(), Last_Analyzed_Date, 'days') & ""
  ),
  "Not analyzed yet"
)
```
*Note: Outputs as text to avoid Airtable's display bug where numeric 0 appears blank.*

### Branch Conditions (Beam AI)

After **Data Extraction Tool**, add two edges:

| Edge Name | Condition | Target |
|-----------|-----------|--------|
| Skip - Recently Analyzed | `skip_recent_analysis = true` | EXIT node |
| Needs Analysis | `skip_recent_analysis = false` | Retrieve Airtable Records (Get Customer) |

### Cost Savings

| Scenario | Without Skip | With Skip |
|----------|-------------|-----------|
| Invoice analyzed today | 29-30 credits | 5 credits |
| Invoice analyzed yesterday | 29-30 credits | 5 credits |
| Invoice analyzed 3+ days ago | 29-30 credits | 29-30 credits |
| Never analyzed | 29-30 credits | 29-30 credits |

**Potential savings: Up to 83% for recently analyzed invoices**

### Implementation Notes

**NEAR_OVERDUE Logic:**
- Triggers for invoices NOT YET DUE (DAYS_OVERDUE ≤ 0)
- Conditions for proactive outreach:
  1. Due within 7 days AND customer typically pays late (avg > 10 days)
  2. Due within 14 days AND high-risk customer
  3. Due within 14 days AND large amount (> €10,000)
- Tone: Friendly, helpful - NOT collection-focused
- Purpose: Improve customer relationships, reduce late payments

**Generated Email Format:**
```
Subject: [Appropriate subject based on action type]

Dear [Customer Name],

[Body based on talking points and appropriate tone]

[Call to action]

Best regards,
[Signature placeholder]
```

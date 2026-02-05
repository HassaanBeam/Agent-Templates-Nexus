# POC Review & Next Steps Meeting Minutes

**Date:** December 22, 2025

**Attendees:**

- Beam AI: Hassaan Ahmed
- Smartly: Ross Cremin, Bernard Mansour

**Links:**

- [Fathom Recording](https://fathom.video/share/Nz8JGNxkkssBx5d4hmgMwMVuqBosmyFg)
- [Airtable Interface](https://airtable.com/appKK7xXcY6FH9FO1/pagcdHG4ljH2emPwa)

---

## Key Takeaways

- **Analysis engine is live** - Using Redash workaround for NetSuite data and 40-ticket limit for Zendesk context to prevent hallucinations
- **User feedback phase starts week of Jan 5** - Internal Smartly sync first, then project review with Beam AI on Jan 14/15
- **Long-term goal:** Direct NetSuite integration via MCP AI plugin (Ross to investigate before year-end)

---

## Discussion Points

### Progress & Architecture

- Project on track - most SOW items completed since Nov 18 kickoff
- Oliver saw the agent demo for the first time and was positive about what's been built - sees real potential in having all the information ready to go and how it will simplify the AR team's workflow
- **NetSuite Integration:**
    - Direct connection remains P1 priority
    - **Current workaround:** Redash queries providing live data (customer info, overdue status)
    - **Future plan:** Ross investigating MCP AI plugin (recommended by Staria) before year-end
- **Zendesk Integration:**
    - Live and providing ticket context
    - 40-ticket limit implemented (by ticket ID, not conversation) to prevent agent analyzing outdated info
    - One ticket ID can contain many email exchanges, so still provides ample context

### Analysis & Interface

- Analysis engine generates insights for each invoice:
    - **Customer Context:** Fetches payment patterns, max overdue days, total overdue amount from Airtable
    - **Invoice-Specific Analysis:** Identifies if invoice exceeds customer's typical payment pattern
    - **Outputs:** Talking points, root cause analysis, and next steps
- **Airtable Interface:** Central dashboard for Smartly users
    - Search by customer, view all invoices, access detailed analysis
    - Direct links: Each invoice has unique URL for easy sharing/referencing

### Enhancements & Feedback

- **Email Generation:**
    - Requirement: Generate full email drafts from talking points (not just bullet points)
    - Status: Quick change (~20 min implementation)
- **Consolidated Customer Comms:**
    - Requirement: Send one email listing ALL overdue invoices for a customer, not separate emails per invoice
    - Status: Hassaan to create customer-level interface
- **Data Prioritization:**
    - Problem: Small, old balances (e.g., from FX differences) distract from collecting large, current invoices
    - Solution: Smartly to conduct internal data cleanup post-year-end to remove legacy items from source data
- **New Status Category:**
    - Requirement: Add status for invoices "close to overdue" or near customer's average late payment days
    - Status: Hassaan to add this category
- **Token Consumption:**
    - ~15 Beam Credits per invoice analysis task (average, may vary based on LLM used)
- **Slack Integration (Future):**
    - Idea: Ping relevant CS owner on Slack with analysis for their customers
    - Status: Technically feasible; requires clear mapping of customers to CS owners

---

## Timeline & Next Steps

### User Feedback Phase

| Milestone | Date | Description |
| --- | --- | --- |
| Hassaan implements enhancements | Dec 23-Jan 3 | Email drafts, consolidated comms, near-overdue status |
| Ross sends Redash query | Before Jan 5 | Query for last month's invoices for test run |
| Internal Smartly sync | Week of Jan 5 | Bernard to schedule with Oliver, Sophia, Adros |
| Project review with Beam AI | Jan 14-15 | Ross to schedule with Hassaan |

### Enhancements Before Jan 5

| Enhancement | Description |
| --- | --- |
| Full email drafts | Generate complete email copy from talking points |
| Consolidated comms interface | Customer-level view showing all overdue invoices |
| "Near overdue" status | New category for invoices approaching due date |
| Skip/defer branch | Add defer-until date functionality |
| Invoice search | Add search capability in interface |

---

## Action Points

| Action | Owner | Due Date |
| --- | --- | --- |
| Implement enhancements (email drafts, consolidated comms, near-overdue status) | Hassaan | Before Jan 5 |
| Prepare user guide and share Airtable access via Slack | Hassaan | Before Jan 5 |
| Investigate NetSuite MCP AI plugin | Ross | Before year-end |
| Send Redash query (last month) for test run | Ross | Before Jan 5 |
| Schedule internal Smartly sync (week of Jan 5) with Oliver, Sophia, Adros | Bernard | Before Jan 5 |
| Schedule project review with Hassaan for Jan 14-15 | Ross | Before Jan 5 |
| Share meeting notes/recording via Slack | Hassaan | Dec 22 |
| Investigate direct NetSuite API endpoints | Hassaan | January |

---

## Holiday Schedule

- **Hassaan:** Out until January 1st
- **Smartly:** Reduced availability expected during Christmas/New Year period
- **Next touchpoint:** Week of Jan 5 (internal Smartly sync) → Jan 14-15 (project review with Beam)

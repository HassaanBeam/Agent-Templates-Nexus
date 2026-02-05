# POC Progress Review Meeting Minutes

**Date:** December 15, 2025

**Attendees:**

- Beam AI: Hassaan Ahmed, Ignacio Joaristi
- Smartly: Ross Cremin, Bernard Mansour

**Links:**

- 📺 [Fathom Recording](https://fathom.video/share/4NQzfcSBodyb3LqP971ouikjPYCkJRYz)
- 📊 [Airtable Interface](https://airtable.com/appKK7xXcY6FH9FO1/pagcdHG4ljH2emPwa)

---

## Discussion Points

### Agent Demo & Workflow

- 🔍 **Full agent walkthrough demonstrated** - Agent processes invoices from Redash query, enriches with customer data and Zendesk conversations, generates actionable insights
- ✅ **7-8 step workflow confirmed working:**
    1. Extract invoice data from Redash query
    2. Fetch customer data (total due, max days late, primary email)
    3. Fetch Zendesk tickets for customer's primary email
    4. Consolidate all conversations within those tickets
    5. Analyze patterns, disputes, and sentiment
    6. Generate invoice comment + recommended action
    7. Update Airtable records
    8. Update master customer comment if needed

### Output & Analysis Quality

- 💡 **Invoice-level outputs include:** Comment (e.g., "194 days late, PO mismatch"), Recommended Action (skip/soft reminder/escalate), Talking Points for communication
- 🔍 **Pattern analysis working well** - Detecting payment timing patterns, disputes, PO mismatches, currency discrepancies
- ✅ **Web UI created** - Portal (Airtable interface) to view all analysis for a given customer ID

### Data Source Decisions

- ⚠️ **Zendesk scope refined:** Limited to 50 most recent tickets per customer (was fetching 77+ tickets dating back to 2020)
    - Rationale: Improves performance, focuses on relevant recent context
    - Each ticket can have multiple conversations, so 50 tickets ≈ 500+ messages
- 🚧 **NetSuite integration blocked:** Using Redash query as temporary workaround
    - Ross mentioned NetSuite's new AI MCP add-on - team to explore as potential long-term solution
- ❌ **Slack excluded from scope:** Zendesk is primary official communication channel; Slack API has limitations on fetching older data

### Technical Refinements Discussed

- 💡 **New action category needed:** "Proactive/friendly reminder" for invoices not yet due
- ⚠️ **Multi-email handling:** Need to prioritize human-like email addresses over generic ones (e.g., `accounts@`) to prevent data overlap between customers
- 🔧 **Ticket search logic:** Uses customer's primary email to find all related conversations, regardless of who initiated the thread

### Timeline & Next Steps

- 📅 **POC handoff target:** Early January for user testing (marks 6-week halfway point)
- 🔄 **Hassaan OOO:** Week of Dec 23-27; holiday season acknowledged for Smartly team
- ✅ **This week focus:** Run analysis on ~500 invoices to validate model and identify edge cases
- 📺 **Loom video requested:** Demo explainer for Oliver to review async

---

## POC Progress: Achievement vs Scope

**Overall Progress: 75% Complete** | 5/5 AI Tools Built | 2/3 Integrations Active | 1,390 Invoices in System

| Scope Item | Status | Details |
| --- | --- | --- |
| **NetSuite Integration** | ⚠️ Partial | Using Redash query (#19642) as interim solution. Direct API pending docs from Ross. |
| **Zendesk Integration** | ✅ Complete | Full read access working. 77 tickets fetched for Boots test. Write capability ready. |
| **AI Decision Engine** | ✅ Complete | 5 GPT tools built: Extract Data, Analysis Decision, Payment Pattern Analyzer, Action Classifier, Comment Evaluator |
| **Intent & Sentiment Analysis** | ✅ Complete | Detects disputes, bounced emails, system issues. Responsiveness rating (1-5). |
| **Communication Drafting** | ⚠️ Partial | Generating comments on invoices/customers. Invoice attachments not yet implemented. |
| **Escalation Logic** | ✅ Complete | Multi-tier: NO_ACTION → SOFT_REMINDER → STANDARD_REMINDER → FIRM_REMINDER → ESCALATE_INTERNAL → ESCALATE_EXTERNAL |
| **Human-in-the-Loop** | ✅ Complete | Comments generated as notes for human review. No auto-send. |
| **Continuous Feedback Loop** | ✅ Complete | Agent scheduled Mon/Wed/Fri @ 9am UK. Smart skip logic prevents redundant analysis. |
| **Audit Trail** | ⚠️ Partial | Currently logging in Airtable. Zendesk logging possible but need clarity on which ticket. |
| **Slack Integration** | ⚠️ Ready | Built and tested. Awaiting guidance on where to use in workflow. |
| **Platform Access & Training** | ○ Pending | To be completed at time of delivery. |

---

## Deliverables: Next Week (Dec 16-20)

### This Week's Deliverables

| Deliverable | Target Date | Description |
| --- | --- | --- |
| Zendesk 50-ticket limit | Dec 16 | Optimize performance by limiting to latest 50 tickets per customer |
| Token cost analysis | Dec 18 | Run ~100 invoices and share average token costs with Ross |
| Proactive reminder action | Dec 18 | Add new action category for invoices not yet due |
| Loom explainer video | Dec 18 | Demo walkthrough for Oliver to review async |
| 500-invoice analysis run | Dec 20 | Full validation across invoice dataset to identify edge cases |
| Redash query submission UI | Jan 10 | Interface for Ross to submit new query data |

### Pre-Christmas Scope (Dec 20)

- Agent running on all 1,390 invoices with validated output
- Web UI ready for Smartly team testing
- Edge cases documented and handled
- Loom video shared with Oliver

### January Deliverables

- NetSuite MCP integration exploration
    - Ross is evaluating MCP connection for netsuite, and Hassaan to see if it works for Beam. Otherwise we can either use the redash query via some interface where ross can just provide the query and those invoice would be udpated.
- Platform access and training for AR/finance team
- POC handoff for user testing (6-week milestone)

---

## Action Points

| Action | Owner | Due Date |
| --- | --- | --- |
| Limit Zendesk fetch to latest 50 tickets | Hassaan | Dec 16 |
| Run ~100 invoice batch and share avg token costs | Hassaan | Dec 18 |
| Add "proactive/friendly reminder" action category | Hassaan | Dec 18 |
| Explore NetSuite MCP integration; update Ross | Ross | Dec 20 |
| Build Redash query submission UI | Hassaan | Jan 10 |
| Run analysis on ~500 invoices | Hassaan | Dec 20 |
| Create Loom explainer video for Oliver | Hassaan | Dec 18 |
| Schedule early-Jan check-in for 6-week milestone | Hassaan/Ross | Dec 20 |

### Immediate Next Steps (This Week)

1. **Hassaan:** Complete 500-invoice analysis run to validate model
2. **Hassaan:** Record Loom demo for Oliver's async review
3. **Hassaan:** Confirm Monday availability for follow-up call
4. **Ross:** Test web UI when available; provide feedback

### Next Meeting Agenda (Monday, Dec 16)

- Review 500-invoice analysis results
- Discuss edge cases discovered
- Finalize scope for pre-Christmas delivery

### Project Timeline

- **POC Duration:** 12 weeks total (6-week mark approaching)
- **Phase 1 Focus:** Invoice analysis + recommended actions
- **January Goal:** Agent handoff for user testing

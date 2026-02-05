# Meeting Minutes: Smartly — POC Progress Review

**Date:** January 16, 2026
**Attendees:** Hassaan Ahmed (Beam AI), Ross Cremin (Smartly.io)
**Recording:** https://fathom.video/calls/533353968

---

## Discussion Points

- **Workflow change from auto-analysis to on-demand:** The current workflow auto-analyzes all invoices whenever they're synced to the Airtable database via the script. This consumes tokens on data that may not be actioned. New approach: customer-level "Analyze Customer" button triggers analysis only when needed (~5-7 min processing), generating one consolidated email per customer.

- **Skip Recent Analysis feature:** Skips re-analyzing invoices processed within the last 2 days. Reduces token cost from 25-30 to 3 per skipped invoice. Investigating 0-token Airtable script alternative.

- **New capabilities deployed:** Invoice-level emails now available. New "Nearly Overdue" status for invoices due within T-7 days (configurable). Action point logic: Skip → Soft Reminder → Firm Reminder → Escalate.

- **NetSuite integration via Redash confirmed:** Direct agent connection failed due to large data volume and hallucinations. Redash query method is the viable solution.

- **Feedback mechanism needed:** Adding Airtable field for invoice-level feedback, critical for refining LLM agent accuracy.

---

## Action Items

### Internal Team
- Hassaan to deploy on-demand customer analysis workflow with consolidated email (by Wed, Jan 21)
- Hassaan to implement 0-token skip-recent-analysis via Airtable script (by Wed, Jan 21)
- Hassaan to create user guide and Loom walkthrough (by Wed, Jan 21)
- Hassaan to set up Airtable access for Ross and Bernard (by Wed, Jan 21)
- Hassaan to add invoice-level feedback field in Airtable (by Wed, Jan 21)
- Hassaan to forward Sophia's Jan 8 feedback to Bernard

### Client Actions
- Ross/Bernard to schedule 2h internal deep-dive with team
- Ross/Bernard to review current analysis results before next call

---

## Decisions Made

- On-demand workflow approved — customer-level button trigger replaces automatic analysis on invoice sync
- Redash confirmed for NetSuite integration (replacing direct agent approach)
- 2-day window for skip-recent-analysis feature
- T-7 window for "Nearly Overdue" status (configurable)

---

## Next Meeting

Late next week (to be scheduled) — Review updates, discuss production testing plan, gather initial feedback

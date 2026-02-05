# Smartly AI Agent Integration Meeting Minutes

**Date:** November 26, 2025
**Duration:** 43 minutes
**Recording:** [View Recording](https://fathom.video/share/mkQy4wVKCBx5CCztekycuykpzszEzsxh)

## Attendees
- **Hassaan Ahmed** (Beam AI)
- **Ross Cremin** (Smartly)
- **Zsófia Borbála Szucsné Oláh** (Smartly)
- **Oliver Huston** (Smartly)
- **Tarun** (Smartly)
- **Lance** (Smartly)

---

## Executive Summary

The meeting reviewed progress on action items from the previous week. Key accomplishments include completing the Airtable integration with 1,390 rows of invoice data, configuring the agent to run every 48 hours (Mon/Wed/Fri), and establishing automation where each row triggers a separate Beam task. The team discussed the need for Zendesk UI access for testing, defined project milestones with timelines, and addressed the ongoing NetSuite 400 error issue.

---

## Action Items Status (From Nov 19)

| # | Action Item | Owner | Status |
|---|-------------|-------|--------|
| 1 | Share Beam webhook URL with Ross for Redash integration | Hassaan | **Completed** |
| 2 | Send November overdue CSV file and Redash query to Hassaan | Ross | **Completed** |
| 3 | Create beam.smartly.io account for proper integration | Ross | **Completed** (using Ross's account) |
| 4 | Request additional Zendesk seat and invite Beam agent | Zsófia | **Completed** |
| 5 | Send Zendesk API key with HTTP header authentication details | Ross | **Completed** |
| 6 | Create Airtable base for Beam logging | Hassaan | **Completed** (1,390 rows populated) |

---

## New Action Items

| # | Action Item | Owner | Status | Timeline |
|---|-------------|-------|--------|----------|
| 1 | Confirm Zendesk plan supports Support Drop Note; update Ross/Zsófia | Hassaan | Pending | ASAP |
| 2 | Get security approval for Hassaan Zendesk access; send URL/creds | Zsófia/Ross | Pending | ASAP |
| 3 | Send 5-10 sample cases (customer/invoice IDs) covering different scenarios | Ross | Pending | By Nov 29 |
| 4 | Share meeting minutes + aligned timelines with team | Hassaan | Pending | By Nov 27 |
| 5 | Send NetSuite custom integration API docs to Hassaan | Ross | Pending | By Nov 27 |
| 6 | Debug NetSuite 400 error using API docs | Hassaan | Pending | By Nov 28 |

---

## Key Discussion Points

### 1. Agent Architecture Updates

**Schedule Configuration:**
- Agent now runs every 48 hours (Monday, Wednesday, Friday)
- Start time: 9:00 AM British time
- Configurable based on requirements

**Data Flow Pipeline:**
```
Redash Query → Airtable (1,390 rows) → Beam Agent (per-row tasks)
```

**Key Achievement:** Solved the blocker from last week - each row in Airtable now triggers as a separate task on Beam, enabling granular per-invoice analysis.

### 2. Data Analysis Strategy

**Agreed Approach:**
- **Analysis Level:** Invoice level (granular data, accurate due dates)
- **Communication Level:** Customer level (one communication per customer)
- **Reason:** Averaging invoices would skew data (e.g., customer with €100K non-overdue + €10K overdue)

**New Airtable Fields to Add:**
- `Comment on Invoice` - Invoice-specific insights
- `Comment on Customer` - Customer-level insights (same across all invoices for that customer)

### 3. Zendesk Integration Requirements

**Access Request:**
- Hassaan needs Zendesk UI/platform access for testing
- Options: beam@smartly account OR staff member upgrade for Hassaan
- Requires security team approval

**Zendesk Capabilities Confirmed:**
- Create notes on customer/invoice
- Create tasks
- Post updates
- Read internal notes (contains remittance details, payment advice info)

**Key Insight from Zsófia:** Internal notes in Zendesk contain important information like payment advice details that the agent should read.

### 4. Project Milestones Defined

| Milestone | Description | Timeline |
|-----------|-------------|----------|
| **Initial Agent Working** | Demo entire agent with Zendesk integration, notes generation, insights extraction | T+10 days from Zendesk access |
| **Feedback Implementation** | Implement changes based on team feedback | T+4 days |
| **Add Branch for Evaluated Invoices** | Skip previously evaluated invoices/customers | T+5 days |
| **Post Back Data** | Write notes to Zendesk (if API allows) | TBD |
| **Evaluation Run** | Run 500 test cases to validate accuracy | After initial milestones |

**Note:** Timelines are sequential (each from completion of previous milestone)

### 5. NetSuite Integration Issue

**Problem:** Ross getting 400 error when testing NetSuite custom integration
- Authentication details (ClientID, ClientSecret, Token) appear correct
- Partial payments query still unresolved

**Resolution Path:**
1. Ross to share NetSuite API documentation with Hassaan
2. Hassaan to debug with dev team by Nov 28
3. Fallback: Wait for NetSuite partner specialist

### 6. Future Enhancements Discussed

**Team Assignment Logic (Zsófia's suggestion):**
- Agent suggests best person to handle customer based on who resolved previous cases
- Useful for workload distribution

**Data Quality Alerts:**
- Agent flags invoices that repeatedly appear but are already settled
- Indicates data not updated in source system

---

## Technical Details

### Airtable Structure
- **Row Count:** 1,390 invoices
- **Unique Identifier:** Transaction ID
- **Automation:** Each new row triggers Beam task

### Sample Case Requirements
Ross to provide 5-10 sample customers covering:
- Mid-range accounts (routine processing)
- Large accounts (high-risk, manual attention)
- Various overdue durations
- Different communication scenarios

### Zendesk Data Points to Extract
- Communication history per customer
- Invoice-specific notes (disputes, resolutions)
- Internal notes (remittance details, payment advice)
- Tags for query types

---

## Decisions Made

1. **Analysis granularity:** Invoice-level analysis, customer-level communication
2. **Airtable over Google Sheets:** Confirmed (better for per-invoice tracking)
3. **Testing subset:** Use 5-10 sample cases for initial development
4. **Zendesk access:** Security approval to be obtained for beam@smartly or staff access
5. **December timeline:** Team acknowledged December rush may affect timelines

---

## Concerns & Considerations

- **December Availability:** Team members may be covering for colleagues during Christmas period
- **Security Approval:** Zendesk access requires security team sign-off
- **Post-back Method:** Still TBD - options include Airtable, Zendesk notes, or email
- **End Goal Definition:** Team needs to align on what final output looks like

---

## Next Steps

1. **Immediate (This Week):**
   - Obtain Zendesk access for Hassaan
   - Ross to provide 5-10 sample cases
   - Ross to share NetSuite API docs
   - Schedule T+10 demo call once Zendesk access confirmed

2. **Short-term (Next 2 Weeks):**
   - Demo initial agent with note generation
   - Implement feedback from demo
   - Add logic for skipping evaluated invoices

3. **Medium-term:**
   - Post-back data implementation
   - Evaluation runs (500 cases)
   - Team assignment logic exploration

---

## Follow-up Meeting

**Date:** TBD (T+10 days from Zendesk access)
**Purpose:** Demo initial agent working, review generated notes/insights
**Prerequisite:** Zendesk platform access granted to Hassaan

---

## Notes

- Good progress made - all Nov 19 action items completed
- Agent architecture blocker (per-row processing) has been solved
- Team alignment on invoice-level analysis is key decision
- December timelines may need flexibility due to holiday period
- Oliver expressed excitement about potential of the solution

*Prepared by: Hassaan Ahmed (Beam AI)*
*Date: November 26, 2025*

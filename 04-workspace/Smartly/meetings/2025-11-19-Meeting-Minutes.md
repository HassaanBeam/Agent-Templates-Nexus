# Smartly AI Agent Integration Meeting Minutes

**Date:** November 19, 2025
**Duration:** 39 minutes
**Recording:** [View Recording](https://fathom.video/share/seuoYWzvy4yuh4s_YRW4yrX3YmTwCnYW)

## Attendees
- **Hassaan Ahmed** (Beam AI)
- **Ross Cremin** (Smartly)
- **Zsófia Borbála Szucsné Oláh** (Smartly)
- **Oliver Huston** (Smartly)

---

## Executive Summary

The meeting focused on reviewing the Beam AI agent architecture for automated customer payment chasing. The team discussed the technical workflow, data integration requirements, and security considerations. Key decisions included moving forward with Airtable for logging (instead of Google Sheets), establishing proper access controls, and setting up the necessary infrastructure for Zendesk integration.

---

## Action Items

### Immediate Actions

| # | Action Item | Owner | Status | Timeline |
|---|-------------|-------|--------|----------|
| 1 | Share Beam webhook URL with Ross for Redash integration | Hassaan | Pending | By EOD Nov 19 |
| 2 | Send November overdue CSV file and Redash query to Hassaan | Ross | Pending | By Nov 20 |
| 3 | Create beam.smartly.io account for proper integration | Ross | Pending | By Nov 21 |
| 4 | Request additional Zendesk seat and invite Beam agent | Zsófia | Pending | By Nov 21 |
| 5 | Send Zendesk API key with HTTP header authentication details | Ross | Pending | By Nov 21 |
| 6 | Create Airtable base for Beam logging with low-risk tab and last-update fields | Hassaan | Pending | By Nov 26 |
| 7 | Schedule next check-in meeting for Wednesday, Nov 26 | Hassaan | Pending | By Nov 21 |

### Technical Investigation Items

| # | Action Item | Owner | Status | Timeline |
|---|-------------|-------|--------|----------|
| 8 | Verify Zendesk plan support for drafts/notes and scope controls | Hassaan | Pending | By Nov 24 |
| 9 | Research Zendesk API capabilities for customer lookup by ID/email | Hassaan | Pending | By Nov 24 |
| 10 | Develop split-task approach for handling multiple customer records | Hassaan | Pending | By Nov 26 |
| 11 | Optimize LLM prompts for payment pattern analysis | Hassaan | In Progress | Ongoing |

---

## Key Discussion Points

### 1. Agent Workflow Architecture

**Current Understanding:**
- **Trigger:** Redash query with scheduled webhook to Beam agent
- **Frequency:** Daily (or Mon/Wed/Fri based on token consumption)
- **Scope:** Top 20 customers by overdue amount (adjustable based on performance)

**Process Flow:**
1. **Data Ingestion:** Receive customer data via webhook
2. **Customer Identification:** Extract unique customer ID for Zendesk lookup
3. **Communication Analysis:** Fetch 3-month communication history from Zendesk
4. **Risk Assessment:** Analyze payment patterns and customer responsiveness
5. **Action Classification:** Determine if reminder email is needed
6. **Output Generation:**
   - Create draft email/note in Zendesk (if applicable)
   - Update Airtable with analysis and next steps
   - Notify account executives (optional)

### 2. Data Integration Requirements

**Required Data Fields:**
- Customer ID (10-digit identifier for Zendesk matching)
- Customer name
- Overdue amount
- Days overdue
- Expected payment date

**Data Matching Strategy:**
- Customer ID in Zendesk subject line (truncated format)
- Alternative: Email address lookup
- Fallback: Customer name matching

### 3. Technical Infrastructure Decisions

**Platform Selection:**
- **Airtable over Google Sheets:** Approved for better searchability and data management
- **Initial Setup:** Use Beam's Airtable account, migrate to Smartly's if needed later
- **Benefits:** Customer ID search, better data integrity, dashboard capabilities

**Zendesk Integration:**
- **Access Method:** HTTP header authentication (not URL-based API key)
- **Scope Controls:** Limited access to prevent outbound messages during testing
- **Fail-safes:** Beam consent workflow and Zendesk permission controls

### 4. Risk Management and Security

**Access Controls:**
- Temporary block on outbound Zendesk messages during initial testing
- Scoped API access preventing automated customer communications
- Consent-based workflow for critical actions

**Data Considerations:**
- Finance use case requires additional security measures
- Partial payment handling still in development (not blocking initial work)
- Token consumption monitoring for cost management

### 5. Future Enhancements Discussed

**Escalation Matrix:**
- Automated follow-up for non-responsive customers
- Two-day waiting period between reminders
- Progressive escalation based on customer response history

**Learning Capabilities:**
- Agent learns from previous iterations
- Low-risk customer tracking to avoid redundant processing
- Dynamic due date adjustment based on communication analysis

---

## Technical Challenges Identified

### 1. Data Processing Architecture
**Challenge:** Current Beam implementation processes all customer data in single task
**Solution Needed:** Split into individual customer tasks for better tracking and analysis
**Timeline:** Investigation required after data access

### 2. Query Optimization
**Challenge:** Prevent redundant processing of same customers
**Solution:** Implement memory of previous decisions and dynamic due date adjustment
**Timeline:** Development based on initial testing results

### 3. Token Consumption Management
**Challenge:** Balance comprehensive analysis with cost efficiency
**Solutions:**
- Volume-based filtering (top 20 customers)
- Frequency optimization (daily vs. alternate days)
- Smart reprocessing of only changed customer situations

---

## Next Steps

1. **Infrastructure Setup (Week of Nov 18-22):**
   - Complete account creation and access provisioning
   - Establish data pipelines and initial testing environment
   - Begin LLM prompt optimization

2. **Initial Testing (Week of Nov 25-29):**
   - Test with real November data
   - Validate Zendesk integration and scope controls
   - Demonstrate basic workflow functionality

3. **Review and Refinement (Week of Dec 2-6):**
   - Analyze performance and token consumption
   - Implement split-task architecture if needed
   - Begin escalation matrix development

---

## Follow-up Meeting

**Date:** Wednesday, November 26, 2025
**Time:** TBD (coordinate via Slack)
**Purpose:** Review initial testing results and demo functionality
**Attendees:** All current participants

---

## Notes

- Meeting concluded ahead of schedule at ~37 minutes
- All participants expressed satisfaction with progress and direction
- Security team has approved API key sharing with HTTP header authentication
- Timeline may accelerate based on data access and testing results

*Prepared by: Hassaan Ahmed (Beam AI)*
*Date: November 19, 2025*
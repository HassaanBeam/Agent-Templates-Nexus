# Project Charter: Agent Templates - Fast Track

**Project Name**: Agent Templates Standardization
**Created**: 2026-02-06
**Status**: Active - Fast Track
**Timeline**: 2 weeks

---

## 1. Objective

Ensure every customer use case has a corresponding, well-documented agent template that can be easily deployed by any user.

**Two workstreams:**
1. **Update existing templates** - Revamp documentation for templates based on client projects
2. **Create new templates** - Build templates for use cases we've delivered but don't have generalized templates for

---

## 2. Use Cases - Catered (Have Templates)

These customer implementations have corresponding templates. **Priority: Update documentation.**

| Customer | Use Case | Template(s) |
|----------|----------|-------------|
| **Limehome** | Guest relations for serviced apartments | Customer Service Agent |
| **Doula Givers** | Support for certification platform | Customer Service Agent |
| **FINN** | Ticket classification for car subscription | Customer Service Agent, Email Triage Agent |
| **Adres** | Customer service for UAE company | Customer Service Agent |
| **T2** | SMS support for messaging platform | Customer Service Agent, Email Triage Agent |
| **Booth & Partners** | CV screening for BPO/staffing | Candidate Screening Agent |
| **Favorite Staffing** | Candidate screening with SMS qualification | Candidate Screening Agent |
| **BID-Coburg** | Debt collection for municipal utilities | Debt Collection Agent |
| **Betterment** | AR collections for fintech | Debt Collection Agent |
| **Sunday Natural** | COA/MSDS extraction for supplements | Data Extraction Agent |
| **Moverii** | Travel listing data extraction | Data Extraction Agent |
| **Wünsche** | After-sales email processing | Email Triage Agent |
| **Linde** | Email triage for industrial company | Email Triage Agent |
| **Coolback** | Order entry for food manufacturer | Order Entry Agent, Order Confirmation Agent |
| **Fraisa** | Order entry for tooling manufacturer | Order Entry Agent |
| **Hitachi** | Quote generation for equipment | Quotation Generation Agent |
| **Jebsen & Jessen** | Returns/complaints handling | Return Handling Agent |
| **Trade Republic** | KYC address verification | KYC Verification Agent |
| **Zürich Insurance** | Insurance claims/underwriting | Insurance Claim Agent |
| **Van Ameyde** | First Notice of Loss processing | FNOL Handling Agent |
| **Americana Foods** | FP&A report consolidation | Financial Report Analysis Agent |
| **Dao Residential** | Property tenant communication | Property Manager |

---

## 3. Use Cases - NOT Catered (Need New Templates)

These customer implementations were delivered but don't have generalized templates yet. **Priority: Create templates.**

| Customer | Use Case | Template Needed |
|----------|----------|-----------------|
| **MHP Porsche** | Travel expense processing via Cytric | **Expense Processing Agent** |
| **Forvia** | Supplier delivery schedule coordination | **Supplier Communication Agent** |
| **ACT** | Vendor documentation collection & onboarding | **Vendor Onboarding Agent** |
| **Unidays** | B2B/B2C operations automation | TBD - needs scoping |

---

## 4. Use Cases - Discovery (No Implementation Yet)

These are in discovery phase - templates will be created once implementations are done.

| Customer | Use Case | Status |
|----------|----------|--------|
| 1NCE | Customer support for IoT provider | Discovery |
| Trawa | Finance operations for energy company | Discovery |
| Creditreform | Credit assessment/collections | Discovery |
| Smartly | Finance operations for martech | Discovery |

---

## 5. Fast Track Plan

### Week 1: Core Templates

**Days 1-2: Customer Service & Screening**
- [ ] Customer Service Agent - update docs (Limehome, Doula, FINN reference)
- [ ] Candidate Screening Agent - update docs (Booth, Favorite Staffing reference)

**Days 3-4: Collections & Email**
- [ ] Debt Collection Agent - update docs (BID-Coburg, Betterment reference)
- [ ] Email Triage Agent - update docs (Wünsche, Linde reference)

**Days 5: Operations**
- [ ] Order Entry Agent - update docs (Coolback, Fraisa reference)
- [ ] Data Extraction Agent - update docs (Sunday Natural reference)

### Week 2: Remaining + New Templates

**Days 1-2: Remaining Updates**
- [ ] Quotation Generation Agent (Hitachi)
- [ ] Return Handling Agent (Jebsen & Jessen)
- [ ] KYC Verification Agent (Trade Republic)
- [ ] Insurance templates (Zürich, Van Ameyde)
- [ ] Financial Report Analysis Agent (Americana)

**Days 3-5: Create New Templates**
- [ ] **Expense Processing Agent** - based on MHP Porsche implementation
- [ ] **Supplier Communication Agent** - based on Forvia implementation
- [ ] **Vendor Onboarding Agent** - based on ACT implementation

---

## 6. Template Documentation Standard

Each template must include:

### Beachhead Positioning
```
[USE CASE] for [TARGET PROFILE] [VOLUME/SIZE] who currently [CURRENT ALTERNATIVE]
```

### Required Sections
1. **Overview** - What it does, in 2 sentences
2. **Target Customer** - Who buys this (specific profile)
3. **Workflow** - Trigger → Process → Action
4. **Integrations** - Required (Gmail, Airtable) + Optional
5. **Setup Guide** - Step-by-step deployment
6. **Reference** - Customer implementation this is based on

---

## 7. Integration Stack

**Default Stack:**
- Email: Gmail
- Database: Airtable
- HR/ATS: Ashby

**By Category:**
| Category | Common Integrations |
|----------|---------------------|
| Customer Service | Zendesk, Help Scout, Intercom |
| Candidate Screening | Ashby, Greenhouse, Workable |
| AR Collections | Stripe, Salesforce, ERP |
| Email Triage | Gmail, Outlook |
| Order Entry | ERP (Navision, SAP), Email |

---

## 8. Success Criteria

- [ ] All 22 catered use cases have updated template documentation
- [ ] 3 new templates created (Expense, Supplier, Vendor Onboarding)
- [ ] Each template has beachhead positioning
- [ ] Each template has setup guide for <2hr deployment
- [ ] Templates reference the customer implementation they're based on

---

## 9. Open Items for Discussion

1. **Integration expansion** - Which new integrations to prioritize?
2. **Unidays scope** - What template type fits their use case?
3. **Demo workspaces** - Should each template have a live demo?

---

## References

- [Customer Use Cases](../../../customer-usecases.md)
- [Beam Agents Database](https://www.notion.so/joinbeam/fa324b0ca5b548b784aab33a123f40a8)

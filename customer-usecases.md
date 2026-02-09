# Customer Use Cases - Beachhead Definitions

Last updated: 2026-02-06

This document contains structured use case descriptions for all Beam AI customers, following the "brutal beachhead" approach defined by Jonas.

---

## Production Customers

### Sunday Natural
**Category:** Document Extraction
**Use Case:** COA/MSDS/Spec data extraction for mid-size supplement manufacturers (200-500 employees) managing 1,000+ SKUs who currently rely on manual document review by QA staff. Extracts ~55 fields per document with confidence scoring, outputs to Google Sheets.
**Template:** Data Extraction Agent

---

### Wünsche
**Category:** Email Triage
**Use Case:** After-sales email processing for mid-market fashion wholesalers (1,000+ employees) handling 8K+ emails/year who currently route manually through shared inboxes. German-language AI classification, routing, and response generation via Outlook + Azure Data Factory.
**Template:** Email Triage Agent, Customer Service Agent

---

### BID-Coburg
**Category:** AR Collections
**Use Case:** Debt collection automation for German B2B collection agencies (200-400 employees) servicing municipal utilities with 1,300+ clients who currently handle disputed cases manually. Agent monitors balances, sends reminder sequences, classifies debtor responses, and auto-escalates.
**Template:** Debt Collection Agent

---

### Coolback
**Category:** Order-to-Cash
**Use Case:** Order entry and confirmation for SMB food manufacturers ($50M+ revenue) using Navision ERP who currently process orders manually via email. Captures incoming orders, creates ERP entries, sends confirmations, triggers transport orders, and suggests production planning.
**Template:** Order Confirmation Agent, Order Entry Agent

---

### Fraisa
**Category:** Order Entry
**Use Case:** Order entry automation for precision tooling manufacturers (500+ employees, global distribution) processing email orders who currently rely on sales ops staff for manual data entry. Monitors Outlook, extracts order details, validates, and inserts into OMS with human-in-loop for edge cases.
**Template:** Order Entry Agent

---

### Limehome
**Category:** Customer Service
**Use Case:** Guest relations automation for tech-enabled serviced apartment operators (300+ employees, 11K+ units) handling high-volume guest inquiries who currently staff dedicated CS teams. Classifies maintenance/complaints/booking changes and generates personalized responses.
**Template:** Customer Service Agent

---

### Booth & Partners
**Category:** Candidate Screening
**Use Case:** CV screening for mid-market BPO/staffing firms (1,500+ employees) processing high-volume applications who currently use manual recruiter review. Agent evaluates candidates against job requirements and provides structured assessments for recruiter handoff.
**Template:** Candidate Screening Agent

---

### Moverii
**Category:** Data Extraction
**Use Case:** Travel listing automation for niche travel marketplaces (Germany-focused, sports/active travel) onboarding supplier trips who currently require manual multi-field data entry. Agent pre-fills listing fields from websites/documents while maintaining quality standards (4.5+ star requirement).
**Template:** Data Extraction Agent, Product Listing Agent

---

## Live Testing Customers

### Betterment
**Category:** AR Collections
**Use Case:** AR collections automation for US robo-advisors/fintechs ($65B+ AUM) managing invoice workflows across Stripe/Salesforce/Zendesk who currently handle manually. Agent monitors invoices, sends reminder sequences, processes payments, escalates as needed. Target: >95% accuracy, 80-120 hrs/month saved.
**Template:** Debt Collection Agent, AR Collections Agent

---

### T2
**Category:** Customer Service
**Use Case:** SMS platform support automation for enterprise messaging providers (2,000+ clients) handling ticket volume in Arabic + English who currently staff support teams. AI agent deflects tickets via webhook, plus customer segmentation and SMS content generation.
**Template:** Customer Service Agent, Email Triage Agent

---

### Volkswagen
**Category:** Custom
**Use Case:** Prompt optimization for enterprise automotive OEMs running internal data analytics chatbots who currently struggle with query accuracy. Beam applies prompt tuning algorithm to improve R&D data mining operations response quality.
**Template:** Custom (Prompt Tuning)

---

### Unidays
**Category:** Business Process Automation
**Use Case:** Operations automation for student discount platforms handling B2B and B2C workflows who currently rely on manual processes. Agent automates operational workflows to improve efficiency.
**Template:** TBD

---

## Optimization Customers

### Americana Foods
**Category:** FP&A Automation
**Use Case:** FP&A report consolidation for multinational FMCG companies (10K+ employees, 19 factories) managing monthly/quarterly reporting across multiple BUs who currently chase submissions via email. Agent collects departmental reports, parses Excel/CSV, validates data, flags anomalies, and consolidates CFO-ready variance summaries.
**Template:** Financial Report Analysis Agent, Lease Document Collection Agent

---

### Doula Givers
**Category:** Customer Service
**Use Case:** Customer support automation for online certification platforms handling 2K+ tickets/month who recently lost CS staff. Agent integrates ActiveCampaign + Help Scout to auto-respond to repetitive queries about certifications, bundles, and account issues.
**Template:** Customer Service Agent

---

### Favorite Staffing
**Category:** Candidate Screening
**Use Case:** Candidate screening with SMS qualification for regional healthcare staffing agencies (MS, KS, MO coverage) processing high application volumes who currently screen manually. Agent parses resumes, qualifies via SMS, and routes qualified candidates to recruiters.
**Template:** Candidate Screening Agent

---

### MHP Porsche Consulting
**Category:** Expense Processing
**Use Case:** Travel expense automation for management consulting firms using Cytric travel management who currently validate submissions manually. Agent processes and validates expense submissions for business services team.
**Template:** Custom (Expense Processing)

---

### Zürich Insurance
**Category:** Insurance Operations
**Use Case:** Claims/underwriting automation for global insurers exploring AI agent capabilities for high-volume policy management workflows who currently rely on manual processing.
**Template:** Insurance Claim Agent / Insurance Eligibility Checker

---

### ACT
**Category:** Vendor Onboarding
**Use Case:** Vendor onboarding automation for companies managing supplier intake who currently collect documentation manually. Agent collects required docs, validates submissions, and manages approval workflow.
**Template:** Vendor Onboarding Agent

---

## Completed Customers

### Forvia
**Category:** Supplier Communication
**Use Case:** Delivery schedule coordination for automotive Tier-1 suppliers managing daily supplier communication who currently process manually. Two agents: (1) daily email automation for quantity/calendar week adjustments with product validation; (2) AI feedback classification for supplier response interpretation and routing.
**Template:** Custom (Supplier Communication)

---

### Jebsen & Jessen
**Category:** Returns & Complaints
**Use Case:** Returns/complaints handling for industrial/consumer goods distributors managing email-based refund workflows who currently handle manually. Agent manages 3-stage threads: proof request → bank details collection → refund processing.
**Template:** Return Handling Agent

---

### Hitachi
**Category:** Quote Generation
**Use Case:** Quote generation for industrial equipment manufacturers processing RFQs who currently build quotes manually. Agent processes incoming RFQs, fetches internal pricing, and generates structured quotations for sales consistency.
**Template:** Quotation Generation Agent

---

### Linde
**Category:** Email Triage
**Use Case:** Email triage for industrial gas companies ($40B+ revenue) receiving 6K+ emails/month to central inbox who currently sort manually. Agent detects spam (90% recall, 80% precision), categorizes by department, auto-forwards, and generates responses where possible.
**Template:** Email Triage Agent

---

### Dao Residential
**Category:** Property Management
**Use Case:** Multi-agent automation for residential property managers who currently handle tenant operations manually. Three agents: Content Aggregation (standardized reports), Chasing Agent (stakeholder follow-ups), Customer Support (tenant inquiries).
**Template:** Customer Service Agent, Content Aggregation Agent

---

### Trade Republic
**Category:** KYC / Address Verification
**Use Case:** Address confirmation automation for European neobanks/trading platforms handling KYC verification workflows who currently process manually. Agent manages address verification with auto-tuning for accuracy improvement.
**Template:** KYC Verification Agent

---

### FINN
**Category:** Ticket Classification
**Use Case:** Ticket classification and routing for car subscription companies managing high-volume Zendesk support who currently triage manually. Agent classifies inquiries, triggers API actions, and routes to correct support teams.
**Template:** Email Triage Agent, Customer Service Agent

---

### Adres
**Category:** Customer Service
**Use Case:** Customer service automation for UAE-based companies handling email-based CS requests who currently staff support teams. Initial 2-scenario POC demonstrating full automation capability with expansion potential.
**Template:** Customer Service Agent

---

### Agrisku (Dropped)
**Category:** Document Extraction
**Use Case:** Policy data extraction for agribusiness underwriters processing applications from emails/docs/spreadsheets who currently extract manually (40-60 hrs/month). Agent structures data per templates and cross-checks Accord standards.
**Template:** Insurance Eligibility Checker, Data Extraction Agent

---

### Van Ameyde (Dropped)
**Category:** Insurance Operations
**Use Case:** First Notice of Loss automation for insurance claims managers handling initial claim intake who currently process manually. Agent intermediates between claimants and third parties.
**Template:** FNOL Handling Agent

---

## Discovery Customers

### 1NCE
**Category:** Customer Service
**Use Case:** Customer support automation for IoT connectivity providers (300+ employees, global coverage) handling technical support queries who currently staff support teams.

### Trawa
**Category:** Finance Operations
**Use Case:** Finance operations automation for energy/utilities companies exploring AI agent capabilities for financial workflows.

### Creditreform
**Category:** AR Collections
**Use Case:** Credit assessment automation for credit information/debt collection companies exploring AI capabilities for risk scoring and collections workflows.

### Smartly
**Category:** Finance Operations
**Use Case:** Finance operations automation for advertising/martech platforms exploring AI agent capabilities for financial workflows.

---

## Use Case Categories Summary

| Category | Count | Examples |
|----------|-------|----------|
| **Customer Service** | 8 | Limehome, Doula, FINN, Adres, T2, 1NCE, Rivertrace, Wusoom |
| **Candidate Screening** | 4 | Booth & Partners, Favorite Staffing, True Search |
| **AR Collections** | 3 | BID-Coburg, Betterment, Creditreform |
| **Document Extraction** | 3 | Sunday Natural, Moverii, Agrisku |
| **Email Triage** | 2 | Linde, Wünsche |
| **Finance Operations** | 4 | Americana, Trawa, Smartly, EnBw, Austin Banks |
| **Order Entry / Order-to-Cash** | 2 | Coolback, Fraisa |
| **Insurance Operations** | 2 | Zürich, Van Ameyde |
| **KYC Verification** | 1 | Trade Republic |
| **Quote Generation** | 1 | Hitachi |
| **Ticket Classification** | 1 | FINN |
| **Supplier Management** | 1 | Forvia |
| **Property Management** | 1 | Dao Residential |
| **Vendor Onboarding** | 1 | ACT |
| **Expense Processing** | 1 | MHP Porsche |
| **Returns & Complaints** | 1 | Jebsen & Jessen |
| **Business Process Automation** | 1 | Unidays |
| **Custom** | 1 | Volkswagen |

---

## Beachhead Opportunities

Based on the customer use cases, prioritized beachheads with target profiles:

1. **CV Screening for Mid-Market Staffing/BPO** (50-500 employees) processing 10K+ applications/month who currently use manual processes or Tier-2 BPOs
   - *Customers:* Booth, Favorite Staffing

2. **Order Entry for Industrial Manufacturers** (500+ employees) receiving email orders who currently rely on sales ops for manual ERP entry
   - *Customers:* Fraisa, Coolback

3. **Email Triage for High-Volume B2B Inboxes** receiving 5K+ emails/month who currently sort/route manually
   - *Customers:* Linde, Wünsche

4. **Guest Relations for Tech-Enabled Hospitality** (100+ properties) handling multi-channel guest inquiries who currently staff dedicated CS teams
   - *Customers:* Limehome

5. **AR Collections for Fintechs/SaaS** managing invoice workflows across Stripe/Salesforce who currently handle manually
   - *Customers:* Betterment, BID-Coburg

6. **Supplier Document Extraction for Regulated Manufacturing** (food, supplements, pharma) managing 500+ SKUs with compliance documentation who currently review manually
   - *Customers:* Sunday Natural

7. **FP&A Report Consolidation for Multi-BU Enterprises** managing monthly/quarterly reporting who currently chase submissions via email
   - *Customers:* Americana

8. **SMS-Based Qualification for Regional Staffing** handling candidate screening in specific geographies who currently qualify manually
   - *Customers:* Favorite Staffing, T2

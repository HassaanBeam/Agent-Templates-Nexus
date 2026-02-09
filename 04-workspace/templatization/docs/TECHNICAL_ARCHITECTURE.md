# Agent Templates - Technical Architecture

## Template Library Structure

```
beam-agent-templates/
├── customer-service/
│   ├── README.md
│   ├── SETUP_GUIDE.md
│   └── ...
├── candidate-screening/
│   ├── README.md
│   ├── SETUP_GUIDE.md
│   └── ...
├── ar-collections/
├── document-extraction/
├── email-triage/
├── fp-a-automation/
├── order-entry/
└── insurance-operations/
```

---

## Common Integration Patterns

### Email-Based Triggers
Used by: Email Triage, Order Entry, Customer Service

```
Email Inbox → Beam Agent → Classification/Action → Response/Route
```

Integrations:
- Microsoft Outlook (Graph API)
- Gmail (Google Workspace)
- IMAP/SMTP generic

### CRM/Helpdesk Integration
Used by: Customer Service, AR Collections

```
Ticket Created → Beam Agent → Analysis → Update/Respond
```

Integrations:
- Zendesk
- Help Scout
- Salesforce Service Cloud

### Document Processing
Used by: Document Extraction, Insurance Operations

```
Document Upload → OCR/Parse → Field Extraction → Output to Destination
```

Integrations:
- Google Sheets
- Airtable
- Custom APIs

### SMS-Based Qualification
Used by: Candidate Screening

```
Application → Resume Parse → SMS Qualification → Recruiter Handoff
```

Integrations:
- Twilio
- MessageBird
- ATS systems

---

## Template Components

Each agent template consists of:

1. **Trigger Configuration**
   - What starts the workflow (email, form, schedule, etc.)

2. **Input Processing**
   - How incoming data is parsed and validated

3. **AI/LLM Nodes**
   - Classification, extraction, generation tasks

4. **Action Nodes**
   - System integrations, responses, routing

5. **Human-in-Loop Points**
   - Where human review is needed
   - Escalation conditions

6. **Output Destinations**
   - Where results are stored/sent

---

## Data Flow Patterns

### Pattern A: Classify & Route
```
Input → Classify → Route to Handler → Response
```
Used by: Email Triage, Ticket Classification

### Pattern B: Extract & Structure
```
Document → OCR/Parse → Extract Fields → Validate → Output
```
Used by: Document Extraction, Order Entry

### Pattern C: Monitor & Act
```
Schedule → Check Condition → If True → Take Action → Log
```
Used by: AR Collections, FP&A Automation

### Pattern D: Screen & Qualify
```
Input → Parse → Score/Evaluate → Qualify/Disqualify → Handoff
```
Used by: Candidate Screening

# Scope of Work - Smartly Accounts Receivable Automation

**Proposal:** Automating Accounts Receivable Collections with Autonomous AI Agents

## Context

This proposal introduces an AI-driven solution for Smartly to automate accounts receivable collections and communication management by integrating NetSuite and Zendesk through Beam's autonomous AI agent platform. The solution transforms collections from a manual, reactive process into a self-optimizing, AI-driven workflow.

## At A Glance

- Automated Collections Solution with Autonomous AI Agents
- Includes joint development of agents and access for Smartly to the Beam platform
- Integration with NetSuite (invoicing) and Zendesk (communications)
- AI-driven prioritization, drafting, and escalation with human-in-the-loop controls
- Beam will support setting up and optimizing the collections workflow

---

## Roadmap to Success

### 1. Project Kick-off and Platform Setup
- Provisioning of the Beam platform for Smartly
- Kick-off to define collections automation requirements
- NetSuite, Slack and Zendesk API integration concept and gap analysis
- Providing access and basic training to the AR/finance team

### 2. Support and Agent Development
- Co-Development of the AI Agents to automate collections workflows
- Implementation of decision engine for prioritization and escalation
- Configuration of communication templates and tone analysis
- Evaluation and continuous improvement of agent performance

### 3. Integration
- Integration with NetSuite for invoice data, payment history, and customer metadata
- Integration with Zendesk for communication history, ticket management, and message drafting
- Integration with Slack for messaging Customer Success Managers in select cases
- Setup of approval workflows and human oversight layer

---

## Deliverables/Scope

### In Scope

| Deliverable | Description |
|-------------|-------------|
| **NetSuite Integration** | Sync invoice data, payment status, customer metadata, and credit terms via SuiteTalk/RESTlet API |
| **Zendesk Integration** | Pull communication history, create/update tickets, draft messages via Zendesk REST API |
| **AI Agent Decision Engine** | Autonomous prioritization based on invoice age, amount, customer risk, last contact date, and responsiveness based on client input |
| **Intent Detection & Sentiment Analysis** | Parse Zendesk history to detect disputes, tone, and determine appropriate next actions |
| **Automated Communication Drafting** | Generate personalized collection messages with templates, tone analysis, and invoice attachments |
| **Apply Escalation Logic** | Multi-tier approach (<30 days gentle, 30-60 days polite escalation, 60-90 firm, >90 days formal notice) provided by client |
| **Human-in-the-Loop Controls** | Approval gates for invoices above threshold or sensitive customers |
| **Continuous Feedback Loop** | Daily re-prioritization based on updated NetSuite and Zendesk data |
| **Audit Trail & Compliance** | Full logging in Zendesk/NetSuite, GDPR/FDCPA compliance |

### End-to-End Flow

1. Sync all open invoices – NetSuite → Beam.ai
2. Pull historic communications – Zendesk → Beam.ai
3. Analyze overdue items – Beam.ai decision engine
4. Identify next actions – Beam.ai policy logic + ML
5. Draft message in Zendesk – Beam.ai → Zendesk ticket
6. Optional human review – Collections team approval (Slack)
7. Send & log outcomes – Zendesk → Beam.ai feedback
8. Reconcile status – NetSuite updated

### Out of Scope

- Direct payment processing or payment gateway integration
- Legal collections or debt recovery services
- Customer portal or self-service payment interfaces
- Credit risk scoring or financial analysis beyond provided data

---

## Project Timeline & Cost (3 Months Duration POC)

| Work Package | Cost | Details |
|--------------|------|---------|
| Beam Starter Plan | €990 | Includes unlimited tokens for POC purposes |
| Agent Development Services (Go Live) | €6,000 | 40 hours/month at €150/hr |
| **Total** | **€20,970** | |

---

## Support

Beam will set up a joint communication channel (Slack) for direct customer support and fast issue resolution.

---

## Client Requirements

- NetSuite API access (REST endpoints for actions included in Scope of Work)
- Zendesk API credentials and permissions (REST endpoints for actions included in Scope of Work)
- Slack API credentials and permissions (REST endpoints for actions included in Scope of Work)
- Approval threshold definitions and escalation policies
- Communication templates and tone guidelines
- Human review process and approval workflows

---

## Security Requirements

Beam AI will follow the SOC2 standard for security and data privacy. To ensure data protection and security, the following measures will be implemented:

- **Data Encryption:** All invoice data, customer information, and communications encrypted during transmission and storage
- **Compliance:** Full compliance with GDPR, FDCPA, and relevant debt collection regulations
- **Access Controls:** Granular login permissions to restrict access to authorized AR/finance personnel only
- **Audit Trail:** Complete logging of all AI actions, decisions, and communications for compliance and review

---

## Main Benefits of Beam

- Rapid deployment of an operational MVP within 12 weeks, showcasing immediate efficiency gains
- Minimal requirement for technical team involvement, facilitating easy integration with existing NetSuite and Zendesk
- Scalability of the solution to handle growing invoice volumes with consistent quality

# Smartly - Accounts Receivable Automation Project

## Project Information

- **Client:** Smartly
- **Project Start:** November 2025 (Proposal Stage)
- **Current Phase:** Proposal/Pre-Kickoff
- **Status:** Awaiting Client Approval
- **Project Type:** AI-Driven Accounts Receivable Collections Automation
- **Duration:** 3 months (POC)
- **Budget:** €20,970

## Quick Links

- [Notion Documentation](https://www.notion.so/joinbeam/Smartly-2a02cadfbbbc808b9be5fb000ce7700f)
- [Supademo Guided Walkthrough](https://app.supademo.com/demo/cmky1pnil1y53tw9fatt8coco) - Interactive guide for using the AR system
- [Loom Video Walkthrough](https://www.loom.com/share/6bcaf826cd4d497ab5b0e04a54be7821)
- Linear Project: TBD
- Slack Channel (Client): TBD
- Slack Channel (Internal): TBD

## Project Overview

Automating accounts receivable collections and communication management for Smartly by integrating NetSuite and Zendesk through Beam's autonomous AI agent platform. This solution transforms collections from a manual, reactive process into a self-optimizing, AI-driven workflow.

## Key Deliverables

### Phase 1: Project Kick-off and Platform Setup
- Provisioning of Beam platform for Smartly
- Kick-off meeting to define collections automation requirements
- NetSuite, Slack and Zendesk API integration concept and gap analysis
- Access and basic training for AR/finance team

### Phase 2: Support and Agent Development
- Co-Development of AI Agents to automate collections workflows
- Implementation of decision engine for prioritization and escalation
- Configuration of communication templates and tone analysis
- Evaluation and continuous improvement of agent performance

### Phase 3: Integration Implementation
- NetSuite integration for invoice data, payment history, customer metadata
- Zendesk integration for communication history, ticket management, message drafting
- Slack integration for messaging Customer Success Managers
- Setup of approval workflows and human oversight layer

## Technical Scope

### In Scope
- ✅ NetSuite Integration (SuiteTalk/RESTlet API)
- ✅ Zendesk Integration (REST API)
- ✅ Slack Integration (REST API)
- ✅ AI Agent Decision Engine with ML prioritization
- ✅ Intent Detection & Sentiment Analysis
- ✅ Automated Communication Drafting with templates
- ✅ Multi-tier Escalation Logic (<30d, 30-60d, 60-90d, >90d)
- ✅ Human-in-the-Loop Controls and approval gates
- ✅ Continuous Feedback Loop with daily re-prioritization
- ✅ Audit Trail & Compliance (GDPR/FDCPA)

### Out of Scope
- ❌ Direct payment processing or payment gateway integration
- ❌ Legal collections or debt recovery services
- ❌ Customer portal or self-service payment interfaces
- ❌ Credit risk scoring beyond provided data

## End-to-End Workflow

1. **Sync** all open invoices (NetSuite → Beam.ai)
2. **Pull** historic communications (Zendesk → Beam.ai)
3. **Analyze** overdue items (Beam.ai decision engine)
4. **Identify** next actions (Beam.ai policy logic + ML)
5. **Draft** message in Zendesk (Beam.ai → Zendesk ticket)
6. **Review** (Optional human approval via Slack)
7. **Send & Log** outcomes (Zendesk → Beam.ai feedback)
8. **Reconcile** status (NetSuite updated)

## Escalation Strategy

| Tier | Days Overdue | Approach | Tone |
|------|--------------|----------|------|
| 1 | <30 days | Gentle reminder | Friendly and helpful |
| 2 | 30-60 days | Polite escalation | Professional with urgency |
| 3 | 60-90 days | Firm notice | Direct and formal |
| 4 | >90 days | Formal notice | Legal implications mentioned |

## Budget Breakdown

| Item | Cost | Details |
|------|------|---------|
| Beam Starter Plan | €990 | Unlimited tokens for POC |
| Agent Development | €18,000 | 40 hrs/month × 3 months @ €150/hr |
| **Total** | **€20,970** | **3-month POC** |

## Current Status

**Status:** Proposal submitted, awaiting client approval

### Next Steps
1. Await client approval of proposal
2. Obtain API access credentials:
   - NetSuite API access
   - Zendesk API credentials and permissions
   - Slack API credentials and permissions
3. Receive from client:
   - Approval threshold definitions
   - Escalation policies
   - Communication templates and tone guidelines
   - Human review process and approval workflows

## Team

- **Beam Point of Contact:** TBD
- **Project Manager:** TBD
- **AI/ML Engineers:** TBD
- **Integration Specialists:** TBD
- **Client AR/Finance Team:** TBD

## Meeting Schedule

- **Frequency:** Weekly (once project starts)
- **Next Meeting:** TBD - Kickoff meeting pending proposal acceptance

## Communication Preferences

- **Primary:** Slack (to be set up)
- **Email:** TBD
- **Support Channel:** Joint Slack channel for direct support

## Security & Compliance

- **Standard:** SOC2
- **Data Encryption:** All data encrypted during transmission and storage
- **Compliance:** GDPR, FDCPA, relevant debt collection regulations
- **Access Controls:** Granular permissions for authorized AR/finance personnel
- **Audit Trail:** Complete logging of all AI actions, decisions, and communications

## Success Metrics

- Reduced manual collection time for AR team
- Faster payment collection cycles
- Improved customer communication quality and consistency
- Successful integration with NetSuite, Zendesk, and Slack
- Compliance maintained (GDPR, FDCPA)
- Operational MVP deployed within 12 weeks
- Scalability to handle growing invoice volumes

## Client Requirements (Pending)

- [ ] NetSuite API access credentials
- [ ] Zendesk API credentials and permissions
- [ ] Slack API credentials and permissions
- [ ] Approval threshold definitions
- [ ] Escalation policies document
- [ ] Communication templates and tone guidelines
- [ ] Human review process definition
- [ ] Approval workflow specifications

## Directory Structure

- [`meetings/`](./meetings/) - Meeting minutes and notes
- [`communications/`](./communications/) - Logs of sent messages
- [`docs/`](./docs/) - Project-specific documentation
- [`project-state.json`](./project-state.json) - Current project state and memory

## Project Benefits

- **Rapid Deployment:** Operational MVP within 12 weeks
- **Low Technical Overhead:** Minimal technical team involvement required
- **Scalability:** Handle growing invoice volumes with consistent quality
- **Self-Optimizing:** AI learns and improves from feedback
- **Compliant:** Built-in compliance with GDPR and FDCPA standards

---

*Last Updated: November 5, 2025*
*Project Status: Proposal Stage*

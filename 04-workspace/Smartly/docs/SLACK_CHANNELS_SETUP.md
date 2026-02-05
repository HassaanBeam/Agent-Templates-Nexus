# Smartly - Slack Channels Setup Guide

**Date:** November 5, 2025
**Project:** Smartly AR Automation

---

## Channel Naming Convention

### Internal Channel
**Name:** `solutions-smartly` or `#solutions-smartly`
- **Purpose:** Internal discussions, planning, and coordination
- **Visibility:** Private (Beam team only)

### External Channel
**Name:** `beam-x-smartly` or `#beam-x-smartly`
- **Purpose:** Client communication, updates, approvals
- **Visibility:** Private (Beam team + Smartly POCs)

---

## Team Members to Add

### Internal Channel: `#solutions-smartly`

#### GTM Owner
- **You** (Hassaan Ahmed) - Project lead

#### Leadership Team
- **Jonas** - Leadership
- **Bene** - Leadership
- **Aqib** - Leadership
- **Burak** - Leadership

#### Tech Leads
- **Subhan** - Tech Lead
- **Ahsun** - Tech Lead
- **Asadullah** - Tech Lead
- **Adeel** - Tech Lead

**Total Internal Members:** 9

---

### External Channel: `#beam-x-smartly`

#### Beam Team (All from Internal Channel)
- **You** (Hassaan Ahmed) - Project lead
- **Jonas** - Leadership
- **Bene** - Leadership
- **Aqib** - Leadership
- **Burak** - Leadership
- **Subhan** - Tech Lead
- **Ahsun** - Tech Lead
- **Asadullah** - Tech Lead
- **Adeel** - Tech Lead

#### Smartly POCs (To be confirmed by client)
Based on AR Automation project scope, likely contacts:
- **AR/Finance Team Lead** - Primary POC for collections
- **IT/Technical Contact** - For API integrations (NetSuite, Zendesk, Slack)
- **Customer Success Manager** - For escalations and customer handling
- **Compliance/Legal Contact** - For GDPR/FDCPA compliance

**Total External Members:** 9 (Beam) + 3-5 (Smartly) = 12-14

---

## Channel Descriptions

### Internal Channel Description
```
Internal coordination for Smartly AR Automation project.
Discussions about implementation, blockers, and technical decisions.
Client-facing communication happens in #beam-x-smartly
```

### External Channel Description
```
Beam x Smartly collaboration channel for Accounts Receivable Automation project.
Questions, updates, and approvals for the AI-driven collections platform.
Project timeline: Nov 2025 - Feb 2026 (3-month POC)
```

---

## Channel Settings Recommendations

### Internal Channel
- **Privacy:** Private
- **Purpose:** Project coordination
- **Notifications:** @channel for blockers only
- **Pins:**
  - Linear project link
  - Notion workspace link
  - Beam workspace link
  - Technical architecture doc

### External Channel
- **Privacy:** Private
- **Purpose:** Client collaboration
- **Notifications:** @channel for approvals and important updates
- **Pins:**
  - Beam workspace link: https://app.beam.ai/0853f6d5-c912-4a47-8101-c965c282d46f
  - Notion onboarding: https://www.notion.so/joinbeam/Smartly-Onboarding-to-the-future-of-automation-with-Beam-ai-2a22cadfbbbc81e4b1ccdabb5275c152
  - Meeting schedules
  - Key deliverables timeline

---

## Slack Integration for Project

For the AR Automation workflow, you'll also need:

### Approval Workflow Channel (Optional)
**Name:** `#smartly-approvals` or integrate into `#beam-x-smartly`
- **Purpose:** Human-in-the-loop approval notifications for:
  - High-value invoices (above threshold)
  - VIP/sensitive customers
  - Tier 3+ escalations
- **Members:** AR team members who need to approve communications

---

## Setup Checklist

### Internal Channel Setup
- [ ] Create channel `#solutions-smartly`
- [ ] Set description and purpose
- [ ] Add GTM owner (Hassaan)
- [ ] Add leadership (Jonas, Bene, Aqib, Burak)
- [ ] Add tech leads (Subhan, Ahsun, Asadullah, Adeel)
- [ ] Pin important links (Linear, Notion, Beam workspace)
- [ ] Send welcome message with project overview

### External Channel Setup
- [ ] Create channel `#beam-x-smartly`
- [ ] Set description and purpose
- [ ] Add all Beam team members from internal channel
- [ ] Request Smartly POC email addresses
- [ ] Send Slack invites to Smartly POCs
- [ ] Pin workspace and Notion links
- [ ] Send welcome message introducing team

### Post-Setup
- [ ] Update Linear ticket CLI-3814 as complete
- [ ] Document channel IDs in project-state.json
- [ ] Schedule kickoff meeting via external channel
- [ ] Set up Slack bot for approval notifications (Phase 3)

---

## Sample Welcome Messages

### Internal Channel Welcome Message
```
👋 Welcome to #solutions-smartly!

This is our internal coordination channel for the Smartly Accounts Receivable Automation project.

📋 Project Overview:
• Client: Smartly
• Scope: AI-driven AR collections with NetSuite, Zendesk, Slack integrations
• Timeline: 3-month POC (Nov 2025 - Feb 2026)
• Budget: €20,970

🔗 Quick Links:
• Beam Workspace: https://app.beam.ai/0853f6d5-c912-4a47-8101-c965c282d46f
• Notion Doc: https://www.notion.so/joinbeam/Smartly-Onboarding-to-the-future-of-automation-with-Beam-ai-2a22cadfbbbc81e4b1ccdabb5275c152
• Linear Project: [Link]

For client-facing communication, use #beam-x-smartly
```

### External Channel Welcome Message
```
👋 Welcome to the Beam x Smartly collaboration channel!

We're excited to work together on automating your Accounts Receivable collections with AI.

👥 Beam Team:
• Hassaan Ahmed - Project Lead
• [Leadership and Tech Leads listed]

📋 Project Scope:
Automating AR collections through NetSuite, Zendesk, and Slack integrations with AI-driven prioritization, communication drafting, and escalation workflows.

🔗 Quick Links:
• Beam Platform: https://app.beam.ai/0853f6d5-c912-4a47-8101-c965c282d46f
• Onboarding Guide: https://www.notion.so/joinbeam/Smartly-Onboarding-to-the-future-of-automation-with-Beam-ai-2a22cadfbbbc81e4b1ccdabb5275c152

📅 Next Steps:
1. Complete onboarding form
2. Schedule kickoff meeting
3. Provide API access credentials

Let's build something amazing together! 🚀
```

---

## Notes

- Channel names use lowercase with hyphens (Slack best practice)
- Private channels ensure confidential project information stays secure
- Smartly POC details need to be confirmed before sending external invites
- Consider creating a separate approval channel if high volume of approval notifications expected

---

**Created:** November 5, 2025
**Status:** Ready for implementation
**Next Action:** Create channels and invite team members

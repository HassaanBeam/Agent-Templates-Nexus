# Smartly - Project Context

*This file maintains lightweight project context for Claude Code. Updated after each major change or meeting.*

---

### Date of update: 2026-02-02 (Weekly Update - All Deliverables Complete)
- **Major changes made:** Weekly update posted to Linear. All outstanding deliverables now complete from Beam side. Waiting on Smartly team review.
- **Completed this week:**
  - CLI-4475: Zero-token skip-recent-analysis - Implemented by switching off auto-analysis. Smartly team can now select via interface which invoices to analyze.
  - CLI-4478: Invoice-level feedback - Now available. Team can add comments on each individual invoice through the interface.
  - CLI-4160: AR agent end-to-end on 20 customers - Successfully completed and results shared with Smartly team.
- **Remaining:** CLI-4161 (Identify edge cases for AR Agent) - Pending Smartly team review and feedback.
- **Status:** All Beam deliverables complete. Awaiting Smartly team review for access and feedback before proceeding with remaining items.
- **Relevant Links:** [Linear Update](https://linear.app/beam-ai/project/smartly-6e1e4cc4ffe2/updates#project-update-fc002d4e)

### Date of update: 2026-01-28 (Supademo Guided Walkthrough Created)
- **Major changes made:** Created interactive guided walkthrough (Supademo) for Smartly team showing how to use the Airtable interface, database, and BIM platform for the Account Receivable system. Covers three methods for running Redash queries (BIM platform, Airtable QueryRuns table, Airtable Interface), customer-level and invoice-level AI analysis, and email generation workflows.
- **Walkthrough description:** This guided walkthrough shows how to use the Smartly Account Receivable system — from pulling invoice data out of Redash through to generating customer outreach emails. It covers three different ways to run a data query (via the BIM platform, the Airtable database, or the simplified Interface), how to analyze customers and their invoices using AI, and how to turn that analysis into a professional customer email.
- **Relevant Links:** [Supademo Walkthrough](https://app.supademo.com/demo/cmky1pnil1y53tw9fatt8coco)

### Date of update: 2026-01-28 (Beam Webhook Integration for Query Runs)
- **Major changes made:** Implemented Beam AI webhook integration for automated query runs. When Beam sends a webhook with `Query_Name` and `Query` URL, the system automatically creates a QueryRun record, executes the Redash query, populates ScriptData, and logs the run summary.
- **New scripts created:**
  - `run-query-webhook-automation.js` - Webhook trigger: receives Beam payload → creates QueryRun record → runs query → updates summary
  - `run-query-button-field.js` - Manual trigger: button in QueryRuns table for re-running queries
- **QueryRuns table expanded:** Added 7 new fields via API: Status (Pending/Running/Completed/Failed), Run_Summary, Records_Created, Records_Skipped, Total_From_Redash, Customers_Created, Run_Timestamp
- **Beam configuration:** Beam can now trigger query runs by POSTing to Airtable webhook with payload: `{"Query_Name": "...", "Query": "https://bi-redash.smartly.io/api/queries/19642/results.csv"}`
- **Relevant Links:** [run-query-webhook-automation.js](scripts/run-query-webhook-automation.js), [run-query-button-field.js](scripts/run-query-button-field.js)

### Date of update: 2026-01-26 (Weekly Update Posted)
- **Major changes made:** Weekly project update posted to Linear. Marked 4 tickets as Done: CLI-4474 (Deploy on-demand customer analysis workflow), CLI-4476 (Create user guide and Loom walkthrough), CLI-4477 (Set up Airtable access for Smartly team), CLI-4479 (Forward Sophia Jan 8 feedback to Bernard).
- **Completed this week:** CLI-4266 (Generate full email drafts), CLI-4265 (Near overdue status), CLI-4226 (Proactive reminder category), CLI-4474, CLI-4476, CLI-4477, CLI-4479.
- **Remaining:** CLI-4478 (Add invoice-level feedback field in Airtable) - only outstanding action item from Jan 16 meeting.
- **Not prioritized:** CLI-4475 (Zero-token skip-recent-analysis) - deferred.
- **Pending client input:** Airtable vs Smartly's existing Airtable, Zendesk search term preference, Slack workspace connection, Invoice PDF source (RESTlet).
- **Relevant Links:** [Linear Update](https://linear.app/beam-ai/project/smartly-53afbdea-71fb-419f-ab35-785f8ddc8c92/updates)

### Date of update: 2026-01-21 (POC Deliverables Complete)
- **Major changes made:** All prioritized POC deliverables complete. Revamped Airtable interface with customer selection and invoice filtering. Implemented on-demand analysis (single invoice + batch) to control token usage. Added "Analyze Invoice" button for re-analysis with fresh Zendesk data. Added "Generate Customer Email" button for consolidated customer communications. Created query import via interface. Fixed duplicate invoices (removed 59 duplicates). Fixed column names in scripts (`invoice_comment`, `recommended_action`). Created comprehensive Notion user guide with timing info and FAQ.
- **Sent to Smartly:** Loom walkthrough video, Notion documentation, Airtable interface + database access links
- **SOW items not yet prioritized:** Slack approval workflows, Zendesk ticket creation, automated daily processing (all in SOW but never requested during POC calls)
- **Pending client input:** Airtable vs Smartly's existing Airtable, Zendesk search term preference (email vs CUST ID), Slack workspace connection, Invoice PDF source (RESTlet)
- **Relevant Links:** [Loom](https://www.loom.com/share/6bcaf826cd4d497ab5b0e04a54be7821), [Notion Docs](https://www.notion.so/joinbeam/Agent-Details-and-Information-2ef2cadfbbbc80659e80cf67ec917dff), [Agent Architecture](AGENT_ARCHITECTURE.md)

### Date of update: 2026-01-16 (In-Review Tickets & Cost Optimization)
- **Major changes made:** Worked on CLI-4266, CLI-4265, CLI-4226 (In Review tickets). Added `generated_email` output to Action Classifier for complete email drafts. Added `NEAR_OVERDUE` action type for proactive reminders on not-yet-due invoices. Implemented **skip-recently-analyzed optimization** to reduce credit consumption: invoices analyzed within past 2 days now skip full analysis path (saves ~83% credits). Added `Last_Analyzed_Date` and `Days_Since_Analysis` fields to ScriptData table, updated Data Extraction Tool with `skip_recent_analysis` boolean output for conditional branching.
- **Completed:** CLI-4229 (Jan 14-15 review call scheduled), CLI-4159 (NetSuite decision - using Redash approach). Updated AGENT_ARCHITECTURE.md with workflow diagram, new tool outputs, and implementation status.
- **Beam deployments completed:** Deployed updated Action Classifier prompt, added conditional branch after Data Extraction Tool, mapped `generated_email` and `analysis_date` to Airtable update node.
- **Relevant Links:** [Agent Architecture](AGENT_ARCHITECTURE.md), [Linear Project](https://linear.app/beam-ai/project/53afbdea-71fb-419f-ab35-785f8ddc8c92)

### Date of update: 2025-01-05 (Weekly Update - POC Ready for User Testing)
- **Major changes made:** AR Agent POC complete and ready for user feedback phase (this week). All core functionality delivered: 500-invoice batch analysis validated, Zendesk integration complete, AR agent with prompt improvements deployed, Redash query submission UI built. Token cost: ~20 Beam Credits per task on happy path.
- **Completed this week:** CLI-4228 (500-invoice validation), CLI-4225 (token cost analysis), CLI-4041 (AR agent production), CLI-4040 (Zendesk integration), CLI-4230 (Redash UI)
- **Created:** CLI-4370 (Investigate NetSuite MCP API for long-term integration)
- **Remaining:** CLI-4229 (Schedule Jan 14-15 review), CLI-4226 (proactive reminder category), CLI-4265-4270 (enhancements from Dec 22 call)

### Date of update: 2025-12-22 (POC Review & Next Steps Call)
- **Major changes made:** Review call with Ross, Bernard, and Oliver. Oliver's first detailed look at the agent - positive feedback on the potential to simplify AR workflow. Key enhancements agreed: generate full email drafts (not just talking points), consolidated customer-level communications (one email per customer with all overdue invoices), add "near overdue" status category. User feedback phase begins week of Jan 5 with internal Smartly sync (Bernard to schedule with Oliver, Sophia, Adros), followed by project review with Beam on Jan 14-15. Ross to investigate NetSuite MCP AI plugin before year-end and send Redash query for last month's invoices. Smartly to conduct internal data cleanup post-year-end to remove legacy FX balance items.
- **Relevant Links of documentations:** [Meeting Minutes](meetings/2025-12-22-POC-Review-Next-Steps.md), [Recording](https://fathom.video/share/Nz8JGNxkkssBx5d4hmgMwMVuqBosmyFg), [Transcript](meetings/transcripts/2025-12-22-Transcript.md)

### Date of update: 2025-12-22
- **Major changes made:** Updated Airtable CSV Import script to support dynamic Redash query selection. Script now accepts `RedashQuery` input variable from automation (full URL) instead of hardcoded query. Created new Airtable interface with Queries table where users can add/select queries and click "Run Query" button to trigger import. This enables Ross to submit new Redash queries without code changes. Note: This script only handles Redash → Airtable import; separate script triggers Beam agent tasks per invoice.
- **Relevant Links of documentations:** [Agent Architecture](AGENT_ARCHITECTURE.md)

### Date of update: 2025-12-15 (POC Progress Review Call)
- **Major changes made:** Demo call with Ross & Bernard - POC now at 75% completion. Full agent walkthrough presented: 7-8 step workflow processing invoices through Redash → customer data → Zendesk tickets → pattern analysis → action recommendation → Airtable output. Key decisions: Zendesk scope limited to 50 most recent tickets (was 77+ dating to 2020), Slack integration excluded, adding "proactive reminder" action for invoices not yet due. Blockers: NetSuite direct API still pending (Ross evaluating MCP add-on), multi-email handling needs improvement. Redash query UI moved to Jan 10. Created 7 Linear tickets (CLI-4224 to CLI-4230) for Dec 16-Jan 10 deliverables.
- **Relevant Links of documentations:** [Meeting Minutes](meetings/2025-12-15-POC-Progress-Review.md), [Recording](https://fathom.video/share/4NQzfcSBodyb3LqP971ouikjPYCkJRYz), [Airtable Interface](https://airtable.com/appKK7xXcY6FH9FO1/pagcdHG4ljH2emPwa), [Notion](https://www.notion.so/joinbeam/Agent-v1-demo-15-December-2cb2cadfbbbc8019935df6d21d305dd8)

### Date of update: 2025-12-15 (Weekly Update)
- **Major changes made:** Weekly status review. No client meetings since Nov 26. Development progress: Zendesk UI access now available (blocker resolved), all 5 GPT Custom Tool prompts completed and tested, first successful agent execution on Dec 10 (Invoice INV1300066478 for Pandora Brazil - correctly identified ESCALATE action). Linear tickets: CLI-4155 (Zendesk bulk fetch) completed, CLI-4195 (delete test tasks) completed, CLI-4041 (production agent build) in review. Outstanding: CLI-4159 (NetSuite 400 error - awaiting API docs), CLI-4160 (run on 20 customers), CLI-4161 (identify edge cases).
- **Relevant Links of documentations:** [Agent Architecture](AGENT_ARCHITECTURE.md), [Linear Project](https://linear.app/beam-ai/project/53afbdea-71fb-419f-ab35-785f8ddc8c92)

### Date of update: 2025-12-10 (Evening)
- **Major changes made:** First successful agent execution completed (Task: 226693c1-3296-4052-b4f8-5d0263ae921e). Test case: Invoice INV1300066478 for Pandora Brazil (CUST08827), €884.16 overdue 800 days. Agent correctly identified communication breakdown, Basware registration requirement, and recommended ESCALATE action. Both invoice and customer records updated in Airtable. Retrieved live agent graph configuration from Beam API and documented node IDs, branching logic, and integration references. Created Claude skill `/beam-agent-docs` for generating agent documentation from Beam graph data.
- **Relevant Links of documentations:** [Agent Architecture (updated with live config)](AGENT_ARCHITECTURE.md), [Claude Skill](.claude/commands/beam-agent-docs.md)

### Date of update: 2025-12-10
- **Major changes made:** Completed all 5 GPT Custom Tool prompts for Beam AI agent: (1) Extract Invoice Data, (2) Invoice Analysis Decision, (3) Payment Pattern Analyzer, (4) Action Classifier, (5) Comment Change Evaluator. Each tool uses consolidated output parameters for easier linking between nodes. Updated Airtable automation webhook script to include all new fields (EMAIL, STA_REMINDER_CUSTOMER_CC_EMAIL, STA_REMINDER_CUSTOMER_PRIMARY, Customer_Link_ID). Fixed script to use `selectRecordAsync()` for proper record fetching. Agent architecture document fully updated with all prompts and scripts.
- **Relevant Links of documentations:** [Agent Architecture](AGENT_ARCHITECTURE.md)

### Date of update: 2025-11-26
- **Major changes made:** Progress review meeting conducted. All Nov 19 action items completed. Agent architecture updated: now runs Mon/Wed/Fri at 9 AM UK time, Airtable base created with 1,390 rows, per-row task automation working (each invoice = separate Beam task). Key decision: invoice-level analysis but customer-level communication to avoid data skewing. Defined project milestones (T+10 days from Zendesk access for initial demo). Identified blockers: Zendesk UI access pending security approval, need 5-10 sample test cases, NetSuite 400 error needs debugging.
- **Relevant Links of documentations:** [Meeting Minutes](meetings/2025-11-26-Meeting-Minutes.md), [Recording](https://fathom.video/share/mkQy4wVKCBx5CCztekycuykpzszEzsxh)

### Date of update: 2025-11-19
- **Major changes made:** Technical deep-dive meeting held to review agent architecture. Established data flow: Redash → Airtable → Beam Agent. Confirmed Airtable over Google Sheets for better searchability. Set up Zendesk integration with HTTP header authentication. Identified split-task approach needed for per-customer processing. Discussed risk management with scoped API access and consent workflows.
- **Relevant Links of documentations:** [Meeting Minutes](meetings/2025-11-19-Meeting-Minutes.md), [Recording](https://fathom.video/share/seuoYWzvy4yuh4s_YRW4yrX3YmTwCnYW)

### Date of update: 2025-11-11
- **Major changes made:** Conducted kick-off call with Smartly finance team to understand current AR process and define Phase 1 solution scope. Established communication cadence with weekly working sessions (Sophia & Ross) and bi-weekly full team check-ins. Identified key pain points: manual process handling ~1,000 account lines with capacity for only ~100, fragmented communication data across NetSuite/Zendesk/Slack, and inability to identify customer payment patterns. Decided on human-in-the-loop approach for Phase 1 with email preparation for team review before sending.
- **Relevant Links of documentations:** [Meeting Minutes](clients/Smartly/meetings/kick-off-call-minutes.md), [Recording](https://fathom.video/share/PWXWftX8BG9vGEsAdPrgrLh3pgKpzx3H), [Notion Documentation](https://www.notion.so/joinbeam/Kick-Off-Call-2a82cadfbbbc80b594acc1ea4664f154)

### Date of update: 2025-11-05
- **Major changes made:** Initial project setup completed including Notion workspace creation, Beam platform workspace setup with domain whitelisting, Slack channels created (internal: #solutions-smartly, external: #beam-x-smartly), and team members invited. Linear project created with 18 tickets in backlog. Welcome email sent to client with onboarding form link. Project moved from proposal stage to active setup phase with all foundational infrastructure in place.
- **Relevant Links of documentations:** [Notion Onboarding](https://www.notion.so/joinbeam/Smartly-Onboarding-to-the-future-of-automation-with-Beam-ai-2a22cadfbbbc81e4b1ccdabb5275c152), [Beam Workspace](https://app.beam.ai/0853f6d5-c912-4a47-8101-c965c282d46f)

### Date of update: 2025-11-01
- **Major changes made:** Project proposal created and submitted for Accounts Receivable Automation POC. Defined 3-month timeline with €20,970 budget covering Beam Starter Plan (€990) and agent development services (€18,000). Established technical scope focusing on NetSuite, Zendesk, and Slack integrations with human-in-the-loop controls. Project moved from concept to proposal stage awaiting client approval before kickoff.
- **Relevant Links of documentations:** [Project Scope](clients/Smartly/docs/SCOPE_OF_WORK.md), [Project State](clients/Smartly/project-state.json)

---

*Instructions: Add new updates at the top (after this header). Keep each entry concise with 3-4 line change summary and relevant documentation links.*
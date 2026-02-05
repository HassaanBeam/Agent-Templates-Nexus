# Smartly - Beam AI Agent Solution Workflow

*This document defines the daily agent workflow for Smartly's AR automation based on kick-off call requirements.*

## 🔄 **Daily Agent Workflow**

### **1. Trigger (Daily @ 12:00 PM)**
```
📅 Every day at 12:00 PM
↓
🔍 Agent checks NetSuite for overdue invoices
```

### **2. Data Gathering**
```
📊 Fetch overdue invoices from NetSuite
   - Customer names
   - Invoice amounts
   - Days overdue
   - Payment history

💬 Pull communication history from Zendesk
   - Past customer interactions
   - Last correspondence date
   - Response patterns
   - Communication tone
```

### **3. Intelligent Analysis**
```
🧠 AI analyzes each customer:

Customer A (Disney):
- History: Always pays 60 days late (30-day terms)
- Communication: Sophia had good response last month
- Action: Don't chase yet, wait for 60-day mark

Customer B (FoodPanda):
- History: Usually pays on time
- Current: 35 days overdue (unusual)
- Communication: No recent responses
- Action: High priority - send reminder now

Customer C (Small vendor):
- History: Sporadic payments
- Current: 45 days overdue
- Amount: €50 (low priority)
- Action: Queue for review but not urgent
```

### **4. Decision Branching**
```
🎯 Smart prioritization logic:

IF customer pays consistently late
   AND within their usual late payment window
   → Defer reminder

IF customer is unusually overdue
   AND amount is material
   AND no recent communication
   → High priority reminder

IF invoice has specific issues (PO problems, etc.)
   → Flag for internal review
   → Don't send to customer
```

### **5. Email Preparation (Human-in-the-Loop)**
```
✍️ Agent prepares email drafts:

For Customer B:
"To: customer@company.com
Subject: Friendly follow-up on invoice INV-12345

Hi [Contact Person],
Hope you're doing well. Just checking on invoice INV-12345
for €5,000 which is now 35 days overdue.
This is unusual as you typically pay within 30 days.
Is there anything we can help with?"

📧 Draft sent to Hassaan/Sophia for review
👥 Human decides: Send? Edit? Hold?
```

### **6. Follow-up Loop**
```
🔄 Next day:
- Agent checks if Customer B paid
- If paid → Mark as resolved
- If not paid → Escalate to next reminder level
- Update customer profile with new payment pattern data
```

## 🎨 **What the Team Sees**

### **Daily Dashboard:**
```
📋 Smartly AR - Today's Priorities

🔴 HIGH PRIORITY (Send Now):
- FoodPanda - €5,000 (35 days overdue) - [Draft Email]
- Disney - €2,500 (45 days overdue) - [Draft Email]

🟡 MEDIUM PRIORITY (Review):
- SmallCorp - €150 (40 days overdue) - [Manual Review Needed]

🟢 LOW PRIORITY (Wait):
- RegularClient - €10,000 (25 days overdue) - [Wait until 30 days]
```

## 🔧 **Technical Integration Points**

### **NetSuite Integration:**
- **Aged Debt Report API**: Gets daily list of overdue invoices
- **Customer Payment History**: Tracks payment patterns over time
- **Invoice Details**: Amounts, dates, customer info

### **Zendesk Integration:**
- **Communication History**: All past emails/tickets with customer
- **Response Analysis**: Who responds best to which customer
- **Tone Detection**: Is communication friendly or getting tense?

### **Human Review Layer:**
- **Email Drafts**: Prepared but not sent automatically
- **Approval Queue**: Team reviews before sending
- **Override Capability**: Human can change agent's recommendations

## 🎯 **The Magic**

**Before Smartly:**
- Team manually checks 100 accounts daily
- Limited to high-value customers only
- 900 smaller customers never get attention

**After Beam AI:**
- Agent analyzes all 1,000 accounts daily
- Identifies patterns humans miss
- Prioritizes based on payment behavior, not just amount
- Prepares personalized drafts for human review
- Scales coverage to include smaller accounts

## 📊 **Key Differentiators**

### **Smart Analysis:**
- **Payment Pattern Recognition**: Learns customer habits
- **Communication History Context**: Knows who responded best
- **Risk-Based Prioritization**: Beyond just invoice amounts

### **Human-Centric:**
- **Draft-First Approach**: Never sends automatically
- **Team Wisdom Integration**: Respects human relationship knowledge
- **Escalation Control**: Team maintains final say

### **Scalable Intelligence:**
- **Covers All Accounts**: Not just top 100
- **Adaptive Learning**: Improves over time
- **Consistent Quality**: No human fatigue factor

---

*Last Updated: November 11, 2025*
*Purpose: Solution workflow design for Smartly AR automation POC*
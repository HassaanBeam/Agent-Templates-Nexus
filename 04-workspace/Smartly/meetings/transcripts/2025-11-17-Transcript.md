# Meeting Transcript - November 17, 2025

**Title:** Connect with Beam AI (Ross Cremin)
**Recording ID:** 102064275
**Duration:** ~36 minutes
**Share URL:** https://fathom.video/share/7gkyNx2EtsWDgCPxWGGTBLons6yX28Mk

## Attendees
- Hassaan Ahmed (Beam AI)
- Ross Cremin (Smartly)

---

## Transcript

**[00:00:01] Ross Cremin:** Okay, um, yeah, so, I'll, have you had a chance to log into NetSuite yet?

**[00:00:11] Hassaan Ahmed:** Yeah, uh, I have.

**[00:00:13] Ross Cremin:** Okay, so let's, um, let's get the alien reports to, uh, I'll share my screen as well.

**[00:00:43] Hassaan Ahmed:** Let me just get my phone as well, because I also need to log in and it's asking me for a code for the authenticated code again. Just give me one moment.

**[00:00:52] Hassaan Ahmed:** Yeah, sure.

**[00:00:59] Hassaan Ahmed:** Yeah, Ross, I'm in as well.

**[00:01:53] Ross Cremin:** Do you have a link for this report?

**[00:01:57] Ross Cremin:** Yes, I think you sent it with me.

**[00:02:03] Ross Cremin:** Yeah, so let's sync it the same, so these, let's sync it, let's do 15 million is what we should do, but actually, that's little fun. Yeah, if you want to run it with the same parameters as me.

**[00:02:23] Hassaan Ahmed:** Yes, sorry, can you come again?

**[00:02:25] Ross Cremin:** So run the report with this parameters that you can see on my screen.

**[00:02:30] Ross Cremin:** Yeah, yeah, I can see your screen.

**[00:02:32] Ross Cremin:** Yeah, so we want end of November in this, in the Asa, and we see it in November in the other one, date one. Yeah. Yeah, okay, just we're on the same page. I mean, we can't see much from this because it's not the latest data, so, yeah, so basically everything is massively overdue because obviously we're in sandbox. But yeah, so this is basically the report we use in our agent. So this is the agent analysis. You can see what we do is we copy and paste this report into this tab here. And then at the start of each month, we run that report and put it into this tab.

**[00:03:20] Hassaan Ahmed:** Okay.

**[00:03:23] Ross Cremin:** And so this tab, so because we all would take this report to the end of the month, it doesn't really change during the month. Okay. Because the only reason it would change is if we have any, the overdue, the only reason the overdue amount might change is if we retrospectively change a due date of an invoice. Because it's because 30 days plus. Because in the middle of the month, nothing will ever land in that month as due, like a new invoice, because it's always 30 days plus. So anyway, so we, yeah, so currently we have this and this is sort of. I think we've kind of discussed the problems before. It's very static. We've got like comments here. It doesn't really analyse the customers in an analytical way. It's very much what's in our head and like what's in the Coltac here you can see in P. So it's very much up to them to remember things about the customer and what the customer's like and how responsive they are. So yeah, it's very manual and this is what we're trying to change.

**[00:04:31] Ross Cremin:** So if we go to, so I have, so we do have, like I showed you, we do have in Redash the tables for NetSuite. So this is what I'm trying to get into it to help, to help, um, give, give you this, the, like the API and the docs. So I've asked, I've asked, I've asked internally, and I've also asked our specialists externally as well, what their thoughts are, basically, to say, like, right, we want to reproduce this report. We want all of the data that you need to replicate this report. What do they think is the best way, whether it's just, like, the database tables that I'm going to show you now, or whether they have another method, like another API method, or whatever. So, yeah, so we're waiting, we're waiting on those to come back. And, but in the meantime, what I've done is, yeah, so basically, I've gone through what we currently have in the system. And basically, I can do almost all of the data needed to replicate that currently, like, with a database query, but we're currently missing.

**[00:05:58] Ross Cremin:** So, if I show you. Yeah, so I've done, I've put the data as at the end of November, which is what we currently look at, and most of the differences, these are just FX differences, because FX is slightly different between NetSuite and the Redash, but yeah, so what we're finding is the big differences are where an invoice has been partially paid, and so I've got anything except how to figure out if an invoice has been partially paid, what's the remaining due amount? So at the moment, the report just has the gross, so for example, for this one, the report shows us 16K is due, But actually it's $1,400 because part of it's been paid. So that's another question I have with the specialists on how we can do that, how we can move that out. But then, provided we get that, would it be sufficient to have these database tables? And then we could be, could we use that as a, as a starting point, if we can get you access?

**[00:07:35] Hassaan Ahmed:** I think we can definitely take this as a starting point, but I'm also looking at it in a perspective that how can I make an automation out of it, right? Because if I am making, because if I am making an automation, how that automation is ideally supposed to run in the, the, so, so essentially one, obviously it needs to be a repeatable task and it needs to be a repeatable task. As you said, for example, there are, let's say a thousand invoices, right? So we need to run that on a thousand invoices that, that already makes the automation worthwhile.

**[00:08:09] Ross Cremin:** So that's, that's good.

**[00:08:11] Hassaan Ahmed:** Now the question then comes in that first, because I've also sort of heard you when you were sort of explaining this and also the other day as well, when you discussed and I was sort of on the drawing board as well. And what I had a couple of questions before I can sort of answer you, I would say convincingly, which is that, so how, how we sort of look at automation, sort of when you see a task or whatever is that, for example, at what points do we want, like what the, first to get it clear, what the automation is supposed to do.

**[00:08:48] Hassaan Ahmed:** What the automation or the AI agent is supposed to do is that if we receive the overdue amount of a particular client, the agent is then supposed to go into the database. Now, that database can come from, let's say, Zendesk, I think you guys mentioned the other day, right, or communication history, the agent is supposed to now go into Zendesk, let's say, look into the communication history with that particular customer over the past three months, and then figure out over this conversation that if this is a customer who pays on time or does not pay in time, and even if they do not pay in time, which is, let's say, 30 days, if they do not pay in time, what is the amount of days, that this customer pays in, and then let's say the amount of days comes in as 40 days, so then the agent comes back and says that, what's the overdue time of this customer, is it less than 30, 40 days, or more than 40 days, if it's less than 40 days, the agent does nothing to that customer, and moves on to the next customer, if it is more than 40 days, we end up sending them a reminder that, hey, based, also based on our conversation and type of relationship, we end up sending them, like, the tonality would change based on a relationship with the client or with the customer. And then using that, we end up responding to the customer saying that, Hey, this amount is overdue. Please send us this, this, this. And we also take into account the number of reminders that we've sent that customer. So from what I understand in a, in a very, like this is actually what the agent is supposed to do.

**[00:10:23] Ross Cremin:** Am I correct? Yeah.

**[00:10:27] Hassaan Ahmed:** So now the, now the question that is, sort of, I would say that I have been thinking about, and I haven't been able to sort of wrap my head around is that when exactly is this agent or this automation supposed to run? Is it supposed to run start of, sorry, just to sort of complete my question for more context. Is it supposed to start at the start of each month? Let's say when you sort of put in this data into Google sheets, right. For a monthly data, or is it supposed to run? Every single day in the morning, checking that customer.

**[00:11:04] Ross Cremin:** Yeah, so every day, ideally, but obviously resource permitting. So I imagine it's going to be a couple of, two or three times a week, I imagine. So maybe like a Monday, Wednesday, Friday, for example. And so basically you're right exactly like what you described here. That's like one example of what we might look for. But I think also, I think once we start to analyze this data, I'm hoping we can get insights that we didn't even, we're not even thinking of. So the days late that you mentioned, that's just one thing we've already thought of. But yeah, I'm hoping to get insights from this process to look into things that we're not even thinking of. But yeah, ideally what you want is say Monday morning, this runs, say it runs at maybe midday because that gives us a few hours to allocate some payments. From the weekend. So it runs a midday and then, yes, it goes through the customers, the overdue customers. So basically this list here. Again, resource dependent, like depending on how many tokens it uses up. We'll obviously have to probably narrow down the parameters. But yeah, ultimately what it's going to do is it's going to go through each of these priority customers from the highest priority to the lowest priority. each one and say, and investigate it. And then next to it, it's going to have, it's going to have, right, these are the action points.

---

*Transcript fetched via Fathom API*
*Generated: 2025-12-09*

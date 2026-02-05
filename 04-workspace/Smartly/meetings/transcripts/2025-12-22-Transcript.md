# Meeting Transcript: POC Review & Next Steps

**Date:** December 22, 2025

**Attendees:**
- Hassaan Ahmed (Beam AI)
- Ross Cremin (Smartly)
- Bernard Mansour (Smartly)
- Oliver Huston (Smartly)

**Recording:** [Fathom Link](https://fathom.video/share/Nz8JGNxkkssBx5d4hmgMwMVuqBosmyFg)

---

## Transcript

**[00:00:01] Hassaan Ahmed:** Hey, Bernard, how are you?

**[00:00:03] Hassaan Ahmed:** good.

**[00:00:03] Hassaan Ahmed:** How about you?

**[00:00:04] Hassaan Ahmed:** Good as well.

**[00:00:05] Hassaan Ahmed:** Sorry, I think this will be more of a repeat of the last session, but I have already made a few changes, so we can sort of go through that.

**[00:00:14] Hassaan Ahmed:** Let's wait for Oliver and Ross to join in.

**[00:00:16] Hassaan Ahmed:** Yeah, they should be joining in a bit.

**[00:00:28] Ross Cremin:** Hello.

**[00:00:30] Ross Cremin:** Hi, Ross.

**[00:00:32] Hassaan Ahmed:** Hi, I'm I'm Ross.

**[00:00:34] Hassaan Ahmed:** are you?

**[00:00:35] Hassaan Ahmed:** Thank you.

**[00:00:36] Hassaan Ahmed:** How are you?

**[00:00:36] Hassaan Ahmed:** I'm good.

**[00:00:37] Hassaan Ahmed:** I'm good as well.

**[00:00:38] Hassaan Ahmed:** Good as well.

**[00:00:39] Hassaan Ahmed:** So before starting, as always, I hope you guys are okay with the note taker being here.

**[00:00:45] Hassaan Ahmed:** No problem.

**[00:00:46] Hassaan Ahmed:** Awesome.

**[00:00:46] Hassaan Ahmed:** And Ross, Bernard, this will be more of a, as we had discussed, more of a repeat of last week's session.

**[00:00:53] Hassaan Ahmed:** I've already made a few changes, but it would be maybe a bit of a repeat.

**[00:00:59] Hassaan Ahmed:** In there as well, because we wanted to catch Oliver up to the speed, but some of the changes that we had discussed, I've already sort of made those as well.

**[00:01:10] Hassaan Ahmed:** So to start with, let's just go through some of the stuff that we started with last week, and then I'll just take you guys through what's the progress that I've made since.

**[00:01:22] Hassaan Ahmed:** And Oliver, this is mainly for your reference, which is that, so I compared the statement of work that Ignacio had shared with me and what you guys have decided with him, and I compared it with what we've already achieved.

**[00:01:34] Hassaan Ahmed:** And I've sort of now gone through everything that is sort of what we had decided and then what we've already been able to do.

**[00:01:43] Hassaan Ahmed:** Percentages may be here or there, but more or less, I think we've achieved quite a lot of the things that we had set out to achieve.

**[00:01:51] Hassaan Ahmed:** Obviously there's always room for improvement and we thought because it's only been all, I think we had a kickoff on 18th of November.

**[00:01:58] Hassaan Ahmed:** So I would say in a month or so.

**[00:01:59] Hassaan Ahmed:** Yeah.

**[00:02:00] Hassaan Ahmed:** I think we've already made decent progress and now, especially post the Christmas break, we can sort of then go into a phase where we can have even more active communication by the thanks for that guys.

**[00:02:09] Hassaan Ahmed:** think you guys have already been the best in that regard, but even then I would say, yeah, I mean, our post Christmas week, we'll probably have a bit more back and forth in terms of what needs to be improved, what's the content that needs to be improved and so on and so forth.

**[00:02:23] Hassaan Ahmed:** But without further ado, so in terms of the NetSuite integration, Ross, as we discussed last week, because there's some security issues there as well as connecting to NetSuite is a bit challenging.

**[00:02:37] Hassaan Ahmed:** Right now we're using Redash, but one of the things that I've already found another solution or I've created another interface, which allows you to every single time you have a Redash query, put it in, just press a button and the agent will start running automatically.

**[00:02:53] Hassaan Ahmed:** And you'll end up having an analysis of all the invoices there, there and then.

**[00:03:04] Oliver Huston:** Ross, what's the logistical challenge of connecting, integrating next week?

**[00:03:08] Ross Cremin:** So Staria suggested that we go straight to the MCP AI plugin, which I just haven't got to yet.

**[00:03:17] Ross Cremin:** So yeah, I've installed it in Sandbox, but I haven't really looked into it properly yet, so I still need to do that.

**[00:03:24] Oliver Huston:** So we can do some workarounds to try and test Beam for the time being, but the idea is that we could still use the Netsuite integration going forward, it?

**[00:03:34] Ross Cremin:** Yeah, so at the moment we're using NetSuite via Redash.

**[00:03:38] Ross Cremin:** Yeah, okay.

**[00:03:38] Ross Cremin:** So it's up to date, but there's still some quirks around like partial payments and stuff like that.

**[00:03:44] Ross Cremin:** But we're still, at least we're still using the same customers, for example, and everything that we're using and that we're reviewing, like live.

**[00:03:54] Oliver Huston:** And so like things like billing, like contact email addresses, like so primary and secondary.

**[00:04:00] Oliver Huston:** Is that typically come from NetSuite?

**[00:04:02] Oliver Huston:** So like, are we taking that up?

**[00:04:04] Oliver Huston:** So that was all just essentially going into Redash to then pull out of it.

**[00:04:08] Ross Cremin:** Yeah, gotcha.

**[00:04:09] Oliver Huston:** Good work around, but it obviously will lead to more processing power, right?

**[00:04:16] Oliver Huston:** If you've got to go through two APIs rather than one.

**[00:04:20] Oliver Huston:** Yeah, yeah, I think I'm just, yeah, there's more, you can manipulate it more as well if you go direct.

**[00:04:25] Ross Cremin:** But I think, yeah, think it's, Staria made a good point that rather than try and do what we're doing all over again with multiple tables, try and get the MCP, they recommended the MCP.

**[00:04:38] Ross Cremin:** So, yeah, I want to try and get that done before the end of the year.

**[00:04:43] Ross Cremin:** Okay, cool.

**[00:04:44] Oliver Huston:** Right.

**[00:04:45] Hassaan Ahmed:** So until we sort of doing that, because we have the Redash and the API there as well.

**[00:04:50] Hassaan Ahmed:** So I've been working with Redash and I think generally because it's essentially the same data that we're getting from NetSuite, we sort of started analyzing using that data.

**[00:04:59] Hassaan Ahmed:** Right.

**[00:04:59] Hassaan Ahmed:** Thank

**[00:05:00] Hassaan Ahmed:** Zendesk has already integrated, we are now going through, what we had discussed earlier, initially I had put in no limitations on the number of tickets I'm fetching, but now in order to make this, now that I've almost processed like 200 different invoices, what I've seen is that a lot of the times we're just hallucinating the agent because we're giving it information from five years back, because how Zendesk integration, if you look at the agent here, works is that we not only search for tickets, we didn't search for conversations, so search for tickets, then it's consolidated all the ticket IDs, and then I search for comments.

**[00:05:37] Hassaan Ahmed:** Now what's the difference here?

**[00:05:39] Hassaan Ahmed:** The difference here is that, for example, you have a conversation, creates a ticket ID.

**[00:05:43] Hassaan Ahmed:** Now that ticket can have, end up having a thread of 15 emails, but it's all consolidated into a conversation.

**[00:05:51] Hassaan Ahmed:** So now I've placed the limit in there, which is that I'll be fetching 40 of the latest ticket IDs.

**[00:05:58] Hassaan Ahmed:** This, this does not, we're know.

**[00:06:00] Hassaan Ahmed:** Keep mind, this does not mean conversation, it takes itself, so it can end up having a thread of 100, or a thread of 10, which essentially means that you're having 400 different emails being exchanged.

**[00:06:13] Oliver Huston:** And then, let's play that through, like, in the most part, there won't be a conversation or what will be related to an issue, like a PO needing something, you know, so, like, theoretically, no customer should have more than a couple of dozen, you know, like, I'm just thinking, they'll have more than, no more than one or two threads open at any point in time.

**[00:06:34] Oliver Huston:** One, there might be an open invoice that, you know, you've got five or six invoices, sort of, that have its own thread.

**[00:06:41] Oliver Huston:** The only customer that could even come close to, like, 40 different conversations would be one on, like, campaign level billing, which would be, like, an Uber, where there might be a whole different strand of things.

**[00:06:49] Oliver Huston:** But even that, I would struggle to see how you would get, you know, like that, I guess what I'm trying to say is we're capturing the full extent of the open balance by going that far back, right?

**[00:06:59] Oliver Huston:** right.

**[00:07:00] Hassaan Ahmed:** Yeah, but the thing is that we're actually getting quite a bit, even earlier today I saw an instance because what I'm using here is as email identifier.

**[00:07:10] Hassaan Ahmed:** So I've gotten three fields.

**[00:07:12] Hassaan Ahmed:** There's email where there's like several number of emails there, but I need one singular email based on which I'm searching Redash and also searching Zendesk for that matter because Zendesk is accepting one email.

**[00:07:25] Hassaan Ahmed:** So I've been using this primary, this customer email primary here.

**[00:07:30] Hassaan Ahmed:** And there have been instances where I've actually been receiving 70 different threads.

**[00:07:35] Hassaan Ahmed:** And then of those, I'm taking the latest 40 ones, because let's say the 77th is way back in 2021, which we probably would not be needing.

**[00:07:45] Hassaan Ahmed:** And additionally for context, we already have this data, which sort of shows us the number of days it's overdue, the number of average payment late days and so on and so forth.

**[00:07:55] Hassaan Ahmed:** But coming back, so we've already integrated with Zendesk and we sort of on average,

**[00:08:00] Hassaan Ahmed:** What I've seen through the tickets, we're at least going through almost on minimum of 10 tickets at all times, which is which ends up being a overall in terms of tell you about the threads, it's about almost 15 to 20 exchanges that we're going through on average for each invoice.

**[00:08:21] Hassaan Ahmed:** I've already also created LLM enabled tools already, where we, I'll show you in detail, but we're sort of analyzing the payment patterns, the bounce emails, the system issues, and so on and so forth, communicate, we're also drafting communications on how, what's the, because this is something that we had discussed, and you can tell me if there are certain templates, if there are not templates, right now, I'll show, later on, I'll show you what I'm already posting back.

**[00:08:49] Hassaan Ahmed:** There's also escalation logic that I've sort of built in, where we've classified actions as no actions, soft reminder, standard reminder, firm reminder, and so on and so forth.

**[00:09:00] Hassaan Ahmed:** And we're posting all of these comments right now in Airtable, but we can also do it as a comment on the Zendesk ticket.

**[00:09:08] Hassaan Ahmed:** The issue there is that even for that particular invoice, there are times when there are multiple tickets.

**[00:09:13] Hassaan Ahmed:** So I just need to know which Zendesk ticket I'm supposed to post it back to.

**[00:09:17] Hassaan Ahmed:** If you guys still give me that, we can post it back as a note to Zendesk.

**[00:09:21] Hassaan Ahmed:** But I'll also share with you the interface that we've sort of built that I can hand it over to you guys, which already has, uh, sort of all the information, uh, just, uh, before sort of taking questions, uh, how it's sort of going to work, uh, is this, so basically, Oliver, you will have an interface like this, um, if in here, I'll, you'll be, we'll be storing some of your previously run queries that I can give, this can end up having more information as well.

**[00:09:52] Hassaan Ahmed:** If you want to run a query, that is all that you've already run, or you, we can always run it on Monday, Wednesday, Friday, as we are.

**[00:10:01] Hassaan Ahmed:** And if you say there's a query which contains invoices that you need analyzed and you want it to run on demand, you can always just click this plus button, give a name to the query, put in the query here, and then you just press this button right now, I've disabled it because I did not want a thousand integrations to be flooded onto the platform right away.

**[00:10:22] Hassaan Ahmed:** Uh, but, uh, how it works is once, once it, whenever we sort of turn the switch live, you press this button and as soon as you press this button, we end up getting all the invoices from Redash and each invoice starts going through this flow.

**[00:10:40] Hassaan Ahmed:** Uh, let's go through a sample flow.

**[00:10:42] Hassaan Ahmed:** Let's say, let's go through this one that I've just run.

**[00:10:47] Hassaan Ahmed:** Uh, how it works is as soon as we receive basically all the details that you're sending out from Redash, uh, or all the, we sort of receive every single one of those points here.

**[00:10:58] Hassaan Ahmed:** And now once we've received these.

**[00:11:00] Hassaan Ahmed:** This information points from Redash, what we sort of do is we extract all the information and sort of put it into specific items that we sort of want to put in.

**[00:11:10] Hassaan Ahmed:** We go to Airtable and we fetch not the information of this particular invoice, but also the information of this particular customer that we received.

**[00:11:19] Hassaan Ahmed:** And what, let's say, what are the scripts or what are the invoices attached to this customer?

**[00:11:23] Hassaan Ahmed:** how many invoices they have, what's the general max overdue dates, the days that this customer has at until now, the total overdue euros that they have, and the typical payment days that they generally have.

**[00:11:37] Hassaan Ahmed:** Then I go out and I fetch, and this is the input that I use, which is in this case, for example, the primary email was mentioned as Facebook at Pandora.net.

**[00:11:46] Hassaan Ahmed:** And I fetch all the emails that sort of mentioned this, and they end up being around 156 different emails that mentioned this on Zendesk.

**[00:11:58] Hassaan Ahmed:** So what I do is I.

**[00:12:00] Hassaan Ahmed:** So fetch the latest 40, once I've fetched those, I consolidate all of these ticket IDs and I fetch all those conversations, um, in here, uh, if you see here, there's 40 different tickets and we fetch all the entire conversation from these particular tickets.

**[00:12:19] Hassaan Ahmed:** And once we fetched all this conversation, we analyze what's the payment history behind this particular customer, uh, and how we sort of end up having this payment summary, this customer insights.

**[00:12:33] Hassaan Ahmed:** And again, these can be as detailed as, as we want them to be, uh, we sort of end up having a payment behavior analysis, the dispute analysis on what the claims have been.

**[00:12:43] Hassaan Ahmed:** And then we start placing it back to a particular invoice that is there in question.

**[00:12:49] Hassaan Ahmed:** And that is when we sort of relate this back.

**[00:12:52] Hassaan Ahmed:** So for example, we generate that in this particular invoice, uh, this is X amount of days overdue.

**[00:13:00] Hassaan Ahmed:** This exceeds the typical pattern for this particular customer, which is, let's say, 100 days, customer is always late, what's high, what's the risk, and so on and so forth, and also we end up generating talking points as well, so as I said, I can end up generating an entire email if you have a certain template, otherwise right now, I'm generating these talking points on, let's say you're reaching out to them, these are the points that you should, that you can be talking about, in your email or communication with them, and how you guys look at it is that I have created an interface for you guys, which basically, sorry, there's a lot of airtables, it ends up looking like this, that you can end up selecting any customer here, so for example, let's select, let me just select a customer, let's select this customer here, let's you can end up putting a customer here, you'll see,

**[00:14:00] Hassaan Ahmed:** All of their invoices and all of their invoices will have, if you click on any of these invoices, you'll see all the talking points and also all comms.

**[00:14:09] Hassaan Ahmed:** For example, now we have an example of a skip, so you can see that why are we skipping active resolution is already within process, action resolution is in pain.

**[00:14:20] Hassaan Ahmed:** All invoices are being credited and consolidated, contact XXX, specific invoices, 924 days overdue, but is being replaced by a new invoice, and we get the invoice ID as well.

**[00:14:32] Hassaan Ahmed:** And we see the root cause, we see next step as well, and then there you can essentially see all the invoices for this customer and what's the analysis of that particular invoice based on the conversation that we've sort of fished for them.

**[00:14:46] Hassaan Ahmed:** But what I've also recently added is this pie chart of sorts, I can also maybe bring it up a bit, which basically tells you for this particular customer, how many invoices are there to be skipped escalated.

**[00:14:59] Hassaan Ahmed:** And when we see...

**[00:15:00] Hassaan Ahmed:** Start having more categories such as high risk, low risk, skip.

**[00:15:06] Hassaan Ahmed:** think Bernard, you also mentioned a new category to be added, which was, let's say the customer is close to overdue invoices or close to their average, but has is not, even if it's before skip, we sort of flag that or something right now.

**[00:15:21] Hassaan Ahmed:** I think the query is returning us only the invoices that are already overdue, but that's a category that I'm yet to add, but I will be adding that.

**[00:15:30] Hassaan Ahmed:** I'm off starting tomorrow, but as soon as I'm back or maybe probably tonight, I'll end up adding that category from our side.

**[00:15:37] Hassaan Ahmed:** So if, if the query that Ross is sending out involves something that involves invoices that are not overdue yet, I can end up scraping those as well, going through them, and also updating their status accordingly, as you said, as you had sort of suggested.

**[00:15:59] Hassaan Ahmed:** So yeah, I think that's the.

**[00:16:00] Hassaan Ahmed:** End of my monologue.

**[00:16:01] Hassaan Ahmed:** I think Ross and Bernard have already gone through this, but even then, if you guys have any questions, or mainly Oliver, if you have any questions, happy to answer them.

**[00:16:10] Oliver Huston:** I mean, on the surface, that's got some real potential to, like, I mean, just, I mean, having all that information there ready to go, right, is going to save a lot of time.

**[00:16:22] Oliver Huston:** I think, a couple of things, thinking, when you talked about, like, the email, the next steps, I think that's something I'd like to continue working on around, like, okay, there's all this data behind it.

**[00:16:33] Oliver Huston:** Like, definitely, what are we going to do about it next?

**[00:16:35] Oliver Huston:** Because there's, typically, the artillery is, I mean, there's a whole heap of manual stuff that the team is doing to get to this point.

**[00:16:41] Oliver Huston:** Like, they then will go and draft an email, or they'll reach out to the CS person or something.

**[00:16:47] Oliver Huston:** And so, I think, like, having, like, what do we do with this, I think, is really good.

**[00:16:51] Oliver Huston:** And having a proposed, you know, escalate, here's your proposed escalation email to this contact.

**[00:16:55] Oliver Huston:** So, I think we can work on that after the, you know, break.

**[00:17:00] Oliver Huston:** So I think that's definitely something we should look at.

**[00:17:04] Hassaan Ahmed:** Sorry, I tend to end up losing the points.

**[00:17:08] Hassaan Ahmed:** So I'll just try to respond to you right away.

**[00:17:11] Hassaan Ahmed:** Because we have the talking points.

**[00:17:13] Hassaan Ahmed:** This is like, I would say, maximum 20 minutes of work for me.

**[00:17:17] Hassaan Ahmed:** And we can end up having an entire drafted email in here as well.

**[00:17:22] Hassaan Ahmed:** Similar to talking points, I can end up having a new field for generated email.

**[00:17:27] Hassaan Ahmed:** And there will be an email that will address all these talking points.

**[00:17:30] Hassaan Ahmed:** Okay.

**[00:17:31] Oliver Huston:** The other thing I'm just thinking, because it looks like we've got this analysis done at the invoice level, which makes sense, because that's typically how things work.

**[00:17:40] Oliver Huston:** I'm thinking around the communications.

**[00:17:42] Oliver Huston:** And this might, I don't know how easy this is.

**[00:17:44] Oliver Huston:** But in theory, if there's one customer which has seven overdue invoices, we probably want to have one email with the seven invoices that are overdue in it, as opposed to having seven different strands.

**[00:17:56] Oliver Huston:** So that might be the next stage as well.

**[00:17:58] Oliver Huston:** So you've got all of this analysis at the end.

**[00:18:00] Oliver Huston:** But then the follow-up is like, hey, we've still got these seven invoices overdue.

**[00:18:04] Oliver Huston:** What are we going to do about it?

**[00:18:06] Oliver Huston:** So I guess that's the other part as well, just to make sure that, you know, no one wants to get seven emails with the same subject matter, but like, you know, like it's the same thing that we had when we were thinking about Dunning because our old Dunning tool used to be at the customer level and our current Dunning tool is at the invoice level.

**[00:18:22] Oliver Huston:** And we were like, well, who cares?

**[00:18:24] Oliver Huston:** They'll get four emails of chasing.

**[00:18:27] Oliver Huston:** But when you're actually trying to personalize your responses, the more that you can kind of like, you know, Okay, this is something that we can also have.

**[00:18:37] Hassaan Ahmed:** I will end up have, I can end up creating a similar interface or maybe something around here as well.

**[00:18:44] Hassaan Ahmed:** So I'm already putting out a comment on the customer, which is like, and if you see here in the flow, what I've done is basically, I always check that if the customer the comment on the customer does that in

**[00:19:00] Hassaan Ahmed:** Is that does that work?

**[00:19:01] Hassaan Ahmed:** Or should it be updated?

**[00:19:03] Hassaan Ahmed:** And why that works is that every, every single time it's supposed to be updated, I create a new comment and post it to the customer.

**[00:19:10] Hassaan Ahmed:** So I can now expand on it, and create a consolidated email with details of all the services that I think consolidated email gets on the customer level, I think that makes sense.

**[00:19:24] Oliver Huston:** The other thing that I'm wondering, and I'm just thinking about how this might come out in practice where you've got like, just say a customer paying 10,000 euros a month, and then there's, you know, four invoices that are 10,000 euros, but then there's also another five invoices from historic where there's small amounts that are like, you know, 50 euros left because of, say, FX, or because they withheld or something.

**[00:19:50] Oliver Huston:** Like in theory, we want to really, and this is getting into the real weeds of information, so maybe we don't need to think about this, but I don't want the, distraction.

**[00:20:00] Oliver Huston:** These are the main invoices.

**[00:20:01] Oliver Huston:** Like, effectively, we want to prioritize the amounts that are overdue, the highest amounts overdue.

**[00:20:06] Oliver Huston:** When we're collating, it's like, hey, you've got these invoices, we need you to pay this.

**[00:20:11] Oliver Huston:** And like, not them getting caught up in like, well, we paid this amount for you, 391 days ago for this amount.

**[00:20:19] Oliver Huston:** And I focusing on the wrong things.

**[00:20:22] Oliver Huston:** Like we want, and if we're at the invoice level and we combine absolutely everything, I just know that in our historical overdues, there's something, Bernard, you know this, there's lots of little amounts that we haven't necessarily cleared out because the FX difference and stuff like that.

**[00:20:40] Oliver Huston:** So, you know, us chasing them on that might distract them from actually getting the current ones that we need to collect.

**[00:20:48] Oliver Huston:** Sorry, I'm waffling a little bit.

**[00:20:49] Oliver Huston:** I'm not being very clear, but hopefully.

**[00:20:51] Oliver Huston:** I get it.

**[00:20:52] Hassaan Ahmed:** The only issue I see there, honestly, is because for the agent, the only source of truth is basically the data that we provided.

**[00:21:00] Hassaan Ahmed:** That's right.

**[00:21:01] Oliver Huston:** I think what we then do is, and this is a Ross Berno point, after year end, we need to do a real big cleanup of our overdue balances and anything that's essentially tiny little amounts, over 300 days, all those stuff, we get rid of it.

**[00:21:14] Oliver Huston:** We clean it all up.

**[00:21:16] Oliver Huston:** So effectively, when the tool comes through and automates all of the stuff, it doesn't go and see those as overdue needing collection.

**[00:21:22] Oliver Huston:** We just have to do a big exercise.

**[00:21:25] Ross Cremin:** Yep.

**[00:21:25] Ross Cremin:** Yeah.

**[00:21:27] Bernard Mansour:** But we can deal with that internally.

**[00:21:29] Oliver Huston:** So you don't need to do anything on that one.

**[00:21:31] Oliver Huston:** We just need to make sure that the data it's providing is as clean as possible.

**[00:21:36] Oliver Huston:** Right.

**[00:21:37] Hassaan Ahmed:** And I think generally, that's what we've built.

**[00:21:41] Hassaan Ahmed:** I think it looks very small in terms of when we present it, but there's quite some work that's gone into it.

**[00:21:46] Hassaan Ahmed:** But I'm happy to hear what you guys sort of want to say come the first week of January, or the second week of January.

**[00:21:53] Hassaan Ahmed:** I already, already have a couple of things on my plate.

**[00:21:56] Hassaan Ahmed:** For example, Bernard had mentioned the new status.

**[00:21:59] Hassaan Ahmed:** That's something that.

**[00:22:00] Hassaan Ahmed:** That shouldn't take a lot of time.

**[00:22:01] Hassaan Ahmed:** The drafted email is also there.

**[00:22:03] Hassaan Ahmed:** Uh, again, not something that would take a lot of time.

**[00:22:05] Hassaan Ahmed:** I think I'm back on next Thursday.

**[00:22:09] Hassaan Ahmed:** So by Friday, I think I should be able to wrap all of the, these two or three things up Ross.

**[00:22:15] Hassaan Ahmed:** You are also asked me about the tokens that are being consumed per task.

**[00:22:19] Hassaan Ahmed:** Uh, we've actually rebranded that to beam credits, but on average, uh, what I've calculated is it's around 15 beam tokens, beam credits that are being consumed per task.

**[00:22:34] Hassaan Ahmed:** Uh, but with that being said, uh, I'll have to revive, go into confirm because we're still testing this, this can increase or decrease because, because it's also dependent on what LLMs we're using, um, in terms of for context and so on and so forth, right?

**[00:22:51] Hassaan Ahmed:** So we might end up having to use, uh, more advanced LLM, which will end up costing more tokens or we may be good with a simpler LLM.

**[00:23:00] Hassaan Ahmed:** Because we probably don't need an advanced one.

**[00:23:03] Hassaan Ahmed:** So right now I'm tweaking those things, but right now it stands at around 15 beam credits per task.

**[00:23:10] Hassaan Ahmed:** Yeah.

**[00:23:11] Ross Cremin:** Okay.

**[00:23:12] Oliver Huston:** And is every task done at one of those that flow thing down?

**[00:23:18] Oliver Huston:** Is that one task or is that like 10 tasks per customer?

**[00:23:21] Oliver Huston:** Like how does it work?

**[00:23:22] Oliver Huston:** Um, so every invoice is one task.

**[00:23:25] Hassaan Ahmed:** Um, and I say on average, I'm essentially calculating something that comes from the top and goes through all the way to the bottom.

**[00:23:32] Hassaan Ahmed:** Um, now when we are in production, I'll, I intend to add another branch here, for example, an invoice is already catered for, and we don't need to cater to it.

**[00:23:42] Hassaan Ahmed:** Look into it until let's say the 15th of January, 2026.

**[00:23:48] Hassaan Ahmed:** And then Ross runs the query again, and that invoice comes up.

**[00:23:52] Hassaan Ahmed:** So I intend that that invoice goes and is not catered to just a comment is added in there.

**[00:23:57] Hassaan Ahmed:** Yeah.

**[00:23:58] Oliver Huston:** We don't, we don't.

**[00:24:00] Oliver Huston:** We're going to run the whole process if we don't need to, so to speak.

**[00:24:03] Oliver Huston:** Exactly.

**[00:24:03] Hassaan Ahmed:** So I intend to add that branch in here as well.

**[00:24:06] Hassaan Ahmed:** So obviously there's that caveat too.

**[00:24:09] Hassaan Ahmed:** But on generally looking at the happy flow is 15 credits from here to here.

**[00:24:16] Hassaan Ahmed:** Okay.

**[00:24:17] Hassaan Ahmed:** Yeah.

**[00:24:18] Oliver Huston:** Well, once you've got a general sense of what LLM we need and get into the ad data, we'll have a look just to make sure.

**[00:24:25] Oliver Huston:** mean, all of this is sort of we want to make sure it's sustainable growth and things and make sure we know how much it's going to cost us when we're in sort of paying for the tokens or sorry, the band credits model as well.

**[00:24:36] Oliver Huston:** So we just would be just good to understand that.

**[00:24:38] Oliver Huston:** Yeah.

**[00:24:39] Oliver Huston:** The only other thing I don't think we've talked about here and one thing around that comms to the email writing and various things.

**[00:24:48] Oliver Huston:** One thing that we could potentially explore in the future is how we use Slack internally with this as well.

**[00:24:55] Oliver Huston:** So some of the, you know, at a certain point, do we want it to try and...

**[00:25:00] Oliver Huston:** Like, send a draft a ping with the attachments to the CS org, like the relevant CS owner.

**[00:25:07] Oliver Huston:** And in that way, because email is how we communicate with our external stakeholders, but we quite frequently use Slack internally.

**[00:25:15] Oliver Huston:** So that could be the next phase of how we, you know, how we take this information further to further draw it.

**[00:25:22] Hassaan Ahmed:** Yeah, for us, it's totally doable there.

**[00:25:25] Hassaan Ahmed:** I think there are around two or three agents internally as well that we're using, or demo agents that we're using that already employ Slack.

**[00:25:33] Hassaan Ahmed:** So if you give us the right, let's say customer person name, who we're supposed to send the message to, that's all we would need.

**[00:25:40] Hassaan Ahmed:** And we can add it.

**[00:25:42] Hassaan Ahmed:** I think the formatting is something that Slack does not support, as well as attachments, but we can totally list out the invoices or stuff like that.

**[00:25:50] Hassaan Ahmed:** That's something that's we can, so yeah.

**[00:25:54] Hassaan Ahmed:** Okay, cool.

**[00:25:56] Oliver Huston:** I think it's great.

**[00:25:58] Oliver Huston:** It's great to see this.

**[00:26:00] Oliver Huston:** They come to life.

**[00:26:00] Oliver Huston:** not really useful.

**[00:26:02] Oliver Huston:** I see there's lots of lots of potential there.

**[00:26:05] Oliver Huston:** Still, obviously, the work we need to do, and guess Bernard, you're probably looking at it going, God, this is just going to add more work to my life.

**[00:26:12] Oliver Huston:** But I think I can see how this is going to simplify your world if you just have that or your talking points, the history, how we deal with things.

**[00:26:22] Hassaan Ahmed:** So what I now intend to do with it is sort of maybe we can have a call sometime around 6th of January or 7th of January.

**[00:26:31] Hassaan Ahmed:** By then, I'll make all these changes.

**[00:26:33] Hassaan Ahmed:** And what I would want to do is especially I want to deploy it in the hands of, let's say, Bernard and Sophia in the sense that they can maybe go through some of the latest invoices.

**[00:26:43] Hassaan Ahmed:** I can tell them which invoices to go through or whatever.

**[00:26:45] Hassaan Ahmed:** We can decide on that or maybe Ross can give me a new query and we can try the query run as well.

**[00:26:50] Hassaan Ahmed:** I actually just tried it and ended up having to delete a thousand tasks because I hadn't planned on them landing onto the platform, but all good.

**[00:26:59] Hassaan Ahmed:** So maybe.

**[00:26:59] Hassaan Ahmed:** So maybe.

**[00:27:00] Hassaan Ahmed:** Let's say, if Ross can give us invoices from the past month or so, as soon as we can test the entire flow, have the latest comments, and then Bernard and Sophia can essentially go through them, give us feedback that this email does not work, this comment does not work, it does not help us, and whatnot.

**[00:27:18] Hassaan Ahmed:** Because now, how I see this is that initially, obviously, we had the project for three months, but I would obviously want to wrap it up as soon as we can, right?

**[00:27:26] Hassaan Ahmed:** And the way, the way forward I see here is that I make these three or four changes that we've discussed, and then we basically go into a phase where you guys review it, you guys tell me, Hassan, this needs to be longer, shorter, this is incorrect, inaccurate, can be anything.

**[00:27:43] Hassaan Ahmed:** And then I sort of make those fixes in order to ensure that I end up making it accurate, per se.

**[00:27:50] Hassaan Ahmed:** So that's how I'm looking at it, so maybe by 6th, 7th, 8th of January, not, I think it would be mid-second week of January.

**[00:28:00] Hassaan Ahmed:** I you're something, but basically we can connect then, I'll have these changes, I'll hand it over to you, essentially add you, all of you guys to Airtable, this interface and all, you can search for customers, you can look at those invoices, I can give you like a help material on how to search and whatnot.

**[00:28:18] Hassaan Ahmed:** I think it's quite easy because you can search by customer.

**[00:28:21] Hassaan Ahmed:** I'll try and add a functionality to search by invoice as well.

**[00:28:25] Ross Cremin:** How does the URL work?

**[00:28:28] Ross Cremin:** So for example, if we're looking, if we're using our usual tracker, can we set up a link, a hyperlink to go like directly to the invoice in the interface?

**[00:28:45] Hassaan Ahmed:** Directly to the invoice, you can directly come to this interface, and then you can also go directly to the, and if basically you can share this link anywhere, and then it will directly link you to the invoice provided that whoever is using that as access.

**[00:29:01] Hassaan Ahmed:** But I'm not sure if that answers the question.

**[00:29:03] Hassaan Ahmed:** Yeah, if you go to this tab, yeah, okay, so.

**[00:29:07] Ross Cremin:** So we did this created invoice, and then this can be hyperlinked anywhere.

**[00:29:11] Hassaan Ahmed:** okay.

**[00:29:12] Hassaan Ahmed:** And it can always be fetched.

**[00:29:14] Hassaan Ahmed:** Let's say as a reference, if you want to paste it somewhere, you can paste it.

**[00:29:17] Hassaan Ahmed:** You'll click it below.

**[00:29:19] Hassaan Ahmed:** So basically, let's say if it's this, if I open it in another tab, it would open up as the entire record in here.

**[00:29:28] Hassaan Ahmed:** Yeah, okay, okay.

**[00:29:30] Ross Cremin:** Yeah.

**[00:29:33] Hassaan Ahmed:** So what I'll do is I'll prepare this help guide on how to use maybe the CS team, and then the reconciliation team then can essentially end up using it.

**[00:29:43] Hassaan Ahmed:** Maybe we can give them a few days where they can constantly keep on coming back to me with feedback.

**[00:29:50] Hassaan Ahmed:** This work doesn't work.

**[00:29:51] Hassaan Ahmed:** If we can decide on a feedback channel, if it's email, or we already have the Slack group, or maybe in order to not to bug everyone with it, we can create a set.

**[00:29:59] Hassaan Ahmed:** do this.

**[00:30:00] Hassaan Ahmed:** channel where we sort of discuss all all these things and then I can make all the all those changes whatever you guys suggest I'll collect all the feedback and make the necessary changes I think we'll have we'll need to have a couple of those rounds and then we'll be we should hopefully be good to go but that's how I'm looking at it but if there's anything that you guys have in mind now or later on as well we can cater to that too yeah I'm thinking on timeline so we'll be well I'll be I'll be focusing on month end up until the 9th of January um and I think maybe some other people in the team might be able to respond with some things but I think we're probably aiming for like the second third week of January probably to I think the week of the 12th certainly will be much much clearer than the week of the 5th just in terms of getting through the year end and things um but I I'm conscious of like Bernard and in the Yeah

**[00:31:00] Oliver Huston:** The credit collection sort of guys probably less involved in, so Sophia and Bernard probably have a bit more capacity in the week of the 5th than anyone else.

**[00:31:09] Oliver Huston:** So we could definitely get some starting points sort of start there, but then we reconnect, sort of have touchpoint sessions the week of the 12th.

**[00:31:17] Oliver Huston:** And I'll try and find some time to have a look at things as well.

**[00:31:20] Oliver Huston:** don't know if I've got access, but I can actually have a play around and go and see what feedback we need, what else we need.

**[00:31:28] Hassaan Ahmed:** Got you.

**[00:31:29] Hassaan Ahmed:** So I'll make all these changes, share all this material via Slack, and then obviously you guys have the calendar link you can book in anytime that you guys feel comfortable with.

**[00:31:40] Oliver Huston:** Why don't we aim for something around from like the 14th or 15th of January, and then that way that gives, hopefully Ross will have been at least a couple of hours in the first early that week to have a look.

**[00:31:52] Oliver Huston:** I'll have, I'll have a bit of time and then Sophia and Bernard will have a bit of time as well.

**[00:31:57] Oliver Huston:** And then if we need to add anyone else in the AR team to.

**[00:32:00] Oliver Huston:** But we can, but yeah, can, that probably if we find a calendar, like some, maybe like Wednesday the 14th or so, that might be the best.

**[00:32:09] Oliver Huston:** Yeah, that works for me.

**[00:32:10] Hassaan Ahmed:** It's just that, I mean, obviously for me, I would want to try and deliver the results and add value as soon as I can.

**[00:32:16] Hassaan Ahmed:** Yeah, yeah, for sure.

**[00:32:17] Oliver Huston:** Well, what we can do is we put that into heaven in person, but what we can also try and do is provide some feedback during the week of the 5th as well.

**[00:32:25] Oliver Huston:** And kind of just, we'll use the Slack channel to try and, and so maybe what we can do, Bernard, is maybe we just do an internal sync sometime in the week of the 5th, just for a 15-minute sync, just to see how things are going.

**[00:32:37] Oliver Huston:** And if you, and we don't need Hassaan to go into that, but we can at least sort of have a, have a bit of a live demo with the Smartly guys.

**[00:32:46] Oliver Huston:** And then, yeah, we'll, we'll through any feedback or questions that we've got from there.

**[00:32:52] Oliver Huston:** So, so yeah, so like Ross, do you want to put in a calendar link with Hassaan for the 14th?

**[00:32:56] Oliver Huston:** And then Bernard, do you want to put in just an internal sync with Smartly?

**[00:33:05] Hassaan Ahmed:** So if there's anything that you guys need, any questions, we can always connect async as well.

**[00:33:13] Hassaan Ahmed:** Feel free to ask anything that you guys need.

**[00:33:16] Hassaan Ahmed:** I'll share the conversation points like I always do, probably later tonight, but I'll share all of these things so we can always go back to the recording, to the meeting minutes and so on.

**[00:33:26] Hassaan Ahmed:** Yeah.

**[00:33:27] Hassaan Ahmed:** Yeah.

**[00:33:28] Bernard Mansour:** So, Hassaan, we will have a call on the 5th.

**[00:33:32] Oliver Huston:** Just internal, Bernard, if you, me, Sophia, and Adros as well, so we can talk through some of the things and then we'll set up a call with Hassaan on the 14th.

**[00:33:42] Oliver Huston:** Okay.

**[00:33:42] Bernard Mansour:** And just two quick points from what I saw from the agent that came up to my mind.

**[00:33:47] Bernard Mansour:** Is it possible, because mainly we're going to be looking by the customer number when we need to take invoices, is it possible to have, like, many customers?

**[00:33:57] Bernard Mansour:** Can I add, like, I don't know, 12?

**[00:33:59] Bernard Mansour:** If there's...

**[00:34:00] Bernard Mansour:** If I know that many of those customers are pretty straightforward, they only have one invoice and I want BMAI to give me email templates for many clients.

**[00:34:11] Bernard Mansour:** Can this be happening or should I go one by one by the customer?

**[00:34:15] Hassaan Ahmed:** So what I can do is I can make a customer specific.

**[00:34:19] Hassaan Ahmed:** I'll do two things.

**[00:34:20] Hassaan Ahmed:** I will try and add multi-customer into the interface that we already have.

**[00:34:25] Hassaan Ahmed:** But because we already, as Oliver mentioned, we'll be probably drafting the email.

**[00:34:31] Hassaan Ahmed:** But so what I'm going to be adding is I'll add a separate interface for the customer only interface as well, where you'll see email to be sent to the customer and you can search for multiple customers there.

**[00:34:43] Hassaan Ahmed:** Um, and then I'll also be sent at least from mine, I can generate an invoice, an email for that particular invoice as well.

**[00:34:50] Hassaan Ahmed:** You may or may not use it, that's obviously your choice doesn't take a lot of time, but I'll try and add this multi-customer thing.

**[00:34:57] Hassaan Ahmed:** It depends on if the A table in.

**[00:35:00] Hassaan Ahmed:** The interface allows me to do that, but I'll try and find a way around it.

**[00:35:03] Hassaan Ahmed:** If I can, then we can definitely have it.

**[00:35:06] Hassaan Ahmed:** Okay.

**[00:35:06] Hassaan Ahmed:** One last thing.

**[00:35:09] Bernard Mansour:** So in the agent, can I tell the agent, let's say there is some invoice that we know we have issues with internally, and I don't want to speak about it with the client.

**[00:35:18] Bernard Mansour:** Can I tell the agent, can I write the agent, hey, disregard this invoice and focus on the other open invoices?

**[00:35:27] Hassaan Ahmed:** No, because right now we're already doing this analysis per invoice basis.

**[00:35:32] Hassaan Ahmed:** So if you disregard an invoice, that's probably need to be disregarded from the NetSuite slash Redash side that it doesn't get sent to me.

**[00:35:40] Ross Cremin:** Yeah, I think we could do that on the NetSuite side somehow and put some kind of tag on it in NetSuite.

**[00:35:50] Ross Cremin:** So that to say, just like ignore from, ignore from BMI processing.

**[00:35:55] Ross Cremin:** Okay.

**[00:35:56] Oliver Huston:** Yeah.

**[00:35:57] Bernard Mansour:** All right.

**[00:35:58] Bernard Mansour:** All right.

**[00:35:59] Bernard Mansour:** And in the meantime, what else?

**[00:36:00] Hassaan Ahmed:** Also try is, I've already had this discussion with the team on our end regarding MCPs, but I'll also be looking into the API endpoints for NetSuite probably starting January because once this work is done and you guys are sort of discussing it among yourself and going through the results, I can take that time to sort of look into the NetSuite issue a bit more because initially we had discussed that it's more of a P1 rather than P0.

**[00:36:28] Hassaan Ahmed:** now that we've done with most of the P0s, I can move to this one and look in and try and tackle this as well.

**[00:36:36] Oliver Huston:** Yep.

**[00:36:37] Oliver Huston:** Awesome.

**[00:36:38] Hassaan Ahmed:** Awesome.

**[00:36:38] Hassaan Ahmed:** I think then guys, that wraps it.

**[00:36:40] Hassaan Ahmed:** Have a good weekend.

**[00:36:42] Hassaan Ahmed:** Merry Christmas.

**[00:36:43] Hassaan Ahmed:** And Happy New Year.

**[00:36:44] Hassaan Ahmed:** Thanks, Hassaan.

**[00:36:45] Oliver Huston:** Merry Christmas.

**[00:36:46] Oliver Huston:** New Year.

**[00:36:46] Oliver Huston:** Yes.

**[00:36:47] Oliver Huston:** Thank you.

**[00:36:48] Hassaan Ahmed:** Good talk to you next week.

**[00:36:49] Ross Cremin:** Thanks.

**[00:36:50] Ross Cremin:** Thanks.

**[00:36:58] Ross Cremin:** Happy New Year.


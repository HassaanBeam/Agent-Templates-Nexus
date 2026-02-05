# Meeting Transcript - November 26, 2025

**Title:** Connect with Beam AI (Ross Cremin)
**Recording ID:** 104506395
**Duration:** ~46 minutes
**Share URL:** https://fathom.video/share/mkQy4wVKCBx5CCztekycuykpzszEzsxh

## Attendees
- Hassaan Ahmed (Beam AI)
- Ross Cremin (Smartly)
- Zsófia Borbála Szucsné Oláh (Smartly)
- Oliver Huston (Smartly)
- Tarun (Smartly)
- Lance (Smartly)

---

## Transcript

**[00:00:00] Hassaan Ahmed:** Hi, Sofia.

**[00:00:01] Hassaan Ahmed:** Hello, Tarun.

**[00:00:04] Hassaan Ahmed:** How are you?

**[00:00:06] Hassaan Ahmed:** All good.

**[00:00:07] Zsófia Borbála Szucsné Oláh:** We had little snow finally.

**[00:00:10] Hassaan Ahmed:** Oh, really?

**[00:00:11] Zsófia Borbála Szucsné Oláh:** How are you doing?

**[00:00:12] Hassaan Ahmed:** I'm good as well, good as well, but no snow here. So, yeah. I mean, yeah, I mean, I it's like 20 degrees or something.

**[00:00:26] Ross Cremin:** Hello. Hi, how you How are you?

**[00:00:34] Hassaan Ahmed:** How's it going? All good here, Lance?

**[00:00:37] Ross Cremin:** Yeah. Awesome.

**[00:00:39] Hassaan Ahmed:** So, let's get started. Would Oliver be joining us?

**[00:00:46] Ross Cremin:** He, maybe we can kick things off and he'll join after, yeah. Awesome.

**[00:00:52] Hassaan Ahmed:** So, I'll just share my screen, go through the action points from last week and then, I'll start. Hey, Oliver. Hey, come on. Oh, good, I just starting with the call, so I think you're right in time, so what I'll do is, I have a few things to discuss today, or small, minor updates that I think I've been able to figure out from my site, and discuss it internally as well, I think, one of the blockers that we have, had as well, I'll take you through that, I think let's start from last week's action points, and then let's take it further and get on it, so this is, I had mentioned the action points, immediate, I have, I think, Ross, I did share the webhook for the agent with you, right? If not?

**[00:01:40] Ross Cremin:** Yeah, so I, I found, so I found it, and I, I, I called, I was looking at integrations, so, but I'm not sure about the web, what you need, what you need, what was the purpose of the web, I'm sorry? Uh, yeah, so we, we were discussing about the webhook, so that, like, you can directly the sender

**[00:02:00] Hassaan Ahmed:** But, I'm not sure what context was there for the Redash integration setup, but I've already done it, so I don't, yeah, so this is something that I've already done, if you want to, let's say, send it directly via, from Redash to the Beam Agent, you can use this, but, yeah, so I will, but I've already created the action for it, so I, like, we're running the query already, but let's say we get to a point where the, where we can get, I think what we were discussing was that we get to a point where you can, that's the month changes, and with the updated data, you can directly send it to the web, so then, this is where you can use this web for, yeah, I see, okay, yeah, so, cool, and then, the second was, send November, overdue CSV file, this is something that's also done, then we had Ross to create beam.smartly account, this was, I think, for Zendesk, but, we've now gone on with your, account,

**[00:03:00] Ross Cremin:** Right, Ross? Yeah. Cool.

**[00:03:04] Hassaan Ahmed:** Again, with Zendesk, so this is also done with Zendesk API key with HDB header authentication, because I think we already have the action for it, so we don't need the header with HDB header authentication details, because key is already there, and the action is preconfigured. If we need more, we'll do that. Then the technical development, Create Airtable Base, that's something that I've done, I'll take you through what I've done on Airtable. Verify Zendesk Plan, Support, Drop, Note. This is something that I need to do, I haven't been able to do, but I'll take you through the current, this is among the current things that I need to do in terms of how Zendesk will play out on. And for that, I needed a couple of things, and I just, I thought we'll just discuss this in today's call. Yeah. So Zendesk create stuff, I'll skip from the action points here, because everything that was supposed to be done from your side is done.

**[00:04:00] Hassaan Ahmed:** So, coming back to one of the blockers that we discussed last week, I've now made some changes to the agent, and how the agent now works is that, like we discussed the other day, we will basically have the agent running, at least as of now, every two days, which is Monday, Wednesday, and Friday, so I have now the agent running, as you can see, every 48 hours, we can start with like 9 a.m. British time, the agent, how this would essentially work is, that every day, every other day, let's say, every Monday, the agent would wake up, it will take the query that, that you've provided me with Ross, and it will send it to Airtable, and now what I've done on Airtable is that, I have created the query on Airtable, I'll just show it to you from here, I have it here, so how it would work is that, I'll receive, it will receive the information from Beam, will will everything, I'll

**[00:05:00] Hassaan Ahmed:** And the script and all the data would be populated here. As you can see here, there's like 1390 rows that we discussed that you sort of showed me that exist in the database based on the query that you shared. So all those records sort of end up coming in here. And as soon as the record come in here, what I do is I run another script, which the biggest issue that we sort of discussed last time was that I want every single one of these to hit as a separate task on Beam, which was a bigger issue on why we sort of also going to A-table. So now I've also solved that via this because now I've created an automation where every single row is now essentially a separate task for me here. So basically every time it runs, it understands that from this A-table, it's not a, let's say, branch for the query run. It's a branch where the customer record is to be analyzed and the customer is to be looked into. And once it sort of recognizes that, it goes on to extract information for the customer and goes to Zendesk, which is where my next conversation point comes in. But before I go to go there, I'll stop here and take any questions with the approach so far.

**[00:06:18] Ross Cremin:** Uh, yeah, so we've split, we've split the list up by, by line items. So in my side, but you did, did you say that we can, we can re-aggregate that back to the customer level?

**[00:06:30] Ross Cremin:** Yeah, so I, I have split it based on the row and yes, we can aggregate, aggregate it on the customer level.

**[00:06:38] Hassaan Ahmed:** And that, that is also because I went through the data and more of the time that I spent last week, with sort of go through the data. And the idea was the same, that if to understand like how the data has been populated, is it based on the invoice or is it based on the customer data? We can do both. We can re, because it's essentially similar to Excel, but just updated.

**[00:06:59] Ross Cremin:** Yeah.

**[00:07:00] Hassaan Ahmed:** So we can have it on the basis, merge it on the basis of customers as well, fetch for all customers, we can do everything that we want.

**[00:07:09] Ross Cremin:** Yeah. Sorry. Yeah.

**[00:07:13] Hassaan Ahmed:** So then moving on. So once we have the data, we, I can have every, let's say, as you said, every row sort of hitting, hitting on the platform. And now I have a question with Zendesk.

**[00:07:28] Ross Cremin:** So I went through the API documentation for Zendesk.

**[00:07:31] Hassaan Ahmed:** And we can create a note, we can create a data, create a task. I can also post an update. So then I have, with Zendesk, I have one request and one question. The request there is that while you have connected here, it sort of, what would allow me to test it better, would be if you can sort of, even if you can provide me one of your credentials, because I will need to access Zendesk to confirm that if the information that I'm extracting is sort of what exists on Zendesk. And similarly, if you're posting something back as a note or something, it's actually being posted back. So I'll need access to the platform itself.

**[00:08:07] Ross Cremin:** okay, yeah, okay, I can, yeah, I can look into that, yeah. Yeah, so that's one.

**[00:08:15] Hassaan Ahmed:** And then this next is the question, yeah.

**[00:08:18] Zsófia Borbála Szucsné Oláh:** Sorry, one option, the same way I have upgraded Ross to be a staff member, same way I think with your email address, it can be done for you, Hassaan, as well. Okay.

**[00:08:37] Hassaan Ahmed:** So, yeah, I mean, then I will, I will need Ross, like the Zendesk URL on which I'm supposed to log in and credentials for Ross, right?

**[00:08:46] Zsófia Borbála Szucsné Oláh:** Yeah, we can look at the options on this as well, because I'm probably, I'll probably go back to security and see what the, what their thoughts are as well.

**[00:08:59] Ross Cremin:** Maybe, maybe it is. Maybe we do just go for the beam at Smartly, because obviously you need to be able to see what's going on when you're testing it, so yeah. Got it, got it. Sure thing.

**[00:09:14] Hassaan Ahmed:** Yeah, whatever it sort of, obviously the security agrees with, there's that. And then the second thing is the question that I had, because I think obviously it's now, I think it's been around two weeks that we've kicked off. We've done, we've done with the agent skeleton and how we want to draft it. And now I sort of want to move towards getting some results or sort of showing you some guys that, hey, okay, this is the agent that we've sort of seen. But now this is what the insights we're getting out of it. For that one, I would need Zendesk. And the second thing that I wanted to confirm was, how I am looking at it currently is, and just let me, just confirming my approach, is that basically I am going to get this transaction ID, which is obviously the unique identifier. Now, do you want the reports to be on a customer level or on a transaction level or an invoice level in the sense that maybe it's the same customer, but he has multiple invoices. I'm not sure if that's also true or not.

**[00:10:14] Hassaan Ahmed:** Yeah, so the same.

**[00:10:16] Ross Cremin:** So we contact customers on the customer level, but we want to analyze them on the invoice level because that's where the granular data is. That's where we can see, because if we start to average out the invoices, then I think it will start to skew the data, like the averages and everything, and it won't make sense. So we need to look, for example, like when a customer can have like a half a million, well, a hundred thousand invoice that's not overdue, but a ten thousand euro invoice that is overdue. But then if we try and average those out, it might, it might skew the data. So, yeah. So, We want to look at it on an invoice level, because we want to look at these due dates and everything, but then, yeah, when we aggregate that, we want to aggregate that on a customer level then, so we can send one, we send one communication event for that customer.

**[00:11:18] Ross Cremin:** Okay, got it.

**[00:11:19] Hassaan Ahmed:** So just then comes the follow-up question, which is that, for example, if we take this customer here, he has around 29 invoices in the, in the database here now across these 29 invoices. So what, what I'll do is basically, I will go through the communication history for this customer. I will analyze that if there are any updates on this, but because every single invoice that's landing in here, all of them are overdue, right, because they have obviously overdue here, so every single one of these invoices overdue and we'll, we'll essentially see that if there's any update regarding this invoice. And then on an invoice level, I'll populate that, and then similarly on an, at least from a data perspective, what I'm also sort of, I think, should be doing is that in the agent, I'll put in a step where I'll go and see if the, like, if there are unique, but I think I'll just get to that later because then that would be just me, me, me, complicating.

**[00:12:24] Hassaan Ahmed:** So scratch the last sentence, but yeah, so I'll go through Zendesk, I'll see if there's any updates based on the invoice itself, and then for a customer, want, you want me, for you, so for example, I'll add in two columns here, in here, let's say we're speaking about data, so I'll add in two columns here, insert field to the right, yeah, so one would be comment on invoice, another would be, again, a text field, but comment on customer. So the comment on customer would obviously, obviously it would be the same, let's say same insight for the customer for all the invoices, but for that particular invoice, the comment would be changed, right?

**[00:13:16] Ross Cremin:** Right.

**[00:13:16] Hassaan Ahmed:** So now we need access to Zendesk because see, on how the data is structured there in terms of communication as well, because, I would need to, for example, we have this customer here, customer number, I don't know which one we searched for. Yeah. So this, we have this customer here. So I'm not sure on Zendesk, if you guys communicate in a way that, let's say this invoice is, let's say not to be touched. We, we're not reconciling this one. Is that sort of information available there? Because that is your, what, sort of would need to be, would be the sort of insights that you're looking for, right? Because if, if there is no communication based on the invoice, category, we're Then invoice related insights would probably have nothing because then all the communication will be based on the customer that he pays 10 days late. But if now, for example, this customer, we seeing that his invoice is late by how many days? think it's, yeah, 872 days. So now if the invoice is delayed, do we then look into it? we, I think, yeah, so see if there is some communication on how, what we can do about it.

**[00:14:35] Hassaan Ahmed:** Yeah, definitely.

**[00:14:36] Zsófia Borbála Szucsné Oláh:** There will be communication. And I think if an invoice is disputed, it's also mentioned on invoice level and not on customer level.

---

*Transcript fetched via Fathom API*
*Generated: 2025-12-09*

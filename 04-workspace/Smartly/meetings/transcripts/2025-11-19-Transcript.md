# Meeting Transcript - November 19, 2025

**Title:** Connect with Beam AI (Ross Cremin)
**Recording ID:** 102746267
**Duration:** ~40 minutes
**Share URL:** https://fathom.video/share/seuoYWzvy4yuh4s_YRW4yrX3YmTwCnYW

## Attendees
- Hassaan Ahmed (Beam AI)
- Ross Cremin (Smartly)
- Zsófia Borbála Szucsné Oláh (Smartly)
- Oliver Huston (Smartly)

---

## Transcript

**[00:00:00] Hassaan Ahmed:** Sorry. Oh, yeah. Okay. Okay. Then I think let's wait for a couple of minutes. I have a few things prepared. Those will be the major sort of talking points for today's call. I don't think we need the entire 45-minute slot, but I generally keep the 45-minute as a template because at times it's in and around that and maybe we end up utilizing the entire slot as well. I think let's just wait for a couple.

**[00:00:33] Zsófia Borbála Szucsné Oláh:** I know that the Ross Athletes is joining for sure.

**[00:01:03] Zsófia Borbála Szucsné Oláh:** It's insane that next week is the last week of November, like, time flies.

**[00:01:16] Hassaan Ahmed:** Oh, sorry, I'm muted. I'm saying time does, certainly, but I think we started, like, 11th. Hey, Ross. Hi.

**[00:01:25] Zsófia Borbála Szucsné Oláh:** Hi, sorry about that.

**[00:01:26] Ross Cremin:** Just, I was just working with security to try and get you the data access. I think, I think it's almost there. Yeah, hopefully by the end of the week, we'll get, we'll be able to give you some kind of, some kind of access or exposure.

**[00:01:44] Hassaan Ahmed:** Good. So I think Oliver is here as well. Hi, guys. Hi. So the idea for this call is going to be that I just take you through what we've built as an agent skeleton so far. In terms of how the data would be ingested, what the plans are, etc. Ross, by the way, thank you for the call earlier this week, massively helping. And you're of the few clients that actually has been able to, like, who's connected with me twice in the same week. So thank you for the responsiveness. Generally, it's the other way around. I'm pushing the clients to do it faster. But yeah, not here. Always helps because the more responsive that you are, obviously, the more urgency there would be on my side, right? So thank you for that, first of all. And then let's get right into it. I have some questions, something, a couple of, like, generally the structure sort of prepared for you. I've already started working on optimizing the prompts already, but obviously that will require, I would say, more work when I sort of get a hold of the data myself.

**[00:02:50] Hassaan Ahmed:** So we have this here already. I'll just collapse it. So maybe you guys can now see it here. The idea. So this is basically what I feel the overall question, I'll take you through the agents, I have some questions, I have some current understanding, some comments, et cetera, et cetera, as I was telling Sophia as well, we probably would not need the 40-45 minute call entirely the slot, so maybe by the end I'll just give you guys a couple of minutes to rest as well before your next call, but I generally put this in because it ends up taking in and around that time, so quickly getting to the point, I think I've already given a lot of a lot of preface to the novel itself, so I'll just get to the point.

**[00:03:34] Hassaan Ahmed:** So, the current understanding, Ross, as we discussed, was that maybe this will probably be, like the agent will probably get triggered by a redash query, actually researched on this a bit, in the sense that redash does sort of, once we've set up the query for redash and it's working fine, we can end up setting web hooks as well, so I can give you the webhook to the Beam agent, and then you can, you can set up periodic as we discussed that ideally it's daily, but provided on what's the token consumption and resource constraints, we can also do Monday, Wednesday, Friday, but both can be done.

**[00:04:13] Hassaan Ahmed:** Once the query on Redash is ready, you can sort of, I'll just actually once, because now I have the agent, for the note taker, I'll put it as an action point on myself that I'll share the webhook with you already. So that you can, we can end up receiving the data on this. So that's great. Then the second is that, beam agent goes through and for me and generally the process understanding is obviously, I think I started writing it here, but then I thought I'll just show you the agent itself.

**[00:04:45] Hassaan Ahmed:** So, so how it's going to work and bear in mind that this is with the, with the assumption or with the caveat, that somehow I'll manage the data in terms of, I receive. One data per task call, so basically this entire flow. That I'm going to show you is going to work for each customer. Yeah. So let's say your report has a thousand customers, the flow is going to work a thousand times.

**[00:05:11] Hassaan Ahmed:** Yeah, I think so. Yeah, just a quick one.

**[00:05:13] Ross Cremin:** So in the data, you'll have the, there'll be a customer ID number. Yeah. And so that's what we currently, that's what we currently categorize our, like base our allocation on. And then, yeah, and what I imagine is like, I think like we said in the call, we might, we might have to throttle like the top 20 or something like that, depending on the, on the, on the, the, many tokens are used, that kind of thing. And then just a quick one as well. So I think what we can, what I can send you today is I can send you, I should be able to send you a CSV of, of what the data will look like and, and show you exactly like how to get there. It's not perfect yet because we still, I still haven't worked out how to account for partial payments is number one. Two is the, what's number two? Yeah, okay, yeah, I think that's the only caveat, actually, is the thing, and that will be based on November, as at November, so it's the same view that we're looking at, like, currently, like, in the live, kind of, operational workflow that we do. So, yeah, so I'll ping you that over after this call, and then, and then we can, hopefully, then, you can start to input some actual, real-life data.

**[00:06:30] Hassaan Ahmed:** Awesome, yeah, mean, even if the data, right now, as you said, is not perfect, you're giving me the data, it would already be a good starting point for me. So, how it works is that, basically, I just put this in as a filler node, if it's coming by a webhook, we will not need this step. As soon as the data comes in, I'll change the step to something where I will, I'll be extracting the unique identifier that I'll be using for the Zendesk customer ID to get the customer communication, in the sense that. I'll go to the details of the customer and see what are the communication history. For that, I need to research on the API, but from what I need to complete my research, from what I see currently, I would need the customer ID on Zendesk or customer email. So the data that you're sending me would need to have, like, need, somehow I need to receive one of these two things that's also mapped exactly the same on Zendesk, in the sense that, because I need to go and look for that particular customer's communication history on Zendesk.

**[00:07:34] Ross Cremin:** we, and Sophia can confirm, I think, but we put the customer ID in the subject, don't we, I think, in Zendesk. So yeah, the customer ID, it's actually, like, it's the ID, like the 10-digit ID, and then, like, the actual customer name, but I think what we can do is, like, truncate the ID, so it's just the ID. And then we just search for that in the subject, because the customer name can technically change over time, but the ID will obviously stay the same. So, yeah, this should be an easy match.

**[00:08:11] Ross Cremin:** Awesome.

**[00:08:12] Zsófia Borbála Szucsné Oláh:** Yeah, and sometimes the name is too long also in admin, so it will get shortened in NetSuite. Yeah, fair enough.

**[00:08:19] Hassaan Ahmed:** I think that should help. Once I receive the data, as I said, and Zendesk Access, I'll need to try both. Ideally, like the way I've also seen the API docs, it should work. But we can't be a hundred percent sure until we sort of receive the access. So how that would work is basically I'll try both, I'm planning on doing two things. I'm planning on getting all the user information of that, or all the customer information of that customer. And then I'm also planning on getting all the communication history of the past three months for that customer. Both those things I've checked by API, both these things are possible. And now I just need the right inputs. So even if I receive, as you said, the customer. I can get information from the customer on Zendesk, and then because I'll be getting information of the customer, getting communication history will be possible right away.

**[00:09:10] Hassaan Ahmed:** So that's the plan will be basically for each customer that you mention in your data. I'll be fetching both these things from Zendesk. Profile of the customer on Zendesk, communication history of the past three months. Once I do that, we'll analyze the payment patterns via a GPT-based node or LLM-based node. Basically, what I'll do is I'll compare it between a couple of LLM models and see what gives me the best result. Obviously, that's something that I need to do under the hood. But essentially, I'll be analyzing the payment patterns and customer responsiveness based on this communication history and the type of customer as well.

---

*Transcript fetched via Fathom API*
*Generated: 2025-12-09*

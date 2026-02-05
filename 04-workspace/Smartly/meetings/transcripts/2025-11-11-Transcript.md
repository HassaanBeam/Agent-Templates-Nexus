# Meeting Transcript - November 11, 2025

**Title:** Connect with Beam AI (Oliver Huston) - Kick-off Call
**Recording ID:** 100664823
**Duration:** ~53 minutes
**Share URL:** https://fathom.video/share/PWXWftX8BG9vGEsAdPrgrLh3pgKpzx3H

## Attendees
- Hassaan Ahmed (Beam AI)
- Oliver Huston (Smartly)
- Ross Cremin (Smartly)
- Zsófia Borbála Szucsné Oláh (Smartly)
- Bernard (Smartly)

---

## Transcript

**[00:00:00] Hassaan Ahmed:** We'll be going through it and some introductions as well. I think we should start with that. So the name is Hassan. I think you could already see that with the Google Meet Ike. I'll be your solutions architect for this call. The idea would be that basically, obviously, I'll be building the agents for you. I would bug you quite a lot with at times important and at times possibly stupid questions. Yeah, so I'll probably be bugging you a lot with the agents. I will need some support with primarily the integration part, because how we can connect it. I would obviously take you through how the platform works, et cetera, et cetera. I wouldn't do those details, but over the period of time, we'll sort of do that. But essentially, the help I would require is connections, where which information is being parked, what do we want to pick from where, and identification of the edge cases as well. I think as we progress, there will be some cases that we obviously identify later on. We'll try and I'll try and get as much information from you guys beforehand as I can, so that that sort of leads us to a faster integration of plots as well.

**[00:01:05] Hassaan Ahmed:** I think let's obviously all over the course of this call, I already have the Miro board prepared and stuff so we can discuss that in terms of the cadence that we want to have for this project. And yeah, I started with introduction but went to the project itself.

**[00:01:21] Hassaan Ahmed:** Yeah, it's great. Good to get it over there.

**[00:01:24] Oliver Huston:** So yeah, just brief intros from outside. So you've got, I'm in London-based but I'm in Helsinki this week with the Helsinki-based team. So I'm Oliver, I oversee Smartly's finance team and I'm joined by members of our finance operations slash accounts receivable team. So Sophia?

**[00:01:45] Zsófia Borbála Szucsné Oláh:** I'm Sophia, based in Helsinki and I'm leading the accounts receivable team. Yeah.

**[00:01:51] Hassaan Ahmed:** and I'm Bernard.

**[00:01:52] Bernard:** I'm in accounts receivable team.

**[00:01:54] Oliver Huston:** I guess receivable there and then Ross in London.

**[00:02:00] Ross Cremin:** Yeah, I'm based in London, and I primarily obviously invoiced in, but also reaching out into like general AR and other finance systems as well.

**[00:02:11] Ross Cremin:** Cool.

**[00:02:13] Hassaan Ahmed:** Awesome. That works. I already went through the document that you guys had shared. I think that already gives me quite a lot of information on how you want to proceed with it. There are some questions that I have, but I will rather start from generally just introducing you guys to, what we'll be doing, how we'll be doing, going about it. I have a couple of examples just to take you guys through the platform as well on how the platform works. I think I've already invited you guys to the platform. I think Ross has already joined it, a couple of other guys as well. And yeah, anytime you have any issues with Slack communication, I think all of you guys have joined the Slack itself, but maybe the organization needs to approve your joining of the space until then, feel free to sort of ping me directly. On if you guys have any questions, any issues that you might face with the Notion documentation or sort of logging on onto the platform, you can already basically, while I'll be creating the agents for this particular use case, you can always create your own agents, or you can sort of create your own workspace, et cetera, et cetera. Any help you that you need. I'm here to sort of answer all the questions as well.

**[00:03:22] Hassaan Ahmed:** Primarily, we'll keep the communication. I think on Slack, I think that's what you guys would prefer as well, right? Or do you guys want to go via the email route?

**[00:03:29] Hassaan Ahmed:** I think Slack. a good, good one.

**[00:03:32] Oliver Huston:** That's our main speaker of communication.

**[00:03:34] Hassaan Ahmed:** Awesome. So, until you guys join the, let's say, are able to join the channel, let's say, after this call, I'll keep sending you guys the meeting minutes individually as well. But over time, once the org approves it, I'll be sharing it in the channel as well so that everyone is informed.

**[00:03:57] Hassaan Ahmed:** So, let's get started with generally. The purpose of this call, I think I moved something else that I wasn't supposed to move, okay, yes, so I think generally quite clear, but I'll just get over it, introductions we've done, I'll, just now, can you, Ross, there's some background noise, can you do it please, please, yeah, so I'll just introduce the platform to you, and once we're done with the platform, we'll go through the use case that you have submitted, I have the word doc with me, and we'll also discuss on, like, where to start from, what are the trigger events, what's, let's say, the base skeleton, and then it's going to be a bit of, I would say, because I went through the use case, and from what I understand, there are a couple of touch points here and there, right, so I think there will be a couple of, not a couple of, but generally a bit more interaction, in terms of where to start from, what are the edge cases that we will be building, et cetera, et cetera, before going into the details, just a let's say a quick introduction onto the platform.

**[00:05:02] Hassaan Ahmed:** So with beam being essentially as while it's an agent, a key platform, how it works is that it's essentially a connection between, GPT based nodes or steps with external integrations. Let's say in your case, Slack, NetSuite, Zendesk, et cetera, et cetera. Right. And you can then use AI to have these interactions with you. You can use beam platform to not only generate information, but extract, transform, information and also then communicate this information across different platforms and systems.

**[00:05:35] Hassaan Ahmed:** With that being said, how the overall architecture works is that we sort of, let's say have a combination of, tools like this. So for example, retrieving records from a table, then I reformulate all these, all this information. And then there are several parts that every information can take, right? So then we define all these different parts that we want to sort of deal with.

**[00:05:57] Hassaan Ahmed:** So coming onto your use case, it can be like. Their customer hasn't been replying, how do we want to deal with this customer? Is this someone that we want to send a soft reminder or a firm reminder? How do we want to sort of handle this particular reminder or receivable information with them? And we obviously then deal with it accordingly. And then those are sort of the paths that you can sort of configure at beam as well in different ways based on certain criteria that we want to define.

**[00:06:25] Hassaan Ahmed:** And in there you can use AI that let's say X information is extracted. How do we want to transform it or extract it from a certain memory information, et cetera, et cetera. Over the course of sort of this project and us working together. I'll also keep you informed on not only the what the progress has been, but because you guys have access to this, you can also sort of view and if you want edit, but I would prefer that you don't or just edit the flow as well, based on any conditions that we want to sort of add into it. And then generally what we call it, This is essentially agent graph, what I showed you is essentially agent graph, which is sort of the core building block, or if you actually see all this information happen, right, you can see all the tasks here, right now you can't, but let's say I can just take you to a demo space that I have, and once we sort of have our agents up and running, you will basically be able to see all the tasks that sort of appear there.

**[00:07:34] Hassaan Ahmed:** So this is how you'll be able to see it, you'll be able to see what the task has been in each step, we can then see what's the input like, what's the output of that step like, and the reasoning behind everything as well. So for example, there are certain branches, why the agent is taking a certain branch, you'll be able to sort of see all that information based on what we've sort of configured ourselves in the flow.

**[00:08:00] Hassaan Ahmed:** You can also, because what we also understand is that companies like Smartly, in general, even if the agent is, let's say, 90% accurate, especially in financial matters like this one, it won't be good enough because there would be, let's say, 10% cases that we'll missing out on. And maybe when we speak, 10% is, let's say, a smaller number, but in terms of the financial impact it ends up having, that's quite significant, right? So we can always sort of show you accuracies like this, or analytics like this, where we can tell you the number of tokens that you're consuming, the number of tasks that are being undertaken by the agent, and what's the overall completion and accuracy score from our site, over time, over, and we can sort of drill it down to the level that you sort of, let's say, maybe you want to see.

**[00:08:46] Hassaan Ahmed:** So we can always, and once we have the agent into a running condition, we'll be sharing a dashboard like this with you as well, where you can constantly monitor what's being done, what's not being done, and we can sort of have a human in the loop as well which may or may not be required in certain cases. That's also something that we can sort of configure that let's say there's high prior cases or high value cases and we like and you want to go like that before deploying it on live we want to test it for the next one month internally where our internal POC will be putting in will be approving it so that's also something that you can do that you can keep on approving via beam and then once we satisfy that okay this this is something that is deployable in a live production environment we can sort of make it live so we can have that human in the loop sort of make thing on the platform as well.

**[00:10:02] Hassaan Ahmed:** Similarly, all integrations have these actions. There are around 6000 different actions that we sort of provide out of the box. As you can see here, like 1700 integrations. And then there are in any platform that has an open API specs or open integrations, we can sort of connect to those as well. And we'll be building custom. So in this case, for example, NetSuite is something that we'll have to create a custom integration for. And that's something that I'll be sort of obviously doing, among other things, this as well.

**[00:11:00] Hassaan Ahmed:** I'll stop there for any questions about the platform yet, and then we'll proceed further.

**[00:11:06] Oliver Huston:** No questions at the moment. I think your point around humans in the loop, I think initially, the way that I envisage it at the moment, at least, is that for each of the stages, it helps us prepare a lot of the workflow, know, like some of the data put fees that we then, you know, like if it's sending the email out, it's preparing all the emails that then, you know, someone can go in and click send, if that makes sense, like, and so it's trying kind of scale our collection efforts without automating it through this, but that might evolve. So I think from a POC, that's how I kind of frame it, like we'd have humans in the loop for most of these things, but we can keep tweaking that as we go.

**[00:11:44] Hassaan Ahmed:** Awesome. Exactly as you said, I think the last point is the most important one, that generally all the projects that I've also led with, let's say, several organizations, big scale organizations as well, a lot of the times, obviously, based on the use case or based on a certain edge case, we end up having to sort that. Make certain tweaks, and that's something that we will be doing along the way.

**[00:12:03] Hassaan Ahmed:** Then coming to, I think one of the key parts of this conversation on who's going to be the POC. So from beam side, obviously any process related questions, it would be me. But if I am to, let's say approach with questions, for smart from smartly, process related questions, who would it be? Let's say a particular person that maybe I can tag on Slack or something.

**[00:12:30] Oliver Huston:** I would tag, I'm just thinking of lead balances. I've tagged Sophia and Ross, just take both of them for now. Then we can respond just different time zones as well. Yeah, we're heading the, the holiday season. So we just want to make sure that we've got the right, you know, we want to try and prioritize us. So if you send those to both Sophia and Ross will make sure it's good.

**[00:12:55] Hassaan Ahmed:** and Ross, fair enough. And then if there, From beam side, would still be Hassaan, obviously, and then if there are integration related questions, which are something, which is something that I understand is going to come a bit, especially in case of NetSuite, because it's open, it's open, like it's specs that we can connect to, but at the same time, there's a lot of actions that are available there, integration side, who would it be? Would it still be Sophie and Ross?

**[00:13:25] Oliver Huston:** I would put Ross down, and then coordinate, Ross, I imagine you might need to reach out to our IT team or Staria from a NetSuite perspective, but if you...

**[00:13:38] Ross Cremin:** Yeah, no, I agree, yeah, me to start with, and then I'll bring someone, I imagine I'll have someone to bring on board to probably add them to the Slack group, more technical, yeah, more technical knowledge.

---

*Transcript fetched via Fathom API*
*Generated: 2025-12-09*

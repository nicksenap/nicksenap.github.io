---
title: "Start the work where the context is"
description: "Until this month, giving a task to a coding agent started in my terminal. Now it starts with a Pokémon reaction in Slack, because Slack is where the context already is."
pubDate: 2026-11-29
tags: ["ai", "agents", "slack", "tools", "workflow"]
---

My teammate Sow wrote a post this week about a workflow she built seven months ago with GitHub Apps, the Slack and Intercom APIs and S3 for thread memory. It turned feedback in Slack threads into documentation changes, and it worked. She has now replaced it. She reacts to a thread with 📝 and Claude opens a pull request.

She ended with a question: how do you decide when to rebuild a workflow that still works?

I arrived at the same place this month from another direction. Every task I gave a coding agent used to start in a terminal. Now most of them start with an emoji.

## Slack is where the context lives

A request arrives in Slack. To hand it to an agent I used to make a [Grove](https://github.com/nicksenap/grove) workspace, open a tab, start [pi](https://github.com/earendil-works/pi), and paste in the thread with a sentence about what I wanted.

The typing was not the real cost. The real cost was that I carried context by hand. The thread has the request, the screenshot, the colleague who said "it only happens in the US", and the follow-up that changed the scope. My paste had whatever I remembered to copy.

The best case is a long product or technical discussion. When the thread has agreed on what to build, the brief is already written.

So I hand-rolled a small dispatcher that watches for my reactions. I react to a message. Within a minute an agent starts in its own workspace with the whole thread as its prompt, plus one standing instruction: build it, verify it on a preview deployment, open a pull request that is ready for review. When the agent is done, it replies in the same thread, where the people who asked are.

The reaction also picks the model. A typo fix gets a `:squirtle:` and a normal bug a `:wartortle:`. The `:blastoise:` is mostly for finding a root cause.

I touch a task twice: the reaction, and the review.

## The agents that complain

The same gesture works on messages that no person wrote.

The AI agent my team builds has a tool for complaining. When one of its own tools fails in a way it can't work around, it files a short report. We call these rants, and each one is posted to a Slack channel. The idea is Lovable's: they [gave their agent a vent tool](https://lovable.dev/blog/we-gave-our-agent-a-vent-tool), and we adopted it.

A rant is the best context a bug can have. The agent that hit the problem wrote it, at the moment it happened. So I read a rant, react with a Wartortle, and a coding agent finds the turn in the logs, fixes the tool and opens a pull request. One agent reports the bug and another fixes it. I decide which rants are worth a fix, and I review the result.

## The numbers

Since 11 November, 18 days ago:

| | |
|---|---:|
| Tasks given to an agent | 135 |
| Started from a Slack reaction | 120 |
| Reached review with no message from me | 96 (71%) |
| Median time from reaction to review | 36 minutes |
| Median cost per task | $4.21 |

For seven tasks in ten, the two touches were true. The other three need a conversation, and for that I still open the agent's tab and type. Slack is the front door. The terminal is still the workshop.

## What comes next

The dispatcher runs on my laptop. When the laptop is closed, nothing starts.

A simpler option already exists: you can tag Claude in a Slack thread and it picks up the work from there. We can't use it at full power yet. Our policy limits which connectors it may use, and a fix for a production bug needs the logs, the repos and a preview deployment. An agent on my machine has all of them.

So for now we are moving our own workload to the cloud. The reaction, the thread and the review stay the same, and each task gets a container in place of a tab on my laptop. Getting a real agent to run that way took one session. The rest is not a coding problem.

The slow part of a workflow is no longer the code. It is access and policy.

## When to rebuild

Sow quoted me in her post: if you're too lazy to try a new solution now, give it a few months and there might be a new AI feature that solves it for you.

I meant it as a joke, and it is turning out to be a plan. The first version of my dispatcher took an evening, and I expect to throw it away just as easily, on the day the simpler option is allowed to do the whole job. When a workflow costs months to build, you keep it until it breaks. When it costs an evening, "does it still work?" matters less than "what is the smallest thing that does this today?".

What does not change is where the work starts. Sow and I built different machinery for different work, and we ended at the same gesture: a reaction on a thread, where the context already is. So my answer is: rebuild the machinery whenever something simpler can do the job, and keep the gesture. Mine is a Wartortle.

---
title: "Agent Gordon"
description: "We read what Tobi Lütke wrote about Shopify's River and wanted the same thing: a coding agent in Slack that works in public and does not need our laptops. The first version failed. This is the second."
pubDate: 2026-12-09
tags: ["ai", "agents", "slack", "aws", "workflow"]
---

In May, Tobi Lütke [wrote](https://x.com/tobi/status/2053121182044451016) about River, the coding agent that lives in Shopify's Slack. River works only in public. Ask her in a DM and "she politely declines and suggests to create a public channel for you and her to start working in." People learn to prompt by watching each other, and anyone can join a session.

We wanted that. We also wanted something simpler: to be unchained from the computer, and to have the agent do the work while we sleep. Our agents ran on our laptops, started by `fsm`, [a small dispatcher I wrote](/thoughts/start-the-work-where-the-context-is). When the laptop is closed, nothing starts.

So I built Agent Gordon. You mention `@Gordon` in a Slack thread and the thread is the task.

## The first version failed

The proof of concept put `fsm` on AWS as it was: one process that is always on, a board it reads in a loop, and every workspace on a shared file system.

It ran, and it was too slow to use. A `git clone` that takes 16 seconds on local disk took 370, because a shared file system costs a few milliseconds for each file and a repo is tens of thousands of them.

The design was wrong too. `fsm` reads a board in a loop because a laptop sleeps and Slack cannot call it. In the cloud, Slack can call you.

## The second design

```text
Slack ──► a webhook ──► a table of tasks ──► one worker per task
thread ◄── checkpoints, a question, the hand-in ◄── the agent
```

A mention makes a row in a table, and the task gets a worker: a container that clones the repos on its own disk and runs [pi](https://github.com/earendil-works/pi) on the thread. After ten idle minutes the worker ends and saves the agent's session. The next reply starts a new worker that picks it up. When nobody is asking, nothing runs.

## Public by default

Like River, Gordon does not work in a DM. Ask it there, or in a private channel, and it declines in one short message and says where to ask instead.

Public is what makes the context compound. For people, every thread is a worked example: how a colleague asked, what the agent tried, where it went wrong. For agents, every task is kept, and a new task can search what the earlier ones were asked, answered and ran.

## The cold start

Every task starts cold. After a mention the thread showed nothing for 45 seconds, most of it Fargate pulling a 928 MB image.

I first compressed the image with [zstd](https://aws.amazon.com/blogs/containers/reducing-aws-fargate-startup-times-with-zstd-compressed-container-images/). Then I tried a [SOCI](https://aws.amazon.com/blogs/aws/aws-fargate-enables-faster-container-startup-using-seekable-oci/) index, which starts the container before the image is there and fetches each file when it is first read:

| Image | Pull | Start to ready |
|---|---:|---:|
| gzip | 22 to 23 s | 51 to 54 s |
| zstd | 19 to 20 s | 48 to 56 s |
| SOCI | 3.3 s | 20 to 36 s |

The two cannot be combined, so zstd came out again. A new task is now ready in about half the time.

## UX is the hard part

Gordon has no interface of its own. Everything it shows, it shows in Slack, next to everything else people are reading. So I had to rethink the experience around one question: how little can a person read and still know where their task stands? That took more work than the infrastructure.

**Silence.** A wait for CI looks the same as being stuck. Gordon puts :eyes: on the message as soon as its worker starts, shows what it is doing in a status line, and reports a checkpoint within two minutes.

**Noise.** The checkpoints are one message that changes in place, and the hand-in is one short message.

**Other people.** A thread has people talking to each other. Gordon had to learn its own name, and to say nothing to a message that is not for it.

**Size.** A thread is too small for a task with a diff, a preview and three people. Slack's recent release of [code channels](https://slack.com/features/code-channels) was the big unlock. Gordon opens a channel for the task, brings in the people it needs, and puts the diff and the pull request in tabs next to the conversation. That made a task a team sport: a designer, a reviewer and the agent in one room.

## Three primitives

Lauren Tan, poteto, has talked for a while about [two loops](https://www.youtube.com/watch?v=MN9dGgmLyso). The inner loop is agents working on code toward a snapshot of what you want. The outer loop brings in the context that keeps arriving, so a person does not have to carry it. Gordon has three primitives for those loops.

A **routine** is one kind of outer loop. It runs a task later, or again and again: sweep a channel each hour, count the errors each morning.

**Spawn** gives you the other kind. It starts another task, in a thread and a container of its own. So you can start one Gordon as the outer loop, and have it spawn the inner loops: it holds the plan, and each task it starts does one part.

**Intercom** keeps the loops connected. A task and the tasks it started write to each other. A started task asks its parent, and the parent asks a person only if it has to.

The routine I like most makes Gordon work on itself. Every weekday at 23:00 it runs a retro: Gordon reads its own tasks of the day, looks for where its tools or its instructions got in the way, and opens a pull request against its own repo. It never merges that one itself.

## Ten days in

Gordon is ten days old. Sixteen people have given it 238 tasks, and 60 of its pull requests are merged.

Next comes getting more people to use it, and seeing what they ask for when the agent is one mention away.

The long-term goal is that developers spend their time on what to build, and why. For that, the verification has to be good enough that we can let Gordon ship without us watching.

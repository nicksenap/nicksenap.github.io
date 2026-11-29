---
title: "Fragments"
description: "Four things from this summer and autumn that each used to be a post of their own: an eval product that would not score, three years of swapping terminals, a model router, and a Chinese eink reader."
pubDate: 2026-09-28
updatedDate: 2026-11-29
tags: ["ai", "tools", "terminal", "hardware"]
---

Four posts from this year were longer than what they had to say. Here is each one in a paragraph.

## A wall of AI slop

*July.* I ported a Python agent to TypeScript on Amazon Bedrock AgentCore in a week, and then AgentCore's managed evaluations refused to score it. Support answered my five questions with two thousand polite words that said nothing the documentation did not say. The answer was in the source of the Python OpenTelemetry distro. The evaluator reads the conversation from log records that are tied to spans, and only from a tracer named `strands.telemetry.tracer`, and nothing in a Node stack writes those. I wrote a small preload file that does what the Python handler does. It took six bugs, each hidden behind the one before, and then the scores arrived. The lesson: when the documentation is silent, read the source.

## Three years of muxxing

*August.* In three years I went from Warp and Cursor to Ghostty, [Herdr](https://herdr.dev), [Pi](https://pi.dev) and [Helix](https://helix-editor.com), in six steps. Each step answered one problem. Warp turned into an agent when I wanted a terminal. Cursor's agent could not leave the editor. VS Code pulled me off the keyboard. Zellij tabs were workspaces only because I said so. cmux had real workspaces, but no way to resize a pane from the keyboard. Claude Code became a heavy harness, and Pi was a light one. What stayed through all of it: Helix, Atuin, Yazi, and [Grove](https://github.com/nicksenap/grove) for worktrees across repos.

## One model name

*September.* I put a router in front of our coding agents: one model name in the config, and a small classifier that sends each turn to the cheapest model that can handle it. My own logs showed the hard part. 23% of what I type is a word or two, such as "go" or "continue", and those turns are 39% of the cost, because what follows is forty tool calls. So the classifier reads the last four turns and not only the last message, a turn keeps its model through its tool calls, and every failure goes to a stronger model. One surprise: switching models does not throw the prompt cache away. Each model pays for the prefix once, and reads it from the cache when you come back.

## Chinese eink reader

*September.* I bought a Hanvon Clear 7 for its fast screen and spent a weekend trying to put my own files on it. macOS cannot mount it, because Android only offers a protocol that macOS treats as a camera. The Wi-Fi transfer page is a single inbox at half a megabyte per second. The shelf stores paths and never looks at the folders, and its delete button erased my books. The fix was `adb push`, at 35 MB per second. To get there I built a 12 KB app whose only job is to open the Android settings that Hanvon hides. I kept the stock reading app, because the page turns are the reason to own the device.

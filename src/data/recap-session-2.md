---
description: 'Alexey Grigorev demonstrates how he uses Claude Code and other coding agents to turn a family shopping list idea into a specification and a prototype.'
lead: 'On 30 November 2026 I used an idea for a family shopping list to show how I work with coding agents. I had a specification by the end of the demo and spent the rest of the session answering questions.'
published: '2026-11-30'
publishedLabel: '30 November 2026'
---

## From an idea to a specification

Suppose I’m already at the shop and my family wants me to buy something. I wanted them to be able to add it to the list right then. I asked ChatGPT to ask me one short question at a time. We talked about whether to have a list for each trip and whether to let people dictate items. I saved the requirements in Markdown.

I gave the specification to a coding agent. I thought serverless made sense for a family app because we’d only use it on shopping trips. For a service that people use all day I usually keep a server running. I also asked for a front end with sample data so I could try adding items before connecting it to a backend.

## When I add agent roles

Once I have a working version, I can ask a product agent to write a feature spec. An engineering agent implements it and a different agent checks it. On some projects I add an on-call agent to check deployments.

Claude Code slowed down during the demo, so I opened Codex and gave it the same Markdown file.

## Questions from the session

### How do I start when my app has a large scope and the backlog is vague?

I start with a page that lists the main parts of the product. Then I write a separate spec for each part. I try the interface because I often find things I want to change once I can actually use it.

### Do you give the coding agent the specification at the start?

I do. I save the product requirements and give the file to the coding agent. I try the first interface and tell the agent which steps I expected to work differently.

### Which tools gave you the most usage for the money?

At the time I was getting a lot of use out of Claude Code and OpenCode Go. I’ve hit usage limits with several providers, so I keep the spec where any agent can read it. I haven’t tried the Claude desktop app. I usually run agents on a remote machine so they can keep going when I close my laptop.

### What would an engineering team look like if agents keep improving?

I think teams could get smaller. They still need developers who can work out what to build and check whether it helps the person asking for it.

### How would you build a transport management product with an agent?

If you know the field, put that knowledge into the specification and check the prototype against real tasks. If you need help with the domain, work with someone who understands it. Ask them to help write the requirements and try the interface before you finish the implementation.

### Could someone join the Academy without a Bildungsgutschein?

We talked about paying for training yourself or asking your employer about a training budget. I was still working out the details. See the [Academy home page](/) for the current program and waitlist information.

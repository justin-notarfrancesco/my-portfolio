---
title: "LAST STOP"
description: "Snake, but you're driving the NYC subway: swipe a 16-bit pixel-art train around a route map, couple on cars as you pick up passengers, and share your crash as a Wordle-style emoji card."
techStack: ["TypeScript", "HTML Canvas", "Vite"]
liveUrl: "https://last-stop-five.vercel.app"
# repoUrl: "https://github.com/justin-notarfrancesco/subway-snake" # private repo; uncomment to show the Source link
image: "/projects/last-stop.png"
lineColor: "blue"
line: "A"
year: 2026
wordmark: "last-stop"
featured: true
order: 3
decision:
  lead: "Plays without internet."
  text: "I wanted to pay homage to the MTA with a game riders could play underground."
---

## Overview

A daily arcade game built for the group chat. Everyone gets the same Daily Commute (a
shared, date-seeded map with identical Track Work obstacles and passenger spawns), and
when you inevitably crash, you get a service-alert card ("Service Suspended — this
train made 28 stops") and a five-line emoji result made for iMessage.

## Key decisions

[//]: # "Hidden until you write something here: add a few short paragraphs or bullets. These [//] lines never render. Prompts:"
[//]: # "Why one date-seeded mulberry32 PRNG drives the whole daily map."
[//]: # "Why integer-scaled pixel art on a low-res offscreen canvas."
[//]: # "Why vanilla TypeScript and canvas, with no framework and no runtime dependencies."
[//]: # "How you tuned the Local to Express difficulty curve."

## What was hard

[//]: # "Hidden until you write something here. Prompts:"
[//]: # "Making swipe controls feel right on phones."
[//]: # "Keeping the daily puzzle fair when everyone shares the same seed."

## What I built

- A deterministic daily puzzle: one `mulberry32` PRNG seeded by the date drives the
  whole map, so every player worldwide compares the same commute.
- Crisp pixel art at any screen density, drawn on a low-res offscreen canvas and
  integer-scaled with smoothing off.
- A Local → Express difficulty curve: the ticker speeds up and an EXP badge appears
  once your train hits 12 passengers.
- Streaks tracked on a MetroCard that earns a punch per day, plus instant
  swipe-up-to-re-board restarts. No menus, ever.

## Outcome

Vanilla TypeScript and a `<canvas>`, with no framework and no runtime dependencies. The whole
game ships as a static bundle and the tutorial is one sentence: swipe anywhere.

## What I'd change

[//]: # "Hidden until you write something here. Prompts:"
[//]: # "What you'd add or change after watching people play it in the group chat."

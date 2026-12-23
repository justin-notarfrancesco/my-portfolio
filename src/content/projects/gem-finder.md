---
title: "Gem Finder"
description: "A map that scores places to live across the eastern and central US by what matters to you: walkability, coffee shops, libraries, hills, and nearby stores. Mark each one Off, Want, or Need, and the map and Top 25 update in the browser."
techStack: ["React", "TypeScript", "MapLibre GL", "WebGL 2", "H3", "Python"]
liveUrl: "https://gem-finder-green.vercel.app"
# repoUrl: "https://github.com/justin-notarfrancesco/gem-finder" # private repo; uncomment to show the Source link
image: "/projects/gem-finder.png"
lineColor: "green"
line: "G"
year: 2026
featured: true
order: 1
decision:
  lead: "No server."
  text: "I wanted something fast and cheap that I could show a friend, so everything runs in the browser."
---

## Overview

Most "best places to live" lists use someone else's priorities. Gem Finder lets you set
your own. It divides the US Eastern and Central time zones into 855,826 hexagons of about
two square miles each and scores every one on six things: distance to a Trader Joe's and a
Target, nearby libraries and coffee shops, hilly terrain, and walkability.

## Key decisions

[//]: # "Hidden until you write something here: add a few short paragraphs or bullets. These [//] lines never render. Prompts:"
[//]: # "Why score everything in the browser instead of on a server."
[//]: # "Why H3 hexagons, and why resolution 7, instead of counties or ZIP codes."
[//]: # "Why Off / Want / Need replaced finer-grained weights."

## What was hard

[//]: # "Hidden until you write something here. Prompts:"
[//]: # "Keeping 855,826 hexagons responsive while filters change."
[//]: # "Reconciling store and venue data from sources that disagree."

## What I built

- An Off, Want, or Need control for each layer. Wants raise a place's score; Needs also
  hide places that fall short.
- Filters for states, distance from cities, major airports, and shoreline, which narrow the
  map and the Top 25 without changing any scores.
- A custom WebGL 2 layer for MapLibre that draws every hexagon in one instanced call. The
  geometry is uploaded once, so changing a filter only sends new colors.
- A Python pipeline that turns Census, EPA, USGS, FAA, OpenStreetMap, and Overture data
  into compressed binary files the browser decodes. There is no database or API key.

## Outcome

Live on Vercel as a static site. The tests run against the real data and include a check
that scoring and ranking the full grid takes under 500 ms.

## What I'd change

[//]: # "Hidden until you write something here. Prompts:"
[//]: # "What you'd add next, such as the rest of the country or drive times."

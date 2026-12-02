---
title: Pac-Man with level editor
unit: SIT771
team: individual
order: 6
featured: false
summary: C# game with a level editor so players can build their own maps. Ghost AI uses the Strategy pattern.
stack: [C#, OOP, Design patterns]
links:
  - { label: Repo, href: "https://github.com/bettycheng14/pacman" }
---

## What I built

- A level editor game state, so players can draw and play their own maps.
- Data-driven maps: the `Map` class loads level data instead of hard-coding it.
- Ghost behaviour as swappable strategies (chase, flee, random) behind an `IMovementStrategy` interface.

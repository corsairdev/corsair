---
name: memory
description: Use when saving, updating or deleting what agents remember in a Corsair repo's memory/ folder.
---

# Memory

One fact per file in `memory/`: a preference, a fact, a correction to how agents work, or where to
find something. `title` is one line an agent can judge relevance from. Update or delete a memory
that turns out wrong; never keep two that disagree. Not memory: work in progress, or anything an
app or the repo already says.

Fields, values and which are required: `schema.yaml` in the same folder as its `skill.md`. `corsair commit` adds `type` and `id`.

## References

`/path` is a file in this repo (`/people/jane-doe`); `@plugin:id` is a record in a connected app (`@gmail:1849248`).

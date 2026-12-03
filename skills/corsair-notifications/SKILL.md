---
name: notifications
description: Use when reading notices Corsair wrote to a repo's notifications/ folder (a failed run, a refused write).
---

# Notifications

Notices from Corsair and automations, one file each in `notifications/`: a run failed, a write was
refused. Corsair writes them; there is nothing to decide. Read them, act if you can, and set
`status: read`. A question that needs the person goes in the inbox instead.

Fields, values and which are required: `schema.yaml` in the same folder as its `skill.md`. `corsair commit` adds `type` and `id`.

## References

`/path` is a file in this repo (`/people/jane-doe`); `@plugin:id` is a record in a connected app (`@gmail:1849248`).

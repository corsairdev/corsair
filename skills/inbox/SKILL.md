---
name: inbox
description: Use when reading or writing the inbox of a Corsair repo (approvals, questions, reviews and notices waiting on the person).
---

# Inbox

Items waiting on the person, one file each in `inbox/`.

- `approval`: a yes/no before you act. `on_approve: automation/<space>/<name>` runs an automation once approved.
- `question`: a choice; list the answers to pick from in `options`.
- `review`: something to look at; `fyi`: nothing to decide.

The person answers in Corsair or by editing the file: `status` becomes `approved`, `denied`,
`answered`, `done` or `dismissed`, with `answer` set for a question. Check before acting on an
item; never set `status` yourself.

Fields, values and which are required: `schema.yaml` in the same folder as its `skill.md`. `corsair commit` adds `type` and `id`.

## References

`/path` is a file in this repo (`/people/jane-doe`); `@plugin:id` is a record in a connected app (`@gmail:1849248`).

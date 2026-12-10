---
name: corsair-workspace
description: "Use first in any Corsair repo (a person's workspace kept by Corsair): layout, document format, branches (including the corsair-agent rules), downloads, permissions.yaml shares, and what never goes in. Also use for automations (schedules, app events, webhooks, wake.ts), the inbox (approvals, questions, reviews), the daily log, memory, notifications, and people and companies."
---

# How a Corsair repo works

A person's workspace, kept by Corsair. Everything is a file: markdown with frontmatter for data, code where code is needed. Any agent can read and write it. Corsair checks every commit against the rules the folders define and refuses one that breaks them, saying which file and field to fix.

## Layout

| Path | What |
| --- | --- |
| `skills/` | how to do something: markdown skills, in any folders |
| `notifications/` | notices from Corsair: a run failed, a write was refused |
| `<space>/` | one folder per workspace (`work/`, `personal/`, ...) |
| `<space>/automations/<name>/` | `SKILL.md`, `wake.ts`, `state/`, `runs/` |
| `<space>/people/` | one file per person; `companies/` inside for companies |
| `<space>/inbox/` | approvals and questions waiting on the person |
| `<space>/log/` | one file per day of what agents did |
| `<space>/memory/` | what agents should remember |
| `<space>/downloads/` | any file up to 25 MB except video and audio: `a.pdf` and its text in `a.pdf.json`, at the top or in the person's own subfolders; files an app returned in `downloads/<app>/` |
| `permissions.yaml` | who may see what; a share applies as soon as it is written |
| `.corsair/` | Corsair's own types |

Each typed folder has a `skill.md` (how to work there, pointing at a skill in this set) and a `schema.yaml` (the types of what is in it). Read the folder's reference below before working in it. Anything outside the typed folders is free-form.

## Documents

```markdown
---
type: person
name: Jane Doe
status: customer
company: /people/companies/acme
entities:
  - "@hubspot:1234 | Jane in HubSpot"
---

Body in markdown. Link other files with [[/people/john-smith]].
```

- `type` names a type from a `schema.yaml` (or `.corsair/types/`); its fields and allowed values are there. Extra fields are fine.
- `id` is added on commit: the type's prefix, a dash and 6 letters or digits. Never reuse one.
- `/path` refers to a file in this repo: `/people/jane-doe` is `people/jane-doe.md` (in the same space when it is not at the root). A ref field also takes a document id, `skill/<name>` or `automation/<space>/<name>`. Keep a relationship on one side only: `parent` lives on the child.
- `@plugin:id` refers to a record in a connected app: `@gmail:1849248`. The long form `<plugin>:<entity_type>:<id>` works too, and `<plugin>[<account>]:...` when there is more than one account. Add ` | label` so people can read it.

## Changing the rules

A folder's `schema.yaml` is the person's to change: add a status, a field, a type. The checker and Corsair's views follow on the next commit. Documents written under the old rules are only rechecked when they change.

## Downloads

A document or image goes in `<space>/downloads/<name>.<ext>`, or in a subfolder the person picked (`<space>/downloads/<folder>/<name>.<ext>`, lowercase words joined by dashes). A file an app returns lands in `<space>/downloads/<app>/<name>.<ext>`. Corsair reads each one and writes the text to `<name>.<ext>.json` beside it: read that file, not the original. A `.json` or text file is its own text and has no parse. Do not write a `.json` parse yourself.

## Sharing

`permissions.yaml` holds `shares`: a name, `paths` (globs), `with` (people), `access` (`read` or `write`). A share applies as soon as it is written, so write one only when the person asked, and say who it reaches.

## Branches

- `main` (or the person's own working branch) holds what people and agents write.
- `corsair-agent` is Corsair's: it holds only the parses of downloads (`<name>.<ext>.json`) and is overwritten to follow `main`, one way.
- Never merge `corsair-agent` into `main`, never commit to it, never open a pull request from it.

## Files live in the repo

Corsair keeps files only in the repo; there is no separate Files store. `upload_file` adds a file under `<space>/downloads/`, and a script passes the file's repo path wherever an app takes a file. Read a file's text with the `repo` tool. A link without `repo` (a Read-mode link, for one) opens it with `search`: find the file, then pass its id in `ids` to get it in full.

## Never

- Credentials, tokens or keys, anywhere. Connected accounts live in Corsair.
- Data copied out of a connected app: link it with an entity field instead.
- Binary files outside `<space>/downloads/` (the commit is refused). PDFs, decks and images go under `downloads/`, through `upload_file` or a commit there.
- Editing `permissions.yaml` to share something the person did not ask to share.

## Working in a folder

Read the matching reference before you read or write there.

- `<space>/automations/`: [references/automations.md](references/automations.md)
- `<space>/inbox/`: [references/inbox.md](references/inbox.md)
- `<space>/log/`: [references/log.md](references/log.md)
- `<space>/memory/`: [references/memory.md](references/memory.md)
- `notifications/`: [references/notifications.md](references/notifications.md)
- `<space>/people/` and `people/companies/`: [references/people.md](references/people.md)

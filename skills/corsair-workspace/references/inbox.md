# Inbox

Items waiting on the person, one file each in `inbox/`.

- `approval`: a yes/no before you act. `on_approve: automation/<space>/<name>` runs an automation once approved.
- `question`: a choice; list the answers to pick from in `options`.
- `review`: something to look at; `fyi`: nothing to decide.
- `todo` and `issue`: work to do. Add one with `corsair inbox "<title>" --kind todo`.

The person answers in Corsair or by editing the file: `status` becomes `approved`, `denied`,
`answered`, `done` or `dismissed`, with `answer` set for a question. Check before acting on an
item. The one `status` change that's yours: on a `todo` or `issue` you're working, move it from
`open` to `in_progress`, and to `done` with `resolved` set when it's finished. Leave every other
decision to the person.

Fields, values and which are required: `schema.yaml` in the same folder as its `skill.md`. `corsair commit` adds `type` and `id`.

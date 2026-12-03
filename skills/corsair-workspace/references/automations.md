# Automations

Each folder here is an automation: its `SKILL.md` (this exact name, capitals included) and the scripts it needs. The lower-case `skill.md` in `<space>/automations/` itself is only the folder's guide; it is not an automation and never goes inside one. One folder per automation, `<space>/automations/<name>/`. It runs with that
space's connected accounts.

    SKILL.md   what it is for, when it wakes, notes; the instructions for an agent run
    wake.ts    the code, when it runs as code
    *.ts       helpers wake.ts imports
    state/     what it remembers between runs (any files it writes)
    runs/      not written by Corsair; `corsair automations` shows the last run

```markdown
---
description: Summarize new Acme emails into the inbox
on:
  - event: gmail.webhooks.messageChanged
    filter: the sender is at acme.com          # judged by a model, so plain words work
  - cron: "0 9 * * 1-5"
    timezone: Asia/Kolkata
until: 2026-12-31
---

Read each new email from Acme, write a two-line summary, add an fyi to the inbox.
```

## When it wakes (`on:`)

| Rule | Example |
| --- | --- |
| `cron` | `cron: "0 9 * * 1-5"`, with `timezone` (UTC otherwise) |
| `every` | `every: 2h` (`s`, `m`, `h` or `d`: `2d`; at least a minute) |
| `at` | `at: 2026-12-01T09:00`, once, with `timezone` |
| `event` | `event: gmail.webhooks.messageChanged` (new mail in the inbox), optional `filter` (plain words) or `equals` (`{ data.action: opened }`), `once: true` |
| `webhook` | `webhook: true`: Corsair gives it a URL; `corsair automations` prints it. Optional `filter` (plain words a model judges each delivery against); one that does not match answers 200 `skipped: filtered` and starts no run |
| `manual` | runs only when asked, or once an inbox approval names it |

At most one of `cron`, `every` and `at`; any number of events. From inside a
run or any conversation, `corsair wake <space>/<name> --in 3h` (or `--at`)
wakes it once more, so it can check back on something without a new rule.

## Agent or code

When the steps are clear (read this, write that, send this), write `wake.ts` from the start:
faster, cheaper and the same every time. Leave it out only when each run needs judgment you
cannot write down; then each run is an agent following the body of SKILL.md, with this repo
and every connected app.

An agent run stops after `max_turns` model turns (default 15, at most 50) or
`max_tokens` (default 200000, at most 1000000). Set either in the frontmatter to
lower it; a value over the maximum is refused.

An agent automation whose steps have settled should become `wake.ts`.

```ts
export const main = async (corsair, payload, step, repo) => {
  const seen = JSON.parse((await repo.read("state/seen.json")) ?? "[]");
  // list returns ids only, one page at a time: follow nextPageToken, then read each new message.
  const ids = await step("list", async () => {
    const all = [];
    let pageToken;
    do {
      const page = await corsair.gmail.api.messages.list({ q: "from:acme.com newer_than:1d", pageToken });
      all.push(...(page.messages ?? []).map((m) => m.id));
      pageToken = page.nextPageToken;
    } while (pageToken);
    return all;
  });
  for (const id of ids) {
    if (seen.includes(id)) continue;
    const m = await step(`read-${id}`, () => corsair.gmail.api.messages.get({ id }));
    const summary = await step.ai(`summary-${id}`, { prompt: `Two lines: ${m.snippet}` });
    await step(`note-${id}`, () => repo.write(`../../inbox/${id}.md`, `---\ntype: inbox-item\ntitle: Acme email\nkind: fyi\n---\n\n${summary}\n`));
    seen.push(id);
  }
  repo.write("state/seen.json", JSON.stringify(seen.slice(-500)));
  repo.append(`../../log/${new Date().toISOString().slice(0, 10)}.md`, "- acme mail checked\n");
};
```

- `payload` is what woke it: an event's data (Gmail gives `{ emailAddress, messageId, threadId,
  labelIds }`, so read the message with `corsair.gmail`), a webhook's body,
  `{ scheduledFor, previousRunAt }` on a schedule, or `{ reason }` when run by hand.
- `corsair` is every connected app's API, as in `run_script`.
- `step(name, fn)` wraps each side effect: a retried run skips the steps that finished.
- `step.agent(name, { goal, input })` hands one piece to an agent that follows this
  SKILL.md's body and `ops`, under `max_turns` and `max_tokens`: code decides, the agent
  handles what code cannot.
- `step.ai`, `step.bool`, `step.score` call a model (metered to the person's
  credits); no key is needed or allowed in code.
- `status: paused` in the frontmatter stops it from waking; `active` is the default.
- `repo.read(path)` reads a file in the automation's folder; `repo.write(path, text)`
  replaces a file, and `../../` reaches the rest of the space. A run is handed only its
  own folder, so `repo.read("../../log/…")` throws. To add to a file elsewhere (a log, an
  inbox note), `repo.append(path, text)`: it is added to the end of the file as it is when
  the run commits, and the file is created when absent (a day log gets its frontmatter).
  What a run writes is checked and committed by Corsair when it ends, so `state/` is
  there next time.
- `repo.remove(path)` deletes a file and `repo.list()` lists the folder. A run may write
  1 MB in total and is handed up to 2 MB of its folder.
- Imports of other `.ts` files in the folder work; npm packages do not.

`corsair run <space>/<name>` tries it once now and prints what happened, and
`corsair automations` lists every automation with its next wake and last run.

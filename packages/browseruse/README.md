# @corsair-dev/browseruse

Browser Use plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/browseruse
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `browsers.create` | `browseruse.api.browsers.create` | `write` | POST /browsers — start a cloud browser you drive yourself; returns cdpUrl for Playwright/Puppeteer and a liveUrl. An agent run cannot attach to it: set profileId, log in, then browsers.stop to save the login for runs.create |
| `browsers.downloadFile` | `browseruse.api.browsers.downloadFile` | `read` | Get one file a browser downloaded, up to 50 MB |
| `browsers.get` | `browseruse.api.browsers.get` | `read` | GET /browsers/{id} — browser status, URLs, cost, recording |
| `browsers.list` | `browseruse.api.browsers.list` | `read` | GET /browsers — paginated browsers, filter by active/stopped |
| `browsers.listDownloads` | `browseruse.api.browsers.listDownloads` | `read` | GET /browsers/{id}/downloads — files a browser downloaded, with links on request. For an agent run, find its browser with browsers.list({ agentSessionId }) |
| `browsers.stop` | `browseruse.api.browsers.stop` | `write` | PATCH /browsers/{id} — stop a browser and refund unused time |
| `profiles.create` | `browseruse.api.profiles.create` | `write` | POST /profiles — create a profile that keeps logins (cookies, localStorage) between browsers and agent runs |
| `profiles.delete` | `browseruse.api.profiles.delete` | `destructive` | DELETE /profiles/{id} — permanently delete a profile and the logins saved in it |
| `profiles.get` | `browseruse.api.profiles.get` | `read` | GET /profiles/{id} — one profile, with the sites it has cookies for |
| `profiles.list` | `browseruse.api.profiles.list` | `read` | GET /profiles — paginated saved login profiles, search by name or userId |
| `profiles.update` | `browseruse.api.profiles.update` | `write` | PATCH /profiles/{id} — change a profile name or userId |
| `runs.cancel` | `browseruse.api.runs.cancel` | `write` | POST /runs/{id}/cancel — cancel an in-flight run |
| `runs.create` | `browseruse.api.runs.create` | `write` | POST /runs — start a browser agent run for a natural-language task, in its own browser. For a manual login first: run with keepAlive, a person logs in at the liveUrl from browsers.list({ agentSessionId }), then run again with that sessionId; or pass a logged-in profile in browserSettings.profileId |
| `runs.get` | `browseruse.api.runs.get` | `read` | GET /runs/{id} — full run once status is terminal: result, tokens, cost |
| `runs.getStatus` | `browseruse.api.runs.getStatus` | `read` | GET /runs/{id}/status — cheap poll until completed, failed, or cancelled |
| `runs.list` | `browseruse.api.runs.list` | `read` | GET /runs — history of past agent runs with task, result and cost, newest first, all or of one session |
| `runs.listAttachments` | `browseruse.api.runs.listAttachments` | `read` | GET /runs/{id}/attachments — input files given to a run; files the agent made are in workspaces.listFiles |
| `runs.listEvents` | `browseruse.api.runs.listEvents` | `read` | GET /runs/{id}/events — what the agent did step by step, to follow or debug a run; browser.ready holds the live view link |
| `sessions.cancelQueuedMessage` | `browseruse.api.sessions.cancelQueuedMessage` | `write` | DELETE /sessions/{sessionId}/queue/{messageId} — cancel a queued message that has not started |
| `sessions.createShare` | `browseruse.api.sessions.createShare` | `destructive` | POST /sessions/{sessionId}/share — turn on a public link; anyone with it sees the tasks, results, files and recording |
| `sessions.delete` | `browseruse.api.sessions.delete` | `destructive` | DELETE /sessions/{sessionId} — delete a session; cancels its active run and queued messages |
| `sessions.get` | `browseruse.api.sessions.get` | `read` | GET /sessions/{sessionId} — status of a conversation and its latest run; poll it to see if it is busy |
| `sessions.getCost` | `browseruse.api.sessions.getCost` | `read` | GET /sessions/{sessionId}/cost — full cost of a session: model, search, browser time and proxy |
| `sessions.getCostCap` | `browseruse.api.sessions.getCostCap` | `read` | GET /sessions/{sessionId}/cost-cap — budget of a session and what it has spent of it |
| `sessions.getQueuedMessage` | `browseruse.api.sessions.getQueuedMessage` | `read` | GET /sessions/{sessionId}/queue/{messageId} — one queued message; runId is set once it starts |
| `sessions.getShare` | `browseruse.api.sessions.getShare` | `read` | GET /sessions/{sessionId}/share — the public link of a session, or null when it was never shared |
| `sessions.list` | `browseruse.api.sessions.list` | `read` | GET /sessions — agent conversations, newest first, each with its latest run |
| `sessions.listQueue` | `browseruse.api.sessions.listQueue` | `read` | GET /sessions/{sessionId}/queue — follow-up messages that wait or were just delivered |
| `sessions.queueMessage` | `browseruse.api.sessions.queueMessage` | `destructive` | POST /sessions/{sessionId}/queue — send a follow-up instruction to a session, after the active run or now with interrupt; starts a paid run |
| `sessions.update` | `browseruse.api.sessions.update` | `write` | PATCH /sessions/{sessionId} — rename a session |
| `sessions.updateCostCap` | `browseruse.api.sessions.updateCostCap` | `write` | PATCH /sessions/{sessionId}/cost-cap — set the total budget of a session in USD |
| `sessions.stopShare` | `browseruse.api.sessions.stopShare` | `write` | PUT /sessions/{sessionId}/share — turn off the public link of a session; createShare turns the same link on again |
| `workspaces.create` | `browseruse.api.workspaces.create` | `write` | POST /workspaces — create a file workspace, to give an agent files before its first run |
| `workspaces.delete` | `browseruse.api.workspaces.delete` | `destructive` | DELETE /workspaces/{id} — archive a workspace and its files; no call brings it back |
| `workspaces.deleteFile` | `browseruse.api.workspaces.deleteFile` | `destructive` | DELETE /workspaces/{id}/files — permanently delete one file from a workspace |
| `workspaces.downloadFile` | `browseruse.api.workspaces.downloadFile` | `read` | Get one file from a workspace, such as a report the agent made, up to 50 MB |
| `workspaces.get` | `browseruse.api.workspaces.get` | `read` | GET /workspaces/{id} — name and state of a workspace |
| `workspaces.getSize` | `browseruse.api.workspaces.getSize` | `read` | GET /workspaces/{id}/size — storage used and allowed |
| `workspaces.listFiles` | `browseruse.api.workspaces.listFiles` | `read` | GET /workspaces/{id}/files — files the agent made or was given |
| `workspaces.update` | `browseruse.api.workspaces.update` | `write` | PATCH /workspaces/{id} — rename a workspace |
| `workspaces.uploadFile` | `browseruse.api.workspaces.uploadFile` | `write` | Give the agent a new file, up to 50 MB; use the workspace as workspaceId in runs.create. It never replaces a file |

## Auth

Auth: API key, from the US or the EU region. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks. v4 runs are polled with `runs.getStatus`, then read once with `runs.get`.

## Logging in by hand first

An agent run cannot attach to a browser from `browsers.create`. Start a run with `keepAlive`, log in at its browser's `liveUrl`, then call `runs.create` with that run's `sessionId`. Or log in to a browser that has a `profileId`, stop it with `browsers.stop` so the login is saved, and pass the same profile in `browserSettings`. The docs page has the steps.

## Not implemented

Not wrapped: browser proxy changes, network policies, extensions, session purge and context compaction, Stripe Link, Browser Use's own app integrations, and Secure Tokens (private beta). A run cancel or session delete that returns 503 is retried with `Retry-After` capped at 60 seconds. 429 uses the same cap, then jittered backoff when the header is missing. 401, 402, and 409 do not retry.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/browseruse

## License

Apache-2.0

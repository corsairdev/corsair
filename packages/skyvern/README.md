# @corsair-dev/skyvern

Run Skyvern browser tasks and agents, manage browser sessions, and inspect run results, schedules, folders and artifacts.

## Install

```bash
pnpm add @corsair-dev/skyvern
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `agents.create` | `skyvern.api.agents.create` | `destructive` | Create an agent with its first set of blocks and parameters. Accepts an optional idempotency key. |
| `agents.delete` | `skyvern.api.agents.delete` | `destructive` | Delete a Skyvern agent by its workflow ID. |
| `agents.get` | `skyvern.api.agents.get` | `read` | Fetch an agent definition by permanent ID and optional version. HTTP request headers and bodies are masked. |
| `agents.list` | `skyvern.api.agents.list` | `read` | List agent definitions for the organization. HTTP request headers and bodies are masked. |
| `agents.listVersions` | `skyvern.api.agents.listVersions` | `read` | List saved versions of an agent. HTTP request headers and bodies are masked. |
| `agents.move` | `skyvern.api.agents.move` | `write` | Update a workflow's folder assignment for the latest version. |
| `agents.resetBrowserProfile` | `skyvern.api.agents.resetBrowserProfile` | `destructive` | Clear an agent’s persisted browser profile, including cookies and saved sign-in state. Use this to recover a corrupted profile. |
| `agents.run` | `skyvern.api.agents.run` | `destructive` | Start a billable execution of an agent with supplied run inputs, optional browser configuration and callback. Each action costs up to 30 credits (15 for a cached action), max_steps_override is a per-task cap. Multiply it by the number of tasks that can run, including tasks in loops, to estimate the run cost. |
| `agents.update` | `skyvern.api.agents.update` | `destructive` | Submit an updated agent definition using the workflow ID to create a new version. |
| `artifacts.download` | `skyvern.api.artifacts.download` | `read` | Download existing artifact bytes, including bundles. Pass the run ID to use a fresh signed URL internally, with a 25 MiB download limit. |
| `artifacts.list` | `skyvern.api.artifacts.list` | `read` | List artifact metadata for a run. Use the run and artifact IDs with artifacts.download to retrieve its bytes. |
| `auditEvents.export` | `skyvern.api.auditEvents.export` | `read` | Export organization audit events within a date range as JSON. |
| `auditEvents.exportRunActivity` | `skyvern.api.auditEvents.exportRunActivity` | `read` | Export organization run activity within a date range as JSON. |
| `browserProfiles.create` | `skyvern.api.browserProfiles.create` | `destructive` | Create a blank browser profile, or create one from a persistent browser session or workflow run. |
| `browserProfiles.delete` | `skyvern.api.browserProfiles.delete` | `destructive` | Delete a browser profile (soft delete). |
| `browserProfiles.get` | `skyvern.api.browserProfiles.get` | `read` | Get a specific browser profile by ID. |
| `browserProfiles.getUsage` | `skyvern.api.browserProfiles.getUsage` | `read` | List the workflows, credentials, and recent runs that depend on a browser profile. |
| `browserProfiles.list` | `skyvern.api.browserProfiles.list` | `read` | Get all browser profiles for the organization. |
| `browserProfiles.update` | `skyvern.api.browserProfiles.update` | `write` | Update a browser profile's name and/or description. |
| `browserSessions.close` | `skyvern.api.browserSessions.close` | `destructive` | Close a session. Once closed, the session cannot be used again. |
| `browserSessions.create` | `skyvern.api.browserSessions.create` | `destructive` | Create a browser session that persists across multiple runs. Browser uptime costs 200 credits per hour, up to 800 credits for 240 minutes. Retry after a few seconds if Skyvern returns HTTP 504. |
| `browserSessions.extend` | `skyvern.api.browserSessions.extend` | `destructive` | Extend a live browser session by a number of minutes. Sessions are created with a timeout of at most 240 minutes and can be extended, one or more times, up to a total lifetime of 360 minutes (6 hours). The minutes are added to the session's current deadline. A request for more than the remaining headroom is granted the remainder, and the response carries a warning. The response's `timeout` is the session's new total budget in minutes, counted from when the session started. Browser uptime costs 200 credits per hour, up to 1,200 credits across a 360-minute session. |
| `browserSessions.get` | `skyvern.api.browserSessions.get` | `destructive` | Get details about a specific browser session, including the browser address for cdp connection. |
| `browserSessions.list` | `skyvern.api.browserSessions.list` | `destructive` | Get all active browser sessions for the organization. |
| `browserSessions.update` | `skyvern.api.browserSessions.update` | `destructive` | Update a live browser session. Currently supports toggling generate_browser_profile, which is read when the session ends to decide whether to save its browser profile. A session hosted by an external browser provider fixes it at creation and returns 409. |
| `browserTypes.list` | `skyvern.api.browserTypes.list` | `read` | List the selectable browser engines for the workflow/run browser_type setting. The list is runtime-capability aware: a runtime that can honor an explicit engine (the cloud dynamic-browser capability) returns all supported engines, while a runtime without it (OSS/self-host) returns an empty list rather than advertising selections the server would reject. |
| `credentials.create` | `skyvern.api.credentials.create` | `destructive` | Creates a new credential for the current organization. |
| `credentials.delete` | `skyvern.api.credentials.delete` | `destructive` | Deletes a specific credential by its ID. |
| `credentials.get` | `skyvern.api.credentials.get` | `read` | Retrieves a specific credential by its ID. |
| `credentials.list` | `skyvern.api.credentials.list` | `read` | Retrieves a paginated list of credentials for the current organization. |
| `credentials.sendTotp` | `skyvern.api.credentials.sendTotp` | `destructive` | Forward a TOTP (2FA, MFA) email or sms message containing the code to Skyvern. This endpoint stores the code in database so that Skyvern can use it while running tasks/workflows. |
| `credentials.update` | `skyvern.api.credentials.update` | `destructive` | Overwrites the stored credential data (e.g. username/password) while keeping the same credential_id. |
| `files.delete` | `skyvern.api.files.delete` | `destructive` | Delete a previously uploaded file. A file that does not exist, was already deleted, or belongs to another organization all answer 404 alike — the endpoint must not tell a caller whether someone else's file id exists. |
| `files.upload` | `skyvern.api.files.upload` | `destructive` | Upload a file to Skyvern storage so runs can reference it as an input. Returns the file id, its storage URI, a presigned download URL, and the expiry implied by the requested retention period. |
| `folders.create` | `skyvern.api.folders.create` | `write` | Create a folder that can hold workflows. Supply a title and optionally a description. |
| `folders.delete` | `skyvern.api.folders.delete` | `destructive` | Delete the specified folder. Set delete_workflows only when its workflows should also be deleted. |
| `folders.get` | `skyvern.api.folders.get` | `read` | Get a specific folder by ID. |
| `folders.list` | `skyvern.api.folders.list` | `read` | List folders for the current organization so workflows can be organized by folder ID. |
| `folders.update` | `skyvern.api.folders.update` | `write` | Update a folder's title or description. |
| `jobApplications.extract` | `skyvern.api.jobApplications.extract` | `destructive` | Start a workflow run that extracts structured details from a job posting. Each attempt costs 50 credits. |
| `jobApplications.listRuns` | `skyvern.api.jobApplications.listRuns` | `read` | List workflow runs started by job recipe requests. |
| `jobApplications.submit` | `skyvern.api.jobApplications.submit` | `destructive` | Start a workflow run that applies to a job with a résumé and optional credentials. A run costs 200 credits per application or 400 with sign-in, charged when it starts even if it stops early. |
| `runs.cancel` | `skyvern.api.runs.cancel` | `destructive` | Cancel a run (task or workflow). |
| `runs.cancelMany` | `skyvern.api.runs.cancelMany` | `destructive` | Cancel multiple runs (tasks or workflows) in a single request. |
| `runs.get` | `skyvern.api.runs.get` | `read` | Get run information (task run, workflow run). |
| `runs.getTimeline` | `skyvern.api.runs.getTimeline` | `read` | Get timeline for a run (workflow run or task_v2 run). |
| `runs.list` | `skyvern.api.runs.list` | `read` | Paginate tasks and agent runs across the organization, with status and run-type filters. Use runs.listAgents for workflow creation-date bounds. |
| `runs.listAgents` | `skyvern.api.runs.listAgents` | `read` | List agent workflow runs across the organization. Filter by status, search_key, error_code or workflow creation date. Free-text searches default to the 30 days before created_at_end or the current time when created_at_start is omitted. |
| `runs.listByAgent` | `skyvern.api.runs.listByAgent` | `read` | List runs of one agent by permanent ID. Use pagination, search_key, error_code, and status or date filters to find earlier runs. |
| `runs.replayWebhook` | `skyvern.api.runs.replayWebhook` | `destructive` | Retry sending the webhook for a run. |
| `runs.retry` | `skyvern.api.runs.retry` | `destructive` | Retry a workflow run using its original parameters. Each action costs up to 30 credits (15 for a cached action), with steps capped per task. |
| `schedules.cancel` | `skyvern.api.schedules.cancel` | `destructive` | Cancel a one-time schedule that has not fired yet. The schedule stays readable with dispatch_status canceled. Returns 409 once it has fired or was already canceled, and 422 for a recurring schedule. |
| `schedules.create` | `skyvern.api.schedules.create` | `destructive` | Create a cron, fixed-interval or one-time schedule that runs the given agent automatically with a fixed set of parameters. An interval schedule first runs at first_fire_at, or one interval after creation. A one-time schedule runs once at run_at. Returns the stored schedule and its next upcoming run times. Each triggered run incurs ordinary agent charges, up to 30 credits per action (15 for a cached action). |
| `schedules.delete` | `skyvern.api.schedules.delete` | `destructive` | Permanently delete a schedule so it never triggers again. Returns an acknowledgement flag. |
| `schedules.disable` | `skyvern.api.schedules.disable` | `write` | Pause a schedule without deleting it. This stops future scheduled runs and their charges. Returns the updated schedule. |
| `schedules.enable` | `skyvern.api.schedules.enable` | `destructive` | Resume a paused schedule so it starts triggering runs again. Each run costs up to 30 credits per action (15 for a cached action). Returns the updated schedule. |
| `schedules.get` | `skyvern.api.schedules.get` | `read` | Fetch one schedule belonging to an agent. Returns the schedule's cron expression or interval, timezone, parameters, enabled state, and next upcoming run times. |
| `schedules.list` | `skyvern.api.schedules.list` | `read` | List every schedule in the organization, across all agents, filterable by active/paused status and a search term matched against agent title or schedule name. Returns a paginated list plus the total count. |
| `schedules.listByAgent` | `skyvern.api.schedules.listByAgent` | `read` | List all schedules attached to a single agent. Returns the schedules in creation order. |
| `schedules.update` | `skyvern.api.schedules.update` | `destructive` | Replace a schedule's cron expression, interval or one-time run_at, timezone, run parameters, and enabled state. A one-time schedule stays one-time and can change only until it fires; afterwards this returns 409. Returns the updated schedule and its next upcoming run times. Enabling it resumes runs that cost up to 30 credits per action (15 for a cached action). |
| `server.getVersion` | `skyvern.api.server.getVersion` | `read` | Return the git commit SHA of the Skyvern server build. |
| `smsNumbers.list` | `skyvern.api.smsNumbers.list` | `read` | List the Skyvern-managed SMS numbers for the authenticated organization. |
| `smsNumbers.provision` | `skyvern.api.smsNumbers.provision` | `destructive` | Purchase and configure a Skyvern-managed SMS number for the authenticated organization. Skyvern charges $10 per month, with the first month charged at setup. |
| `smsNumbers.release` | `skyvern.api.smsNumbers.release` | `destructive` | For billing-exempt numbers, forwarding stops immediately. For numbers with a subscription, billing and forwarding continue until the current billing period ends. Skyvern then holds the number for 30 days before it can be reassigned. Release a provisioned SMS number. |
| `smsNumbers.search` | `skyvern.api.smsNumbers.search` | `read` | Search for available US Skyvern-managed SMS numbers, optionally by area code. |
| `tasks.downloadFiles` | `skyvern.api.tasks.downloadFiles` | `destructive` | Start a billable browser task that follows navigation instructions to download a file. Poll the returned run ID. Each action costs up to 30 credits (15 for a cached action), bounded by the configured max_steps. |
| `tasks.login` | `skyvern.api.tasks.login` | `destructive` | Start a billable browser sign-in with a stored Skyvern, Bitwarden, 1Password or Azure Vault credential. Poll the returned run ID. Each action costs up to 30 credits (15 for a cached action), bounded by the configured max_steps. |
| `tasks.run` | `skyvern.api.tasks.run` | `destructive` | Start a billable browser task with a natural language prompt and optional starting URL. Each action costs up to 30 credits (15 for a cached action), bounded by the configured max_steps. |
| `twilioCredentials.connect` | `skyvern.api.twilioCredentials.connect` | `destructive` | Validate and store Twilio credentials for the current organization. |
| `twilioCredentials.disconnect` | `skyvern.api.twilioCredentials.disconnect` | `destructive` | Remove the stored Twilio credentials after connected phone numbers are disabled. |
| `twilioCredentials.get` | `skyvern.api.twilioCredentials.get` | `read` | Get the safe Twilio credential metadata for the current organization. |
| `twilioNumbers.disable` | `skyvern.api.twilioNumbers.disable` | `destructive` | Disable SMS forwarding for a phone number registered in the current organization. |
| `twilioNumbers.enable` | `skyvern.api.twilioNumbers.enable` | `destructive` | Enable SMS forwarding for a Twilio phone number in the current organization. |
| `twilioNumbers.list` | `skyvern.api.twilioNumbers.list` | `read` | List SMS-capable phone numbers available in the connected Twilio account. |
| `twilioNumbers.listRegistered` | `skyvern.api.twilioNumbers.listRegistered` | `read` | List the current organization's phone numbers registered for SMS forwarding. |

## Auth

Store the Skyvern API key on the account when you configure a credential store. A standalone client without a store can pass the key option.

## Webhooks

Handles 5 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/skyvern

## License

Apache-2.0

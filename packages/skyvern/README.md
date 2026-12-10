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
| `agents.run` | `skyvern.api.agents.run` | `destructive` | Start a billable execution of an agent with supplied run inputs, optional browser configuration and callback. Each action costs up to 30 credits (15 for a cached action), bounded by the configured max_steps. |
| `agents.update` | `skyvern.api.agents.update` | `destructive` | Submit an updated agent definition using the workflow ID to create a new version. |
| `artifacts.download` | `skyvern.api.artifacts.download` | `destructive` | Download the raw content of an artifact (supports bundled artifacts). |
| `artifacts.list` | `skyvern.api.artifacts.list` | `read` | List artifact metadata for a run. Use the artifact ID with artifacts.download to retrieve its bytes. |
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
| `browserSessions.extend` | `skyvern.api.browserSessions.extend` | `destructive` | Extend a live browser session by a number of minutes. Sessions are created with a timeout of at most 240 minutes and can be extended, one or more times, up to a total lifetime of 360 minutes (6 hours). The minutes are added to the session's current deadline. A request for more than the remaining headroom is granted the remainder, and the response carries a warning. The response's `timeout` is the session's new total budget in minutes, counted from when the session started. |
| `browserSessions.get` | `skyvern.api.browserSessions.get` | `destructive` | Get details about a specific browser session, including the browser address for cdp connection. Browser uptime costs 200 credits per hour, up to 1,200 credits across a 360-minute session. |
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
| `runs.listAgents` | `skyvern.api.runs.listAgents` | `read` | List workflow runs across all workflows for the current organization. Results are paginated and can be filtered by status, search_key, and error_code. All filters are combined with AND logic — a run must match every supplied filter to be returned. ### search_key A case-insensitive substring search that matches against any of the following fields: \| Searched field \| Description \| \|---\|---\| \| `workflow_run_id` \| The unique run identifier (e.g. `wr_123…`) \| \| `workflow_permanent_id` \| The permanent ID of the workflow that ran (e.g. `wpid_123…`) \| \| Workflow title \| The title of the workflow that ran \| \| Parameter key \| The `key` of any workflow parameter definition associated with the run \| \| Parameter description \| The `description` of any workflow parameter definition \| \| Run parameter value \| The actual value supplied for any parameter when the run was created \| \| `extra_http_headers` \| Extra HTTP headers attached to the run (header names, and values that are a bare `{{ parameter }}` reference) \| \| `webhook_callback_url` \| The webhook URL the run posts its result to \| Soft-deleted parameter definitions are excluded from key/description matching. A run is returned if any of the fields above contain the search term. A complete identifier also matches the run that used it, by exact equality: \| Identifier \| Description \| \|---\|---\| \| `browser_profile_id` \| The browser profile the run used (e.g. `bp_123…`) \| \| `browser_session_id` \| The browser session the run used (e.g. `pbs_123…`) \| \| Credential id \| A credential the run used (e.g. `cred_123…`) \| \| `workflow_run_id` \| The run itself (e.g. `wr_123…`) \| \| Task id \| The workflow run the task ran in, when that run is top-level (e.g. `tsk_123…`) \| A complete browser profile, browser session, workflow run or task id is matched against those identifiers only, not the text fields above. A credential id matches a run when it is the run's sequential credential, the credential the run selected from a pool or fell back to, or the credential bound by a credential parameter on the run's workflow version when the run was created and the run recorded no selection for that parameter. Other pool and fallback members the run did not use do not match. ### Default search window A `search_key` other than a complete browser profile, browser session, workflow run or task id is matched only against runs created in the 30 days before `created_at_end` (or before now) unless the request supplies `created_at_start`. This includes complete credential ids. Supply `created_at_start` (and optionally `created_at_end`) to search a different range. Explicit bounds apply to every search, complete ids included. Listings without `search_key` are not windowed. To fetch one run by its id, use `GET /v1/runs/{run_id}`. ### created_at_start / created_at_end Optional ISO 8601 bounds on the run's creation time: `created_at_start` is inclusive and `created_at_end` is exclusive. A timestamp without an offset is read as UTC. ### error_code An exact-match filter against the `error_code` field inside each task's `errors` JSON array. A run matches if any of its tasks contains an error object with a matching `error_code` value. Error codes are user-defined strings set during workflow execution (e.g. `INVALID_CREDENTIALS`, `LOGIN_FAILED`, `CAPTCHA_DETECTED`). ### Combining filters All query parameters use AND logic: - `?status=failed` — only failed runs - `?status=failed&error_code=LOGIN_FAILED` — failed runs and have a LOGIN_FAILED error - `?status=failed&error_code=LOGIN_FAILED&search_key=prod_credential` — all three conditions must match (searched over the last 30 days) - `?search_key=prod_credential&created_at_start=2026-01-01T00:00:00Z&created_at_end=2026-02-01T00:00:00Z` — search one explicit month. |
| `runs.listByAgent` | `skyvern.api.runs.listByAgent` | `read` | List runs for a specific workflow. Supports filtering by status, search_key, and error_code. All filters are combined with AND logic. Unindexed free-text searches can paginate only through the first 1,000 matching runs. Split larger exports into narrower `created_at_start`/`created_at_end` windows or use a complete run/task ID. ### search_key Case-insensitive substring search across: workflow run ID, parameter key, parameter description, run parameter value, extra HTTP headers and webhook callback URL. A run is returned if any of these fields match. Soft-deleted parameter definitions are excluded from key/description matching. A complete browser profile ID, browser session ID or credential ID matches the run that used it exactly (no substring match). A complete workflow run ID matches that run. A complete task ID matches the workflow run the task ran in, when this list includes that run, or the standalone task itself where standalone tasks are listed. A complete browser profile, browser session, workflow run or task ID is matched against those identifiers only, not the text fields. A credential ID matches when it is the run's sequential credential, the credential the run selected from a pool or fell back to, or the credential bound by a credential parameter on the run's workflow version when the run was created and the run recorded no selection for it. The workflow title and workflow permanent ID are matched as well. ### error_code Exact-match filter on the `error_code` field inside each task's `errors` JSON array. A run matches if any of its tasks contains an error with a matching `error_code`. ### include_child_runs Child runs — runs this workflow started from inside another workflow run — are excluded by default, so the history shows only top-level runs. Pass `include_child_runs=true` to list them as well; every run carries a `parent_workflow_run_id` that is `null` for top-level runs. |
| `runs.replayWebhook` | `skyvern.api.runs.replayWebhook` | `destructive` | Retry sending the webhook for a run. |
| `runs.retry` | `skyvern.api.runs.retry` | `destructive` | Retry a workflow run using the original run parameters. |
| `schedules.cancel` | `skyvern.api.schedules.cancel` | `destructive` | Cancel a one-time schedule that has not fired yet. The schedule stays readable with dispatch_status canceled. Returns 409 once it has fired or was already canceled, and 422 for a recurring schedule. |
| `schedules.create` | `skyvern.api.schedules.create` | `destructive` | Create a cron, fixed-interval or one-time schedule that runs the given agent automatically with a fixed set of parameters. An interval schedule first runs at first_fire_at, or one interval after creation. A one-time schedule runs once at run_at. Returns the stored schedule and its next upcoming run times. |
| `schedules.delete` | `skyvern.api.schedules.delete` | `destructive` | Permanently delete a schedule so it never triggers again. Returns an acknowledgement flag. |
| `schedules.disable` | `skyvern.api.schedules.disable` | `write` | Pause a schedule so it stops triggering runs, without deleting it. Returns the updated schedule. |
| `schedules.enable` | `skyvern.api.schedules.enable` | `destructive` | Resume a paused schedule so it starts triggering runs again. Returns the updated schedule. |
| `schedules.get` | `skyvern.api.schedules.get` | `read` | Fetch one schedule belonging to an agent. Returns the schedule's cron expression or interval, timezone, parameters, enabled state, and next upcoming run times. |
| `schedules.list` | `skyvern.api.schedules.list` | `read` | List every schedule in the organization, across all agents, filterable by active/paused status and a search term matched against agent title or schedule name. Returns a paginated list plus the total count. |
| `schedules.listByAgent` | `skyvern.api.schedules.listByAgent` | `read` | List all schedules attached to a single agent. Returns the schedules in creation order. |
| `schedules.update` | `skyvern.api.schedules.update` | `destructive` | Replace a schedule's cron expression, interval or one-time run_at, timezone, run parameters, and enabled state. A one-time schedule stays one-time and can change only until it fires; afterwards this returns 409. Returns the updated schedule and its next upcoming run times. |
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

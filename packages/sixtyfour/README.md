# @corsair-dev/sixtyfour

Search and enrich people and companies, track jobs and monitors, and run Atlas investigations.

## Install

```bash
pnpm add @corsair-dev/sixtyfour
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getBalance` | `sixtyfour.api.account.getBalance` | `read` | Returns your organization's credit balance. Free. |
| `account.getCapabilities` | `sixtyfour.api.account.getCapabilities` | `read` | Returns available features and search pricing for this credential and active team. Free. An unavailable feature check omits that feature. Each operation enforces its own permissions. |
| `atlas.continueInvestigation` | `sixtyfour.api.atlas.continueInvestigation` | `destructive` | Continue or resume one investigation. Reuse idempotencyKey to avoid a second paid run. The maximum research budget is 2,500 xhigh credits or 500 Scout credits. Org charts charge 20 credits per newly placed person without a published per-run cap. |
| `atlas.exportIdentifiers` | `sixtyfour.api.atlas.exportIdentifiers` | `read` | Every email address, phone number, IP address, name, organization, account and domain the investigation's live findings name, one row each: its `Type`, `Value` and `Confidence`, whom it is `About` and how (`Relation`), a `Source URL`, the `Finding` that names it with its `Finding ID`, and when it was `First Seen`. Retired findings are left out. Emails and IP addresses are also read from findings about something else; those rows leave `About` and `Relation` empty. |
| `atlas.generateReport` | `sixtyfour.api.atlas.generateReport` | `write` | Start or re-use the free PDF build from current findings. Use atlas.getCurrentReportPdf to obtain the latest report and retry interval. |
| `atlas.getAtlasAccess` | `sixtyfour.api.atlas.getAtlasAccess` | `read` | Whether your organization can use Atlas, and the engines it can run with each engine's price in credits per unit. |
| `atlas.getCurrentReportPdf` | `sixtyfour.api.atlas.getCurrentReportPdf` | `read` | Read the latest Atlas report PDF, including its freshness headers. While a build runs, the result gives the retry interval. Start a missing report with atlas.generateReport. |
| `atlas.getEvents` | `sixtyfour.api.atlas.getEvents` | `read` | Read paged Atlas sessions, turn summaries and tool event metadata. Raw tool inputs, outputs and reasoning are removed from payloads. |
| `atlas.getGraph` | `sixtyfour.api.atlas.getGraph` | `read` | The attribution graph: `nodes` (findings with source URLs and quotes) and `edges` (confidence-weighted links). |
| `atlas.getHistoryPdf` | `sixtyfour.api.atlas.getHistoryPdf` | `read` | Downloads an earlier report's stored PDF. |
| `atlas.getInvestigation` | `sixtyfour.api.atlas.getInvestigation` | `read` | One investigation, in the shape `GET /v1/atlas/investigations` lists: its name, status, subject (`lead_info`), cost and, when another team shared it with yours, who shared it. |
| `atlas.getOutput` | `sixtyfour.api.atlas.getOutput` | `read` | Read the latest structured output for the investigation, including org chart people, teams, and reporting relationships. Org chart relationship certainty and its confidence entries are omitted. Empty data means the current run has not published output yet. |
| `atlas.getReportDocument` | `sixtyfour.api.atlas.getReportDocument` | `write` | Reads the latest published report without forcing a rewrite. If none exists, starts a build unless cached_only is true. |
| `atlas.getReportHistory` | `sixtyfour.api.atlas.getReportHistory` | `read` | Lists reports published before the current one, newest first. Pass next_cursor as cursor for the next older page. |
| `atlas.getReportJob` | `sixtyfour.api.atlas.getReportJob` | `read` | Reads one report build's status and download readiness, including earlier completed builds. |
| `atlas.getReportStatus` | `sixtyfour.api.atlas.getReportStatus` | `read` | The most recent report job. 404 until generation has been requested. |
| `atlas.listFileEntries` | `sixtyfour.api.atlas.listFileEntries` | `read` | A page of workspace file metadata, without file contents. |
| `atlas.listFiles` | `sixtyfour.api.atlas.listFiles` | `read` | Every file in the workspace. Attachments carry their metadata inline; fetch bytes via the file endpoint. |
| `atlas.listFindings` | `sixtyfour.api.atlas.listFindings` | `read` | A bounded page of attribution-graph findings, oldest first. |
| `atlas.listInvestigations` | `sixtyfour.api.atlas.listInvestigations` | `read` | Your team's Atlas investigations and the ones shared with it, newest first. `shared` is `null` for your team's own. Page with `next_cursor` (send it as `after`) until it is `null`; a page can be short before the end. |
| `atlas.listLinks` | `sixtyfour.api.atlas.listLinks` | `read` | A bounded page of confidence-weighted links between findings, oldest first. |
| `atlas.reviseReport` | `sixtyfour.api.atlas.reviseReport` | `write` | Rewrites the report using feedback and evidence uploaded by the caller. People may use their own uploads; API keys may use only files uploaded by that key. An empty feedback string clears the custom brief. Requires Idempotency-Key; unchanged retries return the accepted job. New revisions wait until research finishes. |
| `atlas.startBatch` | `sixtyfour.api.atlas.startBatch` | `destructive` | Start up to 10 Atlas investigations, up to 25,000 total xhigh credits or 5,000 Scout credits for ordinary research. Org charts charge 20 credits per unique person placed and have no per-run cap. |
| `atlas.startInvestigation` | `sixtyfour.api.atlas.startInvestigation` | `destructive` | Start one Atlas investigation. Individual research runs cost at most 2,500 xhigh credits or 500 Scout credits. Org charts charge 20 credits per unique person placed with no per-run cap. |
| `connections.deleteConnection` | `sixtyfour.api.connections.deleteConnection` | `destructive` | Deletes a connection and its secret. Runs already in progress can no longer call it. |
| `connections.getConnection` | `sixtyfour.api.connections.getConnection` | `read` | Returns one connection. The secret is never returned, only its last four characters. |
| `connections.listConnections` | `sixtyfour.api.connections.listConnections` | `read` | Lists your team's connections. A connection lets your team's research agents call one of your own APIs. |
| `connections.saveConnection` | `sixtyfour.api.connections.saveConnection` | `destructive` | Creates the connection `name`, or replaces its settings. Runs already in progress use the new settings on their next call. |
| `contacts.find` | `sixtyfour.api.contacts.find` | `destructive` | Start a contact job for up to 25 people. Work email, personal email and phone cost 0.5, 2 and 3 credits per result. Confirming discovered email addresses costs up to 0.1 credit per verification. The plugin cap permits up to 142.5 credits when all 25 requests yield all three contact types and verify both emails. |
| `contacts.reverseLookup` | `sixtyfour.api.contacts.reverseLookup` | `destructive` | Start reverse lookup for up to 25 inputs. Matches cost 0.5 credits per email or 3 per phone, up to 75 credits per request. |
| `contacts.verifyEmail` | `sixtyfour.api.contacts.verifyEmail` | `read` | Verify one email at 0.1 credit per request. |
| `feedback.getFeedback` | `sixtyfour.api.feedback.getFeedback` | `read` | Returns one feedback submission your team sent. |
| `feedback.listFeedback` | `sixtyfour.api.feedback.listFeedback` | `read` | Lists the feedback your team sent, newest first. |
| `feedback.sendFeedback` | `sixtyfour.api.feedback.sendFeedback` | `write` | Tells Sixtyfour a result was right or wrong: a rating, a comment, or corrected field values. Send at least one of `comment`, `rating` or `corrections`. Name the Job with `job_id` so the feedback reaches the result it is about. Free. |
| `files.createFile` | `sixtyfour.api.files.createFile` | `write` | Upload one CSV, JSON, JSONL or NDJSON file as multipart up to 16 MiB. |
| `files.download` | `sixtyfour.api.files.download` | `read` | Download one accessible file up to 16 MiB. For export jobs, take the file ID from jobs.getJob after success. Corsair retrieves its fresh private URL and returns the file bytes. |
| `files.getFile` | `sixtyfour.api.files.getFile` | `read` | Read one file’s metadata. Use files.download for the file contents. |
| `files.getFiles` | `sixtyfour.api.files.getFiles` | `read` | Lists files you can access, from newest to oldest. |
| `files.removeFile` | `sixtyfour.api.files.removeFile` | `destructive` | Removes a file from your library. Existing Jobs keep their data. |
| `intelligence.enrichLinkedIn` | `sixtyfour.api.intelligence.enrichLinkedIn` | `destructive` | Start a LinkedIn enrichment job for 0.3 credits, even if no profile is found. Poll jobs.getJob if it is still running. |
| `intelligence.researchCompanies` | `sixtyfour.api.intelligence.researchCompanies` | `destructive` | Start a paid company research job. At most 25 rows. Pricing is 0.3, 1, 5 or 15 credits per row by tier, up to 375 credits per request. |
| `intelligence.researchPeople` | `sixtyfour.api.intelligence.researchPeople` | `destructive` | Start a paid person research job. At most 25 rows. Pricing is 0.3, 1, 20 or 40 credits per row by tier, up to 1,000 credits per request. |
| `intelligence.verifyBusiness` | `sixtyfour.api.intelligence.verifyBusiness` | `destructive` | Verify the supplied facts against public sources. An Agentic KYB check costs 50 credits per record. |
| `jobs.cancelJob` | `sixtyfour.api.jobs.cancelJob` | `destructive` | Requests cancellation. Finished Jobs stay unchanged. Completed work stays charged. |
| `jobs.downloadResult` | `sixtyfour.api.jobs.downloadResult` | `read` | Download one file up to 16 MiB from a completed export, bulk intelligence job, or workflow. Failed workflow runs can also have result files. Select a file by its zero-based position in the job result array. Corsair uses the job’s private link internally or resolves its file ID. |
| `jobs.getJob` | `sixtyfour.api.jobs.getJob` | `read` | Returns a Job with its current status and results. Poll again after `next_poll_after` seconds while it is queued or running. When the job succeeds, use jobs.downloadResult for a result file. |
| `jobs.listJobItems` | `sixtyfour.api.jobs.listJobItems` | `read` | Lists the results for each input record. |
| `jobs.listJobs` | `sixtyfour.api.jobs.listJobs` | `read` | Lists Jobs you can access, from newest to oldest. |
| `jobs.startExport` | `sixtyfour.api.jobs.startExport` | `write` | Start an export of Job results or list members to CSV, JSON or NDJSON. Poll jobs.getJob until it succeeds, then use jobs.downloadResult. |
| `lists.createList` | `sixtyfour.api.lists.createList` | `write` | Creates a fixed list of people or companies from IDs, a file or search results. |
| `lists.deleteList` | `sixtyfour.api.lists.deleteList` | `destructive` | Deletes a list. Source files and searches stay unchanged. |
| `lists.getList` | `sixtyfour.api.lists.getList` | `read` | Returns a list's size and build status. |
| `lists.listLists` | `sixtyfour.api.lists.listLists` | `read` | Lists saved lists your team can access. |
| `lists.listRows` | `sixtyfour.api.lists.listRows` | `read` | Lists the people or company IDs in a saved list. |
| `monitors.addMonitorRows` | `sixtyfour.api.monitors.addMonitorRows` | `destructive` | Add 1–25 inline rows and their key_columns. Invalid or duplicate rows reject the batch. Adding rows is free, preserves settings and starts no check. Retry the same body and `Idempotency-Key` for the same result. Returns the accepted inline rows. See [examples, column rules and billing](https://docs.sixtyfour.ai/api-reference/monitors/monitors-endpoints#add-rows). |
| `monitors.atlasMonitorCheckPrice` | `sixtyfour.api.monitors.atlasMonitorCheckPrice` | `read` | Returns this account’s initial Atlas investigation price and recurring check price in credits. A check costs one fifth of the account’s investigation rate. |
| `monitors.cancelMonitor` | `sixtyfour.api.monitors.cancelMonitor` | `destructive` | Cancels a monitor for good. It stops checking and cannot be resumed. Its history stays readable. To stop a monitor for a while, update it with `is_active: false` instead. |
| `monitors.createMonitor` | `sixtyfour.api.monitors.createMonitor` | `destructive` | Create a monitor for up to 25 rows. Standard xhigh checks cost 50 credits per row. A new Atlas investigation normally costs 250 credits once. Read the account rate with monitors.atlasMonitorCheckPrice. Charges recur on the configured schedule. |
| `monitors.downloadSnapshot` | `sixtyfour.api.monitors.downloadSnapshot` | `read` | Downloads the whole table as it was at one point in time, as CSV. |
| `monitors.exportSnapshots` | `sixtyfour.api.monitors.exportSnapshots` | `read` | Downloads several snapshots as one ZIP archive with a CSV per snapshot. |
| `monitors.getMonitor` | `sixtyfour.api.monitors.getMonitor` | `read` | Returns a monitor, its status and its next check times. |
| `monitors.getMonitorRow` | `sixtyfour.api.monitors.getMonitorRow` | `read` | Returns one row and the current value of each watched field. |
| `monitors.listForInvestigation` | `sixtyfour.api.monitors.listForInvestigation` | `read` | Lists visible monitors attached to this investigation, including their settings and edit permission. Includes paused and stopped monitors; follow next_cursor to continue. |
| `monitors.listLatestChanges` | `sixtyfour.api.monitors.listLatestChanges` | `read` | Returns when each watched field last changed on each row, as row ID to field name to time. |
| `monitors.listLinkedinFields` | `sixtyfour.api.monitors.listLinkedinFields` | `read` | Lists the LinkedIn profile fields a LinkedIn monitor can watch. |
| `monitors.listMonitorRows` | `sixtyfour.api.monitors.listMonitorRows` | `read` | Lists a monitor's rows with the current value of each watched field. |
| `monitors.listMonitorRuns` | `sixtyfour.api.monitors.listMonitorRuns` | `read` | Lists a monitor's checks, newest first. |
| `monitors.listMonitors` | `sixtyfour.api.monitors.listMonitors` | `read` | Lists your team's monitors, newest first. |
| `monitors.listRowEvents` | `sixtyfour.api.monitors.listRowEvents` | `read` | Lists what changed on one row over time, newest first. |
| `monitors.listRunChanges` | `sixtyfour.api.monitors.listRunChanges` | `read` | Lists the rows that changed in one finished run, with the previous and current value of each changed field. |
| `monitors.listSnapshots` | `sixtyfour.api.monitors.listSnapshots` | `read` | Lists the points in time when the table changed, newest first. Each one can be downloaded as a CSV. |
| `monitors.listUpdates` | `sixtyfour.api.monitors.listUpdates` | `read` | Changes visible to this caller, newest first. Requires Atlas monitoring access. Filter by investigation or folder; follow next_cursor even after an empty page. |
| `monitors.markRead` | `sixtyfour.api.monitors.markRead` | `write` | Marks this exact update as read for the signed-in user. Repeated calls are safe and do not mark later updates as read. |
| `monitors.prepareAtlas` | `sixtyfour.api.monitors.prepareAtlas` | `write` | Saves monitor settings for an existing Atlas investigation without running research. Prefer creating directly with atlas.investigation_id on POST /v1/monitors; preparation remains available for existing clients. |
| `monitors.startMonitorRun` | `sixtyfour.api.monitors.startMonitorRun` | `destructive` | Start a monitor run without waiting for the next scheduled check. The per-row charge follows the monitor tier, up to 50 credits per xhigh row including Atlas checks. |
| `monitors.updateMonitor` | `sixtyfour.api.monitors.updateMonitor` | `destructive` | Updates a monitor. Fields you omit keep their current value. Atlas monitors accept new watched fields and instructions. Other monitor types keep their watched fields fixed. |
| `monitors.updateMonitorRow` | `sixtyfour.api.monitors.updateMonitorRow` | `destructive` | Switches one row on or off. A row that is off is not checked and not charged. |
| `schedules.createSchedule` | `sixtyfour.api.schedules.createSchedule` | `destructive` | Creates a schedule that runs a workflow on a cron expression. Each run starts a Job, the same as running the workflow yourself. New scheduled runs appear in `GET /v1/jobs?workflow_id={workflow_id}` after a short delay. The schedule keeps running if the person who created it leaves the team. Each scheduled run incurs the selected workflow’s own charges. |
| `schedules.deleteSchedule` | `sixtyfour.api.schedules.deleteSchedule` | `destructive` | Deletes a schedule. Runs it already started keep going, and the workflow is unchanged. |
| `schedules.getSchedule` | `sixtyfour.api.schedules.getSchedule` | `read` | Returns a schedule and its next run times. |
| `schedules.listSchedules` | `sixtyfour.api.schedules.listSchedules` | `read` | Lists your team's schedules, newest first. |
| `schedules.updateSchedule` | `sixtyfour.api.schedules.updateSchedule` | `destructive` | Updates a schedule. Fields you omit keep their current value. To pause a schedule, send `is_active: false`. Resuming it clears `disabled_reason`. |
| `search.companies` | `sixtyfour.api.search.companies` | `destructive` | Start a company search. Up to 100 returned results at 0.1 credit per result, at most 10 credits. |
| `search.getCompanyFieldValues` | `sixtyfour.api.search.getCompanyFieldValues` | `read` | Lists the most frequent values of one company search field. |
| `search.getPeopleFieldValues` | `sixtyfour.api.search.getPeopleFieldValues` | `read` | Lists the most frequent values of one people search field. |
| `search.listCompanyFields` | `sixtyfour.api.search.listCompanyFields` | `read` | Lists supported fields and query limits for company searches. |
| `search.listPeopleFields` | `sixtyfour.api.search.listPeopleFields` | `read` | Lists supported fields and query limits for people searches. |
| `search.people` | `sixtyfour.api.search.people` | `destructive` | Start a people search. Up to 100 returned results at 0.1 credit per result, at most 10 credits. |
| `skills.deleteSkill` | `sixtyfour.api.skills.deleteSkill` | `destructive` | Deletes a skill at the `version` you last read. An outdated `version` fails with `aborted`. |
| `skills.getSkill` | `sixtyfour.api.skills.getSkill` | `read` | Returns one skill and its current `version`. |
| `skills.listSkills` | `sixtyfour.api.skills.listSkills` | `read` | Lists your team's skills. A skill is a set of instructions your team's research agents read when it applies. |
| `skills.saveSkill` | `sixtyfour.api.skills.saveSkill` | `destructive` | Creates the skill `name`, or replaces it when you send its current `version`. A replace with an outdated `version` fails with `aborted`, so two people editing the same skill cannot overwrite each other. Read the skill again and retry with the new `version`. |
| `templates.getTemplate` | `sixtyfour.api.templates.getTemplate` | `read` | Returns one template with its blocks. Free. A template your organization owns needs your API key. |
| `templates.listTemplates` | `sixtyfour.api.templates.listTemplates` | `read` | Lists ready-made workflows you can copy. Free. Without an API key you get Sixtyfour's templates. With one you also get the templates your organization owns. |
| `webhooks.getTestEvent` | `sixtyfour.api.webhooks.getTestEvent` | `read` | Returns one webhook event with its example body. |
| `webhooks.listTestEvents` | `sixtyfour.api.webhooks.listTestEvents` | `read` | Lists the webhook events you can test, each with an example body. Free. Nothing is sent. |
| `webhooks.sendTestEvent` | `sixtyfour.api.webhooks.sendTestEvent` | `destructive` | Sends an example event to your HTTPS receiver, signed and retried as a real delivery is. Free. The call waits for your receiver and can take up to 100 seconds. Each call sends a new event, so do not retry it automatically. |
| `workflows.deleteWorkflow` | `sixtyfour.api.workflows.deleteWorkflow` | `destructive` | Deletes a workflow and its run history. Schedules for the workflow stop running. |
| `workflows.getWorkflow` | `sixtyfour.api.workflows.getWorkflow` | `read` | Read workflow metadata. The raw workflow definition is omitted. |
| `workflows.listBlocks` | `sixtyfour.api.workflows.listBlocks` | `read` | Lists the blocks you can use in a workflow definition, with the settings each one accepts. |
| `workflows.listWorkflows` | `sixtyfour.api.workflows.listWorkflows` | `read` | Lists the workflows you can access, without their definitions. |
| `workflows.runWorkflow` | `sixtyfour.api.workflows.runWorkflow` | `destructive` | Run a saved workflow. You can provide up to 25 inline rows for an Incoming Webhooks source. Saved CSV and search sources process every saved row at the workflow’s configured rates. Check that source size before starting. The 25-row cap covers only inline rows. Provide an idempotency key for safe retries, then poll jobs.getJob and use jobs.downloadResult. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 8 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/sixtyfour

## License

Apache-2.0

# @corsair-dev/inngest

Find failed Inngest runs, read their traces, rerun or cancel them, send events and invoke functions.

## Install

```bash
pnpm add @corsair-dev/inngest
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `inngest.api.account.get` | `read` | Get the Inngest account behind the key. |
| `account.getUsage` | `inngest.api.account.getUsage` | `read` | Read how many runs and steps the account has used in the billing period. |
| `apps.get` | `inngest.api.apps.get` | `read` | Get one app with its latest sync. |
| `apps.getSync` | `inngest.api.apps.getSync` | `read` | Get one sync with its status and error. |
| `apps.list` | `inngest.api.apps.list` | `read` | List apps with their latest sync. |
| `apps.listSyncs` | `inngest.api.apps.listSyncs` | `read` | List an app's syncs, newest first. |
| `apps.remove` | `inngest.api.apps.remove` | `destructive` | Delete an app that Inngest's compute runs. Its runs are cancelled and its workers stop. Run history stays. An app you host yourself is refused: archive it in the dashboard. |
| `apps.sync` | `inngest.api.apps.sync` | `destructive` | Sync an app from its URL. Inngest calls the URL and replaces the app's live functions with the ones it finds. |
| `builds.cancel` | `inngest.api.builds.cancel` | `destructive` | Cancel a build that has not finished. |
| `builds.get` | `inngest.api.builds.get` | `read` | Get one build with its status and error. |
| `builds.list` | `inngest.api.builds.list` | `read` | List recent builds. |
| `compute.listLogs` | `inngest.api.compute.listLogs` | `read` | Read the output of hosted apps, builds and sandboxes over at most 7 days. Compute is in beta. |
| `deploys.cancel` | `inngest.api.deploys.cancel` | `destructive` | Cancel a deploy that has not finished. |
| `deploys.get` | `inngest.api.deploys.get` | `read` | Get one deploy with its status and error. |
| `deploys.list` | `inngest.api.deploys.list` | `read` | List recent deploys. |
| `envs.create` | `inngest.api.envs.create` | `write` | Create a custom environment. |
| `envs.list` | `inngest.api.envs.list` | `read` | List custom environments. |
| `envs.setArchived` | `inngest.api.envs.setArchived` | `destructive` | Archive an environment, which stops its functions, or bring it back. |
| `events.get` | `inngest.api.events.get` | `read` | Get one event by its internal ID. Pass include with payload for the data. |
| `events.list` | `inngest.api.events.list` | `read` | List received events. Covers the last hour unless you set from. Pass include with payload for the data, at most 5 at a time. |
| `events.listRuns` | `inngest.api.events.listRuns` | `read` | List the runs an event started. |
| `events.send` | `inngest.api.events.send` | `destructive` | Send an event. Every function that listens for it starts. It can also cancel runs of functions that name it in their cancellations. With an id, sending the same event again within 24 hours starts nothing, except for functions that debounce or batch events and events that arrived while a function was paused. |
| `experiments.get` | `inngest.api.experiments.get` | `read` | Compare the variants of an experiment by runs and scores. |
| `experiments.list` | `inngest.api.experiments.list` | `read` | List the experiments in an environment. |
| `experiments.listByFunction` | `inngest.api.experiments.listByFunction` | `read` | List one function's experiments. |
| `functions.archive` | `inngest.api.functions.archive` | `destructive` | Archive a function, so events and schedules no longer start it. Runs in progress continue. functions.unarchive or a sync that still has the function brings it back. |
| `functions.get` | `inngest.api.functions.get` | `read` | Get one function with its triggers and limits. |
| `functions.getObjectState` | `inngest.api.functions.getObjectState` | `read` | Read the stored state of a durable object by its key. |
| `functions.invoke` | `inngest.api.functions.invoke` | `destructive` | Start one function directly with your own data. The reply holds the run ID. With an idempotencyKey, a repeated call is refused with 409 for a while instead of starting a second run, and the error names the first run. |
| `functions.list` | `inngest.api.functions.list` | `read` | List the functions of an environment with their triggers and limits. |
| `functions.listByApp` | `inngest.api.functions.listByApp` | `read` | List one app's functions with their triggers and limits. |
| `functions.pause` | `inngest.api.functions.pause` | `destructive` | Pause a function. New runs are skipped until functions.resume and are not made up later. Runs that are still unfinished after 7 days paused are cancelled. |
| `functions.pauseMany` | `inngest.api.functions.pauseMany` | `destructive` | Pause the functions of an app that you name. The reply says for each one whether it worked. |
| `functions.resume` | `inngest.api.functions.resume` | `destructive` | Resume a paused function. New events start it again. Runs skipped while it was paused are not created. |
| `functions.resumeMany` | `inngest.api.functions.resumeMany` | `destructive` | Resume the functions of an app that you name. The reply says for each one whether it worked. |
| `functions.unarchive` | `inngest.api.functions.unarchive` | `destructive` | Bring an archived function back, so events start it again. |
| `insights.listEventSchemas` | `inngest.api.insights.listEventSchemas` | `read` | List event types with the shape of their data, for writing a query. |
| `insights.listTables` | `inngest.api.insights.listTables` | `read` | List the tables and columns insights.query can read. |
| `insights.query` | `inngest.api.insights.query` | `read` | Query events and runs with SQL. insights.listTables shows the tables. diagnostics in the reply explains a query that didn't work. |
| `keys.listEventKeys` | `inngest.api.keys.listEventKeys` | `read` | List event keys by name and environment. The keys themselves are left out. |
| `keys.listSigningKeys` | `inngest.api.keys.listSigningKeys` | `read` | List signing keys by name and environment. The keys themselves are left out. |
| `processes.get` | `inngest.api.processes.get` | `read` | Get one process with its state and exit code. |
| `processes.getOutput` | `inngest.api.processes.getOutput` | `read` | Read what a process has written. The output is base64. |
| `processes.list` | `inngest.api.processes.list` | `read` | List the processes started in a sandbox. |
| `processes.signal` | `inngest.api.processes.signal` | `destructive` | Send a signal such as 15 to a process, which can end it. |
| `processes.start` | `inngest.api.processes.start` | `destructive` | Start a process in a sandbox without waiting for it. |
| `processes.wait` | `inngest.api.processes.wait` | `read` | Wait for a process to end and get its exit code, up to 5 minutes. |
| `runs.addScores` | `inngest.api.runs.addScores` | `write` | Save named scores for a run or its steps, for comparing experiments. |
| `runs.cancel` | `inngest.api.runs.cancel` | `destructive` | Cancel a run. No new steps start. |
| `runs.cancelMany` | `inngest.api.runs.cancelMany` | `destructive` | Cancel every unfinished run of a function that was queued between two times, running and sleeping ones too. There is no limit on the range, so narrow it with an if expression over the event where you can. It happens after the reply, a step that is already executing may finish, and each call makes another cancellation. |
| `runs.get` | `inngest.api.runs.get` | `read` | Get one run with its status and timing. Pass include with output for what it returned. |
| `runs.getTrace` | `inngest.api.runs.getTrace` | `read` | Get the steps of a run with timing and errors. Pass include with output for what each step returned. |
| `runs.list` | `inngest.api.runs.list` | `read` | List runs, newest first. Filter by status, time, app, function, or a CEL query over the event, output or error. |
| `runs.listByFunction` | `inngest.api.runs.listByFunction` | `read` | List one function's runs, newest first. Takes the same filters as runs.list. |
| `runs.listInboxEvents` | `inngest.api.runs.listInboxEvents` | `read` | List the events waiting in an object run's inbox. |
| `runs.replay` | `inngest.api.runs.replay` | `destructive` | Run a function again for every past run in a time range with the statuses you name. It can start many runs, and calling it twice replays them twice. |
| `runs.rerun` | `inngest.api.runs.rerun` | `destructive` | Start a new run with the same event. fromStep starts from one step instead, with other input if you give it. |
| `sandboxes.create` | `inngest.api.sandboxes.create` | `destructive` | Start a sandbox from the default image, your own image or a snapshot. It uses the account's compute until you remove or pause it. |
| `sandboxes.exec` | `inngest.api.sandboxes.exec` | `destructive` | Run a command in a sandbox and wait up to 5 minutes for its output and exit code. For longer ones use processes.start. |
| `sandboxes.get` | `inngest.api.sandboxes.get` | `read` | Get one sandbox with its status. |
| `sandboxes.list` | `inngest.api.sandboxes.list` | `read` | List sandboxes. Sandboxes are in beta. |
| `sandboxes.pause` | `inngest.api.sandboxes.pause` | `destructive` | Pause a sandbox. Its processes stop until sandboxes.resume. |
| `sandboxes.readFile` | `inngest.api.sandboxes.readFile` | `read` | Read a file from a sandbox, at most 25 MB. |
| `sandboxes.remove` | `inngest.api.sandboxes.remove` | `destructive` | Destroy a sandbox with everything in it that has no snapshot. |
| `sandboxes.resume` | `inngest.api.sandboxes.resume` | `destructive` | Resume a paused sandbox. |
| `sandboxes.writeFile` | `inngest.api.sandboxes.writeFile` | `destructive` | Write a file to a path in a sandbox, at most 25 MB. A file that is already there is replaced. |
| `sessions.list` | `inngest.api.sessions.list` | `read` | List the sessions of a session key. |
| `sessions.listKeys` | `inngest.api.sessions.listKeys` | `read` | List the session keys seen in an environment. |
| `sessions.listRuns` | `inngest.api.sessions.listRuns` | `read` | List the runs of one session. |
| `snapshots.create` | `inngest.api.snapshots.create` | `destructive` | Save a sandbox as a snapshot that can start new ones. |
| `snapshots.get` | `inngest.api.snapshots.get` | `read` | Get one sandbox snapshot. |
| `snapshots.list` | `inngest.api.snapshots.list` | `read` | List sandbox snapshots. |
| `snapshots.remove` | `inngest.api.snapshots.remove` | `destructive` | Delete a sandbox snapshot. |
| `webhooks.create` | `inngest.api.webhooks.create` | `destructive` | Create a webhook that turns HTTP calls into events. The reply holds its address, which other calls don't show again. Anyone who has it can send events. |
| `webhooks.list` | `inngest.api.webhooks.list` | `read` | List the webhooks that turn HTTP calls into events. Their addresses are left out, because anyone who has one can send events. |
| `webhooks.update` | `inngest.api.webhooks.update` | `destructive` | Change a webhook's name, transform or response function. Fields you leave out stay. An empty response removes the custom response. |

## Auth

In the Inngest dashboard, an organization admin can create a key on the API keys page. Give it read access, plus write access for what an agent may change. A signing key works too, for its own environment.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/inngest

## License

Apache-2.0

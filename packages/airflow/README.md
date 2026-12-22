# @corsair-dev/airflow

Manage Airflow DAGs, runs, pools, tasks, assets, backfills and scheduling through the stable v2 API.

Install with `pnpm add corsair @corsair-dev/airflow zod`.

Use Airflow 3.0 or later. Airflow 2.x is unsupported. Some operations require 3.4.1. Set the server root and username, then put the password in the key field for auth managers that support POST /auth/token. To use a pasted JWT instead, omit username and renew the token when it expires.

```ts
import { createCorsair } from 'corsair/core';
import { airflow } from '@corsair-dev/airflow';

const app = createCorsair({
  plugins: [airflow({
    key: process.env.AIRFLOW_API_KEY,
    username: process.env.AIRFLOW_USERNAME,
    baseUrl: process.env.AIRFLOW_BASE_URL,
  })],
});
const result = await app.airflow.api.dags.list({"limit": 1, "offset": 0});
```

Use HTTPS or loopback HTTP. Start with dags.list. Use limit and offset for paginated resources. Set logical_date to null for a manual run or provide an ISO timestamp. Supply a unique dag_run_id and look it up before retrying. Resuming scheduling can start queued work.  The response limit is 256 MiB. File content is inline up to 680,000 bytes. Larger files use a file ID when the host provides storage, or contentOmitted otherwise.

[API reference](https://airflow.apache.org/docs/apache-airflow/stable/stable-rest-api-ref.html)

| Operation | Risk | Purpose |
| --- | --- | --- |
| `dags.list` | read | Get all Dags. |
| `assets.list` | read | Get assets. |
| `assets.getAliases` | read | Get asset aliases. |
| `assets.getEvents` | read | Get asset events. |
| `assets.getQueuedEvents` | read | Get queued asset events for an asset. |
| `assets.get` | read | Get an asset. |
| `dags.getAssetQueuedEvents` | read | Get queued asset events for a Dag. |
| `dags.getAssetQueuedEvent` | read | Get a queued asset event for a Dag. |
| `backfills.list` | read | List Backfills. |
| `backfills.get` | read | Get Backfill. |
| `backfills.listDagRuns` | read | List Dag runs associated with a backfill, including skipped slots. |
| `dags.getRun` | read | Get Dag Run. |
| `dags.getRuns` | read | Get all Dag Runs. |
| `dags.getUpstreamAssetEvents` | read | If dag run is asset-triggered, return the asset events that triggered it. |
| `dagBundles.list` | read | List the Dag bundles Airflow knows about. |
| `dagBundles.get` | read | Get a Dag bundle. |
| `dagStats.list` | read | Get Dag statistics. |
| `dagWarnings.list` | read | Get a list of Dag warnings. |
| `dags.get` | read | Get basic information about a Dag. |
| `dags.getExtraLinks` | read | Get extra links for task instance. |
| `jobs.list` | read | Get all jobs. |
| `pools.get` | read | Get a pool. |
| `pools.list` | read | Get all pools entries. |
| `assets.listStateStore` | read | List all state store entries for an asset. |
| `assets.getStateStore` | read | Get a single asset state store entry. |
| `dags.listTaskStateStore` | read | List all task state store entries for a task instance. |
| `dags.getTaskStateStore` | read | Get a single task state store entry. |
| `dags.getTaskInstance` | read | Get task instance. |
| `dags.getMappedTaskInstances` | read | Get list of mapped task instances. |
| `dags.getTaskInstanceDependenciesByMapIndex` | read | Get dependencies blocking task from getting scheduled. |
| `dags.getTaskInstanceDependencies` | read | Get dependencies blocking task from getting scheduled. |
| `dags.getTaskInstanceTries` | read | Get list of task instances history. |
| `dags.getMappedTaskInstanceTries` | read | Get list of task instances history for a mapped task instance. |
| `dags.getMappedTaskInstance` | read | Get task instance. |
| `dags.getTaskInstances` | read | Get list of task instances. |
| `dags.getTaskInstanceTryDetails` | read | Get task instance details by try number. |
| `dags.getMappedTaskInstanceTryDetails` | read | Get Mapped Task Instance Try Details. |
| `dags.getTasks` | read | Get tasks for Dag. |
| `dags.getTask` | read | Get simplified representation of a task. |
| `dagTags.list` | read | Get all Dag tags. |
| `dags.getVersionDiff` | read | 🚧 This is an experimental endpoint and may change or be removed without notice. |
| `dags.getVersion` | read | Get one Dag Version. |
| `dags.getVersions` | read | Get all Dag Versions. |
| `dags.getHitlDetail` | read | Get a Human-in-the-loop detail of a specific task instance. |
| `dags.getHitlDetailTryDetail` | read | Get a Human-in-the-loop detail of a specific task instance. |
| `dags.getHitlDetails` | read | Get Human-in-the-loop details. |
| `runs.trigger` | destructive | Trigger a Dag. |
| `dags.setPaused` | destructive | Patch the specific Dag. |
| `assets.getAlias` | read | Get an asset alias. |
| `assets.createEvent` | destructive | Create asset events. |
| `assets.materializeAsset` | destructive | Materialize an asset by triggering a Dag run that produces it. |
| `assets.deleteQueuedEvents` | destructive | Delete queued asset events for an asset. |
| `dags.deleteAssetQueuedEvents` | destructive | Delete Dag Asset Queued Events. |
| `dags.deleteAssetQueuedEvent` | destructive | Delete a queued asset event for a Dag. |
| `backfills.create` | destructive | Create Backfill. |
| `backfills.pauseBackfill` | destructive | Pause Backfill. |
| `backfills.unpauseBackfill` | destructive | Unpause Backfill. |
| `backfills.cancel` | destructive | Cancel Backfill. |
| `backfills.createDryRun` | read | Create Backfill Dry Run. |
| `connections.delete` | destructive | Delete a connection entry. |
| `connections.update` | destructive | Update a connection entry. Reads omit sensitive fields. Supply replacements explicitly or use update_mask to edit only selected fields. |
| `connections.create` | destructive | Create connection entry. |
| `connections.bulk` | destructive | Bulk create, update, and delete connections. |
| `connections.createDefaultConnections` | destructive | Create default connections. |
| `dags.deleteRun` | destructive | Delete a Dag Run entry. |
| `dags.patchRun` | destructive | Change run state and optionally its note. Use dags.updateRunNote for a note alone. |
| `dags.bulkRuns` | destructive | Bulk update or delete Dag Runs. |
| `dags.clearDagRun` | destructive | Clear Dag Run. Set dry_run to true for a preview or false to clear and retry. |
| `dags.listRunsBatch` | read | Get List Dag Runs Batch. |
| `dags.clearDagRuns` | destructive | Clear multiple Dag Runs in a single request. Set dry_run to true for a preview or false to clear and retry. |
| `dags.clearDagRunPartitions` | destructive | Set dry_run to true to preview the affected partitions or false to clear them. |
| `dagBundles.getFiles` | read | List the files in a Dag bundle, ordered by path. |
| `dags.update` | destructive | Patch multiple Dags. |
| `dags.delete` | destructive | Delete the specific Dag. |
| `dags.getDetails` | read | Get details of Dag. |
| `dags.bulk` | destructive | Bulk pause, resume, or drain Dags by id. |
| `dags.favoriteDag` | write | Mark the Dag as favorite. |
| `dags.unfavoriteDag` | write | Unmark the Dag as favorite. |
| `eventLogs.get` | read | Get Event Log. |
| `eventLogs.list` | read | Get all Event Logs. |
| `importErrors.get` | read | Get an import error. |
| `importErrors.list` | read | Get all import errors. |
| `plugins.list` | read | Get Plugins. |
| `plugins.importErrors` | read | Import Errors. |
| `pools.delete` | destructive | Delete a pool entry. |
| `pools.update` | destructive | Update a Pool. |
| `pools.create` | write | Create a Pool. |
| `pools.bulk` | destructive | Bulk create, update, and delete pools. |
| `providers.list` | read | Get providers. |
| `assets.clearAssetStateStore` | destructive | Delete all state store keys for an asset. |
| `assets.setStateStore` | destructive | Set an asset state store value. |
| `assets.deleteStateStore` | destructive | Delete a single asset state store key. |
| `dags.clearTaskStateStore` | destructive | Delete all task state store keys for a task instance. |
| `dags.patchTaskStateStore` | destructive | Update the value of an existing task state store key. |
| `dags.deleteTaskStateStore` | destructive | Delete a single task state store key. |
| `dags.patchTaskInstance` | destructive | Update a task instance. |
| `dags.deleteTaskInstance` | destructive | Delete a task instance. |
| `dags.patchTaskInstanceByMapIndex` | destructive | Update a task instance. |
| `dags.bulkTaskInstances` | destructive | Bulk update, and delete task instances. |
| `dags.listTaskInstancesBatch` | read | Get Task Instances Batch. |
| `dags.clearTaskInstances` | destructive | Clear task instances. Set dry_run to true for a preview or false to clear and retry. |
| `dags.patchTaskGroupInstances` | destructive | Update the state of all task instances in a task group. |
| `dags.patchTaskGroupInstancesDryRun` | read | Dry-run of updating the state of all task instances in a task group. |
| `dags.patchTaskInstanceDryRunByMapIndex` | read | Update a task instance dry_run mode. |
| `dags.patchTaskInstanceDryRun` | read | Update a task instance dry_run mode. |
| `variables.delete` | destructive | Delete a variable entry. |
| `variables.update` | destructive | Update a variable by key. Reads omit sensitive fields. Supply replacements explicitly or use update_mask to edit only selected fields. |
| `variables.create` | write | Create a variable. |
| `variables.bulk` | destructive | Bulk create, update, and delete variables. |
| `dags.getLog` | read | Get logs for a specific task instance. |
| `dags.getExternalLogUrl` | read | Get external log URL for a specific task instance. |
| `dags.reparse` | destructive | Request re-parsing a Dag file. |
| `dags.updateHitlDetail` | destructive | Update a Human-in-the-loop detail. |
| `monitor.getHealth` | read | Get Health. |
| `version.list` | read | Get version information. |
| `tasks.downloadLog` | read | Download log text as returned by Airflow. Use full_content for all events. |
| `connections.list` | read | List connection metadata without credentials or extra settings. |
| `connections.get` | read | Get connection metadata without credentials or extra settings. |
| `variables.list` | read | List variable keys and descriptions without their values. |
| `variables.get` | read | Read variable metadata. Stored values are omitted. |
| `xcom.list` | read | List XCom entries for a task instance. |
| `xcom.get` | read | Read a task result by its XCom key. |
| `dags.updateRunNote` | write | Update just the run note. Use dags.patchRun to change the state. |

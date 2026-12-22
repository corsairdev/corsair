# @corsair-dev/airflow

Manage Airflow DAGs, runs, pools, tasks, assets, backfills and scheduling through the stable v2 API.

Install with `pnpm add corsair @corsair-dev/airflow zod`.

Use Apache Airflow 3.4.1 or later. Set the server root and username, then put the password in the key field for auth managers that support POST /auth/token. To use a pasted JWT instead, omit username and renew the token when it expires.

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

Use HTTPS or loopback HTTP. Start with dags.list. Use limit and offset for paginated resources. Set logical_date to null for a manual run or provide an ISO timestamp. Supply a unique dag_run_id and look it up before retrying. Resuming scheduling can start queued work.

[API reference](https://airflow.apache.org/docs/apache-airflow/stable/stable-rest-api-ref.html)

| Operation | Risk | Purpose |
| --- | --- | --- |
| `dags.list` | read | Get Dags. |
| `assets.list` | read | Get Assets. |
| `assets.getAliases` | read | Get Asset Aliases. |
| `assets.getEvents` | read | Get Asset Events. |
| `assets.getQueuedEvents` | read | Get Asset Queued Events. |
| `assets.get` | read | Get Asset. |
| `dags.getAssetQueuedEvents` | read | Get Dag Asset Queued Events. |
| `dags.getAssetQueuedEvent` | read | Get Dag Asset Queued Event. |
| `backfills.list` | read | List Backfills. |
| `backfills.get` | read | Get Backfill. |
| `backfills.listDagRuns` | read | List Backfill Dag Runs. |
| `dags.getRun` | read | Get Dag Run. |
| `dags.getRuns` | read | Get Dag Runs. |
| `dags.getUpstreamAssetEvents` | read | Get Upstream Asset Events. |
| `dagBundles.list` | read | Get Dag Bundles. |
| `dagBundles.get` | read | Get Dag Bundle. |
| `dagStats.list` | read | Get Dag Stats. |
| `dagWarnings.list` | read | List Dag Warnings. |
| `dags.get` | read | Get Dag. |
| `dags.getExtraLinks` | read | Get Extra Links. |
| `jobs.list` | read | Get Jobs. |
| `pools.get` | read | Get Pool. |
| `pools.list` | read | Get Pools. |
| `assets.listStateStore` | read | List Asset State Store. |
| `assets.getStateStore` | read | Get Asset State Store. |
| `dags.listTaskStateStore` | read | List Task State Store. |
| `dags.getTaskStateStore` | read | Get Task State Store. |
| `dags.getTaskInstance` | read | Get Task Instance. |
| `dags.getMappedTaskInstances` | read | Get Mapped Task Instances. |
| `dags.getTaskInstanceDependenciesByMapIndex` | read | Get Task Instance Dependencies. |
| `dags.getTaskInstanceDependencies` | read | Get Task Instance Dependencies. |
| `dags.getTaskInstanceTries` | read | Get Task Instance Tries. |
| `dags.getMappedTaskInstanceTries` | read | Get Mapped Task Instance Tries. |
| `dags.getMappedTaskInstance` | read | Get Mapped Task Instance. |
| `dags.getTaskInstances` | read | Get Task Instances. |
| `dags.getTaskInstanceTryDetails` | read | Get Task Instance Try Details. |
| `dags.getMappedTaskInstanceTryDetails` | read | Get Mapped Task Instance Try Details. |
| `dags.getTasks` | read | Get Tasks. |
| `dags.getTask` | read | Get Task. |
| `dagTags.list` | read | Get Dag Tags. |
| `dags.getVersionDiff` | read | Experimental: Compare what two stored versions of a Dag currently hold. |
| `dags.getVersion` | read | Get Dag Version. |
| `dags.getVersions` | read | Get Dag Versions. |
| `dags.getHitlDetail` | read | Get Hitl Detail. |
| `dags.getHitlDetailTryDetail` | read | Get Hitl Detail Try Detail. |
| `dags.getHitlDetails` | read | Get Hitl Details. |
| `runs.trigger` | destructive | Trigger a manual DAG run. |
| `dags.setPaused` | destructive | Pause or resume DAG scheduling. |
| `assets.getAlias` | read | Get Asset Alias. |
| `assets.createEvent` | destructive | Create Asset Event. |
| `assets.materializeAsset` | destructive | Materialize Asset. |
| `assets.deleteQueuedEvents` | destructive | Delete Asset Queued Events. |
| `dags.deleteAssetQueuedEvents` | destructive | Delete Dag Asset Queued Events. |
| `dags.deleteAssetQueuedEvent` | destructive | Delete Dag Asset Queued Event. |
| `backfills.create` | destructive | Create Backfill. |
| `backfills.pauseBackfill` | destructive | Pause Backfill. |
| `backfills.unpauseBackfill` | destructive | Unpause Backfill. |
| `backfills.cancel` | destructive | Cancel Backfill. |
| `backfills.createDryRun` | read | Create Backfill Dry Run. |
| `connections.delete` | destructive | Delete Connection. |
| `connections.update` | destructive | Patch Connection. |
| `connections.create` | write | Post Connection. |
| `connections.bulk` | destructive | Bulk Connections. |
| `connections.createDefaultConnections` | destructive | Create Default Connections. |
| `dags.deleteRun` | destructive | Delete Dag Run. |
| `dags.patchRun` | destructive | Patch Dag Run. |
| `dags.bulkRuns` | destructive | Bulk Dag Runs. |
| `dags.clearDagRun` | destructive | Clear Dag Run. |
| `dags.listRunsBatch` | read | Get List Dag Runs Batch. |
| `dags.clearDagRuns` | destructive | Clear Dag Runs. |
| `dags.clearDagRunPartitions` | destructive | Clear Dag Run Partitions. |
| `dagBundles.getFiles` | read | Get Dag Bundle Files. |
| `dags.update` | destructive | Patch Dags. |
| `dags.delete` | destructive | Delete Dag. |
| `dags.getDetails` | read | Get Dag Details. |
| `dags.bulk` | destructive | Bulk Dags. |
| `dags.favoriteDag` | write | Favorite Dag. |
| `dags.unfavoriteDag` | write | Unfavorite Dag. |
| `eventLogs.get` | read | Get Event Log. |
| `eventLogs.list` | read | Get Event Logs. |
| `importErrors.get` | read | Get Import Error. |
| `importErrors.list` | read | Get Import Errors. |
| `plugins.list` | read | Get Plugins. |
| `plugins.importErrors` | read | Import Errors. |
| `pools.delete` | destructive | Delete Pool. |
| `pools.update` | destructive | Patch Pool. |
| `pools.create` | write | Post Pool. |
| `pools.bulk` | destructive | Bulk Pools. |
| `providers.list` | read | Get Providers. |
| `assets.clearAssetStateStore` | destructive | Clear Asset State Store. |
| `assets.setStateStore` | write | Set Asset State Store. |
| `assets.deleteStateStore` | destructive | Delete Asset State Store. |
| `dags.clearTaskStateStore` | destructive | Clear Task State Store. |
| `dags.patchTaskStateStore` | write | Patch Task State Store. |
| `dags.deleteTaskStateStore` | destructive | Delete Task State Store. |
| `dags.patchTaskInstance` | destructive | Patch Task Instance. |
| `dags.deleteTaskInstance` | destructive | Delete Task Instance. |
| `dags.patchTaskInstanceByMapIndex` | destructive | Patch Task Instance. |
| `dags.bulkTaskInstances` | destructive | Bulk Task Instances. |
| `dags.listTaskInstancesBatch` | read | Get Task Instances Batch. |
| `dags.clearTaskInstances` | destructive | Post Clear Task Instances. |
| `dags.patchTaskGroupInstances` | destructive | Patch Task Group Instances. |
| `dags.patchTaskGroupInstancesDryRun` | read | Patch Task Group Instances Dry Run. |
| `dags.patchTaskInstanceDryRunByMapIndex` | destructive | Patch Task Instance Dry Run. |
| `dags.patchTaskInstanceDryRun` | read | Patch Task Instance Dry Run. |
| `variables.delete` | destructive | Delete Variable. |
| `variables.update` | destructive | Patch Variable. |
| `variables.create` | write | Post Variable. |
| `variables.bulk` | destructive | Bulk Variables. |
| `dags.getLog` | read | Get Log. |
| `dags.getExternalLogUrl` | read | Get External Log Url. |
| `dags.reparse` | destructive | Reparse Dag File. |
| `dags.updateHitlDetail` | destructive | Update Hitl Detail. |
| `monitor.getHealth` | read | Get Health. |
| `version.list` | read | Get Version. |

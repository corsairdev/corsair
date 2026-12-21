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
const result = await app.airflow.api.dags.getDags({"limit": 1, "offset": 0});
```

Use HTTPS or loopback HTTP. Start with dags.getDags. Use limit and offset for paginated resources. Set logical_date to null for a manual run or provide an ISO timestamp. Supply a unique dag_run_id and look it up before retrying. Resuming scheduling can start queued work.

[API reference](https://airflow.apache.org/docs/apache-airflow/stable/stable-rest-api-ref.html)

| Operation | Risk | Purpose |
| --- | --- | --- |
| `dags.getDags` | read | Get Dags. |
| `assets.getAssets` | read | Get Assets. |
| `assets.getAssetAliases` | read | Get Asset Aliases. |
| `assets.getAssetEvents` | read | Get Asset Events. |
| `assets.getAssetQueuedEvents` | read | Get Asset Queued Events. |
| `assets.getAsset` | read | Get Asset. |
| `dags.getDagAssetQueuedEvents` | read | Get Dag Asset Queued Events. |
| `dags.getDagAssetQueuedEvent` | read | Get Dag Asset Queued Event. |
| `backfills.listBackfills` | read | List Backfills. |
| `backfills.getBackfill` | read | Get Backfill. |
| `backfills.listBackfillDagRuns` | read | List Backfill Dag Runs. |
| `dags.getDagRun` | read | Get Dag Run. |
| `dags.getDagRuns` | read | Get Dag Runs. |
| `dags.getUpstreamAssetEvents` | read | Get Upstream Asset Events. |
| `dagBundles.getDagBundles` | read | Get Dag Bundles. |
| `dagBundles.getDagBundle` | read | Get Dag Bundle. |
| `dagStats.getDagStats` | read | Get Dag Stats. |
| `dagWarnings.listDagWarnings` | read | List Dag Warnings. |
| `dags.getDag` | read | Get Dag. |
| `dags.getExtraLinks` | read | Get Extra Links. |
| `jobs.getJobs` | read | Get Jobs. |
| `pools.getPool` | read | Get Pool. |
| `pools.getPools` | read | Get Pools. |
| `assets.listAssetStateStore` | read | List Asset State Store. |
| `assets.getAssetStateStore` | read | Get Asset State Store. |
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
| `dagTags.getDagTags` | read | Get Dag Tags. |
| `dags.getDagVersionDiff` | read | Experimental: Compare what two stored versions of a Dag currently hold. |
| `dags.getDagVersion` | read | Get Dag Version. |
| `dags.getDagVersions` | read | Get Dag Versions. |
| `dags.getHitlDetail` | read | Get Hitl Detail. |
| `dags.getHitlDetailTryDetail` | read | Get Hitl Detail Try Detail. |
| `dags.getHitlDetails` | read | Get Hitl Details. |
| `runs.trigger` | destructive | Trigger a manual DAG run. |
| `dags.setPaused` | destructive | Pause or resume DAG scheduling. |
| `assets.getAssetAlias` | read | Get Asset Alias. |
| `assets.createAssetEvent` | destructive | Create Asset Event. |
| `assets.materializeAsset` | destructive | Materialize Asset. |
| `assets.deleteAssetQueuedEvents` | destructive | Delete Asset Queued Events. |
| `dags.deleteDagAssetQueuedEvents` | destructive | Delete Dag Asset Queued Events. |
| `dags.deleteDagAssetQueuedEvent` | destructive | Delete Dag Asset Queued Event. |
| `backfills.createBackfill` | destructive | Create Backfill. |
| `backfills.pauseBackfill` | destructive | Pause Backfill. |
| `backfills.unpauseBackfill` | destructive | Unpause Backfill. |
| `backfills.cancelBackfill` | destructive | Cancel Backfill. |
| `backfills.createBackfillDryRun` | destructive | Create Backfill Dry Run. |
| `connections.deleteConnection` | destructive | Delete Connection. |
| `connections.patchConnection` | destructive | Patch Connection. |
| `connections.postConnection` | destructive | Post Connection. |
| `connections.bulkConnections` | destructive | Bulk Connections. |
| `connections.createDefaultConnections` | destructive | Create Default Connections. |
| `dags.deleteDagRun` | destructive | Delete Dag Run. |
| `dags.patchDagRun` | destructive | Patch Dag Run. |
| `dags.bulkDagRuns` | destructive | Bulk Dag Runs. |
| `dags.clearDagRun` | destructive | Clear Dag Run. |
| `dags.getListDagRunsBatch` | destructive | Get List Dag Runs Batch. |
| `dags.clearDagRuns` | destructive | Clear Dag Runs. |
| `dags.clearDagRunPartitions` | destructive | Clear Dag Run Partitions. |
| `dagBundles.getDagBundleFiles` | read | Get Dag Bundle Files. |
| `dags.patchDags` | destructive | Patch Dags. |
| `dags.deleteDag` | destructive | Delete Dag. |
| `dags.getDagDetails` | read | Get Dag Details. |
| `dags.bulkDags` | destructive | Bulk Dags. |
| `dags.favoriteDag` | destructive | Favorite Dag. |
| `dags.unfavoriteDag` | destructive | Unfavorite Dag. |
| `eventLogs.getEventLog` | read | Get Event Log. |
| `eventLogs.getEventLogs` | read | Get Event Logs. |
| `importErrors.getImportError` | read | Get Import Error. |
| `importErrors.getImportErrors` | read | Get Import Errors. |
| `plugins.getPlugins` | read | Get Plugins. |
| `plugins.importErrors` | read | Import Errors. |
| `pools.deletePool` | destructive | Delete Pool. |
| `pools.patchPool` | destructive | Patch Pool. |
| `pools.postPool` | destructive | Post Pool. |
| `pools.bulkPools` | destructive | Bulk Pools. |
| `providers.getProviders` | read | Get Providers. |
| `assets.clearAssetStateStore` | destructive | Clear Asset State Store. |
| `assets.setAssetStateStore` | destructive | Set Asset State Store. |
| `assets.deleteAssetStateStore` | destructive | Delete Asset State Store. |
| `dags.clearTaskStateStore` | destructive | Clear Task State Store. |
| `dags.setTaskStateStore` | destructive | Set Task State Store. |
| `dags.patchTaskStateStore` | destructive | Patch Task State Store. |
| `dags.deleteTaskStateStore` | destructive | Delete Task State Store. |
| `dags.patchTaskInstance` | destructive | Patch Task Instance. |
| `dags.deleteTaskInstance` | destructive | Delete Task Instance. |
| `dags.patchTaskInstanceByMapIndex` | destructive | Patch Task Instance. |
| `dags.bulkTaskInstances` | destructive | Bulk Task Instances. |
| `dags.getTaskInstancesBatch` | destructive | Get Task Instances Batch. |
| `dags.postClearTaskInstances` | destructive | Post Clear Task Instances. |
| `dags.patchTaskGroupInstances` | destructive | Patch Task Group Instances. |
| `dags.patchTaskGroupInstancesDryRun` | destructive | Patch Task Group Instances Dry Run. |
| `dags.patchTaskInstanceDryRunByMapIndex` | destructive | Patch Task Instance Dry Run. |
| `dags.patchTaskInstanceDryRun` | destructive | Patch Task Instance Dry Run. |
| `variables.deleteVariable` | destructive | Delete Variable. |
| `variables.patchVariable` | destructive | Patch Variable. |
| `variables.postVariable` | destructive | Post Variable. |
| `variables.bulkVariables` | destructive | Bulk Variables. |
| `dags.getLog` | read | Get Log. |
| `dags.getExternalLogUrl` | read | Get External Log Url. |
| `parseDagFile.reparseDagFile` | destructive | Reparse Dag File. |
| `dags.updateHitlDetail` | destructive | Update Hitl Detail. |
| `monitor.getHealth` | read | Get Health. |
| `version.getVersion` | read | Get Version. |

# @corsair-dev/airflow

Inspect DAGs, runs, assets, task instances and backfills through Airflow’s stable v2 API. Trigger runs and pause or resume scheduling.

Install with `pnpm add corsair @corsair-dev/airflow zod`.

Use Apache Airflow 3.1 or later. Obtain a JWT from your configured auth manager and paste the web server URL. Renew the JWT when it expires.

```ts
import { createCorsair } from 'corsair/core';
import { airflow } from '@corsair-dev/airflow';

const app = createCorsair({
  plugins: [airflow({
    key: process.env.AIRFLOW_API_KEY,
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
| `triggers.getTriggers` | read | Get Triggers. |
| `triggers.getTrigger` | read | Get Trigger. |
| `dagTags.getDagTags` | read | Get Dag Tags. |
| `dags.getDagVersionDiff` | read | Experimental: Compare what two stored versions of a Dag currently hold. |
| `dags.getDagVersion` | read | Get Dag Version. |
| `dags.getDagVersions` | read | Get Dag Versions. |
| `dags.getHitlDetail` | read | Get Hitl Detail. |
| `dags.getHitlDetailTryDetail` | read | Get Hitl Detail Try Detail. |
| `dags.getHitlDetails` | read | Get Hitl Details. |
| `runs.trigger` | destructive | Trigger a manual DAG run. |
| `dags.setPaused` | destructive | Pause or resume DAG scheduling. |

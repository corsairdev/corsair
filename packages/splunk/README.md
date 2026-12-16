# @corsair-dev/splunk

Run searches and manage indexes, saved searches, dashboards and alerts on Splunk Enterprise and supported Splunk Cloud management endpoints.

## Install

```bash
pnpm add @corsair-dev/splunk
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `apps.create` | `splunk.api.apps.create` | `destructive` | Create a resource in installed apps. |
| `apps.delete` | `splunk.api.apps.delete` | `destructive` | Delete one of the installed apps. |
| `apps.get` | `splunk.api.apps.get` | `read` | Retrieve one of the installed apps. |
| `apps.list` | `splunk.api.apps.list` | `read` | List installed apps (GET /services/apps/local). |
| `apps.update` | `splunk.api.apps.update` | `destructive` | Update one of the installed apps. |
| `dashboards.create` | `splunk.api.dashboards.create` | `write` | Create a resource in dashboard definitions. |
| `dashboards.delete` | `splunk.api.dashboards.delete` | `destructive` | Delete one of the dashboard definitions. |
| `dashboards.get` | `splunk.api.dashboards.get` | `read` | Retrieve one of the dashboard definitions. |
| `dashboards.list` | `splunk.api.dashboards.list` | `read` | List dashboard definitions. |
| `dashboards.update` | `splunk.api.dashboards.update` | `write` | Update one of the dashboard definitions. |
| `firedAlerts.delete` | `splunk.api.firedAlerts.delete` | `destructive` | Remove a fired alert. |
| `firedAlerts.get` | `splunk.api.firedAlerts.get` | `read` | Retrieve a named fired alert. |
| `firedAlerts.list` | `splunk.api.firedAlerts.list` | `read` | List fired alerts (GET /services/alerts/fired_alerts). |
| `indexes.create` | `splunk.api.indexes.create` | `destructive` | Create a resource in data indexes. |
| `indexes.delete` | `splunk.api.indexes.delete` | `destructive` | Delete one of the data indexes. |
| `indexes.get` | `splunk.api.indexes.get` | `read` | Retrieve one of the data indexes. |
| `indexes.list` | `splunk.api.indexes.list` | `read` | List data indexes (GET /services/data/indexes). |
| `indexes.update` | `splunk.api.indexes.update` | `destructive` | Update one of the data indexes. |
| `indexVolumes.get` | `splunk.api.indexVolumes.get` | `read` | Retrieve a storage volume. |
| `indexVolumes.list` | `splunk.api.indexVolumes.list` | `read` | List storage volumes for indexes. |
| `jobs.control` | `splunk.api.jobs.control` | `destructive` | Control a search job. |
| `jobs.create` | `splunk.api.jobs.create` | `destructive` | Run a search job using SPL. |
| `jobs.delete` | `splunk.api.jobs.delete` | `destructive` | Delete the search job. |
| `jobs.get` | `splunk.api.jobs.get` | `read` | Read the status of a search job. |
| `jobs.getSummary` | `splunk.api.jobs.getSummary` | `read` | Read search field summary. |
| `jobs.getTimeline` | `splunk.api.jobs.getTimeline` | `read` | Read search timeline buckets. |
| `jobs.list` | `splunk.api.jobs.list` | `read` | List search jobs (GET /services/search/jobs). |
| `jobs.listEvents` | `splunk.api.jobs.listEvents` | `read` | Read events matched by the search. |
| `jobs.listResults` | `splunk.api.jobs.listResults` | `read` | Read search results (GET /services/search/v2/jobs/{search_id}/results). |
| `jobs.previewResults` | `splunk.api.jobs.previewResults` | `read` | Read preview results while the job runs. |
| `savedSearches.create` | `splunk.api.savedSearches.create` | `destructive` | Create a resource in saved searches. |
| `savedSearches.delete` | `splunk.api.savedSearches.delete` | `destructive` | Delete one of the saved searches. |
| `savedSearches.dispatch` | `splunk.api.savedSearches.dispatch` | `destructive` | Dispatch a saved search. |
| `savedSearches.get` | `splunk.api.savedSearches.get` | `read` | Retrieve one of the saved searches. |
| `savedSearches.list` | `splunk.api.savedSearches.list` | `read` | List saved searches (GET /servicesNS/{owner}/{app}/saved/searches). |
| `savedSearches.listHistory` | `splunk.api.savedSearches.listHistory` | `read` | List runs of a saved search. |
| `savedSearches.update` | `splunk.api.savedSearches.update` | `destructive` | Update one of the saved searches. |
| `searchCommands.get` | `splunk.api.searchCommands.get` | `read` | Retrieve a search command. |
| `searchCommands.list` | `splunk.api.searchCommands.list` | `read` | List search commands. |
| `server.getInfo` | `splunk.api.server.getInfo` | `read` | Read Splunk server information. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/splunk

## License

Apache-2.0

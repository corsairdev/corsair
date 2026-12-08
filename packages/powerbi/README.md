# @corsair-dev/powerbi

Connect Power BI to Corsair with 68 operations.

## Install

```bash
pnpm add @corsair-dev/powerbi
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `dashboards.create` | `powerbi.api.dashboards.create` | `write` | Creates a new empty dashboard in **My workspace**. |
| `dashboards.delete` | `powerbi.api.dashboards.delete` | `destructive` | Deletes the specified dashboard from **My workspace**. |
| `dashboards.get` | `powerbi.api.dashboards.get` | `read` | Returns the specified dashboard from **My workspace**. |
| `dashboards.list` | `powerbi.api.dashboards.list` | `read` | Returns a list of dashboards from **My workspace**. |
| `dataflows.delete` | `powerbi.api.dataflows.delete` | `destructive` | Deletes a dataflow from Power BI data prep storage, including its definition file and model. |
| `dataflows.list` | `powerbi.api.dataflows.list` | `read` | Returns a list of all dataflows from the specified workspace. |
| `dataflows.refresh` | `powerbi.api.dataflows.refresh` | `destructive` | Triggers a refresh for the specified dataflow. |
| `dataflows.update` | `powerbi.api.dataflows.update` | `write` | Updates dataflow properties, capabilities and settings. |
| `dataflowTransactions.list` | `powerbi.api.dataflowTransactions.list` | `read` | Returns a list of transactions for the specified dataflow. |
| `datasetRefreshes.cancel` | `powerbi.api.datasetRefreshes.cancel` | `destructive` | Cancels the specified refresh operation for the specified dataset from **My workspace**. |
| `datasetRefreshes.get` | `powerbi.api.datasetRefreshes.get` | `read` | Returns execution details of a refresh operation for the specified dataset from **My workspace**. |
| `datasetRefreshes.list` | `powerbi.api.datasetRefreshes.list` | `read` | Returns the refresh history for the specified dataset from **My workspace**. |
| `datasetRefreshes.start` | `powerbi.api.datasetRefreshes.start` | `destructive` | Triggers a refresh for the specified dataset from **My workspace**. An [enhanced refresh](https://learn.microsoft.com/power-bi/connect-data/asynchronous-refresh) is triggered only if a request payload other than `notifyOption` is set. |
| `datasets.delete` | `powerbi.api.datasets.delete` | `destructive` | Deletes the specified dataset from **My workspace**. |
| `datasets.get` | `powerbi.api.datasets.get` | `read` | Returns the specified dataset from **My workspace**. |
| `datasets.list` | `powerbi.api.datasets.list` | `read` | Returns a list of datasets from **My workspace**. |
| `datasets.query` | `powerbi.api.datasets.query` | `read` | Executes Data Analysis Expressions (DAX) queries against the provided dataset. The dataset must reside in **My workspace** or another workspace. |
| `datasets.update` | `powerbi.api.datasets.update` | `write` | Updates the properties for the specified dataset from **My workspace**. |
| `datasetSources.list` | `powerbi.api.datasetSources.list` | `read` | Returns a list of data sources for the specified dataset from **My workspace**. |
| `imports.get` | `powerbi.api.imports.get` | `read` | Returns the specified import from **My workspace**. |
| `imports.list` | `powerbi.api.imports.list` | `read` | Returns a list of imports from **My workspace**. |
| `pages.get` | `powerbi.api.pages.get` | `read` | Returns the specified page within the specified report from **My workspace**. |
| `pages.list` | `powerbi.api.pages.list` | `read` | Returns a list of pages within the specified report from **My workspace**. |
| `refreshSchedules.get` | `powerbi.api.refreshSchedules.get` | `read` | Returns the refresh schedule for the specified dataset from **My workspace**. |
| `refreshSchedules.update` | `powerbi.api.refreshSchedules.update` | `write` | Updates the refresh schedule for the specified dataset from **My workspace**. |
| `reports.clone` | `powerbi.api.reports.clone` | `write` | Clones the specified report from **My workspace**. |
| `reports.delete` | `powerbi.api.reports.delete` | `destructive` | Deletes the specified report from **My workspace**. |
| `reports.get` | `powerbi.api.reports.get` | `read` | Returns the specified report from **My workspace**. |
| `reports.list` | `powerbi.api.reports.list` | `read` | Returns a list of reports from **My workspace**. |
| `reports.rebind` | `powerbi.api.reports.rebind` | `write` | Rebinds the specified report from **My workspace** to the specified dataset. |
| `tiles.get` | `powerbi.api.tiles.get` | `read` | Returns the specified tile within the specified dashboard from **My workspace**. |
| `tiles.list` | `powerbi.api.tiles.list` | `read` | Returns a list of tiles within the specified dashboard from **My workspace**. |
| `workspaceDashboards.create` | `powerbi.api.workspaceDashboards.create` | `write` | Creates a new empty dashboard in the specified workspace. |
| `workspaceDashboards.delete` | `powerbi.api.workspaceDashboards.delete` | `destructive` | Deletes the specified dashboard from the specified workspace. |
| `workspaceDashboards.get` | `powerbi.api.workspaceDashboards.get` | `read` | Returns the specified dashboard from the specified workspace. |
| `workspaceDashboards.list` | `powerbi.api.workspaceDashboards.list` | `read` | Returns a list of dashboards from the specified workspace. |
| `workspaceDatasetRefreshes.cancel` | `powerbi.api.workspaceDatasetRefreshes.cancel` | `destructive` | Cancels the specified refresh operation for the specified dataset from the specified workspace. |
| `workspaceDatasetRefreshes.get` | `powerbi.api.workspaceDatasetRefreshes.get` | `read` | Returns execution details of a refresh operation for the specified dataset from the specified workspace. |
| `workspaceDatasetRefreshes.list` | `powerbi.api.workspaceDatasetRefreshes.list` | `read` | Returns the refresh history for the specified dataset from the specified workspace. |
| `workspaceDatasetRefreshes.start` | `powerbi.api.workspaceDatasetRefreshes.start` | `destructive` | Triggers a refresh for the specified dataset from the specified workspace. An [enhanced refresh](https://learn.microsoft.com/power-bi/connect-data/asynchronous-refresh) is triggered only if a request payload other than `notifyOption` is set. |
| `workspaceDatasets.delete` | `powerbi.api.workspaceDatasets.delete` | `destructive` | Deletes the specified dataset from the specified workspace. |
| `workspaceDatasets.get` | `powerbi.api.workspaceDatasets.get` | `read` | Returns the specified dataset from the specified workspace. |
| `workspaceDatasets.list` | `powerbi.api.workspaceDatasets.list` | `read` | Returns a list of datasets from the specified workspace. |
| `workspaceDatasets.query` | `powerbi.api.workspaceDatasets.query` | `read` | Executes Data Analysis Expressions (DAX) queries against the provided dataset. |
| `workspaceDatasets.update` | `powerbi.api.workspaceDatasets.update` | `write` | Updates the properties for the specified dataset from the specified workspace. |
| `workspaceDatasetSources.list` | `powerbi.api.workspaceDatasetSources.list` | `read` | Returns a list of data sources for the specified dataset from the specified workspace. |
| `workspaceImports.get` | `powerbi.api.workspaceImports.get` | `read` | Returns the specified import from the specified workspace. |
| `workspaceImports.list` | `powerbi.api.workspaceImports.list` | `read` | Returns a list of imports from the specified workspace. |
| `workspacePages.get` | `powerbi.api.workspacePages.get` | `read` | Returns the specified page within the specified report from the specified workspace. |
| `workspacePages.list` | `powerbi.api.workspacePages.list` | `read` | Returns a list of pages within the specified report from the specified workspace. |
| `workspaceRefreshSchedules.get` | `powerbi.api.workspaceRefreshSchedules.get` | `read` | Returns the refresh schedule for the specified dataset from the specified workspace. |
| `workspaceRefreshSchedules.update` | `powerbi.api.workspaceRefreshSchedules.update` | `write` | Updates the refresh schedule for the specified dataset from the specified workspace. |
| `workspaceReports.clone` | `powerbi.api.workspaceReports.clone` | `write` | Clones the specified report from the specified workspace. |
| `workspaceReports.delete` | `powerbi.api.workspaceReports.delete` | `destructive` | Deletes the specified report from the specified workspace. |
| `workspaceReports.get` | `powerbi.api.workspaceReports.get` | `read` | Returns the specified report from the specified workspace. |
| `workspaceReports.list` | `powerbi.api.workspaceReports.list` | `read` | Returns a list of reports from the specified workspace. |
| `workspaceReports.rebind` | `powerbi.api.workspaceReports.rebind` | `write` | Rebinds the specified report from the specified workspace to the specified dataset. |
| `workspaces.create` | `powerbi.api.workspaces.create` | `write` | Creates a workspace. The response may contain the workspace object or a value array containing it. |
| `workspaces.delete` | `powerbi.api.workspaces.delete` | `destructive` | Deletes the specified workspace. |
| `workspaces.get` | `powerbi.api.workspaces.get` | `read` | Returns a specified workspace. |
| `workspaces.list` | `powerbi.api.workspaces.list` | `read` | Returns a list of workspaces the user has access to. |
| `workspaces.update` | `powerbi.api.workspaces.update` | `write` | Updates a specified workspace. |
| `workspaceTiles.get` | `powerbi.api.workspaceTiles.get` | `read` | Returns the specified tile within the specified dashboard from the specified workspace. |
| `workspaceTiles.list` | `powerbi.api.workspaceTiles.list` | `read` | Returns a list of tiles within the specified dashboard from the specified workspace. |
| `workspaceUsers.add` | `powerbi.api.workspaceUsers.add` | `write` | Grants the specified user the specified permissions to the specified workspace. |
| `workspaceUsers.list` | `powerbi.api.workspaceUsers.list` | `read` | Returns a list of users that have access to the specified workspace. |
| `workspaceUsers.remove` | `powerbi.api.workspaceUsers.remove` | `destructive` | Deletes the specified user permissions from the specified workspace. |
| `workspaceUsers.update` | `powerbi.api.workspaceUsers.update` | `write` | Updates the specified user permissions to the specified workspace. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/powerbi

## License

Apache-2.0

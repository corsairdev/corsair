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
| `dashboards.createForWorkspace` | `powerbi.api.dashboards.createForWorkspace` | `write` | Creates a new empty dashboard in the specified workspace. |
| `dashboards.delete` | `powerbi.api.dashboards.delete` | `destructive` | Deletes the specified dashboard from **My workspace**. |
| `dashboards.deleteForWorkspace` | `powerbi.api.dashboards.deleteForWorkspace` | `destructive` | Deletes the specified dashboard from the specified workspace. |
| `dashboards.get` | `powerbi.api.dashboards.get` | `read` | Returns the specified dashboard from **My workspace**. |
| `dashboards.getForWorkspace` | `powerbi.api.dashboards.getForWorkspace` | `read` | Returns the specified dashboard from the specified workspace. |
| `dashboards.list` | `powerbi.api.dashboards.list` | `read` | Returns a list of dashboards from **My workspace**. |
| `dashboards.listForWorkspace` | `powerbi.api.dashboards.listForWorkspace` | `read` | Returns a list of dashboards from the specified workspace. |
| `dataflows.delete` | `powerbi.api.dataflows.delete` | `destructive` | Deletes a dataflow from Power BI data prep storage, including its definition file and model. |
| `dataflows.list` | `powerbi.api.dataflows.list` | `read` | Returns a list of all dataflows from the specified workspace. |
| `dataflows.refresh` | `powerbi.api.dataflows.refresh` | `destructive` | Triggers a refresh for the specified dataflow. |
| `dataflows.update` | `powerbi.api.dataflows.update` | `write` | Updates dataflow properties, capabilities and settings. |
| `dataflowTransactions.list` | `powerbi.api.dataflowTransactions.list` | `read` | Returns a list of transactions for the specified dataflow. |
| `datasetRefreshes.cancel` | `powerbi.api.datasetRefreshes.cancel` | `destructive` | Cancels the specified refresh operation for the specified dataset from **My workspace**. |
| `datasetRefreshes.cancelForWorkspace` | `powerbi.api.datasetRefreshes.cancelForWorkspace` | `destructive` | Cancels the specified refresh operation for the specified dataset from the specified workspace. |
| `datasetRefreshes.get` | `powerbi.api.datasetRefreshes.get` | `read` | Returns execution details of a refresh operation for the specified dataset from **My workspace**. |
| `datasetRefreshes.getForWorkspace` | `powerbi.api.datasetRefreshes.getForWorkspace` | `read` | Returns execution details of a refresh operation for the specified dataset from the specified workspace. |
| `datasetRefreshes.list` | `powerbi.api.datasetRefreshes.list` | `read` | Returns the refresh history for the specified dataset from **My workspace**. |
| `datasetRefreshes.listForWorkspace` | `powerbi.api.datasetRefreshes.listForWorkspace` | `read` | Returns the refresh history for the specified dataset from the specified workspace. |
| `datasetRefreshes.start` | `powerbi.api.datasetRefreshes.start` | `destructive` | Triggers a refresh for the specified dataset from **My workspace**. An [enhanced refresh](https://learn.microsoft.com/power-bi/connect-data/asynchronous-refresh) is triggered only if a request payload other than `notifyOption` is set. |
| `datasetRefreshes.startForWorkspace` | `powerbi.api.datasetRefreshes.startForWorkspace` | `destructive` | Triggers a refresh for the specified dataset from the specified workspace. An [enhanced refresh](https://learn.microsoft.com/power-bi/connect-data/asynchronous-refresh) is triggered only if a request payload other than `notifyOption` is set. |
| `datasets.delete` | `powerbi.api.datasets.delete` | `destructive` | Deletes the specified dataset from **My workspace**. |
| `datasets.deleteForWorkspace` | `powerbi.api.datasets.deleteForWorkspace` | `destructive` | Deletes the specified dataset from the specified workspace. |
| `datasets.get` | `powerbi.api.datasets.get` | `read` | Returns the specified dataset from **My workspace**. |
| `datasets.getForWorkspace` | `powerbi.api.datasets.getForWorkspace` | `read` | Returns the specified dataset from the specified workspace. |
| `datasets.list` | `powerbi.api.datasets.list` | `read` | Returns a list of datasets from **My workspace**. |
| `datasets.listForWorkspace` | `powerbi.api.datasets.listForWorkspace` | `read` | Returns a list of datasets from the specified workspace. |
| `datasets.query` | `powerbi.api.datasets.query` | `read` | Executes Data Analysis Expressions (DAX) queries against the provided dataset. The dataset must reside in **My workspace** or another workspace. |
| `datasets.queryForWorkspace` | `powerbi.api.datasets.queryForWorkspace` | `write` | Executes Data Analysis Expressions (DAX) queries against the provided dataset. |
| `datasets.update` | `powerbi.api.datasets.update` | `write` | Updates the properties for the specified dataset from **My workspace**. |
| `datasets.updateForWorkspace` | `powerbi.api.datasets.updateForWorkspace` | `write` | Updates the properties for the specified dataset from the specified workspace. |
| `datasetSources.list` | `powerbi.api.datasetSources.list` | `read` | Returns a list of data sources for the specified dataset from **My workspace**. |
| `datasetSources.listForWorkspace` | `powerbi.api.datasetSources.listForWorkspace` | `read` | Returns a list of data sources for the specified dataset from the specified workspace. |
| `imports.get` | `powerbi.api.imports.get` | `read` | Returns the specified import from **My workspace**. |
| `imports.getForWorkspace` | `powerbi.api.imports.getForWorkspace` | `read` | Returns the specified import from the specified workspace. |
| `imports.list` | `powerbi.api.imports.list` | `read` | Returns a list of imports from **My workspace**. |
| `imports.listForWorkspace` | `powerbi.api.imports.listForWorkspace` | `read` | Returns a list of imports from the specified workspace. |
| `pages.get` | `powerbi.api.pages.get` | `read` | Returns the specified page within the specified report from **My workspace**. |
| `pages.getForWorkspace` | `powerbi.api.pages.getForWorkspace` | `read` | Returns the specified page within the specified report from the specified workspace. |
| `pages.list` | `powerbi.api.pages.list` | `read` | Returns a list of pages within the specified report from **My workspace**. |
| `pages.listForWorkspace` | `powerbi.api.pages.listForWorkspace` | `read` | Returns a list of pages within the specified report from the specified workspace. |
| `refreshSchedules.get` | `powerbi.api.refreshSchedules.get` | `read` | Returns the refresh schedule for the specified dataset from **My workspace**. |
| `refreshSchedules.getForWorkspace` | `powerbi.api.refreshSchedules.getForWorkspace` | `read` | Returns the refresh schedule for the specified dataset from the specified workspace. |
| `refreshSchedules.update` | `powerbi.api.refreshSchedules.update` | `write` | Updates the refresh schedule for the specified dataset from **My workspace**. |
| `refreshSchedules.updateForWorkspace` | `powerbi.api.refreshSchedules.updateForWorkspace` | `write` | Updates the refresh schedule for the specified dataset from the specified workspace. |
| `reports.clone` | `powerbi.api.reports.clone` | `write` | Clones the specified report from **My workspace**. |
| `reports.cloneForWorkspace` | `powerbi.api.reports.cloneForWorkspace` | `write` | Clones the specified report from the specified workspace. |
| `reports.delete` | `powerbi.api.reports.delete` | `destructive` | Deletes the specified report from **My workspace**. |
| `reports.deleteForWorkspace` | `powerbi.api.reports.deleteForWorkspace` | `destructive` | Deletes the specified report from the specified workspace. |
| `reports.get` | `powerbi.api.reports.get` | `read` | Returns the specified report from **My workspace**. |
| `reports.getForWorkspace` | `powerbi.api.reports.getForWorkspace` | `read` | Returns the specified report from the specified workspace. |
| `reports.list` | `powerbi.api.reports.list` | `read` | Returns a list of reports from **My workspace**. |
| `reports.listForWorkspace` | `powerbi.api.reports.listForWorkspace` | `read` | Returns a list of reports from the specified workspace. |
| `reports.rebind` | `powerbi.api.reports.rebind` | `write` | Rebinds the specified report from **My workspace** to the specified dataset. |
| `reports.rebindForWorkspace` | `powerbi.api.reports.rebindForWorkspace` | `write` | Rebinds the specified report from the specified workspace to the specified dataset. |
| `tiles.get` | `powerbi.api.tiles.get` | `read` | Returns the specified tile within the specified dashboard from **My workspace**. |
| `tiles.getForWorkspace` | `powerbi.api.tiles.getForWorkspace` | `read` | Returns the specified tile within the specified dashboard from the specified workspace. |
| `tiles.list` | `powerbi.api.tiles.list` | `read` | Returns a list of tiles within the specified dashboard from **My workspace**. |
| `tiles.listForWorkspace` | `powerbi.api.tiles.listForWorkspace` | `read` | Returns a list of tiles within the specified dashboard from the specified workspace. |
| `workspaces.create` | `powerbi.api.workspaces.create` | `write` | Creates a workspace. The response may contain the workspace object or a value array containing it. |
| `workspaces.delete` | `powerbi.api.workspaces.delete` | `destructive` | Deletes the specified workspace. |
| `workspaces.get` | `powerbi.api.workspaces.get` | `read` | Returns a specified workspace. |
| `workspaces.list` | `powerbi.api.workspaces.list` | `read` | Returns a list of workspaces the user has access to. |
| `workspaces.update` | `powerbi.api.workspaces.update` | `write` | Updates a specified workspace. |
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

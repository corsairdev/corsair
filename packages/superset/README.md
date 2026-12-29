# @corsair-dev/superset

Explore datasets, charts and dashboards, run SQL and manage reports in Apache Superset and Preset.

## Install

```bash
pnpm add @corsair-dev/superset
```

## Connection

Prefer a dedicated Superset username and password (db or ldap). Pasted JWTs expire, often after 15 minutes, and cannot renew. SSO-only sites need an API credential. Superset 6.1 lacks canvases, widgets, semantic layers and views, subjects, time limits, version history, restore, purge, reports.execute and workbook export. Check the local Swagger routes before using these newer APIs.

Pass a trusted server or dashboard address as serverUrl and a bearer token as key. To use a dedicated DB or LDAP account, also set username and provider and use the account password as key. For Preset Enterprise set the workspace URL, presetToken and its API secret as key. Never use a Preset login password. Only loopback accepts HTTP.

Pass q as an object for filters and zero-based pagination. For chart or dashboard thumbnails, retry with the new digest when one is returned. Reuse the quoted etag as If-Match when restoring a version. Check query history before resubmitting interrupted SQL. Files have a 100 MiB limit. Operations track the [REST reference](https://superset.apache.org/developer-docs/api/) and can require Next features, permissions or feature flags.

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `annotations.create` | `superset.api.annotations.create` | `write` | Create an annotation in this layer |
| `annotations.delete` | `superset.api.annotations.delete` | `destructive` | Delete annotation in this layer |
| `annotations.deleteMany` | `superset.api.annotations.deleteMany` | `destructive` | Bulk delete annotations in this layer |
| `annotations.get` | `superset.api.annotations.get` | `read` | Get an annotation in this layer |
| `annotations.list` | `superset.api.annotations.list` | `read` | Get a list of annotations in this layer |
| `annotations.update` | `superset.api.annotations.update` | `write` | Update an annotation in this layer |
| `assets.export` | `superset.api.assets.export` | `read` | Export all assets |
| `assets.import` | `superset.api.assets.import` | `destructive` | Import assets and overwrite existing charts, dashboards, datasets and connections. Superset 6.1 ignores overwrite=false. Only proceed if replacement is intended. |
| `avatars.get` | `superset.api.avatars.get` | `read` | Return the avatar URL without following it, or null if absent. |
| `cache.invalidate` | `superset.api.cache.invalidate` | `destructive` | Invalidate cache records and remove the database records |
| `canvases.changes` | `superset.api.canvases.changes` | `read` | Get a canvas' definition changes since a revision |
| `canvases.create` | `superset.api.canvases.create` | `write` | Create a canvas |
| `canvases.createWithAccess` | `superset.api.canvases.createWithAccess` | `destructive` | Create a canvas including access, publication or replacement settings. |
| `canvases.data` | `superset.api.canvases.data` | `read` | Get a placement's data |
| `canvases.definition` | `superset.api.canvases.definition` | `read` | Get a canvas' definition |
| `canvases.delete` | `superset.api.canvases.delete` | `destructive` | Delete a canvas |
| `canvases.deleteMany` | `superset.api.canvases.deleteMany` | `destructive` | Delete canvases |
| `canvases.fromDashboard` | `superset.api.canvases.fromDashboard` | `write` | Create a canvas showing what a dashboard shows |
| `canvases.get` | `superset.api.canvases.get` | `read` | Get a record from canvases |
| `canvases.info` | `superset.api.canvases.info` | `read` | Read the metadata for canvases |
| `canvases.list` | `superset.api.canvases.list` | `read` | List canvases |
| `canvases.related` | `superset.api.canvases.related` | `read` | Get related fields data |
| `canvases.restoreVersion` | `superset.api.canvases.restoreVersion` | `destructive` | Make an earlier version the canvas' latest one |
| `canvases.schema` | `superset.api.canvases.schema` | `read` | Get the canvas definition schema and widget behavior |
| `canvases.update` | `superset.api.canvases.update` | `write` | Update canvas title, description or styles |
| `canvases.updateWithAccess` | `superset.api.canvases.updateWithAccess` | `destructive` | Update canvas title, description or styles including access, publication or replacement settings. |
| `canvases.version` | `superset.api.canvases.version` | `read` | Read-only snapshot of a canvas at a given version |
| `canvases.versions` | `superset.api.canvases.versions` | `read` | List the saved versions of a canvas |
| `charts.activity` | `superset.api.charts.activity` | `read` | Activity stream — chart own edits + datasets the chart pointed at during association |
| `charts.cacheScreenshot` | `superset.api.charts.cacheScreenshot` | `destructive` | Start a background chart screenshot and cache its result. |
| `charts.create` | `superset.api.charts.create` | `write` | Create a new chart |
| `charts.createWithAccess` | `superset.api.charts.createWithAccess` | `destructive` | Create a new chart including access, publication or replacement settings. |
| `charts.data` | `superset.api.charts.data` | `read` | Return payload data response for a chart |
| `charts.deckLayers` | `superset.api.charts.deckLayers` | `read` | Get the sub-layer charts declared by a deck.gl Multiple Layers chart |
| `charts.delete` | `superset.api.charts.delete` | `destructive` | Delete a chart (soft delete, recoverable via restore, when the SOFT_DELETE feature flag is enabled; permanent otherwise) |
| `charts.deleteMany` | `superset.api.charts.deleteMany` | `destructive` | Bulk delete charts (soft delete, recoverable via restore, when the SOFT_DELETE feature flag is enabled; permanent otherwise) |
| `charts.export` | `superset.api.charts.export` | `read` | Download multiple charts as YAML files |
| `charts.favorite` | `superset.api.charts.favorite` | `write` | Mark the chart as favorite for the current user |
| `charts.favoriteStatus` | `superset.api.charts.favoriteStatus` | `read` | Check favorited charts for current user |
| `charts.get` | `superset.api.charts.get` | `read` | Get a chart detail information |
| `charts.import` | `superset.api.charts.import` | `destructive` | Import chart(s) with associated datasets and databases |
| `charts.info` | `superset.api.charts.info` | `read` | Get metadata information about this API resource |
| `charts.list` | `superset.api.charts.list` | `read` | Get a list of charts |
| `charts.purge` | `superset.api.charts.purge` | `destructive` | Permanently delete a soft-deleted chart |
| `charts.query` | `superset.api.charts.query` | `read` | Query chart data as JSON, CSV, Arrow or XLSX. Omit async_mode to wait for the data. |
| `charts.related` | `superset.api.charts.related` | `read` | Get related fields data |
| `charts.restore` | `superset.api.charts.restore` | `destructive` | Restore a soft-deleted chart |
| `charts.restoreVersion` | `superset.api.charts.restoreVersion` | `destructive` | Revert a chart to an earlier version (non-destructive) |
| `charts.screenshot` | `superset.api.charts.screenshot` | `read` | Get a computed screenshot from cache |
| `charts.stop` | `superset.api.charts.stop` | `destructive` | Cancel a running chart-data query |
| `charts.thumbnail` | `superset.api.charts.thumbnail` | `read` | Get chart thumbnail |
| `charts.unfavorite` | `superset.api.charts.unfavorite` | `write` | Remove the chart from the user favorite list |
| `charts.update` | `superset.api.charts.update` | `write` | Update a chart |
| `charts.updateWithAccess` | `superset.api.charts.updateWithAccess` | `destructive` | Update a chart including access, publication or replacement settings. |
| `charts.version` | `superset.api.charts.version` | `read` | Read-only snapshot of the chart at a given version |
| `charts.versions` | `superset.api.charts.versions` | `read` | Return the version history for a chart |
| `charts.warmCache` | `superset.api.charts.warmCache` | `destructive` | Warm up the cache for the chart |
| `dashboards.activity` | `superset.api.dashboards.activity` | `read` | Activity stream — dashboard own edits + transitive chart-on-dashboard and dataset-via-chart edits, time-bounded by association windows |
| `dashboards.cacheScreenshot` | `superset.api.dashboards.cacheScreenshot` | `destructive` | Compute and cache a screenshot |
| `dashboards.chartRanges` | `superset.api.dashboards.chartRanges` | `read` | List the charts and filter defaults a dashboard policy would refuse |
| `dashboards.charts` | `superset.api.dashboards.charts` | `read` | Get a dashboard's chart definitions. |
| `dashboards.copy` | `superset.api.dashboards.copy` | `write` | Create a copy of an existing dashboard |
| `dashboards.create` | `superset.api.dashboards.create` | `write` | Create a new dashboard |
| `dashboards.createPermalink` | `superset.api.dashboards.createPermalink` | `write` | Create a new dashboard's permanent link |
| `dashboards.createWithAccess` | `superset.api.dashboards.createWithAccess` | `destructive` | Create a new dashboard including access, publication or replacement settings. |
| `dashboards.customizeCharts` | `superset.api.dashboards.customizeCharts` | `destructive` | Update chart customizations configuration for a dashboard. |
| `dashboards.datasets` | `superset.api.dashboards.datasets` | `read` | Get dashboard's datasets |
| `dashboards.delete` | `superset.api.dashboards.delete` | `destructive` | Delete a dashboard (soft delete, recoverable via restore, when the SOFT_DELETE feature flag is enabled; permanent otherwise) |
| `dashboards.deleteFilters` | `superset.api.dashboards.deleteFilters` | `destructive` | Delete a dashboard's filter state value |
| `dashboards.deleteMany` | `superset.api.dashboards.deleteMany` | `destructive` | Bulk delete dashboards (soft delete, recoverable via restore, when the SOFT_DELETE feature flag is enabled; permanent otherwise) |
| `dashboards.disableEmbedding` | `superset.api.dashboards.disableEmbedding` | `destructive` | Delete a dashboard's embedded configuration |
| `dashboards.downloadWorkbook` | `superset.api.dashboards.downloadWorkbook` | `read` | Download a completed dashboard Excel export |
| `dashboards.embedding` | `superset.api.dashboards.embedding` | `read` | Get the dashboard's embedded configuration |
| `dashboards.enableEmbedding` | `superset.api.dashboards.enableEmbedding` | `destructive` | Set a dashboard's embedded configuration |
| `dashboards.export` | `superset.api.dashboards.export` | `read` | Download multiple dashboards as YAML files |
| `dashboards.exportExample` | `superset.api.dashboards.exportExample` | `read` | Export dashboard as example bundle |
| `dashboards.exportWorkbook` | `superset.api.dashboards.exportWorkbook` | `read` | Export dashboard chart data to Excel |
| `dashboards.favorite` | `superset.api.dashboards.favorite` | `write` | Mark the dashboard as favorite for the current user |
| `dashboards.favoriteStatus` | `superset.api.dashboards.favoriteStatus` | `read` | Check favorited dashboards for current user |
| `dashboards.get` | `superset.api.dashboards.get` | `read` | Get a dashboard detail information |
| `dashboards.getFilters` | `superset.api.dashboards.getFilters` | `read` | Get a dashboard's filter state value |
| `dashboards.import` | `superset.api.dashboards.import` | `destructive` | Import dashboard(s) with associated charts/datasets/databases |
| `dashboards.info` | `superset.api.dashboards.info` | `read` | Get metadata information about this API resource |
| `dashboards.list` | `superset.api.dashboards.list` | `read` | Get a list of dashboards |
| `dashboards.permalink` | `superset.api.dashboards.permalink` | `read` | Get dashboard's permanent link state |
| `dashboards.purge` | `superset.api.dashboards.purge` | `destructive` | Permanently delete a soft-deleted dashboard |
| `dashboards.related` | `superset.api.dashboards.related` | `read` | Get related fields data |
| `dashboards.restore` | `superset.api.dashboards.restore` | `destructive` | Restore a soft-deleted dashboard |
| `dashboards.restoreVersion` | `superset.api.dashboards.restoreVersion` | `destructive` | Revert a dashboard to an earlier version (non-destructive) |
| `dashboards.saveFilters` | `superset.api.dashboards.saveFilters` | `write` | Create a dashboard's filter state |
| `dashboards.screenshot` | `superset.api.dashboards.screenshot` | `read` | Get a computed screenshot from cache |
| `dashboards.tabs` | `superset.api.dashboards.tabs` | `read` | Get dashboard's tabs |
| `dashboards.thumbnail` | `superset.api.dashboards.thumbnail` | `read` | Get dashboard's thumbnail |
| `dashboards.timeLimits` | `superset.api.dashboards.timeLimits` | `read` | Get the time range limits of a dashboard |
| `dashboards.unfavorite` | `superset.api.dashboards.unfavorite` | `write` | Remove the dashboard from the user favorite list |
| `dashboards.update` | `superset.api.dashboards.update` | `write` | Update a dashboard |
| `dashboards.updateColors` | `superset.api.dashboards.updateColors` | `destructive` | Update colors configuration for a dashboard. |
| `dashboards.updateEmbedding` | `superset.api.dashboards.updateEmbedding` | `destructive` | Set the embedded dashboard access policy |
| `dashboards.updateFilters` | `superset.api.dashboards.updateFilters` | `write` | Update a dashboard's filter state value |
| `dashboards.updateNativeFilters` | `superset.api.dashboards.updateNativeFilters` | `destructive` | Update native filters configuration for a dashboard. |
| `dashboards.updateTimeLimits` | `superset.api.dashboards.updateTimeLimits` | `destructive` | Replace or remove the time range limits of a dashboard |
| `dashboards.updateWithAccess` | `superset.api.dashboards.updateWithAccess` | `destructive` | Change access, publication or layout. Metadata and positions can replace filters and charts, disable reports and email their owners. |
| `dashboards.version` | `superset.api.dashboards.version` | `read` | Read-only snapshot of the dashboard at a given version |
| `dashboards.versions` | `superset.api.dashboards.versions` | `read` | Return the version history for a dashboard |
| `dashboards.workbookStatus` | `superset.api.dashboards.workbookStatus` | `read` | Poll the status of a dashboard Excel export job |
| `databases.available` | `superset.api.databases.available` | `read` | Get names of databases currently available |
| `databases.catalogs` | `superset.api.databases.catalogs` | `read` | Get all catalogs from a database |
| `databases.create` | `superset.api.databases.create` | `destructive` | Create a new database |
| `databases.delete` | `superset.api.databases.delete` | `destructive` | Delete a database |
| `databases.export` | `superset.api.databases.export` | `read` | Download database(s) and associated dataset(s) as a zip file |
| `databases.extraHints` | `superset.api.databases.extraHints` | `read` | Get hints for the masked fields of a database's encrypted extra |
| `databases.extraMetadata` | `superset.api.databases.extraMetadata` | `read` | Get table extra metadata |
| `databases.functions` | `superset.api.databases.functions` | `read` | Get function names supported by a database |
| `databases.get` | `superset.api.databases.get` | `read` | Get a database |
| `databases.import` | `superset.api.databases.import` | `destructive` | Import database(s) with associated datasets |
| `databases.info` | `superset.api.databases.info` | `read` | Get metadata information about this API resource |
| `databases.list` | `superset.api.databases.list` | `read` | Get a list of databases |
| `databases.previewUpload` | `superset.api.databases.previewUpload` | `read` | Upload a file and returns file metadata |
| `databases.related` | `superset.api.databases.related` | `read` | Get related fields data |
| `databases.relatedObjects` | `superset.api.databases.relatedObjects` | `read` | Get charts and dashboards count associated to a database |
| `databases.schemas` | `superset.api.databases.schemas` | `read` | Get all schemas from a database |
| `databases.selectStar` | `superset.api.databases.selectStar` | `read` | Get database select star for table |
| `databases.selectStarInSchema` | `superset.api.databases.selectStarInSchema` | `read` | Get database select star for table |
| `databases.syncPermissions` | `superset.api.databases.syncPermissions` | `destructive` | Re-sync all permissions for a database connection |
| `databases.table` | `superset.api.databases.table` | `read` | Get database table metadata |
| `databases.tableExtra` | `superset.api.databases.tableExtra` | `read` | Get table extra metadata |
| `databases.tableMetadata` | `superset.api.databases.tableMetadata` | `read` | Get table metadata |
| `databases.tables` | `superset.api.databases.tables` | `read` | Get a list of tables for given database |
| `databases.testConnection` | `superset.api.databases.testConnection` | `destructive` | Test a database connection |
| `databases.update` | `superset.api.databases.update` | `destructive` | Change a database |
| `databases.upload` | `superset.api.databases.upload` | `destructive` | Upload a file to a database table |
| `databases.uploadSchemas` | `superset.api.databases.uploadSchemas` | `read` | The list of the database schemas where to upload information |
| `databases.validate` | `superset.api.databases.validate` | `read` | Validate database connection parameters |
| `databases.validateSql` | `superset.api.databases.validateSql` | `read` | Validate arbitrary SQL |
| `datasets.activity` | `superset.api.datasets.activity` | `read` | Get a dataset's activity stream |
| `datasets.bulk` | `superset.api.datasets.bulk` | `destructive` | Register multiple tables or views as datasets |
| `datasets.chartRanges` | `superset.api.datasets.chartRanges` | `read` | List the charts on a dataset that a dataset policy would refuse |
| `datasets.columnUsage` | `superset.api.datasets.columnUsage` | `read` | List the objects that reference the given dataset columns |
| `datasets.create` | `superset.api.datasets.create` | `write` | Create a new dataset |
| `datasets.createWithAccess` | `superset.api.datasets.createWithAccess` | `destructive` | Create a new dataset including access, publication or replacement settings. |
| `datasets.delete` | `superset.api.datasets.delete` | `destructive` | Delete a dataset (soft delete, recoverable via restore, when the SOFT_DELETE feature flag is enabled; permanent otherwise) |
| `datasets.deleteColumn` | `superset.api.datasets.deleteColumn` | `destructive` | Delete a dataset column |
| `datasets.deleteMany` | `superset.api.datasets.deleteMany` | `destructive` | Bulk delete datasets (soft delete, recoverable via restore, when the SOFT_DELETE feature flag is enabled; permanent otherwise) |
| `datasets.deleteMetric` | `superset.api.datasets.deleteMetric` | `destructive` | Delete a dataset metric |
| `datasets.dependencies` | `superset.api.datasets.dependencies` | `read` | Get charts and dashboards count associated to a dataset |
| `datasets.distinct` | `superset.api.datasets.distinct` | `read` | Get distinct values from field data |
| `datasets.drillInfo` | `superset.api.datasets.drillInfo` | `read` | Get dataset drill info |
| `datasets.duplicate` | `superset.api.datasets.duplicate` | `write` | Duplicate a dataset |
| `datasets.export` | `superset.api.datasets.export` | `read` | Download multiple datasets as YAML files |
| `datasets.get` | `superset.api.datasets.get` | `read` | Get a dataset |
| `datasets.getOrCreate` | `superset.api.datasets.getOrCreate` | `write` | Retrieve a table by name, or create it if it does not exist |
| `datasets.import` | `superset.api.datasets.import` | `destructive` | Import dataset(s) with associated databases |
| `datasets.info` | `superset.api.datasets.info` | `read` | Get metadata information about this API resource |
| `datasets.list` | `superset.api.datasets.list` | `read` | Get a list of datasets |
| `datasets.previewPartitions` | `superset.api.datasets.previewPartitions` | `read` | Preview a partition filter mapping |
| `datasets.purge` | `superset.api.datasets.purge` | `destructive` | Permanently delete a soft-deleted dataset |
| `datasets.purgeImpact` | `superset.api.datasets.purgeImpact` | `read` | Preview the dependency impact of purging an archived dataset |
| `datasets.refresh` | `superset.api.datasets.refresh` | `destructive` | Refresh and update columns of a dataset |
| `datasets.related` | `superset.api.datasets.related` | `read` | Get related fields data |
| `datasets.relatedObjects` | `superset.api.datasets.relatedObjects` | `read` | Get charts and dashboards associated to multiple datasets |
| `datasets.restore` | `superset.api.datasets.restore` | `destructive` | Restore a soft-deleted dataset |
| `datasets.restoreVersion` | `superset.api.datasets.restoreVersion` | `destructive` | Revert a dataset to an earlier version (non-destructive) |
| `datasets.timeLimits` | `superset.api.datasets.timeLimits` | `read` | Get the time range limits of a dataset |
| `datasets.update` | `superset.api.datasets.update` | `destructive` | Update a dataset |
| `datasets.version` | `superset.api.datasets.version` | `read` | Read-only snapshot of the dataset at a given version |
| `datasets.versions` | `superset.api.datasets.versions` | `read` | Return the version history for a dataset |
| `datasets.warmCache` | `superset.api.datasets.warmCache` | `destructive` | Warm up the cache for each chart powered by the given table |
| `domains.list` | `superset.api.domains.list` | `read` | Get all available domains |
| `embedded.get` | `superset.api.embedded.get` | `read` | Get the embedded dashboard configuration by UUID |
| `explore.createPermalink` | `superset.api.explore.createPermalink` | `write` | Create a new permanent link |
| `explore.deleteForm` | `superset.api.explore.deleteForm` | `destructive` | Delete a form_data |
| `explore.get` | `superset.api.explore.get` | `read` | Assemble Explore related information in a single endpoint |
| `explore.getForm` | `superset.api.explore.getForm` | `read` | Get a form_data |
| `explore.permalink` | `superset.api.explore.permalink` | `read` | Get chart's permanent link state |
| `explore.saveForm` | `superset.api.explore.saveForm` | `write` | Create a new form_data |
| `explore.updateForm` | `superset.api.explore.updateForm` | `write` | Update an existing form_data |
| `groups.create` | `superset.api.groups.create` | `destructive` | Create a record in groups |
| `groups.delete` | `superset.api.groups.delete` | `destructive` | Delete a record from groups |
| `groups.get` | `superset.api.groups.get` | `read` | Get a record from groups |
| `groups.info` | `superset.api.groups.info` | `read` | Read the metadata for groups |
| `groups.list` | `superset.api.groups.list` | `read` | List groups |
| `groups.update` | `superset.api.groups.update` | `destructive` | Update a record in groups |
| `layers.create` | `superset.api.layers.create` | `write` | Create an annotation layer |
| `layers.delete` | `superset.api.layers.delete` | `destructive` | Delete annotation layer |
| `layers.deleteMany` | `superset.api.layers.deleteMany` | `destructive` | Delete multiple annotation layers in a bulk operation |
| `layers.get` | `superset.api.layers.get` | `read` | Get an annotation layer |
| `layers.info` | `superset.api.layers.info` | `read` | Get metadata information about this API resource |
| `layers.list` | `superset.api.layers.list` | `read` | Get a list of annotation layers |
| `layers.related` | `superset.api.layers.related` | `read` | Get related fields data |
| `layers.update` | `superset.api.layers.update` | `write` | Update an annotation layer |
| `logs.create` | `superset.api.logs.create` | `destructive` | Record actions in the event log |
| `logs.get` | `superset.api.logs.get` | `read` | Get a log detail information |
| `logs.list` | `superset.api.logs.list` | `read` | Get a list of logs |
| `logs.recent` | `superset.api.logs.recent` | `read` | Get recent activity data for a user |
| `menu.get` | `superset.api.menu.get` | `read` | Get the menu hierarchy |
| `permissionResources.create` | `superset.api.permissionResources.create` | `destructive` | Create a record in permission resources |
| `permissionResources.delete` | `superset.api.permissionResources.delete` | `destructive` | Delete a record from permission resources |
| `permissionResources.get` | `superset.api.permissionResources.get` | `read` | Get a record from permission resources |
| `permissionResources.info` | `superset.api.permissionResources.info` | `read` | Read the metadata for permission resources |
| `permissionResources.list` | `superset.api.permissionResources.list` | `read` | List permission resources |
| `permissionResources.update` | `superset.api.permissionResources.update` | `destructive` | Update a record in permission resources |
| `permissions.get` | `superset.api.permissions.get` | `read` | Get a record from permissions |
| `permissions.info` | `superset.api.permissions.info` | `read` | Read the metadata for permissions |
| `permissions.list` | `superset.api.permissions.list` | `read` | List permissions |
| `profile.get` | `superset.api.profile.get` | `read` | Get the user object |
| `profile.roles` | `superset.api.profile.roles` | `read` | Get the user roles |
| `profile.scopes` | `superset.api.profile.scopes` | `read` | Get the self-issuable API-key scopes |
| `profile.update` | `superset.api.profile.update` | `write` | Update the current user |
| `profile.updateWithPassword` | `superset.api.profile.updateWithPassword` | `destructive` | Update the current user including a password change. |
| `queries.distinct` | `superset.api.queries.distinct` | `read` | Get distinct values from field data |
| `queries.get` | `superset.api.queries.get` | `read` | Get query detail information |
| `queries.list` | `superset.api.queries.list` | `read` | Get a list of queries |
| `queries.related` | `superset.api.queries.related` | `read` | Get related fields data |
| `queries.stop` | `superset.api.queries.stop` | `destructive` | Manually stop a query with client_id |
| `queries.updatedSince` | `superset.api.queries.updatedSince` | `read` | Get a list of queries that changed after last_updated_ms |
| `reports.configuration` | `superset.api.reports.configuration` | `read` | Get the global Alerts & Reports configuration |
| `reports.configure` | `superset.api.reports.configure` | `destructive` | Update the global Alerts & Reports configuration |
| `reports.create` | `superset.api.reports.create` | `destructive` | Create a report schedule |
| `reports.delete` | `superset.api.reports.delete` | `destructive` | Delete a report schedule |
| `reports.deleteMany` | `superset.api.reports.deleteMany` | `destructive` | Bulk delete report schedules |
| `reports.execute` | `superset.api.reports.execute` | `destructive` | Execute a report schedule immediately |
| `reports.get` | `superset.api.reports.get` | `read` | Get a report schedule |
| `reports.info` | `superset.api.reports.info` | `read` | Get metadata information about this API resource |
| `reports.list` | `superset.api.reports.list` | `read` | Get a list of report schedules |
| `reports.log` | `superset.api.reports.log` | `read` | Get a report schedule log |
| `reports.logs` | `superset.api.reports.logs` | `read` | Get a list of report schedule logs |
| `reports.related` | `superset.api.reports.related` | `read` | Get related fields data |
| `reports.renderedCharts` | `superset.api.reports.renderedCharts` | `read` | List the charts of a dashboard a report renders |
| `reports.slackChannels` | `superset.api.reports.slackChannels` | `read` | Get slack channels |
| `reports.subscribe` | `superset.api.reports.subscribe` | `destructive` | Subscribe to a chart or dashboard report |
| `reports.teamsDestinations` | `superset.api.reports.teamsDestinations` | `read` | List approved Teams alert destinations |
| `reports.update` | `superset.api.reports.update` | `destructive` | Update a report schedule |
| `resources.create` | `superset.api.resources.create` | `destructive` | Create a record in resources |
| `resources.delete` | `superset.api.resources.delete` | `destructive` | Delete a record from resources |
| `resources.get` | `superset.api.resources.get` | `read` | Get a record from resources |
| `resources.info` | `superset.api.resources.info` | `read` | Read the metadata for resources |
| `resources.list` | `superset.api.resources.list` | `read` | List resources |
| `resources.update` | `superset.api.resources.update` | `destructive` | Update a record in resources |
| `roles.create` | `superset.api.roles.create` | `destructive` | Create a record in roles |
| `roles.delete` | `superset.api.roles.delete` | `destructive` | Delete a record from roles |
| `roles.get` | `superset.api.roles.get` | `read` | Get a record from roles |
| `roles.info` | `superset.api.roles.info` | `read` | Read the metadata for roles |
| `roles.list` | `superset.api.roles.list` | `read` | List roles |
| `roles.permissions` | `superset.api.roles.permissions` | `read` | List the permissions of a role |
| `roles.search` | `superset.api.roles.search` | `read` | List roles |
| `roles.setGroups` | `superset.api.roles.setGroups` | `destructive` | Set the groups belonging to a role |
| `roles.setPermissions` | `superset.api.roles.setPermissions` | `destructive` | Set the permissions of a role |
| `roles.setUsers` | `superset.api.roles.setUsers` | `destructive` | Set the users belonging to a role |
| `roles.update` | `superset.api.roles.update` | `destructive` | Update a record in roles |
| `rowSecurity.create` | `superset.api.rowSecurity.create` | `destructive` | Create a new RLS rule |
| `rowSecurity.delete` | `superset.api.rowSecurity.delete` | `destructive` | Delete an RLS |
| `rowSecurity.deleteMany` | `superset.api.rowSecurity.deleteMany` | `destructive` | Bulk delete RLS rules |
| `rowSecurity.get` | `superset.api.rowSecurity.get` | `read` | Get an RLS |
| `rowSecurity.info` | `superset.api.rowSecurity.info` | `read` | Get metadata information about this API resource |
| `rowSecurity.list` | `superset.api.rowSecurity.list` | `read` | Get a list of RLS |
| `rowSecurity.related` | `superset.api.rowSecurity.related` | `read` | Get related fields data |
| `rowSecurity.update` | `superset.api.rowSecurity.update` | `destructive` | Update an RLS rule |
| `savedQueries.create` | `superset.api.savedQueries.create` | `write` | Create a saved query |
| `savedQueries.delete` | `superset.api.savedQueries.delete` | `destructive` | Delete a saved query |
| `savedQueries.deleteMany` | `superset.api.savedQueries.deleteMany` | `destructive` | Bulk delete saved queries |
| `savedQueries.distinct` | `superset.api.savedQueries.distinct` | `read` | Get distinct values from field data |
| `savedQueries.export` | `superset.api.savedQueries.export` | `read` | Download multiple saved queries as YAML files |
| `savedQueries.get` | `superset.api.savedQueries.get` | `read` | Get a saved query |
| `savedQueries.import` | `superset.api.savedQueries.import` | `destructive` | Import saved queries with associated databases |
| `savedQueries.info` | `superset.api.savedQueries.info` | `read` | Get metadata information about this API resource |
| `savedQueries.list` | `superset.api.savedQueries.list` | `read` | Get a list of saved queries |
| `savedQueries.related` | `superset.api.savedQueries.related` | `read` | Get related fields data |
| `savedQueries.update` | `superset.api.savedQueries.update` | `write` | Update a saved query |
| `semanticLayers.clearCache` | `superset.api.semanticLayers.clearCache` | `destructive` | Clear a semantic layer's cache |
| `semanticLayers.configuration` | `superset.api.semanticLayers.configuration` | `read` | Get configuration schema for a semantic layer type |
| `semanticLayers.connections` | `superset.api.semanticLayers.connections` | `read` | List databases and semantic layers combined |
| `semanticLayers.create` | `superset.api.semanticLayers.create` | `destructive` | Create a semantic layer |
| `semanticLayers.delete` | `superset.api.semanticLayers.delete` | `destructive` | Delete a semantic layer |
| `semanticLayers.get` | `superset.api.semanticLayers.get` | `read` | Get a semantic layer by UUID |
| `semanticLayers.list` | `superset.api.semanticLayers.list` | `read` | List all semantic layers |
| `semanticLayers.runtime` | `superset.api.semanticLayers.runtime` | `read` | Get runtime schema for a semantic layer |
| `semanticLayers.types` | `superset.api.semanticLayers.types` | `read` | List available semantic layer types |
| `semanticLayers.update` | `superset.api.semanticLayers.update` | `destructive` | Update a semantic layer |
| `semanticLayers.views` | `superset.api.semanticLayers.views` | `read` | List available views from a semantic layer |
| `sources.compatible` | `superset.api.sources.compatible` | `read` | Get compatible metrics and dimensions |
| `sources.get` | `superset.api.sources.get` | `read` | Get datasource metadata and capabilities |
| `sources.list` | `superset.api.sources.list` | `read` | List datasets and semantic views combined |
| `sources.query` | `superset.api.sources.query` | `read` | Query a semantic datasource as JSON or Arrow |
| `sources.validateExpression` | `superset.api.sources.validateExpression` | `read` | Validate a SQL expression against a datasource |
| `sources.values` | `superset.api.sources.values` | `read` | Get possible values for a datasource column |
| `sqlLab.createPermalink` | `superset.api.sqlLab.createPermalink` | `write` | Create a new permanent link |
| `sqlLab.estimate` | `superset.api.sqlLab.estimate` | `read` | Estimate the SQL query execution cost |
| `sqlLab.execute` | `superset.api.sqlLab.execute` | `destructive` | Execute SQL, including DDL or writes if allowed by the database. |
| `sqlLab.export` | `superset.api.sqlLab.export` | `destructive` | Export only a query that reads data. Superset 6.0 and 6.1 may execute the original SQL again. |
| `sqlLab.exportStreaming` | `superset.api.sqlLab.exportStreaming` | `read` | Export SQL query results to CSV with streaming |
| `sqlLab.format` | `superset.api.sqlLab.format` | `read` | Format SQL code |
| `sqlLab.permalink` | `superset.api.sqlLab.permalink` | `read` | Get permanent link state for SQLLab editor. |
| `sqlLab.results` | `superset.api.sqlLab.results` | `read` | Get the result of a SQL query execution |
| `sqlLab.state` | `superset.api.sqlLab.state` | `read` | Get the bootstrap data for SqlLab page |
| `styles.create` | `superset.api.styles.create` | `write` | Create a CSS template |
| `styles.delete` | `superset.api.styles.delete` | `destructive` | Delete a CSS template |
| `styles.deleteMany` | `superset.api.styles.deleteMany` | `destructive` | Bulk delete CSS templates |
| `styles.export` | `superset.api.styles.export` | `read` | Download CSS templates as raw CSS |
| `styles.get` | `superset.api.styles.get` | `read` | Get a CSS template |
| `styles.import` | `superset.api.styles.import` | `write` | Import CSS files as new templates |
| `styles.info` | `superset.api.styles.info` | `read` | Get metadata information about this API resource |
| `styles.list` | `superset.api.styles.list` | `read` | Get a list of CSS templates |
| `styles.related` | `superset.api.styles.related` | `read` | Get related fields data |
| `styles.update` | `superset.api.styles.update` | `write` | Update a CSS template |
| `subjects.get` | `superset.api.subjects.get` | `read` | Get a Subject |
| `subjects.info` | `superset.api.subjects.info` | `read` | Get metadata information about this API resource |
| `subjects.list` | `superset.api.subjects.list` | `read` | Get a list of Subjects |
| `tags.attach` | `superset.api.tags.attach` | `write` | Add tags to an object |
| `tags.create` | `superset.api.tags.create` | `write` | Create a tag |
| `tags.createMany` | `superset.api.tags.createMany` | `write` | Bulk create tags and tagged objects |
| `tags.delete` | `superset.api.tags.delete` | `destructive` | Delete a tag |
| `tags.deleteMany` | `superset.api.tags.deleteMany` | `destructive` | Bulk delete tags |
| `tags.detach` | `superset.api.tags.detach` | `write` | Delete a tagged object |
| `tags.favorite` | `superset.api.tags.favorite` | `write` | Mark a tag as a favorite |
| `tags.favoriteStatus` | `superset.api.tags.favoriteStatus` | `read` | Check favorite tags |
| `tags.get` | `superset.api.tags.get` | `read` | Get a tag detail information |
| `tags.info` | `superset.api.tags.info` | `read` | Get metadata information about tag API endpoints |
| `tags.list` | `superset.api.tags.list` | `read` | Get a list of tags |
| `tags.objects` | `superset.api.tags.objects` | `read` | Get all objects associated with a tag |
| `tags.related` | `superset.api.tags.related` | `read` | Get related fields data |
| `tags.unfavorite` | `superset.api.tags.unfavorite` | `write` | Remove a favorite tag |
| `tags.update` | `superset.api.tags.update` | `destructive` | Replaces the entire list of tagged objects. Anything omitted loses the tag. An empty list removes every link. |
| `themes.create` | `superset.api.themes.create` | `write` | Create a theme |
| `themes.createWithAccess` | `superset.api.themes.createWithAccess` | `destructive` | Create a theme including access, publication or replacement settings. |
| `themes.delete` | `superset.api.themes.delete` | `destructive` | Delete a theme |
| `themes.deleteMany` | `superset.api.themes.deleteMany` | `destructive` | Bulk delete themes |
| `themes.export` | `superset.api.themes.export` | `read` | Download multiple themes as YAML files |
| `themes.get` | `superset.api.themes.get` | `read` | Get a theme |
| `themes.import` | `superset.api.themes.import` | `destructive` | Import themes from a ZIP file |
| `themes.info` | `superset.api.themes.info` | `read` | Get metadata information about this API resource |
| `themes.list` | `superset.api.themes.list` | `read` | Get a list of themes |
| `themes.related` | `superset.api.themes.related` | `read` | Get related fields data |
| `themes.setDark` | `superset.api.themes.setDark` | `destructive` | Set a theme as the system dark theme |
| `themes.setDefault` | `superset.api.themes.setDefault` | `destructive` | Set a theme as the system default theme |
| `themes.system` | `superset.api.themes.system` | `read` | Get the resolved system default and dark themes |
| `themes.unsetDark` | `superset.api.themes.unsetDark` | `destructive` | Clear the system dark theme |
| `themes.unsetDefault` | `superset.api.themes.unsetDefault` | `destructive` | Clear the system default theme |
| `themes.update` | `superset.api.themes.update` | `write` | Update a theme |
| `themes.updateWithAccess` | `superset.api.themes.updateWithAccess` | `destructive` | Update a theme including access, publication or replacement settings. |
| `timeLimits.acknowledge` | `superset.api.timeLimits.acknowledge` | `write` | Acknowledge the time range limits notice |
| `timeLimits.chartRanges` | `superset.api.timeLimits.chartRanges` | `read` | Get the time ranges of chart data requests, without running them |
| `timeLimits.check` | `superset.api.timeLimits.check` | `read` | Check time ranges against time range limits |
| `timeLimits.list` | `superset.api.timeLimits.list` | `read` | Get the global time range limits |
| `types.convert` | `superset.api.types.convert` | `read` | Return an AdvancedDataTypeResponse |
| `types.list` | `superset.api.types.list` | `read` | Return a list of available advanced data types |
| `users.create` | `superset.api.users.create` | `destructive` | Create a record in users |
| `users.delete` | `superset.api.users.delete` | `destructive` | Delete a record from users |
| `users.get` | `superset.api.users.get` | `read` | Get a record from users |
| `users.info` | `superset.api.users.info` | `read` | Read the metadata for users |
| `users.list` | `superset.api.users.list` | `read` | List users |
| `users.revokeSessions` | `superset.api.users.revokeSessions` | `destructive` | Revoke the sessions of a user |
| `users.update` | `superset.api.users.update` | `destructive` | Update a record in users |
| `views.create` | `superset.api.views.create` | `destructive` | Create semantic views |
| `views.delete` | `superset.api.views.delete` | `destructive` | Delete a semantic view |
| `views.deleteMany` | `superset.api.views.deleteMany` | `destructive` | Bulk delete semantic views |
| `views.info` | `superset.api.views.info` | `read` | Get semantic view API info |
| `views.list` | `superset.api.views.list` | `read` | List semantic views |
| `views.purge` | `superset.api.views.purge` | `destructive` | Permanently delete an archived semantic view |
| `views.relatedObjects` | `superset.api.views.relatedObjects` | `read` | Get a semantic view's dependent assets |
| `views.restore` | `superset.api.views.restore` | `destructive` | Restore an archived semantic view |
| `views.structure` | `superset.api.views.structure` | `read` | Get semantic view structure |
| `views.update` | `superset.api.views.update` | `destructive` | Update a semantic view |
| `widgets.controls` | `superset.api.widgets.controls` | `read` | Get the base control schema for a widget type |
| `widgets.create` | `superset.api.widgets.create` | `write` | Create a widget |
| `widgets.createWithAccess` | `superset.api.widgets.createWithAccess` | `destructive` | Create a widget including access, publication or replacement settings. |
| `widgets.delete` | `superset.api.widgets.delete` | `destructive` | Delete a widget |
| `widgets.get` | `superset.api.widgets.get` | `read` | Get a widget |
| `widgets.info` | `superset.api.widgets.info` | `read` | Get metadata information about this API resource |
| `widgets.list` | `superset.api.widgets.list` | `read` | Get a list of widgets |
| `widgets.related` | `superset.api.widgets.related` | `read` | Get related fields data |
| `widgets.resolveControls` | `superset.api.widgets.resolveControls` | `read` | Get the enriched control schema (or requested subtrees) |
| `widgets.types` | `superset.api.widgets.types` | `read` | List widget types that have a schema-driven control panel |
| `widgets.update` | `superset.api.widgets.update` | `write` | Update a widget |
| `widgets.updateWithAccess` | `superset.api.widgets.updateWithAccess` | `destructive` | Update a widget including access, publication or replacement settings. |
| `widgets.validate` | `superset.api.widgets.validate` | `read` | Validate control values for a widget type |

## Auth

Use a Superset bearer token, a dedicated database or LDAP account, or a Preset Enterprise API token and secret.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/superset

## License

Apache-2.0

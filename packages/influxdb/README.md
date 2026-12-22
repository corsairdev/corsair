# @corsair-dev/influxdb

Write and query time series and manage InfluxDB OSS v2 or Cloud (TSM) resources with 205 operations.

## Install

```bash
pnpm add @corsair-dev/influxdb
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `authorizations.create` | `influxdb.api.authorizations.create` | `destructive` | Create an authorization. |
| `authorizations.delete` | `influxdb.api.authorizations.delete` | `destructive` | Delete an authorization. |
| `authorizations.get` | `influxdb.api.authorizations.get` | `destructive` | Retrieve an authorization. |
| `authorizations.list` | `influxdb.api.authorizations.list` | `destructive` | List authorizations in the connected InfluxDB instance. |
| `authorizations.update` | `influxdb.api.authorizations.update` | `destructive` | Update an API token to be active or inactive. |
| `backups.downloadMetadata` | `influxdb.api.backups.downloadMetadata` | `read` | Download snapshot of all metadata in the server. Available on InfluxDB OSS v2. |
| `backups.downloadShard` | `influxdb.api.backups.downloadShard` | `read` | Download snapshot of all TSM data in a shard. Available on InfluxDB OSS v2. |
| `buckets.create` | `influxdb.api.buckets.create` | `write` | Create a bucket in the connected InfluxDB instance. |
| `buckets.delete` | `influxdb.api.buckets.delete` | `destructive` | Delete a bucket in the connected InfluxDB instance. |
| `buckets.get` | `influxdb.api.buckets.get` | `read` | Retrieve a bucket in the connected InfluxDB instance. |
| `buckets.labels.add` | `influxdb.api.buckets.labels.add` | `write` | Add a label to a bucket. |
| `buckets.labels.delete` | `influxdb.api.buckets.labels.delete` | `destructive` | Delete a label from a bucket. |
| `buckets.labels.list` | `influxdb.api.buckets.labels.list` | `read` | List all labels for a bucket. |
| `buckets.list` | `influxdb.api.buckets.list` | `read` | List buckets in the connected InfluxDB instance. |
| `buckets.measurements.create` | `influxdb.api.buckets.measurements.create` | `write` | Create a measurement schema for a bucket. Available on legacy InfluxDB Cloud (TSM). |
| `buckets.measurements.get` | `influxdb.api.buckets.measurements.get` | `read` | Retrieve a measurement schema. Available on legacy InfluxDB Cloud (TSM). |
| `buckets.measurements.list` | `influxdb.api.buckets.measurements.list` | `read` | List measurement schemas of a bucket. Available on legacy InfluxDB Cloud (TSM). |
| `buckets.measurements.update` | `influxdb.api.buckets.measurements.update` | `write` | Update a measurement schema. Available on legacy InfluxDB Cloud (TSM). |
| `buckets.members.add` | `influxdb.api.buckets.members.add` | `write` | Add a member to a bucket. |
| `buckets.members.delete` | `influxdb.api.buckets.members.delete` | `destructive` | Remove a member from a bucket. |
| `buckets.members.list` | `influxdb.api.buckets.members.list` | `read` | List all users with member privileges for a bucket. |
| `buckets.owners.add` | `influxdb.api.buckets.owners.add` | `write` | Add an owner to a bucket. |
| `buckets.owners.delete` | `influxdb.api.buckets.owners.delete` | `destructive` | Remove an owner from a bucket. |
| `buckets.owners.list` | `influxdb.api.buckets.owners.list` | `read` | List all owners of a bucket. |
| `buckets.update` | `influxdb.api.buckets.update` | `write` | Update a bucket in the connected InfluxDB instance. |
| `checks.create` | `influxdb.api.checks.create` | `destructive` | Add new check in the connected InfluxDB instance. |
| `checks.delete` | `influxdb.api.checks.delete` | `destructive` | Delete a check in the connected InfluxDB instance. |
| `checks.get` | `influxdb.api.checks.get` | `read` | Retrieve a check in the connected InfluxDB instance. |
| `checks.getQuery` | `influxdb.api.checks.getQuery` | `read` | Retrieve a check query. |
| `checks.labels.add` | `influxdb.api.checks.labels.add` | `destructive` | Add a label to a check. |
| `checks.labels.delete` | `influxdb.api.checks.labels.delete` | `destructive` | Delete label from a check. |
| `checks.labels.list` | `influxdb.api.checks.labels.list` | `read` | List all labels for a check. |
| `checks.list` | `influxdb.api.checks.list` | `read` | List all checks in the connected InfluxDB instance. |
| `checks.replace` | `influxdb.api.checks.replace` | `destructive` | Update a check in the connected InfluxDB instance. |
| `checks.update` | `influxdb.api.checks.update` | `destructive` | Update a check in the connected InfluxDB instance. |
| `dashboards.cells.create` | `influxdb.api.dashboards.cells.create` | `write` | Create a dashboard cell. |
| `dashboards.cells.delete` | `influxdb.api.dashboards.cells.delete` | `destructive` | Delete a dashboard cell. |
| `dashboards.cells.getView` | `influxdb.api.dashboards.cells.getView` | `read` | Retrieve the view for a cell. |
| `dashboards.cells.replace` | `influxdb.api.dashboards.cells.replace` | `destructive` | Replace cells in a dashboard. |
| `dashboards.cells.update` | `influxdb.api.dashboards.cells.update` | `write` | Update the non-positional information related to a cell. |
| `dashboards.cells.updateView` | `influxdb.api.dashboards.cells.updateView` | `write` | Update the view for a cell. |
| `dashboards.create` | `influxdb.api.dashboards.create` | `write` | Create a dashboard in the connected InfluxDB instance. |
| `dashboards.delete` | `influxdb.api.dashboards.delete` | `destructive` | Delete a dashboard in the connected InfluxDB instance. |
| `dashboards.get` | `influxdb.api.dashboards.get` | `read` | Retrieve a dashboard. |
| `dashboards.labels.add` | `influxdb.api.dashboards.labels.add` | `write` | Add a label to a dashboard. |
| `dashboards.labels.delete` | `influxdb.api.dashboards.labels.delete` | `destructive` | Delete a label from a dashboard. |
| `dashboards.labels.list` | `influxdb.api.dashboards.labels.list` | `read` | List all labels for a dashboard. |
| `dashboards.list` | `influxdb.api.dashboards.list` | `read` | List dashboards in the connected InfluxDB instance. |
| `dashboards.members.add` | `influxdb.api.dashboards.members.add` | `write` | Add a member to a dashboard. |
| `dashboards.members.delete` | `influxdb.api.dashboards.members.delete` | `destructive` | Remove a member from a dashboard. |
| `dashboards.members.list` | `influxdb.api.dashboards.members.list` | `read` | List all dashboard members. |
| `dashboards.owners.add` | `influxdb.api.dashboards.owners.add` | `write` | Add an owner to a dashboard. |
| `dashboards.owners.delete` | `influxdb.api.dashboards.owners.delete` | `destructive` | Remove an owner from a dashboard. |
| `dashboards.owners.list` | `influxdb.api.dashboards.owners.list` | `read` | List all dashboard owners. |
| `dashboards.update` | `influxdb.api.dashboards.update` | `write` | Update a dashboard in the connected InfluxDB instance. |
| `labels.create` | `influxdb.api.labels.create` | `write` | Create a label in the connected InfluxDB instance. |
| `labels.delete` | `influxdb.api.labels.delete` | `destructive` | Delete a label in the connected InfluxDB instance. |
| `labels.get` | `influxdb.api.labels.get` | `read` | Retrieve a label in the connected InfluxDB instance. |
| `labels.list` | `influxdb.api.labels.list` | `read` | List all labels in the connected InfluxDB instance. |
| `labels.update` | `influxdb.api.labels.update` | `write` | Update a label in the connected InfluxDB instance. |
| `notificationEndpoints.create` | `influxdb.api.notificationEndpoints.create` | `destructive` | Add a notification endpoint. |
| `notificationEndpoints.delete` | `influxdb.api.notificationEndpoints.delete` | `destructive` | Delete a notification endpoint. |
| `notificationEndpoints.get` | `influxdb.api.notificationEndpoints.get` | `read` | Retrieve a notification endpoint. |
| `notificationEndpoints.labels.add` | `influxdb.api.notificationEndpoints.labels.add` | `destructive` | Add a label to a notification endpoint. |
| `notificationEndpoints.labels.delete` | `influxdb.api.notificationEndpoints.labels.delete` | `destructive` | Delete a label from a notification endpoint. |
| `notificationEndpoints.labels.list` | `influxdb.api.notificationEndpoints.labels.list` | `read` | List all labels for a notification endpoint. |
| `notificationEndpoints.list` | `influxdb.api.notificationEndpoints.list` | `read` | List all notification endpoints. |
| `notificationEndpoints.replace` | `influxdb.api.notificationEndpoints.replace` | `destructive` | Update a notification endpoint. |
| `notificationEndpoints.update` | `influxdb.api.notificationEndpoints.update` | `destructive` | Update a notification endpoint. |
| `notificationRules.create` | `influxdb.api.notificationRules.create` | `destructive` | Add a notification rule. |
| `notificationRules.delete` | `influxdb.api.notificationRules.delete` | `destructive` | Delete a notification rule. |
| `notificationRules.get` | `influxdb.api.notificationRules.get` | `read` | Retrieve a notification rule. |
| `notificationRules.getQuery` | `influxdb.api.notificationRules.getQuery` | `read` | Retrieve a notification rule query. |
| `notificationRules.labels.add` | `influxdb.api.notificationRules.labels.add` | `destructive` | Add a label to a notification rule. |
| `notificationRules.labels.delete` | `influxdb.api.notificationRules.labels.delete` | `destructive` | Delete label from a notification rule. |
| `notificationRules.labels.list` | `influxdb.api.notificationRules.labels.list` | `read` | List all labels for a notification rule. |
| `notificationRules.list` | `influxdb.api.notificationRules.list` | `read` | List all notification rules. |
| `notificationRules.replace` | `influxdb.api.notificationRules.replace` | `destructive` | Update a notification rule. |
| `notificationRules.update` | `influxdb.api.notificationRules.update` | `destructive` | Update a notification rule. |
| `organizations.create` | `influxdb.api.organizations.create` | `write` | Create an organization. |
| `organizations.delete` | `influxdb.api.organizations.delete` | `destructive` | Delete an organization. |
| `organizations.get` | `influxdb.api.organizations.get` | `read` | Retrieve an organization. |
| `organizations.getLimits` | `influxdb.api.organizations.getLimits` | `read` | Retrieve limits for an organization. Available on legacy InfluxDB Cloud (TSM). |
| `organizations.getUsage` | `influxdb.api.organizations.getUsage` | `read` | Retrieve usage for an organization. Available on legacy InfluxDB Cloud (TSM). |
| `organizations.list` | `influxdb.api.organizations.list` | `read` | List organizations in the connected InfluxDB instance. |
| `organizations.members.add` | `influxdb.api.organizations.members.add` | `write` | Add a member to an organization. |
| `organizations.members.delete` | `influxdb.api.organizations.members.delete` | `destructive` | Remove a member from an organization. |
| `organizations.members.list` | `influxdb.api.organizations.members.list` | `read` | List all members of an organization. |
| `organizations.owners.add` | `influxdb.api.organizations.owners.add` | `write` | Add an owner to an organization. |
| `organizations.owners.delete` | `influxdb.api.organizations.owners.delete` | `destructive` | Remove an owner from an organization. |
| `organizations.owners.list` | `influxdb.api.organizations.owners.list` | `read` | List all owners of an organization. |
| `organizations.secrets.delete` | `influxdb.api.organizations.secrets.delete` | `destructive` | Delete a secret from an organization. |
| `organizations.secrets.list` | `influxdb.api.organizations.secrets.list` | `read` | List all secret keys for an organization. |
| `organizations.secrets.update` | `influxdb.api.organizations.secrets.update` | `destructive` | Update secrets in an organization. |
| `organizations.update` | `influxdb.api.organizations.update` | `write` | Update an organization. |
| `points.deleteMany` | `influxdb.api.points.deleteMany` | `destructive` | Delete data in the connected InfluxDB instance. |
| `points.write` | `influxdb.api.points.write` | `write` | Write data in the connected InfluxDB instance. |
| `profile.get` | `influxdb.api.profile.get` | `read` | Retrieve the currently authenticated user. |
| `query.analyze` | `influxdb.api.query.analyze` | `read` | Analyze a Flux query. |
| `query.getAst` | `influxdb.api.query.getAst` | `read` | Generate a query Abstract Syntax Tree (AST). |
| `query.run` | `influxdb.api.query.run` | `destructive` | Query data in the connected InfluxDB instance. |
| `query.suggestions.get` | `influxdb.api.query.suggestions.get` | `read` | Retrieve a query suggestion for a branching suggestion. |
| `query.suggestions.list` | `influxdb.api.query.suggestions.list` | `read` | List Flux query suggestions. |
| `remotes.create` | `influxdb.api.remotes.create` | `destructive` | Register a new remote connection. Available on InfluxDB OSS v2. |
| `remotes.delete` | `influxdb.api.remotes.delete` | `destructive` | Delete a remote connection. Available on InfluxDB OSS v2. |
| `remotes.get` | `influxdb.api.remotes.get` | `read` | Retrieve a remote connection. Available on InfluxDB OSS v2. |
| `remotes.list` | `influxdb.api.remotes.list` | `read` | List all remote connections. Available on InfluxDB OSS v2. |
| `remotes.update` | `influxdb.api.remotes.update` | `destructive` | Update a remote connection. Available on InfluxDB OSS v2. |
| `replications.create` | `influxdb.api.replications.create` | `destructive` | Register a new replication. Available on InfluxDB OSS v2. |
| `replications.delete` | `influxdb.api.replications.delete` | `destructive` | Delete a replication. Available on InfluxDB OSS v2. |
| `replications.get` | `influxdb.api.replications.get` | `read` | Retrieve a replication. Available on InfluxDB OSS v2. |
| `replications.list` | `influxdb.api.replications.list` | `read` | List all replications. Available on InfluxDB OSS v2. |
| `replications.update` | `influxdb.api.replications.update` | `destructive` | Update a replication. Available on InfluxDB OSS v2. |
| `replications.validate` | `influxdb.api.replications.validate` | `destructive` | Validate a replication. Available on InfluxDB OSS v2. |
| `resources.list` | `influxdb.api.resources.list` | `read` | List all known resources. |
| `restores.restoreBucketMetadata` | `influxdb.api.restores.restoreBucketMetadata` | `destructive` | Create a new bucket pre-seeded with shard info from a backup. Available on InfluxDB OSS v2. |
| `restores.restoreKv` | `influxdb.api.restores.restoreKv` | `destructive` | Overwrite the embedded KV store on the server with a backed-up snapshot. Available on InfluxDB OSS v2. |
| `restores.restoreShard` | `influxdb.api.restores.restoreShard` | `destructive` | Restore a TSM snapshot into a shard. Available on InfluxDB OSS v2. |
| `restores.restoreSql` | `influxdb.api.restores.restoreSql` | `destructive` | Overwrite the embedded SQL store on the server with a backed-up snapshot. Available on InfluxDB OSS v2. |
| `retentionMappings.create` | `influxdb.api.retentionMappings.create` | `write` | Add a database retention policy mapping. |
| `retentionMappings.delete` | `influxdb.api.retentionMappings.delete` | `destructive` | Delete a database retention policy. |
| `retentionMappings.get` | `influxdb.api.retentionMappings.get` | `read` | Retrieve a database retention policy mapping. |
| `retentionMappings.list` | `influxdb.api.retentionMappings.list` | `read` | List database retention policy mappings. |
| `retentionMappings.update` | `influxdb.api.retentionMappings.update` | `write` | Update a database retention policy mapping. |
| `scrapers.create` | `influxdb.api.scrapers.create` | `destructive` | Create a scraper target. Available on InfluxDB OSS v2. |
| `scrapers.delete` | `influxdb.api.scrapers.delete` | `destructive` | Delete a scraper target. Available on InfluxDB OSS v2. |
| `scrapers.get` | `influxdb.api.scrapers.get` | `read` | Retrieve a scraper target. Available on InfluxDB OSS v2. |
| `scrapers.labels.add` | `influxdb.api.scrapers.labels.add` | `destructive` | Add a label to a scraper target. Available on InfluxDB OSS v2. |
| `scrapers.labels.delete` | `influxdb.api.scrapers.labels.delete` | `destructive` | Delete a label from a scraper target. Available on InfluxDB OSS v2. |
| `scrapers.labels.list` | `influxdb.api.scrapers.labels.list` | `read` | List all labels for a scraper target. Available on InfluxDB OSS v2. |
| `scrapers.list` | `influxdb.api.scrapers.list` | `read` | List all scraper targets. Available on InfluxDB OSS v2. |
| `scrapers.members.add` | `influxdb.api.scrapers.members.add` | `destructive` | Add a member to a scraper target. Available on InfluxDB OSS v2. |
| `scrapers.members.delete` | `influxdb.api.scrapers.members.delete` | `destructive` | Remove a member from a scraper target. Available on InfluxDB OSS v2. |
| `scrapers.members.list` | `influxdb.api.scrapers.members.list` | `read` | List all users with member privileges for a scraper target. Available on InfluxDB OSS v2. |
| `scrapers.owners.add` | `influxdb.api.scrapers.owners.add` | `destructive` | Add an owner to a scraper target. Available on InfluxDB OSS v2. |
| `scrapers.owners.delete` | `influxdb.api.scrapers.owners.delete` | `destructive` | Remove an owner from a scraper target. Available on InfluxDB OSS v2. |
| `scrapers.owners.list` | `influxdb.api.scrapers.owners.list` | `read` | List all owners of a scraper target. Available on InfluxDB OSS v2. |
| `scrapers.update` | `influxdb.api.scrapers.update` | `destructive` | Update a scraper target. Available on InfluxDB OSS v2. |
| `server.getConfig` | `influxdb.api.server.getConfig` | `read` | Retrieve runtime configuration. Available on InfluxDB OSS v2. |
| `server.getHealth` | `influxdb.api.server.getHealth` | `read` | Retrieve the health of the instance. Available on InfluxDB OSS v2. |
| `server.getMetrics` | `influxdb.api.server.getMetrics` | `read` | Retrieve workload performance metrics. Available on InfluxDB OSS v2. |
| `server.getReadiness` | `influxdb.api.server.getReadiness` | `read` | Get the readiness of an instance at startup. Available on InfluxDB OSS v2. |
| `server.getSetupStatus` | `influxdb.api.server.getSetupStatus` | `read` | Check if database has default user, org, bucket. |
| `server.listRoutes` | `influxdb.api.server.listRoutes` | `read` | List all top level routes. |
| `server.ping` | `influxdb.api.server.ping` | `read` | Get the status of the instance. |
| `sources.buckets.list` | `influxdb.api.sources.buckets.list` | `read` | Get buckets in a source. Available on InfluxDB OSS v2. |
| `sources.create` | `influxdb.api.sources.create` | `write` | Create a source in the connected InfluxDB instance. Available on InfluxDB OSS v2. |
| `sources.delete` | `influxdb.api.sources.delete` | `destructive` | Delete a source in the connected InfluxDB instance. Available on InfluxDB OSS v2. |
| `sources.get` | `influxdb.api.sources.get` | `read` | Retrieve a source in the connected InfluxDB instance. Available on InfluxDB OSS v2. |
| `sources.getHealth` | `influxdb.api.sources.getHealth` | `read` | Get the health of a source. Available on InfluxDB OSS v2. |
| `sources.list` | `influxdb.api.sources.list` | `read` | List all sources in the connected InfluxDB instance. Available on InfluxDB OSS v2. |
| `sources.update` | `influxdb.api.sources.update` | `write` | Update a Source in the connected InfluxDB instance. Available on InfluxDB OSS v2. |
| `stacks.create` | `influxdb.api.stacks.create` | `write` | Create a stack in the connected InfluxDB instance. |
| `stacks.delete` | `influxdb.api.stacks.delete` | `destructive` | Delete a stack and associated resources. |
| `stacks.get` | `influxdb.api.stacks.get` | `read` | Retrieve a stack in the connected InfluxDB instance. |
| `stacks.list` | `influxdb.api.stacks.list` | `read` | List installed stacks. |
| `stacks.uninstall` | `influxdb.api.stacks.uninstall` | `destructive` | Uninstall a stack in the connected InfluxDB instance. |
| `stacks.update` | `influxdb.api.stacks.update` | `write` | Update a stack in the connected InfluxDB instance. |
| `tasks.create` | `influxdb.api.tasks.create` | `destructive` | Create a task in the connected InfluxDB instance. |
| `tasks.delete` | `influxdb.api.tasks.delete` | `destructive` | Delete a task in the connected InfluxDB instance. |
| `tasks.get` | `influxdb.api.tasks.get` | `read` | Retrieve a task in the connected InfluxDB instance. |
| `tasks.labels.add` | `influxdb.api.tasks.labels.add` | `destructive` | Add a label to a task. |
| `tasks.labels.delete` | `influxdb.api.tasks.labels.delete` | `destructive` | Delete a label from a task. |
| `tasks.labels.list` | `influxdb.api.tasks.labels.list` | `read` | List labels for a task. |
| `tasks.list` | `influxdb.api.tasks.list` | `read` | List tasks in the connected InfluxDB instance. |
| `tasks.logs.list` | `influxdb.api.tasks.logs.list` | `read` | Retrieve all logs for a task. |
| `tasks.runs.cancel` | `influxdb.api.tasks.runs.cancel` | `destructive` | Cancel a running task. |
| `tasks.runs.get` | `influxdb.api.tasks.runs.get` | `read` | Retrieve a run for a task. |
| `tasks.runs.list` | `influxdb.api.tasks.runs.list` | `read` | List runs for a task. |
| `tasks.runs.listLogs` | `influxdb.api.tasks.runs.listLogs` | `read` | Retrieve all logs for a run. |
| `tasks.runs.retry` | `influxdb.api.tasks.runs.retry` | `destructive` | Retry a task run in the connected InfluxDB instance. |
| `tasks.runs.start` | `influxdb.api.tasks.runs.start` | `destructive` | Start a task run, overriding the schedule. |
| `tasks.update` | `influxdb.api.tasks.update` | `destructive` | Update a task in the connected InfluxDB instance. |
| `telegraf.create` | `influxdb.api.telegraf.create` | `write` | Create a Telegraf configuration. |
| `telegraf.delete` | `influxdb.api.telegraf.delete` | `destructive` | Delete a Telegraf configuration. |
| `telegraf.get` | `influxdb.api.telegraf.get` | `read` | Retrieve a Telegraf configuration. |
| `telegraf.labels.add` | `influxdb.api.telegraf.labels.add` | `write` | Add a label to a Telegraf config. |
| `telegraf.labels.delete` | `influxdb.api.telegraf.labels.delete` | `destructive` | Delete a label from a Telegraf config. |
| `telegraf.labels.list` | `influxdb.api.telegraf.labels.list` | `read` | List all labels for a Telegraf config. |
| `telegraf.list` | `influxdb.api.telegraf.list` | `read` | List all Telegraf configurations. |
| `telegraf.listPlugins` | `influxdb.api.telegraf.listPlugins` | `read` | List all Telegraf plugins. |
| `telegraf.members.add` | `influxdb.api.telegraf.members.add` | `write` | Add a member to a Telegraf config. |
| `telegraf.members.delete` | `influxdb.api.telegraf.members.delete` | `destructive` | Remove a member from a Telegraf config. |
| `telegraf.members.list` | `influxdb.api.telegraf.members.list` | `read` | List all users with member privileges for a Telegraf config. |
| `telegraf.owners.add` | `influxdb.api.telegraf.owners.add` | `write` | Add an owner to a Telegraf configuration. |
| `telegraf.owners.delete` | `influxdb.api.telegraf.owners.delete` | `destructive` | Remove an owner from a Telegraf config. |
| `telegraf.owners.list` | `influxdb.api.telegraf.owners.list` | `read` | List all owners of a Telegraf configuration. |
| `telegraf.replace` | `influxdb.api.telegraf.replace` | `write` | Update a Telegraf configuration. |
| `templates.apply` | `influxdb.api.templates.apply` | `destructive` | Apply or dry-run a template. |
| `templates.export` | `influxdb.api.templates.export` | `read` | Export a new template. |
| `users.create` | `influxdb.api.users.create` | `write` | Create a user in the connected InfluxDB instance. |
| `users.delete` | `influxdb.api.users.delete` | `destructive` | Delete a user in the connected InfluxDB instance. |
| `users.get` | `influxdb.api.users.get` | `read` | Retrieve a user in the connected InfluxDB instance. |
| `users.list` | `influxdb.api.users.list` | `read` | List users in the connected InfluxDB instance. |
| `users.resetPassword` | `influxdb.api.users.resetPassword` | `destructive` | Update a password in the connected InfluxDB instance. |
| `users.update` | `influxdb.api.users.update` | `write` | Update a user in the connected InfluxDB instance. |
| `variables.create` | `influxdb.api.variables.create` | `write` | Create a variable in the connected InfluxDB instance. |
| `variables.delete` | `influxdb.api.variables.delete` | `destructive` | Delete a variable in the connected InfluxDB instance. |
| `variables.get` | `influxdb.api.variables.get` | `read` | Retrieve a variable in the connected InfluxDB instance. |
| `variables.labels.add` | `influxdb.api.variables.labels.add` | `write` | Add a label to a variable. |
| `variables.labels.delete` | `influxdb.api.variables.labels.delete` | `destructive` | Delete a label from a variable. |
| `variables.labels.list` | `influxdb.api.variables.labels.list` | `read` | List all labels for a variable. |
| `variables.list` | `influxdb.api.variables.list` | `read` | List all variables in the connected InfluxDB instance. |
| `variables.replace` | `influxdb.api.variables.replace` | `write` | Replace a variable in the connected InfluxDB instance. |
| `variables.update` | `influxdb.api.variables.update` | `write` | Update a variable in the connected InfluxDB instance. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/influxdb

## License

Apache-2.0

# @corsair-dev/axiom

Query and ingest event data, and manage Axiom datasets, monitors, notifiers, dashboards, views, labels, tokens, users, and roles.

## Install

```bash
pnpm add @corsair-dev/axiom
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `annotations.create` | `axiom.api.annotations.create` | `write` | Creates an annotation on one or more existing datasets. |
| `annotations.delete` | `axiom.api.annotations.delete` | `destructive` | Deletes an annotation by its ID. |
| `annotations.get` | `axiom.api.annotations.get` | `read` | Retrieves an annotation by its ID. |
| `annotations.list` | `axiom.api.annotations.list` | `read` | Lists annotations in the organization. |
| `annotations.update` | `axiom.api.annotations.update` | `write` | Updates an annotation. |
| `dashboards.charts.update` | `axiom.api.dashboards.charts.update` | `write` | Applies a JSON merge patch to one chart of a dashboard. |
| `dashboards.create` | `axiom.api.dashboards.create` | `write` | Create dashboard (POST /v2/dashboards). |
| `dashboards.delete` | `axiom.api.dashboards.delete` | `destructive` | Delete dashboard (DELETE /v2/dashboards/uid/{uid}). |
| `dashboards.get` | `axiom.api.dashboards.get` | `read` | Get dashboard (GET /v2/dashboards/uid/{uid}). |
| `dashboards.list` | `axiom.api.dashboards.list` | `read` | List dashboards (GET /v2/dashboards). |
| `dashboards.update` | `axiom.api.dashboards.update` | `write` | Replaces a dashboard with the given document. A document read with dashboards.get also carries createdAt, updatedAt, version and overrides; leave those out, and send overwrite: true unless you have the exact version. |
| `datasets.create` | `axiom.api.datasets.create` | `write` | Create dataset (POST /v2/datasets). |
| `datasets.delete` | `axiom.api.datasets.delete` | `destructive` | Delete dataset (DELETE /v2/datasets/{dataset_id}). |
| `datasets.fields.delete` | `axiom.api.datasets.fields.delete` | `destructive` | Delete a field from a dataset. |
| `datasets.fields.deleteMany` | `axiom.api.datasets.fields.deleteMany` | `destructive` | Delete fields from a dataset. |
| `datasets.fields.get` | `axiom.api.datasets.fields.get` | `read` | Retrieves a field in the schema of a dataset by its name. |
| `datasets.fields.list` | `axiom.api.datasets.fields.list` | `read` | Lists the fields in the schema of a dataset with their type, unit, description, and hidden setting. |
| `datasets.fields.update` | `axiom.api.datasets.fields.update` | `write` | Updates the `unit`, `description`, and `hidden` settings of a field. |
| `datasets.get` | `axiom.api.datasets.get` | `read` | Get dataset by ID (GET /v2/datasets/{dataset_id}). |
| `datasets.ingest` | `axiom.api.datasets.ingest` | `destructive` | Ingests a JSON array of events into a dataset on the organization's edge deployment. Ingested events cannot be removed one by one. |
| `datasets.list` | `axiom.api.datasets.list` | `read` | Lists the datasets in the organization. |
| `datasets.mapFields.create` | `axiom.api.datasets.mapFields.create` | `write` | Configures a field as a map field. |
| `datasets.mapFields.delete` | `axiom.api.datasets.mapFields.delete` | `destructive` | Removes a field from the map fields of a dataset. |
| `datasets.mapFields.list` | `axiom.api.datasets.mapFields.list` | `read` | Lists the names of the fields configured as map fields in a dataset. |
| `datasets.mapFields.replace` | `axiom.api.datasets.mapFields.replace` | `write` | Replaces the list of map fields in a dataset. |
| `datasets.trim` | `axiom.api.datasets.trim` | `destructive` | Queues a job that deletes data older than `maxDuration` from a dataset and returns the job ID. |
| `datasets.update` | `axiom.api.datasets.update` | `write` | Update dataset (PUT /v2/datasets/{dataset_id}). |
| `datasets.vacuum` | `axiom.api.datasets.vacuum` | `destructive` | Queues a job that rebuilds the field schema of a dataset from its stored events, removing fields that no longer occur in any event. |
| `groups.create` | `axiom.api.groups.create` | `write` | Create group (POST /v2/rbac/groups). |
| `groups.delete` | `axiom.api.groups.delete` | `destructive` | Delete group (DELETE /v2/rbac/groups/{id}). |
| `groups.get` | `axiom.api.groups.get` | `read` | Get group by ID (GET /v2/rbac/groups/{id}). |
| `groups.list` | `axiom.api.groups.list` | `read` | List all groups (GET /v2/rbac/groups). |
| `groups.update` | `axiom.api.groups.update` | `write` | Update group (PUT /v2/rbac/groups/{id}). |
| `labels.assignments.list` | `axiom.api.labels.assignments.list` | `read` | Lists the labels assigned to the given resource targets. |
| `labels.assignments.replace` | `axiom.api.labels.assignments.replace` | `write` | Replaces the labels assigned to a resource target. |
| `labels.create` | `axiom.api.labels.create` | `write` | Create a label (POST /v2/labels). |
| `labels.delete` | `axiom.api.labels.delete` | `destructive` | Delete a label (DELETE /v2/labels/{id}). |
| `labels.get` | `axiom.api.labels.get` | `read` | Get a label (GET /v2/labels/{id}). |
| `labels.list` | `axiom.api.labels.list` | `read` | List labels (GET /v2/labels). |
| `labels.update` | `axiom.api.labels.update` | `write` | Update a label (PUT /v2/labels/{id}). |
| `metrics.list` | `axiom.api.metrics.list` | `read` | Lists the metric names in a metrics dataset between `start` and `end`. |
| `metrics.listTags` | `axiom.api.metrics.listTags` | `read` | Lists the tag names used by a metric in a metrics dataset between `start` and `end`. |
| `metrics.listTagValues` | `axiom.api.metrics.listTagValues` | `read` | Lists the values of a tag on one metric in a metrics dataset between `start` and `end`. |
| `metrics.search` | `axiom.api.metrics.search` | `read` | Finds the metrics in a metrics dataset that carry a tag with the given `value` between `start` and `end`. |
| `metricTags.list` | `axiom.api.metricTags.list` | `read` | Lists the tag names that occur in a metrics dataset between `start` and `end`. |
| `metricTags.listValues` | `axiom.api.metricTags.listValues` | `read` | Lists the values of a tag across all metrics in a metrics dataset between `start` and `end`. |
| `monitors.create` | `axiom.api.monitors.create` | `destructive` | Creates a monitor (POST /v2/monitors). |
| `monitors.delete` | `axiom.api.monitors.delete` | `destructive` | Permanently deletes a monitor and removes its label assignments. |
| `monitors.get` | `axiom.api.monitors.get` | `read` | Retrieves a monitor by ID. |
| `monitors.history.list` | `axiom.api.monitors.history.list` | `read` | Lists the notifications sent for the monitor between `startTime` and `endTime`. |
| `monitors.list` | `axiom.api.monitors.list` | `read` | Lists monitors in the organization, sorted by name. |
| `monitors.update` | `axiom.api.monitors.update` | `destructive` | Replaces a monitor's configuration with the request body, so omitted fields reset to their defaults. |
| `notifiers.create` | `axiom.api.notifiers.create` | `write` | Creates a notifier (POST /v2/notifiers). |
| `notifiers.delete` | `axiom.api.notifiers.delete` | `destructive` | Permanently deletes a notifier and removes its label assignments. |
| `notifiers.get` | `axiom.api.notifiers.get` | `read` | Retrieves a notifier by ID. |
| `notifiers.list` | `axiom.api.notifiers.list` | `read` | Lists all notifiers in the organization, sorted by name. |
| `notifiers.update` | `axiom.api.notifiers.update` | `write` | Replaces a notifier's name, channel `properties`, and `disabledUntil` with the request body, so omitted fields are cleared. |
| `orgs.create` | `axiom.api.orgs.create` | `write` | Creates an organization on the Personal plan with the authenticated user as its owner. Needs a personal access token. |
| `orgs.get` | `axiom.api.orgs.get` | `read` | Retrieves an organization the authenticated user is a member of, including its plan and license limits. Needs a personal access token; API tokens get 403. |
| `orgs.list` | `axiom.api.orgs.list` | `read` | Lists the organizations the authenticated user is a member of. Needs a personal access token; API tokens get 403. |
| `orgs.update` | `axiom.api.orgs.update` | `write` | Renames an organization and returns the updated organization. Needs a personal access token. |
| `query.runApl` | `axiom.api.query.runApl` | `read` | Runs an APL query on the organization's edge deployment and returns the result in Axiom's tabular format. |
| `query.runMpl` | `axiom.api.query.runMpl` | `read` | Runs an MPL query against metrics datasets on the organization's edge deployment. |
| `roles.create` | `axiom.api.roles.create` | `write` | Create role (POST /v2/rbac/roles). |
| `roles.delete` | `axiom.api.roles.delete` | `destructive` | Delete role (DELETE /v2/rbac/roles/{id}). |
| `roles.get` | `axiom.api.roles.get` | `read` | Get role by ID (GET /v2/rbac/roles/{id}). |
| `roles.list` | `axiom.api.roles.list` | `read` | List all roles (GET /v2/rbac/roles). |
| `roles.update` | `axiom.api.roles.update` | `write` | Update role (PUT /v2/rbac/roles/{id}). |
| `starredQueries.create` | `axiom.api.starredQueries.create` | `write` | Saves an APL query for the authenticated user. |
| `starredQueries.delete` | `axiom.api.starredQueries.delete` | `destructive` | Deletes a saved query by its ID. |
| `starredQueries.get` | `axiom.api.starredQueries.get` | `read` | Retrieves a saved query by its ID. |
| `starredQueries.list` | `axiom.api.starredQueries.list` | `read` | Lists saved APL queries on datasets you can read, sorted by name. |
| `starredQueries.update` | `axiom.api.starredQueries.update` | `write` | Replaces the `name`, `dataset`, `query`, and `metadata` of a saved query. |
| `tokens.create` | `axiom.api.tokens.create` | `destructive` | Creates an API token and returns its secret `token` value, which you can't retrieve again. |
| `tokens.delete` | `axiom.api.tokens.delete` | `destructive` | Permanently deletes an API token so it can no longer authenticate requests. |
| `tokens.get` | `axiom.api.tokens.get` | `read` | Retrieves an active API token by ID. |
| `tokens.list` | `axiom.api.tokens.list` | `read` | Lists the organization's active API tokens. |
| `tokens.regenerate` | `axiom.api.tokens.regenerate` | `destructive` | Creates a new API token with the existing token's capabilities, or with those in `newToken`, and returns its secret value. |
| `users.create` | `axiom.api.users.create` | `destructive` | Adds a user to the organization with the given role and sends them an invite email. |
| `users.delete` | `axiom.api.users.delete` | `destructive` | Removes a user from the organization without deleting their Axiom account. |
| `users.get` | `axiom.api.users.get` | `read` | Retrieves a member of the organization by user ID, including their role. |
| `users.getCurrent` | `axiom.api.users.getCurrent` | `read` | Retrieves the user who owns the personal access token (PAT) used to authenticate. Needs a PAT; API tokens get 403. |
| `users.list` | `axiom.api.users.list` | `read` | Lists all members of the organization, including each member's role. |
| `users.updateCurrent` | `axiom.api.users.updateCurrent` | `write` | Updates the name of the user who owns the personal access token (PAT) used to authenticate. Needs a PAT; API tokens get 403. |
| `users.updateRole` | `axiom.api.users.updateRole` | `write` | Changes the role of a member of the organization and returns the updated user. |
| `views.create` | `axiom.api.views.create` | `write` | Creates a view, a named APL query that you can query like a dataset. |
| `views.delete` | `axiom.api.views.delete` | `destructive` | Deletes a view by its name. |
| `views.get` | `axiom.api.views.get` | `read` | Retrieves a view by its name. |
| `views.list` | `axiom.api.views.list` | `read` | Lists the views in the organization, including views shared with it by other organizations. |
| `views.update` | `axiom.api.views.update` | `write` | Replaces the `aplQuery` and `description` of a view, identified by its name. |
| `virtualFields.create` | `axiom.api.virtualFields.create` | `write` | Creates a virtual field on a dataset. |
| `virtualFields.delete` | `axiom.api.virtualFields.delete` | `destructive` | Deletes a virtual field by its ID. |
| `virtualFields.get` | `axiom.api.virtualFields.get` | `read` | Retrieves a virtual field by its ID. |
| `virtualFields.list` | `axiom.api.virtualFields.list` | `read` | Lists the virtual fields of a dataset, ordered by creation time. |
| `virtualFields.update` | `axiom.api.virtualFields.update` | `write` | Replaces all fields of a virtual field. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/axiom

## License

Apache-2.0

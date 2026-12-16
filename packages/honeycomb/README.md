# @corsair-dev/honeycomb

Manage Honeycomb datasets, queries, triggers, boards, SLOs, and team environments.

## Install

```bash
pnpm add @corsair-dev/honeycomb
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `apiKeys.create` | `honeycomb.api.apiKeys.create` | `destructive` | Create an API Key (POST /2/teams/{teamSlug}/api-keys). |
| `apiKeys.delete` | `honeycomb.api.apiKeys.delete` | `destructive` | Delete an API Key (DELETE /2/teams/{teamSlug}/api-keys/{ID}). |
| `apiKeys.get` | `honeycomb.api.apiKeys.get` | `read` | Get an API Key (GET /2/teams/{teamSlug}/api-keys/{ID}). |
| `apiKeys.list` | `honeycomb.api.apiKeys.list` | `read` | List all API Keys (GET /2/teams/{teamSlug}/api-keys). |
| `apiKeys.update` | `honeycomb.api.apiKeys.update` | `destructive` | Update an API Key (PATCH /2/teams/{teamSlug}/api-keys/{ID}). |
| `auth.get` | `honeycomb.api.auth.get` | `read` | List Authorizations (GET /1/auth). |
| `auth.getManagement` | `honeycomb.api.auth.getManagement` | `read` | List Authorizations V2. |
| `boards.create` | `honeycomb.api.boards.create` | `write` | Create a Board (POST /1/boards). |
| `boards.delete` | `honeycomb.api.boards.delete` | `destructive` | Delete a Board (DELETE /1/boards/{boardId}). |
| `boards.get` | `honeycomb.api.boards.get` | `read` | Get a Board (GET /1/boards/{boardId}). |
| `boards.list` | `honeycomb.api.boards.list` | `read` | List All Boards (GET /1/boards). |
| `boards.replace` | `honeycomb.api.boards.replace` | `write` | Update a Board (PUT /1/boards/{boardId}). |
| `boards.views.create` | `honeycomb.api.boards.views.create` | `write` | Create a Board View (POST /1/boards/{boardId}/views). |
| `boards.views.delete` | `honeycomb.api.boards.views.delete` | `destructive` | Delete a Board View (DELETE /1/boards/{boardId}/views/{viewId}). |
| `boards.views.get` | `honeycomb.api.boards.views.get` | `read` | Get a Board View (GET /1/boards/{boardId}/views/{viewId}). |
| `boards.views.list` | `honeycomb.api.boards.views.list` | `read` | List Board Views (GET /1/boards/{boardId}/views). |
| `boards.views.replace` | `honeycomb.api.boards.views.replace` | `write` | Update a Board View (PUT /1/boards/{boardId}/views/{viewId}). |
| `burnAlerts.create` | `honeycomb.api.burnAlerts.create` | `write` | Create a Burn Alert (POST /1/burn_alerts/{datasetSlug}). |
| `burnAlerts.delete` | `honeycomb.api.burnAlerts.delete` | `destructive` | Delete a Burn Alert (DELETE /1/burn_alerts/{datasetSlug}/{burnAlertId}). |
| `burnAlerts.get` | `honeycomb.api.burnAlerts.get` | `read` | Get a Burn Alert (GET /1/burn_alerts/{datasetSlug}/{burnAlertId}). |
| `burnAlerts.list` | `honeycomb.api.burnAlerts.list` | `read` | List All Burn Alerts for an SLO. |
| `burnAlerts.replace` | `honeycomb.api.burnAlerts.replace` | `write` | Update a Burn Alert (PUT /1/burn_alerts/{datasetSlug}/{burnAlertId}). |
| `columns.create` | `honeycomb.api.columns.create` | `write` | Create a Column (POST /1/columns/{datasetSlug}). |
| `columns.delete` | `honeycomb.api.columns.delete` | `destructive` | Delete a Column (DELETE /1/columns/{datasetSlug}/{columnId}). |
| `columns.get` | `honeycomb.api.columns.get` | `read` | Get a Column (GET /1/columns/{datasetSlug}/{columnId}). |
| `columns.list` | `honeycomb.api.columns.list` | `read` | List all Columns (GET /1/columns/{datasetSlug}). |
| `columns.replace` | `honeycomb.api.columns.replace` | `write` | Update a Column (PUT /1/columns/{datasetSlug}/{columnId}). |
| `datasetDefinitions.list` | `honeycomb.api.datasetDefinitions.list` | `read` | Get all Dataset Definitions. |
| `datasetDefinitions.update` | `honeycomb.api.datasetDefinitions.update` | `write` | Set or Update Dataset Definitions. |
| `datasets.create` | `honeycomb.api.datasets.create` | `write` | Create a Dataset (POST /1/datasets). |
| `datasets.delete` | `honeycomb.api.datasets.delete` | `destructive` | Delete a Dataset (DELETE /1/datasets/{datasetSlug}). |
| `datasets.get` | `honeycomb.api.datasets.get` | `read` | Get a Dataset (GET /1/datasets/{datasetSlug}). |
| `datasets.list` | `honeycomb.api.datasets.list` | `read` | List All Datasets (GET /1/datasets). |
| `datasets.replace` | `honeycomb.api.datasets.replace` | `write` | Update a Dataset (PUT /1/datasets/{datasetSlug}). |
| `derivedColumns.create` | `honeycomb.api.derivedColumns.create` | `write` | Create a Calculated Field. |
| `derivedColumns.delete` | `honeycomb.api.derivedColumns.delete` | `destructive` | Delete a Calculated Field. |
| `derivedColumns.get` | `honeycomb.api.derivedColumns.get` | `read` | Get a Calculated Field. |
| `derivedColumns.list` | `honeycomb.api.derivedColumns.list` | `read` | List all Calculated Fields. |
| `derivedColumns.replace` | `honeycomb.api.derivedColumns.replace` | `write` | Update a Calculated Field. |
| `environments.create` | `honeycomb.api.environments.create` | `write` | Create an Environment. |
| `environments.datasets.get` | `honeycomb.api.environments.datasets.get` | `read` | Get a Dataset (GET /2/teams/{teamSlug}/environments/{environmentID}/datasets/{ID}). |
| `environments.datasets.list` | `honeycomb.api.environments.datasets.list` | `read` | List all Datasets in an Environment. |
| `environments.datasets.update` | `honeycomb.api.environments.datasets.update` | `write` | Update a Dataset (PATCH /2/teams/{teamSlug}/environments/{environmentID}/datasets/{ID}). |
| `environments.delete` | `honeycomb.api.environments.delete` | `destructive` | Delete an Environment. |
| `environments.get` | `honeycomb.api.environments.get` | `read` | Get an Environment (GET /2/teams/{teamSlug}/environments/{ID}). |
| `environments.list` | `honeycomb.api.environments.list` | `read` | List all Environments. |
| `environments.update` | `honeycomb.api.environments.update` | `write` | Update an Environment. |
| `events.create` | `honeycomb.api.events.create` | `destructive` | Create an Event (POST /1/events/{datasetSlug}). |
| `events.createMany` | `honeycomb.api.events.createMany` | `destructive` | Create Events (POST /1/batch/{datasetSlug}). |
| `groups.create` | `honeycomb.api.groups.create` | `write` | Create a Group (POST /2/teams/{teamSlug}/groups). |
| `groups.delete` | `honeycomb.api.groups.delete` | `destructive` | Delete a Group (DELETE /2/teams/{teamSlug}/groups/{ID}). |
| `groups.get` | `honeycomb.api.groups.get` | `read` | Get a Group (GET /2/teams/{teamSlug}/groups/{ID}). |
| `groups.list` | `honeycomb.api.groups.list` | `read` | List all Groups (GET /2/teams/{teamSlug}/groups). |
| `groups.relationshipsDatasets.create` | `honeycomb.api.groups.relationshipsDatasets.create` | `write` | Grant a Group access to datasets. |
| `groups.relationshipsDatasets.deleteMany` | `honeycomb.api.groups.relationshipsDatasets.deleteMany` | `destructive` | Revoke a Group's access to datasets. |
| `groups.relationshipsDatasets.list` | `honeycomb.api.groups.relationshipsDatasets.list` | `read` | List a Group's dataset access. |
| `groups.relationshipsEnvironments.create` | `honeycomb.api.groups.relationshipsEnvironments.create` | `write` | Grant a Group access to Environments. |
| `groups.relationshipsEnvironments.deleteMany` | `honeycomb.api.groups.relationshipsEnvironments.deleteMany` | `destructive` | Revoke a Group's access to Environments. |
| `groups.relationshipsEnvironments.list` | `honeycomb.api.groups.relationshipsEnvironments.list` | `read` | List a Group's Environment access. |
| `groups.relationshipsMembers.create` | `honeycomb.api.groups.relationshipsMembers.create` | `write` | Add members to a Group. |
| `groups.relationshipsMembers.deleteMany` | `honeycomb.api.groups.relationshipsMembers.deleteMany` | `destructive` | Remove members from a Group. |
| `groups.relationshipsMembers.list` | `honeycomb.api.groups.relationshipsMembers.list` | `read` | List a Group's members. |
| `groups.relationshipsMembers.update` | `honeycomb.api.groups.relationshipsMembers.update` | `write` | Replace a Group's members. |
| `groups.update` | `honeycomb.api.groups.update` | `write` | Update a Group (PATCH /2/teams/{teamSlug}/groups/{ID}). |
| `maps.dependenciesRequests.create` | `honeycomb.api.maps.dependenciesRequests.create` | `write` | Create a Map Dependency Request. |
| `maps.dependenciesRequests.get` | `honeycomb.api.maps.dependenciesRequests.get` | `read` | Get Map Dependencies. |
| `markers.create` | `honeycomb.api.markers.create` | `write` | Create a Marker (POST /1/markers/{datasetSlug}). |
| `markers.delete` | `honeycomb.api.markers.delete` | `destructive` | Delete a Marker (DELETE /1/markers/{datasetSlug}/{markerId}). |
| `markers.list` | `honeycomb.api.markers.list` | `read` | List All Markers (GET /1/markers/{datasetSlug}). |
| `markers.replace` | `honeycomb.api.markers.replace` | `write` | Update a Marker (PUT /1/markers/{datasetSlug}/{markerId}). |
| `markerSettings.create` | `honeycomb.api.markerSettings.create` | `write` | Create a Marker Setting. |
| `markerSettings.delete` | `honeycomb.api.markerSettings.delete` | `destructive` | Delete a Marker Setting. |
| `markerSettings.get` | `honeycomb.api.markerSettings.get` | `read` | Get a Marker Setting. |
| `markerSettings.replace` | `honeycomb.api.markerSettings.replace` | `write` | Update a Marker Setting. |
| `queries.create` | `honeycomb.api.queries.create` | `write` | Create a Query (POST /1/queries/{datasetSlug}). |
| `queries.get` | `honeycomb.api.queries.get` | `read` | Get a Query (GET /1/queries/{datasetSlug}/{queryId}). |
| `queryAnnotations.create` | `honeycomb.api.queryAnnotations.create` | `write` | Create a Query Annotation. |
| `queryAnnotations.delete` | `honeycomb.api.queryAnnotations.delete` | `destructive` | Delete a Query Annotation. |
| `queryAnnotations.get` | `honeycomb.api.queryAnnotations.get` | `read` | Get a Query Annotation. |
| `queryAnnotations.list` | `honeycomb.api.queryAnnotations.list` | `read` | List Query Annotations. |
| `queryAnnotations.replace` | `honeycomb.api.queryAnnotations.replace` | `write` | Update a Query Annotation. |
| `queryResults.create` | `honeycomb.api.queryResults.create` | `read` | Create a Query Result. |
| `queryResults.get` | `honeycomb.api.queryResults.get` | `read` | Get Query Result (GET /1/query_results/{datasetSlug}/{queryResultId}). |
| `recipients.create` | `honeycomb.api.recipients.create` | `destructive` | Create a Recipient (POST /1/recipients). |
| `recipients.delete` | `honeycomb.api.recipients.delete` | `destructive` | Delete a Recipient (DELETE /1/recipients/{recipientId}). |
| `recipients.get` | `honeycomb.api.recipients.get` | `read` | Get a single Recipient. |
| `recipients.list` | `honeycomb.api.recipients.list` | `read` | List all Recipients (GET /1/recipients). |
| `recipients.replace` | `honeycomb.api.recipients.replace` | `destructive` | Update a Recipient (PUT /1/recipients/{recipientId}). |
| `recipients.triggers.get` | `honeycomb.api.recipients.triggers.get` | `read` | Get Triggers Associated with a Recipient. |
| `reporting.slosHistorical.create` | `honeycomb.api.reporting.slosHistorical.create` | `read` | Get SLO History (POST /1/reporting/slos/historical). |
| `signals.get` | `honeycomb.api.signals.get` | `read` | Get a Signal (GET /1/signals/{signalId}). |
| `signals.historicalAnomalies.list` | `honeycomb.api.signals.historicalAnomalies.list` | `read` | List Historical Anomalies. |
| `signals.list` | `honeycomb.api.signals.list` | `read` | List All Signals (GET /1/signals). |
| `signals.recipientAssignments.create` | `honeycomb.api.signals.recipientAssignments.create` | `write` | Assign Recipients in Bulk. |
| `signals.replace` | `honeycomb.api.signals.replace` | `write` | Update a Signal (PUT /1/signals/{signalId}). |
| `slos.counts.get` | `honeycomb.api.slos.counts.get` | `read` | Get SLO Realtime Counts. |
| `slos.countsHistory.get` | `honeycomb.api.slos.countsHistory.get` | `read` | Get SLO Hourly Counts History. |
| `slos.create` | `honeycomb.api.slos.create` | `write` | Create an SLO (POST /1/slos/{datasetSlug}). |
| `slos.delete` | `honeycomb.api.slos.delete` | `destructive` | Delete an SLO (DELETE /1/slos/{datasetSlug}/{sloId}). |
| `slos.get` | `honeycomb.api.slos.get` | `read` | Get an SLO (GET /1/slos/{datasetSlug}/{sloId}). |
| `slos.list` | `honeycomb.api.slos.list` | `read` | Get all SLOs (GET /1/slos/{datasetSlug}). |
| `slos.replace` | `honeycomb.api.slos.replace` | `write` | Update an SLO (PUT /1/slos/{datasetSlug}/{sloId}). |
| `slos.resets.create` | `honeycomb.api.slos.resets.create` | `destructive` | Reset an SLO's Budget. |
| `slos.resets.list` | `honeycomb.api.slos.resets.list` | `read` | List SLO Budget Resets. |
| `triggers.create` | `honeycomb.api.triggers.create` | `write` | Create a Trigger (POST /1/triggers/{datasetSlug}). |
| `triggers.delete` | `honeycomb.api.triggers.delete` | `destructive` | Delete a Trigger (DELETE /1/triggers/{datasetSlug}/{triggerId}). |
| `triggers.get` | `honeycomb.api.triggers.get` | `read` | Get a Trigger (GET /1/triggers/{datasetSlug}/{triggerId}). |
| `triggers.list` | `honeycomb.api.triggers.list` | `read` | List All Triggers (GET /1/triggers/{datasetSlug}). |
| `triggers.replace` | `honeycomb.api.triggers.replace` | `write` | Update a Trigger (PUT /1/triggers/{datasetSlug}/{triggerId}). |
| `users.list` | `honeycomb.api.users.list` | `read` | List all Users (GET /2/teams/{teamSlug}/users). |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/honeycomb

## License

Apache-2.0

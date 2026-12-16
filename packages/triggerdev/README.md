# @corsair-dev/triggerdev

Manage Trigger.dev runs, tasks, deployments, schedules, queues, and webhooks (87 operations).

## Install

```bash
pnpm add @corsair-dev/triggerdev
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `batches.getBatch` | `triggerdev.api.batches.getBatch` | `read` | Retrieve a batch in Trigger.dev. |
| `batches.getBatchResults` | `triggerdev.api.batches.getBatchResults` | `read` | Retrieve batch results. |
| `bulkActions.abortBulkAction` | `triggerdev.api.bulkActions.abortBulkAction` | `write` | Abort bulk action in Trigger.dev. |
| `bulkActions.createBulkAction` | `triggerdev.api.bulkActions.createBulkAction` | `write` | Create bulk action in Trigger.dev. |
| `bulkActions.getBulkAction` | `triggerdev.api.bulkActions.getBulkAction` | `read` | Retrieve bulk action. |
| `bulkActions.listBulkActions` | `triggerdev.api.bulkActions.listBulkActions` | `read` | List bulk actions in Trigger.dev. |
| `concurrencyLimits.getConcurrencyLimit` | `triggerdev.api.concurrencyLimits.getConcurrencyLimit` | `read` | Retrieve concurrency limit. |
| `concurrencyLimits.listConcurrencyLimits` | `triggerdev.api.concurrencyLimits.listConcurrencyLimits` | `read` | List concurrency limits. |
| `concurrencyLimits.overrideConcurrencyLimit` | `triggerdev.api.concurrencyLimits.overrideConcurrencyLimit` | `write` | Override concurrency limit. |
| `concurrencyLimits.pauseConcurrencyLimit` | `triggerdev.api.concurrencyLimits.pauseConcurrencyLimit` | `write` | Pause or resume a concurrency limit. |
| `concurrencyLimits.resetConcurrencyLimit` | `triggerdev.api.concurrencyLimits.resetConcurrencyLimit` | `write` | Reset concurrency limit. |
| `dashboards.create` | `triggerdev.api.dashboards.create` | `write` | Create a dashboard in Trigger.dev. |
| `dashboards.delete` | `triggerdev.api.dashboards.delete` | `destructive` | Delete a dashboard in Trigger.dev. |
| `dashboards.get` | `triggerdev.api.dashboards.get` | `read` | Retrieve a dashboard. |
| `dashboards.list` | `triggerdev.api.dashboards.list` | `read` | List dashboards in Trigger.dev. |
| `dashboards.replace` | `triggerdev.api.dashboards.replace` | `write` | Replace a dashboard's widgets. |
| `dashboards.update` | `triggerdev.api.dashboards.update` | `write` | Update a dashboard in Trigger.dev. |
| `dashboardWidgets.add` | `triggerdev.api.dashboardWidgets.add` | `write` | Add a dashboard widget. |
| `dashboardWidgets.delete` | `triggerdev.api.dashboardWidgets.delete` | `destructive` | Delete a dashboard widget. |
| `dashboardWidgets.update` | `triggerdev.api.dashboardWidgets.update` | `write` | Update a dashboard widget. |
| `deployments.clearSkewThreshold` | `triggerdev.api.deployments.clearSkewThreshold` | `destructive` | Clear skew protection threshold. |
| `deployments.get` | `triggerdev.api.deployments.get` | `read` | Get deployment in Trigger.dev. |
| `deployments.getLatest` | `triggerdev.api.deployments.getLatest` | `read` | Get latest deployment. |
| `deployments.getSkewThreshold` | `triggerdev.api.deployments.getSkewThreshold` | `read` | Get skew protection threshold. |
| `deployments.list` | `triggerdev.api.deployments.list` | `read` | List deployments in Trigger.dev. |
| `deployments.promote` | `triggerdev.api.deployments.promote` | `destructive` | Promote deployment in Trigger.dev. |
| `deployments.setSkewThreshold` | `triggerdev.api.deployments.setSkewThreshold` | `write` | Set skew protection threshold. |
| `envVars.create` | `triggerdev.api.envVars.create` | `destructive` | Create environment variable. |
| `envVars.delete` | `triggerdev.api.envVars.delete` | `destructive` | Delete environment variable. |
| `envVars.get` | `triggerdev.api.envVars.get` | `destructive` | Retrieve environment variable. |
| `envVars.import` | `triggerdev.api.envVars.import` | `destructive` | Upload environment variables. |
| `envVars.list` | `triggerdev.api.envVars.list` | `destructive` | List environment variables. |
| `envVars.update` | `triggerdev.api.envVars.update` | `destructive` | Update environment variable. |
| `errors.get` | `triggerdev.api.errors.get` | `read` | Retrieve an error in Trigger.dev. |
| `errors.ignore` | `triggerdev.api.errors.ignore` | `write` | Ignore an error in Trigger.dev. |
| `errors.list` | `triggerdev.api.errors.list` | `read` | List errors in Trigger.dev. |
| `errors.resolve` | `triggerdev.api.errors.resolve` | `write` | Resolve an error in Trigger.dev. |
| `errors.unresolve` | `triggerdev.api.errors.unresolve` | `write` | Unresolve an error in Trigger.dev. |
| `queries.execute` | `triggerdev.api.queries.execute` | `read` | Execute a TRQL query. |
| `queries.getSchema` | `triggerdev.api.queries.getSchema` | `read` | Get query schema in Trigger.dev. |
| `queues.get` | `triggerdev.api.queues.get` | `read` | Retrieve a queue in Trigger.dev. |
| `queues.list` | `triggerdev.api.queues.list` | `read` | List all queues in Trigger.dev. |
| `queues.overrideConcurrency` | `triggerdev.api.queues.overrideConcurrency` | `write` | Override queue concurrency limit. |
| `queues.pause` | `triggerdev.api.queues.pause` | `write` | Pause or resume a queue. |
| `queues.resetConcurrency` | `triggerdev.api.queues.resetConcurrency` | `write` | Reset queue concurrency limit. |
| `runs.addTags` | `triggerdev.api.runs.addTags` | `write` | Add tags to a run in Trigger.dev. |
| `runs.cancel` | `triggerdev.api.runs.cancel` | `write` | Cancel a run in Trigger.dev. |
| `runs.get` | `triggerdev.api.runs.get` | `read` | Retrieve a run in Trigger.dev. |
| `runs.getEvents` | `triggerdev.api.runs.getEvents` | `read` | Retrieve run events in Trigger.dev. |
| `runs.getResult` | `triggerdev.api.runs.getResult` | `read` | Retrieve run result in Trigger.dev. |
| `runs.getTrace` | `triggerdev.api.runs.getTrace` | `read` | Retrieve run trace in Trigger.dev. |
| `runs.list` | `triggerdev.api.runs.list` | `read` | List runs in Trigger.dev. |
| `runs.listByProject` | `triggerdev.api.runs.listByProject` | `read` | List project runs in Trigger.dev. |
| `runs.replay` | `triggerdev.api.runs.replay` | `destructive` | Replay a run in Trigger.dev. |
| `runs.reschedule` | `triggerdev.api.runs.reschedule` | `destructive` | Rescheduled a delayed run. |
| `runs.updateMetadata` | `triggerdev.api.runs.updateMetadata` | `write` | Update run metadata in Trigger.dev. |
| `schedules.activate` | `triggerdev.api.schedules.activate` | `destructive` | Activate Schedule in Trigger.dev. |
| `schedules.create` | `triggerdev.api.schedules.create` | `destructive` | Create a schedule in Trigger.dev. |
| `schedules.deactivate` | `triggerdev.api.schedules.deactivate` | `write` | Deactivate Schedule. |
| `schedules.delete` | `triggerdev.api.schedules.delete` | `destructive` | Delete Schedule in Trigger.dev. |
| `schedules.get` | `triggerdev.api.schedules.get` | `read` | Retrieve Schedule in Trigger.dev. |
| `schedules.list` | `triggerdev.api.schedules.list` | `read` | List all schedules in Trigger.dev. |
| `schedules.listTimezones` | `triggerdev.api.schedules.listTimezones` | `read` | Get all supported timezones. |
| `schedules.update` | `triggerdev.api.schedules.update` | `destructive` | Update Schedule in Trigger.dev. |
| `sessions.close` | `triggerdev.api.sessions.close` | `write` | Close a session in Trigger.dev. |
| `sessions.create` | `triggerdev.api.sessions.create` | `destructive` | Create a session in Trigger.dev. |
| `sessions.get` | `triggerdev.api.sessions.get` | `read` | Retrieve a session in Trigger.dev. |
| `sessions.list` | `triggerdev.api.sessions.list` | `read` | List sessions in Trigger.dev. |
| `sessions.update` | `triggerdev.api.sessions.update` | `write` | Update a session in Trigger.dev. |
| `tasks.trigger` | `triggerdev.api.tasks.trigger` | `destructive` | Trigger a task in Trigger.dev. |
| `tasks.triggerBatch` | `triggerdev.api.tasks.triggerBatch` | `destructive` | Batch trigger tasks in Trigger.dev. |
| `tasks.triggerBatchForTask` | `triggerdev.api.tasks.triggerBatchForTask` | `destructive` | Batch trigger a specific task. |
| `waitpoints.complete` | `triggerdev.api.waitpoints.complete` | `destructive` | Complete a waitpoint token. |
| `waitpoints.create` | `triggerdev.api.waitpoints.create` | `write` | Create a waitpoint token. |
| `waitpoints.get` | `triggerdev.api.waitpoints.get` | `destructive` | Retrieve a waitpoint token. |
| `waitpoints.list` | `triggerdev.api.waitpoints.list` | `destructive` | List waitpoint tokens. |
| `webhookDeliveries.get` | `triggerdev.api.webhookDeliveries.get` | `read` | Retrieve a webhook delivery. |
| `webhookDeliveries.list` | `triggerdev.api.webhookDeliveries.list` | `read` | List webhook deliveries. |
| `webhookDeliveries.replay` | `triggerdev.api.webhookDeliveries.replay` | `destructive` | Replay a webhook delivery. |
| `webhookEndpoints.disable` | `triggerdev.api.webhookEndpoints.disable` | `write` | Disable a webhook endpoint. |
| `webhookEndpoints.enable` | `triggerdev.api.webhookEndpoints.enable` | `destructive` | Enable a webhook endpoint. |
| `webhookEndpoints.get` | `triggerdev.api.webhookEndpoints.get` | `read` | Retrieve a webhook endpoint. |
| `webhookEndpoints.list` | `triggerdev.api.webhookEndpoints.list` | `read` | List webhook endpoints. |
| `webhookEndpoints.rotateSecret` | `triggerdev.api.webhookEndpoints.rotateSecret` | `destructive` | Generate a webhook signing secret. |
| `webhookEndpoints.setSecret` | `triggerdev.api.webhookEndpoints.setSecret` | `destructive` | Set a webhook signing secret. |
| `webhookWaiters.cancel` | `triggerdev.api.webhookWaiters.cancel` | `write` | Cancel a webhook waiter. |
| `webhookWaiters.create` | `triggerdev.api.webhookWaiters.create` | `write` | Create a webhook waiter. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 5 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/triggerdev

## License

Apache-2.0

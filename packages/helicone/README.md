# @corsair-dev/helicone

Inspect Helicone requests, responses, sessions and usage. Manage prompts, datasets, evaluators and feedback.

## Install

```bash
pnpm add @corsair-dev/helicone
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `analytics.download` | `helicone.api.analytics.download` | `read` | Create a CSV download link for a read-only analytics query. |
| `analytics.getSaved` | `helicone.api.analytics.getSaved` | `read` | Get one saved query by its ID. |
| `analytics.listSaved` | `helicone.api.analytics.listSaved` | `read` | List the organization’s saved analytics queries. |
| `analytics.query` | `helicone.api.analytics.query` | `read` | Run a read-only SELECT against the organization’s analytics tables. |
| `analytics.schema` | `helicone.api.analytics.schema` | `read` | List tables and columns available to this Helicone organization. |
| `credits.getBalance` | `helicone.api.credits.getBalance` | `read` | Check the organization’s remaining credit balance. |
| `credits.getDiscounts` | `helicone.api.credits.getDiscounts` | `read` | Look up the organization’s discounts. |
| `credits.getSpendBreakdown` | `helicone.api.credits.getSpendBreakdown` | `read` | Break down spending for the selected period. |
| `credits.getTotalSpend` | `helicone.api.credits.getTotalSpend` | `read` | Get total spending for the selected period. |
| `credits.listInvoices` | `helicone.api.credits.listInvoices` | `read` | List invoices for the organization. |
| `credits.listTokenUsagePayments` | `helicone.api.credits.listTokenUsagePayments` | `read` | List charges for token usage. |
| `customer.getUsage` | `helicone.api.customer.getUsage` | `read` | Get usage for the selected customer. |
| `customer.list` | `helicone.api.customer.list` | `read` | List customers with recorded activity. |
| `dashboard.getScoresOverTime` | `helicone.api.dashboard.getScoresOverTime` | `read` | Track evaluation scores by time interval. |
| `datasets.add` | `helicone.api.datasets.add` | `write` | Create a dataset for comparing requests. |
| `datasets.countDatasetRows` | `helicone.api.datasets.countDatasetRows` | `read` | Count matching rows in the dataset. |
| `datasets.delete` | `helicone.api.datasets.delete` | `destructive` | Delete a dataset and its saved rows. |
| `datasets.mutateDataset` | `helicone.api.datasets.mutateDataset` | `destructive` | Change the membership of an existing dataset. |
| `datasets.query` | `helicone.api.datasets.query` | `read` | Find datasets available to this organization. |
| `datasets.queryRows` | `helicone.api.datasets.queryRows` | `read` | Find matching rows in the selected dataset. |
| `datasets.updateRequest` | `helicone.api.datasets.updateRequest` | `write` | Edit a request saved in a dataset. |
| `evals.add` | `helicone.api.evals.add` | `write` | Record an evaluation result. |
| `evals.getScores` | `helicone.api.evals.getScores` | `read` | List scores for the selected evaluations. |
| `evals.query` | `helicone.api.evals.query` | `read` | Search recorded evaluations. |
| `evals.queryScoreDistributions` | `helicone.api.evals.queryScoreDistributions` | `read` | Compare how often each evaluation score occurs. |
| `evaluator.create` | `helicone.api.evaluator.create` | `write` | Create a reusable evaluator for scoring requests. |
| `evaluator.createOnlineEvaluator` | `helicone.api.evaluator.createOnlineEvaluator` | `destructive` | Set up automatic evaluation of matching live requests. |
| `evaluator.delete` | `helicone.api.evaluator.delete` | `destructive` | Delete an evaluator and stop using it for new scores. |
| `evaluator.deleteOnlineEvaluator` | `helicone.api.evaluator.deleteOnlineEvaluator` | `destructive` | Stop evaluating live requests with this configuration. |
| `evaluator.get` | `helicone.api.evaluator.get` | `read` | Look up an evaluator by its ID. |
| `evaluator.getOnlineEvaluators` | `helicone.api.evaluator.getOnlineEvaluators` | `read` | List evaluators configured to score live requests. |
| `evaluator.getStats` | `helicone.api.evaluator.getStats` | `read` | Get scoring statistics for this evaluator. |
| `evaluator.search` | `helicone.api.evaluator.search` | `read` | Find evaluators matching the selected criteria. |
| `evaluator.testLastMileEvaluator` | `helicone.api.evaluator.testLastMileEvaluator` | `destructive` | Run a test with the selected LastMile evaluator. |
| `evaluator.testLlmEvaluator` | `helicone.api.evaluator.testLlmEvaluator` | `destructive` | Run a test evaluation using a language model. This can incur inference costs. |
| `evaluator.update` | `helicone.api.evaluator.update` | `destructive` | Change an evaluator that may be scoring live traffic. |
| `metrics.getActiveUsers` | `helicone.api.metrics.getActiveUsers` | `read` | Get active users for the selected requests. |
| `metrics.getAverageLatency` | `helicone.api.metrics.getAverageLatency` | `read` | Get average latency for the selected requests. |
| `metrics.getAverageTimeToFirstToken` | `helicone.api.metrics.getAverageTimeToFirstToken` | `read` | Get average time to first token for the selected requests. |
| `metrics.getAverageTokensPerRequest` | `helicone.api.metrics.getAverageTokensPerRequest` | `read` | Get average tokens per request for the selected requests. |
| `metrics.getCostOverTime` | `helicone.api.metrics.getCostOverTime` | `read` | Track cost by time interval. |
| `metrics.getCountry` | `helicone.api.metrics.getCountry` | `read` | Get country metrics for the selected requests. |
| `metrics.getErrorOverTime` | `helicone.api.metrics.getErrorOverTime` | `read` | Track errors by time interval. |
| `metrics.getLatencyOverTime` | `helicone.api.metrics.getLatencyOverTime` | `read` | Track latency by time interval. |
| `metrics.getModels` | `helicone.api.metrics.getModels` | `read` | Get model metrics for the selected requests. |
| `metrics.getQuantiles` | `helicone.api.metrics.getQuantiles` | `read` | Get quantiles for the selected requests. |
| `metrics.getRequestCount` | `helicone.api.metrics.getRequestCount` | `read` | Get request count for the selected requests. |
| `metrics.getRequestOverTime` | `helicone.api.metrics.getRequestOverTime` | `read` | Track requests by time interval. |
| `metrics.getRequestStatusOverTime` | `helicone.api.metrics.getRequestStatusOverTime` | `read` | Track request status by time interval. |
| `metrics.getThreatsOverTime` | `helicone.api.metrics.getThreatsOverTime` | `read` | Track threats by time interval. |
| `metrics.getTimeToFirstToken` | `helicone.api.metrics.getTimeToFirstToken` | `read` | Track time to first token by time interval. |
| `metrics.getTokensOverTime` | `helicone.api.metrics.getTokensOverTime` | `read` | Track tokens by time interval. |
| `metrics.getTotalCost` | `helicone.api.metrics.getTotalCost` | `read` | Get total cost for the selected requests. |
| `metrics.getTotalRequests` | `helicone.api.metrics.getTotalRequests` | `read` | Get total requests for the selected requests. |
| `metrics.getTotalThreats` | `helicone.api.metrics.getTotalThreats` | `read` | Get total threats for the selected requests. |
| `metrics.getUsersOverTime` | `helicone.api.metrics.getUsersOverTime` | `read` | Track users by time interval. |
| `models.getMultimodalModels` | `helicone.api.models.getMultimodalModels` | `read` | List models that support multimodal input. |
| `models.list` | `helicone.api.models.list` | `read` | List models available to this organization. |
| `prompt.compile` | `helicone.api.prompt.compile` | `read` | Render a prompt version with the supplied inputs. |
| `prompt.create` | `helicone.api.prompt.create` | `write` | Save a new prompt for reuse. |
| `prompt.createSubversion` | `helicone.api.prompt.createSubversion` | `write` | Save a revision of an existing prompt version. |
| `prompt.delete` | `helicone.api.prompt.delete` | `destructive` | Delete a saved prompt. |
| `prompt.deleteVersion` | `helicone.api.prompt.deleteVersion` | `destructive` | Delete one version of a saved prompt. |
| `prompt.editPromptVersionLabel` | `helicone.api.prompt.editPromptVersionLabel` | `write` | Change the label for an existing prompt version. |
| `prompt.editPromptVersionTemplate` | `helicone.api.prompt.editPromptVersionTemplate` | `write` | Edit the template of a saved prompt version. |
| `prompt.get` | `helicone.api.prompt.get` | `read` | Read one saved prompt by ID. |
| `prompt.getInputs` | `helicone.api.prompt.getInputs` | `read` | List the inputs expected by the saved prompt. |
| `prompt.getTemplates` | `helicone.api.prompt.getTemplates` | `read` | Read the templates stored on a prompt version. |
| `prompt.getVersion` | `helicone.api.prompt.getVersion` | `read` | Read a specific prompt version. |
| `prompt.getVersions` | `helicone.api.prompt.getVersions` | `read` | List versions of a saved prompt. |
| `prompt.hasPrompts` | `helicone.api.prompt.hasPrompts` | `read` | Check whether the organization has any prompts. |
| `prompt.list` | `helicone.api.prompt.list` | `read` | List saved prompts for this organization. |
| `prompt.promotePromptVersionToProduction` | `helicone.api.prompt.promotePromptVersionToProduction` | `destructive` | Replace the prompt currently served in production with this version. |
| `prompt.updateUserDefinedId` | `helicone.api.prompt.updateUserDefinedId` | `destructive` | Rename the prompt identifier applications use to look up this prompt. |
| `promptVersions.createPrompt` | `helicone.api.promptVersions.createPrompt` | `write` | Create a versioned prompt with its initial content. |
| `promptVersions.deletePrompt` | `helicone.api.promptVersions.deletePrompt` | `destructive` | Delete the prompt and its saved versions. |
| `promptVersions.deleteVersion` | `helicone.api.promptVersions.deleteVersion` | `destructive` | Delete one saved version of a prompt. |
| `promptVersions.getBody` | `helicone.api.promptVersions.getBody` | `read` | Get the full prompt body (messages, tools, etc.) for a specific prompt version. |
| `promptVersions.getCount` | `helicone.api.promptVersions.getCount` | `read` | Count versioned prompts matching the supplied filters. |
| `promptVersions.getEnvironments` | `helicone.api.promptVersions.getEnvironments` | `read` | List environments that can serve prompt versions. |
| `promptVersions.getEnvironmentVersion` | `helicone.api.promptVersions.getEnvironmentVersion` | `read` | Look up the version served in the selected environment. |
| `promptVersions.getInputs` | `helicone.api.promptVersions.getInputs` | `read` | List input variables for this prompt. |
| `promptVersions.getProductionVersion` | `helicone.api.promptVersions.getProductionVersion` | `read` | Look up the version served in production. |
| `promptVersions.getPrompt` | `helicone.api.promptVersions.getPrompt` | `read` | Read the versioned prompt identified by its ID. |
| `promptVersions.getTags` | `helicone.api.promptVersions.getTags` | `read` | List available prompt tags. |
| `promptVersions.getTotalVersions` | `helicone.api.promptVersions.getTotalVersions` | `read` | Count the saved versions of this prompt. |
| `promptVersions.getVersion` | `helicone.api.promptVersions.getVersion` | `read` | Get a specific version of a prompt. |
| `promptVersions.getVersions` | `helicone.api.promptVersions.getVersions` | `read` | List the saved versions of this prompt. |
| `promptVersions.list` | `helicone.api.promptVersions.list` | `read` | Find versioned prompts by name and tags. |
| `promptVersions.removeEnvironmentFromVersion` | `helicone.api.promptVersions.removeEnvironmentFromVersion` | `destructive` | Stop serving this prompt version in the selected environment. |
| `promptVersions.rename` | `helicone.api.promptVersions.rename` | `write` | Change the display name of a versioned prompt. |
| `promptVersions.setVersionEnvironment` | `helicone.api.promptVersions.setVersionEnvironment` | `destructive` | Deploy this version to the selected environment, replacing the version served there. |
| `promptVersions.updatePrompt` | `helicone.api.promptVersions.updatePrompt` | `write` | Save a prompt version without making it live. Use setVersionEnvironment to deploy it. |
| `promptVersions.updateTags` | `helicone.api.promptVersions.updateTags` | `destructive` | Replace the tags on this prompt with the supplied set. |
| `property.getHistory` | `helicone.api.property.getHistory` | `read` | Track custom property values over time. |
| `property.getTopCosts` | `helicone.api.property.getTopCosts` | `read` | Rank property values by request cost. |
| `property.getTopRequests` | `helicone.api.property.getTopRequests` | `read` | Rank property values by request volume. |
| `property.hideProperty` | `helicone.api.property.hideProperty` | `write` | Hide a property from the list without deleting its recorded values. |
| `property.list` | `helicone.api.property.list` | `read` | List visible request properties. |
| `property.listHidden` | `helicone.api.property.listHidden` | `read` | List properties hidden from the dashboard. |
| `property.restoreProperty` | `helicone.api.property.restoreProperty` | `write` | Make a hidden property visible again. |
| `property.searchProperties` | `helicone.api.property.searchProperties` | `read` | Find matching request properties. |
| `requests.count` | `helicone.api.requests.count` | `read` | Count requests matching the supplied filters. |
| `requests.get` | `helicone.api.requests.get` | `read` | Read a request and its recorded response by ID. |
| `requests.getByIds` | `helicone.api.requests.getByIds` | `read` | Retrieve several recorded requests by ID. |
| `requests.getInputs` | `helicone.api.requests.getInputs` | `read` | Get the saved prompt inputs for a request, if present. |
| `requests.query` | `helicone.api.requests.query` | `read` | Find requests matching the specified filters. |
| `requests.queryAnalytics` | `helicone.api.requests.queryAnalytics` | `read` | Search historical request data in the analytics store. |
| `requests.setFeedback` | `helicone.api.requests.setFeedback` | `write` | Record user feedback for an individual request. |
| `requests.setProperty` | `helicone.api.requests.setProperty` | `write` | Set a custom property on a recorded request. |
| `requests.setScore` | `helicone.api.requests.setScore` | `write` | Attach evaluation scores to a request. |
| `sessions.count` | `helicone.api.sessions.count` | `read` | Count matching sessions. |
| `sessions.getMetrics` | `helicone.api.sessions.getMetrics` | `read` | Summarize usage for the selected sessions. |
| `sessions.getNames` | `helicone.api.sessions.getNames` | `read` | List the session names in this organization. |
| `sessions.getTag` | `helicone.api.sessions.getTag` | `read` | Look up a session tag, returning null for an untagged session. |
| `sessions.list` | `helicone.api.sessions.list` | `read` | List sessions matching the supplied filters. |
| `sessions.setFeedback` | `helicone.api.sessions.setFeedback` | `write` | Record feedback for the selected session. |
| `sessions.setTag` | `helicone.api.sessions.setTag` | `write` | Assign a tag to the session. |
| `trace.log` | `helicone.api.trace.log` | `write` | Record a trace for later inspection. |
| `trace.logCustom` | `helicone.api.trace.logCustom` | `write` | Record a custom trace with its request and response. |
| `trace.logPython` | `helicone.api.trace.logPython` | `write` | Record a trace captured by the Python client. |
| `trace.logTyped` | `helicone.api.trace.logTyped` | `write` | Record a typed trace. A successful write returns no content. |
| `users.getMetrics` | `helicone.api.users.getMetrics` | `read` | Get usage metrics for selected users. |
| `users.getOverview` | `helicone.api.users.getOverview` | `read` | Summarize activity across matching users. |
| `users.list` | `helicone.api.users.list` | `read` | List users whose requests Helicone has recorded. |
| `webhooks.create` | `helicone.api.webhooks.create` | `destructive` | Register a destination for outgoing event notifications. |
| `webhooks.delete` | `helicone.api.webhooks.delete` | `destructive` | Remove a webhook and stop future deliveries to it. |
| `webhooks.list` | `helicone.api.webhooks.list` | `read` | List the organization’s webhook destinations. |
| `webhooks.test` | `helicone.api.webhooks.test` | `destructive` | Send a test event to the configured webhook destination. |

## Auth

API key from Helicone organization settings.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/helicone

## License

Apache-2.0

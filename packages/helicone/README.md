# @corsair-dev/helicone

Inspect Helicone requests, responses, sessions and usage. Manage prompts, datasets, evaluators and feedback.

## Install

```bash
pnpm add @corsair-dev/helicone
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `credits.getBalance` | `helicone.api.credits.getBalance` | `read` | Get Credits Balance |
| `credits.getDiscounts` | `helicone.api.credits.getDiscounts` | `read` | Get Discounts |
| `credits.getSpendBreakdown` | `helicone.api.credits.getSpendBreakdown` | `read` | Get Spend Breakdown |
| `credits.getTotalSpend` | `helicone.api.credits.getTotalSpend` | `read` | Get Total Spend |
| `credits.listInvoices` | `helicone.api.credits.listInvoices` | `read` | List Invoices |
| `credits.listTokenUsagePayments` | `helicone.api.credits.listTokenUsagePayments` | `read` | List Token Usage Payments |
| `customer.getCustomers` | `helicone.api.customer.getCustomers` | `read` | Get Customers |
| `customer.getUsage` | `helicone.api.customer.getUsage` | `read` | Get Customer Usage |
| `dashboard.getScoresOverTime` | `helicone.api.dashboard.getScoresOverTime` | `read` | Get Scores Over Time |
| `datasets.add` | `helicone.api.datasets.add` | `write` | Add Helicone Dataset |
| `datasets.countDatasetRows` | `helicone.api.datasets.countDatasetRows` | `read` | Count Helicone Dataset Rows |
| `datasets.delete` | `helicone.api.datasets.delete` | `destructive` | Delete Helicone Dataset |
| `datasets.mutateDataset` | `helicone.api.datasets.mutateDataset` | `destructive` | Mutate Helicone Dataset |
| `datasets.query` | `helicone.api.datasets.query` | `read` | Query Helicone Dataset |
| `datasets.queryRows` | `helicone.api.datasets.queryRows` | `read` | Query Helicone Dataset Rows |
| `datasets.updateRequest` | `helicone.api.datasets.updateRequest` | `write` | Update Helicone Dataset Request |
| `evals.add` | `helicone.api.evals.add` | `write` | Add Eval |
| `evals.getScores` | `helicone.api.evals.getScores` | `read` | Get Eval Scores |
| `evals.query` | `helicone.api.evals.query` | `read` | Query Evals |
| `evals.queryScoreDistributions` | `helicone.api.evals.queryScoreDistributions` | `read` | Query Score Distributions |
| `evaluator.create` | `helicone.api.evaluator.create` | `write` | Create Evaluator |
| `evaluator.createOnlineEvaluator` | `helicone.api.evaluator.createOnlineEvaluator` | `destructive` | Create Online Evaluator |
| `evaluator.delete` | `helicone.api.evaluator.delete` | `destructive` | Delete Evaluator |
| `evaluator.deleteOnlineEvaluator` | `helicone.api.evaluator.deleteOnlineEvaluator` | `destructive` | Delete Online Evaluator |
| `evaluator.getOnlineEvaluators` | `helicone.api.evaluator.getOnlineEvaluators` | `read` | Get Online Evaluators |
| `evaluator.getStats` | `helicone.api.evaluator.getStats` | `read` | Get Evaluator Stats |
| `evaluator.list` | `helicone.api.evaluator.list` | `read` | Get Evaluator |
| `evaluator.queryEvaluators` | `helicone.api.evaluator.queryEvaluators` | `read` | Query Evaluators |
| `evaluator.testLastMileEvaluator` | `helicone.api.evaluator.testLastMileEvaluator` | `destructive` | Test Last Mile Evaluator |
| `evaluator.testLlmEvaluator` | `helicone.api.evaluator.testLlmEvaluator` | `destructive` | Test LLMEvaluator |
| `evaluator.update` | `helicone.api.evaluator.update` | `write` | Update Evaluator |
| `metrics.getActiveUsers` | `helicone.api.metrics.getActiveUsers` | `read` | Get Active Users |
| `metrics.getAverageLatency` | `helicone.api.metrics.getAverageLatency` | `read` | Get Average Latency |
| `metrics.getAverageTimeToFirstToken` | `helicone.api.metrics.getAverageTimeToFirstToken` | `read` | Get Average Time To First Token |
| `metrics.getAverageTokensPerRequest` | `helicone.api.metrics.getAverageTokensPerRequest` | `read` | Get Average Tokens Per Request |
| `metrics.getCostOverTime` | `helicone.api.metrics.getCostOverTime` | `read` | Get Cost Over Time |
| `metrics.getCountry` | `helicone.api.metrics.getCountry` | `read` | Get Country Metrics |
| `metrics.getErrorOverTime` | `helicone.api.metrics.getErrorOverTime` | `read` | Get Errors Over Time |
| `metrics.getLatencyOverTime` | `helicone.api.metrics.getLatencyOverTime` | `read` | Get Latency Over Time |
| `metrics.getModels` | `helicone.api.metrics.getModels` | `read` | Get Model Metrics |
| `metrics.getQuantiles` | `helicone.api.metrics.getQuantiles` | `read` | Get Quantiles |
| `metrics.getRequestCount` | `helicone.api.metrics.getRequestCount` | `read` | Get Request Count |
| `metrics.getRequestOverTime` | `helicone.api.metrics.getRequestOverTime` | `read` | Get Requests Over Time |
| `metrics.getRequestStatusOverTime` | `helicone.api.metrics.getRequestStatusOverTime` | `read` | Get Request Status Over Time |
| `metrics.getThreatsOverTime` | `helicone.api.metrics.getThreatsOverTime` | `read` | Get Threats Over Time |
| `metrics.getTimeToFirstToken` | `helicone.api.metrics.getTimeToFirstToken` | `read` | Get Time To First Token Over Time |
| `metrics.getTokensOverTime` | `helicone.api.metrics.getTokensOverTime` | `read` | Get Tokens Over Time |
| `metrics.getTotalCost` | `helicone.api.metrics.getTotalCost` | `read` | Get Total Cost |
| `metrics.getTotalRequests` | `helicone.api.metrics.getTotalRequests` | `read` | Get Total Requests |
| `metrics.getTotalThreats` | `helicone.api.metrics.getTotalThreats` | `read` | Get Total Threats |
| `metrics.getUsersOverTime` | `helicone.api.metrics.getUsersOverTime` | `read` | Get Users Over Time |
| `models.getMultimodalModels` | `helicone.api.models.getMultimodalModels` | `read` | Get Multimodal Models |
| `models.list` | `helicone.api.models.list` | `read` | Get Models |
| `prompt.compile` | `helicone.api.prompt.compile` | `read` | Get Prompt Versions Compiled |
| `prompt.create` | `helicone.api.prompt.create` | `write` | Create Prompt |
| `prompt.createSubversion` | `helicone.api.prompt.createSubversion` | `write` | Create Subversion |
| `prompt.delete` | `helicone.api.prompt.delete` | `destructive` | Delete Prompt |
| `prompt.deleteVersion` | `helicone.api.prompt.deleteVersion` | `destructive` | Delete Prompt Version |
| `prompt.editPromptVersionLabel` | `helicone.api.prompt.editPromptVersionLabel` | `write` | Edit Prompt Version Label |
| `prompt.editPromptVersionTemplate` | `helicone.api.prompt.editPromptVersionTemplate` | `write` | Edit Prompt Version Template |
| `prompt.getInputs` | `helicone.api.prompt.getInputs` | `read` | Get Inputs |
| `prompt.getPrompts` | `helicone.api.prompt.getPrompts` | `read` | Get Prompts |
| `prompt.getTemplates` | `helicone.api.prompt.getTemplates` | `read` | Get Prompt Version Templates |
| `prompt.getVersion` | `helicone.api.prompt.getVersion` | `read` | Get Prompt Version |
| `prompt.getVersions` | `helicone.api.prompt.getVersions` | `read` | Get Prompt Versions |
| `prompt.hasPrompts` | `helicone.api.prompt.hasPrompts` | `read` | Has Prompts |
| `prompt.list` | `helicone.api.prompt.list` | `read` | Get Prompt |
| `prompt.promotePromptVersionToProduction` | `helicone.api.prompt.promotePromptVersionToProduction` | `destructive` | Promote Prompt Version To Production |
| `prompt.updateUserDefinedId` | `helicone.api.prompt.updateUserDefinedId` | `write` | Update Prompt User Defined Id |
| `promptVersions.createPrompt` | `helicone.api.promptVersions.createPrompt` | `write` | Create Prompt2025 |
| `promptVersions.deletePrompt` | `helicone.api.promptVersions.deletePrompt` | `destructive` | Delete Prompt2025 |
| `promptVersions.deleteVersion` | `helicone.api.promptVersions.deleteVersion` | `destructive` | Delete Prompt2025Version |
| `promptVersions.getBody` | `helicone.api.promptVersions.getBody` | `read` | Get Prompt2025Version Body |
| `promptVersions.getCount` | `helicone.api.promptVersions.getCount` | `read` | Get Prompt2025Count |
| `promptVersions.getEnvironments` | `helicone.api.promptVersions.getEnvironments` | `read` | Get Prompt2025Environments |
| `promptVersions.getEnvironmentVersion` | `helicone.api.promptVersions.getEnvironmentVersion` | `read` | Get Prompt2025Environment Version |
| `promptVersions.getInputs` | `helicone.api.promptVersions.getInputs` | `read` | Get Prompt2025Inputs |
| `promptVersions.getProductionVersion` | `helicone.api.promptVersions.getProductionVersion` | `read` | Get Prompt2025Production Version |
| `promptVersions.getPrompt` | `helicone.api.promptVersions.getPrompt` | `read` | Get Prompt2025 |
| `promptVersions.getTags` | `helicone.api.promptVersions.getTags` | `read` | Get Prompt2025Tags |
| `promptVersions.getTotalVersions` | `helicone.api.promptVersions.getTotalVersions` | `read` | Get Prompt2025Total Versions |
| `promptVersions.getVersion` | `helicone.api.promptVersions.getVersion` | `read` | Get Prompt2025Version |
| `promptVersions.getVersions` | `helicone.api.promptVersions.getVersions` | `read` | Get Prompt2025Versions |
| `promptVersions.list` | `helicone.api.promptVersions.list` | `read` | Get Prompts2025 |
| `promptVersions.removeEnvironmentFromVersion` | `helicone.api.promptVersions.removeEnvironmentFromVersion` | `destructive` | Remove Environment From Version |
| `promptVersions.rename` | `helicone.api.promptVersions.rename` | `write` | Rename Prompt2025 |
| `promptVersions.setVersionEnvironment` | `helicone.api.promptVersions.setVersionEnvironment` | `destructive` | Set Prompt Version Environment |
| `promptVersions.updatePrompt` | `helicone.api.promptVersions.updatePrompt` | `write` | Update Prompt2025 |
| `promptVersions.updateTags` | `helicone.api.promptVersions.updateTags` | `write` | Update Prompt2025Tags |
| `property.getHistory` | `helicone.api.property.getHistory` | `read` | Get Properties Over Time |
| `property.getTopCosts` | `helicone.api.property.getTopCosts` | `read` | Get Top Costs |
| `property.getTopRequests` | `helicone.api.property.getTopRequests` | `read` | Get Top Requests |
| `property.hideProperty` | `helicone.api.property.hideProperty` | `write` | Hide Property |
| `property.list` | `helicone.api.property.list` | `read` | Get Properties |
| `property.listHidden` | `helicone.api.property.listHidden` | `read` | Get Hidden Properties |
| `property.restoreProperty` | `helicone.api.property.restoreProperty` | `destructive` | Restore Property |
| `property.searchProperties` | `helicone.api.property.searchProperties` | `read` | Search Properties |
| `requests.count` | `helicone.api.requests.count` | `read` | Get Request Count |
| `requests.get` | `helicone.api.requests.get` | `read` | Get Request By Id |
| `requests.getByIds` | `helicone.api.requests.getByIds` | `read` | Get Requests By Ids |
| `requests.getInputs` | `helicone.api.requests.getInputs` | `read` | Get Request Inputs |
| `requests.query` | `helicone.api.requests.query` | `read` | Get Requests |
| `requests.queryAnalytics` | `helicone.api.requests.queryAnalytics` | `read` | Get Requests Clickhouse |
| `requests.setFeedback` | `helicone.api.requests.setFeedback` | `write` | Feedback Request |
| `requests.setProperty` | `helicone.api.requests.setProperty` | `write` | Put Property |
| `requests.setScore` | `helicone.api.requests.setScore` | `write` | Add Scores |
| `sessions.count` | `helicone.api.sessions.count` | `read` | Get Sessions Count |
| `sessions.getMetrics` | `helicone.api.sessions.getMetrics` | `read` | Get Metrics |
| `sessions.getNames` | `helicone.api.sessions.getNames` | `read` | Get Names |
| `sessions.getTag` | `helicone.api.sessions.getTag` | `read` | Get Session Tag |
| `sessions.list` | `helicone.api.sessions.list` | `read` | Get Sessions |
| `sessions.setFeedback` | `helicone.api.sessions.setFeedback` | `write` | Update Session Feedback |
| `sessions.setTag` | `helicone.api.sessions.setTag` | `write` | Update Session Tag |
| `trace.log` | `helicone.api.trace.log` | `write` | Log Trace |
| `trace.logCustom` | `helicone.api.trace.logCustom` | `write` | Log Custom Trace |
| `trace.logPython` | `helicone.api.trace.logPython` | `write` | Log Python Trace |
| `trace.logTyped` | `helicone.api.trace.logTyped` | `write` | Log Custom Trace Typed |
| `users.getMetrics` | `helicone.api.users.getMetrics` | `read` | Get User Metrics |
| `users.getOverview` | `helicone.api.users.getOverview` | `read` | Get User Metrics Overview |
| `users.list` | `helicone.api.users.list` | `read` | Get Users |
| `webhooks.create` | `helicone.api.webhooks.create` | `destructive` | New Webhook |
| `webhooks.delete` | `helicone.api.webhooks.delete` | `destructive` | Delete Webhook |
| `webhooks.list` | `helicone.api.webhooks.list` | `read` | Get Webhooks |
| `webhooks.testWebhook` | `helicone.api.webhooks.testWebhook` | `destructive` | Test Webhook |

## Auth

API key from Helicone organization settings.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/helicone

## License

Apache-2.0

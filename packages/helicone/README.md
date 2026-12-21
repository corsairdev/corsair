# @corsair-dev/helicone

Read Helicone usage, latency, costs and session metrics. Add ratings and scores to requests.

## Install

```bash
pnpm add @corsair-dev/helicone
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `metrics.activeUsers` | `helicone.api.metrics.activeUsers` | `read` | Get Active Users |
| `metrics.averageLatency` | `helicone.api.metrics.averageLatency` | `read` | Get Average Latency |
| `metrics.averageTimeToFirstToken` | `helicone.api.metrics.averageTimeToFirstToken` | `read` | Get Average Time To First Token |
| `metrics.averageTokensPerRequest` | `helicone.api.metrics.averageTokensPerRequest` | `read` | Get Average Tokens Per Request |
| `metrics.costOverTime` | `helicone.api.metrics.costOverTime` | `read` | Get Cost Over Time |
| `metrics.country` | `helicone.api.metrics.country` | `read` | Get Country Metrics |
| `metrics.errorOverTime` | `helicone.api.metrics.errorOverTime` | `read` | Get Errors Over Time |
| `metrics.latencyOverTime` | `helicone.api.metrics.latencyOverTime` | `read` | Get Latency Over Time |
| `metrics.models` | `helicone.api.metrics.models` | `read` | Get Model Metrics |
| `metrics.quantiles` | `helicone.api.metrics.quantiles` | `read` | Get Quantiles |
| `metrics.requestCount` | `helicone.api.metrics.requestCount` | `read` | Get Request Count |
| `metrics.requestOverTime` | `helicone.api.metrics.requestOverTime` | `read` | Get Requests Over Time |
| `metrics.requestStatusOverTime` | `helicone.api.metrics.requestStatusOverTime` | `read` | Get Request Status Over Time |
| `metrics.threatsOverTime` | `helicone.api.metrics.threatsOverTime` | `read` | Get Threats Over Time |
| `metrics.timeToFirstToken` | `helicone.api.metrics.timeToFirstToken` | `read` | Get Time To First Token Over Time |
| `metrics.tokensOverTime` | `helicone.api.metrics.tokensOverTime` | `read` | Get Tokens Over Time |
| `metrics.totalCost` | `helicone.api.metrics.totalCost` | `read` | Get Total Cost |
| `metrics.totalRequests` | `helicone.api.metrics.totalRequests` | `read` | Get Total Requests |
| `metrics.totalThreats` | `helicone.api.metrics.totalThreats` | `read` | Get Total Threats |
| `metrics.usersOverTime` | `helicone.api.metrics.usersOverTime` | `read` | Get Users Over Time |
| `requests.count` | `helicone.api.requests.count` | `read` | Get Request Count |
| `requests.feedback` | `helicone.api.requests.feedback` | `write` | Feedback Request |
| `requests.score` | `helicone.api.requests.score` | `write` | Add Scores |
| `requests.setProperty` | `helicone.api.requests.setProperty` | `write` | Put Property |
| `sessions.count` | `helicone.api.sessions.count` | `read` | Get Sessions Count |
| `sessions.metrics` | `helicone.api.sessions.metrics` | `read` | Get Metrics |
| `sessions.names` | `helicone.api.sessions.names` | `read` | Get Names |
| `users.metrics` | `helicone.api.users.metrics` | `read` | Get User Metrics |
| `users.overview` | `helicone.api.users.overview` | `read` | Get User Metrics Overview |

## Auth

API key from Helicone organization settings.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/helicone

## License

Apache-2.0

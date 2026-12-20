# @corsair-dev/healthchecks

Manage Healthchecks.io cron monitors, report job runs and inspect outages and ping history.

## Install

```bash
pnpm add @corsair-dev/healthchecks
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `badges.list` | `healthchecks.api.badges.list` | `read` | Get two-state and three-state badge URLs for each tag and the entire project |
| `checks.create` | `healthchecks.api.checks.create` | `destructive` | Create or update a matching check and return its private ping identifier |
| `checks.delete` | `healthchecks.api.checks.delete` | `destructive` | Permanently delete a check and its history |
| `checks.get` | `healthchecks.api.checks.get` | `read` | Get a check by UUID or read-only unique key |
| `checks.list` | `healthchecks.api.checks.list` | `read` | List checks, optionally filtering by slug or multiple tags |
| `checks.pause` | `healthchecks.api.checks.pause` | `write` | Pause monitoring and alerts for a check |
| `checks.resume` | `healthchecks.api.checks.resume` | `write` | Restart a paused check in the new state |
| `checks.update` | `healthchecks.api.checks.update` | `write` | Change a check’s schedule, notifications or ping rules |
| `flips.list` | `healthchecks.api.flips.list` | `read` | List up and down transitions by age or Unix time range |
| `integrations.list` | `healthchecks.api.integrations.list` | `read` | List notification channels that can be assigned to checks |
| `pings.exit` | `healthchecks.api.pings.exit` | `destructive` | Report a script exit code from 0 to 255 |
| `pings.failure` | `healthchecks.api.pings.failure` | `destructive` | Report a failed run, which can notify subscribers |
| `pings.getBody` | `healthchecks.api.pings.getBody` | `read` | Read the verbatim diagnostic text recorded for a ping |
| `pings.list` | `healthchecks.api.pings.list` | `read` | List recent pings, newest first |
| `pings.log` | `healthchecks.api.pings.log` | `destructive` | Append a diagnostic log entry without changing check status |
| `pings.start` | `healthchecks.api.pings.start` | `destructive` | Report the start of a job run |
| `pings.success` | `healthchecks.api.pings.success` | `destructive` | Report successful completion of a job |
| `service.status` | `healthchecks.api.service.status` | `read` | Check Healthchecks.io database connectivity |

## Auth

Use a project API key. Choose a read-write key for updates and ping history. Store credentials for each tenant or account before its first authenticated call.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/healthchecks

## License

Apache-2.0

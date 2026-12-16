# @corsair-dev/logbrew

LogBrew plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/logbrew
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `issues.get` | `logbrew.api.issues.get` | `read` | Read one issue: message, stack trace, attributes, occurrence count, status, priority and assignee |
| `issues.list` | `logbrew.api.issues.list` | `read` | List grouped error issues, newest first, filtered by project, status, severity, priority, assignee, release, environment and time |
| `issues.listEvents` | `logbrew.api.issues.listEvents` | `read` | List the occurrences of one issue, newest first, with exception data and breadcrumbs |
| `logs.list` | `logbrew.api.logs.list` | `read` | List structured logs, newest first, filtered by severity, message text, trace, service, release, environment and time |
| `projects.list` | `logbrew.api.projects.list` | `read` | List the projects the token can read, with setup status and the latest release and environment |
| `releases.list` | `logbrew.api.releases.list` | `read` | List releases per project, environment and service, with issue, log and span counts and trace error rate |
| `traces.get` | `logbrew.api.traces.get` | `read` | List the spans of one trace in start-time order |
| `traces.getSummary` | `logbrew.api.traces.getSummary` | `read` | Summarize one trace: root span, error spans, services, duration and the slowest path |
| `traces.list` | `logbrew.api.traces.list` | `read` | Find traces by project, status, minimum duration, service, release, environment and time |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/logbrew

## License

Apache-2.0

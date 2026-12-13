# @corsair-dev/exceptionless

Find Exceptionless projects, triage recurring error stacks and inspect event history.

## Install

```bash
pnpm add @corsair-dev/exceptionless
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `events.get` | `exceptionless.api.events.get` | `read` | Read one event by ID. |
| `events.list` | `exceptionless.api.events.list` | `read` | List accessible events. |
| `organizations.get` | `exceptionless.api.organizations.get` | `read` | Read one organization by ID. |
| `organizations.list` | `exceptionless.api.organizations.list` | `read` | List accessible organizations. |
| `organizations.projects` | `exceptionless.api.organizations.projects` | `read` | Find projects for one organization. |
| `projects.events` | `exceptionless.api.projects.events` | `read` | Find events for one project. |
| `projects.get` | `exceptionless.api.projects.get` | `read` | Read one project by ID. |
| `projects.list` | `exceptionless.api.projects.list` | `read` | List accessible projects. |
| `projects.stacks` | `exceptionless.api.projects.stacks` | `read` | Find stacks for one project. |
| `stacks.events` | `exceptionless.api.stacks.events` | `read` | Find events for one stack. |
| `stacks.get` | `exceptionless.api.stacks.get` | `read` | Read one stack by ID. |
| `stacks.list` | `exceptionless.api.stacks.list` | `read` | List accessible stacks. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/exceptionless

## License

Apache-2.0

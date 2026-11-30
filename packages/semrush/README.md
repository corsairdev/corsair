# @corsair-dev/semrush

Semrush plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/semrush
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `projects.create` | `semrush.api.projects.create` | `write` | Create a new Semrush project for a domain |
| `projects.delete` | `semrush.api.projects.delete` | `destructive` | Permanently delete a Semrush project and all associated tools, settings, and history |
| `projects.get` | `semrush.api.projects.get` | `read` | Get details for a single Semrush project by project ID |
| `projects.list` | `semrush.api.projects.list` | `read` | List accessible Semrush projects with optional scope, limit, and offset pagination |
| `projects.update` | `semrush.api.projects.update` | `write` | Rename an existing Semrush project by project ID |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/semrush

## License

Apache-2.0

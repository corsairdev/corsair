# @corsair-dev/floo

Floo plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/floo
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `apps.create` | `floo.api.apps.create` | `write` | Create a new app on Floo (create_app) |
| `apps.list` | `floo.api.apps.list` | `read` | List apps on Floo, optionally for one org (list_apps) |
| `deploys.list` | `floo.api.deploys.list` | `read` | List deploys for an app (list_deploys) |
| `deploys.plan` | `floo.api.deploys.plan` | `read` | Plan a deploy for an app without deploying (plan_deploy) |
| `envs.set` | `floo.api.envs.set` | `destructive` | Set an environment variable or secret on an app in production (set_env_var) |
| `logs.get` | `floo.api.logs.get` | `read` | Get recent logs for an app (get_logs) |
| `orgs.list` | `floo.api.orgs.list` | `read` | List the Floo orgs the API key can reach (list_orgs) |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use. The key is a Floo API key, sent to Floo's remote MCP server at https://api.getfloo.com/mcp as a bearer token (the FLOO_KEY value in Floo's docs: https://getfloo.com/docs/guides/mcp).

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/floo

## License

Apache-2.0

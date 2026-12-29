# @corsair-dev/mailercloud

Mailercloud plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/mailercloud
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `contacts.search` | `mailercloud.api.contacts.search` | `read` | List contact ids and emails in one list |
| `lists.create` | `mailercloud.api.lists.create` | `write` | Create a contact list |
| `plan.get` | `mailercloud.api.plan.get` | `read` | Read the plan name and contact counts |
| `properties.create` | `mailercloud.api.properties.create` | `write` | Create a custom contact property |
| `properties.delete` | `mailercloud.api.properties.delete` | `destructive` | Delete a custom contact property |
| `properties.update` | `mailercloud.api.properties.update` | `write` | Rename a custom contact property |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/mailercloud

## License

Apache-2.0

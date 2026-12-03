# @corsair-dev/nocrm

noCRM plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/nocrm
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `leads.addTag` | `nocrm.api.leads.addTag` | `write` | Add a tag to a lead. |
| `leads.append` | `nocrm.api.leads.append` | `write` | Append text to a lead. The description is not stored. |
| `leads.assign` | `nocrm.api.leads.assign` | `write` | Assign a lead to a user. |
| `leads.cancel` | `nocrm.api.leads.cancel` | `write` | Mark a lead cancelled. |
| `leads.create` | `nocrm.api.leads.create` | `write` | Create a lead. The description is not stored. |
| `leads.delete` | `nocrm.api.leads.delete` | `destructive` | Delete a lead. |
| `leads.duplicate` | `nocrm.api.leads.duplicate` | `write` | Duplicate a lead. |
| `leads.standby` | `nocrm.api.leads.standby` | `write` | Put a lead on standby. |
| `teams.list` | `nocrm.api.teams.list` | `read` | List teams. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/nocrm

## License

Apache-2.0

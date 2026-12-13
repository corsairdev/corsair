# @corsair-dev/bikaai

Browse Bika.ai spaces, teams and roles, filter database records and create records.

## Install

```bash
pnpm add @corsair-dev/bikaai
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `records.create` | `bikaai.api.records.create` | `destructive` | Create records in a database. This may run automations. |
| `records.get` | `bikaai.api.records.get` | `read` | Read one record by ID. |
| `records.list` | `bikaai.api.records.list` | `read` | Filter records with an unencoded expression and follow the returned offset. |
| `roles.list` | `bikaai.api.roles.list` | `read` | List roles in a space by page number. |
| `spaces.get` | `bikaai.api.spaces.get` | `read` | Look up a space. |
| `spaces.list` | `bikaai.api.spaces.list` | `read` | List accessible spaces. |
| `teams.list` | `bikaai.api.teams.list` | `read` | List teams in a space by page number. Pass an empty parentTeamId for root teams. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/bikaai

## License

Apache-2.0

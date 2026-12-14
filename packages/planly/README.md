# @corsair-dev/planly

Planly plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/planly
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `channels.list` | `planly.api.channels.list` | `read` | List connected channels for a team |
| `credits.get` | `planly.api.credits.get` | `read` | Read remaining AI credits for a team |
| `groups.list` | `planly.api.groups.list` | `read` | List schedule groups for a team |
| `media.delete` | `planly.api.media.delete` | `destructive` | Delete media files by id |
| `media.import` | `planly.api.media.import` | `write` | Import media from an HTTPS URL |
| `media.list` | `planly.api.media.list` | `read` | List media files for a team |
| `media.start` | `planly.api.media.start` | `write` | Start a media upload and return its id |
| `prompts.complete` | `planly.api.prompts.complete` | `destructive` | Complete a text prompt with team AI credits |
| `schedules.list` | `planly.api.schedules.list` | `read` | List schedules for a team |
| `teams.create` | `planly.api.teams.create` | `write` | Create a team |
| `teams.delete` | `planly.api.teams.delete` | `destructive` | Delete a team |
| `teams.edit` | `planly.api.teams.edit` | `write` | Rename a team |
| `teams.get` | `planly.api.teams.get` | `read` | Read one team |
| `teams.list` | `planly.api.teams.list` | `read` | List teams on the account |
| `teams.users` | `planly.api.teams.users` | `read` | List members of a team |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/planly

## License

Apache-2.0

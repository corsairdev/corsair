# @corsair-dev/serveravatar

ServerAvatar plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/serveravatar
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `applications.list` | `serveravatar.api.applications.list` | `read` | List ServerAvatar applications |
| `backups.archived` | `serveravatar.api.backups.archived` | `read` | List archived ServerAvatar backups |
| `backups.deletedServers` | `serveravatar.api.backups.deletedServers` | `read` | List deleted servers that still have ServerAvatar backups |
| `backups.destroy` | `serveravatar.api.backups.destroy` | `destructive` | Delete ServerAvatar backups |
| `backups.list` | `serveravatar.api.backups.list` | `read` | List ServerAvatar backups |
| `backups.presets` | `serveravatar.api.backups.presets` | `read` | List ServerAvatar backup schedule presets |
| `cronjobs.presets` | `serveravatar.api.cronjobs.presets` | `read` | List ServerAvatar cronjob presets |
| `databases.list` | `serveravatar.api.databases.list` | `read` | List ServerAvatar databases |
| `languages.list` | `serveravatar.api.languages.list` | `read` | List ServerAvatar WordPress languages |
| `members.list` | `serveravatar.api.members.list` | `read` | List ServerAvatar organization members |
| `organizations.get` | `serveravatar.api.organizations.get` | `read` | Get a ServerAvatar organization |
| `organizations.list` | `serveravatar.api.organizations.list` | `read` | List ServerAvatar organizations |
| `providers.git` | `serveravatar.api.providers.git` | `read` | List ServerAvatar git providers |
| `providers.servers` | `serveravatar.api.providers.servers` | `read` | List ServerAvatar cloud server providers |
| `providers.storage` | `serveravatar.api.providers.storage` | `read` | List ServerAvatar cloud storage providers |
| `servers.list` | `serveravatar.api.servers.list` | `read` | List ServerAvatar servers |
| `timezones.list` | `serveravatar.api.timezones.list` | `read` | List ServerAvatar timezones |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/serveravatar

## License

Apache-2.0

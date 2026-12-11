# @corsair-dev/builderio

Read Builder Content entries, manage content publication, and upload or delete assets.

## Install

```bash
pnpm add @corsair-dev/builderio
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `assets.deleteByUrl` | `builderio.api.assets.deleteByUrl` | `destructive` | Delete an asset by its original Builder CDN URL. The plugin URL-encodes the asset URL when submitting it. |
| `assets.upload` | `builderio.api.assets.upload` | `destructive` | Upload file bytes or import a file at a public HTTPS URL. The result can be published to the Asset Library. |
| `entries.create` | `builderio.api.entries.create` | `destructive` | Create an entry in a Builder model. Published entries become available through Content API and changes can trigger webhooks. |
| `entries.delete` | `builderio.api.entries.delete` | `destructive` | Delete an entry from the specified Builder model. Webhooks fire by default when the entry changes. |
| `entries.list` | `builderio.api.entries.list` | `read` | Read content from one Builder model. Use limit and offset for paging. With noTargeting, entries are returned independently of the visitor targeting attributes. |
| `entries.replace` | `builderio.api.entries.replace` | `destructive` | Replace a Builder entry in full or create it at the supplied ID. Properties omitted from the representation are deleted. |
| `entries.update` | `builderio.api.entries.update` | `destructive` | Patch selected properties of a Builder entry. This can change publication state or trigger webhooks unless triggerWebhooks is false. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 6 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/builderio

## License

Apache-2.0

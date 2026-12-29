# @corsair-dev/contentful

Read published content through Contentful REST Delivery and manage entries, assets, content types, tags and signed webhooks through the Management API.

## Install

```bash
pnpm add @corsair-dev/contentful
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `assets.archive` | `contentful.api.assets.archive` | `destructive` | Archive a asset at the specified version. |
| `assets.create` | `contentful.api.assets.create` | `write` | Create a draft asset with an automatically generated ID. |
| `assets.delete` | `contentful.api.assets.delete` | `destructive` | Permanently delete the asset. |
| `assets.get` | `contentful.api.assets.get` | `read` | Get a management asset by ID. |
| `assets.list` | `contentful.api.assets.list` | `read` | List assets in the management environment. |
| `assets.process` | `contentful.api.assets.process` | `destructive` | Start processing a previously uploaded asset file for one locale. |
| `assets.publish` | `contentful.api.assets.publish` | `destructive` | Publish a asset at the specified version. |
| `assets.unarchive` | `contentful.api.assets.unarchive` | `destructive` | Unarchive a asset at the specified version. |
| `assets.unpublish` | `contentful.api.assets.unpublish` | `destructive` | Unpublish a asset at the specified version. |
| `assets.update` | `contentful.api.assets.update` | `destructive` | Replace a asset using its current sys.version. Include all fields and locales. |
| `connection.check` | `contentful.api.connection.check` | `read` | Verify the management user or the selected delivery space. |
| `contentTypes.activate` | `contentful.api.contentTypes.activate` | `destructive` | Activate a content type at the specified version. |
| `contentTypes.create` | `contentful.api.contentTypes.create` | `write` | Create a draft content type with an automatically generated ID. |
| `contentTypes.deactivate` | `contentful.api.contentTypes.deactivate` | `destructive` | Deactivate a content type at the specified version. |
| `contentTypes.delete` | `contentful.api.contentTypes.delete` | `destructive` | Permanently delete the content type. |
| `contentTypes.get` | `contentful.api.contentTypes.get` | `read` | Get a management content type by ID. |
| `contentTypes.list` | `contentful.api.contentTypes.list` | `read` | List content types in the management environment. |
| `contentTypes.update` | `contentful.api.contentTypes.update` | `destructive` | Replace a content type using its current sys.version. Include all fields and locales. |
| `delivery.asset` | `contentful.api.delivery.asset` | `read` | Read one published asset from the CDN. |
| `delivery.assets` | `contentful.api.delivery.assets` | `read` | List published assets from the CDN. |
| `delivery.contentType` | `contentful.api.delivery.contentType` | `read` | Read one published content type from the CDN. |
| `delivery.contentTypes` | `contentful.api.delivery.contentTypes` | `read` | List published content types from the CDN. |
| `delivery.entries` | `contentful.api.delivery.entries` | `read` | List published entries from the CDN. |
| `delivery.entry` | `contentful.api.delivery.entry` | `read` | Read one published entry from the CDN. |
| `delivery.locales` | `contentful.api.delivery.locales` | `read` | List published locales from the CDN. |
| `delivery.space` | `contentful.api.delivery.space` | `read` | Read the delivery space and available locales. |
| `delivery.sync` | `contentful.api.delivery.sync` | `read` | Start synchronization or supply a sync_token from the preceding page or delta URL. |
| `entries.archive` | `contentful.api.entries.archive` | `destructive` | Archive a entry at the specified version. |
| `entries.create` | `contentful.api.entries.create` | `write` | Create a draft entry with an automatically generated ID. |
| `entries.delete` | `contentful.api.entries.delete` | `destructive` | Permanently delete the entry. |
| `entries.get` | `contentful.api.entries.get` | `read` | Get a management entry by ID. |
| `entries.list` | `contentful.api.entries.list` | `read` | List entries in the management environment. |
| `entries.publish` | `contentful.api.entries.publish` | `destructive` | Publish a entry at the specified version. |
| `entries.unarchive` | `contentful.api.entries.unarchive` | `destructive` | Unarchive a entry at the specified version. |
| `entries.unpublish` | `contentful.api.entries.unpublish` | `destructive` | Unpublish a entry at the specified version. |
| `entries.update` | `contentful.api.entries.update` | `destructive` | Replace a entry using its current sys.version. Include all fields and locales. |
| `environments.get` | `contentful.api.environments.get` | `read` | Read environment status and aliases. |
| `environments.list` | `contentful.api.environments.list` | `read` | List environments in a space. |
| `locales.get` | `contentful.api.locales.get` | `read` | Get a management locale by ID. |
| `locales.list` | `contentful.api.locales.list` | `read` | List locales in the management environment. |
| `organizations.list` | `contentful.api.organizations.list` | `read` | List organizations for this account. |
| `spaces.get` | `contentful.api.spaces.get` | `read` | Read space settings. |
| `spaces.list` | `contentful.api.spaces.list` | `read` | List spaces available to the management account. |
| `tags.create` | `contentful.api.tags.create` | `write` | Create a public or private tag with a stable ID. |
| `tags.delete` | `contentful.api.tags.delete` | `destructive` | Permanently delete the tag. |
| `tags.get` | `contentful.api.tags.get` | `read` | Get a management tag by ID. |
| `tags.list` | `contentful.api.tags.list` | `read` | List tags in the management environment. |
| `webhooks.create` | `contentful.api.webhooks.create` | `destructive` | Subscribe an HTTPS receiver to selected content changes. Enable space signing before subscribing. |
| `webhooks.delete` | `contentful.api.webhooks.delete` | `destructive` | Remove a subscription from this space. |
| `webhooks.get` | `contentful.api.webhooks.get` | `read` | Read webhook topics and activation state. |
| `webhooks.list` | `contentful.api.webhooks.list` | `read` | List subscriptions without credentials or destination URLs. |
| `webhooks.replace` | `contentful.api.webhooks.replace` | `destructive` | Replace a subscription and its filters with the supplied configuration. |

## Auth

Use a Management token to edit content and a Delivery token to read published content. Store credentials for each tenant or account before its first authenticated call.

## Webhooks

Handles 21 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/contentful

## License

Apache-2.0

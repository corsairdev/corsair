# @corsair-dev/contentstack

Manage CMS entries, assets, and publishing in Contentstack.

## Install

```bash
pnpm add @corsair-dev/contentstack
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `assets.delete` | `contentstack.api.assets.delete` | `destructive` | Delete the asset. |
| `assets.get` | `contentstack.api.assets.get` | `read` | Fetch the metadata of an asset or one of its revisions. |
| `assets.list` | `contentstack.api.assets.list` | `read` | List assets. Filter by folder, environment, or a JSON query, and use skip and limit to navigate pages. |
| `assets.listReferences` | `contentstack.api.assets.listReferences` | `read` | List entries that reference this asset. |
| `assets.listVersions` | `contentstack.api.assets.listVersions` | `read` | List the recorded versions of an asset. |
| `assets.publish` | `contentstack.api.assets.publish` | `destructive` | Publish an asset to the selected environments and locales. |
| `assets.replace` | `contentstack.api.assets.replace` | `destructive` | Replace an asset file and optionally update its metadata. |
| `assets.unpublish` | `contentstack.api.assets.unpublish` | `destructive` | Remove an asset from the selected publishing environments and locales. |
| `assets.update` | `contentstack.api.assets.update` | `destructive` | Update asset metadata, including title, description, folder, or tags. |
| `assets.upload` | `contentstack.api.assets.upload` | `destructive` | Upload a file to the asset library, optionally under a parent folder. |
| `contentTypes.create` | `contentstack.api.contentTypes.create` | `write` | Create a content type in the stack. |
| `contentTypes.delete` | `contentstack.api.contentTypes.delete` | `destructive` | Delete the content type from the stack. |
| `contentTypes.get` | `contentstack.api.contentTypes.get` | `read` | Fetch a single content type. |
| `contentTypes.list` | `contentstack.api.contentTypes.list` | `read` | List stack content types. Use skip and limit to page through the results. |
| `contentTypes.update` | `contentstack.api.contentTypes.update` | `destructive` | Update the content type. Supply the complete field schema. |
| `entries.create` | `contentstack.api.entries.create` | `write` | Create an entry. Supply fields defined on the selected content type. |
| `entries.delete` | `contentstack.api.entries.delete` | `destructive` | Delete the master entry, a specific locale, or the requested set of localized entries. |
| `entries.get` | `contentstack.api.entries.get` | `read` | Fetch one entry by UID, optionally pinned to a locale or a version. |
| `entries.list` | `contentstack.api.entries.list` | `read` | List entries of a content type. Use skip and limit to navigate the collection. |
| `entries.listLocales` | `contentstack.api.entries.listLocales` | `read` | List the locales available for an entry. |
| `entries.listReferences` | `contentstack.api.entries.listReferences` | `read` | List entries that reference the given entry. |
| `entries.listVersions` | `contentstack.api.entries.listVersions` | `read` | List revisions of an entry, including named revisions when requested. |
| `entries.publish` | `contentstack.api.entries.publish` | `destructive` | Publish the entry version to the selected environments and locales. A scheduled time defers the change. |
| `entries.unpublish` | `contentstack.api.entries.unpublish` | `destructive` | Remove the entry version from the selected publishing environments and locales. A scheduled time defers the change. |
| `entries.update` | `contentstack.api.entries.update` | `write` | Update fields on one entry. Pass locale to edit or create the localized version. |
| `environments.create` | `contentstack.api.environments.create` | `write` | Create a environment in the stack. |
| `environments.delete` | `contentstack.api.environments.delete` | `destructive` | Delete the environment from the stack. |
| `environments.get` | `contentstack.api.environments.get` | `read` | Fetch a single environment. |
| `environments.list` | `contentstack.api.environments.list` | `read` | List stack environments. Use skip and limit to page through the results. |
| `environments.update` | `contentstack.api.environments.update` | `destructive` | Update the environment. |
| `folders.create` | `contentstack.api.folders.create` | `write` | Create an asset folder at the root or under a parent folder. |
| `folders.delete` | `contentstack.api.folders.delete` | `destructive` | Delete an asset folder and its contents. |
| `folders.get` | `contentstack.api.folders.get` | `read` | Fetch an asset folder and optionally its path. |
| `folders.update` | `contentstack.api.folders.update` | `destructive` | Rename an asset folder or move it into another folder. |
| `globalFields.create` | `contentstack.api.globalFields.create` | `write` | Create a global field in the stack. |
| `globalFields.delete` | `contentstack.api.globalFields.delete` | `destructive` | Delete the global field from the stack. |
| `globalFields.get` | `contentstack.api.globalFields.get` | `read` | Fetch a single global field. |
| `globalFields.list` | `contentstack.api.globalFields.list` | `read` | List stack global fields. Use skip and limit to page through the results. |
| `globalFields.update` | `contentstack.api.globalFields.update` | `destructive` | Update the global field. Supply the complete field schema. |
| `locales.create` | `contentstack.api.locales.create` | `write` | Create a locale in the stack. |
| `locales.delete` | `contentstack.api.locales.delete` | `destructive` | Delete the locale from the stack. |
| `locales.get` | `contentstack.api.locales.get` | `read` | Fetch a single locale. |
| `locales.list` | `contentstack.api.locales.list` | `read` | List stack locales. Use skip and limit to page through the results. |
| `locales.update` | `contentstack.api.locales.update` | `write` | Update the locale. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 10 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/contentstack

## License

Apache-2.0

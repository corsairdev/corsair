# @corsair-dev/autodesk

Browse APS hubs, projects, folders, items and file versions. Create folders and update names through the Data Management API.

## Install

```bash
pnpm add @corsair-dev/autodesk
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `folders.create` | `autodesk.api.folders.create` | `write` | Create an APS folder under a specified parent. Supply the folder extension type for the hub. |
| `folders.get` | `autodesk.api.folders.get` | `read` | Read the metadata and parent reference of an APS folder. |
| `folders.getParent` | `autodesk.api.folders.getParent` | `read` | Read the immediate parent of an APS folder. |
| `folders.listContents` | `autodesk.api.folders.listContents` | `read` | List the folders and items in a folder with numbered pagination excluding hidden rows by default. |
| `folders.listTopLevel` | `autodesk.api.folders.listTopLevel` | `read` | List top-level folders visible in a project. |
| `folders.rename` | `autodesk.api.folders.rename` | `write` | Rename an existing APS folder without changing its parent or visibility. |
| `folders.searchContents` | `autodesk.api.folders.searchContents` | `read` | List item versions within the folder and its descendants, using the provider page number. |
| `hubs.get` | `autodesk.api.hubs.get` | `read` | Read one hub name, region and type. |
| `hubs.list` | `autodesk.api.hubs.list` | `read` | List APS hubs the connected user can access. |
| `items.get` | `autodesk.api.items.get` | `read` | Read an APS item with references to its parent folder and tip version. |
| `items.getParent` | `autodesk.api.items.getParent` | `read` | Read the parent folder containing an item. |
| `items.rename` | `autodesk.api.items.rename` | `write` | Rename an item in a hub that supports updating display names, such as Fusion Team. |
| `projects.get` | `autodesk.api.projects.get` | `read` | Read the project name and root folder reference in one hub. |
| `projects.getHub` | `autodesk.api.projects.getHub` | `read` | Read the hub associated with an APS project. |
| `projects.list` | `autodesk.api.projects.list` | `read` | List accessible projects in one hub with numbered pagination. |
| `versions.get` | `autodesk.api.versions.get` | `read` | Get one version by version URN, including file type, size and modification time. |
| `versions.getItem` | `autodesk.api.versions.getItem` | `read` | Read the item that owns a version. |
| `versions.getTip` | `autodesk.api.versions.getTip` | `read` | Read the current version of an item. |
| `versions.list` | `autodesk.api.versions.list` | `read` | List version metadata for an item with numbered pagination. |

## Auth

Use `managed` for one-click sign-in when enabled in Hub, `oauth_2` for your own app, or `api_key` (the default) for an existing token. Register `https://auth.corsair.dev/oauth/callback` for Hub sign-in with your own app.

Choose a confidential web app for `oauth_2`. The `openid` and `profapi:core-std-profile:read` scopes let Hub identify the signed-in Autodesk user. Reauthorize existing grants to add those scopes.

Enable these scopes in your app.

`data:read data:write data:create data:search openid profapi:core-std-profile:read`

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/autodesk

## License

Apache-2.0

# @corsair-dev/onepassword

OnePassword plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/onepassword
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `environments.getVariables` | `onepassword.api.environments.getVariables` | `read` | Read the variables (with values) of a 1Password Environment (beta in 1Password). Service account only |
| `files.attach` | `onepassword.api.files.attach` | `write` | Attach a file to an item. Service account only |
| `files.createDocument` | `onepassword.api.files.createDocument` | `write` | Create a DOCUMENT item holding one file. Service account only |
| `files.delete` | `onepassword.api.files.delete` | `destructive` | Remove a file attached to an item. Service account only |
| `files.list` | `onepassword.api.files.list` | `read` | List the files attached to an item, and a DOCUMENT item's file |
| `files.read` | `onepassword.api.files.read` | `read` | Read a file attached to an item, or a DOCUMENT item's file, as base64 or text |
| `files.replaceDocument` | `onepassword.api.files.replaceDocument` | `write` | Replace the file of a DOCUMENT item. Service account only |
| `groups.get` | `onepassword.api.groups.get` | `read` | Get a group by ID, optionally with the vaults it can access. Service account only |
| `items.archive` | `onepassword.api.items.archive` | `write` | Archive an item (moves it out of the vault's active items; it stays restorable in 1Password). Service account only |
| `items.create` | `onepassword.api.items.create` | `write` | Create a new item in a vault |
| `items.createAll` | `onepassword.api.items.createAll` | `write` | Create several items in one vault in a single call; reports each item's result |
| `items.delete` | `onepassword.api.items.delete` | `destructive` | Delete an item from a vault |
| `items.deleteAll` | `onepassword.api.items.deleteAll` | `destructive` | Delete several items from one vault in a single call; reports each item's result |
| `items.get` | `onepassword.api.items.get` | `read` | Get details of a vault item (e.g. login credentials, notes) |
| `items.getAll` | `onepassword.api.items.getAll` | `read` | Get several items from one vault in a single call, with field values; reports each item found or not |
| `items.list` | `onepassword.api.items.list` | `read` | List items inside a specific vault (active items by default; archived or all with a service account) |
| `items.update` | `onepassword.api.items.update` | `write` | Update details of an existing vault item |
| `passwords.generate` | `onepassword.api.passwords.generate` | `read` | Generate a random, PIN or memorable password locally; nothing is saved to 1Password |
| `secrets.resolve` | `onepassword.api.secrets.resolve` | `read` | Read one secret value by its secret reference (op://vault/item[/section]/field). Service account only |
| `secrets.resolveAll` | `onepassword.api.secrets.resolveAll` | `read` | Read several secret values by secret reference in one call; reports each reference's value or error. Service account only |
| `secrets.validateReference` | `onepassword.api.secrets.validateReference` | `read` | Check a secret reference's syntax (op://vault/item[/section]/field) without contacting 1Password |
| `shares.create` | `onepassword.api.shares.create` | `destructive` | Create a share link that lets people outside the account open an item, with an expiry and optional one-time view. Service account only |
| `shares.getAccountPolicy` | `onepassword.api.shares.getAccountPolicy` | `read` | Get the account's item sharing policy (allowed expiries, view limits, recipient types). Service account only |
| `shares.validateRecipients` | `onepassword.api.shares.validateRecipients` | `read` | Check which email addresses or domains an item share link may be sent to. Service account only |
| `vaults.create` | `onepassword.api.vaults.create` | `write` | Create a vault. The service account needs permission to create vaults. Service account only |
| `vaults.delete` | `onepassword.api.vaults.delete` | `destructive` | Delete a vault. Service account only |
| `vaults.get` | `onepassword.api.vaults.get` | `read` | Get details of a specific vault by ID |
| `vaults.getAccess` | `onepassword.api.vaults.getAccess` | `read` | Get a vault with the users and groups that can access it and their permissions. Service account only |
| `vaults.grantGroupAccess` | `onepassword.api.vaults.grantGroupAccess` | `destructive` | Give groups access to a vault with the listed permissions. Service account only |
| `vaults.list` | `onepassword.api.vaults.list` | `read` | List all vaults the integration can access |
| `vaults.revokeGroupAccess` | `onepassword.api.vaults.revokeGroupAccess` | `destructive` | Remove a group's access to a vault. Service account only |
| `vaults.update` | `onepassword.api.vaults.update` | `write` | Rename a vault or change its description. Service account only |
| `vaults.updateGroupAccess` | `onepassword.api.vaults.updateGroupAccess` | `destructive` | Change the permissions groups have on vaults. Service account only |

## Auth

Auth: a 1Password service account token (`ops_…`), entered by your tenant on first use. A self-hosted 1Password Connect server works too: pass `connectUrl` and use its access token. Secret references, sharing, file writes, vault management, groups and Environments need a service account token; the Connect API has no endpoints for them.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/onepassword

## License

Apache-2.0

# @corsair-dev/bexio

Manage bexio contacts, additional addresses and relationships.

## Install

```bash
pnpm add @corsair-dev/bexio
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `addresses.create` | `bexio.api.addresses.create` | `write` | Create a bexio additional address. |
| `addresses.delete` | `bexio.api.addresses.delete` | `destructive` | Delete an additional address. |
| `addresses.get` | `bexio.api.addresses.get` | `read` | Read an additional address by contact and address ID. |
| `addresses.list` | `bexio.api.addresses.list` | `read` | List additional addresses for a contact. |
| `addresses.update` | `bexio.api.addresses.update` | `write` | Update a bexio additional address. |
| `contacts.create` | `bexio.api.contacts.create` | `write` | Create a bexio contact. |
| `contacts.delete` | `bexio.api.contacts.delete` | `destructive` | Delete a contact. |
| `contacts.get` | `bexio.api.contacts.get` | `read` | Read one contact by numeric ID. |
| `contacts.list` | `bexio.api.contacts.list` | `read` | List contacts by offset or select archived contacts only. |
| `contacts.restore` | `bexio.api.contacts.restore` | `write` | Restore an archived contact. |
| `contacts.update` | `bexio.api.contacts.update` | `write` | Update a bexio contact. |
| `relations.create` | `bexio.api.relations.create` | `write` | Create a bexio relationship. |
| `relations.delete` | `bexio.api.relations.delete` | `destructive` | Delete a relationship. |
| `relations.get` | `bexio.api.relations.get` | `read` | Read the two contact IDs in a relationship. |
| `relations.list` | `bexio.api.relations.list` | `read` | Page through relationships between contacts. |
| `relations.update` | `bexio.api.relations.update` | `write` | Update a bexio relationship. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/bexio

## License

Apache-2.0

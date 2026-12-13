# @corsair-dev/bexio

Read bexio contacts, additional addresses and relationships.

## Install

```bash
pnpm add @corsair-dev/bexio
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `addresses.get` | `bexio.api.addresses.get` | `read` | Read an additional address by contact and address ID. |
| `addresses.list` | `bexio.api.addresses.list` | `read` | List additional addresses for a contact. |
| `contacts.get` | `bexio.api.contacts.get` | `read` | Read one contact by numeric ID. |
| `contacts.list` | `bexio.api.contacts.list` | `read` | List contacts by offset or select archived contacts only. |
| `relations.get` | `bexio.api.relations.get` | `read` | Read the two contact IDs in a relationship. |
| `relations.list` | `bexio.api.relations.list` | `read` | Page through relationships between contacts. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/bexio

## License

Apache-2.0

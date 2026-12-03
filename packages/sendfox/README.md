# @corsair-dev/sendfox

SendFox plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/sendfox
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.me` | `sendfox.api.account.me` | `read` | Get the authenticated account. |
| `automations.list` | `sendfox.api.automations.list` | `read` | List automations. |
| `campaigns.get` | `sendfox.api.campaigns.get` | `read` | Get a campaign by id. |
| `campaigns.list` | `sendfox.api.campaigns.list` | `read` | List campaigns. |
| `contacts.create` | `sendfox.api.contacts.create` | `write` | Create a contact. The email address is not stored. |
| `contacts.get` | `sendfox.api.contacts.get` | `read` | Get a contact by id. The email address is not stored. |
| `contacts.getByEmail` | `sendfox.api.contacts.getByEmail` | `read` | Find a contact by email. The email address is not stored. |
| `contacts.list` | `sendfox.api.contacts.list` | `read` | List contacts. Email addresses are not stored. |
| `contacts.unsubscribe` | `sendfox.api.contacts.unsubscribe` | `write` | Unsubscribe a contact from the account. The email address is not stored. |
| `contacts.unsubscribed` | `sendfox.api.contacts.unsubscribed` | `read` | List unsubscribed contacts. Email addresses are not stored. |
| `fields.get` | `sendfox.api.fields.get` | `read` | List contact fields. |
| `fields.list` | `sendfox.api.fields.list` | `read` | List custom contact fields. |
| `forms.list` | `sendfox.api.forms.list` | `read` | List forms. |
| `lists.contacts` | `sendfox.api.lists.contacts` | `read` | List contacts in a list. Email addresses are not stored. |
| `lists.create` | `sendfox.api.lists.create` | `write` | Create a list. |
| `lists.get` | `sendfox.api.lists.get` | `read` | Get a list by id. |
| `lists.list` | `sendfox.api.lists.list` | `read` | List contact lists. |
| `lists.removeContact` | `sendfox.api.lists.removeContact` | `destructive` | Remove a contact from a list. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/sendfox

## License

Apache-2.0

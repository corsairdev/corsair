# @corsair-dev/helpdesk

HelpDesk plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/helpdesk
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `addresses.list` | `helpdesk.api.addresses.list` | `read` | List HelpDesk reply addresses |
| `agents.get` | `helpdesk.api.agents.get` | `read` | Read one HelpDesk agent |
| `agents.list` | `helpdesk.api.agents.list` | `read` | List HelpDesk agents |
| `domains.list` | `helpdesk.api.domains.list` | `read` | List HelpDesk email domains |
| `fields.list` | `helpdesk.api.fields.list` | `read` | List HelpDesk custom fields |
| `licenses.list` | `helpdesk.api.licenses.list` | `read` | List HelpDesk licenses |
| `responses.list` | `helpdesk.api.responses.list` | `read` | List HelpDesk canned response shortcuts |
| `rules.list` | `helpdesk.api.rules.list` | `read` | List HelpDesk rules |
| `subscriptions.list` | `helpdesk.api.subscriptions.list` | `read` | List HelpDesk subscriptions |
| `teams.list` | `helpdesk.api.teams.list` | `read` | List HelpDesk teams |
| `tickets.list` | `helpdesk.api.tickets.list` | `read` | List HelpDesk ticket ids and statuses |
| `trusted.list` | `helpdesk.api.trusted.list` | `read` | List HelpDesk trusted emails |
| `views.list` | `helpdesk.api.views.list` | `read` | List HelpDesk views |
| `webhooks.list` | `helpdesk.api.webhooks.list` | `read` | List HelpDesk webhooks |

## Auth

Auth: API key. Store credentials for each tenant in Corsair or pass `helpdesk({ key })` for the default account. Hub can prompt users to connect. Standalone calls without credentials throw `AuthMissingError`.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/helpdesk

## License

Apache-2.0

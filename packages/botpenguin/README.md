# @corsair-dev/botpenguin

Manage BotPenguin inbox contacts and chats, list segments and WhatsApp templates, and send WhatsApp messages.

## Install

```bash
pnpm add @corsair-dev/botpenguin
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `chats.list` | `botpenguin.api.chats.list` | `read` | Retrieve one page of either leads or non-lead chats for a specific customer and bot. |
| `chats.updateLead` | `botpenguin.api.chats.updateLead` | `write` | Create or update a lead profile for an existing bot session, using its UUID. |
| `contacts.delete` | `botpenguin.api.contacts.delete` | `destructive` | Mark one or more BotPenguin inbox user IDs as deleted. |
| `contacts.importWhatsApp` | `botpenguin.api.contacts.importWhatsApp` | `write` | Create or update one or more WhatsApp contacts with profile details and tags. |
| `contacts.list` | `botpenguin.api.contacts.list` | `read` | Retrieve a page of contacts and conversation metadata, optionally filtered by bot, agent, dates and tags. |
| `segments.list` | `botpenguin.api.segments.list` | `read` | Retrieve the groups configured for this account and their saved inbox filters. |
| `whatsapp.listTemplates` | `botpenguin.api.whatsapp.listTemplates` | `read` | Retrieve the WhatsApp templates for the bot associated with the supplied WhatsApp API key. |
| `whatsapp.sendMessage` | `botpenguin.api.whatsapp.sendMessage` | `destructive` | Send a plain text or image message to a WhatsApp number with a country code. |
| `whatsapp.sendTemplate` | `botpenguin.api.whatsapp.sendTemplate` | `destructive` | Send a Meta-approved WhatsApp template, with optional variables for its components. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/botpenguin

## License

Apache-2.0

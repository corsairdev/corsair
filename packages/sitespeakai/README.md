# @corsair-dev/sitespeakai

SiteSpeakAI plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/sitespeakai
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `agency.clients.addTopupCredits` | `sitespeakai.api.agency.clients.addTopupCredits` | `destructive` | Add top-up message credits to a client workspace (the credits cannot be taken back and never expire) |
| `agency.clients.create` | `sitespeakai.api.agency.clients.create` | `write` | Create a client workspace with optional agent and portal invitation |
| `agency.clients.createChatbot` | `sitespeakai.api.agency.clients.createChatbot` | `write` | Create an AI agent in a client workspace |
| `agency.clients.get` | `sitespeakai.api.agency.clients.get` | `read` | Retrieve an agency client workspace and its current usage |
| `agency.clients.list` | `sitespeakai.api.agency.clients.list` | `read` | List agency client workspaces, optionally filtered by external reference |
| `agency.clients.listChatbots` | `sitespeakai.api.agency.clients.listChatbots` | `read` | List AI agents in a client workspace |
| `agency.clients.pause` | `sitespeakai.api.agency.clients.pause` | `write` | Pause a client workspace with a hard or soft stop |
| `agency.clients.resume` | `sitespeakai.api.agency.clients.resume` | `write` | Resume a paused or suspended client workspace |
| `agency.clients.suspend` | `sitespeakai.api.agency.clients.suspend` | `write` | Suspend a client workspace while retaining its data |
| `agency.clients.update` | `sitespeakai.api.agency.clients.update` | `write` | Update client workspace limits, access, or credit reset settings |
| `agency.webhooks.create` | `sitespeakai.api.agency.webhooks.create` | `write` | Create an outbound webhook endpoint and receive its signing secret |
| `agency.webhooks.delete` | `sitespeakai.api.agency.webhooks.delete` | `destructive` | Delete an outbound webhook and its delivery history |
| `agency.webhooks.list` | `sitespeakai.api.agency.webhooks.list` | `read` | List configured outbound webhook endpoints and event types |
| `agency.webhooks.listDeliveries` | `sitespeakai.api.agency.webhooks.listDeliveries` | `read` | List paginated delivery attempts for a webhook endpoint |
| `agency.webhooks.test` | `sitespeakai.api.agency.webhooks.test` | `write` | Send a signed ping event to test a webhook endpoint |
| `agency.webhooks.update` | `sitespeakai.api.agency.webhooks.update` | `write` | Update an outbound webhook URL, events, or active state |
| `analytics.get` | `sitespeakai.api.analytics.get` | `read` | Retrieve chatbot analytics for a date range |
| `chatbot.get` | `sitespeakai.api.chatbot.get` | `read` | Retrieve chatbot settings |
| `conversations.list` | `sitespeakai.api.conversations.list` | `read` | Retrieve visitor conversation history for a chatbot |
| `leads.list` | `sitespeakai.api.leads.list` | `read` | List leads captured by a chatbot |
| `prompts.list` | `sitespeakai.api.prompts.list` | `read` | List suggested messages for a chatbot |
| `query.ask` | `sitespeakai.api.query.ask` | `destructive` | Ask a chatbot a question and return its answer and source URLs (uses one message credit and records a conversation) |
| `sources.list` | `sitespeakai.api.sources.list` | `read` | List chatbot training sources and their statuses |
| `updatedAnswers.create` | `sitespeakai.api.updatedAnswers.create` | `write` | Create or update a custom answer for a chatbot |
| `updatedAnswers.delete` | `sitespeakai.api.updatedAnswers.delete` | `destructive` | Delete a custom answer from a chatbot |
| `updatedAnswers.list` | `sitespeakai.api.updatedAnswers.list` | `read` | List custom updated answers for a chatbot |
| `user.get` | `sitespeakai.api.user.get` | `read` | Retrieve the authenticated user account |
| `user.listChatbots` | `sitespeakai.api.user.listChatbots` | `read` | List chatbots in the authenticated account |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 4 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/sitespeakai

## License

Apache-2.0

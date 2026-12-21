# @corsair-dev/sinch

Send messages with Sinch Conversation API, manage conversations and contacts, inspect delivery and receive signed callbacks.

## Install

```bash
pnpm add @corsair-dev/sinch
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `apps.getApp` | `sinch.api.apps.getApp` | `read` | Get an app. |
| `apps.listApps` | `sinch.api.apps.listApps` | `read` | List all apps for a given project. |
| `capability.queryCapability` | `sinch.api.capability.queryCapability` | `destructive` | Capability lookup. |
| `consents.getConsents` | `sinch.api.consents.getConsents` | `read` | Get identities from consent list. |
| `consents.getConsentsAuditRecords` | `sinch.api.consents.getConsentsAuditRecords` | `read` | Get audit records from consent lists. |
| `contacts.createContact` | `sinch.api.contacts.createContact` | `write` | Create a Contact. |
| `contacts.getChannelProfile` | `sinch.api.contacts.getChannelProfile` | `read` | Get Channel Profile. |
| `contacts.getContact` | `sinch.api.contacts.getContact` | `read` | Get a Contact. |
| `contacts.listContacts` | `sinch.api.contacts.listContacts` | `read` | List Contacts. |
| `contacts.listIdentityConflicts` | `sinch.api.contacts.listIdentityConflicts` | `read` | Lists Contact Identity Conflicts. |
| `contacts.mergeContact` | `sinch.api.contacts.mergeContact` | `destructive` | Merge two Contacts. |
| `contacts.updateContact` | `sinch.api.contacts.updateContact` | `write` | Update a Contact. |
| `conversations.createConversation` | `sinch.api.conversations.createConversation` | `write` | Create a conversation. |
| `conversations.getConversation` | `sinch.api.conversations.getConversation` | `read` | Get a conversation. |
| `conversations.listConversations` | `sinch.api.conversations.listConversations` | `read` | List conversations. |
| `conversations.listRecentConversations` | `sinch.api.conversations.listRecentConversations` | `read` | List recent conversations. |
| `conversations.updateConversation` | `sinch.api.conversations.updateConversation` | `write` | Update a conversation. |
| `events.injectEvent` | `sinch.api.events.injectEvent` | `destructive` | Inject an event. |
| `events.sendEvent` | `sinch.api.events.sendEvent` | `destructive` | Send an event. |
| `messages.getMessage` | `sinch.api.messages.getMessage` | `read` | Get a message. |
| `messages.listMessages` | `sinch.api.messages.listMessages` | `read` | List messages. |
| `messages.listMessagesByChannelIdentity` | `sinch.api.messages.listMessagesByChannelIdentity` | `read` | List messages by channel identity. |
| `messages.sendMessage` | `sinch.api.messages.sendMessage` | `destructive` | Send a message. |
| `messages.updateMessageMetadata` | `sinch.api.messages.updateMessageMetadata` | `write` | Update message metadata. |
| `projectSettings.createSettings` | `sinch.api.projectSettings.createSettings` | `destructive` | Create Project Settings. |
| `projectSettings.getSettings` | `sinch.api.projectSettings.getSettings` | `read` | Get Project Settings. |
| `projectSettings.updateSettings` | `sinch.api.projectSettings.updateSettings` | `destructive` | Update Project Settings. |
| `transcoding.transcodeMessage` | `sinch.api.transcoding.transcodeMessage` | `read` | Transcode a message. |
| `webhooks.createWebhook` | `sinch.api.webhooks.createWebhook` | `destructive` | Create a new webhook. |
| `webhooks.getWebhook` | `sinch.api.webhooks.getWebhook` | `read` | Get a webhook. |
| `webhooks.listWebhooks` | `sinch.api.webhooks.listWebhooks` | `read` | List webhooks. |
| `webhooks.updateWebhook` | `sinch.api.webhooks.updateWebhook` | `destructive` | Update an existing webhook. |

## Auth

In Sinch Build, open Settings and create an access key for the project.

## Webhooks

Handles 22 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/sinch

## License

Apache-2.0

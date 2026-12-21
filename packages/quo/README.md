# @corsair-dev/quo

Manage business phone conversations, messages, contacts, tasks, calls, phone numbers and signed webhook deliveries.

## Install

```bash
pnpm add @corsair-dev/quo
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `calls.getCall` | `quo.api.calls.getCall` | `read` | Get a call by ID. |
| `calls.getCallRecordings` | `quo.api.calls.getCallRecordings` | `read` | List recordings for a call. |
| `calls.getCallTags` | `quo.api.calls.getCallTags` | `read` | List tags for a call. |
| `calls.getCallTranscripts` | `quo.api.calls.getCallTranscripts` | `read` | List transcripts for a call. |
| `calls.listCalls` | `quo.api.calls.listCalls` | `read` | List calls. |
| `contacts.createContact` | `quo.api.contacts.createContact` | `write` | Create a contact. |
| `contacts.createContactNote` | `quo.api.contacts.createContactNote` | `write` | Create a contact note. |
| `contacts.createContactProperty` | `quo.api.contacts.createContactProperty` | `write` | Create a contact property. |
| `contacts.deleteContact` | `quo.api.contacts.deleteContact` | `destructive` | Delete a contact. |
| `contacts.deleteContactNote` | `quo.api.contacts.deleteContactNote` | `destructive` | Delete a contact note. |
| `contacts.deleteContactProperty` | `quo.api.contacts.deleteContactProperty` | `destructive` | Delete a contact property. |
| `contacts.getContact` | `quo.api.contacts.getContact` | `read` | Get a contact by ID. |
| `contacts.getContactNote` | `quo.api.contacts.getContactNote` | `read` | Get a contact note by ID. |
| `contacts.getContactProperty` | `quo.api.contacts.getContactProperty` | `read` | Get a contact property by ID. |
| `contacts.listContactNotes` | `quo.api.contacts.listContactNotes` | `read` | List notes for a contact. |
| `contacts.listContactProperties` | `quo.api.contacts.listContactProperties` | `read` | List contact properties. |
| `contacts.listContacts` | `quo.api.contacts.listContacts` | `read` | List contacts. |
| `contacts.listContactShares` | `quo.api.contacts.listContactShares` | `read` | List contact shares. |
| `contacts.searchContacts` | `quo.api.contacts.searchContacts` | `read` | Search contacts. |
| `contacts.updateContact` | `quo.api.contacts.updateContact` | `write` | Update a contact by ID. |
| `contacts.updateContactNote` | `quo.api.contacts.updateContactNote` | `write` | Update a contact note. |
| `contacts.updateContactProperty` | `quo.api.contacts.updateContactProperty` | `write` | Update a contact property. |
| `contacts.updateContactShares` | `quo.api.contacts.updateContactShares` | `destructive` | Update contact shares. |
| `conversations.listConversations` | `quo.api.conversations.listConversations` | `read` | List conversations. |
| `conversations.markConversationAsDone` | `quo.api.conversations.markConversationAsDone` | `destructive` | Mark conversation as done. |
| `conversations.markConversationAsOpen` | `quo.api.conversations.markConversationAsOpen` | `destructive` | Mark conversation as open. |
| `conversations.markConversationAsRead` | `quo.api.conversations.markConversationAsRead` | `destructive` | Mark conversation as read. |
| `deals.create` | `quo.api.deals.create` | `write` | Create deal. |
| `deals.delete` | `quo.api.deals.delete` | `destructive` | Delete deal. |
| `deals.get` | `quo.api.deals.get` | `read` | Get a deal by ID. |
| `deals.list` | `quo.api.deals.list` | `read` | List deals. |
| `deals.update` | `quo.api.deals.update` | `write` | Update deal. |
| `messages.getMessage` | `quo.api.messages.getMessage` | `read` | Get a message by ID. |
| `messages.listMessages` | `quo.api.messages.listMessages` | `read` | List messages. |
| `messages.retryMessage` | `quo.api.messages.retryMessage` | `destructive` | Retry a failed message. |
| `messages.sendMessage` | `quo.api.messages.sendMessage` | `destructive` | Send a message. |
| `organization.getOrganization` | `quo.api.organization.getOrganization` | `read` | Get the organization. |
| `phoneNumbers.getAvailablePhoneNumbersBase` | `quo.api.phoneNumbers.getAvailablePhoneNumbersBase` | `read` | Get available phone numbers. |
| `phoneNumbers.getPhoneNumber` | `quo.api.phoneNumbers.getPhoneNumber` | `read` | Get a phone number by ID. |
| `phoneNumbers.getPhoneNumberSettings` | `quo.api.phoneNumbers.getPhoneNumberSettings` | `read` | Get settings for phone number. |
| `phoneNumbers.listPhoneNumbers` | `quo.api.phoneNumbers.listPhoneNumbers` | `read` | List phone numbers. |
| `phoneNumbers.listPhoneNumberUsers` | `quo.api.phoneNumbers.listPhoneNumberUsers` | `read` | List the members assigned to a phone number. |
| `phoneNumbers.updatePhoneNumber` | `quo.api.phoneNumbers.updatePhoneNumber` | `destructive` | Update a phone number. |
| `phoneNumbers.updatePhoneNumberSettings` | `quo.api.phoneNumbers.updatePhoneNumberSettings` | `destructive` | Update phone number settings. |
| `salesPipelines.get` | `quo.api.salesPipelines.get` | `read` | Get a sales pipeline by ID. |
| `salesPipelines.list` | `quo.api.salesPipelines.list` | `read` | List sales pipelines. |
| `salesPipelines.listStatuses` | `quo.api.salesPipelines.listStatuses` | `read` | List sales pipeline statuses. |
| `tasks.assignUser` | `quo.api.tasks.assignUser` | `destructive` | Assign a task to a user. |
| `tasks.create` | `quo.api.tasks.create` | `write` | Create task. |
| `tasks.delete` | `quo.api.tasks.delete` | `destructive` | Delete task. |
| `tasks.deleteDueDate` | `quo.api.tasks.deleteDueDate` | `destructive` | Delete the due date of a task. |
| `tasks.get` | `quo.api.tasks.get` | `read` | Get a task by task ID. |
| `tasks.linkConversation` | `quo.api.tasks.linkConversation` | `write` | Link a task to a conversation. |
| `tasks.list` | `quo.api.tasks.list` | `read` | List tasks. |
| `tasks.unassignUser` | `quo.api.tasks.unassignUser` | `destructive` | Unassign a task to a user. |
| `tasks.unlinkConversation` | `quo.api.tasks.unlinkConversation` | `destructive` | Unlink a task from a conversation. |
| `tasks.update` | `quo.api.tasks.update` | `write` | Update task. |
| `tasks.updateDueDate` | `quo.api.tasks.updateDueDate` | `write` | Update the due date of a task. |
| `tasks.updateStatus` | `quo.api.tasks.updateStatus` | `destructive` | Update the status for a task. |
| `users.getUser` | `quo.api.users.getUser` | `read` | Get a user by ID. |
| `users.listUserPhoneNumbers` | `quo.api.users.listUserPhoneNumbers` | `read` | List a user's phone numbers. |
| `users.listUsers` | `quo.api.users.listUsers` | `read` | List users. |
| `webhooks.deleteWebhook` | `quo.api.webhooks.deleteWebhook` | `destructive` | Delete a webhook by ID. |
| `webhooks.getWebhook` | `quo.api.webhooks.getWebhook` | `read` | Get a webhook by ID. |
| `webhooks.getWebhookDelivery` | `quo.api.webhooks.getWebhookDelivery` | `read` | Get webhook delivery details. |
| `webhooks.listWebhookDeliveries` | `quo.api.webhooks.listWebhookDeliveries` | `read` | List deliveries for a webhook. |
| `webhooks.listWebhooks` | `quo.api.webhooks.listWebhooks` | `read` | Lists all webhooks. |
| `webhooks.retryWebhookDelivery` | `quo.api.webhooks.retryWebhookDelivery` | `destructive` | Retry a webhook delivery. |
| `webhooks.sendTestWebhookEvent` | `quo.api.webhooks.sendTestWebhookEvent` | `destructive` | Send a test event to a webhook. |
| `webhooks.updateWebhook` | `quo.api.webhooks.updateWebhook` | `destructive` | Update a webhook by ID. |

## Auth

Store the Quo API key for each connected account.

## Webhooks

Handles 31 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/quo

## License

Apache-2.0

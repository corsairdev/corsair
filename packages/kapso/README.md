# @corsair-dev/kapso

Manage Kapso WhatsApp customers, contacts, messages, broadcasts, conversations and delivery events.

## Install

```bash
pnpm add @corsair-dev/kapso
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `assignments.createConversationAssignment` | `kapso.api.assignments.createConversationAssignment` | `destructive` | Create conversation assignment. |
| `assignments.getConversationAssignment` | `kapso.api.assignments.getConversationAssignment` | `read` | Get conversation assignment. |
| `assignments.listConversationAssignments` | `kapso.api.assignments.listConversationAssignments` | `read` | List conversation assignments. |
| `assignments.updateConversationAssignment` | `kapso.api.assignments.updateConversationAssignment` | `destructive` | Update conversation assignment. |
| `blockUsers.blockUsers` | `kapso.api.blockUsers.blockUsers` | `destructive` | Block users. |
| `blockUsers.listBlockedUsers` | `kapso.api.blockUsers.listBlockedUsers` | `read` | List blocked users. |
| `blockUsers.unblockUsers` | `kapso.api.blockUsers.unblockUsers` | `destructive` | Unblock users. |
| `broadcasts.addBroadcastRecipients` | `kapso.api.broadcasts.addBroadcastRecipients` | `destructive` | Add recipients. |
| `broadcasts.cancel` | `kapso.api.broadcasts.cancel` | `destructive` | Cancel scheduled broadcast. |
| `broadcasts.clearBroadcastRecipients` | `kapso.api.broadcasts.clearBroadcastRecipients` | `destructive` | Clear recipients. |
| `broadcasts.create` | `kapso.api.broadcasts.create` | `destructive` | Create broadcast. |
| `broadcasts.get` | `kapso.api.broadcasts.get` | `read` | Get broadcast. |
| `broadcasts.list` | `kapso.api.broadcasts.list` | `read` | List broadcasts. |
| `broadcasts.listBroadcastRecipients` | `kapso.api.broadcasts.listBroadcastRecipients` | `read` | List recipients. |
| `broadcasts.schedule` | `kapso.api.broadcasts.schedule` | `destructive` | Schedule broadcast. |
| `broadcasts.send` | `kapso.api.broadcasts.send` | `destructive` | Send broadcast. |
| `broadcasts.updateBroadcastStatus` | `kapso.api.broadcasts.updateBroadcastStatus` | `destructive` | Update broadcast status. |
| `callPermissions.get` | `kapso.api.callPermissions.get` | `read` | Get call permission state. |
| `calls.list` | `kapso.api.calls.list` | `read` | List calls. |
| `calls.performCallAction` | `kapso.api.calls.performCallAction` | `destructive` | Perform a call action. Enable recording or transcription on connect or accept with a purpose and announcement_language. |
| `contacts.create` | `kapso.api.contacts.create` | `write` | Create contact. |
| `contacts.erase` | `kapso.api.contacts.erase` | `destructive` | Erase contact. |
| `contacts.get` | `kapso.api.contacts.get` | `read` | Get contact. |
| `contacts.getContactMarketingPreference` | `kapso.api.contacts.getContactMarketingPreference` | `read` | Get marketing preference. |
| `contacts.list` | `kapso.api.contacts.list` | `read` | List contacts. |
| `contacts.listContactMarketingPreferences` | `kapso.api.contacts.listContactMarketingPreferences` | `read` | List marketing preferences. |
| `contacts.update` | `kapso.api.contacts.update` | `write` | Update contact. |
| `conversations.get` | `kapso.api.conversations.get` | `read` | Get conversation. |
| `conversations.list` | `kapso.api.conversations.list` | `read` | List conversations. |
| `conversations.update` | `kapso.api.conversations.update` | `write` | Update conversation status. |
| `customers.create` | `kapso.api.customers.create` | `write` | Create customer. |
| `customers.delete` | `kapso.api.customers.delete` | `destructive` | Delete customer. |
| `customers.get` | `kapso.api.customers.get` | `read` | Get customer. |
| `customers.list` | `kapso.api.customers.list` | `read` | List customers. |
| `customers.update` | `kapso.api.customers.update` | `write` | Update customer. |
| `displayNames.createDisplayNameRequest` | `kapso.api.displayNames.createDisplayNameRequest` | `write` | Submit display name request. |
| `displayNames.getDisplayNameRequest` | `kapso.api.displayNames.getDisplayNameRequest` | `read` | Retrieve display name request. |
| `displayNames.listDisplayNameRequests` | `kapso.api.displayNames.listDisplayNameRequests` | `read` | List display name requests. |
| `events.createProjectEvent` | `kapso.api.events.createProjectEvent` | `destructive` | Emit a project event. |
| `events.createProjectEventDefinition` | `kapso.api.events.createProjectEventDefinition` | `destructive` | Create or update a project event definition. |
| `events.deleteProjectEventDefinition` | `kapso.api.events.deleteProjectEventDefinition` | `destructive` | Delete a project event definition and its events. |
| `events.getProjectEventDefinition` | `kapso.api.events.getProjectEventDefinition` | `read` | Retrieve a project event definition. |
| `events.listProjectEventDefinitions` | `kapso.api.events.listProjectEventDefinitions` | `read` | List project event definitions. |
| `events.listProjectEvents` | `kapso.api.events.listProjectEvents` | `read` | List project events. |
| `events.updateProjectEventDefinition` | `kapso.api.events.updateProjectEventDefinition` | `destructive` | Update a project event definition. |
| `flows.create` | `kapso.api.flows.create` | `destructive` | Create a flow. Setting publish to true publishes it permanently. |
| `flows.createFlowVersion` | `kapso.api.flows.createFlowVersion` | `write` | Create flow version. |
| `flows.get` | `kapso.api.flows.get` | `read` | Get flow. |
| `flows.getFlowVersion` | `kapso.api.flows.getFlowVersion` | `read` | Get flow version. |
| `flows.list` | `kapso.api.flows.list` | `read` | List flows. |
| `flows.listFlowVersions` | `kapso.api.flows.listFlowVersions` | `read` | List flow versions. |
| `flows.publish` | `kapso.api.flows.publish` | `destructive` | Publish flow. |
| `media.delete` | `kapso.api.media.delete` | `destructive` | Delete media. |
| `media.getMediaUrl` | `kapso.api.media.getMediaUrl` | `read` | Get media URL. |
| `messages.get` | `kapso.api.messages.get` | `read` | Get message. |
| `messages.list` | `kapso.api.messages.list` | `read` | List messages. |
| `messages.send` | `kapso.api.messages.send` | `destructive` | Send a message or mark a message as read. |
| `messages.sendMarketingMessage` | `kapso.api.messages.sendMarketingMessage` | `destructive` | Send a marketing message. |
| `phoneNumbers.createCustomerPhoneNumber` | `kapso.api.phoneNumbers.createCustomerPhoneNumber` | `write` | Connect phone number. |
| `phoneNumbers.delete` | `kapso.api.phoneNumbers.delete` | `destructive` | Delete phone number. |
| `phoneNumbers.get` | `kapso.api.phoneNumbers.get` | `read` | Get phone number. |
| `phoneNumbers.getPhoneNumberHealth` | `kapso.api.phoneNumbers.getPhoneNumberHealth` | `read` | Check phone health. |
| `phoneNumbers.list` | `kapso.api.phoneNumbers.list` | `read` | List phone numbers. |
| `phoneNumbers.update` | `kapso.api.phoneNumbers.update` | `write` | Update phone number. |
| `setup.createCustomerSetupLink` | `kapso.api.setup.createCustomerSetupLink` | `destructive` | Create setup link. |
| `setup.listCustomerSetupAttempts` | `kapso.api.setup.listCustomerSetupAttempts` | `read` | List setup attempts. |
| `setup.listCustomerSetupLinks` | `kapso.api.setup.listCustomerSetupLinks` | `read` | List setup links. |
| `setup.updateCustomerSetupLink` | `kapso.api.setup.updateCustomerSetupLink` | `destructive` | Update setup link. |
| `templates.createOrUpdateTemplate` | `kapso.api.templates.createOrUpdateTemplate` | `write` | Create a message template with a BODY component or supply hsm_id for a partial update. |
| `templates.delete` | `kapso.api.templates.delete` | `destructive` | Delete a message template by either name or hsm_id, never both. |
| `templates.get` | `kapso.api.templates.get` | `read` | Get message template by ID. |
| `templates.list` | `kapso.api.templates.list` | `read` | List message templates. Pass one of the returned paging cursors as before or after. |
| `threadControl.threadControl` | `kapso.api.threadControl.threadControl` | `write` | Pass, release or take a conversation. Only pass accepts control_pass. Omit it to use the escalation app. |
| `username.delete` | `kapso.api.username.delete` | `destructive` | Delete username. |
| `username.get` | `kapso.api.username.get` | `read` | Get current username. |
| `username.getUsernameSuggestions` | `kapso.api.username.getUsernameSuggestions` | `read` | Get reserved username suggestions. |
| `username.set` | `kapso.api.username.set` | `write` | Claim or change username. |
| `users.list` | `kapso.api.users.list` | `read` | List project users. |
| `webhooks.createPhoneNumberWebhook` | `kapso.api.webhooks.createPhoneNumberWebhook` | `destructive` | Create webhook. |
| `webhooks.createProjectWebhook` | `kapso.api.webhooks.createProjectWebhook` | `destructive` | Create project webhook. |
| `webhooks.deletePhoneNumberWebhook` | `kapso.api.webhooks.deletePhoneNumberWebhook` | `destructive` | Delete webhook. |
| `webhooks.deleteProjectWebhook` | `kapso.api.webhooks.deleteProjectWebhook` | `destructive` | Delete project webhook. |
| `webhooks.getPhoneNumberWebhook` | `kapso.api.webhooks.getPhoneNumberWebhook` | `read` | Get webhook. |
| `webhooks.getProjectWebhook` | `kapso.api.webhooks.getProjectWebhook` | `read` | Get project webhook. |
| `webhooks.listPhoneNumberWebhooks` | `kapso.api.webhooks.listPhoneNumberWebhooks` | `read` | List webhooks. |
| `webhooks.listProjectWebhooks` | `kapso.api.webhooks.listProjectWebhooks` | `read` | List project webhooks. |
| `webhooks.listWebhookDeliveries` | `kapso.api.webhooks.listWebhookDeliveries` | `read` | List webhook deliveries. |
| `webhooks.testProjectWebhook` | `kapso.api.webhooks.testProjectWebhook` | `destructive` | Test project webhook. |
| `webhooks.updatePhoneNumberWebhook` | `kapso.api.webhooks.updatePhoneNumberWebhook` | `destructive` | Update webhook. |
| `webhooks.updateProjectWebhook` | `kapso.api.webhooks.updateProjectWebhook` | `destructive` | Update project webhook. |
| `whatsappBusinessProfile.getBusinessProfile` | `kapso.api.whatsappBusinessProfile.getBusinessProfile` | `read` | Get business profile. |
| `whatsappBusinessProfile.updateBusinessProfile` | `kapso.api.whatsappBusinessProfile.updateBusinessProfile` | `write` | Update business profile. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 27 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/kapso

## License

Apache-2.0

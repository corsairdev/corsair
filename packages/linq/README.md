# @corsair-dev/linq

Send Linq messages, manage chats and participants, inspect delivery, and configure webhook subscriptions.

## Install

```bash
pnpm add @corsair-dev/linq
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `attachments.delete` | `linq.api.attachments.delete` | `destructive` | Delete an attachment. |
| `attachments.get` | `linq.api.attachments.get` | `read` | Get attachment metadata. |
| `attachments.requestUpload` | `linq.api.attachments.requestUpload` | `write` | Pre-upload a file. |
| `blockedHandles.blockHandle` | `linq.api.blockedHandles.blockHandle` | `destructive` | Block a handle. |
| `blockedHandles.list` | `linq.api.blockedHandles.list` | `read` | List blocked handles. |
| `blockedHandles.unblockHandle` | `linq.api.blockedHandles.unblockHandle` | `destructive` | Unblock a handle. |
| `calls.getCallVoice` | `linq.api.calls.getCallVoice` | `read` | Get a carrier (BYOC) voice call by ID. |
| `calls.listCallVoice` | `linq.api.calls.listCallVoice` | `read` | List carrier (BYOC) voice calls for a phone number. |
| `capabilities.checkImessageCapability` | `linq.api.capabilities.checkImessageCapability` | `read` | Check iMessage capability. |
| `capabilities.checkRcsCapability` | `linq.api.capabilities.checkRcsCapability` | `read` | Check RCS capability. |
| `chats.addParticipant` | `linq.api.chats.addParticipant` | `destructive` | Add a participant to a chat. |
| `chats.create` | `linq.api.chats.create` | `destructive` | Create a new chat. |
| `chats.get` | `linq.api.chats.get` | `read` | Get a chat by ID. |
| `chats.leave` | `linq.api.chats.leave` | `destructive` | Leave a group chat. |
| `chats.list` | `linq.api.chats.list` | `read` | List all chats. |
| `chats.markChatAsRead` | `linq.api.chats.markChatAsRead` | `destructive` | Mark chat as read. |
| `chats.removeChatBackground` | `linq.api.chats.removeChatBackground` | `destructive` | Remove chat background. |
| `chats.removeParticipant` | `linq.api.chats.removeParticipant` | `destructive` | Remove a participant from a chat. |
| `chats.setChatBackground` | `linq.api.chats.setChatBackground` | `write` | Set chat background. |
| `chats.shareContactWithChat` | `linq.api.chats.shareContactWithChat` | `destructive` | Share your contact card with a chat. |
| `chats.startTyping` | `linq.api.chats.startTyping` | `destructive` | Start typing indicator. |
| `chats.stopTyping` | `linq.api.chats.stopTyping` | `destructive` | Stop typing indicator. |
| `chats.update` | `linq.api.chats.update` | `write` | Update a chat. |
| `contactCard.get` | `linq.api.contactCard.get` | `read` | Get contact cards. |
| `contactCard.setup` | `linq.api.contactCard.setup` | `destructive` | Setup contact card. |
| `contactCard.update` | `linq.api.contactCard.update` | `destructive` | Update contact card. |
| `experiences.get` | `linq.api.experiences.get` | `read` | Get one experience. |
| `experiences.list` | `linq.api.experiences.list` | `read` | List experiences you can invoke. |
| `location.getChat` | `linq.api.location.getChat` | `read` | Get location data. |
| `location.requestChatLocation` | `linq.api.location.requestChatLocation` | `destructive` | Request location sharing. |
| `location.stopChatLocationSharing` | `linq.api.location.stopChatLocationSharing` | `destructive` | Stop location sharing. |
| `messages.delete` | `linq.api.messages.delete` | `destructive` | Delete a message from system. |
| `messages.edit` | `linq.api.messages.edit` | `destructive` | Edit the content of a message part. |
| `messages.get` | `linq.api.messages.get` | `read` | Get a message by ID. |
| `messages.getMessageThread` | `linq.api.messages.getMessageThread` | `read` | Get all messages in a thread. |
| `messages.list` | `linq.api.messages.list` | `read` | Get messages from a chat. |
| `messages.send` | `linq.api.messages.send` | `destructive` | Send a message (auto-selected from-number). |
| `messages.sendMessageToChat` | `linq.api.messages.sendMessageToChat` | `destructive` | Send a message to an existing chat. |
| `messages.sendReaction` | `linq.api.messages.sendReaction` | `destructive` | Add or remove a reaction to a message. |
| `messages.sendVoiceMemoToChat` | `linq.api.messages.sendVoiceMemoToChat` | `destructive` | Send a voice memo to a chat. |
| `messages.updateIMessageAppCard` | `linq.api.messages.updateIMessageAppCard` | `destructive` | Update an iMessage app card in place. |
| `messages.updateStickerPlacement` | `linq.api.messages.updateStickerPlacement` | `destructive` | Move a sticker already on a message. |
| `paymentHandles.getPaymentHandleConnection` | `linq.api.paymentHandles.getPaymentHandleConnection` | `read` | Get a handle's connection status. |
| `paymentHandles.revokePaymentHandleConnection` | `linq.api.paymentHandles.revokePaymentHandleConnection` | `destructive` | Revoke a handle's connection. |
| `paymentRequests.cancel` | `linq.api.paymentRequests.cancel` | `destructive` | Cancel a payment request. |
| `paymentRequests.create` | `linq.api.paymentRequests.create` | `destructive` | Create a payment request. |
| `paymentRequests.get` | `linq.api.paymentRequests.get` | `read` | Get a payment request. |
| `paymentRequests.list` | `linq.api.paymentRequests.list` | `read` | List payment requests. |
| `payments.cancel` | `linq.api.payments.cancel` | `destructive` | Cancel a payment. |
| `payments.create` | `linq.api.payments.create` | `destructive` | Create a payment (agent pays on a customer's behalf). |
| `payments.get` | `linq.api.payments.get` | `read` | Get a payment. |
| `payments.getPaymentProvider` | `linq.api.payments.getPaymentProvider` | `read` | Get payment-provider status. |
| `phoneNumbers.getAvailableNumber` | `linq.api.phoneNumbers.getAvailableNumber` | `read` | Get an available sending number. |
| `phoneNumbers.getReputationAudit` | `linq.api.phoneNumbers.getReputationAudit` | `read` | Get a line reputation audit. |
| `phoneNumbers.list` | `linq.api.phoneNumbers.list` | `read` | List phone numbers. |
| `phoneNumbers.startReputationAudit` | `linq.api.phoneNumbers.startReputationAudit` | `destructive` | Start a line reputation audit. |
| `phoneNumbers.update` | `linq.api.phoneNumbers.update` | `write` | Update a phone number. |
| `polls.addPollOptions` | `linq.api.polls.addPollOptions` | `destructive` | Add options to a poll. |
| `polls.castPollVote` | `linq.api.polls.castPollVote` | `destructive` | Toggle a vote on a poll option. |
| `polls.create` | `linq.api.polls.create` | `destructive` | Create and send a poll in a chat. |
| `polls.get` | `linq.api.polls.get` | `read` | Get a poll's current tally. |
| `webhooks.createWebhookSubscription` | `linq.api.webhooks.createWebhookSubscription` | `destructive` | Create a new webhook subscription. |
| `webhooks.deleteWebhookSubscription` | `linq.api.webhooks.deleteWebhookSubscription` | `destructive` | Delete a webhook subscription. |
| `webhooks.getWebhookSubscription` | `linq.api.webhooks.getWebhookSubscription` | `read` | Get a webhook subscription by ID. |
| `webhooks.listWebhookEvents` | `linq.api.webhooks.listWebhookEvents` | `read` | List available webhook event types. |
| `webhooks.listWebhookSubscriptions` | `linq.api.webhooks.listWebhookSubscriptions` | `read` | List all webhook subscriptions. |
| `webhooks.updateWebhookSubscription` | `linq.api.webhooks.updateWebhookSubscription` | `destructive` | Update a webhook subscription. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 76 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/linq

## License

Apache-2.0

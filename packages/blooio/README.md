# @corsair-dev/blooio

Send messages, manage chats, calls and contacts, and track deliveries across Blooio channels.

## Install

```bash
pnpm add @corsair-dev/blooio
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `blooio.api.account.get` | `read` | Get the authenticated account. |
| `account.getContactCard` | `blooio.api.account.getContactCard` | `read` | Get a number's contact card. |
| `account.getPriority` | `blooio.api.account.getPriority` | `read` | Get the key's default priority. |
| `account.listNumbers` | `blooio.api.account.listNumbers` | `read` | List sender numbers. |
| `account.requestCallForwarding` | `blooio.api.account.requestCallForwarding` | `destructive` | Request call forwarding. |
| `account.updateContactCard` | `blooio.api.account.updateContactCard` | `write` | Update a number's contact card. |
| `callerIds.confirm` | `blooio.api.callerIds.confirm` | `destructive` | Confirm a caller ID. |
| `callerIds.create` | `blooio.api.callerIds.create` | `destructive` | Verify a caller ID. |
| `callerIds.delete` | `blooio.api.callerIds.delete` | `destructive` | Remove a caller ID. |
| `callerIds.list` | `blooio.api.callerIds.list` | `read` | List caller IDs. |
| `calls.answer` | `blooio.api.calls.answer` | `destructive` | Answer a call. |
| `calls.deleteCallRecording` | `blooio.api.calls.deleteCallRecording` | `destructive` | Delete a call recording. |
| `calls.get` | `blooio.api.calls.get` | `read` | Get a call. |
| `calls.getCallTranscript` | `blooio.api.calls.getCallTranscript` | `read` | Get a call transcript. |
| `calls.hangup` | `blooio.api.calls.hangup` | `destructive` | Hang up a call. |
| `calls.list` | `blooio.api.calls.list` | `read` | List calls. |
| `calls.place` | `blooio.api.calls.place` | `destructive` | Place a call. |
| `calls.sendCallDtmf` | `blooio.api.calls.sendCallDtmf` | `destructive` | Send DTMF. |
| `calls.transfer` | `blooio.api.calls.transfer` | `destructive` | Transfer a call. |
| `channels.get` | `blooio.api.channels.get` | `read` | Get a channel. |
| `channels.getBlooioPurchase` | `blooio.api.channels.getBlooioPurchase` | `read` | Get purchase status. |
| `channels.getCapabilities` | `blooio.api.channels.getCapabilities` | `read` | Get channel capabilities. |
| `channels.getHealth` | `blooio.api.channels.getHealth` | `read` | Get line health. |
| `channels.getLocationContact` | `blooio.api.channels.getLocationContact` | `read` | Get one contact's location on a line. |
| `channels.getSettings` | `blooio.api.channels.getSettings` | `read` | Get channel settings. |
| `channels.list` | `blooio.api.channels.list` | `read` | List channels. |
| `channels.listAvailableBlooioNumbers` | `blooio.api.channels.listAvailableBlooioNumbers` | `read` | List available Blooio numbers. Pass next_cursor as cursor for the next page. For dedicated or inbound quotes, use area_code or comma-separated area_codes. |
| `channels.listChannelLocationContacts` | `blooio.api.channels.listChannelLocationContacts` | `read` | List a line's Find My contacts. |
| `channels.purchaseBlooioNumbers` | `blooio.api.channels.purchaseBlooioNumbers` | `destructive` | Purchase Blooio numbers. |
| `channels.refreshChannelLocationContacts` | `blooio.api.channels.refreshChannelLocationContacts` | `destructive` | Refresh a line's Find My locations. |
| `channels.removeBlooioNumber` | `blooio.api.channels.removeBlooioNumber` | `destructive` | Remove (unsubscribe) a Blooio number. |
| `channels.sendMessage` | `blooio.api.channels.sendMessage` | `destructive` | Send a message on a specific channel. |
| `channels.updateProfile` | `blooio.api.channels.updateProfile` | `write` | Update channel profile. |
| `channels.updateSettings` | `blooio.api.channels.updateSettings` | `destructive` | Update channel settings. |
| `chats.addReaction` | `blooio.api.chats.addReaction` | `destructive` | React to a message. |
| `chats.create` | `blooio.api.chats.create` | `write` | Find or create a chat. |
| `chats.get` | `blooio.api.chats.get` | `read` | Get a chat. |
| `chats.getBackground` | `blooio.api.chats.getBackground` | `read` | Get chat background. |
| `chats.getFocus` | `blooio.api.chats.getFocus` | `read` | Read Focus status. |
| `chats.getMessage` | `blooio.api.chats.getMessage` | `read` | Get a message. |
| `chats.getMessageStatus` | `blooio.api.chats.getMessageStatus` | `read` | Get message status. |
| `chats.getPollResults` | `blooio.api.chats.getPollResults` | `read` | Get poll results. |
| `chats.list` | `blooio.api.chats.list` | `read` | List chats. |
| `chats.listMessageEvents` | `blooio.api.chats.listMessageEvents` | `read` | List message events. |
| `chats.listMessages` | `blooio.api.chats.listMessages` | `read` | List chat messages. |
| `chats.markChatRead` | `blooio.api.chats.markChatRead` | `destructive` | Mark chat as read. |
| `chats.notifyMessage` | `blooio.api.chats.notifyMessage` | `destructive` | Notify Anyway. |
| `chats.removeChatBackground` | `blooio.api.chats.removeChatBackground` | `destructive` | Remove chat background. |
| `chats.sendMessage` | `blooio.api.chats.sendMessage` | `destructive` | Send a message to a chat. |
| `chats.sendPoll` | `blooio.api.chats.sendPoll` | `destructive` | Send a poll. |
| `chats.setTyping` | `blooio.api.chats.setTyping` | `destructive` | Start/stop typing indicator. |
| `chats.shareContactCard` | `blooio.api.chats.shareContactCard` | `destructive` | Share contact card. |
| `chats.stopTyping` | `blooio.api.chats.stopTyping` | `destructive` | Stop typing indicator. |
| `chats.update` | `blooio.api.chats.update` | `write` | Update a chat. |
| `chats.votePoll` | `blooio.api.chats.votePoll` | `destructive` | Vote on a poll. |
| `contacts.addContactTags` | `blooio.api.contacts.addContactTags` | `write` | Add contact tags. |
| `contacts.attachContactIdentity` | `blooio.api.contacts.attachContactIdentity` | `write` | Attach an identity. |
| `contacts.create` | `blooio.api.contacts.create` | `write` | Create a contact. |
| `contacts.delete` | `blooio.api.contacts.delete` | `destructive` | Delete a contact. |
| `contacts.detachContactIdentity` | `blooio.api.contacts.detachContactIdentity` | `destructive` | Detach an identity. |
| `contacts.get` | `blooio.api.contacts.get` | `read` | Get a contact. |
| `contacts.getCapabilities` | `blooio.api.contacts.getCapabilities` | `read` | Get contact capabilities. |
| `contacts.getTimeline` | `blooio.api.contacts.getTimeline` | `read` | Get contact timeline. |
| `contacts.list` | `blooio.api.contacts.list` | `read` | List contacts. |
| `contacts.listIdentities` | `blooio.api.contacts.listIdentities` | `read` | List contact identities. |
| `contacts.listTags` | `blooio.api.contacts.listTags` | `read` | List contact tags. |
| `contacts.merge` | `blooio.api.contacts.merge` | `destructive` | Merge a contact. |
| `contacts.removeContactTag` | `blooio.api.contacts.removeContactTag` | `destructive` | Remove a contact tag. |
| `contacts.update` | `blooio.api.contacts.update` | `write` | Update a contact. |
| `contacts.updateContactIdentity` | `blooio.api.contacts.updateContactIdentity` | `write` | Update an identity. |
| `events.get` | `blooio.api.events.get` | `read` | Get an event. |
| `events.list` | `blooio.api.events.list` | `read` | List events. |
| `groups.create` | `blooio.api.groups.create` | `destructive` | Create a group. |
| `groups.delete` | `blooio.api.groups.delete` | `destructive` | Delete a group. |
| `groups.get` | `blooio.api.groups.get` | `read` | Get a group. |
| `groups.list` | `blooio.api.groups.list` | `read` | List groups. |
| `groups.listGroupMembers` | `blooio.api.groups.listGroupMembers` | `read` | List group members. |
| `groups.removeGroupIcon` | `blooio.api.groups.removeGroupIcon` | `destructive` | Remove group icon. |
| `groups.update` | `blooio.api.groups.update` | `destructive` | Update a group. |
| `location.getLocationContact` | `blooio.api.location.getLocationContact` | `read` | Get one Find My contact. |
| `location.listLocationContacts` | `blooio.api.location.listLocationContacts` | `read` | List Find My contacts. |
| `location.refreshLocationContacts` | `blooio.api.location.refreshLocationContacts` | `destructive` | Refresh Find My locations. |
| `messages.send` | `blooio.api.messages.send` | `destructive` | Send a message. |
| `numbers.buy` | `blooio.api.numbers.buy` | `destructive` | Buy numbers. |
| `numbers.get` | `blooio.api.numbers.get` | `read` | Get a number. |
| `numbers.getNumberPurchase` | `blooio.api.numbers.getNumberPurchase` | `read` | Get a number purchase. |
| `numbers.listNumberPurchases` | `blooio.api.numbers.listNumberPurchases` | `read` | List number purchases. |
| `numbers.listOrg` | `blooio.api.numbers.listOrg` | `read` | List numbers. |
| `numbers.release` | `blooio.api.numbers.release` | `destructive` | Release a number. |
| `numbers.searchAvailable` | `blooio.api.numbers.searchAvailable` | `read` | Search available numbers. |
| `numbers.update` | `blooio.api.numbers.update` | `write` | Update a number. |
| `phoneNumbers.batchLookup` | `blooio.api.phoneNumbers.batchLookup` | `read` | Batch phone number lookup. |
| `phoneNumbers.lookup` | `blooio.api.phoneNumbers.lookup` | `read` | Look up a phone number. |
| `phoneNumbers.lookupPhoneNumberPost` | `blooio.api.phoneNumbers.lookupPhoneNumberPost` | `read` | Look up a phone number (POST). |
| `priorities.createPriority` | `blooio.api.priorities.createPriority` | `write` | Create a priority. |
| `priorities.deletePriority` | `blooio.api.priorities.deletePriority` | `destructive` | Delete a priority. |
| `priorities.getPriority` | `blooio.api.priorities.getPriority` | `read` | Get a priority. |
| `priorities.list` | `blooio.api.priorities.list` | `read` | List priorities. |
| `priorities.updatePriority` | `blooio.api.priorities.updatePriority` | `write` | Update a priority. |
| `tickets.addTicketComment` | `blooio.api.tickets.addTicketComment` | `destructive` | Reply to a ticket. |
| `tickets.create` | `blooio.api.tickets.create` | `destructive` | Open a ticket. |
| `tickets.get` | `blooio.api.tickets.get` | `read` | Get a ticket. |
| `tickets.list` | `blooio.api.tickets.list` | `read` | List tickets. |
| `tickets.listTicketComments` | `blooio.api.tickets.listTicketComments` | `read` | List ticket comments. |
| `tickets.retryTicketReply` | `blooio.api.tickets.retryTicketReply` | `destructive` | Retry a stalled assistant reply. |
| `tickets.submitTicketResolution` | `blooio.api.tickets.submitTicketResolution` | `destructive` | Answer the assistant. |
| `tickets.update` | `blooio.api.tickets.update` | `destructive` | Update a ticket's status. |
| `webhooks.create` | `blooio.api.webhooks.create` | `destructive` | Create a webhook. Set replaceSigningSecret to overwrite the stored account signature with the new secret. |
| `webhooks.delete` | `blooio.api.webhooks.delete` | `destructive` | Delete a webhook. |
| `webhooks.get` | `blooio.api.webhooks.get` | `read` | Get a webhook. |
| `webhooks.list` | `blooio.api.webhooks.list` | `read` | List webhooks. |
| `webhooks.listDeliveries` | `blooio.api.webhooks.listDeliveries` | `read` | List webhook deliveries. |
| `webhooks.listVersions` | `blooio.api.webhooks.listVersions` | `read` | List webhook payload versions. |
| `webhooks.replayDelivery` | `blooio.api.webhooks.replayDelivery` | `destructive` | Replay a webhook delivery. |
| `webhooks.update` | `blooio.api.webhooks.update` | `destructive` | Update a webhook. |

## Auth

Store a Blooio API key on each account before calling the API. The key option applies only to the default tenant without an explicit account.

## Webhooks

Handles 49 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/blooio

## License

Apache-2.0

# @corsair-dev/agentphone

AgentPhone integration for messages, phone numbers, voice calls, and account management.

## Install

```bash
pnpm add @corsair-dev/agentphone
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `agents.attachNumber` | `agentphone.api.agents.attachNumber` | `write` | Attach an existing phone number to an agent. |
| `agents.create` | `agentphone.api.agents.create` | `write` | Create Agent. |
| `agents.delete` | `agentphone.api.agents.delete` | `destructive` | Delete Agent. |
| `agents.detachNumber` | `agentphone.api.agents.detachNumber` | `destructive` | Detach a phone number from an agent (sets agentId to null). |
| `agents.get` | `agentphone.api.agents.get` | `read` | Get a single agent with its attached numbers. |
| `agents.list` | `agentphone.api.agents.list` | `read` | List all agents for this account. |
| `agents.listCalls` | `agentphone.api.agents.listCalls` | `read` | List all calls for an agent. |
| `agents.listConversations` | `agentphone.api.agents.listConversations` | `read` | List all conversations for an agent. |
| `agents.listVoices` | `agentphone.api.agents.listVoices` | `read` | Return available voices from the configured voice provider. |
| `agents.update` | `agentphone.api.agents.update` | `write` | Update an agent's configuration. |
| `agentWebhooks.delete` | `agentphone.api.agentWebhooks.delete` | `destructive` | Remove the webhook for a specific agent. |
| `agentWebhooks.get` | `agentphone.api.agentWebhooks.get` | `read` | Get the webhook configuration for a specific agent. |
| `agentWebhooks.listDeliveries` | `agentphone.api.agentWebhooks.listDeliveries` | `read` | Get recent webhook delivery attempts for a specific agent's webhook. |
| `agentWebhooks.test` | `agentphone.api.agentWebhooks.test` | `destructive` | Send a test webhook to the agent's webhook endpoint. |
| `agentWebhooks.upsert` | `agentphone.api.agentWebhooks.upsert` | `write` | Save the webhook for one agent. Store the signing secret returned by AgentPhone. |
| `callerName.get` | `agentphone.api.callerName.get` | `read` | The caller name shown when this number calls someone. supported is false for numbers that can't set one. |
| `callerName.upsert` | `agentphone.api.callerName.upsert` | `write` | Set the caller name (max 15 characters). Starts as "pending" and usually becomes "active" within 1-3 days. Display is up to the receiving carrier; many mobile carriers don't show it. |
| `calls.createOutbound` | `agentphone.api.calls.createOutbound` | `destructive` | Initiate an outbound call. |
| `calls.createWeb` | `agentphone.api.calls.createWeb` | `destructive` | Create a browser-based web call. |
| `calls.end` | `agentphone.api.calls.end` | `destructive` | Terminate an ongoing call. |
| `calls.get` | `agentphone.api.calls.get` | `read` | Get a specific call with its transcripts. |
| `calls.getRecording` | `agentphone.api.calls.getRecording` | `read` | Download the recording as a file. Keep recording URLs and audio private. |
| `calls.getTranscript` | `agentphone.api.calls.getTranscript` | `read` | Get the full transcript for a call. |
| `calls.list` | `agentphone.api.calls.list` | `read` | List all calls for this account. |
| `calls.listForNumber` | `agentphone.api.calls.listForNumber` | `read` | List all calls for a specific phone number. |
| `calls.pushTranscript` | `agentphone.api.calls.pushTranscript` | `destructive` | Push transcript turns for a call (e.g. from a BYO voice stack). |
| `calls.streamTranscript` | `agentphone.api.calls.streamTranscript` | `read` | Replay a finished call as server-sent event text. This operation checks the call status and returns the complete replay after the ended event. Use calls.getTranscript for a snapshot during a live call. |
| `contactCards.delete` | `agentphone.api.contactCards.delete` | `destructive` | Remove the iMessage contact card from this number. |
| `contactCards.get` | `agentphone.api.contactCards.get` | `read` | Fetch the iMessage contact card set on this number. |
| `contactCards.upsert` | `agentphone.api.contactCards.upsert` | `write` | Create or replace the iMessage contact card on this number. |
| `contacts.create` | `agentphone.api.contacts.create` | `write` | Create a new contact. |
| `contacts.delete` | `agentphone.api.contacts.delete` | `destructive` | Delete Contact. |
| `contacts.get` | `agentphone.api.contacts.get` | `read` | Get a single contact by ID. |
| `contacts.getCapabilities` | `agentphone.api.contacts.getCapabilities` | `read` | Check which messaging channels a phone number supports, without sending a message. |
| `contacts.list` | `agentphone.api.contacts.list` | `read` | List all contacts for this account. |
| `contacts.update` | `agentphone.api.contacts.update` | `write` | Update a contact's fields. |
| `conversations.get` | `agentphone.api.conversations.get` | `read` | Get a conversation with its recent messages. |
| `conversations.list` | `agentphone.api.conversations.list` | `read` | List all conversations for this account. |
| `conversations.listMessages` | `agentphone.api.conversations.listMessages` | `read` | Get paginated messages for a conversation. |
| `conversations.removeBackground` | `agentphone.api.conversations.removeBackground` | `destructive` | Clear the custom wallpaper for the chat (iMessage only). |
| `conversations.sendTypingIndicator` | `agentphone.api.conversations.sendTypingIndicator` | `destructive` | Show a typing indicator in the conversation (iMessage only). |
| `conversations.setBackground` | `agentphone.api.conversations.setBackground` | `destructive` | Set a custom wallpaper for the chat (iMessage only). |
| `conversations.update` | `agentphone.api.conversations.update` | `write` | Update a conversation. |
| `feedback.submit` | `agentphone.api.feedback.submit` | `destructive` | Report an API issue or documentation mismatch, including the request id of the call it is about when you have one. |
| `location.get` | `agentphone.api.location.get` | `read` | Get Location. |
| `location.refresh` | `agentphone.api.location.refresh` | `destructive` | Refresh Locations. |
| `messages.send` | `agentphone.api.messages.send` | `destructive` | Send a message from an existing number. SMS requires outbound carrier activation. Check message history for delivery status before retrying a timed-out send. |
| `messages.sendReaction` | `agentphone.api.messages.sendReaction` | `destructive` | Send Reaction. |
| `numbers.create` | `agentphone.api.numbers.create` | `destructive` | Provision an AgentPhone number. AgentPhone charges the first month when it provisions the number. |
| `numbers.get` | `agentphone.api.numbers.get` | `read` | Get a single phone number owned by this account. |
| `numbers.list` | `agentphone.api.numbers.list` | `read` | List the phone numbers already assigned to the account. Use the returned id to fetch message history or calls. |
| `numbers.listAvailable` | `agentphone.api.numbers.listAvailable` | `read` | Search purchasable phone numbers before buying one. |
| `numbers.listMessages` | `agentphone.api.numbers.listMessages` | `read` | Read message history for a number, including inbound SMS. Use the number id from numbers.list and follow nextCursor for older or newer messages. |
| `numbers.lookup` | `agentphone.api.numbers.lookup` | `destructive` | Look up line type, country, and RCS support. Replace the example with the E.164 number to look up. AgentPhone bills each number looked up. |
| `numbers.release` | `agentphone.api.numbers.release` | `destructive` | Permanently release a phone number and stop renewals. |
| `numbers.update` | `agentphone.api.numbers.update` | `write` | Update an existing number. Use an externalId unique to your account. |
| `numbers.updateInboundCalls` | `agentphone.api.numbers.updateInboundCalls` | `write` | Turn inbound calls on or off for one number. |
| `numbers.updateVoiceRouting` | `agentphone.api.numbers.updateVoiceRouting` | `write` | Route a number's inbound calls. |
| `registration.getDetails` | `agentphone.api.registration.getDetails` | `read` | Retrieve the content of your submitted A2P 10DLC registration. |
| `registration.getStatus` | `agentphone.api.registration.getStatus` | `read` | Get Registration Status. |
| `registration.register` | `agentphone.api.registration.register` | `destructive` | Submit an A2P registration. Adapt the sample messages, consent flow, and business details for your campaign. |
| `registration.update` | `agentphone.api.registration.update` | `destructive` | Update an existing A2P 10DLC registration. |
| `sipTrunks.create` | `agentphone.api.sipTrunks.create` | `write` | Create a SIP trunk for routing your numbers' calls to your own SIP infrastructure. |
| `sipTrunks.delete` | `agentphone.api.sipTrunks.delete` | `destructive` | Delete a SIP trunk (removes upstream and soft-deletes locally). |
| `sipTrunks.get` | `agentphone.api.sipTrunks.get` | `read` | Get a single SIP trunk. |
| `sipTrunks.list` | `agentphone.api.sipTrunks.list` | `read` | List SIP trunks for the current account. |
| `sipTrunks.update` | `agentphone.api.sipTrunks.update` | `write` | Update a SIP trunk (name, transfers, origination URIs). |
| `subAccounts.create` | `agentphone.api.subAccounts.create` | `write` | Create Sub Account. |
| `subAccounts.delete` | `agentphone.api.subAccounts.delete` | `destructive` | Delete Sub Account. |
| `subAccounts.list` | `agentphone.api.subAccounts.list` | `read` | List Sub Accounts. |
| `subAccounts.update` | `agentphone.api.subAccounts.update` | `write` | Update Sub Account. |
| `usage.get` | `agentphone.api.usage.get` | `read` | Get usage statistics for the current account. |
| `usage.getByAgent` | `agentphone.api.usage.getByAgent` | `read` | Get Usage By Agent. |
| `usage.getByNumber` | `agentphone.api.usage.getByNumber` | `read` | Get usage statistics broken down by phone number, with linked agent info. |
| `usage.getDaily` | `agentphone.api.usage.getDaily` | `read` | Get daily usage breakdown for the last N days (up to 365). Returns per-day counts of messages, calls, and webhook deliveries. |
| `usage.getMonthly` | `agentphone.api.usage.getMonthly` | `read` | Get monthly usage aggregation for the last N months. Returns per-month totals of messages, calls, and webhook deliveries. |
| `verification.check` | `agentphone.api.verification.check` | `destructive` | Check a code for a challenge created with verification.send. |
| `verification.send` | `agentphone.api.verification.send` | `destructive` | Start an AgentPhone Verify challenge for a recipient who has requested verification. |
| `webhooks.delete` | `agentphone.api.webhooks.delete` | `destructive` | Remove the master webhook for this account. |
| `webhooks.get` | `agentphone.api.webhooks.get` | `read` | Get the master webhook configuration for this account. |
| `webhooks.getAllTimeStats` | `agentphone.api.webhooks.getAllTimeStats` | `read` | Lightweight all-time delivery counts using indexed COUNT queries. |
| `webhooks.getDeliveryStats` | `agentphone.api.webhooks.getDeliveryStats` | `read` | Aggregated delivery stats for the account's webhooks over the last N hours. |
| `webhooks.listDeliveries` | `agentphone.api.webhooks.listDeliveries` | `read` | Get paginated webhook delivery attempts for all account webhooks. |
| `webhooks.test` | `agentphone.api.webhooks.test` | `destructive` | Send a test webhook to verify the endpoint is working. |
| `webhooks.upsert` | `agentphone.api.webhooks.upsert` | `write` | Save the account-level webhook. Store the signing secret returned by AgentPhone and update the webhook handler whenever the secret changes. |
| `whatsapp.connect` | `agentphone.api.whatsapp.connect` | `write` | Complete Embedded Signup: exchange the code, store the connection, and onboard the phone number (register + subscribe webhooks). |
| `whatsapp.connectNumber` | `agentphone.api.whatsapp.connectNumber` | `write` | Connect an additional number from an already-connected WABA: validates the number belongs to the WABA, registers it for Cloud API use, and binds it (dual-channel when the E.164 already exists on this account). |
| `whatsapp.createTemplate` | `agentphone.api.whatsapp.createTemplate` | `write` | Submit a template, authored or from Meta's Template Library. |
| `whatsapp.deleteTemplate` | `agentphone.api.whatsapp.deleteTemplate` | `destructive` | Delete a template by name. |
| `whatsapp.disconnect` | `agentphone.api.whatsapp.disconnect` | `destructive` | Disconnect a WABA: mark the connection disconnected and release its numbers. |
| `whatsapp.getStatus` | `agentphone.api.whatsapp.getStatus` | `read` | Whatsapp Status. |
| `whatsapp.listAvailableNumbers` | `agentphone.api.whatsapp.listAvailableNumbers` | `read` | Whatsapp Available Numbers. |
| `whatsapp.listTemplates` | `agentphone.api.whatsapp.listTemplates` | `read` | List the WABA's message templates and their approval status. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 6 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/agentphone

## License

Apache-2.0

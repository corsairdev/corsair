# @corsair-dev/agentline

Manage AgentLine voice agents, calls, phone numbers, SMS, and billing.

## Install

```bash
pnpm add @corsair-dev/agentline
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `agents.create` | `agentline.api.agents.create` | `write` | Create a new AI voice agent for telephony. Sets up a new AI phone agent with a custom system prompt, voice, and greeting. Once created, buy a phone number and attach it to this agent so it can make and receive calls autonomously. Fields: - name: Display name for the agent - system_prompt: Instructions that define the agent's personality and behavior on calls - initial_greeting: What the AI agent says when the call connects - voice_id: TTS voice preset (e.g. "female-1") or Cartesia UUID - transfer_number: Must be the owner phone. Live calls transfer only to owner_phone. - voicemail_message: Message the agent leaves if the call goes to voicemail - owner_phone: Owner's E.164 number. Task mode, and the only transfer destination. |
| `agents.delete` | `agentline.api.agents.delete` | `destructive` | Delete an AI voice agent. Permanently removes the agent, its calls, messages, and conversations, and detaches any phone numbers assigned to it. Detached numbers remain active on your account and can be reassigned to another agent. |
| `agents.get` | `agentline.api.agents.get` | `read` | Get details of a specific AI voice agent. Returns the agent's full configuration including system prompt, voice settings, greeting, and transfer number. |
| `agents.list` | `agentline.api.agents.list` | `read` | List all AI voice agents configured on your account. Returns every AI phone agent you've created, including their system prompts, voice settings, and associated phone numbers. Useful for checking which agents are ready to make or receive calls. |
| `agents.update` | `agentline.api.agents.update` | `destructive` | Update an AI voice agent's configuration. Modify any combination of the agent's settings: system prompt, voice, greeting, transfer number, or voicemail message. Changes take effect on the next call the agent handles. Only include the fields you want to change — unset fields are preserved. |
| `billing.getBalance` | `agentline.api.billing.getBalance` | `read` | Get your AI telephony account balance and rate card. Returns the current balance and currency. Plan allowances are used first. Calls beyond the allowance are 0.12 USD per minute in both directions. A 0-second call is free. A connected call has a one-minute minimum, then the actual duration rounded up to the cent. Additional phone numbers are 3.00 USD per month. The rate card also includes SMS, sent or received. Use this to check affordability before paid telephony operations. |
| `billing.getExpenditure` | `agentline.api.billing.getExpenditure` | `read` | Get a detailed expenditure breakdown for AI telephony usage. Shows total spend split by category (voice calls, phone number provisioning, top-ups, refunds) with counts and averages. Useful for tracking how much your AI agents are spending on phone calls and phone numbers. |
| `billing.getSummary` | `agentline.api.billing.getSummary` | `read` | Month-over-month spending summary. Returns total debits grouped by month for trend analysis. |
| `billing.listCallCosts` | `agentline.api.billing.listCallCosts` | `read` | List individual call charges from AI agent phone calls. Each entry includes the voice call duration, cost, direction (inbound/outbound), phone numbers involved, and timestamp. Shows exactly how much each AI agent call cost. |
| `billing.listNumberCosts` | `agentline.api.billing.listNumberCosts` | `read` | List phone number provisioning charges. Shows the cost of each phone number bought for your AI agents, including the number, country, and current status. |
| `calls.create` | `agentline.api.calls.create` | `destructive` | Make an outbound phone call from your AI agent. Dials a real person or business from the agent's number. The agent holds the whole conversation on its own with its system prompt, voice and greeting (or this call's overrides). The call reaches a third party and is billed to the account at $0.12 per minute, first minute charged in full, so confirm with the user first. Not idempotent: every successful call dials again. Prerequisites: an agent with an active number from buy_phone_number (HTTP 400 otherwise), plus remaining subscription minutes or at least $0.50 of wallet balance (HTTP 402 otherwise). Included minutes are used first; only uncovered call time is charged to the wallet. Returns right after dialing with the call id (call_...), agent_id, from_number, to_number, direction, status and started_at; the call runs on its own. Check get_call_details for progress and call get_call_transcript once status is completed. |
| `calls.get` | `agentline.api.calls.get` | `destructive` | Read call metadata and the full conversation transcript. Private conversation data requires approval when the client enforces operation permissions. |
| `calls.getTranscript` | `agentline.api.calls.getTranscript` | `destructive` | Read the conversation transcript for one call. Private conversation data requires approval. |
| `calls.hangup` | `agentline.api.calls.hangup` | `destructive` | Hang up an active phone call. Programmatically terminates an in-progress voice call. Use this when the AI agent needs to end the conversation, or to force-stop a call that is no longer needed. The call's final transcript and billing are processed automatically after hangup. |
| `calls.list` | `agentline.api.calls.list` | `read` | List voice calls made by your AI agents. Returns call history with optional filters by agent or status. Each entry includes direction (inbound/outbound), duration, phone numbers, and current status. Filters: - agent_id: only calls for a specific AI agent - status: "initiated", "in-progress", "completed", or "failed" |
| `calls.replyToTurn` | `agentline.api.calls.replyToTurn` | `destructive` | Respond to a live caller turn with short facts or a progress update. Supply the exact turn_id from the call.utterance event. A completed or stale turn rejects the update. |
| `events.peek` | `agentline.api.events.peek` | `destructive` | Preview unconsumed events without deleting them. Events can contain private caller data and require approval. |
| `events.poll` | `agentline.api.events.poll` | `destructive` | Read pending events and consume them from the inbox. Use events.peek to preview the queue without consuming it. |
| `messages.list` | `agentline.api.messages.list` | `destructive` | List account messages with offset pagination. Messages can contain one-time credentials and require approval. |
| `messages.listConversations` | `agentline.api.messages.listConversations` | `read` | List SMS conversation threads for your AI agents. Threads can be filtered by AI agent and include messages received on the agent's phone number. |
| `messages.send` | `agentline.api.messages.send` | `destructive` | Send an outbound SMS message from an AI agent's phone number. |
| `numbers.get` | `agentline.api.numbers.get` | `read` | Get details of a specific phone number. Returns the phone number, its assigned AI agent, provider ID, country, and current status. |
| `numbers.list` | `agentline.api.numbers.list` | `read` | List all phone numbers provisioned on your account. Returns every phone number you've bought for your AI agents, including which agent each number is assigned to, the number's status (active/released), and country. |
| `numbers.provision` | `agentline.api.numbers.provision` | `destructive` | Buy a US or Canadian phone number for your AI agent. Buys a real +1 number from the carrier, attaches it to the agent and uses an included subscription number, or charges $3.00 to the wallet. Once attached, the agent can make outbound calls and answers inbound calls on this number. Not idempotent: every successful call buys and charges for another number. Prerequisites: an agent from create_agent with no active number (each agent has at most one; a second purchase returns HTTP 409), plus a remaining subscription number allowance or $3.00 in the wallet (HTTP 402 otherwise; see get_account_balance). Returns the number's id (num_..., used by release_phone_number and as from_number_id), phone_number, country, number_type, status, cost, balance_remaining and a private number card link (card_url, card_image_url, card_url_expires_at). If the account has an owner email, the card link is also emailed there. |
| `numbers.reassign` | `agentline.api.numbers.reassign` | `destructive` | Reassign a phone number to a different AI agent. Moves an existing phone number from one AI agent to another. The target agent must not already have an active number assigned. The phone number remains active — only the agent ownership changes. |
| `numbers.release` | `agentline.api.numbers.release` | `destructive` | Permanently release a phone number that is not in use. Destructive: unrents the number from the carrier. The number cannot be recovered, and calls and texts to it will stop. Refused while a call is in progress or a lease is still active. |
| `voice.getDefault` | `agentline.api.voice.getDefault` | `read` | Get the current account-level default voice for AI phone agents. Returns which voice is used for all AI agents under this account unless overridden at the agent level or per-call. Controls how your AI agents sound during phone conversations. |
| `voice.list` | `agentline.api.voice.list` | `read` | List every voice an AI phone agent can speak with, with gender, accent and a sample clip. Covers the dashboard's studio voices and the carrier voices, in many languages and accents, plus the six built-in shortcuts (female-1..3, male-1..3). Narrow the list with gender ('feminine'/'masculine'), language ('fr' or 'fr-CA'), q (accent or style words) or collection. To help a human choose, download a voice's sample_url (a public audio clip, no API key needed) and share the file in chat so they can listen. Returns {"voices": [...], "count", "collections", "languages", "speaking_speed", "default_voice_id", "usage_hint"}. Each voice has voice_id, preset_name (or null), name, tagline, description, gender, accent, locale, language, collection, has_preview, sample_url and is_default. Pass voice_id (or a preset_name) as voice_id to create_agent, update_agent, make_outbound_call or set_account_voice. |
| `voice.resetDefault` | `agentline.api.voice.resetDefault` | `destructive` | Reset account voice to the system default. Removes the account-level voice override so all AI agents fall back to the system default voice during phone calls (unless they have their own voice_id configured). |
| `voice.updateDefault` | `agentline.api.voice.updateDefault` | `destructive` | Set the account-level default voice for AI phone agents. This becomes the default voice for ALL AI agents under this account, controlling how they sound on phone calls. Individual agents or specific calls can still override this setting. Voice resolution priority: 1. Per-call voice_id (POST /v1/calls) 2. Agent voice_id (PATCH /v1/agents/{id}) 3. Account default (this endpoint) ← you are here 4. System default (Supportive Male) Accepts: - A preset name: "female-1", "female-2", "female-3", "male-1", "male-2", "male-3" - A Cartesia voice UUID: "f786b574-daa5-4673-aa0c-cbe3e8534c02" |
| `webhooks.delete` | `agentline.api.webhooks.delete` | `destructive` | Remove an agent's webhook. No events for that agent will be delivered via HTTP afterwards; they remain available via GET /v1/events (the mailbox). |
| `webhooks.list` | `agentline.api.webhooks.list` | `read` | List the account's per-agent webhook configuration(s). Secrets are **masked**. Pass `agent_id` to inspect a single agent's webhook. The full secret is only ever shown once, on the POST that creates/replaces it. |
| `webhooks.sendTest` | `agentline.api.webhooks.sendTest` | `destructive` | Fire a signed `webhook.test` event to the agent's webhook. Uses the exact same event bus (publish_event) that real telephony events use, so a successful delivery confirms the entire pipeline is wired correctly. Returns 404 if no webhook is configured for the agent. |
| `webhooks.set` | `agentline.api.webhooks.set` | `destructive` | Replace the destination for a single agent using the signing secret already saved for that agent. Use a public HTTPS URL with the account routing id in the query. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 10 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/agentline

## License

Apache-2.0

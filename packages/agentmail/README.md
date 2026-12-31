# @corsair-dev/agentmail

AgentMail plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/agentmail
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.get` | `agentmail.api.accounts.get` | `read` | Get one account an inbox holds at an outside app (AgentID sign-in). |
| `accounts.list` | `agentmail.api.accounts.list` | `read` | List the accounts inboxes hold at outside apps (AgentID sign-ins). |
| `accounts.update` | `agentmail.api.accounts.update` | `write` | Disable or re-enable an inbox's sign-in at an outside app. |
| `addresses.checkAvailability` | `agentmail.api.addresses.checkAvailability` | `read` | Check whether an email address is free to use for a new inbox or alias. |
| `agent.attachHuman` | `agentmail.api.agent.attachHuman` | `destructive` | Attach a person to an agent account that signed up without one. AgentMail emails them a 6-digit code; submit it with agent.verify. |
| `agent.signUp` | `agentmail.api.agent.signUp` | `destructive` | Create a separate, new AgentMail account with its own inbox and API key. Not needed on a connected account: use inboxes.create for another inbox. Calling it again with the human_email of an existing agent account replaces that account's API key. |
| `agent.verify` | `agentmail.api.agent.verify` | `write` | Verify an agent account with the 6-digit code AgentMail emailed to its person. This lifts the limits on who it can email. |
| `apiKeys.create` | `agentmail.api.apiKeys.create` | `destructive` | Create an API key for the account, one pod or one inbox, with full access or only the given permissions. The answer holds the key once. With public_key it registers a public key instead. |
| `apiKeys.delete` | `agentmail.api.apiKeys.delete` | `destructive` | Revoke an API key. Everything that uses it stops working. |
| `apiKeys.get` | `agentmail.api.apiKeys.get` | `read` | Get one API key: its name, scope and permissions, not the key itself. |
| `apiKeys.list` | `agentmail.api.apiKeys.list` | `read` | List API keys: names, scopes and permissions, not the keys themselves. |
| `apiKeys.update` | `agentmail.api.apiKeys.update` | `destructive` | Change the name or permissions of an API key. |
| `apps.connect` | `agentmail.api.apps.connect` | `destructive` | Sign an inbox up or in at an outside app (AgentID), such as Firecrawl. |
| `apps.get` | `agentmail.api.apps.get` | `read` | Get one app that inboxes can sign in to with AgentID. |
| `apps.list` | `agentmail.api.apps.list` | `read` | List the apps that inboxes can sign in to with AgentID. |
| `apps.listAccounts` | `agentmail.api.apps.listAccounts` | `read` | List the accounts your inboxes hold at one app. |
| `apps.search` | `agentmail.api.apps.search` | `read` | Search the apps that inboxes can sign in to with AgentID. |
| `auditLogs.list` | `agentmail.api.auditLogs.list` | `read` | List the audit log: who changed what in the account or a pod. |
| `auth.me` | `agentmail.api.auth.me` | `read` | Show what the connected API key is: its scope (account, pod or inbox) and permissions. |
| `browsers.create` | `agentmail.api.browsers.create` | `write` | Start a cloud browser for an agent. It uses the account's monthly browser time. |
| `browsers.get` | `agentmail.api.browsers.get` | `read` | Get a cloud browser: its state and the links to connect to it or watch it. |
| `browsers.list` | `agentmail.api.browsers.list` | `read` | List cloud browsers. |
| `browsers.update` | `agentmail.api.browsers.update` | `write` | Stop a cloud browser (status: stopped). |
| `calendar.createEvent` | `agentmail.api.calendar.createEvent` | `destructive` | Create an event, once or repeating, on an inbox's calendar. With send_invites the inbox emails an invitation to every attendee. |
| `calendar.deleteEvent` | `agentmail.api.calendar.deleteEvent` | `destructive` | Delete an event, or some dates of a repeating one. With send_invites the attendees get a cancellation by email. |
| `calendar.get` | `agentmail.api.calendar.get` | `read` | Get an inbox's calendar: its time zone and how many events it has. |
| `calendar.getAgenda` | `agentmail.api.calendar.getAgenda` | `read` | List what is on an inbox's calendar between two times, with every date of repeating events. |
| `calendar.getEvent` | `agentmail.api.calendar.getEvent` | `read` | Get one calendar event. |
| `calendar.listEventInstances` | `agentmail.api.calendar.listEventInstances` | `read` | List the dates of a repeating event. |
| `calendar.listEvents` | `agentmail.api.calendar.listEvents` | `read` | List the events stored on an inbox's calendar, last changed first. A repeating event is one entry: use calendar.getAgenda for what is on in a period. |
| `calendar.respondToEvent` | `agentmail.api.calendar.respondToEvent` | `destructive` | Accept, decline or tentatively accept an invitation an inbox received. The organizer gets an email unless send_reply is false. |
| `calendar.update` | `agentmail.api.calendar.update` | `write` | Change the time zone new events on an inbox's calendar use. |
| `calendar.updateEvent` | `agentmail.api.calendar.updateEvent` | `destructive` | Change an event, or some dates of a repeating one: time, title, attendees and so on. |
| `credentialMcp.callTool` | `agentmail.api.credentialMcp.callTool` | `destructive` | Call a tool on the MCP server a stored sign-in (an oauth credential) is for. What it does depends on the tool. |
| `credentialMcp.getPrompt` | `agentmail.api.credentialMcp.getPrompt` | `read` | Get a prompt from the MCP server a stored sign-in (an oauth credential) is for. |
| `credentialMcp.listPrompts` | `agentmail.api.credentialMcp.listPrompts` | `read` | List the prompts of the MCP server a stored sign-in (an oauth credential) is for. |
| `credentialMcp.listResources` | `agentmail.api.credentialMcp.listResources` | `read` | List the resources of the MCP server a stored sign-in (an oauth credential) is for. |
| `credentialMcp.listResourceTemplates` | `agentmail.api.credentialMcp.listResourceTemplates` | `read` | List the resource templates of the MCP server a stored sign-in (an oauth credential) is for. |
| `credentialMcp.listTools` | `agentmail.api.credentialMcp.listTools` | `read` | List the tools of the MCP server a stored sign-in (an oauth credential) is for. |
| `credentialMcp.readResource` | `agentmail.api.credentialMcp.readResource` | `read` | Read a resource from the MCP server a stored sign-in (an oauth credential) is for. |
| `credentials.assert` | `agentmail.api.credentials.assert` | `destructive` | Sign in to a site with a stored passkey: returns the signed answer to its challenge. |
| `credentials.create` | `agentmail.api.credentials.create` | `write` | Store a credential in the vault: a password, one-time code setup, secret, signing key, API key or sign-in to an MCP server. |
| `credentials.delete` | `agentmail.api.credentials.delete` | `destructive` | Delete a stored credential for good. |
| `credentials.get` | `agentmail.api.credentials.get` | `read` | Get a stored credential's details, without its secret. |
| `credentials.list` | `agentmail.api.credentials.list` | `read` | List stored credentials, without their secrets. |
| `credentials.proxy` | `agentmail.api.credentials.proxy` | `destructive` | Send an HTTP request to the credential's own service with the stored secret added, without showing the secret. What it does depends on the request. |
| `credentials.register` | `agentmail.api.credentials.register` | `write` | Register a passkey at a site: stores the new key and returns the answer to its challenge. |
| `credentials.retrieve` | `agentmail.api.credentials.retrieve` | `destructive` | Return the secret of a stored credential: the password, one-time code or value itself. |
| `credentials.rotate` | `agentmail.api.credentials.rotate` | `destructive` | Replace the secret of a stored credential. The old one is gone. |
| `credentials.search` | `agentmail.api.credentials.search` | `read` | Search stored credentials by name or site, without their secrets. |
| `credentials.sign` | `agentmail.api.credentials.sign` | `destructive` | Sign data with a stored signing key. |
| `credentials.update` | `agentmail.api.credentials.update` | `write` | Change a stored credential's name, sites or expiry. |
| `domains.create` | `agentmail.api.domains.create` | `write` | Add a custom email domain. The answer lists the DNS records to publish. |
| `domains.delete` | `agentmail.api.domains.delete` | `destructive` | Remove a custom domain. Inboxes on it can no longer send or receive. |
| `domains.get` | `agentmail.api.domains.get` | `read` | Get a custom domain: its status and DNS records. |
| `domains.getSetupLink` | `agentmail.api.domains.getSetupLink` | `read` | Get a link that helps a person publish the domain's DNS records at their DNS provider. |
| `domains.getZoneFile` | `agentmail.api.domains.getZoneFile` | `read` | Get the domain's DNS records as a zone file to import at a DNS provider. |
| `domains.list` | `agentmail.api.domains.list` | `read` | List custom email domains. |
| `domains.search` | `agentmail.api.domains.search` | `read` | Search custom email domains. |
| `domains.update` | `agentmail.api.domains.update` | `write` | Change a custom domain's settings, such as open tracking and bounce feedback. |
| `domains.verify` | `agentmail.api.domains.verify` | `write` | Ask AgentMail to check the domain's DNS records now. Read the result with domains.get. |
| `drafts.create` | `agentmail.api.drafts.create` | `write` | Create a draft email for review; nothing is sent. in_reply_to makes it a reply (reply_all for everyone), forward_of a forward. Send it with drafts.send or drafts.schedule. |
| `drafts.delete` | `agentmail.api.drafts.delete` | `destructive` | Delete a draft for good. A scheduled draft is not sent. |
| `drafts.get` | `agentmail.api.drafts.get` | `read` | Get a draft email with its full text. |
| `drafts.getAttachment` | `agentmail.api.drafts.getAttachment` | `read` | Get a link to download an attachment of a draft. |
| `drafts.list` | `agentmail.api.drafts.list` | `read` | List draft emails, scheduled ones included. |
| `drafts.schedule` | `agentmail.api.drafts.schedule` | `destructive` | Schedule a draft to be sent by itself at send_at. send_at: null cancels the schedule and keeps the draft. |
| `drafts.send` | `agentmail.api.drafts.send` | `destructive` | Send a draft now. Labels can be added or removed as it goes out. |
| `drafts.update` | `agentmail.api.drafts.update` | `write` | Edit a draft: recipients, subject, text, attachments or labels. null clears a field. Change when it goes out with drafts.schedule. |
| `events.list` | `agentmail.api.events.list` | `read` | List label changes in an inbox (such as read, unread, trash), newest first. |
| `files.complete` | `agentmail.api.files.complete` | `write` | Finish a file upload once its bytes are at the upload link from files.create. |
| `files.create` | `agentmail.api.files.create` | `write` | Start a file upload to an inbox's drive (AgentMail Labs). The answer has the link to PUT the bytes to; then call files.complete. |
| `files.delete` | `agentmail.api.files.delete` | `destructive` | Delete a file from an inbox's drive for good. |
| `files.get` | `agentmail.api.files.get` | `read` | Get a file on an inbox's drive, with a download link valid for up to an hour. |
| `files.list` | `agentmail.api.files.list` | `read` | List the files on an inbox's drive (AgentMail Labs). |
| `forwarding.confirmVerification` | `agentmail.api.forwarding.confirmVerification` | `write` | Confirm an auto-forwarding address with the code AgentMail emailed to it. |
| `forwarding.delete` | `agentmail.api.forwarding.delete` | `destructive` | Remove the auto-forwarding set at this level. An inbox then uses its pod's or the account's. |
| `forwarding.get` | `agentmail.api.forwarding.get` | `read` | Get the addresses received email is forwarded to automatically. |
| `forwarding.startVerification` | `agentmail.api.forwarding.startVerification` | `destructive` | Email a code to an address so it can receive auto-forwarded mail. Confirm it with forwarding.confirmVerification. |
| `forwarding.update` | `agentmail.api.forwarding.update` | `destructive` | Set the addresses all received email is forwarded to automatically. This replaces the current list; an empty list stops forwarding. An address gets nothing until it is verified (forwarding.startVerification). |
| `inboxes.authorize` | `agentmail.api.inboxes.authorize` | `destructive` | Approve a sign-in (AgentID) that an outside app is waiting for, as this inbox. |
| `inboxes.create` | `agentmail.api.inboxes.create` | `write` | Create an inbox: a new email address that can send and receive. Without username AgentMail picks one; without domain it is on agentmail.to. |
| `inboxes.delete` | `agentmail.api.inboxes.delete` | `destructive` | Delete an inbox and all its email for good. It runs in the background: inboxes.get answers 404 when it is done. Revoke the inbox's own API keys first. |
| `inboxes.get` | `agentmail.api.inboxes.get` | `read` | Get an inbox: its address, aliases, display name, status and signature. |
| `inboxes.list` | `agentmail.api.inboxes.list` | `read` | List the inboxes of the account or one pod. The inbox_id in the answer is what the other actions take. |
| `inboxes.search` | `agentmail.api.inboxes.search` | `read` | Search inboxes by address, display name or client ID. |
| `inboxes.update` | `agentmail.api.inboxes.update` | `write` | Change an inbox: its display name, signature, address (email), aliases or metadata, or deactivate and reactivate it (status). |
| `lists.create` | `agentmail.api.lists.create` | `write` | Add an address or domain to an allow or block list, for mail received (receive), sent (send) or replied to (reply). |
| `lists.delete` | `agentmail.api.lists.delete` | `destructive` | Take an address or domain off an allow or block list. |
| `lists.get` | `agentmail.api.lists.get` | `read` | Look up one address or domain on an allow or block list. |
| `lists.list` | `agentmail.api.lists.list` | `read` | List the addresses and domains on an allow or block list (block or allow senders and recipients). |
| `messages.batchGet` | `agentmail.api.messages.batchGet` | `read` | Get up to 500 messages by ID, without their full text. |
| `messages.batchUpdate` | `agentmail.api.messages.batchUpdate` | `write` | Add or remove labels on up to 50 messages at once: mark as read or unread, archive, or move to trash. See messages.update for the labels. |
| `messages.delete` | `agentmail.api.messages.delete` | `destructive` | Delete a message for good. To move it to trash instead, add the label "trash" with messages.update. |
| `messages.forward` | `agentmail.api.messages.forward` | `destructive` | Forward a message to other people, right away. |
| `messages.get` | `agentmail.api.messages.get` | `read` | Get a message with its full text, people and attachments. extracted_text is the new text without the quoted history. It stays unread. |
| `messages.getAttachment` | `agentmail.api.messages.getAttachment` | `read` | Get a link to download an attachment of a message, and its text when AgentMail could read it. |
| `messages.getRaw` | `agentmail.api.messages.getRaw` | `read` | Get a link to download the original email (.eml). |
| `messages.list` | `agentmail.api.messages.list` | `read` | List messages in an inbox, newest first. Filter by labels (such as ["unread"]), from, to, subject or date. |
| `messages.releaseHeldMessage` | `agentmail.api.messages.releaseHeldMessage` | `destructive` | Release a message that Agent Armor held for review, so agents receive it. |
| `messages.reply` | `agentmail.api.messages.reply` | `destructive` | Reply to a message, right away. It goes to the sender; reply_all or messages.replyAll answers everyone. |
| `messages.replyAll` | `agentmail.api.messages.replyAll` | `destructive` | Reply to everyone on a message, right away. |
| `messages.search` | `agentmail.api.messages.search` | `read` | Search an inbox's messages by sender, recipients, subject and full text, best match first. Spam and trash are left out. |
| `messages.send` | `agentmail.api.messages.send` | `destructive` | Send an email from an inbox, right away, with files in attachments (base64 content or a url). To prepare one for review use drafts.create. |
| `messages.sendAgentArmorFeedback` | `agentmail.api.messages.sendAgentArmorFeedback` | `write` | Tell AgentMail whether Agent Armor's security verdict on a message was right. |
| `messages.update` | `agentmail.api.messages.update` | `write` | Add or remove labels on a message. Mark as read: remove "unread", add "read". Mark as unread: the reverse. Move to trash: add "trash"; restore: remove it. Archive: AgentMail has no archive folder, so add a label of your own such as "archived" and filter on it. Lists show the change after a second or two. |
| `metrics.queryEvents` | `agentmail.api.metrics.queryEvents` | `read` | Count email events (sent, delivered, bounced, opened and so on) over time. |
| `metrics.queryRates` | `agentmail.api.metrics.queryRates` | `read` | Bounce and complaint rates over time. AgentMail suspends sending when they are too high. |
| `metrics.queryUsage` | `agentmail.api.metrics.queryUsage` | `read` | Storage, message, thread and inbox totals over time. |
| `organizations.get` | `agentmail.api.organizations.get` | `read` | Get the account: its plan, limits (inboxes, domains, daily sends) and how much is used. |
| `organizations.getLabs` | `agentmail.api.organizations.getLabs` | `read` | Show whether the account has joined AgentMail Labs (early features). |
| `organizations.joinLabs` | `agentmail.api.organizations.joinLabs` | `destructive` | Join AgentMail Labs, which switches on early features for every inbox of the account. The API cannot leave again; an admin can in the console. |
| `pods.create` | `agentmail.api.pods.create` | `write` | Create a pod: a separate space with its own inboxes, domains and keys, for example one per customer. |
| `pods.delete` | `agentmail.api.pods.delete` | `destructive` | Delete a pod for good. Delete its inboxes and domains first. |
| `pods.get` | `agentmail.api.pods.get` | `read` | Get a pod. |
| `pods.list` | `agentmail.api.pods.list` | `read` | List pods: separate spaces with their own inboxes, domains and keys. |
| `pods.search` | `agentmail.api.pods.search` | `read` | Search pods by name or client ID. |
| `pollingWebhooks.create` | `agentmail.api.pollingWebhooks.create` | `write` | Create a webhook whose events wait to be read, for a receiver without a public address. |
| `pollingWebhooks.delete` | `agentmail.api.pollingWebhooks.delete` | `destructive` | Delete a polling webhook. |
| `pollingWebhooks.get` | `agentmail.api.pollingWebhooks.get` | `read` | Get a polling webhook. |
| `pollingWebhooks.list` | `agentmail.api.pollingWebhooks.list` | `read` | List polling webhooks. |
| `pollingWebhooks.update` | `agentmail.api.pollingWebhooks.update` | `write` | Change a polling webhook. |
| `smartLabels.delete` | `agentmail.api.smartLabels.delete` | `destructive` | Remove the smart labels set at this level. Labels already on messages stay. |
| `smartLabels.get` | `agentmail.api.smartLabels.get` | `read` | Get the smart labels: labels AgentMail puts on received email by answering a yes/no question about it. |
| `smartLabels.update` | `agentmail.api.smartLabels.update` | `write` | Set the smart labels: labels AgentMail puts on received email by answering a yes/no question about it. This replaces the current list. Needs AgentMail Labs. |
| `threads.delete` | `agentmail.api.threads.delete` | `destructive` | Delete a thread and all its messages for good. To move it to trash instead, add the label "trash" with threads.update. |
| `threads.get` | `agentmail.api.threads.get` | `read` | Get a thread (conversation) with its messages and their text. |
| `threads.getAttachment` | `agentmail.api.threads.getAttachment` | `read` | Get a link to download an attachment of a thread, and its text when AgentMail could read it. |
| `threads.list` | `agentmail.api.threads.list` | `read` | List threads (conversations), newest first, across all inboxes or in one. Filter by labels (such as ["unread"]), senders, recipients, subject or date. |
| `threads.search` | `agentmail.api.threads.search` | `read` | Search threads by sender, recipients, subject and full text, best match first. Spam and trash are left out. |
| `threads.update` | `agentmail.api.threads.update` | `write` | Add or remove labels on a whole thread. Mark as read: remove "unread", add "read". Move to trash: add "trash"; restore: remove it. Archive: add a label of your own such as "archived". Not for threads with 100 or more messages. |
| `webhooks.create` | `agentmail.api.webhooks.create` | `write` | Send events (such as message.received) to a web address. The answer holds the signing secret. |
| `webhooks.delete` | `agentmail.api.webhooks.delete` | `destructive` | Delete a webhook. Its address gets no more events. |
| `webhooks.get` | `agentmail.api.webhooks.get` | `read` | Get a webhook with its signing secret. |
| `webhooks.getHeaders` | `agentmail.api.webhooks.getHeaders` | `read` | Get the extra headers a webhook sends, without the secret values. |
| `webhooks.list` | `agentmail.api.webhooks.list` | `read` | List webhooks. |
| `webhooks.rotateSecret` | `agentmail.api.webhooks.rotateSecret` | `destructive` | Replace a webhook's signing secret and return the new one. The old one also signs for grace_period_seconds (24 hours unless you say otherwise), so the receiver has time to switch. |
| `webhooks.update` | `agentmail.api.webhooks.update` | `write` | Change a webhook: its address, events, inboxes, or switch it on or off. |
| `webhooks.updateHeaders` | `agentmail.api.webhooks.updateHeaders` | `write` | Change the extra headers a webhook sends. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 20 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/agentmail

## License

Apache-2.0

# @corsair-dev/resend

Send and schedule email, run broadcasts to segments, manage contacts, topics, templates, domains, webhooks and API keys, read received email and logs, and work agent inboxes.

## Install

```bash
pnpm add @corsair-dev/resend
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `apiKeys.create` | `resend.api.apiKeys.create` | `destructive` | Create an API key: full_access, or sending_access (send only, optionally from one domain_id). The response holds the token. |
| `apiKeys.delete` | `resend.api.apiKeys.delete` | `destructive` | Remove an existing API key |
| `apiKeys.list` | `resend.api.apiKeys.list` | `read` | Retrieve a list of API keys |
| `apiKeys.update` | `resend.api.apiKeys.update` | `destructive` | Update an existing API key |
| `automations.cancelRun` | `resend.api.automations.cancelRun` | `write` | Stops a running automation run. Steps that have not started yet are skipped. Returns 422 if the run has already finished. |
| `automations.create` | `resend.api.automations.create` | `write` | Create an automation |
| `automations.delete` | `resend.api.automations.delete` | `destructive` | Delete an automation |
| `automations.duplicate` | `resend.api.automations.duplicate` | `write` | Duplicate an automation |
| `automations.get` | `resend.api.automations.get` | `read` | Retrieve a single automation |
| `automations.getRun` | `resend.api.automations.getRun` | `read` | Retrieve a single automation run |
| `automations.list` | `resend.api.automations.list` | `read` | Retrieve a list of automations |
| `automations.listRuns` | `resend.api.automations.listRuns` | `read` | Retrieve a list of automation runs |
| `automations.stop` | `resend.api.automations.stop` | `write` | Stop an automation |
| `automations.update` | `resend.api.automations.update` | `write` | Update an automation |
| `broadcasts.cancel` | `resend.api.broadcasts.cancel` | `write` | Cancels a broadcast that is queued or scheduled. Canceling a queued broadcast stops it mid-send; emails already sent are not affected, but no further emails will go out. |
| `broadcasts.create` | `resend.api.broadcasts.create` | `destructive` | Create a broadcast for a segment: sender, subject, html or text, optional topic. With send true it goes out to the whole segment right away (or at scheduled_at); without it, it stays a draft until broadcasts.send. |
| `broadcasts.delete` | `resend.api.broadcasts.delete` | `destructive` | Remove an existing broadcast that is in the draft status |
| `broadcasts.duplicate` | `resend.api.broadcasts.duplicate` | `write` | Creates a new draft broadcast with the same segment, topic, sender, subject, reply-to, preview text, and content as the source. The copy is named after the source with " (copy)" appended, truncated to 70 characters. |
| `broadcasts.get` | `resend.api.broadcasts.get` | `read` | Retrieve a single broadcast |
| `broadcasts.list` | `resend.api.broadcasts.list` | `read` | Retrieve a list of broadcasts |
| `broadcasts.listClickedLinks` | `resend.api.broadcasts.listClickedLinks` | `read` | Retrieve a broadcast's clicked links |
| `broadcasts.listRecipients` | `resend.api.broadcasts.listRecipients` | `read` | Retrieve the recipients of a broadcast for a given event type, such as who opened, clicked, or bounced. |
| `broadcasts.send` | `resend.api.broadcasts.send` | `destructive` | Send a broadcast to every contact in its segment now, or at scheduled_at. Sent emails cannot be recalled; broadcasts.cancel stops what has not gone out yet. |
| `broadcasts.update` | `resend.api.broadcasts.update` | `write` | Update an existing broadcast |
| `contactProperties.create` | `resend.api.contactProperties.create` | `write` | Create a new contact property |
| `contactProperties.delete` | `resend.api.contactProperties.delete` | `destructive` | Remove an existing contact property |
| `contactProperties.get` | `resend.api.contactProperties.get` | `read` | Retrieve a single contact property |
| `contactProperties.list` | `resend.api.contactProperties.list` | `read` | Retrieve a list of contact properties |
| `contactProperties.update` | `resend.api.contactProperties.update` | `write` | Update an existing contact property |
| `contacts.addToSegment` | `resend.api.contacts.addToSegment` | `write` | Add a contact (by id or email) to a segment. |
| `contacts.create` | `resend.api.contacts.create` | `write` | Create a new contact |
| `contacts.createImport` | `resend.api.contacts.createImport` | `write` | Import contacts from a CSV file (up to 50 MB). column_map, segments and topics are JSON strings, as Resend's form takes them. |
| `contacts.delete` | `resend.api.contacts.delete` | `destructive` | Delete a contact [DESTRUCTIVE · IRREVERSIBLE] |
| `contacts.get` | `resend.api.contacts.get` | `read` | Get info about a contact |
| `contacts.getImport` | `resend.api.contacts.getImport` | `read` | Retrieve a single contact import |
| `contacts.list` | `resend.api.contacts.list` | `read` | List all contacts |
| `contacts.listImports` | `resend.api.contacts.listImports` | `read` | Retrieve a list of contact imports |
| `contacts.listSegments` | `resend.api.contacts.listSegments` | `read` | Retrieve a list of segments for a contact |
| `contacts.listTopics` | `resend.api.contacts.listTopics` | `read` | Retrieve topics for a contact |
| `contacts.removeFromSegment` | `resend.api.contacts.removeFromSegment` | `write` | Take a contact (by id or email) out of a segment. The contact is kept. |
| `contacts.update` | `resend.api.contacts.update` | `write` | Update an existing contact |
| `contacts.updateTopics` | `resend.api.contacts.updateTopics` | `write` | Set a contact's subscription (opt_in or opt_out) for one or more topics. |
| `domains.create` | `resend.api.domains.create` | `write` | Add a new sending domain |
| `domains.createClaim` | `resend.api.domains.createClaim` | `destructive` | Start a claim for a domain that another Resend account has already verified. The domain is recreated under your account with fresh DKIM keys, so the previous account's DNS records cannot be reused. Returns a TXT record to add to your DNS to prove ownership. Uses the same request body as creating a domain. |
| `domains.delete` | `resend.api.domains.delete` | `destructive` | Remove a sending domain [DESTRUCTIVE · IRREVERSIBLE] |
| `domains.enableForge` | `resend.api.domains.enableForge` | `destructive` | Start moving a domain onto Resend Forge. The response holds the DNS changes Forge needs: a Forge record to add, and for a domain that receives email a new receiving MX value that replaces the current MX record (a receive-only domain gets only the MX). Make the changes, run domains.verify with scope ["forge"], and poll domains.get until the new records show verified; sending keeps using the current records meanwhile. Read resend.com/docs/forge before replacing the MX record: it lists what must be true first (such as DKIM verified, so inbound mail is not discarded, and tracking settings). Resend answers forge_unavailable for a domain that cannot use Forge. |
| `domains.get` | `resend.api.domains.get` | `read` | Get info about a sending domain |
| `domains.getClaim` | `resend.api.domains.getClaim` | `read` | Retrieve the latest claim for the placeholder domain created by the claim. |
| `domains.getConnectLink` | `resend.api.domains.getConnectLink` | `read` | Returns a Domain Connect link for a domain. The link opens the domain's DNS provider, where the domain owner signs in and approves the records Resend needs. When Domain Connect can't set up the domain at its DNS provider, the response has `supported: false` and no links. |
| `domains.list` | `resend.api.domains.list` | `read` | List all sending domains |
| `domains.update` | `resend.api.domains.update` | `write` | Update an existing domain |
| `domains.verify` | `resend.api.domains.verify` | `write` | Trigger DNS verification for a domain |
| `domains.verifyClaim` | `resend.api.domains.verifyClaim` | `destructive` | Trigger asynchronous DNS verification and ownership transfer for a domain claim. The claim stays `pending` while verification runs; poll the retrieve endpoint for status. Once `completed`, the transferred domain has new DKIM records that must be added to DNS and verified via the standard domain verify endpoint. |
| `emails.batch` | `resend.api.emails.batch` | `destructive` | Send up to 100 emails in a single API call |
| `emails.cancel` | `resend.api.emails.cancel` | `write` | Cancel a scheduled email |
| `emails.get` | `resend.api.emails.get` | `read` | Get info about a sent email |
| `emails.getAttachment` | `resend.api.emails.getAttachment` | `read` | One attachment of a sent email, with a signed download_url. |
| `emails.list` | `resend.api.emails.list` | `read` | List sent emails |
| `emails.listAttachments` | `resend.api.emails.listAttachments` | `read` | The attachments of a sent email, each with a signed download_url. |
| `emails.metrics` | `resend.api.emails.metrics` | `read` | Account-level email metrics over a date range, optionally broken down by period, domain, email or broadcast. |
| `emails.send` | `resend.api.emails.send` | `destructive` | Send an email to one or more recipients |
| `emails.share` | `resend.api.emails.share` | `destructive` | Create a link to a sent or received email that anyone holding it can open, for expires_in (default and most 48 hours). |
| `emails.update` | `resend.api.emails.update` | `write` | Change when a scheduled email goes out (scheduled_at, ISO 8601). |
| `events.create` | `resend.api.events.create` | `write` | Create an event |
| `events.delete` | `resend.api.events.delete` | `destructive` | Delete an event |
| `events.get` | `resend.api.events.get` | `read` | Retrieve a single event |
| `events.list` | `resend.api.events.list` | `read` | Retrieve a list of events |
| `events.send` | `resend.api.events.send` | `destructive` | Send an event for a contact (by email or contact id) to start the automations listening for it. Those automations can email the contact. |
| `events.update` | `resend.api.events.update` | `write` | Update an event |
| `inboxes.addThreadLabels` | `resend.api.inboxes.addThreadLabels` | `write` | Applies one or more labels to the thread. Labels already on the thread stay on it. The response lists every label on the thread after the change. A label ID that is not a label of the inbox returns a 404 `Label not found.`, and nothing changes. A thread that does not exist in the inbox returns a 404 `Thread not found.`. To replace the labels of the thread, use the set thread labels endpoint. |
| `inboxes.create` | `resend.api.inboxes.create` | `write` | Creates an inbox that sends and receives email at an address on one of your domains. The domain must belong to the team. Without `forwarding`, the domain must have receiving enabled, with DKIM and SPF verified and the inbound MX record verified or pending. With `forwarding` set to `true`, the domain only needs DKIM and SPF verified for sending, and Resend generates a `receiving_address` on the team inbound domain, and a team without an inbound domain gets a 422. A domain that does not meet these rules returns a 422 validation_error. An address or receiving address that is already in use returns a 409. A team that has reached the inbox limit of its plan returns a 403 validation_error. A blocked account returns a 451. |
| `inboxes.createDraft` | `resend.api.inboxes.createDraft` | `write` | Creates an unsent draft on the inbox. Omit `thread_id` and `reply_to_email_id` for a draft that starts a new thread. Pass both together for a reply draft in an existing thread. A reply draft without `to` is addressed to the sender of the email it replies to, or to its Reply-To when set. For an email the inbox sent, it defaults to that email's `to` recipients. Send `to: []` to leave it empty. At least one of `to`, `cc`, `bcc`, `subject`, `text`, `html` or `attachments` must be non-empty. The combined recipients of `to`, `cc` and `bcc` cannot exceed 50. Attachments are stored on the draft, so a `path` file is downloaded when the request is made. Returns 201 for a new draft. Only one unsent reply draft can target an email, so a reply draft request for an email that already has one returns 200 with the ID of the existing draft. |
| `inboxes.createLabel` | `resend.api.inboxes.createLabel` | `write` | A label is a named, colored tag that belongs to one inbox. An inbox can have at most 100 labels. Label names are unique per inbox, compared without case. A duplicate name or a full inbox returns a 422 validation_error. |
| `inboxes.delete` | `resend.api.inboxes.delete` | `destructive` | Removes the inbox. An inbox that does not exist or was already removed returns a 404 not_found. |
| `inboxes.deleteDraft` | `resend.api.inboxes.deleteDraft` | `destructive` | Discards an unsent draft. A draft that was already sent, or that changed during the request, returns a 409. |
| `inboxes.deleteLabel` | `resend.api.inboxes.deleteLabel` | `destructive` | Deletes the label and removes it from every thread that carries it. |
| `inboxes.forwardThreadEmail` | `resend.api.inboxes.forwardThreadEmail` | `destructive` | Forward an email from an inbox thread to new recipients, sent right away (no draft). |
| `inboxes.get` | `resend.api.inboxes.get` | `read` | Retrieve a single inbox by ID or email address |
| `inboxes.getAgent` | `resend.api.inboxes.getAgent` | `read` | Returns the agent settings of the inbox. An inbox without a configured agent returns empty settings: `instructions` and `tone` are null and `actions` is an empty array. |
| `inboxes.getDraft` | `resend.api.inboxes.getDraft` | `read` | Retrieve a single draft |
| `inboxes.getThread` | `resend.api.inboxes.getThread` | `read` | Returns the thread summary. The emails in the thread are listed with the list thread emails endpoint. |
| `inboxes.getThreadEmail` | `resend.api.inboxes.getThreadEmail` | `read` | Retrieve a single thread email |
| `inboxes.list` | `resend.api.inboxes.list` | `read` | Returns the inboxes of the team, newest first. The list items carry fewer fields than a single inbox. Retrieve an inbox to get all its fields. The `after` and `before` cursors take an inbox ID, and only one of them can be passed, or the request returns a 422. A value that is not a UUID returns a 422, and an unknown ID returns a 404. |
| `inboxes.listDrafts` | `resend.api.inboxes.listDrafts` | `read` | Returns the unsent drafts on the inbox, most recently updated first. The `after` and `before` cursors take a Draft ID from the current page, and only one of them can be passed. A cursor that is not a UUID, or both cursors together, return a 422. A cursor that is not an unsent draft on this inbox returns a 404. |
| `inboxes.listLabels` | `resend.api.inboxes.listLabels` | `read` | Returns every label on the inbox, oldest first. The list is not paginated. |
| `inboxes.listThreadEmails` | `resend.api.inboxes.listThreadEmails` | `read` | Returns the messages of a thread, oldest first. Pass the `id` of the last message as `after` to get the next, newer page. Pass the `id` of the first message as `before` to get the previous, older page. Passing both `after` and `before`, or a cursor that is not a UUID, returns a 422. A cursor that is not a message of the thread returns a 404. |
| `inboxes.listThreads` | `resend.api.inboxes.listThreads` | `read` | Returns the threads in an inbox, most recently active first. A thread is a conversation made up of one or more emails. The `after` and `before` cursors take a thread ID, and only one of them can be passed. A cursor that is not a UUID, such as a date, returns a 422 validation_error. A cursor thread that is not in the selected folders returns a 404. To find threads by text, sender, recipient, attachment, or date, use the search threads endpoint. |
| `inboxes.removeThreadLabel` | `resend.api.inboxes.removeThreadLabel` | `write` | Takes one label off the thread. The label itself is kept, and stays on every other thread that carries it. To delete the label, use the remove inbox label endpoint. The response lists every label on the thread after the change. A label that is not on the thread returns a 200 with the current labels. A label ID that is not a label of the inbox returns a 404 `Label not found.`. A thread that does not exist in the inbox returns a 404 `Thread not found.`. |
| `inboxes.replyToThreadEmail` | `resend.api.inboxes.replyToThreadEmail` | `destructive` | Reply to an email in an inbox thread, sent from the inbox address right away (no draft). |
| `inboxes.searchThreads` | `resend.api.inboxes.searchThreads` | `read` | Finds threads by the text of their emails, who sent or received them, whether they have attachments, and their dates. Results are ordered by latest activity, newest first, and paginate like the list threads endpoint, so a cursor that is not a thread ID returns a 422. Search can be up to about a minute behind new emails. Different parameters combine, so a thread must match all of them. `folders`, `labels`, and `read` apply to the thread. `query`, `from`, `to`, `cc`, `bcc`, `has_attachment`, `start_date`, and `end_date` must all match the same email in the thread. When any of these email filters is set, the matching email must itself be in one of `folders`. For `sent`, that means an email the inbox sent. When more than 10,000 threads match, search covers the 10,000 with the newest matching email. |
| `inboxes.sendDraft` | `resend.api.inboxes.sendDraft` | `destructive` | Send a draft from its inbox address. A reply draft goes into its thread. |
| `inboxes.setThreadLabels` | `resend.api.inboxes.setThreadLabels` | `write` | Replaces every label on the thread with the given labels, in one atomic change. Labels on the thread that are not in the list are taken off it. The labels themselves are kept. An empty array takes every label off the thread. The response lists every label on the thread after the change. A label ID that is not a label of the inbox returns a 404 `Label not found.`, and nothing changes. A thread that does not exist in the inbox returns a 404 `Thread not found.`. |
| `inboxes.trashThread` | `resend.api.inboxes.trashThread` | `write` | Move an inbox thread to trash. Resend deletes it after 30 days; until then inboxes.updateThread with folder inbox brings it back. |
| `inboxes.update` | `resend.api.inboxes.update` | `write` | Updates the internal name of the inbox or the name recipients see when mail is sent from it. At least one of `name` or `from_name` is required. |
| `inboxes.updateAgent` | `resend.api.inboxes.updateAgent` | `write` | Updates the agent settings of the inbox. The agent is created when the inbox has none. Omitted fields keep their current value. |
| `inboxes.updateDraft` | `resend.api.inboxes.updateDraft` | `write` | Updates the content of an unsent draft. Omitted fields are left unchanged. Send at least one of `to`, `cc`, `bcc`, `subject`, `text`, `html` or `attachments`. Sending `attachments` replaces every attachment on the draft. A request that sets `text` or `html` replaces the whole body. The body part you omit from that request becomes `null`. The merged draft must still contain at least one non-empty field, and its combined recipients cannot exceed 50. A draft that was already sent, or that changed during the request, returns a 409. The response holds only the Draft ID. Retrieve the draft to read its content. |
| `inboxes.updateLabel` | `resend.api.inboxes.updateLabel` | `write` | Renames or recolors a label. Omitted fields keep their current value. A new name must not match another label on the inbox, compared without case, or the request returns a 422 validation_error. |
| `inboxes.updateThread` | `resend.api.inboxes.updateThread` | `write` | Marks a thread read or unread, or moves it to a folder. At least one of `read` or `folder` is required. To change the labels of a thread, use the add, set, and remove thread labels endpoints. This endpoint ignores the removed `add_label_ids` and `remove_label_ids` fields, so a body with only those fields returns a 422 validation_error. Moving a thread out of `trash` restores it and clears its deletion deadline. The changes apply in this order: `read`, then `folder`. They are not atomic. |
| `logs.get` | `resend.api.logs.get` | `read` | Retrieve a single log |
| `logs.list` | `resend.api.logs.list` | `read` | Retrieve a list of logs |
| `oauthGrants.list` | `resend.api.oauthGrants.list` | `read` | Retrieve a list of OAuth grants |
| `oauthGrants.revoke` | `resend.api.oauthGrants.revoke` | `destructive` | Revoke an OAuth grant |
| `receivedEmails.get` | `resend.api.receivedEmails.get` | `read` | Retrieve a single received email |
| `receivedEmails.getAttachment` | `resend.api.receivedEmails.getAttachment` | `read` | One attachment of a received email, with a signed download_url. |
| `receivedEmails.list` | `resend.api.receivedEmails.list` | `read` | Emails Resend received on your receiving domains. Filter by to and a date range; page with after or before. |
| `receivedEmails.listAttachments` | `resend.api.receivedEmails.listAttachments` | `read` | The attachments of a received email, each with a signed download_url. |
| `segments.create` | `resend.api.segments.create` | `write` | Create a new segment |
| `segments.delete` | `resend.api.segments.delete` | `destructive` | Remove an existing segment |
| `segments.get` | `resend.api.segments.get` | `read` | Retrieve a single segment |
| `segments.list` | `resend.api.segments.list` | `read` | Retrieve a list of segments |
| `segments.listContacts` | `resend.api.segments.listContacts` | `read` | Retrieve a list of contacts in a segment |
| `segments.update` | `resend.api.segments.update` | `write` | Update an existing segment |
| `suppressions.add` | `resend.api.suppressions.add` | `write` | Stop all email from this account to an address. |
| `suppressions.batchAdd` | `resend.api.suppressions.batchAdd` | `write` | Add up to 100 suppressions at once |
| `suppressions.batchRemove` | `resend.api.suppressions.batchRemove` | `destructive` | Allow email again to up to 100 suppressed addresses. |
| `suppressions.get` | `resend.api.suppressions.get` | `read` | Retrieve a single suppression by ID or email |
| `suppressions.list` | `resend.api.suppressions.list` | `read` | Retrieve a list of suppressions |
| `suppressions.remove` | `resend.api.suppressions.remove` | `destructive` | Allow email to a suppressed address again (by id or email). |
| `templates.create` | `resend.api.templates.create` | `write` | Create a template |
| `templates.delete` | `resend.api.templates.delete` | `destructive` | Remove an existing template |
| `templates.duplicate` | `resend.api.templates.duplicate` | `write` | Duplicate a template |
| `templates.get` | `resend.api.templates.get` | `read` | Retrieve a single template |
| `templates.list` | `resend.api.templates.list` | `read` | Retrieve a list of templates |
| `templates.publish` | `resend.api.templates.publish` | `write` | Publish a template |
| `templates.update` | `resend.api.templates.update` | `write` | Update an existing template |
| `topics.create` | `resend.api.topics.create` | `write` | Create a new topic |
| `topics.delete` | `resend.api.topics.delete` | `destructive` | Remove an existing topic |
| `topics.get` | `resend.api.topics.get` | `read` | Retrieve a single topic |
| `topics.list` | `resend.api.topics.list` | `read` | Retrieve a list of topics |
| `topics.update` | `resend.api.topics.update` | `write` | Update an existing topic |
| `usage.get` | `resend.api.usage.get` | `read` | Retrieve your account's current usage and plan limits. |
| `webhooks.create` | `resend.api.webhooks.create` | `write` | Register an endpoint for Resend events (email.sent, email.delivered, ...). The response holds the signing secret. |
| `webhooks.delete` | `resend.api.webhooks.delete` | `destructive` | Remove an existing webhook |
| `webhooks.get` | `resend.api.webhooks.get` | `read` | Retrieve a single webhook |
| `webhooks.getEvent` | `resend.api.webhooks.getEvent` | `read` | Retrieve a single webhook event |
| `webhooks.list` | `resend.api.webhooks.list` | `read` | Retrieve a list of webhooks |
| `webhooks.listEventAttempts` | `resend.api.webhooks.listEventAttempts` | `read` | Retrieve a list of webhook event attempts |
| `webhooks.listEvents` | `resend.api.webhooks.listEvents` | `read` | Retrieve a list of webhook events |
| `webhooks.replayEvent` | `resend.api.webhooks.replayEvent` | `write` | Queues one more delivery of the event to the webhook. The event must be retrievable through the get event endpoint and the webhook must be enabled; a disabled webhook returns a 422 validation_error. A manual replay does not schedule automatic retries. |
| `webhooks.rotateSigningSecret` | `resend.api.webhooks.rotateSigningSecret` | `destructive` | Make a new signing secret for a webhook and return it. The old one keeps verifying for 24 hours; the receiver must switch before then. |
| `webhooks.update` | `resend.api.webhooks.update` | `write` | Update an existing webhook |

## Auth

A Resend API key by default. Use `resend({ authType: 'managed' })` to let people sign in with Resend through Corsair Hub, or `resend({ authType: 'oauth_2' })` for your own Resend OAuth client.

## Webhooks

Handles 16 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/resend

## License

Apache-2.0

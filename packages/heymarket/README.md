# @corsair-dev/heymarket

Manage Heymarket messaging, contacts, inboxes, and conversations.

## Install

```bash
pnpm add @corsair-dev/heymarket
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `agentActivity.list` | `heymarket.api.agentActivity.list` | `read` | Read current AI Agent activity for a conversation the specified user can access. If the response reports `episode.changed`, restart with `cursor=0` and omit `work_item_id`. |
| `contactChannels.create` | `heymarket.api.contactChannels.create` | `write` | Add a new channel (phone, email, etc.) to an existing contact. |
| `contactChannels.delete` | `heymarket.api.contactChannels.delete` | `destructive` | Delete a specific channel from a contact by channel type. |
| `contactChannels.get` | `heymarket.api.contactChannels.get` | `read` | Retrieve a specific channel of a contact by channel type. |
| `contactChannels.list` | `heymarket.api.contactChannels.list` | `read` | Retrieve all channels associated with a contact. |
| `contactChannels.update` | `heymarket.api.contactChannels.update` | `write` | Update an existing channel on a contact. |
| `contactFields.createMany` | `heymarket.api.contactFields.createMany` | `write` | Create one or more contact custom fields for your team. |
| `contactFields.list` | `heymarket.api.contactFields.list` | `read` | Get all your contact custom fields for your team. Does not use pagination. Request consists of an empty JSON body. |
| `contacts.count` | `heymarket.api.contacts.count` | `read` | Get the count of all contacts from a team that would be returned with the query parameters provided. |
| `contacts.create` | `heymarket.api.contacts.create` | `destructive` | Create a new contact. At least one contact channel must be provided. |
| `contacts.createMany` | `heymarket.api.contacts.createMany` | `destructive` | Bulk create or update contacts. Contacts with a `contact_id` will be updated; those without will be created. `is_opted_out` is applied only to contacts being created and ignored for contacts being updated; use `POST /v1/contact/set_status` to change opt-out status. |
| `contacts.createPhone` | `heymarket.api.contacts.createPhone` | `destructive` | Create a contact in your team. |
| `contacts.createPhones` | `heymarket.api.contacts.createPhones` | `destructive` | Create contacts in batch, optionally overwriting any existing records. Any records that were unable to be created (or updated if overwrite = true) will be returned in the response body. |
| `contacts.delete` | `heymarket.api.contacts.delete` | `destructive` | Delete a contact by their UUID. |
| `contacts.deleteById` | `heymarket.api.contacts.deleteById` | `destructive` | Delete a Contact by its ID. |
| `contacts.deleteMany` | `heymarket.api.contacts.deleteMany` | `destructive` | Bulk delete contacts by their IDs. Provide an `id` channel type in `contact_channels` with a list of contact UUIDs in `channel_ids`. |
| `contacts.get` | `heymarket.api.contacts.get` | `read` | Retrieve a contact by their UUID. |
| `contacts.getById` | `heymarket.api.contacts.getById` | `read` | Get a Contact by its ID. |
| `contacts.list` | `heymarket.api.contacts.list` | `read` | Fetch a paginated list of contacts. |
| `contacts.listByCursor` | `heymarket.api.contacts.listByCursor` | `read` | Get all the contacts for a team. Requires paginating to fetch all. Sending a request with empty JSON body will return the 30 most recent Contacts. |
| `contacts.lookup` | `heymarket.api.contacts.lookup` | `read` | Fetch a contact by phone number, or by the combination of `type` and `external_id`. |
| `contacts.search` | `heymarket.api.contacts.search` | `read` | Search contacts by channel value (phone, email, etc.) or by a structured filter grammar. `contact_channels` and `filters` are mutually exclusive search modes; supplying both is rejected with `contact_channels_and_filters`. |
| `contacts.update` | `heymarket.api.contacts.update` | `destructive` | Update an existing contact by their UUID. |
| `contacts.updateById` | `heymarket.api.contacts.updateById` | `destructive` | Update a Contact by its ID. |
| `contactStatus.get` | `heymarket.api.contactStatus.get` | `read` | Get the status of a given contact to see if they are unsubscribed and/or blocked. |
| `contactStatus.update` | `heymarket.api.contactStatus.update` | `destructive` | Set the status for a contact. |
| `conversations.close` | `heymarket.api.conversations.close` | `write` | Mark the conversation as closed/archived. #### Request body attributes |
| `conversations.count` | `heymarket.api.conversations.count` | `read` | Get the count of all conversations from a team that would be returned with the query parameters provided. |
| `conversations.get` | `heymarket.api.conversations.get` | `read` | Get Conversation by ID #### Request body attributes |
| `conversations.list` | `heymarket.api.conversations.list` | `read` | Get all the conversations for a team. Requires paginating to fetch all. |
| `conversations.markRead` | `heymarket.api.conversations.markRead` | `write` | Mark the conversation as read #### Request body attributes |
| `conversations.markUnread` | `heymarket.api.conversations.markUnread` | `write` | Mark the conversation as unread #### Request body attributes |
| `conversations.open` | `heymarket.api.conversations.open` | `write` | Mark the conversation as open. #### Request body attributes |
| `conversations.reassign` | `heymarket.api.conversations.reassign` | `destructive` | Reassign conversation to another user |
| `conversations.transfer` | `heymarket.api.conversations.transfer` | `destructive` | Transfer Conversation to another inbox. Conversations currently cannot be transferred to an inbox where the conversation already exists. Only SMS chats are currently supported to be transferred. #### Request body attributes |
| `inboxes.list` | `heymarket.api.inboxes.list` | `read` | Get all the Inbox objects associated with your team. |
| `inboxes.updateMembers` | `heymarket.api.inboxes.updateMembers` | `destructive` | Add users to an inbox and remove users from it, by email, and assign or unassign user groups by id. Only inbox membership changes: no user is created, invited to the team, or removed from the team, and no group or its members are changed. |
| `links.create` | `heymarket.api.links.create` | `destructive` | Create a tracked short URL for a destination URL. The link is owned by the team identified by your API credentials. |
| `links.createMany` | `heymarket.api.links.createMany` | `destructive` | Create up to 5 tracked short URLs in one request. Validation is all-or-nothing: if any item is invalid, no links are created. |
| `links.delete` | `heymarket.api.links.delete` | `destructive` | Delete a link by its ID. IDs belonging to other teams return `404`. |
| `links.get` | `heymarket.api.links.get` | `read` | Fetch a link by its ID. IDs belonging to other teams return `404`. |
| `links.getByCode` | `heymarket.api.links.getByCode` | `read` | Fetch a link by its short code. Short codes belonging to other teams return `404`. |
| `links.list` | `heymarket.api.links.list` | `read` | Get your team's links, newest first by default. Requires paginating to fetch all. Sending a request with an empty body (or empty JSON object) returns the first page of 20 links. |
| `links.update` | `heymarket.api.links.update` | `destructive` | Change the destination URL of an existing short link. The short URL keeps its code; future clicks redirect to the new destination. |
| `lists.count` | `heymarket.api.lists.count` | `read` | Count the lists that `POST /v2/lists/paginate` would return for the same request body. Replaces the deprecated `POST /v1/lists/count`. |
| `lists.create` | `heymarket.api.lists.create` | `write` | Create a new list in your team. Supports both legacy phone-based lists and omnichannel contact-based lists. |
| `lists.delete` | `heymarket.api.lists.delete` | `destructive` | Delete a list by its ID, or with `contact_ids` remove only those contacts from it. Removing contacts from a dynamic list is refused with 409 `dynamic_list_read_only`; deleting a dynamic list works. |
| `lists.list` | `heymarket.api.lists.list` | `read` | Paginate the lists in your team. Replaces the deprecated `POST /v1/lists`: same request body, same response shape. Sending an empty JSON body returns the 30 most recently updated live lists. |
| `lists.search` | `heymarket.api.lists.search` | `read` | Search the lists in your team by name. |
| `lists.update` | `heymarket.api.lists.update` | `destructive` | Update a contact list. Setting contacts, phones, or emails replaces that recipient set. Use the add and remove fields for incremental changes. |
| `messages.count` | `heymarket.api.messages.count` | `read` | Get the count of all messages for a team that would be returned with the query parameters provided. |
| `messages.getHistory` | `heymarket.api.messages.getHistory` | `read` | Get 50 recent messages from a conersation with a target phone number. |
| `messages.list` | `heymarket.api.messages.list` | `read` | Get all the messages for a team. Requires paginating to fetch all. Sending a request with empty JSON body will return the 30 most recent messages. To paginate the message send the last timestamp of the last message received in the `created_at` attribute. |
| `messages.send` | `heymarket.api.messages.send` | `destructive` | Send an SMS or MMS to a contact, group, or list, or add a private comment. A bulk send can incur a message charge for each recipient. |
| `messages.sendEmail` | `heymarket.api.messages.sendEmail` | `destructive` | Send a 1:1 email message to an individual contact or existing conversation. |
| `messages.toggleHidden` | `heymarket.api.messages.toggleHidden` | `write` | Hide or unhide a message. Each call flips the message's `hidden` flag: a visible message becomes hidden, and a hidden message becomes visible again. There are no separate hide and unhide routes, and the call is not idempotent. Read the message's current `hidden` value from `GET /v1/messages` or `POST /v1/messages/all` before you call it, then check `hidden` in the response to confirm the new state. |
| `scheduledMessages.create` | `heymarket.api.scheduledMessages.create` | `destructive` | Create a scheduled message to a contact or list. Delivery can incur a message charge for each recipient. |
| `scheduledMessages.delete` | `heymarket.api.scheduledMessages.delete` | `destructive` | Delete a schedule based on its ID. |
| `scheduledMessages.get` | `heymarket.api.scheduledMessages.get` | `read` | Get an existing schedule by its ID. |
| `scheduledMessages.update` | `heymarket.api.scheduledMessages.update` | `destructive` | Update a schedule based on a schedule JSON. Delivery can incur a message charge for each recipient. |
| `subscriptions.count` | `heymarket.api.subscriptions.count` | `read` | Count of opt-out rows (live rows and tombstones) for the team, matching exactly the rows `/v1/unsubscribed_numbers` returns for the same cursor. Send an empty body `{}` for the total, or the same `date` / `id` you would send to the feed to count only what remains after that cursor — useful for sizing the work still to sync. |
| `subscriptions.list` | `heymarket.api.subscriptions.list` | `read` | Paginated sync feed of the team's opt-out rows. The feed includes both live rows and tombstones: rows that were re-subscribed are soft-deleted and remain visible here (and only here) so an external sync service can observe re-subscribes. |
| `subscriptions.lookupMany` | `heymarket.api.subscriptions.lookupMany` | `read` | Check the opt-out status of one or more phone numbers. |
| `subscriptions.subscribe` | `heymarket.api.subscriptions.subscribe` | `destructive` | Opt a phone number back in ("subscribe"). |
| `subscriptions.unsubscribe` | `heymarket.api.subscriptions.unsubscribe` | `destructive` | Opt a phone number out of messaging. |
| `subscriptions.unsubscribeMany` | `heymarket.api.subscriptions.unsubscribeMany` | `destructive` | Opt many phone numbers out of messaging in a single request (bulk equivalent of `POST /v1/unsubscribe`). |
| `surveys.get` | `heymarket.api.surveys.get` | `read` | Get the Survey object for a given ID. |
| `surveys.list` | `heymarket.api.surveys.list` | `read` | Get all the Surveys in the team, ordered by last created descending. Requires paginating to fetch all. Sending a request with empty JSON body will return the most recent 30 Surveys. |
| `tags.create` | `heymarket.api.tags.create` | `write` | Create a tag in the team. |
| `tags.delete` | `heymarket.api.tags.delete` | `destructive` | Delete a tag by its ID. |
| `tags.get` | `heymarket.api.tags.get` | `read` | Get a tag by its ID. |
| `tags.list` | `heymarket.api.tags.list` | `read` | Get all the tags in the team. Requires paginating to fetch all. Sending a request with empty JSON body will return the most recent 30 Tags. #### Request body attributes \| Attributes \| Description \| \| --- \| --- \| \| `date` \| **string (optional)** <br> Last timestamp, usually `updated` attribute of last returned item from request.<br>RFC 3339  format.\| |
| `teams.get` | `heymarket.api.teams.get` | `read` | Get the object of the Heymarket team. |
| `templates.create` | `heymarket.api.templates.create` | `write` | Create a template in the team. |
| `templates.delete` | `heymarket.api.templates.delete` | `destructive` | Delete a template by its ID. |
| `templates.get` | `heymarket.api.templates.get` | `read` | Get a template by its ID. |
| `templates.list` | `heymarket.api.templates.list` | `read` | Get all the templates in the team. Requires paginating to fetch all. Sending a request with empty JSON body will return the most recent 30 Templates. |
| `templates.update` | `heymarket.api.templates.update` | `destructive` | Update a template in your team based on its ID. |
| `userGroups.list` | `heymarket.api.userGroups.list` | `read` | List the user groups in your team, each with its members. |
| `users.updateMany` | `heymarket.api.users.updateMany` | `destructive` | Update User objects associated with your team. The name, email and phone of a user who also belongs to another team are left unchanged; the user's role in your team is still updated. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 16 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/heymarket

## License

Apache-2.0

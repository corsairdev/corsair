# @corsair-dev/cleverreach

Manage CleverReach receiver groups (mailing lists), receivers with their attributes, tags, events and orders, segments (filters), the blacklist, mailings and templates, reports, bounces, signup flows and webhooks through the CleverReach REST API v3 and Flows API.

## Install

```bash
pnpm add @corsair-dev/cleverreach
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `cleverreach.api.account.get` | `read` | Returns the CleverReach account the token belongs to: customer ID, company, contact name, email, address, phone and login domain. |
| `attributes.create` | `cleverreach.api.attributes.create` | `write` | Creates an attribute (custom receiver field): global, or local to the group in `group_id`. `name` and `type` (text, number, gender or date) are required. |
| `attributes.delete` | `cleverreach.api.attributes.delete` | `destructive` | Deletes an attribute with its value on every receiver. It can't be undone. |
| `attributes.get` | `cleverreach.api.attributes.get` | `read` | Returns one attribute: name, type, description, preview and default value, and its group for a local one. |
| `attributes.getLimits` | `cleverreach.api.attributes.getLimits` | `read` | Returns how many attributes the account has, the most it can have, how many are left and whether it can create more. |
| `attributes.list` | `cleverreach.api.attributes.list` | `read` | Lists attributes: the global ones shared by every group, or a group's local ones with `group_id`. |
| `attributes.update` | `cleverreach.api.attributes.update` | `write` | Changes an attribute's type, description, preview value or group. Its name can't change. |
| `blacklist.add` | `cleverreach.api.blacklist.add` | `write` | Adds an email address to the account-wide blacklist with an optional comment, so no mailing reaches it. |
| `blacklist.addMany` | `cleverreach.api.blacklist.addMany` | `write` | Adds several email addresses to the account-wide blacklist at once; `items` holds one object per address with `email` and an optional `comment`. Returns how many were imported, skipped and failed. |
| `blacklist.clear` | `cleverreach.api.blacklist.clear` | `destructive` | Removes every entry from the account-wide blacklist, so mailings can reach all of those addresses again. It can't be undone. An empty blacklist answers 404 `Not Found`. |
| `blacklist.filterEmails` | `cleverreach.api.blacklist.filterEmails` | `read` | Returns the emails from `emails` that are not blacklisted; with a `group_id`, the group's own blocklist counts too, and `invert` returns the blacklisted ones instead. |
| `blacklist.get` | `cleverreach.api.blacklist.get` | `read` | Returns one blacklisted email address with its comment and the time it was added; 404 when the address isn't on the blacklist. |
| `blacklist.list` | `cleverreach.api.blacklist.list` | `read` | Lists the account-wide blacklist: each email with its comment, the time it was added and whether CleverReach added it itself; `search` filters, `pagesize` and `page` page. |
| `blacklist.remove` | `cleverreach.api.blacklist.remove` | `destructive` | Removes an email address from the account-wide blacklist, so mailings can reach it again. |
| `blacklist.removeMany` | `cleverreach.api.blacklist.removeMany` | `destructive` | Removes several email addresses from the account-wide blacklist at once, so mailings can reach them again; `list` holds the addresses. |
| `blacklist.update` | `cleverreach.api.blacklist.update` | `write` | Changes the comment of a blacklisted email address (the email identifies the entry). |
| `bounces.list` | `cleverreach.api.bounces.list` | `read` | Lists the account's bounces with the email, category (hardbounce, softbounce, blocked, delayed or spam), whether a mailing or a double opt-in mail caused it, and that mailing's or form's ID. |
| `filters.create` | `cleverreach.api.filters.create` | `write` | Creates a saved filter (segment) in a group. `rules` are objects with `field` (email, source, registered, activated, an attribute name...), `logic` (eq, neq, sm, bg, isnull, notisnull, contains, begins, ends) and `condition`; `operator` AND (default) or OR combines them. |
| `filters.delete` | `cleverreach.api.filters.delete` | `destructive` | Deletes a saved filter (segment) from a group. It can't be undone. |
| `filters.get` | `cleverreach.api.filters.get` | `read` | Returns one saved filter (segment) of a group with its rules and operator. |
| `filters.getCount` | `cleverreach.api.filters.getCount` | `read` | Returns how many receivers of the group a saved filter matches. |
| `filters.getStats` | `cleverreach.api.filters.getStats` | `read` | Returns a group's receiver statistics counted over the receivers a saved filter matches. |
| `filters.list` | `cleverreach.api.filters.list` | `read` | Lists a group's saved filters (segments) with their names, rules and operator. |
| `filters.listReceivers` | `cleverreach.api.filters.listReceivers` | `read` | Lists the receivers a saved filter matches, with paging (`pagesize`, zero-based `page`). |
| `filters.preview` | `cleverreach.api.filters.preview` | `read` | Returns the receivers of `groups` that match `rules` without saving a filter: the rules take the same `field`, `logic` and `condition` as filters.create. Pages with `pagesize` and zero-based `page`. |
| `filters.previewStats` | `cleverreach.api.filters.previewStats` | `read` | Returns receiver statistics for `groups` filtered by `rules` without saving a filter (rules as in filters.create). |
| `filters.update` | `cleverreach.api.filters.update` | `write` | Changes a saved filter's name, description, rules or operator; rules take the same `field`, `logic` and `condition` as filters.create. |
| `flows.create` | `cleverreach.api.flows.create` | `destructive` | Creates a flow (a signup or unsubscribe form with its pages and double opt-in mail) from a `playbook` such as subscribe_embedded; `setup` takes `groupid` (the group signups join), `sender_email`, `sender_name`, `domain` (flow.cleverreach.com) and `source`. Its public signup page is live at once, without auth. |
| `flows.delete` | `cleverreach.api.flows.delete` | `destructive` | Deletes a flow; its form stops accepting signups. It can't be undone. |
| `flows.get` | `cleverreach.api.flows.get` | `read` | Returns one flow: name, description, playbook, setup (group, sender, domain, language) and the settings of each step (form, confirmation email and pages). |
| `flows.getCaptchaDifficulty` | `cleverreach.api.flows.getCaptchaDifficulty` | `read` | Returns the captcha difficulty a flow's form uses. |
| `flows.getEmbedCode` | `cleverreach.api.flows.getEmbedCode` | `read` | Returns the HTML code that embeds a flow's form on a website. |
| `flows.getSettings` | `cleverreach.api.flows.getSettings` | `read` | Returns the settings of one step of a flow (a form, page or email in its playbook). |
| `flows.list` | `cleverreach.api.flows.list` | `read` | Lists the account's flows: signup and unsubscribe forms with their landing pages and double opt-in emails, which replace the old forms. |
| `flows.listHistory` | `cleverreach.api.flows.listHistory` | `read` | Lists a flow's saved earlier versions, with the IDs flows.restoreVersion takes. |
| `flows.resetCaptchaDifficulty` | `cleverreach.api.flows.resetCaptchaDifficulty` | `destructive` | Removes a flow's custom captcha difficulty, so the form goes back to the default. |
| `flows.restoreVersion` | `cleverreach.api.flows.restoreVersion` | `destructive` | Restores a flow to one of its earlier versions from flows.listHistory, replacing its current settings. |
| `flows.setCaptchaDifficulty` | `cleverreach.api.flows.setCaptchaDifficulty` | `destructive` | Sets a custom captcha difficulty for a flow's public signup form. A lower difficulty lets more automated signups through, and each one gets a double opt-in email from the account. |
| `groups.addToBlacklist` | `cleverreach.api.groups.addToBlacklist` | `write` | Adds an email address to one group's blocklist, so that group's mailings skip it. |
| `groups.clear` | `cleverreach.api.groups.clear` | `destructive` | Deletes every receiver in a group but keeps the group and its settings. It can't be undone. |
| `groups.create` | `cleverreach.api.groups.create` | `write` | Creates a group (receiver list). `name` is required; `receiver_info` describes who is on it, `locked` protects the group from being deleted, `backup` keeps a backup and `imprint` takes an imprint ID (imprints.list). |
| `groups.createAttribute` | `cleverreach.api.groups.createAttribute` | `write` | Creates a local attribute (custom receiver field) in one group. `name` and `type` (text, number, gender or date) are required. |
| `groups.delete` | `cleverreach.api.groups.delete` | `destructive` | Deletes a group (receiver list) with its receivers. It can't be undone. |
| `groups.deleteAttribute` | `cleverreach.api.groups.deleteAttribute` | `destructive` | Deletes a local attribute from a group, with its value on every receiver there. It can't be undone. |
| `groups.get` | `cleverreach.api.groups.get` | `read` | Returns one group (receiver list): name, receiver info, locked and backup flags, and its dates. |
| `groups.getAdvancedStats` | `cleverreach.api.groups.getAdvancedStats` | `read` | Returns a group's detailed statistics, such as receiver growth and quality, beyond groups.getStats. A group with no mailing history answers 404 `Not Found: No stats found`. |
| `groups.getStats` | `cleverreach.api.groups.getStats` | `read` | Returns a group's receiver counts (total, active, inactive, bounced), average points, quality and order count. |
| `groups.list` | `cleverreach.api.groups.list` | `read` | Lists the account's groups (receiver lists): name, receiver info, locked and backup flags, imprint, and the created, changed and last-mailing times; `search` filters by name, `order` sorts by created or changed date. |
| `groups.listAttributes` | `cleverreach.api.groups.listAttributes` | `read` | Lists a group's local attributes (custom receiver fields that exist only in that group) with their names, types and default values. |
| `groups.listBasic` | `cleverreach.api.groups.listBasic` | `read` | Lists the account's groups (receiver lists) with fewer fields than groups.list, for picking a group ID quickly. |
| `groups.listBlacklist` | `cleverreach.api.groups.listBlacklist` | `read` | Lists the email addresses on one group's blocklist (a group-only blacklist, on top of the account-wide one). |
| `groups.removeFromBlacklist` | `cleverreach.api.groups.removeFromBlacklist` | `destructive` | Removes an email address from one group's blocklist, so that group's mailings can reach it again. |
| `groups.update` | `cleverreach.api.groups.update` | `write` | Changes a group's name, receiver info, locked or backup flag, or imprint. Only the fields sent change. |
| `groups.updateAttribute` | `cleverreach.api.groups.updateAttribute` | `write` | Changes a group attribute's type, description or preview value. Its name can't change. |
| `imprints.list` | `cleverreach.api.imprints.list` | `read` | Lists the account's imprints (the sender address blocks a mailing footer shows), with the ID a group's `imprint` field takes. |
| `mailings.create` | `cleverreach.api.mailings.create` | `write` | Creates a draft mailing: `name`, `subject`, `sender_name` and `sender_email` are required; `content` holds the type (html, text or html/text) and bodies, `receivers` the group IDs or a filter ID, and `settings` the editor and tracking options. It doesn't send. |
| `mailings.createTemplate` | `cleverreach.api.mailings.createTemplate` | `write` | Creates a mailing template from `name` and `html`, with optional `tags`. |
| `mailings.deleteChannel` | `cleverreach.api.mailings.deleteChannel` | `destructive` | Deletes a mailing channel (category). It can't be undone. |
| `mailings.get` | `cleverreach.api.mailings.get` | `read` | Returns one mailing by ID: name, subject, sender, HTML and text bodies, groups, tags, and its created, changed, scheduled and sent times. |
| `mailings.getChannel` | `cleverreach.api.mailings.getChannel` | `read` | Returns one mailing channel (category) by ID. |
| `mailings.getRandomReceiver` | `cleverreach.api.mailings.getRandomReceiver` | `read` | Returns one random receiver from a mailing's recipients, for a preview with real data. |
| `mailings.list` | `cleverreach.api.mailings.list` | `read` | Lists mailings by `state` (all, finished, draft, waiting, running, automation); `start` and `end` filter by the time that fits the state (finished, created, scheduled or started), `channel_id` by channel, and `omit_body` leaves out the HTML and text. |
| `mailings.listAgencyTemplates` | `cleverreach.api.mailings.listAgencyTemplates` | `read` | Lists the templates the account's agency shares, with their categories. |
| `mailings.listChannels` | `cleverreach.api.mailings.listChannels` | `read` | Lists the account's mailing channels (categories that group mailings, used by mailings.list `channel_id`). |
| `mailings.listLinks` | `cleverreach.api.mailings.listLinks` | `read` | Lists the links in a mailing with their IDs, for click reports (reports.listReceivers with `linkid`). |
| `mailings.listOrders` | `cleverreach.api.mailings.listOrders` | `read` | Lists the orders attributed to a mailing (conversion tracking). |
| `mailings.listUserTemplates` | `cleverreach.api.mailings.listUserTemplates` | `read` | Lists the account's own mailing templates, with their categories. |
| `mailings.sendPreview` | `cleverreach.api.mailings.sendPreview` | `destructive` | Sends a preview of a mailing to `receivers`, which must be email addresses of users of this CleverReach account; `previewText` is added to the subject (" - PREVIEW" if left out). |
| `mailings.update` | `cleverreach.api.mailings.update` | `destructive` | Changes a mailing's name, subject, sender, content, receivers or settings. The content sent replaces the old one, which isn't kept. |
| `myContent.create` | `cleverreach.api.myContent.create` | `destructive` | Adds a My Content source: a `name` and the feed `url`, with an optional `type`, `icon`, `cors` flag and a `password` the feed needs. |
| `myContent.delete` | `cleverreach.api.myContent.delete` | `destructive` | Deletes a My Content source. It can't be undone. |
| `myContent.get` | `cleverreach.api.myContent.get` | `destructive` | Returns one My Content source by ID, with its feed `password` as stored, unmasked. |
| `myContent.list` | `cleverreach.api.myContent.list` | `destructive` | Lists the account's My Content sources (external feeds whose items the mailing editor can insert), each with its feed `password` as stored, unmasked. |
| `myContent.update` | `cleverreach.api.myContent.update` | `destructive` | Changes a My Content source's name, URL, type, icon, CORS flag or feed password. |
| `playbooks.get` | `cleverreach.api.playbooks.get` | `read` | Returns a playbook (a flow blueprint such as subscribe_embedded): its preset, required setup, routes and steps, to see what flows.create needs. |
| `playbooks.getStep` | `cleverreach.api.playbooks.getStep` | `read` | Returns one step of a playbook with its default settings. |
| `receivers.activate` | `cleverreach.api.receivers.activate` | `destructive` | Activates a receiver in a group at once, so its mailings reach them, without a double opt-in confirmation. |
| `receivers.addEvent` | `cleverreach.api.receivers.addEvent` | `destructive` | Adds a custom event to a receiver's history: `value` is the text, with an optional `type`, `type_id`, `mailing_id` and `group_id`. |
| `receivers.addEventInGroup` | `cleverreach.api.receivers.addEventInGroup` | `destructive` | Adds a custom event to a receiver's history in one group: `value` is the text, with an optional `type`, `type_id` and `mailing_id`. |
| `receivers.addOrder` | `cleverreach.api.receivers.addOrder` | `destructive` | Adds an order item to a receiver: `order_id` and `product` are required, with optional product ID, price, quantity, currency (default EUR), time, source and the mailing that led to it. |
| `receivers.addOrderInGroup` | `cleverreach.api.receivers.addOrderInGroup` | `destructive` | Adds an order item to a receiver in one group: `order_id` and `product` are required, with the same optional fields as receivers.addOrder. |
| `receivers.addTags` | `cleverreach.api.receivers.addTags` | `write` | Adds tags to a receiver (by ID or email). Tags use letters, digits, "_" and "-" (others become "_"); "origin.tag" gives a tag an origin (up to 50 characters). Returns the tags added. |
| `receivers.addTagsInGroup` | `cleverreach.api.receivers.addTagsInGroup` | `write` | Adds tags to a receiver in a given group, with the same tag rules as receivers.addTags. Returns the tags added. |
| `receivers.changeEmail` | `cleverreach.api.receivers.changeEmail` | `destructive` | Changes a receiver's email address in every group it's in; `overwrite` replaces a receiver that already has the new address. The old address isn't kept. |
| `receivers.clone` | `cleverreach.api.receivers.clone` | `destructive` | Copies a receiver with its data to another group under a new `email`; `overwrite` replaces a receiver that already has that email there. The copy is active at once, even when the source receiver is inactive. On 12-08 CleverReach answered 400 `Bad Request` to 3 of 5 clones and made the copy each time, so look the new email up (receivers.get) before retrying; a retry answers 409 `Conflict: email already exists`. |
| `receivers.create` | `cleverreach.api.receivers.create` | `destructive` | Adds one receiver to a group. Sent without `registered`, `activated` and `deactivated`, the new receiver is active at once and can receive mailings. For one who must confirm a double opt-in first, send `registered` (the current Unix time) with `activated: 0`: the receiver stays inactive until it confirms the double opt-in mail, which a CleverReach flow or form sends (this call sends none). `check_blacklist` refuses blacklisted addresses. |
| `receivers.deactivate` | `cleverreach.api.receivers.deactivate` | `destructive` | Deactivates a receiver in a group, so its mailings no longer reach them. receivers.activate reverses it. |
| `receivers.delete` | `cleverreach.api.receivers.delete` | `destructive` | Deletes a receiver by ID or email. It can't be undone. |
| `receivers.deleteFromGroup` | `cleverreach.api.receivers.deleteFromGroup` | `destructive` | Deletes a receiver from one group; `pool_id` is the receiver's ID or email. It can't be undone. |
| `receivers.deleteMany` | `cleverreach.api.receivers.deleteMany` | `destructive` | Deletes several receivers by ID or email (`receivers`), from every group or only the one in `group_id`. It can't be undone. |
| `receivers.deleteManyFromGroup` | `cleverreach.api.receivers.deleteManyFromGroup` | `destructive` | Deletes several receivers from one group by ID or email (`receivers`). It can't be undone. |
| `receivers.deleteOrder` | `cleverreach.api.receivers.deleteOrder` | `destructive` | Deletes an order item from a receiver. It can't be undone. |
| `receivers.deleteOrderInGroup` | `cleverreach.api.receivers.deleteOrderInGroup` | `destructive` | Deletes an order item from a receiver in one group. It can't be undone. |
| `receivers.get` | `cleverreach.api.receivers.get` | `read` | Returns a receiver by ID or email. Pass `group_id` for its group-specific data (local attributes, activation); without it those fields are empty. |
| `receivers.getAttributes` | `cleverreach.api.receivers.getAttributes` | `read` | Returns a receiver's attribute values by attribute name; `id` is the receiver's ID or email. |
| `receivers.getInGroup` | `cleverreach.api.receivers.getInGroup` | `read` | Returns one receiver of a group with its group attributes; `pool_id` is the receiver's ID or email. |
| `receivers.getTags` | `cleverreach.api.receivers.getTags` | `read` | Lists the tags set on a receiver (by ID or email). |
| `receivers.insertMany` | `cleverreach.api.receivers.insertMany` | `destructive` | Adds several receivers to a group in one call and returns each one's ID and status. New receivers without `registered`, `activated` and `deactivated` are active at once; send `registered` with `activated: 0` for one who must confirm a double opt-in first. |
| `receivers.list` | `cleverreach.api.receivers.list` | `read` | Lists a group's receivers. `type` picks all, active, inactive or bounced ones; `detail` adds events (1), orders (2) or tags (4), combined bitwise; pages with `pagesize` (up to 5,000) and zero-based `page`, or `last_id` for keyset paging. |
| `receivers.listBounced` | `cleverreach.api.receivers.listBounced` | `read` | Lists receivers whose mail bounced, across groups. On 12-08 a new account with no bounces got 500 `Internal Server Error` here once and an empty list on later calls. |
| `receivers.listByPost` | `cleverreach.api.receivers.listByPost` | `read` | Lists a group's receivers like receivers.list but takes the filters as JSON, for long `email_list` or `id_list` filters that don't fit a URL. |
| `receivers.listEvents` | `cleverreach.api.receivers.listEvents` | `read` | Lists a receiver's events (log entries such as custom events you added), each with its time, type, value and mailing. |
| `receivers.listEventsInGroup` | `cleverreach.api.receivers.listEventsInGroup` | `read` | Lists a receiver's events in one group. |
| `receivers.listGroups` | `cleverreach.api.receivers.listGroups` | `read` | Lists the groups a receiver (by ID or email) belongs to. |
| `receivers.listOrders` | `cleverreach.api.receivers.listOrders` | `read` | Lists a receiver's orders (purchases tracked for e-commerce reports and segments). Pass `group_id`: on 12-08 it answered an empty list without it for a receiver with orders in a group. |
| `receivers.listOrdersInGroup` | `cleverreach.api.receivers.listOrdersInGroup` | `read` | Lists a receiver's orders in one group. |
| `receivers.listUsedTags` | `cleverreach.api.receivers.listUsedTags` | `read` | Lists every tag set on any receiver of the account. |
| `receivers.removeFromGroups` | `cleverreach.api.receivers.removeFromGroups` | `destructive` | Removes one receiver (by ID or email) from each group in `group_ids`. It can't be undone. |
| `receivers.removeTags` | `cleverreach.api.receivers.removeTags` | `destructive` | Removes one tag or a comma-separated list of tags from a receiver (by ID or email). |
| `receivers.removeTagsByOrigin` | `cleverreach.api.receivers.removeTagsByOrigin` | `destructive` | Removes every tag with the given origin from every receiver of the account. It can't be undone. |
| `receivers.search` | `cleverreach.api.receivers.search` | `read` | Searches receivers across `groups` by `rules` (as in filters.create) without saving a filter; `activeonly`, `detail`, `orderby`, `pagesize` and zero-based `page` shape the result. |
| `receivers.setAttribute` | `cleverreach.api.receivers.setAttribute` | `write` | Sets one attribute's value on a receiver; `id` is the attribute ID. |
| `receivers.setAttributeInGroup` | `cleverreach.api.receivers.setAttributeInGroup` | `write` | Sets one attribute's value on a receiver in a given group; `id` is the attribute ID. |
| `receivers.update` | `cleverreach.api.receivers.update` | `destructive` | Changes a receiver in a group: attributes, global attributes, tags, source or activation dates. The email can't change here (receivers.changeEmail). `deactivated` other than 0 deactivates, 0 can reactivate. |
| `receivers.updateMany` | `cleverreach.api.receivers.updateMany` | `destructive` | Updates the receivers whose email is already in the group and returns each one's ID and status. `deactivated` other than 0 deactivates and 0 can reactivate. |
| `receivers.updateManyPlus` | `cleverreach.api.receivers.updateManyPlus` | `destructive` | Like receivers.updateMany, but a numeric attribute value with a leading "+" or "-" adds to or subtracts from the stored one, and a tag with a leading "-" is removed. |
| `receivers.updateOrder` | `cleverreach.api.receivers.updateOrder` | `destructive` | Changes an order item of a receiver: product, product ID, price, quantity, currency, time, source or mailing. |
| `receivers.updateOrderInGroup` | `cleverreach.api.receivers.updateOrderInGroup` | `destructive` | Changes an order item of a receiver in one group. |
| `receivers.upsertMany` | `cleverreach.api.receivers.upsertMany` | `destructive` | Updates the receivers whose email is in the group and adds the rest; returns each one's ID and status. New receivers without `registered`, `activated` and `deactivated` are active at once (send `registered` with `activated: 0` for one who must confirm a double opt-in first); `deactivated` other than 0 deactivates and 0 can reactivate. |
| `receivers.upsertManyPlus` | `cleverreach.api.receivers.upsertManyPlus` | `destructive` | Like receivers.upsertMany, but a numeric attribute value with a leading "+" or "-" adds to or subtracts from the stored one, and a tag with a leading "-" is removed ("-origin.*" removes a tag origin). |
| `receivers.validateEmails` | `cleverreach.api.receivers.validateEmails` | `read` | Returns the emails from `emails` that are not blacklisted; with a `group_id`, also only those active in that group. `invert` returns the others. |
| `reports.delete` | `cleverreach.api.reports.delete` | `destructive` | Deletes a mailing report with its statistics. It can't be undone. |
| `reports.get` | `cleverreach.api.reports.get` | `read` | Returns one mailing report. A split test's report holds its versions as complete reports in `versions`; calling a version directly gives 403 with the parent's ID. |
| `reports.getStats` | `cleverreach.api.reports.getStats` | `read` | Returns a report's statistics in one `mode`: full, clients, mediaclients, countries, quality, firsthours, traffic, daily (with `start` and `end`), links, conversion or custom. |
| `reports.list` | `cleverreach.api.reports.list` | `read` | Lists the reports of sent mailings; `channel_id`, `group_id`, `start` and `end` filter. |
| `reports.listReceivers` | `cleverreach.api.reports.listReceivers` | `read` | Lists a report's receivers in one `state`: sent, opened, clicked, notopened, notclicked, bounced or unsubscribed; `linkid` narrows clicks to one link, `from`/`to` the event time. |
| `tags.countReceivers` | `cleverreach.api.tags.countReceivers` | `read` | Returns how many receivers have a given tag (`tag`), optionally in one group. |
| `tags.countReceiversMatching` | `cleverreach.api.tags.countReceiversMatching` | `read` | Returns how many receivers match a combination of tags (`tags`), optionally in one group. |
| `tags.list` | `cleverreach.api.tags.list` | `read` | Lists tags with how many receivers have each; `group_id` and `origin` filter ("*" for every origin), `order_by` sorts by tag, origin or count. |
| `tags.listSuper` | `cleverreach.api.tags.listSuper` | `read` | Lists supertags (CleverReach's priority tags), optionally with how many receivers have each (`get_count`). |
| `token.getTtl` | `cleverreach.api.token.getTtl` | `read` | Returns how many seconds the calling access token has left before it expires (tokens last 30 days; refresh before then). |
| `token.validate` | `cleverreach.api.token.validate` | `read` | Checks whether the calling access token is still valid; CleverReach answers the string "true" when it is. |
| `webhooks.delete` | `cleverreach.api.webhooks.delete` | `destructive` | Deletes the webhook registration for an event or category. CleverReach answers 404 `nothing to delete` when there is none. |
| `webhooks.deleteForCondition` | `cleverreach.api.webhooks.deleteForCondition` | `destructive` | Deletes the webhook registration for an event or category with one condition (a group, flow or automation collection ID). CleverReach answers 404 `nothing to delete` when there is none. |
| `webhooks.list` | `cleverreach.api.webhooks.list` | `read` | Lists the account's webhook registrations: each event or category, its condition and URL; JSON null when there are none. Rated destructive like a read of secrets: the live run couldn't make a registration to see whether the list includes each one's call token. |
| `webhooks.register` | `cleverreach.api.webhooks.register` | `destructive` | Registers a webhook for an event or category on `url`. CleverReach first checks the endpoint with a GET; the call answers it with this tenant's verify token, which it makes and stores on the tenant when there is none. CleverReach's call token (sent as `x-cr-calltoken` on every event) and encryption secret are stored on the tenant too and never returned; `tokens_stored` says whether they were. Put the tenant in `url` (`?tenantId=<tenant>`): a delivery names no account. |

## Auth

Auth: API key, OAuth 2.0 (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 21 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/cleverreach

## License

Apache-2.0

# @corsair-dev/teamworkdesk

Answer customers in Teamwork Desk: tickets, replies, notes and drafts, customers and companies, tags, canned responses, time, reminders, help docs, ratings, SLAs and ticket events.

## Install

```bash
pnpm add @corsair-dev/teamworkdesk
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `businessHours.get` | `teamworkdesk.api.businessHours.get` | `read` | Get one set of business hours. |
| `businessHours.list` | `teamworkdesk.api.businessHours.list` | `read` | List the business hours of the site. |
| `cannedResponses.create` | `teamworkdesk.api.cannedResponses.create` | `write` | Add a canned response to an inbox. |
| `cannedResponses.delete` | `teamworkdesk.api.cannedResponses.delete` | `destructive` | Delete a canned response for everyone who uses it. |
| `cannedResponses.get` | `teamworkdesk.api.cannedResponses.get` | `read` | Get one canned response with its text. |
| `cannedResponses.list` | `teamworkdesk.api.cannedResponses.list` | `read` | List the canned responses, texts agents use again. |
| `cannedResponses.update` | `teamworkdesk.api.cannedResponses.update` | `write` | Change a canned response for everyone who uses it. What you leave out stays. |
| `companies.create` | `teamworkdesk.api.companies.create` | `write` | Add a company. Its customers see only their own tickets in the customer portal: companies.setTicketAccess changes that. |
| `companies.delete` | `teamworkdesk.api.companies.delete` | `destructive` | Delete a company. The reference does not say what happens to its customers and tickets. |
| `companies.get` | `teamworkdesk.api.companies.get` | `read` | Get one company. |
| `companies.list` | `teamworkdesk.api.companies.list` | `read` | List companies, with a filter. |
| `companies.setTicketAccess` | `teamworkdesk.api.companies.setTicketAccess` | `destructive` | Decide whether the customers of a company see only their own tickets in the customer portal, or those of everyone in the company. |
| `companies.update` | `teamworkdesk.api.companies.update` | `write` | Change the name, email, website, industry or details of a company. What you leave out stays. |
| `customers.create` | `teamworkdesk.api.customers.create` | `write` | Add a customer, without the welcome email of the customer portal. |
| `customers.createAndWelcome` | `teamworkdesk.api.customers.createAndWelcome` | `destructive` | Add a customer and send them the welcome email of the customer portal, when the portal and that email are switched on. |
| `customers.delete` | `teamworkdesk.api.customers.delete` | `destructive` | Delete a customer together with all their tickets. The tickets skip the trash. The help center calls it permanent, so do not count on customers.restore. |
| `customers.get` | `teamworkdesk.api.customers.get` | `read` | Get one customer. |
| `customers.list` | `teamworkdesk.api.customers.list` | `read` | List customers, with a filter. |
| `customers.resendWelcome` | `teamworkdesk.api.customers.resendWelcome` | `destructive` | Send a customer the welcome email of the customer portal again. |
| `customers.restore` | `teamworkdesk.api.customers.restore` | `write` | Bring a deleted customer back. The reference does not say what happens to the tickets that were deleted with them. |
| `customers.search` | `teamworkdesk.api.customers.search` | `read` | Search customers by name, email, company or date. |
| `customers.setCompany` | `teamworkdesk.api.customers.setCompany` | `destructive` | Put a customer into a company, or decide which tickets they see in the customer portal. A company can let its customers see the tickets of all its members. |
| `customers.setEmail` | `teamworkdesk.api.customers.setEmail` | `destructive` | Change the email address of a customer. Ticket replies and chat transcripts go to the new address from then on. |
| `customers.update` | `teamworkdesk.api.customers.update` | `write` | Change the name, phone, address, job title or notes of a customer. What you leave out stays. |
| `customFields.get` | `teamworkdesk.api.customFields.get` | `read` | Get one custom field. |
| `customFields.list` | `teamworkdesk.api.customFields.list` | `read` | List the custom fields of tickets. |
| `customFields.listOptions` | `teamworkdesk.api.customFields.listOptions` | `read` | List the options of dropdown and checkbox fields. |
| `helpDocs.createArticle` | `teamworkdesk.api.helpDocs.createArticle` | `write` | Write a help docs article as a draft. helpDocs.setArticleStatus publishes it. |
| `helpDocs.createCategory` | `teamworkdesk.api.helpDocs.createCategory` | `destructive` | Add a category to a help docs site. Readers can see it at once. |
| `helpDocs.deleteArticle` | `teamworkdesk.api.helpDocs.deleteArticle` | `destructive` | Delete a help docs article. To take it off the site and keep it, use helpDocs.setArticleStatus. |
| `helpDocs.deleteCategory` | `teamworkdesk.api.helpDocs.deleteCategory` | `destructive` | Delete a category of a help docs site. Desk refuses it while there are articles or categories in it. |
| `helpDocs.getArticle` | `teamworkdesk.api.helpDocs.getArticle` | `read` | Get one help docs article with its text. |
| `helpDocs.getCategory` | `teamworkdesk.api.helpDocs.getCategory` | `read` | Get one category of help docs. |
| `helpDocs.getSite` | `teamworkdesk.api.helpDocs.getSite` | `read` | Get one help docs site. |
| `helpDocs.listArticles` | `teamworkdesk.api.helpDocs.listArticles` | `read` | List help docs articles, with a filter. |
| `helpDocs.listCategories` | `teamworkdesk.api.helpDocs.listCategories` | `read` | List the categories of help docs. |
| `helpDocs.listSites` | `teamworkdesk.api.helpDocs.listSites` | `read` | List the help docs sites. |
| `helpDocs.searchArticles` | `teamworkdesk.api.helpDocs.searchArticles` | `read` | Search help docs articles by text, site, category or status. |
| `helpDocs.setArticleStatus` | `teamworkdesk.api.helpDocs.setArticleStatus` | `destructive` | Publish a help docs article, or take it off the site. |
| `helpDocs.updateArticle` | `teamworkdesk.api.helpDocs.updateArticle` | `destructive` | Change a help docs article. Readers see it at once when the article is published. What you leave out stays. Desk keeps the earlier version under Revisions. |
| `helpDocs.updateCategory` | `teamworkdesk.api.helpDocs.updateCategory` | `destructive` | Rename a category of a help docs site, or show or hide it on the homepage. Readers see it at once. Another slug changes its address. |
| `inboxes.get` | `teamworkdesk.api.inboxes.get` | `read` | Get one inbox with its settings, such as auto-reply and happiness rating. |
| `inboxes.getCounts` | `teamworkdesk.api.inboxes.getCounts` | `read` | Count the tickets of the inboxes by status. |
| `inboxes.getSyncStatus` | `teamworkdesk.api.inboxes.getSyncStatus` | `read` | See whether the mailbox behind an inbox is still connected. |
| `inboxes.list` | `teamworkdesk.api.inboxes.list` | `read` | List the inboxes you can see. |
| `insights.getSuggestedReply` | `teamworkdesk.api.insights.getSuggestedReply` | `read` | Get one suggested reply. |
| `insights.getSummary` | `teamworkdesk.api.insights.getSummary` | `read` | Get one summary of a ticket. |
| `insights.getTrend` | `teamworkdesk.api.insights.getTrend` | `read` | Get one trend. |
| `insights.listSuggestedReplies` | `teamworkdesk.api.insights.listSuggestedReplies` | `read` | List the replies Desk suggests for tickets. |
| `insights.listSummaries` | `teamworkdesk.api.insights.listSummaries` | `read` | List the summaries Desk wrote about tickets. |
| `insights.listTrends` | `teamworkdesk.api.insights.listTrends` | `read` | List the trends Desk found in tickets. |
| `messages.addNote` | `teamworkdesk.api.messages.addNote` | `destructive` | Add a note to a ticket, for your team and not for the customer. Followers and the agents you mention get a notification. The reference is unclear about how a note is told from a message, so the plugin checks what Desk saved. If it is not a note, it can have gone to the customer, and the error says so. |
| `messages.delete` | `teamworkdesk.api.messages.delete` | `destructive` | Delete a message or note from a ticket. An email that went out stays with the customer. |
| `messages.deleteDraft` | `teamworkdesk.api.messages.deleteDraft` | `destructive` | Delete your draft in a ticket. |
| `messages.list` | `teamworkdesk.api.messages.list` | `read` | List the messages and notes of a ticket. threadType tells them apart, and deliveryStatus shows whether an email arrived. |
| `messages.reply` | `teamworkdesk.api.messages.reply` | `destructive` | Reply in a ticket by email. Without to, Desk picks who gets it: in the app that is the customer of the ticket, and people who were copied before can get it too. The reference does not say it for the API. With to, it can go to somebody who is not the customer. An inbox can add CC and BCC addresses to every reply by itself. A sent reply cannot be taken back, so agree the words first, or use messages.saveDraft. tickets.undoSend can stop it for a short time on some plans. |
| `messages.saveDraft` | `teamworkdesk.api.messages.saveDraft` | `write` | Save a reply as a draft in the ticket, without sending it. It can take the place of your draft that is there. If Desk answers that it is no draft, the error says that it can have been sent. Desk may also answer without saying what it is, so look at the ticket when it matters. |
| `messages.update` | `teamworkdesk.api.messages.update` | `destructive` | Correct a message or note in a ticket. The email that went out before does not change, and none is sent. |
| `messages.updateAndResend` | `teamworkdesk.api.messages.updateAndResend` | `destructive` | Correct a message in a ticket and send it to its recipients again. The plugin looks at the message first and refuses a note, which is only for your team. |
| `notifications.countUnread` | `teamworkdesk.api.notifications.countUnread` | `read` | Count your unread notifications. |
| `notifications.list` | `teamworkdesk.api.notifications.list` | `read` | List your notifications. |
| `notifications.markAllRead` | `teamworkdesk.api.notifications.markAllRead` | `write` | Mark all your notifications as read. |
| `priorities.create` | `teamworkdesk.api.priorities.create` | `write` | Add a ticket priority. |
| `priorities.get` | `teamworkdesk.api.priorities.get` | `read` | Get one ticket priority. |
| `priorities.list` | `teamworkdesk.api.priorities.list` | `read` | List the ticket priorities. |
| `priorities.update` | `teamworkdesk.api.priorities.update` | `write` | Rename a ticket priority, or change its color or place. |
| `ratings.get` | `teamworkdesk.api.ratings.get` | `read` | Get one happiness rating. |
| `ratings.list` | `teamworkdesk.api.ratings.list` | `read` | List the happiness ratings of customers, with their comments. |
| `ratings.listOptions` | `teamworkdesk.api.ratings.listOptions` | `read` | List the answers a happiness rating can have. |
| `reminders.create` | `teamworkdesk.api.reminders.create` | `write` | Set a reminder for a ticket. Desk notifies you, or the agent you name, at that time. |
| `reminders.delete` | `teamworkdesk.api.reminders.delete` | `write` | Delete a ticket reminder. The ticket stays as it is. |
| `reminders.get` | `teamworkdesk.api.reminders.get` | `read` | Get one ticket reminder. |
| `reminders.list` | `teamworkdesk.api.reminders.list` | `read` | List ticket reminders. |
| `reminders.update` | `teamworkdesk.api.reminders.update` | `write` | Change the name or time of a ticket reminder. What you leave out stays. |
| `scheduledReplies.cancel` | `teamworkdesk.api.scheduledReplies.cancel` | `destructive` | Cancel a scheduled reply, so that it is not sent. Only the person who scheduled it and administrators can. |
| `scheduledReplies.get` | `teamworkdesk.api.scheduledReplies.get` | `read` | Get one scheduled reply with its text and time. |
| `scheduledReplies.list` | `teamworkdesk.api.scheduledReplies.list` | `read` | List the replies and tickets that wait for their time to be sent. |
| `slas.checkTicket` | `teamworkdesk.api.slas.checkTicket` | `read` | Check whether an SLA applies to a ticket. |
| `slas.get` | `teamworkdesk.api.slas.get` | `read` | Get one SLA. |
| `slas.getBreachOfTicket` | `teamworkdesk.api.slas.getBreachOfTicket` | `read` | Work out when a ticket breaches its SLA. |
| `slas.list` | `teamworkdesk.api.slas.list` | `read` | List the SLAs of the site. |
| `sources.list` | `teamworkdesk.api.sources.list` | `read` | List the ticket sources, such as email or phone. |
| `spamRules.create` | `teamworkdesk.api.spamRules.create` | `destructive` | Always allow or always block a sender for the whole site. Mail from a blocked sender counts as spam. A domain counts for everybody with an address there, so gmail.com would block all customers with Gmail. An allowed sender wins over a blocked one. |
| `spamRules.delete` | `teamworkdesk.api.spamRules.delete` | `destructive` | Remove an allowed or blocked sender. The spam filter decides about their mail again. |
| `spamRules.list` | `teamworkdesk.api.spamRules.list` | `read` | List the allowed and blocked senders. |
| `statuses.create` | `teamworkdesk.api.statuses.create` | `write` | Add a ticket status for the whole site. |
| `statuses.get` | `teamworkdesk.api.statuses.get` | `read` | Get one ticket status. |
| `statuses.list` | `teamworkdesk.api.statuses.list` | `read` | List the ticket statuses. |
| `statuses.update` | `teamworkdesk.api.statuses.update` | `write` | Rename a ticket status of your own, or change its color or place. The six that come with Desk cannot be changed. |
| `tags.create` | `teamworkdesk.api.tags.create` | `write` | Add a tag. |
| `tags.delete` | `teamworkdesk.api.tags.delete` | `destructive` | Delete a tag from the site and all its tickets. It cannot be undone, and triggers lose the part that used the tag. |
| `tags.get` | `teamworkdesk.api.tags.get` | `read` | Get one tag. |
| `tags.list` | `teamworkdesk.api.tags.list` | `read` | List the tags of the site. |
| `tags.merge` | `teamworkdesk.api.tags.merge` | `destructive` | Merge several tags into one with a new name, on all their tickets. The old tags are gone, and it cannot be undone. |
| `tags.update` | `teamworkdesk.api.tags.update` | `write` | Rename a tag or change its color, for every ticket that has it. |
| `templates.get` | `teamworkdesk.api.templates.get` | `read` | Get one ticket template. |
| `templates.list` | `teamworkdesk.api.templates.list` | `read` | List the ticket templates. |
| `tickets.assign` | `teamworkdesk.api.tickets.assign` | `write` | Give a ticket to an agent, who can get a notification. Triggers of the site can act on the change, such as sending an email. |
| `tickets.create` | `teamworkdesk.api.tickets.create` | `destructive` | Open a ticket for a customer, as if they had written it. This call does not email them, but an auto-reply of the inbox or a trigger can, because Desk takes it for a message from the customer. An email address Desk does not know becomes a new customer, who can get the welcome email of the customer portal. With a status that counts as solved, the inbox can ask for a rating by email. |
| `tickets.createAndEmail` | `teamworkdesk.api.tickets.createAndEmail` | `destructive` | Start a conversation: open a ticket and have Desk send its message to the customer by email. An email address Desk does not know becomes a new customer, who can get the welcome email of the customer portal too. With a status that counts as solved, the inbox can also ask for a rating by email. For an agent in Training Wheels the message waits for a review first. |
| `tickets.delete` | `teamworkdesk.api.tickets.delete` | `destructive` | Delete a ticket with its conversation. It stays in the trash for 30 days, and tickets.restore brings it back until then. An archived ticket is gone at once. |
| `tickets.downloadAllFiles` | `teamworkdesk.api.tickets.downloadAllFiles` | `read` | Download all attachments of a ticket as one ZIP file. |
| `tickets.downloadFile` | `teamworkdesk.api.tickets.downloadFile` | `read` | Download one attachment of a ticket. tickets.get with files in includes gives the ids. |
| `tickets.get` | `teamworkdesk.api.tickets.get` | `read` | Get one ticket. messages.list gives the conversation in it. |
| `tickets.getSignature` | `teamworkdesk.api.tickets.getSignature` | `read` | Get the email signature a reply to this ticket would carry. |
| `tickets.list` | `teamworkdesk.api.tickets.list` | `read` | List the tickets you can see, with a filter. Without a state in the filter you may not get deleted, merged or scheduled ones. |
| `tickets.listActivities` | `teamworkdesk.api.tickets.listActivities` | `read` | List what happened to tickets, such as changes of status or agent. |
| `tickets.listCopies` | `teamworkdesk.api.tickets.listCopies` | `read` | List the tickets the same email made in other inboxes. |
| `tickets.listShared` | `teamworkdesk.api.tickets.listShared` | `read` | List the tickets that were shared with you. |
| `tickets.markRead` | `teamworkdesk.api.tickets.markRead` | `write` | Mark a ticket as read for yourself. |
| `tickets.markUnread` | `teamworkdesk.api.tickets.markUnread` | `write` | Mark a ticket as unread for yourself. |
| `tickets.moveToInbox` | `teamworkdesk.api.tickets.moveToInbox` | `destructive` | Move a ticket to another inbox. Other people can then see it, and some who could no longer can. Triggers of the site can act on the change, such as sending an email. |
| `tickets.restore` | `teamworkdesk.api.tickets.restore` | `write` | Bring a deleted ticket back from the trash into its inbox. |
| `tickets.search` | `teamworkdesk.api.tickets.search` | `read` | Search tickets by text, customer, agent, inbox, status, tag or date. It covers subject, text, and the name and email of the customer. |
| `tickets.setCustomer` | `teamworkdesk.api.tickets.setCustomer` | `destructive` | Give a ticket another customer. The next replies go to that person. |
| `tickets.setStatus` | `teamworkdesk.api.tickets.setStatus` | `destructive` | Set the status of a ticket, such as solved. When a ticket is solved, the inbox can email the customer a request to rate the answer. Triggers of the site can act on the change, such as sending an email. |
| `tickets.share` | `teamworkdesk.api.tickets.share` | `destructive` | Share a ticket with an agent who has no access to its inbox. They can then read, change and answer it. It is taken back in Desk, under Shared with. |
| `tickets.undoSend` | `teamworkdesk.api.tickets.undoSend` | `write` | Stop the last reply of a ticket while Desk still holds it back. It works for a short time after sending, on plans with undo send. messages.list shows whether it went out. |
| `tickets.update` | `teamworkdesk.api.tickets.update` | `write` | Change the subject, priority, type, source or tags of a ticket. What you leave out stays. Triggers of the site can act on the change, such as sending an email. |
| `timelogs.create` | `teamworkdesk.api.timelogs.create` | `write` | Log time on a ticket. Only administrators can log it for somebody else. |
| `timelogs.delete` | `teamworkdesk.api.timelogs.delete` | `destructive` | Delete a time log. |
| `timelogs.get` | `teamworkdesk.api.timelogs.get` | `read` | Get one time log. |
| `timelogs.list` | `teamworkdesk.api.timelogs.list` | `read` | List the time logged on tickets. Depending on the settings of the site you see only your own. |
| `timelogs.update` | `teamworkdesk.api.timelogs.update` | `write` | Correct a time log. What you leave out stays. |
| `triggers.get` | `teamworkdesk.api.triggers.get` | `read` | Get one trigger. Ask for its conditions and actions with includes. |
| `triggers.list` | `teamworkdesk.api.triggers.list` | `read` | List the triggers of the site. brokenReferences is true when one points at something that was deleted. |
| `types.create` | `teamworkdesk.api.types.create` | `write` | Add a ticket type. |
| `types.get` | `teamworkdesk.api.types.get` | `read` | Get one ticket type. |
| `types.list` | `teamworkdesk.api.types.list` | `read` | List the ticket types. |
| `types.update` | `teamworkdesk.api.types.update` | `write` | Rename a ticket type, or change its place in the list. |
| `users.countReplies` | `teamworkdesk.api.users.countReplies` | `read` | Count the tickets an agent replied to in the past 30 days. |
| `users.get` | `teamworkdesk.api.users.get` | `read` | Get one agent. |
| `users.getMe` | `teamworkdesk.api.users.getMe` | `read` | Get the person the API key belongs to. |
| `users.list` | `teamworkdesk.api.users.list` | `read` | List the agents and administrators of the site. |
| `views.get` | `teamworkdesk.api.views.get` | `read` | Get one custom view. |
| `views.getCounts` | `teamworkdesk.api.views.getCounts` | `read` | Count the tickets of custom views. |
| `views.list` | `teamworkdesk.api.views.list` | `read` | List the custom views, which are saved filters over inboxes. |
| `views.listTickets` | `teamworkdesk.api.views.listTickets` | `read` | List the active tickets in a custom view. Tickets that were shared with you from other inboxes are not in it. |

## Auth

In Teamwork Desk, click your avatar, open View Profile, then API Keys, and create an API key. Choose v2 as its type: a v1 key does not work here, and neither does a key from Teamwork.com projects. It needs an active seat in Desk and works as you: it sees and changes what you can. The site is the first part of your address: acme for acme.teamwork.com, acme.eu for acme.eu.teamwork.com.

## Webhooks

Handles 28 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/teamworkdesk

## License

Apache-2.0

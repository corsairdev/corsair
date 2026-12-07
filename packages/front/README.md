# @corsair-dev/front

Work with Front conversations, contacts, inboxes, and teammates (236 operations).

## Install

```bash
pnpm add @corsair-dev/front
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.create` | `front.api.accounts.create` | `write` | Create a new account. Required scope: `accounts:write` |
| `accounts.delete` | `front.api.accounts.delete` | `destructive` | Deletes an account Required scope: `accounts:delete` |
| `accounts.get` | `front.api.accounts.get` | `read` | Fetches an account Required scope: `accounts:read` |
| `accounts.list` | `front.api.accounts.list` | `read` | List the accounts of the company. Required scope: `accounts:read` |
| `accounts.listCustomFields` | `front.api.accounts.listCustomFields` | `read` | Lists the custom fields that can be attached to an Account. Required scope: `custom_fields:read` |
| `accounts.update` | `front.api.accounts.update` | `write` | Updates an account. Required scope: `accounts:write` |
| `analyticsExports.create` | `front.api.analyticsExports.create` | `write` | Create a new analytics export of messages or events (activities) over a specific time span. The export will be executed asynchronously. The response will include a link that can be used to retrieve the export status & result. Refer to the [Analytics](https://dev.frontapp.com/reference/analytics) topic for details about specific metrics. Required scope: `analytics:read` |
| `analyticsExports.get` | `front.api.analyticsExports.get` | `read` | Fetch an analytics exports. Refer to the [Analytics](https://dev.frontapp.com/reference/analytics) topic for details about specific metrics. Required scope: `analytics:read` |
| `analyticsReports.create` | `front.api.analyticsReports.create` | `write` | Create a new analytics report for a set of metrics over a specific time span. Different filters (e.g. Inbox v Tag v Teammates) will be joined with AND logic, but the IDs within a filter will be joined with OR logic (e.g. Inbox A or Inbox B, Tag A or Tag B). The report will be executed asynchronously. The response will include a link that can be used to retrieve the report status & result. Refer to the [Analytics](https://dev.frontapp.com/reference/analytics) topic for details about specific metrics. Required scope: `analytics:read` |
| `analyticsReports.get` | `front.api.analyticsReports.get` | `read` | Fetch an analytics report. Refer to the [Analytics](https://dev.frontapp.com/reference/analytics) topic for details about specific metrics. Required scope: `analytics:read` |
| `applications.createEvents` | `front.api.applications.createEvents` | `write` | Triggers an event on behalf of an application. These events can trigger Front workflows, like rules. For more information, see the [developer docs](https://dev.frontapp.com/docs/application-triggers#/). Required scope: `feature:app_trigger` |
| `articles.create` | `front.api.articles.create` | `write` | Creates an article in a knowledge base in the default locale. Required scope: `knowledge_bases:write` |
| `articles.createByLocales` | `front.api.articles.createByLocales` | `write` | Create an article for a given locale in a knowledge base. Required scope: `knowledge_bases:write` |
| `articles.list` | `front.api.articles.list` | `read` | List articles in a knowledge base Required scope: `knowledge_bases:read` |
| `articles.listByKnowledgeBaseCategories` | `front.api.articles.listByKnowledgeBaseCategories` | `read` | List articles in a category. Required scope: `knowledge_bases:read` |
| `assignee.update` | `front.api.assignee.update` | `write` | Assign or unassign a conversation. Required scope: `conversations:write` |
| `attachments.downloadByLink` | `front.api.attachments.downloadByLink` | `read` | Download an attachment file. Required scope: `attachments:read` |
| `categories.create` | `front.api.categories.create` | `write` | Creates a knowledge base category in the default locale. Required scope: `knowledge_bases:write` |
| `categories.createByLocales` | `front.api.categories.createByLocales` | `write` | Creates a knowledge base category for a given locale. Required scope: `knowledge_bases:write` |
| `categories.list` | `front.api.categories.list` | `read` | List categories in a knowledge base. Required scope: `knowledge_bases:read` |
| `channels.createByInboxes` | `front.api.channels.createByInboxes` | `destructive` | Create a channel in an inbox. Required scope: `channels:write` |
| `channels.get` | `front.api.channels.get` | `read` | Fetch a channel. Required scope: `channels:read` |
| `channels.list` | `front.api.channels.list` | `read` | List the channels of the company. Required scope: `channels:read` |
| `channels.listByInboxes` | `front.api.channels.listByInboxes` | `read` | List the channels in an inbox. Required scope: `channels:read` |
| `channels.listByTeammates` | `front.api.channels.listByTeammates` | `read` | List the channels of a teammate. Required scope: `channels:read` |
| `channels.listByTeams` | `front.api.channels.listByTeams` | `read` | List the channels of a team (workspace). Required scope: `channels:read` |
| `channels.update` | `front.api.channels.update` | `write` | Update a channel. Required scope: `channels:write` |
| `channels.validate` | `front.api.channels.validate` | `write` | Asynchronously validate an SMTP channel (this endpoint is irrelevant to other channel types). When you create an SMTP channel via the API, [create a channel](https://dev.frontapp.com/reference/post_inboxes-inbox-id-channels) with type smtp and the send_as set to the needed email address. You then [configure the email provider](https://help.front.com/en/articles/2081), after which you use this endpoint to asynchronously validate the SMTP settings. Required scope: `channels:write` |
| `children.create` | `front.api.children.create` | `write` | Creates a child tag. Required scope: `tags:write` |
| `children.list` | `front.api.children.list` | `read` | List the children of a specific tag. Required scope: `tags:read` |
| `comments.add` | `front.api.comments.add` | `destructive` | Add a comment to a [conversation](https://dev.frontapp.com/reference/conversations). If you want to create a new comment-only conversation, use the [Create discussion conversation](https://dev.frontapp.com/reference/create-conversation) endpoint. Required scope: `comments:write` |
| `comments.get` | `front.api.comments.get` | `read` | Fetches a comment. Required scope: `comments:read` |
| `comments.list` | `front.api.comments.list` | `read` | List the comments in a conversation in reverse chronological order (newest first). Required scope: `comments:read` |
| `comments.update` | `front.api.comments.update` | `destructive` | Update a comment in a [conversation](https://dev.frontapp.com/reference/conversations). Required scope: `comments:write` |
| `contactLists.create` | `front.api.contactLists.create` | `write` | Create a new contact list in the oldest active workspace that the token has access to. If you need to specify the workspace, we recommend using the [Create team contact list](https://dev.frontapp.com/reference/create-team-contact-list) endpoint instead. Required scope: `contacts:write` |
| `contactLists.createByTeammates` | `front.api.contactLists.createByTeammates` | `write` | Create a new contact list for the requested teammate. Required scope: `contacts:write` |
| `contactLists.createByTeams` | `front.api.contactLists.createByTeams` | `write` | Create a new contact list for the requested team (workspace). Required scope: `contacts:write` |
| `contactLists.delete` | `front.api.contactLists.delete` | `destructive` | Delete a contact lists. Required scope: `contacts:delete` |
| `contactLists.list` | `front.api.contactLists.list` | `read` | List contact lists. Required scope: `contacts:read` |
| `contactLists.listByTeammates` | `front.api.contactLists.listByTeammates` | `read` | List the contact lists belonging to the requested teammate. Required scope: `contacts:read` |
| `contactLists.listByTeams` | `front.api.contactLists.listByTeams` | `read` | List contact lists belonging to the requested team (workspace). Required scope: `contacts:read` |
| `contacts.addByAccounts` | `front.api.contacts.addByAccounts` | `write` | Adds a list of contacts to an Account Required scope: `accounts:write` |
| `contacts.addByContactLists` | `front.api.contacts.addByContactLists` | `write` | Add contacts to the requested contact list. Required scope: `contacts:write` |
| `contacts.create` | `front.api.contacts.create` | `write` | Create a new contact at the company level. Required scope: `contacts:write` |
| `contacts.createByTeammates` | `front.api.contacts.createByTeammates` | `write` | Create a contact for a teammate. Required scope: `contacts:write` |
| `contacts.createByTeams` | `front.api.contacts.createByTeams` | `write` | Create a contact for a team (workspace). Required scope: `contacts:write` |
| `contacts.delete` | `front.api.contacts.delete` | `destructive` | Delete a contact. Required scope: `contacts:delete` |
| `contacts.get` | `front.api.contacts.get` | `read` | Fetch a contact. Required scope: `contacts:read` |
| `contacts.list` | `front.api.contacts.list` | `read` | List the contacts of the company. Required scope: `contacts:read` |
| `contacts.listByAccounts` | `front.api.contacts.listByAccounts` | `read` | Lists the contacts associated with an Account Required scope: `contacts:read` |
| `contacts.listByContactLists` | `front.api.contacts.listByContactLists` | `read` | List the contacts belonging to the requested contact list. Required scope: `contacts:read` |
| `contacts.listByTeammates` | `front.api.contacts.listByTeammates` | `read` | List the contacts of a teammate. Required scope: `contacts:read` |
| `contacts.listByTeams` | `front.api.contacts.listByTeams` | `read` | List the contacts of a team (workspace). Required scope: `contacts:read` |
| `contacts.listCustomFields` | `front.api.contacts.listCustomFields` | `read` | Lists the custom fields that can be attached to a Contact. Required scope: `custom_fields:read` |
| `contacts.merge` | `front.api.contacts.merge` | `destructive` | Merges the contacts specified into a single contact, deleting the merged-in contacts. If a target contact ID is supplied, the other contacts will be merged into that one. Otherwise, some contact in the contact ID list will be treated as the target contact. Merge conflicts will be resolved in the following ways: * name will prioritize manually-updated and non-private contact names * descriptions will be concatenated and separated by newlines in order from oldest to newest with the (optional) target contact's description first * all handles, groups, links, and notes will be preserved * other conflicts will use the most recently updated contact's value Required scope: `contacts:write` |
| `contacts.removeManyByAccounts` | `front.api.contacts.removeManyByAccounts` | `destructive` | Removes a list of contacts from an Account Required scope: `accounts:write` |
| `contacts.removeManyByContactGroups` | `front.api.contacts.removeManyByContactGroups` | `destructive` | Remove contacts from the requested group. > ⚠️ Deprecated endpoint > > This endpoint has been deprecated. Please use the compatible contact list endpoints instead. > - `DELETE /contact_lists/{contact_list_id}/contacts`. Required scope: `contacts:write` |
| `contacts.removeManyByContactLists` | `front.api.contacts.removeManyByContactLists` | `destructive` | Remove contacts from the requested contact list. Required scope: `contacts:write` |
| `contacts.update` | `front.api.contacts.update` | `write` | Updates a contact. Required scope: `contacts:write` |
| `content.list` | `front.api.content.list` | `read` | Fetches a knowledge base with its content in the default locale. Required scope: `knowledge_bases:read` |
| `content.listByKnowledgeBaseArticles` | `front.api.content.listByKnowledgeBaseArticles` | `read` | Fetches a knowledge base article with content in the default locale. Required scope: `knowledge_bases:read` |
| `content.listByKnowledgeBaseCategories` | `front.api.content.listByKnowledgeBaseCategories` | `read` | Fetches a knowledge base category with content in the default locale. Required scope: `knowledge_bases:read` |
| `content.update` | `front.api.content.update` | `write` | Updates a knowledge base in the default locale. Will republish the knowledge base if the knowledge base is currently published. Required scope: `knowledge_bases:write` |
| `content.updateByKnowledgeBaseArticles` | `front.api.content.updateByKnowledgeBaseArticles` | `write` | Updates an article's content in the default locale Required scope: `knowledge_bases:write` |
| `content.updateByKnowledgeBaseCategories` | `front.api.content.updateByKnowledgeBaseCategories` | `write` | Updates a knowledge base category in the default locale. Will republish the knowledge base if the knowledge base is currently published. Required scope: `knowledge_bases:write` |
| `conversations.create` | `front.api.conversations.create` | `write` | Create a new [conversation](https://dev.frontapp.com/reference/conversations#creating-a-new-conversation) of type discussion or task. Both types only support comments. If you want to create a conversation that supports messages, use the [Create message](https://dev.frontapp.com/reference/post_channels-channel-id-messages) endpoint. If you want to add a comment to an existing conversation, use the [Add comment](https://dev.frontapp.com/reference/post_conversations-conversation-id-comments) endpoint. Required scope: `conversations:write` |
| `conversations.delete` | `front.api.conversations.delete` | `destructive` | Permanently delete a conversation. The conversation must have status "trashed" (in the trash) before it can be permanently deleted. This action cannot be undone. Required scope: `conversations:delete` |
| `conversations.get` | `front.api.conversations.get` | `read` | Fetch a conversation. Required scope: `conversations:read` |
| `conversations.list` | `front.api.conversations.list` | `read` | List the conversations in the company in reverse chronological order (most recently updated first). The order will respect your company's [bump settings](https://help.front.com/t/y729th/customize-when-conversations-bump-up), which determine when conversations bump to the top. For more advanced filtering, see the [search endpoint](https://dev.frontapp.com/reference/conversations#search-conversations). Required scope: `conversations:read` |
| `conversations.listByContacts` | `front.api.conversations.listByContacts` | `read` | List the conversations for a contact in reverse chronological order (newest first). For more advanced filtering, see the [search endpoint](https://dev.frontapp.com/reference/conversations#search-conversations). Required scope: `conversations:read` |
| `conversations.listByInboxes` | `front.api.conversations.listByInboxes` | `read` | List the conversations in an inbox. For more advanced filtering, see the [search endpoint](https://dev.frontapp.com/reference/conversations#search-conversations). Required scope: `conversations:read` |
| `conversations.listByLinks` | `front.api.conversations.listByLinks` | `read` | List the conversations linked to a specific link. For more advanced filtering, see the [search endpoint](https://dev.frontapp.com/reference/conversations#search-conversations). For more information on links, see the [Links](https://dev.frontapp.com/reference/links) topic. Required scope: `conversations:read` |
| `conversations.listByTags` | `front.api.conversations.listByTags` | `read` | List the conversations tagged with a tag. For more advanced filtering, see the [search endpoint](https://dev.frontapp.com/reference/conversations#search-conversations). Required scope: `conversations:read` |
| `conversations.listByTeammates` | `front.api.conversations.listByTeammates` | `read` | List the conversations assigned to a teammate in reverse chronological order (most recently updated first). For more advanced filtering, see the [search endpoint](https://dev.frontapp.com/reference/conversations#search-conversations). Required scope: `conversations:read` |
| `conversations.listCustomFields` | `front.api.conversations.listCustomFields` | `read` | Lists customer-managed custom fields that can be attached to a Conversation. Front-managed system fields are excluded. Required scope: `custom_fields:read` |
| `conversations.listEvents` | `front.api.conversations.listEvents` | `read` | List the events that occured for a conversation in reverse chronological order (newest first). The order will respect your company's [bump settings](https://help.front.com/t/y729th/customize-when-conversations-bump-up), which determine when conversations bump to the top. Required scope: `events:*:read` |
| `conversations.update` | `front.api.conversations.update` | `write` | Update a conversation. Required scope: `conversations:write` |
| `download.get` | `front.api.download.get` | `read` | Download an attachment file for a given comment ID Required scope: `attachments:read` |
| `download.getByKnowledgeBaseArticles` | `front.api.download.getByKnowledgeBaseArticles` | `read` | Downloads the attachment from an article. Required scope: `knowledge_bases:read` |
| `download.getByMessages` | `front.api.download.getByMessages` | `read` | Download an attachment file for a given message id. Should be used by partner channels. Required scope: `attachments:read` |
| `download.getByMessageTemplates` | `front.api.download.getByMessageTemplates` | `read` | Download an attachment file for a given message template ID Required scope: `attachments:read` |
| `drafts.create` | `front.api.drafts.create` | `write` | Create a draft message which is the first message of a new [conversation](https://dev.frontapp.com/reference/conversations). Required scope: `drafts:write` |
| `drafts.createByConversations` | `front.api.drafts.createByConversations` | `write` | Create a new draft as a reply to the last message in the conversation. Required scope: `drafts:write` |
| `drafts.delete` | `front.api.drafts.delete` | `destructive` | Delete a draft message. Required scope: `drafts:delete` |
| `drafts.list` | `front.api.drafts.list` | `read` | List the drafts in a conversation. Required scope: `drafts:read` |
| `drafts.update` | `front.api.drafts.update` | `write` | Edit a draft message. Required scope: `drafts:write` |
| `events.get` | `front.api.events.get` | `read` | Fetch an event. Refer to the [Events](https://dev.frontapp.com/reference/events) topic for more information, including sorting and filtering. Required scope: `events:*:read` |
| `events.list` | `front.api.events.list` | `read` | Lists all the detailed events which occurred in the inboxes of the company ordered in reverse chronological order (newest first). Refer to the [Events](https://dev.frontapp.com/reference/events) topic for more information, including sorting and filtering. Required scope: `events:*:read` |
| `followers.add` | `front.api.followers.add` | `write` | Adds teammates to the list of followers of a conversation. Required scope: `conversations:write` |
| `followers.deleteMany` | `front.api.followers.deleteMany` | `destructive` | Removes teammates from the list of followers of a conversation. Required scope: `conversations:write` |
| `followers.list` | `front.api.followers.list` | `read` | List the teammates following a conversation. Required scope: `teammates:read` |
| `handles.add` | `front.api.handles.add` | `write` | Adds a new handle to a contact. Required scope: `contacts:write` |
| `handles.deleteMany` | `front.api.handles.deleteMany` | `destructive` | Remove a handle from a contact. Required scope: `contacts:write` |
| `inboxes.addByTeammateGroups` | `front.api.inboxes.addByTeammateGroups` | `write` | Links non-public inboxes to the teammate group. The inbox must be part of a team that has been added to the teammate group. Required scope: `teammate_groups:write` |
| `inboxes.create` | `front.api.inboxes.create` | `write` | Create an inbox in the oldest active workspace that the token has access to. If you need to specify the workspace, we recommend using the [Create team inbox](https://dev.frontapp.com/reference/create-team-inbox) endpoint instead. Required scope: `inboxes:write` |
| `inboxes.createByTeams` | `front.api.inboxes.createByTeams` | `write` | Create an inbox for a team (workspace). Required scope: `inboxes:write` |
| `inboxes.get` | `front.api.inboxes.get` | `read` | Fetch an inbox. Required scope: `inboxes:read` |
| `inboxes.list` | `front.api.inboxes.list` | `read` | List the inboxes of the company. Required scope: `inboxes:read` |
| `inboxes.listByConversations` | `front.api.inboxes.listByConversations` | `read` | List the inboxes in which a conversation is listed. Required scope: `inboxes:read` |
| `inboxes.listByTeammateGroups` | `front.api.inboxes.listByTeammateGroups` | `read` | List inboxes that the teammate group has access to via its associated teams. Required scope: `inboxes:read` |
| `inboxes.listByTeams` | `front.api.inboxes.listByTeams` | `read` | List the inboxes belonging to a team (workspace). Required scope: `inboxes:read` |
| `inboxes.listCustomFields` | `front.api.inboxes.listCustomFields` | `read` | Lists the custom fields that can be attached to an Inbox. Required scope: `custom_fields:read` |
| `inboxes.removeManyByTeammateGroups` | `front.api.inboxes.removeManyByTeammateGroups` | `destructive` | Unlinks non-public inboxes from the teammate group. Required scope: `teammate_groups:write` |
| `inboxes.update` | `front.api.inboxes.update` | `write` | Updates an inbox. Required scope: `inboxes:write` |
| `knowledgeBaseArticles.delete` | `front.api.knowledgeBaseArticles.delete` | `destructive` | Deletes an article and all its content and translations. Required scope: `knowledge_bases:delete` |
| `knowledgeBaseArticles.get` | `front.api.knowledgeBaseArticles.get` | `read` | Fetches a knowledge base article. Required scope: `knowledge_bases:read` |
| `knowledgeBaseArticles.getContent` | `front.api.knowledgeBaseArticles.getContent` | `read` | Fetches a knowledge base article with content for a given locale. Required scope: `knowledge_bases:read` |
| `knowledgeBaseArticles.updateContent` | `front.api.knowledgeBaseArticles.updateContent` | `write` | Updates an article's content for a given locale. Required scope: `knowledge_bases:write` |
| `knowledgeBaseCategories.delete` | `front.api.knowledgeBaseCategories.delete` | `destructive` | Deletes a knowledge base category. > ⚠️ Warning > > When a category is deleted, all articles in the category are also deleted. Required scope: `knowledge_bases:delete` |
| `knowledgeBaseCategories.get` | `front.api.knowledgeBaseCategories.get` | `read` | Fetches a knowledge base category. Required scope: `knowledge_bases:read` |
| `knowledgeBaseCategories.getContent` | `front.api.knowledgeBaseCategories.getContent` | `read` | Fetches a knowledge base category with content for a given locale. Required scope: `knowledge_bases:read` |
| `knowledgeBaseCategories.updateContent` | `front.api.knowledgeBaseCategories.updateContent` | `write` | Updates a knowledge base category for a given locale. Will republish the knowledge base if the knowledge base is currently published. Required scope: `knowledge_bases:write` |
| `knowledgeBases.create` | `front.api.knowledgeBases.create` | `write` | Creates a knowledge base. Required scope: `knowledge_bases:write` |
| `knowledgeBases.get` | `front.api.knowledgeBases.get` | `read` | Fetches a knowledge base. Required scope: `knowledge_bases:read` |
| `knowledgeBases.getContent` | `front.api.knowledgeBases.getContent` | `read` | Fetches a knowledge base with its content for a given locale. Required scope: `knowledge_bases:read` |
| `knowledgeBases.list` | `front.api.knowledgeBases.list` | `read` | List the knowledge bases of the company. Required scope: `knowledge_bases:read` |
| `knowledgeBases.updateContent` | `front.api.knowledgeBases.updateContent` | `write` | Updates a knowledge base for a given locale. Will republish the knowledge base if the knowledge base is currently published. Required scope: `knowledge_bases:write` |
| `linkedConversations.create` | `front.api.linkedConversations.create` | `write` | Adds conversations to the link group of the conversation in the path, which becomes the original conversation of the group. If it belongs to no group yet, a new one is formed. A conversation belongs to at most one group, and a conversation that was linked to another one cannot become an original conversation. Required scope: `conversations:write` |
| `linkedConversations.list` | `front.api.linkedConversations.list` | `read` | List the conversations linked to the original conversation in the path. Conversations the requester cannot access are omitted, so a page can hold fewer results than requested while more remain. Required scope: `conversations:read` |
| `links.addByConversations` | `front.api.links.addByConversations` | `write` | Adds one or more links to a conversation For more information on links, see the [Links](https://dev.frontapp.com/reference/links) topic. Required scope: `conversations:write` |
| `links.create` | `front.api.links.create` | `write` | Create a link. You must supply either `pattern` or `external_url` in the request, but not both (`pattern` is for application objects while `external_url` is for standard links). If `pattern` is provided, the API call updates the application objects matching the exact pattern. Keep in mind this endpoint only creates or updates an existing link from an application object. It does not create new application objects. If the link is resolved to an installed links integration, any name retrieved from the integration will override the provided name in the request. Required scope: `links:write` |
| `links.get` | `front.api.links.get` | `read` | Fetch a link. For more information on links, see the [Links](https://dev.frontapp.com/reference/links) topic. Required scope: `links:read` |
| `links.list` | `front.api.links.list` | `read` | List the links of the company paginated by id. Allows filtering by link type via the q.types param. These links include application objects; for more details, see the [Links](https://dev.frontapp.com/reference/links) topic. Required scope: `links:read` |
| `links.listCustomFields` | `front.api.links.listCustomFields` | `read` | Lists the custom fields that can be attached to a Link. For more information on links, see the [Links](https://dev.frontapp.com/reference/links) topic. Required scope: `custom_fields:read` |
| `links.removeManyByConversations` | `front.api.links.removeManyByConversations` | `destructive` | Removes one or more links to a conversation. For more information on links, see the [Links](https://dev.frontapp.com/reference/links) topic. Required scope: `conversations:write` |
| `links.update` | `front.api.links.update` | `write` | Update a link. For more information on links, see the [Links](https://dev.frontapp.com/reference/links) topic. Required scope: `links:write` |
| `mentions.list` | `front.api.mentions.list` | `read` | List the teammates mentioned in a comment. Required scope: `teammates:read` |
| `messages.createSeen` | `front.api.messages.createSeen` | `destructive` | Mark an outbound message from Front as seen. Note, the message seen route should only be called in response to an actual end-user's message-seen action. In accordance with this behavior, the route is rate limited to 10 requests per message per hour. Required scope: `messages:write` |
| `messages.get` | `front.api.messages.get` | `read` | Fetch a message. > ℹ️ The HTTP Header `Accept` can be used to request the message in a different format. > By default, Front will return the documented JSON response. By requesting `message/rfc822`, the response will contain the message in the EML format (for email messages only). Required scope: `messages:read` |
| `messages.import` | `front.api.messages.import` | `destructive` | Use this endpoint to import conversations into Front without sending data through a channel. Typical use cases include importing historical conversations or creating new conversations from non-standard sources, such as web form submissions that can't use the default Form channel (for example, forms that don't have static URLs or form providers that send email notifications after submission). Avoid using this endpoint for conversations that can be handled by a dedicated Front channel—instead, use the [Create message](https://dev.frontapp.com/reference/create-message) endpoint to send (rather than import) a new message. Required scope: `messages:write` |
| `messages.list` | `front.api.messages.list` | `read` | List the messages in a conversation in reverse chronological order (newest first). Required scope: `messages:read` |
| `messages.listSeen` | `front.api.messages.listSeen` | `read` | Get the seen receipts for the given message. If no seen-by information is available, there will be a single entry for the first time the message was seen by any recipient. If seen-by information is available, there will be an entry for each recipient who has seen the message. Required scope: `messages:read` |
| `messages.receive` | `front.api.messages.receive` | `write` | Receive a custom message in Front. This endpoint is available for custom channels **ONLY**. Required scope: `messages:write` |
| `messages.reply` | `front.api.messages.reply` | `destructive` | Reply to a conversation by sending a message and appending it to the conversation. Required scope: `messages:send` |
| `messages.send` | `front.api.messages.send` | `destructive` | Send a new message from a channel. This is one of the ways to create a new [conversation](https://dev.frontapp.com/reference/conversations#creating-a-new-conversation). The new conversation will support both messages and comments (discussions). Required scope: `messages:send` |
| `messageTemplateFolders.create` | `front.api.messageTemplateFolders.create` | `write` | Create a new message template folder in the oldest active workspace that the token has access to. If you need to specify the workspace, we recommend using the [Create team folder](https://dev.frontapp.com/reference/create-team-folder) endpoint instead. Required scope: `message_templates:write` |
| `messageTemplateFolders.createByMessageTemplateFolders` | `front.api.messageTemplateFolders.createByMessageTemplateFolders` | `write` | Create a new message template folder as a child of the given folder Required scope: `message_templates:write` |
| `messageTemplateFolders.createByTeammates` | `front.api.messageTemplateFolders.createByTeammates` | `write` | Create a new message template folder belonging to the requested teammate. Required scope: `message_templates:write` |
| `messageTemplateFolders.createByTeams` | `front.api.messageTemplateFolders.createByTeams` | `write` | Create a new message template folder belonging to the requested team (workspace). Required scope: `message_templates:write` |
| `messageTemplateFolders.delete` | `front.api.messageTemplateFolders.delete` | `destructive` | Delete a message template folder and child folders/templates Required scope: `message_templates:delete` |
| `messageTemplateFolders.get` | `front.api.messageTemplateFolders.get` | `read` | Fetch a message template folder. Required scope: `message_templates:read` |
| `messageTemplateFolders.list` | `front.api.messageTemplateFolders.list` | `read` | List the message template folders. Required scope: `message_templates:read` |
| `messageTemplateFolders.listByMessageTemplateFolders` | `front.api.messageTemplateFolders.listByMessageTemplateFolders` | `read` | Fetch the child message templates folders of a message template folder. Required scope: `message_templates:read` |
| `messageTemplateFolders.listByTeammates` | `front.api.messageTemplateFolders.listByTeammates` | `read` | List the message template folders belonging to the requested teammate. Required scope: `message_templates:read` |
| `messageTemplateFolders.listByTeams` | `front.api.messageTemplateFolders.listByTeams` | `read` | List the message template folders belonging to the requested team (workspace). Required scope: `message_templates:read` |
| `messageTemplateFolders.update` | `front.api.messageTemplateFolders.update` | `write` | Update message template folder Required scope: `message_templates:write` |
| `messageTemplates.create` | `front.api.messageTemplates.create` | `write` | Create a new message template in the oldest active workspace that the token has access to. If you need to specify the workspace, we recommend using the [Create team message template](https://dev.frontapp.com/reference/create-team-message-template) endpoint instead. Required scope: `message_templates:write` |
| `messageTemplates.createByMessageTemplateFolders` | `front.api.messageTemplates.createByMessageTemplateFolders` | `write` | Create a new message template as a child of the given folder Required scope: `message_templates:write` |
| `messageTemplates.createByTeammates` | `front.api.messageTemplates.createByTeammates` | `write` | Create a new message template for the given teammate Required scope: `message_templates:write` |
| `messageTemplates.createByTeams` | `front.api.messageTemplates.createByTeams` | `write` | Create a new message template for the given team (workspace). Required scope: `message_templates:write` |
| `messageTemplates.delete` | `front.api.messageTemplates.delete` | `destructive` | Delete a message template Required scope: `message_templates:delete` |
| `messageTemplates.get` | `front.api.messageTemplates.get` | `read` | Fetch a message template. Required scope: `message_templates:read` |
| `messageTemplates.list` | `front.api.messageTemplates.list` | `read` | List the message templates. Required scope: `message_templates:read` |
| `messageTemplates.listByMessageTemplateFolders` | `front.api.messageTemplates.listByMessageTemplateFolders` | `read` | Fetch the child message templates of a message template folder. Required scope: `message_templates:read` |
| `messageTemplates.listByTeammates` | `front.api.messageTemplates.listByTeammates` | `read` | List the message templates belonging to the requested teammate. Required scope: `message_templates:read` |
| `messageTemplates.listByTeams` | `front.api.messageTemplates.listByTeams` | `read` | List the message templates belonging to the requested team (workspace). Required scope: `message_templates:read` |
| `messageTemplates.update` | `front.api.messageTemplates.update` | `write` | Update a message template. Required scope: `message_templates:write` |
| `notes.add` | `front.api.notes.add` | `write` | Create a new note on a contact. Required scope: `contacts:write` |
| `notes.list` | `front.api.notes.list` | `read` | List the notes added to a contact. Required scope: `contacts:read` |
| `privateInboxes.create` | `front.api.privateInboxes.create` | `write` | Create a private inbox for a teammate. Required scope: `inboxes:write` |
| `privateInboxes.list` | `front.api.privateInboxes.list` | `read` | List the private inboxes of a teammate. Required scope: `inboxes:read` |
| `reminders.update` | `front.api.reminders.update` | `write` | Snooze or unsnooze a conversation for the provided user. For private conversations, reminders can only be created and edited through the API for teammates that own the conversation. For shared conversations, reminders created and edited through the API are shared for all teammates within the shared inbox(es) that the conversation belongs to. Required scope: `conversations:write` |
| `replies.add` | `front.api.replies.add` | `write` | Add a reply to a comment on a [conversation](https://dev.frontapp.com/reference/conversations). Comment replies visually indicate which comment is being responded to, helping users follow the conversation. Required scope: `comments:write` |
| `rules.get` | `front.api.rules.get` | `read` | Fetch a rule. Required scope: `rules:read` |
| `rules.list` | `front.api.rules.list` | `read` | List the rules of the company. Required scope: `rules:read` |
| `rules.listByCompany` | `front.api.rules.listByCompany` | `read` | List the company rules. Required scope: `rules:read` |
| `rules.listByTeammates` | `front.api.rules.listByTeammates` | `read` | List the rules of a teammate. Required scope: `rules:read` |
| `rules.listByTeams` | `front.api.rules.listByTeams` | `read` | List the rules of a team (workspace). Required scope: `rules:read` |
| `search.search` | `front.api.search.search` | `read` | Search for conversations. Response will include a count of total matches and an array of conversations in descending order by last activity. See the [search syntax documentation](https://dev.frontapp.com/docs/search-1) for usage examples. **Note:** This endpoint is subject to [proportional rate limiting](https://dev.frontapp.com/docs/rate-limiting#additional-proportional-limiting) at 40% of your company's rate limit. Required scope: `conversations:read` |
| `shifts.create` | `front.api.shifts.create` | `write` | Create a shift in the oldest active workspace that the token has access to. If you need to specify the workspace, we recommend using the [Create team shift](https://dev.frontapp.com/reference/create-team-shift) endpoint instead. Required scope: `shifts:write` |
| `shifts.createByTeams` | `front.api.shifts.createByTeams` | `write` | Create a shift for a team (workspace). Required scope: `shifts:write` |
| `shifts.get` | `front.api.shifts.get` | `read` | Fetch a shift. Required scope: `shifts:read` |
| `shifts.list` | `front.api.shifts.list` | `read` | List the shifts. Required scope: `shifts:read` |
| `shifts.listByTeammates` | `front.api.shifts.listByTeammates` | `read` | Lists all the shifts for the teammate. Required scope: `shifts:read` |
| `shifts.listByTeams` | `front.api.shifts.listByTeams` | `read` | List the shifts for a team (workspace). Required scope: `shifts:read` |
| `shifts.update` | `front.api.shifts.update` | `write` | Update a shift. Required scope: `shifts:write` |
| `signatures.create` | `front.api.signatures.create` | `write` | Create a new signature for the given teammate Required scope: `signatures:write` |
| `signatures.createByTeams` | `front.api.signatures.createByTeams` | `write` | Create a new signature for the given team (workspace). Required scope: `signatures:write` |
| `signatures.delete` | `front.api.signatures.delete` | `destructive` | Delete signature Required scope: `signatures:delete` |
| `signatures.get` | `front.api.signatures.get` | `read` | Get the given signature. Required scope: `signatures:read` |
| `signatures.list` | `front.api.signatures.list` | `read` | List the signatures belonging to the given teammate. Required scope: `signatures:read` |
| `signatures.listByTeams` | `front.api.signatures.listByTeams` | `read` | List the signatures belonging to the given team (workspace). Required scope: `signatures:read` |
| `signatures.update` | `front.api.signatures.update` | `write` | Update signature Required scope: `signatures:write` |
| `statuses.get` | `front.api.statuses.get` | `read` | Fetch a ticket status. Required scope: `statuses:read` |
| `statuses.list` | `front.api.statuses.list` | `read` | List the ticket statuses available for your company. Required scope: `statuses:read` |
| `tags.addByConversations` | `front.api.tags.addByConversations` | `write` | Adds one or more tags to a conversation Required scope: `conversations:write` |
| `tags.create` | `front.api.tags.create` | `write` | Create a tag in the oldest team (workspace). This is a legacy endpoint. Use the Create company tag, Create team tag, or Create teammate tag endpoints instead. Required scope: `tags:write` |
| `tags.createByCompany` | `front.api.tags.createByCompany` | `write` | Create a company tag. Required scope: `tags:write` |
| `tags.createByTeammates` | `front.api.tags.createByTeammates` | `write` | Create a tag for a teammate. Required scope: `tags:write` |
| `tags.createByTeams` | `front.api.tags.createByTeams` | `write` | Create a tag for a team (workspace). Required scope: `tags:write` |
| `tags.delete` | `front.api.tags.delete` | `destructive` | Delete a tag. Required scope: `tags:delete` |
| `tags.get` | `front.api.tags.get` | `read` | Fetch a tag. Required scope: `tags:read` |
| `tags.list` | `front.api.tags.list` | `read` | List all the tags of the company that the API token has access to, whether they be company tags, team tags, or teammate tags. Required scope: `tags:read` |
| `tags.listByCompany` | `front.api.tags.listByCompany` | `read` | List the company tags. Required scope: `tags:read` |
| `tags.listByTeammates` | `front.api.tags.listByTeammates` | `read` | List the tags for a teammate. Required scope: `tags:read` |
| `tags.listByTeams` | `front.api.tags.listByTeams` | `read` | List the tags for a team (workspace). Required scope: `tags:read` |
| `tags.removeManyByConversations` | `front.api.tags.removeManyByConversations` | `destructive` | Removes one or more tags to a conversation Required scope: `conversations:write` |
| `tags.update` | `front.api.tags.update` | `write` | Update a tag. Required scope: `tags:write` |
| `teammateGroups.create` | `front.api.teammateGroups.create` | `write` | Create a new teammate group. Required scope: `teammate_groups:write` |
| `teammateGroups.delete` | `front.api.teammateGroups.delete` | `destructive` | Deletes a teammate group. Note - You cannot delete a teammate group that is managed by SCIM. Required scope: `teammate_groups:delete` |
| `teammateGroups.get` | `front.api.teammateGroups.get` | `read` | Fetch a teammate group. Required scope: `teammate_groups:read` |
| `teammateGroups.list` | `front.api.teammateGroups.list` | `read` | List the teammate groups in the company. Required scope: `teammate_groups:read` |
| `teammateGroups.update` | `front.api.teammateGroups.update` | `write` | Updates a teammate group. Note - You cannot modify a teammate group that is managed by SCIM. Required scope: `teammate_groups:write` |
| `teammates.addByInboxes` | `front.api.teammates.addByInboxes` | `write` | Give access to one or more teammates to an inbox. Required scope: `inboxes:write` |
| `teammates.addByShifts` | `front.api.teammates.addByShifts` | `write` | Add teammates to a shift. The selected teammates must be in the team that owns the shift. Required scope: `shifts:write` |
| `teammates.addByTeammateGroups` | `front.api.teammates.addByTeammateGroups` | `write` | Add teammate group teammates. Note - You cannot modify a teammate group that is managed by SCIM. Required scope: `teammate_groups:write` |
| `teammates.addByTeams` | `front.api.teammates.addByTeams` | `write` | Add one or more teammates to a team (workspace). Required scope: `teams:write` |
| `teammates.addByViews` | `front.api.teammates.addByViews` | `write` | Makes this view visible in specified teammates' sidebar navigation. Required scope: `views:write` |
| `teammates.deleteManyByInboxes` | `front.api.teammates.deleteManyByInboxes` | `destructive` | Remove access of one or more teammates from an inbox. Required scope: `inboxes:write` |
| `teammates.get` | `front.api.teammates.get` | `read` | Fetch a teammate. Required scope: `teammates:read` |
| `teammates.list` | `front.api.teammates.list` | `read` | List the teammates in the company. Required scope: `teammates:read` |
| `teammates.listByInboxes` | `front.api.teammates.listByInboxes` | `read` | List the teammates with access to an inbox. Required scope: `teammates:read` |
| `teammates.listByShifts` | `front.api.teammates.listByShifts` | `read` | List the teammates assigned to a shift. Required scope: `teammates:read` |
| `teammates.listByTeammateGroups` | `front.api.teammates.listByTeammateGroups` | `read` | List teammate group teammates. Required scope: `teammates:read` |
| `teammates.listCustomFields` | `front.api.teammates.listCustomFields` | `read` | Lists the custom fields that can be attached to a Teammate. Required scope: `custom_fields:read` |
| `teammates.removeManyByShifts` | `front.api.teammates.removeManyByShifts` | `destructive` | Remove teammates from a shift. Required scope: `shifts:write` |
| `teammates.removeManyByTeammateGroups` | `front.api.teammates.removeManyByTeammateGroups` | `destructive` | Remove teammate group teammates. Note - You cannot modify a teammate group that is managed by SCIM. Required scope: `teammate_groups:write` |
| `teammates.removeManyByTeams` | `front.api.teammates.removeManyByTeams` | `destructive` | Remove one or more teammates from a team (workspace). Required scope: `teams:write` |
| `teammates.update` | `front.api.teammates.update` | `write` | Update a teammate. Required scope: `teammates:write` |
| `teams.addByTeammateGroups` | `front.api.teams.addByTeammateGroups` | `write` | Adds teams to the teammate group. Any teams added to the teammate group will automatically link public inboxes. Non-public inboxes can be added to the teammate group separately. Required scope: `teammate_groups:write` |
| `teams.get` | `front.api.teams.get` | `read` | Fetch a team (workspace). Required scope: `teams:read` |
| `teams.list` | `front.api.teams.list` | `read` | List the teams (workspaces) in the company. Required scope: `teams:read` |
| `teams.listByTeammateGroups` | `front.api.teams.listByTeammateGroups` | `read` | List teams added to the teammate group. Any teams added to the teammate group will automatically link public inboxes. Required scope: `teams:read` |
| `teams.removeManyByTeammateGroups` | `front.api.teams.removeManyByTeammateGroups` | `destructive` | Remove teams from the teammate group. Unlinks to any associated team inboxes. Required scope: `teammate_groups:write` |
| `timeOffs.create` | `front.api.timeOffs.create` | `write` | Create a time off for a teammate. Required scope: `time_off:write` |
| `timeOffs.delete` | `front.api.timeOffs.delete` | `destructive` | Delete a time off. Required scope: `time_off:delete` |
| `timeOffs.get` | `front.api.timeOffs.get` | `read` | Fetch a time off. Required scope: `time_off:read` |
| `timeOffs.list` | `front.api.timeOffs.list` | `read` | List the time offs of a teammate. Required scope: `time_off:read` |
| `timeOffs.listByTeams` | `front.api.timeOffs.listByTeams` | `read` | List the time offs of all teammates in a team. Required scope: `time_off:read` |
| `timeOffs.update` | `front.api.timeOffs.update` | `write` | Update a time off. Required scope: `time_off:write` |
| `token.get` | `front.api.token.get` | `read` | Fetch the details of the API token. |
| `views.createByTeams` | `front.api.views.createByTeams` | `write` | Create a new view for a team. Required scope: `views:write` |
| `views.get` | `front.api.views.get` | `read` | Fetch a view. Required scope: `views:read` |
| `views.list` | `front.api.views.list` | `read` | List the views accessible to the authenticated token. Required scope: `views:read` |
| `views.listByTeams` | `front.api.views.listByTeams` | `read` | List the views of a team. Required scope: `views:read` |
| `views.update` | `front.api.views.update` | `write` | Update a view. Required scope: `views:write` |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 17 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/front

## License

Apache-2.0

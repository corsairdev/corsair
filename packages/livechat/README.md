# @corsair-dev/livechat

Read and answer LiveChat chats, manage agents, bots, groups, tags, canned responses and webhooks, and run chat and agent reports through the Text (LiveChat) APIs v3.6 (119 operations).

## Install

```bash
pnpm add @corsair-dev/livechat
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `agent.addUserToChat` | `livechat.api.agent.addUserToChat` | `write` | Adds a user to the chat. The following restrictions apply: The chat must be active. The requester must be present on the list of chat users. You can override it by setting the `ignore_requester_presence` parameter. You can't have more than one `customer` in the chat. Additional agents must also have access to the chat. `customer` must be added with `visibility: all`. |
| `agent.banCustomer` | `livechat.api.agent.banCustomer` | `destructive` | Bans the customer for a specific period of time. It immediately disconnects all active sessions of this customer and does not accept new ones during the ban lifespan. |
| `agent.deactivateChat` | `livechat.api.agent.deactivateChat` | `write` | Deactivates a chat by closing the currently open thread. Sending messages to this thread will no longer be possible. The requester must be present on the list of chat users (can be overridden with `ignore_requester_presence`). |
| `agent.deleteChatProperties` | `livechat.api.agent.deleteChatProperties` | `destructive` | Deletes the properties of a chat. |
| `agent.deleteEventProperties` | `livechat.api.agent.deleteEventProperties` | `destructive` | Deletes the properties of an event. |
| `agent.deleteThreadProperties` | `livechat.api.agent.deleteThreadProperties` | `destructive` | Deletes the properties of a thread. |
| `agent.followChat` | `livechat.api.agent.followChat` | `write` | Marks a chat as followed. All changes to the chat will be sent to the requester until the chat is reactivated or unfollowed. Chat members don't need to follow their chats; they receive all chat pushes regardless of follower status. |
| `agent.getChat` | `livechat.api.agent.getChat` | `read` | Returns a thread that the current agent has access to in a given chat. |
| `agent.getCustomer` | `livechat.api.agent.getCustomer` | `read` | Returns the info about the customer with a given `id`. |
| `agent.getThreadTranscript` | `livechat.api.agent.getThreadTranscript` | `read` | Returns a plain-text transcript of a given thread. The transcript includes messages, rich messages, files, and pre-chat and post-chat forms. |
| `agent.listAgentsForTransfer` | `livechat.api.agent.listAgentsForTransfer` | `read` | Returns the agents you can transfer a chat to. Agents are sorted ascendingly by the total number of active chats they have. Note that: The method only returns agents with statuses online and not accepting chats. Offline agents aren't returned. Only chats with customers are taken into account in `total_active_chats`. |
| `agent.listArchives` | `livechat.api.agent.listArchives` | `read` | Returns a list of the chats an agent has access to. Together with a chat, the events of one thread from this chat are returned. The list classification is based on threads — one chat per thread. The same chat object may appear on the list several times, but each time with a different thread. The returned chat is a complete object, not only a chat summary. |
| `agent.listChats` | `livechat.api.agent.listChats` | `read` | Returns summaries of the chats an agent has access to. |
| `agent.listRoutingStatuses` | `livechat.api.agent.listRoutingStatuses` | `read` | Returns the current routing status of each agent selected by the provided filters. |
| `agent.listThreads` | `livechat.api.agent.listThreads` | `read` | Returns threads that the current agent has access to in a given chat. |
| `agent.markEventsAsSeen` | `livechat.api.agent.markEventsAsSeen` | `write` | Marks an agent's events up to a specific time as read in a customer's chat window. |
| `agent.multicast` | `livechat.api.agent.multicast` | `destructive` | Sends a chat-unrelated multicast. Messages sent using `multicast` are not being saved. For example, it could be used in an app that sends notifications to agents when a specific condition is met (for instance, when an important customer starts a chat). |
| `agent.removeUserFromChat` | `livechat.api.agent.removeUserFromChat` | `write` | Removes a user from the chat. The following restrictions apply: You can't remove the `customer`. The requester must be present on the list of chat users. You can override it by setting the `ignore_requester_presence` parameter. |
| `agent.requestThreadSummary` | `livechat.api.agent.requestThreadSummary` | `write` | Requests an AI-generated summary of a specific thread. A deactivated thread can be summarized only once. For active threads, this method can be called multiple times, and the resulting summaries will be delivered as [system events](https://www.text.com/docs/api/events-and-properties/system-activities#summary) inside a thread for which the summary was requested. |
| `agent.resumeChat` | `livechat.api.agent.resumeChat` | `destructive` | Restarts an archived chat. Authors (except the requester) of all initial events must be listed in the `users` field. Default visibility of events and users is `all` and cannot be changed. The method updates the requester's `events_seen_up_to` as if they've seen all chat events. |
| `agent.sendEvent` | `livechat.api.agent.sendEvent` | `destructive` | Sends an [event object](https://www.text.com/docs/api/agent-chat/v3.6/data-structures#events). Use this method to send a message by specifying the `message` event type in the request. The user must be added to the chat before they can send an event. Events with `visibility: agents` are sent to agents only; events with `visibility: all` are sent to all users. Users with `visibility: agents` cannot send events with `visibility: all`. The method updates the requester's `events_seen_up_to` as if they've seen all chat events. |
| `agent.sendEventPreview` | `livechat.api.agent.sendEventPreview` | `write` | Sends an event that isn't saved in the chat. Use this method when you're preparing a longer response and want to send a partial update before sending the final message with Send Event. Only the `message` type is supported. Visibility must be set to `all` or skipped. The user must be added to the chat before they can send an event. |
| `agent.sendRichMessagePostback` | `livechat.api.agent.sendRichMessagePostback` | `write` | Sends a postback for a rich message event. |
| `agent.sendThinkingIndicator` | `livechat.api.agent.sendThinkingIndicator` | `write` | Sends a thinking indicator to a chat. |
| `agent.sendTypingIndicator` | `livechat.api.agent.sendTypingIndicator` | `write` | Sends a typing indicator to a chat. |
| `agent.setRoutingStatus` | `livechat.api.agent.setRoutingStatus` | `write` | Changes the status of an agent or a bot agent. |
| `agent.startChat` | `livechat.api.agent.startChat` | `destructive` | Starts a chat. Authors (except the requester) of all initial events must be listed in the `users` field. Default visibility of events and users is `all` and cannot be changed. The method updates the requester's `events_seen_up_to` as if they've seen all chat events. |
| `agent.tagThread` | `livechat.api.agent.tagThread` | `write` | Tags a given thread. Read how to `configuration.listTags` and `configuration.createTag`. |
| `agent.transferChat` | `livechat.api.agent.transferChat` | `write` | Transfers a chat to an agent or a group. The following restrictions apply: The transferred chat must be active. The requester must be present on the list of chat users. You can override it by setting the `ignore_requester_presence` parameter. When transferring directly to an agent, the agent must have access to the transferred chat. |
| `agent.unfollowChat` | `livechat.api.agent.unfollowChat` | `write` | Removes the requester from the chat followers. After that, only key changes to the chat (like `transfer_chat` or `close_active_thread`) will be sent to the requester. Chat members cannot unfollow the chat. |
| `agent.untagThread` | `livechat.api.agent.untagThread` | `write` | Untags a given thread. |
| `agent.updateChatProperties` | `livechat.api.agent.updateChatProperties` | `write` | Updates the properties of a chat. |
| `agent.updateCustomer` | `livechat.api.agent.updateCustomer` | `write` | Updates customer's properties. Apart from `id`, which is a required parameter, you also need to include at least one of the optional parameters. |
| `agent.updateEventProperties` | `livechat.api.agent.updateEventProperties` | `write` | Updates the properties of an event. |
| `agent.updateThreadProperties` | `livechat.api.agent.updateThreadProperties` | `write` | Updates the properties of a thread. |
| `configuration.addAutoAccess` | `livechat.api.configuration.addAutoAccess` | `write` | Creates an auto access rule. An auto access rule is a set of conditions for the tracking URL and geolocation of a customer. Auto access rules are ordered using a linked list; each rule points to the next element via the `next_id` field. |
| `configuration.approveAgent` | `livechat.api.configuration.approveAgent` | `write` | Approves an agent, allowing the agent to use the application. This method is not yet available for public use. Can be [sent in batch](https://www.text.com/docs/api/configuration/v3.6/batch-requests). |
| `configuration.checkProductLimitsForPlan` | `livechat.api.configuration.checkProductLimitsForPlan` | `read` | Compares your organization's current resources against a given plan and returns those that exceed its limits. Useful when considering downgrading the plan. |
| `configuration.createAgent` | `livechat.api.configuration.createAgent` | `destructive` | Creates a new agent with specified parameters within a license. Can be [sent in batch](https://www.text.com/docs/api/configuration/v3.6/batch-requests). |
| `configuration.createBot` | `livechat.api.configuration.createBot` | `destructive` | Creates a new bot. To make the bot available for receiving chats or webhooks, use the Set Routing Status method. Can be [sent in batch](https://www.text.com/docs/api/configuration/v3.6/batch-requests). |
| `configuration.createBotTemplate` | `livechat.api.configuration.createBotTemplate` | `destructive` | Creates a bot template for the Client ID provided in the request. One Client ID can register up to five bot templates. A bot based on a template will be automatically created on the license when the application is installed. Such a bot will have the same ID as the bot template. If the application is already installed on the license, the bot will be created only if `affect_existing_installations` is set to `true`. |
| `configuration.createCannedResponse` | `livechat.api.configuration.createCannedResponse` | `write` | Creates a canned response. The `text` field is sanitized on creation. If sanitization removes all content and the input becomes empty, the system rejects the request as invalid. |
| `configuration.createGreeting` | `livechat.api.configuration.createGreeting` | `write` | Creates a new greeting. |
| `configuration.createGroup` | `livechat.api.configuration.createGroup` | `write` | Creates a new group. |
| `configuration.createTag` | `livechat.api.configuration.createTag` | `write` | Creates a new tag. |
| `configuration.deleteAgent` | `livechat.api.configuration.deleteAgent` | `destructive` | Deletes an agent specified by `id`. Can be [sent in batch](https://www.text.com/docs/api/configuration/v3.6/batch-requests). |
| `configuration.deleteAutoAccess` | `livechat.api.configuration.deleteAutoAccess` | `destructive` | Deletes an existing auto access data structure specified by its ID. |
| `configuration.deleteBot` | `livechat.api.configuration.deleteBot` | `destructive` | Deletes a bot specified by `id`. Can be [sent in batch](https://www.text.com/docs/api/configuration/v3.6/batch-requests). |
| `configuration.deleteBotTemplate` | `livechat.api.configuration.deleteBotTemplate` | `destructive` | Deletes a bot template. The bots associated with the template will be deleted only if `affect_existing_installations` is set to `true`. |
| `configuration.deleteCannedResponse` | `livechat.api.configuration.deleteCannedResponse` | `destructive` | Deletes a canned response. |
| `configuration.deleteGreeting` | `livechat.api.configuration.deleteGreeting` | `destructive` | Deletes a greeting. |
| `configuration.deleteGroup` | `livechat.api.configuration.deleteGroup` | `destructive` | Deletes an existing group. |
| `configuration.deleteGroupProperties` | `livechat.api.configuration.deleteGroupProperties` | `destructive` | Deletes the properties set within a group. |
| `configuration.deleteLicenseProperties` | `livechat.api.configuration.deleteLicenseProperties` | `destructive` | Deletes the properties set within a license. |
| `configuration.deleteTag` | `livechat.api.configuration.deleteTag` | `destructive` | Deletes an existing tag. |
| `configuration.disableLicenseWebhooks` | `livechat.api.configuration.disableLicenseWebhooks` | `destructive` | Disables the webhooks on the license. The webhooks will stay disabled even after the associated application is reinstalled. To enable the webhooks again (and to rely on automatic webhooks enablement), use Enable License Webhooks. |
| `configuration.enableLicenseWebhooks` | `livechat.api.configuration.enableLicenseWebhooks` | `destructive` | Enables webhooks that were disabled via Disable License Webhooks. Use this method only if you disabled the webhooks on the license via Disable License Webhooks. Otherwise, the webhooks will be automatically enabled when the associated application is installed on the license. |
| `configuration.getAgent` | `livechat.api.configuration.getAgent` | `read` | Returns the info about an agent specified by `id`. |
| `configuration.getBot` | `livechat.api.configuration.getBot` | `read` | Returns the info about a bot with a given `id`. |
| `configuration.getGreeting` | `livechat.api.configuration.getGreeting` | `read` | Returns the details of a specific greeting. |
| `configuration.getGroup` | `livechat.api.configuration.getGroup` | `read` | Returns details about a group specified by its `id`. |
| `configuration.getLicenseWebhooksState` | `livechat.api.configuration.getLicenseWebhooksState` | `read` | Returns the state of webhooks registered for a given Client ID on the license associated with the access token. |
| `configuration.getProductSource` | `livechat.api.configuration.getProductSource` | `read` | Retrieves the `source` parameters that were passed when activating the Text product. |
| `configuration.issueBotToken` | `livechat.api.configuration.issueBotToken` | `destructive` | Issues a new token for the bot. The token is valid for 24 hours and cannot be revoked. The token has the following scopes that allow chatting: `chats--access:rw`, `agents-bot--my:rw`, `customers:rw`. The required `bot_secret` is returned in the Create Bot Template and Create Bot methods. If you lost the secret, you can reset it using the Reset Bot Template Secret or Reset Bot Secret methods. |
| `configuration.listAgents` | `livechat.api.configuration.listAgents` | `read` | Returns all agents within a license. |
| `configuration.listAutoAccesses` | `livechat.api.configuration.listAutoAccesses` | `read` | Returns all existing auto access data structures. |
| `configuration.listBots` | `livechat.api.configuration.listBots` | `read` | Returns the list of bots created within a license. The method behavior differs depending on who created the bot and what authorization method is used for the call. |
| `configuration.listBotTemplates` | `livechat.api.configuration.listBotTemplates` | `read` | Returns the list of bot templates created for a Client ID (application). |
| `configuration.listCannedResponses` | `livechat.api.configuration.listCannedResponses` | `read` | Returns a paginated list of canned responses. |
| `configuration.listChannels` | `livechat.api.configuration.listChannels` | `read` | Returns the summary of communication channels for your Text product. |
| `configuration.listCustomerBans` | `livechat.api.configuration.listCustomerBans` | `read` | Returns all active bans for a customer. |
| `configuration.listGreetings` | `livechat.api.configuration.listGreetings` | `read` | Returns a list of greetings. |
| `configuration.listGroups` | `livechat.api.configuration.listGroups` | `read` | Lists all the existing groups. |
| `configuration.listGroupsProperties` | `livechat.api.configuration.listGroupsProperties` | `read` | Returns the properties set within specified groups. Returns properties of groups in the license, regardless of the groups the requester belongs to. |
| `configuration.listLicenseProperties` | `livechat.api.configuration.listLicenseProperties` | `read` | Returns the properties set within a license. For properties without an explicit value assignment, the method will return the default values (if they exist). |
| `configuration.listProperties` | `livechat.api.configuration.listProperties` | `read` | Lists private and public properties owned by a given Client Id. |
| `configuration.listTags` | `livechat.api.configuration.listTags` | `read` | Lists the existing tags. |
| `configuration.listWebhookNames` | `livechat.api.configuration.listWebhookNames` | `read` | Lists all webhooks that are supported in a given API version. This method requires no authorization. |
| `configuration.listWebhooks` | `livechat.api.configuration.listWebhooks` | `read` | Lists all webhooks registered for the given Client ID. |
| `configuration.publishProperty` | `livechat.api.configuration.publishProperty` | `destructive` | Publishes a private property. A published property cannot be unpublished or unregistered. Published properties can be accessed by tokens belonging to any Client Id. |
| `configuration.reactivateEmail` | `livechat.api.configuration.reactivateEmail` | `destructive` | Reactivates email if it has been bounced. |
| `configuration.registerProperty` | `livechat.api.configuration.registerProperty` | `write` | Registers a new private property for a given Client Id. |
| `configuration.registerWebhook` | `livechat.api.configuration.registerWebhook` | `destructive` | Registers a webhook for the Client ID provided in the request. One Client ID can register up to three webhooks for every `action`. The `license` webhooks are enabled automatically when the webhook is regisered. For `bot` webhooks, you need to create a bot, register webhooks, and then call Set Routing Status. |
| `configuration.requestAgentUnsuspension` | `livechat.api.configuration.requestAgentUnsuspension` | `destructive` | Sends emails to license owners and vice owners with an unsuspension request. Can be used by a suspended agent. |
| `configuration.resetBotSecret` | `livechat.api.configuration.resetBotSecret` | `destructive` | Resets the secret for a given bot. |
| `configuration.resetBotTemplateSecret` | `livechat.api.configuration.resetBotTemplateSecret` | `destructive` | Resets the secret for a given bot template. |
| `configuration.suspendAgent` | `livechat.api.configuration.suspendAgent` | `destructive` | Suspends an agent specified by `id`. This method is not yet available for public use. Can be [sent in batch](https://www.text.com/docs/api/configuration/v3.6/batch-requests). |
| `configuration.unbanCustomer` | `livechat.api.configuration.unbanCustomer` | `write` | Lifts a ban from a customer. |
| `configuration.unregisterProperty` | `livechat.api.configuration.unregisterProperty` | `destructive` | Unregisters a private property. |
| `configuration.unregisterWebhook` | `livechat.api.configuration.unregisterWebhook` | `destructive` | Unregisters a webhook previously registered for a Client ID (application). |
| `configuration.unsuspendAgent` | `livechat.api.configuration.unsuspendAgent` | `write` | Unsuspends an agent specified by `id`. This method is not yet available for public use. Can be [sent in batch](https://www.text.com/docs/api/configuration/v3.6/batch-requests). |
| `configuration.updateAgent` | `livechat.api.configuration.updateAgent` | `write` | Updates the properties of an agent specified by `id`. Can be [sent in batch](https://www.text.com/docs/api/configuration/v3.6/batch-requests). |
| `configuration.updateAutoAccess` | `livechat.api.configuration.updateAutoAccess` | `write` | Updates an existing auto access rule. Only specified fields are updated (overwritten), leaving unspecified fields unchanged. Modifying `next_id` moves the auto access specified by `id` before the auto access specified by `next_id`. If `next_id` is an empty string, the auto access is placed at the end of the list. Omit `next_id` entirely if no reordering is needed. |
| `configuration.updateBot` | `livechat.api.configuration.updateBot` | `write` | Updates an existing bot. Can be [sent in batch](https://www.text.com/docs/api/configuration/v3.6/batch-requests). |
| `configuration.updateBotTemplate` | `livechat.api.configuration.updateBotTemplate` | `write` | Updates an existing bot template. |
| `configuration.updateCannedResponse` | `livechat.api.configuration.updateCannedResponse` | `write` | Updates a canned response. The `text` field is sanitized on update. If sanitization removes all content and the input becomes empty, the system rejects the request as invalid. |
| `configuration.updateCompanyDetails` | `livechat.api.configuration.updateCompanyDetails` | `write` | Updates company details of the license. |
| `configuration.updateGreeting` | `livechat.api.configuration.updateGreeting` | `write` | Updates the properties of a greeting. |
| `configuration.updateGroup` | `livechat.api.configuration.updateGroup` | `write` | Updates an existing group. |
| `configuration.updateGroupProperties` | `livechat.api.configuration.updateGroupProperties` | `write` | Updates a property value within a group as the property location. Doesn't overwrite existing values. |
| `configuration.updateLicenseProperties` | `livechat.api.configuration.updateLicenseProperties` | `write` | Updates a property value within a license. Doesn't overwrite existing values. |
| `configuration.updateTag` | `livechat.api.configuration.updateTag` | `write` | Updates an existing tag. |
| `reports.agentsAvailability` | `livechat.api.reports.agentsAvailability` | `read` | Returns for how long an agent, group, or the whole account was available for chatting during a specified period of time. Depending on the `distribution` parameter, the response contains a different time resolution. |
| `reports.agentsPerformance` | `livechat.api.reports.agentsPerformance` | `read` | Returns the total number of agent chats, the number of good and bad ratings they received, and how well they performed in the early stages of a chat. The report also shows the time an agent spent chatting, accepting and not accepting chats, as well as the total time they were logged in. |
| `reports.chatsDuration` | `livechat.api.reports.chatsDuration` | `read` | Returns the average chatting duration of agents within a license. |
| `reports.chatsEngagement` | `livechat.api.reports.chatsEngagement` | `read` | Returns the distribution of chats based on engagement during the specified period. |
| `reports.chatsFirstResponseTime` | `livechat.api.reports.chatsFirstResponseTime` | `read` | Returns the average agents' first response time within a licence. |
| `reports.chatsForms` | `livechat.api.reports.chatsForms` | `read` | Returns the number of submitted chat forms along with the count of specific answers. The `distribution` parameter has no effect on the response of this method. |
| `reports.chatsGreetingsConversion` | `livechat.api.reports.chatsGreetingsConversion` | `read` | Returns the number of greetings sent to the customers and how many of those resulted in a chat or a goal. Greetings are also known as targeted messages. The method returns only up to 100 values for each day. If there are more than 100 values, use the Text app to access the full data for a given day. |
| `reports.chatsGroups` | `livechat.api.reports.chatsGroups` | `read` | Returns the total number of chats handled by each group during the specified period. |
| `reports.chatsQueuedVisitors` | `livechat.api.reports.chatsQueuedVisitors` | `read` | Returns the number of customers who waited in the queue during the specified period. |
| `reports.chatsQueuedVisitorsLeft` | `livechat.api.reports.chatsQueuedVisitorsLeft` | `read` | Returns queue records for visitors who left the queue during the specified period. |
| `reports.chatsRanking` | `livechat.api.reports.chatsRanking` | `read` | Returns the ratio of good to bad ratings for each operator. The `distribution` parameter has no effect on the response of this method. |
| `reports.chatsRatings` | `livechat.api.reports.chatsRatings` | `read` | Returns the number of rated chats along with their ratings during a specified period of time. |
| `reports.chatsResponseTime` | `livechat.api.reports.chatsResponseTime` | `read` | Returns the average agents' response time within a licence. |
| `reports.chatsTags` | `livechat.api.reports.chatsTags` | `read` | Returns the distribution of tags for chats. |
| `reports.chatsTotalChats` | `livechat.api.reports.chatsTotalChats` | `read` | Returns how many chats occurred during the specified period. |
| `reports.customersUniqueVisitors` | `livechat.api.reports.customersUniqueVisitors` | `read` | Returns the total number of page views and unique visitors during the specified period. |
| `reports.tagsChatUsage` | `livechat.api.reports.tagsChatUsage` | `read` | Returns the total number of chats marked with each tag listed in the report. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/livechat

## License

Apache-2.0

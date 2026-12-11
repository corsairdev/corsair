// One entry per operation in livechat-manifest.json (LiveChat's OpenAPI spec). Risk levels
// follow .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { liveChatSchemaEntry } from './openapi-schema';
import { createLiveChatOperation as op } from './operations';

export const liveChatEndpointsNested = {
	agent: {
		addUserToChat: op('agent.addUserToChat'),
		banCustomer: op('agent.banCustomer'),
		deactivateChat: op('agent.deactivateChat'),
		deleteChatProperties: op('agent.deleteChatProperties'),
		deleteEventProperties: op('agent.deleteEventProperties'),
		deleteThreadProperties: op('agent.deleteThreadProperties'),
		followChat: op('agent.followChat'),
		getChat: op('agent.getChat'),
		getCustomer: op('agent.getCustomer'),
		getThreadTranscript: op('agent.getThreadTranscript'),
		listAgentsForTransfer: op('agent.listAgentsForTransfer'),
		listArchives: op('agent.listArchives'),
		listChats: op('agent.listChats'),
		listRoutingStatuses: op('agent.listRoutingStatuses'),
		listThreads: op('agent.listThreads'),
		markEventsAsSeen: op('agent.markEventsAsSeen'),
		multicast: op('agent.multicast'),
		removeUserFromChat: op('agent.removeUserFromChat'),
		requestThreadSummary: op('agent.requestThreadSummary'),
		resumeChat: op('agent.resumeChat'),
		sendEvent: op('agent.sendEvent'),
		sendEventPreview: op('agent.sendEventPreview'),
		sendRichMessagePostback: op('agent.sendRichMessagePostback'),
		sendThinkingIndicator: op('agent.sendThinkingIndicator'),
		sendTypingIndicator: op('agent.sendTypingIndicator'),
		setRoutingStatus: op('agent.setRoutingStatus'),
		startChat: op('agent.startChat'),
		tagThread: op('agent.tagThread'),
		transferChat: op('agent.transferChat'),
		unfollowChat: op('agent.unfollowChat'),
		untagThread: op('agent.untagThread'),
		updateChatProperties: op('agent.updateChatProperties'),
		updateCustomer: op('agent.updateCustomer'),
		updateEventProperties: op('agent.updateEventProperties'),
		updateThreadProperties: op('agent.updateThreadProperties'),
	},
	configuration: {
		addAutoAccess: op('configuration.addAutoAccess'),
		approveAgent: op('configuration.approveAgent'),
		checkProductLimitsForPlan: op('configuration.checkProductLimitsForPlan'),
		createAgent: op('configuration.createAgent'),
		createBot: op('configuration.createBot'),
		createBotTemplate: op('configuration.createBotTemplate'),
		createCannedResponse: op('configuration.createCannedResponse'),
		createGreeting: op('configuration.createGreeting'),
		createGroup: op('configuration.createGroup'),
		createTag: op('configuration.createTag'),
		deleteAgent: op('configuration.deleteAgent'),
		deleteAutoAccess: op('configuration.deleteAutoAccess'),
		deleteBot: op('configuration.deleteBot'),
		deleteBotTemplate: op('configuration.deleteBotTemplate'),
		deleteCannedResponse: op('configuration.deleteCannedResponse'),
		deleteGreeting: op('configuration.deleteGreeting'),
		deleteGroup: op('configuration.deleteGroup'),
		deleteGroupProperties: op('configuration.deleteGroupProperties'),
		deleteLicenseProperties: op('configuration.deleteLicenseProperties'),
		deleteTag: op('configuration.deleteTag'),
		disableLicenseWebhooks: op('configuration.disableLicenseWebhooks'),
		enableLicenseWebhooks: op('configuration.enableLicenseWebhooks'),
		getAgent: op('configuration.getAgent'),
		getBot: op('configuration.getBot'),
		getGreeting: op('configuration.getGreeting'),
		getGroup: op('configuration.getGroup'),
		getLicenseWebhooksState: op('configuration.getLicenseWebhooksState'),
		getProductSource: op('configuration.getProductSource'),
		issueBotToken: op('configuration.issueBotToken'),
		listAgents: op('configuration.listAgents'),
		listAutoAccesses: op('configuration.listAutoAccesses'),
		listBotTemplates: op('configuration.listBotTemplates'),
		listBots: op('configuration.listBots'),
		listCannedResponses: op('configuration.listCannedResponses'),
		listChannels: op('configuration.listChannels'),
		listCustomerBans: op('configuration.listCustomerBans'),
		listGreetings: op('configuration.listGreetings'),
		listGroups: op('configuration.listGroups'),
		listGroupsProperties: op('configuration.listGroupsProperties'),
		listLicenseProperties: op('configuration.listLicenseProperties'),
		listProperties: op('configuration.listProperties'),
		listTags: op('configuration.listTags'),
		listWebhookNames: op('configuration.listWebhookNames'),
		listWebhooks: op('configuration.listWebhooks'),
		publishProperty: op('configuration.publishProperty'),
		reactivateEmail: op('configuration.reactivateEmail'),
		registerProperty: op('configuration.registerProperty'),
		registerWebhook: op('configuration.registerWebhook'),
		requestAgentUnsuspension: op('configuration.requestAgentUnsuspension'),
		resetBotSecret: op('configuration.resetBotSecret'),
		resetBotTemplateSecret: op('configuration.resetBotTemplateSecret'),
		suspendAgent: op('configuration.suspendAgent'),
		unbanCustomer: op('configuration.unbanCustomer'),
		unregisterProperty: op('configuration.unregisterProperty'),
		unregisterWebhook: op('configuration.unregisterWebhook'),
		unsuspendAgent: op('configuration.unsuspendAgent'),
		updateAgent: op('configuration.updateAgent'),
		updateAutoAccess: op('configuration.updateAutoAccess'),
		updateBot: op('configuration.updateBot'),
		updateBotTemplate: op('configuration.updateBotTemplate'),
		updateCannedResponse: op('configuration.updateCannedResponse'),
		updateCompanyDetails: op('configuration.updateCompanyDetails'),
		updateGreeting: op('configuration.updateGreeting'),
		updateGroup: op('configuration.updateGroup'),
		updateGroupProperties: op('configuration.updateGroupProperties'),
		updateLicenseProperties: op('configuration.updateLicenseProperties'),
		updateTag: op('configuration.updateTag'),
	},
	reports: {
		agentsAvailability: op('reports.agentsAvailability'),
		agentsPerformance: op('reports.agentsPerformance'),
		chatsDuration: op('reports.chatsDuration'),
		chatsEngagement: op('reports.chatsEngagement'),
		chatsFirstResponseTime: op('reports.chatsFirstResponseTime'),
		chatsForms: op('reports.chatsForms'),
		chatsGreetingsConversion: op('reports.chatsGreetingsConversion'),
		chatsGroups: op('reports.chatsGroups'),
		chatsQueuedVisitors: op('reports.chatsQueuedVisitors'),
		chatsQueuedVisitorsLeft: op('reports.chatsQueuedVisitorsLeft'),
		chatsRanking: op('reports.chatsRanking'),
		chatsRatings: op('reports.chatsRatings'),
		chatsResponseTime: op('reports.chatsResponseTime'),
		chatsTags: op('reports.chatsTags'),
		chatsTotalChats: op('reports.chatsTotalChats'),
		customersUniqueVisitors: op('reports.customersUniqueVisitors'),
		tagsChatUsage: op('reports.tagsChatUsage'),
	},
} as const;

export const liveChatEndpointSchemas = {
	'agent.addUserToChat': liveChatSchemaEntry('agent.addUserToChat'),
	'agent.banCustomer': liveChatSchemaEntry('agent.banCustomer'),
	'agent.deactivateChat': liveChatSchemaEntry('agent.deactivateChat'),
	'agent.deleteChatProperties': liveChatSchemaEntry(
		'agent.deleteChatProperties',
	),
	'agent.deleteEventProperties': liveChatSchemaEntry(
		'agent.deleteEventProperties',
	),
	'agent.deleteThreadProperties': liveChatSchemaEntry(
		'agent.deleteThreadProperties',
	),
	'agent.followChat': liveChatSchemaEntry('agent.followChat'),
	'agent.getChat': liveChatSchemaEntry('agent.getChat'),
	'agent.getCustomer': liveChatSchemaEntry('agent.getCustomer'),
	'agent.getThreadTranscript': liveChatSchemaEntry('agent.getThreadTranscript'),
	'agent.listAgentsForTransfer': liveChatSchemaEntry(
		'agent.listAgentsForTransfer',
	),
	'agent.listArchives': liveChatSchemaEntry('agent.listArchives'),
	'agent.listChats': liveChatSchemaEntry('agent.listChats'),
	'agent.listRoutingStatuses': liveChatSchemaEntry('agent.listRoutingStatuses'),
	'agent.listThreads': liveChatSchemaEntry('agent.listThreads'),
	'agent.markEventsAsSeen': liveChatSchemaEntry('agent.markEventsAsSeen'),
	'agent.multicast': liveChatSchemaEntry('agent.multicast'),
	'agent.removeUserFromChat': liveChatSchemaEntry('agent.removeUserFromChat'),
	'agent.requestThreadSummary': liveChatSchemaEntry(
		'agent.requestThreadSummary',
	),
	'agent.resumeChat': liveChatSchemaEntry('agent.resumeChat'),
	'agent.sendEvent': liveChatSchemaEntry('agent.sendEvent'),
	'agent.sendEventPreview': liveChatSchemaEntry('agent.sendEventPreview'),
	'agent.sendRichMessagePostback': liveChatSchemaEntry(
		'agent.sendRichMessagePostback',
	),
	'agent.sendThinkingIndicator': liveChatSchemaEntry(
		'agent.sendThinkingIndicator',
	),
	'agent.sendTypingIndicator': liveChatSchemaEntry('agent.sendTypingIndicator'),
	'agent.setRoutingStatus': liveChatSchemaEntry('agent.setRoutingStatus'),
	'agent.startChat': liveChatSchemaEntry('agent.startChat'),
	'agent.tagThread': liveChatSchemaEntry('agent.tagThread'),
	'agent.transferChat': liveChatSchemaEntry('agent.transferChat'),
	'agent.unfollowChat': liveChatSchemaEntry('agent.unfollowChat'),
	'agent.untagThread': liveChatSchemaEntry('agent.untagThread'),
	'agent.updateChatProperties': liveChatSchemaEntry(
		'agent.updateChatProperties',
	),
	'agent.updateCustomer': liveChatSchemaEntry('agent.updateCustomer'),
	'agent.updateEventProperties': liveChatSchemaEntry(
		'agent.updateEventProperties',
	),
	'agent.updateThreadProperties': liveChatSchemaEntry(
		'agent.updateThreadProperties',
	),
	'configuration.addAutoAccess': liveChatSchemaEntry(
		'configuration.addAutoAccess',
	),
	'configuration.approveAgent': liveChatSchemaEntry(
		'configuration.approveAgent',
	),
	'configuration.checkProductLimitsForPlan': liveChatSchemaEntry(
		'configuration.checkProductLimitsForPlan',
	),
	'configuration.createAgent': liveChatSchemaEntry('configuration.createAgent'),
	'configuration.createBot': liveChatSchemaEntry('configuration.createBot'),
	'configuration.createBotTemplate': liveChatSchemaEntry(
		'configuration.createBotTemplate',
	),
	'configuration.createCannedResponse': liveChatSchemaEntry(
		'configuration.createCannedResponse',
	),
	'configuration.createGreeting': liveChatSchemaEntry(
		'configuration.createGreeting',
	),
	'configuration.createGroup': liveChatSchemaEntry('configuration.createGroup'),
	'configuration.createTag': liveChatSchemaEntry('configuration.createTag'),
	'configuration.deleteAgent': liveChatSchemaEntry('configuration.deleteAgent'),
	'configuration.deleteAutoAccess': liveChatSchemaEntry(
		'configuration.deleteAutoAccess',
	),
	'configuration.deleteBot': liveChatSchemaEntry('configuration.deleteBot'),
	'configuration.deleteBotTemplate': liveChatSchemaEntry(
		'configuration.deleteBotTemplate',
	),
	'configuration.deleteCannedResponse': liveChatSchemaEntry(
		'configuration.deleteCannedResponse',
	),
	'configuration.deleteGreeting': liveChatSchemaEntry(
		'configuration.deleteGreeting',
	),
	'configuration.deleteGroup': liveChatSchemaEntry('configuration.deleteGroup'),
	'configuration.deleteGroupProperties': liveChatSchemaEntry(
		'configuration.deleteGroupProperties',
	),
	'configuration.deleteLicenseProperties': liveChatSchemaEntry(
		'configuration.deleteLicenseProperties',
	),
	'configuration.deleteTag': liveChatSchemaEntry('configuration.deleteTag'),
	'configuration.disableLicenseWebhooks': liveChatSchemaEntry(
		'configuration.disableLicenseWebhooks',
	),
	'configuration.enableLicenseWebhooks': liveChatSchemaEntry(
		'configuration.enableLicenseWebhooks',
	),
	'configuration.getAgent': liveChatSchemaEntry('configuration.getAgent'),
	'configuration.getBot': liveChatSchemaEntry('configuration.getBot'),
	'configuration.getGreeting': liveChatSchemaEntry('configuration.getGreeting'),
	'configuration.getGroup': liveChatSchemaEntry('configuration.getGroup'),
	'configuration.getLicenseWebhooksState': liveChatSchemaEntry(
		'configuration.getLicenseWebhooksState',
	),
	'configuration.getProductSource': liveChatSchemaEntry(
		'configuration.getProductSource',
	),
	'configuration.issueBotToken': liveChatSchemaEntry(
		'configuration.issueBotToken',
	),
	'configuration.listAgents': liveChatSchemaEntry('configuration.listAgents'),
	'configuration.listAutoAccesses': liveChatSchemaEntry(
		'configuration.listAutoAccesses',
	),
	'configuration.listBotTemplates': liveChatSchemaEntry(
		'configuration.listBotTemplates',
	),
	'configuration.listBots': liveChatSchemaEntry('configuration.listBots'),
	'configuration.listCannedResponses': liveChatSchemaEntry(
		'configuration.listCannedResponses',
	),
	'configuration.listChannels': liveChatSchemaEntry(
		'configuration.listChannels',
	),
	'configuration.listCustomerBans': liveChatSchemaEntry(
		'configuration.listCustomerBans',
	),
	'configuration.listGreetings': liveChatSchemaEntry(
		'configuration.listGreetings',
	),
	'configuration.listGroups': liveChatSchemaEntry('configuration.listGroups'),
	'configuration.listGroupsProperties': liveChatSchemaEntry(
		'configuration.listGroupsProperties',
	),
	'configuration.listLicenseProperties': liveChatSchemaEntry(
		'configuration.listLicenseProperties',
	),
	'configuration.listProperties': liveChatSchemaEntry(
		'configuration.listProperties',
	),
	'configuration.listTags': liveChatSchemaEntry('configuration.listTags'),
	'configuration.listWebhookNames': liveChatSchemaEntry(
		'configuration.listWebhookNames',
	),
	'configuration.listWebhooks': liveChatSchemaEntry(
		'configuration.listWebhooks',
	),
	'configuration.publishProperty': liveChatSchemaEntry(
		'configuration.publishProperty',
	),
	'configuration.reactivateEmail': liveChatSchemaEntry(
		'configuration.reactivateEmail',
	),
	'configuration.registerProperty': liveChatSchemaEntry(
		'configuration.registerProperty',
	),
	'configuration.registerWebhook': liveChatSchemaEntry(
		'configuration.registerWebhook',
	),
	'configuration.requestAgentUnsuspension': liveChatSchemaEntry(
		'configuration.requestAgentUnsuspension',
	),
	'configuration.resetBotSecret': liveChatSchemaEntry(
		'configuration.resetBotSecret',
	),
	'configuration.resetBotTemplateSecret': liveChatSchemaEntry(
		'configuration.resetBotTemplateSecret',
	),
	'configuration.suspendAgent': liveChatSchemaEntry(
		'configuration.suspendAgent',
	),
	'configuration.unbanCustomer': liveChatSchemaEntry(
		'configuration.unbanCustomer',
	),
	'configuration.unregisterProperty': liveChatSchemaEntry(
		'configuration.unregisterProperty',
	),
	'configuration.unregisterWebhook': liveChatSchemaEntry(
		'configuration.unregisterWebhook',
	),
	'configuration.unsuspendAgent': liveChatSchemaEntry(
		'configuration.unsuspendAgent',
	),
	'configuration.updateAgent': liveChatSchemaEntry('configuration.updateAgent'),
	'configuration.updateAutoAccess': liveChatSchemaEntry(
		'configuration.updateAutoAccess',
	),
	'configuration.updateBot': liveChatSchemaEntry('configuration.updateBot'),
	'configuration.updateBotTemplate': liveChatSchemaEntry(
		'configuration.updateBotTemplate',
	),
	'configuration.updateCannedResponse': liveChatSchemaEntry(
		'configuration.updateCannedResponse',
	),
	'configuration.updateCompanyDetails': liveChatSchemaEntry(
		'configuration.updateCompanyDetails',
	),
	'configuration.updateGreeting': liveChatSchemaEntry(
		'configuration.updateGreeting',
	),
	'configuration.updateGroup': liveChatSchemaEntry('configuration.updateGroup'),
	'configuration.updateGroupProperties': liveChatSchemaEntry(
		'configuration.updateGroupProperties',
	),
	'configuration.updateLicenseProperties': liveChatSchemaEntry(
		'configuration.updateLicenseProperties',
	),
	'configuration.updateTag': liveChatSchemaEntry('configuration.updateTag'),
	'reports.agentsAvailability': liveChatSchemaEntry(
		'reports.agentsAvailability',
	),
	'reports.agentsPerformance': liveChatSchemaEntry('reports.agentsPerformance'),
	'reports.chatsDuration': liveChatSchemaEntry('reports.chatsDuration'),
	'reports.chatsEngagement': liveChatSchemaEntry('reports.chatsEngagement'),
	'reports.chatsFirstResponseTime': liveChatSchemaEntry(
		'reports.chatsFirstResponseTime',
	),
	'reports.chatsForms': liveChatSchemaEntry('reports.chatsForms'),
	'reports.chatsGreetingsConversion': liveChatSchemaEntry(
		'reports.chatsGreetingsConversion',
	),
	'reports.chatsGroups': liveChatSchemaEntry('reports.chatsGroups'),
	'reports.chatsQueuedVisitors': liveChatSchemaEntry(
		'reports.chatsQueuedVisitors',
	),
	'reports.chatsQueuedVisitorsLeft': liveChatSchemaEntry(
		'reports.chatsQueuedVisitorsLeft',
	),
	'reports.chatsRanking': liveChatSchemaEntry('reports.chatsRanking'),
	'reports.chatsRatings': liveChatSchemaEntry('reports.chatsRatings'),
	'reports.chatsResponseTime': liveChatSchemaEntry('reports.chatsResponseTime'),
	'reports.chatsTags': liveChatSchemaEntry('reports.chatsTags'),
	'reports.chatsTotalChats': liveChatSchemaEntry('reports.chatsTotalChats'),
	'reports.customersUniqueVisitors': liveChatSchemaEntry(
		'reports.customersUniqueVisitors',
	),
	'reports.tagsChatUsage': liveChatSchemaEntry('reports.tagsChatUsage'),
} satisfies RequiredPluginEndpointSchemas<typeof liveChatEndpointsNested>;

export const liveChatEndpointMeta = {
	'agent.addUserToChat': {
		riskLevel: 'write',
		description:
			"Adds a user to the chat. The following restrictions apply: The chat must be active. The requester must be present on the list of chat users. You can override it by setting the `ignore_requester_presence` parameter. You can't have more than one `customer` in the chat. Additional agents must also have access to the chat. `customer` must be added with `visibility: all`.",
	},
	'agent.banCustomer': {
		riskLevel: 'destructive',
		description:
			'Bans the customer for a specific period of time. It immediately disconnects all active sessions of this customer and does not accept new ones during the ban lifespan.',
	},
	'agent.deactivateChat': {
		riskLevel: 'write',
		description:
			'Deactivates a chat by closing the currently open thread. Sending messages to this thread will no longer be possible. The requester must be present on the list of chat users (can be overridden with `ignore_requester_presence`).',
	},
	'agent.deleteChatProperties': {
		riskLevel: 'destructive',
		description: 'Deletes the properties of a chat.',
	},
	'agent.deleteEventProperties': {
		riskLevel: 'destructive',
		description: 'Deletes the properties of an event.',
	},
	'agent.deleteThreadProperties': {
		riskLevel: 'destructive',
		description: 'Deletes the properties of a thread.',
	},
	'agent.followChat': {
		riskLevel: 'write',
		description:
			"Marks a chat as followed. All changes to the chat will be sent to the requester until the chat is reactivated or unfollowed. Chat members don't need to follow their chats; they receive all chat pushes regardless of follower status.",
	},
	'agent.getChat': {
		riskLevel: 'read',
		description:
			'Returns a thread that the current agent has access to in a given chat.',
	},
	'agent.getCustomer': {
		riskLevel: 'read',
		description: 'Returns the info about the customer with a given `id`.',
	},
	'agent.getThreadTranscript': {
		riskLevel: 'read',
		description:
			'Returns a plain-text transcript of a given thread. The transcript includes messages, rich messages, files, and pre-chat and post-chat forms.',
	},
	'agent.listAgentsForTransfer': {
		riskLevel: 'read',
		description:
			"Returns the agents you can transfer a chat to. Agents are sorted ascendingly by the total number of active chats they have. Note that: The method only returns agents with statuses online and not accepting chats. Offline agents aren't returned. Only chats with customers are taken into account in `total_active_chats`.",
	},
	'agent.listArchives': {
		riskLevel: 'read',
		description:
			'Returns a list of the chats an agent has access to. Together with a chat, the events of one thread from this chat are returned. The list classification is based on threads — one chat per thread. The same chat object may appear on the list several times, but each time with a different thread. The returned chat is a complete object, not only a chat summary.',
	},
	'agent.listChats': {
		riskLevel: 'read',
		description: 'Returns summaries of the chats an agent has access to.',
	},
	'agent.listRoutingStatuses': {
		riskLevel: 'read',
		description:
			'Returns the current routing status of each agent selected by the provided filters.',
	},
	'agent.listThreads': {
		riskLevel: 'read',
		description:
			'Returns threads that the current agent has access to in a given chat.',
	},
	'agent.markEventsAsSeen': {
		riskLevel: 'write',
		description:
			"Marks an agent's events up to a specific time as read in a customer's chat window.",
	},
	'agent.multicast': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Sends a chat-unrelated multicast. Messages sent using `multicast` are not being saved. For example, it could be used in an app that sends notifications to agents when a specific condition is met (for instance, when an important customer starts a chat).',
	},
	'agent.removeUserFromChat': {
		riskLevel: 'write',
		description:
			"Removes a user from the chat. The following restrictions apply: You can't remove the `customer`. The requester must be present on the list of chat users. You can override it by setting the `ignore_requester_presence` parameter.",
	},
	'agent.requestThreadSummary': {
		riskLevel: 'write',
		description:
			'Requests an AI-generated summary of a specific thread. A deactivated thread can be summarized only once. For active threads, this method can be called multiple times, and the resulting summaries will be delivered as [system events](https://www.text.com/docs/api/events-and-properties/system-activities#summary) inside a thread for which the summary was requested.',
	},
	'agent.resumeChat': {
		riskLevel: 'destructive',
		description:
			"Restarts an archived chat. Authors (except the requester) of all initial events must be listed in the `users` field. Default visibility of events and users is `all` and cannot be changed. The method updates the requester's `events_seen_up_to` as if they've seen all chat events.",
	},
	'agent.sendEvent': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Sends an [event object](https://www.text.com/docs/api/agent-chat/v3.6/data-structures#events). Use this method to send a message by specifying the `message` event type in the request. The user must be added to the chat before they can send an event. Events with `visibility: agents` are sent to agents only; events with `visibility: all` are sent to all users. Users with `visibility: agents` cannot send events with `visibility: all`. The method updates the requester's `events_seen_up_to` as if they've seen all chat events.",
	},
	'agent.sendEventPreview': {
		riskLevel: 'write',
		description:
			"Sends an event that isn't saved in the chat. Use this method when you're preparing a longer response and want to send a partial update before sending the final message with Send Event. Only the `message` type is supported. Visibility must be set to `all` or skipped. The user must be added to the chat before they can send an event.",
	},
	'agent.sendRichMessagePostback': {
		riskLevel: 'write',
		description: 'Sends a postback for a rich message event.',
	},
	'agent.sendThinkingIndicator': {
		riskLevel: 'write',
		description: 'Sends a thinking indicator to a chat.',
	},
	'agent.sendTypingIndicator': {
		riskLevel: 'write',
		description: 'Sends a typing indicator to a chat.',
	},
	'agent.setRoutingStatus': {
		riskLevel: 'write',
		description: 'Changes the status of an agent or a bot agent.',
	},
	'agent.startChat': {
		riskLevel: 'destructive',
		description:
			"Starts a chat. Authors (except the requester) of all initial events must be listed in the `users` field. Default visibility of events and users is `all` and cannot be changed. The method updates the requester's `events_seen_up_to` as if they've seen all chat events.",
	},
	'agent.tagThread': {
		riskLevel: 'write',
		description:
			'Tags a given thread. Read how to `configuration.listTags` and `configuration.createTag`.',
	},
	'agent.transferChat': {
		riskLevel: 'write',
		description:
			'Transfers a chat to an agent or a group. The following restrictions apply: The transferred chat must be active. The requester must be present on the list of chat users. You can override it by setting the `ignore_requester_presence` parameter. When transferring directly to an agent, the agent must have access to the transferred chat.',
	},
	'agent.unfollowChat': {
		riskLevel: 'write',
		description:
			'Removes the requester from the chat followers. After that, only key changes to the chat (like `transfer_chat` or `close_active_thread`) will be sent to the requester. Chat members cannot unfollow the chat.',
	},
	'agent.untagThread': {
		riskLevel: 'write',
		description: 'Untags a given thread.',
	},
	'agent.updateChatProperties': {
		riskLevel: 'write',
		description: 'Updates the properties of a chat.',
	},
	'agent.updateCustomer': {
		riskLevel: 'write',
		description:
			"Updates customer's properties. Apart from `id`, which is a required parameter, you also need to include at least one of the optional parameters.",
	},
	'agent.updateEventProperties': {
		riskLevel: 'write',
		description: 'Updates the properties of an event.',
	},
	'agent.updateThreadProperties': {
		riskLevel: 'write',
		description: 'Updates the properties of a thread.',
	},
	'configuration.addAutoAccess': {
		riskLevel: 'write',
		description:
			'Creates an auto access rule. An auto access rule is a set of conditions for the tracking URL and geolocation of a customer. Auto access rules are ordered using a linked list; each rule points to the next element via the `next_id` field.',
	},
	'configuration.approveAgent': {
		riskLevel: 'write',
		description:
			'Approves an agent, allowing the agent to use the application. This method is not yet available for public use. Can be [sent in batch](https://www.text.com/docs/api/configuration/v3.6/batch-requests).',
	},
	'configuration.checkProductLimitsForPlan': {
		riskLevel: 'read',
		description:
			"Compares your organization's current resources against a given plan and returns those that exceed its limits. Useful when considering downgrading the plan.",
	},
	'configuration.createAgent': {
		riskLevel: 'destructive',
		description:
			'Creates a new agent with specified parameters within a license. Can be [sent in batch](https://www.text.com/docs/api/configuration/v3.6/batch-requests).',
	},
	'configuration.createBot': {
		riskLevel: 'destructive',
		description:
			'Creates a new bot. To make the bot available for receiving chats or webhooks, use the Set Routing Status method. Can be [sent in batch](https://www.text.com/docs/api/configuration/v3.6/batch-requests).',
	},
	'configuration.createBotTemplate': {
		riskLevel: 'destructive',
		description:
			'Creates a bot template for the Client ID provided in the request. One Client ID can register up to five bot templates. A bot based on a template will be automatically created on the license when the application is installed. Such a bot will have the same ID as the bot template. If the application is already installed on the license, the bot will be created only if `affect_existing_installations` is set to `true`.',
	},
	'configuration.createCannedResponse': {
		riskLevel: 'write',
		description:
			'Creates a canned response. The `text` field is sanitized on creation. If sanitization removes all content and the input becomes empty, the system rejects the request as invalid.',
	},
	'configuration.createGreeting': {
		riskLevel: 'write',
		description: 'Creates a new greeting.',
	},
	'configuration.createGroup': {
		riskLevel: 'write',
		description: 'Creates a new group.',
	},
	'configuration.createTag': {
		riskLevel: 'write',
		description: 'Creates a new tag.',
	},
	'configuration.deleteAgent': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an agent specified by `id`. Can be [sent in batch](https://www.text.com/docs/api/configuration/v3.6/batch-requests).',
	},
	'configuration.deleteAutoAccess': {
		riskLevel: 'destructive',
		description:
			'Deletes an existing auto access data structure specified by its ID.',
	},
	'configuration.deleteBot': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a bot specified by `id`. Can be [sent in batch](https://www.text.com/docs/api/configuration/v3.6/batch-requests).',
	},
	'configuration.deleteBotTemplate': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a bot template. The bots associated with the template will be deleted only if `affect_existing_installations` is set to `true`.',
	},
	'configuration.deleteCannedResponse': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a canned response.',
	},
	'configuration.deleteGreeting': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a greeting.',
	},
	'configuration.deleteGroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an existing group.',
	},
	'configuration.deleteGroupProperties': {
		riskLevel: 'destructive',
		description: 'Deletes the properties set within a group.',
	},
	'configuration.deleteLicenseProperties': {
		riskLevel: 'destructive',
		description: 'Deletes the properties set within a license.',
	},
	'configuration.deleteTag': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an existing tag.',
	},
	'configuration.disableLicenseWebhooks': {
		riskLevel: 'destructive',
		description:
			'Disables the webhooks on the license. The webhooks will stay disabled even after the associated application is reinstalled. To enable the webhooks again (and to rely on automatic webhooks enablement), use Enable License Webhooks.',
	},
	'configuration.enableLicenseWebhooks': {
		riskLevel: 'destructive',
		description:
			'Enables webhooks that were disabled via Disable License Webhooks. Use this method only if you disabled the webhooks on the license via Disable License Webhooks. Otherwise, the webhooks will be automatically enabled when the associated application is installed on the license.',
	},
	'configuration.getAgent': {
		riskLevel: 'read',
		description: 'Returns the info about an agent specified by `id`.',
	},
	'configuration.getBot': {
		riskLevel: 'read',
		description: 'Returns the info about a bot with a given `id`.',
	},
	'configuration.getGreeting': {
		riskLevel: 'read',
		description: 'Returns the details of a specific greeting.',
	},
	'configuration.getGroup': {
		riskLevel: 'read',
		description: 'Returns details about a group specified by its `id`.',
	},
	'configuration.getLicenseWebhooksState': {
		riskLevel: 'read',
		description:
			'Returns the state of webhooks registered for a given Client ID on the license associated with the access token.',
	},
	'configuration.getProductSource': {
		riskLevel: 'read',
		description:
			'Retrieves the `source` parameters that were passed when activating the Text product.',
	},
	'configuration.issueBotToken': {
		riskLevel: 'destructive',
		description:
			'Issues a new token for the bot. The token is valid for 24 hours and cannot be revoked. The token has the following scopes that allow chatting: `chats--access:rw`, `agents-bot--my:rw`, `customers:rw`. The required `bot_secret` is returned in the Create Bot Template and Create Bot methods. If you lost the secret, you can reset it using the Reset Bot Template Secret or Reset Bot Secret methods.',
	},
	'configuration.listAgents': {
		riskLevel: 'read',
		description: 'Returns all agents within a license.',
	},
	'configuration.listAutoAccesses': {
		riskLevel: 'read',
		description: 'Returns all existing auto access data structures.',
	},
	'configuration.listBotTemplates': {
		riskLevel: 'read',
		description:
			'Returns the list of bot templates created for a Client ID (application).',
	},
	'configuration.listBots': {
		riskLevel: 'read',
		description:
			'Returns the list of bots created within a license. The method behavior differs depending on who created the bot and what authorization method is used for the call.',
	},
	'configuration.listCannedResponses': {
		riskLevel: 'read',
		description: 'Returns a paginated list of canned responses.',
	},
	'configuration.listChannels': {
		riskLevel: 'read',
		description:
			'Returns the summary of communication channels for your Text product.',
	},
	'configuration.listCustomerBans': {
		riskLevel: 'read',
		description: 'Returns all active bans for a customer.',
	},
	'configuration.listGreetings': {
		riskLevel: 'read',
		description: 'Returns a list of greetings.',
	},
	'configuration.listGroups': {
		riskLevel: 'read',
		description: 'Lists all the existing groups.',
	},
	'configuration.listGroupsProperties': {
		riskLevel: 'read',
		description:
			'Returns the properties set within specified groups. Returns properties of groups in the license, regardless of the groups the requester belongs to.',
	},
	'configuration.listLicenseProperties': {
		riskLevel: 'read',
		description:
			'Returns the properties set within a license. For properties without an explicit value assignment, the method will return the default values (if they exist).',
	},
	'configuration.listProperties': {
		riskLevel: 'read',
		description:
			'Lists private and public properties owned by a given Client Id.',
	},
	'configuration.listTags': {
		riskLevel: 'read',
		description: 'Lists the existing tags.',
	},
	'configuration.listWebhookNames': {
		riskLevel: 'read',
		description:
			'Lists all webhooks that are supported in a given API version. This method requires no authorization.',
	},
	'configuration.listWebhooks': {
		riskLevel: 'read',
		description: 'Lists all webhooks registered for the given Client ID.',
	},
	'configuration.publishProperty': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Publishes a private property. A published property cannot be unpublished or unregistered. Published properties can be accessed by tokens belonging to any Client Id.',
	},
	'configuration.reactivateEmail': {
		riskLevel: 'destructive',
		description: 'Reactivates email if it has been bounced.',
	},
	'configuration.registerProperty': {
		riskLevel: 'write',
		description: 'Registers a new private property for a given Client Id.',
	},
	'configuration.registerWebhook': {
		riskLevel: 'destructive',
		description:
			'Registers a webhook for the Client ID provided in the request. One Client ID can register up to three webhooks for every `action`. The `license` webhooks are enabled automatically when the webhook is regisered. For `bot` webhooks, you need to create a bot, register webhooks, and then call Set Routing Status.',
	},
	'configuration.requestAgentUnsuspension': {
		riskLevel: 'destructive',
		description:
			'Sends emails to license owners and vice owners with an unsuspension request. Can be used by a suspended agent.',
	},
	'configuration.resetBotSecret': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Resets the secret for a given bot.',
	},
	'configuration.resetBotTemplateSecret': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Resets the secret for a given bot template.',
	},
	'configuration.suspendAgent': {
		riskLevel: 'destructive',
		description:
			'Suspends an agent specified by `id`. This method is not yet available for public use. Can be [sent in batch](https://www.text.com/docs/api/configuration/v3.6/batch-requests).',
	},
	'configuration.unbanCustomer': {
		riskLevel: 'write',
		description: 'Lifts a ban from a customer.',
	},
	'configuration.unregisterProperty': {
		riskLevel: 'destructive',
		description: 'Unregisters a private property.',
	},
	'configuration.unregisterWebhook': {
		riskLevel: 'destructive',
		description:
			'Unregisters a webhook previously registered for a Client ID (application).',
	},
	'configuration.unsuspendAgent': {
		riskLevel: 'write',
		description:
			'Unsuspends an agent specified by `id`. This method is not yet available for public use. Can be [sent in batch](https://www.text.com/docs/api/configuration/v3.6/batch-requests).',
	},
	'configuration.updateAgent': {
		riskLevel: 'write',
		description:
			'Updates the properties of an agent specified by `id`. Can be [sent in batch](https://www.text.com/docs/api/configuration/v3.6/batch-requests).',
	},
	'configuration.updateAutoAccess': {
		riskLevel: 'write',
		description:
			'Updates an existing auto access rule. Only specified fields are updated (overwritten), leaving unspecified fields unchanged. Modifying `next_id` moves the auto access specified by `id` before the auto access specified by `next_id`. If `next_id` is an empty string, the auto access is placed at the end of the list. Omit `next_id` entirely if no reordering is needed.',
	},
	'configuration.updateBot': {
		riskLevel: 'write',
		description:
			'Updates an existing bot. Can be [sent in batch](https://www.text.com/docs/api/configuration/v3.6/batch-requests).',
	},
	'configuration.updateBotTemplate': {
		riskLevel: 'write',
		description: 'Updates an existing bot template.',
	},
	'configuration.updateCannedResponse': {
		riskLevel: 'write',
		description:
			'Updates a canned response. The `text` field is sanitized on update. If sanitization removes all content and the input becomes empty, the system rejects the request as invalid.',
	},
	'configuration.updateCompanyDetails': {
		riskLevel: 'write',
		description: 'Updates company details of the license.',
	},
	'configuration.updateGreeting': {
		riskLevel: 'write',
		description: 'Updates the properties of a greeting.',
	},
	'configuration.updateGroup': {
		riskLevel: 'write',
		description: 'Updates an existing group.',
	},
	'configuration.updateGroupProperties': {
		riskLevel: 'write',
		description:
			"Updates a property value within a group as the property location. Doesn't overwrite existing values.",
	},
	'configuration.updateLicenseProperties': {
		riskLevel: 'write',
		description:
			"Updates a property value within a license. Doesn't overwrite existing values.",
	},
	'configuration.updateTag': {
		riskLevel: 'write',
		description: 'Updates an existing tag.',
	},
	'reports.agentsAvailability': {
		riskLevel: 'read',
		description:
			'Returns for how long an agent, group, or the whole account was available for chatting during a specified period of time. Depending on the `distribution` parameter, the response contains a different time resolution.',
	},
	'reports.agentsPerformance': {
		riskLevel: 'read',
		description:
			'Returns the total number of agent chats, the number of good and bad ratings they received, and how well they performed in the early stages of a chat. The report also shows the time an agent spent chatting, accepting and not accepting chats, as well as the total time they were logged in.',
	},
	'reports.chatsDuration': {
		riskLevel: 'read',
		description:
			'Returns the average chatting duration of agents within a license.',
	},
	'reports.chatsEngagement': {
		riskLevel: 'read',
		description:
			'Returns the distribution of chats based on engagement during the specified period.',
	},
	'reports.chatsFirstResponseTime': {
		riskLevel: 'read',
		description:
			"Returns the average agents' first response time within a licence.",
	},
	'reports.chatsForms': {
		riskLevel: 'read',
		description:
			'Returns the number of submitted chat forms along with the count of specific answers. The `distribution` parameter has no effect on the response of this method.',
	},
	'reports.chatsGreetingsConversion': {
		riskLevel: 'read',
		description:
			'Returns the number of greetings sent to the customers and how many of those resulted in a chat or a goal. Greetings are also known as targeted messages. The method returns only up to 100 values for each day. If there are more than 100 values, use the Text app to access the full data for a given day.',
	},
	'reports.chatsGroups': {
		riskLevel: 'read',
		description:
			'Returns the total number of chats handled by each group during the specified period.',
	},
	'reports.chatsQueuedVisitors': {
		riskLevel: 'read',
		description:
			'Returns the number of customers who waited in the queue during the specified period.',
	},
	'reports.chatsQueuedVisitorsLeft': {
		riskLevel: 'read',
		description:
			'Returns queue records for visitors who left the queue during the specified period.',
	},
	'reports.chatsRanking': {
		riskLevel: 'read',
		description:
			'Returns the ratio of good to bad ratings for each operator. The `distribution` parameter has no effect on the response of this method.',
	},
	'reports.chatsRatings': {
		riskLevel: 'read',
		description:
			'Returns the number of rated chats along with their ratings during a specified period of time.',
	},
	'reports.chatsResponseTime': {
		riskLevel: 'read',
		description: "Returns the average agents' response time within a licence.",
	},
	'reports.chatsTags': {
		riskLevel: 'read',
		description: 'Returns the distribution of tags for chats.',
	},
	'reports.chatsTotalChats': {
		riskLevel: 'read',
		description: 'Returns how many chats occurred during the specified period.',
	},
	'reports.customersUniqueVisitors': {
		riskLevel: 'read',
		description:
			'Returns the total number of page views and unique visitors during the specified period.',
	},
	'reports.tagsChatUsage': {
		riskLevel: 'read',
		description:
			'Returns the total number of chats marked with each tag listed in the report.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof liveChatEndpointsNested>;

import type { Route } from '../client';

// https://www.chatbase.com/docs/api-reference/v2/overview
export const routes = {
	'agents.list': {
		method: 'GET',
		path: '/api/v2/agents',
		description: 'List your agents with their settings.',
		riskLevel: 'read',
		query: ['cursor', 'limit'],
	},
	'agents.get': {
		method: 'GET',
		path: '/api/v2/agents/{agentId}',
		description:
			'Read one agent with its instructions, settings and training status.',
		riskLevel: 'read',
	},
	'agents.create': {
		method: 'POST',
		path: '/api/v2/agents',
		description:
			'Create a private agent. With url, it learns that website. Look at pendingSteps for anything that did not finish.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'agents.clone': {
		method: 'POST',
		path: '/api/v2/agents/{agentId}/clone',
		description:
			"Copy an agent with its sources. The copy is a new agent. Chatbase doesn't say if the copy of a public agent is public too.",
		riskLevel: 'write',
	},
	'agents.update': {
		method: 'PUT',
		path: '/api/v2/agents/{agentId}',
		description:
			'Change the live agent. Only the fields you send change. It can make the agent public, mail reports to addresses and delete old conversations.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'agents.updateStyles': {
		method: 'PUT',
		path: '/api/v2/agents/{agentId}/styles',
		description:
			'Change how the chat widget looks to visitors. Only the fields you send change.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'agents.setAutoRetrain': {
		method: 'PUT',
		path: '/api/v2/agents/{agentId}/auto-retrain',
		description:
			"Turn the weekly refresh of an agent's websites, Notion pages and tickets on or off. It needs at least one trained source.",
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'agents.remove': {
		method: 'DELETE',
		path: '/api/v2/agents/{agentId}',
		description:
			'Delete an agent for good, with its sources. Its Slack, WhatsApp and other connections stop.',
		riskLevel: 'destructive',
	},
	'agents.getAnalytics': {
		method: 'GET',
		path: '/api/v2/agents/{agentId}/analytics',
		description:
			"Read an agent's conversations, ratings, escalations, tickets and credits over a date range.",
		riskLevel: 'read',
		query: ['startDate', 'endDate', 'timeZone'],
	},
	'agents.chat': {
		method: 'POST',
		path: '/api/v2/agents/{agentId}/chat',
		description:
			'Send a message to an agent and read its answer. It uses message credits, and the agent can run its actions.',
		riskLevel: 'destructive',
		type: 'application/json',
		fixed: { stream: false },
	},
	'conversations.retry': {
		method: 'POST',
		path: '/api/v2/agents/{agentId}/conversations/{conversationId}/retry',
		description:
			'Ask again for an answer. The messages after that point are dropped, and it uses message credits.',
		riskLevel: 'destructive',
		type: 'application/json',
		fixed: { stream: false },
	},
	'conversations.submitToolResult': {
		method: 'POST',
		path: '/api/v2/agents/{agentId}/conversations/{conversationId}/tool-result',
		description:
			'Give an agent the result of a tool call from agents.chat. Then call agents.chat without a message to go on.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'conversations.list': {
		method: 'GET',
		path: '/api/v2/agents/{agentId}/conversations',
		description:
			'List conversations made through the API. For other channels use conversations.search or conversations.export.',
		riskLevel: 'read',
		query: ['cursor', 'limit', 'startDate', 'endDate'],
	},
	'conversations.search': {
		method: 'GET',
		path: '/api/v2/agents/{agentId}/conversations/search',
		description:
			'Search the conversations of every channel by text and filters.',
		riskLevel: 'read',
		query: [
			'startDate',
			'endDate',
			'query',
			'source',
			'sentiment',
			'topic',
			'userId',
			'activityState',
			'feedback',
			'escalated',
			'actionType',
			'tool',
			'toolOutcome',
			'procedure',
			'procedureOutcome',
			'hasVoice',
			'updatedAfter',
			'updatedBefore',
			'cursor',
			'limit',
		],
	},
	'conversations.export': {
		method: 'GET',
		path: '/api/v2/agents/{agentId}/conversations/export',
		description:
			'Read whole conversations from every channel, or a single one with conversationId.',
		riskLevel: 'read',
		query: [
			'cursor',
			'limit',
			'startDate',
			'endDate',
			'conversationId',
			'include',
			'source',
		],
	},
	'conversations.get': {
		method: 'GET',
		path: '/api/v2/agents/{agentId}/conversations/{conversationId}',
		description:
			'Read a conversation made through the API with its latest messages. For older ones, give the cursor of the reply to conversations.listMessages.',
		riskLevel: 'read',
	},
	'conversations.listMessages': {
		method: 'GET',
		path: '/api/v2/agents/{agentId}/conversations/{conversationId}/messages',
		description:
			'List the messages of a conversation made through the API, newest page first.',
		riskLevel: 'read',
		query: ['cursor', 'limit'],
	},
	'conversations.listForUser': {
		method: 'GET',
		path: '/api/v2/agents/{agentId}/users/{userId}/conversations',
		description: "List one user's conversations made through the API.",
		riskLevel: 'read',
		query: ['cursor', 'limit'],
	},
	'conversations.setStatus': {
		method: 'PATCH',
		path: '/api/v2/agents/{agentId}/conversations/{conversationId}',
		description:
			"Pause, end or resume a conversation. The agent stops answering the person while it is paused or ended. The account's automations may message the customer.",
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'conversations.setFeedback': {
		method: 'PATCH',
		path: '/api/v2/agents/{agentId}/conversations/{conversationId}/messages/{messageId}/feedback',
		description: "Rate an agent's answer, or clear the rating with null.",
		riskLevel: 'write',
		type: 'application/json',
	},
	'conversations.remove': {
		method: 'DELETE',
		path: '/api/v2/agents/{agentId}/conversations/{conversationId}',
		description: 'Delete a conversation from any channel.',
		riskLevel: 'destructive',
	},
	'conversations.removeForUser': {
		method: 'DELETE',
		path: '/api/v2/agents/{agentId}/users/{userId}/conversations',
		description: 'Delete every conversation of one user, from any channel.',
		riskLevel: 'destructive',
	},
	'leads.list': {
		method: 'GET',
		path: '/api/v2/agents/{agentId}/leads',
		description: 'List the people who left their details, newest first.',
		riskLevel: 'read',
		query: ['cursor', 'limit', 'startDate', 'endDate'],
	},
	'collectedData.list': {
		method: 'GET',
		path: '/api/v2/agents/{agentId}/collected-data',
		description:
			'List what Collect data actions saved, newest first. Leads are in leads.list.',
		riskLevel: 'read',
		query: ['cursor', 'limit', 'actionId', 'startDate', 'endDate'],
	},
	'contacts.list': {
		method: 'GET',
		path: '/api/v1/chatbots/{agentId}/contacts',
		description: "List an agent's contacts.",
		riskLevel: 'read',
		query: ['per_page', 'page'],
	},
	'contacts.get': {
		method: 'GET',
		path: '/api/v1/chatbots/{agentId}/contacts/{contactId}',
		description: 'Read one contact.',
		riskLevel: 'read',
	},
	'contacts.createMany': {
		method: 'POST',
		path: '/api/v1/chatbots/{agentId}/contacts',
		description:
			"Add up to 1,000 contacts to an agent. For their Stripe accounts use contacts.setIdentity. The account's automations may message the customer.",
		riskLevel: 'write',
		type: 'application/json',
	},
	'contacts.update': {
		method: 'PATCH',
		path: '/api/v1/chatbots/{agentId}/contacts/{contactId}',
		description:
			"Change a contact's name, email, phone number or custom attributes. For the external ID and Stripe accounts use contacts.setIdentity. The account's automations may message the customer. Chatbase keeps fields you leave out when a sign-in token updates a contact. The API page does not say so, also not for single custom attributes, so send the ones you want to keep.",
		riskLevel: 'write',
		type: 'application/json',
	},
	'contacts.setIdentity': {
		method: 'PATCH',
		path: '/api/v1/chatbots/{agentId}/contacts/{contactId}',
		description:
			"Change a contact's external ID or Stripe accounts. They decide whose billing a signed-in customer sees and changes through Stripe Actions. Chatbase does not say if Stripe accounts you leave out are kept, so send all of them.",
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'contacts.remove': {
		method: 'DELETE',
		path: '/api/v1/chatbots/{agentId}/contacts/{contactId}',
		description:
			'Delete a contact. Their conversations stay, see conversations.removeForUser.',
		riskLevel: 'destructive',
	},
	'contactAttributes.list': {
		method: 'GET',
		path: '/api/v1/chatbots/{agentId}/custom-attributes',
		description: "List the custom fields of an agent's contacts.",
		riskLevel: 'read',
	},
	'contactAttributes.create': {
		method: 'POST',
		path: '/api/v1/chatbots/{agentId}/custom-attributes',
		description: "Add a custom field to an agent's contacts.",
		riskLevel: 'write',
		type: 'application/json',
	},
	'contactAttributes.update': {
		method: 'PUT',
		path: '/api/v1/chatbots/{agentId}/custom-attributes/{name}',
		description: 'Change a custom contact field, or archive it.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'sources.list': {
		method: 'GET',
		path: '/api/v2/agents/{agentId}/sources',
		description:
			'List what an agent learned from: texts, questions, links, files and Notion pages.',
		riskLevel: 'read',
		query: ['cursor', 'limit', 'type', 'name', 'status'],
	},
	'sources.getSummary': {
		method: 'GET',
		path: '/api/v2/agents/{agentId}/sources/summary',
		description:
			'Read how many sources of each kind an agent has, and their size.',
		riskLevel: 'read',
	},
	'sources.get': {
		method: 'GET',
		path: '/api/v2/agents/{agentId}/sources/{sourceId}',
		description: 'Read one source with its training status.',
		riskLevel: 'read',
	},
	'sources.createText': {
		method: 'POST',
		path: '/api/v2/agents/{agentId}/sources',
		description:
			'Teach the live agent a text. It answers from it within seconds.',
		riskLevel: 'destructive',
		type: 'application/json',
		fixed: { type: 'text' },
	},
	'sources.createQuestions': {
		method: 'POST',
		path: '/api/v2/agents/{agentId}/sources',
		description: 'Teach the live agent an answer to one or more questions.',
		riskLevel: 'destructive',
		type: 'application/json',
		fixed: { type: 'qna' },
	},
	'sources.createLink': {
		method: 'POST',
		path: '/api/v2/agents/{agentId}/sources',
		description: 'Teach the live agent a web page, a sitemap or a whole site.',
		riskLevel: 'destructive',
		type: 'application/json',
		fixed: { type: 'link' },
	},
	'sources.createFile': {
		method: 'POST',
		path: '/api/v2/agents/{agentId}/sources',
		description:
			'Teach the live agent a PDF, DOC, DOCX or TXT file of up to 20 MB.',
		riskLevel: 'destructive',
		type: 'multipart/form-data',
		host: 'https://files.chatbase.co',
		file: 'file',
		megabytes: 20,
	},
	'sources.updateText': {
		method: 'PUT',
		path: '/api/v2/agents/{agentId}/sources/{sourceId}',
		description: 'Change a text the live agent learned.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'sources.updateQuestions': {
		method: 'PUT',
		path: '/api/v2/agents/{agentId}/sources/{sourceId}',
		description: 'Change the questions or the answer the live agent learned.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'sources.updateLink': {
		method: 'PUT',
		path: '/api/v2/agents/{agentId}/sources/{sourceId}',
		description:
			'Change which pages the live agent reads from a sitemap or site. A link keeps its address.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'sources.updateFile': {
		method: 'PUT',
		path: '/api/v2/agents/{agentId}/sources/{sourceId}',
		description: 'Replace or rename a file the live agent learned.',
		riskLevel: 'destructive',
		type: 'multipart/form-data',
		host: 'https://files.chatbase.co',
		file: 'file',
		megabytes: 20,
	},
	'sources.remove': {
		method: 'DELETE',
		path: '/api/v2/agents/{agentId}/sources/{sourceId}',
		description:
			"Delete a source. The agent forgets it at once, and it can't be restored.",
		riskLevel: 'destructive',
	},
	'actions.list': {
		method: 'GET',
		path: '/api/v2/agents/{agentId}/actions',
		description:
			"List an agent's actions, such as collecting leads or calling your own service.",
		riskLevel: 'read',
		query: ['cursor', 'limit'],
	},
	'actions.get': {
		method: 'GET',
		path: '/api/v2/agents/{agentId}/actions/{actionId}',
		description:
			'Read one action with the fields it collects and its channels.',
		riskLevel: 'read',
	},
	'actions.update': {
		method: 'PATCH',
		path: '/api/v2/agents/{agentId}/actions/{actionId}',
		description: 'Change an action of the live agent, or turn it on or off.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'actions.remove': {
		method: 'DELETE',
		path: '/api/v2/agents/{agentId}/actions/{actionId}',
		description:
			'Delete an action from the live agent. Remove it from procedures first.',
		riskLevel: 'destructive',
	},
	'procedures.list': {
		method: 'GET',
		path: '/api/v2/agents/{agentId}/procedures',
		description:
			"List an agent's procedures, the steps it follows for a kind of request.",
		riskLevel: 'read',
		query: ['cursor', 'limit'],
	},
	'procedures.get': {
		method: 'GET',
		path: '/api/v2/agents/{agentId}/procedures/{procedureId}',
		description: 'Read one procedure with its steps.',
		riskLevel: 'read',
	},
	'procedures.create': {
		method: 'POST',
		path: '/api/v2/agents/{agentId}/procedures',
		description:
			'Create a procedure. It starts turned off. Turn it on with procedures.update.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'procedures.update': {
		method: 'PATCH',
		path: '/api/v2/agents/{agentId}/procedures/{procedureId}',
		description:
			'Change a procedure of the live agent, or turn it on or off. steps replaces all steps.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'procedures.remove': {
		method: 'DELETE',
		path: '/api/v2/agents/{agentId}/procedures/{procedureId}',
		description: 'Delete a procedure with its run history.',
		riskLevel: 'destructive',
	},
	'tickets.list': {
		method: 'GET',
		path: '/api/v2/agents/{agentId}/helpdesk/tickets',
		description: 'List Help Desk tickets, with filters.',
		riskLevel: 'read',
		query: [
			'cursor',
			'limit',
			'status',
			'channel',
			'assigneeId',
			'teamId',
			'priority',
			'customerId',
			'createdAfter',
			'createdBefore',
			'sortBy',
			'order',
			'includeTotal',
			'includeMessages',
			'messageTypes',
		],
	},
	'tickets.search': {
		method: 'POST',
		path: '/api/v2/agents/{agentId}/helpdesk/tickets/search',
		description:
			'Search the messages of tickets. It gives the best 50 matches at most and has no next page. If hasMore is true, use a narrower query.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'tickets.get': {
		method: 'GET',
		path: '/api/v2/agents/{agentId}/helpdesk/tickets/{ticketNumber}',
		description: 'Read one ticket by its number.',
		riskLevel: 'read',
	},
	'tickets.listMessages': {
		method: 'GET',
		path: '/api/v2/agents/{agentId}/helpdesk/tickets/{ticketNumber}/messages',
		description: 'List the replies and notes of a ticket.',
		riskLevel: 'read',
		query: ['cursor', 'limit', 'types', 'order'],
	},
	'tickets.create': {
		method: 'POST',
		path: '/api/v2/agents/{agentId}/helpdesk/tickets',
		description:
			"Open a ticket for a customer. A Help Desk trigger you set up can then email people. The account's automations may message the customer.",
		riskLevel: 'write',
		type: 'application/json',
	},
	'tickets.reply': {
		method: 'POST',
		path: '/api/v2/agents/{agentId}/helpdesk/tickets/{ticketNumber}/messages',
		description:
			'Send a reply to the customer of a ticket, as a member of your team.',
		riskLevel: 'destructive',
		type: 'application/json',
		fixed: { type: 'reply' },
	},
	'tickets.addNote': {
		method: 'POST',
		path: '/api/v2/agents/{agentId}/helpdesk/tickets/{ticketNumber}/messages',
		description: 'Add a note only your team sees to a ticket.',
		riskLevel: 'write',
		type: 'application/json',
		fixed: { type: 'note' },
	},
	'tickets.update': {
		method: 'PATCH',
		path: '/api/v2/agents/{agentId}/helpdesk/tickets/{ticketNumber}',
		description:
			"Change who handles a ticket, its priority, tags or custom fields. For the status use tickets.setStatus. The account's automations may message the customer.",
		riskLevel: 'write',
		type: 'application/json',
	},
	'tickets.setStatus': {
		method: 'PATCH',
		path: '/api/v2/agents/{agentId}/helpdesk/tickets/{ticketNumber}',
		description:
			"Change the status of a ticket. The customer sees it, and closing one can send them a survey. The account's automations may message the customer.",
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'tickets.merge': {
		method: 'POST',
		path: '/api/v2/agents/{agentId}/helpdesk/tickets/{ticketNumber}/merge',
		description:
			"Close a ticket and merge it into another of the same customer. It can't be undone.",
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'helpdesk.listStatuses': {
		method: 'GET',
		path: '/api/v2/agents/{agentId}/helpdesk/ticket-statuses',
		description: 'List the ticket statuses.',
		riskLevel: 'read',
	},
	'helpdesk.listFields': {
		method: 'GET',
		path: '/api/v2/agents/{agentId}/helpdesk/ticket-fields',
		description: 'List the custom ticket fields with their options.',
		riskLevel: 'read',
	},
	'helpdesk.listTeams': {
		method: 'GET',
		path: '/api/v2/agents/{agentId}/helpdesk/teams',
		description: 'List the Help Desk teams.',
		riskLevel: 'read',
	},
	'helpdesk.listAttendance': {
		method: 'GET',
		path: '/api/v2/agents/{agentId}/helpdesk/attendance',
		description:
			'Read when each operator worked against their shift, for up to 31 days.',
		riskLevel: 'read',
		query: ['cursor', 'limit', 'startDate', 'endDate', 'timezone'],
	},
	'helpdesk.listActivity': {
		method: 'GET',
		path: '/api/v2/agents/{agentId}/helpdesk/activity',
		description:
			'Read what each operator worked on, piece by piece, for up to 31 days.',
		riskLevel: 'read',
		query: ['cursor', 'limit', 'startDate', 'endDate', 'timezone'],
	},
	'whatsapp.listTemplates': {
		method: 'GET',
		path: '/api/v2/agents/{agentId}/whatsapp/templates',
		description:
			'List the approved WhatsApp templates and the numbers you can send them from.',
		riskLevel: 'read',
	},
	'whatsapp.sendTemplate': {
		method: 'POST',
		path: '/api/v2/agents/{agentId}/whatsapp/messages/template',
		description:
			'Send an approved WhatsApp template to a phone number. Accepted does not mean delivered.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'missions.sendEvent': {
		method: 'POST',
		path: '/api/v2/agents/{agentId}/missions/events',
		description:
			'Record an event about a person or a mission run. It can start missions that contact them.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'analytics.listConversations': {
		method: 'GET',
		path: '/api/v2/analytics/conversations',
		description:
			'Read chats, messages, sentiment and ratings per agent and day.',
		riskLevel: 'read',
		query: ['cursor', 'limit', 'startDate', 'endDate', 'agentId', 'timeZone'],
	},
	'analytics.listBreakdowns': {
		method: 'GET',
		path: '/api/v2/analytics/conversation-breakdowns',
		description: 'Read chats per agent and day by channel, country or action.',
		riskLevel: 'read',
		query: ['cursor', 'limit', 'startDate', 'endDate', 'agentId', 'timeZone'],
	},
	'analytics.listTopics': {
		method: 'GET',
		path: '/api/v2/analytics/topics',
		description:
			'Read chats per agent, day and topic. It needs a plan with advanced analytics.',
		riskLevel: 'read',
		query: ['cursor', 'limit', 'startDate', 'endDate', 'agentId'],
	},
	'analytics.listActiveUsers': {
		method: 'GET',
		path: '/api/v2/analytics/active-users',
		description: 'Read daily and weekly active users per agent.',
		riskLevel: 'read',
		query: ['cursor', 'limit', 'startDate', 'endDate', 'agentId'],
	},
	'analytics.listWidgets': {
		method: 'GET',
		path: '/api/v2/analytics/widgets',
		description:
			'Read how often Widgets were shown, seen and used, per agent and day. It needs a plan with advanced analytics.',
		riskLevel: 'read',
		query: ['cursor', 'limit', 'startDate', 'endDate', 'agentId', 'timeZone'],
	},
	'analytics.listCredits': {
		method: 'GET',
		path: '/api/v2/analytics/credits',
		description: 'Read message credits used per agent and day.',
		riskLevel: 'read',
		query: ['cursor', 'limit', 'startDate', 'endDate', 'agentId'],
	},
	'analytics.listHelpdesk': {
		method: 'GET',
		path: '/api/v2/analytics/helpdesk',
		description:
			'Read ticket counts, response times and survey results per agent and day.',
		riskLevel: 'read',
		query: ['cursor', 'limit', 'startDate', 'endDate', 'agentId'],
	},
	'analytics.listHelpdeskChannels': {
		method: 'GET',
		path: '/api/v2/analytics/helpdesk/channels',
		description: 'Read tickets created per agent and channel.',
		riskLevel: 'read',
		query: ['cursor', 'limit', 'startDate', 'endDate', 'agentId'],
	},
	'analytics.listHelpdeskOperators': {
		method: 'GET',
		path: '/api/v2/analytics/helpdesk/operators',
		description:
			'Read solved tickets, replies and response times per operator.',
		riskLevel: 'read',
		query: ['cursor', 'limit', 'startDate', 'endDate', 'agentId'],
	},
	'auditLogs.list': {
		method: 'GET',
		path: '/api/v2/audit-logs',
		description:
			'List who changed what in the workspace, newest first. It needs the Enterprise plan.',
		riskLevel: 'read',
		query: ['cursor', 'limit', 'startDate', 'endDate', 'entityType', 'action'],
	},
	'agents.setIcon': {
		method: 'POST',
		path: '/api/v1/upload-chatbot-icon',
		description: 'Upload the icon visitors see on the chat button.',
		riskLevel: 'destructive',
		names: { agentId: 'chatbotId' },
		type: 'multipart/form-data',
		file: 'chatbotIconFile',
		megabytes: 5,
	},
	'agents.setProfilePicture': {
		method: 'POST',
		path: '/api/v1/upload-chatbot-profile-picture',
		description: "Upload the picture visitors see next to an agent's messages.",
		riskLevel: 'destructive',
		names: { agentId: 'chatbotId' },
		type: 'multipart/form-data',
		file: 'profilePictureFile',
		megabytes: 5,
	},
	'agents.removeIcon': {
		method: 'DELETE',
		path: '/api/v1/delete-chatbot-icon',
		description: "Remove the icon of an agent's chat button.",
		riskLevel: 'destructive',
		query: ['agentId'],
		names: { agentId: 'chatbotId' },
	},
	'agents.removeProfilePicture': {
		method: 'DELETE',
		path: '/api/v1/delete-chatbot-profile-picture',
		description: "Remove an agent's profile picture.",
		riskLevel: 'destructive',
		query: ['agentId'],
		names: { agentId: 'chatbotId' },
	},
} as const satisfies Record<string, Route>;

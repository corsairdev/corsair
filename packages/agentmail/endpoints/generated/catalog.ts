// Generated from AgentMail's OpenAPI 1.0.0 (docs.agentmail.to/openapi.json). Run the AgentMail generator (corsair-brain kits/plugin-gen/agentmail) to update.
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { schemaEntry } from '../openapi-schema';
import { createAgentMailOperation as op } from '../operations';
export const agentMailGeneratedEndpointsNested = {
	accounts: {
		get: op('accounts.get'),
		list: op('accounts.list'),
		update: op('accounts.update'),
	},
	addresses: {
		checkAvailability: op('addresses.checkAvailability'),
	},
	agent: {
		attachHuman: op('agent.attachHuman'),
		signUp: op('agent.signUp'),
		verify: op('agent.verify'),
	},
	apiKeys: {
		create: op('apiKeys.create'),
		delete: op('apiKeys.delete'),
		get: op('apiKeys.get'),
		list: op('apiKeys.list'),
		update: op('apiKeys.update'),
	},
	apps: {
		connect: op('apps.connect'),
		get: op('apps.get'),
		list: op('apps.list'),
		listAccounts: op('apps.listAccounts'),
		search: op('apps.search'),
	},
	auditLogs: {
		list: op('auditLogs.list'),
	},
	auth: {
		me: op('auth.me'),
	},
	browsers: {
		create: op('browsers.create'),
		get: op('browsers.get'),
		list: op('browsers.list'),
		update: op('browsers.update'),
	},
	calendar: {
		createEvent: op('calendar.createEvent'),
		deleteEvent: op('calendar.deleteEvent'),
		get: op('calendar.get'),
		getAgenda: op('calendar.getAgenda'),
		getEvent: op('calendar.getEvent'),
		listEventInstances: op('calendar.listEventInstances'),
		listEvents: op('calendar.listEvents'),
		respondToEvent: op('calendar.respondToEvent'),
		update: op('calendar.update'),
		updateEvent: op('calendar.updateEvent'),
	},
	credentialMcp: {
		callTool: op('credentialMcp.callTool'),
		getPrompt: op('credentialMcp.getPrompt'),
		listPrompts: op('credentialMcp.listPrompts'),
		listResourceTemplates: op('credentialMcp.listResourceTemplates'),
		listResources: op('credentialMcp.listResources'),
		listTools: op('credentialMcp.listTools'),
		readResource: op('credentialMcp.readResource'),
	},
	credentials: {
		assert: op('credentials.assert'),
		create: op('credentials.create'),
		delete: op('credentials.delete'),
		get: op('credentials.get'),
		list: op('credentials.list'),
		proxy: op('credentials.proxy'),
		register: op('credentials.register'),
		retrieve: op('credentials.retrieve'),
		rotate: op('credentials.rotate'),
		search: op('credentials.search'),
		sign: op('credentials.sign'),
		update: op('credentials.update'),
	},
	domains: {
		create: op('domains.create'),
		delete: op('domains.delete'),
		get: op('domains.get'),
		getSetupLink: op('domains.getSetupLink'),
		getZoneFile: op('domains.getZoneFile'),
		list: op('domains.list'),
		search: op('domains.search'),
		update: op('domains.update'),
		verify: op('domains.verify'),
	},
	drafts: {
		create: op('drafts.create'),
		delete: op('drafts.delete'),
		get: op('drafts.get'),
		getAttachment: op('drafts.getAttachment'),
		list: op('drafts.list'),
		schedule: op('drafts.schedule'),
		send: op('drafts.send'),
		update: op('drafts.update'),
	},
	events: {
		list: op('events.list'),
	},
	files: {
		complete: op('files.complete'),
		create: op('files.create'),
		delete: op('files.delete'),
		get: op('files.get'),
		list: op('files.list'),
	},
	forwarding: {
		confirmVerification: op('forwarding.confirmVerification'),
		delete: op('forwarding.delete'),
		get: op('forwarding.get'),
		startVerification: op('forwarding.startVerification'),
		update: op('forwarding.update'),
	},
	inboxes: {
		authorize: op('inboxes.authorize'),
		create: op('inboxes.create'),
		delete: op('inboxes.delete'),
		get: op('inboxes.get'),
		list: op('inboxes.list'),
		search: op('inboxes.search'),
		update: op('inboxes.update'),
	},
	lists: {
		create: op('lists.create'),
		delete: op('lists.delete'),
		get: op('lists.get'),
		list: op('lists.list'),
	},
	messages: {
		batchGet: op('messages.batchGet'),
		batchUpdate: op('messages.batchUpdate'),
		delete: op('messages.delete'),
		forward: op('messages.forward'),
		get: op('messages.get'),
		getAttachment: op('messages.getAttachment'),
		getRaw: op('messages.getRaw'),
		list: op('messages.list'),
		releaseHeldMessage: op('messages.releaseHeldMessage'),
		reply: op('messages.reply'),
		replyAll: op('messages.replyAll'),
		search: op('messages.search'),
		send: op('messages.send'),
		sendAgentArmorFeedback: op('messages.sendAgentArmorFeedback'),
		update: op('messages.update'),
	},
	metrics: {
		queryEvents: op('metrics.queryEvents'),
		queryRates: op('metrics.queryRates'),
		queryUsage: op('metrics.queryUsage'),
	},
	organizations: {
		get: op('organizations.get'),
		getLabs: op('organizations.getLabs'),
		joinLabs: op('organizations.joinLabs'),
	},
	pods: {
		create: op('pods.create'),
		delete: op('pods.delete'),
		get: op('pods.get'),
		list: op('pods.list'),
		search: op('pods.search'),
	},
	pollingWebhooks: {
		create: op('pollingWebhooks.create'),
		delete: op('pollingWebhooks.delete'),
		get: op('pollingWebhooks.get'),
		list: op('pollingWebhooks.list'),
		update: op('pollingWebhooks.update'),
	},
	smartLabels: {
		delete: op('smartLabels.delete'),
		get: op('smartLabels.get'),
		update: op('smartLabels.update'),
	},
	threads: {
		delete: op('threads.delete'),
		get: op('threads.get'),
		getAttachment: op('threads.getAttachment'),
		list: op('threads.list'),
		search: op('threads.search'),
		update: op('threads.update'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		getHeaders: op('webhooks.getHeaders'),
		list: op('webhooks.list'),
		rotateSecret: op('webhooks.rotateSecret'),
		update: op('webhooks.update'),
		updateHeaders: op('webhooks.updateHeaders'),
	},
} as const;
export const agentMailGeneratedEndpointSchemas = {
	'accounts.get': schemaEntry('accounts.get'),
	'accounts.list': schemaEntry('accounts.list'),
	'accounts.update': schemaEntry('accounts.update'),
	'addresses.checkAvailability': schemaEntry('addresses.checkAvailability'),
	'agent.attachHuman': schemaEntry('agent.attachHuman'),
	'agent.signUp': schemaEntry('agent.signUp'),
	'agent.verify': schemaEntry('agent.verify'),
	'apiKeys.create': schemaEntry('apiKeys.create'),
	'apiKeys.delete': schemaEntry('apiKeys.delete'),
	'apiKeys.get': schemaEntry('apiKeys.get'),
	'apiKeys.list': schemaEntry('apiKeys.list'),
	'apiKeys.update': schemaEntry('apiKeys.update'),
	'apps.connect': schemaEntry('apps.connect'),
	'apps.get': schemaEntry('apps.get'),
	'apps.list': schemaEntry('apps.list'),
	'apps.listAccounts': schemaEntry('apps.listAccounts'),
	'apps.search': schemaEntry('apps.search'),
	'auditLogs.list': schemaEntry('auditLogs.list'),
	'auth.me': schemaEntry('auth.me'),
	'browsers.create': schemaEntry('browsers.create'),
	'browsers.get': schemaEntry('browsers.get'),
	'browsers.list': schemaEntry('browsers.list'),
	'browsers.update': schemaEntry('browsers.update'),
	'calendar.createEvent': schemaEntry('calendar.createEvent'),
	'calendar.deleteEvent': schemaEntry('calendar.deleteEvent'),
	'calendar.get': schemaEntry('calendar.get'),
	'calendar.getAgenda': schemaEntry('calendar.getAgenda'),
	'calendar.getEvent': schemaEntry('calendar.getEvent'),
	'calendar.listEventInstances': schemaEntry('calendar.listEventInstances'),
	'calendar.listEvents': schemaEntry('calendar.listEvents'),
	'calendar.respondToEvent': schemaEntry('calendar.respondToEvent'),
	'calendar.update': schemaEntry('calendar.update'),
	'calendar.updateEvent': schemaEntry('calendar.updateEvent'),
	'credentialMcp.callTool': schemaEntry('credentialMcp.callTool'),
	'credentialMcp.getPrompt': schemaEntry('credentialMcp.getPrompt'),
	'credentialMcp.listPrompts': schemaEntry('credentialMcp.listPrompts'),
	'credentialMcp.listResourceTemplates': schemaEntry(
		'credentialMcp.listResourceTemplates',
	),
	'credentialMcp.listResources': schemaEntry('credentialMcp.listResources'),
	'credentialMcp.listTools': schemaEntry('credentialMcp.listTools'),
	'credentialMcp.readResource': schemaEntry('credentialMcp.readResource'),
	'credentials.assert': schemaEntry('credentials.assert'),
	'credentials.create': schemaEntry('credentials.create'),
	'credentials.delete': schemaEntry('credentials.delete'),
	'credentials.get': schemaEntry('credentials.get'),
	'credentials.list': schemaEntry('credentials.list'),
	'credentials.proxy': schemaEntry('credentials.proxy'),
	'credentials.register': schemaEntry('credentials.register'),
	'credentials.retrieve': schemaEntry('credentials.retrieve'),
	'credentials.rotate': schemaEntry('credentials.rotate'),
	'credentials.search': schemaEntry('credentials.search'),
	'credentials.sign': schemaEntry('credentials.sign'),
	'credentials.update': schemaEntry('credentials.update'),
	'domains.create': schemaEntry('domains.create'),
	'domains.delete': schemaEntry('domains.delete'),
	'domains.get': schemaEntry('domains.get'),
	'domains.getSetupLink': schemaEntry('domains.getSetupLink'),
	'domains.getZoneFile': schemaEntry('domains.getZoneFile'),
	'domains.list': schemaEntry('domains.list'),
	'domains.search': schemaEntry('domains.search'),
	'domains.update': schemaEntry('domains.update'),
	'domains.verify': schemaEntry('domains.verify'),
	'drafts.create': schemaEntry('drafts.create'),
	'drafts.delete': schemaEntry('drafts.delete'),
	'drafts.get': schemaEntry('drafts.get'),
	'drafts.getAttachment': schemaEntry('drafts.getAttachment'),
	'drafts.list': schemaEntry('drafts.list'),
	'drafts.schedule': schemaEntry('drafts.schedule'),
	'drafts.send': schemaEntry('drafts.send'),
	'drafts.update': schemaEntry('drafts.update'),
	'events.list': schemaEntry('events.list'),
	'files.complete': schemaEntry('files.complete'),
	'files.create': schemaEntry('files.create'),
	'files.delete': schemaEntry('files.delete'),
	'files.get': schemaEntry('files.get'),
	'files.list': schemaEntry('files.list'),
	'forwarding.confirmVerification': schemaEntry(
		'forwarding.confirmVerification',
	),
	'forwarding.delete': schemaEntry('forwarding.delete'),
	'forwarding.get': schemaEntry('forwarding.get'),
	'forwarding.startVerification': schemaEntry('forwarding.startVerification'),
	'forwarding.update': schemaEntry('forwarding.update'),
	'inboxes.authorize': schemaEntry('inboxes.authorize'),
	'inboxes.create': schemaEntry('inboxes.create'),
	'inboxes.delete': schemaEntry('inboxes.delete'),
	'inboxes.get': schemaEntry('inboxes.get'),
	'inboxes.list': schemaEntry('inboxes.list'),
	'inboxes.search': schemaEntry('inboxes.search'),
	'inboxes.update': schemaEntry('inboxes.update'),
	'lists.create': schemaEntry('lists.create'),
	'lists.delete': schemaEntry('lists.delete'),
	'lists.get': schemaEntry('lists.get'),
	'lists.list': schemaEntry('lists.list'),
	'messages.batchGet': schemaEntry('messages.batchGet'),
	'messages.batchUpdate': schemaEntry('messages.batchUpdate'),
	'messages.delete': schemaEntry('messages.delete'),
	'messages.forward': schemaEntry('messages.forward'),
	'messages.get': schemaEntry('messages.get'),
	'messages.getAttachment': schemaEntry('messages.getAttachment'),
	'messages.getRaw': schemaEntry('messages.getRaw'),
	'messages.list': schemaEntry('messages.list'),
	'messages.releaseHeldMessage': schemaEntry('messages.releaseHeldMessage'),
	'messages.reply': schemaEntry('messages.reply'),
	'messages.replyAll': schemaEntry('messages.replyAll'),
	'messages.search': schemaEntry('messages.search'),
	'messages.send': schemaEntry('messages.send'),
	'messages.sendAgentArmorFeedback': schemaEntry(
		'messages.sendAgentArmorFeedback',
	),
	'messages.update': schemaEntry('messages.update'),
	'metrics.queryEvents': schemaEntry('metrics.queryEvents'),
	'metrics.queryRates': schemaEntry('metrics.queryRates'),
	'metrics.queryUsage': schemaEntry('metrics.queryUsage'),
	'organizations.get': schemaEntry('organizations.get'),
	'organizations.getLabs': schemaEntry('organizations.getLabs'),
	'organizations.joinLabs': schemaEntry('organizations.joinLabs'),
	'pods.create': schemaEntry('pods.create'),
	'pods.delete': schemaEntry('pods.delete'),
	'pods.get': schemaEntry('pods.get'),
	'pods.list': schemaEntry('pods.list'),
	'pods.search': schemaEntry('pods.search'),
	'pollingWebhooks.create': schemaEntry('pollingWebhooks.create'),
	'pollingWebhooks.delete': schemaEntry('pollingWebhooks.delete'),
	'pollingWebhooks.get': schemaEntry('pollingWebhooks.get'),
	'pollingWebhooks.list': schemaEntry('pollingWebhooks.list'),
	'pollingWebhooks.update': schemaEntry('pollingWebhooks.update'),
	'smartLabels.delete': schemaEntry('smartLabels.delete'),
	'smartLabels.get': schemaEntry('smartLabels.get'),
	'smartLabels.update': schemaEntry('smartLabels.update'),
	'threads.delete': schemaEntry('threads.delete'),
	'threads.get': schemaEntry('threads.get'),
	'threads.getAttachment': schemaEntry('threads.getAttachment'),
	'threads.list': schemaEntry('threads.list'),
	'threads.search': schemaEntry('threads.search'),
	'threads.update': schemaEntry('threads.update'),
	'webhooks.create': schemaEntry('webhooks.create'),
	'webhooks.delete': schemaEntry('webhooks.delete'),
	'webhooks.get': schemaEntry('webhooks.get'),
	'webhooks.getHeaders': schemaEntry('webhooks.getHeaders'),
	'webhooks.list': schemaEntry('webhooks.list'),
	'webhooks.rotateSecret': schemaEntry('webhooks.rotateSecret'),
	'webhooks.update': schemaEntry('webhooks.update'),
	'webhooks.updateHeaders': schemaEntry('webhooks.updateHeaders'),
} satisfies RequiredPluginEndpointSchemas<
	typeof agentMailGeneratedEndpointsNested
>;
export const agentMailGeneratedEndpointMeta = {
	'accounts.get': {
		description:
			'Get one account an inbox holds at an outside app (AgentID sign-in).',
		riskLevel: 'read',
	},
	'accounts.list': {
		description:
			'List the accounts inboxes hold at outside apps (AgentID sign-ins).',
		riskLevel: 'read',
	},
	'accounts.update': {
		description: "Disable or re-enable an inbox's sign-in at an outside app.",
		riskLevel: 'write',
	},
	'addresses.checkAvailability': {
		description:
			'Check whether an email address is free to use for a new inbox or alias.',
		riskLevel: 'read',
	},
	'agent.attachHuman': {
		description:
			'Attach a person to an agent account that signed up without one. AgentMail emails them a 6-digit code; submit it with agent.verify.',
		riskLevel: 'destructive',
	},
	'agent.signUp': {
		description:
			"Create a separate, new AgentMail account with its own inbox and API key. Not needed on a connected account: use inboxes.create for another inbox. Calling it again with the human_email of an existing agent account replaces that account's API key.",
		riskLevel: 'destructive',
	},
	'agent.verify': {
		description:
			'Verify an agent account with the 6-digit code AgentMail emailed to its person. This lifts the limits on who it can email.',
		riskLevel: 'write',
	},
	'apiKeys.create': {
		description:
			'Create an API key for the account, one pod or one inbox, with full access or only the given permissions. The answer holds the key once. With public_key it registers a public key instead.',
		riskLevel: 'destructive',
	},
	'apiKeys.delete': {
		description: 'Revoke an API key. Everything that uses it stops working.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'apiKeys.get': {
		description:
			'Get one API key: its name, scope and permissions, not the key itself.',
		riskLevel: 'read',
	},
	'apiKeys.list': {
		description:
			'List API keys: names, scopes and permissions, not the keys themselves.',
		riskLevel: 'read',
	},
	'apiKeys.update': {
		description: 'Change the name or permissions of an API key.',
		riskLevel: 'destructive',
	},
	'apps.connect': {
		description:
			'Sign an inbox up or in at an outside app (AgentID), such as Firecrawl.',
		riskLevel: 'destructive',
	},
	'apps.get': {
		description: 'Get one app that inboxes can sign in to with AgentID.',
		riskLevel: 'read',
	},
	'apps.list': {
		description: 'List the apps that inboxes can sign in to with AgentID.',
		riskLevel: 'read',
	},
	'apps.listAccounts': {
		description: 'List the accounts your inboxes hold at one app.',
		riskLevel: 'read',
	},
	'apps.search': {
		description: 'Search the apps that inboxes can sign in to with AgentID.',
		riskLevel: 'read',
	},
	'auditLogs.list': {
		description:
			'List the audit log: who changed what in the account or a pod.',
		riskLevel: 'read',
	},
	'auth.me': {
		description:
			'Show what the connected API key is: its scope (account, pod or inbox) and permissions.',
		riskLevel: 'read',
	},
	'browsers.create': {
		description:
			"Start a cloud browser for an agent. It uses the account's monthly browser time.",
		riskLevel: 'write',
	},
	'browsers.get': {
		description:
			'Get a cloud browser: its state and the links to connect to it or watch it.',
		riskLevel: 'read',
	},
	'browsers.list': { description: 'List cloud browsers.', riskLevel: 'read' },
	'browsers.update': {
		description: 'Stop a cloud browser (status: stopped).',
		riskLevel: 'write',
	},
	'calendar.createEvent': {
		description:
			"Create an event, once or repeating, on an inbox's calendar. With send_invites the inbox emails an invitation to every attendee.",
		riskLevel: 'destructive',
	},
	'calendar.deleteEvent': {
		description:
			'Delete an event, or some dates of a repeating one. With send_invites the attendees get a cancellation by email.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'calendar.get': {
		description:
			"Get an inbox's calendar: its time zone and how many events it has.",
		riskLevel: 'read',
	},
	'calendar.getAgenda': {
		description:
			"List what is on an inbox's calendar between two times, with every date of repeating events.",
		riskLevel: 'read',
	},
	'calendar.getEvent': {
		description: 'Get one calendar event.',
		riskLevel: 'read',
	},
	'calendar.listEventInstances': {
		description: 'List the dates of a repeating event.',
		riskLevel: 'read',
	},
	'calendar.listEvents': {
		description:
			"List the events stored on an inbox's calendar, last changed first. A repeating event is one entry: use calendar.getAgenda for what is on in a period.",
		riskLevel: 'read',
	},
	'calendar.respondToEvent': {
		description:
			'Accept, decline or tentatively accept an invitation an inbox received. The organizer gets an email unless send_reply is false.',
		riskLevel: 'destructive',
	},
	'calendar.update': {
		description: "Change the time zone new events on an inbox's calendar use.",
		riskLevel: 'write',
	},
	'calendar.updateEvent': {
		description:
			'Change an event, or some dates of a repeating one: time, title, attendees and so on.',
		riskLevel: 'destructive',
	},
	'credentialMcp.callTool': {
		description:
			'Call a tool on the MCP server a stored sign-in (an oauth credential) is for. What it does depends on the tool.',
		riskLevel: 'destructive',
	},
	'credentialMcp.getPrompt': {
		description:
			'Get a prompt from the MCP server a stored sign-in (an oauth credential) is for.',
		riskLevel: 'read',
	},
	'credentialMcp.listPrompts': {
		description:
			'List the prompts of the MCP server a stored sign-in (an oauth credential) is for.',
		riskLevel: 'read',
	},
	'credentialMcp.listResourceTemplates': {
		description:
			'List the resource templates of the MCP server a stored sign-in (an oauth credential) is for.',
		riskLevel: 'read',
	},
	'credentialMcp.listResources': {
		description:
			'List the resources of the MCP server a stored sign-in (an oauth credential) is for.',
		riskLevel: 'read',
	},
	'credentialMcp.listTools': {
		description:
			'List the tools of the MCP server a stored sign-in (an oauth credential) is for.',
		riskLevel: 'read',
	},
	'credentialMcp.readResource': {
		description:
			'Read a resource from the MCP server a stored sign-in (an oauth credential) is for.',
		riskLevel: 'read',
	},
	'credentials.assert': {
		description:
			'Sign in to a site with a stored passkey: returns the signed answer to its challenge.',
		riskLevel: 'destructive',
	},
	'credentials.create': {
		description:
			'Store a credential in the vault: a password, one-time code setup, secret, signing key, API key or sign-in to an MCP server.',
		riskLevel: 'write',
	},
	'credentials.delete': {
		description: 'Delete a stored credential for good.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'credentials.get': {
		description: "Get a stored credential's details, without its secret.",
		riskLevel: 'read',
	},
	'credentials.list': {
		description: 'List stored credentials, without their secrets.',
		riskLevel: 'read',
	},
	'credentials.proxy': {
		description:
			"Send an HTTP request to the credential's own service with the stored secret added, without showing the secret. What it does depends on the request.",
		riskLevel: 'destructive',
	},
	'credentials.register': {
		description:
			'Register a passkey at a site: stores the new key and returns the answer to its challenge.',
		riskLevel: 'write',
	},
	'credentials.retrieve': {
		description:
			'Return the secret of a stored credential: the password, one-time code or value itself.',
		riskLevel: 'destructive',
	},
	'credentials.rotate': {
		description:
			'Replace the secret of a stored credential. The old one is gone.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'credentials.search': {
		description:
			'Search stored credentials by name or site, without their secrets.',
		riskLevel: 'read',
	},
	'credentials.sign': {
		description: 'Sign data with a stored signing key.',
		riskLevel: 'destructive',
	},
	'credentials.update': {
		description: "Change a stored credential's name, sites or expiry.",
		riskLevel: 'write',
	},
	'domains.create': {
		description:
			'Add a custom email domain. The answer lists the DNS records to publish.',
		riskLevel: 'write',
	},
	'domains.delete': {
		description:
			'Remove a custom domain. Inboxes on it can no longer send or receive.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'domains.get': {
		description: 'Get a custom domain: its status and DNS records.',
		riskLevel: 'read',
	},
	'domains.getSetupLink': {
		description:
			"Get a link that helps a person publish the domain's DNS records at their DNS provider.",
		riskLevel: 'read',
	},
	'domains.getZoneFile': {
		description:
			"Get the domain's DNS records as a zone file to import at a DNS provider.",
		riskLevel: 'read',
	},
	'domains.list': {
		description: 'List custom email domains.',
		riskLevel: 'read',
	},
	'domains.search': {
		description: 'Search custom email domains.',
		riskLevel: 'read',
	},
	'domains.update': {
		description:
			"Change a custom domain's settings, such as open tracking and bounce feedback.",
		riskLevel: 'write',
	},
	'domains.verify': {
		description:
			"Ask AgentMail to check the domain's DNS records now. Read the result with domains.get.",
		riskLevel: 'write',
	},
	'drafts.create': {
		description:
			'Create a draft email for review; nothing is sent. in_reply_to makes it a reply (reply_all for everyone), forward_of a forward. Send it with drafts.send or drafts.schedule.',
		riskLevel: 'write',
	},
	'drafts.delete': {
		description: 'Delete a draft for good. A scheduled draft is not sent.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'drafts.get': {
		description: 'Get a draft email with its full text.',
		riskLevel: 'read',
	},
	'drafts.getAttachment': {
		description: 'Get a link to download an attachment of a draft.',
		riskLevel: 'read',
	},
	'drafts.list': {
		description: 'List draft emails, scheduled ones included.',
		riskLevel: 'read',
	},
	'drafts.schedule': {
		description:
			'Schedule a draft to be sent by itself at send_at. send_at: null cancels the schedule and keeps the draft.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'drafts.send': {
		description:
			'Send a draft now. Labels can be added or removed as it goes out.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'drafts.update': {
		description:
			'Edit a draft: recipients, subject, text, attachments or labels. null clears a field. Change when it goes out with drafts.schedule.',
		riskLevel: 'write',
	},
	'events.list': {
		description:
			'List label changes in an inbox (such as read, unread, trash), newest first.',
		riskLevel: 'read',
	},
	'files.complete': {
		description:
			'Finish a file upload once its bytes are at the upload link from files.create.',
		riskLevel: 'write',
	},
	'files.create': {
		description:
			"Start a file upload to an inbox's drive (AgentMail Labs). The answer has the link to PUT the bytes to; then call files.complete.",
		riskLevel: 'write',
	},
	'files.delete': {
		description: "Delete a file from an inbox's drive for good.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'files.get': {
		description:
			"Get a file on an inbox's drive, with a download link valid for up to an hour.",
		riskLevel: 'read',
	},
	'files.list': {
		description: "List the files on an inbox's drive (AgentMail Labs).",
		riskLevel: 'read',
	},
	'forwarding.confirmVerification': {
		description:
			'Confirm an auto-forwarding address with the code AgentMail emailed to it.',
		riskLevel: 'write',
	},
	'forwarding.delete': {
		description:
			"Remove the auto-forwarding set at this level. An inbox then uses its pod's or the account's.",
		riskLevel: 'destructive',
	},
	'forwarding.get': {
		description:
			'Get the addresses received email is forwarded to automatically.',
		riskLevel: 'read',
	},
	'forwarding.startVerification': {
		description:
			'Email a code to an address so it can receive auto-forwarded mail. Confirm it with forwarding.confirmVerification.',
		riskLevel: 'destructive',
	},
	'forwarding.update': {
		description:
			'Set the addresses all received email is forwarded to automatically. This replaces the current list; an empty list stops forwarding. An address gets nothing until it is verified (forwarding.startVerification).',
		riskLevel: 'destructive',
	},
	'inboxes.authorize': {
		description:
			'Approve a sign-in (AgentID) that an outside app is waiting for, as this inbox.',
		riskLevel: 'destructive',
	},
	'inboxes.create': {
		description:
			'Create an inbox: a new email address that can send and receive. Without username AgentMail picks one; without domain it is on agentmail.to.',
		riskLevel: 'write',
	},
	'inboxes.delete': {
		description:
			"Delete an inbox and all its email for good. It runs in the background: inboxes.get answers 404 when it is done. Revoke the inbox's own API keys first.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'inboxes.get': {
		description:
			'Get an inbox: its address, aliases, display name, status and signature.',
		riskLevel: 'read',
	},
	'inboxes.list': {
		description:
			'List the inboxes of the account or one pod. The inbox_id in the answer is what the other actions take.',
		riskLevel: 'read',
	},
	'inboxes.search': {
		description: 'Search inboxes by address, display name or client ID.',
		riskLevel: 'read',
	},
	'inboxes.update': {
		description:
			'Change an inbox: its display name, signature, address (email), aliases or metadata, or deactivate and reactivate it (status).',
		riskLevel: 'write',
	},
	'lists.create': {
		description:
			'Add an address or domain to an allow or block list, for mail received (receive), sent (send) or replied to (reply).',
		riskLevel: 'write',
	},
	'lists.delete': {
		description: 'Take an address or domain off an allow or block list.',
		riskLevel: 'destructive',
	},
	'lists.get': {
		description: 'Look up one address or domain on an allow or block list.',
		riskLevel: 'read',
	},
	'lists.list': {
		description:
			'List the addresses and domains on an allow or block list (block or allow senders and recipients).',
		riskLevel: 'read',
	},
	'messages.batchGet': {
		description: 'Get up to 500 messages by ID, without their full text.',
		riskLevel: 'read',
	},
	'messages.batchUpdate': {
		description:
			'Add or remove labels on up to 50 messages at once: mark as read or unread, archive, or move to trash. See messages.update for the labels.',
		riskLevel: 'write',
	},
	'messages.delete': {
		description:
			'Delete a message for good. To move it to trash instead, add the label "trash" with messages.update.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'messages.forward': {
		description: 'Forward a message to other people, right away.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'messages.get': {
		description:
			'Get a message with its full text, people and attachments. extracted_text is the new text without the quoted history. It stays unread.',
		riskLevel: 'read',
	},
	'messages.getAttachment': {
		description:
			'Get a link to download an attachment of a message, and its text when AgentMail could read it.',
		riskLevel: 'read',
	},
	'messages.getRaw': {
		description: 'Get a link to download the original email (.eml).',
		riskLevel: 'read',
	},
	'messages.list': {
		description:
			'List messages in an inbox, newest first. Filter by labels (such as ["unread"]), from, to, subject or date.',
		riskLevel: 'read',
	},
	'messages.releaseHeldMessage': {
		description:
			'Release a message that Agent Armor held for review, so agents receive it.',
		riskLevel: 'destructive',
	},
	'messages.reply': {
		description:
			'Reply to a message, right away. It goes to the sender; reply_all or messages.replyAll answers everyone.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'messages.replyAll': {
		description: 'Reply to everyone on a message, right away.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'messages.search': {
		description:
			"Search an inbox's messages by sender, recipients, subject and full text, best match first. Spam and trash are left out.",
		riskLevel: 'read',
	},
	'messages.send': {
		description:
			'Send an email from an inbox, right away, with files in attachments (base64 content or a url). To prepare one for review use drafts.create.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'messages.sendAgentArmorFeedback': {
		description:
			"Tell AgentMail whether Agent Armor's security verdict on a message was right.",
		riskLevel: 'write',
	},
	'messages.update': {
		description:
			'Add or remove labels on a message. Mark as read: remove "unread", add "read". Mark as unread: the reverse. Move to trash: add "trash"; restore: remove it. Archive: AgentMail has no archive folder, so add a label of your own such as "archived" and filter on it. Lists show the change after a second or two.',
		riskLevel: 'write',
	},
	'metrics.queryEvents': {
		description:
			'Count email events (sent, delivered, bounced, opened and so on) over time.',
		riskLevel: 'read',
	},
	'metrics.queryRates': {
		description:
			'Bounce and complaint rates over time. AgentMail suspends sending when they are too high.',
		riskLevel: 'read',
	},
	'metrics.queryUsage': {
		description: 'Storage, message, thread and inbox totals over time.',
		riskLevel: 'read',
	},
	'organizations.get': {
		description:
			'Get the account: its plan, limits (inboxes, domains, daily sends) and how much is used.',
		riskLevel: 'read',
	},
	'organizations.getLabs': {
		description:
			'Show whether the account has joined AgentMail Labs (early features).',
		riskLevel: 'read',
	},
	'organizations.joinLabs': {
		description:
			'Join AgentMail Labs, which switches on early features for every inbox of the account. The API cannot leave again; an admin can in the console.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'pods.create': {
		description:
			'Create a pod: a separate space with its own inboxes, domains and keys, for example one per customer.',
		riskLevel: 'write',
	},
	'pods.delete': {
		description: 'Delete a pod for good. Delete its inboxes and domains first.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'pods.get': { description: 'Get a pod.', riskLevel: 'read' },
	'pods.list': {
		description:
			'List pods: separate spaces with their own inboxes, domains and keys.',
		riskLevel: 'read',
	},
	'pods.search': {
		description: 'Search pods by name or client ID.',
		riskLevel: 'read',
	},
	'pollingWebhooks.create': {
		description:
			'Create a webhook whose events wait to be read, for a receiver without a public address.',
		riskLevel: 'write',
	},
	'pollingWebhooks.delete': {
		description: 'Delete a polling webhook.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'pollingWebhooks.get': {
		description: 'Get a polling webhook.',
		riskLevel: 'read',
	},
	'pollingWebhooks.list': {
		description: 'List polling webhooks.',
		riskLevel: 'read',
	},
	'pollingWebhooks.update': {
		description: 'Change a polling webhook.',
		riskLevel: 'write',
	},
	'smartLabels.delete': {
		description:
			'Remove the smart labels set at this level. Labels already on messages stay.',
		riskLevel: 'destructive',
	},
	'smartLabels.get': {
		description:
			'Get the smart labels: labels AgentMail puts on received email by answering a yes/no question about it.',
		riskLevel: 'read',
	},
	'smartLabels.update': {
		description:
			'Set the smart labels: labels AgentMail puts on received email by answering a yes/no question about it. This replaces the current list. Needs AgentMail Labs.',
		riskLevel: 'write',
	},
	'threads.delete': {
		description:
			'Delete a thread and all its messages for good. To move it to trash instead, add the label "trash" with threads.update.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'threads.get': {
		description:
			'Get a thread (conversation) with its messages and their text.',
		riskLevel: 'read',
	},
	'threads.getAttachment': {
		description:
			'Get a link to download an attachment of a thread, and its text when AgentMail could read it.',
		riskLevel: 'read',
	},
	'threads.list': {
		description:
			'List threads (conversations), newest first, across all inboxes or in one. Filter by labels (such as ["unread"]), senders, recipients, subject or date.',
		riskLevel: 'read',
	},
	'threads.search': {
		description:
			'Search threads by sender, recipients, subject and full text, best match first. Spam and trash are left out.',
		riskLevel: 'read',
	},
	'threads.update': {
		description:
			'Add or remove labels on a whole thread. Mark as read: remove "unread", add "read". Move to trash: add "trash"; restore: remove it. Archive: add a label of your own such as "archived". Not for threads with 100 or more messages.',
		riskLevel: 'write',
	},
	'webhooks.create': {
		description:
			'Send events (such as message.received) to a web address. The answer holds the signing secret.',
		riskLevel: 'write',
	},
	'webhooks.delete': {
		description: 'Delete a webhook. Its address gets no more events.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'webhooks.get': {
		description: 'Get a webhook with its signing secret.',
		riskLevel: 'read',
	},
	'webhooks.getHeaders': {
		description:
			'Get the extra headers a webhook sends, without the secret values.',
		riskLevel: 'read',
	},
	'webhooks.list': { description: 'List webhooks.', riskLevel: 'read' },
	'webhooks.rotateSecret': {
		description:
			"Replace a webhook's signing secret and return the new one. The old one also signs for grace_period_seconds (24 hours unless you say otherwise), so the receiver has time to switch.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'webhooks.update': {
		description:
			'Change a webhook: its address, events, inboxes, or switch it on or off.',
		riskLevel: 'write',
	},
	'webhooks.updateHeaders': {
		description: 'Change the extra headers a webhook sends.',
		riskLevel: 'write',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof agentMailGeneratedEndpointsNested
>;

// Generated with endpoints/operation-types.ts from AgentPhone's OpenAPI spec:
// one entry per operation in agentphone-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { agentphoneSchemaEntry } from './openapi-schema';
import { createAgentPhoneOperation as op } from './operations';

export const agentphoneEndpointsNested = {
	agentWebhooks: {
		delete: op('agentWebhooks.delete'),
		get: op('agentWebhooks.get'),
		listDeliveries: op('agentWebhooks.listDeliveries'),
		test: op('agentWebhooks.test'),
		upsert: op('agentWebhooks.upsert'),
	},
	agents: {
		attachNumber: op('agents.attachNumber'),
		create: op('agents.create'),
		delete: op('agents.delete'),
		detachNumber: op('agents.detachNumber'),
		get: op('agents.get'),
		list: op('agents.list'),
		listCalls: op('agents.listCalls'),
		listConversations: op('agents.listConversations'),
		listVoices: op('agents.listVoices'),
		update: op('agents.update'),
	},
	callerName: {
		get: op('callerName.get'),
		upsert: op('callerName.upsert'),
	},
	calls: {
		createOutbound: op('calls.createOutbound'),
		createWeb: op('calls.createWeb'),
		end: op('calls.end'),
		get: op('calls.get'),
		getRecording: op('calls.getRecording'),
		getTranscript: op('calls.getTranscript'),
		list: op('calls.list'),
		listForNumber: op('calls.listForNumber'),
		pushTranscript: op('calls.pushTranscript'),
		streamTranscript: op('calls.streamTranscript'),
	},
	contactCards: {
		delete: op('contactCards.delete'),
		get: op('contactCards.get'),
		upsert: op('contactCards.upsert'),
	},
	contacts: {
		create: op('contacts.create'),
		delete: op('contacts.delete'),
		get: op('contacts.get'),
		getCapabilities: op('contacts.getCapabilities'),
		list: op('contacts.list'),
		update: op('contacts.update'),
	},
	conversations: {
		get: op('conversations.get'),
		list: op('conversations.list'),
		listMessages: op('conversations.listMessages'),
		removeBackground: op('conversations.removeBackground'),
		sendTypingIndicator: op('conversations.sendTypingIndicator'),
		setBackground: op('conversations.setBackground'),
		update: op('conversations.update'),
	},
	feedback: {
		submit: op('feedback.submit'),
	},
	location: {
		get: op('location.get'),
		refresh: op('location.refresh'),
	},
	messages: {
		send: op('messages.send'),
		sendReaction: op('messages.sendReaction'),
	},
	numbers: {
		create: op('numbers.create'),
		get: op('numbers.get'),
		list: op('numbers.list'),
		listAvailable: op('numbers.listAvailable'),
		listMessages: op('numbers.listMessages'),
		lookup: op('numbers.lookup'),
		release: op('numbers.release'),
		update: op('numbers.update'),
		updateInboundCalls: op('numbers.updateInboundCalls'),
		updateVoiceRouting: op('numbers.updateVoiceRouting'),
	},
	registration: {
		getDetails: op('registration.getDetails'),
		getStatus: op('registration.getStatus'),
		register: op('registration.register'),
		update: op('registration.update'),
	},
	sipTrunks: {
		create: op('sipTrunks.create'),
		delete: op('sipTrunks.delete'),
		get: op('sipTrunks.get'),
		list: op('sipTrunks.list'),
		update: op('sipTrunks.update'),
	},
	subAccounts: {
		create: op('subAccounts.create'),
		delete: op('subAccounts.delete'),
		list: op('subAccounts.list'),
		update: op('subAccounts.update'),
	},
	usage: {
		get: op('usage.get'),
		getByAgent: op('usage.getByAgent'),
		getByNumber: op('usage.getByNumber'),
		getDaily: op('usage.getDaily'),
		getMonthly: op('usage.getMonthly'),
	},
	verification: {
		check: op('verification.check'),
		send: op('verification.send'),
	},
	webhooks: {
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		getAllTimeStats: op('webhooks.getAllTimeStats'),
		getDeliveryStats: op('webhooks.getDeliveryStats'),
		listDeliveries: op('webhooks.listDeliveries'),
		test: op('webhooks.test'),
		upsert: op('webhooks.upsert'),
	},
	whatsapp: {
		connect: op('whatsapp.connect'),
		connectNumber: op('whatsapp.connectNumber'),
		createTemplate: op('whatsapp.createTemplate'),
		deleteTemplate: op('whatsapp.deleteTemplate'),
		disconnect: op('whatsapp.disconnect'),
		getStatus: op('whatsapp.getStatus'),
		listAvailableNumbers: op('whatsapp.listAvailableNumbers'),
		listTemplates: op('whatsapp.listTemplates'),
	},
} as const;

export const agentphoneEndpointSchemas = {
	'agentWebhooks.delete': agentphoneSchemaEntry('agentWebhooks.delete'),
	'agentWebhooks.get': agentphoneSchemaEntry('agentWebhooks.get'),
	'agentWebhooks.listDeliveries': agentphoneSchemaEntry(
		'agentWebhooks.listDeliveries',
	),
	'agentWebhooks.test': agentphoneSchemaEntry('agentWebhooks.test'),
	'agentWebhooks.upsert': agentphoneSchemaEntry('agentWebhooks.upsert'),
	'agents.attachNumber': agentphoneSchemaEntry('agents.attachNumber'),
	'agents.create': agentphoneSchemaEntry('agents.create'),
	'agents.delete': agentphoneSchemaEntry('agents.delete'),
	'agents.detachNumber': agentphoneSchemaEntry('agents.detachNumber'),
	'agents.get': agentphoneSchemaEntry('agents.get'),
	'agents.list': agentphoneSchemaEntry('agents.list'),
	'agents.listCalls': agentphoneSchemaEntry('agents.listCalls'),
	'agents.listConversations': agentphoneSchemaEntry('agents.listConversations'),
	'agents.listVoices': agentphoneSchemaEntry('agents.listVoices'),
	'agents.update': agentphoneSchemaEntry('agents.update'),
	'callerName.get': agentphoneSchemaEntry('callerName.get'),
	'callerName.upsert': agentphoneSchemaEntry('callerName.upsert'),
	'calls.createOutbound': agentphoneSchemaEntry('calls.createOutbound'),
	'calls.createWeb': agentphoneSchemaEntry('calls.createWeb'),
	'calls.end': agentphoneSchemaEntry('calls.end'),
	'calls.get': agentphoneSchemaEntry('calls.get'),
	'calls.getRecording': agentphoneSchemaEntry('calls.getRecording'),
	'calls.getTranscript': agentphoneSchemaEntry('calls.getTranscript'),
	'calls.list': agentphoneSchemaEntry('calls.list'),
	'calls.listForNumber': agentphoneSchemaEntry('calls.listForNumber'),
	'calls.pushTranscript': agentphoneSchemaEntry('calls.pushTranscript'),
	'calls.streamTranscript': agentphoneSchemaEntry('calls.streamTranscript'),
	'contactCards.delete': agentphoneSchemaEntry('contactCards.delete'),
	'contactCards.get': agentphoneSchemaEntry('contactCards.get'),
	'contactCards.upsert': agentphoneSchemaEntry('contactCards.upsert'),
	'contacts.create': agentphoneSchemaEntry('contacts.create'),
	'contacts.delete': agentphoneSchemaEntry('contacts.delete'),
	'contacts.get': agentphoneSchemaEntry('contacts.get'),
	'contacts.getCapabilities': agentphoneSchemaEntry('contacts.getCapabilities'),
	'contacts.list': agentphoneSchemaEntry('contacts.list'),
	'contacts.update': agentphoneSchemaEntry('contacts.update'),
	'conversations.get': agentphoneSchemaEntry('conversations.get'),
	'conversations.list': agentphoneSchemaEntry('conversations.list'),
	'conversations.listMessages': agentphoneSchemaEntry(
		'conversations.listMessages',
	),
	'conversations.removeBackground': agentphoneSchemaEntry(
		'conversations.removeBackground',
	),
	'conversations.sendTypingIndicator': agentphoneSchemaEntry(
		'conversations.sendTypingIndicator',
	),
	'conversations.setBackground': agentphoneSchemaEntry(
		'conversations.setBackground',
	),
	'conversations.update': agentphoneSchemaEntry('conversations.update'),
	'feedback.submit': agentphoneSchemaEntry('feedback.submit'),
	'location.get': agentphoneSchemaEntry('location.get'),
	'location.refresh': agentphoneSchemaEntry('location.refresh'),
	'messages.send': agentphoneSchemaEntry('messages.send'),
	'messages.sendReaction': agentphoneSchemaEntry('messages.sendReaction'),
	'numbers.create': agentphoneSchemaEntry('numbers.create'),
	'numbers.get': agentphoneSchemaEntry('numbers.get'),
	'numbers.list': agentphoneSchemaEntry('numbers.list'),
	'numbers.listAvailable': agentphoneSchemaEntry('numbers.listAvailable'),
	'numbers.listMessages': agentphoneSchemaEntry('numbers.listMessages'),
	'numbers.lookup': agentphoneSchemaEntry('numbers.lookup'),
	'numbers.release': agentphoneSchemaEntry('numbers.release'),
	'numbers.update': agentphoneSchemaEntry('numbers.update'),
	'numbers.updateInboundCalls': agentphoneSchemaEntry(
		'numbers.updateInboundCalls',
	),
	'numbers.updateVoiceRouting': agentphoneSchemaEntry(
		'numbers.updateVoiceRouting',
	),
	'registration.getDetails': agentphoneSchemaEntry('registration.getDetails'),
	'registration.getStatus': agentphoneSchemaEntry('registration.getStatus'),
	'registration.register': agentphoneSchemaEntry('registration.register'),
	'registration.update': agentphoneSchemaEntry('registration.update'),
	'sipTrunks.create': agentphoneSchemaEntry('sipTrunks.create'),
	'sipTrunks.delete': agentphoneSchemaEntry('sipTrunks.delete'),
	'sipTrunks.get': agentphoneSchemaEntry('sipTrunks.get'),
	'sipTrunks.list': agentphoneSchemaEntry('sipTrunks.list'),
	'sipTrunks.update': agentphoneSchemaEntry('sipTrunks.update'),
	'subAccounts.create': agentphoneSchemaEntry('subAccounts.create'),
	'subAccounts.delete': agentphoneSchemaEntry('subAccounts.delete'),
	'subAccounts.list': agentphoneSchemaEntry('subAccounts.list'),
	'subAccounts.update': agentphoneSchemaEntry('subAccounts.update'),
	'usage.get': agentphoneSchemaEntry('usage.get'),
	'usage.getByAgent': agentphoneSchemaEntry('usage.getByAgent'),
	'usage.getByNumber': agentphoneSchemaEntry('usage.getByNumber'),
	'usage.getDaily': agentphoneSchemaEntry('usage.getDaily'),
	'usage.getMonthly': agentphoneSchemaEntry('usage.getMonthly'),
	'verification.check': agentphoneSchemaEntry('verification.check'),
	'verification.send': agentphoneSchemaEntry('verification.send'),
	'webhooks.delete': agentphoneSchemaEntry('webhooks.delete'),
	'webhooks.get': agentphoneSchemaEntry('webhooks.get'),
	'webhooks.getAllTimeStats': agentphoneSchemaEntry('webhooks.getAllTimeStats'),
	'webhooks.getDeliveryStats': agentphoneSchemaEntry(
		'webhooks.getDeliveryStats',
	),
	'webhooks.listDeliveries': agentphoneSchemaEntry('webhooks.listDeliveries'),
	'webhooks.test': agentphoneSchemaEntry('webhooks.test'),
	'webhooks.upsert': agentphoneSchemaEntry('webhooks.upsert'),
	'whatsapp.connect': agentphoneSchemaEntry('whatsapp.connect'),
	'whatsapp.connectNumber': agentphoneSchemaEntry('whatsapp.connectNumber'),
	'whatsapp.createTemplate': agentphoneSchemaEntry('whatsapp.createTemplate'),
	'whatsapp.deleteTemplate': agentphoneSchemaEntry('whatsapp.deleteTemplate'),
	'whatsapp.disconnect': agentphoneSchemaEntry('whatsapp.disconnect'),
	'whatsapp.getStatus': agentphoneSchemaEntry('whatsapp.getStatus'),
	'whatsapp.listAvailableNumbers': agentphoneSchemaEntry(
		'whatsapp.listAvailableNumbers',
	),
	'whatsapp.listTemplates': agentphoneSchemaEntry('whatsapp.listTemplates'),
} satisfies RequiredPluginEndpointSchemas<typeof agentphoneEndpointsNested>;

export const agentphoneEndpointMeta = {
	'agentWebhooks.delete': {
		riskLevel: 'destructive',
		description: 'Remove the webhook for a specific agent.',
	},
	'agentWebhooks.get': {
		riskLevel: 'read',
		description: 'Get the webhook configuration for a specific agent.',
	},
	'agentWebhooks.listDeliveries': {
		riskLevel: 'read',
		description:
			"Get recent webhook delivery attempts for a specific agent's webhook.",
	},
	'agentWebhooks.test': {
		riskLevel: 'destructive',
		description: "Send a test webhook to the agent's webhook endpoint.",
	},
	'agentWebhooks.upsert': {
		riskLevel: 'write',
		description:
			'Save the webhook for one agent. Store the signing secret returned by AgentPhone.',
	},
	'agents.attachNumber': {
		riskLevel: 'write',
		description: 'Attach an existing phone number to an agent.',
	},
	'agents.create': {
		riskLevel: 'write',
		description: 'Create Agent.',
	},
	'agents.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Agent.',
	},
	'agents.detachNumber': {
		riskLevel: 'destructive',
		description: 'Detach a phone number from an agent (sets agentId to null).',
	},
	'agents.get': {
		riskLevel: 'read',
		description: 'Get a single agent with its attached numbers.',
	},
	'agents.list': {
		riskLevel: 'read',
		description: 'List all agents for this account.',
	},
	'agents.listCalls': {
		riskLevel: 'read',
		description: 'List all calls for an agent.',
	},
	'agents.listConversations': {
		riskLevel: 'read',
		description: 'List all conversations for an agent.',
	},
	'agents.listVoices': {
		riskLevel: 'read',
		description: 'Return available voices from the configured voice provider.',
	},
	'agents.update': {
		riskLevel: 'write',
		description: "Update an agent's configuration.",
	},
	'callerName.get': {
		riskLevel: 'read',
		description:
			"The caller name shown when this number calls someone. supported is false for numbers that can't set one.",
	},
	'callerName.upsert': {
		riskLevel: 'write',
		description:
			'Set the caller name (max 15 characters). Starts as "pending" and usually becomes "active" within 1-3 days. Display is up to the receiving carrier; many mobile carriers don\'t show it.',
	},
	'calls.createOutbound': {
		riskLevel: 'destructive',
		description: 'Initiate an outbound call.',
	},
	'calls.createWeb': {
		riskLevel: 'destructive',
		description: 'Create a browser-based web call.',
	},
	'calls.end': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Terminate an ongoing call.',
	},
	'calls.get': {
		riskLevel: 'read',
		description: 'Get a specific call with its transcripts.',
	},
	'calls.getRecording': {
		riskLevel: 'read',
		description:
			'Download the recording as a file. Keep recording URLs and audio private.',
	},
	'calls.getTranscript': {
		riskLevel: 'read',
		description: 'Get the full transcript for a call.',
	},
	'calls.list': {
		riskLevel: 'read',
		description: 'List all calls for this account.',
	},
	'calls.listForNumber': {
		riskLevel: 'read',
		description: 'List all calls for a specific phone number.',
	},
	'calls.pushTranscript': {
		riskLevel: 'destructive',
		description:
			'Push transcript turns for a call (e.g. from a BYO voice stack).',
	},
	'calls.streamTranscript': {
		riskLevel: 'read',
		description:
			'Replay a finished call as server-sent event text. This operation checks the call status and returns the complete replay after the ended event. Use calls.getTranscript for a snapshot during a live call.',
	},
	'contactCards.delete': {
		riskLevel: 'destructive',
		description: 'Remove the iMessage contact card from this number.',
	},
	'contactCards.get': {
		riskLevel: 'read',
		description: 'Fetch the iMessage contact card set on this number.',
	},
	'contactCards.upsert': {
		riskLevel: 'write',
		description: 'Create or replace the iMessage contact card on this number.',
	},
	'contacts.create': {
		riskLevel: 'write',
		description: 'Create a new contact.',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Contact.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description: 'Get a single contact by ID.',
	},
	'contacts.getCapabilities': {
		riskLevel: 'read',
		description:
			'Check which messaging channels a phone number supports, without sending a message.',
	},
	'contacts.list': {
		riskLevel: 'read',
		description: 'List all contacts for this account.',
	},
	'contacts.update': {
		riskLevel: 'write',
		description: "Update a contact's fields.",
	},
	'conversations.get': {
		riskLevel: 'read',
		description: 'Get a conversation with its recent messages.',
	},
	'conversations.list': {
		riskLevel: 'read',
		description: 'List all conversations for this account.',
	},
	'conversations.listMessages': {
		riskLevel: 'read',
		description: 'Get paginated messages for a conversation.',
	},
	'conversations.removeBackground': {
		riskLevel: 'destructive',
		description: 'Clear the custom wallpaper for the chat (iMessage only).',
	},
	'conversations.sendTypingIndicator': {
		riskLevel: 'destructive',
		description: 'Show a typing indicator in the conversation (iMessage only).',
	},
	'conversations.setBackground': {
		riskLevel: 'destructive',
		description: 'Set a custom wallpaper for the chat (iMessage only).',
	},
	'conversations.update': {
		riskLevel: 'write',
		description: 'Update a conversation.',
	},
	'feedback.submit': {
		riskLevel: 'destructive',
		description:
			'Report an API issue or documentation mismatch, including the request id of the call it is about when you have one.',
	},
	'location.get': {
		riskLevel: 'read',
		description: 'Get Location.',
	},
	'location.refresh': {
		riskLevel: 'destructive',
		description: 'Refresh Locations.',
	},
	'messages.send': {
		riskLevel: 'destructive',
		description:
			'Send a message from an existing number. SMS requires outbound carrier activation. Check message history for delivery status before retrying a timed-out send.',
	},
	'messages.sendReaction': {
		riskLevel: 'destructive',
		description: 'Send Reaction.',
	},
	'numbers.create': {
		riskLevel: 'destructive',
		description:
			'Provision an AgentPhone number. AgentPhone charges the first month when it provisions the number.',
	},
	'numbers.get': {
		riskLevel: 'read',
		description: 'Get a single phone number owned by this account.',
	},
	'numbers.list': {
		riskLevel: 'read',
		description:
			'List the phone numbers already assigned to the account. Use the returned id to fetch message history or calls.',
	},
	'numbers.listAvailable': {
		riskLevel: 'read',
		description: 'Search purchasable phone numbers before buying one.',
	},
	'numbers.listMessages': {
		riskLevel: 'read',
		description:
			'Read message history for a number, including inbound SMS. Use the number id from numbers.list and follow nextCursor for older or newer messages.',
	},
	'numbers.lookup': {
		riskLevel: 'destructive',
		description:
			'Look up line type, country, and RCS support. Replace the example with the E.164 number to look up. AgentPhone bills each number looked up.',
	},
	'numbers.release': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Permanently release a phone number and stop renewals.',
	},
	'numbers.update': {
		riskLevel: 'write',
		description:
			'Update an existing number. Use an externalId unique to your account.',
	},
	'numbers.updateInboundCalls': {
		riskLevel: 'write',
		description: 'Turn inbound calls on or off for one number.',
	},
	'numbers.updateVoiceRouting': {
		riskLevel: 'write',
		description: "Route a number's inbound calls.",
	},
	'registration.getDetails': {
		riskLevel: 'read',
		description:
			'Retrieve the content of your submitted A2P 10DLC registration.',
	},
	'registration.getStatus': {
		riskLevel: 'read',
		description: 'Get Registration Status.',
	},
	'registration.register': {
		riskLevel: 'destructive',
		description:
			'Submit an A2P registration. Adapt the sample messages, consent flow, and business details for your campaign.',
	},
	'registration.update': {
		riskLevel: 'destructive',
		description: 'Update an existing A2P 10DLC registration.',
	},
	'sipTrunks.create': {
		riskLevel: 'write',
		description:
			"Create a SIP trunk for routing your numbers' calls to your own SIP infrastructure.",
	},
	'sipTrunks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a SIP trunk (removes upstream and soft-deletes locally).',
	},
	'sipTrunks.get': {
		riskLevel: 'read',
		description: 'Get a single SIP trunk.',
	},
	'sipTrunks.list': {
		riskLevel: 'read',
		description: 'List SIP trunks for the current account.',
	},
	'sipTrunks.update': {
		riskLevel: 'write',
		description: 'Update a SIP trunk (name, transfers, origination URIs).',
	},
	'subAccounts.create': {
		riskLevel: 'write',
		description: 'Create Sub Account.',
	},
	'subAccounts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Sub Account.',
	},
	'subAccounts.list': {
		riskLevel: 'read',
		description: 'List Sub Accounts.',
	},
	'subAccounts.update': {
		riskLevel: 'write',
		description: 'Update Sub Account.',
	},
	'usage.get': {
		riskLevel: 'read',
		description: 'Get usage statistics for the current account.',
	},
	'usage.getByAgent': {
		riskLevel: 'read',
		description: 'Get Usage By Agent.',
	},
	'usage.getByNumber': {
		riskLevel: 'read',
		description:
			'Get usage statistics broken down by phone number, with linked agent info.',
	},
	'usage.getDaily': {
		riskLevel: 'read',
		description:
			'Get daily usage breakdown for the last N days (up to 365). Returns per-day counts of messages, calls, and webhook deliveries.',
	},
	'usage.getMonthly': {
		riskLevel: 'read',
		description:
			'Get monthly usage aggregation for the last N months. Returns per-month totals of messages, calls, and webhook deliveries.',
	},
	'verification.check': {
		riskLevel: 'destructive',
		description: 'Check a code for a challenge created with verification.send.',
	},
	'verification.send': {
		riskLevel: 'destructive',
		description:
			'Start an AgentPhone Verify challenge for a recipient who has requested verification.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description: 'Remove the master webhook for this account.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description: 'Get the master webhook configuration for this account.',
	},
	'webhooks.getAllTimeStats': {
		riskLevel: 'read',
		description:
			'Lightweight all-time delivery counts using indexed COUNT queries.',
	},
	'webhooks.getDeliveryStats': {
		riskLevel: 'read',
		description:
			"Aggregated delivery stats for the account's webhooks over the last N hours.",
	},
	'webhooks.listDeliveries': {
		riskLevel: 'read',
		description:
			'Get paginated webhook delivery attempts for all account webhooks.',
	},
	'webhooks.test': {
		riskLevel: 'destructive',
		description: 'Send a test webhook to verify the endpoint is working.',
	},
	'webhooks.upsert': {
		riskLevel: 'write',
		description:
			'Save the account-level webhook. Store the signing secret returned by AgentPhone and update the webhook handler whenever the secret changes.',
	},
	'whatsapp.connect': {
		riskLevel: 'write',
		description:
			'Complete Embedded Signup: exchange the code, store the connection, and onboard the phone number (register + subscribe webhooks).',
	},
	'whatsapp.connectNumber': {
		riskLevel: 'write',
		description:
			'Connect an additional number from an already-connected WABA: validates the number belongs to the WABA, registers it for Cloud API use, and binds it (dual-channel when the E.164 already exists on this account).',
	},
	'whatsapp.createTemplate': {
		riskLevel: 'write',
		description: "Submit a template, authored or from Meta's Template Library.",
	},
	'whatsapp.deleteTemplate': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a template by name.',
	},
	'whatsapp.disconnect': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Disconnect a WABA: mark the connection disconnected and release its numbers.',
	},
	'whatsapp.getStatus': {
		riskLevel: 'read',
		description: 'Whatsapp Status.',
	},
	'whatsapp.listAvailableNumbers': {
		riskLevel: 'read',
		description: 'Whatsapp Available Numbers.',
	},
	'whatsapp.listTemplates': {
		riskLevel: 'read',
		description: "List the WABA's message templates and their approval status.",
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof agentphoneEndpointsNested
>;

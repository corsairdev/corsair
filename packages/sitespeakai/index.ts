import type {
	BindWebhooks,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	CorsairWebhook,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
	RequiredPluginWebhookSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { Endpoints } from './endpoints';
import { agencySchemas } from './endpoints/schemas/agency';
import { coreSchemas } from './endpoints/schemas/core';
import { errorHandlers } from './error-handlers';
import { SiteSpeakAISchema } from './schema';
import type {
	CreditsExhaustedEvent,
	EscalationCreatedEvent,
	LeadCapturedEvent,
	PingEvent,
	SiteSpeakAIWebhookOutputs,
} from './webhooks';
import {
	ClientWebhooks,
	CreditsExhaustedEventSchema,
	EscalationCreatedEventSchema,
	EscalationWebhooks,
	LeadCapturedEventSchema,
	LeadWebhooks,
	matchSiteSpeakAIPluginWebhook,
	PingEventSchema,
	PingWebhooks,
} from './webhooks';

export type SiteSpeakAIPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	/** Signing secret returned by `agency.webhooks.create`. */
	webhookSecret?: string;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type SiteSpeakAIContext = CorsairPluginContext<
	typeof SiteSpeakAISchema,
	SiteSpeakAIPluginOptions
>;
type SiteSpeakAIKeyBuilderContext = KeyBuilderContext<
	SiteSpeakAIPluginOptions,
	typeof siteSpeakAIAuthConfig
>;
const endpoints = {
	agency: {
		clients: {
			list: Endpoints.listClients,
			get: Endpoints.getClient,
			create: Endpoints.createClient,
			update: Endpoints.updateClient,
			addTopupCredits: Endpoints.addTopupCredits,
			listChatbots: Endpoints.listClientChatbots,
			createChatbot: Endpoints.createClientChatbot,
			pause: Endpoints.pauseClient,
			resume: Endpoints.resumeClient,
			suspend: Endpoints.suspendClient,
		},
		webhooks: {
			list: Endpoints.listWebhooks,
			create: Endpoints.createWebhook,
			update: Endpoints.updateWebhook,
			delete: Endpoints.deleteWebhook,
			test: Endpoints.testWebhook,
			listDeliveries: Endpoints.listWebhookDeliveries,
		},
	},
	chatbot: { get: Endpoints.getChatbot },
	analytics: { get: Endpoints.getAnalytics },
	conversations: { list: Endpoints.getConversations },
	updatedAnswers: {
		list: Endpoints.getEcho,
		create: Endpoints.createEcho,
		delete: Endpoints.deleteEcho,
	},
	leads: { list: Endpoints.getLeads },
	prompts: { list: Endpoints.getPrompts },
	query: { ask: Endpoints.queryChatbot },
	sources: { list: Endpoints.getSources },
	user: { get: Endpoints.getUser, listChatbots: Endpoints.getChatbots },
} as const;

type SiteSpeakAIWebhook<
	K extends keyof SiteSpeakAIWebhookOutputs,
	TEvent,
> = CorsairWebhook<SiteSpeakAIContext, TEvent, SiteSpeakAIWebhookOutputs[K]>;

export type SiteSpeakAIWebhooks = {
	leadCaptured: SiteSpeakAIWebhook<'leadCaptured', LeadCapturedEvent>;
	escalationCreated: SiteSpeakAIWebhook<
		'escalationCreated',
		EscalationCreatedEvent
	>;
	creditsExhausted: SiteSpeakAIWebhook<
		'creditsExhausted',
		CreditsExhaustedEvent
	>;
	ping: SiteSpeakAIWebhook<'ping', PingEvent>;
};

const webhooks = {
	leads: { captured: LeadWebhooks.captured },
	escalations: { created: EscalationWebhooks.created },
	clients: { creditsExhausted: ClientWebhooks.creditsExhausted },
	ping: { received: PingWebhooks.received },
} as const;

export type SiteSpeakAIBoundWebhooks = BindWebhooks<typeof webhooks>;

const webhookSchemas = {
	'leads.captured': {
		description:
			'A visitor left contact details in a client workspace agent for the first time (lead.captured)',
		payload: LeadCapturedEventSchema,
		response: LeadCapturedEventSchema,
	},
	'escalations.created': {
		description:
			'A visitor asked to talk to a human; carries the last message and inbox URL (escalation.created)',
		payload: EscalationCreatedEventSchema,
		response: EscalationCreatedEventSchema,
	},
	'clients.creditsExhausted': {
		description:
			'A client workspace ran out of its own message credits (client.credits_exhausted)',
		payload: CreditsExhaustedEventSchema,
		response: CreditsExhaustedEventSchema,
	},
	'ping.received': {
		description:
			'A test delivery sent from the dashboard or agency.webhooks.test (ping)',
		payload: PingEventSchema,
		response: PingEventSchema,
	},
} as const satisfies RequiredPluginWebhookSchemas<typeof webhooks>;

export type SiteSpeakAIEndpointInputs = Record<string, unknown>;
export type SiteSpeakAIEndpointOutputs = Record<string, unknown>;
export const siteSpeakAIEndpointSchemas = {
	'agency.clients.list': {
		input: agencySchemas.listClients.input,
		output: agencySchemas.listClients.output,
	},
	'agency.clients.get': {
		input: agencySchemas.getClient.input,
		output: agencySchemas.getClient.output,
	},
	'agency.clients.create': {
		input: agencySchemas.createClient.input,
		output: agencySchemas.createClient.output,
	},
	'agency.clients.update': {
		input: agencySchemas.updateClient.input,
		output: agencySchemas.updateClient.output,
	},
	'agency.clients.addTopupCredits': {
		input: agencySchemas.addTopupCredits.input,
		output: agencySchemas.addTopupCredits.output,
	},
	'agency.clients.listChatbots': {
		input: agencySchemas.listClientChatbots.input,
		output: agencySchemas.listClientChatbots.output,
	},
	'agency.clients.createChatbot': {
		input: agencySchemas.createClientChatbot.input,
		output: agencySchemas.createClientChatbot.output,
	},
	'agency.clients.pause': {
		input: agencySchemas.pauseClient.input,
		output: agencySchemas.pauseClient.output,
	},
	'agency.clients.resume': {
		input: agencySchemas.resumeClient.input,
		output: agencySchemas.resumeClient.output,
	},
	'agency.clients.suspend': {
		input: agencySchemas.suspendClient.input,
		output: agencySchemas.suspendClient.output,
	},
	'agency.webhooks.list': {
		input: agencySchemas.listWebhooks.input,
		output: agencySchemas.listWebhooks.output,
	},
	'agency.webhooks.create': {
		input: agencySchemas.createWebhook.input,
		output: agencySchemas.createWebhook.output,
	},
	'agency.webhooks.update': {
		input: agencySchemas.updateWebhook.input,
		output: agencySchemas.updateWebhook.output,
	},
	'agency.webhooks.delete': {
		input: agencySchemas.deleteWebhook.input,
		output: agencySchemas.deleteWebhook.output,
	},
	'agency.webhooks.test': {
		input: agencySchemas.testWebhook.input,
		output: agencySchemas.testWebhook.output,
	},
	'agency.webhooks.listDeliveries': {
		input: agencySchemas.listWebhookDeliveries.input,
		output: agencySchemas.listWebhookDeliveries.output,
	},
	'chatbot.get': {
		input: coreSchemas.getChatbot.input,
		output: coreSchemas.getChatbot.output,
	},
	'analytics.get': {
		input: coreSchemas.getAnalytics.input,
		output: coreSchemas.getAnalytics.output,
	},
	'conversations.list': {
		input: coreSchemas.getConversations.input,
		output: coreSchemas.getConversations.output,
	},
	'updatedAnswers.list': {
		input: coreSchemas.getEcho.input,
		output: coreSchemas.getEcho.output,
	},
	'updatedAnswers.create': {
		input: coreSchemas.createEcho.input,
		output: coreSchemas.createEcho.output,
	},
	'updatedAnswers.delete': {
		input: coreSchemas.deleteEcho.input,
		output: coreSchemas.deleteEcho.output,
	},
	'leads.list': {
		input: coreSchemas.getLeads.input,
		output: coreSchemas.getLeads.output,
	},
	'prompts.list': {
		input: coreSchemas.getPrompts.input,
		output: coreSchemas.getPrompts.output,
	},
	'query.ask': {
		input: coreSchemas.queryChatbot.input,
		output: coreSchemas.queryChatbot.output,
	},
	'sources.list': {
		input: coreSchemas.getSources.input,
		output: coreSchemas.getSources.output,
	},
	'user.get': {
		input: coreSchemas.getUser.input,
		output: coreSchemas.getUser.output,
	},
	'user.listChatbots': {
		input: coreSchemas.getChatbots.input,
		output: coreSchemas.getChatbots.output,
	},
} as const satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
const endpointDescriptions = {
	'agency.clients.list':
		'List agency client workspaces, optionally filtered by external reference',
	'agency.clients.get':
		'Retrieve an agency client workspace and its current usage',
	'agency.clients.create':
		'Create a client workspace with optional agent and portal invitation',
	'agency.clients.update':
		'Update client workspace limits, access, or credit reset settings',
	'agency.clients.addTopupCredits':
		'Add top-up message credits to a client workspace (the credits cannot be taken back and never expire)',
	'agency.clients.listChatbots': 'List AI agents in a client workspace',
	'agency.clients.createChatbot': 'Create an AI agent in a client workspace',
	'agency.clients.pause': 'Pause a client workspace with a hard or soft stop',
	'agency.clients.resume': 'Resume a paused or suspended client workspace',
	'agency.clients.suspend':
		'Suspend a client workspace while retaining its data',
	'agency.webhooks.list':
		'List configured outbound webhook endpoints and event types',
	'agency.webhooks.create':
		'Create an outbound webhook endpoint and receive its signing secret',
	'agency.webhooks.update':
		'Update an outbound webhook URL, events, or active state',
	'agency.webhooks.delete':
		'Delete an outbound webhook and its delivery history',
	'agency.webhooks.test': 'Send a signed ping event to test a webhook endpoint',
	'agency.webhooks.listDeliveries':
		'List paginated delivery attempts for a webhook endpoint',
	'chatbot.get': 'Retrieve chatbot settings',
	'analytics.get': 'Retrieve chatbot analytics for a date range',
	'conversations.list': 'Retrieve visitor conversation history for a chatbot',
	'updatedAnswers.list': 'List custom updated answers for a chatbot',
	'updatedAnswers.create': 'Create or update a custom answer for a chatbot',
	'updatedAnswers.delete': 'Delete a custom answer from a chatbot',
	'leads.list': 'List leads captured by a chatbot',
	'prompts.list': 'List suggested messages for a chatbot',
	'query.ask':
		'Ask a chatbot a question and return its answer and source URLs (uses one message credit and records a conversation)',
	'sources.list': 'List chatbot training sources and their statuses',
	'user.get': 'Retrieve the authenticated user account',
	'user.listChatbots': 'List chatbots in the authenticated account',
} as const;
const meta = {
	'agency.clients.list': {
		riskLevel: 'read',
		description: endpointDescriptions['agency.clients.list'],
	},
	'agency.clients.get': {
		riskLevel: 'read',
		description: endpointDescriptions['agency.clients.get'],
	},
	'agency.clients.create': {
		riskLevel: 'write',
		description: endpointDescriptions['agency.clients.create'],
	},
	'agency.clients.update': {
		riskLevel: 'write',
		description: endpointDescriptions['agency.clients.update'],
	},
	'agency.clients.addTopupCredits': {
		riskLevel: 'destructive',
		description: endpointDescriptions['agency.clients.addTopupCredits'],
	},
	'agency.clients.listChatbots': {
		riskLevel: 'read',
		description: endpointDescriptions['agency.clients.listChatbots'],
	},
	'agency.clients.createChatbot': {
		riskLevel: 'write',
		description: endpointDescriptions['agency.clients.createChatbot'],
	},
	'agency.clients.pause': {
		riskLevel: 'write',
		description: endpointDescriptions['agency.clients.pause'],
	},
	'agency.clients.resume': {
		riskLevel: 'write',
		description: endpointDescriptions['agency.clients.resume'],
	},
	'agency.clients.suspend': {
		riskLevel: 'write',
		description: endpointDescriptions['agency.clients.suspend'],
	},
	'agency.webhooks.list': {
		riskLevel: 'read',
		description: endpointDescriptions['agency.webhooks.list'],
	},
	'agency.webhooks.create': {
		riskLevel: 'write',
		description: endpointDescriptions['agency.webhooks.create'],
	},
	'agency.webhooks.update': {
		riskLevel: 'write',
		description: endpointDescriptions['agency.webhooks.update'],
	},
	'agency.webhooks.delete': {
		riskLevel: 'destructive',
		description: endpointDescriptions['agency.webhooks.delete'],
	},
	'agency.webhooks.test': {
		riskLevel: 'write',
		description: endpointDescriptions['agency.webhooks.test'],
	},
	'agency.webhooks.listDeliveries': {
		riskLevel: 'read',
		description: endpointDescriptions['agency.webhooks.listDeliveries'],
	},
	'chatbot.get': {
		riskLevel: 'read',
		description: endpointDescriptions['chatbot.get'],
	},
	'analytics.get': {
		riskLevel: 'read',
		description: endpointDescriptions['analytics.get'],
	},
	'conversations.list': {
		riskLevel: 'read',
		description: endpointDescriptions['conversations.list'],
	},
	'updatedAnswers.list': {
		riskLevel: 'read',
		description: endpointDescriptions['updatedAnswers.list'],
	},
	'updatedAnswers.create': {
		riskLevel: 'write',
		description: endpointDescriptions['updatedAnswers.create'],
	},
	'updatedAnswers.delete': {
		riskLevel: 'destructive',
		description: endpointDescriptions['updatedAnswers.delete'],
	},
	'leads.list': {
		riskLevel: 'read',
		description: endpointDescriptions['leads.list'],
	},
	'prompts.list': {
		riskLevel: 'read',
		description: endpointDescriptions['prompts.list'],
	},
	'query.ask': {
		riskLevel: 'destructive',
		description: endpointDescriptions['query.ask'],
	},
	'sources.list': {
		riskLevel: 'read',
		description: endpointDescriptions['sources.list'],
	},
	'user.get': {
		riskLevel: 'read',
		description: endpointDescriptions['user.get'],
	},
	'user.listChatbots': {
		riskLevel: 'read',
		description: endpointDescriptions['user.listChatbots'],
	},
} as const satisfies RequiredPluginEndpointMeta<typeof endpoints>;
export const siteSpeakAIAuthConfig = {
	api_key: { account: ['tenant_external_id'] as const },
} as const satisfies PluginAuthConfig;
export function sitespeakai<const T extends SiteSpeakAIPluginOptions>(
	options: T = {} as T,
): CorsairPlugin<
	'sitespeakai',
	typeof SiteSpeakAISchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key'
> {
	return {
		id: 'sitespeakai',
		schema: SiteSpeakAISchema,
		authConfig: siteSpeakAIAuthConfig,
		options: { ...options, authType: options.authType ?? 'api_key' },
		endpoints,
		webhooks,
		endpointMeta: meta,
		endpointSchemas: siteSpeakAIEndpointSchemas,
		webhookSchemas,
		pluginWebhookMatcher: matchSiteSpeakAIPluginWebhook,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (ctx: SiteSpeakAIKeyBuilderContext, source) => {
			if (source === 'webhook') {
				if (options.webhookSecret) return options.webhookSecret;
				return (await ctx.keys.get_webhook_signature()) ?? '';
			}
			if (options.key) return options.key;
			const key = await ctx.keys.get_api_key();
			if (!key) throw new AuthMissingError('sitespeakai', 'api_key');
			return key;
		},
	} as CorsairPlugin<
		'sitespeakai',
		typeof SiteSpeakAISchema,
		typeof endpoints,
		typeof webhooks,
		T,
		'api_key'
	>;
}

export type {
	CreditsExhaustedEvent,
	EscalationCreatedEvent,
	LeadCapturedEvent,
	PingEvent,
	SiteSpeakAIWebhookOutputs,
} from './webhooks';

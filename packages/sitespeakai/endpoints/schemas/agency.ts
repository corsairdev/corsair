import { z } from 'zod';
import {
	ChatbotSchema,
	ClientSchema,
	PageQuerySchema,
	WebhookSchema,
} from './common';

const integration = z.enum([
	'whatsapp',
	'hubspot',
	'slack',
	'google_chat',
	'telegram',
	'discord',
	'actions',
]);
const feature = z.enum([
	'auto_sitemaps',
	'remove_powered_by',
	'voice',
	'inbox_translation',
	'inbox_email_drafts',
	'custom_domain',
	'pii_redaction',
	'audit_log',
	'api_access',
	'advanced_xai_models',
]);
const clientId = z.string().min(1);
const webhookId = z.string().min(1);
const idem = z.string().min(1);
const limits = {
	message_limit: z.number().int().nonnegative().nullable().optional(),
	source_limit: z.number().int().nonnegative().nullable().optional(),
	chatbot_limit: z.number().int().nonnegative().nullable().optional(),
	response_token_limit: z
		.number()
		.int()
		.min(50)
		.max(10000)
		.nullable()
		.optional(),
};

export const agencySchemas = {
	listClients: {
		input: z.object({ external_reference: z.string().optional() }),
		output: z.object({ clients: z.array(ClientSchema) }),
	},
	getClient: {
		input: z.object({ client_id: clientId }),
		output: z.object({ client: ClientSchema }),
	},
	createClient: {
		input: z.object({
			name: z.string().min(1),
			external_reference: z.string().optional(),
			...limits,
			byok_enabled: z.boolean().optional(),
			enabled_integrations: z.array(integration).nullable().optional(),
			enabled_features: z.array(feature).nullable().optional(),
			chatbot: z
				.object({
					name: z.string().min(1),
					website_url: z.string().url().optional(),
					accent_color: z.string().optional(),
				})
				.optional(),
			invite_email: z.string().email().optional(),
			invite_role: z.enum(['admin', 'editor', 'member']).optional(),
			idempotency_key: idem,
		}),
		output: z.object({
			client: ClientSchema,
			chatbot: ChatbotSchema.optional(),
			invitation: z
				.object({ accept_url: z.string(), email: z.string(), role: z.string() })
				.optional(),
		}),
	},
	updateClient: {
		input: z.object({
			client_id: clientId,
			name: z.string().optional(),
			external_reference: z.string().nullable().optional(),
			...limits,
			byok_enabled: z.boolean().optional(),
			enabled_integrations: z.array(integration).nullable().optional(),
			enabled_features: z.array(feature).nullable().optional(),
			reset_credits: z.boolean().optional(),
			idempotency_key: idem.optional(),
		}),
		output: z.object({ client: ClientSchema }),
	},
	addTopupCredits: {
		input: z.object({
			client_id: clientId,
			amount: z.number().int().min(1).max(1000000),
			idempotency_key: idem,
		}),
		output: z.object({ client: ClientSchema }),
	},
	listClientChatbots: {
		input: z.object({ client_id: clientId }),
		output: z.object({ chatbots: z.array(ChatbotSchema) }),
	},
	createClientChatbot: {
		input: z.object({
			client_id: clientId,
			name: z.string().min(1),
			website_url: z.string().url().optional(),
			accent_color: z.string().optional(),
			idempotency_key: idem,
		}),
		output: z.object({ chatbot: ChatbotSchema }),
	},
	pauseClient: {
		input: z.object({
			client_id: clientId,
			mode: z.enum(['soft', 'hard']),
			idempotency_key: idem,
		}),
		output: z.object({ client: ClientSchema }),
	},
	resumeClient: {
		input: z.object({ client_id: clientId, idempotency_key: idem }),
		output: z.object({ client: ClientSchema }),
	},
	suspendClient: {
		input: z.object({ client_id: clientId, idempotency_key: idem }),
		output: z.object({ client: ClientSchema }),
	},
	listWebhooks: {
		input: z.object({}),
		output: z.object({
			webhooks: z.array(WebhookSchema),
			events: z.array(z.enum(['lead.captured', 'escalation.created'])),
		}),
	},
	createWebhook: {
		input: z.object({
			url: z
				.string()
				.url()
				.refine((url) => url.startsWith('https://')),
			events: z
				.array(z.enum(['lead.captured', 'escalation.created']))
				.nullable()
				.optional(),
		}),
		output: z.object({ webhook: WebhookSchema, secret: z.string() }),
	},
	updateWebhook: {
		input: z.object({
			webhook_id: webhookId,
			url: z
				.string()
				.url()
				.refine((url) => url.startsWith('https://'))
				.optional(),
			events: z
				.array(z.enum(['lead.captured', 'escalation.created']))
				.nullable()
				.optional(),
			active: z.boolean().optional(),
			idempotency_key: idem,
		}),
		output: z.object({ webhook: WebhookSchema }),
	},
	deleteWebhook: {
		input: z.object({ webhook_id: webhookId }),
		output: z.object({ message: z.string().optional() }),
	},
	testWebhook: {
		input: z.object({ webhook_id: webhookId }),
		output: z.object({ delivery_id: z.string() }),
	},
	listWebhookDeliveries: {
		input: z.object({ webhook_id: webhookId }).merge(PageQuerySchema),
		output: z.object({
			current_page: z.number(),
			data: z.array(
				z.object({
					id: z.string(),
					agency_webhook_id: z.string(),
					event: z.string(),
					payload: z.record(z.string(), z.unknown()),
					response_status: z.number().nullable(),
					attempts: z.number(),
					last_error: z.string().nullable(),
					delivered_at: z.string().nullable(),
					created_at: z.string(),
					updated_at: z.string(),
				}),
			),
			per_page: z.number(),
			total: z.number(),
		}),
	},
} as const;

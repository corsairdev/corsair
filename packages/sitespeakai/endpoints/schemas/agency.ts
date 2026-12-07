import { z } from 'zod';
import {
	ChatbotSchema,
	ClientSchema,
	NullableString,
	PageQuerySchema,
	WebhookEventName,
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
const idem = z
	.string()
	.min(1)
	.describe(
		'Sent as the Idempotency-Key header. Retrying with the same key (and body) returns the original response instead of repeating the action.',
	);
const ClientResponse = z.object({ client: ClientSchema }).loose();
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
		output: z.object({ clients: z.array(ClientSchema) }).loose(),
	},
	getClient: {
		input: z.object({ client_id: clientId }),
		output: ClientResponse,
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
		output: z
			.object({
				client: ClientSchema,
				chatbot: ChatbotSchema.nullish(),
				invitation: z
					.object({
						accept_url: NullableString,
						email: NullableString,
						role: NullableString,
					})
					.loose()
					.nullish(),
			})
			.loose(),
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
		output: ClientResponse,
	},
	addTopupCredits: {
		input: z.object({
			client_id: clientId,
			amount: z.number().int().min(1).max(1000000),
			idempotency_key: idem,
		}),
		output: ClientResponse,
	},
	listClientChatbots: {
		input: z.object({ client_id: clientId }),
		output: z.object({ chatbots: z.array(ChatbotSchema) }).loose(),
	},
	createClientChatbot: {
		input: z.object({
			client_id: clientId,
			name: z.string().min(1),
			website_url: z.string().url().optional(),
			accent_color: z.string().optional(),
			idempotency_key: idem,
		}),
		output: z.object({ chatbot: ChatbotSchema }).loose(),
	},
	pauseClient: {
		input: z.object({
			client_id: clientId,
			mode: z.enum(['soft', 'hard']),
			idempotency_key: idem,
		}),
		output: ClientResponse,
	},
	resumeClient: {
		input: z.object({ client_id: clientId, idempotency_key: idem }),
		output: ClientResponse,
	},
	suspendClient: {
		input: z.object({ client_id: clientId, idempotency_key: idem }),
		output: ClientResponse,
	},
	listWebhooks: {
		input: z.object({}),
		output: z
			.object({
				webhooks: z.array(WebhookSchema),
				/** Event types the account can subscribe to. */
				events: z.array(z.string()).nullish(),
			})
			.loose(),
	},
	createWebhook: {
		input: z.object({
			url: z
				.string()
				.url()
				.refine((url) => url.startsWith('https://')),
			events: z
				.array(WebhookEventName)
				.nullable()
				.optional()
				.describe(
					'Events to subscribe to. Omit or null to receive every event, including ones added later.',
				),
		}),
		output: z
			.object({
				webhook: WebhookSchema,
				/** Signing secret, returned once. Store it to verify deliveries. */
				secret: NullableString,
			})
			.loose(),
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
				.array(WebhookEventName)
				.nullable()
				.optional()
				.describe('Events to subscribe to, or null for every event'),
			active: z.boolean().optional(),
			idempotency_key: idem,
		}),
		output: z.object({ webhook: WebhookSchema }).loose(),
	},
	deleteWebhook: {
		input: z.object({ webhook_id: webhookId }),
		output: z.object({ message: NullableString }).loose(),
	},
	testWebhook: {
		input: z.object({ webhook_id: webhookId }),
		output: z.object({ delivery_id: NullableString }).loose(),
	},
	listWebhookDeliveries: {
		input: z.object({ webhook_id: webhookId }).merge(PageQuerySchema),
		output: z
			.object({
				current_page: z.number().nullish(),
				data: z.array(
					z
						.object({
							id: z.string(),
							agency_webhook_id: NullableString,
							event: NullableString,
							payload: z.record(z.string(), z.unknown()).nullish(),
							response_status: z.number().nullish(),
							attempts: z.number().nullish(),
							/** Ends with `(retries exhausted)` or `(not sent)` when terminal. */
							last_error: NullableString,
							delivered_at: NullableString,
							created_at: NullableString,
							updated_at: NullableString,
						})
						.loose(),
				),
				per_page: z.number().nullish(),
				total: z.number().nullish(),
				last_page: z.number().nullish(),
				next_page_url: NullableString,
			})
			.loose(),
	},
} as const;

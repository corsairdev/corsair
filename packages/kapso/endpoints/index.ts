import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { KapsoContext } from '../index';

// Each route uses a different body or query shape. The input schema narrows
// the shared transport fields and preserves each caller's exact argument type.
function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH',
	path: string,
	input: I,
	output: O,
	description: string,
	riskLevel: 'read' | 'write' | 'destructive',
	matchesRequest?: (request: z.output<I>, result: z.output<O>) => boolean,
) {
	const endpoint: CorsairEndpoint<
		KapsoContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			throw new Error('Invalid Kapso ' + id + ' input');
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (
			!result.success ||
			(matchesRequest && !matchesRequest(parsed.data, result.data))
		)
			throw new Error(`Invalid Kapso ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel };
}

const outputCustomer = z.object({
	id: z.string(),
	name: z.string(),
	external_customer_id: z.string().nullable().optional(),
	created_at: z.string(),
	updated_at: z.string(),
});
const outputPaginationMeta = z.object({
	page: z.int().min(1).nullish(),
	per_page: z.int().min(1),
	total_pages: z.int().min(0),
	total_count: z.int().min(0),
	current_page: z.int().min(1).nullish(),
});
const outputCustomerListResponse = z.object({
	data: z.array(outputCustomer),
	meta: outputPaginationMeta,
});
const outputCustomerResponse = z.object({ data: outputCustomer });
const inputCustomerCreateRequest = z.strictObject({
	customer: z.strictObject({
		name: z.string().min(1),
		external_customer_id: z.string().nullable().optional(),
	}),
});
const inputCustomerUpdateRequest = z.strictObject({
	customer: z.strictObject({
		name: z.string().min(1).optional(),
		external_customer_id: z.string().nullable().optional(),
	}),
});
const outputSetupAttempt = z.object({
	id: z.string(),
	customer_setup_link_id: z.string().nullable().optional(),
	status: z.enum([
		'created',
		'awaiting_meta',
		'awaiting_selection',
		'queued',
		'processing',
		'completed',
		'completed_with_recovery',
		'failed',
		'cancelled',
		'expired',
	]),
	current_step: z.string(),
	connection_type: z.enum(['coexistence', 'dedicated']).nullable().optional(),
	created_at: z.string(),
	oauth_callback_at: z.string().nullable().optional(),
	queued_at: z.string().nullable().optional(),
	completed_at: z.string().nullable().optional(),
	waba_id: z.string().nullable().optional(),
	phone_number_id: z.string().nullable().optional(),
	meta_session_id: z.string().nullable().optional(),
	failure_code: z.string().nullable().optional(),
	failure_message: z.string().nullable().optional(),
	blocker_codes: z.array(z.string()).nullable(),
});
const outputSetupAttemptListResponse = z.object({
	data: z.array(outputSetupAttempt),
	paging: z.object({
		cursors: z.object({
			before: z.string().nullable().optional(),
			after: z.string().nullable().optional(),
		}),
		next: z.string().nullable(),
		previous: z.string().nullable(),
	}),
});
const outputPhoneNumberReference = z.object({
	id: z.string(),
	phone_number: z.string(),
	status: z.string(),
	area_code: z.string().nullable().optional(),
	country_iso: z.string(),
	country_dial_code: z.string(),
	display_number: z.string().nullable().optional(),
});
const outputSetupLink = z.object({
	id: z.string(),
	status: z.enum(['active', 'used', 'expired', 'revoked']),
	created_at: z.string(),
	expires_at: z.string().nullable().optional(),
	url: z.string(),
	success_redirect_url: z.string().nullable().optional(),
	failure_redirect_url: z.string().nullable().optional(),
	allowed_origins: z.array(z.string()).nullish(),
	allowed_connection_types: z
		.array(z.enum(['coexistence', 'dedicated']))
		.nullish(),
	meta_billing_mode: z.enum(['customer_managed', 'partner_managed']),
	theme_config: z
		.object({
			primary_color: z.string().nullish(),
			primary_foreground_color: z.string().nullish(),
			background_color: z.string().nullish(),
			text_color: z.string().nullish(),
			muted_text_color: z.string().nullish(),
			card_color: z.string().nullish(),
			muted_color: z.string().nullish(),
			border_color: z.string().nullish(),
			secondary_color: z.string().nullish(),
			secondary_foreground_color: z.string().nullish(),
			destructive_color: z.string().nullish(),
			destructive_foreground_color: z.string().nullish(),
		})
		.nullable()
		.optional(),
	provision_phone_number: z.boolean().nullable().optional(),
	phone_number_area_code: z.string().nullable().optional(),
	phone_number_country_isos: z.array(z.string()).nullish(),
	reconnect_phone_number: z.string().nullable().optional(),
	language: z.enum(['en', 'es', 'pt', 'hi', 'id', 'ar']).nullable().optional(),
	whatsapp_setup_status: z
		.enum(['pending', 'processing', 'completed', 'failed'])
		.nullish(),
	whatsapp_setup_error: z.string().nullable().optional(),
	provisioned_phone_number: outputPhoneNumberReference.nullish(),
});
const outputSetupLinkListResponse = z.object({
	data: z.array(outputSetupLink),
	meta: outputPaginationMeta,
});
const outputSetupLinkCreated = z.object({
	id: z.string(),
	status: z.enum(['active', 'used', 'expired', 'revoked']),
	created_at: z.string(),
	expires_at: z.string().nullable().optional(),
	url: z.string(),
	success_redirect_url: z.string().nullable().optional(),
	failure_redirect_url: z.string().nullable().optional(),
	allowed_origins: z.array(z.string()).nullish(),
	allowed_connection_types: z
		.array(z.enum(['coexistence', 'dedicated']))
		.nullish(),
	meta_billing_mode: z.enum(['customer_managed', 'partner_managed']),
	theme_config: z
		.object({
			primary_color: z.string().nullish(),
			primary_foreground_color: z.string().nullish(),
			background_color: z.string().nullish(),
			text_color: z.string().nullish(),
			muted_text_color: z.string().nullish(),
			card_color: z.string().nullish(),
			muted_color: z.string().nullish(),
			border_color: z.string().nullish(),
			secondary_color: z.string().nullish(),
			secondary_foreground_color: z.string().nullish(),
			destructive_color: z.string().nullish(),
			destructive_foreground_color: z.string().nullish(),
		})
		.nullable()
		.optional(),
	provision_phone_number: z.boolean().nullable().optional(),
	phone_number_area_code: z.string().nullable().optional(),
	phone_number_country_isos: z.array(z.string()).nullish(),
	reconnect_phone_number: z.string().nullable().optional(),
	language: z.enum(['en', 'es', 'pt', 'hi', 'id', 'ar']).nullable().optional(),
	whatsapp_setup_status: z
		.enum(['pending', 'processing', 'completed', 'failed'])
		.nullish(),
	whatsapp_setup_error: z.string().nullable().optional(),
	provisioned_phone_number: outputPhoneNumberReference.nullish(),
});
const outputSetupLinkCreateResponse = z.object({
	data: outputSetupLinkCreated,
});
const inputSetupLinkCreateRequest = z.strictObject({
	setup_link: z.strictObject({
		success_redirect_url: z
			.url({ protocol: /^https?$/ })
			.nullable()
			.optional(),
		failure_redirect_url: z
			.url({ protocol: /^https?$/ })
			.nullable()
			.optional(),
		allowed_origins: z.array(z.url({ protocol: /^https?$/ })).optional(),
		provision_phone_number: z.boolean().optional(),
		phone_number_area_code: z.string().nullable().optional(),
		allowed_connection_types: z
			.array(z.enum(['coexistence', 'dedicated']))
			.optional(),
		meta_billing_mode: z
			.enum(['customer_managed', 'partner_managed'])
			.optional(),
		theme_config: z
			.strictObject({
				primary_color: z.string().optional(),
				primary_foreground_color: z.string().optional(),
				background_color: z.string().optional(),
				text_color: z.string().optional(),
				muted_text_color: z.string().optional(),
				card_color: z.string().optional(),
				muted_color: z.string().optional(),
				border_color: z.string().optional(),
				secondary_color: z.string().optional(),
				secondary_foreground_color: z.string().optional(),
				destructive_color: z.string().optional(),
				destructive_foreground_color: z.string().optional(),
			})
			.nullable()
			.optional(),
		phone_number_country_isos: z.array(z.string()).optional(),
		reconnect_phone_number: z.string().nullable().optional(),
		language: z
			.enum(['en', 'es', 'pt', 'hi', 'id', 'ar'])
			.nullable()
			.optional(),
	}),
});
const outputSetupLinkResponse = z.object({ data: outputSetupLink });
const inputSetupLinkUpdateRequest = z.strictObject({
	setup_link: z.strictObject({
		success_redirect_url: z
			.url({ protocol: /^https?$/ })
			.nullable()
			.optional(),
		failure_redirect_url: z
			.url({ protocol: /^https?$/ })
			.nullable()
			.optional(),
		allowed_origins: z.array(z.url({ protocol: /^https?$/ })).optional(),
		provision_phone_number: z.boolean().optional(),
		phone_number_area_code: z.string().nullable().optional(),
		expires_at: z.iso.datetime({ offset: true }).nullable().optional(),
		status: z.enum(['active', 'used', 'expired', 'revoked']).optional(),
		allowed_connection_types: z
			.array(z.enum(['coexistence', 'dedicated']))
			.optional(),
		theme_config: z
			.strictObject({
				primary_color: z.string().optional(),
				primary_foreground_color: z.string().optional(),
				background_color: z.string().optional(),
				text_color: z.string().optional(),
				muted_text_color: z.string().optional(),
				card_color: z.string().optional(),
				muted_color: z.string().optional(),
				border_color: z.string().optional(),
				secondary_color: z.string().optional(),
				secondary_foreground_color: z.string().optional(),
				destructive_color: z.string().optional(),
				destructive_foreground_color: z.string().optional(),
			})
			.nullable()
			.optional(),
		phone_number_country_isos: z.array(z.string()).optional(),
		language: z
			.enum(['en', 'es', 'pt', 'hi', 'id', 'ar'])
			.nullable()
			.optional(),
	}),
});
const outputWhatsappWebhook = z.object({
	id: z.string(),
	url: z.string(),
	kind: z.enum(['kapso', 'meta']).nullish(),
	events: z.array(z.string()),
	active: z.boolean(),
	created_at: z.string(),
	updated_at: z.string(),
	project_id: z.string(),
	phone_number_id: z.string().nullable().optional(),
	buffer_enabled: z.boolean().nullable().optional(),
	buffer_window_seconds: z.int().nullable().optional(),
	max_buffer_size: z.int().nullable().optional(),
	buffer_events: z.array(z.string()).nullish(),
	inactivity_minutes: z.int().nullable().optional(),
	payload_version: z.string().nullable().optional(),
});
const outputWhatsappWebhookListResponse = z.object({
	data: z.array(outputWhatsappWebhook),
	meta: outputPaginationMeta,
});
const outputWhatsappWebhookResponse = z.object({ data: outputWhatsappWebhook });
const inputWhatsappProjectWebhookRequest = z.strictObject({
	whatsapp_webhook: z.strictObject({
		url: z.url({ protocol: /^https?$/ }),
		phone_number_id: z.string().optional(),
		kind: z.enum(['kapso', 'meta']).optional(),
		secret_key: z.string().nullable().optional(),
		active: z.boolean().optional(),
		buffer_enabled: z.boolean().optional(),
		buffer_window_seconds: z.int().nullable().optional(),
		max_buffer_size: z.int().nullable().optional(),
		inactivity_minutes: z.int().nullable().optional(),
		events: z.array(z.string()).optional(),
		buffer_events: z.array(z.string()).optional(),
		headers: z.record(z.string(), z.json()).nullable().optional(),
		payload_version: z.string().nullable().optional(),
	}),
});
const inputWhatsappWebhookUpdateRequest = z.strictObject({
	whatsapp_webhook: z.strictObject({
		url: z.url({ protocol: /^https?$/ }).optional(),
		kind: z.enum(['kapso', 'meta']).optional(),
		secret_key: z.string().nullable().optional(),
		active: z.boolean().optional(),
		buffer_enabled: z.boolean().optional(),
		buffer_window_seconds: z.int().nullable().optional(),
		max_buffer_size: z.int().nullable().optional(),
		inactivity_minutes: z.int().nullable().optional(),
		events: z.array(z.string()).optional(),
		buffer_events: z.array(z.string()).optional(),
		headers: z.record(z.string(), z.json()).nullable().optional(),
		payload_version: z.string().nullable().optional(),
	}),
});
const outputWhatsappPhoneNumber = z.object({
	business_portfolio_id: z.string().nullable().optional(),
	business_verification: z
		.object({
			status: z.string(),
			attempts_left: z.int(),
			checked_at: z.string().nullable(),
			url: z.string(),
		})
		.nullable()
		.optional(),
	id: z.string(),
	internal_id: z.string(),
	phone_number_id: z.string(),
	meta_app_id: z.string().nullable().optional(),
	name: z.string(),
	business_account_id: z.string().nullable().optional(),
	is_coexistence: z.boolean().nullable().optional(),
	inbound_processing_enabled: z.boolean().nullish(),
	calls_enabled: z.boolean().nullish(),
	inbound_call_handler: z.enum(['external', 'hybrid', 'inbox']).nullish(),
	webhook_verified_at: z.string().nullable().optional(),
	created_at: z.string(),
	updated_at: z.string(),
	customer_id: z.string().nullable().optional(),
	display_name: z.string().nullable().optional(),
	display_phone_number: z.string().nullable().optional(),
	display_phone_number_normalized: z.string().nullable().optional(),
	verified_name: z.string().nullable().optional(),
	quality_rating: z.string().nullable().optional(),
	code_verification_status: z.string().nullable().optional(),
	name_status: z.string().nullable().optional(),
	status: z.string().nullable().optional(),
	throughput_tier: z.string().nullable().optional(),
	whatsapp_business_manager_messaging_limit: z
		.union([z.int(), z.string(), z.null()])
		.nullish(),
	is_official_business_account: z.boolean().nullable().optional(),
	is_pin_enabled: z.boolean().nullable().optional(),
});
const outputWhatsappPhoneNumberListResponse = z.object({
	data: z.array(outputWhatsappPhoneNumber),
	meta: outputPaginationMeta,
});
const outputWhatsappPhoneNumberResponse = z.object({
	data: outputWhatsappPhoneNumber,
});
const inputWhatsappPhoneNumberCreateRequest = z.strictObject({
	whatsapp_phone_number: z.strictObject({
		name: z.string().min(1),
		kind: z.enum(['production', 'sandbox']).optional(),
		phone_number_id: z.string(),
		business_account_id: z.string(),
		access_token: z.string(),
		webhook_verify_token: z.string().nullable().optional(),
		webhook_destination_url: z
			.url({ protocol: /^https?$/ })
			.nullable()
			.optional(),
		inbound_processing_enabled: z.boolean().optional(),
		calls_enabled: z.boolean().optional(),
		inbound_call_handler: z.enum(['external', 'hybrid', 'inbox']).optional(),
	}),
});
const inputWhatsappPhoneNumberUpdateRequest = z.strictObject({
	whatsapp_phone_number: z.strictObject({
		name: z.string().min(1).optional(),
		kind: z.enum(['production', 'sandbox']).optional(),
		phone_number_id: z.string().optional(),
		business_account_id: z.string().optional(),
		access_token: z.string().optional(),
		webhook_verify_token: z.string().nullable().optional(),
		webhook_destination_url: z
			.url({ protocol: /^https?$/ })
			.nullable()
			.optional(),
		inbound_processing_enabled: z.boolean().optional(),
		calls_enabled: z.boolean().optional(),
		inbound_call_handler: z.enum(['external', 'hybrid', 'inbox']).optional(),
	}),
});
const outputWhatsappPhoneNumberHealthResponse = z.object({
	status: z.enum(['healthy', 'degraded', 'unhealthy', 'error']),
	timestamp: z.string(),
	retry_after: z.string().nullish(),
	error: z.string().nullable().optional(),
	checks: z
		.record(
			z.string(),
			z.object({
				passed: z.boolean().nullable().optional(),
				overall_status: z.string().nullish(),
				details: z.record(z.string(), z.json()).nullish(),
				error: z.string().nullish(),
			}),
		)
		.nullable()
		.optional(),
});
const inputWhatsappWebhookRequest = z.strictObject({
	whatsapp_webhook: z.strictObject({
		url: z.url({ protocol: /^https?$/ }),
		kind: z.enum(['kapso', 'meta']).optional(),
		secret_key: z.string().min(1),
		active: z.boolean().optional(),
		buffer_enabled: z.boolean().optional(),
		buffer_window_seconds: z.int().nullable().optional(),
		max_buffer_size: z.int().nullable().optional(),
		inactivity_minutes: z.int().nullable().optional(),
		events: z.array(z.string()).optional(),
		buffer_events: z.array(z.string()).optional(),
		headers: z.record(z.string(), z.json()).nullable().optional(),
		payload_version: z.string().nullable().optional(),
	}),
});
const outputWhatsappBroadcastTemplate = z.object({
	id: z.string(),
	meta_template_id: z.string().nullable().optional(),
	name: z.string(),
	language_code: z.string(),
	category: z.string(),
	status: z.string(),
	quality_score: z
		.enum(['GREEN', 'YELLOW', 'RED', 'UNKNOWN'])
		.nullable()
		.optional(),
	components: z.array(z.record(z.string(), z.json())).nullish(),
});
const outputWhatsappBroadcast = z.object({
	id: z.string(),
	name: z.string(),
	status: z.enum([
		'draft',
		'scheduled',
		'copying',
		'sending',
		'stopped',
		'completed',
		'failed',
	]),
	scheduled_at: z.string().nullable().optional(),
	started_at: z.string().nullable().optional(),
	stopped_at: z.string().nullable().optional(),
	stop_reason: z
		.enum(['manual', 'meta_payment_eligibility', 'meta_spam_restriction'])
		.nullable()
		.optional(),
	completed_at: z.string().nullable().optional(),
	created_at: z.string(),
	updated_at: z.string(),
	sent_count: z.int().min(0).nullish(),
	failed_count: z.int().min(0).nullish(),
	delivered_count: z.int().min(0).nullish(),
	read_count: z.int().min(0).nullish(),
	pending_count: z.int().min(0).nullish(),
	suppressed_count: z.int().min(0).nullish(),
	responded_count: z.int().min(0).nullish(),
	response_rate: z.number().nullish(),
	total_recipients: z.int().min(0),
	phone_number_id: z.string().nullable().optional(),
	whatsapp_template: z
		.union([outputWhatsappBroadcastTemplate, z.null()])
		.nullish(),
});
const outputWhatsappBroadcastListResponse = z.object({
	data: z.array(outputWhatsappBroadcast),
	meta: outputPaginationMeta,
});
const outputWhatsappBroadcastResponse = z.object({
	data: outputWhatsappBroadcast,
});
const inputWhatsappBroadcastCreateRequest = z.strictObject({
	whatsapp_broadcast: z.strictObject({
		name: z.string().min(1),
		phone_number_id: z.string(),
		whatsapp_template_id: z.string(),
	}),
});
const inputWhatsappBroadcastUpdateRequest = z.strictObject({
	whatsapp_broadcast: z.strictObject({ status: z.enum(['draft', 'stopped']) }),
});
const outputWhatsappBroadcastRecipient = z.object({
	id: z.string(),
	phone_number: z.string(),
	status: z.enum(['pending', 'sent', 'failed', 'suppressed']),
	sent_at: z.string().nullable().optional(),
	failed_at: z.string().nullable().optional(),
	error_message: z.string().nullable().optional(),
	delivered_at: z.string().nullable().optional(),
	read_at: z.string().nullable().optional(),
	responded_at: z.string().nullable().optional(),
	created_at: z.string(),
	updated_at: z.string(),
	template_components: z.array(z.record(z.string(), z.json())).nullish(),
	error_details: z.record(z.string(), z.json()).nullable().optional(),
});
const outputWhatsappBroadcastRecipientListResponse = z.object({
	data: z.array(outputWhatsappBroadcastRecipient),
	meta: outputPaginationMeta,
});
const outputWhatsappBroadcastRecipientsAddResponse = z.object({
	data: z.object({
		added: z.int().min(0),
		duplicates: z.int().min(0),
		errors: z.array(z.string()),
	}),
});
const inputWhatsappBroadcastRecipientsAddRequest = z.strictObject({
	whatsapp_broadcast: z.strictObject({
		recipients: z
			.array(
				z.strictObject({
					phone_number: z.string().optional(),
					whatsapp_contact_id: z.guid().optional(),
					components: z
						.array(
							z.strictObject({
								type: z.enum(['header', 'body', 'button']),
								sub_type: z.string().optional(),
								index: z.int().optional(),
								parameters: z
									.array(
										z.strictObject({
											type: z.string().optional(),
											parameter_name: z.string().optional(),
											text: z.string().min(1).optional(),
											image: z.record(z.string(), z.json()).optional(),
											video: z.record(z.string(), z.json()).optional(),
											document: z.record(z.string(), z.json()).optional(),
										}),
									)
									.optional(),
							}),
						)
						.optional(),
				}),
			)
			.min(1),
	}),
});
const outputWhatsappBroadcastSendResponse = z.object({
	data: z.object({
		id: z.string(),
		status: z.string(),
		scheduled_at: z.string().nullable().optional(),
		started_at: z.string().nullable().optional(),
		stopped_at: z.string().nullable().optional(),
		stop_reason: z
			.enum(['manual', 'meta_payment_eligibility', 'meta_spam_restriction'])
			.nullable()
			.optional(),
		completed_at: z.string().nullable().optional(),
	}),
});
const outputWhatsappMessage = z.object({
	id: z.string(),
	timestamp: z.string(),
	type: z.enum([
		'text',
		'image',
		'video',
		'audio',
		'document',
		'location',
		'interactive',
		'template',
		'reaction',
		'contacts',
		'sticker',
		'button',
		'order',
	]),
	from: z.string().nullable().optional(),
	from_user_id: z.string().nullable().optional(),
	from_parent_user_id: z.string().nullable().optional(),
	to: z.string().nullable().optional(),
	to_user_id: z.string().nullable().optional(),
	to_parent_user_id: z.string().nullable().optional(),
	username: z.string().nullable().optional(),
	context: z
		.object({
			id: z.string(),
			from: z.string().nullish(),
			referred_product: z.record(z.string(), z.json()).nullish(),
		})
		.nullish(),
	text: z.object({ body: z.string().nullish() }).nullish(),
	image: z
		.object({
			id: z.string(),
			link: z.string().nullish(),
			caption: z.string().nullish(),
		})
		.nullish(),
	video: z
		.object({
			id: z.string(),
			link: z.string().nullish(),
			caption: z.string().nullish(),
		})
		.nullish(),
	audio: z.object({ id: z.string(), link: z.string().nullish() }).nullish(),
	document: z
		.object({
			id: z.string(),
			link: z.string().nullish(),
			filename: z.string().nullish(),
			caption: z.string().nullish(),
		})
		.nullish(),
	location: z
		.object({
			latitude: z.number().nullish(),
			longitude: z.number().nullish(),
			name: z.string().nullish(),
			address: z.string().nullish(),
		})
		.nullish(),
	sticker: z
		.object({
			id: z.string(),
			link: z.string().nullish(),
			mime_type: z.string().nullish(),
			animated: z.boolean().nullish(),
		})
		.nullish(),
	interactive: z.record(z.string(), z.json()).nullish(),
	button: z
		.object({ text: z.string().nullish(), payload: z.string().nullish() })
		.nullish(),
	template: z
		.object({
			name: z.string(),
			language: z.object({ code: z.string().nullish() }).nullish(),
			components: z.array(z.record(z.string(), z.json())).nullish(),
		})
		.nullish(),
	reaction: z
		.object({ emoji: z.string().nullish(), message_id: z.string().nullish() })
		.nullish(),
	contacts: z.array(z.record(z.string(), z.json())).nullish(),
	order: z
		.object({
			catalog_id: z.string().nullish(),
			product_items: z.array(z.record(z.string(), z.json())).nullish(),
			order_text: z.string().nullish(),
		})
		.nullish(),
	kapso: z.object({
		direction: z.enum(['inbound', 'outbound']),
		status: z.enum(['pending', 'sent', 'delivered', 'read', 'failed']),
		processing_status: z.enum(['pending', 'processed', 'blocked']).nullish(),
		origin: z.enum(['cloud_api', 'business_app', 'history_sync']).nullish(),
		phone_number: z.string().nullable().optional(),
		phone_number_id: z.string().nullable().optional(),
		has_media: z.boolean().nullish(),
		whatsapp_conversation_id: z.string(),
		contact_name: z.string().nullable().optional(),
		content: z.string().nullable().optional(),
		statuses: z.array(z.record(z.string(), z.json())).nullish(),
		transcript: z.object({ text: z.string().nullish() }).nullish(),
		media_data: z
			.object({
				url: z.string().nullish(),
				filename: z.string().nullish(),
				content_type: z.string().nullish(),
				byte_size: z.int().nullish(),
			})
			.nullish(),
		media_url: z.string().nullish(),
		message_type_data: z.record(z.string(), z.json()).nullish(),
		flow_response: z.record(z.string(), z.json()).nullish(),
		flow_token: z.string().nullish(),
		flow_name: z.string().nullish(),
		order_text: z.string().nullish(),
	}),
});
const outputPaginationCursor = z.object({
	before: z.string().nullish(),
	after: z.string().nullish(),
});
const outputPaging = z.object({
	cursors: outputPaginationCursor.nullish(),
	next: z.string().nullable().optional(),
	previous: z.string().nullable().optional(),
});
const outputWhatsappMessageListResponse = z.object({
	data: z.array(outputWhatsappMessage),
	paging: outputPaging,
});
const outputWhatsappMessageResponse = z.object({ data: outputWhatsappMessage });
const outputWhatsappConversation = z.object({
	id: z.string(),
	phone_number: z.string().nullable().optional(),
	business_scoped_user_id: z.string().nullable().optional(),
	parent_business_scoped_user_id: z.string().nullable().optional(),
	username: z.string().nullable().optional(),
	status: z.enum(['active', 'ended']),
	last_active_at: z.string().nullish(),
	created_at: z.string(),
	updated_at: z.string(),
	metadata: z.record(z.string(), z.json()).nullish(),
	phone_number_id: z.string().nullable().optional(),
	kapso: z
		.object({
			contact_name: z.string().nullable().optional(),
			messages_count: z.int().min(0).nullish(),
			last_message_id: z.string().nullable().optional(),
			last_message_type: z.string().nullable().optional(),
			last_message_timestamp: z.string().nullish(),
			last_message_text: z.string().nullable().optional(),
			last_inbound_at: z.string().nullish(),
			last_outbound_at: z.string().nullish(),
		})
		.nullable()
		.optional(),
});
const outputWhatsappConversationListResponse = z.object({
	data: z.array(outputWhatsappConversation),
	paging: outputPaging,
});
const outputWhatsappConversationResponse = z.object({
	data: outputWhatsappConversation,
});
const inputWhatsappConversationUpdateRequest = z.strictObject({
	whatsapp_conversation: z.strictObject({
		status: z.enum(['active', 'ended']),
	}),
});
const outputConversationAssignment = z.object({
	id: z.string(),
	user_id: z.string(),
	created_by_user_id: z.string().nullable().optional(),
	notes: z.string().nullable().optional(),
	active: z.boolean(),
	created_at: z.string(),
});
const outputConversationAssignmentListResponse = z.object({
	data: z.array(outputConversationAssignment),
	meta: outputPaginationMeta,
});
const outputConversationAssignmentResponse = z.object({
	data: outputConversationAssignment,
});
const inputConversationAssignmentCreateRequest = z.strictObject({
	assignment: z.strictObject({
		user_id: z.guid(),
		notes: z.string().optional(),
	}),
});
const inputConversationAssignmentUpdateRequest = z.strictObject({
	assignment: z.strictObject({
		user_id: z.guid().optional(),
		notes: z.string().optional(),
		active: z.boolean().optional(),
	}),
});
const outputWhatsappDisplayNameRequest = z.object({
	id: z.string(),
	phone_number_id: z.string().nullable().optional(),
	requested_display_name: z.string(),
	previous_display_name: z.string().nullable().optional(),
	status: z.enum([
		'submitted',
		'pending_review',
		'approved',
		'available_without_review',
		'deferred',
		'declined',
		'expired',
		'no_review',
		'failed',
		'applied',
		'cancelled',
	]),
	submitted_at: z.string(),
	reviewed_at: z.string().nullable().optional(),
	applied_at: z.string().nullable().optional(),
	meta_error_code: z.int().nullable().optional(),
	meta_error_subcode: z.int().nullable().optional(),
	meta_error_type: z.string().nullable().optional(),
	meta_error_message: z.string().nullable().optional(),
});
const outputWhatsappDisplayNameRequestListResponse = z.object({
	data: z.array(outputWhatsappDisplayNameRequest),
	meta: outputPaginationMeta,
});
const outputWhatsappDisplayNameRequestResponse = z.object({
	data: outputWhatsappDisplayNameRequest,
});
const inputWhatsappDisplayNameRequestCreate = z.strictObject({
	display_name_request: z.strictObject({ new_display_name: z.string() }),
});
const outputWhatsappContact = z.object({
	id: z.string(),
	wa_id: z.string().nullable().optional(),
	business_scoped_user_id: z.string().nullable().optional(),
	parent_business_scoped_user_id: z.string().nullable().optional(),
	username: z.string().nullable().optional(),
	profile_name: z.string().nullish(),
	display_name: z.string().nullable().optional(),
	customer_id: z.string().nullable().optional(),
	metadata: z.record(z.string(), z.json()).nullable().optional(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const outputWhatsappContactListResponse = z.object({
	data: z.array(outputWhatsappContact),
	meta: outputPaginationMeta.nullish(),
	paging: outputPaging.nullish(),
});
const outputWhatsappContactResponse = z.object({ data: outputWhatsappContact });
const outputWhatsappContactMarketingPreference = z.object({
	id: z.string(),
	phone_number_id: z.string().nullish(),
	status: z.enum(['stopped', 'resumed']).nullish(),
	detail: z.string().nullable().optional(),
	source: z
		.enum(['meta_webhook', 'meta_delivery_error', 'meta_synchronous_error'])
		.nullish(),
	marketing_allowed: z.boolean().nullish(),
	config_display_name: z.string().nullable().optional(),
	last_event_at: z.string().nullish(),
	whatsapp_contact_id: z.string().nullish(),
	internal_id: z.string().nullish(),
	whatsapp_config_id: z.string().nullish(),
	whatsapp_config_internal_id: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const outputWhatsappContactMarketingPreferenceListResponse = z.object({
	data: z.array(outputWhatsappContactMarketingPreference),
});
const outputWhatsappContactMarketingPreferenceResponse = z.object({
	data: outputWhatsappContactMarketingPreference,
});
const outputUser = z.object({
	id: z.int(),
	user_id: z.string(),
	email: z.string(),
	name: z.string(),
	role: z.enum(['owner', 'member']),
});
const outputUsersResponse = z.object({
	data: z.array(outputUser),
	meta: outputPaginationMeta,
});
const outputWebhookDelivery = z.object({
	id: z.string(),
	event: z.string(),
	status: z.enum(['pending', 'delivered', 'failed']),
	response_status: z.int().nullable().optional(),
	delivered_at: z.string().nullable().optional(),
	failed_at: z.string().nullable().optional(),
	last_attempt_at: z.string().nullable().optional(),
	attempt_count: z.int(),
	created_at: z.string(),
	webhook_id: z.string().nullable().optional(),
	webhook_url: z.string().nullable().optional(),
	whatsapp_config_id: z.string().nullable().optional(),
	phone_number_id: z.string().nullable().optional(),
	conversation_phone_number: z.string().nullable().optional(),
});
const outputWebhookDeliveryListResponse = z.object({
	data: z.array(outputWebhookDelivery),
	paging: outputPaging,
});
const outputProjectEventDefinition = z.object({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	property_schema: z.record(
		z.string(),
		z.object({ type: z.enum(['string', 'number', 'boolean']) }),
	),
	last_seen_at: z.string().nullable().optional(),
	created_at: z.string(),
	updated_at: z.string(),
	archived_at: z.string().nullable(),
});
const outputProjectEventDefinitionListResponse = z.object({
	data: z.array(outputProjectEventDefinition),
});
const outputProjectEventDefinitionResponse = z.object({
	data: outputProjectEventDefinition,
});
const inputProjectEventDefinitionCreateRequest = z.strictObject({
	name: z.string().min(1).max(128),
	description: z.string().nullable().optional(),
	property_schema: z
		.record(
			z.string(),
			z.strictObject({ type: z.enum(['string', 'number', 'boolean']) }),
		)
		.optional(),
});
const inputProjectEventDefinitionUpdateRequest = z
	.strictObject({
		name: z.string().min(1).max(128).optional(),
		description: z.string().nullable().optional(),
		property_schema: z
			.record(
				z.string(),
				z.strictObject({ type: z.enum(['string', 'number', 'boolean']) }),
			)
			.optional(),
		archived: z.boolean().optional(),
	})
	.refine(
		(v) => Object.values(v).some((value) => value !== undefined),
		'Provide at least one field',
	);
const outputProjectEvent = z.object({
	id: z.string(),
	name: z.string(),
	occurred_at: z.string(),
	conversation_id: z.string().nullable(),
	properties: z.record(
		z.string(),
		z.union([z.string(), z.number(), z.boolean(), z.null()]),
	),
});
const outputProjectEventListResponse = z.object({
	data: z.array(outputProjectEvent),
	meta: outputPaginationMeta.nullish(),
	paging: outputPaging.nullish(),
});
const outputProjectEventResponse = z.object({ data: outputProjectEvent });
const inputProjectEventCreateRequest = z.strictObject({
	name: z.string().min(1).max(128),
	occurred_at: z.iso.datetime({ offset: true }).optional(),
	conversation_id: z.guid().optional(),
	properties: z
		.record(
			z.string(),
			z.union([z.string(), z.number(), z.boolean(), z.null()]),
		)
		.optional(),
});
const outputWhatsappFlow = z.object({
	id: z.string(),
	meta_flow_id: z.string(),
	name: z.string(),
	status: z.enum(['draft', 'published']),
	json_version: z.string().nullable().optional(),
	data_api_version: z.string().nullable().optional(),
	business_account_id: z.string().nullable().optional(),
	preview_url: z.string().nullable().optional(),
	published_at: z.string().nullable().optional(),
	last_synced_at: z.string().nullable().optional(),
	created_at: z.string(),
	updated_at: z.string(),
	data_endpoint_function_id: z.string().nullable().optional(),
	phone_number_id: z.string().nullable().optional(),
	data_endpoint_url: z.string().nullable().optional(),
	has_data_endpoint: z.boolean().nullish(),
	flows_encryption_configured: z.boolean().nullish(),
});
const outputWhatsappFlowListResponse = z.object({
	data: z.array(outputWhatsappFlow),
	meta: outputPaginationMeta,
});
const outputWhatsappFlowResponse = z.object({ data: outputWhatsappFlow });
const inputWhatsappFlowCreateRequest = z.strictObject({
	phone_number_id: z.string(),
	name: z.string().min(1).optional(),
	flow_json: z.record(z.string(), z.json()).optional(),
	publish: z.boolean().optional(),
});
const outputWhatsappFlowVersion = z.object({
	id: z.string(),
	version_label: z.string(),
	status: z.enum(['draft', 'published']),
	flow_json_sha: z.string().nullable().optional(),
	published_at: z.string().nullable().optional(),
	validation_errors: z
		.array(z.record(z.string(), z.json()))
		.nullable()
		.optional(),
	created_at: z.string(),
	updated_at: z.string(),
});
const outputWhatsappFlowVersionListResponse = z.object({
	data: z.array(outputWhatsappFlowVersion),
	meta: outputPaginationMeta,
});
const outputWhatsappFlowVersionDetail = z.object({
	id: z.string(),
	version_label: z.string(),
	status: z.enum(['draft', 'published']),
	flow_json_sha: z.string().nullable().optional(),
	published_at: z.string().nullable().optional(),
	validation_errors: z
		.array(z.record(z.string(), z.json()))
		.nullable()
		.optional(),
	created_at: z.string(),
	updated_at: z.string(),
	flow_json: z.record(z.string(), z.json()).nullish(),
});
const outputWhatsappFlowVersionDetailResponse = z.object({
	data: outputWhatsappFlowVersionDetail,
});
const inputWhatsappFlowVersionCreateRequest = z.strictObject({
	flow_json: z.record(z.string(), z.json()),
	phone_number_id: z.string().optional(),
});
const metaoutputSendMessageResponse = z.object({
	messaging_product: z.enum(['whatsapp']),
	contacts: z.array(
		z.object({
			input: z.string().nullish(),
			wa_id: z.string().nullable().optional(),
			user_id: z.string().nullable().optional(),
		}),
	),
	messages: z
		.array(
			z.object({
				id: z.string().min(1),
				message_status: z
					.enum(['accepted', 'held_for_quality_assessment'])
					.nullish(),
			}),
		)
		.min(1),
});
const metainputMessageType = z.enum([
	'text',
	'image',
	'video',
	'audio',
	'document',
	'sticker',
	'location',
	'contacts',
	'interactive',
	'template',
	'reaction',
]);
const metainputTextMessage = z.strictObject({
	body: z.string().min(1),
	preview_url: z.boolean().optional(),
});
const metainputMediaMessage = z.strictObject({
	id: z.string().min(1).optional(),
	link: z.url({ protocol: /^https?$/ }).optional(),
	caption: z.string().max(1024).optional(),
	filename: z.string().optional(),
});
const metainputAudioMessage = z.strictObject({
	id: z.string().min(1).optional(),
	link: z.url({ protocol: /^https?$/ }).optional(),
	voice: z.boolean().optional(),
});
const metainputLocationMessage = z.strictObject({
	latitude: z.union([z.number(), z.string()]),
	longitude: z.union([z.number(), z.string()]),
	name: z.string().min(1).optional(),
	address: z.string().optional(),
});
const metainputContactCard = z.strictObject({
	addresses: z
		.array(
			z.strictObject({
				street: z.string().optional(),
				city: z.string().optional(),
				state: z.string().optional(),
				zip: z.string().optional(),
				country: z.string().optional(),
				country_code: z.string().optional(),
				type: z.string().optional(),
			}),
		)
		.optional(),
	birthday: z.iso.date().optional(),
	emails: z
		.array(
			z.strictObject({
				email: z.email().optional(),
				type: z.string().optional(),
			}),
		)
		.optional(),
	name: z.strictObject({
		formatted_name: z.string().max(200),
		first_name: z.string().optional(),
		last_name: z.string().optional(),
		middle_name: z.string().optional(),
		suffix: z.string().optional(),
		prefix: z.string().optional(),
	}),
	org: z
		.strictObject({
			company: z.string().optional(),
			department: z.string().optional(),
			title: z.string().optional(),
		})
		.optional(),
	phones: z
		.array(
			z.strictObject({
				phone: z.string().optional(),
				type: z.string().optional(),
				wa_id: z.string().optional(),
			}),
		)
		.optional(),
	urls: z
		.array(
			z.strictObject({
				url: z.url({ protocol: /^https?$/ }).optional(),
				type: z.string().optional(),
			}),
		)
		.optional(),
});
const metainputInteractiveMessage = z.strictObject({
	type: z.enum([
		'button',
		'list',
		'flow',
		'cta_url',
		'carousel',
		'location_request_message',
		'request_contact_info',
		'address_message',
		'order_details',
		'order_status',
		'product',
		'product_list',
		'call_permission_request',
		'catalog_message',
		'voice_call',
	]),
	body: z.strictObject({ text: z.string().min(1).max(1024) }).optional(),
	header: z
		.strictObject({
			type: z.enum(['text', 'image', 'video', 'document']).optional(),
			text: z.string().min(1).max(60).optional(),
			image: metainputMediaMessage.optional(),
			video: metainputMediaMessage.optional(),
			document: metainputMediaMessage.optional(),
		})
		.optional(),
	footer: z
		.strictObject({ text: z.string().min(1).max(60).optional() })
		.optional(),
	action: z.strictObject({
		buttons: z
			.array(
				z.strictObject({
					type: z.enum(['reply']),
					reply: z.strictObject({
						id: z.string().min(1).max(256),
						title: z.string().max(20),
					}),
				}),
			)
			.max(3)
			.optional(),
		button: z.string().max(20).optional(),
		sections: z
			.array(
				z.strictObject({
					title: z.string().max(24).optional(),
					rows: z
						.array(
							z.strictObject({
								id: z.string().min(1).max(200),
								title: z.string().max(24),
								description: z.string().max(72).optional(),
							}),
						)
						.optional(),
					product_items: z
						.array(z.strictObject({ product_retailer_id: z.string() }))
						.optional(),
				}),
			)
			.max(10)
			.optional(),
		cards: z
			.array(
				z.strictObject({
					card_index: z.int().min(0),
					type: z.string().optional(),
					header: z.strictObject({
						type: z.enum(['image', 'video']),
						image: metainputMediaMessage.optional(),
						video: metainputMediaMessage.optional(),
					}),
					body: z
						.strictObject({ text: z.string().min(1).max(160).optional() })
						.optional(),
					action: z.strictObject({
						name: z.enum(['cta_url']).optional(),
						parameters: z
							.strictObject({
								display_text: z.string().max(20).optional(),
								url: z.url({ protocol: /^https?$/ }).optional(),
							})
							.optional(),
						buttons: z
							.array(
								z.strictObject({
									type: z.enum(['quick_reply']),
									quick_reply: z.strictObject({
										id: z.string().min(1).max(256),
										title: z.string().max(20),
									}),
								}),
							)
							.optional(),
					}),
				}),
			)
			.min(2)
			.max(10)
			.optional(),
		name: z
			.enum([
				'cta_url',
				'send_location',
				'request_contact_info',
				'address_message',
				'flow',
				'call_permission_request',
				'catalog_message',
				'voice_call',
				'review_and_pay',
				'review_order',
			])
			.optional(),
		parameters: z
			.strictObject({
				display_text: z.string().max(20).optional(),
				ttl_minutes: z.int().min(1).max(43200).optional(),
				payload: z.string().max(512).optional(),
				url: z.url({ protocol: /^https?$/ }).optional(),
				country: z.string().optional(),
				values: z
					.strictObject({
						name: z.string().min(1).optional(),
						phone_number: z.string().optional(),
						in_pin_code: z.string().max(6).optional(),
						house_number: z.string().optional(),
						floor_number: z.string().optional(),
						tower_number: z.string().optional(),
						building_name: z.string().optional(),
						address: z.string().optional(),
						landmark_area: z.string().optional(),
						city: z.string().optional(),
						state: z.string().optional(),
					})
					.optional(),
				saved_addresses: z
					.array(
						z.strictObject({
							id: z.string().min(1),
							value: z.record(z.string(), z.json()),
						}),
					)
					.optional(),
				validation_errors: z.record(z.string(), z.string()).optional(),
				flow_message_version: z.string().optional(),
				flow_id: z.string().optional(),
				flow_name: z.string().optional(),
				flow_cta: z.string().max(30).optional(),
				mode: z.enum(['draft', 'published']).optional(),
				flow_token: z.string().optional(),
				flow_action: z.enum(['navigate', 'data_exchange']).optional(),
				flow_action_payload: z
					.strictObject({
						screen: z.string().optional(),
						data: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
				catalog_id: z.string().optional(),
				product_retailer_id: z.string().optional(),
				sections: z
					.array(
						z.strictObject({
							title: z.string().max(24),
							product_items: z.array(
								z.strictObject({ product_retailer_id: z.string() }),
							),
						}),
					)
					.optional(),
				thumbnail_product_retailer_id: z.string().optional(),
				reference_id: z.string().optional(),
				type: z.string().optional(),
				payment_type: z.string().optional(),
				currency: z.string().optional(),
				order: z.record(z.string(), z.json()).optional(),
				payment: z.record(z.string(), z.json()).optional(),
				total_amount: z.record(z.string(), z.json()).optional(),
				payment_settings: z.array(z.record(z.string(), z.json())).optional(),
			})
			.optional(),
		catalog_id: z.string().optional(),
		product_retailer_id: z.string().optional(),
	}),
});
const metainputTemplateMessage = z.strictObject({
	name: z.string().min(1),
	language: z.strictObject({ code: z.string() }),
	components: z.array(z.record(z.string(), z.json())).optional(),
});
const metainputReactionMessage = z.strictObject({
	message_id: z.string(),
	emoji: z.string(),
});
const metainputWhatsappMessage = z
	.strictObject({
		messaging_product: z.enum(['whatsapp']),
		recipient_type: z.enum(['individual', 'group']).optional(),
		biz_opaque_callback_data: z.string().max(512).optional(),
		messaging_account_id: z.string().optional(),
		paid_messaging_account_id: z.string().optional(),
		to: z.string().optional(),
		recipient: z.string().optional(),
		type: metainputMessageType,
		context: z.strictObject({ message_id: z.string().optional() }).optional(),
		text: metainputTextMessage.optional(),
		image: metainputMediaMessage.optional(),
		video: metainputMediaMessage.optional(),
		audio: metainputAudioMessage.optional(),
		document: metainputMediaMessage.optional(),
		sticker: metainputMediaMessage.optional(),
		location: metainputLocationMessage.optional(),
		contacts: z.array(metainputContactCard).optional(),
		interactive: metainputInteractiveMessage.optional(),
		template: metainputTemplateMessage.optional(),
		reaction: metainputReactionMessage.optional(),
	})
	.refine(
		(v) => Boolean(v.to || v.recipient),
		'Provide a phone number or recipient ID',
	);
const metainputMarkReadRequest = z.strictObject({
	messaging_product: z.enum(['whatsapp']),
	status: z.enum(['read']),
	message_id: z.string(),
	typing_indicator: z
		.strictObject({ type: z.enum(['text']).optional() })
		.optional(),
});
const metainputMarketingMessage = z
	.strictObject({
		messaging_product: z.enum(['whatsapp']),
		recipient_type: z.enum(['individual']).optional(),
		biz_opaque_callback_data: z.string().max(512).optional(),
		to: z.string().optional(),
		recipient: z.string().optional(),
		type: z.enum(['template']),
		template: metainputTemplateMessage,
	})
	.refine(
		(v) => Boolean(v.to || v.recipient),
		'Provide a phone number or recipient ID',
	);
const metaoutputWhatsappCall = z.object({
	id: z.string(),
	call_id: z.string().nullish(),
	direction: z.string().nullable().optional(),
	status: z.string().nullable().optional(),
	duration_seconds: z.int().nullable().optional(),
	started_at: z.string().nullable().optional(),
	ended_at: z.string().nullable().optional(),
	session_started_at: z.string().nullable().optional(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	user_wa_id: z.string().nullable().optional(),
	business_scoped_user_id: z.string().nullable().optional(),
	parent_business_scoped_user_id: z.string().nullable().optional(),
	username: z.string().nullable().optional(),
	whatsapp_contact_id: z.string().nullable().optional(),
	whatsapp_conversation_id: z.string().nullable().optional(),
	project_id: z.string(),
	whatsapp_config_id: z.string(),
	config_display_name: z.string().nullable().optional(),
	config_display_phone_number: z.string().nullable().optional(),
	phone_number_id: z.string(),
	whatsapp_contact: z
		.object({
			id: z.string(),
			wa_id: z.string().nullish(),
			profile_name: z.string().nullish(),
			display_name: z.string().nullish(),
		})
		.nullable()
		.optional(),
	whatsapp_conversation: z
		.object({
			id: z.string(),
			phone_number: z.string().nullish(),
			status: z.string().nullish(),
			last_active_at: z.string().nullish(),
		})
		.nullable()
		.optional(),
});
const metaoutputPaginationCursor = z.object({
	before: z.string().nullish(),
	after: z.string().nullish(),
});
const metaoutputPaging = z.object({
	cursors: metaoutputPaginationCursor.nullish(),
});
const announcement = z.strictObject({
	purpose: z.string().trim().min(1).max(250),
	announcement_language: z.string().trim().min(1),
});
const metainputCallCaptureOption = z.discriminatedUnion('status', [
	announcement.extend({ status: z.literal('ENABLED') }),
	announcement.partial().extend({ status: z.literal('DISABLED') }),
]);
const metaoutputBusinessProfileUpdateResponse = z.object({
	success: z.boolean(),
});
const metainputBusinessVertical = z.enum([
	'ALCOHOL',
	'APPAREL',
	'AUTO',
	'BEAUTY',
	'EDU',
	'ENTERTAIN',
	'EVENT_PLAN',
	'FINANCE',
	'GOVT',
	'GROCERY',
	'HEALTH',
	'HOTEL',
	'NONPROFIT',
	'ONLINE_GAMBLING',
	'OTC_DRUGS',
	'OTHER',
	'PHYSICAL_GAMBLING',
	'PROF_SERVICES',
	'RESTAURANT',
	'RETAIL',
	'TRAVEL',
]);
const metainputBusinessProfileUpdate = z.strictObject({
	messaging_product: z.enum(['whatsapp']),
	about: z.string().min(1).max(139).optional(),
	address: z.string().max(256).optional(),
	description: z.string().max(512).optional(),
	email: z.email().max(128).optional(),
	profile_picture_handle: z.string().optional(),
	vertical: metainputBusinessVertical.optional(),
	websites: z
		.array(z.url({ protocol: /^https?$/ }).max(256))
		.max(2)
		.optional(),
});
const operations = {
	'customers.list': operation(
		'customers.list',
		'GET',
		'/platform/v1/customers',
		z.strictObject({
			name_contains: z.string().optional(),
			external_customer_id: z.string().optional(),
			created_after: z.iso.datetime({ offset: true }).optional(),
			created_before: z.iso.datetime({ offset: true }).optional(),
			per_page: z.int().min(1).optional(),
			page: z.int().min(1).optional(),
		}),
		outputCustomerListResponse,
		'List customers.',
		'read',
	),
	'customers.create': operation(
		'customers.create',
		'POST',
		'/platform/v1/customers',
		z.strictObject({ body: inputCustomerCreateRequest }),
		outputCustomerResponse,
		'Create customer.',
		'write',
	),
	'customers.get': operation(
		'customers.get',
		'GET',
		'/platform/v1/customers/{customer_id}',
		z.strictObject({
			customer_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputCustomerResponse,
		'Get customer.',
		'read',
	),
	'customers.update': operation(
		'customers.update',
		'PATCH',
		'/platform/v1/customers/{customer_id}',
		z.strictObject({
			customer_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputCustomerUpdateRequest,
		}),
		outputCustomerResponse,
		'Update customer.',
		'write',
	),
	'customers.delete': operation(
		'customers.delete',
		'DELETE',
		'/platform/v1/customers/{customer_id}',
		z.strictObject({
			customer_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete customer.',
		'destructive',
	),
	'setup.listCustomerSetupAttempts': operation(
		'setup.listCustomerSetupAttempts',
		'GET',
		'/platform/v1/customers/{customer_id}/setup_attempts',
		z.strictObject({
			customer_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			setup_link_id: z.guid().optional(),
			limit: z.int().min(1).max(100).optional(),
			after: z.string().optional(),
			before: z.string().optional(),
		}),
		outputSetupAttemptListResponse,
		'List setup attempts.',
		'read',
	),
	'setup.listCustomerSetupLinks': operation(
		'setup.listCustomerSetupLinks',
		'GET',
		'/platform/v1/customers/{customer_id}/setup_links',
		z.strictObject({
			customer_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			status: z.enum(['active', 'used', 'expired', 'revoked']).optional(),
			created_after: z.iso.datetime({ offset: true }).optional(),
			created_before: z.iso.datetime({ offset: true }).optional(),
			per_page: z.int().min(1).optional(),
			page: z.int().min(1).optional(),
		}),
		outputSetupLinkListResponse,
		'List setup links.',
		'read',
	),
	'setup.createCustomerSetupLink': operation(
		'setup.createCustomerSetupLink',
		'POST',
		'/platform/v1/customers/{customer_id}/setup_links',
		z.strictObject({
			customer_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputSetupLinkCreateRequest,
		}),
		outputSetupLinkCreateResponse,
		'Create setup link.',
		'destructive',
	),
	'setup.updateCustomerSetupLink': operation(
		'setup.updateCustomerSetupLink',
		'PATCH',
		'/platform/v1/customers/{customer_id}/setup_links/{setup_link_id}',
		z.strictObject({
			customer_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			setup_link_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputSetupLinkUpdateRequest,
		}),
		outputSetupLinkResponse,
		'Update setup link.',
		'destructive',
	),
	'webhooks.listProjectWebhooks': operation(
		'webhooks.listProjectWebhooks',
		'GET',
		'/platform/v1/whatsapp/webhooks',
		z.strictObject({
			kind: z.enum(['kapso', 'meta']).optional(),
			page: z.int().min(1).optional(),
			per_page: z.int().min(1).optional(),
		}),
		outputWhatsappWebhookListResponse,
		'List project webhooks.',
		'read',
	),
	'webhooks.createProjectWebhook': operation(
		'webhooks.createProjectWebhook',
		'POST',
		'/platform/v1/whatsapp/webhooks',
		z.strictObject({ body: inputWhatsappProjectWebhookRequest }),
		outputWhatsappWebhookResponse,
		'Create project webhook.',
		'destructive',
	),
	'webhooks.getProjectWebhook': operation(
		'webhooks.getProjectWebhook',
		'GET',
		'/platform/v1/whatsapp/webhooks/{webhook_id}',
		z.strictObject({
			webhook_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputWhatsappWebhookResponse,
		'Get project webhook.',
		'read',
	),
	'webhooks.updateProjectWebhook': operation(
		'webhooks.updateProjectWebhook',
		'PATCH',
		'/platform/v1/whatsapp/webhooks/{webhook_id}',
		z.strictObject({
			webhook_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputWhatsappWebhookUpdateRequest,
		}),
		outputWhatsappWebhookResponse,
		'Update project webhook.',
		'destructive',
	),
	'webhooks.deleteProjectWebhook': operation(
		'webhooks.deleteProjectWebhook',
		'DELETE',
		'/platform/v1/whatsapp/webhooks/{webhook_id}',
		z.strictObject({
			webhook_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete project webhook.',
		'destructive',
	),
	'webhooks.testProjectWebhook': operation(
		'webhooks.testProjectWebhook',
		'POST',
		'/platform/v1/whatsapp/webhooks/{webhook_id}/test',
		z.strictObject({
			webhook_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z.strictObject({ event_type: z.string().optional() }),
		}),
		z.object({ data: z.object({ success: z.boolean() }) }),
		'Test project webhook.',
		'destructive',
	),
	'phoneNumbers.list': operation(
		'phoneNumbers.list',
		'GET',
		'/platform/v1/whatsapp/phone_numbers',
		z.strictObject({
			phone_number_id: z.string().optional(),
			business_account_id: z.string().optional(),
			customer_id: z.guid().optional(),
			messaging_enabled: z.boolean().optional(),
			name_contains: z.string().optional(),
			created_after: z.iso.datetime({ offset: true }).optional(),
			created_before: z.iso.datetime({ offset: true }).optional(),
			per_page: z.int().min(1).optional(),
			page: z.int().min(1).optional(),
		}),
		outputWhatsappPhoneNumberListResponse,
		'List phone numbers.',
		'read',
	),
	'phoneNumbers.createCustomerPhoneNumber': operation(
		'phoneNumbers.createCustomerPhoneNumber',
		'POST',
		'/platform/v1/customers/{customer_id}/whatsapp/phone_numbers',
		z.strictObject({
			customer_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputWhatsappPhoneNumberCreateRequest,
		}),
		outputWhatsappPhoneNumberResponse,
		'Connect phone number.',
		'write',
	),
	'phoneNumbers.get': operation(
		'phoneNumbers.get',
		'GET',
		'/platform/v1/whatsapp/phone_numbers/{phone_number_id}',
		z.strictObject({
			phone_number_id: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputWhatsappPhoneNumberResponse,
		'Get phone number.',
		'read',
	),
	'phoneNumbers.update': operation(
		'phoneNumbers.update',
		'PATCH',
		'/platform/v1/whatsapp/phone_numbers/{phone_number_id}',
		z.strictObject({
			phone_number_id: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputWhatsappPhoneNumberUpdateRequest,
		}),
		outputWhatsappPhoneNumberResponse,
		'Update phone number.',
		'write',
	),
	'phoneNumbers.delete': operation(
		'phoneNumbers.delete',
		'DELETE',
		'/platform/v1/whatsapp/phone_numbers/{phone_number_id}',
		z.strictObject({
			phone_number_id: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete phone number.',
		'destructive',
	),
	'phoneNumbers.getPhoneNumberHealth': operation(
		'phoneNumbers.getPhoneNumberHealth',
		'GET',
		'/platform/v1/whatsapp/phone_numbers/{phone_number_id}/health',
		z.strictObject({
			phone_number_id: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputWhatsappPhoneNumberHealthResponse,
		'Check phone health.',
		'read',
	),
	'webhooks.listPhoneNumberWebhooks': operation(
		'webhooks.listPhoneNumberWebhooks',
		'GET',
		'/platform/v1/whatsapp/phone_numbers/{phone_number_id}/webhooks',
		z.strictObject({
			phone_number_id: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			url_contains: z.string().optional(),
			kind: z.enum(['kapso', 'meta']).optional(),
			active: z.boolean().optional(),
			created_after: z.iso.datetime({ offset: true }).optional(),
			created_before: z.iso.datetime({ offset: true }).optional(),
			per_page: z.int().min(1).optional(),
			page: z.int().min(1).optional(),
		}),
		outputWhatsappWebhookListResponse,
		'List webhooks.',
		'read',
	),
	'webhooks.createPhoneNumberWebhook': operation(
		'webhooks.createPhoneNumberWebhook',
		'POST',
		'/platform/v1/whatsapp/phone_numbers/{phone_number_id}/webhooks',
		z.strictObject({
			phone_number_id: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputWhatsappWebhookRequest,
		}),
		outputWhatsappWebhookResponse,
		'Create webhook.',
		'destructive',
	),
	'webhooks.getPhoneNumberWebhook': operation(
		'webhooks.getPhoneNumberWebhook',
		'GET',
		'/platform/v1/whatsapp/phone_numbers/{phone_number_id}/webhooks/{webhook_id}',
		z.strictObject({
			phone_number_id: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			webhook_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputWhatsappWebhookResponse,
		'Get webhook.',
		'read',
	),
	'webhooks.updatePhoneNumberWebhook': operation(
		'webhooks.updatePhoneNumberWebhook',
		'PATCH',
		'/platform/v1/whatsapp/phone_numbers/{phone_number_id}/webhooks/{webhook_id}',
		z.strictObject({
			phone_number_id: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			webhook_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputWhatsappWebhookUpdateRequest,
		}),
		outputWhatsappWebhookResponse,
		'Update webhook.',
		'destructive',
	),
	'webhooks.deletePhoneNumberWebhook': operation(
		'webhooks.deletePhoneNumberWebhook',
		'DELETE',
		'/platform/v1/whatsapp/phone_numbers/{phone_number_id}/webhooks/{webhook_id}',
		z.strictObject({
			phone_number_id: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			webhook_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete webhook.',
		'destructive',
	),
	'broadcasts.list': operation(
		'broadcasts.list',
		'GET',
		'/platform/v1/whatsapp/broadcasts',
		z.strictObject({
			phone_number_id: z.string().optional(),
			status: z
				.enum([
					'draft',
					'scheduled',
					'copying',
					'sending',
					'stopped',
					'completed',
					'failed',
				])
				.optional(),
			created_after: z.iso.datetime({ offset: true }).optional(),
			created_before: z.iso.datetime({ offset: true }).optional(),
			per_page: z.int().min(1).optional(),
			page: z.int().min(1).optional(),
		}),
		outputWhatsappBroadcastListResponse,
		'List broadcasts.',
		'read',
	),
	'broadcasts.create': operation(
		'broadcasts.create',
		'POST',
		'/platform/v1/whatsapp/broadcasts',
		z.strictObject({ body: inputWhatsappBroadcastCreateRequest }),
		outputWhatsappBroadcastResponse,
		'Create broadcast.',
		'destructive',
	),
	'broadcasts.get': operation(
		'broadcasts.get',
		'GET',
		'/platform/v1/whatsapp/broadcasts/{broadcast_id}',
		z.strictObject({
			broadcast_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputWhatsappBroadcastResponse,
		'Get broadcast.',
		'read',
	),
	'broadcasts.updateBroadcastStatus': operation(
		'broadcasts.updateBroadcastStatus',
		'PATCH',
		'/platform/v1/whatsapp/broadcasts/{broadcast_id}',
		z.strictObject({
			broadcast_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputWhatsappBroadcastUpdateRequest,
		}),
		outputWhatsappBroadcastResponse,
		'Update broadcast status.',
		'destructive',
	),
	'broadcasts.listBroadcastRecipients': operation(
		'broadcasts.listBroadcastRecipients',
		'GET',
		'/platform/v1/whatsapp/broadcasts/{broadcast_id}/recipients',
		z.strictObject({
			broadcast_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			per_page: z.int().min(1).optional(),
			page: z.int().min(1).optional(),
		}),
		outputWhatsappBroadcastRecipientListResponse,
		'List recipients.',
		'read',
	),
	'broadcasts.addBroadcastRecipients': operation(
		'broadcasts.addBroadcastRecipients',
		'POST',
		'/platform/v1/whatsapp/broadcasts/{broadcast_id}/recipients',
		z.strictObject({
			broadcast_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputWhatsappBroadcastRecipientsAddRequest,
		}),
		outputWhatsappBroadcastRecipientsAddResponse,
		'Add recipients.',
		'destructive',
	),
	'broadcasts.clearBroadcastRecipients': operation(
		'broadcasts.clearBroadcastRecipients',
		'DELETE',
		'/platform/v1/whatsapp/broadcasts/{broadcast_id}/recipients',
		z.strictObject({
			broadcast_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputWhatsappBroadcastResponse,
		'Clear recipients.',
		'destructive',
	),
	'broadcasts.send': operation(
		'broadcasts.send',
		'POST',
		'/platform/v1/whatsapp/broadcasts/{broadcast_id}/send',
		z.strictObject({
			broadcast_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputWhatsappBroadcastSendResponse,
		'Send broadcast.',
		'destructive',
	),
	'broadcasts.schedule': operation(
		'broadcasts.schedule',
		'POST',
		'/platform/v1/whatsapp/broadcasts/{broadcast_id}/schedule',
		z.strictObject({
			broadcast_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z.strictObject({ scheduled_at: z.iso.datetime({ offset: true }) }),
		}),
		outputWhatsappBroadcastSendResponse,
		'Schedule broadcast.',
		'destructive',
	),
	'broadcasts.cancel': operation(
		'broadcasts.cancel',
		'POST',
		'/platform/v1/whatsapp/broadcasts/{broadcast_id}/cancel',
		z.strictObject({
			broadcast_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputWhatsappBroadcastSendResponse,
		'Cancel scheduled broadcast.',
		'destructive',
	),
	'messages.list': operation(
		'messages.list',
		'GET',
		'/platform/v1/whatsapp/messages',
		z.strictObject({
			phone_number_id: z.string().optional(),
			conversation_id: z.guid().optional(),
			phone_number: z.string().optional(),
			business_scoped_user_id: z.string().optional(),
			direction: z.enum(['inbound', 'outbound']).optional(),
			status: z
				.enum(['pending', 'sent', 'delivered', 'read', 'failed'])
				.optional(),
			message_type: z.string().optional(),
			has_media: z.boolean().optional(),
			limit: z.int().min(1).max(100).optional(),
			before: z.string().optional(),
			after: z.string().optional(),
		}),
		outputWhatsappMessageListResponse,
		'List messages.',
		'read',
	),
	'messages.get': operation(
		'messages.get',
		'GET',
		'/platform/v1/whatsapp/messages/{message_id}',
		z.strictObject({
			message_id: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputWhatsappMessageResponse,
		'Get message.',
		'read',
	),
	'conversations.list': operation(
		'conversations.list',
		'GET',
		'/platform/v1/whatsapp/conversations',
		z.strictObject({
			phone_number_id: z.string().optional(),
			phone_number: z.string().optional(),
			status: z.enum(['active', 'ended']).optional(),
			assigned_user_id: z.guid().optional(),
			unassigned: z.boolean().optional(),
			created_after: z.iso.datetime({ offset: true }).optional(),
			created_before: z.iso.datetime({ offset: true }).optional(),
			last_active_after: z.iso.datetime({ offset: true }).optional(),
			last_active_before: z.iso.datetime({ offset: true }).optional(),
			limit: z.int().min(1).max(100).optional(),
			before: z.string().optional(),
			after: z.string().optional(),
		}),
		outputWhatsappConversationListResponse,
		'List conversations.',
		'read',
	),
	'conversations.get': operation(
		'conversations.get',
		'GET',
		'/platform/v1/whatsapp/conversations/{conversation_id}',
		z.strictObject({
			conversation_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputWhatsappConversationResponse,
		'Get conversation.',
		'read',
	),
	'conversations.update': operation(
		'conversations.update',
		'PATCH',
		'/platform/v1/whatsapp/conversations/{conversation_id}',
		z.strictObject({
			conversation_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputWhatsappConversationUpdateRequest,
		}),
		outputWhatsappConversationResponse,
		'Update conversation status.',
		'write',
	),
	'assignments.listConversationAssignments': operation(
		'assignments.listConversationAssignments',
		'GET',
		'/platform/v1/whatsapp/conversations/{conversation_id}/assignments',
		z.strictObject({
			conversation_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			per_page: z.int().min(1).optional(),
			page: z.int().min(1).optional(),
		}),
		outputConversationAssignmentListResponse,
		'List conversation assignments.',
		'read',
	),
	'assignments.createConversationAssignment': operation(
		'assignments.createConversationAssignment',
		'POST',
		'/platform/v1/whatsapp/conversations/{conversation_id}/assignments',
		z.strictObject({
			conversation_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputConversationAssignmentCreateRequest,
		}),
		outputConversationAssignmentResponse,
		'Create conversation assignment.',
		'destructive',
	),
	'assignments.getConversationAssignment': operation(
		'assignments.getConversationAssignment',
		'GET',
		'/platform/v1/whatsapp/conversations/{conversation_id}/assignments/{id}',
		z.strictObject({
			conversation_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputConversationAssignmentResponse,
		'Get conversation assignment.',
		'read',
	),
	'assignments.updateConversationAssignment': operation(
		'assignments.updateConversationAssignment',
		'PATCH',
		'/platform/v1/whatsapp/conversations/{conversation_id}/assignments/{id}',
		z.strictObject({
			conversation_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputConversationAssignmentUpdateRequest,
		}),
		outputConversationAssignmentResponse,
		'Update conversation assignment.',
		'destructive',
	),
	'displayNames.listDisplayNameRequests': operation(
		'displayNames.listDisplayNameRequests',
		'GET',
		'/platform/v1/whatsapp/phone_numbers/{phone_number_id}/display_name_requests',
		z.strictObject({
			phone_number_id: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			per_page: z.int().min(1).optional(),
			page: z.int().min(1).optional(),
		}),
		outputWhatsappDisplayNameRequestListResponse,
		'List display name requests.',
		'read',
	),
	'displayNames.createDisplayNameRequest': operation(
		'displayNames.createDisplayNameRequest',
		'POST',
		'/platform/v1/whatsapp/phone_numbers/{phone_number_id}/display_name_requests',
		z.strictObject({
			phone_number_id: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputWhatsappDisplayNameRequestCreate,
		}),
		outputWhatsappDisplayNameRequestResponse,
		'Submit display name request.',
		'write',
	),
	'displayNames.getDisplayNameRequest': operation(
		'displayNames.getDisplayNameRequest',
		'GET',
		'/platform/v1/whatsapp/phone_numbers/{phone_number_id}/display_name_requests/{request_id}',
		z.strictObject({
			phone_number_id: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			request_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputWhatsappDisplayNameRequestResponse,
		'Retrieve display name request.',
		'read',
	),
	'contacts.list': operation(
		'contacts.list',
		'GET',
		'/platform/v1/whatsapp/contacts',
		z.strictObject({
			customer_id: z.string().optional(),
			customer_external_id: z.string().optional(),
			has_customer: z.boolean().optional(),
			profile_name_contains: z.string().optional(),
			wa_id_contains: z.string().optional(),
			business_scoped_user_id: z.string().optional(),
			created_after: z.iso.datetime({ offset: true }).optional(),
			created_before: z.iso.datetime({ offset: true }).optional(),
			page: z.int().min(1).max(50).optional(),
			per_page: z.int().min(1).max(100).optional(),
			limit: z.int().min(1).max(100).optional(),
			before: z.string().optional(),
			after: z.string().optional(),
		}),
		outputWhatsappContactListResponse,
		'List contacts.',
		'read',
	),
	'contacts.create': operation(
		'contacts.create',
		'POST',
		'/platform/v1/whatsapp/contacts',
		z.strictObject({
			body: z.strictObject({
				contact: z.strictObject({
					wa_id: z.string(),
					profile_name: z.string().optional(),
					display_name: z.string().optional(),
					customer_id: z.guid().optional(),
					metadata: z.record(z.string(), z.json()).optional(),
				}),
			}),
		}),
		outputWhatsappContactResponse,
		'Create contact.',
		'write',
	),
	'contacts.get': operation(
		'contacts.get',
		'GET',
		'/platform/v1/whatsapp/contacts/{identifier}',
		z.strictObject({
			identifier: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputWhatsappContactResponse,
		'Get contact.',
		'read',
	),
	'contacts.update': operation(
		'contacts.update',
		'PATCH',
		'/platform/v1/whatsapp/contacts/{identifier}',
		z.strictObject({
			identifier: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z
				.strictObject({
					contact: z
						.strictObject({
							wa_id: z.string().optional(),
							profile_name: z.string().optional(),
							display_name: z.string().optional(),
							customer_id: z.guid().optional(),
							metadata: z.record(z.string(), z.json()).optional(),
						})
						.optional(),
				})
				.refine(
					(v) => Object.values(v).some((value) => value !== undefined),
					'Provide at least one field',
				),
		}),
		outputWhatsappContactResponse,
		'Update contact.',
		'write',
	),
	'contacts.erase': operation(
		'contacts.erase',
		'DELETE',
		'/platform/v1/whatsapp/contacts/{identifier}',
		z.strictObject({
			identifier: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Erase contact.',
		'destructive',
	),
	'contacts.listContactMarketingPreferences': operation(
		'contacts.listContactMarketingPreferences',
		'GET',
		'/platform/v1/whatsapp/contacts/{identifier}/marketing_preferences',
		z.strictObject({
			identifier: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputWhatsappContactMarketingPreferenceListResponse,
		'List marketing preferences.',
		'read',
	),
	'contacts.getContactMarketingPreference': operation(
		'contacts.getContactMarketingPreference',
		'GET',
		'/platform/v1/whatsapp/contacts/{identifier}/marketing_preferences/{phone_number_id}',
		z.strictObject({
			identifier: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			phone_number_id: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputWhatsappContactMarketingPreferenceResponse,
		'Get marketing preference.',
		'read',
	),
	'users.list': operation(
		'users.list',
		'GET',
		'/platform/v1/users',
		z.strictObject({
			per_page: z.int().min(1).optional(),
			page: z.int().min(1).optional(),
		}),
		outputUsersResponse,
		'List project users.',
		'read',
	),
	'webhooks.listWebhookDeliveries': operation(
		'webhooks.listWebhookDeliveries',
		'GET',
		'/platform/v1/webhook_deliveries',
		z.strictObject({
			status: z.enum(['pending', 'delivered', 'failed']).optional(),
			event: z.string().optional(),
			webhook_id: z.guid().optional(),
			errors_only: z.boolean().optional(),
			period: z.enum(['24h', '7d', '30d']).optional(),
			limit: z.int().min(1).max(100).optional(),
			before: z.string().optional(),
			after: z.string().optional(),
		}),
		outputWebhookDeliveryListResponse,
		'List webhook deliveries.',
		'read',
	),
	'events.listProjectEventDefinitions': operation(
		'events.listProjectEventDefinitions',
		'GET',
		'/platform/v1/event_definitions',
		z.strictObject({ include_archived: z.boolean().optional() }),
		outputProjectEventDefinitionListResponse,
		'List project event definitions.',
		'read',
	),
	'events.createProjectEventDefinition': operation(
		'events.createProjectEventDefinition',
		'POST',
		'/platform/v1/event_definitions',
		z.strictObject({ body: inputProjectEventDefinitionCreateRequest }),
		outputProjectEventDefinitionResponse,
		'Create or update a project event definition.',
		'destructive',
	),
	'events.getProjectEventDefinition': operation(
		'events.getProjectEventDefinition',
		'GET',
		'/platform/v1/event_definitions/{id}',
		z.strictObject({
			id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputProjectEventDefinitionResponse,
		'Retrieve a project event definition.',
		'read',
	),
	'events.updateProjectEventDefinition': operation(
		'events.updateProjectEventDefinition',
		'PATCH',
		'/platform/v1/event_definitions/{id}',
		z.strictObject({
			id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputProjectEventDefinitionUpdateRequest,
		}),
		outputProjectEventDefinitionResponse,
		'Update a project event definition.',
		'destructive',
	),
	'events.deleteProjectEventDefinition': operation(
		'events.deleteProjectEventDefinition',
		'DELETE',
		'/platform/v1/event_definitions/{id}',
		z.strictObject({
			id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({ status: z.literal(202) }),
		'Delete a project event definition and its events.',
		'destructive',
	),
	'events.listProjectEvents': operation(
		'events.listProjectEvents',
		'GET',
		'/platform/v1/events',
		z.strictObject({
			name: z.string().min(1).max(128).optional(),
			conversation_id: z.guid().optional(),
			occurred_after: z.iso.datetime({ offset: true }).optional(),
			occurred_before: z.iso.datetime({ offset: true }).optional(),
			limit: z.int().min(1).max(100).optional(),
			before: z.string().optional(),
			after: z.string().optional(),
		}),
		outputProjectEventListResponse,
		'List project events.',
		'read',
	),
	'events.createProjectEvent': operation(
		'events.createProjectEvent',
		'POST',
		'/platform/v1/events',
		z.strictObject({ body: inputProjectEventCreateRequest }),
		outputProjectEventResponse,
		'Emit a project event.',
		'destructive',
	),
	'flows.list': operation(
		'flows.list',
		'GET',
		'/platform/v1/whatsapp/flows',
		z.strictObject({
			status: z.enum(['draft', 'published']).optional(),
			business_account_id: z.string().optional(),
			phone_number_id: z.string().optional(),
			name_contains: z.string().optional(),
			created_after: z.iso.datetime({ offset: true }).optional(),
			created_before: z.iso.datetime({ offset: true }).optional(),
			per_page: z.int().min(1).optional(),
			page: z.int().min(1).optional(),
		}),
		outputWhatsappFlowListResponse,
		'List flows.',
		'read',
	),
	'flows.create': operation(
		'flows.create',
		'POST',
		'/platform/v1/whatsapp/flows',
		z.strictObject({ body: inputWhatsappFlowCreateRequest }),
		outputWhatsappFlowResponse,
		'Create a flow. Setting publish to true publishes it permanently.',
		'destructive',
	),
	'flows.get': operation(
		'flows.get',
		'GET',
		'/platform/v1/whatsapp/flows/{flow_id}',
		z.strictObject({
			flow_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputWhatsappFlowResponse,
		'Get flow.',
		'read',
	),
	'flows.publish': operation(
		'flows.publish',
		'POST',
		'/platform/v1/whatsapp/flows/{flow_id}/publish',
		z.strictObject({
			flow_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z
				.strictObject({ phone_number_id: z.string().optional() })
				.refine(
					(v) => Object.values(v).some((value) => value !== undefined),
					'Provide at least one field',
				)
				.optional(),
		}),
		outputWhatsappFlowResponse,
		'Publish flow.',
		'destructive',
	),
	'flows.listFlowVersions': operation(
		'flows.listFlowVersions',
		'GET',
		'/platform/v1/whatsapp/flows/{flow_id}/versions',
		z.strictObject({
			flow_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			per_page: z.int().min(1).optional(),
			page: z.int().min(1).optional(),
		}),
		outputWhatsappFlowVersionListResponse,
		'List flow versions.',
		'read',
	),
	'flows.createFlowVersion': operation(
		'flows.createFlowVersion',
		'POST',
		'/platform/v1/whatsapp/flows/{flow_id}/versions',
		z.strictObject({
			flow_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputWhatsappFlowVersionCreateRequest,
		}),
		outputWhatsappFlowVersionDetailResponse,
		'Create flow version.',
		'write',
	),
	'flows.getFlowVersion': operation(
		'flows.getFlowVersion',
		'GET',
		'/platform/v1/whatsapp/flows/{flow_id}/versions/{version_id}',
		z.strictObject({
			flow_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			version_id: z
				.guid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputWhatsappFlowVersionDetailResponse,
		'Get flow version.',
		'read',
	),
	'messages.send': operation(
		'messages.send',
		'POST',
		'/meta/whatsapp/v24.0/{phone_number_id}/messages',
		z.strictObject({
			phone_number_id: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			'X-Kapso-Take-Control': z
				.string()
				.trim()
				.min(1)
				.regex(/^[ -~]+$/)
				.optional(),
			body: z.union([metainputWhatsappMessage, metainputMarkReadRequest]),
		}),
		z.union([
			metaoutputSendMessageResponse,
			z.object({ success: z.literal(true) }),
		]),
		'Send a message or mark a message as read.',
		'destructive',
		({ body }, result) =>
			'status' in body ? 'success' in result : 'messages' in result,
	),
	'messages.sendMarketingMessage': operation(
		'messages.sendMarketingMessage',
		'POST',
		'/meta/whatsapp/v24.0/{phone_number_id}/marketing_messages',
		z.strictObject({
			phone_number_id: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: metainputMarketingMessage,
		}),
		metaoutputSendMessageResponse,
		'Send a marketing message.',
		'destructive',
	),
	'username.get': operation(
		'username.get',
		'GET',
		'/meta/whatsapp/v24.0/{phone_number_id}/username',
		z.strictObject({
			phone_number_id: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({
			username: z.string().nullish(),
			status: z.enum(['approved', 'reserved']),
		}),
		'Get current username.',
		'read',
	),
	'username.set': operation(
		'username.set',
		'POST',
		'/meta/whatsapp/v24.0/{phone_number_id}/username',
		z.strictObject({
			phone_number_id: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z.strictObject({
				username: z.string(),
				transfer_action: z.enum(['none', 'force_transfer']).optional(),
			}),
		}),
		z.object({ status: z.enum(['approved', 'reserved']) }),
		'Claim or change username.',
		'write',
	),
	'username.delete': operation(
		'username.delete',
		'DELETE',
		'/meta/whatsapp/v24.0/{phone_number_id}/username',
		z.strictObject({
			phone_number_id: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({ success: z.boolean() }),
		'Delete username.',
		'destructive',
	),
	'username.getUsernameSuggestions': operation(
		'username.getUsernameSuggestions',
		'GET',
		'/meta/whatsapp/v24.0/{phone_number_id}/username_suggestions',
		z.strictObject({
			phone_number_id: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({
			data: z.array(
				z.object({ username_suggestions: z.array(z.string()).nullish() }),
			),
		}),
		'Get reserved username suggestions.',
		'read',
	),
	'threadControl.threadControl': operation(
		'threadControl.threadControl',
		'POST',
		'/meta/whatsapp/v24.0/{phone_number_id}/thread_control',
		z.strictObject({
			phone_number_id: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z
				.strictObject({
					messaging_product: z.enum(['whatsapp']),
					action: z.enum(['take', 'release', 'pass']),
					to: z.string().trim().min(1).optional(),
					recipient: z.string().trim().min(1).optional(),
					control_pass: z
						.strictObject({
							target_role: z
								.enum([
									'escalation',
									'ai_agent',
									'customer_service',
									'marketing',
									'utility',
									'ctwa',
								])
								.optional(),
						})
						.optional(),
					metadata: z.string().max(2000).optional(),
				})
				.refine(
					({ to, recipient }) => Boolean(to || recipient),
					'Provide to or recipient',
				)
				.refine(
					({ action, control_pass }) =>
						action === 'pass' || control_pass === undefined,
					'Only pass accepts control_pass',
				),
		}),
		z
			.object({
				messaging_product: z.string().nullish(),
				request_id: z.string().nullish(),
			})
			.refine((v) => Object.keys(v).length > 0, 'Missing response fields'),
		'Pass, release or take a conversation. Only pass accepts control_pass. Omit it to use the escalation app.',
		'write',
	),
	'calls.list': operation(
		'calls.list',
		'GET',
		'/meta/whatsapp/v24.0/{phone_number_id}/calls',
		z.strictObject({
			phone_number_id: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			call_id: z.string().optional(),
			direction: z
				.enum(['user_initiated', 'business_initiated', 'inbound', 'outbound'])
				.optional(),
			status: z
				.enum(['initiated', 'ringing', 'answered', 'completed', 'failed'])
				.optional(),
			since: z.iso.datetime({ offset: true }).optional(),
			until: z.iso.datetime({ offset: true }).optional(),
			limit: z.int().min(1).max(100).optional(),
			before: z.string().optional(),
			after: z.string().optional(),
			fields: z.string().optional(),
		}),
		z.object({
			data: z.array(metaoutputWhatsappCall),
			paging: metaoutputPaging.nullish(),
		}),
		'List calls.',
		'read',
	),
	'calls.performCallAction': operation(
		'calls.performCallAction',
		'POST',
		'/meta/whatsapp/v24.0/{phone_number_id}/calls',
		z.strictObject({
			phone_number_id: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z
				.strictObject({
					messaging_product: z.enum(['whatsapp']),
					to: z.string().trim().min(1).optional(),
					call_id: z.string().trim().min(1).optional(),
					action: z.enum([
						'connect',
						'pre_accept',
						'accept',
						'reject',
						'terminate',
					]),
					session: z
						.strictObject({
							sdp_type: z.enum(['offer', 'answer']),
							sdp: z.string().refine((sdp) => sdp.trim().length > 0),
						})
						.optional(),
					biz_opaque_callback_data: z.string().max(512).optional(),
					recording: metainputCallCaptureOption.optional(),
					transcription: metainputCallCaptureOption.optional(),
				})
				.refine(
					({ action, to, call_id }) =>
						Boolean(action === 'connect' ? to : call_id),
					'Provide to for connect or call_id for an existing call',
				)
				.refine(
					({ action, recording, transcription }) =>
						action === 'connect' ||
						action === 'accept' ||
						(recording === undefined && transcription === undefined),
					'Configure recording and transcription only on connect or accept',
				)
				.refine(({ action, session }) => {
					if (action === 'connect') return session?.sdp_type === 'offer';
					if (action === 'pre_accept' || action === 'accept')
						return session?.sdp_type === 'answer';
					return true;
				}, 'Provide an SDP offer for connect or an SDP answer for pre_accept and accept'),
		}),
		z
			.object({
				messaging_product: z.enum(['whatsapp']),
				success: z.boolean().nullish(),
				calls: z.array(z.object({ id: z.string() })).nullish(),
			})
			.refine(
				(v) => v.success === true || Boolean(v.calls?.length),
				'Missing call result',
			),
		'Perform a call action. Enable recording or transcription on connect or accept with a purpose and announcement_language.',
		'destructive',
	),
	'media.getMediaUrl': operation(
		'media.getMediaUrl',
		'GET',
		'/meta/whatsapp/v24.0/{media_id}',
		z.strictObject({
			media_id: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			phone_number_id: z.string(),
		}),
		z.object({
			messaging_product: z.enum(['whatsapp']).nullish(),
			id: z.string(),
			url: z.string().nullish(),
			mime_type: z.string().nullish(),
			sha256: z.string().nullish(),
			file_size: z.string().nullish(),
			download_url: z.string().nullish(),
			download_url_expires_at: z.string().nullish(),
		}),
		'Get media URL.',
		'read',
	),
	'media.delete': operation(
		'media.delete',
		'DELETE',
		'/meta/whatsapp/v24.0/{media_id}',
		z.strictObject({
			media_id: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			phone_number_id: z.string().optional(),
		}),
		z.object({ success: z.boolean() }),
		'Delete media.',
		'destructive',
	),
	'templates.list': operation(
		'templates.list',
		'GET',
		'/meta/whatsapp/v24.0/{business_account_id}/message_templates',
		z
			.strictObject({
				business_account_id: z
					.string()
					.refine(
						(value) => value !== '' && value !== '.' && value !== '..',
						'Invalid path parameter',
					),
				name: z.string().min(1).optional(),
				status: z.enum(['APPROVED', 'PENDING', 'REJECTED']).optional(),
				category: z.enum(['AUTHENTICATION', 'MARKETING', 'UTILITY']).optional(),
				language: z.string().optional(),
				limit: z.int().min(1).max(100).optional(),
				before: z.string().min(1).optional(),
				after: z.string().min(1).optional(),
			})
			.refine((v) => !(v.before && v.after), 'Use a single pagination cursor'),
		z.object({
			data: z.array(
				z.object({
					id: z.string(),
					name: z.string().nullish(),
					language: z.string().nullish(),
					status: z.enum(['APPROVED', 'PENDING', 'REJECTED']).nullish(),
					category: z
						.enum(['AUTHENTICATION', 'MARKETING', 'UTILITY'])
						.nullish(),
					previous_category: z.string().nullish(),
					components: z.array(z.json()).nullish(),
				}),
			),
			paging: metaoutputPaging.nullish(),
		}),
		'List message templates. Pass one of the returned paging cursors as before or after.',
		'read',
	),
	'templates.createOrUpdateTemplate': operation(
		'templates.createOrUpdateTemplate',
		'POST',
		'/meta/whatsapp/v24.0/{business_account_id}/message_templates',
		z
			.strictObject({
				business_account_id: z
					.string()
					.refine(
						(value) => value !== '' && value !== '.' && value !== '..',
						'Invalid path parameter',
					),
				hsm_id: z.string().trim().min(1).optional(),
				body: z
					.strictObject({
						name: z.string().trim().min(1).optional(),
						language: z.string().trim().min(1).optional(),
						category: z
							.enum(['AUTHENTICATION', 'MARKETING', 'UTILITY'])
							.optional(),
						parameter_format: z.enum(['NAMED', 'POSITIONAL']).optional(),
						components: z.array(z.record(z.string(), z.json())).optional(),
					})
					.refine(
						(v) => Object.values(v).some((value) => value !== undefined),
						'Provide at least one field',
					),
			})
			.refine(
				({ hsm_id, body }) =>
					Boolean(
						hsm_id ||
							(body.name &&
								body.language &&
								body.category &&
								body.components?.some(
									(component) => component.type === 'BODY',
								)),
					),
				'Creating a template requires name, language, category and a BODY component',
			),
		z.union([
			z.object({
				id: z.string(),
				status: z.enum(['PENDING', 'APPROVED', 'REJECTED']).nullish(),
				category: z.string().nullish(),
			}),
			z.object({ success: z.boolean() }),
		]),
		'Create a message template with a BODY component or supply hsm_id for a partial update.',
		'write',
	),
	'templates.delete': operation(
		'templates.delete',
		'DELETE',
		'/meta/whatsapp/v24.0/{business_account_id}/message_templates',
		z
			.strictObject({
				business_account_id: z
					.string()
					.refine(
						(value) => value !== '' && value !== '.' && value !== '..',
						'Invalid path parameter',
					),
				name: z.string().trim().min(1).optional(),
				hsm_id: z.string().trim().min(1).optional(),
			})
			.refine(
				({ name, hsm_id }) => Boolean(name) !== Boolean(hsm_id),
				'Provide exactly one of name or hsm_id',
			),
		z.object({ success: z.boolean() }),
		'Delete a message template by either name or hsm_id, never both.',
		'destructive',
	),
	'templates.get': operation(
		'templates.get',
		'GET',
		'/meta/whatsapp/v24.0/{business_account_id}/message_templates/{template_id}',
		z.strictObject({
			business_account_id: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			template_id: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			fields: z.string().optional(),
		}),
		z.object({
			id: z.string(),
			name: z.string().nullish(),
			language: z.string().nullish(),
			status: z.enum(['APPROVED', 'PENDING', 'REJECTED']).nullish(),
			category: z.enum(['AUTHENTICATION', 'MARKETING', 'UTILITY']).nullish(),
			previous_category: z.string().nullish(),
			components: z.array(z.record(z.string(), z.json())).nullish(),
		}),
		'Get message template by ID.',
		'read',
	),
	'whatsappBusinessProfile.getBusinessProfile': operation(
		'whatsappBusinessProfile.getBusinessProfile',
		'GET',
		'/meta/whatsapp/v24.0/{phone_number_id}/whatsapp_business_profile',
		z.strictObject({
			phone_number_id: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			fields: z.string().optional(),
		}),
		z.object({
			data: z.array(
				z.object({
					about: z.string().nullish(),
					address: z.string().nullish(),
					description: z.string().nullish(),
					email: z.string().nullish(),
					messaging_product: z.enum(['whatsapp']).nullish(),
					profile_picture_url: z.string().nullish(),
					websites: z.array(z.string()).max(2).nullish(),
					vertical: z
						.enum([
							'ALCOHOL',
							'APPAREL',
							'AUTO',
							'BEAUTY',
							'EDU',
							'ENTERTAIN',
							'EVENT_PLAN',
							'FINANCE',
							'GROCERY',
							'GOVT',
							'HOTEL',
							'HEALTH',
							'NONPROFIT',
							'ONLINE_GAMBLING',
							'OTC_DRUGS',
							'OTHER',
							'PHYSICAL_GAMBLING',
							'PROF_SERVICES',
							'RESTAURANT',
							'RETAIL',
							'TRAVEL',
						])
						.nullish(),
				}),
			),
		}),
		'Get business profile.',
		'read',
	),
	'whatsappBusinessProfile.updateBusinessProfile': operation(
		'whatsappBusinessProfile.updateBusinessProfile',
		'POST',
		'/meta/whatsapp/v24.0/{phone_number_id}/whatsapp_business_profile',
		z.strictObject({
			phone_number_id: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: metainputBusinessProfileUpdate,
		}),
		metaoutputBusinessProfileUpdateResponse,
		'Update business profile.',
		'write',
	),
	'callPermissions.get': operation(
		'callPermissions.get',
		'GET',
		'/meta/whatsapp/v24.0/{phone_number_id}/call_permissions',
		z
			.strictObject({
				phone_number_id: z
					.string()
					.refine(
						(value) => value !== '' && value !== '.' && value !== '..',
						'Invalid path parameter',
					),
				user_wa_id: z.string().trim().min(1).optional(),
				recipient: z.string().trim().min(1).optional(),
			})
			.refine(
				({ user_wa_id, recipient }) =>
					Boolean(user_wa_id) !== Boolean(recipient),
				'Provide exactly one of user_wa_id or recipient',
			),
		z.object({
			messaging_product: z.enum(['whatsapp']),
			permission: z.object({
				status: z.enum(['no_permission', 'temporary', 'permanent']),
				expiration_time: z.int().nullish(),
			}),
			actions: z.array(
				z.object({
					action_name: z
						.enum(['send_call_permission_request', 'start_call'])
						.nullish(),
					can_perform_action: z.boolean().nullish(),
					limits: z
						.array(
							z.object({
								time_period: z.string().nullish(),
								max_allowed: z.int().nullish(),
								current_usage: z.int().nullish(),
								limit_expiration_time: z.int().nullish(),
							}),
						)
						.nullish(),
				}),
			),
		}),
		'Get call permission state.',
		'read',
	),
	'blockUsers.listBlockedUsers': operation(
		'blockUsers.listBlockedUsers',
		'GET',
		'/meta/whatsapp/v24.0/{phone_number_id}/block_users',
		z.strictObject({
			phone_number_id: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({ data: z.array(z.object({ user: z.string().nullish() })) }),
		'List blocked users.',
		'read',
	),
	'blockUsers.blockUsers': operation(
		'blockUsers.blockUsers',
		'POST',
		'/meta/whatsapp/v24.0/{phone_number_id}/block_users',
		z.strictObject({
			phone_number_id: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z.strictObject({
				block_users: z.array(z.strictObject({ user: z.string() })),
			}),
		}),
		z.object({ success: z.boolean() }),
		'Block users.',
		'destructive',
	),
	'blockUsers.unblockUsers': operation(
		'blockUsers.unblockUsers',
		'DELETE',
		'/meta/whatsapp/v24.0/{phone_number_id}/block_users',
		z.strictObject({
			phone_number_id: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z.strictObject({
				block_users: z.array(z.strictObject({ user: z.string() })),
			}),
		}),
		z.object({ success: z.boolean() }),
		'Unblock users.',
		'destructive',
	),
};
export const kapsoEndpoints = {
	customers: {
		list: operations['customers.list'].endpoint,
		create: operations['customers.create'].endpoint,
		get: operations['customers.get'].endpoint,
		update: operations['customers.update'].endpoint,
		delete: operations['customers.delete'].endpoint,
	},
	setup: {
		listCustomerSetupAttempts:
			operations['setup.listCustomerSetupAttempts'].endpoint,
		listCustomerSetupLinks: operations['setup.listCustomerSetupLinks'].endpoint,
		createCustomerSetupLink:
			operations['setup.createCustomerSetupLink'].endpoint,
		updateCustomerSetupLink:
			operations['setup.updateCustomerSetupLink'].endpoint,
	},
	webhooks: {
		listProjectWebhooks: operations['webhooks.listProjectWebhooks'].endpoint,
		createProjectWebhook: operations['webhooks.createProjectWebhook'].endpoint,
		getProjectWebhook: operations['webhooks.getProjectWebhook'].endpoint,
		updateProjectWebhook: operations['webhooks.updateProjectWebhook'].endpoint,
		deleteProjectWebhook: operations['webhooks.deleteProjectWebhook'].endpoint,
		testProjectWebhook: operations['webhooks.testProjectWebhook'].endpoint,
		listPhoneNumberWebhooks:
			operations['webhooks.listPhoneNumberWebhooks'].endpoint,
		createPhoneNumberWebhook:
			operations['webhooks.createPhoneNumberWebhook'].endpoint,
		getPhoneNumberWebhook:
			operations['webhooks.getPhoneNumberWebhook'].endpoint,
		updatePhoneNumberWebhook:
			operations['webhooks.updatePhoneNumberWebhook'].endpoint,
		deletePhoneNumberWebhook:
			operations['webhooks.deletePhoneNumberWebhook'].endpoint,
		listWebhookDeliveries:
			operations['webhooks.listWebhookDeliveries'].endpoint,
	},
	phoneNumbers: {
		list: operations['phoneNumbers.list'].endpoint,
		createCustomerPhoneNumber:
			operations['phoneNumbers.createCustomerPhoneNumber'].endpoint,
		get: operations['phoneNumbers.get'].endpoint,
		update: operations['phoneNumbers.update'].endpoint,
		delete: operations['phoneNumbers.delete'].endpoint,
		getPhoneNumberHealth:
			operations['phoneNumbers.getPhoneNumberHealth'].endpoint,
	},
	broadcasts: {
		list: operations['broadcasts.list'].endpoint,
		create: operations['broadcasts.create'].endpoint,
		get: operations['broadcasts.get'].endpoint,
		updateBroadcastStatus:
			operations['broadcasts.updateBroadcastStatus'].endpoint,
		listBroadcastRecipients:
			operations['broadcasts.listBroadcastRecipients'].endpoint,
		addBroadcastRecipients:
			operations['broadcasts.addBroadcastRecipients'].endpoint,
		clearBroadcastRecipients:
			operations['broadcasts.clearBroadcastRecipients'].endpoint,
		send: operations['broadcasts.send'].endpoint,
		schedule: operations['broadcasts.schedule'].endpoint,
		cancel: operations['broadcasts.cancel'].endpoint,
	},
	messages: {
		list: operations['messages.list'].endpoint,
		get: operations['messages.get'].endpoint,
		send: operations['messages.send'].endpoint,
		sendMarketingMessage: operations['messages.sendMarketingMessage'].endpoint,
	},
	conversations: {
		list: operations['conversations.list'].endpoint,
		get: operations['conversations.get'].endpoint,
		update: operations['conversations.update'].endpoint,
	},
	assignments: {
		listConversationAssignments:
			operations['assignments.listConversationAssignments'].endpoint,
		createConversationAssignment:
			operations['assignments.createConversationAssignment'].endpoint,
		getConversationAssignment:
			operations['assignments.getConversationAssignment'].endpoint,
		updateConversationAssignment:
			operations['assignments.updateConversationAssignment'].endpoint,
	},
	displayNames: {
		listDisplayNameRequests:
			operations['displayNames.listDisplayNameRequests'].endpoint,
		createDisplayNameRequest:
			operations['displayNames.createDisplayNameRequest'].endpoint,
		getDisplayNameRequest:
			operations['displayNames.getDisplayNameRequest'].endpoint,
	},
	contacts: {
		list: operations['contacts.list'].endpoint,
		create: operations['contacts.create'].endpoint,
		get: operations['contacts.get'].endpoint,
		update: operations['contacts.update'].endpoint,
		erase: operations['contacts.erase'].endpoint,
		listContactMarketingPreferences:
			operations['contacts.listContactMarketingPreferences'].endpoint,
		getContactMarketingPreference:
			operations['contacts.getContactMarketingPreference'].endpoint,
	},
	users: { list: operations['users.list'].endpoint },
	events: {
		listProjectEventDefinitions:
			operations['events.listProjectEventDefinitions'].endpoint,
		createProjectEventDefinition:
			operations['events.createProjectEventDefinition'].endpoint,
		getProjectEventDefinition:
			operations['events.getProjectEventDefinition'].endpoint,
		updateProjectEventDefinition:
			operations['events.updateProjectEventDefinition'].endpoint,
		deleteProjectEventDefinition:
			operations['events.deleteProjectEventDefinition'].endpoint,
		listProjectEvents: operations['events.listProjectEvents'].endpoint,
		createProjectEvent: operations['events.createProjectEvent'].endpoint,
	},
	flows: {
		list: operations['flows.list'].endpoint,
		create: operations['flows.create'].endpoint,
		get: operations['flows.get'].endpoint,
		publish: operations['flows.publish'].endpoint,
		listFlowVersions: operations['flows.listFlowVersions'].endpoint,
		createFlowVersion: operations['flows.createFlowVersion'].endpoint,
		getFlowVersion: operations['flows.getFlowVersion'].endpoint,
	},
	username: {
		get: operations['username.get'].endpoint,
		set: operations['username.set'].endpoint,
		delete: operations['username.delete'].endpoint,
		getUsernameSuggestions:
			operations['username.getUsernameSuggestions'].endpoint,
	},
	threadControl: {
		threadControl: operations['threadControl.threadControl'].endpoint,
	},
	calls: {
		list: operations['calls.list'].endpoint,
		performCallAction: operations['calls.performCallAction'].endpoint,
	},
	media: {
		getMediaUrl: operations['media.getMediaUrl'].endpoint,
		delete: operations['media.delete'].endpoint,
	},
	templates: {
		list: operations['templates.list'].endpoint,
		createOrUpdateTemplate:
			operations['templates.createOrUpdateTemplate'].endpoint,
		delete: operations['templates.delete'].endpoint,
		get: operations['templates.get'].endpoint,
	},
	whatsappBusinessProfile: {
		getBusinessProfile:
			operations['whatsappBusinessProfile.getBusinessProfile'].endpoint,
		updateBusinessProfile:
			operations['whatsappBusinessProfile.updateBusinessProfile'].endpoint,
	},
	callPermissions: { get: operations['callPermissions.get'].endpoint },
	blockUsers: {
		listBlockedUsers: operations['blockUsers.listBlockedUsers'].endpoint,
		blockUsers: operations['blockUsers.blockUsers'].endpoint,
		unblockUsers: operations['blockUsers.unblockUsers'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
export const kapsoEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const kapsoEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const kapsoEndpointInputSchemas = project('input');
export const kapsoEndpointOutputSchemas = project('output');

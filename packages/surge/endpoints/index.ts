import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { SurgeContext } from '../index';

function operation<
	// Only the endpoint's input schema knows its parameters. Keep those types
	// on I and require a record here so the shared transport can enumerate it.
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	id: string,
	method: Parameters<typeof send>[1],
	path: string,
	input: I,
	output: O,
	description: string,
	riskLevel: 'read' | 'write' | 'destructive',
) {
	const endpoint: CorsairEndpoint<
		SurgeContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success)
			throw new Error(
				'Invalid Surge ' +
					id +
					' input at ' +
					(parsed.error.issues[0]?.path.join('.') || 'root'),
			);
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error('Invalid Surge ' + id + ' response');
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel };
}
const segment = z
	.string()
	.trim()
	.min(1)
	.refine((value) => value !== '.' && value !== '..', 'Use a resource ID');
const outputOrganization = z.object({
	address: z.object({
		country: z.string().nullable(),
		line1: z.string().nullable(),
		line2: z.string().nullable(),
		locality: z.string().nullable(),
		name: z.string().nullable(),
		postal_code: z.string().nullable(),
		region: z.string().nullable(),
	}),
	contact: z.object({
		title: z
			.enum(['ceo', 'cfo', 'director', 'gm', 'vp', 'general_counsel', 'other'])
			.nullable(),
		email: z.string().nullable(),
		first_name: z.string().nullable(),
		last_name: z.string().nullable(),
		phone_number: z.string().nullable(),
		title_other: z.string().nullable(),
	}),
	country: z.string().nullable(),
	email: z.string().nullable(),
	identifier: z.string().nullable(),
	identifier_type: z
		.enum(['ein', 'cbn', 'canadian_registry_id', 'vat'])
		.nullable(),
	industry: z
		.enum([
			'agriculture',
			'automotive',
			'banking',
			'construction',
			'consumer',
			'education',
			'electronics',
			'energy',
			'engineering',
			'fast_moving_consumer_goods',
			'financial',
			'fintech',
			'food_and_beverage',
			'government',
			'healthcare',
			'hospitality',
			'insurance',
			'jewelry',
			'legal',
			'manufacturing',
			'media',
			'not_for_profit',
			'oil_and_gas',
			'online',
			'professional_services',
			'raw_materials',
			'real_estate',
			'religion',
			'retail',
			'technology',
			'telecommunications',
			'transportation',
			'travel',
		])
		.nullable(),
	mobile_number: z.string().nullable(),
	regions_of_operation: z
		.array(
			z.enum([
				'africa',
				'asia',
				'australia',
				'europe',
				'latin_america',
				'usa_and_canada',
			]),
		)
		.nullable(),
	registered_name: z.string().nullable(),
	stock_exchange: z
		.enum([
			'amex',
			'amx',
			'asx',
			'b3',
			'bme',
			'bse',
			'fra',
			'icex',
			'jpx',
			'jse',
			'krx',
			'lon',
			'nasdaq',
			'none',
			'nyse',
			'nse',
			'omx',
			'other',
			'sehk',
			'sgx',
			'sse',
			'sto',
			'swx',
			'szse',
			'tsx',
			'twse',
			'vse',
		])
		.nullable(),
	stock_symbol: z.string().nullable(),
	type: z
		.enum([
			'co_op',
			'government',
			'llc',
			'non_profit',
			'partnership',
			'private_corporation',
			'public_corporation',
			'sole_proprietor',
		])
		.nullable(),
	website: z.string().nullable(),
});
const outputAccount = z.object({
	brand_name: z.string().nullable(),
	id: z.string(),
	name: z.string(),
	organization: outputOrganization,
	time_zone: z.string().nullable(),
});
const inputOrganizationParams = z.strictObject({
	address: z
		.strictObject({
			country: z.string().nullable().optional(),
			line1: z.string().nullable().optional(),
			line2: z.string().nullable().optional(),
			locality: z.string().nullable().optional(),
			name: z.string().nullable().optional(),
			postal_code: z.string().nullable().optional(),
			region: z.string().max(20).nullable().optional(),
		})
		.optional(),
	contact: z
		.strictObject({
			title: z
				.enum([
					'ceo',
					'cfo',
					'director',
					'gm',
					'vp',
					'general_counsel',
					'other',
				])
				.nullable()
				.optional(),
			email: z.email().nullable().optional(),
			first_name: z.string().nullable().optional(),
			last_name: z.string().nullable().optional(),
			phone_number: z.string().nullable().optional(),
			title_other: z.string().nullable().optional(),
		})
		.nullable()
		.optional(),
	country: z.string().nullable().optional(),
	email: z.email().nullable().optional(),
	identifier: z.string().min(2).max(21).nullable().optional(),
	identifier_type: z
		.enum(['ein', 'cbn', 'canadian_registry_id', 'vat'])
		.nullable()
		.optional(),
	industry: z
		.enum([
			'agriculture',
			'automotive',
			'banking',
			'construction',
			'consumer',
			'education',
			'electronics',
			'energy',
			'engineering',
			'fast_moving_consumer_goods',
			'financial',
			'fintech',
			'food_and_beverage',
			'government',
			'healthcare',
			'hospitality',
			'insurance',
			'jewelry',
			'legal',
			'manufacturing',
			'media',
			'not_for_profit',
			'oil_and_gas',
			'online',
			'professional_services',
			'raw_materials',
			'real_estate',
			'religion',
			'retail',
			'technology',
			'telecommunications',
			'transportation',
			'travel',
		])
		.nullable()
		.optional(),
	mobile_number: z.string().nullable().optional(),
	regions_of_operation: z
		.array(
			z.enum([
				'africa',
				'asia',
				'australia',
				'europe',
				'latin_america',
				'usa_and_canada',
			]),
		)
		.nullable()
		.optional(),
	registered_name: z.string().nullable().optional(),
	stock_exchange: z
		.enum([
			'amex',
			'amx',
			'asx',
			'b3',
			'bme',
			'bse',
			'fra',
			'icex',
			'jpx',
			'jse',
			'krx',
			'lon',
			'nasdaq',
			'none',
			'nyse',
			'nse',
			'omx',
			'other',
			'sehk',
			'sgx',
			'sse',
			'sto',
			'swx',
			'szse',
			'tsx',
			'twse',
			'vse',
		])
		.nullable()
		.optional(),
	stock_symbol: z.string().nullable().optional(),
	type: z
		.enum([
			'co_op',
			'government',
			'llc',
			'non_profit',
			'partnership',
			'private_corporation',
			'public_corporation',
			'sole_proprietor',
		])
		.nullable()
		.optional(),
	website: z.string().nullable().optional(),
});
const inputAccountUpdateParams = z.strictObject({
	brand_name: z.string().optional(),
	name: z.string().optional(),
	organization: inputOrganizationParams.optional(),
	time_zone: z.string().nullable().optional(),
});
const outputAccountStatus = z.object({
	capabilities: z.record(
		z.string(),
		z.object({
			errors: z.array(
				z.object({ field: z.string(), message: z.string(), type: z.string() }),
			),
			fields_needed: z.array(z.string()),
			status: z.enum(['error', 'incomplete', 'ready']),
		}),
	),
});
const inputAccountParams = z.strictObject({
	brand_name: z.string().nullable().optional(),
	name: z.string(),
	organization: inputOrganizationParams.optional(),
	time_zone: z.string().optional(),
});
const outputPagination = z
	.object({
		next_cursor: z.string().nullable().optional(),
		previous_cursor: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputAccountList = z.object({
	data: z.array(outputAccount),
	pagination: outputPagination,
});
const outputAccountUsage = z.object({
	end_time: z.string(),
	line_items: z.array(
		z.object({
			category: z.enum([
				'sms',
				'mms',
				'secure_messages',
				'voice',
				'phone_numbers',
				'number_lookups',
				'recording',
				'campaigns',
				'registrations',
				'verifications',
			]),
			count: z.int(),
			item: z.string(),
			total_price: z.string(),
			unit: z.enum([
				'segment',
				'message',
				'minute',
				'phone_number',
				'lookup',
				'campaign',
				'brand',
				'verification',
				'fee',
			]),
			unit_price: z.string(),
		}),
	),
	start_time: z.string(),
	total: z.string(),
});
const inputAudienceContactParams = z.strictObject({ id: z.string() });
const outputMetadata = z.record(z.string(), z.string());
const outputContact = z.object({
	email: z.string().optional(),
	first_name: z.string().optional(),
	id: z.string(),
	last_name: z.string().optional(),
	metadata: outputMetadata.optional(),
	outbound_disabled: z.boolean().optional(),
	phone_number: z.string(),
});
const outputContactList = z.object({
	data: z.array(outputContact),
	pagination: outputPagination,
});
const inputAudienceCreateParams = z.strictObject({ name: z.string().max(255) });
const outputAudience = z.object({ id: z.string(), name: z.string() });
const inputAttachmentParams = z.strictObject({ url: z.string() });
const inputBlastParams = z.strictObject({
	attachments: z.array(inputAttachmentParams).optional(),
	body: z.string().nullable().optional(),
	contacts: z.array(z.string()).optional(),
	from: z.string().optional(),
	name: z.string().optional(),
	segments: z.array(z.string()).optional(),
	send_at: z.iso.datetime({ offset: true }).optional(),
	to: z
		.array(z.union([z.string(), z.string().regex(/^\+[1-9]\d{6,14}$/)]))
		.optional(),
});
const outputBlast = z
	.object({
		attachments: z
			.array(
				z
					.object({ url: z.string().optional() })
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
		body: z.string().nullable().optional(),
		id: z.string().optional(),
		name: z.string().optional(),
		send_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputBlockedContactParams = z.strictObject({
	phone_number: z.string(),
	reason: z.string().max(255).nullable().optional(),
});
const outputBlockedContact = z.object({
	created_at: z.string(),
	id: z.string(),
	phone_number: z.string(),
	reason: z.string().nullable(),
});
const outputBlockedContactList = z.object({
	data: z.array(outputBlockedContact),
	pagination: outputPagination,
});
const inputStandardCampaignParams = z.strictObject({
	consent_flow: z.string().min(40).max(4096),
	description: z.string().min(40).max(4096),
	includes: z
		.array(z.enum(['links', 'phone_numbers', 'age_gated', 'direct_lending']))
		.optional(),
	link_sample: z.url().optional(),
	message_samples: z.array(z.string().min(20).max(1024)).min(2).max(5),
	privacy_policy_url: z.url(),
	terms_and_conditions_url: z.url(),
	use_cases: z
		.array(
			z.enum([
				'account_notification',
				'customer_care',
				'delivery_notification',
				'fraud_alert',
				'higher_education',
				'marketing',
				'polling_voting',
				'public_service_announcement',
				'security_alert',
				'two_factor_authentication',
			]),
		)
		.min(1)
		.max(5),
	volume: z.enum(['high', 'low']),
});
const inputExternalCampaignParams = z.strictObject({
	tcr_id: z
		.string()
		.regex(/^C[A-Z0-9]{6}$/)
		.min(7)
		.max(7),
});
const inputCampaignParams = z.union([
	inputStandardCampaignParams,
	inputExternalCampaignParams,
]);
const outputCampaign = z.object({
	account_id: z.string(),
	consent_flow: z.string(),
	description: z.string(),
	id: z.string(),
	includes: z.array(
		z.enum(['links', 'phone_numbers', 'age_gated', 'direct_lending']),
	),
	link_sample: z.string().optional(),
	message_samples: z.array(z.string()),
	privacy_policy_url: z.string(),
	status: z.enum([
		'active',
		'canceled',
		'rejected',
		'created',
		'deactivated',
		'in_review',
		'pending',
	]),
	terms_and_conditions_url: z.string().optional(),
	use_cases: z.array(
		z.enum([
			'account_notification',
			'customer_care',
			'delivery_notification',
			'fraud_alert',
			'higher_education',
			'marketing',
			'polling_voting',
			'public_service_announcement',
			'security_alert',
			'two_factor_authentication',
		]),
	),
	volume: z.enum(['high', 'low']),
});
const outputCampaignList = z.object({
	data: z.array(outputCampaign),
	pagination: outputPagination,
});
const inputCampaignUpdateParams = z.strictObject({
	consent_flow: z.string().min(40).max(4096).optional(),
	description: z.string().min(40).max(4096).optional(),
	includes: z
		.array(z.enum(['links', 'phone_numbers', 'age_gated', 'direct_lending']))
		.optional(),
	link_sample: z.url().nullable().optional(),
	message_samples: z
		.array(z.string().min(20).max(1024))
		.min(2)
		.max(5)
		.optional(),
	privacy_policy_url: z.url().optional(),
	terms_and_conditions_url: z.url().optional(),
	use_cases: z
		.array(
			z.enum([
				'account_notification',
				'customer_care',
				'delivery_notification',
				'fraud_alert',
				'higher_education',
				'marketing',
				'polling_voting',
				'public_service_announcement',
				'security_alert',
				'two_factor_authentication',
			]),
		)
		.min(1)
		.max(5)
		.optional(),
	volume: z.enum(['high', 'low']).optional(),
});
const outputBrandVerificationMessageResponse = z.object({
	status: z.enum(['enqueued']),
});
const inputMetadata = z.record(z.string(), z.string().max(500));
const inputContactParams = z.strictObject({
	email: z.email().optional(),
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	metadata: inputMetadata.optional(),
	outbound_disabled: z.boolean().optional(),
	phone_number: z.string().regex(/^\+[1-9]\d{6,14}$/),
});
const inputConversationParams = z.strictObject({
	contact: inputContactParams,
	phone_number: z.string().optional(),
});
const inputMessageSettingsParams = z.strictObject({
	link_shortening: z.enum(['enabled', 'disabled']).optional(),
});
const inputMessageParams = z.union([
	z.strictObject({
		attachments: z.array(inputAttachmentParams).optional(),
		body: z.string().optional(),
		conversation: inputConversationParams,
		metadata: inputMetadata.optional(),
		send_at: z.iso.datetime({ offset: true }).optional(),
		settings: inputMessageSettingsParams.optional(),
	}),
	z.strictObject({
		attachments: z.array(inputAttachmentParams).optional(),
		body: z.string().optional(),
		from: z.string().optional(),
		metadata: inputMetadata.optional(),
		send_at: z.iso.datetime({ offset: true }).optional(),
		settings: inputMessageSettingsParams.optional(),
		to: z.string().regex(/^\+[1-9]\d{6,14}$/),
	}),
]);
const outputAttachment = z
	.object({
		id: z.string().optional(),
		type: z.enum(['file', 'image', 'link', 'contact', 'video']).optional(),
		url: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputConversationPhoneNumber = z.object({
	id: z.string(),
	metadata: outputMetadata,
	name: z.string().nullable().optional(),
	number: z.string(),
	type: z.enum([
		'alphanumeric',
		'demo',
		'local',
		'mobile',
		'short_code',
		'toll_free',
	]),
});
const outputConversation = z.object({
	contact: outputContact,
	id: z.string(),
	phone_number: outputConversationPhoneNumber.optional(),
});
const outputMessage = z.object({
	attachments: z.array(outputAttachment).optional(),
	blast_id: z.string().nullable().optional(),
	body: z.string().nullable().optional(),
	conversation: outputConversation.optional(),
	created_at: z.string().nullable(),
	failure_reason: z.string().nullable().optional(),
	id: z.string().optional(),
	metadata: outputMetadata.optional(),
	status: z
		.enum(['pending', 'received', 'sent', 'delivered', 'failed'])
		.optional(),
});
const outputMessageList = z.object({
	data: z.array(outputMessage),
	pagination: outputPagination,
});
const outputPhoneNumberCampaign = z.object({
	attachment_status: z.enum([
		'attached',
		'attachment_pending',
		'detached',
		'detachment_pending',
	]),
	id: z.string(),
});
const outputPhoneNumber = z.object({
	caller_id_name_id: z.string().nullable().optional(),
	campaign: z.union([outputPhoneNumberCampaign, z.null()]),
	campaign_id: z.string().nullable(),
	id: z.string(),
	metadata: outputMetadata,
	name: z.string().nullable(),
	number: z.string(),
	type: z.enum(['alphanumeric', 'local', 'mobile', 'short_code', 'toll_free']),
});
const inputPhoneNumberUpdateParams = z.strictObject({
	caller_id_name_id: z.string().nullable().optional(),
	campaign_id: z.string().optional(),
	metadata: inputMetadata.optional(),
	name: z.string().optional(),
});
const outputAvailablePhoneNumber = z.object({
	country: z.enum(['US', 'CA', 'AU']),
	number: z.string(),
	type: z.enum(['local', 'toll_free', 'mobile']),
});
const outputAvailablePhoneNumberList = z.object({
	data: z.array(outputAvailablePhoneNumber),
	pagination: outputPagination,
});
const outputPhoneNumberList = z.object({
	data: z.array(outputPhoneNumber),
	pagination: outputPagination,
});
const inputPhoneNumberPurchaseParams = z.strictObject({
	area_code: z
		.string()
		.regex(/^\d{3}$/)
		.optional(),
	country: z.enum(['US', 'CA', 'AU']).optional(),
	latitude: z.number().min(-90).max(90).optional(),
	longitude: z.number().min(-180).max(180).optional(),
	metadata: inputMetadata.optional(),
	name: z.string().optional(),
	phone_number: z
		.string()
		.regex(/^\+[1-9]\d{6,14}$/)
		.optional(),
	type: z.enum(['local', 'toll_free', 'mobile']).optional(),
});
const outputRecording = z.object({
	call: z.object({
		contact: outputContact,
		duration: z.int(),
		id: z.string(),
		initiated_at: z.string(),
		status: z.enum([
			'blocked',
			'busy',
			'canceled',
			'completed',
			'failed',
			'in_progress',
			'missed',
			'no_answer',
			'queued',
			'ringing',
		]),
	}),
	duration: z.int(),
	id: z.string(),
});
const outputRecordingList = z.object({
	data: z.array(outputRecording),
	pagination: outputPagination,
});
const inputTollFreeCampaignParams = z.strictObject({
	consent_flows: z
		.array(
			z.union([
				z.strictObject({
					script: z.string().min(20).max(2000),
					type: z.enum(['verbal']),
				}),
				z.strictObject({
					form_url: z.url().optional(),
					owner: z.enum(['brand', 'platform']),
					screenshot: z
						.strictObject({
							reason: z.enum(['behind_login', 'under_construction', 'other']),
							reason_other: z.string().min(1).max(500).optional(),
							urls: z.array(z.url()).min(1).max(5),
						})
						.optional(),
					type: z.enum(['web_form']),
				}),
				z.strictObject({
					file_urls: z.array(z.url()).min(1).max(5),
					keywords: z
						.array(
							z
								.string()
								.regex(/^[a-zA-Z0-9]+$/)
								.max(70),
						)
						.max(1)
						.optional(),
					type: z.enum(['text']),
				}),
				z.strictObject({
					file_urls: z.array(z.url()).min(1).max(5),
					type: z.enum(['paper_form']),
				}),
			]),
		)
		.min(1)
		.max(1),
	description: z.string().min(40).max(500),
	includes: z.array(z.enum(['age_gated'])).optional(),
	message_samples: z.array(z.string().max(1000)).min(1).max(1),
	phone_number_id: z.string(),
	privacy_policy_url: z.url(),
	terms_and_conditions_url: z.url(),
	use_cases: z
		.array(
			z.enum([
				'two_factor_authentication',
				'account_notification',
				'customer_care',
				'charity',
				'delivery_notification',
				'fraud_alert',
				'event',
				'higher_education',
				'k12_education',
				'marketing',
				'polling_voting',
				'political',
				'public_service_announcement',
				'security_alert',
			]),
		)
		.min(1),
});
const outputTollFreeCampaignConsentFlow = z.union([
	z.object({ script: z.string(), type: z.enum(['verbal']) }),
	z.object({ form_url: z.string(), type: z.enum(['web_form']) }),
	z.object({
		screenshot: z.object({
			reason: z.enum(['behind_login', 'under_construction', 'other']),
			reason_other: z.string().optional(),
		}),
		type: z.enum(['web_form']),
	}),
	z.object({
		keywords: z.array(z.string()).optional(),
		type: z.enum(['text']),
	}),
	z.object({ type: z.enum(['paper_form']) }),
]);
const outputTollFreeCampaign = z.object({
	consent_flows: z.array(outputTollFreeCampaignConsentFlow),
	description: z.string().nullable(),
	id: z.string(),
	includes: z.array(z.enum(['age_gated'])),
	message_samples: z.array(z.string()),
	phone_number_id: z.string(),
	privacy_policy_url: z.string().nullable(),
	status: z.enum(['active', 'canceled', 'created', 'in_review', 'rejected']),
	terms_and_conditions_url: z.string().nullable(),
	use_cases: z.array(
		z.enum([
			'two_factor_authentication',
			'account_notification',
			'customer_care',
			'charity',
			'delivery_notification',
			'fraud_alert',
			'event',
			'higher_education',
			'k12_education',
			'marketing',
			'polling_voting',
			'political',
			'public_service_announcement',
			'security_alert',
		]),
	),
});
const outputTollFreeCampaignList = z.object({
	data: z.array(outputTollFreeCampaign),
	pagination: outputPagination,
});
const inputTollFreeCampaignUpdateParams = z.strictObject({
	consent_flows: z
		.array(
			z.union([
				z.strictObject({
					script: z.string().min(20).max(2000),
					type: z.enum(['verbal']),
				}),
				z.strictObject({
					form_url: z.url().optional(),
					owner: z.enum(['brand', 'platform']),
					screenshot: z
						.strictObject({
							reason: z.enum(['behind_login', 'under_construction', 'other']),
							reason_other: z.string().min(1).max(500).optional(),
							urls: z.array(z.url()).min(1).max(5),
						})
						.optional(),
					type: z.enum(['web_form']),
				}),
				z.strictObject({
					file_urls: z.array(z.url()).min(1).max(5),
					keywords: z
						.array(
							z
								.string()
								.regex(/^[a-zA-Z0-9]+$/)
								.max(70),
						)
						.max(1)
						.optional(),
					type: z.enum(['text']),
				}),
				z.strictObject({
					file_urls: z.array(z.url()).min(1).max(5),
					type: z.enum(['paper_form']),
				}),
			]),
		)
		.min(1)
		.max(1)
		.optional(),
	description: z.string().min(40).max(500).optional(),
	includes: z.array(z.enum(['age_gated'])).optional(),
	message_samples: z.array(z.string().max(1000)).min(1).max(1).optional(),
	privacy_policy_url: z.url().optional(),
	terms_and_conditions_url: z.url().optional(),
	use_cases: z
		.array(
			z.enum([
				'two_factor_authentication',
				'account_notification',
				'customer_care',
				'charity',
				'delivery_notification',
				'fraud_alert',
				'event',
				'higher_education',
				'k12_education',
				'marketing',
				'polling_voting',
				'political',
				'public_service_announcement',
				'security_alert',
			]),
		)
		.min(1)
		.optional(),
});
const inputUserParams = z.strictObject({
	first_name: z.string(),
	last_name: z.string().optional(),
	metadata: inputMetadata.optional(),
	photo_url: z.url().nullable().optional(),
});
const outputUser = z.object({
	first_name: z.string(),
	id: z.string().optional(),
	last_name: z.string().optional(),
	metadata: outputMetadata.optional(),
	photo_url: z.string().nullable().optional(),
});
const outputUserList = z.object({
	data: z.array(outputUser),
	pagination: outputPagination,
});
const operations = {
	'accounts.archive': operation(
		'accounts.archive',
		'DELETE',
		'/accounts/{id}',
		z.strictObject({ id: segment }),
		outputAccount,
		'Archive an account.',
		'destructive',
	),
	'accounts.checkStatus': operation(
		'accounts.checkStatus',
		'GET',
		'/accounts/{account_id}/status',
		z.strictObject({
			account_id: segment,
			capabilities: z
				.array(z.enum(['local_messaging', 'toll_free_messaging']))
				.optional(),
		}),
		outputAccountStatus,
		'Check account status.',
		'read',
	),
	'accounts.create': operation(
		'accounts.create',
		'POST',
		'/accounts',
		z.strictObject({ body: inputAccountParams }),
		outputAccount,
		'Create an account.',
		'destructive',
	),
	'accounts.get': operation(
		'accounts.get',
		'GET',
		'/accounts/{id}',
		z.strictObject({ id: segment }),
		outputAccount,
		'Retrieve an account.',
		'read',
	),
	'accounts.getUsage': operation(
		'accounts.getUsage',
		'GET',
		'/accounts/{account_id}/usage',
		z.strictObject({
			account_id: segment,
			start_time: z.iso.datetime({ offset: true }),
			end_time: z.iso.datetime({ offset: true }),
		}),
		outputAccountUsage,
		'Retrieve account usage.',
		'read',
	),
	'accounts.list': operation(
		'accounts.list',
		'GET',
		'/accounts',
		z
			.strictObject({
				after: z.string().optional(),
				before: z.string().optional(),
			})
			.refine((v) => !(v.before && v.after), 'Use only one cursor'),
		outputAccountList,
		'List accounts.',
		'read',
	),
	'accounts.update': operation(
		'accounts.update',
		'PATCH',
		'/accounts/{id}',
		z.strictObject({
			id: segment,
			body: inputAccountUpdateParams.refine(
				(value) => Object.values(value).some((v) => v !== undefined),
				'Provide a change',
			),
		}),
		outputAccount,
		'Update an account.',
		'write',
	),
	'audiences.addContact': operation(
		'audiences.addContact',
		'POST',
		'/audiences/{audience_id}/contacts',
		z.strictObject({ audience_id: segment, body: inputAudienceContactParams }),
		outputContact,
		'Add a contact to an audience.',
		'write',
	),
	'audiences.create': operation(
		'audiences.create',
		'POST',
		'/accounts/{account_id}/audiences',
		z.strictObject({ account_id: segment, body: inputAudienceCreateParams }),
		outputAudience,
		'Create an audience.',
		'write',
	),
	'audiences.listContacts': operation(
		'audiences.listContacts',
		'GET',
		'/audiences/{audience_id}/contacts',
		z
			.strictObject({
				audience_id: segment,
				after: z.string().optional(),
				before: z.string().optional(),
			})
			.refine((v) => !(v.before && v.after), 'Use only one cursor'),
		outputContactList,
		'List audience contacts.',
		'read',
	),
	'blasts.send': operation(
		'blasts.send',
		'POST',
		'/accounts/{account_id}/blasts',
		z.strictObject({
			account_id: segment,
			body: inputBlastParams
				.refine(
					(v) => !!v.body?.trim() || !!v.attachments?.length,
					'Provide text or attachments',
				)
				.refine(
					(v) => !!(v.to?.length || v.contacts?.length || v.segments?.length),
					'Provide recipients',
				),
		}),
		outputBlast,
		'Send a blast.',
		'destructive',
	),
	'blockedContacts.create': operation(
		'blockedContacts.create',
		'POST',
		'/accounts/{account_id}/blocked_contacts',
		z.strictObject({ account_id: segment, body: inputBlockedContactParams }),
		outputBlockedContact,
		'Block a contact.',
		'destructive',
	),
	'blockedContacts.delete': operation(
		'blockedContacts.delete',
		'DELETE',
		'/blocked_contacts/{id}',
		z.strictObject({ id: segment }),
		outputBlockedContact,
		'Unblock a contact.',
		'destructive',
	),
	'blockedContacts.list': operation(
		'blockedContacts.list',
		'GET',
		'/accounts/{account_id}/blocked_contacts',
		z
			.strictObject({
				account_id: segment,
				after: z.string().optional(),
				before: z.string().optional(),
			})
			.refine((v) => !(v.before && v.after), 'Use only one cursor'),
		outputBlockedContactList,
		'List blocked contacts.',
		'read',
	),
	'campaigns.create': operation(
		'campaigns.create',
		'POST',
		'/accounts/{account_id}/campaigns',
		z.strictObject({ account_id: segment, body: inputCampaignParams }),
		outputCampaign,
		'Create a campaign.',
		'destructive',
	),
	'campaigns.get': operation(
		'campaigns.get',
		'GET',
		'/campaigns/{id}',
		z.strictObject({ id: segment }),
		outputCampaign,
		'Retrieve a campaign.',
		'read',
	),
	'campaigns.list': operation(
		'campaigns.list',
		'GET',
		'/accounts/{account_id}/campaigns',
		z
			.strictObject({
				account_id: segment,
				after: z.string().optional(),
				before: z.string().optional(),
			})
			.refine((v) => !(v.before && v.after), 'Use only one cursor'),
		outputCampaignList,
		'List campaigns.',
		'read',
	),
	'campaigns.resendVerification': operation(
		'campaigns.resendVerification',
		'POST',
		'/accounts/{account_id}/brand_verification_messages',
		z.strictObject({ account_id: segment }),
		outputBrandVerificationMessageResponse,
		'Resend brand verification OTP.',
		'destructive',
	),
	'campaigns.update': operation(
		'campaigns.update',
		'PATCH',
		'/campaigns/{id}',
		z.strictObject({
			id: segment,
			body: inputCampaignUpdateParams.refine(
				(value) => Object.values(value).some((v) => v !== undefined),
				'Provide a change',
			),
		}),
		outputCampaign,
		'Update a campaign.',
		'destructive',
	),
	'contacts.create': operation(
		'contacts.create',
		'POST',
		'/accounts/{account_id}/contacts',
		z.strictObject({ account_id: segment, body: inputContactParams }),
		outputContact,
		'Create a contact.',
		'write',
	),
	'contacts.get': operation(
		'contacts.get',
		'GET',
		'/contacts/{id}',
		z.strictObject({ id: segment }),
		outputContact,
		'Retrieve a contact.',
		'read',
	),
	'contacts.list': operation(
		'contacts.list',
		'GET',
		'/accounts/{account_id}/contacts',
		z
			.strictObject({
				account_id: segment,
				after: z.string().optional(),
				before: z.string().optional(),
			})
			.refine((v) => !(v.before && v.after), 'Use only one cursor'),
		outputContactList,
		'List contacts.',
		'read',
	),
	'contacts.update': operation(
		'contacts.update',
		'PATCH',
		'/contacts/{id}',
		z.strictObject({
			id: segment,
			body: inputContactParams.refine(
				(value) => Object.values(value).some((v) => v !== undefined),
				'Provide a change',
			),
		}),
		outputContact,
		'Update a contact.',
		'write',
	),
	'messages.get': operation(
		'messages.get',
		'GET',
		'/messages/{id}',
		z.strictObject({ id: segment }),
		outputMessage,
		'Retrieve a message.',
		'read',
	),
	'messages.list': operation(
		'messages.list',
		'GET',
		'/accounts/{account_id}/messages',
		z
			.strictObject({
				account_id: segment,
				after: z.string().optional(),
				before: z.string().optional(),
			})
			.refine((v) => !(v.before && v.after), 'Use only one cursor'),
		outputMessageList,
		'List messages.',
		'read',
	),
	'messages.send': operation(
		'messages.send',
		'POST',
		'/accounts/{account_id}/messages',
		z.strictObject({
			account_id: segment,
			body: inputMessageParams.refine(
				(v) => !!v.body?.trim() || !!v.attachments?.length,
				'Provide text or attachments',
			),
		}),
		outputMessage,
		'Create a message.',
		'destructive',
	),
	'phoneNumbers.get': operation(
		'phoneNumbers.get',
		'GET',
		'/phone_numbers/{id}',
		z.strictObject({ id: segment }),
		outputPhoneNumber,
		'Retrieve a phone number.',
		'read',
	),
	'phoneNumbers.list': operation(
		'phoneNumbers.list',
		'GET',
		'/accounts/{account_id}/phone_numbers',
		z
			.strictObject({
				account_id: segment,
				after: z.string().optional(),
				before: z.string().optional(),
			})
			.refine((v) => !(v.before && v.after), 'Use only one cursor'),
		outputPhoneNumberList,
		'List phone numbers.',
		'read',
	),
	'phoneNumbers.listAvailable': operation(
		'phoneNumbers.listAvailable',
		'GET',
		'/accounts/{account_id}/available_phone_numbers',
		z
			.strictObject({
				account_id: segment,
				area_code: z
					.string()
					.regex(/^\d{3}$/)
					.optional(),
				country: z.enum(['US', 'CA', 'AU']).optional(),
				type: z.enum(['local', 'toll_free', 'mobile']).optional(),
				after: z.string().optional(),
				before: z.string().optional(),
			})
			.refine((v) => !(v.before && v.after), 'Use only one cursor'),
		outputAvailablePhoneNumberList,
		'List available phone numbers.',
		'read',
	),
	'phoneNumbers.purchase': operation(
		'phoneNumbers.purchase',
		'POST',
		'/accounts/{account_id}/phone_numbers',
		z.strictObject({
			account_id: segment,
			body: inputPhoneNumberPurchaseParams,
		}),
		outputPhoneNumber,
		'Purchase a phone number.',
		'destructive',
	),
	'phoneNumbers.release': operation(
		'phoneNumbers.release',
		'DELETE',
		'/phone_numbers/{id}',
		z.strictObject({ id: segment }),
		outputPhoneNumber,
		'Release a phone number.',
		'destructive',
	),
	'phoneNumbers.update': operation(
		'phoneNumbers.update',
		'PATCH',
		'/phone_numbers/{id}',
		z.strictObject({
			id: segment,
			body: inputPhoneNumberUpdateParams.refine(
				(value) => Object.values(value).some((v) => v !== undefined),
				'Provide a change',
			),
		}),
		outputPhoneNumber,
		'Update a phone number.',
		'write',
	),
	'recordings.delete': operation(
		'recordings.delete',
		'DELETE',
		'/recordings/{id}',
		z.strictObject({ id: segment }),
		outputRecording,
		'Delete a recording.',
		'destructive',
	),
	'recordings.get': operation(
		'recordings.get',
		'GET',
		'/recordings/{id}',
		z.strictObject({ id: segment }),
		outputRecording,
		'Retrieve a recording.',
		'read',
	),
	'recordings.list': operation(
		'recordings.list',
		'GET',
		'/accounts/{account_id}/recordings',
		z
			.strictObject({
				account_id: segment,
				after: z.string().optional(),
				before: z.string().optional(),
			})
			.refine((v) => !(v.before && v.after), 'Use only one cursor'),
		outputRecordingList,
		'List recordings.',
		'read',
	),
	'tollFreeCampaigns.create': operation(
		'tollFreeCampaigns.create',
		'POST',
		'/accounts/{account_id}/toll_free_campaigns',
		z.strictObject({ account_id: segment, body: inputTollFreeCampaignParams }),
		outputTollFreeCampaign,
		'Create a toll-free campaign.',
		'destructive',
	),
	'tollFreeCampaigns.get': operation(
		'tollFreeCampaigns.get',
		'GET',
		'/toll_free_campaigns/{campaign_id}',
		z.strictObject({ campaign_id: segment }),
		outputTollFreeCampaign,
		'Retrieve a toll-free campaign.',
		'read',
	),
	'tollFreeCampaigns.list': operation(
		'tollFreeCampaigns.list',
		'GET',
		'/accounts/{account_id}/toll_free_campaigns',
		z
			.strictObject({
				account_id: segment,
				after: z.string().optional(),
				before: z.string().optional(),
			})
			.refine((v) => !(v.before && v.after), 'Use only one cursor'),
		outputTollFreeCampaignList,
		'List toll-free campaigns.',
		'read',
	),
	'tollFreeCampaigns.update': operation(
		'tollFreeCampaigns.update',
		'PATCH',
		'/toll_free_campaigns/{campaign_id}',
		z.strictObject({
			campaign_id: segment,
			body: inputTollFreeCampaignUpdateParams.refine(
				(value) => Object.values(value).some((v) => v !== undefined),
				'Provide a change',
			),
		}),
		outputTollFreeCampaign,
		'Update a toll-free campaign.',
		'destructive',
	),
	'users.create': operation(
		'users.create',
		'POST',
		'/accounts/{account_id}/users',
		z.strictObject({ account_id: segment, body: inputUserParams }),
		outputUser,
		'Create a user.',
		'write',
	),
	'users.delete': operation(
		'users.delete',
		'DELETE',
		'/users/{id}',
		z.strictObject({ id: segment }),
		outputUser,
		'Delete a user.',
		'destructive',
	),
	'users.get': operation(
		'users.get',
		'GET',
		'/users/{id}',
		z.strictObject({ id: segment }),
		outputUser,
		'Retrieve a user.',
		'read',
	),
	'users.list': operation(
		'users.list',
		'GET',
		'/accounts/{account_id}/users',
		z
			.strictObject({
				account_id: segment,
				after: z.string().optional(),
				before: z.string().optional(),
			})
			.refine((v) => !(v.before && v.after), 'Use only one cursor'),
		outputUserList,
		'List users.',
		'read',
	),
	'users.update': operation(
		'users.update',
		'PATCH',
		'/users/{id}',
		z.strictObject({
			id: segment,
			body: inputUserParams.refine(
				(value) => Object.values(value).some((v) => v !== undefined),
				'Provide a change',
			),
		}),
		outputUser,
		'Update a user.',
		'write',
	),
};
export const surgeEndpoints = {
	accounts: {
		archive: operations['accounts.archive'].endpoint,
		checkStatus: operations['accounts.checkStatus'].endpoint,
		create: operations['accounts.create'].endpoint,
		get: operations['accounts.get'].endpoint,
		getUsage: operations['accounts.getUsage'].endpoint,
		list: operations['accounts.list'].endpoint,
		update: operations['accounts.update'].endpoint,
	},
	audiences: {
		addContact: operations['audiences.addContact'].endpoint,
		create: operations['audiences.create'].endpoint,
		listContacts: operations['audiences.listContacts'].endpoint,
	},
	blasts: { send: operations['blasts.send'].endpoint },
	blockedContacts: {
		create: operations['blockedContacts.create'].endpoint,
		delete: operations['blockedContacts.delete'].endpoint,
		list: operations['blockedContacts.list'].endpoint,
	},
	campaigns: {
		create: operations['campaigns.create'].endpoint,
		get: operations['campaigns.get'].endpoint,
		list: operations['campaigns.list'].endpoint,
		resendVerification: operations['campaigns.resendVerification'].endpoint,
		update: operations['campaigns.update'].endpoint,
	},
	contacts: {
		create: operations['contacts.create'].endpoint,
		get: operations['contacts.get'].endpoint,
		list: operations['contacts.list'].endpoint,
		update: operations['contacts.update'].endpoint,
	},
	messages: {
		get: operations['messages.get'].endpoint,
		list: operations['messages.list'].endpoint,
		send: operations['messages.send'].endpoint,
	},
	phoneNumbers: {
		get: operations['phoneNumbers.get'].endpoint,
		list: operations['phoneNumbers.list'].endpoint,
		listAvailable: operations['phoneNumbers.listAvailable'].endpoint,
		purchase: operations['phoneNumbers.purchase'].endpoint,
		release: operations['phoneNumbers.release'].endpoint,
		update: operations['phoneNumbers.update'].endpoint,
	},
	recordings: {
		delete: operations['recordings.delete'].endpoint,
		get: operations['recordings.get'].endpoint,
		list: operations['recordings.list'].endpoint,
	},
	tollFreeCampaigns: {
		create: operations['tollFreeCampaigns.create'].endpoint,
		get: operations['tollFreeCampaigns.get'].endpoint,
		list: operations['tollFreeCampaigns.list'].endpoint,
		update: operations['tollFreeCampaigns.update'].endpoint,
	},
	users: {
		create: operations['users.create'].endpoint,
		delete: operations['users.delete'].endpoint,
		get: operations['users.get'].endpoint,
		list: operations['users.list'].endpoint,
		update: operations['users.update'].endpoint,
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
export const surgeEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const surgeEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const surgeEndpointInputSchemas = project('input');
export const surgeEndpointOutputSchemas = project('output');

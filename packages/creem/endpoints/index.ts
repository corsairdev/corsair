import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { CreemContext } from '../index';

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
		CreemContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success)
			throw new Error(
				'Invalid Creem ' +
					id +
					' input at ' +
					(parsed.error.issues[0]?.path.join('.') || 'root'),
			);

		// The validated shapes differ. Extract only the local storage flag and
		// leave all operation-specific fields intact for the transport.
		const args: Record<string, unknown> = parsed.data;
		const { replaceSigningSecret, ...request } = args;
		if (replaceSigningSecret) {
			// The provider returns this secret only once. Verify storage before creating anything.
			if (
				!ctx.keys?.set_webhook_signature ||
				!ctx.keys.get_webhook_signature ||
				!(await ctx.keys.get_dek?.().catch(() => undefined))
			) {
				throw new Error(
					'Set up account encryption before storing a webhook secret',
				);
			}
		}
		const response = await send(ctx.key, method, path, request);

		// The provider issues this secret once. Keep it even if a new metadata
		// value is rejected by the public response schema.
		if (replaceSigningSecret && ctx.keys) {
			const signing = z
				.object({ secret: z.string().refine((s) => s.trim().length > 0) })
				.safeParse(response);
			if (!signing.success)
				throw new Error(
					'Webhook created without a signing secret. Check the provider dashboard before retrying.',
				);
			const endpointId = z
				.object({ id: z.string().regex(/^wh_[A-Za-z0-9_-]{1,128}$/) })
				.safeParse(response);
			const label =
				endpointId.success && endpointId.data.id !== signing.data.secret
					? ' (' + endpointId.data.id + ')'
					: '';
			try {
				await ctx.keys.set_webhook_signature(signing.data.secret);

				// A disconnected account may update zero rows without a database error.
				if ((await ctx.keys.get_webhook_signature()) !== signing.data.secret)
					throw new Error('Signature was not persisted');
			} catch {
				throw new Error(
					'Webhook created' +
						label +
						' but signing secret storage failed. Check the provider dashboard before retrying.',
				);
			}
		}
		const result = output.safeParse(response);
		if (!result.success) {
			if (replaceSigningSecret)
				throw new Error(
					'Webhook created and signing secret stored, but response metadata was invalid. Check the provider dashboard before retrying.',
				);
			throw new Error('Invalid Creem ' + id + ' response');
		}
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel };
}
const segment = z
	.string()
	.trim()
	.min(1)
	.refine((value) => value !== '.' && value !== '..', 'Use a resource ID');
const inputAcknowledgeWebhookEventRequestEntity = z.strictObject({
	status_code: z.number().min(100).max(599),
	response_body: z.string().optional(),
});
const outputWebhookEventAckEntity = z.object({
	id: z.string(),
	object: z.string(),
	success: z.boolean(),
});
const inputActivateLicenseRequestEntity = z.strictObject({
	key: z.string(),
	instance_name: z.string(),
});
const outputEnvironmentMode = z.enum(['test', 'prod', 'sandbox']);
const outputLicenseStatus = z.enum([
	'inactive',
	'active',
	'expired',
	'disabled',
]);
const outputLicenseInstanceEntity = z.object({
	id: z.string(),
	mode: outputEnvironmentMode,
	object: z.string(),
	name: z.string(),
	status: z.enum(['active', 'deactivated']),
	created_at: z.string(),
});
const outputLicenseEntity = z.object({
	id: z.string(),
	mode: outputEnvironmentMode,
	object: z.string(),
	product_id: z.string(),
	status: outputLicenseStatus,
	activation: z.number(),
	activation_limit: z.number().nullable().optional(),
	expires_at: z.string().nullable().optional(),
	created_at: z.string(),
	instance: outputLicenseInstanceEntity.nullable().optional(),
});
const inputProductGroupProductIdReferenceEntity = z.strictObject({
	id: z.string(),
});
const inputProductGroupProductExternalIdReferenceEntity = z.strictObject({
	external_id: z.string(),
});
const outputProductGroupProductEntity = z.object({
	id: z.string(),
	external_id: z.string().nullable(),
});
const outputProductGroupEntity = z.object({
	id: z.string(),
	mode: outputEnvironmentMode,
	object: z.string(),
	name: z.string(),
	description: z.string().nullable(),
	external_id: z.string().nullable(),
	products: z.array(outputProductGroupProductEntity),
	upgrades_enabled: z.boolean(),
	upgrade_behavior: z
		.enum([
			'proration-charge-immediately',
			'proration-charge',
			'proration-none',
		])
		.nullable(),
	upsells_enabled: z.boolean(),
	is_active: z.boolean(),
	created_at: z.string(),
	updated_at: z.string(),
});
const outputFilterClauseApiResponseDto = z.object({
	property: z.string(),
	operator: z.string(),
	value: z.union([z.string(), z.number(), z.boolean()]),
});
const outputMeterFilterApiResponseDto = z.object({
	conjunction: z.enum(['and', 'or']),
	clauses: z.array(outputFilterClauseApiResponseDto),
});
const outputMeterApiResponseDto = z.object({
	id: z.string(),
	store_id: z.string(),
	name: z.string(),
	event_name: z.string(),
	aggregation: z.enum(['count', 'sum', 'average', 'min', 'max', 'unique']),
	aggregation_property: z.string().nullable(),
	filter: outputMeterFilterApiResponseDto,
	unit_label: z.string(),
	status: z.enum(['active', 'archived']),
	external_id: z.string().nullable(),
	locked: z.boolean(),
	created_at: z.string(),
	updated_at: z.string(),
});
const outputProductFeatureType = z.enum([
	'custom',
	'file',
	'licenseKey',
	'customerCredits',
	'githubRepository',
]);
const outputCustomerCreditsFeatureEntity = z.object({
	amount: z.string(),
	unit_label: z.string().nullable().optional(),
	bucket_name: z.string().nullable().optional(),
	requires_moderation: z.boolean().optional(),
	resets_each_period: z.boolean().optional(),
});
const outputLicenseKeyExpiryInterval = z.enum(['day', 'month', 'year']);
const outputLicenseKeyExpiryEntity = z.object({
	interval: outputLicenseKeyExpiryInterval,
	interval_count: z.int(),
});
const outputLicenseKeyFeatureEntity = z.object({
	activation_limit: z.int().nullable(),
	expiry: z.union([
		outputLicenseKeyExpiryEntity,
		z.record(z.string(), z.json()).nullable(),
	]),
});
const outputProductFeatureFileEntity = z.object({
	id: z.string(),
	file_name: z.string(),
	type: z.string(),
	size: z.int(),
	sha256: z.string().nullable(),
});
const outputProductFileFeatureEntity = z.object({
	files: z.array(outputProductFeatureFileEntity),
});
const outputFeatureEntity = z.object({
	id: z.string(),
	type: outputProductFeatureType,
	description: z.string(),
	external_id: z.string().nullable(),
	customer_credits: outputCustomerCreditsFeatureEntity.nullable().optional(),
	license_key: outputLicenseKeyFeatureEntity.optional(),
	private_note: z.string().optional(),
	file: outputProductFileFeatureEntity.optional(),
});
const outputUsagePriceSettlementMode = z.enum(['prepaid', 'postpaid']);
const outputUsagePriceTargetAccount = z.enum(['shared', 'per_unit']);
const outputUsagePriceTrialUsageMode = z.enum(['free', 'accrue']);
const outputUsagePriceEntity = z.object({
	id: z.string(),
	meter_id: z.string(),
	unit_price: z.number(),
	free_allowance: z.int(),
	cap: z.int().nullable().optional(),
	settlement_mode: outputUsagePriceSettlementMode,
	target_account: outputUsagePriceTargetAccount,
	target_account_name: z.string().nullable().optional(),
	trial_usage_mode: outputUsagePriceTrialUsageMode,
});
const outputProductBillingType = z.enum(['recurring', 'onetime']);
const outputProductBillingPeriod = z.enum([
	'every-month',
	'every-three-months',
	'every-six-months',
	'every-year',
	'every-day',
	'once',
	'custom',
]);
const outputProductStatus = z.enum(['active', 'archived']);
const outputTaxMode = z.enum(['inclusive', 'exclusive']);
const outputTaxCategory = z.enum(['saas', 'digital-goods-service', 'ebooks']);
const outputCustomFieldType = z.enum(['text', 'checkbox']);
const outputText = z
	.object({
		max_length: z.number().nullable().optional(),
		minimum_length: z.number().nullable().optional(),
		value: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputCheckbox = z
	.object({
		label: z.string().nullable().optional(),
		value: z.boolean().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputCustomField = z.object({
	key: z.string().optional(),
	type: outputCustomFieldType,
	label: z.string(),
	optional: z.boolean().nullable().optional(),
	text: outputText.nullable().optional(),
	checkbox: outputCheckbox.nullable().optional(),
});
const outputProductEntity = z.object({
	id: z.string(),
	mode: outputEnvironmentMode,
	object: z.string(),
	name: z.string(),
	description: z.string(),
	image_url: z.string().optional(),
	image_urls: z.array(z.string()).optional(),
	features: z.array(outputFeatureEntity).optional(),
	usage_prices: z.array(outputUsagePriceEntity).optional(),
	price: z.number(),
	currency: z.string(),
	billing_type: outputProductBillingType,
	billing_period: outputProductBillingPeriod,
	recurring_interval: z.string().nullable().optional(),
	recurring_interval_count: z.int().nullable().optional(),
	trial_period_days: z.int().nullable().optional(),
	trial_price: z.int().nullable().optional(),
	pay_what_you_want: z.boolean().optional(),
	suggested_price: z.number().nullable().optional(),
	status: outputProductStatus,
	tax_mode: outputTaxMode,
	business_net_pricing: z.boolean().optional(),
	tax_category: outputTaxCategory,
	product_url: z.string().optional(),
	default_success_url: z.string().nullable().optional(),
	custom_fields: z.array(outputCustomField).nullable().optional(),
	abandoned_cart_recovery_enabled: z.boolean().optional(),
	cancel_reason_email_enabled: z.boolean().optional(),
	external_id: z.string().nullable(),
	metadata: z.record(z.string(), z.json()).nullable(),
	created_at: z.string(),
	updated_at: z.string(),
});
const inputProductCurrency = z.enum(['EUR', 'USD']);
const inputProductRequestBillingType = z.enum(['recurring', 'onetime']);
const inputProductRequestBillingPeriod = z.enum([
	'once',
	'every-day',
	'every-month',
	'every-three-months',
	'every-six-months',
	'every-year',
	'custom',
]);
const inputProductRequestRecurringInterval = z.enum([
	'day',
	'week',
	'month',
	'year',
]);
const inputTaxMode = z.enum(['inclusive', 'exclusive']);
const inputUsagePriceSettlementMode = z.enum(['prepaid', 'postpaid']);
const inputUsagePriceTargetAccount = z.enum(['shared', 'per_unit']);
const inputUsagePriceTrialUsageMode = z.enum(['free', 'accrue']);
const inputUsagePriceRequestEntity = z.strictObject({
	id: z.string().optional(),
	meter_id: z.string().optional(),
	meter_external_id: z.string().optional(),
	unit_price: z.number(),
	free_allowance: z.int().optional(),
	cap: z.int().nullable().optional(),
	settlement_mode: inputUsagePriceSettlementMode,
	target_account: inputUsagePriceTargetAccount.optional(),
	target_account_name: z.string().nullable().optional(),
	trial_usage_mode: inputUsagePriceTrialUsageMode.optional(),
});
const inputProductFeatureRequestType = z.enum(['customerCredits']);
const inputCustomerCreditsFeatureEntity = z.strictObject({
	amount: z.string(),
	unit_label: z.string().nullable().optional(),
	bucket_name: z.string().nullable().optional(),
	requires_moderation: z.boolean().optional(),
	resets_each_period: z.boolean().optional(),
});
const inputProductFeatureRequestEntity = z.strictObject({
	id: z.string().optional(),
	external_id: z.string().nullable().optional(),
	type: inputProductFeatureRequestType,
	description: z.string(),
	customer_credits: inputCustomerCreditsFeatureEntity,
});
const inputProductLicenseKeyFeatureRequestType = z.enum(['licenseKey']);
const inputLicenseKeyExpiryInterval = z.enum(['day', 'month', 'year']);
const inputLicenseKeyExpiryEntity = z.strictObject({
	interval: inputLicenseKeyExpiryInterval,
	interval_count: z.int().min(1).max(10000),
});
const inputLicenseKeyFeatureEntity = z.strictObject({
	activation_limit: z.int().min(0).max(2147483647).nullable(),
	expiry: z.union([
		inputLicenseKeyExpiryEntity,
		z.record(z.string(), z.json()).nullable(),
	]),
});
const inputProductLicenseKeyFeatureRequestEntity = z.strictObject({
	id: z.string().optional(),
	external_id: z.string().nullable().optional(),
	type: inputProductLicenseKeyFeatureRequestType,
	description: z.string(),
	license_key: inputLicenseKeyFeatureEntity,
});
const inputProductPrivateNoteFeatureRequestType = z.enum(['custom']);
const inputProductPrivateNoteFeatureRequestEntity = z.strictObject({
	id: z.string().optional(),
	external_id: z.string().nullable().optional(),
	type: inputProductPrivateNoteFeatureRequestType,
	description: z.string(),
	private_note: z.string(),
});
const inputProductFileFeatureRequestType = z.enum(['file']);
const inputProductFeatureFileRequestEntity = z.strictObject({
	id: z.string(),
	file_name: z.string().optional(),
	type: z.string().optional(),
	size: z.int().optional(),
	sha256: z.string().nullable().optional(),
});
const inputProductFileFeatureFilesRequestEntity = z.strictObject({
	files: z.array(inputProductFeatureFileRequestEntity),
});
const inputProductFileFeatureRequestEntity = z.strictObject({
	id: z.string().optional(),
	external_id: z.string().nullable().optional(),
	type: inputProductFileFeatureRequestType,
	description: z.string(),
	file: inputProductFileFeatureFilesRequestEntity,
});
// A feature's external ID is an opaque JSON field. Preserve the original bytes.
const featureExternalId = z
	.string()
	.refine((value) => value.trim().length > 0, 'Provide a feature external ID');
const inputProductFeatureDeletionRequestEntity = z
	.strictObject({
		id: segment.optional(),
		external_id: featureExternalId.optional(),
		type: z.string().optional(),
		deleted: z.literal(true),
	})
	.refine(
		(v) => !!v.id || !!v.external_id,
		'Provide a feature ID or external ID',
	);
const inputCustomFieldRequestType = z.enum(['text', 'checkbox']);
const inputTextFieldConfig = z.strictObject({
	max_length: z.number().optional(),
	min_length: z.number().optional(),
});
const inputCheckboxFieldConfig = z.strictObject({
	label: z.string().optional(),
});
const inputCustomFieldRequestEntity = z.strictObject({
	type: inputCustomFieldRequestType,
	key: z.string().max(200),
	label: z.string().max(50),
	optional: z.boolean().optional(),
	text: inputTextFieldConfig.optional(),
	checkbox: inputCheckboxFieldConfig.optional(),
});
const inputProductStatus = z.enum(['active', 'archived']);
const inputUpdateProductRequestEntity = z.strictObject({
	name: z.string().optional(),
	description: z.string().optional(),
	image_url: z.string().optional(),
	image_urls: z.array(z.string()).nullish(),
	default_success_url: z.string().optional(),
	external_id: z.string().nullable().optional(),
	metadata: z.record(z.string(), z.json()).nullable().optional(),
	price: z.int().optional(),
	currency: inputProductCurrency.optional(),
	billing_type: inputProductRequestBillingType.optional(),
	billing_period: inputProductRequestBillingPeriod.optional(),
	recurring_interval: inputProductRequestRecurringInterval.optional(),
	recurring_interval_count: z.int().optional(),
	tax_mode: inputTaxMode.optional(),
	business_net_pricing: z.boolean().optional(),
	trial_period_days: z.int().nullable().optional(),
	trial_price: z.int().nullable().optional(),
	pay_what_you_want: z.boolean().optional(),
	suggested_price: z.int().nullable().optional(),
	usage_prices: z.array(inputUsagePriceRequestEntity).optional(),
	features: z
		.array(
			z.union([
				inputProductFeatureRequestEntity,
				inputProductLicenseKeyFeatureRequestEntity,
				inputProductPrivateNoteFeatureRequestEntity,
				inputProductFileFeatureRequestEntity,
				inputProductFeatureDeletionRequestEntity,
			]),
		)
		.optional(),
	custom_fields: z.array(inputCustomFieldRequestEntity).nullable().optional(),
	abandoned_cart_recovery_enabled: z.boolean().optional(),
	cancel_reason_email_enabled: z.boolean().optional(),
	status: inputProductStatus.optional(),
});
const outputProductWriteImpactEntity = z.object({
	total: z.int(),
	by_status: z.record(z.string(), z.int()),
	unsettled_postpaid_usage: z.int().optional(),
	auto_recharge_consents: z.int().optional(),
});
const outputProductWriteChangeEntity = z.object({
	path: z.string(),
	from: z
		.union([
			z.string(),
			z.number(),
			z.boolean(),
			z.array(z.json()),
			z.record(z.string(), z.json()),
		])
		.nullable(),
	to: z
		.union([
			z.string(),
			z.number(),
			z.boolean(),
			z.array(z.json()),
			z.record(z.string(), z.json()),
		])
		.nullable(),
	impact: outputProductWriteImpactEntity.optional(),
});
const outputProductWriteSubscriptionCountsEntity = z.object({
	total: z.int(),
	by_status: z.record(z.string(), z.int()),
});
const outputProductWriteWarningEntity = z.object({
	key: z.string().optional(),
	code: z.string(),
	path: z.string(),
	impact: outputProductWriteSubscriptionCountsEntity.optional(),
});
const outputProductWritePriceVersionEntity = z.object({
	created: z.boolean(),
	previous_price_id: z.string().nullable(),
	new_price_id: z.string(),
	subscriptions_on_older_prices:
		outputProductWriteSubscriptionCountsEntity.optional(),
});
const outputProductWriteResultEntity = z.object({
	result: z.string(),
	dry_run: z.boolean(),
	changes: z.array(outputProductWriteChangeEntity),
	warnings: z.array(outputProductWriteWarningEntity),
	price_version: outputProductWritePriceVersionEntity.optional(),
});
const outputProductWriteResponseEntity = z.object({
	id: z.string(),
	mode: outputEnvironmentMode,
	object: z.string(),
	name: z.string(),
	description: z.string(),
	image_url: z.string().optional(),
	image_urls: z.array(z.string()).optional(),
	features: z.array(outputFeatureEntity).optional(),
	usage_prices: z.array(outputUsagePriceEntity).optional(),
	price: z.number(),
	currency: z.string(),
	billing_type: outputProductBillingType,
	billing_period: outputProductBillingPeriod,
	recurring_interval: z.string().nullable().optional(),
	recurring_interval_count: z.int().nullable().optional(),
	trial_period_days: z.int().nullable().optional(),
	trial_price: z.int().nullable().optional(),
	pay_what_you_want: z.boolean().optional(),
	suggested_price: z.number().nullable().optional(),
	status: outputProductStatus,
	tax_mode: outputTaxMode,
	business_net_pricing: z.boolean().optional(),
	tax_category: outputTaxCategory,
	product_url: z.string().optional(),
	default_success_url: z.string().nullable().optional(),
	custom_fields: z.array(outputCustomField).nullable().optional(),
	abandoned_cart_recovery_enabled: z.boolean().optional(),
	cancel_reason_email_enabled: z.boolean().optional(),
	external_id: z.string().nullable(),
	metadata: z.record(z.string(), z.json()).nullable(),
	created_at: z.string(),
	updated_at: z.string(),
	write_result: outputProductWriteResultEntity,
});
const inputCancelSubscriptionRequestEntity = z.strictObject({
	mode: z.enum(['immediate', 'scheduled']).optional(),
	onExecute: z.enum(['cancel', 'pause']).optional(),
});
const outputCustomerEntity = z.object({
	id: z.string(),
	mode: outputEnvironmentMode,
	object: z.string(),
	email: z.string(),
	name: z.string().nullable().optional(),
	metadata: z.record(z.string(), z.json()).nullable().optional(),
	country: z.string().nullable(),
	external_id: z.string().nullable().optional(),
	created_at: z.string(),
	updated_at: z.string(),
});
const outputSubscriptionItemEntity = z.object({
	id: z.string(),
	mode: outputEnvironmentMode,
	object: z.string(),
	product_id: z.string().optional(),
	price_id: z.string().optional(),
	units: z.number().nullable().optional(),
});
const outputSubscriptionCollectionMethod = z.enum(['charge_automatically']);
const outputSubscriptionStatus = z.enum([
	'incomplete',
	'expired',
	'error',
	'active',
	'canceled',
	'unpaid',
	'paused',
	'trialing',
	'scheduled_cancel',
	'past_due',
]);
const outputTransactionType = z.enum(['payment', 'invoice']);
const outputTransactionStatus = z.enum([
	'pending',
	'paid',
	'refunded',
	'partialRefund',
	'chargedBack',
	'chargeback',
	'uncollectible',
	'declined',
	'canceled',
	'void',
]);
const outputTransactionEntity = z.object({
	id: z.string(),
	mode: outputEnvironmentMode,
	object: z.string(),
	amount: z.number(),
	amount_paid: z.number().nullable().optional(),
	discount_amount: z.number().nullable().optional(),
	currency: z.string(),
	type: outputTransactionType,
	tax_country: z.string().nullable().optional(),
	tax_amount: z.number().nullable().optional(),
	status: outputTransactionStatus,
	refunded_amount: z.number().nullable().optional(),
	order: z.string().nullable().optional(),
	subscription: z.string().nullable().optional(),
	customer: z.string().nullable().optional(),
	description: z.string().optional(),
	period_start: z.number().optional(),
	period_end: z.number().optional(),
	created_at: z.number(),
});
const outputSubscriptionEntity = z.object({
	id: z.string(),
	mode: outputEnvironmentMode,
	object: z.string(),
	product: z.union([outputProductEntity, z.string()]),
	customer: z.union([outputCustomerEntity, z.string()]),
	items: z.array(outputSubscriptionItemEntity).optional(),
	collection_method: outputSubscriptionCollectionMethod,
	status: outputSubscriptionStatus,
	last_transaction_id: z.string().optional(),
	last_transaction: outputTransactionEntity.optional(),
	last_transaction_date: z.string().optional(),
	next_transaction_date: z.string().optional(),
	current_period_start_date: z.string().optional(),
	current_period_end_date: z.string().optional(),
	canceled_at: z.string().nullable().optional(),
	created_at: z.string(),
	updated_at: z.string(),
	discount: z
		.object({
			id: z.string().optional(),
			discountCode: z.string().optional(),
			name: z.string().optional(),
			type: z.enum(['percentage', 'fixed']).optional(),
			amount: z.number().optional(),
			duration: z.enum(['forever', 'once', 'repeating']).optional(),
			durationInMonths: z.number().optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
		.optional(),
	metadata: z.record(z.string(), z.json()).optional(),
	recovered: z.boolean().optional(),
});
const outputAccountResponseDto = z.object({
	id: z.string(),
	store_id: z.string(),
	customer_id: z.string(),
	name: z.string(),
	unit_label: z.string(),
	status: z.enum(['active', 'frozen', 'closed']),
	created_at: z.string(),
	updated_at: z.string(),
});
const inputCreateAffiliateInviteRequestEntity = z.strictObject({
	email: z.string(),
	name: z.string(),
	program_id: z.string().nullable().optional(),
});
const outputAffiliateInviteEntity = z.object({
	id: z.string(),
	mode: outputEnvironmentMode,
	object: z.string(),
	email: z.string(),
	name: z.string().nullable().optional(),
	status: z.string(),
	created_at: z.number(),
});
const outputPaginationEntity = z.object({
	total_records: z.number(),
	total_pages: z.number(),
	current_page: z.number(),
	next_page: z.number().nullable(),
	prev_page: z.number().nullable(),
});
const outputAffiliateInviteListEntity = z.object({
	items: z.array(outputAffiliateInviteEntity),
	pagination: outputPaginationEntity,
});
const inputCustomerRequestEntity = z.strictObject({
	id: z.string().optional(),
	email: z.string().optional(),
	name: z.string().optional(),
});
const inputCreateCheckoutRequest = z.strictObject({
	request_id: z.string().optional(),
	product_id: z.string(),
	units: z.number().optional(),
	custom_price: z.int().optional(),
	trial_period_days: z.int().min(1).max(400).optional(),
	discount_code: z.string().optional(),
	affiliate_code: z.string().optional(),
	customer: inputCustomerRequestEntity.optional(),
	custom_fields: z.array(inputCustomFieldRequestEntity).optional(),
	custom_field: z.array(inputCustomFieldRequestEntity).optional(),
	success_url: z.string().optional(),
	metadata: z.record(z.string(), z.json()).optional(),
});
const outputOrderStatus = z.enum(['pending', 'paid']);
const outputOrderType = z.enum(['recurring', 'onetime']);
const outputOrderEntity = z.object({
	id: z.string(),
	mode: outputEnvironmentMode,
	object: z.string(),
	customer: z.string().nullable().optional(),
	product: z.string(),
	transaction: z.string().nullable().optional(),
	discount: z.string().nullable().optional(),
	amount: z.number(),
	sub_total: z.number().optional(),
	tax_amount: z.number().optional(),
	discount_amount: z.number().optional(),
	amount_due: z.number().optional(),
	amount_paid: z.number().optional(),
	currency: z.string(),
	fx_amount: z.number().nullable().optional(),
	fx_currency: z.string().nullable().optional(),
	fx_rate: z.number().nullable().optional(),
	status: outputOrderStatus,
	type: outputOrderType,
	affiliate: z.string().nullable().optional(),
	created_at: z.string(),
	updated_at: z.string(),
	recovered: z.boolean().optional(),
});
const outputFeatureFileEntity = z.object({
	id: z.string(),
	file_name: z.string(),
	url: z.string(),
	type: z.string(),
	size: z.number(),
});
const outputFileFeatureEntity = z.object({
	files: z.array(outputFeatureFileEntity),
});
const outputProductFeatureEntity = z
	.object({
		id: z.string().nullable().optional(),
		description: z.string().nullable().optional(),
		type: outputProductFeatureType.nullable().optional(),
		private_note: z.string().nullable().optional(),
		file: outputFileFeatureEntity.nullable().optional(),
		license_key: outputLicenseEntity.nullable().optional(),
		customer_credits: outputCustomerCreditsFeatureEntity.nullable().optional(),
		license: outputLicenseEntity.nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputCheckoutEntity = z.object({
	id: z.string(),
	mode: outputEnvironmentMode,
	object: z.string(),
	status: z.enum(['pending', 'processing', 'completed', 'expired']),
	request_id: z.string().optional(),
	product: z.union([z.string(), outputProductEntity]),
	units: z.number().optional(),
	custom_price: z.int().optional(),
	trial_period_days: z.int().optional(),
	order: outputOrderEntity.optional(),
	subscription: z.union([z.string(), outputSubscriptionEntity]).optional(),
	customer: z.union([z.string(), outputCustomerEntity]).optional(),
	custom_fields: z.array(outputCustomField).optional(),
	checkout_url: z.string().optional(),
	success_url: z.string().nullable().optional(),
	license_keys: z.array(outputLicenseEntity).optional(),
	feature: outputProductFeatureEntity.optional(),
	metadata: z.record(z.string(), z.json()).optional(),
	discount: z
		.object({
			id: z.string().optional(),
			discountCode: z.string().optional(),
			name: z.string().optional(),
			type: z.enum(['percentage', 'fixed']).optional(),
			amount: z.number().optional(),
			duration: z.enum(['forever', 'once', 'repeating']).optional(),
			durationInMonths: z.number().optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
		.optional(),
});
const inputCreateAccountDto = z.strictObject({
	name: z.string().max(100).optional(),
	customer_id: z.string(),
	unit_label: z.string().optional(),
	initial_balance: z.string().optional(),
});
const outputAccountListResponseDto = z.object({
	object: z.string(),
	data: z.array(outputAccountResponseDto),
	has_more: z.boolean(),
});
const inputCreateCustomerRequestEntity = z.strictObject({
	email: z.string(),
	name: z.string().optional(),
	metadata: z.record(z.string(), z.json()).optional(),
	external_id: z.string().optional(),
	country: z.string().optional(),
	suppress_test_mode_emails: z.boolean().optional(),
});
const inputUpdateCustomerRequestEntity = z.strictObject({
	customer_id: z.string(),
	name: z.string().optional(),
	email: z.string().optional(),
	metadata: z.record(z.string(), z.json()).optional(),
	external_id: z.string().nullable().optional(),
	country: z.string().optional(),
	suppress_test_mode_emails: z.boolean().optional(),
});
const inputCreateCustomerPortalLinkRequestEntity = z.strictObject({
	customer_id: z.string(),
});
const outputCustomerLinksEntity = z.object({
	customer_portal_link: z.string(),
});
const inputDiscountType = z.enum(['percentage', 'fixed']);
const inputCouponDurationType = z.enum(['forever', 'once', 'repeating']);
const inputCreateDiscountRequestEntity = z.strictObject({
	name: z.string().optional(),
	code: z.string().optional(),
	type: inputDiscountType.optional(),
	amount: z.number().optional(),
	currency: z.string().optional(),
	percentage: z.number().optional(),
	expiry_date: z.iso.datetime({ offset: true }).optional(),
	max_redemptions: z.number().optional(),
	duration: inputCouponDurationType.optional(),
	duration_in_months: z.number().optional(),
	applies_to_products: z.array(z.string()).optional(),
	applies_to_product_external_ids: z.array(z.string()).optional(),
	external_id: z.string().optional(),
});
const outputDiscountWriteChangeEntity = z.object({
	path: z.string(),
	from: z
		.union([
			z.string(),
			z.number(),
			z.boolean(),
			z.array(z.json()),
			z.record(z.string(), z.json()),
		])
		.nullable(),
	to: z
		.union([
			z.string(),
			z.number(),
			z.boolean(),
			z.array(z.json()),
			z.record(z.string(), z.json()),
		])
		.nullable(),
});
const outputDiscountWriteWarningEntity = z.object({
	code: z.string(),
	path: z.string(),
});
const outputDiscountWriteResultEntity = z.object({
	result: z.string(),
	dry_run: z.boolean(),
	changes: z.array(outputDiscountWriteChangeEntity),
	warnings: z.array(outputDiscountWriteWarningEntity),
});
const outputDiscountWriteResponseEntity = z.object({
	id: z.string(),
	mode: outputEnvironmentMode,
	object: z.string(),
	status: z.enum(['deleted', 'active', 'draft', 'expired', 'scheduled']),
	name: z.string(),
	code: z.string(),
	type: z.enum(['percentage', 'fixed']),
	amount: z.number().optional(),
	currency: z.string().optional(),
	percentage: z.number().optional(),
	expiry_date: z.string().optional(),
	max_redemptions: z.number().optional(),
	duration: z.enum(['forever', 'once', 'repeating']).optional(),
	duration_in_months: z.number().optional(),
	applies_to_products: z.array(z.string()).optional(),
	redeem_count: z.number().optional(),
	external_id: z.string().nullable(),
	write_result: outputDiscountWriteResultEntity,
});
const outputDiscountEntity = z.object({
	id: z.string(),
	mode: outputEnvironmentMode,
	object: z.string(),
	status: z.enum(['deleted', 'active', 'draft', 'expired', 'scheduled']),
	name: z.string(),
	code: z.string(),
	type: z.enum(['percentage', 'fixed']),
	amount: z.number().optional(),
	currency: z.string().optional(),
	percentage: z.number().optional(),
	expiry_date: z.string().optional(),
	max_redemptions: z.number().optional(),
	duration: z.enum(['forever', 'once', 'repeating']).optional(),
	duration_in_months: z.number().optional(),
	applies_to_products: z.array(z.string()).optional(),
	redeem_count: z.number().optional(),
	external_id: z.string().nullable(),
});
const inputFilterClauseApiRequestDto = z.strictObject({
	property: z.string(),
	operator: z.enum([
		'equals',
		'not_equals',
		'gt',
		'gte',
		'lt',
		'lte',
		'contains',
		'not_contains',
	]),
	value: z.union([z.string(), z.number(), z.boolean()]),
});
const inputMeterFilterApiRequestDto = z.strictObject({
	conjunction: z.enum(['and', 'or']),
	clauses: z.array(inputFilterClauseApiRequestDto),
});
const inputCreateMeterApiRequestDto = z.strictObject({
	name: z.string().optional(),
	event_name: z.string().optional(),
	aggregation: z
		.enum(['count', 'sum', 'average', 'min', 'max', 'unique'])
		.optional(),
	aggregation_property: z.string().nullable().optional(),
	filter: inputMeterFilterApiRequestDto.optional(),
	unit_label: z.string().optional(),
	external_id: z.string().optional(),
});
const outputMeterWriteChangeApiResponseDto = z.object({
	path: z.string(),
	from: z
		.union([
			z.string(),
			z.number(),
			z.boolean(),
			z.array(z.json()),
			z.record(z.string(), z.json()),
		])
		.nullable(),
	to: z
		.union([
			z.string(),
			z.number(),
			z.boolean(),
			z.array(z.json()),
			z.record(z.string(), z.json()),
		])
		.nullable(),
});
const outputMeterWriteWarningApiResponseDto = z.object({
	code: z.string(),
	path: z.string(),
});
const outputMeterWriteResultApiResponseDto = z.object({
	result: z.string(),
	dry_run: z.boolean(),
	changes: z.array(outputMeterWriteChangeApiResponseDto),
	warnings: z.array(outputMeterWriteWarningApiResponseDto),
});
const outputMeterWriteApiResponseDto = z.object({
	id: z.string(),
	store_id: z.string(),
	name: z.string(),
	event_name: z.string(),
	aggregation: z.enum(['count', 'sum', 'average', 'min', 'max', 'unique']),
	aggregation_property: z.string().nullable(),
	filter: outputMeterFilterApiResponseDto,
	unit_label: z.string(),
	status: z.enum(['active', 'archived']),
	external_id: z.string().nullable(),
	locked: z.boolean(),
	created_at: z.string(),
	updated_at: z.string(),
	write_result: outputMeterWriteResultApiResponseDto,
});
const outputMeterListApiResponseDto = z.object({
	object: z.string(),
	data: z.array(outputMeterApiResponseDto),
	has_more: z.boolean(),
});
const inputTaxCategory = z.enum(['saas', 'digital-goods-service', 'ebooks']);
const inputCreateProductRequestEntity = z.strictObject({
	name: z.string().optional(),
	description: z.string().optional(),
	image_url: z.string().optional(),
	image_urls: z.array(z.string()).optional(),
	price: z.int().optional(),
	currency: inputProductCurrency.optional(),
	billing_type: inputProductRequestBillingType.optional(),
	billing_period: inputProductRequestBillingPeriod.optional(),
	recurring_interval: inputProductRequestRecurringInterval.optional(),
	recurring_interval_count: z.int().optional(),
	tax_mode: inputTaxMode.optional(),
	business_net_pricing: z.boolean().optional(),
	tax_category: inputTaxCategory.optional(),
	pay_what_you_want: z.boolean().optional(),
	suggested_price: z.int().optional(),
	trial_period_days: z.int().optional(),
	trial_price: z.int().optional(),
	default_success_url: z.string().optional(),
	external_id: z.string().trim().min(1).optional(),
	metadata: z.record(z.string(), z.json()).optional(),
	custom_fields: z.array(inputCustomFieldRequestEntity).optional(),
	custom_field: z.array(inputCustomFieldRequestEntity).optional(),
	abandoned_cart_recovery_enabled: z.boolean().optional(),
	cancel_reason_email_enabled: z.boolean().optional(),
	usage_prices: z.array(inputUsagePriceRequestEntity).optional(),
	features: z
		.array(
			z.union([
				inputProductFeatureRequestEntity,
				inputProductLicenseKeyFeatureRequestEntity,
				inputProductPrivateNoteFeatureRequestEntity,
				inputProductFileFeatureRequestEntity,
				inputProductFeatureDeletionRequestEntity,
			]),
		)
		.optional(),
	status: inputProductStatus.optional(),
});
const inputCreateProductGroupRequestEntity = z.strictObject({
	name: z.string().optional(),
	description: z.string().nullable().optional(),
	external_id: z.string().optional(),
	products: z
		.array(
			z.union([
				inputProductGroupProductIdReferenceEntity,
				inputProductGroupProductExternalIdReferenceEntity,
			]),
		)
		.max(100)
		.optional(),
	upgrades_enabled: z.boolean().optional(),
	upgrade_behavior: z
		.enum([
			'proration-charge-immediately',
			'proration-charge',
			'proration-none',
		])
		.nullable()
		.optional(),
	upsells_enabled: z.boolean().optional(),
	is_active: z.boolean().optional(),
});
const outputProductGroupWriteChangeEntity = z.object({
	path: z.string(),
	from: z
		.union([
			z.string(),
			z.number(),
			z.boolean(),
			z.array(z.json()),
			z.record(z.string(), z.json()),
		])
		.nullable(),
	to: z
		.union([
			z.string(),
			z.number(),
			z.boolean(),
			z.array(z.json()),
			z.record(z.string(), z.json()),
		])
		.nullable(),
});
const outputProductGroupWriteWarningEntity = z.object({
	code: z.string(),
	path: z.string(),
});
const outputProductGroupWriteResultEntity = z.object({
	result: z.string(),
	dry_run: z.boolean(),
	changes: z.array(outputProductGroupWriteChangeEntity),
	warnings: z.array(outputProductGroupWriteWarningEntity),
});
const outputProductGroupWriteResponseEntity = z.object({
	id: z.string(),
	mode: outputEnvironmentMode,
	object: z.string(),
	name: z.string(),
	description: z.string().nullable(),
	external_id: z.string().nullable(),
	products: z.array(outputProductGroupProductEntity),
	upgrades_enabled: z.boolean(),
	upgrade_behavior: z
		.enum([
			'proration-charge-immediately',
			'proration-charge',
			'proration-none',
		])
		.nullable(),
	upsells_enabled: z.boolean(),
	is_active: z.boolean(),
	created_at: z.string(),
	updated_at: z.string(),
	write_result: outputProductGroupWriteResultEntity,
});
const outputProductGroupListEntity = z.object({
	object: z.string(),
	data: z.array(outputProductGroupEntity),
	has_more: z.boolean(),
});
const inputCreateSplitRecipientRequestEntity = z.strictObject({
	recipient_type: z.enum(['store', 'email']),
	recipient_reference: z.string(),
	amount: z.number().min(1).max(100),
});
const inputCreateSplitRequestEntity = z.strictObject({
	description: z.string().nullable().optional(),
	type: z.enum(['store', 'product']),
	type_reference: z.string(),
	recipients: z.array(inputCreateSplitRecipientRequestEntity),
});
const outputSplitRecipientEntity = z.object({
	type: z.enum(['fixed', 'percentage']),
	recipient_type: z.enum(['store', 'user', 'email']),
	recipient_reference: z.string(),
	amount: z.number(),
	enabled: z.boolean(),
	invite_status: z
		.enum(['pending', 'declined', 'revoked'])
		.nullable()
		.optional(),
});
const outputSplitEntity = z.object({
	id: z.string(),
	mode: outputEnvironmentMode,
	object: z.string(),
	store_id: z.string(),
	description: z.string().nullable().optional(),
	type: z.enum(['store', 'product']),
	type_reference: z.string(),
	enabled: z.boolean(),
	recipients: z.array(outputSplitRecipientEntity),
	created_at: z.number(),
});
const outputSplitListEntity = z.object({
	items: z.array(outputSplitEntity),
	pagination: outputPaginationEntity,
});
const inputWebhookDeliveryMode = z.enum(['http', 'cli']);
const inputWebhookEventType = z.enum([
	'checkout.completed',
	'refund.created',
	'dispute.created',
	'subscription.active',
	'subscription.trialing',
	'subscription.canceled',
	'subscription.scheduled_cancel',
	'subscription.paid',
	'subscription.expired',
	'subscription.unpaid',
	'subscription.update',
	'subscription.past_due',
	'subscription.paused',
	'customer_credits.exhausted',
	'credits.granted',
	'credits.consumed',
	'credits.reversed',
	'credits.auto_recharged',
	'marketplace.grant.requested',
]);
const inputCreateWebhookRequestEntity = z.strictObject({
	url: z.string().optional(),
	delivery_mode: inputWebhookDeliveryMode.optional(),
	name: z.string().optional(),
	events: z.array(inputWebhookEventType).optional(),
});
const outputWebhookDeliveryMode = z.enum(['http', 'cli']);
const outputWebhookStatus = z.enum(['enabled', 'disabled']);
const outputWebhookEventType = z.enum([
	'checkout.completed',
	'refund.created',
	'dispute.created',
	'subscription.active',
	'subscription.trialing',
	'subscription.canceled',
	'subscription.scheduled_cancel',
	'subscription.paid',
	'subscription.expired',
	'subscription.unpaid',
	'subscription.update',
	'subscription.past_due',
	'subscription.paused',
	'customer_credits.exhausted',
	'credits.granted',
	'credits.consumed',
	'credits.reversed',
	'credits.auto_recharged',
	'marketplace.grant.requested',
]);
const outputWebhookEntity = z.object({
	id: z.string(),
	mode: outputEnvironmentMode,
	object: z.string(),
	store_id: z.string(),
	name: z.string().nullable(),
	url: z.string(),
	delivery_mode: outputWebhookDeliveryMode,
	status: outputWebhookStatus,
	events: z.array(outputWebhookEventType),
});
const outputWebhookListEntity = z.object({
	items: z.array(outputWebhookEntity),
	pagination: outputPaginationEntity,
});
const inputCreditDebitRequestDto = z.strictObject({
	amount: z.string(),
	reference: z.string(),
	idempotency_key: z.string(),
});
const outputEntryResponseDto = z.object({
	id: z.string(),
	transaction_id: z.string(),
	account_id: z.string(),
	side: z.enum(['debit', 'credit']),
	amount: z.string(),
	created_at: z.string(),
});
const outputTransactionResponseDto = z.object({
	id: z.string(),
	store_id: z.string(),
	reference: z.string(),
	idempotency_key: z.string(),
	reversal_of: z.string().nullable().optional(),
	moderation_id: z.string().nullable(),
	entries: z.array(outputEntryResponseDto),
	created_at: z.string(),
});
const inputDeactivateLicenseRequestEntity = z.strictObject({
	key: z.string(),
	instance_id: z.string(),
});
const inputDebitRequestDto = z.strictObject({
	amount: z.string(),
	reference: z.string(),
	idempotency_key: z.string(),
	moderation_id: z.string().max(64).optional(),
});
const inputUpdateProductGroupRequestEntity = z.strictObject({
	name: z.string().optional(),
	description: z.string().nullable().optional(),
	external_id: z.string().nullable().optional(),
	products: z
		.array(
			z.union([
				inputProductGroupProductIdReferenceEntity,
				inputProductGroupProductExternalIdReferenceEntity,
			]),
		)
		.max(100)
		.optional(),
	upgrades_enabled: z.boolean().optional(),
	upgrade_behavior: z
		.enum([
			'proration-charge-immediately',
			'proration-charge',
			'proration-none',
		])
		.nullable()
		.optional(),
	upsells_enabled: z.boolean().optional(),
	is_active: z.boolean().optional(),
});
const inputWebhookStatus = z.enum(['enabled', 'disabled']);
const inputUpdateWebhookRequestEntity = z.strictObject({
	url: z.string().optional(),
	name: z.string().nullable().optional(),
	status: inputWebhookStatus.optional(),
	events: z.array(inputWebhookEventType).optional(),
});
const inputEndTrialSubscriptionRequestEntity = z.strictObject({
	charge_behavior: z.enum(['charge_immediately']).optional(),
});
const outputCatalogRevisionResponseDto = z.object({ revision: z.string() });
const outputBalanceResponseDto = z.object({
	balance: z.string(),
	updated_at: z.string().optional(),
	as_of: z.string().optional(),
});
const inputUpdateMeterApiRequestDto = z.strictObject({
	name: z.string().optional(),
	aggregation: z
		.enum(['count', 'sum', 'average', 'min', 'max', 'unique'])
		.optional(),
	aggregation_property: z.string().nullable().optional(),
	filter: inputMeterFilterApiRequestDto.optional(),
	external_id: z.string().nullable().optional(),
});
const outputMeterConsumedUnitsApiResponseDto = z.object({
	meter_id: z.string(),
	customer_id: z.string(),
	units: z.string(),
	period_start: z.string(),
	period_end: z.string(),
	updated_at: z.string().nullable(),
	as_of: z.string().optional(),
});
const outputStatsMetricTotalsEntity = z.object({
	totalProducts: z.number(),
	totalSubscriptions: z.number(),
	totalCustomers: z.number(),
	totalPayments: z.number(),
	activeSubscriptions: z.number(),
	totalRevenue: z.number(),
	totalNetRevenue: z.number(),
	netMonthlyRecurringRevenue: z.number(),
	monthlyRecurringRevenue: z.number(),
});
const outputStatsMetricPeriodEntity = z.object({
	timestamp: z.number(),
	grossRevenue: z.number(),
	netRevenue: z.number(),
});
const outputStatsSummaryEntity = z.object({
	store_id: z.string(),
	totals: outputStatsMetricTotalsEntity,
	periods: z.array(outputStatsMetricPeriodEntity).optional(),
});
const outputTransactionListEntity = z.object({
	items: z.array(outputTransactionEntity),
	pagination: outputPaginationEntity,
});
const inputIngestUsageEventApiRequestDto = z.strictObject({
	name: z.string().max(128),
	customer_id: z.string().optional(),
	external_customer_id: z.string().optional(),
	event_id: z.string().optional(),
	timestamp: z.string().optional(),
	properties: z.record(z.string(), z.json()).optional(),
});
const inputIngestUsageEventsApiRequestDto = z.strictObject({
	events: z.array(inputIngestUsageEventApiRequestDto),
});
const outputIngestUsageEventWarningApiDto = z.object({
	index: z.number(),
	code: z.enum([
		'no_matching_meter',
		'meter_archived',
		'timestamp_outside_late_window',
	]),
	message: z.string(),
});
const outputIngestUsageEventsApiResponseDto = z.object({
	accepted: z.number(),
	event_ids: z.array(z.string()),
	warnings: z.array(outputIngestUsageEventWarningApiDto).optional(),
});
const inputCommissionStatus = z.enum(['pending', 'approved', 'paid']);
const outputCommissionStatus = z.enum(['pending', 'approved', 'paid']);
const outputCommissionEntity = z.object({
	id: z.string(),
	mode: outputEnvironmentMode,
	object: z.string(),
	affiliate: z.string(),
	amount: z.number(),
	currency: z.string(),
	status: outputCommissionStatus,
	sale: z.string().nullable().optional(),
	tier: z.number(),
	created_at: z.number(),
});
const outputCommissionListEntity = z.object({
	items: z.array(outputCommissionEntity),
	pagination: outputPaginationEntity,
});
const outputAffiliateEntity = z.object({
	id: z.string(),
	mode: outputEnvironmentMode,
	object: z.string(),
	email: z.string(),
	name: z.string().nullable().optional(),
	status: z.string(),
	referral_code: z.string(),
	referral_link: z.string(),
	clicks: z.number(),
	conversions: z.number(),
	earnings: z.number(),
	currency: z.string(),
});
const outputAffiliateListEntity = z.object({
	items: z.array(outputAffiliateEntity),
	pagination: outputPaginationEntity,
});
const outputEntryListResponseDto = z.object({
	object: z.string(),
	data: z.array(outputEntryResponseDto),
	has_more: z.boolean(),
});
const outputTransactionListResponseDto = z.object({
	object: z.string(),
	data: z.array(outputTransactionResponseDto),
	has_more: z.boolean(),
});
const inputEntryInputDto = z.strictObject({
	account_id: z.string(),
	side: z.enum(['debit', 'credit']),
	amount: z.string(),
});
const inputPostTransactionDto = z.strictObject({
	reference: z.string(),
	idempotency_key: z.string(),
	entries: z.array(inputEntryInputDto),
	moderation_id: z.string().max(64).optional(),
});
const outputLicenseListEntity = z.object({
	items: z.array(outputLicenseEntity),
	pagination: outputPaginationEntity,
});
const outputOrderListEntity = z.object({
	items: z.array(outputOrderEntity),
	pagination: outputPaginationEntity,
});
const outputSubscriptionListEntity = z.object({
	items: z.array(outputSubscriptionEntity),
	pagination: outputPaginationEntity,
});
const outputCustomerListEntity = z.object({
	items: z.array(outputCustomerEntity),
	pagination: outputPaginationEntity,
});
const outputLicenseInstanceListEntity = z.object({
	items: z.array(outputLicenseInstanceEntity),
	pagination: outputPaginationEntity,
});
const outputWebhookPendingEventEntity = z.object({
	id: z.string(),
	object: z.string(),
	event_type: outputWebhookEventType,
	created_at: z.string(),
	body: z.string(),
	headers: z.record(z.string(), z.string()),
});
const outputWebhookPendingEventListEntity = z.object({
	items: z.array(outputWebhookPendingEventEntity),
});
const outputProductPriceVersionPricingModel = z.enum([
	'standard',
	'package',
	'usage_based',
]);
const outputRunningSubscriptionStatusCountsEntity = z.object({
	active: z.number(),
	trialing: z.number(),
	past_due: z.number(),
	scheduled_cancel: z.number(),
	paused: z.number(),
	unpaid: z.number(),
});
const outputRunningSubscriptionCountsEntity = z.object({
	total: z.number(),
	by_status: outputRunningSubscriptionStatusCountsEntity,
});
const outputProductPriceVersionEntity = z.object({
	id: z.string(),
	price: z.number(),
	currency: z.string(),
	billing_type: outputProductBillingType,
	billing_period: outputProductBillingPeriod,
	recurring_interval: z.string().nullable(),
	recurring_interval_count: z.int().nullable(),
	pricing_model: outputProductPriceVersionPricingModel,
	created_at: z.string(),
	current: z.boolean(),
	subscriptions: outputRunningSubscriptionCountsEntity,
});
const outputProductPriceVersionListEntity = z.object({
	items: z.array(outputProductPriceVersionEntity),
	subscriptions_without_price_version: outputRunningSubscriptionCountsEntity,
});
const outputUsageEventApiResponseDto = z.object({
	id: z.string(),
	customer_id: z.string(),
	event_id: z.string(),
	name: z.string(),
	properties: z.record(z.string(), z.json()),
	timestamp: z.string(),
	created_at: z.string(),
	matched_meters: z.array(z.string()),
});
const outputUsageEventListApiResponseDto = z.object({
	object: z.string(),
	data: z.array(outputUsageEventApiResponseDto),
	has_more: z.boolean(),
});
const outputMeterPreviewDailyApiResponseDto = z.object({
	date: z.string(),
	event_count: z.number(),
	value: z.string(),
});
const outputMeterPreviewApiResponseDto = z.object({
	matched_events: z.number(),
	units: z.string(),
	distinct_customers: z.number(),
	daily: z.array(outputMeterPreviewDailyApiResponseDto),
});
const inputPreviewMeterApiRequestDto = z.strictObject({
	event_name: z.string(),
	aggregation: z.enum(['count', 'sum', 'average', 'min', 'max', 'unique']),
	aggregation_property: z.string().optional(),
	filter: inputMeterFilterApiRequestDto.optional(),
	unit_label: z.string().optional(),
});
const outputPreviewUsageEventErrorApiDto = z.object({
	code: z.string(),
	message: z.string(),
	param: z.string().nullable().optional(),
});
const outputPreviewUsageEventWarningApiDto = z.object({
	code: z.enum([
		'no_matching_meter',
		'meter_archived',
		'timestamp_outside_late_window',
	]),
	message: z.string(),
});
const outputPreviewUsageEventReportApiDto = z.object({
	valid: z.boolean(),
	event_id: z.string().nullable().optional(),
	customer_id: z.string().nullable().optional(),
	error: outputPreviewUsageEventErrorApiDto.nullable().optional(),
	duplicate: z.boolean().nullable().optional(),
	matched_meters: z.array(z.string()),
	warnings: z.array(outputPreviewUsageEventWarningApiDto),
});
const outputPreviewUsageEventsApiResponseDto = z.object({
	valid: z.boolean(),
	events: z.array(outputPreviewUsageEventReportApiDto),
});
const inputCatalogPromoteSelectRequestDto = z.strictObject({
	meters: z.union([z.enum(['all']), z.array(z.string()).max(1000)]).optional(),
	products: z
		.union([z.enum(['all']), z.array(z.string()).max(1000)])
		.optional(),
	product_groups: z
		.union([z.enum(['all']), z.array(z.string()).max(1000)])
		.optional(),
	discounts: z
		.union([z.enum(['all']), z.array(z.string()).max(1000)])
		.optional(),
});
const inputCatalogPromoteRequestDto = z.strictObject({
	select: inputCatalogPromoteSelectRequestDto.optional(),
	cursor: z.string().nullable().optional(),
	force: z.boolean().optional(),
});
const outputCatalogPromoteSummaryResponseDto = z.object({
	created: z.int(),
	updated: z.int(),
	unchanged: z.int(),
	needs_key: z.int(),
	conflict: z.int(),
	failed: z.int(),
	blocked: z.int(),
	not_written: z.int(),
});
const outputCatalogPromoteCandidateResponseDto = z.object({
	live_id: z.string(),
	external_id: z.string().nullable(),
	name: z.string(),
	status: z.string(),
	price: z.int().optional(),
	currency: z.string().optional(),
	billing_type: z.string().optional(),
	billing_period: z.string().optional(),
	differences: z.array(z.string()),
});
const outputCatalogPromoteFeatureCandidateResponseDto = z.object({
	live_feature_id: z.string(),
	external_id: z.string().nullable(),
	description: z.string(),
});
const outputCatalogPromoteFeatureCandidatesResponseDto = z.object({
	test_feature_id: z.string(),
	type: z.string(),
	description: z.string(),
	external_id: z.string().nullable(),
	proposed_external_id: z.string(),
	candidates: z.array(outputCatalogPromoteFeatureCandidateResponseDto),
});
const outputCatalogPromoteErrorResponseDto = z.object({
	status: z.int(),
	code: z.string().nullable(),
	message: z.string(),
	details: z.record(z.string(), z.json()).optional(),
});
const outputCatalogPromoteBlockedByResponseDto = z.object({
	kind: z.string(),
	test_id: z.string(),
});
const outputCatalogPromoteItemResponseDto = z.object({
	kind: z.string(),
	test_id: z.string(),
	live_id: z.string().nullable(),
	result: z.string(),
	write_result: z.record(z.string(), z.json()).optional(),
	candidates: z.array(outputCatalogPromoteCandidateResponseDto).optional(),
	proposed_external_id: z.string().optional(),
	feature_candidates: z
		.array(outputCatalogPromoteFeatureCandidatesResponseDto)
		.optional(),
	error: outputCatalogPromoteErrorResponseDto.optional(),
	blocked_by: outputCatalogPromoteBlockedByResponseDto.optional(),
});
const outputCatalogPromoteValidationResponseDto = z.object({
	scope: z.string(),
	batches: z.int(),
	checked_batches: z.int(),
	passed: z.boolean().nullable(),
	written: z.boolean().nullable(),
});
const outputCatalogPromoteResponseDto = z.object({
	run_id: z.string(),
	dry_run: z.boolean(),
	summary: outputCatalogPromoteSummaryResponseDto,
	items: z.array(outputCatalogPromoteItemResponseDto),
	validation: outputCatalogPromoteValidationResponseDto.nullable(),
	next_cursor: z.string().nullable(),
});
const inputCreateRefundRequestEntity = z.strictObject({
	transaction_id: z.string(),
});
const outputRefundStatus = z.enum([
	'pending',
	'requiresAction',
	'succeeded',
	'failed',
	'canceled',
]);
const outputRefundResponseEntity = z.object({ status: outputRefundStatus });
const inputReverseTransactionRequestDto = z.strictObject({
	transaction_id: z.string(),
});
const inputScreenPromptRequest = z.strictObject({
	prompt: z.string(),
	external_id: z.string().optional(),
});
const outputUsageEntity = z.object({ units: z.number() });
const outputScreenPromptResponse = z.object({
	id: z.string(),
	object: z.string(),
	prompt: z.string(),
	external_id: z.string().optional(),
	decision: z.enum(['allow', 'deny', 'flag']),
	usage: outputUsageEntity,
});
const outputDiscountListEntity = z.object({
	items: z.array(outputDiscountEntity),
	pagination: outputPaginationEntity,
});
const outputProductListEntity = z.object({
	items: z.array(outputProductEntity),
	pagination: outputPaginationEntity,
});
const inputUpdateDiscountRequestEntity = z.strictObject({
	name: z.string().max(40).optional(),
	type: inputDiscountType.optional(),
	amount: z.int().min(2).optional(),
	percentage: z.number().min(1).max(100).optional(),
	currency: z.string().optional(),
	expiry_date: z.iso.datetime({ offset: true }).nullable().optional(),
	max_redemptions: z.int().min(1).max(2147483647).nullable().optional(),
	duration: inputCouponDurationType.optional(),
	duration_in_months: z.int().min(1).max(1200).nullable().optional(),
	applies_to_products: z.array(z.string()).optional(),
	applies_to_product_external_ids: z.array(z.string()).max(100).optional(),
	external_id: z.string().nullable().optional(),
});
const inputUpsertSubscriptionItemEntity = z.strictObject({
	id: z.string(),
	product_id: z.string().optional(),
	price_id: z.string().optional(),
	units: z.number().optional(),
});
const inputUpdateSubscriptionRequestEntity = z.strictObject({
	items: z.array(inputUpsertSubscriptionItemEntity).optional(),
	update_behavior: z
		.enum([
			'proration-charge-immediately',
			'proration-charge',
			'proration-none',
		])
		.optional(),
});
const inputUpgradeSubscriptionRequestEntity = z.strictObject({
	product_id: z.string(),
	update_behavior: z
		.enum([
			'proration-charge-immediately',
			'proration-charge',
			'proration-none',
		])
		.optional(),
});
const inputCatalogValidateItemRequestDto = z.strictObject({
	kind: z.enum(['meter', 'product', 'product_group', 'discount']),
	id: z.string().optional(),
	body: z.record(z.string(), z.json()),
});
const inputCatalogValidateRequestDto = z.strictObject({
	items: z.array(inputCatalogValidateItemRequestDto),
});
const outputCatalogValidationItemResponseDto = z.object({
	kind: z.string(),
	id: z.string().nullable(),
	valid: z.boolean(),
	status: z.number(),
	response: z.record(z.string(), z.json()).nullable(),
	error: z.record(z.string(), z.json()).nullable(),
});
const outputCatalogValidationResponseDto = z.object({
	object: z.string(),
	valid: z.boolean(),
	items: z.array(outputCatalogValidationItemResponseDto),
});
const inputValidateLicenseRequestEntity = z.strictObject({
	key: z.string(),
	instance_id: z.string(),
});
const operations = {
	'affiliates.createInvite': operation(
		'affiliates.createInvite',
		'POST',
		'/v1/affiliates/invites',
		z.strictObject({ body: inputCreateAffiliateInviteRequestEntity }),
		outputAffiliateInviteEntity,
		'Create an affiliate invitation. Pass the request fields in body.',
		'destructive',
	),
	'affiliates.get': operation(
		'affiliates.get',
		'GET',
		'/v1/affiliates/{id}',
		z.strictObject({ id: segment }),
		outputAffiliateEntity,
		'Retrieve an affiliate.',
		'read',
	),
	'affiliates.list': operation(
		'affiliates.list',
		'GET',
		'/v1/affiliates',
		z.strictObject({
			page_number: z.int().positive().optional(),
			page_size: z.int().positive().optional(),
		}),
		outputAffiliateListEntity,
		'List all affiliates.',
		'read',
	),
	'affiliates.listCommissions': operation(
		'affiliates.listCommissions',
		'GET',
		'/v1/affiliates/{id}/commissions',
		z.strictObject({
			id: segment,
			status: inputCommissionStatus.optional(),
			page_number: z.int().positive().optional(),
			page_size: z.int().positive().optional(),
		}),
		outputCommissionListEntity,
		'List affiliate commissions.',
		'read',
	),
	'affiliates.listInvites': operation(
		'affiliates.listInvites',
		'GET',
		'/v1/affiliates/invites',
		z.strictObject({
			page_number: z.int().positive().optional(),
			page_size: z.int().positive().optional(),
		}),
		outputAffiliateInviteListEntity,
		'List affiliate invitations.',
		'read',
	),
	'catalog.getCatalogRevision': operation(
		'catalog.getCatalogRevision',
		'GET',
		'/v1/catalog/revision',
		z.strictObject({}),
		outputCatalogRevisionResponseDto,
		"Get the revision of the store's catalog.",
		'read',
	),
	'catalog.promote': operation(
		'catalog.promote',
		'POST',
		'/v1/catalog/promote',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: inputCatalogPromoteRequestDto,
		}),
		outputCatalogPromoteResponseDto,
		'Promote the test catalog to live (meters, products, product groups and discounts). Pass the request fields in body.',
		'destructive',
	),
	'catalog.validate': operation(
		'catalog.validate',
		'POST',
		'/v1/catalog/validate',
		z.strictObject({ body: inputCatalogValidateRequestDto }),
		outputCatalogValidationResponseDto,
		'Validate a batch of catalog writes together, without writing anything. Pass the request fields in body.',
		'read',
	),
	'checkouts.create': operation(
		'checkouts.create',
		'POST',
		'/v1/checkouts',
		z.strictObject({ body: inputCreateCheckoutRequest }),
		outputCheckoutEntity,
		'Creates a new checkout session. Pass the request fields in body.',
		'write',
	),
	'checkouts.get': operation(
		'checkouts.get',
		'GET',
		'/v1/checkouts',
		z.strictObject({ checkout_id: z.string() }),
		outputCheckoutEntity,
		'Retrieve a checkout session.',
		'read',
	),
	'credits.closeAccount': operation(
		'credits.closeAccount',
		'POST',
		'/v1/customer-credits/accounts/{id}/close',
		z.strictObject({ id: segment }),
		outputAccountResponseDto,
		'Close an account.',
		'destructive',
	),
	'credits.createAccount': operation(
		'credits.createAccount',
		'POST',
		'/v1/customer-credits/accounts',
		z.strictObject({ body: inputCreateAccountDto }),
		outputAccountResponseDto,
		'Create a customer credits account. Pass the request fields in body.',
		'destructive',
	),
	'credits.creditAccount': operation(
		'credits.creditAccount',
		'POST',
		'/v1/customer-credits/accounts/{id}/credit',
		z.strictObject({ id: segment, body: inputCreditDebitRequestDto }),
		outputTransactionResponseDto,
		'Credit an account. Pass the request fields in body.',
		'destructive',
	),
	'credits.debitAccount': operation(
		'credits.debitAccount',
		'POST',
		'/v1/customer-credits/accounts/{id}/debit',
		z.strictObject({ id: segment, body: inputDebitRequestDto }),
		outputTransactionResponseDto,
		'Debit an account. Pass the request fields in body.',
		'destructive',
	),
	'credits.freezeAccount': operation(
		'credits.freezeAccount',
		'POST',
		'/v1/customer-credits/accounts/{id}/freeze',
		z.strictObject({ id: segment }),
		outputAccountResponseDto,
		'Freeze an account.',
		'destructive',
	),
	'credits.getAccount': operation(
		'credits.getAccount',
		'GET',
		'/v1/customer-credits/accounts/{id}',
		z.strictObject({ id: segment }),
		outputAccountResponseDto,
		'Retrieve a customer credits account.',
		'read',
	),
	'credits.getAccountBalance': operation(
		'credits.getAccountBalance',
		'GET',
		'/v1/customer-credits/accounts/{id}/balance',
		z.strictObject({ id: segment, at: z.string().optional() }),
		outputBalanceResponseDto,
		'Get account balance.',
		'read',
	),
	'credits.getTransaction': operation(
		'credits.getTransaction',
		'GET',
		'/v1/customer-credits/transactions/{id}',
		z.strictObject({ id: segment }),
		outputTransactionResponseDto,
		'Retrieve a transaction.',
		'read',
	),
	'credits.listAccountEntries': operation(
		'credits.listAccountEntries',
		'GET',
		'/v1/customer-credits/accounts/{id}/entries',
		z.strictObject({
			id: segment,
			limit: z.number().min(1).max(100).optional(),
			starting_after: z.string().optional(),
			ending_before: z.string().optional(),
		}),
		outputEntryListResponseDto,
		'List account entries.',
		'read',
	),
	'credits.listAccounts': operation(
		'credits.listAccounts',
		'GET',
		'/v1/customer-credits/accounts',
		z.strictObject({
			limit: z.number().min(1).max(100).optional(),
			customer_id: z.string().optional(),
			starting_after: z.string().optional(),
			ending_before: z.string().optional(),
		}),
		outputAccountListResponseDto,
		'List customer credits accounts.',
		'read',
	),
	'credits.listTransactionsByReference': operation(
		'credits.listTransactionsByReference',
		'GET',
		'/v1/customer-credits/transactions',
		z.strictObject({ reference: z.string() }),
		outputTransactionListResponseDto,
		'List transactions by reference.',
		'read',
	),
	'credits.postTransaction': operation(
		'credits.postTransaction',
		'POST',
		'/v1/customer-credits/transactions',
		z.strictObject({ body: inputPostTransactionDto }),
		outputTransactionResponseDto,
		'Post a transaction. Pass the request fields in body.',
		'destructive',
	),
	'credits.reverseAccountTransaction': operation(
		'credits.reverseAccountTransaction',
		'POST',
		'/v1/customer-credits/accounts/{id}/reverse',
		z.strictObject({ id: segment, body: inputReverseTransactionRequestDto }),
		outputTransactionResponseDto,
		'Reverse a transaction. Pass the request fields in body.',
		'destructive',
	),
	'credits.reverseTransaction': operation(
		'credits.reverseTransaction',
		'POST',
		'/v1/customer-credits/transactions/{id}/reverse',
		z.strictObject({ id: segment }),
		outputTransactionResponseDto,
		'Reverse a transaction.',
		'destructive',
	),
	'credits.unfreezeAccount': operation(
		'credits.unfreezeAccount',
		'POST',
		'/v1/customer-credits/accounts/{id}/unfreeze',
		z.strictObject({ id: segment }),
		outputAccountResponseDto,
		'Unfreeze an account.',
		'destructive',
	),
	'customers.create': operation(
		'customers.create',
		'POST',
		'/v1/customers',
		z.strictObject({ body: inputCreateCustomerRequestEntity }),
		outputCustomerEntity,
		'Create a customer. Pass the request fields in body.',
		'write',
	),
	'customers.createBillingLink': operation(
		'customers.createBillingLink',
		'POST',
		'/v1/customers/billing',
		z.strictObject({ body: inputCreateCustomerPortalLinkRequestEntity }),
		outputCustomerLinksEntity,
		'Generate Customer Links. Pass the request fields in body.',
		'destructive',
	),
	'customers.get': operation(
		'customers.get',
		'GET',
		'/v1/customers',
		z
			.strictObject({
				customer_id: z.string().optional(),
				email: z.string().optional(),
			})
			.refine((v) => !!v.customer_id !== !!v.email, 'Provide one lookup field'),
		outputCustomerEntity,
		'Retrieve a customer.',
		'read',
	),
	'customers.list': operation(
		'customers.list',
		'GET',
		'/v1/customers/list',
		z.strictObject({
			page_number: z.int().positive().optional(),
			page_size: z.int().positive().optional(),
		}),
		outputCustomerListEntity,
		'List all customers.',
		'read',
	),
	'customers.listLicenses': operation(
		'customers.listLicenses',
		'GET',
		'/v1/customers/{id}/licenses',
		z.strictObject({
			id: segment,
			page_number: z.int().positive().optional(),
			page_size: z.int().positive().optional(),
		}),
		outputLicenseListEntity,
		'List customer licenses.',
		'read',
	),
	'customers.listOrders': operation(
		'customers.listOrders',
		'GET',
		'/v1/customers/{id}/orders',
		z.strictObject({
			id: segment,
			page_number: z.int().positive().optional(),
			page_size: z.int().positive().optional(),
		}),
		outputOrderListEntity,
		'List customer orders.',
		'read',
	),
	'customers.listSubscriptions': operation(
		'customers.listSubscriptions',
		'GET',
		'/v1/customers/{id}/subscriptions',
		z.strictObject({
			id: segment,
			page_number: z.int().positive().optional(),
			page_size: z.int().positive().optional(),
		}),
		outputSubscriptionListEntity,
		'List customer subscriptions.',
		'read',
	),
	'customers.update': operation(
		'customers.update',
		'PATCH',
		'/v1/customers',
		z.strictObject({
			body: inputUpdateCustomerRequestEntity.refine(
				(value) => Object.values(value).some((v) => v !== undefined),
				'Provide a change',
			),
		}),
		outputCustomerEntity,
		'Update a customer. Pass the request fields in body.',
		'write',
	),
	'discounts.create': operation(
		'discounts.create',
		'POST',
		'/v1/discounts',
		z.strictObject({
			'Idempotency-Key': z
				.string()
				.regex(/^[\x20-\x7e]+$/)
				.optional(),
			'If-None-Match': z
				.string()
				.regex(/^[\x20-\x7e]+$/)
				.optional(),
			dry_run: z.boolean().optional(),
			body: inputCreateDiscountRequestEntity.refine(
				(v) =>
					!!v.external_id ||
					!!(
						v.name &&
						v.type &&
						v.duration &&
						(v.type === 'fixed' ? v.amount && v.currency : v.percentage)
					),
				'Supply discount details or an external ID',
			),
		}),
		outputDiscountWriteResponseEntity,
		'Creates a discount, or updates the one with the same external_id. Pass the request fields in body.',
		'write',
	),
	'discounts.delete': operation(
		'discounts.delete',
		'DELETE',
		'/v1/discounts/{id}/delete',
		z.strictObject({ id: segment }),
		outputDiscountEntity,
		'Delete a discount.',
		'destructive',
	),
	'discounts.get': operation(
		'discounts.get',
		'GET',
		'/v1/discounts',
		z
			.strictObject({
				discount_id: z.string().optional(),
				discount_code: z.string().optional(),
			})
			.refine(
				(v) => !!v.discount_id !== !!v.discount_code,
				'Provide one lookup field',
			),
		outputDiscountEntity,
		'Retrieve discount.',
		'read',
	),
	'discounts.search': operation(
		'discounts.search',
		'GET',
		'/v1/discounts/search',
		z.strictObject({
			page_number: z.int().positive().optional(),
			page_size: z.int().positive().optional(),
			product_id: z.string().optional(),
			status: z.enum(['active', 'deleted']).optional(),
			type: z.enum(['percentage', 'fixed']).optional(),
			created_after: z.string().optional(),
			created_before: z.string().optional(),
		}),
		outputDiscountListEntity,
		'Search discounts.',
		'read',
	),
	'discounts.update': operation(
		'discounts.update',
		'PATCH',
		'/v1/discounts/{id}',
		z.strictObject({
			id: segment,
			dry_run: z.boolean().optional(),
			body: inputUpdateDiscountRequestEntity.refine(
				(value) => Object.values(value).some((v) => v !== undefined),
				'Provide a change',
			),
		}),
		outputDiscountWriteResponseEntity,
		'Update a discount. Pass the request fields in body.',
		'destructive',
	),
	'licenses.activate': operation(
		'licenses.activate',
		'POST',
		'/v1/licenses/activate',
		z.strictObject({ body: inputActivateLicenseRequestEntity }),
		outputLicenseEntity,
		'Activates a license key. Pass the request fields in body.',
		'destructive',
	),
	'licenses.deactivate': operation(
		'licenses.deactivate',
		'POST',
		'/v1/licenses/deactivate',
		z.strictObject({ body: inputDeactivateLicenseRequestEntity }),
		outputLicenseEntity,
		'Deactivate a license key instance. Pass the request fields in body.',
		'destructive',
	),
	'licenses.listInstances': operation(
		'licenses.listInstances',
		'GET',
		'/v1/licenses/{id}/instances',
		z.strictObject({
			id: segment,
			page_number: z.int().positive().optional(),
			page_size: z.int().positive().optional(),
		}),
		outputLicenseInstanceListEntity,
		'List license instances.',
		'read',
	),
	'licenses.validate': operation(
		'licenses.validate',
		'POST',
		'/v1/licenses/validate',
		z.strictObject({ body: inputValidateLicenseRequestEntity }),
		outputLicenseEntity,
		'Validates a license key or instance. Pass the request fields in body.',
		'read',
	),
	'meters.archive': operation(
		'meters.archive',
		'POST',
		'/v1/meters/{id}/archive',
		z.strictObject({
			id: segment,
			'If-Match': z
				.string()
				.regex(/^[\x20-\x7e]+$/)
				.optional(),
		}),
		outputMeterApiResponseDto,
		'Archive a meter.',
		'destructive',
	),
	'meters.create': operation(
		'meters.create',
		'POST',
		'/v1/meters',
		z.strictObject({
			'Idempotency-Key': z
				.string()
				.regex(/^[\x20-\x7e]+$/)
				.optional(),
			'If-None-Match': z
				.string()
				.regex(/^[\x20-\x7e]+$/)
				.optional(),
			'If-Match': z
				.string()
				.regex(/^[\x20-\x7e]+$/)
				.optional(),
			dry_run: z.boolean().optional(),
			body: inputCreateMeterApiRequestDto.refine(
				(v) => !!v.external_id || !!(v.name && v.event_name && v.aggregation),
				'Supply meter details or an external ID',
			),
		}),
		outputMeterWriteApiResponseDto,
		'Create a meter. Pass the request fields in body.',
		'write',
	),
	'meters.get': operation(
		'meters.get',
		'GET',
		'/v1/meters/{id}',
		z.strictObject({ id: segment }),
		outputMeterApiResponseDto,
		'Retrieve a meter.',
		'read',
	),
	'meters.getMeterConsumedUnits': operation(
		'meters.getMeterConsumedUnits',
		'GET',
		'/v1/meters/{id}/consumed',
		z.strictObject({
			id: segment,
			customer_id: z.string(),
			at: z.string().optional(),
		}),
		outputMeterConsumedUnitsApiResponseDto,
		'Get consumed units for a customer.',
		'read',
	),
	'meters.list': operation(
		'meters.list',
		'GET',
		'/v1/meters',
		z.strictObject({
			limit: z.number().min(1).max(100).optional(),
			starting_after: z.string().optional(),
			ending_before: z.string().optional(),
			include_archived: z.boolean().optional(),
			external_id: z.string().optional(),
		}),
		outputMeterListApiResponseDto,
		'List meters.',
		'read',
	),
	'meters.preview': operation(
		'meters.preview',
		'POST',
		'/v1/meters/preview',
		z.strictObject({ body: inputPreviewMeterApiRequestDto }),
		outputMeterPreviewApiResponseDto,
		'Preview an unsaved meter definition. Pass the request fields in body.',
		'read',
	),
	'meters.previewExisting': operation(
		'meters.previewExisting',
		'POST',
		'/v1/meters/{id}/preview',
		z.strictObject({ id: segment }),
		outputMeterPreviewApiResponseDto,
		'Preview an existing meter.',
		'read',
	),
	'meters.unarchive': operation(
		'meters.unarchive',
		'POST',
		'/v1/meters/{id}/unarchive',
		z.strictObject({
			id: segment,
			'If-Match': z
				.string()
				.regex(/^[\x20-\x7e]+$/)
				.optional(),
		}),
		outputMeterApiResponseDto,
		'Unarchive a meter.',
		'destructive',
	),
	'meters.update': operation(
		'meters.update',
		'PATCH',
		'/v1/meters/{id}',
		z.strictObject({
			id: segment,
			'If-Match': z
				.string()
				.regex(/^[\x20-\x7e]+$/)
				.optional(),
			dry_run: z.boolean().optional(),
			body: inputUpdateMeterApiRequestDto.refine(
				(value) => Object.values(value).some((v) => v !== undefined),
				'Provide a change',
			),
		}),
		outputMeterWriteApiResponseDto,
		'Update a meter. Pass the request fields in body.',
		'destructive',
	),
	'moderation.screenPrompt': operation(
		'moderation.screenPrompt',
		'POST',
		'/v1/moderation/prompt',
		z.strictObject({ body: inputScreenPromptRequest }),
		outputScreenPromptResponse,
		'Screen a prompt. Pass the request fields in body.',
		'read',
	),
	'productGroups.addProduct': operation(
		'productGroups.addProduct',
		'POST',
		'/v1/product-groups/{id}/products',
		z.strictObject({
			id: segment,
			body: z.union([
				inputProductGroupProductIdReferenceEntity,
				inputProductGroupProductExternalIdReferenceEntity,
			]),
		}),
		outputProductGroupEntity,
		'Add a product to a product group. Pass the request fields in body.',
		'destructive',
	),
	'productGroups.create': operation(
		'productGroups.create',
		'POST',
		'/v1/product-groups',
		z.strictObject({
			'If-None-Match': z
				.string()
				.regex(/^[\x20-\x7e]+$/)
				.optional(),
			dry_run: z.boolean().optional(),
			body: inputCreateProductGroupRequestEntity,
		}),
		outputProductGroupWriteResponseEntity,
		'Create a product group. Pass the request fields in body.',
		'write',
	),
	'productGroups.delete': operation(
		'productGroups.delete',
		'DELETE',
		'/v1/product-groups/{id}',
		z.strictObject({ id: segment }),
		outputProductGroupEntity,
		'Delete a product group.',
		'destructive',
	),
	'productGroups.get': operation(
		'productGroups.get',
		'GET',
		'/v1/product-groups/{id}',
		z.strictObject({ id: segment }),
		outputProductGroupEntity,
		'Retrieve a product group.',
		'read',
	),
	'productGroups.list': operation(
		'productGroups.list',
		'GET',
		'/v1/product-groups',
		z.strictObject({
			limit: z.number().min(1).max(100).optional(),
			starting_after: z.string().optional(),
			ending_before: z.string().optional(),
			external_id: z.string().optional(),
		}),
		outputProductGroupListEntity,
		'List product groups.',
		'read',
	),
	'productGroups.removeProduct': operation(
		'productGroups.removeProduct',
		'DELETE',
		'/v1/product-groups/{id}/products/{product_id}',
		z.strictObject({ id: segment, product_id: segment }),
		outputProductGroupEntity,
		'Remove a product from a product group.',
		'destructive',
	),
	'productGroups.update': operation(
		'productGroups.update',
		'PATCH',
		'/v1/product-groups/{id}',
		z.strictObject({
			id: segment,
			dry_run: z.boolean().optional(),
			body: inputUpdateProductGroupRequestEntity.refine(
				(value) => Object.values(value).some((v) => v !== undefined),
				'Provide a change',
			),
		}),
		outputProductGroupWriteResponseEntity,
		'Update a product group. Pass the request fields in body.',
		'write',
	),
	'products.archive': operation(
		'products.archive',
		'DELETE',
		'/v1/products/{id}',
		z.strictObject({
			id: segment,
			'If-Match': z
				.string()
				.regex(/^[\x20-\x7e]+$/)
				.optional(),
		}),
		outputProductEntity,
		'Archive a product.',
		'destructive',
	),
	'products.create': operation(
		'products.create',
		'POST',
		'/v1/products',
		z.strictObject({
			'Idempotency-Key': z
				.string()
				.regex(/^[\x20-\x7e]+$/)
				.optional(),
			'If-None-Match': z
				.string()
				.regex(/^[\x20-\x7e]+$/)
				.optional(),
			'If-Match': z
				.string()
				.regex(/^[\x20-\x7e]+$/)
				.optional(),
			dry_run: z.boolean().optional(),
			body: inputCreateProductRequestEntity
				.refine(
					(v) =>
						v.external_id ||
						!v.features?.some((f) => 'deleted' in f || f.id !== undefined),
					'Provide the existing product external ID to change or remove an existing feature',
				)
				.refine(
					(v) => v.price === undefined || v.price === 0 || v.price >= 100,
					'Use zero or at least 100 cents',
				)
				.refine(
					(v) =>
						!!v.external_id ||
						!!(
							v.name &&
							v.description &&
							v.currency &&
							v.billing_type &&
							v.price !== undefined
						),
					'Supply product details or an external ID',
				),
		}),
		outputProductWriteResponseEntity,
		'Create a product or update one by external_id. To remove a feature on an existing product, include its id or external_id and set deleted to true.',
		'destructive',
	),
	'products.get': operation(
		'products.get',
		'GET',
		'/v1/products/{id}',
		z.strictObject({ id: segment }),
		outputProductEntity,
		'Get a product by ID.',
		'read',
	),
	'products.listPrices': operation(
		'products.listPrices',
		'GET',
		'/v1/products/{id}/prices',
		z.strictObject({ id: segment }),
		outputProductPriceVersionListEntity,
		'List the price versions of a product.',
		'read',
	),
	'products.search': operation(
		'products.search',
		'GET',
		'/v1/products/search',
		z.strictObject({
			page_number: z.int().positive().optional(),
			page_size: z.int().positive().optional(),
			status: inputProductStatus.optional(),
			external_id: z.string().optional(),
		}),
		outputProductListEntity,
		'List all products.',
		'read',
	),
	'products.update': operation(
		'products.update',
		'PATCH',
		'/v1/products/{id}',
		z.strictObject({
			id: segment,
			'If-Match': z
				.string()
				.regex(/^[\x20-\x7e]+$/)
				.optional(),
			dry_run: z.boolean().optional(),
			body: inputUpdateProductRequestEntity.refine(
				(value) => Object.values(value).some((v) => v !== undefined),
				'Provide a change',
			),
		}),
		outputProductWriteResponseEntity,
		'Update a product. Pass the request fields in body.',
		'destructive',
	),
	'refunds.create': operation(
		'refunds.create',
		'POST',
		'/v1/refunds',
		z.strictObject({ body: inputCreateRefundRequestEntity }),
		outputRefundResponseEntity,
		'Refund a payment. Pass the request fields in body.',
		'destructive',
	),
	'splits.create': operation(
		'splits.create',
		'POST',
		'/v1/splits',
		z.strictObject({ body: inputCreateSplitRequestEntity }),
		outputSplitEntity,
		'Create a split. Pass the request fields in body.',
		'destructive',
	),
	'splits.delete': operation(
		'splits.delete',
		'DELETE',
		'/v1/splits/{id}',
		z.strictObject({ id: segment }),
		outputSplitEntity,
		'Delete a split.',
		'destructive',
	),
	'splits.get': operation(
		'splits.get',
		'GET',
		'/v1/splits/{id}',
		z.strictObject({ id: segment }),
		outputSplitEntity,
		'Retrieve a split.',
		'read',
	),
	'splits.list': operation(
		'splits.list',
		'GET',
		'/v1/splits',
		z.strictObject({
			page_number: z.int().positive().optional(),
			page_size: z.int().positive().optional(),
		}),
		outputSplitListEntity,
		'List all splits.',
		'read',
	),
	'stats.getMetricsSummary': operation(
		'stats.getMetricsSummary',
		'GET',
		'/v1/stats/summary',
		z.strictObject({
			currency: z.enum(['EUR', 'USD']).optional(),
			startDate: z.number().optional(),
			endDate: z.number().optional(),
			interval: z.enum(['day', 'week', 'month']).optional(),
		}),
		outputStatsSummaryEntity,
		'Get store metrics summary.',
		'read',
	),
	'subscriptions.cancel': operation(
		'subscriptions.cancel',
		'POST',
		'/v1/subscriptions/{id}/cancel',
		z.strictObject({ id: segment, body: inputCancelSubscriptionRequestEntity }),
		outputSubscriptionEntity,
		'Cancel a subscription. Pass the request fields in body.',
		'destructive',
	),
	'subscriptions.endTrial': operation(
		'subscriptions.endTrial',
		'POST',
		'/v1/subscriptions/{id}/end-trial',
		z.strictObject({
			id: segment,
			body: inputEndTrialSubscriptionRequestEntity,
		}),
		outputSubscriptionEntity,
		'End a trial now. Pass the request fields in body.',
		'destructive',
	),
	'subscriptions.get': operation(
		'subscriptions.get',
		'GET',
		'/v1/subscriptions',
		z.strictObject({ subscription_id: z.string() }),
		outputSubscriptionEntity,
		'Retrieve a subscription.',
		'read',
	),
	'subscriptions.pause': operation(
		'subscriptions.pause',
		'POST',
		'/v1/subscriptions/{id}/pause',
		z.strictObject({ id: segment }),
		outputSubscriptionEntity,
		'Pause a subscription.',
		'destructive',
	),
	'subscriptions.resume': operation(
		'subscriptions.resume',
		'POST',
		'/v1/subscriptions/{id}/resume',
		z.strictObject({ id: segment }),
		outputSubscriptionEntity,
		'Resume a subscription.',
		'destructive',
	),
	'subscriptions.search': operation(
		'subscriptions.search',
		'GET',
		'/v1/subscriptions/search',
		z.strictObject({
			page_number: z.int().positive().optional(),
			page_size: z.int().positive().optional(),
			product_id: z.string().optional(),
			price_id: z.string().optional(),
			status: z.array(outputSubscriptionStatus).optional(),
			customer_id: z.string().optional(),
		}),
		outputSubscriptionListEntity,
		'List all subscriptions.',
		'read',
	),
	'subscriptions.update': operation(
		'subscriptions.update',
		'POST',
		'/v1/subscriptions/{id}',
		z.strictObject({ id: segment, body: inputUpdateSubscriptionRequestEntity }),
		outputSubscriptionEntity,
		'Update a subscription. Pass the request fields in body.',
		'destructive',
	),
	'subscriptions.upgrade': operation(
		'subscriptions.upgrade',
		'POST',
		'/v1/subscriptions/{id}/upgrade',
		z.strictObject({
			id: segment,
			body: inputUpgradeSubscriptionRequestEntity,
		}),
		outputSubscriptionEntity,
		'Upgrade a subscription to a different product. Pass the request fields in body.',
		'destructive',
	),
	'transactions.get': operation(
		'transactions.get',
		'GET',
		'/v1/transactions',
		z.strictObject({ transaction_id: z.string() }),
		outputTransactionEntity,
		'Get a transaction by ID.',
		'read',
	),
	'transactions.search': operation(
		'transactions.search',
		'GET',
		'/v1/transactions/search',
		z.strictObject({
			customer_id: z.string().optional(),
			order_id: z.string().optional(),
			product_id: z.string().optional(),
			page_number: z.int().positive().optional(),
			page_size: z.int().positive().optional(),
			status: z
				.enum([
					'pending',
					'paid',
					'refunded',
					'partialRefund',
					'chargedBack',
					'uncollectible',
					'declined',
					'canceled',
					'void',
					'chargeback',
				])
				.optional(),
			created_after: z.string().optional(),
			created_before: z.string().optional(),
		}),
		outputTransactionListEntity,
		'List all transactions.',
		'read',
	),
	'usage.ingest': operation(
		'usage.ingest',
		'POST',
		'/v1/events/ingest',
		z.strictObject({ body: inputIngestUsageEventsApiRequestDto }),
		outputIngestUsageEventsApiResponseDto,
		'Ingest usage events. Pass the request fields in body.',
		'destructive',
	),
	'usage.list': operation(
		'usage.list',
		'GET',
		'/v1/events',
		z.strictObject({
			meter_id: z.string().optional(),
			customer_id: z.string().optional(),
			reference: z.string().optional(),
			limit: z.number().min(1).max(100).optional(),
			starting_after: z.string().optional(),
		}),
		outputUsageEventListApiResponseDto,
		'List usage events.',
		'read',
	),
	'usage.preview': operation(
		'usage.preview',
		'POST',
		'/v1/events/preview',
		z.strictObject({ body: inputIngestUsageEventsApiRequestDto }),
		outputPreviewUsageEventsApiResponseDto,
		'Preview usage events. Pass the request fields in body.',
		'read',
	),
	'webhooks.acknowledge': operation(
		'webhooks.acknowledge',
		'POST',
		'/v1/webhooks/{id}/events/{event_id}/ack',
		z.strictObject({
			id: segment,
			event_id: segment,
			body: inputAcknowledgeWebhookEventRequestEntity,
		}),
		outputWebhookEventAckEntity,
		'Acknowledge a CLI webhook event. Pass the request fields in body.',
		'destructive',
	),
	'webhooks.create': operation(
		'webhooks.create',
		'POST',
		'/v1/webhooks',
		z.strictObject({
			body: inputCreateWebhookRequestEntity
				.refine(
					(v) =>
						!v.url || z.url({ protocol: /^https$/ }).safeParse(v.url).success,
					'Use an HTTPS endpoint',
				)
				.refine(
					(v) => v.delivery_mode === 'cli' || !!v.url,
					'Provide a delivery URL',
				),
			replaceSigningSecret: z.boolean().optional(),
		}),
		outputWebhookEntity,
		'Create a webhook endpoint. Set replaceSigningSecret to overwrite the stored account signature with the new secret. Pass the request fields in body.',
		'destructive',
	),
	'webhooks.delete': operation(
		'webhooks.delete',
		'DELETE',
		'/v1/webhooks/{id}',
		z.strictObject({ id: segment }),
		outputWebhookEntity,
		'Delete a webhook endpoint.',
		'destructive',
	),
	'webhooks.get': operation(
		'webhooks.get',
		'GET',
		'/v1/webhooks/{id}',
		z.strictObject({ id: segment }),
		outputWebhookEntity,
		'Retrieve a webhook endpoint.',
		'read',
	),
	'webhooks.list': operation(
		'webhooks.list',
		'GET',
		'/v1/webhooks',
		z.strictObject({
			page_number: z.int().positive().optional(),
			page_size: z.int().positive().optional(),
		}),
		outputWebhookListEntity,
		'List webhook endpoints.',
		'read',
	),
	'webhooks.listPendingEvents': operation(
		'webhooks.listPendingEvents',
		'GET',
		'/v1/webhooks/{id}/events/pending',
		z.strictObject({ id: segment, limit: z.int().min(1).max(100).optional() }),
		outputWebhookPendingEventListEntity,
		'List pending events for a CLI webhook endpoint.',
		'read',
	),
	'webhooks.update': operation(
		'webhooks.update',
		'PATCH',
		'/v1/webhooks/{id}',
		z.strictObject({
			id: segment,
			body: inputUpdateWebhookRequestEntity
				.refine(
					(value) => Object.values(value).some((v) => v !== undefined),
					'Provide a change',
				)
				.refine(
					(v) =>
						!v.url || z.url({ protocol: /^https$/ }).safeParse(v.url).success,
					'Use an HTTPS endpoint',
				),
		}),
		outputWebhookEntity,
		'Update a webhook endpoint. Pass the request fields in body.',
		'destructive',
	),
};
export const creemEndpoints = {
	affiliates: {
		createInvite: operations['affiliates.createInvite'].endpoint,
		get: operations['affiliates.get'].endpoint,
		list: operations['affiliates.list'].endpoint,
		listCommissions: operations['affiliates.listCommissions'].endpoint,
		listInvites: operations['affiliates.listInvites'].endpoint,
	},
	catalog: {
		getCatalogRevision: operations['catalog.getCatalogRevision'].endpoint,
		promote: operations['catalog.promote'].endpoint,
		validate: operations['catalog.validate'].endpoint,
	},
	checkouts: {
		create: operations['checkouts.create'].endpoint,
		get: operations['checkouts.get'].endpoint,
	},
	credits: {
		closeAccount: operations['credits.closeAccount'].endpoint,
		createAccount: operations['credits.createAccount'].endpoint,
		creditAccount: operations['credits.creditAccount'].endpoint,
		debitAccount: operations['credits.debitAccount'].endpoint,
		freezeAccount: operations['credits.freezeAccount'].endpoint,
		getAccount: operations['credits.getAccount'].endpoint,
		getAccountBalance: operations['credits.getAccountBalance'].endpoint,
		getTransaction: operations['credits.getTransaction'].endpoint,
		listAccountEntries: operations['credits.listAccountEntries'].endpoint,
		listAccounts: operations['credits.listAccounts'].endpoint,
		listTransactionsByReference:
			operations['credits.listTransactionsByReference'].endpoint,
		postTransaction: operations['credits.postTransaction'].endpoint,
		reverseAccountTransaction:
			operations['credits.reverseAccountTransaction'].endpoint,
		reverseTransaction: operations['credits.reverseTransaction'].endpoint,
		unfreezeAccount: operations['credits.unfreezeAccount'].endpoint,
	},
	customers: {
		create: operations['customers.create'].endpoint,
		createBillingLink: operations['customers.createBillingLink'].endpoint,
		get: operations['customers.get'].endpoint,
		list: operations['customers.list'].endpoint,
		listLicenses: operations['customers.listLicenses'].endpoint,
		listOrders: operations['customers.listOrders'].endpoint,
		listSubscriptions: operations['customers.listSubscriptions'].endpoint,
		update: operations['customers.update'].endpoint,
	},
	discounts: {
		create: operations['discounts.create'].endpoint,
		delete: operations['discounts.delete'].endpoint,
		get: operations['discounts.get'].endpoint,
		search: operations['discounts.search'].endpoint,
		update: operations['discounts.update'].endpoint,
	},
	licenses: {
		activate: operations['licenses.activate'].endpoint,
		deactivate: operations['licenses.deactivate'].endpoint,
		listInstances: operations['licenses.listInstances'].endpoint,
		validate: operations['licenses.validate'].endpoint,
	},
	meters: {
		archive: operations['meters.archive'].endpoint,
		create: operations['meters.create'].endpoint,
		get: operations['meters.get'].endpoint,
		getMeterConsumedUnits: operations['meters.getMeterConsumedUnits'].endpoint,
		list: operations['meters.list'].endpoint,
		preview: operations['meters.preview'].endpoint,
		previewExisting: operations['meters.previewExisting'].endpoint,
		unarchive: operations['meters.unarchive'].endpoint,
		update: operations['meters.update'].endpoint,
	},
	moderation: { screenPrompt: operations['moderation.screenPrompt'].endpoint },
	productGroups: {
		addProduct: operations['productGroups.addProduct'].endpoint,
		create: operations['productGroups.create'].endpoint,
		delete: operations['productGroups.delete'].endpoint,
		get: operations['productGroups.get'].endpoint,
		list: operations['productGroups.list'].endpoint,
		removeProduct: operations['productGroups.removeProduct'].endpoint,
		update: operations['productGroups.update'].endpoint,
	},
	products: {
		archive: operations['products.archive'].endpoint,
		create: operations['products.create'].endpoint,
		get: operations['products.get'].endpoint,
		listPrices: operations['products.listPrices'].endpoint,
		search: operations['products.search'].endpoint,
		update: operations['products.update'].endpoint,
	},
	refunds: { create: operations['refunds.create'].endpoint },
	splits: {
		create: operations['splits.create'].endpoint,
		delete: operations['splits.delete'].endpoint,
		get: operations['splits.get'].endpoint,
		list: operations['splits.list'].endpoint,
	},
	stats: { getMetricsSummary: operations['stats.getMetricsSummary'].endpoint },
	subscriptions: {
		cancel: operations['subscriptions.cancel'].endpoint,
		endTrial: operations['subscriptions.endTrial'].endpoint,
		get: operations['subscriptions.get'].endpoint,
		pause: operations['subscriptions.pause'].endpoint,
		resume: operations['subscriptions.resume'].endpoint,
		search: operations['subscriptions.search'].endpoint,
		update: operations['subscriptions.update'].endpoint,
		upgrade: operations['subscriptions.upgrade'].endpoint,
	},
	transactions: {
		get: operations['transactions.get'].endpoint,
		search: operations['transactions.search'].endpoint,
	},
	usage: {
		ingest: operations['usage.ingest'].endpoint,
		list: operations['usage.list'].endpoint,
		preview: operations['usage.preview'].endpoint,
	},
	webhooks: {
		acknowledge: operations['webhooks.acknowledge'].endpoint,
		create: operations['webhooks.create'].endpoint,
		delete: operations['webhooks.delete'].endpoint,
		get: operations['webhooks.get'].endpoint,
		list: operations['webhooks.list'].endpoint,
		listPendingEvents: operations['webhooks.listPendingEvents'].endpoint,
		update: operations['webhooks.update'].endpoint,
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
export const creemEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const creemEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const creemEndpointInputSchemas = project('input');
export const creemEndpointOutputSchemas = project('output');

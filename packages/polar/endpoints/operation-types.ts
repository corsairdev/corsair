// Generated from Polar's OpenAPI spec (https://api.polar.sh/openapi.json (Polar API 2026-10),
// fetched 2026-12-09); polar-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type PolarJsonValue =
	| null
	| boolean
	| number
	| string
	| PolarJsonValue[]
	| { [key: string]: PolarJsonValue | undefined };

export const POLAR_OPERATION_IDS = [
	'benefitGrants.list',
	'benefits.create',
	'benefits.delete',
	'benefits.get',
	'benefits.list',
	'benefits.listFiles',
	'benefits.listGrants',
	'benefits.update',
	'checkoutLinks.create',
	'checkoutLinks.delete',
	'checkoutLinks.get',
	'checkoutLinks.list',
	'checkoutLinks.update',
	'checkouts.create',
	'checkouts.get',
	'checkouts.list',
	'checkouts.update',
	'customFields.create',
	'customFields.delete',
	'customFields.get',
	'customFields.list',
	'customFields.update',
	'customerMeters.get',
	'customerMeters.list',
	'customerSeats.assign',
	'customerSeats.list',
	'customerSeats.resendInvitation',
	'customerSeats.revoke',
	'customerSessions.create',
	'customers.create',
	'customers.delete',
	'customers.deleteByExternalId',
	'customers.get',
	'customers.getByExternalId',
	'customers.getState',
	'customers.getStateByExternalId',
	'customers.list',
	'customers.listPaymentMethods',
	'customers.listPaymentMethodsByExternalId',
	'customers.update',
	'customers.updateByExternalId',
	'discounts.create',
	'discounts.delete',
	'discounts.get',
	'discounts.list',
	'discounts.update',
	'disputes.accept',
	'disputes.get',
	'disputes.list',
	'eventTypes.list',
	'eventTypes.update',
	'events.get',
	'events.ingest',
	'events.list',
	'events.listNames',
	'files.completeUpload',
	'files.create',
	'files.delete',
	'files.list',
	'files.update',
	'licenseKeys.activate',
	'licenseKeys.deactivate',
	'licenseKeys.get',
	'licenseKeys.getActivation',
	'licenseKeys.list',
	'licenseKeys.rotate',
	'licenseKeys.update',
	'licenseKeys.validate',
	'members.create',
	'members.createByCustomerExternalId',
	'members.delete',
	'members.deleteByExternalId',
	'members.get',
	'members.getByExternalId',
	'members.list',
	'members.listByCustomerExternalId',
	'members.update',
	'members.updateByExternalId',
	'meters.create',
	'meters.get',
	'meters.getQuantities',
	'meters.list',
	'meters.update',
	'metrics.get',
	'metrics.getLimits',
	'orders.create',
	'orders.export',
	'orders.finalize',
	'orders.generateInvoice',
	'orders.get',
	'orders.getInvoice',
	'orders.getReceipt',
	'orders.list',
	'orders.update',
	'organizations.create',
	'organizations.get',
	'organizations.list',
	'organizations.update',
	'payments.get',
	'payments.list',
	'products.create',
	'products.delete',
	'products.get',
	'products.list',
	'products.update',
	'products.updateBenefits',
	'refunds.create',
	'refunds.list',
	'subscriptions.create',
	'subscriptions.get',
	'subscriptions.list',
	'subscriptions.revoke',
	'subscriptions.update',
	'webhookDeliveries.list',
	'webhookEndpoints.create',
	'webhookEndpoints.delete',
	'webhookEndpoints.get',
	'webhookEndpoints.list',
	'webhookEndpoints.resetSecret',
	'webhookEndpoints.update',
	'webhookEvents.redeliver',
] as const;

export type PolarOperationId = (typeof POLAR_OPERATION_IDS)[number];

export type PolarAddressInputInput = {
	line1?: string | null;
	line2?: string | null;
	postal_code?: string | null;
	city?: string | null;
	state?: string | null;
	country:
		| 'AD'
		| 'AE'
		| 'AF'
		| 'AG'
		| 'AI'
		| 'AL'
		| 'AM'
		| 'AO'
		| 'AQ'
		| 'AR'
		| 'AS'
		| 'AT'
		| 'AU'
		| 'AW'
		| 'AX'
		| 'AZ'
		| 'BA'
		| 'BB'
		| 'BD'
		| 'BE'
		| 'BF'
		| 'BG'
		| 'BH'
		| 'BI'
		| 'BJ'
		| 'BL'
		| 'BM'
		| 'BN'
		| 'BO'
		| 'BQ'
		| 'BR'
		| 'BS'
		| 'BT'
		| 'BV'
		| 'BW'
		| 'BY'
		| 'BZ'
		| 'CA'
		| 'CC'
		| 'CD'
		| 'CF'
		| 'CG'
		| 'CH'
		| 'CI'
		| 'CK'
		| 'CL'
		| 'CM'
		| 'CN'
		| 'CO'
		| 'CR'
		| 'CV'
		| 'CW'
		| 'CX'
		| 'CY'
		| 'CZ'
		| 'DE'
		| 'DJ'
		| 'DK'
		| 'DM'
		| 'DO'
		| 'DZ'
		| 'EC'
		| 'EE'
		| 'EG'
		| 'EH'
		| 'ER'
		| 'ES'
		| 'ET'
		| 'FI'
		| 'FJ'
		| 'FK'
		| 'FM'
		| 'FO'
		| 'FR'
		| 'GA'
		| 'GB'
		| 'GD'
		| 'GE'
		| 'GF'
		| 'GG'
		| 'GH'
		| 'GI'
		| 'GL'
		| 'GM'
		| 'GN'
		| 'GP'
		| 'GQ'
		| 'GR'
		| 'GS'
		| 'GT'
		| 'GU'
		| 'GW'
		| 'GY'
		| 'HK'
		| 'HM'
		| 'HN'
		| 'HR'
		| 'HT'
		| 'HU'
		| 'ID'
		| 'IE'
		| 'IL'
		| 'IM'
		| 'IN'
		| 'IO'
		| 'IQ'
		| 'IS'
		| 'IT'
		| 'JE'
		| 'JM'
		| 'JO'
		| 'JP'
		| 'KE'
		| 'KG'
		| 'KH'
		| 'KI'
		| 'KM'
		| 'KN'
		| 'KR'
		| 'KW'
		| 'KY'
		| 'KZ'
		| 'LA'
		| 'LB'
		| 'LC'
		| 'LI'
		| 'LK'
		| 'LR'
		| 'LS'
		| 'LT'
		| 'LU'
		| 'LV'
		| 'LY'
		| 'MA'
		| 'MC'
		| 'MD'
		| 'ME'
		| 'MF'
		| 'MG'
		| 'MH'
		| 'MK'
		| 'ML'
		| 'MM'
		| 'MN'
		| 'MO'
		| 'MP'
		| 'MQ'
		| 'MR'
		| 'MS'
		| 'MT'
		| 'MU'
		| 'MV'
		| 'MW'
		| 'MX'
		| 'MY'
		| 'MZ'
		| 'NA'
		| 'NC'
		| 'NE'
		| 'NF'
		| 'NG'
		| 'NI'
		| 'NL'
		| 'NO'
		| 'NP'
		| 'NR'
		| 'NU'
		| 'NZ'
		| 'OM'
		| 'PA'
		| 'PE'
		| 'PF'
		| 'PG'
		| 'PH'
		| 'PK'
		| 'PL'
		| 'PM'
		| 'PN'
		| 'PR'
		| 'PS'
		| 'PT'
		| 'PW'
		| 'PY'
		| 'QA'
		| 'RE'
		| 'RO'
		| 'RS'
		| 'RW'
		| 'SA'
		| 'SB'
		| 'SC'
		| 'SD'
		| 'SE'
		| 'SG'
		| 'SH'
		| 'SI'
		| 'SJ'
		| 'SK'
		| 'SL'
		| 'SM'
		| 'SN'
		| 'SO'
		| 'SR'
		| 'SS'
		| 'ST'
		| 'SV'
		| 'SX'
		| 'SZ'
		| 'TC'
		| 'TD'
		| 'TF'
		| 'TG'
		| 'TH'
		| 'TJ'
		| 'TK'
		| 'TL'
		| 'TM'
		| 'TN'
		| 'TO'
		| 'TR'
		| 'TT'
		| 'TV'
		| 'TW'
		| 'TZ'
		| 'UA'
		| 'UG'
		| 'UM'
		| 'US'
		| 'UY'
		| 'UZ'
		| 'VA'
		| 'VC'
		| 'VE'
		| 'VG'
		| 'VI'
		| 'VN'
		| 'VU'
		| 'WF'
		| 'WS'
		| 'YE'
		| 'YT'
		| 'ZA'
		| 'ZM'
		| 'ZW';
};

export type PolarAggregationFunctionInput =
	| 'count'
	| 'sum'
	| 'max'
	| 'min'
	| 'avg'
	| 'unique';

/** Schema to attach a custom field to a resource. */
export type PolarAttachedCustomFieldCreateInput = {
	/** ID of the custom field to attach. */
	custom_field_id: string;
	/** Whether the value is required for this custom field. */
	required: boolean;
};

/** Properties for creating a benefit of type `custom`. */
export type PolarBenefitCustomCreatePropertiesInput = {
	note?: string | null | null;
};

/** Properties for a benefit of type `custom`. */
export type PolarBenefitCustomPropertiesInput = {
	note: string | null | null;
};

/** Properties to create a benefit of type `discord`. */
export type PolarBenefitDiscordCreatePropertiesInput = {
	/** The ID of the Discord server. */
	guild_id: string;
	/** The ID of the Discord role to grant. */
	role_id: string;
	/** Whether to kick the member from the Discord server on revocation. */
	kick_member: boolean;
};

export type PolarBenefitDownloadablesCreatePropertiesInput = {
	archived?: Record<string, boolean>;
	files: Array<string>;
};

/** Properties for creating a benefit of type `feature_flag`. */
export type PolarBenefitFeatureFlagCreatePropertiesInput = Record<
	string,
	PolarJsonValue
>;

/** Properties for a benefit of type `feature_flag`. */
export type PolarBenefitFeatureFlagPropertiesInput = Record<
	string,
	PolarJsonValue
>;

/** Properties to create a benefit of type `github_repository`. */
export type PolarBenefitGitHubRepositoryCreatePropertiesInput = {
	/** The owner of the repository. */
	repository_owner: string;
	/** The name of the repository. */
	repository_name: string;
	/** The permission level to grant. Read more about roles and their permissions on [GitHub documentation](https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization#permissions-for-each-role). */
	permission: 'pull' | 'triage' | 'push' | 'maintain' | 'admin';
};

export type PolarBenefitGrantSortPropertyInput =
	| 'created_at'
	| '-created_at'
	| 'granted_at'
	| '-granted_at'
	| 'revoked_at'
	| '-revoked_at';

export type PolarBenefitLicenseKeyActivationCreatePropertiesInput = {
	limit: number;
	enable_customer_admin: boolean;
};

export type PolarBenefitLicenseKeyExpirationPropertiesInput = {
	ttl: number;
	timeframe: 'year' | 'month' | 'day';
};

export type PolarBenefitLicenseKeysCreatePropertiesInput = {
	prefix?: string | null;
	expires?: PolarBenefitLicenseKeyExpirationPropertiesInput | null;
	activations?: PolarBenefitLicenseKeyActivationCreatePropertiesInput | null;
	limit_usage?: number | null;
};

/** Properties for creating a benefit of type `meter_unit`. */
export type PolarBenefitMeterCreditCreatePropertiesInput = {
	units: number;
	rollover: boolean;
	meter_id: string;
};

export type PolarBenefitSlackSharedChannelCreatePropertiesInput = {
	/** Polar Slack integration to use for this benefit. */
	slack_integration_id: string;
	channel_name_template: string;
	private?: boolean;
	welcome_message?: string | null;
	archive_on_revoke?: boolean;
	team_invitees?: Array<string>;
};

export type PolarBenefitSortPropertyInput =
	| 'created_at'
	| '-created_at'
	| 'description'
	| '-description'
	| 'type'
	| '-type'
	| 'user_order'
	| '-user_order';

export type PolarBenefitTypeInput =
	| 'custom'
	| 'discord'
	| 'github_repository'
	| 'downloadables'
	| 'license_keys'
	| 'meter_credit'
	| 'feature_flag'
	| 'slack_shared_channel';

export type PolarBenefitVisibilityInput = 'draft' | 'private' | 'public';

export type PolarCheckoutLinkSortPropertyInput =
	| 'created_at'
	| '-created_at'
	| 'label'
	| '-label'
	| 'success_url'
	| '-success_url'
	| 'allow_discount_codes'
	| '-allow_discount_codes';

export type PolarCheckoutSortPropertyInput =
	| 'created_at'
	| '-created_at'
	| 'expires_at'
	| '-expires_at'
	| 'status'
	| '-status';

export type PolarCheckoutStatusInput =
	| 'open'
	| 'expired'
	| 'confirmed'
	| 'succeeded'
	| 'failed';

export type PolarCostMetadataInputInput = {
	/** The amount in cents. */
	amount: number | string;
	/** The currency. Currently, only `usd` is supported. */
	currency: string;
};

export type PolarCountAggregationInput = {
	func?: 'count';
};

export type PolarCustomFieldCheckboxPropertiesInput = {
	form_label?: string;
	form_help_text?: string;
	form_placeholder?: string;
};

export type PolarCustomFieldDatePropertiesInput = {
	form_label?: string;
	form_help_text?: string;
	form_placeholder?: string;
	ge?: number;
	le?: number;
};

export type PolarCustomFieldNumberPropertiesInput = {
	form_label?: string;
	form_help_text?: string;
	form_placeholder?: string;
	ge?: number;
	le?: number;
};

export type PolarCustomFieldSelectOptionInput = {
	value: string;
	label: string;
};

export type PolarCustomFieldSelectPropertiesInput = {
	form_label?: string;
	form_help_text?: string;
	form_placeholder?: string;
	options: Array<PolarCustomFieldSelectOptionInput>;
};

export type PolarCustomFieldSortPropertyInput =
	| 'created_at'
	| '-created_at'
	| 'slug'
	| '-slug'
	| 'name'
	| '-name'
	| 'type'
	| '-type';

export type PolarCustomFieldTextPropertiesInput = {
	form_label?: string;
	form_help_text?: string;
	form_placeholder?: string;
	textarea?: boolean;
	min_length?: number;
	max_length?: number;
};

export type PolarCustomFieldTypeInput =
	| 'text'
	| 'number'
	| 'date'
	| 'checkbox'
	| 'select';

export type PolarCustomerCancellationReasonInput =
	| 'customer_service'
	| 'low_quality'
	| 'missing_features'
	| 'switched_service'
	| 'too_complex'
	| 'too_expensive'
	| 'unused'
	| 'other';

export type PolarCustomerMeterSortPropertyInput =
	| 'created_at'
	| '-created_at'
	| 'modified_at'
	| '-modified_at'
	| 'customer_id'
	| '-customer_id'
	| 'customer_name'
	| '-customer_name'
	| 'meter_id'
	| '-meter_id'
	| 'meter_name'
	| '-meter_name'
	| 'consumed_units'
	| '-consumed_units'
	| 'credited_units'
	| '-credited_units'
	| 'balance'
	| '-balance';

export type PolarCustomerPortalCustomerSettingsInput = {
	allow_email_change?: boolean;
};

export type PolarCustomerPortalSubscriptionSettingsInput = {
	update_seats: boolean;
	update_plan: boolean;
	update_units?: boolean;
	pause?: boolean;
};

export type PolarCustomerPortalUsageSettingsInput = {
	show: boolean;
};

export type PolarCustomerSortPropertyInput =
	| 'created_at'
	| '-created_at'
	| 'email'
	| '-email'
	| 'name'
	| '-name';

export type PolarCustomerTypeInput = 'individual' | 'team';

export type PolarDiscountDurationInput = 'once' | 'forever' | 'repeating';

export type PolarDiscountSortPropertyInput =
	| 'created_at'
	| '-created_at'
	| 'name'
	| '-name'
	| 'code'
	| '-code'
	| 'redemptions_count'
	| '-redemptions_count'
	| 'ends_at'
	| '-ends_at';

export type PolarDiscountTypeInput = 'fixed' | 'percentage';

export type PolarDisputeSortPropertyInput =
	| 'created_at'
	| '-created_at'
	| 'amount'
	| '-amount';

export type PolarDisputeStatusInput =
	| 'prevented'
	| 'early_warning'
	| 'needs_response'
	| 'under_review'
	| 'lost'
	| 'won';

export type PolarEventCreateCustomerInput = {
	/** The timestamp of the event. */
	timestamp?: string;
	/** The name of the event. */
	name: string;
	/** The ID of the organization owning the event. **Required unless you use an organization token.** */
	organization_id?: string | null;
	/** Your unique identifier for this event. Useful for deduplication and parent-child relationships. */
	external_id?: string | null;
	/** The ID of the parent event. Can be either a Polar event ID (UUID) or an external event ID. */
	parent_id?: string | null;
	/** Key-value object allowing you to store additional information about the event. Some keys like `_llm` are structured data that are handled specially by Polar. The key must be a string with a maximum length of **40 characters**. The value must be either: * A string with a maximum length of **500… */
	metadata?: PolarEventMetadataInputInput;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id: string;
	/** ID of the member within the customer's organization who performed the action. Used for member-level attribution in B2B. */
	member_id?: string | null;
};

export type PolarEventCreateExternalCustomerInput = {
	/** The timestamp of the event. */
	timestamp?: string;
	/** The name of the event. */
	name: string;
	/** The ID of the organization owning the event. **Required unless you use an organization token.** */
	organization_id?: string | null;
	/** Your unique identifier for this event. Useful for deduplication and parent-child relationships. */
	external_id?: string | null;
	/** The ID of the parent event. Can be either a Polar event ID (UUID) or an external event ID. */
	parent_id?: string | null;
	/** Key-value object allowing you to store additional information about the event. Some keys like `_llm` are structured data that are handled specially by Polar. The key must be a string with a maximum length of **40 characters**. The value must be either: * A string with a maximum length of **500… */
	metadata?: PolarEventMetadataInputInput;
	/** ID of the customer in your system associated with the event. */
	external_customer_id: string;
	/** ID of the member in your system within the customer's organization who performed the action. Used for member-level attribution in B2B. */
	external_member_id?: string | null;
};

export type PolarEventMetadataInputInput = {
	_cost?: PolarCostMetadataInputInput;
	_llm?: PolarLLMMetadataInput;
	[key: string]:
		| (string | number | boolean)
		| PolarCostMetadataInputInput
		| PolarLLMMetadataInput
		| undefined;
};

export type PolarEventNamesSortPropertyInput =
	| 'name'
	| '-name'
	| 'occurrences'
	| '-occurrences'
	| 'first_seen'
	| '-first_seen'
	| 'last_seen'
	| '-last_seen';

export type PolarEventSortPropertyInput = 'timestamp' | '-timestamp';

export type PolarEventSourceInput = 'system' | 'user';

export type PolarEventTypesSortPropertyInput =
	| 'name'
	| '-name'
	| 'label'
	| '-label'
	| 'occurrences'
	| '-occurrences'
	| 'first_seen'
	| '-first_seen'
	| 'last_seen'
	| '-last_seen';

/** A price that already exists for this product. Useful when updating a product if you want to keep an existing price. */
export type PolarExistingProductPriceInput = {
	id: string;
};

export type PolarFilterInput = {
	conjunction: PolarFilterConjunctionInput;
	clauses: Array<PolarFilterClauseInput | PolarFilterInput>;
};

export type PolarFilterClauseInput = {
	property: string;
	operator: PolarFilterOperatorInput;
	value: string | number | boolean;
};

export type PolarFilterConjunctionInput = 'and' | 'or';

export type PolarFilterOperatorInput =
	| 'eq'
	| 'ne'
	| 'gt'
	| 'gte'
	| 'lt'
	| 'lte'
	| 'like'
	| 'not_like';

export type PolarLLMMetadataInput = {
	/** The vendor of the event. */
	vendor: string;
	/** The model used for the event. */
	model: string;
	/** The LLM prompt used for the event. */
	prompt?: string | null;
	/** The LLM response used for the event. */
	response?: string | null;
	/** The number of LLM input tokens used for the event. */
	input_tokens: number;
	/** The number of LLM cached tokens that were used for the event. */
	cached_input_tokens?: number;
	/** The number of LLM output tokens used for the event. */
	output_tokens: number;
	/** The total number of LLM tokens used for the event. */
	total_tokens: number;
};

export type PolarLicenseKeyStatusInput = 'granted' | 'revoked' | 'disabled';

/** Schema for creating an owner member during customer creation. */
export type PolarMemberOwnerCreateInput = {
	/** The email address of the member. */
	email: string;
	name?: string | null;
	/** The ID of the member in your system. This must be unique within the customer. */
	external_id?: string | null;
};

export type PolarMemberRoleInput = 'owner' | 'billing_manager' | 'member';

export type PolarMemberSortPropertyInput = 'created_at' | '-created_at';

export type PolarMetadataQueryInput = Record<
	string,
	string | number | boolean | Array<string> | Array<number> | Array<boolean>
> | null;

export type PolarMeterSortPropertyInput =
	| 'created_at'
	| '-created_at'
	| 'name'
	| '-name';

export type PolarMeterUnitInput = 'scalar' | 'token' | 'custom';

export type PolarOrderExportColumnInput =
	| 'email'
	| 'created_at'
	| 'product'
	| 'net_amount'
	| 'currency'
	| 'status'
	| 'invoice_number'
	| 'customer_name'
	| 'billing_name'
	| 'billing_country'
	| 'subtotal_amount'
	| 'discount_amount'
	| 'tax_amount'
	| 'total_amount'
	| 'refunded_amount'
	| 'billing_reason';

export type PolarOrderSortPropertyInput =
	| 'created_at'
	| '-created_at'
	| 'status'
	| '-status'
	| 'invoice_number'
	| '-invoice_number'
	| 'amount'
	| '-amount'
	| 'net_amount'
	| '-net_amount'
	| 'customer'
	| '-customer'
	| 'product'
	| '-product'
	| 'discount'
	| '-discount'
	| 'subscription'
	| '-subscription';

export type PolarOrderStatusInput =
	| 'draft'
	| 'pending'
	| 'paid'
	| 'refunded'
	| 'partially_refunded'
	| 'void';

export type PolarOrganizationCompanyLegalEntitySchemaInput = {
	type: 'company';
	registered_name: string;
};

export type PolarOrganizationCustomerEmailSettingsInput = {
	order_confirmation: boolean;
	payment_method_expiration_reminder: boolean;
	subscription_cancellation: boolean;
	subscription_confirmation: boolean;
	subscription_cycled: boolean;
	subscription_cycled_after_trial: boolean;
	subscription_past_due: boolean;
	subscription_paused: boolean;
	subscription_resumed: boolean;
	subscription_renewal_reminder: boolean;
	subscription_revoked: boolean;
	subscription_trial_conversion_reminder: boolean;
	subscription_uncanceled: boolean;
	subscription_updated: boolean;
};

export type PolarOrganizationCustomerPortalSettingsInput = {
	usage: PolarCustomerPortalUsageSettingsInput;
	subscription: PolarCustomerPortalSubscriptionSettingsInput;
	customer?: PolarCustomerPortalCustomerSettingsInput;
};

export type PolarOrganizationDetailsInput = {
	/** Description of digital products being sold. */
	product_description?: string | null;
	/** Categories of products being sold. */
	selling_categories?: Array<string>;
	/** Pricing models used by the organization. */
	pricing_models?: Array<string>;
	/** Switching from another platform? */
	switching?: boolean;
	/** Which platform the organization is migrating from. */
	switching_from?:
		| 'paddle'
		| 'lemon_squeezy'
		| 'gumroad'
		| 'stripe'
		| 'other'
		| null;
};

export type PolarOrganizationDisputeSettingsUpdateInput = {
	/** Concede disputes below this amount, in USD cents, without asking the organization. A dispute charged in another currency converts at the rate its payment settled at. `null` turns it off. The disputed amount and the processor's dispute fee are still deducted. */
	auto_accept_below_amount?: number | null;
};

/** Feature settings that organizations can update themselves. Other feature settings are managed by Polar staff: they're ignored if provided and keep their current value. */
export type PolarOrganizationFeatureSettingsUpdateInput = {
	/** If this organization has the Member model enabled */
	member_model_enabled?: boolean;
	/** If this organization has checkout localization enabled */
	checkout_localization_enabled?: boolean;
	/** Ordered list of metric slugs shown on the dashboard overview. */
	overview_metrics?: Array<string> | null;
};

export type PolarOrganizationIndividualLegalEntitySchemaInput = {
	type: 'individual';
};

export type PolarOrganizationSocialLinkInput = {
	/** The social platform of the URL */
	platform: PolarOrganizationSocialPlatformsInput;
	/** The URL to the organization profile */
	url: string;
};

export type PolarOrganizationSocialPlatformsInput =
	| 'x'
	| 'github'
	| 'facebook'
	| 'instagram'
	| 'youtube'
	| 'tiktok'
	| 'linkedin'
	| 'threads'
	| 'discord'
	| 'other';

export type PolarOrganizationSortPropertyInput =
	| 'created_at'
	| '-created_at'
	| 'slug'
	| '-slug'
	| 'name'
	| '-name'
	| 'next_review_threshold'
	| '-next_review_threshold'
	| 'days_in_status'
	| '-days_in_status';

export type PolarOrganizationSubscriptionSettingsInput = {
	allow_multiple_subscriptions: boolean;
	proration_behavior: 'invoice' | 'prorate' | 'next_period';
	benefit_revocation_grace_period: number;
	prevent_trial_abuse: boolean;
	allow_customer_updates: boolean;
};

export type PolarPaymentSortPropertyInput =
	| 'created_at'
	| '-created_at'
	| 'status'
	| '-status'
	| 'amount'
	| '-amount'
	| 'method'
	| '-method';

export type PolarPaymentStatusInput = 'pending' | 'succeeded' | 'failed';

export type PolarPresentmentCurrencyInput =
	| 'aed'
	| 'all'
	| 'amd'
	| 'aoa'
	| 'ars'
	| 'aud'
	| 'awg'
	| 'azn'
	| 'bam'
	| 'bbd'
	| 'bdt'
	| 'bif'
	| 'bmd'
	| 'bnd'
	| 'bob'
	| 'brl'
	| 'bsd'
	| 'bwp'
	| 'bzd'
	| 'cad'
	| 'cdf'
	| 'chf'
	| 'clp'
	| 'cny'
	| 'cop'
	| 'crc'
	| 'cve'
	| 'czk'
	| 'djf'
	| 'dkk'
	| 'dop'
	| 'dzd'
	| 'egp'
	| 'etb'
	| 'eur'
	| 'fjd'
	| 'fkp'
	| 'gbp'
	| 'gel'
	| 'gip'
	| 'gmd'
	| 'gnf'
	| 'gtq'
	| 'gyd'
	| 'hkd'
	| 'hnl'
	| 'htg'
	| 'huf'
	| 'idr'
	| 'ils'
	| 'inr'
	| 'isk'
	| 'jmd'
	| 'jpy'
	| 'kes'
	| 'kgs'
	| 'khr'
	| 'kmf'
	| 'krw'
	| 'kyd'
	| 'kzt'
	| 'lak'
	| 'lkr'
	| 'lrd'
	| 'lsl'
	| 'mad'
	| 'mdl'
	| 'mga'
	| 'mkd'
	| 'mnt'
	| 'mop'
	| 'mur'
	| 'mvr'
	| 'mwk'
	| 'mxn'
	| 'myr'
	| 'mzn'
	| 'nad'
	| 'ngn'
	| 'nio'
	| 'nok'
	| 'npr'
	| 'nzd'
	| 'pab'
	| 'pen'
	| 'pgk'
	| 'php'
	| 'pkr'
	| 'pln'
	| 'pyg'
	| 'qar'
	| 'ron'
	| 'rsd'
	| 'rwf'
	| 'sar'
	| 'sbd'
	| 'scr'
	| 'sek'
	| 'sgd'
	| 'shp'
	| 'sos'
	| 'srd'
	| 'szl'
	| 'thb'
	| 'tjs'
	| 'top'
	| 'try'
	| 'ttd'
	| 'twd'
	| 'tzs'
	| 'uah'
	| 'ugx'
	| 'usd'
	| 'uyu'
	| 'uzs'
	| 'vnd'
	| 'vuv'
	| 'wst'
	| 'xaf'
	| 'xcd'
	| 'xcg'
	| 'xof'
	| 'xpf'
	| 'yer'
	| 'zar'
	| 'zmw';

export type PolarProductBillingTypeInput = 'one_time' | 'recurring';

/** Schema to create a pay-what-you-want price. */
export type PolarProductPriceCustomCreateInput = {
	amount_type: 'custom';
	/** The currency in which the customer will be charged. */
	price_currency?: PolarPresentmentCurrencyInput;
	/** The tax behavior of the price. If not set, it will default to the organization's default tax behavior. */
	tax_behavior?: PolarTaxBehaviorOptionInput | null;
	/** The minimum amount the customer can pay. If set to 0, the price is 'free or pay what you want' and $0 is accepted. If set to a value below the minimum price amount for the currency, it will be rejected. Defaults to the minimum price amount for the currency. Minimum per currency: - USD: 0.5 -… */
	minimum_amount?: number;
	/** The maximum amount the customer can pay. Maximum per currency: - USD: 999,999.99 - EUR: 999,999.99 - GBP: 999,999.99 - ARS: 1,400,000 - CDF: 2,800,000 - COP: 4,000,000 - IDR: 16,000,000 - KHR: 4,000,000 - LAK: 21,000,000 - MNT: 3,500,000 - MWK: 1,750,000 - NGN: 1,550,000 - TZS: 2,500,000 - UGX:… */
	maximum_amount?: number | null;
	/** The initial amount shown to the customer. If 0, the customer will see $0 as the default. If set to a value below the minimum price amount for the currency, it will be rejected.Minimum per currency: - USD: 0.5 - AED: 2 - ALL: 50 - AMD: 200 - AOA: 500 - ARS: 750 - AUD: 0.7 - AWG: 1 - AZN: 1 - BAM:… */
	preset_amount?: number | null;
};

/** Schema to create a fixed price. */
export type PolarProductPriceFixedCreateInput = {
	amount_type: 'fixed';
	/** The currency in which the customer will be charged. */
	price_currency?: PolarPresentmentCurrencyInput;
	/** The tax behavior of the price. If not set, it will default to the organization's default tax behavior. */
	tax_behavior?: PolarTaxBehaviorOptionInput | null;
	/** The price in cents. Set to `0` for a free price. Minimum amounts per currency: - USD: 0.5 - AED: 2 - ALL: 50 - AMD: 200 - AOA: 500 - ARS: 750 - AUD: 0.7 - AWG: 1 - AZN: 1 - BAM: 1 - BBD: 2 - BDT: 70 - BIF: 2,000 - BMD: 1 - BND: 1 - BOB: 5 - BRL: 2.5 - BSD: 1 - BWP: 10 - BZD: 2 - CAD: 0.7 - CDF:… */
	price_amount: number;
};

/** Schema to create a metered price billed from tiers on consumed units. */
export type PolarProductPriceMeteredTiersCreateInput = {
	amount_type: 'metered_tiers';
	/** The currency in which the customer will be charged. */
	price_currency?: PolarPresentmentCurrencyInput;
	/** The tax behavior of the price. If not set, it will default to the organization's default tax behavior. */
	tax_behavior?: PolarTaxBehaviorOptionInput | null;
	/** The ID of the meter associated to the price. */
	meter_id: string;
	/** Tiered pricing based on consumed units. */
	tiers: PolarTiersInputInput;
	/** Optional maximum amount in cents that can be charged, regardless of the number of units consumed. */
	cap_amount?: number | null;
};

/** Schema to create a metered price with a fixed unit price. */
export type PolarProductPriceMeteredUnitCreateInput = {
	amount_type: 'metered_unit';
	/** The currency in which the customer will be charged. */
	price_currency?: PolarPresentmentCurrencyInput;
	/** The tax behavior of the price. If not set, it will default to the organization's default tax behavior. */
	tax_behavior?: PolarTaxBehaviorOptionInput | null;
	/** The ID of the meter associated to the price. */
	meter_id: string;
	/** The price per unit in cents. Supports up to 12 decimal places. */
	unit_amount: number | string;
	/** Optional maximum amount in cents that can be charged, regardless of the number of units consumed. */
	cap_amount?: number | null;
};

/** Schema to create a seat-based price with volume-based tiers. */
export type PolarProductPriceSeatBasedCreateInput = {
	amount_type: 'seat_based';
	/** The currency in which the customer will be charged. */
	price_currency?: PolarPresentmentCurrencyInput;
	/** The tax behavior of the price. If not set, it will default to the organization's default tax behavior. */
	tax_behavior?: PolarTaxBehaviorOptionInput | null;
	/** Tiered pricing based on seat quantity */
	seat_tiers: PolarProductPriceSeatTiersInputInput;
};

/** A pricing tier for seat-based pricing. */
export type PolarProductPriceSeatTierInput = {
	/** Minimum number of seats (inclusive) */
	min_seats: number;
	/** Maximum number of seats (inclusive). None for unlimited. */
	max_seats?: number | null;
	/** Price per seat in cents for this tier */
	price_per_seat: number;
};

/** List of pricing tiers for seat-based pricing. The minimum and maximum seat limits are derived from the tiers: - minimum_seats = first tier's min_seats - maximum_seats = last tier's max_seats (None for unlimited) */
export type PolarProductPriceSeatTiersInputInput = {
	/** How tiers are applied. 'volume' prices all seats at the matching tier's rate. 'graduated' prices each tier's range independently. */
	seat_tier_type?: PolarSeatTierTypeInput;
	/** List of pricing tiers */
	tiers: Array<PolarProductPriceSeatTierInput>;
};

/** Schema to create a unit-based price: the buyer picks a quantity of units, pays for it up-front. On subscriptions, quantity changes are prorated. */
export type PolarProductPriceUnitBasedCreateInput = {
	amount_type: 'unit_based';
	/** The currency in which the customer will be charged. */
	price_currency?: PolarPresentmentCurrencyInput;
	/** The tax behavior of the price. If not set, it will default to the organization's default tax behavior. */
	tax_behavior?: PolarTaxBehaviorOptionInput | null;
	/** Tiered pricing based on the purchased unit quantity. */
	tiers: PolarTiersInputInput;
	/** The minimum purchasable quantity (inclusive). Defaults to 1 when not set. */
	minimum_units?: number | null;
	/** Per-locale unit nouns shown at checkout and on invoices. `{"en": {"=1": "device", "other": "devices"}}`. Defaults to "unit"/"units" when unset. */
	unit_label?: Record<string, Record<string, string>> | null;
};

export type PolarProductSortPropertyInput =
	| 'created_at'
	| '-created_at'
	| 'name'
	| '-name'
	| 'price_amount_type'
	| '-price_amount_type'
	| 'price_amount'
	| '-price_amount';

export type PolarProductVisibilityInput = 'draft' | 'private' | 'public';

export type PolarPropertyAggregationInput = {
	func: 'sum' | 'max' | 'min' | 'avg';
	property: string;
};

export type PolarRecurringIntervalInput = 'day' | 'week' | 'month' | 'year';

export type PolarRefundSortPropertyInput =
	| 'created_at'
	| '-created_at'
	| 'amount'
	| '-amount';

export type PolarS3FileCreateMultipartInput = {
	parts: Array<PolarS3FileCreatePartInput>;
};

export type PolarS3FileCreatePartInput = {
	number: number;
	chunk_start: number;
	chunk_end: number;
	checksum_sha256_base64?: string | null;
};

export type PolarS3FileUploadCompletedPartInput = {
	number: number;
	checksum_etag: string;
	checksum_sha256_base64: string | null;
};

export type PolarSeatTierTypeInput = 'volume' | 'graduated';

export type PolarSubscriptionProrationBehaviorInput =
	| 'invoice'
	| 'prorate'
	| 'next_period'
	| 'reset';

export type PolarSubscriptionSortPropertyInput =
	| 'customer'
	| '-customer'
	| 'status'
	| '-status'
	| 'started_at'
	| '-started_at'
	| 'current_period_end'
	| '-current_period_end'
	| 'ended_at'
	| '-ended_at'
	| 'ends_at'
	| '-ends_at'
	| 'amount'
	| '-amount'
	| 'product'
	| '-product'
	| 'discount'
	| '-discount';

export type PolarSubscriptionStatusInput =
	| 'incomplete'
	| 'incomplete_expired'
	| 'trialing'
	| 'active'
	| 'past_due'
	| 'canceled'
	| 'unpaid'
	| 'paused'
	| 'trial_ended';

export type PolarTaxBehaviorOptionInput =
	| 'location'
	| 'inclusive'
	| 'exclusive';

/** A tier submitted through the API. Rates stop at the reach of the BigInteger amount columns, with 12 decimal places. */
export type PolarTierInputInput = {
	bound?: number | null;
	unit_amount: number | string;
};

export type PolarTierTypeInput = 'volume' | 'graduated';

/** Tiers submitted through the API. Kept apart from `Tiers` so tightening a rule here never stops a stored row from loading. */
export type PolarTiersInputInput = {
	type: PolarTierTypeInput;
	tiers: Array<PolarTierInputInput>;
};

export type PolarTimeIntervalInput = 'year' | 'month' | 'week' | 'day' | 'hour';

export type PolarTrialIntervalInput = 'day' | 'week' | 'month' | 'year';

export type PolarUniqueAggregationInput = {
	func?: 'unique';
	property: string;
};

export type PolarWebhookEventTypeInput =
	| 'checkout.created'
	| 'checkout.updated'
	| 'checkout.expired'
	| 'customer.created'
	| 'customer.updated'
	| 'customer.deleted'
	| 'customer.state_changed'
	| 'customer_seat.assigned'
	| 'customer_seat.claimed'
	| 'customer_seat.revoked'
	| 'member.created'
	| 'member.updated'
	| 'member.deleted'
	| 'order.created'
	| 'order.updated'
	| 'order.paid'
	| 'order.refunded'
	| 'subscription.created'
	| 'subscription.updated'
	| 'subscription.active'
	| 'subscription.canceled'
	| 'subscription.uncanceled'
	| 'subscription.cycled'
	| 'subscription.revoked'
	| 'subscription.past_due'
	| 'subscription.paused'
	| 'subscription.resumed'
	| 'subscription.migrated'
	| 'refund.created'
	| 'refund.updated'
	| 'dispute.created'
	| 'dispute.updated'
	| 'product.created'
	| 'product.updated'
	| 'discount.created'
	| 'discount.updated'
	| 'discount.deleted'
	| 'benefit.created'
	| 'benefit.updated'
	| 'benefit_grant.created'
	| 'benefit_grant.cycled'
	| 'benefit_grant.updated'
	| 'benefit_grant.revoked'
	| 'organization.updated';

export type PolarAddress = {
	line1?: string | null;
	line2?: string | null;
	postal_code?: string | null;
	city?: string | null;
	state?: string | null;
	country?: string | null;
};

export type PolarAddressDict = {
	line1?: string | null;
	line2?: string | null;
	postal_code?: string | null;
	city?: string | null;
	state?: string | null;
	country?: string | null;
};

/** Schema of a custom field attached to a resource. */
export type PolarAttachedCustomField = {
	/** ID of the custom field. */
	custom_field_id?: string | null;
	custom_field?: PolarCustomField | null;
	/** Order of the custom field in the resource. */
	order?: number | null;
	/** Whether the value is required for this custom field. */
	required?: boolean | null;
};

/** An event created by Polar when an order is paid via customer balance. */
export type PolarBalanceCreditOrderEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarBalanceCreditOrderMetadata | null;
};

export type PolarBalanceCreditOrderMetadata = {
	order_id?: string | null;
	product_id?: string | null;
	subscription_id?: string | null;
	amount?: number | null;
	currency?: string | null;
	tax_amount?: number | null;
	tax_state?: string | null;
	tax_country?: string | null;
	fee?: number | null;
	exchange_rate?: number | null;
};

/** An event created by Polar when an order is disputed. */
export type PolarBalanceDisputeEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarBalanceDisputeMetadata | null;
};

export type PolarBalanceDisputeMetadata = {
	transaction_id?: string | null;
	dispute_id?: string | null;
	order_id?: string | null;
	order_created_at?: string | null;
	product_id?: string | null;
	subscription_id?: string | null;
	amount?: number | null;
	currency?: string | null;
	presentment_amount?: number | null;
	presentment_currency?: string | null;
	tax_amount?: number | null;
	tax_state?: string | null;
	tax_country?: string | null;
	fee?: number | null;
	exchange_rate?: number | null;
};

/** An event created by Polar when a dispute is won and funds are reinstated. */
export type PolarBalanceDisputeReversalEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarBalanceDisputeMetadata | null;
};

/** An event created by Polar when an order is paid. */
export type PolarBalanceOrderEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarBalanceOrderMetadata | null;
};

export type PolarBalanceOrderMetadata = {
	transaction_id?: string | null;
	order_id?: string | null;
	product_id?: string | null;
	subscription_id?: string | null;
	amount?: number | null;
	net_amount?: number | null;
	currency?: string | null;
	presentment_amount?: number | null;
	presentment_currency?: string | null;
	tax_amount?: number | null;
	tax_state?: string | null;
	tax_country?: string | null;
	fee?: number | null;
	exchange_rate?: number | null;
};

/** An event created by Polar when an order is refunded. */
export type PolarBalanceRefundEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarBalanceRefundMetadata | null;
};

export type PolarBalanceRefundMetadata = {
	transaction_id?: string | null;
	refund_id?: string | null;
	order_id?: string | null;
	order_created_at?: string | null;
	product_id?: string | null;
	subscription_id?: string | null;
	amount?: number | null;
	currency?: string | null;
	presentment_amount?: number | null;
	presentment_currency?: string | null;
	refundable_amount?: number | null;
	tax_amount?: number | null;
	tax_state?: string | null;
	tax_country?: string | null;
	fee?: number | null;
	exchange_rate?: number | null;
};

/** An event created by Polar when a refund is reverted. */
export type PolarBalanceRefundReversalEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarBalanceRefundMetadata | null;
};

export type PolarBenefit =
	| PolarBenefitCustom
	| PolarBenefitDiscord
	| PolarBenefitGitHubRepository
	| PolarBenefitDownloadables
	| PolarBenefitLicenseKeys
	| PolarBenefitMeterCredit
	| PolarBenefitFeatureFlag
	| PolarBenefitSlackSharedChannel;

/** A benefit of type `custom`. Use it to grant any kind of benefit that doesn't fit in the other types. */
export type PolarBenefitCustom = {
	/** The ID of the benefit. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	type?: string | null;
	/** The description of the benefit. */
	description?: string | null;
	/** Whether the benefit is selectable when creating a product. */
	selectable?: boolean | null;
	/** Whether the benefit is deletable. */
	deletable?: boolean | null;
	/** Whether the benefit is deleted. */
	is_deleted?: boolean | null;
	/** The ID of the organization owning the benefit. */
	organization_id?: string | null;
	metadata?: PolarMetadataOutputType | null;
	/** The visibility of the benefit in the customer portal. */
	visibility?: PolarBenefitVisibility | null;
	properties?: PolarBenefitCustomProperties | null;
	visibility_configurable?: boolean | null;
};

/** Properties for a benefit of type `custom`. */
export type PolarBenefitCustomProperties = {
	note?: string | null | null;
};

export type PolarBenefitCustomPublic = {
	/** The ID of the benefit. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	type?: string | null;
	/** The description of the benefit. */
	description?: string | null;
	/** Whether the benefit is selectable when creating a product. */
	selectable?: boolean | null;
	/** Whether the benefit is deletable. */
	deletable?: boolean | null;
	/** Whether the benefit is deleted. */
	is_deleted?: boolean | null;
	/** The ID of the organization owning the benefit. */
	organization_id?: string | null;
};

/** An event created by Polar when a benefit is cycled. */
export type PolarBenefitCycledEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarBenefitGrantMetadata | null;
};

/** A benefit of type `discord`. Use it to automatically invite your backers to a Discord server. */
export type PolarBenefitDiscord = {
	/** The ID of the benefit. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	type?: string | null;
	/** The description of the benefit. */
	description?: string | null;
	/** Whether the benefit is selectable when creating a product. */
	selectable?: boolean | null;
	/** Whether the benefit is deletable. */
	deletable?: boolean | null;
	/** Whether the benefit is deleted. */
	is_deleted?: boolean | null;
	/** The ID of the organization owning the benefit. */
	organization_id?: string | null;
	metadata?: PolarMetadataOutputType | null;
	/** The visibility of the benefit in the customer portal. */
	visibility?: PolarBenefitVisibility | null;
	properties?: PolarBenefitDiscordProperties | null;
	visibility_configurable?: boolean | null;
};

/** Properties for a benefit of type `discord`. */
export type PolarBenefitDiscordProperties = {
	/** The ID of the Discord server. */
	guild_id?: string | null;
	/** The ID of the Discord role to grant. */
	role_id?: string | null;
	/** Whether to kick the member from the Discord server on revocation. */
	kick_member?: boolean | null;
};

export type PolarBenefitDiscordPublic = {
	/** The ID of the benefit. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	type?: string | null;
	/** The description of the benefit. */
	description?: string | null;
	/** Whether the benefit is selectable when creating a product. */
	selectable?: boolean | null;
	/** Whether the benefit is deletable. */
	deletable?: boolean | null;
	/** Whether the benefit is deleted. */
	is_deleted?: boolean | null;
	/** The ID of the organization owning the benefit. */
	organization_id?: string | null;
};

export type PolarBenefitDownloadableFile = {
	/** The ID of the object. */
	id?: string | null;
	organization_id?: string | null;
	name?: string | null;
	path?: string | null;
	mime_type?: string | null;
	size?: number | null;
	storage_version?: string | null;
	checksum_etag?: string | null;
	checksum_sha256_base64?: string | null;
	checksum_sha256_hex?: string | null;
	last_modified_at?: string | null;
	version?: string | null;
	service?: string | null;
	is_uploaded?: boolean | null;
	created_at?: string | null;
	flagged_malicious_at?: string | null;
	/** Number of distinct customers or members who downloaded the file. */
	downloaders?: number | null;
	/** Total number of downloads for the file. */
	downloads?: number | null;
	size_readable?: string | null;
};

export type PolarBenefitDownloadables = {
	/** The ID of the benefit. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	type?: string | null;
	/** The description of the benefit. */
	description?: string | null;
	/** Whether the benefit is selectable when creating a product. */
	selectable?: boolean | null;
	/** Whether the benefit is deletable. */
	deletable?: boolean | null;
	/** Whether the benefit is deleted. */
	is_deleted?: boolean | null;
	/** The ID of the organization owning the benefit. */
	organization_id?: string | null;
	metadata?: PolarMetadataOutputType | null;
	/** The visibility of the benefit in the customer portal. */
	visibility?: PolarBenefitVisibility | null;
	properties?: PolarBenefitDownloadablesProperties | null;
	visibility_configurable?: boolean | null;
};

export type PolarBenefitDownloadablesProperties = {
	archived?: Record<string, boolean> | null;
	files?: Array<string> | null;
};

export type PolarBenefitDownloadablesPublic = {
	/** The ID of the benefit. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	type?: string | null;
	/** The description of the benefit. */
	description?: string | null;
	/** Whether the benefit is selectable when creating a product. */
	selectable?: boolean | null;
	/** Whether the benefit is deletable. */
	deletable?: boolean | null;
	/** Whether the benefit is deleted. */
	is_deleted?: boolean | null;
	/** The ID of the organization owning the benefit. */
	organization_id?: string | null;
};

/** A benefit of type `feature_flag`. Use it to grant feature flags with key-value metadata that can be queried via the API and webhooks. */
export type PolarBenefitFeatureFlag = {
	/** The ID of the benefit. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	type?: string | null;
	/** The description of the benefit. */
	description?: string | null;
	/** Whether the benefit is selectable when creating a product. */
	selectable?: boolean | null;
	/** Whether the benefit is deletable. */
	deletable?: boolean | null;
	/** Whether the benefit is deleted. */
	is_deleted?: boolean | null;
	/** The ID of the organization owning the benefit. */
	organization_id?: string | null;
	metadata?: PolarMetadataOutputType | null;
	/** The visibility of the benefit in the customer portal. */
	visibility?: PolarBenefitVisibility | null;
	properties?: PolarBenefitFeatureFlagProperties | null;
	visibility_configurable?: boolean | null;
};

/** Properties for a benefit of type `feature_flag`. */
export type PolarBenefitFeatureFlagProperties = Record<string, PolarJsonValue>;

export type PolarBenefitFeatureFlagPublic = {
	/** The ID of the benefit. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	type?: string | null;
	/** The description of the benefit. */
	description?: string | null;
	/** Whether the benefit is selectable when creating a product. */
	selectable?: boolean | null;
	/** Whether the benefit is deletable. */
	deletable?: boolean | null;
	/** Whether the benefit is deleted. */
	is_deleted?: boolean | null;
	/** The ID of the organization owning the benefit. */
	organization_id?: string | null;
};

/** A benefit of type `github_repository`. Use it to automatically invite your backers to a private GitHub repository. */
export type PolarBenefitGitHubRepository = {
	/** The ID of the benefit. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	type?: string | null;
	/** The description of the benefit. */
	description?: string | null;
	/** Whether the benefit is selectable when creating a product. */
	selectable?: boolean | null;
	/** Whether the benefit is deletable. */
	deletable?: boolean | null;
	/** Whether the benefit is deleted. */
	is_deleted?: boolean | null;
	/** The ID of the organization owning the benefit. */
	organization_id?: string | null;
	metadata?: PolarMetadataOutputType | null;
	/** The visibility of the benefit in the customer portal. */
	visibility?: PolarBenefitVisibility | null;
	properties?: PolarBenefitGitHubRepositoryProperties | null;
	visibility_configurable?: boolean | null;
};

/** Properties for a benefit of type `github_repository`. */
export type PolarBenefitGitHubRepositoryProperties = {
	/** The owner of the repository. */
	repository_owner?: string | null;
	/** The name of the repository. */
	repository_name?: string | null;
	/** The permission level to grant. Read more about roles and their permissions on [GitHub documentation](https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization#permissions-for-each-role). */
	permission?: string | null;
};

export type PolarBenefitGitHubRepositoryPublic = {
	/** The ID of the benefit. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	type?: string | null;
	/** The description of the benefit. */
	description?: string | null;
	/** Whether the benefit is selectable when creating a product. */
	selectable?: boolean | null;
	/** Whether the benefit is deletable. */
	deletable?: boolean | null;
	/** Whether the benefit is deleted. */
	is_deleted?: boolean | null;
	/** The ID of the organization owning the benefit. */
	organization_id?: string | null;
};

export type PolarBenefitGrant = {
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the grant. */
	id?: string | null;
	/** The timestamp when the benefit was granted. If `None`, the benefit is not granted. */
	granted_at?: string | null;
	/** Whether the benefit is granted. */
	is_granted?: boolean | null;
	/** The timestamp when the benefit was revoked. If `None`, the benefit is not revoked. */
	revoked_at?: string | null;
	/** Whether the benefit is revoked. */
	is_revoked?: boolean | null;
	/** The ID of the subscription that granted this benefit. */
	subscription_id?: string | null;
	/** The ID of the order that granted this benefit. */
	order_id?: string | null;
	/** The ID of the customer concerned by this grant. */
	customer_id?: string | null;
	/** The ID of the member concerned by this grant. */
	member_id?: string | null;
	/** The ID of the benefit concerned by this grant. */
	benefit_id?: string | null;
	/** The error information if the benefit grant failed with an unrecoverable error. */
	error?: PolarBenefitGrantError | null;
	customer?: PolarCustomer | null;
	member?: PolarMember | null;
	benefit?: PolarBenefit | null;
	properties?:
		| (
				| PolarBenefitGrantDiscordProperties
				| PolarBenefitGrantGitHubRepositoryProperties
				| PolarBenefitGrantDownloadablesProperties
				| PolarBenefitGrantLicenseKeysProperties
				| PolarBenefitGrantCustomProperties
				| PolarBenefitGrantFeatureFlagProperties
				| PolarBenefitGrantSlackSharedChannelProperties
		  )
		| null;
};

export type PolarBenefitGrantCustomProperties = Record<string, PolarJsonValue>;

export type PolarBenefitGrantDiscordProperties = {
	account_id?: string | null;
	guild_id?: string | null;
	role_id?: string | null;
	granted_account_id?: string | null;
};

export type PolarBenefitGrantDownloadablesProperties = {
	files?: Array<string> | null;
};

export type PolarBenefitGrantError = {
	message?: string | null;
	type?: string | null;
	timestamp?: string | null;
};

export type PolarBenefitGrantFeatureFlagProperties = Record<
	string,
	PolarJsonValue
>;

export type PolarBenefitGrantGitHubRepositoryProperties = {
	account_id?: string | null;
	repository_owner?: string | null;
	repository_name?: string | null;
	permission?: string | null;
	granted_account_id?: string | null;
};

export type PolarBenefitGrantLicenseKeysProperties = {
	user_provided_key?: string | null;
	license_key_id?: string | null;
	display_key?: string | null;
};

export type PolarBenefitGrantMetadata = {
	benefit_id?: string | null;
	benefit_grant_id?: string | null;
	benefit_type?: PolarBenefitType | null;
	member_id?: string | null;
};

export type PolarBenefitGrantSlackSharedChannelProperties = {
	invited_email?: string | null;
	channel_id?: string | null;
	channel_name?: string | null;
	invite_id?: string | null;
	connected_team_id?: string | null;
};

/** An event created by Polar when a benefit is granted to a customer. */
export type PolarBenefitGrantedEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarBenefitGrantMetadata | null;
};

export type PolarBenefitLicenseKeyActivationProperties = {
	limit?: number | null;
	enable_customer_admin?: boolean | null;
};

export type PolarBenefitLicenseKeyExpirationProperties = {
	ttl?: number | null;
	timeframe?: string | null;
};

export type PolarBenefitLicenseKeys = {
	/** The ID of the benefit. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	type?: string | null;
	/** The description of the benefit. */
	description?: string | null;
	/** Whether the benefit is selectable when creating a product. */
	selectable?: boolean | null;
	/** Whether the benefit is deletable. */
	deletable?: boolean | null;
	/** Whether the benefit is deleted. */
	is_deleted?: boolean | null;
	/** The ID of the organization owning the benefit. */
	organization_id?: string | null;
	metadata?: PolarMetadataOutputType | null;
	/** The visibility of the benefit in the customer portal. */
	visibility?: PolarBenefitVisibility | null;
	properties?: PolarBenefitLicenseKeysProperties | null;
	visibility_configurable?: boolean | null;
};

export type PolarBenefitLicenseKeysProperties = {
	prefix?: string | null;
	expires?: PolarBenefitLicenseKeyExpirationProperties | null;
	activations?: PolarBenefitLicenseKeyActivationProperties | null;
	limit_usage?: number | null;
};

export type PolarBenefitLicenseKeysPublic = {
	/** The ID of the benefit. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	type?: string | null;
	/** The description of the benefit. */
	description?: string | null;
	/** Whether the benefit is selectable when creating a product. */
	selectable?: boolean | null;
	/** Whether the benefit is deletable. */
	deletable?: boolean | null;
	/** Whether the benefit is deleted. */
	is_deleted?: boolean | null;
	/** The ID of the organization owning the benefit. */
	organization_id?: string | null;
};

/** A benefit of type `meter_unit`. Use it to grant a number of units on a specific meter. */
export type PolarBenefitMeterCredit = {
	/** The ID of the benefit. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	type?: string | null;
	/** The description of the benefit. */
	description?: string | null;
	/** Whether the benefit is selectable when creating a product. */
	selectable?: boolean | null;
	/** Whether the benefit is deletable. */
	deletable?: boolean | null;
	/** Whether the benefit is deleted. */
	is_deleted?: boolean | null;
	/** The ID of the organization owning the benefit. */
	organization_id?: string | null;
	metadata?: PolarMetadataOutputType | null;
	/** The visibility of the benefit in the customer portal. */
	visibility?: PolarBenefitVisibility | null;
	properties?: PolarBenefitMeterCreditProperties | null;
	visibility_configurable?: boolean | null;
};

/** Properties for a benefit of type `meter_unit`. */
export type PolarBenefitMeterCreditProperties = {
	units?: number | null;
	rollover?: boolean | null;
	meter_id?: string | null;
};

/** A benefit of type `meter_credit`. Grants a number of units on a specific meter. */
export type PolarBenefitMeterCreditPublic = {
	/** The ID of the benefit. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	type?: string | null;
	/** The description of the benefit. */
	description?: string | null;
	/** Whether the benefit is selectable when creating a product. */
	selectable?: boolean | null;
	/** Whether the benefit is deletable. */
	deletable?: boolean | null;
	/** Whether the benefit is deleted. */
	is_deleted?: boolean | null;
	/** The ID of the organization owning the benefit. */
	organization_id?: string | null;
	properties?: PolarBenefitMeterCreditPublicProperties | null;
};

/** Properties for a benefit of type `meter_credit`. */
export type PolarBenefitMeterCreditPublicProperties = {
	units?: number | null;
	meter_id?: string | null;
};

export type PolarBenefitPublic =
	| PolarBenefitCustomPublic
	| PolarBenefitDiscordPublic
	| PolarBenefitGitHubRepositoryPublic
	| PolarBenefitDownloadablesPublic
	| PolarBenefitLicenseKeysPublic
	| PolarBenefitFeatureFlagPublic
	| PolarBenefitSlackSharedChannelPublic
	| PolarBenefitMeterCreditPublic;

/** An event created by Polar when a benefit is revoked from a customer. */
export type PolarBenefitRevokedEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarBenefitGrantMetadata | null;
};

export type PolarBenefitSlackSharedChannel = {
	/** The ID of the benefit. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	type?: string | null;
	/** The description of the benefit. */
	description?: string | null;
	/** Whether the benefit is selectable when creating a product. */
	selectable?: boolean | null;
	/** Whether the benefit is deletable. */
	deletable?: boolean | null;
	/** Whether the benefit is deleted. */
	is_deleted?: boolean | null;
	/** The ID of the organization owning the benefit. */
	organization_id?: string | null;
	metadata?: PolarMetadataOutputType | null;
	/** The visibility of the benefit in the customer portal. */
	visibility?: PolarBenefitVisibility | null;
	properties?: PolarBenefitSlackSharedChannelProperties | null;
	visibility_configurable?: boolean | null;
};

export type PolarBenefitSlackSharedChannelProperties = {
	/** Polar Slack integration linked to this benefit. */
	slack_integration_id?: string | null;
	/** Template for the channel name. Supports placeholders: {customer_name}, {customer_email_local}, and {metadata.<key>} for any value stored in customer user metadata. */
	channel_name_template?: string | null;
	/** Create the channel as private (recommended). */
	private?: boolean | null;
	/** Optional message posted to the channel right after creation. */
	welcome_message?: string | null;
	/** Archive the channel when the benefit is revoked. */
	archive_on_revoke?: boolean | null;
	/** Slack user IDs from the merchant workspace to invite to every channel created for this benefit. */
	team_invitees?: Array<string> | null;
};

export type PolarBenefitSlackSharedChannelPublic = {
	/** The ID of the benefit. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	type?: string | null;
	/** The description of the benefit. */
	description?: string | null;
	/** Whether the benefit is selectable when creating a product. */
	selectable?: boolean | null;
	/** Whether the benefit is deletable. */
	deletable?: boolean | null;
	/** Whether the benefit is deleted. */
	is_deleted?: boolean | null;
	/** The ID of the organization owning the benefit. */
	organization_id?: string | null;
};

export type PolarBenefitType = string;

/** An event created by Polar when a benefit is updated. */
export type PolarBenefitUpdatedEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarBenefitGrantMetadata | null;
};

export type PolarBenefitVisibility = string;

export type PolarBillingAddressFieldMode = string;

/** Schema of a payment with a card payment method. */
export type PolarCardPayment = {
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the object. */
	id?: string | null;
	/** The payment processor. */
	processor?: PolarPaymentProcessor | null;
	/** The payment status. */
	status?: PolarPaymentStatus | null;
	/** The payment amount in cents. */
	amount?: number | null;
	/** The payment currency */
	currency?: string | null;
	/** The payment method used. */
	method?: string | null;
	/** What initiated this payment attempt, e.g. initial purchase, subscription renewal, or an automated dunning retry. */
	trigger?: PolarPaymentTrigger | null;
	/** Error code, if the payment was declined. */
	decline_reason?: string | null;
	/** Human-readable error message, if the payment was declined. */
	decline_message?: string | null;
	/** The ID of the organization that owns the payment. */
	organization_id?: string | null;
	/** The ID of the checkout session associated with this payment. */
	checkout_id?: string | null;
	/** The ID of the order associated with this payment. */
	order_id?: string | null;
	/** Additional metadata from the payment processor for internal use. */
	processor_metadata?: Record<string, PolarJsonValue> | null;
	/** Additional metadata for the card payment method. */
	method_metadata?: PolarCardPaymentMetadata | null;
};

/** Additional metadata for a card payment method. */
export type PolarCardPaymentMetadata = {
	/** The brand of the card used for the payment. */
	brand?: string | null;
	/** The last 4 digits of the card number. */
	last4?: string | null;
};

/** Checkout session data retrieved using an access token. */
export type PolarCheckout = {
	/** The ID of the object. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** Key-value object storing custom field values. */
	custom_field_data?: Record<string, (string | number | boolean) | null> | null;
	/** Payment processor used. */
	payment_processor?: PolarPaymentProcessor | null;
	/** Status of the checkout session. - Open: the checkout session was opened. - Expired: the checkout session was expired and is no more accessible. - Confirmed: the user on the checkout session clicked Pay. This is not indicative of the payment's success status. - Failed: the checkout definitely… */
	status?: PolarCheckoutStatus | null;
	/** URL where the customer can access the checkout session. */
	url?: string | null;
	/** Expiration date and time of the checkout session. */
	expires_at?: string | null;
	/** URL where the customer will be redirected after a successful payment. */
	success_url?: string | null;
	/** When set, a back button will be shown in the checkout to return to this URL. */
	return_url?: string | null;
	/** When checkout is embedded, represents the Origin of the page embedding the checkout. Used as a security measure to send messages only to the embedding page. */
	embed_origin?: string | null;
	/** Amount in cents, before discounts and taxes. */
	amount?: number | null;
	/** Predefined number of seats (works with seat-based pricing only) */
	seats?: number | null;
	/** Minimum number of seats (works with seat-based pricing only) */
	min_seats?: number | null;
	/** Maximum number of seats (works with seat-based pricing only) */
	max_seats?: number | null;
	/** Predefined number of units (works with unit-based pricing only) */
	units?: number | null;
	/** Minimum number of units (works with unit-based pricing only) */
	min_units?: number | null;
	/** Maximum number of units (works with unit-based pricing only) */
	max_units?: number | null;
	/** Discount amount in cents. */
	discount_amount?: number | null;
	/** Amount in cents, after discounts but before taxes. */
	net_amount?: number | null;
	/** Sales tax amount in cents. If `null`, it means there is no enough information yet to calculate it. */
	tax_amount?: number | null;
	/** Tax behavior of the checkout. `inclusive` means the price includes tax, `exclusive` means tax is added on top. If `null`, tax is not yet calculated. */
	tax_behavior?: PolarTaxBehavior | null;
	/** Amount in cents, after discounts and taxes. */
	total_amount?: number | null;
	/** Currency code of the checkout session. */
	currency?: string | null;
	/** Whether to enable the trial period for the checkout session. If `false`, the trial period will be disabled, even if the selected product has a trial configured. */
	allow_trial?: boolean | null;
	/** Interval unit of the trial period, if any. This value is either set from the checkout, if `trial_interval` is set, or from the selected product. */
	active_trial_interval?: PolarTrialInterval | null;
	/** Number of interval units of the trial period, if any. This value is either set from the checkout, if `trial_interval_count` is set, or from the selected product. */
	active_trial_interval_count?: number | null;
	/** End date and time of the trial period, if any. */
	trial_end?: string | null;
	/** ID of the organization owning the checkout session. */
	organization_id?: string | null;
	/** ID of the product to checkout. */
	product_id?: string | null;
	/** ID of the product price to checkout. */
	product_price_id?: string | null;
	/** ID of the discount applied to the checkout. */
	discount_id?: string | null;
	/** Whether to allow the customer to apply discount codes. If you apply a discount through `discount_id`, it'll still be applied, but the customer won't be able to change it. */
	allow_discount_codes?: boolean | null;
	/** Whether to require the customer to fill their full billing address, instead of just the country. Customers in the US will always be required to fill their full address, regardless of this setting. If you preset the billing address, this setting will be automatically set to `true`. */
	require_billing_address?: boolean | null;
	/** Whether the discount is applicable to the checkout. Typically, free and custom prices are not discountable. */
	is_discount_applicable?: boolean | null;
	/** Whether the product price is free, regardless of discounts. */
	is_free_product_price?: boolean | null;
	/** Whether the checkout requires payment, e.g. in case of free products or discounts that cover the total amount. */
	is_payment_required?: boolean | null;
	/** Whether the checkout requires setting up a payment method, regardless of the amount, e.g. subscriptions that have first free cycles. */
	is_payment_setup_required?: boolean | null;
	/** Whether the checkout requires a payment form, whether because of a payment or payment method setup. */
	is_payment_form_required?: boolean | null;
	customer_id?: string | null;
	/** Whether the customer is a business or an individual. If `true`, the customer will be required to fill their full billing address and billing name. */
	is_business_customer?: boolean | null;
	/** Name of the customer. */
	customer_name?: string | null;
	/** Email address of the customer. */
	customer_email?: string | null;
	customer_ip_address?: string | null;
	customer_billing_name?: string | null;
	customer_billing_address?: PolarAddress | null;
	customer_tax_id?: string | null;
	locale?: string | null;
	/** Payment method type selected by the customer in the checkout form, e.g. `card`, `apple_pay` or `upi`. */
	payment_method_type?: string | null;
	payment_processor_metadata?: Record<string, string> | null;
	/** Determine which billing address fields should be disabled, optional or required in the checkout form. */
	billing_address_fields?: PolarCheckoutBillingAddressFields | null;
	/** The interval unit for the trial period. */
	trial_interval?: PolarTrialInterval | null;
	/** The number of interval units for the trial period. */
	trial_interval_count?: number | null;
	metadata?: PolarMetadataOutputType | null;
	/** ID of the customer in your system. If a matching customer exists on Polar, the resulting order will be linked to this customer. Otherwise, a new customer will be created with this external ID set. */
	external_customer_id?: string | null;
	/** List of products available to select. */
	products?: Array<PolarCheckoutProduct> | null;
	/** Product selected to checkout. */
	product?: PolarCheckoutProduct | null;
	/** Price of the selected product. */
	product_price?: (PolarLegacyRecurringProductPrice | PolarProductPrice) | null;
	/** Mapping of product IDs to their list of prices. */
	prices?: Record<
		string,
		Array<PolarLegacyRecurringProductPrice | PolarProductPrice>
	> | null;
	discount?:
		| (
				| PolarCheckoutDiscountFixedOnceForeverDuration
				| PolarCheckoutDiscountFixedRepeatDuration
				| PolarCheckoutDiscountPercentageOnceForeverDuration
				| PolarCheckoutDiscountPercentageRepeatDuration
		  )
		| null;
	subscription_id?: string | null;
	attached_custom_fields?: Array<PolarAttachedCustomField> | null;
	customer_metadata?: Record<string, string | number | boolean> | null;
};

export type PolarCheckoutBillingAddressFields = {
	country?: PolarBillingAddressFieldMode | null;
	state?: PolarBillingAddressFieldMode | null;
	city?: PolarBillingAddressFieldMode | null;
	postal_code?: PolarBillingAddressFieldMode | null;
	line1?: PolarBillingAddressFieldMode | null;
	line2?: PolarBillingAddressFieldMode | null;
};

/** An event created by Polar when a checkout is created. */
export type PolarCheckoutCreatedEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarCheckoutCreatedMetadata | null;
};

export type PolarCheckoutCreatedMetadata = {
	checkout_id?: string | null;
	checkout_status?: string | null;
	product_id?: string | null;
};

/** Schema for a fixed amount discount that is applied once or forever. */
export type PolarCheckoutDiscountFixedOnceForeverDuration = {
	duration?: PolarDiscountDuration | null;
	type?: PolarDiscountType | null;
	amount?: number | null;
	currency?: string | null;
	/** Map of currency to fixed amount to discount from the total. */
	amounts?: Record<string, number> | null;
	/** The ID of the object. */
	id?: string | null;
	name?: string | null;
	code?: string | null;
};

/** Schema for a fixed amount discount that is applied on every invoice for a certain number of months. */
export type PolarCheckoutDiscountFixedRepeatDuration = {
	duration?: PolarDiscountDuration | null;
	duration_in_months?: number | null;
	type?: PolarDiscountType | null;
	amount?: number | null;
	currency?: string | null;
	/** Map of currency to fixed amount to discount from the total. */
	amounts?: Record<string, number> | null;
	/** The ID of the object. */
	id?: string | null;
	name?: string | null;
	code?: string | null;
};

/** Schema for a percentage discount that is applied once or forever. */
export type PolarCheckoutDiscountPercentageOnceForeverDuration = {
	duration?: PolarDiscountDuration | null;
	type?: PolarDiscountType | null;
	/** Discount percentage in basis points. A basis point is 1/100th of a percent. For example, 1000 basis points equals a 10% discount. */
	basis_points?: number | null;
	/** The ID of the object. */
	id?: string | null;
	name?: string | null;
	code?: string | null;
};

/** Schema for a percentage discount that is applied on every invoice for a certain number of months. */
export type PolarCheckoutDiscountPercentageRepeatDuration = {
	duration?: PolarDiscountDuration | null;
	duration_in_months?: number | null;
	type?: PolarDiscountType | null;
	/** Discount percentage in basis points. A basis point is 1/100th of a percent. For example, 1000 basis points equals a 10% discount. */
	basis_points?: number | null;
	/** The ID of the object. */
	id?: string | null;
	name?: string | null;
	code?: string | null;
};

/** Checkout link data. */
export type PolarCheckoutLink = {
	/** The ID of the object. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The interval unit for the trial period. */
	trial_interval?: PolarTrialInterval | null;
	/** The number of interval units for the trial period. */
	trial_interval_count?: number | null;
	metadata?: PolarMetadataOutputType | null;
	/** Payment processor used. */
	payment_processor?: PolarPaymentProcessor | null;
	/** URL where the customer will be redirected after a successful payment. */
	success_url?: string | null;
	/** When set, a back button will be shown in the checkout to return to this URL. */
	return_url?: string | null;
	/** Optional label to distinguish links internally */
	label?: string | null;
	/** Whether to allow the customer to apply discount codes. If you apply a discount through `discount_id`, it'll still be applied, but the customer won't be able to change it. */
	allow_discount_codes?: boolean | null;
	/** Whether to require the customer to fill their full billing address, instead of just the country. Customers in the US will always be required to fill their full address, regardless of this setting. */
	require_billing_address?: boolean | null;
	/** ID of the discount to apply to the checkout. If the discount is not applicable anymore when opening the checkout link, it'll be ignored. */
	discount_id?: string | null;
	/** Preconfigured number of seats for seat-based pricing. When set, checkout sessions created from this link are locked to this number of seats and the customer won't be able to change it. All products on the link must use seat-based pricing and allow this number of seats. If the products no longer… */
	seats?: number | null;
	/** Preconfigured number of units for unit-based pricing. When set, checkout sessions created from this link are locked to this number of units and the customer won't be able to change it. All products on the link must use unit-based pricing and allow this number of units. If the products no longer… */
	units?: number | null;
	/** The organization ID. */
	organization_id?: string | null;
	products?: Array<PolarCheckoutLinkProduct> | null;
	discount?:
		| (
				| PolarDiscountFixedOnceForeverDurationBase
				| PolarDiscountFixedRepeatDurationBase
				| PolarDiscountPercentageOnceForeverDurationBase
				| PolarDiscountPercentageRepeatDurationBase
		  )
		| null;
	url?: string | null;
};

/** Product data for a checkout link. */
export type PolarCheckoutLinkProduct = {
	metadata?: PolarMetadataOutputType | null;
	/** The ID of the object. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The interval unit for the trial period. */
	trial_interval?: PolarTrialInterval | null;
	/** The number of interval units for the trial period. */
	trial_interval_count?: number | null;
	/** The name of the product. */
	name?: string | null;
	/** The description of the product. */
	description?: string | null;
	/** The visibility of the product. */
	visibility?: PolarProductVisibility | null;
	/** The recurring interval of the product. If `None`, the product is a one-time purchase. */
	recurring_interval?: PolarRecurringInterval | null;
	/** Number of interval units of the subscription. If this is set to 1 the charge will happen every interval (e.g. every month), if set to 2 it will be every other month, and so on. None for one-time products. */
	recurring_interval_count?: number | null;
	/** The meter cycle of the product, independent of the billing interval. If `None`, metered concerns follow the billing interval. */
	meter_interval?: PolarRecurringInterval | null;
	/** Number of meter interval units. None when no meter cycle is set. */
	meter_interval_count?: number | null;
	/** Whether the product is a subscription. */
	is_recurring?: boolean | null;
	/** Whether the product is archived and no longer available. */
	is_archived?: boolean | null;
	/** The ID of the organization owning the product. */
	organization_id?: string | null;
	/** List of prices for this product. */
	prices?: Array<PolarLegacyRecurringProductPrice | PolarProductPrice> | null;
	/** List of benefits granted by the product. */
	benefits?: Array<PolarBenefitPublic> | null;
	/** List of medias associated to the product. */
	medias?: Array<PolarProductMediaFileRead> | null;
};

/** Product data for a checkout session. */
export type PolarCheckoutProduct = {
	/** The ID of the object. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The interval unit for the trial period. */
	trial_interval?: PolarTrialInterval | null;
	/** The number of interval units for the trial period. */
	trial_interval_count?: number | null;
	/** The name of the product. */
	name?: string | null;
	/** The description of the product. */
	description?: string | null;
	/** The visibility of the product. */
	visibility?: PolarProductVisibility | null;
	/** The recurring interval of the product. If `None`, the product is a one-time purchase. */
	recurring_interval?: PolarRecurringInterval | null;
	/** Number of interval units of the subscription. If this is set to 1 the charge will happen every interval (e.g. every month), if set to 2 it will be every other month, and so on. None for one-time products. */
	recurring_interval_count?: number | null;
	/** The meter cycle of the product, independent of the billing interval. If `None`, metered concerns follow the billing interval. */
	meter_interval?: PolarRecurringInterval | null;
	/** Number of meter interval units. None when no meter cycle is set. */
	meter_interval_count?: number | null;
	/** Whether the product is a subscription. */
	is_recurring?: boolean | null;
	/** Whether the product is archived and no longer available. */
	is_archived?: boolean | null;
	/** The ID of the organization owning the product. */
	organization_id?: string | null;
	/** List of prices for this product. */
	prices?: Array<PolarLegacyRecurringProductPrice | PolarProductPrice> | null;
	/** List of benefits granted by the product. */
	benefits?: Array<PolarBenefitPublic> | null;
	/** List of medias associated to the product. */
	medias?: Array<PolarProductMediaFileRead> | null;
};

export type PolarCheckoutStatus = string;

export type PolarCostMetadataOutput = {
	/** The amount in cents. */
	amount?: string | null;
	/** The currency. Currently, only `usd` is supported. */
	currency?: string | null;
};

export type PolarCountAggregation = {
	func?: string | null;
};

export type PolarCursorPagination = {
	has_next_page?: boolean | null;
};

export type PolarCustomField =
	| PolarCustomFieldText
	| PolarCustomFieldNumber
	| PolarCustomFieldDate
	| PolarCustomFieldCheckbox
	| PolarCustomFieldSelect;

/** Schema for a custom field of type checkbox. */
export type PolarCustomFieldCheckbox = {
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the object. */
	id?: string | null;
	metadata?: PolarMetadataOutputType | null;
	type?: string | null;
	/** Identifier of the custom field. It'll be used as key when storing the value. */
	slug?: string | null;
	/** Name of the custom field. */
	name?: string | null;
	/** The ID of the organization owning the custom field. */
	organization_id?: string | null;
	properties?: PolarCustomFieldCheckboxProperties | null;
};

export type PolarCustomFieldCheckboxProperties = {
	form_label?: string | null;
	form_help_text?: string | null;
	form_placeholder?: string | null;
};

/** Schema for a custom field of type date. */
export type PolarCustomFieldDate = {
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the object. */
	id?: string | null;
	metadata?: PolarMetadataOutputType | null;
	type?: string | null;
	/** Identifier of the custom field. It'll be used as key when storing the value. */
	slug?: string | null;
	/** Name of the custom field. */
	name?: string | null;
	/** The ID of the organization owning the custom field. */
	organization_id?: string | null;
	properties?: PolarCustomFieldDateProperties | null;
};

export type PolarCustomFieldDateProperties = {
	form_label?: string | null;
	form_help_text?: string | null;
	form_placeholder?: string | null;
	ge?: number | null;
	le?: number | null;
};

/** Schema for a custom field of type number. */
export type PolarCustomFieldNumber = {
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the object. */
	id?: string | null;
	metadata?: PolarMetadataOutputType | null;
	type?: string | null;
	/** Identifier of the custom field. It'll be used as key when storing the value. */
	slug?: string | null;
	/** Name of the custom field. */
	name?: string | null;
	/** The ID of the organization owning the custom field. */
	organization_id?: string | null;
	properties?: PolarCustomFieldNumberProperties | null;
};

export type PolarCustomFieldNumberProperties = {
	form_label?: string | null;
	form_help_text?: string | null;
	form_placeholder?: string | null;
	ge?: number | null;
	le?: number | null;
};

/** Schema for a custom field of type select. */
export type PolarCustomFieldSelect = {
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the object. */
	id?: string | null;
	metadata?: PolarMetadataOutputType | null;
	type?: string | null;
	/** Identifier of the custom field. It'll be used as key when storing the value. */
	slug?: string | null;
	/** Name of the custom field. */
	name?: string | null;
	/** The ID of the organization owning the custom field. */
	organization_id?: string | null;
	properties?: PolarCustomFieldSelectProperties | null;
};

export type PolarCustomFieldSelectOption = {
	value?: string | null;
	label?: string | null;
};

export type PolarCustomFieldSelectProperties = {
	form_label?: string | null;
	form_help_text?: string | null;
	form_placeholder?: string | null;
	options?: Array<PolarCustomFieldSelectOption> | null;
};

/** Schema for a custom field of type text. */
export type PolarCustomFieldText = {
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the object. */
	id?: string | null;
	metadata?: PolarMetadataOutputType | null;
	type?: string | null;
	/** Identifier of the custom field. It'll be used as key when storing the value. */
	slug?: string | null;
	/** Name of the custom field. */
	name?: string | null;
	/** The ID of the organization owning the custom field. */
	organization_id?: string | null;
	properties?: PolarCustomFieldTextProperties | null;
};

export type PolarCustomFieldTextProperties = {
	form_label?: string | null;
	form_help_text?: string | null;
	form_placeholder?: string | null;
	textarea?: boolean | null;
	min_length?: number | null;
	max_length?: number | null;
};

export type PolarCustomer = PolarCustomerIndividual | PolarCustomerTeam;

export type PolarCustomerCancellationReason = string;

/** An event created by Polar when a customer is created. */
export type PolarCustomerCreatedEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarCustomerCreatedMetadata | null;
};

export type PolarCustomerCreatedMetadata = {
	customer_id?: string | null;
	customer_email?: string | null;
	customer_name?: string | null;
	customer_external_id?: string | null;
};

/** An event created by Polar when a customer is deleted. */
export type PolarCustomerDeletedEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarCustomerDeletedMetadata | null;
};

export type PolarCustomerDeletedMetadata = {
	customer_id?: string | null;
	customer_email?: string | null;
	customer_name?: string | null;
	customer_external_id?: string | null;
};

/** A customer in an organization. */
export type PolarCustomerIndividual = {
	/** The ID of the customer. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	metadata?: PolarMetadataOutputType | null;
	/** The ID of the customer in your system. This must be unique within the organization. Once set, it can't be updated. */
	external_id?: string | null;
	/** The email address of the customer. This must be unique within the organization. */
	email?: string | null;
	/** Whether the customer email address is verified. The address is automatically verified when the customer accesses the customer portal using their email address. */
	email_verified?: boolean | null;
	/** The type of customer. */
	type?: string | null;
	/** The name of the customer. */
	name?: string | null;
	/** The name that should appear on the customer's invoices. Falls back to the customer name when not explicitly set. */
	billing_name?: string | null;
	billing_address?: PolarAddress | null;
	tax_id?: Array<PolarJsonValue> | null;
	locale?: string | null;
	/** The ID of the organization owning the customer. */
	organization_id?: string | null;
	/** The ID of the customer's default payment method, if any. Use the payment methods endpoint to retrieve its details. */
	default_payment_method_id?: string | null;
	/** Timestamp for when the customer was soft deleted. */
	deleted_at?: string | null;
	/** Timestamp of the first event ingested for this customer. Can predate `created_at`, and is null if no event was ever ingested. */
	first_user_event_at?: string | null;
	avatar_url?: string | null;
};

/** An active customer meter, with current consumed and credited units. */
export type PolarCustomerMeter = {
	/** The ID of the object. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the customer. */
	customer_id?: string | null;
	/** The ID of the meter. */
	meter_id?: string | null;
	/** The number of consumed units. */
	consumed_units?: number | null;
	/** The number of credited units. */
	credited_units?: number | null;
	/** The balance of the meter, i.e. the difference between credited and consumed units. */
	balance?: number | null;
	/** The customer associated with this meter. */
	customer?: PolarCustomer | null;
	/** The meter associated with this customer. */
	meter?: PolarMeter | null;
};

export type PolarCustomerPaymentMethodCard = {
	/** The ID of the object. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	processor?: PolarPaymentProcessor | null;
	customer_id?: string | null;
	type?: string | null;
	method_metadata?: PolarPaymentMethodCardMetadata | null;
	/** Whether this payment method is the customer's default payment method. */
	is_default?: boolean | null;
};

export type PolarCustomerPaymentMethodGeneric = {
	/** The ID of the object. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	processor?: PolarPaymentProcessor | null;
	customer_id?: string | null;
	type?: string | null;
	/** Whether this payment method is the customer's default payment method. */
	is_default?: boolean | null;
};

export type PolarCustomerPaymentMethodKrCard = {
	/** The ID of the object. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	processor?: PolarPaymentProcessor | null;
	customer_id?: string | null;
	type?: string | null;
	method_metadata?: PolarPaymentMethodKrCardMetadata | null;
	/** Whether this payment method is the customer's default payment method. */
	is_default?: boolean | null;
};

export type PolarCustomerPortalCustomerSettings = {
	allow_email_change?: boolean | null;
};

export type PolarCustomerPortalSubscriptionSettings = {
	update_seats?: boolean | null;
	update_plan?: boolean | null;
	update_units?: boolean | null;
	pause?: boolean | null;
};

export type PolarCustomerPortalUsageSettings = {
	show?: boolean | null;
};

export type PolarCustomerSeat = {
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The seat ID */
	id?: string | null;
	/** The subscription ID (for recurring seats) */
	subscription_id?: string | null;
	/** The order ID (for one-time purchase seats) */
	order_id?: string | null;
	/** Status of the seat */
	status?: PolarSeatStatus | null;
	/** The customer ID. When member_model_enabled is true, this is the billing customer (purchaser). When false, this is the seat member customer. */
	customer_id?: string | null;
	/** The member ID of the seat occupant */
	member_id?: string | null;
	/** The member associated with this seat */
	member?: PolarMember | null;
	/** Email of the seat member (set when member_model_enabled is true) */
	email?: string | null;
	/** The assigned customer email */
	customer_email?: string | null;
	/** When the invitation token expires */
	invitation_token_expires_at?: string | null;
	/** When the seat was claimed */
	claimed_at?: string | null;
	/** When the seat was revoked */
	revoked_at?: string | null;
	/** Additional metadata for the seat */
	seat_metadata?: Record<string, PolarJsonValue> | null;
};

/** A customer session that can be used to authenticate as a customer. */
export type PolarCustomerSession = {
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the object. */
	id?: string | null;
	token?: string | null;
	expires_at?: string | null;
	return_url?: string | null;
	customer_portal_url?: string | null;
	customer_id?: string | null;
	customer?: PolarCustomer | null;
};

export type PolarCustomerState =
	| PolarCustomerStateIndividual
	| PolarCustomerStateTeam;

/** An active benefit grant for a customer. */
export type PolarCustomerStateBenefitGrant = {
	/** The ID of the grant. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The timestamp when the benefit was granted. */
	granted_at?: string | null;
	/** The ID of the benefit concerned by this grant. */
	benefit_id?: string | null;
	/** The type of the benefit concerned by this grant. */
	benefit_type?: PolarBenefitType | null;
	/** The metadata of the benefit concerned by this grant. */
	benefit_metadata?: PolarMetadataOutputType | null;
	properties?:
		| (
				| PolarBenefitGrantDiscordProperties
				| PolarBenefitGrantGitHubRepositoryProperties
				| PolarBenefitGrantDownloadablesProperties
				| PolarBenefitGrantLicenseKeysProperties
				| PolarBenefitGrantCustomProperties
				| PolarBenefitGrantFeatureFlagProperties
				| PolarBenefitGrantSlackSharedChannelProperties
		  )
		| null;
};

/** A customer along with additional state information: * Active subscriptions * Granted benefits * Active meters */
export type PolarCustomerStateIndividual = {
	/** The ID of the customer. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	metadata?: PolarMetadataOutputType | null;
	/** The ID of the customer in your system. This must be unique within the organization. Once set, it can't be updated. */
	external_id?: string | null;
	/** The email address of the customer. This must be unique within the organization. */
	email?: string | null;
	/** Whether the customer email address is verified. The address is automatically verified when the customer accesses the customer portal using their email address. */
	email_verified?: boolean | null;
	/** The type of customer. */
	type?: string | null;
	/** The name of the customer. */
	name?: string | null;
	/** The name that should appear on the customer's invoices. Falls back to the customer name when not explicitly set. */
	billing_name?: string | null;
	billing_address?: PolarAddress | null;
	tax_id?: Array<PolarJsonValue> | null;
	locale?: string | null;
	/** The ID of the organization owning the customer. */
	organization_id?: string | null;
	/** The ID of the customer's default payment method, if any. Use the payment methods endpoint to retrieve its details. */
	default_payment_method_id?: string | null;
	/** Timestamp for when the customer was soft deleted. */
	deleted_at?: string | null;
	/** Timestamp of the first event ingested for this customer. Can predate `created_at`, and is null if no event was ever ingested. */
	first_user_event_at?: string | null;
	avatar_url?: string | null;
	/** The customer's active subscriptions. */
	active_subscriptions?: Array<PolarCustomerStateSubscription> | null;
	/** The customer's active benefit grants. */
	granted_benefits?: Array<PolarCustomerStateBenefitGrant> | null;
	/** The customer's active meters. */
	active_meters?: Array<PolarCustomerStateMeter> | null;
};

/** An active meter for a customer, with latest consumed and credited units. */
export type PolarCustomerStateMeter = {
	/** The ID of the object. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the meter. */
	meter_id?: string | null;
	/** The number of consumed units. */
	consumed_units?: number | null;
	/** The number of credited units. */
	credited_units?: number | null;
	/** The balance of the meter, i.e. the difference between credited and consumed units. */
	balance?: number | null;
};

/** An active customer subscription. */
export type PolarCustomerStateSubscription = {
	/** The ID of the subscription. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** Key-value object storing custom field values. */
	custom_field_data?: Record<string, (string | number | boolean) | null> | null;
	metadata?: PolarMetadataOutputType | null;
	status?: string | null;
	/** The amount of the subscription. */
	amount?: number | null;
	/** The currency of the subscription. */
	currency?: string | null;
	/** The interval at which the subscription recurs. */
	recurring_interval?: PolarRecurringInterval | null;
	/** The start timestamp of the current billing period. */
	current_period_start?: string | null;
	/** The end timestamp of the current billing period. */
	current_period_end?: string | null;
	/** The start timestamp of the trial period, if any. */
	trial_start?: string | null;
	/** The end timestamp of the trial period, if any. */
	trial_end?: string | null;
	/** Whether the subscription will be canceled at the end of the current period. */
	cancel_at_period_end?: boolean | null;
	/** The timestamp when the subscription was canceled. The subscription might still be active if `cancel_at_period_end` is `true`. */
	canceled_at?: string | null;
	/** The timestamp when the subscription started. */
	started_at?: string | null;
	/** The timestamp when the subscription will end. */
	ends_at?: string | null;
	/** The ID of the subscribed product. */
	product_id?: string | null;
	/** The ID of the applied discount, if any. */
	discount_id?: string | null;
	/** The number of seats for seat-based subscriptions. None for non-seat subscriptions. */
	seats?: number | null;
	/** The number of units for unit-based subscriptions. None for non-unit subscriptions. */
	units?: number | null;
	/** List of meters associated with the subscription. */
	meters?: Array<PolarCustomerStateSubscriptionMeter> | null;
};

/** Current consumption and spending for a subscription meter. */
export type PolarCustomerStateSubscriptionMeter = {
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the object. */
	id?: string | null;
	/** The number of consumed units so far in this billing period. */
	consumed_units?: number | null;
	/** The number of credited units so far in this billing period. */
	credited_units?: number | null;
	/** The amount due in cents so far in this billing period. */
	amount?: number | null;
	/** The ID of the meter. */
	meter_id?: string | null;
};

/** A team customer along with additional state information: * Active subscriptions * Granted benefits * Active meters */
export type PolarCustomerStateTeam = {
	/** The ID of the customer. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	metadata?: PolarMetadataOutputType | null;
	/** The ID of the customer in your system. This must be unique within the organization. Once set, it can't be updated. */
	external_id?: string | null;
	/** The email address of the customer. This must be unique within the organization. */
	email?: string | null;
	/** Whether the customer email address is verified. The address is automatically verified when the customer accesses the customer portal using their email address. */
	email_verified?: boolean | null;
	/** The type of customer. Team customers can have multiple members. */
	type?: string | null;
	/** The name of the customer. */
	name?: string | null;
	/** The name that should appear on the customer's invoices. Falls back to the customer name when not explicitly set. */
	billing_name?: string | null;
	billing_address?: PolarAddress | null;
	tax_id?: Array<PolarJsonValue> | null;
	locale?: string | null;
	/** The ID of the organization owning the customer. */
	organization_id?: string | null;
	/** The ID of the customer's default payment method, if any. Use the payment methods endpoint to retrieve its details. */
	default_payment_method_id?: string | null;
	/** Timestamp for when the customer was soft deleted. */
	deleted_at?: string | null;
	/** Timestamp of the first event ingested for this customer. Can predate `created_at`, and is null if no event was ever ingested. */
	first_user_event_at?: string | null;
	avatar_url?: string | null;
	/** The customer's active subscriptions. */
	active_subscriptions?: Array<PolarCustomerStateSubscription> | null;
	/** The customer's active benefit grants. */
	granted_benefits?: Array<PolarCustomerStateBenefitGrant> | null;
	/** The customer's active meters. */
	active_meters?: Array<PolarCustomerStateMeter> | null;
};

/** A team customer in an organization. */
export type PolarCustomerTeam = {
	/** The ID of the customer. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	metadata?: PolarMetadataOutputType | null;
	/** The ID of the customer in your system. This must be unique within the organization. Once set, it can't be updated. */
	external_id?: string | null;
	/** The email address of the customer. This must be unique within the organization. */
	email?: string | null;
	/** Whether the customer email address is verified. The address is automatically verified when the customer accesses the customer portal using their email address. */
	email_verified?: boolean | null;
	/** The type of customer. Team customers can have multiple members. */
	type?: string | null;
	/** The name of the customer. */
	name?: string | null;
	/** The name that should appear on the customer's invoices. Falls back to the customer name when not explicitly set. */
	billing_name?: string | null;
	billing_address?: PolarAddress | null;
	tax_id?: Array<PolarJsonValue> | null;
	locale?: string | null;
	/** The ID of the organization owning the customer. */
	organization_id?: string | null;
	/** The ID of the customer's default payment method, if any. Use the payment methods endpoint to retrieve its details. */
	default_payment_method_id?: string | null;
	/** Timestamp for when the customer was soft deleted. */
	deleted_at?: string | null;
	/** Timestamp of the first event ingested for this customer. Can predate `created_at`, and is null if no event was ever ingested. */
	first_user_event_at?: string | null;
	avatar_url?: string | null;
};

export type PolarCustomerType = string;

/** An event created by Polar when a customer is updated. */
export type PolarCustomerUpdatedEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarCustomerUpdatedMetadata | null;
};

export type PolarCustomerUpdatedFields = {
	name?: string | null;
	billing_name?: string | null;
	email?: string | null;
	billing_address?: PolarAddressDict | null;
	tax_id?: string | null;
	metadata?: Record<string, string | number | boolean> | null;
};

export type PolarCustomerUpdatedMetadata = {
	customer_id?: string | null;
	customer_email?: string | null;
	customer_name?: string | null;
	customer_external_id?: string | null;
	updated_fields?: PolarCustomerUpdatedFields | null;
};

export type PolarDiscount =
	| PolarDiscountFixedOnceForeverDuration
	| PolarDiscountFixedRepeatDuration
	| PolarDiscountPercentageOnceForeverDuration
	| PolarDiscountPercentageRepeatDuration;

export type PolarDiscountDuration = string;

/** Schema for a fixed amount discount that is applied once or forever. */
export type PolarDiscountFixedOnceForeverDuration = {
	duration?: PolarDiscountDuration | null;
	type?: PolarDiscountType | null;
	amount?: number | null;
	currency?: string | null;
	/** Map of currency to fixed amount to discount from the total. */
	amounts?: Record<string, number> | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the object. */
	id?: string | null;
	metadata?: PolarMetadataOutputType | null;
	/** Name of the discount. Will be displayed to the customer when the discount is applied. */
	name?: string | null;
	/** Code customers can use to apply the discount during checkout. */
	code?: string | null;
	/** Timestamp after which the discount is redeemable. */
	starts_at?: string | null;
	/** Timestamp after which the discount is no longer redeemable. */
	ends_at?: string | null;
	/** Maximum number of times the discount can be redeemed. */
	max_redemptions?: number | null;
	/** Maximum number of times the discount can be redeemed by a single customer. */
	max_redemptions_per_customer?: number | null;
	/** Number of times the discount has been redeemed. */
	redemptions_count?: number | null;
	/** The organization ID. */
	organization_id?: string | null;
	products?: Array<PolarDiscountProduct> | null;
};

export type PolarDiscountFixedOnceForeverDurationBase = {
	duration?: PolarDiscountDuration | null;
	type?: PolarDiscountType | null;
	amount?: number | null;
	currency?: string | null;
	/** Map of currency to fixed amount to discount from the total. */
	amounts?: Record<string, number> | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the object. */
	id?: string | null;
	metadata?: PolarMetadataOutputType | null;
	/** Name of the discount. Will be displayed to the customer when the discount is applied. */
	name?: string | null;
	/** Code customers can use to apply the discount during checkout. */
	code?: string | null;
	/** Timestamp after which the discount is redeemable. */
	starts_at?: string | null;
	/** Timestamp after which the discount is no longer redeemable. */
	ends_at?: string | null;
	/** Maximum number of times the discount can be redeemed. */
	max_redemptions?: number | null;
	/** Maximum number of times the discount can be redeemed by a single customer. */
	max_redemptions_per_customer?: number | null;
	/** Number of times the discount has been redeemed. */
	redemptions_count?: number | null;
	/** The organization ID. */
	organization_id?: string | null;
};

/** Schema for a fixed amount discount that is applied on every invoice for a certain number of months. */
export type PolarDiscountFixedRepeatDuration = {
	duration?: PolarDiscountDuration | null;
	duration_in_months?: number | null;
	type?: PolarDiscountType | null;
	amount?: number | null;
	currency?: string | null;
	/** Map of currency to fixed amount to discount from the total. */
	amounts?: Record<string, number> | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the object. */
	id?: string | null;
	metadata?: PolarMetadataOutputType | null;
	/** Name of the discount. Will be displayed to the customer when the discount is applied. */
	name?: string | null;
	/** Code customers can use to apply the discount during checkout. */
	code?: string | null;
	/** Timestamp after which the discount is redeemable. */
	starts_at?: string | null;
	/** Timestamp after which the discount is no longer redeemable. */
	ends_at?: string | null;
	/** Maximum number of times the discount can be redeemed. */
	max_redemptions?: number | null;
	/** Maximum number of times the discount can be redeemed by a single customer. */
	max_redemptions_per_customer?: number | null;
	/** Number of times the discount has been redeemed. */
	redemptions_count?: number | null;
	/** The organization ID. */
	organization_id?: string | null;
	products?: Array<PolarDiscountProduct> | null;
};

export type PolarDiscountFixedRepeatDurationBase = {
	duration?: PolarDiscountDuration | null;
	duration_in_months?: number | null;
	type?: PolarDiscountType | null;
	amount?: number | null;
	currency?: string | null;
	/** Map of currency to fixed amount to discount from the total. */
	amounts?: Record<string, number> | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the object. */
	id?: string | null;
	metadata?: PolarMetadataOutputType | null;
	/** Name of the discount. Will be displayed to the customer when the discount is applied. */
	name?: string | null;
	/** Code customers can use to apply the discount during checkout. */
	code?: string | null;
	/** Timestamp after which the discount is redeemable. */
	starts_at?: string | null;
	/** Timestamp after which the discount is no longer redeemable. */
	ends_at?: string | null;
	/** Maximum number of times the discount can be redeemed. */
	max_redemptions?: number | null;
	/** Maximum number of times the discount can be redeemed by a single customer. */
	max_redemptions_per_customer?: number | null;
	/** Number of times the discount has been redeemed. */
	redemptions_count?: number | null;
	/** The organization ID. */
	organization_id?: string | null;
};

/** Schema for a percentage discount that is applied once or forever. */
export type PolarDiscountPercentageOnceForeverDuration = {
	duration?: PolarDiscountDuration | null;
	type?: PolarDiscountType | null;
	/** Discount percentage in basis points. A basis point is 1/100th of a percent. For example, 1000 basis points equals a 10% discount. */
	basis_points?: number | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the object. */
	id?: string | null;
	metadata?: PolarMetadataOutputType | null;
	/** Name of the discount. Will be displayed to the customer when the discount is applied. */
	name?: string | null;
	/** Code customers can use to apply the discount during checkout. */
	code?: string | null;
	/** Timestamp after which the discount is redeemable. */
	starts_at?: string | null;
	/** Timestamp after which the discount is no longer redeemable. */
	ends_at?: string | null;
	/** Maximum number of times the discount can be redeemed. */
	max_redemptions?: number | null;
	/** Maximum number of times the discount can be redeemed by a single customer. */
	max_redemptions_per_customer?: number | null;
	/** Number of times the discount has been redeemed. */
	redemptions_count?: number | null;
	/** The organization ID. */
	organization_id?: string | null;
	products?: Array<PolarDiscountProduct> | null;
};

export type PolarDiscountPercentageOnceForeverDurationBase = {
	duration?: PolarDiscountDuration | null;
	type?: PolarDiscountType | null;
	/** Discount percentage in basis points. A basis point is 1/100th of a percent. For example, 1000 basis points equals a 10% discount. */
	basis_points?: number | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the object. */
	id?: string | null;
	metadata?: PolarMetadataOutputType | null;
	/** Name of the discount. Will be displayed to the customer when the discount is applied. */
	name?: string | null;
	/** Code customers can use to apply the discount during checkout. */
	code?: string | null;
	/** Timestamp after which the discount is redeemable. */
	starts_at?: string | null;
	/** Timestamp after which the discount is no longer redeemable. */
	ends_at?: string | null;
	/** Maximum number of times the discount can be redeemed. */
	max_redemptions?: number | null;
	/** Maximum number of times the discount can be redeemed by a single customer. */
	max_redemptions_per_customer?: number | null;
	/** Number of times the discount has been redeemed. */
	redemptions_count?: number | null;
	/** The organization ID. */
	organization_id?: string | null;
};

/** Schema for a percentage discount that is applied on every invoice for a certain number of months. */
export type PolarDiscountPercentageRepeatDuration = {
	duration?: PolarDiscountDuration | null;
	duration_in_months?: number | null;
	type?: PolarDiscountType | null;
	/** Discount percentage in basis points. A basis point is 1/100th of a percent. For example, 1000 basis points equals a 10% discount. */
	basis_points?: number | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the object. */
	id?: string | null;
	metadata?: PolarMetadataOutputType | null;
	/** Name of the discount. Will be displayed to the customer when the discount is applied. */
	name?: string | null;
	/** Code customers can use to apply the discount during checkout. */
	code?: string | null;
	/** Timestamp after which the discount is redeemable. */
	starts_at?: string | null;
	/** Timestamp after which the discount is no longer redeemable. */
	ends_at?: string | null;
	/** Maximum number of times the discount can be redeemed. */
	max_redemptions?: number | null;
	/** Maximum number of times the discount can be redeemed by a single customer. */
	max_redemptions_per_customer?: number | null;
	/** Number of times the discount has been redeemed. */
	redemptions_count?: number | null;
	/** The organization ID. */
	organization_id?: string | null;
	products?: Array<PolarDiscountProduct> | null;
};

export type PolarDiscountPercentageRepeatDurationBase = {
	duration?: PolarDiscountDuration | null;
	duration_in_months?: number | null;
	type?: PolarDiscountType | null;
	/** Discount percentage in basis points. A basis point is 1/100th of a percent. For example, 1000 basis points equals a 10% discount. */
	basis_points?: number | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the object. */
	id?: string | null;
	metadata?: PolarMetadataOutputType | null;
	/** Name of the discount. Will be displayed to the customer when the discount is applied. */
	name?: string | null;
	/** Code customers can use to apply the discount during checkout. */
	code?: string | null;
	/** Timestamp after which the discount is redeemable. */
	starts_at?: string | null;
	/** Timestamp after which the discount is no longer redeemable. */
	ends_at?: string | null;
	/** Maximum number of times the discount can be redeemed. */
	max_redemptions?: number | null;
	/** Maximum number of times the discount can be redeemed by a single customer. */
	max_redemptions_per_customer?: number | null;
	/** Number of times the discount has been redeemed. */
	redemptions_count?: number | null;
	/** The organization ID. */
	organization_id?: string | null;
};

/** A product that a discount can be applied to. */
export type PolarDiscountProduct = {
	metadata?: PolarMetadataOutputType | null;
	/** The ID of the object. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The interval unit for the trial period. */
	trial_interval?: PolarTrialInterval | null;
	/** The number of interval units for the trial period. */
	trial_interval_count?: number | null;
	/** The name of the product. */
	name?: string | null;
	/** The description of the product. */
	description?: string | null;
	/** The visibility of the product. */
	visibility?: PolarProductVisibility | null;
	/** The recurring interval of the product. If `None`, the product is a one-time purchase. */
	recurring_interval?: PolarRecurringInterval | null;
	/** Number of interval units of the subscription. If this is set to 1 the charge will happen every interval (e.g. every month), if set to 2 it will be every other month, and so on. None for one-time products. */
	recurring_interval_count?: number | null;
	/** The meter cycle of the product, independent of the billing interval. If `None`, metered concerns follow the billing interval. */
	meter_interval?: PolarRecurringInterval | null;
	/** Number of meter interval units. None when no meter cycle is set. */
	meter_interval_count?: number | null;
	/** Whether the product is a subscription. */
	is_recurring?: boolean | null;
	/** Whether the product is archived and no longer available. */
	is_archived?: boolean | null;
	/** The ID of the organization owning the product. */
	organization_id?: string | null;
};

export type PolarDiscountType = string;

/** Schema representing a dispute. A dispute is a challenge raised by a customer or their bank regarding a payment. */
export type PolarDispute = {
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the object. */
	id?: string | null;
	/** Status of the dispute. `prevented` means Polar issued a refund before the dispute was escalated, avoiding any fees. */
	status?: PolarDisputeStatus | null;
	/** Whether the dispute has been resolved (won or lost). */
	resolved?: boolean | null;
	/** Whether the dispute is closed (prevented, won, or lost). */
	closed?: boolean | null;
	/** Amount in cents disputed. */
	amount?: number | null;
	/** Tax amount in cents disputed. */
	tax_amount?: number | null;
	/** Currency code of the dispute. */
	currency?: string | null;
	/** The reason for the dispute as reported by the card network (e.g. `fraudulent`, `product_not_received`). `None` until the processor reports it. */
	reason?: string | null;
	/** Deadline to submit evidence in response to the dispute. `None` when no response is required. */
	evidence_due_by?: string | null;
	/** Whether the evidence submission deadline has passed. */
	past_due?: boolean | null;
	/** The ID of the order associated with the dispute. */
	order_id?: string | null;
	/** The ID of the payment associated with the dispute. */
	payment_id?: string | null;
	/** The customer who was charged for the disputed payment. */
	customer?: PolarDisputeCustomer | null;
	/** The ID of the support case for this dispute, if one was opened. */
	case_id?: string | null;
};

export type PolarDisputeCustomer = {
	/** The ID of the customer. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	metadata?: PolarMetadataOutputType | null;
	/** The ID of the customer in your system. This must be unique within the organization. Once set, it can't be updated. */
	external_id?: string | null;
	/** The email address of the customer. This must be unique within the organization. */
	email?: string | null;
	/** Whether the customer email address is verified. The address is automatically verified when the customer accesses the customer portal using their email address. */
	email_verified?: boolean | null;
	/** The type of customer: 'individual' for single users, 'team' for customers with multiple members. */
	type?: PolarCustomerType | null;
	/** The name of the customer. */
	name?: string | null;
	/** The name that should appear on the customer's invoices. Falls back to the customer name when not explicitly set. */
	billing_name?: string | null;
	billing_address?: PolarAddress | null;
	tax_id?: Array<PolarJsonValue> | null;
	locale?: string | null;
	/** The ID of the organization owning the customer. */
	organization_id?: string | null;
	/** The ID of the customer's default payment method, if any. Use the payment methods endpoint to retrieve its details. */
	default_payment_method_id?: string | null;
	/** Timestamp for when the customer was soft deleted. */
	deleted_at?: string | null;
	/** Timestamp of the first event ingested for this customer. Can predate `created_at`, and is null if no event was ever ingested. */
	first_user_event_at?: string | null;
	avatar_url?: string | null;
};

export type PolarDisputeStatus = string;

/** File to be associated with the downloadables benefit. */
export type PolarDownloadableFileRead = {
	/** The ID of the object. */
	id?: string | null;
	organization_id?: string | null;
	name?: string | null;
	path?: string | null;
	mime_type?: string | null;
	size?: number | null;
	storage_version?: string | null;
	checksum_etag?: string | null;
	checksum_sha256_base64?: string | null;
	checksum_sha256_hex?: string | null;
	last_modified_at?: string | null;
	version?: string | null;
	service?: string | null;
	is_uploaded?: boolean | null;
	created_at?: string | null;
	flagged_malicious_at?: string | null;
	size_readable?: string | null;
};

export type PolarEvent = PolarSystemEvent | PolarUserEvent;

export type PolarEventMetadataOutput = {
	_cost?: PolarCostMetadataOutput | null;
	_llm?: PolarLLMMetadata | null;
	[key: string]:
		| (string | number | boolean)
		| PolarCostMetadataOutput
		| null
		| PolarLLMMetadata
		| null
		| undefined;
};

export type PolarEventName = {
	/** The name of the event. */
	name?: string | null;
	/** Human readable label of the event. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: PolarEventSource | null;
	/** Number of times the event has occurred. */
	occurrences?: number | null;
	/** The first time the event occurred. */
	first_seen?: string | null;
	/** The last time the event occurred. */
	last_seen?: string | null;
};

export type PolarEventSource = string;

export type PolarEventType = {
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the object. */
	id?: string | null;
	/** The name of the event type. */
	name?: string | null;
	/** The label for the event type. */
	label?: string | null;
	/** Property path to extract dynamic label from event metadata. */
	label_property_selector?: string | null;
	/** The ID of the organization owning the event type. */
	organization_id?: string | null;
};

export type PolarEventTypeWithStats = {
	/** The ID of the event type. Null for system event types. */
	id?: string | null;
	/** Creation timestamp of the event type. Null for system event types. */
	created_at?: string | null;
	/** Last modification timestamp of the event type. Null for system event types. */
	modified_at?: string | null;
	/** The name of the event type. */
	name?: string | null;
	/** The label for the event type. */
	label?: string | null;
	/** Property path to extract dynamic label from event metadata. */
	label_property_selector?: string | null;
	/** The ID of the organization owning the event type. */
	organization_id?: string | null;
	/** The source of the events (system or user). */
	source?: PolarEventSource | null;
	/** Number of times the event has occurred. */
	occurrences?: number | null;
	/** The first time the event occurred. */
	first_seen?: string | null;
	/** The last time the event occurred. */
	last_seen?: string | null;
};

export type PolarEventsIngestResponse = {
	/** Number of events inserted. */
	inserted?: number | null;
	/** Number of duplicate events skipped. */
	duplicates?: number | null;
};

export type PolarFileRead =
	| PolarDownloadableFileRead
	| PolarProductMediaFileRead
	| PolarOrganizationAvatarFileRead
	| PolarSupportCaseAttachmentFileRead;

export type PolarFileServiceTypes = string;

export type PolarFileUpload = {
	/** The ID of the object. */
	id?: string | null;
	organization_id?: string | null;
	name?: string | null;
	path?: string | null;
	mime_type?: string | null;
	size?: number | null;
	storage_version?: string | null;
	checksum_etag?: string | null;
	checksum_sha256_base64?: string | null;
	checksum_sha256_hex?: string | null;
	last_modified_at?: string | null;
	upload?: PolarS3FileUploadMultipart | null;
	version?: string | null;
	is_uploaded?: boolean | null;
	service?: PolarFileServiceTypes | null;
	size_readable?: string | null;
};

export type PolarFilter = {
	conjunction?: PolarFilterConjunction | null;
	clauses?: Array<PolarFilterClause | PolarFilter> | null;
};

export type PolarFilterClause = {
	property?: string | null;
	operator?: PolarFilterOperator | null;
	value?: (string | number | boolean) | null;
};

export type PolarFilterConjunction = string;

export type PolarFilterOperator = string;

/** Schema of a payment with a generic payment method. */
export type PolarGenericPayment = {
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the object. */
	id?: string | null;
	/** The payment processor. */
	processor?: PolarPaymentProcessor | null;
	/** The payment status. */
	status?: PolarPaymentStatus | null;
	/** The payment amount in cents. */
	amount?: number | null;
	/** The payment currency */
	currency?: string | null;
	/** The payment method used. */
	method?: string | null;
	/** What initiated this payment attempt, e.g. initial purchase, subscription renewal, or an automated dunning retry. */
	trigger?: PolarPaymentTrigger | null;
	/** Error code, if the payment was declined. */
	decline_reason?: string | null;
	/** Human-readable error message, if the payment was declined. */
	decline_message?: string | null;
	/** The ID of the organization that owns the payment. */
	organization_id?: string | null;
	/** The ID of the checkout session associated with this payment. */
	checkout_id?: string | null;
	/** The ID of the order associated with this payment. */
	order_id?: string | null;
	/** Additional metadata from the payment processor for internal use. */
	processor_metadata?: Record<string, PolarJsonValue> | null;
};

export type PolarGrantedLicenseKey = {
	/** The ID of the object. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	organization_id?: string | null;
	customer_id?: string | null;
	customer?: PolarLicenseKeyCustomer | null;
	/** The ID of the seat member holding this key, if any. */
	member_id?: string | null;
	/** The seat member holding this key. Set for keys granted through a seat-based product; `null` for keys granted to the customer directly. */
	member?: PolarLicenseKeyMember | null;
	/** The benefit ID. */
	benefit_id?: string | null;
	display_key?: string | null;
	status?: string | null;
	limit_activations?: number | null;
	usage?: number | null;
	limit_usage?: number | null;
	validations?: number | null;
	last_validated_at?: string | null;
	expires_at?: string | null;
};

/** Schema of a payment with a South Korean card payment method. */
export type PolarKrCardPayment = {
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the object. */
	id?: string | null;
	/** The payment processor. */
	processor?: PolarPaymentProcessor | null;
	/** The payment status. */
	status?: PolarPaymentStatus | null;
	/** The payment amount in cents. */
	amount?: number | null;
	/** The payment currency */
	currency?: string | null;
	/** The payment method used. */
	method?: string | null;
	/** What initiated this payment attempt, e.g. initial purchase, subscription renewal, or an automated dunning retry. */
	trigger?: PolarPaymentTrigger | null;
	/** Error code, if the payment was declined. */
	decline_reason?: string | null;
	/** Human-readable error message, if the payment was declined. */
	decline_message?: string | null;
	/** The ID of the organization that owns the payment. */
	organization_id?: string | null;
	/** The ID of the checkout session associated with this payment. */
	checkout_id?: string | null;
	/** The ID of the order associated with this payment. */
	order_id?: string | null;
	/** Additional metadata from the payment processor for internal use. */
	processor_metadata?: Record<string, PolarJsonValue> | null;
	/** Additional metadata for the South Korean card payment method. */
	method_metadata?: PolarKrCardPaymentMetadata | null;
};

/** Additional metadata for a South Korean card payment method. */
export type PolarKrCardPaymentMetadata = {
	/** The local South Korean card brand used for the payment. */
	brand?: string | null;
	/** The last 4 digits of the card number. */
	last4?: string | null;
};

export type PolarLLMMetadata = {
	/** The vendor of the event. */
	vendor?: string | null;
	/** The model used for the event. */
	model?: string | null;
	/** The LLM prompt used for the event. */
	prompt?: string | null;
	/** The LLM response used for the event. */
	response?: string | null;
	/** The number of LLM input tokens used for the event. */
	input_tokens?: number | null;
	/** The number of LLM cached tokens that were used for the event. */
	cached_input_tokens?: number | null;
	/** The number of LLM output tokens used for the event. */
	output_tokens?: number | null;
	/** The total number of LLM tokens used for the event. */
	total_tokens?: number | null;
};

export type PolarLegacyRecurringProductPrice =
	| PolarLegacyRecurringProductPriceFixed
	| PolarLegacyRecurringProductPriceCustom;

/** A pay-what-you-want recurring price for a product, i.e. a subscription. **Deprecated**: The recurring interval should be set on the product itself. */
export type PolarLegacyRecurringProductPriceCustom = {
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the price. */
	id?: string | null;
	/** The source of the price . `catalog` is a predefined price, while `ad_hoc` is a price created dynamically on a Checkout session. */
	source?: PolarProductPriceSource | null;
	amount_type?: string | null;
	/** The currency in which the customer will be charged. */
	price_currency?: string | null;
	/** The tax behavior of the price. If null, it defaults to the organization's default tax behavior. */
	tax_behavior?: PolarTaxBehaviorOption | null;
	/** Whether the price is archived and no longer available. */
	is_archived?: boolean | null;
	/** The ID of the product owning the price. */
	product_id?: string | null;
	/** The type of the price. */
	type?: string | null;
	/** The recurring interval of the price. */
	recurring_interval?: PolarRecurringInterval | null;
	/** The minimum amount the customer can pay. If 0, the price is 'free or pay what you want'. */
	minimum_amount?: number | null;
	/** The maximum amount the customer can pay. */
	maximum_amount?: number | null;
	/** The initial amount shown to the customer. */
	preset_amount?: number | null;
	legacy?: boolean | null;
};

/** A recurring price for a product, i.e. a subscription. **Deprecated**: The recurring interval should be set on the product itself. */
export type PolarLegacyRecurringProductPriceFixed = {
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the price. */
	id?: string | null;
	/** The source of the price . `catalog` is a predefined price, while `ad_hoc` is a price created dynamically on a Checkout session. */
	source?: PolarProductPriceSource | null;
	amount_type?: string | null;
	/** The currency in which the customer will be charged. */
	price_currency?: string | null;
	/** The tax behavior of the price. If null, it defaults to the organization's default tax behavior. */
	tax_behavior?: PolarTaxBehaviorOption | null;
	/** Whether the price is archived and no longer available. */
	is_archived?: boolean | null;
	/** The ID of the product owning the price. */
	product_id?: string | null;
	/** The type of the price. */
	type?: string | null;
	/** The recurring interval of the price. */
	recurring_interval?: PolarRecurringInterval | null;
	/** The price in cents. */
	price_amount?: number | null;
	legacy?: boolean | null;
};

export type PolarLicenseKeyActivationBase = {
	id?: string | null;
	license_key_id?: string | null;
	label?: string | null;
	meta?: Record<string, string | number | boolean> | null;
	created_at?: string | null;
	modified_at?: string | null;
};

export type PolarLicenseKeyActivationCreated = {
	id?: string | null;
	license_key_id?: string | null;
	label?: string | null;
	meta?: Record<string, string | number | boolean> | null;
	created_at?: string | null;
	modified_at?: string | null;
	license_key?: PolarGrantedLicenseKey | null;
};

export type PolarLicenseKeyActivationRead = {
	id?: string | null;
	license_key_id?: string | null;
	label?: string | null;
	meta?: Record<string, string | number | boolean> | null;
	created_at?: string | null;
	modified_at?: string | null;
	license_key?: PolarLicenseKeyRead | null;
};

export type PolarLicenseKeyCustomer = {
	/** The ID of the customer. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	metadata?: PolarMetadataOutputType | null;
	/** The ID of the customer in your system. This must be unique within the organization. Once set, it can't be updated. */
	external_id?: string | null;
	/** The email address of the customer. This must be unique within the organization. */
	email?: string | null;
	/** Whether the customer email address is verified. The address is automatically verified when the customer accesses the customer portal using their email address. */
	email_verified?: boolean | null;
	/** The type of customer: 'individual' for single users, 'team' for customers with multiple members. */
	type?: PolarCustomerType | null;
	/** The name of the customer. */
	name?: string | null;
	/** The name that should appear on the customer's invoices. Falls back to the customer name when not explicitly set. */
	billing_name?: string | null;
	billing_address?: PolarAddress | null;
	tax_id?: Array<PolarJsonValue> | null;
	locale?: string | null;
	/** The ID of the organization owning the customer. */
	organization_id?: string | null;
	/** The ID of the customer's default payment method, if any. Use the payment methods endpoint to retrieve its details. */
	default_payment_method_id?: string | null;
	/** Timestamp for when the customer was soft deleted. */
	deleted_at?: string | null;
	/** Timestamp of the first event ingested for this customer. Can predate `created_at`, and is null if no event was ever ingested. */
	first_user_event_at?: string | null;
	avatar_url?: string | null;
};

export type PolarLicenseKeyMember = {
	/** The ID of the object. */
	id?: string | null;
	/** The email address of the seat member. */
	email?: string | null;
	/** The external ID of the seat member, if set. */
	external_id?: string | null;
};

export type PolarLicenseKeyRead = {
	/** The ID of the object. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	organization_id?: string | null;
	customer_id?: string | null;
	customer?: PolarLicenseKeyCustomer | null;
	/** The ID of the seat member holding this key, if any. */
	member_id?: string | null;
	/** The seat member holding this key. Set for keys granted through a seat-based product; `null` for keys granted to the customer directly. */
	member?: PolarLicenseKeyMember | null;
	/** The benefit ID. */
	benefit_id?: string | null;
	display_key?: string | null;
	status?: PolarLicenseKeyStatus | null;
	limit_activations?: number | null;
	usage?: number | null;
	limit_usage?: number | null;
	validations?: number | null;
	last_validated_at?: string | null;
	expires_at?: string | null;
};

export type PolarLicenseKeyStatus = string;

export type PolarLicenseKeyWithActivations = {
	/** The ID of the object. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	organization_id?: string | null;
	customer_id?: string | null;
	customer?: PolarLicenseKeyCustomer | null;
	/** The ID of the seat member holding this key, if any. */
	member_id?: string | null;
	/** The seat member holding this key. Set for keys granted through a seat-based product; `null` for keys granted to the customer directly. */
	member?: PolarLicenseKeyMember | null;
	/** The benefit ID. */
	benefit_id?: string | null;
	display_key?: string | null;
	status?: PolarLicenseKeyStatus | null;
	limit_activations?: number | null;
	usage?: number | null;
	limit_usage?: number | null;
	validations?: number | null;
	last_validated_at?: string | null;
	expires_at?: string | null;
	activations?: Array<PolarLicenseKeyActivationBase> | null;
};

export type PolarListResourceWithCursorPaginationEvent = {
	items?: Array<PolarEvent> | null;
	pagination?: PolarCursorPagination | null;
};

export type PolarListResourceBenefitDownloadableFile = {
	items?: Array<PolarBenefitDownloadableFile> | null;
	pagination?: PolarPagination | null;
};

export type PolarListResourceBenefitGrant = {
	items?: Array<PolarBenefitGrant> | null;
	pagination?: PolarPagination | null;
};

export type PolarListResourceBenefit = {
	items?: Array<PolarBenefit> | null;
	pagination?: PolarPagination | null;
};

export type PolarListResourceCheckoutLink = {
	items?: Array<PolarCheckoutLink> | null;
	pagination?: PolarPagination | null;
};

export type PolarListResourceCheckout = {
	items?: Array<PolarCheckout> | null;
	pagination?: PolarPagination | null;
};

export type PolarListResourceCustomField = {
	items?: Array<PolarCustomField> | null;
	pagination?: PolarPagination | null;
};

export type PolarListResourceCustomerMeter = {
	items?: Array<PolarCustomerMeter> | null;
	pagination?: PolarPagination | null;
};

export type PolarListResourceCustomer = {
	items?: Array<PolarCustomer> | null;
	pagination?: PolarPagination | null;
};

export type PolarListResourceDiscount = {
	items?: Array<PolarDiscount> | null;
	pagination?: PolarPagination | null;
};

export type PolarListResourceDispute = {
	items?: Array<PolarDispute> | null;
	pagination?: PolarPagination | null;
};

export type PolarListResourceEventName = {
	items?: Array<PolarEventName> | null;
	pagination?: PolarPagination | null;
};

export type PolarListResourceEventTypeWithStats = {
	items?: Array<PolarEventTypeWithStats> | null;
	pagination?: PolarPagination | null;
};

export type PolarListResourceEvent = {
	items?: Array<PolarEvent> | null;
	pagination?: PolarPagination | null;
};

export type PolarListResourceFileRead = {
	items?: Array<PolarFileRead> | null;
	pagination?: PolarPagination | null;
};

export type PolarListResourceLicenseKeyRead = {
	items?: Array<PolarLicenseKeyRead> | null;
	pagination?: PolarPagination | null;
};

export type PolarListResourceMember = {
	items?: Array<PolarMember> | null;
	pagination?: PolarPagination | null;
};

export type PolarListResourceMeter = {
	items?: Array<PolarMeter> | null;
	pagination?: PolarPagination | null;
};

export type PolarListResourceOrder = {
	items?: Array<PolarOrder> | null;
	pagination?: PolarPagination | null;
};

export type PolarListResourceOrganization = {
	items?: Array<PolarOrganization> | null;
	pagination?: PolarPagination | null;
};

export type PolarListResourcePaymentMethod = {
	items?: Array<PolarPaymentMethod> | null;
	pagination?: PolarPagination | null;
};

export type PolarListResourcePayment = {
	items?: Array<PolarPayment> | null;
	pagination?: PolarPagination | null;
};

export type PolarListResourceProduct = {
	items?: Array<PolarProduct> | null;
	pagination?: PolarPagination | null;
};

export type PolarListResourceRefund = {
	items?: Array<PolarRefund> | null;
	pagination?: PolarPagination | null;
};

export type PolarListResourceSubscription = {
	items?: Array<PolarSubscription> | null;
	pagination?: PolarPagination | null;
};

export type PolarListResourceWebhookDelivery = {
	items?: Array<PolarWebhookDelivery> | null;
	pagination?: PolarPagination | null;
};

export type PolarListResourceWebhookEndpoint = {
	items?: Array<PolarWebhookEndpoint> | null;
	pagination?: PolarPagination | null;
};

/** A member of a customer. */
export type PolarMember = {
	/** The ID of the member. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the customer this member belongs to. */
	customer_id?: string | null;
	/** The email address of the member. */
	email?: string | null;
	/** The name of the member. */
	name?: string | null;
	/** The ID of the member in your system. This must be unique within the customer. */
	external_id?: string | null;
	/** The role of the member within the customer. */
	role?: PolarMemberRole | null;
};

export type PolarMemberRole = string;

export type PolarMetadataOutputType = Record<string, string | number | boolean>;

export type PolarMeter = {
	metadata?: PolarMetadataOutputType | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the object. */
	id?: string | null;
	/** The name of the meter. Will be shown on customer's invoices and usage. */
	name?: string | null;
	/** The unit of the meter. */
	unit?: PolarMeterUnit | null;
	/** The label for the custom unit. */
	custom_label?: string | null;
	/** The multiplier to convert from base unit to display scale. */
	custom_multiplier?: number | null;
	/** The filter to apply on events that'll be used to calculate the meter. */
	filter?: PolarFilter | null;
	/** The aggregation to apply on the filtered events to calculate the meter. */
	aggregation?:
		| (
				| PolarCountAggregation
				| PolarPropertyAggregation
				| PolarUniqueAggregation
		  )
		| null;
	/** The ID of the organization owning the meter. */
	organization_id?: string | null;
	/** Whether the meter is archived and the time it was archived. */
	archived_at?: string | null;
};

/** An event created by Polar when credits are added to a customer meter. */
export type PolarMeterCreditEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarMeterCreditedMetadata | null;
};

export type PolarMeterCreditedMetadata = {
	meter_id?: string | null;
	units?: number | null;
	rollover?: boolean | null;
};

export type PolarMeterQuantities = {
	quantities?: Array<PolarMeterQuantity> | null;
	/** The total quantity for the period. */
	total?: number | null;
};

export type PolarMeterQuantity = {
	/** The timestamp for the current period. */
	timestamp?: string | null;
	/** The quantity for the current period. */
	quantity?: number | null;
};

/** An event created by Polar when a customer meter is reset. */
export type PolarMeterResetEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarMeterResetMetadata | null;
};

export type PolarMeterResetMetadata = {
	meter_id?: string | null;
};

export type PolarMeterUnit = string;

/** Information about a metric. */
export type PolarMetric = {
	/** Unique identifier for the metric. */
	slug?: string | null;
	/** Human-readable name for the metric. */
	display_name?: string | null;
	/** Type of the metric, useful to know the unit or format of the value. */
	type?: PolarMetricType | null;
};

export type PolarMetricPeriod = {
	/** Timestamp of this period data. */
	timestamp?: string | null;
	active_subscriptions?: number | null;
	committed_subscriptions?: number | null;
	monthly_recurring_revenue?: number | null;
	trial_monthly_recurring_revenue?: number | null;
	committed_monthly_recurring_revenue?: number | null;
	trial_committed_monthly_recurring_revenue?: number | null;
	average_revenue_per_user?: number | null;
	checkouts?: number | null;
	succeeded_checkouts?: number | null;
	churned_subscriptions?: number | null;
	churn_rate?: number | null;
	seats_total?: number | null;
	seats_claimed?: number | null;
	seats_pending?: number | null;
	seat_customers?: number | null;
	new_seat_customers?: number | null;
	churned_seat_customers?: number | null;
	orders?: number | null;
	revenue?: number | null;
	net_revenue?: number | null;
	cumulative_revenue?: number | null;
	net_cumulative_revenue?: number | null;
	costs?: number | null;
	cumulative_costs?: number | null;
	average_order_value?: number | null;
	net_average_order_value?: number | null;
	cost_per_user?: number | null;
	active_user_by_event?: number | null;
	one_time_products?: number | null;
	one_time_products_revenue?: number | null;
	one_time_products_net_revenue?: number | null;
	new_subscriptions?: number | null;
	new_subscriptions_revenue?: number | null;
	new_subscriptions_net_revenue?: number | null;
	renewed_subscriptions?: number | null;
	renewed_subscriptions_revenue?: number | null;
	renewed_subscriptions_net_revenue?: number | null;
	canceled_subscriptions?: number | null;
	canceled_subscriptions_customer_service?: number | null;
	canceled_subscriptions_low_quality?: number | null;
	canceled_subscriptions_missing_features?: number | null;
	canceled_subscriptions_switched_service?: number | null;
	canceled_subscriptions_too_complex?: number | null;
	canceled_subscriptions_too_expensive?: number | null;
	canceled_subscriptions_unused?: number | null;
	canceled_subscriptions_other?: number | null;
	annual_recurring_revenue?: number | null;
	committed_annual_recurring_revenue?: number | null;
	checkouts_conversion?: number | null;
	ltv?: number | null;
	gross_margin?: number | null;
	gross_margin_percentage?: number | null;
	cashflow?: number | null;
	average_seats_per_customer?: number | null;
	seat_utilization_rate?: number | null;
};

export type PolarMetricType = string;

export type PolarMetrics = {
	active_subscriptions?: PolarMetric | null;
	committed_subscriptions?: PolarMetric | null;
	monthly_recurring_revenue?: PolarMetric | null;
	trial_monthly_recurring_revenue?: PolarMetric | null;
	committed_monthly_recurring_revenue?: PolarMetric | null;
	trial_committed_monthly_recurring_revenue?: PolarMetric | null;
	average_revenue_per_user?: PolarMetric | null;
	checkouts?: PolarMetric | null;
	succeeded_checkouts?: PolarMetric | null;
	churned_subscriptions?: PolarMetric | null;
	churn_rate?: PolarMetric | null;
	seats_total?: PolarMetric | null;
	seats_claimed?: PolarMetric | null;
	seats_pending?: PolarMetric | null;
	seat_customers?: PolarMetric | null;
	new_seat_customers?: PolarMetric | null;
	churned_seat_customers?: PolarMetric | null;
	orders?: PolarMetric | null;
	revenue?: PolarMetric | null;
	net_revenue?: PolarMetric | null;
	cumulative_revenue?: PolarMetric | null;
	net_cumulative_revenue?: PolarMetric | null;
	costs?: PolarMetric | null;
	cumulative_costs?: PolarMetric | null;
	average_order_value?: PolarMetric | null;
	net_average_order_value?: PolarMetric | null;
	cost_per_user?: PolarMetric | null;
	active_user_by_event?: PolarMetric | null;
	one_time_products?: PolarMetric | null;
	one_time_products_revenue?: PolarMetric | null;
	one_time_products_net_revenue?: PolarMetric | null;
	new_subscriptions?: PolarMetric | null;
	new_subscriptions_revenue?: PolarMetric | null;
	new_subscriptions_net_revenue?: PolarMetric | null;
	renewed_subscriptions?: PolarMetric | null;
	renewed_subscriptions_revenue?: PolarMetric | null;
	renewed_subscriptions_net_revenue?: PolarMetric | null;
	canceled_subscriptions?: PolarMetric | null;
	canceled_subscriptions_customer_service?: PolarMetric | null;
	canceled_subscriptions_low_quality?: PolarMetric | null;
	canceled_subscriptions_missing_features?: PolarMetric | null;
	canceled_subscriptions_switched_service?: PolarMetric | null;
	canceled_subscriptions_too_complex?: PolarMetric | null;
	canceled_subscriptions_too_expensive?: PolarMetric | null;
	canceled_subscriptions_unused?: PolarMetric | null;
	canceled_subscriptions_other?: PolarMetric | null;
	annual_recurring_revenue?: PolarMetric | null;
	committed_annual_recurring_revenue?: PolarMetric | null;
	checkouts_conversion?: PolarMetric | null;
	ltv?: PolarMetric | null;
	gross_margin?: PolarMetric | null;
	gross_margin_percentage?: PolarMetric | null;
	cashflow?: PolarMetric | null;
	average_seats_per_customer?: PolarMetric | null;
	seat_utilization_rate?: PolarMetric | null;
};

/** Date interval limit to get metrics for a given interval. */
export type PolarMetricsIntervalLimit = {
	/** Minimum number of days for this interval. */
	min_days?: number | null;
	/** Maximum number of days for this interval. */
	max_days?: number | null;
};

/** Date interval limits to get metrics for each interval. */
export type PolarMetricsIntervalsLimits = {
	/** Limits for the hour interval. */
	hour?: PolarMetricsIntervalLimit | null;
	/** Limits for the day interval. */
	day?: PolarMetricsIntervalLimit | null;
	/** Limits for the week interval. */
	week?: PolarMetricsIntervalLimit | null;
	/** Limits for the month interval. */
	month?: PolarMetricsIntervalLimit | null;
	/** Limits for the year interval. */
	year?: PolarMetricsIntervalLimit | null;
};

/** Date limits to get metrics. */
export type PolarMetricsLimits = {
	/** Minimum date to get metrics. */
	min_date?: string | null;
	/** Limits for each interval. */
	intervals?: PolarMetricsIntervalsLimits | null;
};

/** Metrics response schema. */
export type PolarMetricsResponse = {
	/** List of data for each timestamp. */
	periods?: Array<PolarMetricPeriod> | null;
	/** Totals for the whole selected period. */
	totals?: PolarMetricsTotals | null;
	/** Information about the returned metrics. */
	metrics?: PolarMetrics | null;
};

export type PolarMetricsTotals = {
	active_subscriptions?: number | null;
	committed_subscriptions?: number | null;
	monthly_recurring_revenue?: number | null;
	trial_monthly_recurring_revenue?: number | null;
	committed_monthly_recurring_revenue?: number | null;
	trial_committed_monthly_recurring_revenue?: number | null;
	average_revenue_per_user?: number | null;
	checkouts?: number | null;
	succeeded_checkouts?: number | null;
	churned_subscriptions?: number | null;
	churn_rate?: number | null;
	seats_total?: number | null;
	seats_claimed?: number | null;
	seats_pending?: number | null;
	seat_customers?: number | null;
	new_seat_customers?: number | null;
	churned_seat_customers?: number | null;
	orders?: number | null;
	revenue?: number | null;
	net_revenue?: number | null;
	cumulative_revenue?: number | null;
	net_cumulative_revenue?: number | null;
	costs?: number | null;
	cumulative_costs?: number | null;
	average_order_value?: number | null;
	net_average_order_value?: number | null;
	cost_per_user?: number | null;
	active_user_by_event?: number | null;
	one_time_products?: number | null;
	one_time_products_revenue?: number | null;
	one_time_products_net_revenue?: number | null;
	new_subscriptions?: number | null;
	new_subscriptions_revenue?: number | null;
	new_subscriptions_net_revenue?: number | null;
	renewed_subscriptions?: number | null;
	renewed_subscriptions_revenue?: number | null;
	renewed_subscriptions_net_revenue?: number | null;
	canceled_subscriptions?: number | null;
	canceled_subscriptions_customer_service?: number | null;
	canceled_subscriptions_low_quality?: number | null;
	canceled_subscriptions_missing_features?: number | null;
	canceled_subscriptions_switched_service?: number | null;
	canceled_subscriptions_too_complex?: number | null;
	canceled_subscriptions_too_expensive?: number | null;
	canceled_subscriptions_unused?: number | null;
	canceled_subscriptions_other?: number | null;
	annual_recurring_revenue?: number | null;
	committed_annual_recurring_revenue?: number | null;
	checkouts_conversion?: number | null;
	ltv?: number | null;
	gross_margin?: number | null;
	gross_margin_percentage?: number | null;
	cashflow?: number | null;
	average_seats_per_customer?: number | null;
	seat_utilization_rate?: number | null;
};

export type PolarOrder = {
	/** The ID of the object. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	status?: PolarOrderStatus | null;
	/** Whether the order has been paid for. */
	paid?: boolean | null;
	/** Amount in cents, before discounts and taxes. */
	subtotal_amount?: number | null;
	/** Discount amount in cents. */
	discount_amount?: number | null;
	/** Amount in cents, after discounts but before taxes. */
	net_amount?: number | null;
	/** Sales tax amount in cents. */
	tax_amount?: number | null;
	/** Amount in cents, after discounts and taxes. */
	total_amount?: number | null;
	/** Customer's balance amount applied to this invoice. Can increase the total amount paid, if the customer has a negative balance, or decrease it, if the customer has a positive balance.Amount in cents. */
	applied_balance_amount?: number | null;
	/** Amount in cents that is due for this order. */
	due_amount?: number | null;
	/** Amount refunded in cents. */
	refunded_amount?: number | null;
	/** Sales tax refunded in cents. */
	refunded_tax_amount?: number | null;
	currency?: string | null;
	billing_reason?: PolarOrderBillingReason | null;
	/** The name of the customer that should appear on the invoice. */
	billing_name?: string | null;
	billing_address?: PolarAddress | null;
	/** The invoice number associated with this order. `null` while the order is in `draft` status; assigned at finalize. */
	invoice_number?: string | null;
	/** Whether an invoice has been generated for this order. */
	is_invoice_generated?: boolean | null;
	/** The receipt number for this order. Set once the order is paid for organizations with receipts enabled. When set, a downloadable receipt PDF can be obtained via the receipt endpoint. */
	receipt_number?: string | null;
	/** Number of seats purchased (for seat-based one-time orders). */
	seats?: number | null;
	/** Number of units purchased (for unit-based pricing). */
	units?: number | null;
	customer_id?: string | null;
	product_id?: string | null;
	discount_id?: string | null;
	subscription_id?: string | null;
	checkout_id?: string | null;
	/** When the next automatic payment retry is scheduled. `null` if the order is not in dunning or all retries have been exhausted. */
	next_payment_attempt_at?: string | null;
	metadata?: PolarMetadataOutputType | null;
	/** Key-value object storing custom field values. */
	custom_field_data?: Record<string, (string | number | boolean) | null> | null;
	/** Platform fee amount in cents. */
	platform_fee_amount?: number | null;
	/** Currency of the platform fee. */
	platform_fee_currency?: string | null;
	customer?: PolarOrderCustomer | null;
	product?: PolarOrderProduct | null;
	discount?:
		| (
				| PolarDiscountFixedOnceForeverDurationBase
				| PolarDiscountFixedRepeatDurationBase
				| PolarDiscountPercentageOnceForeverDurationBase
				| PolarDiscountPercentageRepeatDurationBase
		  )
		| null;
	subscription?: PolarOrderSubscription | null;
	/** Line items composing the order. */
	items?: Array<PolarOrderItemSchema> | null;
	/** A summary description of the order. */
	description?: string | null;
	/** Amount in cents that can still be refunded (net, before taxes). Accounts for any applied customer balance and previous refunds. */
	refundable_amount?: number | null;
	/** Sales tax in cents that would be refunded if the full refundable amount is refunded. */
	refundable_tax_amount?: number | null;
};

export type PolarOrderBillingReason = string;

export type PolarOrderCustomer = {
	/** The ID of the customer. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	metadata?: PolarMetadataOutputType | null;
	/** The ID of the customer in your system. This must be unique within the organization. Once set, it can't be updated. */
	external_id?: string | null;
	/** The email address of the customer. This must be unique within the organization. */
	email?: string | null;
	/** Whether the customer email address is verified. The address is automatically verified when the customer accesses the customer portal using their email address. */
	email_verified?: boolean | null;
	/** The type of customer: 'individual' for single users, 'team' for customers with multiple members. */
	type?: PolarCustomerType | null;
	/** The name of the customer. */
	name?: string | null;
	/** The name that should appear on the customer's invoices. Falls back to the customer name when not explicitly set. */
	billing_name?: string | null;
	billing_address?: PolarAddress | null;
	tax_id?: Array<PolarJsonValue> | null;
	locale?: string | null;
	/** The ID of the organization owning the customer. */
	organization_id?: string | null;
	/** The ID of the customer's default payment method, if any. Use the payment methods endpoint to retrieve its details. */
	default_payment_method_id?: string | null;
	/** Timestamp for when the customer was soft deleted. */
	deleted_at?: string | null;
	/** Timestamp of the first event ingested for this customer. Can predate `created_at`, and is null if no event was ever ingested. */
	first_user_event_at?: string | null;
	avatar_url?: string | null;
};

/** Order's invoice data. */
export type PolarOrderInvoice = {
	/** The URL to the invoice. */
	url?: string | null;
};

/** An order line item. */
export type PolarOrderItemSchema = {
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the object. */
	id?: string | null;
	/** Description of the line item charge. */
	label?: string | null;
	/** Amount in cents, before discounts and taxes. */
	amount?: number | null;
	/** Sales tax amount in cents. */
	tax_amount?: number | null;
	/** Whether this charge is due to a proration. */
	proration?: boolean | null;
	/** Associated price ID, if any. */
	product_price_id?: string | null;
	/** Start of the period covered by this line item, if any. */
	start_timestamp?: string | null;
	/** End of the period covered by this line item, if any. */
	end_timestamp?: string | null;
};

/** An event created by Polar when an order is paid. */
export type PolarOrderPaidEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarOrderPaidMetadata | null;
};

export type PolarOrderPaidMetadata = {
	order_id?: string | null;
	product_id?: string | null;
	billing_type?: string | null;
	amount?: number | null;
	currency?: string | null;
	net_amount?: number | null;
	tax_amount?: number | null;
	applied_balance_amount?: number | null;
	discount_amount?: number | null;
	discount_id?: string | null;
	platform_fee?: number | null;
	subscription_id?: string | null;
	recurring_interval?: string | null;
	recurring_interval_count?: number | null;
};

export type PolarOrderProduct = {
	metadata?: PolarMetadataOutputType | null;
	/** The ID of the object. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The interval unit for the trial period. */
	trial_interval?: PolarTrialInterval | null;
	/** The number of interval units for the trial period. */
	trial_interval_count?: number | null;
	/** The name of the product. */
	name?: string | null;
	/** The description of the product. */
	description?: string | null;
	/** The visibility of the product. */
	visibility?: PolarProductVisibility | null;
	/** The recurring interval of the product. If `None`, the product is a one-time purchase. */
	recurring_interval?: PolarRecurringInterval | null;
	/** Number of interval units of the subscription. If this is set to 1 the charge will happen every interval (e.g. every month), if set to 2 it will be every other month, and so on. None for one-time products. */
	recurring_interval_count?: number | null;
	/** The meter cycle of the product, independent of the billing interval. If `None`, metered concerns follow the billing interval. */
	meter_interval?: PolarRecurringInterval | null;
	/** Number of meter interval units. None when no meter cycle is set. */
	meter_interval_count?: number | null;
	/** Whether the product is a subscription. */
	is_recurring?: boolean | null;
	/** Whether the product is archived and no longer available. */
	is_archived?: boolean | null;
	/** The ID of the organization owning the product. */
	organization_id?: string | null;
};

/** Order's receipt data. */
export type PolarOrderReceipt = {
	/** The URL to the receipt PDF. */
	url?: string | null;
};

/** An event created by Polar when an order is refunded. */
export type PolarOrderRefundedEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarOrderRefundedMetadata | null;
};

export type PolarOrderRefundedMetadata = {
	order_id?: string | null;
	refunded_amount?: number | null;
	currency?: string | null;
};

export type PolarOrderStatus = string;

export type PolarOrderSubscription = {
	metadata?: PolarMetadataOutputType | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the object. */
	id?: string | null;
	/** The amount of the subscription. */
	amount?: number | null;
	/** The currency of the subscription. */
	currency?: string | null;
	/** The interval at which the subscription recurs. */
	recurring_interval?: PolarRecurringInterval | null;
	/** Number of interval units of the subscription. If this is set to 1 the charge will happen every interval (e.g. every month), if set to 2 it will be every other month, and so on. */
	recurring_interval_count?: number | null;
	/** The status of the subscription. */
	status?: PolarSubscriptionStatus | null;
	/** The start timestamp of the current billing period. */
	current_period_start?: string | null;
	/** The end timestamp of the current billing period. */
	current_period_end?: string | null;
	/** The start timestamp of the current meter period, if the product has a meter cycle set. Metered credits are granted and overage is settled on this cadence. */
	current_meter_period_start?: string | null;
	/** The end timestamp of the current meter period, if the product has a meter cycle set. This is when credits next renew. */
	current_meter_period_end?: string | null;
	/** The start timestamp of the trial period, if any. */
	trial_start?: string | null;
	/** The end timestamp of the trial period, if any. */
	trial_end?: string | null;
	/** Whether the subscription will be canceled at the end of the current period. */
	cancel_at_period_end?: boolean | null;
	/** The timestamp when the subscription was canceled. The subscription might still be active if `cancel_at_period_end` is `true`. */
	canceled_at?: string | null;
	/** The timestamp when the subscription started. */
	started_at?: string | null;
	/** The timestamp when the subscription will end. */
	ends_at?: string | null;
	/** The timestamp when the subscription ended. */
	ended_at?: string | null;
	/** The timestamp when the subscription entered `past_due` status. */
	past_due_at?: string | null;
	/** Whether the subscription will be paused at the end of the current period. */
	pause_at_period_end?: boolean | null;
	/** The timestamp when the subscription was paused. */
	paused_at?: string | null;
	/** The timestamp when a paused subscription is scheduled to automatically resume, if set. */
	resumes_at?: string | null;
	/** The ID of the subscribed customer. */
	customer_id?: string | null;
	/** The ID of the subscribed product. */
	product_id?: string | null;
	/** The ID of the applied discount, if any. */
	discount_id?: string | null;
	checkout_id?: string | null;
	/** The number of seats for seat-based subscriptions. None for non-seat subscriptions. */
	seats?: number | null;
	/** The number of units for unit-based subscriptions. None for non-unit subscriptions. */
	units?: number | null;
	customer_cancellation_reason?: PolarCustomerCancellationReason | null;
	customer_cancellation_comment?: string | null;
};

/** An event created by Polar when an order is unvoided. */
export type PolarOrderUnvoidedEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarOrderUnvoidedMetadata | null;
};

export type PolarOrderUnvoidedMetadata = {
	order_id?: string | null;
	amount?: number | null;
	currency?: string | null;
};

/** An event created by Polar when an order is voided. */
export type PolarOrderVoidedEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarOrderVoidedMetadata | null;
};

export type PolarOrderVoidedMetadata = {
	order_id?: string | null;
	amount?: number | null;
	currency?: string | null;
};

export type PolarOrganization = {
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the object. */
	id?: string | null;
	/** Organization name shown in checkout, customer portal, emails etc. */
	name?: string | null;
	/** Unique organization slug in checkout, customer portal and credit card statements. */
	slug?: string | null;
	/** Avatar URL shown in checkout, customer portal, emails etc. */
	avatar_url?: string | null;
	/** Proration behavior applied when customer updates their subscription from the portal. */
	proration_behavior?: PolarSubscriptionProrationBehavior | null;
	/** Whether customers can update their subscriptions from the customer portal. */
	allow_customer_updates?: boolean | null;
	/** Public support email. */
	email?: string | null;
	/** Official website of the organization. */
	website?: string | null;
	/** Links to social profiles. */
	socials?: Array<PolarOrganizationSocialLink> | null;
	/** Current organization status */
	status?: PolarOrganizationStatus | null;
	/** When the business details were submitted for review. */
	details_submitted_at?: string | null;
	/** When Polar requested that the organization review and resubmit its onboarding information, if applicable. */
	onboarding_resubmission_requested_at?: string | null;
	/** Whether members must access this organization through its SSO connection. */
	sso_enforced?: boolean | null;
	/** Default presentment currency. Used as fallback in checkout and customer portal, if the customer's local currency is not available. */
	default_presentment_currency?: string | null;
	/** Default tax behavior applied on products. */
	default_tax_behavior?: PolarTaxBehaviorOption | null;
	/** Organization feature settings */
	feature_settings?: PolarOrganizationFeatureSettings | null;
	/** Settings related to subscriptions management */
	subscription_settings?: PolarOrganizationSubscriptionSettings | null;
	/** Settings related to customer emails */
	customer_email_settings?: PolarOrganizationCustomerEmailSettings | null;
	/** Settings related to the customer portal */
	customer_portal_settings?: PolarOrganizationCustomerPortalSettings | null;
	/** Settings related to disputes */
	dispute_settings?: PolarOrganizationDisputeSettings | null;
	/** Hosts allowed to embed this organization's checkout. An entry is a host and an optional port, without a scheme: HTTPS is always allowed, and HTTP too for local hosts — `localhost`, any `.localhost` or `.local` name, and loopback or private addresses. `*.example.com` matches any subdomain, but… */
	embed_hosts?: Array<string> | null;
	/** Two-letter country code (ISO 3166-1 alpha-2). */
	country?: string | null;
	/** ID of the transactions account. */
	account_id?: string | null;
	/** ID of the payout account. */
	payout_account_id?: string | null;
	/** Capabilities currently granted to the organization. */
	capabilities?: PolarOrganizationCapabilities | null;
};

/** File to be used as an organization avatar. */
export type PolarOrganizationAvatarFileRead = {
	/** The ID of the object. */
	id?: string | null;
	organization_id?: string | null;
	name?: string | null;
	path?: string | null;
	mime_type?: string | null;
	size?: number | null;
	storage_version?: string | null;
	checksum_etag?: string | null;
	checksum_sha256_base64?: string | null;
	checksum_sha256_hex?: string | null;
	last_modified_at?: string | null;
	version?: string | null;
	service?: string | null;
	is_uploaded?: boolean | null;
	created_at?: string | null;
	size_readable?: string | null;
	public_url?: string | null;
};

export type PolarOrganizationCapabilities = {
	/** Whether the organization can accept new checkout payments. */
	checkout_payments?: boolean | null;
	/** Whether the organization can process subscription renewals. */
	subscription_renewals?: boolean | null;
	/** Whether the organization can withdraw its balance. */
	payouts?: boolean | null;
	/** Whether the organization can issue refunds. */
	refunds?: boolean | null;
	/** Whether the organization can access the API. */
	api_access?: boolean | null;
	/** Whether the organization can access the dashboard. */
	dashboard_access?: boolean | null;
};

export type PolarOrganizationCustomerEmailSettings = {
	order_confirmation?: boolean | null;
	payment_method_expiration_reminder?: boolean | null;
	subscription_cancellation?: boolean | null;
	subscription_confirmation?: boolean | null;
	subscription_cycled?: boolean | null;
	subscription_cycled_after_trial?: boolean | null;
	subscription_past_due?: boolean | null;
	subscription_paused?: boolean | null;
	subscription_resumed?: boolean | null;
	subscription_renewal_reminder?: boolean | null;
	subscription_revoked?: boolean | null;
	subscription_trial_conversion_reminder?: boolean | null;
	subscription_uncanceled?: boolean | null;
	subscription_updated?: boolean | null;
};

export type PolarOrganizationCustomerPortalSettings = {
	usage?: PolarCustomerPortalUsageSettings | null;
	subscription?: PolarCustomerPortalSubscriptionSettings | null;
	customer?: PolarCustomerPortalCustomerSettings | null;
};

/** `auto_accept_below_amount` is in Polar's settlement currency (USD). */
export type PolarOrganizationDisputeSettings = {
	auto_accept_below_amount?: number | null;
};

export type PolarOrganizationFeatureSettings = {
	/** If this organization has issue funding enabled */
	issue_funding_enabled?: boolean | null;
	/** If this organization has Wallets enabled */
	wallets_enabled?: boolean | null;
	/** If this organization has the Member model enabled */
	member_model_enabled?: boolean | null;
	/** If this organization has checkout localization enabled */
	checkout_localization_enabled?: boolean | null;
	/** Ordered list of metric slugs shown on the dashboard overview. */
	overview_metrics?: Array<string> | null;
	/** If this organization has access to reset proration behavior. */
	reset_proration_behavior_enabled?: boolean | null;
	/** If this organization can create and finalize draft orders via the API (off-session charges against a saved payment method). */
	off_session_charges_enabled?: boolean | null;
	/** If this organization can set a separate meter cycle on recurring products (a meter interval independent of the billing interval). */
	meter_cycling_enabled?: boolean | null;
	/** Enables the slack shared channel benefit */
	slack_benefit_enabled?: boolean | null;
	/** If this organization has preview access to new features enabled */
	preview_access_enabled?: boolean | null;
	/** If this organization has the disputes dashboard enabled */
	disputes_enabled?: boolean | null;
	/** If this organization has single sign-on configuration enabled */
	sso_enabled?: boolean | null;
	/** If this organization can set a threshold below which Polar concedes disputes on its behalf. Requires `disputes_enabled`. */
	dispute_auto_accept_enabled?: boolean | null;
	/** If this organization has the split product navigation (Billing / Compass / Customers) enabled in the dashboard */
	compass_enabled?: boolean | null;
	/** If this organization can migrate its billing from another provider (e.g. Stripe) to Polar. */
	merchant_migration_enabled?: boolean | null;
};

export type PolarOrganizationSocialLink = {
	/** The social platform of the URL */
	platform?: PolarOrganizationSocialPlatforms | null;
	/** The URL to the organization profile */
	url?: string | null;
};

export type PolarOrganizationSocialPlatforms = string;

export type PolarOrganizationStatus = string;

export type PolarOrganizationSubscriptionSettings = {
	allow_multiple_subscriptions?: boolean | null;
	proration_behavior?: string | null;
	benefit_revocation_grace_period?: number | null;
	prevent_trial_abuse?: boolean | null;
	allow_customer_updates?: boolean | null;
};

export type PolarPagination = {
	total_count?: number | null;
	max_page?: number | null;
};

export type PolarPayment =
	| PolarCardPayment
	| PolarKrCardPayment
	| PolarGenericPayment;

export type PolarPaymentMethod =
	| PolarCustomerPaymentMethodCard
	| PolarCustomerPaymentMethodKrCard
	| PolarCustomerPaymentMethodGeneric;

export type PolarPaymentMethodCardMetadata = {
	brand?: string | null;
	last4?: string | null;
	exp_month?: number | null;
	exp_year?: number | null;
	wallet?: string | null;
};

export type PolarPaymentMethodKrCardMetadata = {
	brand?: string | null;
	last4?: string | null;
};

export type PolarPaymentProcessor = string;

export type PolarPaymentStatus = string;

export type PolarPaymentTrigger = string;

/** Pending update to be applied to a subscription at the beginning of the next period. */
export type PolarPendingSubscriptionUpdate = {
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the object. */
	id?: string | null;
	/** The date and time when the subscription update will be applied. */
	applies_at?: string | null;
	/** ID of the new product to apply to the subscription. If `null`, the product won't be changed. */
	product_id?: string | null;
	/** Number of seats to apply to the subscription. If `null`, the number of seats won't be changed. */
	seats?: number | null;
	/** Number of units to apply to the subscription. If `null`, the number of units won't be changed. */
	units?: number | null;
};

/** A product. */
export type PolarProduct = {
	/** The ID of the object. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The interval unit for the trial period. */
	trial_interval?: PolarTrialInterval | null;
	/** The number of interval units for the trial period. */
	trial_interval_count?: number | null;
	/** The name of the product. */
	name?: string | null;
	/** The description of the product. */
	description?: string | null;
	/** The visibility of the product. */
	visibility?: PolarProductVisibility | null;
	/** The recurring interval of the product. If `None`, the product is a one-time purchase. */
	recurring_interval?: PolarRecurringInterval | null;
	/** Number of interval units of the subscription. If this is set to 1 the charge will happen every interval (e.g. every month), if set to 2 it will be every other month, and so on. None for one-time products. */
	recurring_interval_count?: number | null;
	/** The meter cycle of the product, independent of the billing interval. If `None`, metered concerns follow the billing interval. */
	meter_interval?: PolarRecurringInterval | null;
	/** Number of meter interval units. None when no meter cycle is set. */
	meter_interval_count?: number | null;
	/** Whether the product is a subscription. */
	is_recurring?: boolean | null;
	/** Whether the product is archived and no longer available. */
	is_archived?: boolean | null;
	/** The ID of the organization owning the product. */
	organization_id?: string | null;
	metadata?: PolarMetadataOutputType | null;
	/** Whether the product can be permanently deleted. Products referenced by an order, subscription, trial or discount cannot be deleted. */
	is_deletable?: boolean | null;
	/** List of prices for this product. */
	prices?: Array<PolarLegacyRecurringProductPrice | PolarProductPrice> | null;
	/** List of benefits granted by the product. */
	benefits?: Array<PolarBenefit> | null;
	/** List of medias associated to the product. */
	medias?: Array<PolarProductMediaFileRead> | null;
	/** List of custom fields attached to the product. */
	attached_custom_fields?: Array<PolarAttachedCustomField> | null;
};

/** File to be used as a product media file. */
export type PolarProductMediaFileRead = {
	/** The ID of the object. */
	id?: string | null;
	organization_id?: string | null;
	name?: string | null;
	path?: string | null;
	mime_type?: string | null;
	size?: number | null;
	storage_version?: string | null;
	checksum_etag?: string | null;
	checksum_sha256_base64?: string | null;
	checksum_sha256_hex?: string | null;
	last_modified_at?: string | null;
	version?: string | null;
	service?: string | null;
	is_uploaded?: boolean | null;
	created_at?: string | null;
	size_readable?: string | null;
	public_url?: string | null;
};

export type PolarProductPrice =
	| PolarProductPriceFixed
	| PolarProductPriceCustom
	| PolarProductPriceSeatBased
	| PolarProductPriceUnitBased
	| PolarProductPriceMeteredUnit
	| PolarProductPriceMeteredTiers;

/** A pay-what-you-want price for a product. */
export type PolarProductPriceCustom = {
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the price. */
	id?: string | null;
	/** The source of the price . `catalog` is a predefined price, while `ad_hoc` is a price created dynamically on a Checkout session. */
	source?: PolarProductPriceSource | null;
	amount_type?: string | null;
	/** The currency in which the customer will be charged. */
	price_currency?: string | null;
	/** The tax behavior of the price. If null, it defaults to the organization's default tax behavior. */
	tax_behavior?: PolarTaxBehaviorOption | null;
	/** Whether the price is archived and no longer available. */
	is_archived?: boolean | null;
	/** The ID of the product owning the price. */
	product_id?: string | null;
	/** The minimum amount the customer can pay. If 0, the price is 'free or pay what you want'. */
	minimum_amount?: number | null;
	/** The maximum amount the customer can pay. */
	maximum_amount?: number | null;
	/** The initial amount shown to the customer. */
	preset_amount?: number | null;
};

/** A fixed price for a product. */
export type PolarProductPriceFixed = {
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the price. */
	id?: string | null;
	/** The source of the price . `catalog` is a predefined price, while `ad_hoc` is a price created dynamically on a Checkout session. */
	source?: PolarProductPriceSource | null;
	amount_type?: string | null;
	/** The currency in which the customer will be charged. */
	price_currency?: string | null;
	/** The tax behavior of the price. If null, it defaults to the organization's default tax behavior. */
	tax_behavior?: PolarTaxBehaviorOption | null;
	/** Whether the price is archived and no longer available. */
	is_archived?: boolean | null;
	/** The ID of the product owning the price. */
	product_id?: string | null;
	/** The price in cents. */
	price_amount?: number | null;
};

/** A meter associated to a metered price. */
export type PolarProductPriceMeter = {
	/** The ID of the object. */
	id?: string | null;
	/** The name of the meter. */
	name?: string | null;
	/** The unit of the meter. */
	unit?: PolarMeterUnit | null;
	/** The label for the custom unit. */
	custom_label?: string | null;
	/** The multiplier to convert from base unit to display scale. */
	custom_multiplier?: number | null;
};

/** A metered, usage-based, price for a product, billed from tiers. */
export type PolarProductPriceMeteredTiers = {
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the price. */
	id?: string | null;
	/** The source of the price . `catalog` is a predefined price, while `ad_hoc` is a price created dynamically on a Checkout session. */
	source?: PolarProductPriceSource | null;
	amount_type?: string | null;
	/** The currency in which the customer will be charged. */
	price_currency?: string | null;
	/** The tax behavior of the price. If null, it defaults to the organization's default tax behavior. */
	tax_behavior?: PolarTaxBehaviorOption | null;
	/** Whether the price is archived and no longer available. */
	is_archived?: boolean | null;
	/** The ID of the product owning the price. */
	product_id?: string | null;
	/** The maximum amount in cents that can be charged, regardless of the number of units consumed. */
	cap_amount?: number | null;
	/** The ID of the meter associated to the price. */
	meter_id?: string | null;
	/** The meter associated to the price. */
	meter?: PolarProductPriceMeter | null;
	/** The pricing tiers based on consumed units. */
	tiers?: PolarTiers | null;
};

/** A metered, usage-based, price for a product, with a fixed unit price. */
export type PolarProductPriceMeteredUnit = {
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the price. */
	id?: string | null;
	/** The source of the price . `catalog` is a predefined price, while `ad_hoc` is a price created dynamically on a Checkout session. */
	source?: PolarProductPriceSource | null;
	amount_type?: string | null;
	/** The currency in which the customer will be charged. */
	price_currency?: string | null;
	/** The tax behavior of the price. If null, it defaults to the organization's default tax behavior. */
	tax_behavior?: PolarTaxBehaviorOption | null;
	/** Whether the price is archived and no longer available. */
	is_archived?: boolean | null;
	/** The ID of the product owning the price. */
	product_id?: string | null;
	/** The maximum amount in cents that can be charged, regardless of the number of units consumed. */
	cap_amount?: number | null;
	/** The ID of the meter associated to the price. */
	meter_id?: string | null;
	/** The meter associated to the price. */
	meter?: PolarProductPriceMeter | null;
	/** The price per unit in cents. */
	unit_amount?: string | null;
};

/** A seat-based price for a product. */
export type PolarProductPriceSeatBased = {
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the price. */
	id?: string | null;
	/** The source of the price . `catalog` is a predefined price, while `ad_hoc` is a price created dynamically on a Checkout session. */
	source?: PolarProductPriceSource | null;
	amount_type?: string | null;
	/** The currency in which the customer will be charged. */
	price_currency?: string | null;
	/** The tax behavior of the price. If null, it defaults to the organization's default tax behavior. */
	tax_behavior?: PolarTaxBehaviorOption | null;
	/** Whether the price is archived and no longer available. */
	is_archived?: boolean | null;
	/** The ID of the product owning the price. */
	product_id?: string | null;
	/** Tiered pricing based on seat quantity */
	seat_tiers?: PolarProductPriceSeatTiersOutput | null;
};

/** A pricing tier for seat-based pricing. */
export type PolarProductPriceSeatTier = {
	/** Minimum number of seats (inclusive) */
	min_seats?: number | null;
	/** Maximum number of seats (inclusive). None for unlimited. */
	max_seats?: number | null;
	/** Price per seat in cents for this tier */
	price_per_seat?: number | null;
};

/** List of pricing tiers for seat-based pricing. The minimum and maximum seat limits are derived from the tiers: - minimum_seats = first tier's min_seats - maximum_seats = last tier's max_seats (None for unlimited) */
export type PolarProductPriceSeatTiersOutput = {
	/** How tiers are applied. 'volume' prices all seats at the matching tier's rate. 'graduated' prices each tier's range independently. */
	seat_tier_type?: PolarSeatTierType | null;
	/** List of pricing tiers */
	tiers?: Array<PolarProductPriceSeatTier> | null;
	/** Minimum number of seats required for purchase, derived from first tier. */
	minimum_seats?: number | null;
	/** Maximum number of seats allowed for purchase, derived from last tier. None for unlimited. */
	maximum_seats?: number | null;
};

export type PolarProductPriceSource = string;

/** A unit-based price for a product: the buyer picks a quantity of units, pays for it up-front. On subscriptions, quantity changes are prorated. */
export type PolarProductPriceUnitBased = {
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the price. */
	id?: string | null;
	/** The source of the price . `catalog` is a predefined price, while `ad_hoc` is a price created dynamically on a Checkout session. */
	source?: PolarProductPriceSource | null;
	amount_type?: string | null;
	/** The currency in which the customer will be charged. */
	price_currency?: string | null;
	/** The tax behavior of the price. If null, it defaults to the organization's default tax behavior. */
	tax_behavior?: PolarTaxBehaviorOption | null;
	/** Whether the price is archived and no longer available. */
	is_archived?: boolean | null;
	/** The ID of the product owning the price. */
	product_id?: string | null;
	/** Tiered pricing based on the purchased unit quantity. */
	tiers?: PolarTiers | null;
	/** The minimum purchasable quantity (inclusive). */
	minimum_units?: number | null;
	/** Per-locale unit nouns shown at checkout and on invoices. `null` defaults to "unit"/"units". */
	unit_label?: Record<string, Record<string, string>> | null;
	/** The maximum purchasable quantity, from the last tier's bound. `null` for unlimited. */
	maximum_units?: number | null;
};

export type PolarProductVisibility = string;

export type PolarPropertyAggregation = {
	func?: string | null;
	property?: string | null;
};

export type PolarRecurringInterval = string;

export type PolarRefund = {
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the object. */
	id?: string | null;
	metadata?: PolarMetadataOutputType | null;
	status?: PolarRefundStatus | null;
	reason?: PolarRefundReason | null;
	amount?: number | null;
	tax_amount?: number | null;
	currency?: string | null;
	organization_id?: string | null;
	order_id?: string | null;
	subscription_id?: string | null;
	customer_id?: string | null;
	revoke_benefits?: boolean | null;
	dispute?: PolarRefundDispute | null;
};

/** Dispute associated with a refund, in case Polar prevented a dispute by issuing a refund. */
export type PolarRefundDispute = {
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the object. */
	id?: string | null;
	/** Status of the dispute. `prevented` means Polar issued a refund before the dispute was escalated, avoiding any fees. */
	status?: PolarDisputeStatus | null;
	/** Whether the dispute has been resolved (won or lost). */
	resolved?: boolean | null;
	/** Whether the dispute is closed (prevented, won, or lost). */
	closed?: boolean | null;
	/** Amount in cents disputed. */
	amount?: number | null;
	/** Tax amount in cents disputed. */
	tax_amount?: number | null;
	/** Currency code of the dispute. */
	currency?: string | null;
	/** The reason for the dispute as reported by the card network (e.g. `fraudulent`, `product_not_received`). `None` until the processor reports it. */
	reason?: string | null;
	/** Deadline to submit evidence in response to the dispute. `None` when no response is required. */
	evidence_due_by?: string | null;
	/** Whether the evidence submission deadline has passed. */
	past_due?: boolean | null;
	/** The ID of the order associated with the dispute. */
	order_id?: string | null;
	/** The ID of the payment associated with the dispute. */
	payment_id?: string | null;
};

export type PolarRefundReason = string;

export type PolarRefundStatus = string;

export type PolarRotatedLicenseKey = {
	/** The ID of the object. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	organization_id?: string | null;
	customer_id?: string | null;
	customer?: PolarLicenseKeyCustomer | null;
	/** The ID of the seat member holding this key, if any. */
	member_id?: string | null;
	/** The seat member holding this key. Set for keys granted through a seat-based product; `null` for keys granted to the customer directly. */
	member?: PolarLicenseKeyMember | null;
	/** The benefit ID. */
	benefit_id?: string | null;
	key?: string | null;
	display_key?: string | null;
	status?: string | null;
	limit_activations?: number | null;
	usage?: number | null;
	limit_usage?: number | null;
	validations?: number | null;
	last_validated_at?: string | null;
	expires_at?: string | null;
};

export type PolarS3FileUploadMultipart = {
	id?: string | null;
	path?: string | null;
	parts?: Array<PolarS3FileUploadPart> | null;
};

export type PolarS3FileUploadPart = {
	number?: number | null;
	chunk_start?: number | null;
	chunk_end?: number | null;
	checksum_sha256_base64?: string | null;
	url?: string | null;
	expires_at?: string | null;
	headers?: Record<string, string> | null;
};

export type PolarSeatStatus = string;

export type PolarSeatTierType = string;

export type PolarSeatsList = {
	/** List of seats */
	seats?: Array<PolarCustomerSeat> | null;
	/** Number of available seats */
	available_seats?: number | null;
	/** Total number of seats for the subscription */
	total_seats?: number | null;
};

export type PolarSubscription = {
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the object. */
	id?: string | null;
	/** The amount of the subscription. */
	amount?: number | null;
	/** The currency of the subscription. */
	currency?: string | null;
	/** The interval at which the subscription recurs. */
	recurring_interval?: PolarRecurringInterval | null;
	/** Number of interval units of the subscription. If this is set to 1 the charge will happen every interval (e.g. every month), if set to 2 it will be every other month, and so on. */
	recurring_interval_count?: number | null;
	/** The status of the subscription. */
	status?: PolarSubscriptionStatus | null;
	/** The start timestamp of the current billing period. */
	current_period_start?: string | null;
	/** The end timestamp of the current billing period. */
	current_period_end?: string | null;
	/** The start timestamp of the current meter period, if the product has a meter cycle set. Metered credits are granted and overage is settled on this cadence. */
	current_meter_period_start?: string | null;
	/** The end timestamp of the current meter period, if the product has a meter cycle set. This is when credits next renew. */
	current_meter_period_end?: string | null;
	/** The start timestamp of the trial period, if any. */
	trial_start?: string | null;
	/** The end timestamp of the trial period, if any. */
	trial_end?: string | null;
	/** Whether the subscription will be canceled at the end of the current period. */
	cancel_at_period_end?: boolean | null;
	/** The timestamp when the subscription was canceled. The subscription might still be active if `cancel_at_period_end` is `true`. */
	canceled_at?: string | null;
	/** The timestamp when the subscription started. */
	started_at?: string | null;
	/** The timestamp when the subscription will end. */
	ends_at?: string | null;
	/** The timestamp when the subscription ended. */
	ended_at?: string | null;
	/** The timestamp when the subscription entered `past_due` status. */
	past_due_at?: string | null;
	/** Whether the subscription will be paused at the end of the current period. */
	pause_at_period_end?: boolean | null;
	/** The timestamp when the subscription was paused. */
	paused_at?: string | null;
	/** The timestamp when a paused subscription is scheduled to automatically resume, if set. */
	resumes_at?: string | null;
	/** The ID of the subscribed customer. */
	customer_id?: string | null;
	/** The ID of the subscribed product. */
	product_id?: string | null;
	/** The ID of the applied discount, if any. */
	discount_id?: string | null;
	checkout_id?: string | null;
	/** The number of seats for seat-based subscriptions. None for non-seat subscriptions. */
	seats?: number | null;
	/** The number of units for unit-based subscriptions. None for non-unit subscriptions. */
	units?: number | null;
	customer_cancellation_reason?: PolarCustomerCancellationReason | null;
	customer_cancellation_comment?: string | null;
	metadata?: PolarMetadataOutputType | null;
	/** Key-value object storing custom field values. */
	custom_field_data?: Record<string, (string | number | boolean) | null> | null;
	customer?: PolarSubscriptionCustomer | null;
	product?: PolarProduct | null;
	discount?:
		| (
				| PolarDiscountFixedOnceForeverDurationBase
				| PolarDiscountFixedRepeatDurationBase
				| PolarDiscountPercentageOnceForeverDurationBase
				| PolarDiscountPercentageRepeatDurationBase
		  )
		| null;
	/** List of enabled prices for the subscription. */
	prices?: Array<PolarLegacyRecurringProductPrice | PolarProductPrice> | null;
	/** List of meters associated with the subscription. */
	meters?: Array<PolarSubscriptionMeter> | null;
	/** Pending subscription update that will be applied at the beginning of the next period. If `null`, there is no pending update. */
	pending_update?: PolarPendingSubscriptionUpdate | null;
};

/** An event created by Polar when a subscription billing period is updated. */
export type PolarSubscriptionBillingPeriodUpdatedEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarSubscriptionBillingPeriodUpdatedMetadata | null;
};

export type PolarSubscriptionBillingPeriodUpdatedMetadata = {
	subscription_id?: string | null;
	old_period_end?: string | null;
	new_period_end?: string | null;
};

/** An event created by Polar when a subscription is canceled. */
export type PolarSubscriptionCanceledEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarSubscriptionCanceledMetadata | null;
};

export type PolarSubscriptionCanceledMetadata = {
	subscription_id?: string | null;
	product_id?: string | null;
	amount?: number | null;
	currency?: string | null;
	recurring_interval?: string | null;
	recurring_interval_count?: number | null;
	customer_cancellation_reason?: string | null;
	customer_cancellation_comment?: string | null;
	canceled_at?: string | null;
	ends_at?: string | null;
	cancel_at_period_end?: boolean | null;
};

/** An event created by Polar when a subscription is created. */
export type PolarSubscriptionCreatedEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarSubscriptionCreatedMetadata | null;
};

export type PolarSubscriptionCreatedMetadata = {
	subscription_id?: string | null;
	product_id?: string | null;
	amount?: number | null;
	currency?: string | null;
	recurring_interval?: string | null;
	recurring_interval_count?: number | null;
	started_at?: string | null;
};

export type PolarSubscriptionCustomer = {
	/** The ID of the customer. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	metadata?: PolarMetadataOutputType | null;
	/** The ID of the customer in your system. This must be unique within the organization. Once set, it can't be updated. */
	external_id?: string | null;
	/** The email address of the customer. This must be unique within the organization. */
	email?: string | null;
	/** Whether the customer email address is verified. The address is automatically verified when the customer accesses the customer portal using their email address. */
	email_verified?: boolean | null;
	/** The type of customer: 'individual' for single users, 'team' for customers with multiple members. */
	type?: PolarCustomerType | null;
	/** The name of the customer. */
	name?: string | null;
	/** The name that should appear on the customer's invoices. Falls back to the customer name when not explicitly set. */
	billing_name?: string | null;
	billing_address?: PolarAddress | null;
	tax_id?: Array<PolarJsonValue> | null;
	locale?: string | null;
	/** The ID of the organization owning the customer. */
	organization_id?: string | null;
	/** The ID of the customer's default payment method, if any. Use the payment methods endpoint to retrieve its details. */
	default_payment_method_id?: string | null;
	/** Timestamp for when the customer was soft deleted. */
	deleted_at?: string | null;
	/** Timestamp of the first event ingested for this customer. Can predate `created_at`, and is null if no event was ever ingested. */
	first_user_event_at?: string | null;
	avatar_url?: string | null;
};

/** An event created by Polar when a subscription is cycled. */
export type PolarSubscriptionCycledEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarSubscriptionCycledMetadata | null;
};

export type PolarSubscriptionCycledMetadata = {
	subscription_id?: string | null;
	product_id?: string | null;
	amount?: number | null;
	currency?: string | null;
	recurring_interval?: string | null;
	recurring_interval_count?: number | null;
};

/** Current consumption and spending for a subscription meter. */
export type PolarSubscriptionMeter = {
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the object. */
	id?: string | null;
	/** The number of consumed units so far in this billing period. */
	consumed_units?: number | null;
	/** The number of credited units so far in this billing period. */
	credited_units?: number | null;
	/** The amount due in cents so far in this billing period. */
	amount?: number | null;
	/** The ID of the meter. */
	meter_id?: string | null;
	/** The meter associated with this subscription. */
	meter?: PolarMeter | null;
};

/** An event created by Polar when a subscription is migrated to Polar. */
export type PolarSubscriptionMigratedEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarSubscriptionMigratedMetadata | null;
};

export type PolarSubscriptionMigratedMetadata = {
	subscription_id?: string | null;
	provider?: string | null;
	provider_subscription_id?: string | null;
	product_id?: string | null;
};

/** An event created by Polar when a subscription becomes past due. */
export type PolarSubscriptionPastDueEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarSubscriptionPastDueMetadata | null;
};

export type PolarSubscriptionPastDueMetadata = {
	subscription_id?: string | null;
	product_id?: string | null;
	past_due_at?: string | null;
	amount?: number | null;
	currency?: string | null;
	recurring_interval?: string | null;
	recurring_interval_count?: number | null;
};

/** An event created by Polar when a subscription is paused. */
export type PolarSubscriptionPausedEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarSubscriptionPausedMetadata | null;
};

export type PolarSubscriptionPausedMetadata = {
	subscription_id?: string | null;
	product_id?: string | null;
	amount?: number | null;
	currency?: string | null;
	recurring_interval?: string | null;
	recurring_interval_count?: number | null;
	paused_at?: string | null;
	resumes_at?: string | null;
};

/** An event created by Polar when a subscription changes the product. */
export type PolarSubscriptionProductUpdatedEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarSubscriptionProductUpdatedMetadata | null;
};

export type PolarSubscriptionProductUpdatedMetadata = {
	subscription_id?: string | null;
	old_product_id?: string | null;
	new_product_id?: string | null;
};

export type PolarSubscriptionProrationBehavior = string;

/** An event created by Polar when a past due subscription is recovered. */
export type PolarSubscriptionReactivatedEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarSubscriptionReactivatedMetadata | null;
};

export type PolarSubscriptionReactivatedMetadata = {
	subscription_id?: string | null;
	product_id?: string | null;
	amount?: number | null;
	currency?: string | null;
	recurring_interval?: string | null;
	recurring_interval_count?: number | null;
};

/** An event created by Polar when a canceled subscription is reinstated. */
export type PolarSubscriptionReinstatedEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarSubscriptionReinstatedMetadata | null;
};

export type PolarSubscriptionReinstatedMetadata = {
	subscription_id?: string | null;
	product_id?: string | null;
	amount?: number | null;
	currency?: string | null;
	recurring_interval?: string | null;
	recurring_interval_count?: number | null;
};

/** An event created by Polar when a paused subscription is resumed. */
export type PolarSubscriptionResumedEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarSubscriptionResumedMetadata | null;
};

export type PolarSubscriptionResumedMetadata = {
	subscription_id?: string | null;
	product_id?: string | null;
	amount?: number | null;
	currency?: string | null;
	recurring_interval?: string | null;
	recurring_interval_count?: number | null;
};

/** An event created by Polar when a subscription is revoked from a customer. */
export type PolarSubscriptionRevokedEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarSubscriptionRevokedMetadata | null;
};

export type PolarSubscriptionRevokedMetadata = {
	subscription_id?: string | null;
	product_id?: string | null;
	amount?: number | null;
	currency?: string | null;
	recurring_interval?: string | null;
	recurring_interval_count?: number | null;
};

/** An event created by Polar when a the seats on a subscription is changed. */
export type PolarSubscriptionSeatsUpdatedEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarSubscriptionSeatsUpdatedMetadata | null;
};

export type PolarSubscriptionSeatsUpdatedMetadata = {
	subscription_id?: string | null;
	old_seats?: number | null;
	new_seats?: number | null;
	proration_behavior?: string | null;
};

export type PolarSubscriptionStatus = string;

/** An event created by Polar when a subscription cancellation is reversed. */
export type PolarSubscriptionUncanceledEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarSubscriptionUncanceledMetadata | null;
};

export type PolarSubscriptionUncanceledMetadata = {
	subscription_id?: string | null;
	product_id?: string | null;
	amount?: number | null;
	currency?: string | null;
	recurring_interval?: string | null;
	recurring_interval_count?: number | null;
};

/** An event created by Polar when the units on a subscription are changed. */
export type PolarSubscriptionUnitsUpdatedEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarSubscriptionUnitsUpdatedMetadata | null;
};

export type PolarSubscriptionUnitsUpdatedMetadata = {
	subscription_id?: string | null;
	old_units?: number | null;
	new_units?: number | null;
	proration_behavior?: string | null;
};

/** An event created by Polar when a pending subscription update is cleared without being applied. */
export type PolarSubscriptionUpdateClearedEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarSubscriptionUpdateClearedMetadata | null;
};

export type PolarSubscriptionUpdateClearedMetadata = {
	subscription_id?: string | null;
};

/** An event created by Polar when a subscription is updated. */
export type PolarSubscriptionUpdatedEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	/** The name of the event. */
	name?: string | null;
	metadata?: PolarSubscriptionUpdatedMetadata | null;
};

export type PolarSubscriptionUpdatedMetadata = {
	product_id?: string | null;
	proration_behavior?: PolarSubscriptionProrationBehavior | null;
	discount_id?: string | null;
	trial_end?: string | null;
	seats?: number | null;
	units?: number | null;
	billing_period_end?: string | null;
	subscription_id?: string | null;
};

/** File attached to a support case (private; fetched via presigned URL). */
export type PolarSupportCaseAttachmentFileRead = {
	/** The ID of the object. */
	id?: string | null;
	organization_id?: string | null;
	name?: string | null;
	path?: string | null;
	mime_type?: string | null;
	size?: number | null;
	storage_version?: string | null;
	checksum_etag?: string | null;
	checksum_sha256_base64?: string | null;
	checksum_sha256_hex?: string | null;
	last_modified_at?: string | null;
	version?: string | null;
	service?: string | null;
	is_uploaded?: boolean | null;
	created_at?: string | null;
	size_readable?: string | null;
};

export type PolarSystemEvent =
	| PolarMeterCreditEvent
	| PolarMeterResetEvent
	| PolarBenefitGrantedEvent
	| PolarBenefitCycledEvent
	| PolarBenefitUpdatedEvent
	| PolarBenefitRevokedEvent
	| PolarSubscriptionCreatedEvent
	| PolarSubscriptionUpdatedEvent
	| PolarSubscriptionCycledEvent
	| PolarSubscriptionCanceledEvent
	| PolarSubscriptionRevokedEvent
	| PolarSubscriptionPastDueEvent
	| PolarSubscriptionReactivatedEvent
	| PolarSubscriptionReinstatedEvent
	| PolarSubscriptionPausedEvent
	| PolarSubscriptionResumedEvent
	| PolarSubscriptionMigratedEvent
	| PolarSubscriptionUncanceledEvent
	| PolarSubscriptionProductUpdatedEvent
	| PolarSubscriptionSeatsUpdatedEvent
	| PolarSubscriptionUnitsUpdatedEvent
	| PolarSubscriptionBillingPeriodUpdatedEvent
	| PolarSubscriptionUpdateClearedEvent
	| PolarOrderPaidEvent
	| PolarOrderRefundedEvent
	| PolarOrderVoidedEvent
	| PolarOrderUnvoidedEvent
	| PolarCheckoutCreatedEvent
	| PolarCustomerCreatedEvent
	| PolarCustomerUpdatedEvent
	| PolarCustomerDeletedEvent
	| PolarBalanceOrderEvent
	| PolarBalanceCreditOrderEvent
	| PolarBalanceRefundEvent
	| PolarBalanceRefundReversalEvent
	| PolarBalanceDisputeEvent
	| PolarBalanceDisputeReversalEvent;

export type PolarTaxBehavior = string;

export type PolarTaxBehaviorOption = string;

/** A per-unit rate up to and including `bound`. Each tier starts where the previous one ended. The first starts at zero. `bound` is None on the last tier if it's unbounded. Rates are in cents and may be fractional. Rates carry no precision bound: this schema reads stored rows, and a bound tightened… */
export type PolarTier = {
	bound?: number | null;
	unit_amount?: string | null;
};

export type PolarTierType = string;

/** The structure of the shared tiers JSONB column, used by every tiered price type. Purchasable quantity bounds live in the `minimum_units` and `maximum_units` columns, not here. */
export type PolarTiers = {
	type?: PolarTierType | null;
	tiers?: Array<PolarTier> | null;
};

export type PolarTrialInterval = string;

export type PolarUniqueAggregation = {
	func?: string | null;
	property?: string | null;
};

/** An event you created through the ingestion API. */
export type PolarUserEvent = {
	/** The ID of the object. */
	id?: string | null;
	/** The timestamp of the event. */
	timestamp?: string | null;
	/** The ID of the organization owning the event. */
	organization_id?: string | null;
	/** ID of the customer in your Polar organization associated with the event. */
	customer_id?: string | null;
	/** The customer associated with the event. */
	customer?: PolarCustomer | null;
	/** ID of the customer in your system associated with the event. */
	external_customer_id?: string | null;
	/** ID of the member within the customer's organization who performed the action inside B2B. */
	member_id?: string | null;
	/** ID of the member in your system within the customer's organization who performed the action inside B2B. */
	external_member_id?: string | null;
	/** Number of direct child events linked to this event. */
	child_count?: number | null;
	/** The ID of the parent event. */
	parent_id?: string | null;
	/** Human readable label of the event type. */
	label?: string | null;
	/** The name of the event. */
	name?: string | null;
	/** The source of the event. `system` events are created by Polar. `user` events are the one you create through Polar's ingestion API. */
	source?: string | null;
	metadata?: PolarEventMetadataOutput | null;
};

export type PolarValidatedLicenseKey = {
	/** The ID of the object. */
	id?: string | null;
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	organization_id?: string | null;
	customer_id?: string | null;
	customer?: PolarLicenseKeyCustomer | null;
	/** The ID of the seat member holding this key, if any. */
	member_id?: string | null;
	/** The seat member holding this key. Set for keys granted through a seat-based product; `null` for keys granted to the customer directly. */
	member?: PolarLicenseKeyMember | null;
	/** The benefit ID. */
	benefit_id?: string | null;
	display_key?: string | null;
	status?: string | null;
	limit_activations?: number | null;
	usage?: number | null;
	limit_usage?: number | null;
	validations?: number | null;
	last_validated_at?: string | null;
	expires_at?: string | null;
	activation?: PolarLicenseKeyActivationBase | null;
};

/** A webhook delivery for a webhook event. */
export type PolarWebhookDelivery = {
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the object. */
	id?: string | null;
	/** Whether the delivery was successful. */
	succeeded?: boolean | null;
	/** The HTTP code returned by the URL. `null` if the endpoint was unreachable. */
	http_code?: number | null;
	/** The response body returned by the URL, or the error message if the endpoint was unreachable. */
	response?: string | null;
	/** The webhook event sent by this delivery. */
	webhook_event?: PolarWebhookEvent | null;
};

/** A webhook endpoint. */
export type PolarWebhookEndpoint = {
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the object. */
	id?: string | null;
	/** The URL where the webhook events will be sent. */
	url?: string | null;
	/** An optional name for the webhook endpoint to help organize and identify it. */
	name?: string | null;
	/** The API version that'll be used in event payloads. */
	api_version?: string | null;
	/** The format of the webhook payload. */
	format?: PolarWebhookFormat | null;
	/** The organization ID associated with the webhook endpoint. */
	organization_id?: string | null;
	/** The events that will trigger the webhook. */
	events?: Array<PolarWebhookEventType> | null;
	/** Whether the webhook endpoint is enabled and will receive events. */
	enabled?: boolean | null;
	/** Whether Polar signs deliveries to this endpoint with Standard Webhooks. False means Polar's original HMAC over the UTF-8 bytes of the full secret. */
	uses_standard_webhook_signature?: boolean | null;
};

/** A webhook event. An event represent something that happened in the system that should be sent to the webhook endpoint. It can be delivered multiple times until it's marked as succeeded, each one creating a new delivery. */
export type PolarWebhookEvent = {
	/** Creation timestamp of the object. */
	created_at?: string | null;
	/** Last modification timestamp of the object. */
	modified_at?: string | null;
	/** The ID of the object. */
	id?: string | null;
	/** Last HTTP code returned by the URL. `null` if no delviery has been attempted or if the endpoint was unreachable. */
	last_http_code?: number | null;
	/** Whether this event was successfully delivered. `null` if no delivery has been attempted. */
	succeeded?: boolean | null;
	/** Whether this event was skipped because the webhook endpoint was disabled. */
	skipped?: boolean | null;
	/** The API version used in the payload of this event. */
	api_version?: string | null;
	/** The payload of the webhook event. */
	payload?: string | null;
	/** The type of the webhook event. */
	type?: PolarWebhookEventType | null;
	/** Whether this event is archived. Archived events can't be redelivered, and the payload is not accessible anymore. */
	is_archived?: boolean | null;
};

export type PolarWebhookEventType = string;

export type PolarWebhookFormat = string;

export type PolarOperationInputs = {
	'benefitGrants.list': {
		/** Filter by organization ID. */
		organization_id?: (string | Array<string>) | null;
		/** Filter by customer ID. */
		customer_id?: (string | Array<string>) | null;
		/** Filter by customer external ID. */
		external_customer_id?: (string | Array<string>) | null;
		/** Filter by granted status. If `true`, only granted benefits will be returned. If `false`, only revoked benefits will be returned. */
		is_granted?: boolean | null;
		/** Page number, defaults to 1. */
		page?: number;
		/** Size of a page, defaults to 10. Maximum is 100. */
		limit?: number;
		/** Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order. */
		sorting?: Array<PolarBenefitGrantSortPropertyInput> | null;
	};
	'benefits.create': {
		/** Key-value object allowing you to store additional information. The key must be a string with a maximum length of **40 characters**. The value must be either: * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean You can store up to **50… */
		metadata?: Record<string, string | number | boolean>;
		type:
			| 'custom'
			| 'discord'
			| 'github_repository'
			| 'downloadables'
			| 'license_keys'
			| 'meter_credit'
			| 'feature_flag'
			| 'slack_shared_channel';
		/** The description of the benefit. Will be displayed on products having this benefit. */
		description: string;
		/** The ID of the organization owning the benefit. **Required unless you use an organization token.** */
		organization_id?: string | null;
		/** The visibility of the benefit in the customer portal. */
		visibility?: PolarBenefitVisibilityInput | null;
		properties:
			| PolarBenefitCustomCreatePropertiesInput
			| PolarBenefitDiscordCreatePropertiesInput
			| PolarBenefitGitHubRepositoryCreatePropertiesInput
			| PolarBenefitDownloadablesCreatePropertiesInput
			| PolarBenefitLicenseKeysCreatePropertiesInput
			| PolarBenefitMeterCreditCreatePropertiesInput
			| PolarBenefitFeatureFlagCreatePropertiesInput
			| PolarBenefitSlackSharedChannelCreatePropertiesInput;
	};
	'benefits.delete': {
		/** The benefit ID. */
		id: string;
	};
	'benefits.get': {
		/** The benefit ID. */
		id: string;
	};
	'benefits.list': {
		/** Filter by organization ID. */
		organization_id?: (string | Array<string>) | null;
		/** Filter by benefit type. */
		type?: (PolarBenefitTypeInput | Array<PolarBenefitTypeInput>) | null;
		/** Filter by benefit IDs. */
		id?: (string | Array<string>) | null;
		/** Exclude benefits with these IDs. */
		exclude_id?: (string | Array<string>) | null;
		/** Filter by description. */
		query?: string | null;
		/** Page number, defaults to 1. */
		page?: number;
		/** Size of a page, defaults to 10. Maximum is 100. */
		limit?: number;
		/** Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order. */
		sorting?: Array<PolarBenefitSortPropertyInput> | null;
		/** Filter by metadata key-value pairs. It uses the `deepObject` style, e.g. `?metadata[key]=value`. */
		metadata?: PolarMetadataQueryInput;
	};
	'benefits.listFiles': {
		/** The benefit ID. */
		id: string;
		/** Page number, defaults to 1. */
		page?: number;
		/** Size of a page, defaults to 10. Maximum is 100. */
		limit?: number;
	};
	'benefits.listGrants': {
		/** The benefit ID. */
		id: string;
		/** Filter by granted status. If `true`, only granted benefits will be returned. If `false`, only revoked benefits will be returned. */
		is_granted?: boolean | null;
		/** Filter by customer. */
		customer_id?: (string | Array<string>) | null;
		/** Filter by member. */
		member_id?: (string | Array<string>) | null;
		/** Page number, defaults to 1. */
		page?: number;
		/** Size of a page, defaults to 10. Maximum is 100. */
		limit?: number;
	};
	'benefits.update': {
		/** The benefit ID. */
		id: string;
		/** Key-value object allowing you to store additional information. The key must be a string with a maximum length of **40 characters**. The value must be either: * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean You can store up to **50… */
		metadata?: Record<string, string | number | boolean>;
		/** The description of the benefit. Will be displayed on products having this benefit. */
		description?: string | null;
		/** The visibility of the benefit in the customer portal. */
		visibility?: PolarBenefitVisibilityInput | null;
		type:
			| 'custom'
			| 'discord'
			| 'github_repository'
			| 'downloadables'
			| 'license_keys'
			| 'meter_credit'
			| 'feature_flag'
			| 'slack_shared_channel';
		properties?:
			| (
					| PolarBenefitCustomPropertiesInput
					| PolarBenefitDiscordCreatePropertiesInput
					| null
					| PolarBenefitGitHubRepositoryCreatePropertiesInput
					| null
					| PolarBenefitDownloadablesCreatePropertiesInput
					| null
					| PolarBenefitLicenseKeysCreatePropertiesInput
					| null
					| PolarBenefitMeterCreditCreatePropertiesInput
					| null
					| PolarBenefitFeatureFlagPropertiesInput
					| null
					| PolarBenefitSlackSharedChannelCreatePropertiesInput
					| null
			  )
			| null;
	};
	'checkoutLinks.create': {
		/** Key-value object allowing you to store additional information. The key must be a string with a maximum length of **40 characters**. The value must be either: * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean You can store up to **50… */
		metadata?: Record<string, string | number | boolean>;
		/** The interval unit for the trial period. */
		trial_interval?: PolarTrialIntervalInput | null;
		/** The number of interval units for the trial period. */
		trial_interval_count?: number | null;
		/** Payment processor to use. Currently only Stripe is supported. */
		payment_processor: 'stripe';
		/** Optional label to distinguish links internally */
		label?: string | null;
		/** Whether to allow the customer to apply discount codes. If you apply a discount through `discount_id`, it'll still be applied, but the customer won't be able to change it. */
		allow_discount_codes?: boolean;
		/** Whether to require the customer to fill their full billing address, instead of just the country. Customers in the US will always be required to fill their full address, regardless of this setting. */
		require_billing_address?: boolean;
		/** ID of the discount to apply to the checkout. If the discount is not applicable anymore when opening the checkout link, it'll be ignored. */
		discount_id?: string | null;
		/** Preconfigured number of seats for seat-based pricing. When set, checkout sessions created from this link are locked to this number of seats and the customer won't be able to change it. All products on the link must use seat-based pricing and allow this number of seats. If the products no longer… */
		seats?: number | null;
		/** Preconfigured number of units for unit-based pricing. When set, checkout sessions created from this link are locked to this number of units and the customer won't be able to change it. All products on the link must use unit-based pricing and allow this number of units. If the products no longer… */
		units?: number | null;
		/** URL where the customer will be redirected after a successful payment.You can add the `checkout_id={CHECKOUT_ID}` query parameter to retrieve the checkout session id. */
		success_url?: string | null;
		/** When set, a back button will be shown in the checkout to return to this URL. */
		return_url?: string | null;
		product_price_id?: string;
		product_id?: string;
		/** List of products that will be available to select at checkout. */
		products?: Array<string>;
	};
	'checkoutLinks.delete': {
		/** The checkout link ID. */
		id: string;
	};
	'checkoutLinks.get': {
		/** The checkout link ID. */
		id: string;
	};
	'checkoutLinks.list': {
		/** Filter by organization ID. */
		organization_id?: (string | Array<string>) | null;
		/** Filter by product ID. */
		product_id?: (string | Array<string>) | null;
		/** Page number, defaults to 1. */
		page?: number;
		/** Size of a page, defaults to 10. Maximum is 100. */
		limit?: number;
		/** Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order. */
		sorting?: Array<PolarCheckoutLinkSortPropertyInput> | null;
	};
	'checkoutLinks.update': {
		/** The checkout link ID. */
		id: string;
		/** The interval unit for the trial period. */
		trial_interval?: PolarTrialIntervalInput | null;
		/** The number of interval units for the trial period. */
		trial_interval_count?: number | null;
		/** Key-value object allowing you to store additional information. The key must be a string with a maximum length of **40 characters**. The value must be either: * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean You can store up to **50… */
		metadata?: Record<string, string | number | boolean>;
		/** List of products that will be available to select at checkout. */
		products?: Array<string> | null;
		label?: string | null;
		/** Whether to allow the customer to apply discount codes. If you apply a discount through `discount_id`, it'll still be applied, but the customer won't be able to change it. */
		allow_discount_codes?: boolean | null;
		/** Whether to require the customer to fill their full billing address, instead of just the country. Customers in the US will always be required to fill their full address, regardless of this setting. */
		require_billing_address?: boolean | null;
		/** ID of the discount to apply to the checkout. If the discount is not applicable anymore when opening the checkout link, it'll be ignored. */
		discount_id?: string | null;
		/** Preconfigured number of seats for seat-based pricing. When set, checkout sessions created from this link are locked to this number of seats and the customer won't be able to change it. All products on the link must use seat-based pricing and allow this number of seats. If the products no longer… */
		seats?: number | null;
		/** Preconfigured number of units for unit-based pricing. When set, checkout sessions created from this link are locked to this number of units and the customer won't be able to change it. All products on the link must use unit-based pricing and allow this number of units. If the products no longer… */
		units?: number | null;
		/** URL where the customer will be redirected after a successful payment.You can add the `checkout_id={CHECKOUT_ID}` query parameter to retrieve the checkout session id. */
		success_url?: string | null;
		/** When set, a back button will be shown in the checkout to return to this URL. */
		return_url?: string | null;
	};
	'checkouts.create': {
		/** The interval unit for the trial period. */
		trial_interval?: PolarTrialIntervalInput | null;
		/** The number of interval units for the trial period. */
		trial_interval_count?: number | null;
		/** Key-value object allowing you to store additional information. The key must be a string with a maximum length of **40 characters**. The value must be either: * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean You can store up to **50… */
		metadata?: Record<string, string | number | boolean>;
		/** Key-value object storing custom field values. */
		custom_field_data?: Record<string, (string | number | boolean) | null>;
		/** ID of the discount to apply to the checkout. */
		discount_id?: string | null;
		/** Whether to allow the customer to apply discount codes. If you apply a discount through `discount_id`, it'll still be applied, but the customer won't be able to change it. */
		allow_discount_codes?: boolean;
		/** Whether to require the customer to fill their full billing address, instead of just the country. Customers in the US will always be required to fill their full address, regardless of this setting. If you preset the billing address, this setting will be automatically set to `true`. */
		require_billing_address?: boolean;
		amount?: number | null;
		/** Predefined number of seats (works with seat-based pricing only) */
		seats?: number | null;
		/** Minimum number of seats (works with seat-based pricing only) */
		min_seats?: number | null;
		/** Maximum number of seats (works with seat-based pricing only) */
		max_seats?: number | null;
		/** Predefined number of units (works with unit-based pricing only) */
		units?: number | null;
		/** Minimum number of units (works with unit-based pricing only) */
		min_units?: number | null;
		/** Maximum number of units (works with unit-based pricing only) */
		max_units?: number | null;
		/** Whether to enable the trial period for the checkout session. If `false`, the trial period will be disabled, even if the selected product has a trial configured. */
		allow_trial?: boolean;
		/** ID of an existing customer in the organization. The customer data will be pre-filled in the checkout form. The resulting order will be linked to this customer. */
		customer_id?: string | null;
		/** Whether the customer is a business or an individual. If `true`, the customer will be required to fill their full billing address and billing name. */
		is_business_customer?: boolean;
		/** ID of the customer in your system. If a matching customer exists on Polar, the resulting order will be linked to this customer. Otherwise, a new customer will be created with this external ID set. */
		external_customer_id?: string | null;
		customer_name?: string | null;
		customer_email?: string | null;
		customer_ip_address?: string | null;
		customer_billing_name?: string | null;
		customer_billing_address?: PolarAddressInputInput | null;
		customer_tax_id?: string | null;
		/** Key-value object allowing you to store additional information that'll be copied to the created customer. The key must be a string with a maximum length of **40 characters**. The value must be either: * A string with a maximum length of **500 characters** * An integer * A floating-point number *… */
		customer_metadata?: Record<string, string | number | boolean>;
		/** ID of a subscription to upgrade. It must be on a free pricing. If checkout is successful, metadata set on this checkout will be copied to the subscription, and existing keys will be overwritten. */
		subscription_id?: string | null;
		/** URL where the customer will be redirected after a successful payment.You can add the `checkout_id={CHECKOUT_ID}` query parameter to retrieve the checkout session id. */
		success_url?: string | null;
		/** When set, a back button will be shown in the checkout to return to this URL. */
		return_url?: string | null;
		/** If you plan to embed the checkout session, set this to the Origin of the embedding page. It'll allow the Polar iframe to communicate with the parent page. */
		embed_origin?: string | null;
		locale?: string | null;
		currency?: PolarPresentmentCurrencyInput | null;
		/** List of product IDs available to select at that checkout. The first one will be selected by default. */
		products: Array<string>;
		/** Optional mapping of product IDs to a list of ad-hoc prices to create for that product. If not set, catalog prices of the product will be used. */
		prices?: Record<
			string,
			Array<
				| PolarProductPriceFixedCreateInput
				| PolarProductPriceCustomCreateInput
				| PolarProductPriceSeatBasedCreateInput
				| PolarProductPriceUnitBasedCreateInput
				| PolarProductPriceMeteredUnitCreateInput
				| PolarProductPriceMeteredTiersCreateInput
			>
		> | null;
	};
	'checkouts.get': {
		/** The checkout session ID. */
		id: string;
	};
	'checkouts.list': {
		/** Filter by organization ID. */
		organization_id?: (string | Array<string>) | null;
		/** Filter by product ID. */
		product_id?: (string | Array<string>) | null;
		/** Filter by customer ID. */
		customer_id?: (string | Array<string>) | null;
		/** Filter by customer external ID. */
		external_customer_id?: (string | Array<string>) | null;
		/** Filter by checkout session status. */
		status?:
			| (PolarCheckoutStatusInput | Array<PolarCheckoutStatusInput>)
			| null;
		/** Filter by customer email. */
		query?: string | null;
		/** Page number, defaults to 1. */
		page?: number;
		/** Size of a page, defaults to 10. Maximum is 100. */
		limit?: number;
		/** Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order. */
		sorting?: Array<PolarCheckoutSortPropertyInput> | null;
	};
	'checkouts.update': {
		/** The checkout session ID. */
		id: string;
		/** Key-value object storing custom field values. */
		custom_field_data?: Record<string, (string | number | boolean) | null>;
		/** ID of the product to checkout. Must be present in the checkout's product list. */
		product_id?: string | null;
		amount?: number | null;
		/** Number of seats for seat-based pricing. */
		seats?: number | null;
		/** Number of units for unit-based pricing. */
		units?: number | null;
		is_business_customer?: boolean | null;
		customer_name?: string | null;
		customer_email?: string | null;
		customer_billing_name?: string | null;
		customer_billing_address?: PolarAddressInputInput | null;
		customer_tax_id?: string | null;
		locale?: string | null;
		/** The interval unit for the trial period. */
		trial_interval?: PolarTrialIntervalInput | null;
		/** The number of interval units for the trial period. */
		trial_interval_count?: number | null;
		/** Key-value object allowing you to store additional information. The key must be a string with a maximum length of **40 characters**. The value must be either: * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean You can store up to **50… */
		metadata?: Record<string, string | number | boolean>;
		currency?: PolarPresentmentCurrencyInput | null;
		/** ID of the discount to apply to the checkout. */
		discount_id?: string | null;
		/** Whether to allow the customer to apply discount codes. If you apply a discount through `discount_id`, it'll still be applied, but the customer won't be able to change it. */
		allow_discount_codes?: boolean | null;
		/** Whether to require the customer to fill their full billing address, instead of just the country. Customers in the US will always be required to fill their full address, regardless of this setting. If you preset the billing address, this setting will be automatically set to `true`. */
		require_billing_address?: boolean | null;
		/** Whether to enable the trial period for the checkout session. If `false`, the trial period will be disabled, even if the selected product has a trial configured. */
		allow_trial?: boolean | null;
		customer_ip_address?: string | null;
		/** Key-value object allowing you to store additional information that'll be copied to the created customer. The key must be a string with a maximum length of **40 characters**. The value must be either: * A string with a maximum length of **500 characters** * An integer * A floating-point number *… */
		customer_metadata?: Record<string, string | number | boolean> | null;
		/** URL where the customer will be redirected after a successful payment.You can add the `checkout_id={CHECKOUT_ID}` query parameter to retrieve the checkout session id. */
		success_url?: string | null;
		/** When set, a back button will be shown in the checkout to return to this URL. */
		return_url?: string | null;
		/** If you plan to embed the checkout session, set this to the Origin of the embedding page. It'll allow the Polar iframe to communicate with the parent page. */
		embed_origin?: string | null;
	};
	'customFields.create': {
		/** Key-value object allowing you to store additional information. The key must be a string with a maximum length of **40 characters**. The value must be either: * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean You can store up to **50… */
		metadata?: Record<string, string | number | boolean>;
		type: 'text' | 'number' | 'date' | 'checkbox' | 'select';
		/** Identifier of the custom field. It'll be used as key when storing the value. Must be unique across the organization.It can only contain ASCII letters, numbers and hyphens. */
		slug: string;
		/** Name of the custom field. */
		name: string;
		/** The ID of the organization owning the custom field. **Required unless you use an organization token.** */
		organization_id?: string | null;
		properties:
			| PolarCustomFieldTextPropertiesInput
			| PolarCustomFieldNumberPropertiesInput
			| PolarCustomFieldDatePropertiesInput
			| PolarCustomFieldCheckboxPropertiesInput
			| PolarCustomFieldSelectPropertiesInput;
	};
	'customFields.delete': {
		/** The custom field ID. */
		id: string;
	};
	'customFields.get': {
		/** The custom field ID. */
		id: string;
	};
	'customFields.list': {
		/** Filter by organization ID. */
		organization_id?: (string | Array<string>) | null;
		/** Filter by custom field name or slug. */
		query?: string | null;
		/** Filter by custom field type. */
		type?:
			| (PolarCustomFieldTypeInput | Array<PolarCustomFieldTypeInput>)
			| null;
		/** Page number, defaults to 1. */
		page?: number;
		/** Size of a page, defaults to 10. Maximum is 100. */
		limit?: number;
		/** Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order. */
		sorting?: Array<PolarCustomFieldSortPropertyInput> | null;
	};
	'customFields.update': {
		/** The custom field ID. */
		id: string;
		/** Key-value object allowing you to store additional information. The key must be a string with a maximum length of **40 characters**. The value must be either: * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean You can store up to **50… */
		metadata?: Record<string, string | number | boolean>;
		name?: string | null;
		slug?: string | null;
		type: 'text' | 'number' | 'date' | 'checkbox' | 'select';
		properties?:
			| (
					| PolarCustomFieldTextPropertiesInput
					| PolarCustomFieldNumberPropertiesInput
					| null
					| PolarCustomFieldDatePropertiesInput
					| null
					| PolarCustomFieldCheckboxPropertiesInput
					| null
					| PolarCustomFieldSelectPropertiesInput
					| null
			  )
			| null;
	};
	'customerMeters.get': {
		/** The customer meter ID. */
		id: string;
	};
	'customerMeters.list': {
		/** Filter by organization ID. */
		organization_id?: (string | Array<string>) | null;
		/** Filter by customer ID. */
		customer_id?: (string | Array<string>) | null;
		/** Filter by external customer ID. */
		external_customer_id?: (string | Array<string>) | null;
		/** Filter by meter ID. */
		meter_id?: (string | Array<string>) | null;
		/** Page number, defaults to 1. */
		page?: number;
		/** Size of a page, defaults to 10. Maximum is 100. */
		limit?: number;
		/** Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order. */
		sorting?: Array<PolarCustomerMeterSortPropertyInput> | null;
	};
	'customerSeats.assign': {
		/** Subscription ID. Required if neither order_id nor checkout_id is provided. */
		subscription_id?: string | null;
		/** Order ID for one-time purchases. Required if subscription_id is not provided. */
		order_id?: string | null;
		/** Email of the customer to assign the seat to */
		email?: string | null;
		/** External customer ID for the seat assignment */
		external_customer_id?: string | null;
		/** Customer ID for the seat assignment */
		customer_id?: string | null;
		/** External member ID for the seat assignment. Can be used alone (lookup existing member) or with email (create/validate member). */
		external_member_id?: string | null;
		/** Member ID for the seat assignment. */
		member_id?: string | null;
		/** Additional metadata for the seat (max 10 keys, 1KB total) */
		metadata?: Record<string, PolarJsonValue> | null;
		/** If true, the seat will be immediately claimed without sending an invitation email. API-only feature. */
		immediate_claim?: boolean;
	};
	'customerSeats.list': {
		subscription_id?: string | null;
		order_id?: string | null;
	};
	'customerSeats.resendInvitation': {
		seat_id: string;
	};
	'customerSeats.revoke': {
		seat_id: string;
	};
	'customerSessions.create': {
		/** ID of the member to create a session for. When not provided and the organization has `member_model_enabled`, the owner member of the customer will be used for individual customers. */
		member_id?: string | null;
		/** External ID of the member to create a session for. Alternative to `member_id`. */
		external_member_id?: string | null;
		/** When set, a back button will be shown in the customer portal to return to this URL. */
		return_url?: string | null;
		/** ID of the customer to create a session for. */
		customer_id?: string;
		/** External ID of the customer to create a session for. */
		external_customer_id?: string;
	};
	'customers.create': {
		/** Key-value object allowing you to store additional information. The key must be a string with a maximum length of **40 characters**. The value must be either: * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean You can store up to **50… */
		metadata?: Record<string, string | number | boolean>;
		/** The ID of the customer in your system. This must be unique within the organization. Once set, it can't be updated. */
		external_id?: string | null;
		name?: string | null;
		billing_address?: PolarAddressInputInput | null;
		tax_id?: string | null;
		locale?: string | null;
		/** The ID of the organization owning the customer. **Required unless you use an organization token.** */
		organization_id?: string | null;
		/** Optional owner member to create with the customer. If not provided, an owner member will be automatically created using the customer's email and name. */
		owner?: PolarMemberOwnerCreateInput | null;
		type?: 'individual' | 'team';
		email?: string | string | null;
	};
	'customers.delete': {
		/** The customer ID. */
		id: string;
		/** If true, also anonymize the customer's personal data for GDPR compliance. This replaces email with a hashed version, hashes name and billing name (name preserved for businesses with tax_id), clears billing address, and removes OAuth account data. */
		anonymize?: boolean;
	};
	'customers.deleteByExternalId': {
		/** The customer external ID. */
		external_id: string;
		/** If true, also anonymize the customer's personal data for GDPR compliance. */
		anonymize?: boolean;
	};
	'customers.get': {
		/** The customer ID. */
		id: string;
	};
	'customers.getByExternalId': {
		/** The customer external ID. */
		external_id: string;
	};
	'customers.getState': {
		/** The customer ID. */
		id: string;
	};
	'customers.getStateByExternalId': {
		/** The customer external ID. */
		external_id: string;
	};
	'customers.list': {
		/** Filter by organization ID. */
		organization_id?: (string | Array<string>) | null;
		/** Filter by exact email. */
		email?: string | null;
		/** Filter by name, email, or external ID. */
		query?: string | null;
		/** Filter by active customers, i.e. customers with at least one trialing, active or past_due subscription. */
		active?: boolean | null;
		/** Page number, defaults to 1. */
		page?: number;
		/** Size of a page, defaults to 10. Maximum is 100. */
		limit?: number;
		/** Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order. */
		sorting?: Array<PolarCustomerSortPropertyInput> | null;
		/** Filter by metadata key-value pairs. It uses the `deepObject` style, e.g. `?metadata[key]=value`. */
		metadata?: PolarMetadataQueryInput;
	};
	'customers.listPaymentMethods': {
		/** The customer ID. */
		id: string;
		/** Page number, defaults to 1. */
		page?: number;
		/** Size of a page, defaults to 10. Maximum is 100. */
		limit?: number;
	};
	'customers.listPaymentMethodsByExternalId': {
		/** The customer external ID. */
		external_id: string;
		/** Page number, defaults to 1. */
		page?: number;
		/** Size of a page, defaults to 10. Maximum is 100. */
		limit?: number;
	};
	'customers.update': {
		/** The customer ID. */
		id: string;
		/** Key-value object allowing you to store additional information. The key must be a string with a maximum length of **40 characters**. The value must be either: * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean You can store up to **50… */
		metadata?: Record<string, string | number | boolean>;
		/** The email address of the customer. This must be unique within the organization. */
		email?: string | null;
		name?: string | null;
		billing_address?: PolarAddressInputInput | null;
		tax_id?: string | null;
		locale?: string | null;
		/** The ID of the customer in your system. This must be unique within the organization. Once set, it can't be updated. */
		external_id?: string | null;
		/** The customer type. Can only be upgraded from 'individual' to 'team', never downgraded. */
		type?: PolarCustomerTypeInput | null;
	};
	'customers.updateByExternalId': {
		/** The customer external ID. */
		external_id: string;
		/** Key-value object allowing you to store additional information. The key must be a string with a maximum length of **40 characters**. The value must be either: * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean You can store up to **50… */
		metadata?: Record<string, string | number | boolean>;
		/** The email address of the customer. This must be unique within the organization. */
		email?: string | null;
		name?: string | null;
		billing_address?: PolarAddressInputInput | null;
		tax_id?: string | null;
		locale?: string | null;
	};
	'discounts.create': {
		/** Key-value object allowing you to store additional information. The key must be a string with a maximum length of **40 characters**. The value must be either: * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean You can store up to **50… */
		metadata?: Record<string, string | number | boolean>;
		/** Name of the discount. Will be displayed to the customer when the discount is applied. */
		name: string;
		/** Code customers can use to apply the discount during checkout. Must be between 3 and 256 characters long and contain only alphanumeric characters.If not provided, the discount can only be applied via the API. */
		code?: string | null;
		/** Optional timestamp after which the discount is redeemable. */
		starts_at?: string | null;
		/** Optional timestamp after which the discount is no longer redeemable. */
		ends_at?: string | null;
		/** Optional maximum number of times the discount can be redeemed. */
		max_redemptions?: number | null;
		/** Optional maximum number of times the discount can be redeemed by a single customer. */
		max_redemptions_per_customer?: number | null;
		products?: Array<string> | null;
		/** The ID of the organization owning the discount. **Required unless you use an organization token.** */
		organization_id?: string | null;
		type?: 'fixed' | 'percentage';
		/** For subscriptions, determines if the discount should be applied once on the first invoice, forever, or for a certain number of months determined by `duration_in_months`. */
		duration: PolarDiscountDurationInput;
		/** Number of months the discount should be applied. Required when `duration` is `repeating`. Must be omitted otherwise. For this to work on yearly pricing, you should multiply this by 12. For example, to apply the discount for 2 years, set this to 24. */
		duration_in_months?: number | null;
		amounts?: Record<string, number> | null;
		/** Discount percentage in basis points. A basis point is 1/100th of a percent. For example, to create a 25.5% discount, set this to 2550. */
		basis_points?: number;
	};
	'discounts.delete': {
		/** The discount ID. */
		id: string;
	};
	'discounts.get': {
		/** The discount ID. */
		id: string;
	};
	'discounts.list': {
		/** Filter by organization ID. */
		organization_id?: (string | Array<string>) | null;
		/** Filter by name. */
		query?: string | null;
		/** Page number, defaults to 1. */
		page?: number;
		/** Size of a page, defaults to 10. Maximum is 100. */
		limit?: number;
		/** Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order. */
		sorting?: Array<PolarDiscountSortPropertyInput> | null;
	};
	'discounts.update': {
		/** The discount ID. */
		id: string;
		/** Key-value object allowing you to store additional information. The key must be a string with a maximum length of **40 characters**. The value must be either: * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean You can store up to **50… */
		metadata?: Record<string, string | number | boolean>;
		name?: string | null;
		/** Code customers can use to apply the discount during checkout. Must be between 3 and 256 characters long and contain only alphanumeric characters.If not provided, the discount can only be applied via the API. */
		code?: string | null;
		/** Optional timestamp after which the discount is redeemable. */
		starts_at?: string | null;
		/** Optional timestamp after which the discount is no longer redeemable. */
		ends_at?: string | null;
		/** Optional maximum number of times the discount can be redeemed. */
		max_redemptions?: number | null;
		/** Optional maximum number of times the discount can be redeemed by a single customer. */
		max_redemptions_per_customer?: number | null;
		duration?: PolarDiscountDurationInput | null;
		duration_in_months?: number | null;
		type?: PolarDiscountTypeInput | null;
		amounts?: Record<string, number> | null;
		basis_points?: number | null;
		products?: Array<string> | null;
	};
	'disputes.accept': {
		/** The dispute ID. */
		id: string;
	};
	'disputes.get': {
		/** The dispute ID. */
		id: string;
	};
	'disputes.list': {
		/** Filter by organization ID. */
		organization_id?: (string | Array<string>) | null;
		/** Filter by order ID. */
		order_id?: (string | Array<string>) | null;
		/** Filter by dispute status. */
		status?: (PolarDisputeStatusInput | Array<PolarDisputeStatusInput>) | null;
		/** Page number, defaults to 1. */
		page?: number;
		/** Size of a page, defaults to 10. Maximum is 100. */
		limit?: number;
		/** Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order. */
		sorting?: Array<PolarDisputeSortPropertyInput> | null;
	};
	'eventTypes.list': {
		/** Filter by organization ID. */
		organization_id?: (string | Array<string>) | null;
		/** Filter by customer ID. */
		customer_id?: (string | Array<string>) | null;
		/** Filter by external customer ID. */
		external_customer_id?: (string | Array<string>) | null;
		/** Query to filter event types by name or label. */
		query?: string | null;
		/** When true, only return event types with root events (parent_id IS NULL). */
		root_events?: boolean;
		/** Filter by specific parent event ID. */
		parent_id?: string | null;
		/** Filter by event source (system or user). */
		source?: PolarEventSourceInput | null;
		/** Page number, defaults to 1. */
		page?: number;
		/** Size of a page, defaults to 10. Maximum is 100. */
		limit?: number;
		/** Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order. */
		sorting?: Array<PolarEventTypesSortPropertyInput> | null;
	};
	'eventTypes.update': {
		/** The event type ID. */
		id: string;
		/** The label for the event type. */
		label: string;
		/** Property path to extract a dynamic label from event metadata (e.g., 'subject' or 'metadata.subject'). Set to `null` to clear it. */
		label_property_selector?: string | null;
	};
	'events.get': {
		/** The event ID. */
		id: string;
	};
	'events.ingest': {
		/** List of events to ingest. */
		events: Array<
			PolarEventCreateCustomerInput | PolarEventCreateExternalCustomerInput
		>;
	};
	'events.list': {
		/** Filter by organization ID. */
		organization_id?: (string | Array<string>) | null;
		/** Query to filter events. */
		query?: string | null;
		/** Filter events following filter clauses. JSON string following the same schema a meter filter clause. */
		filter?: string | null;
		/** Filter events after this timestamp. */
		start_timestamp?: string | null;
		/** Filter events before this timestamp. */
		end_timestamp?: string | null;
		/** Filter by customer ID. */
		customer_id?: (string | Array<string>) | null;
		/** Filter by external customer ID. */
		external_customer_id?: (string | Array<string>) | null;
		/** Filter by a meter filter clause. */
		meter_id?: string | null;
		/** Filter by event name. */
		name?: (string | Array<string>) | null;
		/** Filter by event source. */
		source?: (PolarEventSourceInput | Array<PolarEventSourceInput>) | null;
		/** When combined with depth, use this event as the anchor instead of root events. */
		parent_id?: string | null;
		/** Fetch descendants up to this depth. When set: 0=root events only, 1=roots+children, etc. Max 5. When not set, returns all events. */
		depth?: number | null;
		/** Page number, defaults to 1. */
		page?: number;
		/** Size of a page, defaults to 10. Maximum is 100. */
		limit?: number;
		/** Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order. */
		sorting?: Array<PolarEventSortPropertyInput> | null;
		/** Filter by metadata key-value pairs. It uses the `deepObject` style, e.g. `?metadata[key]=value`. */
		metadata?: PolarMetadataQueryInput;
	};
	'events.listNames': {
		/** Filter by organization ID. */
		organization_id?: (string | Array<string>) | null;
		/** Filter by customer ID. */
		customer_id?: (string | Array<string>) | null;
		/** Filter by external customer ID. */
		external_customer_id?: (string | Array<string>) | null;
		/** Filter by event source. */
		source?: (PolarEventSourceInput | Array<PolarEventSourceInput>) | null;
		/** Query to filter event names. */
		query?: string | null;
		/** Page number, defaults to 1. */
		page?: number;
		/** Size of a page, defaults to 10. Maximum is 100. */
		limit?: number;
		/** Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order. */
		sorting?: Array<PolarEventNamesSortPropertyInput> | null;
	};
	'files.completeUpload': {
		/** The file ID. */
		id: string;
		path: string;
		parts: Array<PolarS3FileUploadCompletedPartInput>;
	};
	'files.create': {
		organization_id?: string | null;
		name: string;
		mime_type: string;
		size: number;
		checksum_sha256_base64?: string | null;
		upload: PolarS3FileCreateMultipartInput;
		service:
			| 'downloadable'
			| 'product_media'
			| 'organization_avatar'
			| 'support_case_attachment';
		version?: string | null;
	};
	'files.delete': {
		id: string;
	};
	'files.list': {
		/** Filter by organization ID. */
		organization_id?: (string | Array<string>) | null;
		/** Filter by file ID. */
		ids?: (string | Array<string>) | null;
		/** Page number, defaults to 1. */
		page?: number;
		/** Size of a page, defaults to 10. Maximum is 100. */
		limit?: number;
	};
	'files.update': {
		/** The file ID. */
		id: string;
		name?: string | null;
		version?: string | null;
	};
	'licenseKeys.activate': {
		key: string;
		organization_id: string;
		label: string;
		/** Key-value object allowing you to set conditions that must match when validating the license key. The key must be a string with a maximum length of **40 characters**. The value must be either: * A string with a maximum length of **500 characters** * An integer * A floating-point number * A… */
		conditions?: Record<string, string | number | boolean>;
		/** Key-value object allowing you to store additional information about the activation The key must be a string with a maximum length of **40 characters**. The value must be either: * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean You can… */
		meta?: Record<string, string | number | boolean>;
	};
	'licenseKeys.deactivate': {
		key: string;
		organization_id: string;
		activation_id: string;
	};
	'licenseKeys.get': {
		id: string;
	};
	'licenseKeys.getActivation': {
		id: string;
		activation_id: string;
	};
	'licenseKeys.list': {
		/** Filter by organization ID. */
		organization_id?: (string | Array<string>) | null;
		/** Filter by benefit ID. */
		benefit_id?: (string | Array<string>) | null;
		/** Filter by license key status. */
		status?:
			| (PolarLicenseKeyStatusInput | Array<PolarLicenseKeyStatusInput>)
			| null;
		/** Page number, defaults to 1. */
		page?: number;
		/** Size of a page, defaults to 10. Maximum is 100. */
		limit?: number;
	};
	'licenseKeys.rotate': {
		id: string;
	};
	'licenseKeys.update': {
		id: string;
		status?: PolarLicenseKeyStatusInput | null;
		usage?: number;
		limit_activations?: number | null;
		limit_usage?: number | null;
		expires_at?: string | null;
	};
	'licenseKeys.validate': {
		key: string;
		organization_id: string;
		activation_id?: string | null;
		benefit_id?: string | null;
		customer_id?: string | null;
		increment_usage?: number | null;
		/** Key-value object allowing you to set conditions that must match when validating the license key. The key must be a string with a maximum length of **40 characters**. The value must be either: * A string with a maximum length of **500 characters** * An integer * A floating-point number * A… */
		conditions?: Record<string, string | number | boolean>;
	};
	'members.create': {
		/** The customer ID. */
		id: string;
		/** The email address of the member. */
		email: string;
		name?: string | null;
		/** The ID of the member in your system. This must be unique within the customer. */
		external_id?: string | null;
		/** The role of the member within the customer. To assign or transfer ownership, use the member update endpoint. */
		role?: 'member' | 'billing_manager';
	};
	'members.createByCustomerExternalId': {
		/** The customer external ID. */
		external_id: string;
		/** The email address of the member. */
		email: string;
		name?: string | null;
		/** The role of the member within the customer. To assign or transfer ownership, use the member update endpoint. */
		role?: 'member' | 'billing_manager';
	};
	'members.delete': {
		/** The customer ID. */
		id: string;
		member_id: string;
	};
	'members.deleteByExternalId': {
		/** The customer external ID. */
		external_id: string;
		/** The member external ID. */
		member_external_id: string;
	};
	'members.get': {
		/** The customer ID. */
		id: string;
		member_id: string;
	};
	'members.getByExternalId': {
		/** The customer external ID. */
		external_id: string;
		/** The member external ID. */
		member_external_id: string;
	};
	'members.list': {
		/** The customer ID. */
		id: string;
		/** Filter by member role. */
		role?: PolarMemberRoleInput | null;
		/** Page number, defaults to 1. */
		page?: number;
		/** Size of a page, defaults to 10. Maximum is 100. */
		limit?: number;
		/** Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order. */
		sorting?: Array<PolarMemberSortPropertyInput> | null;
	};
	'members.listByCustomerExternalId': {
		/** The customer external ID. */
		external_id: string;
		/** Filter by member role. */
		role?: PolarMemberRoleInput | null;
		/** Page number, defaults to 1. */
		page?: number;
		/** Size of a page, defaults to 10. Maximum is 100. */
		limit?: number;
		/** Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order. */
		sorting?: Array<PolarMemberSortPropertyInput> | null;
	};
	'members.update': {
		/** The customer ID. */
		id: string;
		member_id: string;
		name?: string | null;
		email?: string | null;
		/** The role of the member within the customer. */
		role?: PolarMemberRoleInput | null;
	};
	'members.updateByExternalId': {
		/** The customer external ID. */
		external_id: string;
		/** The member external ID. */
		member_external_id: string;
		name?: string | null;
		email?: string | null;
		/** The role of the member within the customer. */
		role?: PolarMemberRoleInput | null;
	};
	'meters.create': {
		/** Key-value object allowing you to store additional information. The key must be a string with a maximum length of **40 characters**. The value must be either: * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean You can store up to **50… */
		metadata?: Record<string, string | number | boolean>;
		/** The name of the meter. Will be shown on customer's invoices and usage. */
		name: string;
		/** The unit of the meter. */
		unit?: PolarMeterUnitInput;
		/** The label for the custom unit, e.g. 'request'. Required when unit is 'custom'. */
		custom_label?: string | null;
		/** The multiplier to convert from the base unit to display scale, e.g. 1000 to display per 1000 units. Defaults to 1 when not provided. */
		custom_multiplier?: number | null;
		/** The filter to apply on events that'll be used to calculate the meter. */
		filter: PolarFilterInput;
		/** The aggregation to apply on the filtered events to calculate the meter. */
		aggregation:
			| PolarCountAggregationInput
			| PolarPropertyAggregationInput
			| PolarUniqueAggregationInput;
		/** The ID of the organization owning the meter. **Required unless you use an organization token.** */
		organization_id?: string | null;
	};
	'meters.get': {
		/** The meter ID. */
		id: string;
	};
	'meters.getQuantities': {
		/** The meter ID. */
		id: string;
		/** Start timestamp. */
		start_timestamp: string;
		/** End timestamp. */
		end_timestamp: string;
		/** Interval between two timestamps. */
		interval: PolarTimeIntervalInput;
		/** Timezone to use for the timestamps. Default is UTC. */
		timezone?:
			| 'Africa/Abidjan'
			| 'Africa/Accra'
			| 'Africa/Addis_Ababa'
			| 'Africa/Algiers'
			| 'Africa/Asmara'
			| 'Africa/Asmera'
			| 'Africa/Bamako'
			| 'Africa/Bangui'
			| 'Africa/Banjul'
			| 'Africa/Bissau'
			| 'Africa/Blantyre'
			| 'Africa/Brazzaville'
			| 'Africa/Bujumbura'
			| 'Africa/Cairo'
			| 'Africa/Casablanca'
			| 'Africa/Ceuta'
			| 'Africa/Conakry'
			| 'Africa/Dakar'
			| 'Africa/Dar_es_Salaam'
			| 'Africa/Djibouti'
			| 'Africa/Douala'
			| 'Africa/El_Aaiun'
			| 'Africa/Freetown'
			| 'Africa/Gaborone'
			| 'Africa/Harare'
			| 'Africa/Johannesburg'
			| 'Africa/Juba'
			| 'Africa/Kampala'
			| 'Africa/Khartoum'
			| 'Africa/Kigali'
			| 'Africa/Kinshasa'
			| 'Africa/Lagos'
			| 'Africa/Libreville'
			| 'Africa/Lome'
			| 'Africa/Luanda'
			| 'Africa/Lubumbashi'
			| 'Africa/Lusaka'
			| 'Africa/Malabo'
			| 'Africa/Maputo'
			| 'Africa/Maseru'
			| 'Africa/Mbabane'
			| 'Africa/Mogadishu'
			| 'Africa/Monrovia'
			| 'Africa/Nairobi'
			| 'Africa/Ndjamena'
			| 'Africa/Niamey'
			| 'Africa/Nouakchott'
			| 'Africa/Ouagadougou'
			| 'Africa/Porto-Novo'
			| 'Africa/Sao_Tome'
			| 'Africa/Timbuktu'
			| 'Africa/Tripoli'
			| 'Africa/Tunis'
			| 'Africa/Windhoek'
			| 'America/Adak'
			| 'America/Anchorage'
			| 'America/Anguilla'
			| 'America/Antigua'
			| 'America/Araguaina'
			| 'America/Argentina/Buenos_Aires'
			| 'America/Argentina/Catamarca'
			| 'America/Argentina/ComodRivadavia'
			| 'America/Argentina/Cordoba'
			| 'America/Argentina/Jujuy'
			| 'America/Argentina/La_Rioja'
			| 'America/Argentina/Mendoza'
			| 'America/Argentina/Rio_Gallegos'
			| 'America/Argentina/Salta'
			| 'America/Argentina/San_Juan'
			| 'America/Argentina/San_Luis'
			| 'America/Argentina/Tucuman'
			| 'America/Argentina/Ushuaia'
			| 'America/Aruba'
			| 'America/Asuncion'
			| 'America/Atikokan'
			| 'America/Atka'
			| 'America/Bahia'
			| 'America/Bahia_Banderas'
			| 'America/Barbados'
			| 'America/Belem'
			| 'America/Belize'
			| 'America/Blanc-Sablon'
			| 'America/Boa_Vista'
			| 'America/Bogota'
			| 'America/Boise'
			| 'America/Buenos_Aires'
			| 'America/Cambridge_Bay'
			| 'America/Campo_Grande'
			| 'America/Cancun'
			| 'America/Caracas'
			| 'America/Catamarca'
			| 'America/Cayenne'
			| 'America/Cayman'
			| 'America/Chicago'
			| 'America/Chihuahua'
			| 'America/Ciudad_Juarez'
			| 'America/Coral_Harbour'
			| 'America/Cordoba'
			| 'America/Costa_Rica'
			| 'America/Coyhaique'
			| 'America/Creston'
			| 'America/Cuiaba'
			| 'America/Curacao'
			| 'America/Danmarkshavn'
			| 'America/Dawson'
			| 'America/Dawson_Creek'
			| 'America/Denver'
			| 'America/Detroit'
			| 'America/Dominica'
			| 'America/Edmonton'
			| 'America/Eirunepe'
			| 'America/El_Salvador'
			| 'America/Ensenada'
			| 'America/Fort_Nelson'
			| 'America/Fort_Wayne'
			| 'America/Fortaleza'
			| 'America/Glace_Bay'
			| 'America/Godthab'
			| 'America/Goose_Bay'
			| 'America/Grand_Turk'
			| 'America/Grenada'
			| 'America/Guadeloupe'
			| 'America/Guatemala'
			| 'America/Guayaquil'
			| 'America/Guyana'
			| 'America/Halifax'
			| 'America/Havana'
			| 'America/Hermosillo'
			| 'America/Indiana/Indianapolis'
			| 'America/Indiana/Knox'
			| 'America/Indiana/Marengo'
			| 'America/Indiana/Petersburg'
			| 'America/Indiana/Tell_City'
			| 'America/Indiana/Vevay'
			| 'America/Indiana/Vincennes'
			| 'America/Indiana/Winamac'
			| 'America/Indianapolis'
			| 'America/Inuvik'
			| 'America/Iqaluit'
			| 'America/Jamaica'
			| 'America/Jujuy'
			| 'America/Juneau'
			| 'America/Kentucky/Louisville'
			| 'America/Kentucky/Monticello'
			| 'America/Knox_IN'
			| 'America/Kralendijk'
			| 'America/La_Paz'
			| 'America/Lima'
			| 'America/Los_Angeles'
			| 'America/Louisville'
			| 'America/Lower_Princes'
			| 'America/Maceio'
			| 'America/Managua'
			| 'America/Manaus'
			| 'America/Marigot'
			| 'America/Martinique'
			| 'America/Matamoros'
			| 'America/Mazatlan'
			| 'America/Mendoza'
			| 'America/Menominee'
			| 'America/Merida'
			| 'America/Metlakatla'
			| 'America/Mexico_City'
			| 'America/Miquelon'
			| 'America/Moncton'
			| 'America/Monterrey'
			| 'America/Montevideo'
			| 'America/Montreal'
			| 'America/Montserrat'
			| 'America/Nassau'
			| 'America/New_York'
			| 'America/Nipigon'
			| 'America/Nome'
			| 'America/Noronha'
			| 'America/North_Dakota/Beulah'
			| 'America/North_Dakota/Center'
			| 'America/North_Dakota/New_Salem'
			| 'America/Nuuk'
			| 'America/Ojinaga'
			| 'America/Panama'
			| 'America/Pangnirtung'
			| 'America/Paramaribo'
			| 'America/Phoenix'
			| 'America/Port-au-Prince'
			| 'America/Port_of_Spain'
			| 'America/Porto_Acre'
			| 'America/Porto_Velho'
			| 'America/Puerto_Rico'
			| 'America/Punta_Arenas'
			| 'America/Rainy_River'
			| 'America/Rankin_Inlet'
			| 'America/Recife'
			| 'America/Regina'
			| 'America/Resolute'
			| 'America/Rio_Branco'
			| 'America/Rosario'
			| 'America/Santa_Isabel'
			| 'America/Santarem'
			| 'America/Santiago'
			| 'America/Santo_Domingo'
			| 'America/Sao_Paulo'
			| 'America/Scoresbysund'
			| 'America/Shiprock'
			| 'America/Sitka'
			| 'America/St_Barthelemy'
			| 'America/St_Johns'
			| 'America/St_Kitts'
			| 'America/St_Lucia'
			| 'America/St_Thomas'
			| 'America/St_Vincent'
			| 'America/Swift_Current'
			| 'America/Tegucigalpa'
			| 'America/Thule'
			| 'America/Thunder_Bay'
			| 'America/Tijuana'
			| 'America/Toronto'
			| 'America/Tortola'
			| 'America/Vancouver'
			| 'America/Virgin'
			| 'America/Whitehorse'
			| 'America/Winnipeg'
			| 'America/Yakutat'
			| 'America/Yellowknife'
			| 'Antarctica/Casey'
			| 'Antarctica/Davis'
			| 'Antarctica/DumontDUrville'
			| 'Antarctica/Macquarie'
			| 'Antarctica/Mawson'
			| 'Antarctica/McMurdo'
			| 'Antarctica/Palmer'
			| 'Antarctica/Rothera'
			| 'Antarctica/South_Pole'
			| 'Antarctica/Syowa'
			| 'Antarctica/Troll'
			| 'Antarctica/Vostok'
			| 'Arctic/Longyearbyen'
			| 'Asia/Aden'
			| 'Asia/Almaty'
			| 'Asia/Amman'
			| 'Asia/Anadyr'
			| 'Asia/Aqtau'
			| 'Asia/Aqtobe'
			| 'Asia/Ashgabat'
			| 'Asia/Ashkhabad'
			| 'Asia/Atyrau'
			| 'Asia/Baghdad'
			| 'Asia/Bahrain'
			| 'Asia/Baku'
			| 'Asia/Bangkok'
			| 'Asia/Barnaul'
			| 'Asia/Beirut'
			| 'Asia/Bishkek'
			| 'Asia/Brunei'
			| 'Asia/Calcutta'
			| 'Asia/Chita'
			| 'Asia/Choibalsan'
			| 'Asia/Chongqing'
			| 'Asia/Chungking'
			| 'Asia/Colombo'
			| 'Asia/Dacca'
			| 'Asia/Damascus'
			| 'Asia/Dhaka'
			| 'Asia/Dili'
			| 'Asia/Dubai'
			| 'Asia/Dushanbe'
			| 'Asia/Famagusta'
			| 'Asia/Gaza'
			| 'Asia/Harbin'
			| 'Asia/Hebron'
			| 'Asia/Ho_Chi_Minh'
			| 'Asia/Hong_Kong'
			| 'Asia/Hovd'
			| 'Asia/Irkutsk'
			| 'Asia/Istanbul'
			| 'Asia/Jakarta'
			| 'Asia/Jayapura'
			| 'Asia/Jerusalem'
			| 'Asia/Kabul'
			| 'Asia/Kamchatka'
			| 'Asia/Karachi'
			| 'Asia/Kashgar'
			| 'Asia/Kathmandu'
			| 'Asia/Katmandu'
			| 'Asia/Khandyga'
			| 'Asia/Kolkata'
			| 'Asia/Krasnoyarsk'
			| 'Asia/Kuala_Lumpur'
			| 'Asia/Kuching'
			| 'Asia/Kuwait'
			| 'Asia/Macao'
			| 'Asia/Macau'
			| 'Asia/Magadan'
			| 'Asia/Makassar'
			| 'Asia/Manila'
			| 'Asia/Muscat'
			| 'Asia/Nicosia'
			| 'Asia/Novokuznetsk'
			| 'Asia/Novosibirsk'
			| 'Asia/Omsk'
			| 'Asia/Oral'
			| 'Asia/Phnom_Penh'
			| 'Asia/Pontianak'
			| 'Asia/Pyongyang'
			| 'Asia/Qatar'
			| 'Asia/Qostanay'
			| 'Asia/Qyzylorda'
			| 'Asia/Rangoon'
			| 'Asia/Riyadh'
			| 'Asia/Saigon'
			| 'Asia/Sakhalin'
			| 'Asia/Samarkand'
			| 'Asia/Seoul'
			| 'Asia/Shanghai'
			| 'Asia/Singapore'
			| 'Asia/Srednekolymsk'
			| 'Asia/Taipei'
			| 'Asia/Tashkent'
			| 'Asia/Tbilisi'
			| 'Asia/Tehran'
			| 'Asia/Tel_Aviv'
			| 'Asia/Thimbu'
			| 'Asia/Thimphu'
			| 'Asia/Tokyo'
			| 'Asia/Tomsk'
			| 'Asia/Ujung_Pandang'
			| 'Asia/Ulaanbaatar'
			| 'Asia/Ulan_Bator'
			| 'Asia/Urumqi'
			| 'Asia/Ust-Nera'
			| 'Asia/Vientiane'
			| 'Asia/Vladivostok'
			| 'Asia/Yakutsk'
			| 'Asia/Yangon'
			| 'Asia/Yekaterinburg'
			| 'Asia/Yerevan'
			| 'Atlantic/Azores'
			| 'Atlantic/Bermuda'
			| 'Atlantic/Canary'
			| 'Atlantic/Cape_Verde'
			| 'Atlantic/Faeroe'
			| 'Atlantic/Faroe'
			| 'Atlantic/Jan_Mayen'
			| 'Atlantic/Madeira'
			| 'Atlantic/Reykjavik'
			| 'Atlantic/South_Georgia'
			| 'Atlantic/St_Helena'
			| 'Atlantic/Stanley'
			| 'Australia/ACT'
			| 'Australia/Adelaide'
			| 'Australia/Brisbane'
			| 'Australia/Broken_Hill'
			| 'Australia/Canberra'
			| 'Australia/Currie'
			| 'Australia/Darwin'
			| 'Australia/Eucla'
			| 'Australia/Hobart'
			| 'Australia/LHI'
			| 'Australia/Lindeman'
			| 'Australia/Lord_Howe'
			| 'Australia/Melbourne'
			| 'Australia/NSW'
			| 'Australia/North'
			| 'Australia/Perth'
			| 'Australia/Queensland'
			| 'Australia/South'
			| 'Australia/Sydney'
			| 'Australia/Tasmania'
			| 'Australia/Victoria'
			| 'Australia/West'
			| 'Australia/Yancowinna'
			| 'Brazil/Acre'
			| 'Brazil/DeNoronha'
			| 'Brazil/East'
			| 'Brazil/West'
			| 'CET'
			| 'CST6CDT'
			| 'Canada/Atlantic'
			| 'Canada/Central'
			| 'Canada/Eastern'
			| 'Canada/Mountain'
			| 'Canada/Newfoundland'
			| 'Canada/Pacific'
			| 'Canada/Saskatchewan'
			| 'Canada/Yukon'
			| 'Chile/Continental'
			| 'Chile/EasterIsland'
			| 'Cuba'
			| 'EET'
			| 'EST'
			| 'EST5EDT'
			| 'Egypt'
			| 'Eire'
			| 'Etc/GMT'
			| 'Etc/GMT+0'
			| 'Etc/GMT+1'
			| 'Etc/GMT+10'
			| 'Etc/GMT+11'
			| 'Etc/GMT+12'
			| 'Etc/GMT+2'
			| 'Etc/GMT+3'
			| 'Etc/GMT+4'
			| 'Etc/GMT+5'
			| 'Etc/GMT+6'
			| 'Etc/GMT+7'
			| 'Etc/GMT+8'
			| 'Etc/GMT+9'
			| 'Etc/GMT-0'
			| 'Etc/GMT-1'
			| 'Etc/GMT-10'
			| 'Etc/GMT-11'
			| 'Etc/GMT-12'
			| 'Etc/GMT-13'
			| 'Etc/GMT-14'
			| 'Etc/GMT-2'
			| 'Etc/GMT-3'
			| 'Etc/GMT-4'
			| 'Etc/GMT-5'
			| 'Etc/GMT-6'
			| 'Etc/GMT-7'
			| 'Etc/GMT-8'
			| 'Etc/GMT-9'
			| 'Etc/GMT0'
			| 'Etc/Greenwich'
			| 'Etc/UCT'
			| 'Etc/UTC'
			| 'Etc/Universal'
			| 'Etc/Zulu'
			| 'Europe/Amsterdam'
			| 'Europe/Andorra'
			| 'Europe/Astrakhan'
			| 'Europe/Athens'
			| 'Europe/Belfast'
			| 'Europe/Belgrade'
			| 'Europe/Berlin'
			| 'Europe/Bratislava'
			| 'Europe/Brussels'
			| 'Europe/Bucharest'
			| 'Europe/Budapest'
			| 'Europe/Busingen'
			| 'Europe/Chisinau'
			| 'Europe/Copenhagen'
			| 'Europe/Dublin'
			| 'Europe/Gibraltar'
			| 'Europe/Guernsey'
			| 'Europe/Helsinki'
			| 'Europe/Isle_of_Man'
			| 'Europe/Istanbul'
			| 'Europe/Jersey'
			| 'Europe/Kaliningrad'
			| 'Europe/Kiev'
			| 'Europe/Kirov'
			| 'Europe/Kyiv'
			| 'Europe/Lisbon'
			| 'Europe/Ljubljana'
			| 'Europe/London'
			| 'Europe/Luxembourg'
			| 'Europe/Madrid'
			| 'Europe/Malta'
			| 'Europe/Mariehamn'
			| 'Europe/Minsk'
			| 'Europe/Monaco'
			| 'Europe/Moscow'
			| 'Europe/Nicosia'
			| 'Europe/Oslo'
			| 'Europe/Paris'
			| 'Europe/Podgorica'
			| 'Europe/Prague'
			| 'Europe/Riga'
			| 'Europe/Rome'
			| 'Europe/Samara'
			| 'Europe/San_Marino'
			| 'Europe/Sarajevo'
			| 'Europe/Saratov'
			| 'Europe/Simferopol'
			| 'Europe/Skopje'
			| 'Europe/Sofia'
			| 'Europe/Stockholm'
			| 'Europe/Tallinn'
			| 'Europe/Tirane'
			| 'Europe/Tiraspol'
			| 'Europe/Ulyanovsk'
			| 'Europe/Uzhgorod'
			| 'Europe/Vaduz'
			| 'Europe/Vatican'
			| 'Europe/Vienna'
			| 'Europe/Vilnius'
			| 'Europe/Volgograd'
			| 'Europe/Warsaw'
			| 'Europe/Zagreb'
			| 'Europe/Zaporozhye'
			| 'Europe/Zurich'
			| 'Factory'
			| 'GB'
			| 'GB-Eire'
			| 'GMT'
			| 'GMT+0'
			| 'GMT-0'
			| 'GMT0'
			| 'Greenwich'
			| 'HST'
			| 'Hongkong'
			| 'Iceland'
			| 'Indian/Antananarivo'
			| 'Indian/Chagos'
			| 'Indian/Christmas'
			| 'Indian/Cocos'
			| 'Indian/Comoro'
			| 'Indian/Kerguelen'
			| 'Indian/Mahe'
			| 'Indian/Maldives'
			| 'Indian/Mauritius'
			| 'Indian/Mayotte'
			| 'Indian/Reunion'
			| 'Iran'
			| 'Israel'
			| 'Jamaica'
			| 'Japan'
			| 'Kwajalein'
			| 'Libya'
			| 'MET'
			| 'MST'
			| 'MST7MDT'
			| 'Mexico/BajaNorte'
			| 'Mexico/BajaSur'
			| 'Mexico/General'
			| 'NZ'
			| 'NZ-CHAT'
			| 'Navajo'
			| 'PRC'
			| 'PST8PDT'
			| 'Pacific/Apia'
			| 'Pacific/Auckland'
			| 'Pacific/Bougainville'
			| 'Pacific/Chatham'
			| 'Pacific/Chuuk'
			| 'Pacific/Easter'
			| 'Pacific/Efate'
			| 'Pacific/Enderbury'
			| 'Pacific/Fakaofo'
			| 'Pacific/Fiji'
			| 'Pacific/Funafuti'
			| 'Pacific/Galapagos'
			| 'Pacific/Gambier'
			| 'Pacific/Guadalcanal'
			| 'Pacific/Guam'
			| 'Pacific/Honolulu'
			| 'Pacific/Johnston'
			| 'Pacific/Kanton'
			| 'Pacific/Kiritimati'
			| 'Pacific/Kosrae'
			| 'Pacific/Kwajalein'
			| 'Pacific/Majuro'
			| 'Pacific/Marquesas'
			| 'Pacific/Midway'
			| 'Pacific/Nauru'
			| 'Pacific/Niue'
			| 'Pacific/Norfolk'
			| 'Pacific/Noumea'
			| 'Pacific/Pago_Pago'
			| 'Pacific/Palau'
			| 'Pacific/Pitcairn'
			| 'Pacific/Pohnpei'
			| 'Pacific/Ponape'
			| 'Pacific/Port_Moresby'
			| 'Pacific/Rarotonga'
			| 'Pacific/Saipan'
			| 'Pacific/Samoa'
			| 'Pacific/Tahiti'
			| 'Pacific/Tarawa'
			| 'Pacific/Tongatapu'
			| 'Pacific/Truk'
			| 'Pacific/Wake'
			| 'Pacific/Wallis'
			| 'Pacific/Yap'
			| 'Poland'
			| 'Portugal'
			| 'ROC'
			| 'ROK'
			| 'Singapore'
			| 'Turkey'
			| 'UCT'
			| 'US/Alaska'
			| 'US/Aleutian'
			| 'US/Arizona'
			| 'US/Central'
			| 'US/East-Indiana'
			| 'US/Eastern'
			| 'US/Hawaii'
			| 'US/Indiana-Starke'
			| 'US/Michigan'
			| 'US/Mountain'
			| 'US/Pacific'
			| 'US/Samoa'
			| 'UTC'
			| 'Universal'
			| 'W-SU'
			| 'WET'
			| 'Zulu';
		/** Filter by customer ID. */
		customer_id?: (string | Array<string>) | null;
		/** Filter by external customer ID. */
		external_customer_id?: (string | Array<string>) | null;
		/** If set, will first compute the quantities per customer before aggregating them using the given function. If not set, the quantities will be aggregated across all events. */
		customer_aggregation_function?: PolarAggregationFunctionInput | null;
		/** Filter by metadata key-value pairs. It uses the `deepObject` style, e.g. `?metadata[key]=value`. */
		metadata?: PolarMetadataQueryInput;
	};
	'meters.list': {
		/** Filter by organization ID. */
		organization_id?: (string | Array<string>) | null;
		/** Filter by name. */
		query?: string | null;
		/** Filter on archived meters. */
		is_archived?: boolean | null;
		/** Page number, defaults to 1. */
		page?: number;
		/** Size of a page, defaults to 10. Maximum is 100. */
		limit?: number;
		/** Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order. */
		sorting?: Array<PolarMeterSortPropertyInput> | null;
		/** Filter by metadata key-value pairs. It uses the `deepObject` style, e.g. `?metadata[key]=value`. */
		metadata?: PolarMetadataQueryInput;
	};
	'meters.update': {
		/** The meter ID. */
		id: string;
		/** Key-value object allowing you to store additional information. The key must be a string with a maximum length of **40 characters**. The value must be either: * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean You can store up to **50… */
		metadata?: Record<string, string | number | boolean>;
		/** The name of the meter. Will be shown on customer's invoices and usage. */
		name?: string | null;
		/** The unit of the meter. */
		unit?: PolarMeterUnitInput | null;
		/** The label for the custom unit. Required when unit is 'custom'. */
		custom_label?: string | null;
		/** The multiplier to convert from base unit to display scale. Required when unit is 'custom'. */
		custom_multiplier?: number | null;
		/** The filter to apply on events that'll be used to calculate the meter. */
		filter?: PolarFilterInput | null;
		/** The aggregation to apply on the filtered events to calculate the meter. */
		aggregation?:
			| (
					| PolarCountAggregationInput
					| PolarPropertyAggregationInput
					| PolarUniqueAggregationInput
			  )
			| null;
		/** Whether the meter is archived. Archived meters are no longer used for billing. */
		is_archived?: boolean | null;
	};
	'metrics.get': {
		/** Start date. */
		start_date: string;
		/** End date. */
		end_date: string;
		/** Timezone to use for the timestamps. Default is UTC. */
		timezone?:
			| 'Africa/Abidjan'
			| 'Africa/Accra'
			| 'Africa/Addis_Ababa'
			| 'Africa/Algiers'
			| 'Africa/Asmara'
			| 'Africa/Asmera'
			| 'Africa/Bamako'
			| 'Africa/Bangui'
			| 'Africa/Banjul'
			| 'Africa/Bissau'
			| 'Africa/Blantyre'
			| 'Africa/Brazzaville'
			| 'Africa/Bujumbura'
			| 'Africa/Cairo'
			| 'Africa/Casablanca'
			| 'Africa/Ceuta'
			| 'Africa/Conakry'
			| 'Africa/Dakar'
			| 'Africa/Dar_es_Salaam'
			| 'Africa/Djibouti'
			| 'Africa/Douala'
			| 'Africa/El_Aaiun'
			| 'Africa/Freetown'
			| 'Africa/Gaborone'
			| 'Africa/Harare'
			| 'Africa/Johannesburg'
			| 'Africa/Juba'
			| 'Africa/Kampala'
			| 'Africa/Khartoum'
			| 'Africa/Kigali'
			| 'Africa/Kinshasa'
			| 'Africa/Lagos'
			| 'Africa/Libreville'
			| 'Africa/Lome'
			| 'Africa/Luanda'
			| 'Africa/Lubumbashi'
			| 'Africa/Lusaka'
			| 'Africa/Malabo'
			| 'Africa/Maputo'
			| 'Africa/Maseru'
			| 'Africa/Mbabane'
			| 'Africa/Mogadishu'
			| 'Africa/Monrovia'
			| 'Africa/Nairobi'
			| 'Africa/Ndjamena'
			| 'Africa/Niamey'
			| 'Africa/Nouakchott'
			| 'Africa/Ouagadougou'
			| 'Africa/Porto-Novo'
			| 'Africa/Sao_Tome'
			| 'Africa/Timbuktu'
			| 'Africa/Tripoli'
			| 'Africa/Tunis'
			| 'Africa/Windhoek'
			| 'America/Adak'
			| 'America/Anchorage'
			| 'America/Anguilla'
			| 'America/Antigua'
			| 'America/Araguaina'
			| 'America/Argentina/Buenos_Aires'
			| 'America/Argentina/Catamarca'
			| 'America/Argentina/ComodRivadavia'
			| 'America/Argentina/Cordoba'
			| 'America/Argentina/Jujuy'
			| 'America/Argentina/La_Rioja'
			| 'America/Argentina/Mendoza'
			| 'America/Argentina/Rio_Gallegos'
			| 'America/Argentina/Salta'
			| 'America/Argentina/San_Juan'
			| 'America/Argentina/San_Luis'
			| 'America/Argentina/Tucuman'
			| 'America/Argentina/Ushuaia'
			| 'America/Aruba'
			| 'America/Asuncion'
			| 'America/Atikokan'
			| 'America/Atka'
			| 'America/Bahia'
			| 'America/Bahia_Banderas'
			| 'America/Barbados'
			| 'America/Belem'
			| 'America/Belize'
			| 'America/Blanc-Sablon'
			| 'America/Boa_Vista'
			| 'America/Bogota'
			| 'America/Boise'
			| 'America/Buenos_Aires'
			| 'America/Cambridge_Bay'
			| 'America/Campo_Grande'
			| 'America/Cancun'
			| 'America/Caracas'
			| 'America/Catamarca'
			| 'America/Cayenne'
			| 'America/Cayman'
			| 'America/Chicago'
			| 'America/Chihuahua'
			| 'America/Ciudad_Juarez'
			| 'America/Coral_Harbour'
			| 'America/Cordoba'
			| 'America/Costa_Rica'
			| 'America/Coyhaique'
			| 'America/Creston'
			| 'America/Cuiaba'
			| 'America/Curacao'
			| 'America/Danmarkshavn'
			| 'America/Dawson'
			| 'America/Dawson_Creek'
			| 'America/Denver'
			| 'America/Detroit'
			| 'America/Dominica'
			| 'America/Edmonton'
			| 'America/Eirunepe'
			| 'America/El_Salvador'
			| 'America/Ensenada'
			| 'America/Fort_Nelson'
			| 'America/Fort_Wayne'
			| 'America/Fortaleza'
			| 'America/Glace_Bay'
			| 'America/Godthab'
			| 'America/Goose_Bay'
			| 'America/Grand_Turk'
			| 'America/Grenada'
			| 'America/Guadeloupe'
			| 'America/Guatemala'
			| 'America/Guayaquil'
			| 'America/Guyana'
			| 'America/Halifax'
			| 'America/Havana'
			| 'America/Hermosillo'
			| 'America/Indiana/Indianapolis'
			| 'America/Indiana/Knox'
			| 'America/Indiana/Marengo'
			| 'America/Indiana/Petersburg'
			| 'America/Indiana/Tell_City'
			| 'America/Indiana/Vevay'
			| 'America/Indiana/Vincennes'
			| 'America/Indiana/Winamac'
			| 'America/Indianapolis'
			| 'America/Inuvik'
			| 'America/Iqaluit'
			| 'America/Jamaica'
			| 'America/Jujuy'
			| 'America/Juneau'
			| 'America/Kentucky/Louisville'
			| 'America/Kentucky/Monticello'
			| 'America/Knox_IN'
			| 'America/Kralendijk'
			| 'America/La_Paz'
			| 'America/Lima'
			| 'America/Los_Angeles'
			| 'America/Louisville'
			| 'America/Lower_Princes'
			| 'America/Maceio'
			| 'America/Managua'
			| 'America/Manaus'
			| 'America/Marigot'
			| 'America/Martinique'
			| 'America/Matamoros'
			| 'America/Mazatlan'
			| 'America/Mendoza'
			| 'America/Menominee'
			| 'America/Merida'
			| 'America/Metlakatla'
			| 'America/Mexico_City'
			| 'America/Miquelon'
			| 'America/Moncton'
			| 'America/Monterrey'
			| 'America/Montevideo'
			| 'America/Montreal'
			| 'America/Montserrat'
			| 'America/Nassau'
			| 'America/New_York'
			| 'America/Nipigon'
			| 'America/Nome'
			| 'America/Noronha'
			| 'America/North_Dakota/Beulah'
			| 'America/North_Dakota/Center'
			| 'America/North_Dakota/New_Salem'
			| 'America/Nuuk'
			| 'America/Ojinaga'
			| 'America/Panama'
			| 'America/Pangnirtung'
			| 'America/Paramaribo'
			| 'America/Phoenix'
			| 'America/Port-au-Prince'
			| 'America/Port_of_Spain'
			| 'America/Porto_Acre'
			| 'America/Porto_Velho'
			| 'America/Puerto_Rico'
			| 'America/Punta_Arenas'
			| 'America/Rainy_River'
			| 'America/Rankin_Inlet'
			| 'America/Recife'
			| 'America/Regina'
			| 'America/Resolute'
			| 'America/Rio_Branco'
			| 'America/Rosario'
			| 'America/Santa_Isabel'
			| 'America/Santarem'
			| 'America/Santiago'
			| 'America/Santo_Domingo'
			| 'America/Sao_Paulo'
			| 'America/Scoresbysund'
			| 'America/Shiprock'
			| 'America/Sitka'
			| 'America/St_Barthelemy'
			| 'America/St_Johns'
			| 'America/St_Kitts'
			| 'America/St_Lucia'
			| 'America/St_Thomas'
			| 'America/St_Vincent'
			| 'America/Swift_Current'
			| 'America/Tegucigalpa'
			| 'America/Thule'
			| 'America/Thunder_Bay'
			| 'America/Tijuana'
			| 'America/Toronto'
			| 'America/Tortola'
			| 'America/Vancouver'
			| 'America/Virgin'
			| 'America/Whitehorse'
			| 'America/Winnipeg'
			| 'America/Yakutat'
			| 'America/Yellowknife'
			| 'Antarctica/Casey'
			| 'Antarctica/Davis'
			| 'Antarctica/DumontDUrville'
			| 'Antarctica/Macquarie'
			| 'Antarctica/Mawson'
			| 'Antarctica/McMurdo'
			| 'Antarctica/Palmer'
			| 'Antarctica/Rothera'
			| 'Antarctica/South_Pole'
			| 'Antarctica/Syowa'
			| 'Antarctica/Troll'
			| 'Antarctica/Vostok'
			| 'Arctic/Longyearbyen'
			| 'Asia/Aden'
			| 'Asia/Almaty'
			| 'Asia/Amman'
			| 'Asia/Anadyr'
			| 'Asia/Aqtau'
			| 'Asia/Aqtobe'
			| 'Asia/Ashgabat'
			| 'Asia/Ashkhabad'
			| 'Asia/Atyrau'
			| 'Asia/Baghdad'
			| 'Asia/Bahrain'
			| 'Asia/Baku'
			| 'Asia/Bangkok'
			| 'Asia/Barnaul'
			| 'Asia/Beirut'
			| 'Asia/Bishkek'
			| 'Asia/Brunei'
			| 'Asia/Calcutta'
			| 'Asia/Chita'
			| 'Asia/Choibalsan'
			| 'Asia/Chongqing'
			| 'Asia/Chungking'
			| 'Asia/Colombo'
			| 'Asia/Dacca'
			| 'Asia/Damascus'
			| 'Asia/Dhaka'
			| 'Asia/Dili'
			| 'Asia/Dubai'
			| 'Asia/Dushanbe'
			| 'Asia/Famagusta'
			| 'Asia/Gaza'
			| 'Asia/Harbin'
			| 'Asia/Hebron'
			| 'Asia/Ho_Chi_Minh'
			| 'Asia/Hong_Kong'
			| 'Asia/Hovd'
			| 'Asia/Irkutsk'
			| 'Asia/Istanbul'
			| 'Asia/Jakarta'
			| 'Asia/Jayapura'
			| 'Asia/Jerusalem'
			| 'Asia/Kabul'
			| 'Asia/Kamchatka'
			| 'Asia/Karachi'
			| 'Asia/Kashgar'
			| 'Asia/Kathmandu'
			| 'Asia/Katmandu'
			| 'Asia/Khandyga'
			| 'Asia/Kolkata'
			| 'Asia/Krasnoyarsk'
			| 'Asia/Kuala_Lumpur'
			| 'Asia/Kuching'
			| 'Asia/Kuwait'
			| 'Asia/Macao'
			| 'Asia/Macau'
			| 'Asia/Magadan'
			| 'Asia/Makassar'
			| 'Asia/Manila'
			| 'Asia/Muscat'
			| 'Asia/Nicosia'
			| 'Asia/Novokuznetsk'
			| 'Asia/Novosibirsk'
			| 'Asia/Omsk'
			| 'Asia/Oral'
			| 'Asia/Phnom_Penh'
			| 'Asia/Pontianak'
			| 'Asia/Pyongyang'
			| 'Asia/Qatar'
			| 'Asia/Qostanay'
			| 'Asia/Qyzylorda'
			| 'Asia/Rangoon'
			| 'Asia/Riyadh'
			| 'Asia/Saigon'
			| 'Asia/Sakhalin'
			| 'Asia/Samarkand'
			| 'Asia/Seoul'
			| 'Asia/Shanghai'
			| 'Asia/Singapore'
			| 'Asia/Srednekolymsk'
			| 'Asia/Taipei'
			| 'Asia/Tashkent'
			| 'Asia/Tbilisi'
			| 'Asia/Tehran'
			| 'Asia/Tel_Aviv'
			| 'Asia/Thimbu'
			| 'Asia/Thimphu'
			| 'Asia/Tokyo'
			| 'Asia/Tomsk'
			| 'Asia/Ujung_Pandang'
			| 'Asia/Ulaanbaatar'
			| 'Asia/Ulan_Bator'
			| 'Asia/Urumqi'
			| 'Asia/Ust-Nera'
			| 'Asia/Vientiane'
			| 'Asia/Vladivostok'
			| 'Asia/Yakutsk'
			| 'Asia/Yangon'
			| 'Asia/Yekaterinburg'
			| 'Asia/Yerevan'
			| 'Atlantic/Azores'
			| 'Atlantic/Bermuda'
			| 'Atlantic/Canary'
			| 'Atlantic/Cape_Verde'
			| 'Atlantic/Faeroe'
			| 'Atlantic/Faroe'
			| 'Atlantic/Jan_Mayen'
			| 'Atlantic/Madeira'
			| 'Atlantic/Reykjavik'
			| 'Atlantic/South_Georgia'
			| 'Atlantic/St_Helena'
			| 'Atlantic/Stanley'
			| 'Australia/ACT'
			| 'Australia/Adelaide'
			| 'Australia/Brisbane'
			| 'Australia/Broken_Hill'
			| 'Australia/Canberra'
			| 'Australia/Currie'
			| 'Australia/Darwin'
			| 'Australia/Eucla'
			| 'Australia/Hobart'
			| 'Australia/LHI'
			| 'Australia/Lindeman'
			| 'Australia/Lord_Howe'
			| 'Australia/Melbourne'
			| 'Australia/NSW'
			| 'Australia/North'
			| 'Australia/Perth'
			| 'Australia/Queensland'
			| 'Australia/South'
			| 'Australia/Sydney'
			| 'Australia/Tasmania'
			| 'Australia/Victoria'
			| 'Australia/West'
			| 'Australia/Yancowinna'
			| 'Brazil/Acre'
			| 'Brazil/DeNoronha'
			| 'Brazil/East'
			| 'Brazil/West'
			| 'CET'
			| 'CST6CDT'
			| 'Canada/Atlantic'
			| 'Canada/Central'
			| 'Canada/Eastern'
			| 'Canada/Mountain'
			| 'Canada/Newfoundland'
			| 'Canada/Pacific'
			| 'Canada/Saskatchewan'
			| 'Canada/Yukon'
			| 'Chile/Continental'
			| 'Chile/EasterIsland'
			| 'Cuba'
			| 'EET'
			| 'EST'
			| 'EST5EDT'
			| 'Egypt'
			| 'Eire'
			| 'Etc/GMT'
			| 'Etc/GMT+0'
			| 'Etc/GMT+1'
			| 'Etc/GMT+10'
			| 'Etc/GMT+11'
			| 'Etc/GMT+12'
			| 'Etc/GMT+2'
			| 'Etc/GMT+3'
			| 'Etc/GMT+4'
			| 'Etc/GMT+5'
			| 'Etc/GMT+6'
			| 'Etc/GMT+7'
			| 'Etc/GMT+8'
			| 'Etc/GMT+9'
			| 'Etc/GMT-0'
			| 'Etc/GMT-1'
			| 'Etc/GMT-10'
			| 'Etc/GMT-11'
			| 'Etc/GMT-12'
			| 'Etc/GMT-13'
			| 'Etc/GMT-14'
			| 'Etc/GMT-2'
			| 'Etc/GMT-3'
			| 'Etc/GMT-4'
			| 'Etc/GMT-5'
			| 'Etc/GMT-6'
			| 'Etc/GMT-7'
			| 'Etc/GMT-8'
			| 'Etc/GMT-9'
			| 'Etc/GMT0'
			| 'Etc/Greenwich'
			| 'Etc/UCT'
			| 'Etc/UTC'
			| 'Etc/Universal'
			| 'Etc/Zulu'
			| 'Europe/Amsterdam'
			| 'Europe/Andorra'
			| 'Europe/Astrakhan'
			| 'Europe/Athens'
			| 'Europe/Belfast'
			| 'Europe/Belgrade'
			| 'Europe/Berlin'
			| 'Europe/Bratislava'
			| 'Europe/Brussels'
			| 'Europe/Bucharest'
			| 'Europe/Budapest'
			| 'Europe/Busingen'
			| 'Europe/Chisinau'
			| 'Europe/Copenhagen'
			| 'Europe/Dublin'
			| 'Europe/Gibraltar'
			| 'Europe/Guernsey'
			| 'Europe/Helsinki'
			| 'Europe/Isle_of_Man'
			| 'Europe/Istanbul'
			| 'Europe/Jersey'
			| 'Europe/Kaliningrad'
			| 'Europe/Kiev'
			| 'Europe/Kirov'
			| 'Europe/Kyiv'
			| 'Europe/Lisbon'
			| 'Europe/Ljubljana'
			| 'Europe/London'
			| 'Europe/Luxembourg'
			| 'Europe/Madrid'
			| 'Europe/Malta'
			| 'Europe/Mariehamn'
			| 'Europe/Minsk'
			| 'Europe/Monaco'
			| 'Europe/Moscow'
			| 'Europe/Nicosia'
			| 'Europe/Oslo'
			| 'Europe/Paris'
			| 'Europe/Podgorica'
			| 'Europe/Prague'
			| 'Europe/Riga'
			| 'Europe/Rome'
			| 'Europe/Samara'
			| 'Europe/San_Marino'
			| 'Europe/Sarajevo'
			| 'Europe/Saratov'
			| 'Europe/Simferopol'
			| 'Europe/Skopje'
			| 'Europe/Sofia'
			| 'Europe/Stockholm'
			| 'Europe/Tallinn'
			| 'Europe/Tirane'
			| 'Europe/Tiraspol'
			| 'Europe/Ulyanovsk'
			| 'Europe/Uzhgorod'
			| 'Europe/Vaduz'
			| 'Europe/Vatican'
			| 'Europe/Vienna'
			| 'Europe/Vilnius'
			| 'Europe/Volgograd'
			| 'Europe/Warsaw'
			| 'Europe/Zagreb'
			| 'Europe/Zaporozhye'
			| 'Europe/Zurich'
			| 'Factory'
			| 'GB'
			| 'GB-Eire'
			| 'GMT'
			| 'GMT+0'
			| 'GMT-0'
			| 'GMT0'
			| 'Greenwich'
			| 'HST'
			| 'Hongkong'
			| 'Iceland'
			| 'Indian/Antananarivo'
			| 'Indian/Chagos'
			| 'Indian/Christmas'
			| 'Indian/Cocos'
			| 'Indian/Comoro'
			| 'Indian/Kerguelen'
			| 'Indian/Mahe'
			| 'Indian/Maldives'
			| 'Indian/Mauritius'
			| 'Indian/Mayotte'
			| 'Indian/Reunion'
			| 'Iran'
			| 'Israel'
			| 'Jamaica'
			| 'Japan'
			| 'Kwajalein'
			| 'Libya'
			| 'MET'
			| 'MST'
			| 'MST7MDT'
			| 'Mexico/BajaNorte'
			| 'Mexico/BajaSur'
			| 'Mexico/General'
			| 'NZ'
			| 'NZ-CHAT'
			| 'Navajo'
			| 'PRC'
			| 'PST8PDT'
			| 'Pacific/Apia'
			| 'Pacific/Auckland'
			| 'Pacific/Bougainville'
			| 'Pacific/Chatham'
			| 'Pacific/Chuuk'
			| 'Pacific/Easter'
			| 'Pacific/Efate'
			| 'Pacific/Enderbury'
			| 'Pacific/Fakaofo'
			| 'Pacific/Fiji'
			| 'Pacific/Funafuti'
			| 'Pacific/Galapagos'
			| 'Pacific/Gambier'
			| 'Pacific/Guadalcanal'
			| 'Pacific/Guam'
			| 'Pacific/Honolulu'
			| 'Pacific/Johnston'
			| 'Pacific/Kanton'
			| 'Pacific/Kiritimati'
			| 'Pacific/Kosrae'
			| 'Pacific/Kwajalein'
			| 'Pacific/Majuro'
			| 'Pacific/Marquesas'
			| 'Pacific/Midway'
			| 'Pacific/Nauru'
			| 'Pacific/Niue'
			| 'Pacific/Norfolk'
			| 'Pacific/Noumea'
			| 'Pacific/Pago_Pago'
			| 'Pacific/Palau'
			| 'Pacific/Pitcairn'
			| 'Pacific/Pohnpei'
			| 'Pacific/Ponape'
			| 'Pacific/Port_Moresby'
			| 'Pacific/Rarotonga'
			| 'Pacific/Saipan'
			| 'Pacific/Samoa'
			| 'Pacific/Tahiti'
			| 'Pacific/Tarawa'
			| 'Pacific/Tongatapu'
			| 'Pacific/Truk'
			| 'Pacific/Wake'
			| 'Pacific/Wallis'
			| 'Pacific/Yap'
			| 'Poland'
			| 'Portugal'
			| 'ROC'
			| 'ROK'
			| 'Singapore'
			| 'Turkey'
			| 'UCT'
			| 'US/Alaska'
			| 'US/Aleutian'
			| 'US/Arizona'
			| 'US/Central'
			| 'US/East-Indiana'
			| 'US/Eastern'
			| 'US/Hawaii'
			| 'US/Indiana-Starke'
			| 'US/Michigan'
			| 'US/Mountain'
			| 'US/Pacific'
			| 'US/Samoa'
			| 'UTC'
			| 'Universal'
			| 'W-SU'
			| 'WET'
			| 'Zulu';
		/** Interval between two timestamps. */
		interval: PolarTimeIntervalInput;
		/** Filter by organization ID. */
		organization_id?: (string | Array<string>) | null;
		/** Filter by product ID. */
		product_id?: (string | Array<string>) | null;
		/** Filter by billing type. `recurring` will filter data corresponding to subscriptions creations or renewals. `one_time` will filter data corresponding to one-time purchases. */
		billing_type?:
			| (PolarProductBillingTypeInput | Array<PolarProductBillingTypeInput>)
			| null;
		/** Filter by customer ID. */
		customer_id?: (string | Array<string>) | null;
		/** List of metric slugs to focus on. When provided, only the queries needed for these metrics will be executed, improving performance. If not provided, all metrics are returned. */
		metrics?: Array<string> | null;
	};
	'metrics.getLimits': Record<string, never>;
	'orders.create': {
		/** Key-value object storing custom field values. */
		custom_field_data?: Record<string, (string | number | boolean) | null>;
		/** Key-value object allowing you to store additional information. The key must be a string with a maximum length of **40 characters**. The value must be either: * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean You can store up to **50… */
		metadata?: Record<string, string | number | boolean>;
		/** The ID of the organization the order belongs to. **Required unless you use an organization token.** The customer and product must belong to this organization. */
		organization_id?: string | null;
		/** The currency to charge in (ISO 4217, lowercase, e.g. `usd`). Defaults to the organization's default currency; specify it to force a different one, or when the product isn't priced in the organization's default currency. */
		currency?: string | null;
		/** A custom amount to charge, in the smallest currency unit. Overrides the product's price; defaults to the product's configured price (0 for free products). A positive amount must be at least the currency's minimum. Can't be combined with `units`. */
		amount?: number | null;
		/** The number of units to charge for. Required when the product has unit-based pricing, and rejected otherwise. The amount comes from the price's tiers. Can't be combined with `amount`. */
		units?: number | null;
		/** A custom description for the order's line item, shown on the invoice and receipt (e.g. `5,000 tokens`). Defaults to the product name. */
		description?: string | null;
		/** The ID of the customer the order is for. Must belong to the order's organization. */
		customer_id: string;
		/** The ID of the one-time product to charge for. Must belong to the order's organization. Only fixed-price, free and unit-based products are supported. */
		product_id: string;
	};
	'orders.export': {
		/** Filter by organization ID. */
		organization_id?: (string | Array<string>) | null;
		/** Filter by product ID. */
		product_id?: (string | Array<string>) | null;
		/** Filter by order status. */
		status?: (PolarOrderStatusInput | Array<PolarOrderStatusInput>) | null;
		/** Only include orders created after this date. Must include a UTC offset. */
		created_after?: string | null;
		/** Only include orders created before this date. Must include a UTC offset. */
		created_before?: string | null;
		/** Time zone used to render dates in the CSV. */
		timezone?: string;
		/** Columns to include in the CSV, in order. Defaults to email, created_at, product, net_amount, currency, status and invoice_number. */
		columns?:
			| (PolarOrderExportColumnInput | Array<PolarOrderExportColumnInput>)
			| null;
	};
	'orders.finalize': {
		/** The order ID. */
		id: string;
		/** ID of the payment method to charge. Must belong to the order's customer. Falls back to the customer's default payment method when unset. */
		payment_method_id?: string | null;
	};
	'orders.generateInvoice': {
		/** The order ID. */
		id: string;
	};
	'orders.get': {
		/** The order ID. */
		id: string;
	};
	'orders.getInvoice': {
		/** The order ID. */
		id: string;
	};
	'orders.getReceipt': {
		/** The order ID. */
		id: string;
	};
	'orders.list': {
		/** Filter by organization ID. */
		organization_id?: (string | Array<string>) | null;
		/** Filter by product ID. */
		product_id?: (string | Array<string>) | null;
		/** Filter by product billing type. `recurring` will filter data corresponding to subscriptions creations or renewals. `one_time` will filter data corresponding to one-time purchases. */
		product_billing_type?:
			| (PolarProductBillingTypeInput | Array<PolarProductBillingTypeInput>)
			| null;
		/** Filter by discount ID. */
		discount_id?: (string | Array<string>) | null;
		/** Filter by customer ID. */
		customer_id?: (string | Array<string>) | null;
		/** Filter by customer external ID. */
		external_customer_id?: (string | Array<string>) | null;
		/** Filter by checkout ID. */
		checkout_id?: (string | Array<string>) | null;
		/** Filter by subscription ID. */
		subscription_id?: (string | Array<string>) | null;
		/** Filter by order status. */
		status?: (PolarOrderStatusInput | Array<PolarOrderStatusInput>) | null;
		/** Only include orders created after this date */
		created_after?: string | null;
		/** Only include orders created before this date */
		created_before?: string | null;
		/** Page number, defaults to 1. */
		page?: number;
		/** Size of a page, defaults to 10. Maximum is 100. */
		limit?: number;
		/** Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order. */
		sorting?: Array<PolarOrderSortPropertyInput> | null;
		/** Filter by metadata key-value pairs. It uses the `deepObject` style, e.g. `?metadata[key]=value`. */
		metadata?: PolarMetadataQueryInput;
	};
	'orders.update': {
		/** The order ID. */
		id: string;
		/** The name of the customer that should appear on the invoice. */
		billing_name?: string | null;
		/** The address of the customer that should appear on the invoice. Address fields used for tax calculation can only be updated on draft orders. */
		billing_address?: PolarAddressInputInput | null;
	};
	'organizations.create': {
		name: string;
		slug: string;
		avatar_url?: string | null;
		legal_entity?:
			| (
					| PolarOrganizationIndividualLegalEntitySchemaInput
					| PolarOrganizationCompanyLegalEntitySchemaInput
			  )
			| null;
		/** Public support email. */
		email?: string | null;
		/** Official website of the organization. */
		website?: string | null;
		/** Link to social profiles. */
		socials?: Array<PolarOrganizationSocialLinkInput> | null;
		/** Additional, private, business details Polar needs about active organizations for compliance (KYC). */
		details?: PolarOrganizationDetailsInput | null;
		/** Two-letter country code (ISO 3166-1 alpha-2). */
		country?:
			| 'AD'
			| 'AE'
			| 'AF'
			| 'AG'
			| 'AI'
			| 'AL'
			| 'AM'
			| 'AO'
			| 'AQ'
			| 'AR'
			| 'AS'
			| 'AT'
			| 'AU'
			| 'AW'
			| 'AX'
			| 'AZ'
			| 'BA'
			| 'BB'
			| 'BD'
			| 'BE'
			| 'BF'
			| 'BG'
			| 'BH'
			| 'BI'
			| 'BJ'
			| 'BL'
			| 'BM'
			| 'BN'
			| 'BO'
			| 'BQ'
			| 'BR'
			| 'BS'
			| 'BT'
			| 'BV'
			| 'BW'
			| 'BY'
			| 'BZ'
			| 'CA'
			| 'CC'
			| 'CD'
			| 'CF'
			| 'CG'
			| 'CH'
			| 'CI'
			| 'CK'
			| 'CL'
			| 'CM'
			| 'CN'
			| 'CO'
			| 'CR'
			| 'CV'
			| 'CW'
			| 'CX'
			| 'CY'
			| 'CZ'
			| 'DE'
			| 'DJ'
			| 'DK'
			| 'DM'
			| 'DO'
			| 'DZ'
			| 'EC'
			| 'EE'
			| 'EG'
			| 'EH'
			| 'ER'
			| 'ES'
			| 'ET'
			| 'FI'
			| 'FJ'
			| 'FK'
			| 'FM'
			| 'FO'
			| 'FR'
			| 'GA'
			| 'GB'
			| 'GD'
			| 'GE'
			| 'GF'
			| 'GG'
			| 'GH'
			| 'GI'
			| 'GL'
			| 'GM'
			| 'GN'
			| 'GP'
			| 'GQ'
			| 'GR'
			| 'GS'
			| 'GT'
			| 'GU'
			| 'GW'
			| 'GY'
			| 'HK'
			| 'HM'
			| 'HN'
			| 'HR'
			| 'HT'
			| 'HU'
			| 'ID'
			| 'IE'
			| 'IL'
			| 'IM'
			| 'IN'
			| 'IO'
			| 'IQ'
			| 'IS'
			| 'IT'
			| 'JE'
			| 'JM'
			| 'JO'
			| 'JP'
			| 'KE'
			| 'KG'
			| 'KH'
			| 'KI'
			| 'KM'
			| 'KN'
			| 'KR'
			| 'KW'
			| 'KY'
			| 'KZ'
			| 'LA'
			| 'LB'
			| 'LC'
			| 'LI'
			| 'LK'
			| 'LR'
			| 'LS'
			| 'LT'
			| 'LU'
			| 'LV'
			| 'LY'
			| 'MA'
			| 'MC'
			| 'MD'
			| 'ME'
			| 'MF'
			| 'MG'
			| 'MH'
			| 'MK'
			| 'ML'
			| 'MM'
			| 'MN'
			| 'MO'
			| 'MP'
			| 'MQ'
			| 'MR'
			| 'MS'
			| 'MT'
			| 'MU'
			| 'MV'
			| 'MW'
			| 'MX'
			| 'MY'
			| 'MZ'
			| 'NA'
			| 'NC'
			| 'NE'
			| 'NF'
			| 'NG'
			| 'NI'
			| 'NL'
			| 'NO'
			| 'NP'
			| 'NR'
			| 'NU'
			| 'NZ'
			| 'OM'
			| 'PA'
			| 'PE'
			| 'PF'
			| 'PG'
			| 'PH'
			| 'PK'
			| 'PL'
			| 'PM'
			| 'PN'
			| 'PR'
			| 'PS'
			| 'PT'
			| 'PW'
			| 'PY'
			| 'QA'
			| 'RE'
			| 'RO'
			| 'RS'
			| 'RW'
			| 'SA'
			| 'SB'
			| 'SC'
			| 'SD'
			| 'SE'
			| 'SG'
			| 'SH'
			| 'SI'
			| 'SJ'
			| 'SK'
			| 'SL'
			| 'SM'
			| 'SN'
			| 'SO'
			| 'SR'
			| 'SS'
			| 'ST'
			| 'SV'
			| 'SX'
			| 'SZ'
			| 'TC'
			| 'TD'
			| 'TF'
			| 'TG'
			| 'TH'
			| 'TJ'
			| 'TK'
			| 'TL'
			| 'TM'
			| 'TN'
			| 'TO'
			| 'TR'
			| 'TT'
			| 'TV'
			| 'TW'
			| 'TZ'
			| 'UA'
			| 'UG'
			| 'UM'
			| 'US'
			| 'UY'
			| 'UZ'
			| 'VA'
			| 'VC'
			| 'VE'
			| 'VG'
			| 'VI'
			| 'VN'
			| 'VU'
			| 'WF'
			| 'WS'
			| 'YE'
			| 'YT'
			| 'ZA'
			| 'ZM'
			| 'ZW'
			| null;
		feature_settings?: PolarOrganizationFeatureSettingsUpdateInput | null;
		subscription_settings?: PolarOrganizationSubscriptionSettingsInput | null;
		customer_email_settings?: PolarOrganizationCustomerEmailSettingsInput | null;
		customer_portal_settings?: PolarOrganizationCustomerPortalSettingsInput | null;
		/** Default presentment currency for the organization */
		default_presentment_currency?: PolarPresentmentCurrencyInput;
		/** Default tax behavior applied on products. */
		default_tax_behavior?: PolarTaxBehaviorOptionInput;
	};
	'organizations.get': {
		/** The organization ID. */
		id: string;
	};
	'organizations.list': {
		/** Filter by slug. */
		slug?: string | null;
		/** Page number, defaults to 1. */
		page?: number;
		/** Size of a page, defaults to 10. Maximum is 100. */
		limit?: number;
		/** Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order. */
		sorting?: Array<PolarOrganizationSortPropertyInput> | null;
	};
	'organizations.update': {
		/** The organization ID. */
		id: string;
		name?: string | null;
		avatar_url?: string | null;
		/** Public support email. */
		email?: string | null;
		/** Official website of the organization. */
		website?: string | null;
		/** Links to social profiles. */
		socials?: Array<PolarOrganizationSocialLinkInput> | null;
		/** Additional, private, business details Polar needs about active organizations for compliance (KYC). */
		details?: PolarOrganizationDetailsInput | null;
		/** Two-letter country code (ISO 3166-1 alpha-2). */
		country?:
			| 'AD'
			| 'AE'
			| 'AF'
			| 'AG'
			| 'AI'
			| 'AL'
			| 'AM'
			| 'AO'
			| 'AQ'
			| 'AR'
			| 'AS'
			| 'AT'
			| 'AU'
			| 'AW'
			| 'AX'
			| 'AZ'
			| 'BA'
			| 'BB'
			| 'BD'
			| 'BE'
			| 'BF'
			| 'BG'
			| 'BH'
			| 'BI'
			| 'BJ'
			| 'BL'
			| 'BM'
			| 'BN'
			| 'BO'
			| 'BQ'
			| 'BR'
			| 'BS'
			| 'BT'
			| 'BV'
			| 'BW'
			| 'BY'
			| 'BZ'
			| 'CA'
			| 'CC'
			| 'CD'
			| 'CF'
			| 'CG'
			| 'CH'
			| 'CI'
			| 'CK'
			| 'CL'
			| 'CM'
			| 'CN'
			| 'CO'
			| 'CR'
			| 'CV'
			| 'CW'
			| 'CX'
			| 'CY'
			| 'CZ'
			| 'DE'
			| 'DJ'
			| 'DK'
			| 'DM'
			| 'DO'
			| 'DZ'
			| 'EC'
			| 'EE'
			| 'EG'
			| 'EH'
			| 'ER'
			| 'ES'
			| 'ET'
			| 'FI'
			| 'FJ'
			| 'FK'
			| 'FM'
			| 'FO'
			| 'FR'
			| 'GA'
			| 'GB'
			| 'GD'
			| 'GE'
			| 'GF'
			| 'GG'
			| 'GH'
			| 'GI'
			| 'GL'
			| 'GM'
			| 'GN'
			| 'GP'
			| 'GQ'
			| 'GR'
			| 'GS'
			| 'GT'
			| 'GU'
			| 'GW'
			| 'GY'
			| 'HK'
			| 'HM'
			| 'HN'
			| 'HR'
			| 'HT'
			| 'HU'
			| 'ID'
			| 'IE'
			| 'IL'
			| 'IM'
			| 'IN'
			| 'IO'
			| 'IQ'
			| 'IS'
			| 'IT'
			| 'JE'
			| 'JM'
			| 'JO'
			| 'JP'
			| 'KE'
			| 'KG'
			| 'KH'
			| 'KI'
			| 'KM'
			| 'KN'
			| 'KR'
			| 'KW'
			| 'KY'
			| 'KZ'
			| 'LA'
			| 'LB'
			| 'LC'
			| 'LI'
			| 'LK'
			| 'LR'
			| 'LS'
			| 'LT'
			| 'LU'
			| 'LV'
			| 'LY'
			| 'MA'
			| 'MC'
			| 'MD'
			| 'ME'
			| 'MF'
			| 'MG'
			| 'MH'
			| 'MK'
			| 'ML'
			| 'MM'
			| 'MN'
			| 'MO'
			| 'MP'
			| 'MQ'
			| 'MR'
			| 'MS'
			| 'MT'
			| 'MU'
			| 'MV'
			| 'MW'
			| 'MX'
			| 'MY'
			| 'MZ'
			| 'NA'
			| 'NC'
			| 'NE'
			| 'NF'
			| 'NG'
			| 'NI'
			| 'NL'
			| 'NO'
			| 'NP'
			| 'NR'
			| 'NU'
			| 'NZ'
			| 'OM'
			| 'PA'
			| 'PE'
			| 'PF'
			| 'PG'
			| 'PH'
			| 'PK'
			| 'PL'
			| 'PM'
			| 'PN'
			| 'PR'
			| 'PS'
			| 'PT'
			| 'PW'
			| 'PY'
			| 'QA'
			| 'RE'
			| 'RO'
			| 'RS'
			| 'RW'
			| 'SA'
			| 'SB'
			| 'SC'
			| 'SD'
			| 'SE'
			| 'SG'
			| 'SH'
			| 'SI'
			| 'SJ'
			| 'SK'
			| 'SL'
			| 'SM'
			| 'SN'
			| 'SO'
			| 'SR'
			| 'SS'
			| 'ST'
			| 'SV'
			| 'SX'
			| 'SZ'
			| 'TC'
			| 'TD'
			| 'TF'
			| 'TG'
			| 'TH'
			| 'TJ'
			| 'TK'
			| 'TL'
			| 'TM'
			| 'TN'
			| 'TO'
			| 'TR'
			| 'TT'
			| 'TV'
			| 'TW'
			| 'TZ'
			| 'UA'
			| 'UG'
			| 'UM'
			| 'US'
			| 'UY'
			| 'UZ'
			| 'VA'
			| 'VC'
			| 'VE'
			| 'VG'
			| 'VI'
			| 'VN'
			| 'VU'
			| 'WF'
			| 'WS'
			| 'YE'
			| 'YT'
			| 'ZA'
			| 'ZM'
			| 'ZW'
			| null;
		feature_settings?: PolarOrganizationFeatureSettingsUpdateInput | null;
		subscription_settings?: PolarOrganizationSubscriptionSettingsInput | null;
		customer_email_settings?: PolarOrganizationCustomerEmailSettingsInput | null;
		customer_portal_settings?: PolarOrganizationCustomerPortalSettingsInput | null;
		dispute_settings?: PolarOrganizationDisputeSettingsUpdateInput | null;
		/** Default presentment currency for the organization */
		default_presentment_currency?: PolarPresentmentCurrencyInput | null;
		/** Default tax behavior applied on products. */
		default_tax_behavior?: PolarTaxBehaviorOptionInput | null;
		/** Whether members must access this organization through its SSO connection. Turning this on requires an active SSO session for this organization and at least one enabled SSO connection. */
		sso_enforced?: boolean | null;
		embed_hosts?: Array<string> | null;
	};
	'payments.get': {
		/** The payment ID. */
		id: string;
	};
	'payments.list': {
		/** Filter by organization ID. */
		organization_id?: (string | Array<string>) | null;
		/** Filter by checkout ID. */
		checkout_id?: (string | Array<string>) | null;
		/** Filter by order ID. */
		order_id?: (string | Array<string>) | null;
		/** Filter by customer ID. */
		customer_id?: (string | Array<string>) | null;
		/** Filter by payment status. */
		status?: (PolarPaymentStatusInput | Array<PolarPaymentStatusInput>) | null;
		/** Filter by payment method. */
		method?: (string | Array<string>) | null;
		/** Filter by customer email. */
		customer_email?: (string | Array<string>) | null;
		/** Page number, defaults to 1. */
		page?: number;
		/** Size of a page, defaults to 10. Maximum is 100. */
		limit?: number;
		/** Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order. */
		sorting?: Array<PolarPaymentSortPropertyInput> | null;
	};
	'products.create': {
		/** Key-value object allowing you to store additional information. The key must be a string with a maximum length of **40 characters**. The value must be either: * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean You can store up to **50… */
		metadata?: Record<string, string | number | boolean>;
		/** The name of the product. */
		name: string;
		/** The description of the product. */
		description?: string | null;
		/** The visibility of the product. */
		visibility?: PolarProductVisibilityInput;
		/** List of available prices for this product. It may combine at most one fixed price with one seat-based price (billed as `fixed + seat_charge`), or contain a single custom or free price, plus any number of metered prices. A free price cannot be combined with other prices, and a custom price cannot… */
		prices: Array<
			| PolarProductPriceFixedCreateInput
			| PolarProductPriceCustomCreateInput
			| PolarProductPriceSeatBasedCreateInput
			| PolarProductPriceUnitBasedCreateInput
			| PolarProductPriceMeteredUnitCreateInput
			| PolarProductPriceMeteredTiersCreateInput
		>;
		/** List of file IDs. Each one must be on the same organization as the product, of type `product_media` and correctly uploaded. */
		medias?: Array<string> | null;
		/** List of custom fields to attach. */
		attached_custom_fields?: Array<PolarAttachedCustomFieldCreateInput>;
		/** The ID of the organization owning the product. **Required unless you use an organization token.** */
		organization_id?: string | null;
		/** The interval unit for the trial period. */
		trial_interval?: PolarTrialIntervalInput | null;
		/** The number of interval units for the trial period. */
		trial_interval_count?: number | null;
		recurring_interval?: PolarRecurringIntervalInput | null;
		recurring_interval_count?: number | null;
		/** Optional meter cycle, independent of the billing interval. When set, overage settlement, meter resets and meter-credit grants run on this cadence rather than the billing interval — e.g. yearly billing with monthly credits. It must evenly divide the billing interval. If `None`, metered concerns… */
		meter_interval?: PolarRecurringIntervalInput | null;
		/** Number of meter interval units. Defaults to 1 when `meter_interval` is set. Ignored when `meter_interval` is `None`. */
		meter_interval_count?: number | null;
	};
	'products.delete': {
		/** The product ID. */
		id: string;
	};
	'products.get': {
		/** The product ID. */
		id: string;
	};
	'products.list': {
		/** Filter by product ID. */
		id?: (string | Array<string>) | null;
		/** Filter by organization ID. */
		organization_id?: (string | Array<string>) | null;
		/** Filter by product name. */
		query?: string | null;
		/** Filter on archived products. */
		is_archived?: boolean | null;
		/** Filter on recurring products. If `true`, only subscriptions tiers are returned. If `false`, only one-time purchase products are returned. */
		is_recurring?: boolean | null;
		/** Filter products granting specific benefit. */
		benefit_id?: (string | Array<string>) | null;
		/** Filter by visibility. */
		visibility?: Array<PolarProductVisibilityInput> | null;
		/** Page number, defaults to 1. */
		page?: number;
		/** Size of a page, defaults to 10. Maximum is 100. */
		limit?: number;
		/** Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order. */
		sorting?: Array<PolarProductSortPropertyInput> | null;
		/** Filter by metadata key-value pairs. It uses the `deepObject` style, e.g. `?metadata[key]=value`. */
		metadata?: PolarMetadataQueryInput;
	};
	'products.update': {
		/** The product ID. */
		id: string;
		/** Key-value object allowing you to store additional information. The key must be a string with a maximum length of **40 characters**. The value must be either: * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean You can store up to **50… */
		metadata?: Record<string, string | number | boolean>;
		/** The interval unit for the trial period. */
		trial_interval?: PolarTrialIntervalInput | null;
		/** The number of interval units for the trial period. */
		trial_interval_count?: number | null;
		name?: string | null;
		/** The description of the product. */
		description?: string | null;
		/** Whether the product is archived. If `true`, the product won't be available for purchase anymore. Existing customers will still have access to their benefits, and subscriptions will continue normally. */
		is_archived?: boolean | null;
		/** The visibility of the product. */
		visibility?: PolarProductVisibilityInput | null;
		/** List of available prices for this product. If you want to keep existing prices, include them in the list as an `ExistingProductPrice` object. */
		prices?: Array<
			| PolarExistingProductPriceInput
			| (
					| PolarProductPriceFixedCreateInput
					| PolarProductPriceCustomCreateInput
					| PolarProductPriceSeatBasedCreateInput
					| PolarProductPriceUnitBasedCreateInput
					| PolarProductPriceMeteredUnitCreateInput
					| PolarProductPriceMeteredTiersCreateInput
			  )
		> | null;
		/** List of file IDs. Each one must be on the same organization as the product, of type `product_media` and correctly uploaded. */
		medias?: Array<string> | null;
		attached_custom_fields?: Array<PolarAttachedCustomFieldCreateInput> | null;
		/** The recurring interval of the product. If `None`, the product is a one-time purchase. **Can only be set on legacy recurring products. Once set, it can't be changed.** */
		recurring_interval?: PolarRecurringIntervalInput | null;
		/** Number of interval units of the subscription. If this is set to 1 the charge will happen every interval (e.g. every month), if set to 2 it will be every other month, and so on. Once set, it can't be changed.** */
		recurring_interval_count?: number | null;
	};
	'products.updateBenefits': {
		/** The product ID. */
		id: string;
		/** List of benefit IDs. Each one must be on the same organization as the product. */
		benefits: Array<string>;
	};
	'refunds.create': {
		/** Key-value object allowing you to store additional information. The key must be a string with a maximum length of **40 characters**. The value must be either: * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean You can store up to **50… */
		metadata?: Record<string, string | number | boolean>;
		order_id: string;
		/** Reason for the refund. */
		reason:
			| 'duplicate'
			| 'fraudulent'
			| 'customer_request'
			| 'service_disruption'
			| 'satisfaction_guarantee'
			| 'other';
		/** Amount to refund in cents. Minimum is 1. */
		amount: number;
		/** An internal comment about the refund. */
		comment?: string | null;
		/** Should this refund trigger the associated customer benefits to be revoked? **Note:** Only allowed in case the `order` is a one-time purchase. Subscriptions automatically revoke customer benefits once the subscription itself is revoked, i.e fully canceled. */
		revoke_benefits?: boolean;
	};
	'refunds.list': {
		/** Filter by refund ID. */
		id?: (string | Array<string>) | null;
		/** Filter by organization ID. */
		organization_id?: (string | Array<string>) | null;
		/** Filter by order ID. */
		order_id?: (string | Array<string>) | null;
		/** Filter by subscription ID. */
		subscription_id?: (string | Array<string>) | null;
		/** Filter by customer ID. */
		customer_id?: (string | Array<string>) | null;
		/** Filter by customer external ID. */
		external_customer_id?: (string | Array<string>) | null;
		/** Filter by `succeeded`. */
		succeeded?: boolean | null;
		/** Page number, defaults to 1. */
		page?: number;
		/** Size of a page, defaults to 10. Maximum is 100. */
		limit?: number;
		/** Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order. */
		sorting?: Array<PolarRefundSortPropertyInput> | null;
	};
	'subscriptions.create': {
		/** Key-value object allowing you to store additional information. The key must be a string with a maximum length of **40 characters**. The value must be either: * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean You can store up to **50… */
		metadata?: Record<string, string | number | boolean>;
		/** The ID of the recurring product to subscribe to. Must be a free product, otherwise the customer should go through a checkout flow. */
		product_id: string;
		/** The ID of the customer to create the subscription for. */
		customer_id?: string;
		/** The ID of the customer in your system to create the subscription for. It must already exist in Polar. */
		external_customer_id?: string;
	};
	'subscriptions.get': {
		/** The subscription ID. */
		id: string;
	};
	'subscriptions.list': {
		/** Filter by organization ID. */
		organization_id?: (string | Array<string>) | null;
		/** Filter by product ID. */
		product_id?: (string | Array<string>) | null;
		/** Filter by customer ID. */
		customer_id?: (string | Array<string>) | null;
		/** Filter by customer external ID. */
		external_customer_id?: (string | Array<string>) | null;
		/** Filter by discount ID. */
		discount_id?: (string | Array<string>) | null;
		/** Filter by subscription status. */
		status?:
			| (PolarSubscriptionStatusInput | Array<PolarSubscriptionStatusInput>)
			| null;
		/** Filter by subscriptions that are set to cancel at period end. */
		cancel_at_period_end?: boolean | null;
		/** Filter by customer cancellation reason. */
		customer_cancellation_reason?:
			| (
					| PolarCustomerCancellationReasonInput
					| Array<PolarCustomerCancellationReasonInput>
			  )
			| null;
		/** Filter by cancellation date (after or equal to). */
		canceled_at_after?: string | null;
		/** Filter by cancellation date (before or equal to). */
		canceled_at_before?: string | null;
		/** Only include subscriptions started after this date. */
		started_after?: string | null;
		/** Only include subscriptions started before this date. */
		started_before?: string | null;
		/** Page number, defaults to 1. */
		page?: number;
		/** Size of a page, defaults to 10. Maximum is 100. */
		limit?: number;
		/** Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order. */
		sorting?: Array<PolarSubscriptionSortPropertyInput> | null;
		/** Filter by metadata key-value pairs. It uses the `deepObject` style, e.g. `?metadata[key]=value`. */
		metadata?: PolarMetadataQueryInput;
	};
	'subscriptions.revoke': {
		/** The subscription ID. */
		id: string;
	};
	'subscriptions.update': {
		/** The subscription ID. */
		id: string;
		/** Key-value object allowing you to store additional information. The key must be a string with a maximum length of **40 characters**. The value must be either: * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean You can store up to **50… */
		metadata?: Record<string, string | number | boolean>;
		/** Update subscription to another product. */
		product_id?: string | null;
		/** Determine how to handle the proration billing. If not provided, will use the default organization setting. */
		proration_behavior?: PolarSubscriptionProrationBehaviorInput | null;
		/** Update the subscription to apply a new discount. If set to `null`, the discount will be removed. The change will be applied on the next billing cycle. */
		discount_id?: string | null;
		/** Set or extend the trial period of the subscription. If set to `now`, the trial will end immediately and the first billing cycle will be charged synchronously. The subscription remains trialing if the payment fails. */
		trial_end?: (string | 'now') | null;
		/** Update the number of seats for this subscription. */
		seats?: number;
		/** Update the number of units for this subscription. */
		units?: number;
		/** Set a new date for the end of the current billing period. The subscription will renew on this date. The new date can be earlier or later than the current period end, as long as it's in the future. If the subscription is set to cancel at the end of the period, it'll end on this new date instead.… */
		current_billing_period_end?: string;
		/** Customer reason for cancellation. Helpful to monitor reasons behind churn for future improvements. Only set this in case your own service is requesting the reason from the customer. Or you know based on direct conversations, i.e support, with the customer. * `too_expensive`: Too expensive for… */
		customer_cancellation_reason?: PolarCustomerCancellationReasonInput | null;
		/** Customer feedback and why they decided to cancel. **IMPORTANT:** Do not use this to store internal notes! It's intended to be input from the customer and is therefore also available in their Polar purchases library. Only set this in case your own service is requesting the reason from the… */
		customer_cancellation_comment?: string | null;
		/** Cancel an active subscription once the current period ends. Or uncancel a subscription currently set to be revoked at period end. */
		cancel_at_period_end?: boolean;
		/** Cancel and revoke an active subscription immediately */
		revoke?: true;
		/** Pause an active subscription at the end of the current period. Or cancel a scheduled pause on a subscription set to be paused at period end. */
		pause_at_period_end?: boolean;
		/** Date at which the paused subscription should automatically resume. If not set, the subscription stays paused until it is resumed manually. Must be after the current period end. */
		resumes_at?: string | null;
		/** Resume a paused subscription immediately, starting a new billing period and charging the customer. */
		resume?: true;
		/** Clear the pending subscription update. Set to null to remove scheduled changes. */
		pending_update?: null;
	};
	'webhookDeliveries.list': {
		/** Filter by webhook endpoint ID. */
		endpoint_id?: (string | Array<string>) | null;
		/** Filter deliveries after this timestamp. */
		start_timestamp?: string | null;
		/** Filter deliveries before this timestamp. */
		end_timestamp?: string | null;
		/** Filter by delivery success status. */
		succeeded?: boolean | null;
		/** Query to filter webhook deliveries. */
		query?: string | null;
		/** Filter by HTTP response code class (2xx, 3xx, 4xx, 5xx). */
		http_code_class?: '2xx' | '3xx' | '4xx' | '5xx' | null;
		/** Filter by webhook event type. */
		event_type?:
			| (PolarWebhookEventTypeInput | Array<PolarWebhookEventTypeInput>)
			| null;
		/** Page number, defaults to 1. */
		page?: number;
		/** Size of a page, defaults to 10. Maximum is 100. */
		limit?: number;
	};
	'webhookEndpoints.create': {
		/** The URL where the webhook events will be sent. */
		url: string;
		/** An optional name for the webhook endpoint to help organize and identify it. */
		name?: string | null;
		/** The API version that'll be used in event payloads. */
		api_version?: '2026-04' | '2026-10';
		/** The format of the webhook payload. */
		format: 'raw' | 'discord' | 'slack';
		/** The events that will trigger the webhook. */
		events: Array<PolarWebhookEventTypeInput>;
		/** The organization ID associated with the webhook endpoint. **Required unless you use an organization token.** */
		organization_id?: string | null;
	};
	'webhookEndpoints.delete': {
		/** The webhook endpoint ID. */
		id: string;
	};
	'webhookEndpoints.get': {
		/** The webhook endpoint ID. */
		id: string;
	};
	'webhookEndpoints.list': {
		/** Filter by organization ID. */
		organization_id?: (string | Array<string>) | null;
		/** Page number, defaults to 1. */
		page?: number;
		/** Size of a page, defaults to 10. Maximum is 100. */
		limit?: number;
	};
	'webhookEndpoints.resetSecret': {
		/** The webhook endpoint ID. */
		id: string;
	};
	'webhookEndpoints.update': {
		/** The webhook endpoint ID. */
		id: string;
		url?: string | null;
		/** An optional name for the webhook endpoint. Set to `null` to clear it. */
		name?: string | null;
		/** The API version that'll be used in event payloads. */
		api_version?: '2026-04' | '2026-10' | null;
		format?: 'raw' | 'discord' | 'slack' | null;
		events?: Array<PolarWebhookEventTypeInput> | null;
		/** Whether the webhook endpoint is enabled. */
		enabled?: boolean | null;
	};
	'webhookEvents.redeliver': {
		/** The webhook event ID. */
		id: string;
	};
};

/** A 2xx answered with no body: a success on every route (Y105). */
export type PolarEmptyAnswer = {
	/** Polar accepted the call; it answered with no body. */
	success: true;
};

export type PolarOperationOutputs = {
	'benefitGrants.list': PolarListResourceBenefitGrant | PolarEmptyAnswer;
	'benefits.create': PolarBenefit | PolarEmptyAnswer;
	'benefits.delete': {
		/** Polar accepted the call; it answered with no body. */
		success: true;
	};
	'benefits.get': PolarBenefit | PolarEmptyAnswer;
	'benefits.list': PolarListResourceBenefit | PolarEmptyAnswer;
	'benefits.listFiles':
		| PolarListResourceBenefitDownloadableFile
		| PolarEmptyAnswer;
	'benefits.listGrants': PolarListResourceBenefitGrant | PolarEmptyAnswer;
	'benefits.update': PolarBenefit | PolarEmptyAnswer;
	'checkoutLinks.create': PolarCheckoutLink | PolarEmptyAnswer;
	'checkoutLinks.delete': {
		/** Polar accepted the call; it answered with no body. */
		success: true;
	};
	'checkoutLinks.get': PolarCheckoutLink | PolarEmptyAnswer;
	'checkoutLinks.list': PolarListResourceCheckoutLink | PolarEmptyAnswer;
	'checkoutLinks.update': PolarCheckoutLink | PolarEmptyAnswer;
	'checkouts.create': PolarCheckout | PolarEmptyAnswer;
	'checkouts.get': PolarCheckout | PolarEmptyAnswer;
	'checkouts.list': PolarListResourceCheckout | PolarEmptyAnswer;
	'checkouts.update': PolarCheckout | PolarEmptyAnswer;
	'customFields.create': PolarCustomField | PolarEmptyAnswer;
	'customFields.delete': {
		/** Polar accepted the call; it answered with no body. */
		success: true;
	};
	'customFields.get': PolarCustomField | PolarEmptyAnswer;
	'customFields.list': PolarListResourceCustomField | PolarEmptyAnswer;
	'customFields.update': PolarCustomField | PolarEmptyAnswer;
	'customerMeters.get': PolarCustomerMeter | PolarEmptyAnswer;
	'customerMeters.list': PolarListResourceCustomerMeter | PolarEmptyAnswer;
	'customerSeats.assign': PolarCustomerSeat | PolarEmptyAnswer;
	'customerSeats.list': PolarSeatsList | PolarEmptyAnswer;
	'customerSeats.resendInvitation': PolarCustomerSeat | PolarEmptyAnswer;
	'customerSeats.revoke': PolarCustomerSeat | PolarEmptyAnswer;
	'customerSessions.create': PolarCustomerSession | PolarEmptyAnswer;
	'customers.create': PolarCustomer | PolarEmptyAnswer;
	'customers.delete': {
		/** Polar accepted the call; it answered with no body. */
		success: true;
	};
	'customers.deleteByExternalId': {
		/** Polar accepted the call; it answered with no body. */
		success: true;
	};
	'customers.get': PolarCustomer | PolarEmptyAnswer;
	'customers.getByExternalId': PolarCustomer | PolarEmptyAnswer;
	'customers.getState': PolarCustomerState | PolarEmptyAnswer;
	'customers.getStateByExternalId': PolarCustomerState | PolarEmptyAnswer;
	'customers.list': PolarListResourceCustomer | PolarEmptyAnswer;
	'customers.listPaymentMethods':
		| PolarListResourcePaymentMethod
		| PolarEmptyAnswer;
	'customers.listPaymentMethodsByExternalId':
		| PolarListResourcePaymentMethod
		| PolarEmptyAnswer;
	'customers.update': PolarCustomer | PolarEmptyAnswer;
	'customers.updateByExternalId': PolarCustomer | PolarEmptyAnswer;
	'discounts.create': PolarDiscount | PolarEmptyAnswer;
	'discounts.delete': {
		/** Polar accepted the call; it answered with no body. */
		success: true;
	};
	'discounts.get': PolarDiscount | PolarEmptyAnswer;
	'discounts.list': PolarListResourceDiscount | PolarEmptyAnswer;
	'discounts.update': PolarDiscount | PolarEmptyAnswer;
	'disputes.accept': PolarDispute | PolarEmptyAnswer;
	'disputes.get': PolarDispute | PolarEmptyAnswer;
	'disputes.list': PolarListResourceDispute | PolarEmptyAnswer;
	'eventTypes.list': PolarListResourceEventTypeWithStats | PolarEmptyAnswer;
	'eventTypes.update': PolarEventType | PolarEmptyAnswer;
	'events.get': PolarEvent | PolarEmptyAnswer;
	'events.ingest': PolarEventsIngestResponse | PolarEmptyAnswer;
	'events.list':
		| PolarListResourceEvent
		| PolarListResourceWithCursorPaginationEvent
		| PolarEmptyAnswer;
	'events.listNames': PolarListResourceEventName | PolarEmptyAnswer;
	'files.completeUpload': PolarFileRead | PolarEmptyAnswer;
	'files.create': PolarFileUpload | PolarEmptyAnswer;
	'files.delete': {
		/** Polar accepted the call; it answered with no body. */
		success: true;
	};
	'files.list': PolarListResourceFileRead | PolarEmptyAnswer;
	'files.update': PolarFileRead | PolarEmptyAnswer;
	'licenseKeys.activate': PolarLicenseKeyActivationCreated | PolarEmptyAnswer;
	'licenseKeys.deactivate': {
		/** Polar accepted the call; it answered with no body. */
		success: true;
	};
	'licenseKeys.get': PolarLicenseKeyWithActivations | PolarEmptyAnswer;
	'licenseKeys.getActivation': PolarLicenseKeyActivationRead | PolarEmptyAnswer;
	'licenseKeys.list': PolarListResourceLicenseKeyRead | PolarEmptyAnswer;
	'licenseKeys.rotate': PolarRotatedLicenseKey | PolarEmptyAnswer;
	'licenseKeys.update': PolarLicenseKeyRead | PolarEmptyAnswer;
	'licenseKeys.validate': PolarValidatedLicenseKey | PolarEmptyAnswer;
	'members.create': PolarMember | PolarEmptyAnswer;
	'members.createByCustomerExternalId': PolarMember | PolarEmptyAnswer;
	'members.delete': {
		/** Polar accepted the call; it answered with no body. */
		success: true;
	};
	'members.deleteByExternalId': {
		/** Polar accepted the call; it answered with no body. */
		success: true;
	};
	'members.get': PolarMember | PolarEmptyAnswer;
	'members.getByExternalId': PolarMember | PolarEmptyAnswer;
	'members.list': PolarListResourceMember | PolarEmptyAnswer;
	'members.listByCustomerExternalId':
		| PolarListResourceMember
		| PolarEmptyAnswer;
	'members.update': PolarMember | PolarEmptyAnswer;
	'members.updateByExternalId': PolarMember | PolarEmptyAnswer;
	'meters.create': PolarMeter | PolarEmptyAnswer;
	'meters.get': PolarMeter | PolarEmptyAnswer;
	'meters.getQuantities': PolarMeterQuantities | PolarEmptyAnswer;
	'meters.list': PolarListResourceMeter | PolarEmptyAnswer;
	'meters.update': PolarMeter | PolarEmptyAnswer;
	'metrics.get': PolarMetricsResponse | PolarEmptyAnswer;
	'metrics.getLimits': PolarMetricsLimits | PolarEmptyAnswer;
	'orders.create': PolarOrder | PolarEmptyAnswer;
	'orders.export': FileOutput;
	'orders.finalize': PolarOrder | PolarEmptyAnswer;
	'orders.generateInvoice': PolarJsonValue | PolarEmptyAnswer;
	'orders.get': PolarOrder | PolarEmptyAnswer;
	'orders.getInvoice': PolarOrderInvoice | PolarEmptyAnswer;
	'orders.getReceipt':
		| PolarOrderReceipt
		| {
				/** Polar accepted the call; it answered with no body. */ success: true;
		  };
	'orders.list': PolarListResourceOrder | PolarEmptyAnswer;
	'orders.update': PolarOrder | PolarEmptyAnswer;
	'organizations.create': PolarOrganization | PolarEmptyAnswer;
	'organizations.get': PolarOrganization | PolarEmptyAnswer;
	'organizations.list': PolarListResourceOrganization | PolarEmptyAnswer;
	'organizations.update': PolarOrganization | PolarEmptyAnswer;
	'payments.get': PolarPayment | PolarEmptyAnswer;
	'payments.list': PolarListResourcePayment | PolarEmptyAnswer;
	'products.create': PolarProduct | PolarEmptyAnswer;
	'products.delete': {
		/** Polar accepted the call; it answered with no body. */
		success: true;
	};
	'products.get': PolarProduct | PolarEmptyAnswer;
	'products.list': PolarListResourceProduct | PolarEmptyAnswer;
	'products.update': PolarProduct | PolarEmptyAnswer;
	'products.updateBenefits': PolarProduct | PolarEmptyAnswer;
	'refunds.create': PolarRefund | PolarEmptyAnswer;
	'refunds.list': PolarListResourceRefund | PolarEmptyAnswer;
	'subscriptions.create': PolarSubscription | PolarEmptyAnswer;
	'subscriptions.get': PolarSubscription | PolarEmptyAnswer;
	'subscriptions.list': PolarListResourceSubscription | PolarEmptyAnswer;
	'subscriptions.revoke': PolarSubscription | PolarEmptyAnswer;
	'subscriptions.update': PolarSubscription | PolarEmptyAnswer;
	'webhookDeliveries.list': PolarListResourceWebhookDelivery | PolarEmptyAnswer;
	'webhookEndpoints.create': PolarWebhookEndpoint | PolarEmptyAnswer;
	'webhookEndpoints.delete': {
		/** Polar accepted the call; it answered with no body. */
		success: true;
	};
	'webhookEndpoints.get': PolarWebhookEndpoint | PolarEmptyAnswer;
	'webhookEndpoints.list': PolarListResourceWebhookEndpoint | PolarEmptyAnswer;
	'webhookEndpoints.resetSecret': PolarWebhookEndpoint | PolarEmptyAnswer;
	'webhookEndpoints.update': PolarWebhookEndpoint | PolarEmptyAnswer;
	'webhookEvents.redeliver': PolarJsonValue | PolarEmptyAnswer;
};

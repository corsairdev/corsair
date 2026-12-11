// Generated from Maxio's OpenAPI spec (https://github.com/maxio-com/ab-typescript-sdk/tree/83ec709ade1c064c0beb42327eb68db8f21d96d9/src,
// fetched 2026-12-11); maxio-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type MaxioJsonValue =
	| null
	| boolean
	| number
	| string
	| MaxioJsonValue[]
	| { [key: string]: MaxioJsonValue | undefined };

export const MAXIO_OPERATION_IDS = [
	'components.archive',
	'components.createMetered',
	'components.createOnOff',
	'components.createQuantityBased',
	'components.get',
	'components.list',
	'components.listForFamily',
	'components.update',
	'coupons.archive',
	'coupons.create',
	'coupons.findByCode',
	'coupons.get',
	'coupons.list',
	'coupons.update',
	'coupons.validate',
	'customers.create',
	'customers.delete',
	'customers.findByReference',
	'customers.get',
	'customers.list',
	'customers.listSubscriptions',
	'customers.update',
	'events.count',
	'events.list',
	'events.listForSubscription',
	'invoices.create',
	'invoices.delete',
	'invoices.get',
	'invoices.getCreditNote',
	'invoices.issue',
	'invoices.list',
	'invoices.listCreditNotes',
	'invoices.listEvents',
	'invoices.recordBulkPayment',
	'invoices.recordPayment',
	'invoices.refund',
	'invoices.send',
	'invoices.update',
	'invoices.void',
	'paymentProfiles.create',
	'paymentProfiles.delete',
	'paymentProfiles.get',
	'paymentProfiles.list',
	'paymentProfiles.setDefaultSubscriptionProfile',
	'paymentProfiles.update',
	'productFamilies.create',
	'productFamilies.get',
	'productFamilies.list',
	'productFamilies.listProducts',
	'products.archive',
	'products.create',
	'products.get',
	'products.getByHandle',
	'products.list',
	'products.update',
	'sites.clearSite',
	'sites.get',
	'sites.list',
	'subscriptions.activate',
	'subscriptions.applyCoupons',
	'subscriptions.cancel',
	'subscriptions.cancelDunning',
	'subscriptions.create',
	'subscriptions.findByReference',
	'subscriptions.get',
	'subscriptions.list',
	'subscriptions.override',
	'subscriptions.pause',
	'subscriptions.preview',
	'subscriptions.previewRenewal',
	'subscriptions.purge',
	'subscriptions.reactivate',
	'subscriptions.removeCoupon',
	'subscriptions.resume',
	'subscriptions.retry',
	'subscriptions.scheduleCancellation',
	'subscriptions.scheduleResumption',
	'subscriptions.undoScheduledCancellation',
	'subscriptions.update',
	'subscriptions.updatePrepaidConfiguration',
	'webhooks.createEndpoint',
	'webhooks.enable',
	'webhooks.list',
	'webhooks.listEndpoints',
	'webhooks.replay',
	'webhooks.updateEndpoint',
] as const;

export type MaxioOperationId = (typeof MAXIO_OPERATION_IDS)[number];

export type MaxioACHAgreementSchemaInput = {
	/** (Required when providing ACH agreement params) The ACH authorization agreement terms. */
	agreement_terms?: string;
	/** (Required when providing ACH agreement params) The first name of the person authorizing the ACH agreement. */
	authorizer_first_name?: string;
	/** (Required when providing ACH agreement params) The last name of the person authorizing the ACH agreement. */
	authorizer_last_name?: string;
	/** (Required when providing ACH agreement params) The IP address of the person authorizing the ACH agreement. */
	ip_address?: string;
};

export type MaxioAgreementAcceptanceSchemaInput = {
	/** Required when providing agreement acceptance params. */
	ip_address?: string;
	/** Required when creating a subscription with Maxio Payments. Either terms_url or privacy_policy_url is required when providing agreement_acceptance params. */
	terms_url?: string;
	privacy_policy_url?: string;
	return_refund_policy_url?: string;
	delivery_policy_url?: string;
	secure_checkout_policy_url?: string;
};

export type MaxioAllVaultsSchemaInput =
	| 'adyen'
	| 'authorizenet'
	| 'beanstream'
	| 'blue_snap'
	| 'bogus'
	| 'braintree1'
	| 'braintree_blue'
	| 'checkout'
	| 'cybersource'
	| 'elavon'
	| 'eway'
	| 'eway_rapid'
	| 'eway_rapid_std'
	| 'firstdata'
	| 'forte'
	| 'gocardless'
	| 'litle'
	| 'maxio_payments'
	| 'maxp'
	| 'moduslink'
	| 'moneris'
	| 'nmi'
	| 'orbital'
	| 'payment_express'
	| 'paymill'
	| 'paypal'
	| 'paypal_complete'
	| 'pin'
	| 'square'
	| 'stripe'
	| 'stripe_connect'
	| 'trust_commerce'
	| 'unipaas'
	| 'wirecard';

export type MaxioAutoResumeSchemaInput = {
	automatically_resume_at?: string | null;
};

export type MaxioBankAccountAttributesSchemaInput = {
	chargify_token?: string;
	/** (Required when creating a subscription with ACH or GoCardless) The name of the bank where the customer’s account resides */
	bank_name?: string;
	/** (Required when creating a subscription with ACH; optional when creating a subscription with GoCardless). The routing number of the bank. It becomes bank_code while passing via GoCardless API. */
	bank_routing_number?: string;
	/** (Required when creating a subscription with ACH. Required when creating a subscription with GoCardless and bank_iban is blank) The customerʼs bank account number */
	bank_account_number?: string;
	/** Defaults to checking */
	bank_account_type?: MaxioBankAccountTypeSchemaInput;
	/** (Optional when creating a subscription with GoCardless) Branch code. Alternatively, an IBAN can be provided. */
	bank_branch_code?: string;
	/** (Optional when creating a subscription with GoCardless). International Bank Account Number. Alternatively, local bank details can be provided. */
	bank_iban?: string;
	/** Defaults to personal */
	bank_account_holder_type?: MaxioBankAccountHolderTypeSchemaInput;
	payment_type?: MaxioPaymentTypeSchemaInput;
	/** The vault that stores the payment profile with the provided vault_token. Use `bogus` for testing. */
	current_vault?: MaxioBankAccountVaultSchemaInput;
	vault_token?: string;
	/** (only for Authorize.Net CIM storage or Square) The customerProfileId for the owner of the customerPaymentProfileId provided as the vault_token */
	customer_vault_token?: string;
};

export type MaxioBankAccountHolderTypeSchemaInput = 'personal' | 'business';

export type MaxioBankAccountTypeSchemaInput = 'checking' | 'savings';

export type MaxioBankAccountVaultSchemaInput =
	| 'authorizenet'
	| 'blue_snap'
	| 'bogus'
	| 'forte'
	| 'gocardless'
	| 'maxio_payments'
	| 'maxp'
	| 'stripe_connect';

export type MaxioBasicDateFieldSchemaInput = 'updated_at' | 'created_at';

export type MaxioCalendarBillingSchemaInput = {
	/** A day of month that subscription will be processed on. Can be 1 up to 28 or 'end'. */
	snap_day?: MaxioCalendarBillingSnapDaySchemaInput;
	calendar_billing_first_charge?: MaxioFirstChargeTypeSchemaInput;
};

export type MaxioCalendarBillingSnapDaySchemaInput = number | string;

export type MaxioCancellationOptionsSchemaInput = {
	/** An indication as to why the subscription is being canceled. For your internal use. */
	cancellation_message?: string;
	/** The reason code associated with the cancellation. Use the [List Reason Codes]($e/Reason%20Codes/listReasonCodes) endpoint to retrieve the reason codes associated with your site. */
	reason_code?: string;
	/** When true, the subscription is cancelled at the current period end instead of immediately. To use this option, the Schedule Subscription Cancellation feature must be enabled on your site. */
	cancel_at_end_of_period?: boolean;
	/** Schedules the cancellation on the provided date. This option is not applicable for prepaid subscriptions. To use this option, the Schedule Subscription Cancellation feature must be enabled on your site. */
	scheduled_cancellation_at?: string | null;
	/** Applies to prepaid subscriptions. When true, which is the default, the remaining prepaid balance is refunded as part of cancellation processing. When false, prepaid balance is not refunded as part of cancellation processing. To use this option, the Schedule Subscription Cancellation feature must… */
	refund_prepayment_account_balance?: boolean;
};

export type MaxioCardTypeSchemaInput =
	| 'visa'
	| 'master'
	| 'elo'
	| 'cabal'
	| 'alelo'
	| 'discover'
	| 'american_express'
	| 'naranja'
	| 'diners_club'
	| 'jcb'
	| 'dankort'
	| 'maestro'
	| 'maestro_no_luhn'
	| 'forbrugsforeningen'
	| 'sodexo'
	| 'alia'
	| 'vr'
	| 'unionpay'
	| 'carnet'
	| 'cartes_bancaires'
	| 'olimpica'
	| 'creditel'
	| 'confiable'
	| 'synchrony'
	| 'routex'
	| 'mada'
	| 'bp_plus'
	| 'passcard'
	| 'edenred'
	| 'anda'
	| 'tarjeta-d'
	| 'hipercard'
	| 'bogus'
	| 'switch'
	| 'solo'
	| 'laser';

export type MaxioCleanupScopeSchemaInput = 'all' | 'customers';

export type MaxioCollectionMethod1SchemaInput =
	| 'automatic'
	| 'remittance'
	| 'prepaid';

export type MaxioCollectionMethodSchemaInput =
	| 'automatic'
	| 'remittance'
	| 'prepaid'
	| 'invoice';

export type MaxioComponentCustomPriceSchemaInput = {
	/** Whether or not the price point includes tax */
	tax_included?: boolean;
	/** Omit for On/Off components. */
	pricing_scheme?: MaxioPricingSchemeSchemaInput;
	/** The numerical interval. e.g., an interval of ‘30’ coupled with an interval_unit of day would mean this component price point would renew every 30 days. This property is only available for sites with Multifrequency enabled. */
	interval?: number;
	/** A string representing the interval unit for this component price point, either month or day. This property is only available for sites with Multifrequency enabled. */
	interval_unit?: MaxioIntervalUnitSchemaInput | null;
	/** (Optional) Id of the price point to use for list price calculations when overriding the customer price. */
	list_price_point_id?: number | null;
	/** (Optional) When list vs sales pricing is enabled and `list_price_point_id` is omitted, the component's default price point is used as the list price unless this is `false`. Defaults to `true`. */
	use_default_list_price?: boolean;
	/** On/off components only need one price bracket starting at 1. */
	prices: Array<MaxioPriceSchemaInput>;
	/** Applicable only to prepaid usage components. Controls whether the allocated quantity renews each period. */
	renew_prepaid_allocation?: boolean;
	/** Applicable only to prepaid usage components. Controls whether remaining units roll over to the next period. */
	rollover_prepaid_remainder?: boolean;
	/** Applicable only when rollover is enabled. Number of `expiration_interval_unit`s after which rollover amounts expire. */
	expiration_interval?: number | null;
	/** Applicable only when rollover is enabled. Interval unit for rollover expiration (month or day). */
	expiration_interval_unit?: MaxioExpirationIntervalUnitSchemaInput | null;
	/** Applicable only to segmented event-based components on sites using Maxio Metering. Per-segment rates for the component: each entry sets the pricing scheme and prices for one segment of the component's meter, identified by its property values. Accepted only by Create Subscription and Update… */
	segments?: Array<MaxioSubscriptionComponentCustomPriceSegmentSchemaInput>;
};

export type MaxioComponentPricePointItemSchemaInput = {
	name?: string;
	handle?: string;
	/** The identifier for the pricing scheme. See [Product Components](https://help.chargify.com/products/product-components.html) for an overview of pricing schemes. */
	pricing_scheme?: MaxioPricingSchemeSchemaInput;
	/** The numerical interval. e.g., an interval of ‘30’ coupled with an interval_unit of day would mean this component price point would renew every 30 days. This property is only available for sites with Multifrequency enabled. */
	interval?: number;
	/** A string representing the interval unit for this component price point, either month or day. This property is only available for sites with Multifrequency enabled. */
	interval_unit?: MaxioIntervalUnitSchemaInput | null;
	prices?: Array<MaxioPriceSchemaInput>;
	/** Hybrid Pricing only. Applies only to price points of Quantity-Based and Metered Components on Sites with Hybrid Pricing enabled; ignored for other component types and on Sites without Hybrid Pricing. Omit it to create a normal, non-hybrid price point. See [Hybrid… */
	secondary_pricing?: MaxioSecondaryPricingSchemaInput;
};

export type MaxioCompoundingStrategySchemaInput = 'compound' | 'full-price';

export type MaxioCouponPayloadPercentageSchemaInput = string | number;

export type MaxioCouponPayloadSchemaInput = {
	/** Required when creating a new coupon. This name is not displayed to customers and is limited to 255 characters. */
	name?: string;
	/** Required when creating a new coupon. The code is limited to 255 characters. May contain uppercase alphanumeric characters and these special characters (which allow for email addresses to be used): “%”, “@”, “+”, “-”, “_”, and “.”. */
	code?: string;
	/** Required when creating a new coupon. A description of the coupon that can be displayed to customers in transactions and on statements. The description is limited to 255 characters. */
	description?: string;
	/** Required when creating a new percentage coupon. Can't be used together with amount_in_cents. Percentage discount. */
	percentage?: MaxioCouponPayloadPercentageSchemaInput;
	/** Required when creating a new flat amount coupon. Can't be used together with percentage. Flat USD discount. */
	amount_in_cents?: number;
	/** If set to true, discount is not limited (credits will carry forward to next billing). Can't be used together with restrictions. */
	allow_negative_balance?: boolean;
	recurring?: boolean;
	/** After the end of the given day, this coupon code will be invalid for new signups. Recurring discounts started before this date will continue to recur even after this date. */
	end_date?: string;
	product_family_id?: string;
	/** A stackable coupon can be combined with other coupons on a Subscription. */
	stackable?: boolean;
	/** Applicable only to stackable coupons. For `compound`, Percentage-based discounts will be calculated against the remaining price, after prior discounts have been calculated. For `full-price`, Percentage-based discounts will always be calculated against the original item price, before other… */
	compounding_strategy?: MaxioCompoundingStrategySchemaInput;
	exclude_mid_period_allocations?: boolean;
	apply_on_cancel_at_end_of_period?: boolean;
	apply_on_subscription_expiration?: boolean;
};

export type MaxioCreateCustomerSchemaInput = {
	first_name: string;
	last_name: string;
	email: string;
	cc_emails?: string;
	organization?: string;
	reference?: string;
	address?: string;
	address_2?: string;
	city?: string;
	state?: string;
	zip?: string;
	country?: string;
	phone?: string;
	/** Set a specific language on a customer record. */
	locale?: string;
	vat_number?: string;
	/** The two-letter ISO 3166-1 country code that qualifies the customer's tax ID. Required when `entity_identifier_kind` is `vat_eu` or `national_tax`, and used to derive the kind when only the legacy `vat_number` is sent. */
	vat_country?: string;
	/** The kind of tax or business identifier held by the customer: - `vat_eu`: an EU VAT number. Requires `vat_country` to be an EU member state code or `GB`. - `national_tax`: a national tax ID registered outside the EU. Requires `vat_country` to be one of `AL`, `AM`, `AR`, `AU`, `BR`, `CA`, `CH`,… */
	entity_identifier_kind?: MaxioEntityIdentifierKindSchemaInput;
	/** The customer's tax or business identifier, sent together with `entity_identifier_kind`. Advanced Billing trims surrounding whitespace and stores the value in uppercase. */
	entity_identifier_value?: string;
	tax_exempt?: boolean;
	/** Whether surcharging is enabled for the customer. Defaults to `true` when omitted. Only applied on sites where surcharging control is enabled. */
	surcharging?: boolean;
	tax_exempt_reason?: string;
	/** The parent ID in Chargify if applicable. Parent is another Customer object. */
	parent_id?: number | null;
	/** The Salesforce ID of the customer */
	salesforce_id?: string | null;
	/** The ID of the Branding Theme assigned to this customer as the customer's default Branding Theme. This customer-level Branding Theme is used when a subscription does not have its own subscription-level Branding Theme. Available only when Branding Themes are enabled for the site. */
	branding_theme_id?: number | null;
};

export type MaxioCreateInvoiceAddressSchemaInput = {
	first_name?: string;
	last_name?: string;
	phone?: string;
	address?: string;
	address_2?: string;
	city?: string;
	state?: string;
	zip?: string;
	country?: string;
};

export type MaxioCreateInvoiceCouponAmountSchemaInput = string | number;

export type MaxioCreateInvoiceCouponPercentageSchemaInput = string | number;

export type MaxioCreateInvoiceCouponProductFamilyIdSchemaInput =
	| string
	| number;

export type MaxioCreateInvoiceCouponSchemaInput = {
	code?: string;
	subcode?: string;
	percentage?: MaxioCreateInvoiceCouponPercentageSchemaInput;
	amount?: MaxioCreateInvoiceCouponAmountSchemaInput;
	description?: string;
	product_family_id?: MaxioCreateInvoiceCouponProductFamilyIdSchemaInput;
	/** Applicable only to stackable coupons. For `compound`, Percentage-based discounts will be calculated against the remaining price, after prior discounts have been calculated. For `full-price`, Percentage-based discounts will always be calculated against the original item price, before other… */
	compounding_strategy?: MaxioCompoundingStrategySchemaInput;
};

export type MaxioCreateInvoiceItemComponentIdSchemaInput = string | number;

export type MaxioCreateInvoiceItemPricePointIdSchemaInput = string | number;

export type MaxioCreateInvoiceItemProductIdSchemaInput = string | number;

export type MaxioCreateInvoiceItemProductPricePointIdSchemaInput =
	| string
	| number;

export type MaxioCreateInvoiceItemQuantitySchemaInput = number | string;

export type MaxioCreateInvoiceItemSchemaInput = {
	title?: string;
	/** The quantity can contain up to 8 decimal places. e.g., 1.00 or 0.0012 or 0.00000065. If you submit a value with more than 8 decimal places, we will round it down to the 8th decimal place. */
	quantity?: MaxioCreateInvoiceItemQuantitySchemaInput;
	/** The unit_price can contain up to 8 decimal places. e.g., 1.00 or 0.0012 or 0.00000065. If you submit a value with more than 8 decimal places, we will round it down to the 8th decimal place. */
	unit_price?: MaxioCreateInvoiceItemUnitPriceSchemaInput;
	/** Set to true to automatically calculate taxes. Site must be configured to use and calculate taxes. If using AvaTax, a tax_code parameter must also be sent. */
	taxable?: boolean;
	/** A string representing the tax code related to the product type. This is especially important when using AvaTax to tax based on locale. This attribute has a max length of 25 characters. */
	tax_code?: string;
	/** YYYY-MM-DD */
	period_range_start?: string;
	/** YYYY-MM-DD */
	period_range_end?: string;
	/** Product handle or product id. */
	product_id?: MaxioCreateInvoiceItemProductIdSchemaInput;
	/** Component handle or component id. */
	component_id?: MaxioCreateInvoiceItemComponentIdSchemaInput;
	/** Price point handle or id. For component. */
	price_point_id?: MaxioCreateInvoiceItemPricePointIdSchemaInput;
	product_price_point_id?: MaxioCreateInvoiceItemProductPricePointIdSchemaInput;
	description?: string;
};

export type MaxioCreateInvoiceItemUnitPriceSchemaInput = number | string;

export type MaxioCreateInvoicePaymentAmountSchemaInput = string | number;

export type MaxioCreateInvoicePaymentApplicationSchemaInput = {
	/** Unique identifier for the invoice. It has the prefix "inv_" followed by alphanumeric characters. */
	invoice_uid: string;
	/** Dollar amount of the invoice payment (eg. "10.50" => $10.50). */
	amount: string;
};

export type MaxioCreateInvoicePaymentSchemaInput = {
	/** A string of the dollar amount to be refunded (eg. "10.50" => $10.50) */
	amount?: MaxioCreateInvoicePaymentAmountSchemaInput;
	/** A description to be attached to the payment. Applicable only to `external` payments. */
	memo?: string;
	/** The type of payment method used. Defaults to other. */
	method?: MaxioInvoicePaymentMethodTypeSchemaInput;
	/** Additional information related to the payment method (eg. Check #). Applicable only to `external` payments. */
	details?: string;
	/** The ID of the payment profile to be used for the payment. */
	payment_profile_id?: number;
	/** Date reflecting when the payment was received from a customer. Must be in the past. Applicable only to `external` payments. */
	received_on?: string;
};

export type MaxioCreateInvoiceSchemaInput = {
	line_items?: Array<MaxioCreateInvoiceItemSchemaInput>;
	/** Date on which the invoice will be issued (format YYYY-MM-DD). This date is interpreted and validated in your site's time zone. It must be today or a date in the past — future dates are not accepted. If omitted, defaults to today in your site's time zone. */
	issue_date?: string;
	/** By default, invoices will be created with a due date matching the date of invoice creation. If a different due date is desired, the net_terms parameter can be sent indicating the number of days in advance the due date should be. */
	net_terms?: number;
	payment_instructions?: string;
	/** A custom memo can be sent to override the site's default. */
	memo?: string;
	/** Overrides the defaults for the site. */
	seller_address?: MaxioCreateInvoiceAddressSchemaInput;
	/** Overrides the default for the customer. */
	billing_address?: MaxioCreateInvoiceAddressSchemaInput;
	/** Overrides the default for the customer. */
	shipping_address?: MaxioCreateInvoiceAddressSchemaInput;
	coupons?: Array<MaxioCreateInvoiceCouponSchemaInput>;
	status?: MaxioCreateInvoiceStatusSchemaInput;
};

export type MaxioCreateInvoiceStatusSchemaInput = 'draft' | 'open';

export type MaxioCreateMultiInvoicePaymentAmountSchemaInput = string | number;

export type MaxioCreateMultiInvoicePaymentSchemaInput = {
	/** A description to be attached to the payment. */
	memo?: string;
	/** Additional information related to the payment method (eg. Check #). */
	details?: string;
	/** The type of payment method used. Defaults to other. */
	method?: MaxioInvoicePaymentMethodTypeSchemaInput;
	/** Dollar amount of the sum of the invoices payment (eg. "10.50" => $10.50). */
	amount: MaxioCreateMultiInvoicePaymentAmountSchemaInput;
	/** Date reflecting when the payment was received from a customer. Must be in the past. */
	received_on?: string;
	applications: Array<MaxioCreateInvoicePaymentApplicationSchemaInput>;
};

export type MaxioCreateOrUpdateEndpointSchemaInput = {
	url: string;
	webhook_subscriptions: Array<MaxioWebhookSubscriptionSchemaInput>;
};

export type MaxioCreateOrUpdateProductSchemaInput = {
	/** The product name */
	name: string;
	/** The product API handle */
	handle?: string;
	/** The product description */
	description: string;
	/** E.g. Internal ID or SKU Number */
	accounting_code?: string;
	/** Deprecated value that can be ignored unless you have legacy hosted pages. For Public Signup Page users, read this attribute from under the signup page. */
	require_credit_card?: boolean;
	/** The product price, in integer cents */
	price_in_cents: number;
	/** The numerical interval. e.g., an interval of ‘30’ coupled with an interval_unit of day would mean this product would renew every 30 days. */
	interval: number;
	/** A string representing the interval unit for this product, either month or day */
	interval_unit: MaxioIntervalUnitSchemaInput;
	/** The product trial price, in integer cents */
	trial_price_in_cents?: number;
	/** The numerical trial interval. e.g., an interval of ‘30’ coupled with a trial_interval_unit of day would mean this product trial would last 30 days. */
	trial_interval?: number;
	/** A string representing the trial interval unit for this product, either month or day */
	trial_interval_unit?: MaxioIntervalUnitSchemaInput | null;
	/** Indicates how a trial is handled when the trial period ends and there is no credit card on file. For `no_obligation`, the subscription transitions to a Trial Ended state. Maxio will not send any emails or statements. For `payment_expected`, the subscription transitions to a Past Due state. Maxio… */
	trial_type?: MaxioTrialTypeSchemaInput | null;
	/** The numerical expiration interval. e.g., an expiration_interval of ‘30’ coupled with an expiration_interval_unit of day would mean this product would expire after 30 days. */
	expiration_interval?: number;
	/** A string representing the expiration interval unit for this product, either month, day or never */
	expiration_interval_unit?: MaxioExpirationIntervalUnitSchemaInput | null;
	auto_create_signup_page?: boolean;
	/** A string representing the tax code related to the product type. This is especially important when using AvaTax to tax based on locale. This attribute has a max length of 25 characters. */
	tax_code?: string;
	/** (Optional) Custom UNSPSC commodity code for Level 3/CEDP payment data. When set, this value is sent as the commodity code on invoice line items for this product instead of the default derived from item_category. */
	unspsc_code?: string | null;
};

export type MaxioCreateOrUpdateSegmentPriceSchemaInput = {
	starting_quantity?: number;
	ending_quantity?: number;
	/** The price can contain up to 8 decimal places. e.g., 1.00 or 0.0012 or 0.00000065 */
	unit_price: MaxioCreateOrUpdateSegmentPriceUnitPriceSchemaInput;
};

export type MaxioCreateOrUpdateSegmentPriceUnitPriceSchemaInput =
	| string
	| number;

export type MaxioCreatePaymentProfileExpirationMonthSchemaInput =
	| number
	| string;

export type MaxioCreatePaymentProfileExpirationYearSchemaInput =
	| number
	| string;

export type MaxioCreatePaymentProfileSchemaInput = {
	/** Token received after sending billing information using Maxio.js (formerly Chargify.js). */
	chargify_token?: string;
	id?: number;
	payment_type?: MaxioPaymentTypeSchemaInput;
	/** First name on card or bank account. If omitted, the first_name from customer attributes will be used. */
	first_name?: string;
	/** Last name on card or bank account. If omitted, the last_name from customer attributes will be used. */
	last_name?: string;
	masked_card_number?: string;
	/** The full credit card number */
	full_number?: string;
	/** The type of card used. */
	card_type?: MaxioCardTypeSchemaInput;
	/** (Optional when performing an Import via vault_token, required otherwise) The 1- or 2-digit credit card expiration month, as an integer or string, e.g., 5 */
	expiration_month?: MaxioCreatePaymentProfileExpirationMonthSchemaInput;
	/** (Optional when performing an Import via vault_token, required otherwise) The 4-digit credit card expiration year, as an integer or string, e.g., 2012 */
	expiration_year?: MaxioCreatePaymentProfileExpirationYearSchemaInput;
	/** The credit card or bank account billing street address (e.g., 123 Main St.). This value is merely passed through to the payment gateway. */
	billing_address?: string;
	/** Second line of the customer’s billing address e.g., Apt. 100 */
	billing_address_2?: string | null;
	/** The credit card or bank account billing address city (e.g., “Boston”). This value is merely passed through to the payment gateway. */
	billing_city?: string;
	/** The credit card or bank account billing address state (e.g., MA). This value is merely passed through to the payment gateway. This must conform to the [ISO_3166-1](https://en.wikipedia.org/wiki/ISO_3166-1#Current_codes) in order to be valid for tax locale purposes. */
	billing_state?: string;
	/** “The credit card or bank account billing address country, required in [ISO_3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format (e.g., “US”). This value is merely passed through to the payment gateway. Some gateways require country codes in a specific format. Check your… */
	billing_country?: string;
	/** The credit card or bank account billing address zip code (e.g., 12345). This value is merely passed through to the payment gateway. */
	billing_zip?: string;
	/** The vault that stores the payment profile with the provided `vault_token`. Use `bogus` for testing. */
	current_vault?: MaxioAllVaultsSchemaInput;
	/** The “token” provided by your vault storage for an already stored payment profile */
	vault_token?: string;
	/** (only for Authorize.Net CIM storage or Square) The customerProfileId for the owner of the customerPaymentProfileId provided as the vault_token */
	customer_vault_token?: string;
	/** (Required when creating a new payment profile) The Chargify customer id. */
	customer_id?: number;
	/** used by merchants that implemented BraintreeBlue javaScript libraries on their own. We recommend using Maxio.js (formerly Chargify.js) instead. */
	paypal_email?: string;
	/** used by merchants that implemented BraintreeBlue javaScript libraries on their own. We recommend using Maxio.js (formerly Chargify.js) instead. */
	payment_method_nonce?: string;
	/** This attribute is only available if MultiGateway feature is enabled for your Site. This feature is in the Private Beta currently. gateway_handle is used to directly select a gateway where a payment profile will be stored in. Every connected gateway must have a unique gateway handle specified.… */
	gateway_handle?: string;
	/** The 3- or 4-digit Card Verification Value. This value is merely passed through to the payment gateway. */
	cvv?: string;
	/** (Required when creating with ACH or GoCardless, optional with Stripe Direct Debit). The name of the bank where the customerʼs account resides */
	bank_name?: string;
	/** (Optional when creating with GoCardless, required with Stripe Direct Debit). International Bank Account Number. Alternatively, local bank details can be provided. */
	bank_iban?: string;
	/** (Required when creating with ACH. Optional when creating a subscription with GoCardless). The routing number of the bank. It becomes bank_code while passing via GoCardless API. */
	bank_routing_number?: string;
	/** (Required when creating with ACH, GoCardless, Stripe BECS or BACS Direct Debit, and bank_iban is blank) The customerʼs bank account number */
	bank_account_number?: string;
	/** (Optional when creating with GoCardless, required with Stripe BECS or BACS Direct Debit) Branch/Sort code. Alternatively, an IBAN can be provided. */
	bank_branch_code?: string;
	/** Defaults to checking */
	bank_account_type?: MaxioBankAccountTypeSchemaInput;
	/** Defaults to personal */
	bank_account_holder_type?: MaxioBankAccountHolderTypeSchemaInput;
	/** (Optional) Used for creating subscription with payment profile imported using vault_token, for proper display in Advanced Billing UI */
	last_four?: string;
};

export type MaxioCreateProductFamilySchemaInput = {
	name: string;
	handle?: string | null;
	description?: string | null;
	/** Whether surcharging applies to this product family. Defaults to `true` when omitted. Only applied on sites where surcharging is enabled. */
	surcharging?: boolean;
};

export type MaxioCreateSubscriptionComponentAllocatedQuantitySchemaInput =
	| number
	| string;

export type MaxioCreateSubscriptionComponentComponentIdSchemaInput =
	| number
	| string;

export type MaxioCreateSubscriptionComponentPricePointIdSchemaInput =
	| number
	| string;

export type MaxioCreateSubscriptionComponentSchemaInput = {
	component_id?: MaxioCreateSubscriptionComponentComponentIdSchemaInput;
	/** Used for on/off components only. */
	enabled?: boolean;
	/** Used for metered and events based components. */
	unit_balance?: MaxioCreateSubscriptionComponentUnitBalanceSchemaInput;
	/** Used for quantity based components. */
	allocated_quantity?: MaxioCreateSubscriptionComponentAllocatedQuantitySchemaInput;
	/** Deprecated. Use `allocated_quantity` instead. */
	quantity?: number;
	price_point_id?: MaxioCreateSubscriptionComponentPricePointIdSchemaInput;
	/** Create or update custom pricing unique to the subscription. Used in place of `price_point_id`. */
	custom_price?: MaxioComponentCustomPriceSchemaInput;
};

export type MaxioCreateSubscriptionComponentUnitBalanceSchemaInput =
	| number
	| string;

export type MaxioCreateSubscriptionOfferIdSchemaInput = string | number;

export type MaxioCreateSubscriptionSchemaInput = {
	/** The API Handle of the product for which you are creating a subscription. Required, unless a `product_id` is given instead. */
	product_handle?: string;
	/** The Product ID of the product for which you are creating a subscription. The product ID is not currently published, so we recommend using the API Handle instead. */
	product_id?: number;
	/** The user-friendly API handle of a product's particular price point. */
	product_price_point_handle?: string;
	/** The ID of the particular price point on the product. */
	product_price_point_id?: number;
	/** (Optional) Used in place of `product_price_point_id` to define a custom price point unique to the subscription. A subscription can have up to 30 custom price points. Exceeding this limit will result in an API error. */
	custom_price?: MaxioSubscriptionCustomPriceSchemaInput;
	/** (deprecated) The coupon code of the single coupon currently applied to the subscription. See coupon_codes instead as subscriptions can now have more than one coupon. */
	coupon_code?: string;
	/** An array for all the coupons attached to the subscription. */
	coupon_codes?: Array<string>;
	/** The type of payment collection to be used in the subscription. For legacy Statements Architecture valid options are - `invoice`, `automatic`. For current Relationship Invoicing Architecture valid options are - `remittance`, `automatic`, `prepaid`. */
	payment_collection_method?: MaxioCollectionMethodSchemaInput;
	/** (Optional) Default: True - Whether or not this subscription is set to receive emails related to this subscription. */
	receives_invoice_emails?: string;
	/** (Optional) Default: null The number of days after renewal (on invoice billing) that a subscription is due. A value between 0 (due immediately) and 180. */
	net_terms?: string;
	/** The ID of an existing customer within Chargify. Required, unless a `customer_reference` or a set of `customer_attributes` is given. */
	customer_id?: number;
	/** The ID of the Branding Theme to assign to this subscription. When set, this subscription-level Branding Theme is used instead of the customer's default Branding Theme for subscription-related documents and communications that use subscription theming. Pass null or an empty value to clear the… */
	branding_theme_id?: number | null;
	/** (Optional) Set this attribute to a future date/time to sync imported subscriptions to your existing renewal schedule. See the notes on “Date/Time Format” in our [subscription import documentation](https://docs.maxio.com/configuration/importing/import-subscriptions-from-a-csv#date-format). If you… */
	next_billing_at?: string;
	/** (Optional) Set this attribute to a future date/time to create a subscription in the Awaiting Signup state, rather than Active or Trialing. You can omit the initial_billing_at date to activate the subscription immediately. In the Awaiting Signup state, a subscription behaves like any other. It… */
	initial_billing_at?: string;
	/** (Optional) Set this attribute to true to create the subscription in the Awaiting Signup Date state. Use this when you want to create a subscription that has an unknown first billing date. When the first billing date is known, update a subscription and set the `initial_billing_at` date. The… */
	defer_signup?: boolean;
	/** For European sites subject to PSD2 and using 3D Secure, this can be used to reference a previous transaction for the customer. This will ensure the card will be charged successfully at renewal. */
	stored_credential_transaction_id?: number;
	sales_rep_id?: number;
	/** The Payment Profile ID of an existing card or bank account, which belongs to an existing customer to use for payment for this subscription. If the card, bank account, or customer does not exist already, or if you want to use a new (unstored) card or bank account for the subscription, use… */
	payment_profile_id?: number;
	/** The reference value (provided by your app) for the subscription itself. */
	reference?: string;
	customer_attributes?: MaxioCustomerAttributesSchemaInput;
	/** alias to credit_card_attributes */
	payment_profile_attributes?: MaxioPaymentProfileAttributesSchemaInput;
	/** Credit Card data to create a new Subscription. Interchangeable with `payment_profile_attributes` property. */
	credit_card_attributes?: MaxioPaymentProfileAttributesSchemaInput;
	bank_account_attributes?: MaxioBankAccountAttributesSchemaInput;
	/** (Optional) An array of component ids and quantities to be added to the subscription. See [Components](https://docs.maxio.com/billing/catalog/products/understand-products) for more information. */
	components?: Array<MaxioCreateSubscriptionComponentSchemaInput>;
	/** (Optional). Cannot be used when also specifying next_billing_at. */
	calendar_billing?: MaxioCalendarBillingSchemaInput;
	/** (Optional) A set of key/value pairs representing custom fields and their values. Metafields will be created “on-the-fly” in your site for a given key, if they have not been created yet. */
	metafields?: Record<string, string>;
	/** The reference value (provided by your app) of an existing customer within Chargify. Required, unless a `customer_id` or a set of `customer_attributes` is given. */
	customer_reference?: string;
	group?: MaxioGroupSettingsSchemaInput;
	/** A valid referral code. (optional, see [Referrals](https://docs.maxio.com/configuration/advanced-billing/understand-referrals#find-a-referral-code) for more details). If supplied, must be valid, or else subscription creation will fail. */
	ref?: string;
	/** (Optional) Can be used when canceling a subscription (via the HTTP DELETE method) to make a note about the reason for cancellation. */
	cancellation_message?: string;
	/** (Optional) Can be used when canceling a subscription (via the HTTP DELETE method) to make a note about how the subscription was canceled. */
	cancellation_method?: string;
	/** (Optional) If Multi-Currency is enabled and the currency is configured in Chargify, pass it at signup to create a subscription on a non-default currency. Note that you cannot update the currency of an existing subscription. */
	currency?: string;
	/** Timestamp giving the expiration date of this subscription (if any). You may manually change the expiration date at any point during a subscription period. */
	expires_at?: string;
	/** (Optional, default false) When set to true, and when next_billing_at is present, if the subscription expires, the expires_at will be shifted by the same amount of time as the difference between the old and new “next billing” dates. */
	expiration_tracks_next_billing_change?: string;
	/** (Optional) The ACH authorization agreement terms. If enabled, an email will be sent to the customer with a copy of the terms. */
	agreement_terms?: string;
	/** (Optional) The first name of the person authorizing the ACH agreement. */
	authorizer_first_name?: string;
	/** (Optional) The last name of the person authorizing the ACH agreement. */
	authorizer_last_name?: string;
	/** (Optional) One of “prorated” (the default – the prorated product price will be charged immediately), “immediate” (the full product price will be charged immediately), or “delayed” (the full product price will be charged with the first scheduled renewal). */
	calendar_billing_first_charge?: string;
	/** (Optional) Can be used when canceling a subscription (via the HTTP DELETE method) to indicate why a subscription was canceled. */
	reason_code?: string;
	/** (Optional) used only for Delayed Product Change When set to true, indicates that a changed value for product_handle should schedule the product change to the next subscription renewal. */
	product_change_delayed?: boolean;
	/** Use in place of passing product and component information to set up the subscription with an existing offer. May be either the Chargify id of the offer or its handle prefixed with `handle:`. */
	offer_id?: MaxioCreateSubscriptionOfferIdSchemaInput;
	prepaid_configuration?: MaxioUpsertPrepaidConfigurationSchemaInput;
	/** Providing a previous_billing_at that is in the past will set the current_period_starts_at when the subscription is created. It will also set activated_at if not explicitly passed during the subscription import. Can only be used if next_billing_at is also passed. Using this option will allow you… */
	previous_billing_at?: string;
	/** Setting this attribute to true will cause the subscription's MRR to be added to your MRR analytics immediately. For this value to be honored, a next_billing_at must be present and set to a future date. This key/value will not be returned in the subscription response body. */
	import_mrr?: boolean;
	canceled_at?: string;
	activated_at?: string;
	/** Required when creating a subscription with Maxio Payments. */
	agreement_acceptance?: MaxioAgreementAcceptanceSchemaInput;
	/** (Optional) If passed, the proof of the authorized ACH agreement terms will be persisted. */
	ach_agreement?: MaxioACHAgreementSchemaInput;
	/** Enable Communication Delay feature, making sure no communication (email or SMS) is sent to the Customer between 9PM and 8AM in time zone set by the `dunning_communication_delay_time_zone` attribute. */
	dunning_communication_delay_enabled?: boolean;
	/** Time zone for the Dunning Communication Delay feature. */
	dunning_communication_delay_time_zone?: string | null;
	/** Valid only for the Subscription Preview endpoint. When set to `true` it skips calculating taxes for the current and next billing manifests. Defaults to `false` when not provided. */
	skip_billing_manifest_taxes?: boolean;
};

export type MaxioCreditCardAttributesSchemaInput = {
	full_number?: string;
	expiration_month?: string;
	expiration_year?: string;
};

export type MaxioCreditNoteDateFieldSchemaInput =
	| 'issue_date'
	| 'applied_date'
	| 'created_at'
	| 'updated_at';

export type MaxioCreditTypeSchemaInput = 'full' | 'prorated' | 'none';

export type MaxioCustomerAttributesSchemaInput = {
	/** The first name of the customer. Required when creating a customer via attributes. */
	first_name?: string;
	/** The last name of the customer. Required when creating a customer via attributes. */
	last_name?: string;
	/** The email address of the customer. Required when creating a customer via attributes. */
	email?: string;
	/** (Optional) A list of emails that should be cc’d on all customer communications. */
	cc_emails?: string;
	/** (Optional) The organization/company of the customer. */
	organization?: string;
	/** (Optional) A customer “reference”, or unique identifier from your app, stored in Chargify. Can be used so that you may reference your customer’s within Chargify using the same unique value you use in your application. */
	reference?: string;
	/** (Optional) The customer’s shipping street address (e.g., “123 Main St.”). */
	address?: string;
	/** (Optional) Second line of the customer’s shipping address e.g., “Apt. 100” */
	address_2?: string | null;
	/** (Optional) The customer’s shipping address city (e.g., “Boston”). */
	city?: string;
	/** “(Optional) The customer’s shipping address state (e.g., “MA”). This must conform to the [ISO_3166-1](https://en.wikipedia.org/wiki/ISO_3166-1#Current_codes) in order to be valid for tax locale purposes.” */
	state?: string;
	/** (Optional) The customer’s shipping address zip code (e.g., “12345”). */
	zip?: string;
	/** “(Optional) The customer shipping address country, required in [ISO_3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format (e.g., “US”).” */
	country?: string;
	/** (Optional) The phone number of the customer. */
	phone?: string;
	verified?: boolean;
	/** (Optional) The tax_exempt status of the customer. Acceptable values are true or 1 for true and false or 0 for false. */
	tax_exempt?: boolean;
	/** (Optional) Whether surcharging is enabled for the customer. Defaults to `true` when omitted. Only applied on sites where surcharging control is enabled. */
	surcharging?: boolean;
	/** (Optional) Supplying the VAT number allows EU customers to opt-out of the Value Added Tax assuming the merchant address and customer billing address are not within the same EU country. It’s important to omit the country code from the VAT number upon entry. Otherwise, taxes will be assessed upon… */
	vat_number?: string;
	/** (Optional) A set of key/value pairs representing custom fields and their values. Metafields will be created “on-the-fly” in your site for a given key, if they have not been created yet. */
	metafields?: Record<string, string>;
	/** The parent ID in Chargify if applicable. Parent is another Customer object. */
	parent_id?: number | null;
	/** (Optional) The Salesforce ID of the customer. */
	salesforce_id?: string | null;
	/** (Optional) The default auto-renewal profile ID for the customer */
	default_auto_renewal_profile_id?: number | null;
};

export type MaxioDirectionSchemaInput = 'asc' | 'desc';

export type MaxioEntityIdentifierKindSchemaInput =
	| 'vat_eu'
	| 'national_tax'
	| 'company_reg'
	| 'gln'
	| 'duns'
	| 'lei';

export type MaxioEventKeySchemaInput =
	| 'payment_success'
	| 'payment_failure'
	| 'signup_success'
	| 'signup_failure'
	| 'delayed_signup_creation_success'
	| 'delayed_signup_creation_failure'
	| 'billing_date_change'
	| 'expiration_date_change'
	| 'renewal_success'
	| 'renewal_failure'
	| 'subscription_state_change'
	| 'subscription_product_change'
	| 'subscription_product_change_scheduled'
	| 'pending_cancellation_change'
	| 'expiring_card'
	| 'customer_update'
	| 'customer_create'
	| 'customer_delete'
	| 'component_allocation_change'
	| 'metered_usage'
	| 'prepaid_usage'
	| 'upgrade_downgrade_success'
	| 'upgrade_downgrade_failure'
	| 'statement_closed'
	| 'statement_settled'
	| 'subscription_card_update'
	| 'subscription_group_card_update'
	| 'subscription_bank_account_update'
	| 'refund_success'
	| 'refund_failure'
	| 'upcoming_renewal_notice'
	| 'trial_end_notice'
	| 'dunning_step_reached'
	| 'invoice_issued'
	| 'invoice_pending'
	| 'prepaid_subscription_balance_changed'
	| 'subscription_group_signup_success'
	| 'subscription_group_signup_failure'
	| 'direct_debit_payment_paid_out'
	| 'direct_debit_payment_rejected'
	| 'direct_debit_payment_pending'
	| 'pending_payment_created'
	| 'pending_payment_failed'
	| 'pending_payment_completed'
	| 'proforma_invoice_issued'
	| 'subscription_prepayment_account_balance_changed'
	| 'subscription_service_credit_account_balance_changed'
	| 'custom_field_value_change'
	| 'item_price_point_changed'
	| 'renewal_success_recreated'
	| 'renewal_failure_recreated'
	| 'payment_success_recreated'
	| 'payment_failure_recreated'
	| 'subscription_deletion'
	| 'subscription_group_bank_account_update'
	| 'subscription_paypal_account_update'
	| 'subscription_group_paypal_account_update'
	| 'subscription_customer_change'
	| 'account_transaction_changed'
	| 'go_cardless_payment_paid_out'
	| 'go_cardless_payment_rejected'
	| 'go_cardless_payment_pending'
	| 'stripe_direct_debit_payment_paid_out'
	| 'stripe_direct_debit_payment_rejected'
	| 'stripe_direct_debit_payment_pending'
	| 'maxio_payments_direct_debit_payment_paid_out'
	| 'maxio_payments_direct_debit_payment_rejected'
	| 'maxio_payments_direct_debit_payment_pending'
	| 'invoice_in_collections_canceled'
	| 'subscription_added_to_group'
	| 'subscription_removed_from_group'
	| 'chargeback_opened'
	| 'chargeback_lost'
	| 'chargeback_accepted'
	| 'chargeback_closed'
	| 'chargeback_won'
	| 'payment_collection_method_changed'
	| 'component_billing_date_changed'
	| 'chjs_tokenization_failure'
	| 'chjs_tokenization_success'
	| 'subscription_term_renewal_scheduled'
	| 'subscription_term_renewal_pending'
	| 'subscription_term_renewal_activated'
	| 'subscription_term_renewal_removed';

export type MaxioExpirationIntervalUnitSchemaInput = 'day' | 'month' | 'never';

export type MaxioFailedPaymentActionSchemaInput =
	| 'leave_open_invoice'
	| 'rollback_to_pending'
	| 'initiate_dunning';

export type MaxioFirstChargeTypeSchemaInput =
	| 'prorated'
	| 'immediate'
	| 'delayed';

export type MaxioGroupBillingSchemaInput = {
	/** A flag indicating whether or not to accrue charges on the new subscription. */
	accrue?: boolean;
	/** A flag indicating whether or not to align the billing date of the new subscription with the billing date of the primary subscription of the hierarchy's default subscription group. Required to be true if prorate is also true. */
	align_date?: boolean;
	/** A flag indicating whether or not to prorate billing of the new subscription for the current period. A value of true is ignored unless align_date is also true. */
	prorate?: boolean;
};

export type MaxioGroupSettingsSchemaInput = {
	/** Attributes of the target customer who will be the responsible payer of the created subscription. Required. */
	target: MaxioGroupTargetSchemaInput;
	/** (Optional) Attributes related to billing date and accrual. Note: Only applicable for new subscriptions. */
	billing?: MaxioGroupBillingSchemaInput;
};

export type MaxioGroupStatusSchemaInput = 'ungrouped' | 'grouped';

export type MaxioGroupTargetSchemaInput = {
	/** The type of object indicated by the id attribute. */
	type: MaxioGroupTargetTypeSchemaInput;
	/** The id of the target customer or subscription to group the existing subscription with. Ignored and should not be included if type is "self", "parent", or "eldest". */
	id?: number;
};

export type MaxioGroupTargetTypeSchemaInput =
	| 'customer'
	| 'subscription'
	| 'self'
	| 'parent'
	| 'eldest';

export type MaxioIntervalUnitSchemaInput = 'day' | 'month';

export type MaxioInvoiceDateFieldSchemaInput =
	| 'created_at'
	| 'due_date'
	| 'issue_date'
	| 'updated_at'
	| 'paid_date';

export type MaxioInvoiceEventTypeSchemaInput =
	| 'issue_invoice'
	| 'apply_credit_note'
	| 'create_credit_note'
	| 'apply_payment'
	| 'apply_debit_note'
	| 'create_debit_note'
	| 'refund_invoice'
	| 'void_invoice'
	| 'void_remainder'
	| 'backport_invoice'
	| 'change_invoice_status'
	| 'change_invoice_collection_method'
	| 'remove_payment'
	| 'failed_payment'
	| 'change_chargeback_status';

export type MaxioInvoicePaymentMethodTypeSchemaInput =
	| 'credit_card'
	| 'check'
	| 'cash'
	| 'money_order'
	| 'ach'
	| 'other';

export type MaxioInvoicePaymentTypeSchemaInput =
	| 'external'
	| 'prepayment'
	| 'service_credit'
	| 'payment';

export type MaxioInvoiceSortFieldSchemaInput =
	| 'status'
	| 'total_amount'
	| 'due_amount'
	| 'created_at'
	| 'updated_at'
	| 'issue_date'
	| 'due_date'
	| 'number';

export type MaxioInvoiceStatusSchemaInput =
	| 'draft'
	| 'open'
	| 'paid'
	| 'pending'
	| 'voided'
	| 'canceled'
	| 'processing';

export type MaxioItemCategorySchemaInput =
	| 'Business Software'
	| 'Consumer Software'
	| 'Digital Services'
	| 'Physical Goods'
	| 'Other';

export type MaxioListComponentsFilterSchemaInput = {
	/** Allows fetching components with matching id based on provided value. Use in query `filter[ids]=1,2,3`. */
	ids?: Array<number>;
	/** Allows fetching components with matching use_site_exchange_rate based on provided value (refers to default price point). Use in query `filter[use_site_exchange_rate]=true`. */
	use_site_exchange_rate?: boolean;
};

export type MaxioListCouponsFilterSchemaInput = {
	/** The type of filter you would like to apply to your search. Use in query `filter[date_field]=created_at`. */
	date_field?: MaxioBasicDateFieldSchemaInput;
	/** The start date (format YYYY-MM-DD) with which to filter the date_field. Returns coupons with a timestamp at or after midnight (12:00:00 AM) in your site’s time zone on the date specified. Use in query `filter[start_date]=2011-12-17`. */
	start_date?: string;
	/** The end date (format YYYY-MM-DD) with which to filter the date_field. Returns coupons with a timestamp up to and including 11:59:59PM in your site’s time zone on the date specified. Use in query `filter[end_date]=2011-12-15`. */
	end_date?: string;
	/** The start date and time (format YYYY-MM-DD HH:MM:SS) with which to filter the date_field. Returns coupons with a timestamp at or after exact time provided in query. You can specify timezone in query - otherwise your site's time zone will be used. If provided, this parameter will be used instead… */
	start_datetime?: string;
	/** The end date and time (format YYYY-MM-DD HH:MM:SS) with which to filter the date_field. Returns coupons with a timestamp at or before exact time provided in query. You can specify timezone in query - otherwise your site's time zone will be used. If provided, this parameter will be used instead… */
	end_datetime?: string;
	/** Allows fetching coupons with matching id based on provided values. Use in query `filter[ids]=1,2,3`. */
	ids?: Array<number>;
	/** Allows fetching coupons with matching codes based on provided values. Use in query `filter[codes]=free,free_trial`. */
	codes?: Array<string>;
	/** If true, restricts the list to coupons whose pricing is recalculated from the site’s current exchange rates, so their currency_prices array contains on-the-fly conversions rather than stored price records. If false, restricts the list to coupons that have manually defined amounts for each… */
	use_site_exchange_rate?: boolean;
	/** Controls returning archived coupons. */
	include_archived?: boolean;
};

export type MaxioListEventsDateFieldSchemaInput = 'created_at';

export type MaxioListProductsFilterSchemaInput = {
	/** Allows fetching products with matching id based on provided values. Use in query `filter[ids]=1,2,3`. */
	ids?: Array<number>;
	/** Allows fetching products only if a prepaid product price point is present or not. To use this filter you also have to include the following param in the request `include=prepaid_product_price_point`. Use in query `filter[prepaid_product_price_point][product_price_point_id]=not_null`. */
	prepaid_product_price_point?: MaxioPrepaidProductPricePointFilterSchemaInput;
	/** Allows fetching products with matching use_site_exchange_rate based on provided value (refers to default price point). Use in query `filter[use_site_exchange_rate]=true`. */
	use_site_exchange_rate?: boolean;
};

export type MaxioListProductsIncludeSchemaInput = 'prepaid_product_price_point';

export type MaxioListSubscriptionsInputProductSchemaInput = number | string;

export type MaxioMeteredComponentSchemaInput = {
	/** A name for this component that is suitable for showing customers and displaying on billing statements, e.g., "Minutes". */
	name: string;
	/** The name of the unit of measurement for the component. It should be singular since it will be automatically pluralized when necessary. e.g., “message”, which may then be shown as “5 messages” on a subscription’s component line-item */
	unit_name: string;
	/** A description for the component that will be displayed to the user on the hosted signup page. */
	description?: string;
	/** A unique identifier for your use that can be used to retrieve this component in subsequent requests. Must start with a letter or number and may only contain lowercase letters, numbers, or the characters '.', ':', '-', or '_'. */
	handle?: string;
	/** Boolean flag describing whether a component is taxable or not. */
	taxable?: boolean;
	/** The identifier for the pricing scheme. See [Product Components](https://help.chargify.com/products/product-components.html) for an overview of pricing schemes. */
	pricing_scheme: MaxioPricingSchemeSchemaInput;
	/** (Not required for ‘per_unit’ pricing schemes) One or more price brackets. See [Price Bracket Rules](https://docs.maxio.com/billing/catalog/products/use-product-pricing-schemes#price-bracket-rules) for an overview of how price brackets work for different pricing schemes. */
	prices?: Array<MaxioPriceSchemaInput>;
	/** Hybrid Pricing only. The secondary pricing model that takes over once usage passes the primary model's included threshold. Applies to Quantity-Based and Metered Components on Sites with Hybrid Pricing enabled; ignored otherwise. Its `prices` brackets start at `1`, not at the primary model's… */
	secondary_pricing?: MaxioSecondaryPricingSchemaInput;
	price_points?: Array<MaxioComponentPricePointItemSchemaInput>;
	/** The amount the customer will be charged per unit when the pricing scheme is “per_unit”. For On/Off Components, this is the amount that the customer will be charged when they turn the component on for the subscription. The price can contain up to 8 decimal places. e.g., 1.00 or 0.0012 or 0.00000065 */
	unit_price?: MaxioMeteredComponentUnitPriceSchemaInput;
	/** A string representing the tax code related to the component type. This is especially important when using AvaTax to tax based on locale. This attribute has a max length of 25 characters. */
	tax_code?: string;
	/** (Only available on Relationship Invoicing sites) Boolean flag describing if the service date range should show for the component on generated invoices. */
	hide_date_range_on_invoice?: boolean;
	display_on_hosted_page?: boolean;
	allow_fractional_quantities?: boolean;
	public_signup_page_ids?: Array<number>;
	/** The numerical interval. e.g., an interval of ‘30’ coupled with an interval_unit of day would mean this component's default price point would renew every 30 days. This property is only available for sites with Multifrequency enabled. */
	interval?: number;
	/** A string representing the interval unit for this component's default price point, either month or day. This property is only available for sites with Multifrequency enabled. */
	interval_unit?: MaxioIntervalUnitSchemaInput | null;
	/** (Optional) Custom UNSPSC commodity code for Level 3/CEDP payment data. When set, this value is sent as the commodity code on invoice line items for this component instead of the default derived from item_category. */
	unspsc_code?: string | null;
};

export type MaxioMeteredComponentUnitPriceSchemaInput = string | number;

export type MaxioOnOffComponentSchemaInput = {
	/** A name for this component that is suitable for showing customers and displaying on billing statements, e.g., "Minutes". */
	name: string;
	/** A description for the component that will be displayed to the user on the hosted signup page. */
	description?: string;
	/** A unique identifier for your use that can be used to retrieve this component in subsequent requests. Must start with a letter or number and may only contain lowercase letters, numbers, or the characters '.', ':', '-', or '_'. */
	handle?: string;
	/** Boolean flag describing whether a component is taxable or not. */
	taxable?: boolean;
	/** The type of credit to be created when upgrading/downgrading. Defaults to the component and then site setting if one is not provided. */
	upgrade_charge?: MaxioCreditTypeSchemaInput | null;
	/** The type of credit to be created when upgrading/downgrading. Defaults to the component and then site setting if one is not provided. */
	downgrade_credit?: MaxioCreditTypeSchemaInput | null;
	price_points?: Array<MaxioComponentPricePointItemSchemaInput>;
	/** This is the amount that the customer will be charged when they turn the component on for the subscription. The price can contain up to 8 decimal places. e.g., 1.00 or 0.0012 or 0.00000065 */
	unit_price: MaxioOnOffComponentUnitPriceSchemaInput;
	/** A string representing the tax code related to the component type. This is especially important when using AvaTax to tax based on locale. This attribute has a max length of 25 characters. */
	tax_code?: string;
	/** (Only available on Relationship Invoicing sites) Boolean flag describing if the service date range should show for the component on generated invoices. */
	hide_date_range_on_invoice?: boolean;
	display_on_hosted_page?: boolean;
	allow_fractional_quantities?: boolean;
	public_signup_page_ids?: Array<number>;
	/** The numerical interval. e.g., an interval of ‘30’ coupled with an interval_unit of day would mean this component's default price point would renew every 30 days. This property is only available for sites with Multifrequency enabled. */
	interval?: number;
	/** A string representing the interval unit for this component's default price point, either month or day. This property is only available for sites with Multifrequency enabled. */
	interval_unit?: MaxioIntervalUnitSchemaInput | null;
	/** (Optional) Custom UNSPSC commodity code for Level 3/CEDP payment data. When set, this value is sent as the commodity code on invoice line items for this component instead of the default derived from item_category. */
	unspsc_code?: string | null;
};

export type MaxioOnOffComponentUnitPriceSchemaInput = string | number;

export type MaxioOverrideSubscriptionSchemaInput = {
	/** Can be used to record an external signup date. Chargify uses this field to record when a subscription first goes active (either at signup or at trial end). Only ISO8601 format is supported. */
	activated_at?: string;
	/** Can be used to record an external cancellation date. Chargify sets this field automatically when a subscription is canceled, whether by request or via dunning. Only ISO8601 format is supported. */
	canceled_at?: string;
	/** Can be used to record a reason for the original cancellation. */
	cancellation_message?: string;
	/** Can be used to record an external expiration date. Chargify sets this field automatically when a subscription expires (ceases billing) after a prescribed amount of time. Only ISO8601 format is supported. This field is not supported when Multi-frequency is enabled for the Site. To change the Term… */
	expires_at?: string;
	/** Can only be used when a subscription is unbilled, which happens when a future initial billing date is passed at subscription creation. The value passed must be before the current date and time. Allows you to set when the period started so mid period component allocations have the correct… */
	current_period_starts_at?: string;
};

export type MaxioPaymentProfileAttributesExpirationMonthSchemaInput =
	| number
	| string;

export type MaxioPaymentProfileAttributesExpirationYearSchemaInput =
	| number
	| string;

export type MaxioPaymentProfileAttributesSchemaInput = {
	/** (Optional) Token received after sending billing information using Maxio.js (formerly Chargify.js). This token must be passed as a sole attribute of `payment_profile_attributes` (e.g., tok_9g6hw85pnpt6knmskpwp4ttt). */
	chargify_token?: string;
	id?: number;
	payment_type?: MaxioPaymentTypeSchemaInput;
	/** (Optional) First name on card or bank account. If omitted, the first_name from customer attributes will be used. */
	first_name?: string;
	/** (Optional) Last name on card or bank account. If omitted, the last_name from customer attributes will be used. */
	last_name?: string;
	masked_card_number?: string;
	/** The full credit card number (string representation, e.g., 5424000000000015) */
	full_number?: string;
	/** (Optional, used only for Subscription Import) If you know the card type (e.g., Visa, MC, etc.) you may supply it here so that we may display the card type in the UI. */
	card_type?: MaxioCardTypeSchemaInput;
	/** (Optional when performing a Subscription Import via vault_token, required otherwise) The 1- or 2-digit credit card expiration month, as an integer or string, e.g., 5 */
	expiration_month?: MaxioPaymentProfileAttributesExpirationMonthSchemaInput;
	/** (Optional when performing a Subscription Import via vault_token, required otherwise) The 4-digit credit card expiration year, as an integer or string, e.g., 2012 */
	expiration_year?: MaxioPaymentProfileAttributesExpirationYearSchemaInput;
	/** (Optional, may be required by your product configuration or gateway settings) The credit card or bank account billing street address (e.g., 123 Main St.). This value is merely passed through to the payment gateway. */
	billing_address?: string;
	/** (Optional) Second line of the customer’s billing address, e.g., Apt. 100 */
	billing_address_2?: string | null;
	/** (Optional, may be required by your product configuration or gateway settings) The credit card or bank account billing address city (e.g., “Boston”). This value is merely passed through to the payment gateway. */
	billing_city?: string;
	/** (Optional, may be required by your product configuration or gateway settings) The credit card or bank account billing address state (e.g., MA). This value is merely passed through to the payment gateway. This must conform to the… */
	billing_state?: string;
	/** (Optional, may be required by your product configuration or gateway settings) The credit card or bank account billing address country, required in [ISO_3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format (e.g., “US”). This value is merely passed through to the payment… */
	billing_country?: string;
	/** (Optional, may be required by your product configuration or gateway settings) The credit card or bank account billing address zip code (e.g., 12345). This value is merely passed through to the payment gateway. */
	billing_zip?: string;
	/** (Optional, used only for Subscription Import) The vault that stores the payment profile with the provided vault_token. */
	current_vault?: MaxioAllVaultsSchemaInput;
	/** (Optional, used only for Subscription Import) The “token” provided by your vault storage for an already stored payment profile */
	vault_token?: string;
	/** (Optional, used only for Subscription Import) (only for Authorize.Net CIM storage or Square) The customerProfileId for the owner of the customerPaymentProfileId provided as the vault_token */
	customer_vault_token?: string;
	customer_id?: number;
	paypal_email?: string;
	/** (Required for Square unless importing with vault_token and customer_vault_token) The nonce generated by the Square Javascript library (SqPaymentForm) */
	payment_method_nonce?: string;
	/** (Optional) This attribute is only available if MultiGateway feature is enabled for your Site. This feature is in the Private Beta currently. gateway_handle is used to directly select a gateway where a payment profile will be stored in. Every connected gateway must have a unique gateway handle… */
	gateway_handle?: string;
	/** (Optional, may be required by your gateway settings) The 3- or 4-digit Card Verification Value. This value is merely passed through to the payment gateway. */
	cvv?: string;
	/** (Optional, used only for Subscription Import) If you have the last 4 digits of the credit card number, you may supply them here so that we may create a masked card number (e.g., XXXX-XXXX-XXXX-1234) for display in the UI. Last 4 digits are required for refunds in Auth.Net. */
	last_four?: string;
};

export type MaxioPaymentTypeSchemaInput =
	| 'credit_card'
	| 'bank_account'
	| 'paypal_account'
	| 'apple_pay';

export type MaxioPrepaidProductPricePointFilterSchemaInput = {
	/** Passed as a parameter to list methods to return only non null values. */
	product_price_point_id: string;
};

export type MaxioPriceEndingQuantitySchemaInput = number | string;

export type MaxioPriceSchemaInput = {
	starting_quantity: MaxioPriceStartingQuantitySchemaInput;
	ending_quantity?: MaxioPriceEndingQuantitySchemaInput | null;
	/** The price can contain up to 8 decimal places. e.g., 1.00 or 0.0012 or 0.00000065 */
	unit_price: MaxioPriceUnitPriceSchemaInput;
};

export type MaxioPriceStartingQuantitySchemaInput = number | string;

export type MaxioPriceUnitPriceSchemaInput = number | string;

export type MaxioPricingSchemeSchemaInput =
	| 'stairstep'
	| 'volume'
	| 'per_unit'
	| 'tiered';

export type MaxioQScopeSchemaInput =
	| 'full_name'
	| 'first_name'
	| 'last_name'
	| 'organization'
	| 'customer_reference'
	| 'subscription_reference'
	| 'last_four';

export type MaxioQuantityBasedComponentSchemaInput = {
	/** A name for this component that is suitable for showing customers and displaying on billing statements, e.g., "Minutes". */
	name: string;
	/** “The name of the unit of measurement for the component. It should be singular since it will be automatically pluralized when necessary. e.g., “message”, which may then be shown as “5 messages” on a subscription’s component line-item.” */
	unit_name: string;
	/** A description for the component that will be displayed to the user on the hosted signup page. */
	description?: string;
	/** A unique identifier for your use that can be used to retrieve this component in subsequent requests. Must start with a letter or number and may only contain lowercase letters, numbers, or the characters '.', ':', '-', or '_'. */
	handle?: string;
	/** Boolean flag describing whether a component is taxable or not. */
	taxable?: boolean;
	/** The identifier for the pricing scheme. See [Product Components](https://help.chargify.com/products/product-components.html) for an overview of pricing schemes. */
	pricing_scheme: MaxioPricingSchemeSchemaInput;
	/** (Not required for ‘per_unit’ pricing schemes) One or more price brackets. See [Price Bracket Rules](https://docs.maxio.com/billing/catalog/products/use-product-pricing-schemes#price-bracket-rules) for an overview of how price brackets work for different pricing schemes. */
	prices?: Array<MaxioPriceSchemaInput>;
	/** Hybrid Pricing only. The secondary pricing model that takes over once usage passes the primary model's included threshold. Applies to Quantity-Based and Metered Components on Sites with Hybrid Pricing enabled; ignored otherwise. Its `prices` brackets start at `1`, not at the primary model's… */
	secondary_pricing?: MaxioSecondaryPricingSchemaInput;
	/** The type of credit to be created when upgrading/downgrading. Defaults to the component and then site setting if one is not provided. */
	upgrade_charge?: MaxioCreditTypeSchemaInput | null;
	/** The type of credit to be created when upgrading/downgrading. Defaults to the component and then site setting if one is not provided. */
	downgrade_credit?: MaxioCreditTypeSchemaInput | null;
	price_points?: Array<MaxioComponentPricePointItemSchemaInput>;
	/** The amount the customer will be charged per unit when the pricing scheme is “per_unit”. For On/Off Components, this is the amount that the customer will be charged when they turn the component on for the subscription. The price can contain up to 8 decimal places. e.g., 1.00 or 0.0012 or 0.00000065 */
	unit_price?: MaxioQuantityBasedComponentUnitPriceSchemaInput;
	/** A string representing the tax code related to the component type. This is especially important when using AvaTax to tax based on locale. This attribute has a max length of 25 characters. */
	tax_code?: string;
	/** (Only available on Relationship Invoicing sites) Boolean flag describing if the service date range should show for the component on generated invoices. */
	hide_date_range_on_invoice?: boolean;
	recurring?: boolean;
	display_on_hosted_page?: boolean;
	allow_fractional_quantities?: boolean;
	public_signup_page_ids?: Array<number>;
	/** The numerical interval. e.g., an interval of ‘30’ coupled with an interval_unit of day would mean this component’s default price point would renew every 30 days. This property is only available for sites with Multifrequency enabled. */
	interval?: number;
	/** A string representing the interval unit for this component's default price point, either month or day. This property is only available for sites with Multifrequency enabled. */
	interval_unit?: MaxioIntervalUnitSchemaInput | null;
	/** (Optional) Custom UNSPSC commodity code for Level 3/CEDP payment data. When set, this value is sent as the commodity code on invoice line items for this component instead of the default derived from item_category. */
	unspsc_code?: string | null;
};

export type MaxioQuantityBasedComponentUnitPriceSchemaInput = string | number;

export type MaxioReactivateSubscriptionRequestResumeSchemaInput =
	| boolean
	| MaxioResumeOptionsSchemaInput;

export type MaxioReactivationBillingSchemaInput = {
	/** You may choose how to handle the reactivation charge for that subscription: 1) `prorated` A prorated charge for the product price will be attempted to complete the period 2) `immediate` A full-price charge for the product price will be attempted immediately 3) `delayed` A full-price charge for… */
	reactivation_charge?: MaxioReactivationChargeSchemaInput;
};

export type MaxioReactivationChargeSchemaInput =
	| 'prorated'
	| 'immediate'
	| 'delayed';

export type MaxioRefundConsolidatedInvoiceSchemaInput = {
	/** A description for the refund */
	memo: string;
	/** The ID of the payment to be refunded */
	payment_id: number;
	/** An array of segment uids to refund or the string 'all' to indicate that all segments should be refunded */
	segment_uids: MaxioRefundConsolidatedInvoiceSegmentUidsSchemaInput;
	/** Flag that marks refund as external (no money is returned to the customer). Defaults to `false`. */
	external?: boolean;
	/** If set to true, creates credit and applies it to an invoice. Defaults to `false`. */
	apply_credit?: boolean;
	/** The amount of payment to be refunded in decimal format. Example: "10.50". This will default to the full amount of the payment if not provided. */
	amount?: string;
};

export type MaxioRefundConsolidatedInvoiceSegmentUidsSchemaInput =
	| Array<string>
	| string;

export type MaxioRefundInvoiceRequestRefundSchemaInput =
	| MaxioRefundInvoiceSchemaInput
	| MaxioRefundConsolidatedInvoiceSchemaInput;

export type MaxioRefundInvoiceSchemaInput = {
	/** The amount to be refunded in decimal format as a string. Example: "10.50". Must not exceed the remaining refundable balance of the payment. */
	amount: string;
	/** A description that will be attached to the refund */
	memo: string;
	/** The ID of the payment to be refunded */
	payment_id: number;
	/** Flag that marks refund as external (no money is returned to the customer). Defaults to `false`. */
	external?: boolean;
	/** If set to true, creates credit and applies it to an invoice. Defaults to `false`. */
	apply_credit?: boolean;
	/** If `apply_credit` is set to false and refunding full amount, if `void_invoice` is set to true, invoice will be voided after refund. Defaults to `false`. */
	void_invoice?: boolean;
};

export type MaxioRenewalPreviewComponentComponentIdSchemaInput =
	| string
	| number;

export type MaxioRenewalPreviewComponentPricePointIdSchemaInput =
	| string
	| number;

export type MaxioRenewalPreviewComponentSchemaInput = {
	/** Either the component's Chargify id or its handle prefixed with `handle:` */
	component_id?: MaxioRenewalPreviewComponentComponentIdSchemaInput;
	/** The quantity for which you wish to preview billing. This is useful if you want to preview a predicted, higher usage value than is currently present on the subscription. This quantity represents: - Whether or not an on/off component is enabled - use 0 for disabled or 1 for enabled - The desired… */
	quantity?: number;
	/** Either the component price point's Chargify id or its handle prefixed with `handle:` */
	price_point_id?: MaxioRenewalPreviewComponentPricePointIdSchemaInput;
};

export type MaxioResumeOptionsSchemaInput = {
	/** Chargify will only attempt to resume the subscription's billing period. If not resumable, the subscription will be left in its current state. */
	require_resume?: boolean;
	/** Indicates whether or not Chargify should clear the subscription's existing balance before attempting to resume the subscription. If subscription cannot be resumed, the balance will remain as it was before the attempt to resume was made. */
	forgive_balance?: boolean;
};

export type MaxioResumptionChargeSchemaInput =
	| 'prorated'
	| 'immediate'
	| 'delayed';

export type MaxioSecondaryPricingSchemaInput = {
	/** Required, unless you send the top-level `secondary_pricing_scheme` instead (Create and Update Component Price Point only). A block with neither returns `422` (`Secondary pricing scheme must be defined`). */
	pricing_scheme?: MaxioPricingSchemeSchemaInput;
	prices?: Array<MaxioPriceSchemaInput>;
};

export type MaxioSortingDirectionSchemaInput = 'asc' | 'desc';

export type MaxioSubscriptionComponentCustomPriceSegmentSchemaInput = {
	/** A value that will occur in your events that you want to bill upon. For a boolean segmenting property, send the value as a string, `"true"` or `"false"`. */
	segment_property_1_value?: MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty1ValueSchemaInput;
	/** A value that will occur in your events that you want to bill upon. For a boolean segmenting property, send the value as a string, `"true"` or `"false"`. */
	segment_property_2_value?: MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty2ValueSchemaInput;
	/** A value that will occur in your events that you want to bill upon. For a boolean segmenting property, send the value as a string, `"true"` or `"false"`. */
	segment_property_3_value?: MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty3ValueSchemaInput;
	/** A value that will occur in your events that you want to bill upon. For a boolean segmenting property, send the value as a string, `"true"` or `"false"`. */
	segment_property_4_value?: MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty4ValueSchemaInput;
	/** A value that will occur in your events that you want to bill upon. For a boolean segmenting property, send the value as a string, `"true"` or `"false"`. */
	segment_property_5_value?: MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty5ValueSchemaInput;
	/** A value that will occur in your events that you want to bill upon. For a boolean segmenting property, send the value as a string, `"true"` or `"false"`. */
	segment_property_6_value?: MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty6ValueSchemaInput;
	/** A value that will occur in your events that you want to bill upon. For a boolean segmenting property, send the value as a string, `"true"` or `"false"`. */
	segment_property_7_value?: MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty7ValueSchemaInput;
	/** A value that will occur in your events that you want to bill upon. For a boolean segmenting property, send the value as a string, `"true"` or `"false"`. */
	segment_property_8_value?: MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty8ValueSchemaInput;
	/** A value that will occur in your events that you want to bill upon. For a boolean segmenting property, send the value as a string, `"true"` or `"false"`. */
	segment_property_9_value?: MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty9ValueSchemaInput;
	/** A value that will occur in your events that you want to bill upon. For a boolean segmenting property, send the value as a string, `"true"` or `"false"`. */
	segment_property_10_value?: MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty10ValueSchemaInput;
	/** The identifier for the pricing scheme. See [Product Components](https://help.chargify.com/products/product-components.html) for an overview of pricing schemes. */
	pricing_scheme: MaxioPricingSchemeSchemaInput;
	/** The rates for this segment. Use one price for a flat rate, or several price brackets for a tiered, volume or stairstep scheme. */
	prices: Array<MaxioCreateOrUpdateSegmentPriceSchemaInput>;
};

export type MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty10ValueSchemaInput =
	| string
	| number;

export type MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty1ValueSchemaInput =
	| string
	| number;

export type MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty2ValueSchemaInput =
	| string
	| number;

export type MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty3ValueSchemaInput =
	| string
	| number;

export type MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty4ValueSchemaInput =
	| string
	| number;

export type MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty5ValueSchemaInput =
	| string
	| number;

export type MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty6ValueSchemaInput =
	| string
	| number;

export type MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty7ValueSchemaInput =
	| string
	| number;

export type MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty8ValueSchemaInput =
	| string
	| number;

export type MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty9ValueSchemaInput =
	| string
	| number;

export type MaxioSubscriptionCustomPriceExpirationIntervalSchemaInput =
	| string
	| number;

export type MaxioSubscriptionCustomPriceInitialChargeInCentsSchemaInput =
	| string
	| number;

export type MaxioSubscriptionCustomPriceIntervalSchemaInput = string | number;

export type MaxioSubscriptionCustomPricePriceInCentsSchemaInput =
	| string
	| number;

export type MaxioSubscriptionCustomPriceSchemaInput = {
	/** (Optional) */
	name?: string;
	/** (Optional) */
	handle?: string;
	/** Required if using `custom_price` attribute. */
	price_in_cents: MaxioSubscriptionCustomPricePriceInCentsSchemaInput;
	/** Required if using `custom_price` attribute. */
	interval: MaxioSubscriptionCustomPriceIntervalSchemaInput;
	/** Required if using `custom_price` attribute. */
	interval_unit: MaxioIntervalUnitSchemaInput | null;
	/** (Optional) */
	trial_price_in_cents?: MaxioSubscriptionCustomPriceTrialPriceInCentsSchemaInput;
	/** (Optional) */
	trial_interval?: MaxioSubscriptionCustomPriceTrialIntervalSchemaInput;
	/** (Optional) */
	trial_interval_unit?: MaxioIntervalUnitSchemaInput;
	/** Indicates how a trial is handled when the trial period ends and there is no credit card on file. For `no_obligation`, the subscription transitions to a Trial Ended state. Maxio will not send any emails or statements. For `payment_expected`, the subscription transitions to a Past Due state. Maxio… */
	trial_type?: MaxioTrialTypeSchemaInput | null;
	/** (Optional) */
	initial_charge_in_cents?: MaxioSubscriptionCustomPriceInitialChargeInCentsSchemaInput;
	/** (Optional) */
	initial_charge_after_trial?: boolean;
	/** (Optional) */
	expiration_interval?: MaxioSubscriptionCustomPriceExpirationIntervalSchemaInput;
	/** (Optional) */
	expiration_interval_unit?: MaxioExpirationIntervalUnitSchemaInput | null;
	/** (Optional) */
	tax_included?: boolean;
	/** (Optional) The ID of a catalog price point of the same product to use as the list price. Ignored unless list vs sales pricing is enabled for the site. */
	list_price_point_id?: number | null;
	/** (Optional) When list vs sales pricing is enabled and `list_price_point_id` is omitted, the product's default price point is used as the list price unless this is `false`. Defaults to `true`. */
	use_default_list_price?: boolean;
};

export type MaxioSubscriptionCustomPriceTrialIntervalSchemaInput =
	| string
	| number;

export type MaxioSubscriptionCustomPriceTrialPriceInCentsSchemaInput =
	| string
	| number;

export type MaxioSubscriptionDateFieldSchemaInput =
	| 'current_period_ends_at'
	| 'current_period_starts_at'
	| 'created_at'
	| 'activated_at'
	| 'canceled_at'
	| 'expires_at'
	| 'trial_started_at'
	| 'trial_ended_at'
	| 'updated_at';

export type MaxioSubscriptionIncludeSchemaInput =
	| 'coupons'
	| 'self_service_page_token';

export type MaxioSubscriptionListIncludeSchemaInput =
	| 'self_service_page_token'
	| 'current_account_balance_in_cents'
	| 'current_billing_amount'
	| 'coupons';

export type MaxioSubscriptionPurgeTypeSchemaInput =
	| 'customer'
	| 'payment_profile';

export type MaxioSubscriptionSortSchemaInput =
	| 'signup_date'
	| 'period_start'
	| 'period_end'
	| 'next_assessment'
	| 'updated_at'
	| 'created_at'
	| 'total_payments'
	| 'id'
	| 'open_balance'
	| 'expires_at';

export type MaxioSubscriptionStateFilterSchemaInput =
	| 'active'
	| 'canceled'
	| 'expired'
	| 'expired_cards'
	| 'expired_cards_(live_subscriptions)'
	| 'expired_cards_(all_subscriptions)'
	| 'on_hold'
	| 'awaiting_signup'
	| 'awaiting_signup_date'
	| 'past_due'
	| 'pending_cancellation'
	| 'pending_renewal'
	| 'prepaid_dunning'
	| 'suspended'
	| 'trial_ended'
	| 'trialing'
	| 'unpaid';

export type MaxioTrialTypeSchemaInput = 'no_obligation' | 'payment_expected';

export type MaxioUpdateComponentSchemaInput = {
	handle?: string;
	/** The name of the Component, suitable for display on statements. e.g., Text Messages. */
	name?: string;
	/** The description of the component. */
	description?: string | null;
	accounting_code?: string | null;
	/** Boolean flag describing whether a component is taxable or not. */
	taxable?: boolean;
	/** A string representing the tax code related to the component type. This is especially important when using AvaTax to tax based on locale. This attribute has a max length of 25 characters. */
	tax_code?: string | null;
	/** One of the following: Business Software, Consumer Software, Digital Services, Physical Goods, Other */
	item_category?: MaxioItemCategorySchemaInput | null;
	display_on_hosted_page?: boolean;
	/** The type of credit to be created when upgrading/downgrading. Defaults to the component and then site setting if one is not provided. */
	upgrade_charge?: MaxioCreditTypeSchemaInput | null;
	/** For components using legacy Events Based Billing, changes the attached site-owned metric. An unchanged metric ID does not change the source. Sites using Maxio Metering ignore this input. This ID does not identify a Maxio Metering meter. */
	event_based_billing_metric_id?: number;
	/** For components using Maxio Metering, changes the attached merchant-owned meter. Do not supply together with a non-blank metering_formula. Ignored for components using legacy Events Based Billing; not applicable to other component kinds. */
	metering_meter_id?: number;
	/** For components using Maxio Metering, sets an Advanced Formula using meters available to the site. Supply a non-blank formula; do not supply together with metering_meter_id. Ignored for components using legacy Events Based Billing; not applicable to other component kinds. */
	metering_formula?: string;
	/** (Optional) Custom UNSPSC commodity code for Level 3/CEDP payment data. When set, this value is sent as the commodity code on invoice line items for this component instead of the default derived from item_category. */
	unspsc_code?: string | null;
};

export type MaxioUpdateCustomerSchemaInput = {
	first_name?: string;
	last_name?: string;
	email?: string;
	cc_emails?: string;
	organization?: string;
	reference?: string;
	address?: string;
	address_2?: string;
	city?: string;
	state?: string;
	zip?: string;
	country?: string;
	phone?: string;
	/** Set a specific language on a customer record. */
	locale?: string;
	vat_number?: string;
	/** The two-letter ISO 3166-1 country code that qualifies the customer's tax ID. Required when `entity_identifier_kind` is `vat_eu` or `national_tax`, and used to derive the kind when only the legacy `vat_number` is sent. */
	vat_country?: string;
	/** The kind of tax or business identifier held by the customer: - `vat_eu`: an EU VAT number. Requires `vat_country` to be an EU member state code or `GB`. - `national_tax`: a national tax ID registered outside the EU. Requires `vat_country` to be one of `AL`, `AM`, `AR`, `AU`, `BR`, `CA`, `CH`,… */
	entity_identifier_kind?: MaxioEntityIdentifierKindSchemaInput;
	/** The customer's tax or business identifier, sent together with `entity_identifier_kind`. Advanced Billing trims surrounding whitespace and stores the value in uppercase. */
	entity_identifier_value?: string;
	tax_exempt?: boolean;
	/** Whether surcharging is enabled for the customer. Only applied on sites where surcharging control is enabled. */
	surcharging?: boolean;
	tax_exempt_reason?: string;
	parent_id?: number | null;
	/** Is the customer verified to use ACH as a payment method. Available only on the Authorize.Net gateway. */
	verified?: boolean | null;
	/** The Salesforce ID of the customer */
	salesforce_id?: string | null;
	/** The ID of the Branding Theme assigned to this customer as the customer's default Branding Theme. This customer-level Branding Theme is used when a subscription does not have its own subscription-level Branding Theme. Available only when Branding Themes are enabled for the site. */
	branding_theme_id?: number | null;
};

export type MaxioUpdateInvoiceItemComponentIdSchemaInput = string | number;

export type MaxioUpdateInvoiceItemPricePointIdSchemaInput = string | number;

export type MaxioUpdateInvoiceItemProductIdSchemaInput = string | number;

export type MaxioUpdateInvoiceItemProductPricePointIdSchemaInput =
	| string
	| number;

export type MaxioUpdateInvoiceItemQuantitySchemaInput = number | string;

export type MaxioUpdateInvoiceItemSchemaInput = {
	title?: string;
	/** The quantity can contain up to 8 decimal places. e.g., 1.00 or 0.0012 or 0.00000065. If you submit a value with more than 8 decimal places, we will round it down to the 8th decimal place. */
	quantity?: MaxioUpdateInvoiceItemQuantitySchemaInput;
	/** The unit_price can contain up to 8 decimal places. e.g., 1.00 or 0.0012 or 0.00000065. If you submit a value with more than 8 decimal places, we will round it down to the 8th decimal place. */
	unit_price?: MaxioUpdateInvoiceItemUnitPriceSchemaInput;
	/** Set to true to automatically calculate taxes. Site must be configured to use and calculate taxes. If using AvaTax, a tax_code parameter must also be sent. */
	taxable?: boolean;
	/** A string representing the tax code related to the product type. This is especially important when using AvaTax to tax based on locale. This attribute has a max length of 25 characters. */
	tax_code?: string;
	/** YYYY-MM-DD */
	period_range_start?: string;
	/** YYYY-MM-DD */
	period_range_end?: string;
	/** Product handle or product id. */
	product_id?: MaxioUpdateInvoiceItemProductIdSchemaInput;
	/** Component handle or component id. */
	component_id?: MaxioUpdateInvoiceItemComponentIdSchemaInput;
	/** Price point handle or id. For component. */
	price_point_id?: MaxioUpdateInvoiceItemPricePointIdSchemaInput;
	product_price_point_id?: MaxioUpdateInvoiceItemProductPricePointIdSchemaInput;
	description?: string;
	/** Unique identifier of an existing line item on the invoice. When provided, the matching line item is updated with the submitted attributes. When omitted, a new line item is added to the invoice. */
	uid?: string;
	/** Set to `true` together with `uid` to remove the matching line item from the invoice. Line items not referenced in the request remain unchanged. */
	_destroy?: boolean;
};

export type MaxioUpdateInvoiceItemUnitPriceSchemaInput = number | string;

export type MaxioUpdateInvoiceSchemaInput = {
	/** Line item changes to apply. Line items without a `uid` are added, line items with a `uid` are updated, and line items with a `uid` and `_destroy` set to `true` are removed. Existing line items not referenced in the array remain unchanged. */
	line_items?: Array<MaxioUpdateInvoiceItemSchemaInput>;
	/** New issue date for the invoice (format YYYY-MM-DD). This date is interpreted and validated in your site's time zone. It must be today or a date in the past — future dates are not accepted. The due date is recalculated from the issue date and net terms. */
	issue_date?: string;
	/** Number of days after the issue date on which the invoice is due. The due date is recalculated when net terms or the issue date change. */
	net_terms?: number;
	/** Custom payment instructions displayed on the invoice. */
	payment_instructions?: string;
	/** A custom memo displayed on the invoice. */
	memo?: string;
	/** Replaces the seller address on the invoice */
	seller_address?: MaxioCreateInvoiceAddressSchemaInput;
	/** Replaces the billing address on the invoice */
	billing_address?: MaxioCreateInvoiceAddressSchemaInput;
	/** Replaces the shipping address on the invoice */
	shipping_address?: MaxioCreateInvoiceAddressSchemaInput;
	/** When present, replaces all discounts currently applied to the invoice. Send an empty array to remove all discounts. */
	coupons?: Array<MaxioCreateInvoiceCouponSchemaInput>;
};

export type MaxioUpdatePaymentProfileSchemaInput = {
	/** The first name of the card holder. */
	first_name?: string;
	/** The last name of the card holder. */
	last_name?: string;
	/** The full credit card number */
	full_number?: string;
	/** The type of card used. */
	card_type?: MaxioCardTypeSchemaInput;
	/** (Optional when performing an Import via vault_token, required otherwise) The 1- or 2-digit credit card expiration month, as an integer or string, e.g., 5 */
	expiration_month?: string;
	/** (Optional when performing an Import via vault_token, required otherwise) The 4-digit credit card expiration year, as an integer or string, e.g., 2012 */
	expiration_year?: string;
	/** The vault that stores the payment profile with the provided `vault_token`. Use `bogus` for testing. */
	current_vault?: MaxioAllVaultsSchemaInput;
	/** The credit card or bank account billing street address (e.g., 123 Main St.). This value is merely passed through to the payment gateway. */
	billing_address?: string;
	/** The credit card or bank account billing address city (e.g., “Boston”). This value is merely passed through to the payment gateway. */
	billing_city?: string;
	/** The credit card or bank account billing address state (e.g., MA). This value is merely passed through to the payment gateway. This must conform to the [ISO_3166-1](https://en.wikipedia.org/wiki/ISO_3166-1#Current_codes) in order to be valid for tax locale purposes. */
	billing_state?: string;
	/** The credit card or bank account billing address zip code (e.g., 12345). This value is merely passed through to the payment gateway. */
	billing_zip?: string;
	/** The credit card or bank account billing address country, required in [ISO_3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format (e.g., “US”). This value is merely passed through to the payment gateway. Some gateways require country codes in a specific format. Check your… */
	billing_country?: string;
	/** Second line of the customer’s billing address, e.g., Apt. 100 */
	billing_address_2?: string | null;
};

export type MaxioUpdateSubscriptionComponentSchemaInput = {
	component_id?: number;
	/** Create or update custom pricing unique to the subscription. Used in place of `price_point_id`. */
	custom_price?: MaxioComponentCustomPriceSchemaInput;
};

export type MaxioUpdateSubscriptionNetTermsSchemaInput = string | number;

export type MaxioUpdateSubscriptionSchemaInput = {
	credit_card_attributes?: MaxioCreditCardAttributesSchemaInput;
	/** Set to the handle of a different product to change the subscription's product. */
	product_handle?: string;
	/** Set to the id of a different product to change the subscription's product. */
	product_id?: number;
	product_change_delayed?: boolean;
	/** Set to an empty string to cancel a delayed product change. */
	next_product_id?: string;
	next_product_price_point_id?: string;
	/** A day of month that subscription will be processed on. Can be 1 up to 28 or 'end'. */
	snap_day?: MaxioUpdateSubscriptionSnapDaySchemaInput;
	/** (Optional) Set this attribute to a future date/time to update a subscription in the Awaiting Signup Date state, to Awaiting Signup. In the Awaiting Signup state, a subscription behaves like any other. It can be canceled, allocated to, or have its billing date changed, etc. When the… */
	initial_billing_at?: string;
	/** (Optional) Set this attribute to true to move the subscription from Awaiting Signup, to Awaiting Signup Date. Use this when you want to update a subscription that has an unknown initial billing date. When the first billing date is known, update a subscription to set the `initial_billing_at`… */
	defer_signup?: boolean;
	next_billing_at?: string;
	/** The ID of the Branding Theme to assign to this subscription. When set, this subscription-level Branding Theme is used instead of the customer's default Branding Theme for subscription-related documents and communications that use subscription theming. Pass null or an empty value to clear the… */
	branding_theme_id?: number | null;
	/** Timestamp giving the expiration date of this subscription (if any). You may manually change the expiration date at any point during a subscription period. */
	expires_at?: string;
	payment_collection_method?: string;
	receives_invoice_emails?: boolean;
	net_terms?: MaxioUpdateSubscriptionNetTermsSchemaInput;
	stored_credential_transaction_id?: number;
	reference?: string;
	/** (Optional) Used in place of `product_price_point_id` to define a custom price point unique to the subscription. A subscription can have up to 30 custom price points. Exceeding this limit will result in an API error. */
	custom_price?: MaxioSubscriptionCustomPriceSchemaInput;
	/** (Optional) An array of component ids and custom prices to be added to the subscription. */
	components?: Array<MaxioUpdateSubscriptionComponentSchemaInput>;
	/** Enable Communication Delay feature, making sure no communication (email or SMS) is sent to the Customer between 9PM and 8AM in time zone set by the `dunning_communication_delay_time_zone` attribute. */
	dunning_communication_delay_enabled?: boolean;
	/** Time zone for the Dunning Communication Delay feature. */
	dunning_communication_delay_time_zone?: string | null;
	/** Set to change the current product's price point. */
	product_price_point_id?: number;
	/** Set to change the current product's price point. */
	product_price_point_handle?: string;
};

export type MaxioUpdateSubscriptionSnapDaySchemaInput = string | number;

export type MaxioUpsertPrepaidConfigurationSchemaInput = {
	initial_funding_amount_in_cents?: number;
	replenish_to_amount_in_cents?: number;
	auto_replenish?: boolean;
	replenish_threshold_amount_in_cents?: number;
};

export type MaxioVoidInvoiceSchemaInput = {
	reason: string;
};

export type MaxioWebhookOrderSchemaInput = 'newest_first' | 'oldest_first';

export type MaxioWebhookStatusSchemaInput =
	| 'successful'
	| 'failed'
	| 'pending'
	| 'paused';

export type MaxioWebhookSubscriptionSchemaInput =
	| 'billing_date_change'
	| 'component_allocation_change'
	| 'chjs_tokenization_failure'
	| 'chjs_tokenization_success'
	| 'customer_create'
	| 'customer_update'
	| 'dunning_step_reached'
	| 'expiring_card'
	| 'expiration_date_change'
	| 'invoice_issued'
	| 'invoice_pending'
	| 'metered_usage'
	| 'payment_failure'
	| 'payment_success'
	| 'direct_debit_payment_pending'
	| 'direct_debit_payment_paid_out'
	| 'direct_debit_payment_rejected'
	| 'prepaid_subscription_balance_changed'
	| 'prepaid_usage'
	| 'refund_failure'
	| 'refund_success'
	| 'renewal_failure'
	| 'renewal_success'
	| 'signup_failure'
	| 'signup_success'
	| 'statement_closed'
	| 'statement_settled'
	| 'subscription_card_update'
	| 'subscription_group_card_update'
	| 'subscription_product_change'
	| 'subscription_product_change_scheduled'
	| 'subscription_state_change'
	| 'trial_end_notice'
	| 'upcoming_renewal_notice'
	| 'upgrade_downgrade_failure'
	| 'upgrade_downgrade_success'
	| 'pending_cancellation_change'
	| 'subscription_prepayment_account_balance_changed'
	| 'subscription_service_credit_account_balance_changed';

export type MaxioAllocationSettingsSchema = {
	/** The type of credit to be created when upgrading/downgrading. Defaults to the component and then site setting if one is not provided. */
	upgrade_charge?: MaxioCreditTypeSchema | null;
	/** The type of credit to be created when upgrading/downgrading. Defaults to the component and then site setting if one is not provided. */
	downgrade_credit?: MaxioCreditTypeSchema | null;
	/** Either "true" or "false". */
	accrue_charge?: string | null;
};

export type MaxioApplePayPaymentProfileSchema = {
	/** The Chargify-assigned ID of the Apple Pay payment profile. */
	id?: number | null;
	/** The first name of the Apple Pay account holder */
	first_name?: string | null;
	/** The last name of the Apple Pay account holder */
	last_name?: string | null;
	/** The Chargify-assigned ID for the customer record to which the Apple Pay account belongs */
	customer_id?: number | null;
	/** The vault that stores the payment profile with the provided vault_token. */
	current_vault?: MaxioApplePayVaultSchema | null;
	/** The “token” provided by your vault storage for an already stored payment profile */
	vault_token?: string | null;
	/** The current billing street address for the Apple Pay account */
	billing_address?: string | null;
	/** The current billing address city for the Apple Pay account */
	billing_city?: string | null;
	/** The current billing address state for the Apple Pay account */
	billing_state?: string | null;
	/** The current billing address zip code for the Apple Pay account */
	billing_zip?: string | null;
	/** The current billing address country for the Apple Pay account */
	billing_country?: string | null;
	customer_vault_token?: string | null;
	/** The current billing street address, second line, for the Apple Pay account */
	billing_address_2?: string | null;
	payment_type?: MaxioPaymentTypeSchema | null;
	site_gateway_setting_id?: number | null;
	gateway_handle?: string | null;
	/** A timestamp indicating when this payment profile was created */
	created_at?: string | null;
	/** A timestamp indicating when this payment profile was last updated */
	updated_at?: string | null;
};

export type MaxioApplePayVaultSchema = string;

export type MaxioAppliedCreditNoteDataSchema = {
	/** The UID of the credit note */
	uid?: string | null;
	/** The number of the credit note */
	number?: string | null;
};

export type MaxioApplyCreditNoteEventDataSchema = {
	/** Unique identifier for the credit note application. It is generated automatically by Chargify and has the prefix "cdt_" followed by alphanumeric characters. */
	uid?: string | null;
	/** A unique, identifying string that appears on the credit note and in places it is referenced. */
	credit_note_number?: string | null;
	/** Unique identifier for the credit note. It is generated automatically by Chargify and has the prefix "cn_" followed by alphanumeric characters. */
	credit_note_uid?: string | null;
	/** The full, original amount of the credit note. */
	original_amount?: string | null;
	/** The amount of the credit note applied to invoice. */
	applied_amount?: string | null;
	/** The time the credit note was applied, in ISO 8601 format, i.e. "2019-06-07T17:20:06Z" */
	transaction_time?: string | null;
	/** The credit note memo. */
	memo?: string | null;
	/** The role of the credit note (e.g. 'general') */
	role?: string | null;
	/** Shows whether it was applied to consolidated invoice or not. */
	consolidated_invoice?: boolean | null;
	/** List of credit notes applied to children invoices (if consolidated invoice) */
	applied_credit_notes?: Array<MaxioAppliedCreditNoteDataSchema> | null;
};

export type MaxioApplyCreditNoteEventSchema = {
	id?: number | null;
	timestamp?: string | null;
	invoice?: MaxioInvoiceSchema | null;
	event_type?: MaxioInvoiceEventTypeSchema | null;
	/** Example schema for an `apply_credit_note` event */
	event_data?: MaxioApplyCreditNoteEventDataSchema | null;
};

export type MaxioApplyDebitNoteEventDataSchema = {
	/** A unique, identifying string that appears on the debit note and in places it is referenced. */
	debit_note_number?: string | null;
	/** Unique identifier for the debit note. It is generated automatically by Chargify and has the prefix "db_" followed by alphanumeric characters. */
	debit_note_uid?: string | null;
	/** The full, original amount of the debit note. */
	original_amount?: string | null;
	/** The amount of the debit note applied to invoice. */
	applied_amount?: string | null;
	/** The debit note memo. */
	memo?: string | null;
	/** The time the debit note was applied, in ISO 8601 format, i.e. "2019-06-07T17:20:06Z" */
	transaction_time?: string | null;
};

export type MaxioApplyDebitNoteEventSchema = {
	id?: number | null;
	timestamp?: string | null;
	invoice?: MaxioInvoiceSchema | null;
	event_type?: MaxioInvoiceEventTypeSchema | null;
	/** Example schema for an `apply_debit_note` event */
	event_data?: MaxioApplyDebitNoteEventDataSchema | null;
};

export type MaxioApplyPaymentEventDataSchema = {
	consolidation_level?: MaxioInvoiceConsolidationLevelSchema | null;
	/** The payment memo */
	memo?: string | null;
	/** The full, original amount of the payment transaction as a string in full units. Incoming payments can be split amongst several invoices, which will result in a `applied_amount` less than the `original_amount`. Example: A $100.99 payment, of which $40.11 is applied to this invoice, will have an… */
	original_amount?: string | null;
	/** The amount of the payment applied to this invoice. Incoming payments can be split amongst several invoices, which will result in a `applied_amount` less than the `original_amount`. Example: A $100.99 payment, of which $40.11 is applied to this invoice, will have an `applied_amount` of `"40.11"`. */
	applied_amount?: string | null;
	/** The time the payment was applied, in ISO 8601 format, i.e. "2019-06-07T17:20:06Z" */
	transaction_time?: string | null;
	/** A nested data structure detailing the method of payment */
	payment_method?: MaxioInvoiceEventPaymentSchema | null;
	/** The Chargify id of the original payment */
	transaction_id?: number | null;
	parent_invoice_number?: number | null;
	remaining_prepayment_amount?: string | null;
	prepayment?: boolean | null;
	external?: boolean | null;
};

export type MaxioApplyPaymentEventSchema = {
	id?: number | null;
	timestamp?: string | null;
	invoice?: MaxioInvoiceSchema | null;
	event_type?: MaxioInvoiceEventTypeSchema | null;
	/** Example schema for an `apply_payment` event */
	event_data?: MaxioApplyPaymentEventDataSchema | null;
};

export type MaxioBackportInvoiceEventSchema = {
	id?: number | null;
	timestamp?: string | null;
	invoice?: MaxioInvoiceSchema | null;
	event_type?: MaxioInvoiceEventTypeSchema | null;
	/** Example schema for an `backport_invoice` event */
	event_data?: MaxioInvoiceSchema | null;
};

export type MaxioBankAccountHolderTypeSchema = string;

export type MaxioBankAccountPaymentProfileSchema = {
	/** The Chargify-assigned ID of the stored bank account. This value can be used as an input to payment_profile_id when creating a subscription, in order to re-use a stored payment profile for the same customer. */
	id?: number | null;
	/** The first name of the bank account holder */
	first_name?: string | null;
	/** The last name of the bank account holder */
	last_name?: string | null;
	/** The Chargify-assigned ID for the customer record to which the bank account belongs */
	customer_id?: number | null;
	/** The vault that stores the payment profile with the provided vault_token. Use `bogus` for testing. */
	current_vault?: MaxioBankAccountVaultSchema | null;
	/** The "token" provided by your vault storage for an already stored payment profile */
	vault_token?: string | null;
	/** The current billing street address for the bank account */
	billing_address?: string | null;
	/** The current billing address city for the bank account */
	billing_city?: string | null;
	/** The current billing address state for the bank account */
	billing_state?: string | null;
	/** The current billing address zip code for the bank account */
	billing_zip?: string | null;
	/** The current billing address country for the bank account */
	billing_country?: string | null;
	/** (only for Authorize.Net CIM storage): the customerProfileId for the owner of the customerPaymentProfileId provided as the vault_token. */
	customer_vault_token?: string | null;
	/** The current billing street address, second line, for the bank account */
	billing_address_2?: string | null;
	/** The bank where the account resides */
	bank_name?: string | null;
	/** A string representation of the stored bank routing number with all but the last 4 digits marked with X's (i.e. 'XXXXXXX1111'). payment_type will be bank_account. */
	masked_bank_routing_number?: string | null;
	/** A string representation of the stored bank account number with all but the last 4 digits marked with X's (i.e. 'XXXXXXX1111'). */
	masked_bank_account_number?: string | null;
	/** Defaults to checking */
	bank_account_type?: MaxioBankAccountTypeSchema | null;
	/** Defaults to personal */
	bank_account_holder_type?: MaxioBankAccountHolderTypeSchema | null;
	payment_type?: MaxioPaymentTypeSchema | null;
	/** Denotes whether a bank account has been verified by providing the amounts of two small deposits made into the account. */
	verified?: boolean | null;
	site_gateway_setting_id?: number | null;
	gateway_handle?: string | null;
	/** A timestamp indicating when this payment profile was created */
	created_at?: string | null;
	/** A timestamp indicating when this payment profile was last updated */
	updated_at?: string | null;
};

export type MaxioBankAccountTypeSchema = string;

export type MaxioBankAccountVaultSchema = string;

export type MaxioBillingManifestItemSchema = {
	/** A handle for the line item transaction type */
	transaction_type?: MaxioLineItemTransactionTypeSchema | null;
	/** A handle for the billing manifest line item kind */
	kind?: MaxioBillingManifestLineItemKindSchema | null;
	amount_in_cents?: number | null;
	memo?: string | null;
	discount_amount_in_cents?: number | null;
	taxable_amount_in_cents?: number | null;
	component_id?: number | null;
	component_handle?: string | null;
	component_name?: string | null;
	product_id?: number | null;
	product_handle?: string | null;
	product_name?: string | null;
	period_range_start?: string | null;
	period_range_end?: string | null;
};

export type MaxioBillingManifestLineItemKindSchema = string;

export type MaxioBillingManifestSchema = {
	line_items?: Array<MaxioBillingManifestItemSchema> | null;
	total_in_cents?: number | null;
	total_discount_in_cents?: number | null;
	total_tax_in_cents?: number | null;
	subtotal_in_cents?: number | null;
	start_date?: string | null;
	end_date?: string | null;
	period_type?: string | null;
	existing_balance_in_cents?: number | null;
};

export type MaxioCalendarBillingSchema = {
	/** A day of month that subscription will be processed on. Can be 1 up to 28 or 'end'. */
	snap_day?: MaxioCalendarBillingSnapDaySchema | null;
	calendar_billing_first_charge?: MaxioFirstChargeTypeSchema | null;
};

export type MaxioCalendarBillingSnapDaySchema = number | string;

export type MaxioCancellationMethodSchema = string;

export type MaxioCardTypeSchema = string;

export type MaxioChangeChargebackStatusEventDataSchema = {
	chargeback_status?: MaxioChargebackStatusSchema | null;
};

export type MaxioChangeChargebackStatusEventSchema = {
	id?: number | null;
	timestamp?: string | null;
	invoice?: MaxioInvoiceSchema | null;
	event_type?: MaxioInvoiceEventTypeSchema | null;
	/** Example schema for an `change_chargeback_status` event */
	event_data?: MaxioChangeChargebackStatusEventDataSchema | null;
};

export type MaxioChangeInvoiceCollectionMethodEventDataSchema = {
	/** The previous collection method of the invoice. */
	from_collection_method?: string | null;
	/** The new collection method of the invoice. */
	to_collection_method?: string | null;
};

export type MaxioChangeInvoiceCollectionMethodEventSchema = {
	id?: number | null;
	timestamp?: string | null;
	invoice?: MaxioInvoiceSchema | null;
	event_type?: MaxioInvoiceEventTypeSchema | null;
	/** Example schema for an `change_invoice_collection_method` event */
	event_data?: MaxioChangeInvoiceCollectionMethodEventDataSchema | null;
};

export type MaxioChangeInvoiceStatusEventDataSchema = {
	/** Identifier for the transaction within the payment gateway. */
	gateway_trans_id?: string | null;
	/** The monetary value associated with the linked payment, expressed in dollars. */
	amount?: string | null;
	/** The status of the invoice before any changes occurred. See [Invoice Statuses](https://docs.maxio.com/billing/invoicing/overview/understand-how-invoices-are-generated#invoice-statuses) for more. */
	from_status?: MaxioInvoiceStatusSchema | null;
	/** The updated status of the invoice after changes have been made. See [Invoice Statuses](https://docs.maxio.com/billing/invoicing/overview/understand-how-invoices-are-generated#invoice-statuses) for more. */
	to_status?: MaxioInvoiceStatusSchema | null;
	consolidation_level?: MaxioInvoiceConsolidationLevelSchema | null;
};

export type MaxioChangeInvoiceStatusEventSchema = {
	id?: number | null;
	timestamp?: string | null;
	invoice?: MaxioInvoiceSchema | null;
	event_type?: MaxioInvoiceEventTypeSchema | null;
	/** Example schema for an `change_invoice_status` event */
	event_data?: MaxioChangeInvoiceStatusEventDataSchema | null;
};

export type MaxioChargebackStatusSchema = string;

export type MaxioChjsTokenizationFailureSchema = {
	errors?: string | null;
	/** PCI-safe cardholder fields only. Full card numbers, CVV, and billing address are never included. */
	payment_profile_params?: MaxioPaymentProfileParamsSchema | null;
};

export type MaxioChjsTokenizationSuccessSchema = {
	payment_profile?: MaxioTokenizedPaymentProfileSchema | null;
	gateway_customer_id?: number | null;
};

export type MaxioCollectionMethodSchema = string;

export type MaxioComponentAllocationChangeAllocatedQuantitySchema =
	| number
	| string;

export type MaxioComponentAllocationChangeSchema = {
	previous_allocation?: number | null;
	new_allocation?: number | null;
	component_id?: number | null;
	component_handle?: string | null;
	memo?: string | null;
	allocation_id?: number | null;
	allocated_quantity?: MaxioComponentAllocationChangeAllocatedQuantitySchema | null;
};

export type MaxioComponentCostDataRateTierSchema = {
	starting_quantity?: number | null;
	ending_quantity?: number | null;
	quantity?: string | null;
	unit_price?: string | null;
	amount?: string | null;
};

export type MaxioComponentCostDataSchema = {
	component_code_id?: number | null;
	price_point_id?: number | null;
	product_id?: number | null;
	quantity?: string | null;
	amount?: string | null;
	/** The identifier for the pricing scheme. See [Product Components](https://help.chargify.com/products/product-components.html) for an overview of pricing schemes. */
	pricing_scheme?: MaxioPricingSchemeSchema | null;
	tiers?: Array<MaxioComponentCostDataRateTierSchema> | null;
};

export type MaxioComponentCustomPriceSchema = {
	/** Whether or not the price point includes tax */
	tax_included?: boolean | null;
	/** Omit for On/Off components. */
	pricing_scheme?: MaxioPricingSchemeSchema | null;
	/** The numerical interval. e.g., an interval of ‘30’ coupled with an interval_unit of day would mean this component price point would renew every 30 days. This property is only available for sites with Multifrequency enabled. */
	interval?: number | null;
	/** A string representing the interval unit for this component price point, either month or day. This property is only available for sites with Multifrequency enabled. */
	interval_unit?: MaxioIntervalUnitSchema | null;
	/** (Optional) Id of the price point to use for list price calculations when overriding the customer price. */
	list_price_point_id?: number | null;
	/** (Optional) When list vs sales pricing is enabled and `list_price_point_id` is omitted, the component's default price point is used as the list price unless this is `false`. Defaults to `true`. */
	use_default_list_price?: boolean | null;
	/** On/off components only need one price bracket starting at 1. */
	prices?: Array<MaxioPriceSchema> | null;
	/** Applicable only to prepaid usage components. Controls whether the allocated quantity renews each period. */
	renew_prepaid_allocation?: boolean | null;
	/** Applicable only to prepaid usage components. Controls whether remaining units roll over to the next period. */
	rollover_prepaid_remainder?: boolean | null;
	/** Applicable only when rollover is enabled. Number of `expiration_interval_unit`s after which rollover amounts expire. */
	expiration_interval?: number | null;
	/** Applicable only when rollover is enabled. Interval unit for rollover expiration (month or day). */
	expiration_interval_unit?: MaxioExpirationIntervalUnitSchema | null;
	/** Applicable only to segmented event-based components on sites using Maxio Metering. Per-segment rates for the component: each entry sets the pricing scheme and prices for one segment of the component's meter, identified by its property values. Accepted only by Create Subscription and Update… */
	segments?: Array<MaxioSubscriptionComponentCustomPriceSegmentSchema> | null;
};

export type MaxioComponentKindSchema = string;

export type MaxioComponentPriceSchema = {
	id?: number | null;
	component_id?: number | null;
	starting_quantity?: number | null;
	ending_quantity?: number | null;
	unit_price?: string | null;
	price_point_id?: number | null;
	formatted_unit_price?: string | null;
	segment_id?: number | null;
};

export type MaxioComponentResponseSchema = {
	component?: MaxioComponentSchema | null;
};

export type MaxioComponentSchema = {
	/** The unique ID assigned to the component by Chargify. This ID can be used to fetch the component from the API. */
	id?: number | null;
	/** The name of the Component, suitable for display on statements. e.g., Text Messages. */
	name?: string | null;
	/** The component API handle */
	handle?: string | null;
	pricing_scheme?: MaxioPricingSchemeSchema | null;
	/** The name of the unit that the component’s usage is measured in. e.g., message */
	unit_name?: string | null;
	/** The amount the customer will be charged per unit. This field is only populated for ‘per_unit’ pricing schemes, otherwise it may be null. */
	unit_price?: string | null;
	/** The id of the Product Family to which the Component belongs. `null` for a Wallet Product, which has no Product Family. */
	product_family_id?: number | null;
	/** The name of the Product Family to which the Component belongs. `null` for a Wallet Product, which has no Product Family. */
	product_family_name?: string | null;
	/** The handle of the Product Family to which the Component belongs. `null` for a Wallet Product, which has no Product Family. */
	product_family_handle?: string | null;
	/** deprecated - use unit_price instead. */
	price_per_unit_in_cents?: number | null;
	/** A handle for the component type */
	kind?: MaxioComponentKindSchema | null;
	/** Boolean flag describing whether a component is archived or not. */
	archived?: boolean | null;
	/** The description of the component. */
	description?: string | null;
	default_price_point_id?: number | null;
	/** Applicable only to prepaid usage components. An array of overage price brackets. */
	overage_prices?: Array<MaxioComponentPriceSchema> | null;
	/** An array of price brackets. If the component uses the ‘per_unit’ pricing scheme, this array will be empty. */
	prices?: Array<MaxioComponentPriceSchema> | null;
	/** Count for the number of price points associated with the component */
	price_point_count?: number | null;
	/** URL that points to the location to read the existing price points via GET request */
	price_points_url?: string | null;
	default_price_point_name?: string | null;
	/** Boolean flag describing whether a component is taxable or not. */
	taxable?: boolean | null;
	/** A string representing the tax code related to the component type. This is especially important when using AvaTax to tax based on locale. This attribute has a max length of 25 characters. */
	tax_code?: string | null;
	recurring?: boolean | null;
	/** The type of credit to be created when upgrading/downgrading. Defaults to the component and then site setting if one is not provided. */
	upgrade_charge?: MaxioCreditTypeSchema | null;
	/** The type of credit to be created when upgrading/downgrading. Defaults to the component and then site setting if one is not provided. */
	downgrade_credit?: MaxioCreditTypeSchema | null;
	/** Timestamp indicating when this component was created */
	created_at?: string | null;
	/** Timestamp indicating when this component was updated */
	updated_at?: string | null;
	/** Timestamp indicating when this component was archived */
	archived_at?: string | null;
	/** (Only available on Relationship Invoicing sites) Boolean flag describing if the service date range should show for the component on generated invoices. */
	hide_date_range_on_invoice?: boolean | null;
	allow_fractional_quantities?: boolean | null;
	/** One of the following: Business Software, Consumer Software, Digital Services, Physical Goods, Other */
	item_category?: MaxioItemCategorySchema | null;
	use_site_exchange_rate?: boolean | null;
	/** E.g. Internal ID or SKU Number */
	accounting_code?: string | null;
	/** The ID of an attached metric from legacy Events Based Billing. Omitted if no metric is attached. If the metric is linked to a Maxio Metering meter, the response can include both event_based_billing_metric_id and metering_meter_id. */
	event_based_billing_metric_id?: number | null;
	/** The ID of an attached single Maxio Metering meter. Omitted if no single meter is attached, including when the component uses only an Advanced Formula. If a legacy Events Based Billing metric is linked to the meter, the response can include both metering_meter_id and event_based_billing_metric_id. */
	metering_meter_id?: number | null;
	/** The numerical interval. e.g., an interval of ‘30’ coupled with an interval_unit of day would mean this component’s default price point would renew every 30 days. This property is only available for sites with Multifrequency enabled. */
	interval?: number | null;
	/** A string representing the interval unit for this component's default price point, either month or day. This property is only available for sites with Multifrequency enabled. */
	interval_unit?: MaxioIntervalUnitSchema | null;
	/** (Optional) Custom UNSPSC commodity code for Level 3/CEDP payment data. When set, this value is sent as the commodity code on invoice line items for this component instead of the default derived from item_category. */
	unspsc_code?: string | null;
	/** The active feature catalog items attached to this component. Present only when the request includes `include_features=true`. */
	features?: Array<MaxioFeatureCatalogItemSchema> | null;
};

export type MaxioCompoundingStrategySchema = string;

export type MaxioCountResponseSchema = {
	count?: number | null;
};

export type MaxioCouponCurrencySchema = {
	id?: number | null;
	currency?: string | null;
	price?: number | null;
	coupon_id?: number | null;
};

export type MaxioCouponResponseSchema = {
	coupon?: MaxioCouponSchema | null;
};

export type MaxioCouponRestrictionSchema = {
	id?: number | null;
	item_type?: MaxioRestrictionTypeSchema | null;
	item_id?: number | null;
	name?: string | null;
	handle?: string | null;
};

export type MaxioCouponSchema = {
	id?: number | null;
	name?: string | null;
	code?: string | null;
	description?: string | null;
	amount?: number | null;
	amount_in_cents?: number | null;
	product_family_id?: number | null;
	product_family_name?: string | null;
	start_date?: string | null;
	/** After the given time, this coupon code will be invalid for new signups. Recurring discounts started before this date will continue to recur even after this date. */
	end_date?: string | null;
	percentage?: string | null;
	recurring?: boolean | null;
	recurring_scheme?: MaxioRecurringSchemeSchema | null;
	duration_period_count?: number | null;
	duration_interval?: number | null;
	duration_interval_unit?: string | null;
	duration_interval_span?: string | null;
	/** If set to true, discount is not limited (credits will carry forward to next billing). */
	allow_negative_balance?: boolean | null;
	archived_at?: string | null;
	conversion_limit?: string | null;
	/** A stackable coupon can be combined with other coupons on a Subscription. */
	stackable?: boolean | null;
	/** Applicable only to stackable coupons. For `compound`, Percentage-based discounts will be calculated against the remaining price, after prior discounts have been calculated. For `full-price`, Percentage-based discounts will always be calculated against the original item price, before other… */
	compounding_strategy?: MaxioCompoundingStrategySchema | null;
	use_site_exchange_rate?: boolean | null;
	created_at?: string | null;
	updated_at?: string | null;
	discount_type?: MaxioDiscountTypeSchema | null;
	exclude_mid_period_allocations?: boolean | null;
	apply_on_cancel_at_end_of_period?: boolean | null;
	apply_on_subscription_expiration?: boolean | null;
	coupon_restrictions?: Array<MaxioCouponRestrictionSchema> | null;
	/** Returned in read, find, and list endpoints if the query parameter is provided. */
	currency_prices?: Array<MaxioCouponCurrencySchema> | null;
};

export type MaxioCreateCreditNoteEventSchema = {
	id?: number | null;
	timestamp?: string | null;
	invoice?: MaxioInvoiceSchema | null;
	event_type?: MaxioInvoiceEventTypeSchema | null;
	/** Example schema for an `create_credit_note` event */
	event_data?: MaxioCreditNoteSchema | null;
};

export type MaxioCreateDebitNoteEventSchema = {
	id?: number | null;
	timestamp?: string | null;
	invoice?: MaxioInvoiceSchema | null;
	event_type?: MaxioInvoiceEventTypeSchema | null;
	/** Example schema for an `create_debit_note` event */
	event_data?: MaxioDebitNoteSchema | null;
};

export type MaxioCreateOrUpdateSegmentPriceSchema = {
	starting_quantity?: number | null;
	ending_quantity?: number | null;
	/** The price can contain up to 8 decimal places. e.g., 1.00 or 0.0012 or 0.00000065 */
	unit_price?: MaxioCreateOrUpdateSegmentPriceUnitPriceSchema | null;
};

export type MaxioCreateOrUpdateSegmentPriceUnitPriceSchema = string | number;

export type MaxioCreditAccountBalanceChangedSchema = {
	reason?: string | null;
	service_credit_account_balance_in_cents?: number | null;
	service_credit_balance_change_in_cents?: number | null;
	currency_code?: string | null;
	at_time?: string | null;
};

export type MaxioCreditCardPaymentProfileSchema = {
	/** The Chargify-assigned ID of the stored card. This value can be used as an input to payment_profile_id when creating a subscription, in order to re-use a stored payment profile for the same customer. */
	id?: number | null;
	/** The first name of the card holder. */
	first_name?: string | null;
	/** The last name of the card holder. */
	last_name?: string | null;
	/** A string representation of the credit card number with all but the last 4 digits masked with X’s (e.g., ‘XXXX-XXXX-XXXX-1234’). */
	masked_card_number?: string | null;
	/** The type of card used. */
	card_type?: MaxioCardTypeSchema | null;
	/** An integer representing the expiration month of the card(1 – 12). */
	expiration_month?: number | null;
	/** An integer representing the 4-digit expiration year of the card(e.g., ‘2012’). */
	expiration_year?: number | null;
	/** The Chargify-assigned id for the customer record to which the card belongs. */
	customer_id?: number | null;
	/** The vault that stores the payment profile with the provided `vault_token`. Use `bogus` for testing. */
	current_vault?: MaxioCreditCardVaultSchema | null;
	/** The “token” provided by your vault storage for an already stored payment profile. */
	vault_token?: string | null;
	/** The current billing street address for the card. */
	billing_address?: string | null;
	/** The current billing address city for the card. */
	billing_city?: string | null;
	/** The current billing address state for the card. */
	billing_state?: string | null;
	/** The current billing address zip code for the card. */
	billing_zip?: string | null;
	/** The current billing address country for the card. */
	billing_country?: string | null;
	/** (only for Authorize.Net CIM storage): the customerProfileId for the owner of the customerPaymentProfileId provided as the vault_token. */
	customer_vault_token?: string | null;
	/** The current billing street address, second line, for the card. */
	billing_address_2?: string | null;
	payment_type?: MaxioPaymentTypeSchema | null;
	disabled?: boolean | null;
	/** Token received after sending billing information using Maxio.js (formerly Chargify.js). This token will only be received if passed as a sole attribute of credit_card_attributes (e.g., tok_9g6hw85pnpt6knmskpwp4ttt). */
	chargify_token?: string | null;
	site_gateway_setting_id?: number | null;
	/** An identifier of connected gateway. */
	gateway_handle?: string | null;
	/** A timestamp indicating when this payment profile was created */
	created_at?: string | null;
	/** A timestamp indicating when this payment profile was last updated */
	updated_at?: string | null;
};

export type MaxioCreditCardVaultSchema = string;

export type MaxioCreditNoteApplicationSchema = {
	uid?: string | null;
	transaction_time?: string | null;
	invoice_uid?: string | null;
	memo?: string | null;
	applied_amount?: string | null;
};

export type MaxioCreditNoteLineItemSchema = {
	/** Unique identifier for the line item. Useful when cross-referencing the line against individual discounts in the `discounts` or `taxes` lists. */
	uid?: string | null;
	/** A short descriptor for the credit given by this line. */
	title?: string | null;
	/** Detailed description for the credit given by this line. May include proration details in plain text. Note: this string may contain line breaks that are hints for the best display format on the credit note. */
	description?: string | null;
	/** The quantity or count of units credited by the line item. This is a decimal number represented as a string. (See "About Decimal Numbers".) */
	quantity?: string | null;
	/** The price per unit for the line item. When tiered pricing was used (i.e., not every unit was actually priced at the same price) this will be the blended average cost per unit and the `tiered_unit_price` field will be set to `true`. */
	unit_price?: string | null;
	/** The line subtotal, generally calculated as `quantity * unit_price`. This is the canonical amount of record for the line - when rounding differences are in play, `subtotal_amount` takes precedence over the value derived from `quantity * unit_price` (which may not have the proper precision to… */
	subtotal_amount?: string | null;
	/** The approximate discount of just this line. The value is approximated in cases where rounding errors make it difficult to apportion exactly a total discount among many lines. Several lines may have been summed prior to applying the discount to arrive at `discount_amount` for the invoice -… */
	discount_amount?: string | null;
	/** The approximate tax of just this line. The value is approximated in cases where rounding errors make it difficult to apportion exactly a total tax among many lines. Several lines may have been summed prior to applying the tax rate to arrive at `tax_amount` for the invoice - backing that out to… */
	tax_amount?: string | null;
	/** Whether the unit price for this line item is tax-inclusive. When `true`, `unit_price` already includes tax and `tax_amount` represents the portion of the price attributable to tax. When `false`, any applicable tax is added on top of the price. The value is inherited from the source price point's… */
	tax_included?: boolean | null;
	/** The non-canonical total amount for the line. `subtotal_amount` is the canonical amount for a line. The invoice `total_amount` is derived from the sum of the line `subtotal_amount`s and discounts or taxes applied thereafter. Therefore, due to rounding or precision errors, the sum of line… */
	total_amount?: string | null;
	/** When `true`, indicates that the actual pricing scheme for the line was tiered, so the `unit_price` shown is the blended average for all units. */
	tiered_unit_price?: boolean | null;
	/** Start date for the period credited by this line. The format is `"YYYY-MM-DD"`. */
	period_range_start?: string | null;
	/** End date for the period credited by this line. The format is `"YYYY-MM-DD"`. */
	period_range_end?: string | null;
	/** The ID of the product being credited. This may be set even for component credits, so true product-only (non-component) credits will also have a nil `component_id`. */
	product_id?: number | null;
	/** The version of the product being credited. */
	product_version?: number | null;
	/** The ID of the component being credited. Will be `nil` for non-component credits. */
	component_id?: number | null;
	/** The price point ID of the component being credited. Will be `nil` for non-component credits. */
	price_point_id?: number | null;
	/** The unit price from the list price point, in decimal format */
	list_unit_price?: string | null;
	/** The total amount for the line item at the list price, in decimal format */
	list_total_amount?: string | null;
	/** The ID of the list price point this line item's sales price is compared against */
	list_price_point_id?: number | null;
	billing_schedule_item_id?: number | null;
	custom_item?: boolean | null;
	/** The date a prepaid allocation is set to expire. Only present on line items representing prepaid component allocations. The format is `"YYYY-MM-DD"`. */
	prepaid_allocation_expires_at?: string | null;
};

export type MaxioCreditNoteSchema = {
	/** Unique identifier for the credit note. It is generated automatically by Chargify and has the prefix "cn_" followed by alphanumeric characters. */
	uid?: string | null;
	/** ID of the site to which the credit note belongs. */
	site_id?: number | null;
	/** ID of the customer to which the credit note belongs. */
	customer_id?: number | null;
	/** ID of the subscription that generated the credit note. */
	subscription_id?: number | null;
	/** A unique, identifying string that appears on the credit note and in places it is referenced. While the UID is long and not appropriate to show to customers, the number is usually shorter and consumable by the customer and the merchant alike. A saved credit note always has a number. The value is… */
	number?: string | null;
	/** A monotonically increasing number assigned to credit notes as they are created. This number is unique within a site and can be used to sort and order credit notes. A saved credit note always has a sequence number. The value is `null` only in `refund_invoice` event data when the refund did not… */
	sequence_number?: number | null;
	/** Date the credit note was issued to the customer. This is the date that the credit was made available for application, and may come before it is fully applied. The format is `"YYYY-MM-DD"`. */
	issue_date?: string | null;
	/** Credit notes are applied to invoices to offset invoiced amounts - they reduce the amount due. This field is the date the credit note became fully applied to invoices. If the credit note has been partially applied, this field will not have a value until it has been fully applied. The format is… */
	applied_date?: string | null;
	/** Current status of the credit note. */
	status?: MaxioCreditNoteStatusSchema | null;
	/** The ISO 4217 currency code (3 character string) representing the currency of the credit note amount fields. */
	currency?: string | null;
	/** The memo printed on credit note, which is a description of the reason for the credit. */
	memo?: string | null;
	/** Information about the seller (merchant) listed on the masthead of the credit note. */
	seller?: MaxioInvoiceSellerSchema | null;
	/** Information about the customer who is owner or recipient of the credited subscription. */
	customer?: MaxioInvoiceCustomerSchema | null;
	/** The billing address of the credit subscription. */
	billing_address?: MaxioInvoiceAddressSchema | null;
	/** The shipping address of the credited subscription. */
	shipping_address?: MaxioInvoiceAddressSchema | null;
	/** Subtotal of the credit note, which is the sum of all line items before discounts or taxes. Note that this is a positive amount representing the credit back to the customer. */
	subtotal_amount?: string | null;
	/** Total discount applied to the credit note. Note that this is a positive amount representing the discount amount being credited back to the customer (i.e., a credit on an earlier discount). For example, if the original purchase was $1.00 and the original discount was $0.10, a credit of $0.50 of… */
	discount_amount?: string | null;
	/** Total tax of the credit note. Note that this is a positive amount representing a previously taxed amount being credited back to the customer (i.e., a credit of an earlier tax). For example, if the original purchase was $1.00 and the original tax was $0.10, a credit of $0.50 of the original… */
	tax_amount?: string | null;
	/** The credit note total, which is `subtotal_amount - discount_amount + tax_amount`. */
	total_amount?: string | null;
	/** The amount of the credit note that has already been applied to invoices. */
	applied_amount?: string | null;
	/** The amount of the credit note remaining to be applied to invoices, which is `total_amount - applied_amount`. */
	remaining_amount?: string | null;
	/** Line items on the credit note. */
	line_items?: Array<MaxioCreditNoteLineItemSchema> | null;
	discounts?: Array<MaxioInvoiceDiscountSchema> | null;
	taxes?: Array<MaxioInvoiceTaxSchema> | null;
	applications?: Array<MaxioCreditNoteApplicationSchema> | null;
	refunds?: Array<MaxioInvoiceRefundSchema> | null;
	/** An array of origin invoices for the credit note. Learn more about [Origin Invoice from our docs](https://docs.maxio.com/billing/invoicing/working-with-invoices/how-credit-notes-work#how-origin-invoices-work). */
	origin_invoices?: Array<MaxioOriginInvoiceSchema> | null;
};

export type MaxioCreditNoteStatusSchema = string;

export type MaxioCreditTypeSchema = string;

export type MaxioCustomFieldOwnerSchema = string;

export type MaxioCustomFieldValueChangeSchema = {
	event_type?: string | null;
	metafield_name?: string | null;
	metafield_id?: number | null;
	old_value?: string | null;
	new_value?: string | null;
	resource_type?: string | null;
	resource_id?: number | null;
};

export type MaxioCustomerResponseSchema = {
	customer?: MaxioCustomerSchema | null;
};

export type MaxioCustomerSchema = {
	/** The first name of the customer */
	first_name?: string | null;
	/** The last name of the customer */
	last_name?: string | null;
	/** The email address of the customer */
	email?: string | null;
	/** “A comma-separated list of emails that should be cc’d on all customer communications (e.g., “joe@example.com, sue@example.com”)” */
	cc_emails?: string | null;
	/** The organization of the customer. If no value, `null` or empty string is provided, `organization` will be populated with the customer's first and last name, separated with a space. */
	organization?: string | null;
	/** The unique identifier used within your own application for this customer */
	reference?: string | null;
	/** The customer ID in Chargify */
	id?: number | null;
	/** The timestamp in which the customer object was created in Chargify */
	created_at?: string | null;
	/** The timestamp in which the customer object was last edited */
	updated_at?: string | null;
	/** The customer’s shipping street address (e.g., “123 Main St.”) */
	address?: string | null;
	/** Second line of the customer’s shipping address e.g., “Apt. 100” */
	address_2?: string | null;
	/** The customer’s shipping address city (e.g., “Boston”) */
	city?: string | null;
	/** The customer’s shipping address state (e.g., “MA”) */
	state?: string | null;
	/** The customer's full name of state */
	state_name?: string | null;
	/** The customer’s shipping address zip code (e.g., “12345”) */
	zip?: string | null;
	/** The customer shipping address country */
	country?: string | null;
	/** The customer's full name of country */
	country_name?: string | null;
	/** The phone number of the customer */
	phone?: string | null;
	/** Is the customer verified to use ACH as a payment method. */
	verified?: boolean | null;
	/** The timestamp of when the Billing Portal entry was created at for the customer */
	portal_customer_created_at?: string | null;
	/** The timestamp of when the Billing Portal invite was last sent at */
	portal_invite_last_sent_at?: string | null;
	/** The timestamp of when the Billing Portal invite was last accepted */
	portal_invite_last_accepted_at?: string | null;
	/** The tax exempt status for the customer. Acceptable values are true or 1 for true and false or 0 for false. */
	tax_exempt?: boolean | null;
	/** Whether surcharging is enabled for the customer. Only included on sites where surcharging control is enabled. */
	surcharging?: boolean | null;
	/** The VAT business identification number for the customer. This number is used to determine VAT tax opt out rules. It is not validated when added or updated on a customer record. Instead, it is validated via VIES before calculating taxes. Only valid business identification numbers will allow for… */
	vat_number?: string | null;
	/** The two-letter ISO 3166-1 country code that qualifies the customer's VAT number. Set to `null` when an identifier is stored through `entity_identifier_kind` for a kind that is not tied to a VAT country, meaning `company_reg`, `gln`, `duns`, or `lei`. */
	vat_country?: string | null;
	/** The kind of tax or business identifier held by the customer. Returned as `null` when the customer has no entity identifier, including a legacy customer whose `vat_number` predates entity identifiers. */
	entity_identifier_kind?: MaxioEntityIdentifierKindSchema | null;
	/** The value of the customer's tax or business identifier. Returned as `null` when the customer has no entity identifier. */
	entity_identifier_value?: string | null;
	/** The parent ID in Chargify if applicable. Parent is another Customer object. */
	parent_id?: number | null;
	/** The locale for the customer to identify language-region */
	locale?: string | null;
	default_subscription_group_uid?: string | null;
	/** The Salesforce ID for the customer */
	salesforce_id?: string | null;
	/** The Tax Exemption Reason Code for the customer */
	tax_exempt_reason?: string | null;
	/** The default auto-renewal profile ID for the customer */
	default_auto_renewal_profile_id?: number | null;
	/** The Maxio-generated unique identifier for the customer. */
	maxioid?: string | null;
	/** The ID of the Branding Theme assigned to this customer as the customer's default Branding Theme. This customer-level Branding Theme is used when a subscription does not have its own subscription-level Branding Theme. Available only when Branding Themes are enabled for the site. */
	branding_theme_id?: number | null;
	/** The kind of electronic address held by the customer, such as `ovt_fi` or `addressing_line_fr`. Returned as `null` when the customer has no electronic address. */
	electronic_address_kind?: string | null;
	/** The customer's electronic address identifier value. Returned as `null` when the customer has no electronic address. */
	electronic_address_value?: string | null;
	/** The customer's autopay enrollment mode: `disabled`, `manual_enroll`, or `auto_enroll`. Returned as `null` when no mode is set. This field is omitted on sites without invoice-centric billing. */
	autopay_enrollment?: string | null;
};

export type MaxioDebitNoteRoleSchema = string;

export type MaxioDebitNoteSchema = {
	/** Unique identifier for the debit note. It is generated automatically by Chargify and has the prefix "db_" followed by alphanumeric characters. */
	uid?: string | null;
	/** ID of the site to which the debit note belongs. */
	site_id?: number | null;
	/** ID of the customer to which the debit note belongs. */
	customer_id?: number | null;
	/** ID of the subscription that generated the debit note. */
	subscription_id?: number | null;
	/** A unique identifier that appears on the debit note and in places it is referenced. */
	number?: number | null;
	/** A monotonically increasing number assigned to debit notes as they are created. */
	sequence_number?: number | null;
	/** Unique identifier for the connected credit note. It is generated automatically by Chargify and has the prefix "cn_" followed by alphanumeric characters. While the UID is long and not appropriate to show to customers, the number is usually shorter and consumable by the customer and the merchant… */
	origin_credit_note_uid?: string | null;
	/** A unique identifying string of the connected credit note. */
	origin_credit_note_number?: string | null;
	/** Date the document was issued to the customer. This is the date that the document was made available for payment. The format is "YYYY-MM-DD". */
	issue_date?: string | null;
	/** Debit notes are applied to invoices to offset invoiced amounts - they adjust the amount due. This field is the date the debit note document became fully applied to the invoice. The format is "YYYY-MM-DD". */
	applied_date?: string | null;
	/** Date the document is due for payment. The format is "YYYY-MM-DD". */
	due_date?: string | null;
	/** Current status of the debit note. */
	status?: MaxioDebitNoteStatusSchema | null;
	/** The memo printed on debit note, which is a description of the reason for the debit. */
	memo?: string | null;
	/** The role of the debit note. */
	role?: MaxioDebitNoteRoleSchema | null;
	/** The ISO 4217 currency code (3 character string) representing the currency of the credit note amount fields. */
	currency?: string | null;
	/** Information about the seller (merchant) listed on the masthead of the debit note. */
	seller?: MaxioInvoiceSellerSchema | null;
	/** Information about the customer who is the owner or recipient of the debited subscription. */
	customer?: MaxioInvoiceCustomerSchema | null;
	/** The billing address of the debited subscription. */
	billing_address?: MaxioInvoiceAddressSchema | null;
	/** The shipping address of the debited subscription. */
	shipping_address?: MaxioInvoiceAddressSchema | null;
	/** Line items on the debit note. */
	line_items?: Array<MaxioCreditNoteLineItemSchema> | null;
	discounts?: Array<MaxioInvoiceDiscountSchema> | null;
	taxes?: Array<MaxioInvoiceTaxSchema> | null;
	refunds?: Array<MaxioInvoiceRefundSchema> | null;
};

export type MaxioDebitNoteStatusSchema = string;

export type MaxioDelayedCancellationResponseSchema = {
	message?: string | null;
};

export type MaxioDiscountTypeSchema = string;

export type MaxioDunnerDataSchema = {
	state?: string | null;
	subscription_id?: number | null;
	revenue_at_risk_in_cents?: number | null;
	created_at?: string | null;
	attempts?: number | null;
	last_attempted_at?: string | null;
};

export type MaxioDunningStepDataSchema = {
	day_threshold?: number | null;
	action?: string | null;
	email_body?: string | null;
	email_subject?: string | null;
	send_email?: boolean | null;
	send_bcc_email?: boolean | null;
	send_sms?: boolean | null;
	sms_body?: string | null;
};

export type MaxioDunningStepReachedSchema = {
	dunner?: MaxioDunnerDataSchema | null;
	current_step?: MaxioDunningStepDataSchema | null;
	next_step?: MaxioDunningStepDataSchema | null;
};

export type MaxioEnableWebhooksResponseSchema = {
	webhooks_enabled?: boolean | null;
};

export type MaxioEndpointResponseSchema = {
	endpoint?: MaxioEndpointSchema | null;
};

export type MaxioEndpointSchema = {
	id?: number | null;
	url?: string | null;
	site_id?: number | null;
	status?: string | null;
	webhook_subscriptions?: Array<string> | null;
};

export type MaxioEntitlementPeriodicityUnitSchema = string;

export type MaxioEntityIdentifierKindSchema = string;

export type MaxioEventEventSpecificDataSchema =
	| MaxioSubscriptionProductChangeSchema
	| MaxioSubscriptionStateChangeSchema
	| MaxioPaymentRelatedEventsSchema
	| MaxioRefundSuccessSchema
	| MaxioComponentAllocationChangeSchema
	| MaxioMeteredUsageSchema
	| MaxioPrepaidUsageSchema
	| MaxioDunningStepReachedSchema
	| MaxioInvoiceIssuedSchema
	| MaxioPendingCancellationChangeSchema
	| MaxioPrepaidSubscriptionBalanceChangedSchema
	| MaxioProformaInvoiceIssuedSchema
	| MaxioSubscriptionGroupSignupEventDataSchema
	| MaxioCreditAccountBalanceChangedSchema
	| MaxioPrepaymentAccountBalanceChangedSchema
	| MaxioPaymentCollectionMethodChangedSchema
	| MaxioItemPricePointChangedSchema
	| MaxioCustomFieldValueChangeSchema
	| MaxioChjsTokenizationSuccessSchema
	| MaxioChjsTokenizationFailureSchema;

export type MaxioEventKeySchema = string;

export type MaxioEventResponseSchema = {
	event?: MaxioEventSchema | null;
};

export type MaxioEventSchema = {
	id?: number | null;
	key?: MaxioEventKeySchema | null;
	message?: string | null;
	subscription_id?: number | null;
	customer_id?: number | null;
	created_at?: string | null;
	/** The schema varies based on the event key. The key-to-event data mapping is as follows: * `subscription_product_change`, `subscription_product_change_scheduled` - SubscriptionProductChange * `subscription_state_change` - SubscriptionStateChange * `signup_success`,… */
	event_specific_data?: MaxioEventEventSpecificDataSchema | null;
};

export type MaxioExpirationIntervalUnitSchema = string;

export type MaxioFailedPaymentEventDataSchema = {
	/** The monetary value of the payment, expressed in cents. */
	amount_in_cents?: number | null;
	/** The monetary value of the payment, expressed in dollars. */
	applied_amount?: number | null;
	/** The memo passed when the payment was created. */
	memo?: string | null;
	payment_method?: MaxioInvoicePaymentMethodTypeSchema | null;
	/** The transaction ID of the failed payment. */
	transaction_id?: number | null;
};

export type MaxioFailedPaymentEventSchema = {
	id?: number | null;
	timestamp?: string | null;
	invoice?: MaxioInvoiceSchema | null;
	event_type?: MaxioInvoiceEventTypeSchema | null;
	/** Example schema for an `failed_payment` event */
	event_data?: MaxioFailedPaymentEventDataSchema | null;
};

export type MaxioFeatureCatalogItemSchema = {
	id?: number | null;
	/** The id of the feature template this item was created from. */
	feature_template_id?: number | null;
	/** The `key` of the parent feature template. */
	feature_key?: string | null;
	/** The `name` of the parent feature template. */
	feature_name?: string | null;
	/** The behavior of a feature: - `access_right`: a boolean entitlement. A subscriber either has access or does not. - `usage_limit`: a quantified allowance measured over a recurring period (for example, "10,000 API calls per month"). - `service_right`: a free-form value (text, boolean, or number)… */
	feature_kind?: MaxioFeatureKindSchema | null;
	/** The value granted by this feature catalog item. Interpreted according to `feature_kind`: `"true"`/`"false"` for `access_right`, a numeric string for `usage_limit`, or any string for `service_right` (shaped by the feature template's `value_type`). */
	value?: string | null;
	/** Set when `feature_kind` is `usage_limit`; `null` otherwise. */
	periodicity_interval?: number | null;
	/** Set when `feature_kind` is `usage_limit`; `null` otherwise. */
	periodicity_unit?: MaxioEntitlementPeriodicityUnitSchema | null;
	/** `null` when this feature catalog item applies to every price point of its owning product/component. Set when the feature catalog item is an override for one specific price point. */
	price_point_type?: MaxioFeatureOwnerPricePointTypeSchema | null;
	/** Set together with `price_point_type` for price-point-specific overrides. */
	price_point_id?: number | null;
	archived_at?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type MaxioFeatureKindSchema = string;

export type MaxioFeatureOwnerPricePointTypeSchema = string;

export type MaxioFirstChargeTypeSchema = string;

export type MaxioIntervalUnitSchema = string;

export type MaxioInvoiceAddressSchema = {
	street?: string | null;
	line2?: string | null;
	city?: string | null;
	state?: string | null;
	zip?: string | null;
	country?: string | null;
};

export type MaxioInvoiceAvataxDetailsSchema = {
	id?: number | null;
	status?: string | null;
	document_code?: string | null;
	commit_date?: string | null;
	modify_date?: string | null;
};

export type MaxioInvoiceBalanceItemSchema = {
	uid?: string | null;
	number?: string | null;
	outstanding_amount?: string | null;
};

export type MaxioInvoiceConsolidationLevelSchema = string;

export type MaxioInvoiceCreditSchema = {
	uid?: string | null;
	credit_note_number?: string | null;
	credit_note_uid?: string | null;
	transaction_time?: string | null;
	memo?: string | null;
	original_amount?: string | null;
	applied_amount?: string | null;
};

export type MaxioInvoiceCustomFieldSchema = {
	owner_id?: number | null;
	owner_type?: MaxioCustomFieldOwnerSchema | null;
	name?: string | null;
	value?: string | null;
	metadatum_id?: number | null;
};

export type MaxioInvoiceCustomerSchema = {
	chargify_id?: number | null;
	first_name?: string | null;
	last_name?: string | null;
	organization?: string | null;
	email?: string | null;
	vat_number?: string | null;
	reference?: string | null;
};

export type MaxioInvoiceDebitSchema = {
	uid?: string | null;
	debit_note_number?: string | null;
	debit_note_uid?: string | null;
	/** The role of the debit note. */
	role?: MaxioDebitNoteRoleSchema | null;
	transaction_time?: string | null;
	memo?: string | null;
	original_amount?: string | null;
	applied_amount?: string | null;
};

export type MaxioInvoiceDiscountBreakoutSchema = {
	uid?: string | null;
	eligible_amount?: string | null;
	discount_amount?: string | null;
};

export type MaxioInvoiceDiscountSchema = {
	uid?: string | null;
	title?: string | null;
	description?: string | null;
	code?: string | null;
	source_type?: MaxioInvoiceDiscountSourceTypeSchema | null;
	source_id?: number | null;
	discount_type?: MaxioInvoiceDiscountTypeSchema | null;
	percentage?: string | null;
	eligible_amount?: string | null;
	discount_amount?: string | null;
	transaction_id?: number | null;
	line_item_breakouts?: Array<MaxioInvoiceDiscountBreakoutSchema> | null;
};

export type MaxioInvoiceDiscountSourceTypeSchema = string;

export type MaxioInvoiceDiscountTypeSchema = string;

export type MaxioInvoiceDisplaySettingsSchema = {
	hide_zero_subtotal_lines?: boolean | null;
	include_discounts_on_lines?: boolean | null;
};

export type MaxioInvoiceEventPaymentMethodSchema = string;

export type MaxioInvoiceEventPaymentSchema =
	| MaxioPaymentMethodApplePaySchema
	| MaxioPaymentMethodBankAccountSchema
	| MaxioPaymentMethodCreditCardSchema
	| MaxioPaymentMethodExternalSchema
	| MaxioPaymentMethodPaypalSchema
	| MaxioJsonValue;

export type MaxioInvoiceEventSchema =
	| MaxioApplyCreditNoteEventSchema
	| MaxioApplyDebitNoteEventSchema
	| MaxioApplyPaymentEventSchema
	| MaxioBackportInvoiceEventSchema
	| MaxioChangeChargebackStatusEventSchema
	| MaxioChangeInvoiceCollectionMethodEventSchema
	| MaxioChangeInvoiceStatusEventSchema
	| MaxioCreateCreditNoteEventSchema
	| MaxioCreateDebitNoteEventSchema
	| MaxioFailedPaymentEventSchema
	| MaxioIssueInvoiceEventSchema
	| MaxioRefundInvoiceEventSchema
	| MaxioRemovePaymentEventSchema
	| MaxioVoidInvoiceEventSchema
	| MaxioVoidRemainderEventSchema
	| MaxioJsonValue;

export type MaxioInvoiceEventTypeSchema = string;

export type MaxioInvoiceIssuedSchema = {
	uid?: string | null;
	number?: string | null;
	role?: string | null;
	due_date?: string | null;
	/** Invoice issue date. Can be an empty string if value is missing. */
	issue_date?: string | null;
	/** Paid date. Can be an empty string if value is missing. */
	paid_date?: string | null;
	due_amount?: string | null;
	paid_amount?: string | null;
	tax_amount?: string | null;
	refund_amount?: string | null;
	total_amount?: string | null;
	status_amount?: string | null;
	product_name?: string | null;
	consolidation_level?: string | null;
	line_items?: Array<MaxioInvoiceLineItemEventDataSchema> | null;
};

export type MaxioInvoiceLineItemComponentCostDataSchema = {
	rates?: Array<MaxioComponentCostDataSchema> | null;
};

export type MaxioInvoiceLineItemEventDataSchema = {
	uid?: string | null;
	title?: string | null;
	description?: string | null;
	quantity?: number | null;
	quantity_delta?: number | null;
	unit_price?: string | null;
	period_range_start?: string | null;
	period_range_end?: string | null;
	amount?: string | null;
	line_references?: string | null;
	pricing_details_index?: number | null;
	pricing_details?: Array<MaxioInvoiceLineItemPricingDetailSchema> | null;
	tax_code?: string | null;
	tax_amount?: string | null;
	product_id?: number | null;
	product_price_point_id?: number | null;
	price_point_id?: number | null;
	component_id?: number | null;
	billing_schedule_item_id?: number | null;
	custom_item?: boolean | null;
};

export type MaxioInvoiceLineItemPricingDetailSchema = {
	label?: string | null;
	amount?: string | null;
};

export type MaxioInvoiceLineItemSchema = {
	/** Unique identifier for the line item. Useful when cross-referencing the line against individual discounts in the `discounts` or `taxes` lists. */
	uid?: string | null;
	/** A short descriptor for the charge or item represented by this line. */
	title?: string | null;
	/** Detailed description for the charge or item represented by this line. May include proration details in plain text. Note: this string may contain line breaks that are hints for the best display format on the invoice. */
	description?: string | null;
	/** The quantity or count of units billed by the line item. This is a decimal number represented as a string. (See "About Decimal Numbers".) */
	quantity?: string | null;
	/** The price per unit for the line item. When tiered pricing was used (i.e., not every unit was actually priced at the same price) this will be the blended average cost per unit and the `tiered_unit_price` field will be set to `true`. */
	unit_price?: string | null;
	/** The line subtotal, generally calculated as `quantity * unit_price`. This is the canonical amount of record for the line - when rounding differences are in play, `subtotal_amount` takes precedence over the value derived from `quantity * unit_price` (which may not have the proper precision to… */
	subtotal_amount?: string | null;
	/** The approximate discount applied to just this line. The value is approximated in cases where rounding errors make it difficult to apportion exactly a total discount among many lines. Several lines may have been summed prior to applying the discount to arrive at `discount_amount` for the invoice… */
	discount_amount?: string | null;
	/** The approximate tax applied to just this line. The value is approximated in cases where rounding errors make it difficult to apportion exactly a total tax among many lines. Several lines may have been summed prior to applying the tax rate to arrive at `tax_amount` for the invoice - backing that… */
	tax_amount?: string | null;
	/** Whether the unit price for this line item is tax-inclusive. When `true`, `unit_price` already includes tax and `tax_amount` represents the portion of the price attributable to tax. When `false`, any applicable tax is added on top of the price. The value is inherited from the source price point's… */
	tax_included?: boolean | null;
	/** The non-canonical total amount for the line. `subtotal_amount` is the canonical amount for a line. The invoice `total_amount` is derived from the sum of the line `subtotal_amount`s and discounts or taxes applied thereafter. Therefore, due to rounding or precision errors, the sum of line… */
	total_amount?: string | null;
	/** When `true`, indicates that the actual pricing scheme for the line was tiered, so the `unit_price` shown is the blended average for all units. */
	tiered_unit_price?: boolean | null;
	/** Start date for the period covered by this line. The format is `"YYYY-MM-DD"`. * For periodic charges paid in advance, this date will match the billing date, and the end date will be in the future. * For periodic charges paid in arrears (e.g., metered charges), this date will be the date of the… */
	period_range_start?: string | null;
	/** End date for the period covered by this line. The format is `"YYYY-MM-DD"`. * For periodic charges paid in advance, this date will match the next (future) billing date. * For periodic charges paid in arrears (e.g., metered charges), this date will be the date of the current billing date. * For… */
	period_range_end?: string | null;
	transaction_id?: number | null;
	/** The ID of the product subscribed when the charge was made. This may be set even for component charges, so true product-only (non-component) charges will also have a nil `component_id`. */
	product_id?: number | null;
	/** The version of the product subscribed when the charge was made. */
	product_version?: number | null;
	/** The ID of the component being billed. Will be `nil` for non-component charges. */
	component_id?: number | null;
	/** The price point ID of the component being billed. Will be `nil` for non-component charges. */
	price_point_id?: number | null;
	billing_schedule_item_id?: number | null;
	hide?: boolean | null;
	component_cost_data?: MaxioInvoiceLineItemComponentCostDataSchema | null;
	/** The price point ID of the line item's product */
	product_price_point_id?: number | null;
	/** The unit price from the list price point, in decimal format. Returned only when list vs sales pricing is enabled for the site. */
	list_unit_price?: string | null;
	/** The total amount for the line item at the list price, in decimal format */
	list_total_amount?: string | null;
	/** The difference between the list total and the sales total, in decimal format */
	list_discount_amount?: string | null;
	/** The list discount as a fraction of the list total, in decimal format. For example, `"0.25"` is a 25% discount. */
	list_discount_rate?: string | null;
	/** The ID of the list price point this line item's sales price is compared against */
	list_price_point_id?: number | null;
	custom_item?: boolean | null;
	kind?: string | null;
	/** The date a prepaid allocation is set to expire. Only present on line items representing prepaid component allocations. The format is `"YYYY-MM-DD"`. */
	prepaid_allocation_expires_at?: string | null;
};

export type MaxioInvoicePayerSchema = {
	chargify_id?: number | null;
	first_name?: string | null;
	last_name?: string | null;
	organization?: string | null;
	email?: string | null;
	vat_number?: string | null;
};

export type MaxioInvoicePaymentApplicationSchema = {
	/** Unique identifier for the paid invoice. It has the prefix "inv_" followed by alphanumeric characters. */
	invoice_uid?: string | null;
	/** Unique identifier for the payment. It has the prefix "pmt_" followed by alphanumeric characters. */
	application_uid?: string | null;
	/** Dollar amount of the paid invoice. */
	applied_amount?: string | null;
};

export type MaxioInvoicePaymentMethodSchema = {
	details?: string | null;
	kind?: string | null;
	memo?: string | null;
	type?: string | null;
	card_brand?: string | null;
	card_expiration?: string | null;
	last_four?: string | null;
	masked_card_number?: string | null;
};

export type MaxioInvoicePaymentMethodTypeSchema = string;

export type MaxioInvoicePaymentSchema = {
	transaction_time?: string | null;
	memo?: string | null;
	original_amount?: string | null;
	applied_amount?: string | null;
	payment_method?: MaxioInvoicePaymentMethodSchema | null;
	transaction_id?: number | null;
	prepayment?: boolean | null;
	gateway_handle?: string | null;
	gateway_used?: string | null;
	/** The transaction ID for the payment as returned from the payment gateway */
	gateway_transaction_id?: string | null;
	/** Date reflecting when the payment was received from a customer. Must be in the past. Applicable only to `external` payments. */
	received_on?: string | null;
	uid?: string | null;
};

export type MaxioInvoicePreviousBalanceSchema = {
	captured_at?: string | null;
	invoices?: Array<MaxioInvoiceBalanceItemSchema> | null;
};

export type MaxioInvoiceRefundSchema = {
	transaction_id?: number | null;
	payment_id?: number | null;
	memo?: string | null;
	original_amount?: string | null;
	applied_amount?: string | null;
	/** The transaction ID for the refund as returned from the payment gateway */
	gateway_transaction_id?: string | null;
	gateway_used?: string | null;
	gateway_handle?: string | null;
	ach_late_reject?: boolean | null;
};

export type MaxioInvoiceResponseSchema = {
	invoice?: MaxioInvoiceSchema | null;
};

export type MaxioInvoiceRoleSchema = string;

export type MaxioInvoiceSchema = {
	id?: number | null;
	/** Unique identifier for the invoice. It is generated automatically by Chargify and has the prefix "inv_" followed by alphanumeric characters. */
	uid?: string | null;
	/** ID of the site to which the invoice belongs. */
	site_id?: number | null;
	/** ID of the customer to which the invoice belongs. */
	customer_id?: number | null;
	/** ID of the subscription that generated the invoice. */
	subscription_id?: number | null;
	/** A unique, identifying string that appears on the invoice and in places the invoice is referenced. While the UID is long and not appropriate to show to customers, the number is usually shorter and consumable by the customer and the merchant alike. */
	number?: string | null;
	/** A monotonically increasing number assigned to invoices as they are created. This number is unique within a site and can be used to sort and order invoices. */
	sequence_number?: number | null;
	transaction_time?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** Date the invoice was issued to the customer. This is the date that the invoice was made available for payment. The format is `"YYYY-MM-DD"`. */
	issue_date?: string | null;
	/** Date the invoice is due. The format is `"YYYY-MM-DD"`. */
	due_date?: string | null;
	/** Date the invoice became fully paid. If partial payments are applied to the invoice, this date will not be present until payment has been made in full. The format is `"YYYY-MM-DD"`. */
	paid_date?: string | null;
	/** The current status of the invoice. See [Invoice Statuses](https://docs.maxio.com/billing/invoicing/overview/understand-how-invoices-are-generated#invoice-statuses) for more. */
	status?: MaxioInvoiceStatusSchema | null;
	role?: MaxioInvoiceRoleSchema | null;
	parent_invoice_id?: number | null;
	/** The type of payment collection to be used in the subscription. For legacy Statements Architecture valid options are - `invoice`, `automatic`. For current Relationship Invoicing Architecture valid options are - `remittance`, `automatic`, `prepaid`. */
	collection_method?: MaxioCollectionMethodSchema | null;
	/** A message that is printed on the invoice when it is marked for remittance collection. It is intended to describe to the customer how they may make payment, and is configured by the merchant. */
	payment_instructions?: string | null;
	/** The ISO 4217 currency code (3 character string) representing the currency of invoice transaction. */
	currency?: string | null;
	/** Consolidation level of the invoice, which is applicable to invoice consolidation. It will hold one of the following values: * "none": A normal invoice with no consolidation. * "child": An invoice segment which has been combined into a consolidated invoice. * "parent": A consolidated invoice,… */
	consolidation_level?: MaxioInvoiceConsolidationLevelSchema | null;
	/** For invoices with `consolidation_level` of `child`, this specifies the UID of the parent (consolidated) invoice. */
	parent_invoice_uid?: string | null;
	subscription_group_id?: number | null;
	/** For invoices with `consolidation_level` of `child`, this specifies the number of the parent (consolidated) invoice. */
	parent_invoice_number?: number | null;
	/** For invoices with `consolidation_level` of `parent`, this specifies the ID of the subscription which was the primary subscription of the subscription group that generated the invoice. */
	group_primary_subscription_id?: number | null;
	/** The name of the product subscribed when the invoice was generated. */
	product_name?: string | null;
	/** The name of the product family subscribed when the invoice was generated. */
	product_family_name?: string | null;
	/** Information about the seller (merchant) listed on the masthead of the invoice. */
	seller?: MaxioInvoiceSellerSchema | null;
	/** Information about the customer who is owner or recipient of the invoiced subscription. */
	customer?: MaxioInvoiceCustomerSchema | null;
	payer?: MaxioInvoicePayerSchema | null;
	recipient_emails?: Array<string> | null;
	net_terms?: number | null;
	/** The memo printed on invoices of any collection type. This message is in control of the merchant. */
	memo?: string | null;
	/** The invoice billing address. */
	billing_address?: MaxioInvoiceAddressSchema | null;
	/** The invoice shipping address. */
	shipping_address?: MaxioInvoiceAddressSchema | null;
	/** Subtotal of the invoice, which is the sum of all line items before discounts or taxes. */
	subtotal_amount?: string | null;
	/** Total discount applied to the invoice. */
	discount_amount?: string | null;
	/** Total tax on the invoice. */
	tax_amount?: string | null;
	/** The invoice total, which is `subtotal_amount - discount_amount + tax_amount`. */
	total_amount?: string | null;
	/** The amount of credit (from credit notes) applied to this invoice. Credits offset the amount due from the customer. */
	credit_amount?: string | null;
	debit_amount?: string | null;
	refund_amount?: string | null;
	/** The amount paid on the invoice by the customer. */
	paid_amount?: string | null;
	/** Amount due on the invoice, which is `total_amount - credit_amount - paid_amount`. */
	due_amount?: string | null;
	/** Line items on the invoice. */
	line_items?: Array<MaxioInvoiceLineItemSchema> | null;
	discounts?: Array<MaxioInvoiceDiscountSchema> | null;
	taxes?: Array<MaxioInvoiceTaxSchema> | null;
	credits?: Array<MaxioInvoiceCreditSchema> | null;
	debits?: Array<MaxioInvoiceDebitSchema> | null;
	refunds?: Array<MaxioInvoiceRefundSchema> | null;
	payments?: Array<MaxioInvoicePaymentSchema> | null;
	custom_fields?: Array<MaxioInvoiceCustomFieldSchema> | null;
	display_settings?: MaxioInvoiceDisplaySettingsSchema | null;
	avatax_details?: MaxioInvoiceAvataxDetailsSchema | null;
	/** The public URL of the invoice */
	public_url?: string | null;
	previous_balance_data?: MaxioInvoicePreviousBalanceSchema | null;
	/** The format is `"YYYY-MM-DD"`. */
	public_url_expires_on?: string | null;
	/** The ID of the Branding Theme associated with this invoice. This value represents the Branding Theme used for invoice theming, such as themed invoice rendering. Available only when Branding Themes are enabled for the site. */
	branding_theme_id?: number | null;
};

export type MaxioInvoiceSellerSchema = {
	name?: string | null;
	address?: MaxioInvoiceAddressSchema | null;
	phone?: string | null;
	logo_url?: string | null;
};

export type MaxioInvoiceStatusSchema = string;

export type MaxioInvoiceTaxBreakoutSchema = {
	uid?: string | null;
	taxable_amount?: string | null;
	tax_amount?: string | null;
	tax_exempt_amount?: string | null;
};

export type MaxioInvoiceTaxComponentBreakoutSchema = {
	tax_rule_id?: number | null;
	percentage?: string | null;
	country_code?: string | null;
	subdivision_code?: string | null;
	tax_amount?: string | null;
	taxable_amount?: string | null;
	tax_exempt_amount?: string | null;
	non_taxable_amount?: string | null;
	tax_name?: string | null;
	tax_type?: string | null;
	rate_type?: string | null;
	tax_authority_type?: number | null;
	state_assigned_no?: string | null;
	tax_sub_type?: string | null;
};

export type MaxioInvoiceTaxSchema = {
	uid?: string | null;
	title?: string | null;
	description?: string | null;
	/** The source of the tax. `Tax` is a tax configured in Advanced Billing. The other values identify the tax service that calculated the tax. */
	source_type?: MaxioProformaInvoiceTaxSourceTypeSchema | null;
	source_id?: number | null;
	percentage?: string | null;
	taxable_amount?: string | null;
	tax_amount?: string | null;
	transaction_id?: number | null;
	line_item_breakouts?: Array<MaxioInvoiceTaxBreakoutSchema> | null;
	tax_component_breakouts?: Array<MaxioInvoiceTaxComponentBreakoutSchema> | null;
	eu_vat?: boolean | null;
	type?: string | null;
	tax_exempt_amount?: string | null;
};

export type MaxioIssueInvoiceEventDataSchema = {
	/** Consolidation level of the invoice, which is applicable to invoice consolidation. It will hold one of the following values: * "none": A normal invoice with no consolidation. * "child": An invoice segment which has been combined into a consolidated invoice. * "parent": A consolidated invoice,… */
	consolidation_level?: MaxioInvoiceConsolidationLevelSchema | null;
	/** The status of the invoice before event occurrence. See [Invoice Statuses](https://docs.maxio.com/billing/invoicing/overview/understand-how-invoices-are-generated#invoice-statuses) for more. */
	from_status?: MaxioInvoiceStatusSchema | null;
	/** The status of the invoice after event occurrence. See [Invoice Statuses](https://docs.maxio.com/billing/invoicing/overview/understand-how-invoices-are-generated#invoice-statuses) for more. */
	to_status?: MaxioInvoiceStatusSchema | null;
	/** Amount due on the invoice, which is `total_amount - credit_amount - paid_amount`. */
	due_amount?: string | null;
	/** The invoice total, which is `subtotal_amount - discount_amount + tax_amount`.' */
	total_amount?: string | null;
};

export type MaxioIssueInvoiceEventSchema = {
	id?: number | null;
	timestamp?: string | null;
	invoice?: MaxioInvoiceSchema | null;
	event_type?: MaxioInvoiceEventTypeSchema | null;
	/** Example schema for an `issue_invoice` event */
	event_data?: MaxioIssueInvoiceEventDataSchema | null;
};

export type MaxioItemCategorySchema = string;

export type MaxioItemPricePointChangedSchema = {
	item_id?: number | null;
	item_type?: string | null;
	item_handle?: string | null;
	item_name?: string | null;
	previous_price_point?: MaxioItemPricePointDataSchema | null;
	current_price_point?: MaxioItemPricePointDataSchema | null;
};

export type MaxioItemPricePointDataSchema = {
	id?: number | null;
	handle?: string | null;
	name?: string | null;
};

export type MaxioLineItemKindSchema = string;

export type MaxioLineItemTransactionTypeSchema = string;

export type MaxioListCreditNotesResponseSchema = {
	credit_notes?: Array<MaxioCreditNoteSchema> | null;
};

export type MaxioListInvoiceEventsResponseSchema = {
	events?: Array<MaxioInvoiceEventSchema> | null;
	page?: number | null;
	per_page?: number | null;
	total_pages?: number | null;
};

export type MaxioListInvoicesResponseSchema = {
	invoices?: Array<MaxioInvoiceSchema> | null;
};

export type MaxioListPublicKeysMetaSchema = {
	total_count?: number | null;
	current_page?: number | null;
	total_pages?: number | null;
	per_page?: number | null;
};

export type MaxioListPublicKeysResponseSchema = {
	chargify_js_keys?: Array<MaxioPublicKeySchema> | null;
	meta?: MaxioListPublicKeysMetaSchema | null;
};

export type MaxioMeteredUsageNewUnitBalanceSchema = number | string;

export type MaxioMeteredUsageSchema = {
	previous_unit_balance?: string | null;
	new_unit_balance?: MaxioMeteredUsageNewUnitBalanceSchema | null;
	usage_quantity?: number | null;
	component_id?: number | null;
	component_handle?: string | null;
	memo?: string | null;
};

export type MaxioMultiInvoicePaymentResponseSchema = {
	payment?: MaxioMultiInvoicePaymentSchema | null;
};

export type MaxioMultiInvoicePaymentSchema = {
	/** The numeric ID of the transaction. */
	transaction_id?: number | null;
	/** Dollar amount of the sum of the paid invoices. */
	total_amount?: string | null;
	/** The ISO 4217 currency code (3 character string) representing the currency of invoice transaction. */
	currency_code?: string | null;
	applications?: Array<MaxioInvoicePaymentApplicationSchema> | null;
};

export type MaxioNestedSubscriptionGroupSchema = {
	/** The UID for the group */
	uid?: string | null;
	/** Whether the group is configured to rely on a primary subscription for billing. At this time, it will always be 1. */
	scheme?: number | null;
	/** The subscription ID of the primary within the group. Applicable to scheme 1. */
	primary_subscription_id?: number | null;
	/** A boolean indicating whether the subscription is the primary in the group. Applicable to scheme 1. */
	primary?: boolean | null;
};

export type MaxioNetTermsSchema = {
	default_net_terms?: number | null;
	automatic_net_terms?: number | null;
	remittance_net_terms?: number | null;
	net_terms_on_remittance_signups_enabled?: boolean | null;
	custom_net_terms_enabled?: boolean | null;
};

export type MaxioOrganizationAddressSchema = {
	street?: string | null;
	line2?: string | null;
	city?: string | null;
	state?: string | null;
	zip?: string | null;
	country?: string | null;
	name?: string | null;
	phone?: string | null;
};

export type MaxioOriginInvoiceSchema = {
	/** The UID of the invoice serving as an origin invoice. */
	uid?: string | null;
	/** The number of the invoice serving as an origin invoice. */
	number?: string | null;
};

export type MaxioPayPalVaultSchema = string;

export type MaxioPayerAttributesSchema = {
	first_name?: string | null;
	last_name?: string | null;
	email?: string | null;
	cc_emails?: string | null;
	organization?: string | null;
	reference?: string | null;
	address?: string | null;
	address_2?: string | null;
	city?: string | null;
	state?: string | null;
	zip?: string | null;
	country?: string | null;
	phone?: string | null;
	locale?: string | null;
	vat_number?: string | null;
	tax_exempt?: boolean | null;
	tax_exempt_reason?: string | null;
	/** (Optional) A set of key/value pairs representing custom fields and their values. Metafields will be created “on-the-fly” in your site for a given key, if they have not been created yet. */
	metafields?: Record<string, string> | null;
};

export type MaxioPaymentCollectionMethodChangedSchema = {
	previous_value?: string | null;
	current_value?: string | null;
};

export type MaxioPaymentMethodApplePaySchema = {
	type?: MaxioInvoiceEventPaymentMethodSchema | null;
};

export type MaxioPaymentMethodBankAccountSchema = {
	masked_account_number?: string | null;
	masked_routing_number?: string | null;
	type?: MaxioInvoiceEventPaymentMethodSchema | null;
};

export type MaxioPaymentMethodCreditCardSchema = {
	card_brand?: string | null;
	card_expiration?: string | null;
	last_four?: string | null;
	masked_card_number?: string | null;
	type?: MaxioInvoiceEventPaymentMethodSchema | null;
};

export type MaxioPaymentMethodExternalSchema = {
	details?: string | null;
	kind?: string | null;
	memo?: string | null;
	type?: MaxioInvoiceEventPaymentMethodSchema | null;
};

export type MaxioPaymentMethodPaypalSchema = {
	email?: string | null;
	type?: MaxioInvoiceEventPaymentMethodSchema | null;
};

export type MaxioPaymentProfileParamsSchema = {
	first_name?: string | null;
	last_name?: string | null;
	card_type?: string | null;
};

export type MaxioPaymentProfileResponseSchema = {
	payment_profile?: MaxioPaymentProfileSchema | null;
};

export type MaxioPaymentProfileSchema =
	| MaxioApplePayPaymentProfileSchema
	| MaxioBankAccountPaymentProfileSchema
	| MaxioCreditCardPaymentProfileSchema
	| MaxioPaypalPaymentProfileSchema
	| MaxioJsonValue;

export type MaxioPaymentRelatedEventsSchema = {
	product_id?: number | null;
	account_transaction_id?: number | null;
};

export type MaxioPaymentTypeSchema = string;

export type MaxioPaypalPaymentProfileSchema = {
	/** The Chargify-assigned ID of the stored PayPal payment profile. */
	id?: number | null;
	/** The first name of the PayPal account holder */
	first_name?: string | null;
	/** The last name of the PayPal account holder */
	last_name?: string | null;
	/** The Chargify-assigned id for the customer record to which the PayPal account belongs */
	customer_id?: number | null;
	/** The vault that stores the payment profile with the provided vault_token. */
	current_vault?: MaxioPayPalVaultSchema | null;
	/** The “token” provided by your vault storage for an already stored payment profile */
	vault_token?: string | null;
	/** The current billing street address for the PayPal account */
	billing_address?: string | null;
	/** The current billing address city for the PayPal account */
	billing_city?: string | null;
	/** The current billing address state for the PayPal account */
	billing_state?: string | null;
	/** The current billing address zip code for the PayPal account */
	billing_zip?: string | null;
	/** The current billing address country for the PayPal account */
	billing_country?: string | null;
	customer_vault_token?: string | null;
	/** The current billing street address, second line, for the PayPal account */
	billing_address_2?: string | null;
	payment_type?: MaxioPaymentTypeSchema | null;
	site_gateway_setting_id?: number | null;
	gateway_handle?: string | null;
	paypal_email?: string | null;
	/** A timestamp indicating when this payment profile was created */
	created_at?: string | null;
	/** A timestamp indicating when this payment profile was last updated */
	updated_at?: string | null;
};

export type MaxioPendingCancellationChangeSchema = {
	cancellation_state?: string | null;
	cancels_at?: string | null;
};

export type MaxioPrepaidConfigurationResponseSchema = {
	prepaid_configuration?: MaxioPrepaidConfigurationSchema | null;
};

export type MaxioPrepaidConfigurationSchema = {
	id?: number | null;
	initial_funding_amount_in_cents?: number | null;
	replenish_to_amount_in_cents?: number | null;
	auto_replenish?: boolean | null;
	replenish_threshold_amount_in_cents?: number | null;
};

export type MaxioPrepaidSubscriptionBalanceChangedSchema = {
	reason?: string | null;
	current_account_balance_in_cents?: number | null;
	prepayment_account_balance_in_cents?: number | null;
	current_usage_amount_in_cents?: number | null;
};

export type MaxioPrepaidUsageAllocationDetailSchema = {
	allocation_id?: number | null;
	charge_id?: number | null;
	usage_quantity?: number | null;
};

export type MaxioPrepaidUsageNewOverageUnitBalanceSchema = number | string;

export type MaxioPrepaidUsageNewUnitBalanceSchema = number | string;

export type MaxioPrepaidUsageSchema = {
	previous_unit_balance?: string | null;
	previous_overage_unit_balance?: string | null;
	new_unit_balance?: MaxioPrepaidUsageNewUnitBalanceSchema | null;
	new_overage_unit_balance?: MaxioPrepaidUsageNewOverageUnitBalanceSchema | null;
	usage_quantity?: number | null;
	overage_usage_quantity?: number | null;
	component_id?: number | null;
	component_handle?: string | null;
	memo?: string | null;
	allocation_details?: Array<MaxioPrepaidUsageAllocationDetailSchema> | null;
};

export type MaxioPrepaymentAccountBalanceChangedSchema = {
	reason?: string | null;
	prepayment_account_balance_in_cents?: number | null;
	prepayment_balance_change_in_cents?: number | null;
	currency_code?: string | null;
};

export type MaxioPriceEndingQuantitySchema = number | string;

export type MaxioPricePointTypeSchema = string;

export type MaxioPriceSchema = {
	starting_quantity?: MaxioPriceStartingQuantitySchema | null;
	ending_quantity?: MaxioPriceEndingQuantitySchema | null;
	/** The price can contain up to 8 decimal places. e.g., 1.00 or 0.0012 or 0.00000065 */
	unit_price?: MaxioPriceUnitPriceSchema | null;
};

export type MaxioPriceStartingQuantitySchema = number | string;

export type MaxioPriceUnitPriceSchema = number | string;

export type MaxioPricingSchemeSchema = string;

export type MaxioProductFamilyResponseSchema = {
	product_family?: MaxioProductFamilySchema | null;
};

export type MaxioProductFamilySchema = {
	id?: number | null;
	name?: string | null;
	handle?: string | null;
	accounting_code?: string | null;
	description?: string | null;
	/** Whether surcharging applies to this product family. Only included on sites where surcharging is enabled. */
	surcharging?: boolean | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** Timestamp indicating when this product family was archived. `null` if the product family is not archived. */
	archived_at?: string | null;
};

export type MaxioProductResponseSchema = {
	product?: MaxioProductSchema | null;
};

export type MaxioProductSchema = {
	id?: number | null;
	/** The product name */
	name?: string | null;
	/** The product API handle */
	handle?: string | null;
	/** The product description */
	description?: string | null;
	/** E.g., Internal ID or SKU Number */
	accounting_code?: string | null;
	/** Deprecated value that can be ignored unless you have legacy hosted pages. For Public Signup Page users, read this attribute from under the signup page. */
	request_credit_card?: boolean | null;
	/** A numerical interval for the length a subscription to this product will run before it expires. See the description of interval for a description of how this value is coupled with an interval unit to calculate the full interval. */
	expiration_interval?: number | null;
	/** A string representing the expiration interval unit for this product, either month, day or never */
	expiration_interval_unit?: MaxioExpirationIntervalUnitSchema | null;
	/** Timestamp indicating when this product was created */
	created_at?: string | null;
	/** Timestamp indicating when this product was last updated */
	updated_at?: string | null;
	/** The product price, in integer cents */
	price_in_cents?: number | null;
	/** The numerical interval. e.g., an interval of ‘30’ coupled with an interval_unit of day would mean this product would renew every 30 days. */
	interval?: number | null;
	/** A string representing the interval unit for this product, either month or day */
	interval_unit?: MaxioIntervalUnitSchema | null;
	/** The up front charge you have specified. */
	initial_charge_in_cents?: number | null;
	/** The price of the trial period for a subscription to this product, in integer cents. */
	trial_price_in_cents?: number | null;
	/** A numerical interval for the length of the trial period of a subscription to this product. See the description of interval for a description of how this value is coupled with an interval unit to calculate the full interval. */
	trial_interval?: number | null;
	/** A string representing the trial interval unit for this product, either month or day */
	trial_interval_unit?: MaxioIntervalUnitSchema | null;
	/** Timestamp indicating when this product was archived */
	archived_at?: string | null;
	/** Boolean that controls whether a payment profile is required to be entered for customers wishing to sign up on this product. */
	require_credit_card?: boolean | null;
	return_params?: string | null;
	taxable?: boolean | null;
	/** The url to which a customer will be returned after a successful account update */
	update_return_url?: string | null;
	initial_charge_after_trial?: boolean | null;
	/** The version of the product */
	version_number?: number | null;
	/** The parameters will append to the url after a successful account update. See [help documentation](https://help.chargify.com/products/product-editing.html#return-parameters-after-account-update). */
	update_return_params?: string | null;
	product_family?: MaxioProductFamilySchema | null;
	public_signup_pages?: Array<MaxioPublicSignupPageSchema> | null;
	product_price_point_name?: string | null;
	/** A boolean indicating whether to request a billing address on any Self-Service Pages that are used by subscribers of this product. */
	request_billing_address?: boolean | null;
	/** A boolean indicating whether a billing address is required to add a payment profile, especially at signup. */
	require_billing_address?: boolean | null;
	/** A boolean indicating whether a shipping address is required for the customer, especially at signup. */
	require_shipping_address?: boolean | null;
	/** A string representing the tax code related to the product type. This is especially important when using AvaTax to tax based on locale. This attribute has a max length of 25 characters. */
	tax_code?: string | null;
	default_product_price_point_id?: number | null;
	use_site_exchange_rate?: boolean | null;
	/** One of the following: Business Software, Consumer Software, Digital Services, Physical Goods, Other */
	item_category?: string | null;
	product_price_point_id?: number | null;
	product_price_point_handle?: string | null;
	/** The ID of the catalog price point used as the list price for the subscription's custom product price. Returned only when list vs sales pricing is enabled for the site. */
	product_price_point_list_price_point_id?: number | null;
	/** The handle of the catalog price point used as the list price for the subscription's custom product price. Returned only when list vs sales pricing is enabled for the site. */
	product_price_point_list_price_point_handle?: string | null;
	/** (Optional) Custom UNSPSC commodity code for Level 3/CEDP payment data. When set, this value is sent as the commodity code on invoice line items for this product instead of the default derived from item_category. */
	unspsc_code?: string | null;
	/** The active feature catalog items attached to this product. Present only when the request includes `include_features=true`. */
	features?: Array<MaxioFeatureCatalogItemSchema> | null;
};

export type MaxioProformaInvoiceIssuedSchema = {
	uid?: string | null;
	number?: string | null;
	role?: string | null;
	delivery_date?: string | null;
	created_at?: string | null;
	due_amount?: string | null;
	paid_amount?: string | null;
	tax_amount?: string | null;
	total_amount?: string | null;
	product_name?: string | null;
	line_items?: Array<MaxioInvoiceLineItemEventDataSchema> | null;
};

export type MaxioProformaInvoiceTaxSourceTypeSchema = string;

export type MaxioPublicKeySchema = {
	public_key?: string | null;
	requires_security_token?: boolean | null;
	created_at?: string | null;
};

export type MaxioPublicSignupPageSchema = {
	/** The id of the signup page (public_signup_pages only) */
	id?: number | null;
	/** The url to which a customer will be returned after a successful signup (public_signup_pages only). */
	return_url?: string | null;
	/** The params to be appended to the return_url (public_signup_pages only) */
	return_params?: string | null;
	/** The url where the signup page can be viewed (public_signup_pages only). */
	url?: string | null;
};

export type MaxioRecurringSchemeSchema = string;

export type MaxioRefundInvoiceEventDataSchema = {
	/** If true, credit was created and applied it to the invoice. If false, no credit note was created. `credit_note_attributes` is still present, but its `number` and `sequence_number` are `null`. */
	apply_credit?: boolean | null;
	/** Consolidation level of the invoice, which is applicable to invoice consolidation. It will hold one of the following values: * "none": A normal invoice with no consolidation. * "child": An invoice segment which has been combined into a consolidated invoice. * "parent": A consolidated invoice,… */
	consolidation_level?: MaxioInvoiceConsolidationLevelSchema | null;
	credit_note_attributes?: MaxioCreditNoteSchema | null;
	/** The refund memo. */
	memo?: string | null;
	/** The full, original amount of the refund. */
	original_amount?: string | null;
	/** The ID of the payment transaction to be refunded. */
	payment_id?: number | null;
	/** The amount of the refund. */
	refund_amount?: string | null;
	/** The ID of the refund transaction. */
	refund_id?: number | null;
	/** The time the refund was applied, in ISO 8601 format, i.e. "2019-06-07T17:20:06Z" */
	transaction_time?: string | null;
};

export type MaxioRefundInvoiceEventSchema = {
	id?: number | null;
	timestamp?: string | null;
	invoice?: MaxioInvoiceSchema | null;
	event_type?: MaxioInvoiceEventTypeSchema | null;
	/** Example schema for an `refund_invoice` event */
	event_data?: MaxioRefundInvoiceEventDataSchema | null;
};

export type MaxioRefundSuccessSchema = {
	refund_id?: number | null;
	gateway_transaction_id?: number | null;
	product_id?: number | null;
};

export type MaxioRemovePaymentEventDataSchema = {
	/** Transaction ID of the original payment that was removed */
	transaction_id?: number | null;
	/** Memo of the original payment */
	memo?: string | null;
	/** Full amount of the original payment */
	original_amount?: string | null;
	/** Applied amount of the original payment */
	applied_amount?: string | null;
	/** Transaction time of the original payment, in ISO 8601 format, i.e. "2019-06-07T17:20:06Z" */
	transaction_time?: string | null;
	/** A nested data structure detailing the method of payment */
	payment_method?: MaxioInvoiceEventPaymentSchema | null;
	/** The flag that shows whether the original payment was a prepayment or not */
	prepayment?: boolean | null;
};

export type MaxioRemovePaymentEventSchema = {
	id?: number | null;
	timestamp?: string | null;
	invoice?: MaxioInvoiceSchema | null;
	event_type?: MaxioInvoiceEventTypeSchema | null;
	/** Example schema for an `remove_payment` event */
	event_data?: MaxioRemovePaymentEventDataSchema | null;
};

export type MaxioRenewalPreviewLineItemSchema = {
	/** A handle for the line item transaction type */
	transaction_type?: MaxioLineItemTransactionTypeSchema | null;
	/** A handle for the line item kind */
	kind?: MaxioLineItemKindSchema | null;
	amount_in_cents?: number | null;
	memo?: string | null;
	discount_amount_in_cents?: number | null;
	taxable_amount_in_cents?: number | null;
	product_id?: number | null;
	product_name?: string | null;
	component_id?: number | null;
	component_handle?: string | null;
	component_name?: string | null;
	product_handle?: string | null;
	period_range_start?: string | null;
	period_range_end?: string | null;
};

export type MaxioRenewalPreviewResponseSchema = {
	renewal_preview?: MaxioRenewalPreviewSchema | null;
};

export type MaxioRenewalPreviewSchema = {
	/** The timestamp for the subscription’s next renewal */
	next_assessment_at?: string | null;
	/** An integer representing the amount of the total pre-tax, pre-discount charges that will be assessed at the next renewal */
	subtotal_in_cents?: number | null;
	/** An integer representing the total tax charges that will be assessed at the next renewal */
	total_tax_in_cents?: number | null;
	/** An integer representing the amount of the coupon discounts that will be applied to the next renewal */
	total_discount_in_cents?: number | null;
	/** An integer representing the total amount owed, less any discounts, that will be assessed at the next renewal */
	total_in_cents?: number | null;
	/** An integer representing the amount of the subscription’s current balance */
	existing_balance_in_cents?: number | null;
	/** An integer representing the existing_balance_in_cents plus the total_in_cents */
	total_amount_due_in_cents?: number | null;
	/** A boolean indicating whether or not additional taxes will be calculated at the time of renewal. This will be true if you are using Avalara and the address of the subscription is in one of your defined taxable regions. */
	uncalculated_taxes?: boolean | null;
	/** An array of objects representing the individual transactions that will be created at the next renewal */
	line_items?: Array<MaxioRenewalPreviewLineItemSchema> | null;
};

export type MaxioReplayWebhooksResponseSchema = {
	status?: string | null;
};

export type MaxioRestrictionTypeSchema = string;

export type MaxioSiteResponseSchema = {
	site?: MaxioSiteSchema | null;
};

export type MaxioSiteSchema = {
	id?: number | null;
	name?: string | null;
	subdomain?: string | null;
	currency?: string | null;
	seller_id?: number | null;
	non_primary_currencies?: Array<string> | null;
	relationship_invoicing_enabled?: boolean | null;
	schedule_subscription_cancellation_enabled?: boolean | null;
	customer_hierarchy_enabled?: boolean | null;
	whopays_enabled?: boolean | null;
	whopays_default_payer?: string | null;
	allocation_settings?: MaxioAllocationSettingsSchema | null;
	default_payment_collection_method?: string | null;
	organization_address?: MaxioOrganizationAddressSchema | null;
	tax_configuration?: MaxioTaxConfigurationSchema | null;
	net_terms?: MaxioNetTermsSchema | null;
	/** Whether the site has the multi-frequency billing feature enabled. Only present when relationship invoicing is active. */
	multi_frequency_enabled?: boolean | null;
	/** Whether the auto-renewals feature is enabled for this site. */
	auto_renewals_enabled?: boolean | null;
	/** Indicates whether the site has list vs sales pricing enabled. */
	list_pricing_enabled?: boolean | null;
	/** Indicates whether the site allows subscriptions without a plan. */
	planless_subscriptions_enabled?: boolean | null;
	/** Whether the Billing Portal is enabled for this site. */
	portal_enabled?: boolean | null;
	test?: boolean | null;
	/** Whether Entitlements is enabled for this site. */
	entitlements_enabled?: boolean | null;
	/** Whether Wallets is enabled for this site. */
	wallets_enabled?: boolean | null;
	/** Payment types accepted by this site, such as `credit_card` or `bank_account`. The array is empty if no supported payment type is available. */
	accepted_payment_types?: Array<string> | null;
};

export type MaxioSubscriptionComponentCustomPriceSegmentSchema = {
	/** A value that will occur in your events that you want to bill upon. For a boolean segmenting property, send the value as a string, `"true"` or `"false"`. */
	segment_property_1_value?: MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty1ValueSchema | null;
	/** A value that will occur in your events that you want to bill upon. For a boolean segmenting property, send the value as a string, `"true"` or `"false"`. */
	segment_property_2_value?: MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty2ValueSchema | null;
	/** A value that will occur in your events that you want to bill upon. For a boolean segmenting property, send the value as a string, `"true"` or `"false"`. */
	segment_property_3_value?: MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty3ValueSchema | null;
	/** A value that will occur in your events that you want to bill upon. For a boolean segmenting property, send the value as a string, `"true"` or `"false"`. */
	segment_property_4_value?: MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty4ValueSchema | null;
	/** A value that will occur in your events that you want to bill upon. For a boolean segmenting property, send the value as a string, `"true"` or `"false"`. */
	segment_property_5_value?: MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty5ValueSchema | null;
	/** A value that will occur in your events that you want to bill upon. For a boolean segmenting property, send the value as a string, `"true"` or `"false"`. */
	segment_property_6_value?: MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty6ValueSchema | null;
	/** A value that will occur in your events that you want to bill upon. For a boolean segmenting property, send the value as a string, `"true"` or `"false"`. */
	segment_property_7_value?: MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty7ValueSchema | null;
	/** A value that will occur in your events that you want to bill upon. For a boolean segmenting property, send the value as a string, `"true"` or `"false"`. */
	segment_property_8_value?: MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty8ValueSchema | null;
	/** A value that will occur in your events that you want to bill upon. For a boolean segmenting property, send the value as a string, `"true"` or `"false"`. */
	segment_property_9_value?: MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty9ValueSchema | null;
	/** A value that will occur in your events that you want to bill upon. For a boolean segmenting property, send the value as a string, `"true"` or `"false"`. */
	segment_property_10_value?: MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty10ValueSchema | null;
	/** The identifier for the pricing scheme. See [Product Components](https://help.chargify.com/products/product-components.html) for an overview of pricing schemes. */
	pricing_scheme?: MaxioPricingSchemeSchema | null;
	/** The rates for this segment. Use one price for a flat rate, or several price brackets for a tiered, volume or stairstep scheme. */
	prices?: Array<MaxioCreateOrUpdateSegmentPriceSchema> | null;
};

export type MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty10ValueSchema =
	| string
	| number;

export type MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty1ValueSchema =
	| string
	| number;

export type MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty2ValueSchema =
	| string
	| number;

export type MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty3ValueSchema =
	| string
	| number;

export type MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty4ValueSchema =
	| string
	| number;

export type MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty5ValueSchema =
	| string
	| number;

export type MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty6ValueSchema =
	| string
	| number;

export type MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty7ValueSchema =
	| string
	| number;

export type MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty8ValueSchema =
	| string
	| number;

export type MaxioSubscriptionComponentCustomPriceSegmentSegmentProperty9ValueSchema =
	| string
	| number;

export type MaxioSubscriptionCustomPriceExpirationIntervalSchema =
	| string
	| number;

export type MaxioSubscriptionCustomPriceInitialChargeInCentsSchema =
	| string
	| number;

export type MaxioSubscriptionCustomPriceIntervalSchema = string | number;

export type MaxioSubscriptionCustomPricePriceInCentsSchema = string | number;

export type MaxioSubscriptionCustomPriceSchema = {
	/** (Optional) */
	name?: string | null;
	/** (Optional) */
	handle?: string | null;
	/** Required if using `custom_price` attribute. */
	price_in_cents?: MaxioSubscriptionCustomPricePriceInCentsSchema | null;
	/** Required if using `custom_price` attribute. */
	interval?: MaxioSubscriptionCustomPriceIntervalSchema | null;
	/** Required if using `custom_price` attribute. */
	interval_unit?: MaxioIntervalUnitSchema | null;
	/** (Optional) */
	trial_price_in_cents?: MaxioSubscriptionCustomPriceTrialPriceInCentsSchema | null;
	/** (Optional) */
	trial_interval?: MaxioSubscriptionCustomPriceTrialIntervalSchema | null;
	/** (Optional) */
	trial_interval_unit?: MaxioIntervalUnitSchema | null;
	/** Indicates how a trial is handled when the trial period ends and there is no credit card on file. For `no_obligation`, the subscription transitions to a Trial Ended state. Maxio will not send any emails or statements. For `payment_expected`, the subscription transitions to a Past Due state. Maxio… */
	trial_type?: MaxioTrialTypeSchema | null;
	/** (Optional) */
	initial_charge_in_cents?: MaxioSubscriptionCustomPriceInitialChargeInCentsSchema | null;
	/** (Optional) */
	initial_charge_after_trial?: boolean | null;
	/** (Optional) */
	expiration_interval?: MaxioSubscriptionCustomPriceExpirationIntervalSchema | null;
	/** (Optional) */
	expiration_interval_unit?: MaxioExpirationIntervalUnitSchema | null;
	/** (Optional) */
	tax_included?: boolean | null;
	/** (Optional) The ID of a catalog price point of the same product to use as the list price. Ignored unless list vs sales pricing is enabled for the site. */
	list_price_point_id?: number | null;
	/** (Optional) When list vs sales pricing is enabled and `list_price_point_id` is omitted, the product's default price point is used as the list price unless this is `false`. Defaults to `true`. */
	use_default_list_price?: boolean | null;
};

export type MaxioSubscriptionCustomPriceTrialIntervalSchema = string | number;

export type MaxioSubscriptionCustomPriceTrialPriceInCentsSchema =
	| string
	| number;

export type MaxioSubscriptionGroupBankAccountSchema = {
	/** (Required when creating a subscription with ACH or GoCardless) The name of the bank where the customer’s account resides */
	bank_name?: string | null;
	/** (Required when creating a subscription with ACH. Required when creating a subscription with GoCardless and bank_iban is blank) The customerʼs bank account number */
	bank_account_number?: string | null;
	/** (Required when creating a subscription with ACH. Optional when creating a subscription with GoCardless.) The routing number of the bank. It becomes bank_code while passing via GoCardless API. */
	bank_routing_number?: string | null;
	/** (Optional when creating a subscription with GoCardless). International Bank Account Number. Alternatively, local bank details can be provided. */
	bank_iban?: string | null;
	/** (Optional when creating a subscription with GoCardless) Branch code. Alternatively, an IBAN can be provided. */
	bank_branch_code?: string | null;
	/** Defaults to checking */
	bank_account_type?: MaxioBankAccountTypeSchema | null;
	/** Defaults to personal */
	bank_account_holder_type?: MaxioBankAccountHolderTypeSchema | null;
	payment_type?: MaxioPaymentTypeSchema | null;
	billing_address?: string | null;
	billing_city?: string | null;
	billing_state?: string | null;
	billing_zip?: string | null;
	billing_country?: string | null;
	chargify_token?: string | null;
	/** The vault that stores the payment profile with the provided vault_token. Use `bogus` for testing. */
	current_vault?: MaxioBankAccountVaultSchema | null;
	gateway_handle?: string | null;
};

export type MaxioSubscriptionGroupComponentCustomPriceSchema = {
	/** The identifier for the pricing scheme. See [Product Components](https://help.chargify.com/products/product-components.html) for an overview of pricing schemes. */
	pricing_scheme?: MaxioPricingSchemeSchema | null;
	prices?: Array<MaxioPriceSchema> | null;
	overage_pricing?: Array<MaxioComponentCustomPriceSchema> | null;
};

export type MaxioSubscriptionGroupCreditCardExpirationMonthSchema =
	| string
	| number;

export type MaxioSubscriptionGroupCreditCardExpirationYearSchema =
	| string
	| number;

export type MaxioSubscriptionGroupCreditCardFullNumberSchema = string | number;

export type MaxioSubscriptionGroupCreditCardSchema = {
	chargify_token?: string | null;
	vault_token?: string | null;
	/** The vault that stores the payment profile with the provided `vault_token`. Use `bogus` for testing. */
	current_vault?: MaxioCreditCardVaultSchema | null;
	gateway_handle?: string | null;
	first_name?: string | null;
	last_name?: string | null;
	billing_address?: string | null;
	billing_address_2?: string | null;
	billing_city?: string | null;
	billing_state?: string | null;
	billing_zip?: string | null;
	billing_country?: string | null;
	full_number?: MaxioSubscriptionGroupCreditCardFullNumberSchema | null;
	expiration_month?: MaxioSubscriptionGroupCreditCardExpirationMonthSchema | null;
	expiration_year?: MaxioSubscriptionGroupCreditCardExpirationYearSchema | null;
	last_four?: string | null;
	/** The type of card used. */
	card_type?: MaxioCardTypeSchema | null;
	customer_vault_token?: string | null;
	cvv?: string | null;
	payment_type?: string | null;
};

export type MaxioSubscriptionGroupSignupComponentAllocatedQuantitySchema =
	| string
	| number;

export type MaxioSubscriptionGroupSignupComponentComponentIdSchema =
	| string
	| number;

export type MaxioSubscriptionGroupSignupComponentPricePointIdSchema =
	| string
	| number;

export type MaxioSubscriptionGroupSignupComponentSchema = {
	/** Required if passing any component to `components` attribute. */
	component_id?: MaxioSubscriptionGroupSignupComponentComponentIdSchema | null;
	allocated_quantity?: MaxioSubscriptionGroupSignupComponentAllocatedQuantitySchema | null;
	unit_balance?: MaxioSubscriptionGroupSignupComponentUnitBalanceSchema | null;
	price_point_id?: MaxioSubscriptionGroupSignupComponentPricePointIdSchema | null;
	/** Used in place of `price_point_id` to define a custom price point unique to the subscription. You still need to provide `component_id`. */
	custom_price?: MaxioSubscriptionGroupComponentCustomPriceSchema | null;
};

export type MaxioSubscriptionGroupSignupComponentUnitBalanceSchema =
	| string
	| number;

export type MaxioSubscriptionGroupSignupEventDataSchema = {
	subscription_group?: MaxioSubscriptionGroupSignupFailureDataSchema | null;
	customer?: MaxioCustomerSchema | null;
};

export type MaxioSubscriptionGroupSignupFailureDataSchema = {
	payer_id?: number | null;
	payer_reference?: string | null;
	payment_profile_id?: number | null;
	payment_collection_method?: string | null;
	payer_attributes?: MaxioPayerAttributesSchema | null;
	credit_card_attributes?: MaxioSubscriptionGroupCreditCardSchema | null;
	bank_account_attributes?: MaxioSubscriptionGroupBankAccountSchema | null;
	subscriptions?: Array<MaxioSubscriptionGroupSignupItemSchema> | null;
};

export type MaxioSubscriptionGroupSignupItemSchema = {
	/** The API Handle of the product for which you are creating a subscription. Required, unless a `product_id` is given instead. */
	product_handle?: string | null;
	/** The Product ID of the product for which you are creating a subscription. You can pass either `product_id` or `product_handle`. */
	product_id?: number | null;
	/** The ID of the particular price point on the product. */
	product_price_point_id?: number | null;
	/** The user-friendly API handle of a product's particular price point. */
	product_price_point_handle?: string | null;
	/** Use in place of passing product and component information to set up the subscription with an existing offer. May be either the Chargify ID of the offer or its handle prefixed with `handle:`. */
	offer_id?: number | null;
	/** The reference value (provided by your app) for the subscription itself. */
	reference?: string | null;
	/** (Optional) The ID of the customer the subscription belongs to. The customer must be the payer or a customer below the payer in the customer hierarchy. If you omit both `customer_id` and `customer_reference`, the subscription belongs to the payer. */
	customer_id?: number | null;
	/** (Optional) The reference of the customer the subscription belongs to, matched case-insensitively. Use in place of `customer_id`. If you pass both, `customer_id` is used. */
	customer_reference?: string | null;
	/** One of the subscriptions must be marked as primary in the group. */
	primary?: boolean | null;
	/** (Optional) If Multi-Currency is enabled and the currency is configured in Chargify, pass it at signup to create a subscription on a non-default currency. Note that you cannot update the currency of an existing subscription. */
	currency?: string | null;
	/** An array for all the coupons attached to the subscription. */
	coupon_codes?: Array<string> | null;
	components?: Array<MaxioSubscriptionGroupSignupComponentSchema> | null;
	/** (Optional) Used in place of `product_price_point_id` to define a custom price point unique to the subscription. A subscription can have up to 30 custom price points. Exceeding this limit will result in an API error. */
	custom_price?: MaxioSubscriptionCustomPriceSchema | null;
	/** (Optional). Cannot be used when also specifying next_billing_at. */
	calendar_billing?: MaxioCalendarBillingSchema | null;
	/** (Optional) A set of key/value pairs representing custom fields and their values. Metafields will be created “on-the-fly” in your site for a given key, if they have not been created yet. */
	metafields?: Record<string, string> | null;
};

export type MaxioSubscriptionIncludedCouponSchema = {
	code?: string | null;
	use_count?: number | null;
	uses_allowed?: number | null;
	expires_at?: string | null;
	recurring?: boolean | null;
	amount_in_cents?: number | null;
	percentage?: string | null;
};

export type MaxioSubscriptionPreviewResponseSchema = {
	subscription_preview?: MaxioSubscriptionPreviewSchema | null;
};

export type MaxioSubscriptionPreviewSchema = {
	current_billing_manifest?: MaxioBillingManifestSchema | null;
	next_billing_manifest?: MaxioBillingManifestSchema | null;
};

export type MaxioSubscriptionProductChangeSchema = {
	previous_product_id?: number | null;
	new_product_id?: number | null;
	previous_product_price_point_id?: number | null;
	new_product_price_point_id?: number | null;
	/** When the scheduled product change takes effect (the subscription's next renewal). Only sent for `subscription_product_change_scheduled`. */
	effective_at?: string | null;
};

export type MaxioSubscriptionResponseSchema = {
	subscription?: MaxioSubscriptionSchema | null;
};

export type MaxioSubscriptionSchema = {
	/** The subscription unique id within Chargify. */
	id?: number | null;
	/** The state of a subscription. * **Live States** * `active` - A normal, active subscription. It is not in a trial and is paid and up to date. * `assessing` - An internal (transient) state that indicates a subscription is in the middle of periodic assessment. Do not base any access decisions in… */
	state?: MaxioSubscriptionStateSchema | null;
	/** Gives the current outstanding subscription balance in the number of cents. */
	balance_in_cents?: number | null;
	/** Gives the total revenue from the subscription in the number of cents. */
	total_revenue_in_cents?: number | null;
	/** (Added Nov 5 2013) The recurring amount of the product (and version), currently subscribed. NOTE: this may differ from the current price of the product, if you’ve changed the price of the product but haven’t moved this subscription to a newer version. */
	product_price_in_cents?: number | null;
	/** The version of the product for the subscription. Note that this is a deprecated field kept for backwards-compatibility. */
	product_version_number?: number | null;
	/** Timestamp relating to the end of the current (recurring) period (i.e., when the next regularly scheduled attempted charge will occur) */
	current_period_ends_at?: string | null;
	/** Timestamp that indicates when capture of payment will be tried or retried. This value will usually track the current_period_ends_at, but will diverge if a renewal payment fails and must be retried. In that case, the current_period_ends_at will advance to the end of the next period (time doesn’t… */
	next_assessment_at?: string | null;
	/** Timestamp for when the trial period (if any) began */
	trial_started_at?: string | null;
	/** Timestamp for when the trial period (if any) ended */
	trial_ended_at?: string | null;
	/** Timestamp for when the subscription began (i.e., when it came out of trial, or when it began in the case of no trial) */
	activated_at?: string | null;
	/** Timestamp giving the expiration date of this subscription (if any) */
	expires_at?: string | null;
	/** The creation date for this subscription */
	created_at?: string | null;
	/** The date of last update for this subscription */
	updated_at?: string | null;
	/** Seller-provided reason for, or note about, the cancellation. */
	cancellation_message?: string | null;
	/** The process used to cancel the subscription, if the subscription has been canceled. It is nil if the subscription's state is not canceled. */
	cancellation_method?: MaxioCancellationMethodSchema | null;
	/** Whether or not the subscription will (or has) canceled at the end of the period. */
	cancel_at_end_of_period?: boolean | null;
	/** The timestamp of the most recent cancellation */
	canceled_at?: string | null;
	/** Timestamp relating to the start of the current (recurring) period */
	current_period_started_at?: string | null;
	/** Only valid for webhook payloads The previous state for webhooks that have indicated a change in state. For normal API calls, this will always be the same as the state (current state). */
	previous_state?: MaxioSubscriptionStateSchema | null;
	/** The ID of the transaction that generated the revenue */
	signup_payment_id?: number | null;
	/** The revenue, formatted as a string of decimal separated dollars and cents, from the subscription signup ($50.00 would be formatted as 50.00) */
	signup_revenue?: string | null;
	/** Timestamp for when the subscription is currently set to cancel. */
	delayed_cancel_at?: string | null;
	/** (deprecated) The coupon code of the single coupon currently applied to the subscription. See coupon_codes instead as subscriptions can now have more than one coupon. */
	coupon_code?: string | null;
	/** A day of month that subscription will be processed on. Can be 1 up to 28 or 'end'. */
	snap_day?: string | null;
	/** The type of payment collection to be used in the subscription. For legacy Statements Architecture valid options are - `invoice`, `automatic`. For current Relationship Invoicing Architecture valid options are - `remittance`, `automatic`, `prepaid`. */
	payment_collection_method?: MaxioCollectionMethodSchema | null;
	customer?: MaxioCustomerSchema | null;
	product?: MaxioProductSchema | null;
	credit_card?: MaxioCreditCardPaymentProfileSchema | null;
	group?: MaxioNestedSubscriptionGroupSchema | null;
	bank_account?: MaxioBankAccountPaymentProfileSchema | null;
	/** The payment profile type for the active profile on file. */
	payment_type?: string | null;
	/** The subscription's unique code that can be given to referrals. */
	referral_code?: string | null;
	/** If a delayed product change is scheduled, the ID of the product that the subscription will be changed to at the next renewal. */
	next_product_id?: number | null;
	/** If a delayed product change is scheduled, the handle of the product that the subscription will be changed to at the next renewal. */
	next_product_handle?: string | null;
	/** (deprecated) How many times the subscription's single coupon has been used. This field has no replacement for multiple coupons. */
	coupon_use_count?: number | null;
	/** (deprecated) How many times the subscription's single coupon may be used. This field has no replacement for multiple coupons. */
	coupon_uses_allowed?: number | null;
	/** The churn reason code associated to a canceled subscription. */
	reason_code?: string | null;
	/** The date the subscription is scheduled to automatically resume from the on_hold state. */
	automatically_resume_at?: string | null;
	/** An array for all the coupons attached to the subscription. */
	coupon_codes?: Array<string> | null;
	/** The ID of the offer associated with the subscription. */
	offer_id?: number | null;
	/** On Relationship Invoicing, the ID of the individual paying for the subscription. Defaults to the Customer ID unless the 'Customer Hierarchies & WhoPays' feature is enabled. */
	payer_id?: number | null;
	/** The balance in cents plus the estimated renewal amount in cents. Returned ONLY for the readSubscription operation as it's a compute intensive operation. */
	current_billing_amount_in_cents?: number | null;
	/** The product price point currently subscribed to. */
	product_price_point_id?: number | null;
	/** Price point type. We expose the following types: 1. **default**: a price point that is marked as a default price for a certain product. 2. **custom**: a custom price point. 3. **catalog**: a price point that is **not** marked as a default price for a certain product and is **not** a custom one. */
	product_price_point_type?: MaxioPricePointTypeSchema | null;
	/** If a delayed product change is scheduled, the ID of the product price point that the subscription will be changed to at the next renewal. */
	next_product_price_point_id?: number | null;
	/** On Relationship Invoicing, the number of days before a renewal invoice is due. */
	net_terms?: number | null;
	/** For European sites subject to PSD2 and using 3D Secure, this can be used to reference a previous transaction for the customer. This will ensure the card will be charged successfully at renewal. */
	stored_credential_transaction_id?: number | null;
	/** The reference value (provided by your app) for the subscription itself. */
	reference?: string | null;
	/** The timestamp of the most recent on hold action. */
	on_hold_at?: string | null;
	/** Boolean representing whether the subscription is prepaid and currently in dunning. Only returned for Relationship Invoicing sites with the feature enabled. */
	prepaid_dunning?: boolean | null;
	/** Additional coupon data. To use this data you also have to include the following param in the request: `include[]=coupons`. Only in Read Subscription Endpoint. */
	coupons?: Array<MaxioSubscriptionIncludedCouponSchema> | null;
	/** Enable Communication Delay feature, making sure no communication (email or SMS) is sent to the Customer between 9PM and 8AM in time zone set by the `dunning_communication_delay_time_zone` attribute. */
	dunning_communication_delay_enabled?: boolean | null;
	/** Time zone for the Dunning Communication Delay feature. */
	dunning_communication_delay_time_zone?: string | null;
	receives_invoice_emails?: boolean | null;
	locale?: string | null;
	currency?: string | null;
	scheduled_cancellation_at?: string | null;
	credit_balance_in_cents?: number | null;
	prepayment_balance_in_cents?: number | null;
	prepaid_configuration?: MaxioPrepaidConfigurationSchema | null;
	/** Returned only for list/read Subscription operation when `include[]=self_service_page_token` parameter is provided. */
	self_service_page_token?: string | null;
};

export type MaxioSubscriptionStateChangeSchema = {
	previous_subscription_state?: string | null;
	new_subscription_state?: string | null;
};

export type MaxioSubscriptionStateSchema = string;

export type MaxioTaxConfigurationKindSchema = string;

export type MaxioTaxConfigurationSchema = {
	kind?: MaxioTaxConfigurationKindSchema | null;
	destination_address?: MaxioTaxDestinationAddressSchema | null;
	/** Returns `true` when Chargify has been properly configured to charge tax using the specified tax system. More details about taxes: https://docs.maxio.com/billing/taxes/overview/understand-tax-options */
	fully_configured?: boolean | null;
};

export type MaxioTaxDestinationAddressSchema = string;

export type MaxioTokenizedPaymentProfileSchema = {
	id?: number | null;
	vault_token?: string | null;
	gateway_handle?: string | null;
	customer_vault_token?: string | null;
};

export type MaxioTrialTypeSchema = string;

export type MaxioVoidInvoiceEventDataSchema = {
	credit_note_attributes?: MaxioCreditNoteSchema | null;
	/** The memo provided during invoice voiding. */
	memo?: string | null;
	/** The amount of the void. */
	applied_amount?: string | null;
	/** The time the refund was applied, in ISO 8601 format, i.e. "2019-06-07T17:20:06Z" */
	transaction_time?: string | null;
	/** If true, the invoice is an advance invoice. */
	is_advance_invoice?: boolean | null;
	/** The reason for the void. */
	reason?: string | null;
};

export type MaxioVoidInvoiceEventSchema = {
	id?: number | null;
	timestamp?: string | null;
	invoice?: MaxioInvoiceSchema | null;
	event_type?: MaxioInvoiceEventTypeSchema | null;
	/** Example schema for an `void_invoice` event */
	event_data?: MaxioVoidInvoiceEventDataSchema | null;
};

export type MaxioVoidRemainderEventDataSchema = {
	credit_note_attributes?: MaxioCreditNoteSchema | null;
	/** The memo provided during invoice remainder voiding. */
	memo?: string | null;
	/** The amount of the void. */
	applied_amount?: string | null;
	/** The time the refund was applied, in ISO 8601 format, i.e. "2019-06-07T17:20:06Z" */
	transaction_time?: string | null;
};

export type MaxioVoidRemainderEventSchema = {
	id?: number | null;
	timestamp?: string | null;
	invoice?: MaxioInvoiceSchema | null;
	event_type?: MaxioInvoiceEventTypeSchema | null;
	/** Example schema for an `void_remainder` event */
	event_data?: MaxioVoidRemainderEventDataSchema | null;
};

export type MaxioWebhookResponseSchema = {
	webhook?: MaxioWebhookSchema | null;
};

export type MaxioWebhookSchema = {
	/** A string describing which event type produced the given webhook */
	event?: string | null;
	/** The unique identifier for the webhook (unique across all of Chargify). This is not changed on a retry/replay of the same webhook, so it may be used to avoid duplicate action for the same event. */
	id?: number | null;
	/** Timestamp indicating when the webhook was created */
	created_at?: string | null;
	/** Text describing the status code and/or error from the last failed attempt to send the Webhook. When a webhook is retried and accepted, this field will be cleared. */
	last_error?: string | null;
	/** Timestamp indicating when the last non-acceptance occurred. If a webhook is later resent and accepted, this field will be cleared. */
	last_error_at?: string | null;
	/** Timestamp indicating when the webhook was accepted by the merchant endpoint. When a webhook is explicitly replayed by the merchant, this value will be cleared until it is accepted again. */
	accepted_at?: string | null;
	/** Timestamp indicating when the most recent attempt was made to send the webhook */
	last_sent_at?: string | null;
	/** The url that the endpoint was last sent to. */
	last_sent_url?: string | null;
	/** “A boolean flag describing whether the webhook was accepted by the webhook endpoint for the most recent attempt. (Acceptance is defined by receiving a “200 OK” HTTP response within a reasonable timeframe, e.g., 15 seconds.)” */
	successful?: boolean | null;
	/** The data sent within the webhook post */
	body?: string | null;
	/** The calculated webhook signature */
	signature?: string | null;
	/** The calculated HMAC-SHA-256 webhook signature */
	signature_hmac_sha_256?: string | null;
};

export type MaxioOperationInputs = {
	'components.archive': {
		productFamilyId: number;
		componentId: string;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
	};
	'components.createMetered': {
		productFamilyId: string;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		metered_component: MaxioMeteredComponentSchemaInput;
	};
	'components.createOnOff': {
		productFamilyId: string;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		on_off_component: MaxioOnOffComponentSchemaInput;
	};
	'components.createQuantityBased': {
		productFamilyId: string;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		quantity_based_component: MaxioQuantityBasedComponentSchemaInput;
	};
	'components.get': {
		productFamilyId: number;
		componentId: string;
		include_features?: boolean;
	};
	'components.list': {
		date_field?: MaxioBasicDateFieldSchemaInput;
		start_date?: string;
		end_date?: string;
		start_datetime?: string;
		end_datetime?: string;
		include_archived?: boolean;
		page?: number;
		per_page?: number;
		filter?: MaxioListComponentsFilterSchemaInput;
	};
	'components.listForFamily': {
		productFamilyId: number;
		include_archived?: boolean;
		page?: number;
		per_page?: number;
		filter?: MaxioListComponentsFilterSchemaInput;
		date_field?: MaxioBasicDateFieldSchemaInput;
		end_date?: string;
		end_datetime?: string;
		start_date?: string;
		start_datetime?: string;
	};
	'components.update': {
		componentId: string;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		component: MaxioUpdateComponentSchemaInput;
	};
	'coupons.archive': {
		productFamilyId: number;
		couponId: number;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
	};
	'coupons.create': {
		productFamilyId: number;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		coupon?: MaxioCouponPayloadSchemaInput;
		/** An object where the keys are product IDs or handles (prefixed with 'handle:'), and the values are booleans indicating if the coupon should be applicable to the product. */
		restricted_products?: Record<string, boolean>;
		/** An object where the keys are component IDs or handles (prefixed with 'handle:'), and the values are booleans indicating if the coupon should be applicable to the component. */
		restricted_components?: Record<string, boolean>;
	};
	'coupons.findByCode': {
		product_family_id?: number;
		code?: string;
		currency_prices?: boolean;
	};
	'coupons.get': {
		productFamilyId: number;
		couponId: number;
		currency_prices?: boolean;
	};
	'coupons.list': {
		page?: number;
		per_page?: number;
		filter?: MaxioListCouponsFilterSchemaInput;
		currency_prices?: boolean;
	};
	'coupons.update': {
		productFamilyId: number;
		couponId: number;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		coupon?: MaxioCouponPayloadSchemaInput;
		/** An object where the keys are product IDs or handles (prefixed with 'handle:'), and the values are booleans indicating if the coupon should be applicable to the product. */
		restricted_products?: Record<string, boolean>;
		/** An object where the keys are component IDs or handles (prefixed with 'handle:'), and the values are booleans indicating if the coupon should be applicable to the component. */
		restricted_components?: Record<string, boolean>;
	};
	'coupons.validate': {
		code: string;
		product_family_id?: number;
	};
	'customers.create': {
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		customer: MaxioCreateCustomerSchemaInput;
	};
	'customers.delete': {
		id: number;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
	};
	'customers.findByReference': {
		reference: string;
	};
	'customers.get': {
		id: number;
	};
	'customers.list': {
		direction?: MaxioSortingDirectionSchemaInput;
		page?: number;
		per_page?: number;
		date_field?: MaxioBasicDateFieldSchemaInput;
		start_date?: string;
		end_date?: string;
		start_datetime?: string;
		end_datetime?: string;
		q?: string;
	};
	'customers.listSubscriptions': {
		customerId: number;
	};
	'customers.update': {
		id: number;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		customer: MaxioUpdateCustomerSchemaInput;
	};
	'events.count': {
		page?: number;
		per_page?: number;
		since_id?: number;
		max_id?: number;
		direction?: MaxioDirectionSchemaInput;
		filter?: Array<MaxioEventKeySchemaInput>;
	};
	'events.list': {
		page?: number;
		per_page?: number;
		since_id?: number;
		max_id?: number;
		direction?: MaxioDirectionSchemaInput;
		filter?: Array<MaxioEventKeySchemaInput>;
		date_field?: MaxioListEventsDateFieldSchemaInput;
		start_date?: string;
		end_date?: string;
		start_datetime?: string;
		end_datetime?: string;
	};
	'events.listForSubscription': {
		subscriptionId: number;
		page?: number;
		per_page?: number;
		since_id?: number;
		max_id?: number;
		direction?: MaxioDirectionSchemaInput;
		filter?: Array<MaxioEventKeySchemaInput>;
	};
	'invoices.create': {
		subscriptionId: number;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		invoice: MaxioCreateInvoiceSchemaInput;
	};
	'invoices.delete': {
		subscriptionId: number;
		uid: string;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
	};
	'invoices.get': {
		uid: string;
	};
	'invoices.getCreditNote': {
		uid: string;
	};
	'invoices.issue': {
		uid: string;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		/** Action taken when payment for an invoice fails: - `leave_open_invoice` - prepayments and credits applied to invoice; invoice status set to "open"; email sent to the customer for the issued invoice (if setting applies); payment failure recorded in the invoice history. This is the default option.… */
		on_failed_payment?: MaxioFailedPaymentActionSchemaInput;
	};
	'invoices.list': {
		start_date?: string;
		end_date?: string;
		status?: MaxioInvoiceStatusSchemaInput;
		subscription_id?: number;
		subscription_group_uid?: string;
		consolidation_level?: string;
		page?: number;
		per_page?: number;
		direction?: MaxioDirectionSchemaInput;
		line_items?: boolean;
		discounts?: boolean;
		taxes?: boolean;
		credits?: boolean;
		payments?: boolean;
		custom_fields?: boolean;
		refunds?: boolean;
		date_field?: MaxioInvoiceDateFieldSchemaInput;
		start_datetime?: string;
		end_datetime?: string;
		customer_ids?: Array<number>;
		number?: Array<string>;
		product_ids?: Array<number>;
		sort?: MaxioInvoiceSortFieldSchemaInput;
	};
	'invoices.listCreditNotes': {
		subscription_id?: number;
		date_field?: MaxioCreditNoteDateFieldSchemaInput;
		start_date?: string;
		end_date?: string;
		start_datetime?: string;
		end_datetime?: string;
		page?: number;
		per_page?: number;
		direction?: MaxioDirectionSchemaInput;
		line_items?: boolean;
		discounts?: boolean;
		taxes?: boolean;
		refunds?: boolean;
		applications?: boolean;
	};
	'invoices.listEvents': {
		since_date?: string;
		since_id?: number;
		page?: number;
		per_page?: number;
		invoice_uid?: string;
		with_change_invoice_status?: string;
		event_types?: Array<MaxioInvoiceEventTypeSchemaInput>;
	};
	'invoices.recordBulkPayment': {
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		payment: MaxioCreateMultiInvoicePaymentSchemaInput;
	};
	'invoices.recordPayment': {
		uid: string;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		payment: MaxioCreateInvoicePaymentSchemaInput;
		/** The type of payment to be applied to an Invoice. Defaults to external. */
		type?: MaxioInvoicePaymentTypeSchemaInput;
	};
	'invoices.refund': {
		uid: string;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		refund: MaxioRefundInvoiceRequestRefundSchemaInput;
	};
	'invoices.send': {
		uid: string;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		recipient_emails?: Array<string>;
		cc_recipient_emails?: Array<string>;
		bcc_recipient_emails?: Array<string>;
		/** Array of URLs to files to attach to the invoice email. Max 10 files, 10MB each. */
		attachment_urls?: Array<string>;
	};
	'invoices.update': {
		subscriptionId: number;
		uid: string;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		/** Attributes of a draft ad hoc invoice which can be updated. Only the submitted attributes are changed. */
		invoice: MaxioUpdateInvoiceSchemaInput;
	};
	'invoices.void': {
		uid: string;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		void: MaxioVoidInvoiceSchemaInput;
	};
	'paymentProfiles.create': {
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		payment_profile: MaxioCreatePaymentProfileSchemaInput;
	};
	'paymentProfiles.delete': {
		paymentProfileId: number;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
	};
	'paymentProfiles.get': {
		paymentProfileId: number;
	};
	'paymentProfiles.list': {
		page?: number;
		per_page?: number;
		customer_id?: number;
	};
	'paymentProfiles.setDefaultSubscriptionProfile': {
		subscriptionId: number;
		paymentProfileId: number;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
	};
	'paymentProfiles.update': {
		paymentProfileId: number;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		payment_profile: MaxioUpdatePaymentProfileSchemaInput;
	};
	'productFamilies.create': {
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		product_family: MaxioCreateProductFamilySchemaInput;
	};
	'productFamilies.get': {
		/** The numeric product family ID or its handle prefixed with handle:. */
		id: number | `handle:${string}`;
	};
	'productFamilies.list': {
		date_field?: MaxioBasicDateFieldSchemaInput;
		start_date?: string;
		end_date?: string;
		start_datetime?: string;
		end_datetime?: string;
	};
	'productFamilies.listProducts': {
		productFamilyId: string;
		page?: number;
		per_page?: number;
		date_field?: MaxioBasicDateFieldSchemaInput;
		filter?: MaxioListProductsFilterSchemaInput;
		start_date?: string;
		end_date?: string;
		start_datetime?: string;
		end_datetime?: string;
		include_archived?: boolean;
		include?: MaxioListProductsIncludeSchemaInput;
	};
	'products.archive': {
		productId: number;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
	};
	'products.create': {
		productFamilyId: string;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		product: MaxioCreateOrUpdateProductSchemaInput;
	};
	'products.get': {
		productId: number;
		include_features?: boolean;
	};
	'products.getByHandle': {
		apiHandle: string;
	};
	'products.list': {
		date_field?: MaxioBasicDateFieldSchemaInput;
		filter?: MaxioListProductsFilterSchemaInput;
		end_date?: string;
		end_datetime?: string;
		start_date?: string;
		start_datetime?: string;
		page?: number;
		per_page?: number;
		include_archived?: boolean;
		include?: MaxioListProductsIncludeSchemaInput;
		include_features?: boolean;
	};
	'products.update': {
		productId: number;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		product: MaxioCreateOrUpdateProductSchemaInput;
	};
	'sites.clearSite': {
		cleanup_scope?: MaxioCleanupScopeSchemaInput;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
	};
	'sites.get': Record<string, never>;
	'sites.list': {
		page?: number;
		per_page?: number;
	};
	'subscriptions.activate': {
		subscriptionId: number;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		/** You may choose how to handle the activation failure. `true` means do not change the subscription’s state and billing period. `false` means to continue through with the activation and enter an end-of-life state. If this parameter is omitted or `null` is passed it will default to the value set in… */
		revert_on_failure?: boolean | null;
	};
	'subscriptions.applyCoupons': {
		subscriptionId: number;
		code?: string;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		codes?: Array<string>;
	};
	'subscriptions.cancel': {
		subscriptionId: number;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		subscription: MaxioCancellationOptionsSchemaInput;
	};
	'subscriptions.cancelDunning': {
		subscriptionId: number;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
	};
	'subscriptions.create': {
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		subscription: MaxioCreateSubscriptionSchemaInput;
	};
	'subscriptions.findByReference': {
		reference?: string;
	};
	'subscriptions.get': {
		subscriptionId: number;
		include?: Array<MaxioSubscriptionIncludeSchemaInput>;
	};
	'subscriptions.list': {
		page?: number;
		per_page?: number;
		sort?: MaxioSubscriptionSortSchemaInput;
		direction?: MaxioSortingDirectionSchemaInput;
		state?: MaxioSubscriptionStateFilterSchemaInput;
		product?: MaxioListSubscriptionsInputProductSchemaInput;
		q?: string;
		q_scope?: MaxioQScopeSchemaInput;
		customer_id?: number;
		product_price_point_id?: number;
		coupon?: number;
		coupon_code?: string;
		collection_method?: MaxioCollectionMethod1SchemaInput;
		branding_theme_id?: number;
		date_field?: MaxioSubscriptionDateFieldSchemaInput;
		start_date?: string;
		end_date?: string;
		start_datetime?: string;
		end_datetime?: string;
		metadata?: Record<string, string>;
		group_status?: MaxioGroupStatusSchemaInput;
		dunning_exemption?: boolean;
		payment_gateways?: string;
		currencies?: string;
		include?: Array<MaxioSubscriptionListIncludeSchemaInput>;
	};
	'subscriptions.override': {
		subscriptionId: number;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		subscription: MaxioOverrideSubscriptionSchemaInput;
	};
	'subscriptions.pause': {
		subscriptionId: number;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		hold?: MaxioAutoResumeSchemaInput;
	};
	'subscriptions.preview': {
		subscription: MaxioCreateSubscriptionSchemaInput;
	};
	'subscriptions.previewRenewal': {
		subscriptionId: number;
		/** (Optional) Array of component definitions to preview. Providing any component definitions here will override the actual components on the subscription (and their quantities), and the billing preview will contain only these components (in addition to any product base fees). */
		components?: Array<MaxioRenewalPreviewComponentSchemaInput>;
	};
	'subscriptions.purge': {
		subscriptionId: number;
		ack: number;
		cascade?: Array<MaxioSubscriptionPurgeTypeSchemaInput>;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
	};
	'subscriptions.reactivate': {
		subscriptionId: number;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		/** These values are only applicable to subscriptions using calendar billing. */
		calendar_billing?: MaxioReactivationBillingSchemaInput;
		/** If `true` is sent, the reactivated Subscription will include a trial if one is available. If `false` is sent, the trial period will be ignored. */
		include_trial?: boolean;
		/** If `true` is passed, the existing subscription balance will NOT be cleared/reset before adding the additional reactivation charges. */
		preserve_balance?: boolean;
		/** The coupon code to be applied during reactivation. */
		coupon_code?: string;
		/** If true is sent, Advanced Billing will use service credits and prepayments upon reactivation. If false is sent, the service credits and prepayments will be ignored. */
		use_credits_and_prepayments?: boolean;
		/** If `true`, Advanced Billing will attempt to resume the subscription's billing period. If not resumable, the subscription will be reactivated with a new billing period. If `false` or omitted, Advanced Billing will only attempt to reactivate the subscription with a new billing period, regardless… */
		resume?: MaxioReactivateSubscriptionRequestResumeSchemaInput;
	};
	'subscriptions.removeCoupon': {
		subscriptionId: number;
		coupon_code?: string;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
	};
	'subscriptions.resume': {
		subscriptionId: number;
		"calendar_billing['resumption_charge']"?: MaxioResumptionChargeSchemaInput;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
	};
	'subscriptions.retry': {
		subscriptionId: number;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
	};
	'subscriptions.scheduleCancellation': {
		subscriptionId: number;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		subscription: MaxioCancellationOptionsSchemaInput;
	};
	'subscriptions.scheduleResumption': {
		subscriptionId: number;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		hold?: MaxioAutoResumeSchemaInput;
	};
	'subscriptions.undoScheduledCancellation': {
		subscriptionId: number;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
	};
	'subscriptions.update': {
		subscriptionId: number;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		subscription: MaxioUpdateSubscriptionSchemaInput;
	};
	'subscriptions.updatePrepaidConfiguration': {
		subscriptionId: number;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		prepaid_configuration: MaxioUpsertPrepaidConfigurationSchemaInput;
	};
	'webhooks.createEndpoint': {
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		/** Used to Create or Update Endpoint. */
		endpoint: MaxioCreateOrUpdateEndpointSchemaInput;
	};
	'webhooks.enable': {
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		webhooks_enabled: boolean;
	};
	'webhooks.list': {
		status?: MaxioWebhookStatusSchemaInput;
		since_date?: string;
		until_date?: string;
		page?: number;
		per_page?: number;
		order?: MaxioWebhookOrderSchemaInput;
		subscription?: number;
	};
	'webhooks.listEndpoints': Record<string, never>;
	'webhooks.replay': {
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		ids: Array<number>;
	};
	'webhooks.updateEndpoint': {
		endpointId: number;
		/** Reuse the same value to prevent duplicate submissions of this change. */
		uniqueness_token?: string;
		/** Used to Create or Update Endpoint. */
		endpoint: MaxioCreateOrUpdateEndpointSchemaInput;
	};
};

type MaxioDocumentedOutputs = {
	'components.archive': MaxioComponentSchema;
	'components.createMetered': MaxioComponentResponseSchema;
	'components.createOnOff': MaxioComponentResponseSchema;
	'components.createQuantityBased': MaxioComponentResponseSchema;
	'components.get': MaxioComponentResponseSchema;
	'components.list': Array<MaxioComponentResponseSchema>;
	'components.listForFamily': Array<MaxioComponentResponseSchema>;
	'components.update': MaxioComponentResponseSchema;
	'coupons.archive': MaxioCouponResponseSchema;
	'coupons.create': MaxioCouponResponseSchema;
	'coupons.findByCode': MaxioCouponResponseSchema;
	'coupons.get': MaxioCouponResponseSchema;
	'coupons.list': Array<MaxioCouponResponseSchema>;
	'coupons.update': MaxioCouponResponseSchema;
	'coupons.validate': MaxioCouponResponseSchema;
	'customers.create': MaxioCustomerResponseSchema;
	'customers.delete': {
		/** Maxio accepted the call; it answered with no body. */
		success: true;
	};
	'customers.findByReference': MaxioCustomerResponseSchema;
	'customers.get': MaxioCustomerResponseSchema;
	'customers.list': Array<MaxioCustomerResponseSchema>;
	'customers.listSubscriptions': Array<MaxioSubscriptionResponseSchema>;
	'customers.update': MaxioCustomerResponseSchema;
	'events.count': MaxioCountResponseSchema;
	'events.list': Array<MaxioEventResponseSchema>;
	'events.listForSubscription': Array<MaxioEventResponseSchema>;
	'invoices.create': MaxioInvoiceResponseSchema;
	'invoices.delete': {
		/** Maxio accepted the call; it answered with no body. */
		success: true;
	};
	'invoices.get': MaxioInvoiceSchema;
	'invoices.getCreditNote': MaxioCreditNoteSchema;
	'invoices.issue': MaxioInvoiceSchema;
	'invoices.list': MaxioListInvoicesResponseSchema;
	'invoices.listCreditNotes': MaxioListCreditNotesResponseSchema;
	'invoices.listEvents': MaxioListInvoiceEventsResponseSchema;
	'invoices.recordBulkPayment': MaxioMultiInvoicePaymentResponseSchema;
	'invoices.recordPayment': MaxioInvoiceSchema;
	'invoices.refund': MaxioInvoiceSchema;
	'invoices.send': {
		/** Maxio accepted the call; it answered with no body. */
		success: true;
	};
	'invoices.update': MaxioInvoiceResponseSchema;
	'invoices.void': MaxioInvoiceSchema;
	'paymentProfiles.create': MaxioPaymentProfileResponseSchema;
	'paymentProfiles.delete': {
		/** Maxio accepted the call; it answered with no body. */
		success: true;
	};
	'paymentProfiles.get': MaxioPaymentProfileResponseSchema;
	'paymentProfiles.list': Array<MaxioPaymentProfileResponseSchema>;
	'paymentProfiles.setDefaultSubscriptionProfile': MaxioPaymentProfileResponseSchema;
	'paymentProfiles.update': MaxioPaymentProfileResponseSchema;
	'productFamilies.create': MaxioProductFamilyResponseSchema;
	'productFamilies.get': MaxioProductFamilyResponseSchema;
	'productFamilies.list': Array<MaxioProductFamilyResponseSchema>;
	'productFamilies.listProducts': Array<MaxioProductResponseSchema>;
	'products.archive': MaxioProductResponseSchema;
	'products.create': MaxioProductResponseSchema;
	'products.get': MaxioProductResponseSchema;
	'products.getByHandle': MaxioProductResponseSchema;
	'products.list': Array<MaxioProductResponseSchema>;
	'products.update': MaxioProductResponseSchema;
	'sites.clearSite': {
		/** Maxio accepted the call; it answered with no body. */
		success: true;
	};
	'sites.get': MaxioSiteResponseSchema;
	'sites.list': MaxioListPublicKeysResponseSchema;
	'subscriptions.activate': MaxioSubscriptionResponseSchema;
	'subscriptions.applyCoupons': MaxioSubscriptionResponseSchema;
	'subscriptions.cancel': MaxioSubscriptionResponseSchema;
	'subscriptions.cancelDunning': MaxioSubscriptionResponseSchema;
	'subscriptions.create': MaxioSubscriptionResponseSchema;
	'subscriptions.findByReference': MaxioSubscriptionResponseSchema;
	'subscriptions.get': MaxioSubscriptionResponseSchema;
	'subscriptions.list': Array<MaxioSubscriptionResponseSchema>;
	'subscriptions.override': {
		/** Maxio accepted the call; it answered with no body. */
		success: true;
	};
	'subscriptions.pause': MaxioSubscriptionResponseSchema;
	'subscriptions.preview': MaxioSubscriptionPreviewResponseSchema;
	'subscriptions.previewRenewal': MaxioRenewalPreviewResponseSchema;
	'subscriptions.purge': MaxioSubscriptionResponseSchema;
	'subscriptions.reactivate': MaxioSubscriptionResponseSchema;
	'subscriptions.removeCoupon': {
		/** Maxio accepted the call; it answered with no body. */
		success: true;
	};
	'subscriptions.resume': MaxioSubscriptionResponseSchema;
	'subscriptions.retry': MaxioSubscriptionResponseSchema;
	'subscriptions.scheduleCancellation': MaxioDelayedCancellationResponseSchema;
	'subscriptions.scheduleResumption': MaxioSubscriptionResponseSchema;
	'subscriptions.undoScheduledCancellation': MaxioDelayedCancellationResponseSchema;
	'subscriptions.update': MaxioSubscriptionResponseSchema;
	'subscriptions.updatePrepaidConfiguration': MaxioPrepaidConfigurationResponseSchema;
	'webhooks.createEndpoint': MaxioEndpointResponseSchema;
	'webhooks.enable': MaxioEnableWebhooksResponseSchema;
	'webhooks.list': Array<MaxioWebhookResponseSchema>;
	'webhooks.listEndpoints': Array<MaxioEndpointSchema>;
	'webhooks.replay': MaxioReplayWebhooksResponseSchema;
	'webhooks.updateEndpoint': MaxioEndpointResponseSchema;
};

export type MaxioCompletedResponse = {
	success: true;
	status: number;
	body?: unknown;
};
export type MaxioOperationOutputs = {
	[Id in MaxioOperationId]: MaxioDocumentedOutputs[Id] | MaxioCompletedResponse;
};

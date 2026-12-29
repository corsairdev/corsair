// Generated from stripe/openapi@19469236f0bc (2026-11-18.endive). Run the Stripe generator to update.
import type * as D from './operation-type-defs';
export type Out_payment_intent_payment_method_options_card = {
	capture_method?: 'manual' | (string & {}) | null;
	installments?: D.Out_payment_method_options_card_installments | null;
	mandate_options?: D.Out_payment_method_options_card_mandate_options | null;
	network?:
		| (
				| 'amex'
				| 'cartes_bancaires'
				| 'diners'
				| 'discover'
				| 'eftpos_au'
				| 'girocard'
				| 'interac'
				| 'jcb'
				| 'link'
				| 'mastercard'
				| 'unionpay'
				| 'unknown'
				| 'visa'
				| (string & {})
		  )
		| null;
	request_extended_authorization?:
		| 'if_available'
		| 'never'
		| (string & {})
		| null;
	request_incremental_authorization?:
		| 'if_available'
		| 'never'
		| (string & {})
		| null;
	request_multicapture?: 'if_available' | 'never' | (string & {}) | null;
	request_overcapture?: 'if_available' | 'never' | (string & {}) | null;
	request_three_d_secure?:
		| ('any' | 'automatic' | 'challenge' | (string & {}))
		| null;
	require_cvc_recollection?: boolean | null;
	setup_credential_usage?:
		| 'installment'
		| 'recurring'
		| 'unscheduled'
		| (string & {})
		| null;
	setup_future_usage?:
		| 'none'
		| 'off_session'
		| 'on_session'
		| (string & {})
		| null;
	statement_descriptor_suffix_kana?: string | null;
	statement_descriptor_suffix_kanji?: string | null;
	stored_credential_usage?:
		| 'installment'
		| 'recurring'
		| 'unscheduled'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_payment_intent_payment_method_options_eps = {
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_intent_payment_method_options_link = {
	capture_method?: 'manual' | (string & {}) | null;
	persistent_token?: string | null;
	setup_future_usage?: 'none' | 'off_session' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_intent_payment_method_options_mandate_options_acss_debit =
	{
		custom_mandate_url?: string | null;
		interval_description?: string | null;
		payment_schedule?:
			| ('combined' | 'interval' | 'sporadic' | (string & {}))
			| null;
		transaction_type?: ('business' | 'personal' | (string & {})) | null;
	} & Record<string, unknown>;
export type Out_payment_intent_payment_method_options_mandate_options_bacs_debit =
	{
		reference_prefix?: string | null;
	} & Record<string, unknown>;
export type Out_payment_intent_payment_method_options_mandate_options_blik = {
	expires_at?: number | null;
	type?: ('off_session' | (string & {})) | null;
} & Record<string, unknown>;
export type Out_payment_intent_payment_method_options_mandate_options_payto = {
	amount?: number | null;
	amount_type?: ('fixed' | 'maximum' | (string & {})) | null;
	end_date?: string | null;
	payment_schedule?:
		| (
				| 'adhoc'
				| 'annual'
				| 'daily'
				| 'fortnightly'
				| 'monthly'
				| 'quarterly'
				| 'semi_annual'
				| 'weekly'
				| (string & {})
		  )
		| null;
	payments_per_period?: number | null;
	purpose?:
		| (
				| 'dependant_support'
				| 'government'
				| 'loan'
				| 'mortgage'
				| 'other'
				| 'pension'
				| 'personal'
				| 'retail'
				| 'salary'
				| 'tax'
				| 'utility'
				| (string & {})
		  )
		| null;
} & Record<string, unknown>;
export type Out_payment_intent_payment_method_options_mandate_options_sepa_debit =
	{
		reference_prefix?: string | null;
	} & Record<string, unknown>;
export type Out_payment_intent_payment_method_options_mobilepay = {
	capture_method?: 'manual' | (string & {}) | null;
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_intent_payment_method_options_nz_bank_account = {
	setup_future_usage?:
		| 'none'
		| 'off_session'
		| 'on_session'
		| (string & {})
		| null;
	target_date?: string | null;
} & Record<string, unknown>;
export type Out_payment_intent_payment_method_options_payto = {
	mandate_options?: D.Out_payment_intent_payment_method_options_mandate_options_payto | null;
	setup_future_usage?: 'none' | 'off_session' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_intent_payment_method_options_sepa_debit = {
	mandate_options?: D.Out_payment_intent_payment_method_options_mandate_options_sepa_debit | null;
	setup_future_usage?:
		| 'none'
		| 'off_session'
		| 'on_session'
		| (string & {})
		| null;
	target_date?: string | null;
} & Record<string, unknown>;
export type Out_payment_intent_payment_method_options_swish = {
	reference?: string | null;
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_intent_payment_method_options_us_bank_account = {
	financial_connections?: D.Out_linked_account_options_common | null;
	mandate_options?: D.Out_payment_method_options_us_bank_account_mandate_options | null;
	setup_future_usage?:
		| 'none'
		| 'off_session'
		| 'on_session'
		| (string & {})
		| null;
	target_date?: string | null;
	transaction_purpose?:
		| 'goods'
		| 'other'
		| 'services'
		| 'unspecified'
		| (string & {})
		| null;
	verification_method?:
		| 'automatic'
		| 'instant'
		| 'microdeposits'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_payment_intent_processing = {
	card?: D.Out_payment_intent_card_processing | null;
	type?: 'card' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_intent_processing_customer_notification = {
	approval_requested?: boolean | null;
	completes_at?: number | null;
} & Record<string, unknown>;
export type Out_payment_link = {
	active?: boolean | null;
	after_completion?: D.Out_payment_links_resource_after_completion | null;
	allow_promotion_codes?: boolean | null;
	application?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	application_fee_amount?: number | null;
	application_fee_percent?: number | null;
	automatic_tax?: D.Out_payment_links_resource_automatic_tax | null;
	billing_address_collection?: 'auto' | 'required' | (string & {}) | null;
	consent_collection?: D.Out_payment_links_resource_consent_collection | null;
	currency?: string | null;
	custom_fields?: Array<D.Out_payment_links_resource_custom_fields | null> | null;
	custom_text?: D.Out_payment_links_resource_custom_text | null;
	customer_creation?: 'always' | 'if_required' | (string & {}) | null;
	id?: string | null;
	inactive_message?: string | null;
	invoice_creation?: D.Out_payment_links_resource_invoice_creation | null;
	line_items?:
		| ({
				data?: Array<D.Out_item | null> | null;
				has_more?: boolean | null;
				object?: 'list' | (string & {}) | null;
				url?: string | null;
		  } & Record<string, unknown>)
		| null;
	livemode?: boolean | null;
	managed_payments?: D.Out_payment_pages_checkout_session_managed_payments | null;
	metadata?: Record<string, string> | null;
	name_collection?: D.Out_payment_links_resource_name_collection | null;
	object?: 'payment_link' | (string & {}) | null;
	on_behalf_of?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	optional_items?: Array<D.Out_payment_links_resource_optional_item | null> | null;
	payment_intent_data?: D.Out_payment_links_resource_payment_intent_data | null;
	payment_method_collection?: 'always' | 'if_required' | (string & {}) | null;
	payment_method_options?: D.Out_payment_links_resource_payment_method_options | null;
	payment_method_types?: Array<
		| 'affirm'
		| 'afterpay_clearpay'
		| 'alipay'
		| 'alma'
		| 'au_becs_debit'
		| 'bacs_debit'
		| 'bancontact'
		| 'billie'
		| 'bizum'
		| 'blik'
		| 'boleto'
		| 'card'
		| 'cashapp'
		| 'eps'
		| 'fpx'
		| 'giropay'
		| 'grabpay'
		| 'ideal'
		| 'klarna'
		| 'konbini'
		| 'link'
		| 'mb_way'
		| 'mobilepay'
		| 'multibanco'
		| 'oxxo'
		| 'p24'
		| 'pay_by_bank'
		| 'paynow'
		| 'paypal'
		| 'paypay'
		| 'payto'
		| 'pix'
		| 'promptpay'
		| 'satispay'
		| 'scalapay'
		| 'sepa_debit'
		| 'sequra'
		| 'sofort'
		| 'sunbit'
		| 'swish'
		| 'twint'
		| 'upi'
		| 'us_bank_account'
		| 'wechat_pay'
		| 'zip'
		| (string & {})
		| null
	> | null;
	phone_number_collection?: D.Out_payment_links_resource_phone_number_collection | null;
	restrictions?: D.Out_payment_links_resource_restrictions | null;
	shipping_address_collection?: D.Out_payment_links_resource_shipping_address_collection | null;
	shipping_options?: Array<D.Out_payment_links_resource_shipping_option | null> | null;
	submit_type?:
		| 'auto'
		| 'book'
		| 'donate'
		| 'pay'
		| 'subscribe'
		| (string & {})
		| null;
	subscription_data?: D.Out_payment_links_resource_subscription_data | null;
	tax_id_collection?: D.Out_payment_links_resource_tax_id_collection | null;
	transfer_data?: D.Out_payment_links_resource_transfer_data | null;
	url?: string | null;
} & Record<string, unknown>;
export type Out_payment_links_resource_after_completion = {
	hosted_confirmation?: D.Out_payment_links_resource_completion_behavior_confirmation_page | null;
	redirect?: D.Out_payment_links_resource_completion_behavior_redirect | null;
	type?: 'hosted_confirmation' | 'redirect' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_links_resource_automatic_tax = {
	enabled?: boolean | null;
	liability?: D.Out_connect_account_reference | null;
} & Record<string, unknown>;
export type Out_payment_links_resource_business_name = {
	enabled?: boolean | null;
	optional?: boolean | null;
} & Record<string, unknown>;
export type Out_payment_links_resource_card_payment_method_options = {
	restrictions?: D.Out_payment_links_resource_card_restrictions | null;
} & Record<string, unknown>;
export type Out_payment_links_resource_card_restrictions = {
	brands_blocked?: Array<
		| 'american_express'
		| 'discover_global_network'
		| 'mastercard'
		| 'visa'
		| (string & {})
		| null
	> | null;
} & Record<string, unknown>;
export type Out_payment_links_resource_completed_sessions = {
	count?: number | null;
	limit?: number | null;
} & Record<string, unknown>;
export type Out_payment_links_resource_completion_behavior_confirmation_page = {
	custom_message?: string | null;
} & Record<string, unknown>;
export type Out_payment_links_resource_completion_behavior_redirect = {
	url?: string | null;
} & Record<string, unknown>;
export type Out_payment_links_resource_consent_collection = {
	payment_method_reuse_agreement?: D.Out_payment_links_resource_payment_method_reuse_agreement | null;
	promotions?: ('auto' | 'none' | (string & {})) | null;
	terms_of_service?: ('none' | 'required' | (string & {})) | null;
} & Record<string, unknown>;
export type Out_payment_links_resource_custom_fields = {
	dropdown?: D.Out_payment_links_resource_custom_fields_dropdown | null;
	key?: string | null;
	label?: D.Out_payment_links_resource_custom_fields_label | null;
	numeric?: D.Out_payment_links_resource_custom_fields_numeric | null;
	optional?: boolean | null;
	text?: D.Out_payment_links_resource_custom_fields_text | null;
	type?: 'dropdown' | 'numeric' | 'text' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_links_resource_custom_fields_dropdown = {
	default_value?: string | null;
	options?: Array<D.Out_payment_links_resource_custom_fields_dropdown_option | null> | null;
} & Record<string, unknown>;
export type Out_payment_links_resource_custom_fields_dropdown_option = {
	label?: string | null;
	value?: string | null;
} & Record<string, unknown>;
export type Out_payment_links_resource_custom_fields_label = {
	custom?: string | null;
	type?: 'custom' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_links_resource_custom_fields_numeric = {
	default_value?: string | null;
	maximum_length?: number | null;
	minimum_length?: number | null;
} & Record<string, unknown>;
export type Out_payment_links_resource_custom_fields_text = {
	default_value?: string | null;
	maximum_length?: number | null;
	minimum_length?: number | null;
} & Record<string, unknown>;
export type Out_payment_links_resource_custom_text = {
	after_submit?: D.Out_payment_links_resource_custom_text_position | null;
	shipping_address?: D.Out_payment_links_resource_custom_text_position | null;
	submit?: D.Out_payment_links_resource_custom_text_position | null;
	terms_of_service_acceptance?: D.Out_payment_links_resource_custom_text_position | null;
} & Record<string, unknown>;
export type Out_payment_links_resource_custom_text_position = {
	message?: string | null;
} & Record<string, unknown>;
export type Out_payment_links_resource_individual_name = {
	enabled?: boolean | null;
	optional?: boolean | null;
} & Record<string, unknown>;
export type Out_payment_links_resource_invoice_creation = {
	enabled?: boolean | null;
	invoice_data?: D.Out_payment_links_resource_invoice_settings | null;
} & Record<string, unknown>;
export type Out_payment_links_resource_invoice_settings = {
	account_tax_ids?: Array<
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	custom_fields?: Array<D.Out_invoice_setting_custom_field | null> | null;
	description?: string | null;
	footer?: string | null;
	issuer?: D.Out_connect_account_reference | null;
	metadata?: Record<string, string> | null;
	rendering_options?: D.Out_invoice_setting_checkout_rendering_options | null;
} & Record<string, unknown>;
export type Out_payment_links_resource_name_collection = {
	business?: D.Out_payment_links_resource_business_name | null;
	individual?: D.Out_payment_links_resource_individual_name | null;
} & Record<string, unknown>;
export type Out_payment_links_resource_optional_item = {
	adjustable_quantity?: D.Out_payment_links_resource_optional_item_adjustable_quantity | null;
	price?: string | null;
	quantity?: number | null;
} & Record<string, unknown>;
export type Out_payment_links_resource_optional_item_adjustable_quantity = {
	enabled?: boolean | null;
	maximum?: number | null;
	minimum?: number | null;
} & Record<string, unknown>;
export type Out_payment_links_resource_payment_intent_data = {
	capture_method?:
		| ('automatic' | 'automatic_async' | 'manual' | (string & {}))
		| null;
	description?: string | null;
	metadata?: Record<string, string> | null;
	setup_future_usage?: ('off_session' | 'on_session' | (string & {})) | null;
	statement_descriptor?: string | null;
	statement_descriptor_suffix?: string | null;
	transfer_group?: string | null;
} & Record<string, unknown>;
export type Out_payment_links_resource_payment_method_options = {
	card?: D.Out_payment_links_resource_card_payment_method_options | null;
} & Record<string, unknown>;
export type Out_payment_links_resource_payment_method_reuse_agreement = {
	position?: 'auto' | 'hidden' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_links_resource_phone_number_collection = {
	enabled?: boolean | null;
} & Record<string, unknown>;
export type Out_payment_links_resource_restrictions = {
	completed_sessions?: D.Out_payment_links_resource_completed_sessions | null;
} & Record<string, unknown>;
export type Out_payment_links_resource_shipping_address_collection = {
	allowed_countries?: Array<
		| 'AC'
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
		| 'MK'
		| 'ML'
		| 'MM'
		| 'MN'
		| 'MO'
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
		| 'PY'
		| 'QA'
		| 'RE'
		| 'RO'
		| 'RS'
		| 'RU'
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
		| 'TA'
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
		| 'US'
		| 'UY'
		| 'UZ'
		| 'VA'
		| 'VC'
		| 'VE'
		| 'VG'
		| 'VN'
		| 'VU'
		| 'WF'
		| 'WS'
		| 'XK'
		| 'YE'
		| 'YT'
		| 'ZA'
		| 'ZM'
		| 'ZW'
		| 'ZZ'
		| (string & {})
		| null
	> | null;
} & Record<string, unknown>;
export type Out_payment_links_resource_shipping_option = {
	shipping_amount?: number | null;
	shipping_rate?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
export type Out_payment_links_resource_subscription_data = {
	description?: string | null;
	invoice_settings?: D.Out_payment_links_resource_subscription_data_invoice_settings | null;
	metadata?: Record<string, string> | null;
	trial_period_days?: number | null;
	trial_settings?: D.Out_subscriptions_trials_resource_trial_settings | null;
} & Record<string, unknown>;
export type Out_payment_links_resource_subscription_data_invoice_settings = {
	account_tax_ids?: Array<
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	custom_fields?: Array<D.Out_invoice_setting_custom_field | null> | null;
	description?: string | null;
	footer?: string | null;
	issuer?: D.Out_connect_account_reference | null;
} & Record<string, unknown>;
export type Out_payment_links_resource_tax_id_collection = {
	enabled?: boolean | null;
	required?: 'if_supported' | 'never' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_links_resource_transfer_data = {
	amount?: number | null;
	destination?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
export type Out_payment_method = {
	acss_debit?: D.Out_payment_method_acss_debit | null;
	affirm?: D.Out_payment_method_affirm | null;
	afterpay_clearpay?: D.Out_payment_method_afterpay_clearpay | null;
	alipay?: D.Out_payment_flows_private_payment_methods_alipay | null;
	allow_redisplay?: 'always' | 'limited' | 'unspecified' | (string & {}) | null;
	alma?: D.Out_payment_method_alma | null;
	amazon_pay?: D.Out_payment_method_amazon_pay | null;
	au_becs_debit?: D.Out_payment_method_au_becs_debit | null;
	bacs_debit?: D.Out_payment_method_bacs_debit | null;
	bancontact?: D.Out_payment_method_bancontact | null;
	billie?: D.Out_payment_method_billie | null;
	billing_details?: D.Out_billing_details | null;
	bizum?: D.Out_payment_method_bizum | null;
	blik?: D.Out_payment_method_blik | null;
	boleto?: D.Out_payment_method_boleto | null;
	card?: D.Out_payment_method_card | null;
	card_present?: D.Out_payment_method_card_present | null;
	cashapp?: D.Out_payment_method_cashapp | null;
	created?: number | null;
	crypto?: D.Out_payment_method_crypto | null;
	custom?: D.Out_payment_method_custom | null;
	customer?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	customer_account?: string | null;
	customer_balance?: D.Out_payment_method_customer_balance | null;
	eps?: D.Out_payment_method_eps | null;
	fpx?: D.Out_payment_method_fpx | null;
	giropay?: D.Out_payment_method_giropay | null;
	grabpay?: D.Out_payment_method_grabpay | null;
	id?: string | null;
	ideal?: D.Out_payment_method_ideal | null;
	interac_present?: D.Out_payment_method_interac_present | null;
	kakao_pay?: D.Out_payment_method_kakao_pay | null;
	klarna?: D.Out_payment_method_klarna | null;
	konbini?: D.Out_payment_method_konbini | null;
	kr_card?: D.Out_payment_method_kr_card | null;
	link?: D.Out_payment_method_link | null;
	livemode?: boolean | null;
	mb_way?: D.Out_payment_method_mb_way | null;
	metadata?: Record<string, string> | null;
	mobilepay?: D.Out_payment_method_mobilepay | null;
	multibanco?: D.Out_payment_method_multibanco | null;
	naver_pay?: D.Out_payment_method_naver_pay | null;
	nz_bank_account?: D.Out_payment_method_nz_bank_account | null;
	object?: 'payment_method' | (string & {}) | null;
	oxxo?: D.Out_payment_method_oxxo | null;
	p24?: D.Out_payment_method_p24 | null;
	pay_by_bank?: D.Out_payment_method_pay_by_bank | null;
	payco?: D.Out_payment_method_payco | null;
	paynow?: D.Out_payment_method_paynow | null;
	paypal?: D.Out_payment_method_paypal | null;
	paypay?: D.Out_payment_method_paypay | null;
	payto?: D.Out_payment_method_payto | null;
	pix?: D.Out_payment_method_pix | null;
	promptpay?: D.Out_payment_method_promptpay | null;
	radar_options?: D.Out_radar_radar_options | null;
	revolut_pay?: D.Out_payment_method_revolut_pay | null;
	samsung_pay?: D.Out_payment_method_samsung_pay | null;
	satispay?: D.Out_payment_method_satispay | null;
	scalapay?: D.Out_payment_method_scalapay | null;
	sepa_debit?: D.Out_payment_method_sepa_debit | null;
	sequra?: D.Out_payment_method_sequra | null;
	sofort?: D.Out_payment_method_sofort | null;
	sunbit?: D.Out_payment_method_sunbit | null;
	swish?: D.Out_payment_method_swish | null;
	twint?: D.Out_payment_method_twint | null;
	type?:
		| 'acss_debit'
		| 'affirm'
		| 'afterpay_clearpay'
		| 'alipay'
		| 'alma'
		| 'amazon_pay'
		| 'au_becs_debit'
		| 'bacs_debit'
		| 'bancontact'
		| 'billie'
		| 'bizum'
		| 'blik'
		| 'boleto'
		| 'card'
		| 'card_present'
		| 'cashapp'
		| 'crypto'
		| 'custom'
		| 'customer_balance'
		| 'eps'
		| 'fpx'
		| 'giropay'
		| 'grabpay'
		| 'ideal'
		| 'interac_present'
		| 'kakao_pay'
		| 'klarna'
		| 'konbini'
		| 'kr_card'
		| 'link'
		| 'mb_way'
		| 'mobilepay'
		| 'multibanco'
		| 'naver_pay'
		| 'nz_bank_account'
		| 'oxxo'
		| 'p24'
		| 'pay_by_bank'
		| 'payco'
		| 'paynow'
		| 'paypal'
		| 'paypay'
		| 'payto'
		| 'pix'
		| 'promptpay'
		| 'revolut_pay'
		| 'samsung_pay'
		| 'satispay'
		| 'scalapay'
		| 'sepa_debit'
		| 'sequra'
		| 'sofort'
		| 'sunbit'
		| 'swish'
		| 'twint'
		| 'upi'
		| 'us_bank_account'
		| 'wechat_pay'
		| 'zip'
		| (string & {})
		| null;
	upi?: D.Out_payment_method_upi | null;
	us_bank_account?: D.Out_payment_method_us_bank_account | null;
	wechat_pay?: D.Out_payment_method_wechat_pay | null;
	zip?: D.Out_payment_method_zip | null;
} & Record<string, unknown>;
export type Out_payment_method_acss_debit = {
	bank_name?: string | null;
	fingerprint?: string | null;
	institution_number?: string | null;
	last4?: string | null;
	transit_number?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_affirm = Record<string, unknown>;
export type Out_payment_method_afterpay_clearpay = Record<string, unknown>;
export type Out_payment_method_alma = Record<string, unknown>;
export type Out_payment_method_amazon_pay = Record<string, unknown>;
export type Out_payment_method_au_becs_debit = {
	bsb_number?: string | null;
	fingerprint?: string | null;
	last4?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_bacs_debit = {
	fingerprint?: string | null;
	last4?: string | null;
	sort_code?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_bancontact = Record<string, unknown>;
export type Out_payment_method_billie = Record<string, unknown>;
export type Out_payment_method_bizum = {
	buyer_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_blik = {
	buyer_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_boleto = {
	tax_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_card = {
	brand?: string | null;
	checks?: D.Out_payment_method_card_checks | null;
	country?: string | null;
	description?: string | null;
	display_brand?: string | null;
	exp_month?: number | null;
	exp_year?: number | null;
	fingerprint?: string | null;
	funding?: string | null;
	generated_from?: D.Out_payment_method_card_generated_card | null;
	iin?: string | null;
	issuer?: string | null;
	last4?: string | null;
	networks?: D.Out_networks | null;
	regulated_status?: ('regulated' | 'unregulated' | (string & {})) | null;
	three_d_secure_usage?: D.Out_three_d_secure_usage | null;
	wallet?: D.Out_payment_method_card_wallet | null;
} & Record<string, unknown>;
export type Out_payment_method_card_checks = {
	address_line1_check?: string | null;
	address_postal_code_check?: string | null;
	cvc_check?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_card_generated_card = {
	charge?: string | null;
	payment_method_details?: D.Out_card_generated_from_payment_method_details | null;
	setup_attempt?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
} & Record<string, unknown>;
export type Out_payment_method_card_present = {
	brand?: string | null;
	brand_product?: string | null;
	cardholder_name?: string | null;
	country?: string | null;
	description?: string | null;
	exp_month?: number | null;
	exp_year?: number | null;
	fingerprint?: string | null;
	funding?: string | null;
	iin?: string | null;
	issuer?: string | null;
	last4?: string | null;
	networks?: D.Out_payment_method_card_present_networks | null;
	offline?: D.Out_payment_method_details_card_present_offline | null;
	preferred_locales?: Array<string | null> | null;
	read_method?:
		| (
				| 'contact_emv'
				| 'contactless_emv'
				| 'contactless_magstripe_mode'
				| 'magnetic_stripe_fallback'
				| 'magnetic_stripe_track2'
				| (string & {})
		  )
		| null;
	wallet?: D.Out_payment_flows_private_payment_methods_card_present_common_wallet | null;
} & Record<string, unknown>;
export type Out_payment_method_card_present_networks = {
	available?: Array<string | null> | null;
	preferred?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_card_wallet = {
	amex_express_checkout?: D.Out_payment_method_card_wallet_amex_express_checkout | null;
	apple_pay?: D.Out_payment_method_card_wallet_apple_pay | null;
	dynamic_last4?: string | null;
	google_pay?: D.Out_payment_method_card_wallet_google_pay | null;
	link?: D.Out_payment_method_card_wallet_link | null;
	masterpass?: D.Out_payment_method_card_wallet_masterpass | null;
	samsung_pay?: D.Out_payment_method_card_wallet_samsung_pay | null;
	type?:
		| 'amex_express_checkout'
		| 'apple_pay'
		| 'google_pay'
		| 'link'
		| 'masterpass'
		| 'samsung_pay'
		| 'visa_checkout'
		| (string & {})
		| null;
	visa_checkout?: D.Out_payment_method_card_wallet_visa_checkout | null;
} & Record<string, unknown>;
export type Out_payment_method_card_wallet_amex_express_checkout = Record<
	string,
	unknown
>;
export type Out_payment_method_card_wallet_apple_pay = Record<string, unknown>;
export type Out_payment_method_card_wallet_google_pay = Record<string, unknown>;
export type Out_payment_method_card_wallet_link = Record<string, unknown>;
export type Out_payment_method_card_wallet_masterpass = {
	billing_address?: D.Out_address | null;
	email?: string | null;
	name?: string | null;
	shipping_address?: D.Out_address | null;
} & Record<string, unknown>;
export type Out_payment_method_card_wallet_samsung_pay = Record<
	string,
	unknown
>;
export type Out_payment_method_card_wallet_visa_checkout = {
	billing_address?: D.Out_address | null;
	email?: string | null;
	name?: string | null;
	shipping_address?: D.Out_address | null;
} & Record<string, unknown>;
export type Out_payment_method_cashapp = {
	buyer_id?: string | null;
	cashtag?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_config_biz_payment_method_configuration_details =
	{
		id?: string | null;
		parent?: string | null;
	} & Record<string, unknown>;
export type Out_payment_method_config_resource_display_preference = {
	overridable?: boolean | null;
	preference?: 'none' | 'off' | 'on' | (string & {}) | null;
	value?: 'off' | 'on' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_config_resource_payment_method_properties = {
	available?: boolean | null;
	display_preference?: D.Out_payment_method_config_resource_display_preference | null;
} & Record<string, unknown>;
export type Out_payment_method_configuration = {
	acss_debit?: D.Out_payment_method_config_resource_payment_method_properties | null;
	active?: boolean | null;
	affirm?: D.Out_payment_method_config_resource_payment_method_properties | null;
	afterpay_clearpay?: D.Out_payment_method_config_resource_payment_method_properties | null;
	alipay?: D.Out_payment_method_config_resource_payment_method_properties | null;
	alma?: D.Out_payment_method_config_resource_payment_method_properties | null;
	amazon_pay?: D.Out_payment_method_config_resource_payment_method_properties | null;
	apple_pay?: D.Out_payment_method_config_resource_payment_method_properties | null;
	application?: string | null;
	au_becs_debit?: D.Out_payment_method_config_resource_payment_method_properties | null;
	bacs_debit?: D.Out_payment_method_config_resource_payment_method_properties | null;
	bancontact?: D.Out_payment_method_config_resource_payment_method_properties | null;
	billie?: D.Out_payment_method_config_resource_payment_method_properties | null;
	bizum?: D.Out_payment_method_config_resource_payment_method_properties | null;
	blik?: D.Out_payment_method_config_resource_payment_method_properties | null;
	boleto?: D.Out_payment_method_config_resource_payment_method_properties | null;
	card?: D.Out_payment_method_config_resource_payment_method_properties | null;
	cartes_bancaires?: D.Out_payment_method_config_resource_payment_method_properties | null;
	cashapp?: D.Out_payment_method_config_resource_payment_method_properties | null;
	crypto?: D.Out_payment_method_config_resource_payment_method_properties | null;
	customer_balance?: D.Out_payment_method_config_resource_payment_method_properties | null;
	eps?: D.Out_payment_method_config_resource_payment_method_properties | null;
	fpx?: D.Out_payment_method_config_resource_payment_method_properties | null;
	giropay?: D.Out_payment_method_config_resource_payment_method_properties | null;
	google_pay?: D.Out_payment_method_config_resource_payment_method_properties | null;
	grabpay?: D.Out_payment_method_config_resource_payment_method_properties | null;
	id?: string | null;
	ideal?: D.Out_payment_method_config_resource_payment_method_properties | null;
	is_default?: boolean | null;
	jcb?: D.Out_payment_method_config_resource_payment_method_properties | null;
	kakao_pay?: D.Out_payment_method_config_resource_payment_method_properties | null;
	klarna?: D.Out_payment_method_config_resource_payment_method_properties | null;
	konbini?: D.Out_payment_method_config_resource_payment_method_properties | null;
	kr_card?: D.Out_payment_method_config_resource_payment_method_properties | null;
	link?: D.Out_payment_method_config_resource_payment_method_properties | null;
	livemode?: boolean | null;
	mb_way?: D.Out_payment_method_config_resource_payment_method_properties | null;
	mobilepay?: D.Out_payment_method_config_resource_payment_method_properties | null;
	multibanco?: D.Out_payment_method_config_resource_payment_method_properties | null;
	name?: string | null;
	naver_pay?: D.Out_payment_method_config_resource_payment_method_properties | null;
	nz_bank_account?: D.Out_payment_method_config_resource_payment_method_properties | null;
	object?: 'payment_method_configuration' | (string & {}) | null;
	oxxo?: D.Out_payment_method_config_resource_payment_method_properties | null;
	p24?: D.Out_payment_method_config_resource_payment_method_properties | null;
	parent?: string | null;
	pay_by_bank?: D.Out_payment_method_config_resource_payment_method_properties | null;
	payco?: D.Out_payment_method_config_resource_payment_method_properties | null;
	paynow?: D.Out_payment_method_config_resource_payment_method_properties | null;
	paypal?: D.Out_payment_method_config_resource_payment_method_properties | null;
	paypay?: D.Out_payment_method_config_resource_payment_method_properties | null;
	payto?: D.Out_payment_method_config_resource_payment_method_properties | null;
	pix?: D.Out_payment_method_config_resource_payment_method_properties | null;
	promptpay?: D.Out_payment_method_config_resource_payment_method_properties | null;
	revolut_pay?: D.Out_payment_method_config_resource_payment_method_properties | null;
	samsung_pay?: D.Out_payment_method_config_resource_payment_method_properties | null;
	satispay?: D.Out_payment_method_config_resource_payment_method_properties | null;
	scalapay?: D.Out_payment_method_config_resource_payment_method_properties | null;
	sepa_debit?: D.Out_payment_method_config_resource_payment_method_properties | null;
	sequra?: D.Out_payment_method_config_resource_payment_method_properties | null;
	sofort?: D.Out_payment_method_config_resource_payment_method_properties | null;
	sunbit?: D.Out_payment_method_config_resource_payment_method_properties | null;
	swish?: D.Out_payment_method_config_resource_payment_method_properties | null;
	twint?: D.Out_payment_method_config_resource_payment_method_properties | null;
	upi?: D.Out_payment_method_config_resource_payment_method_properties | null;
	us_bank_account?: D.Out_payment_method_config_resource_payment_method_properties | null;
	wechat_pay?: D.Out_payment_method_config_resource_payment_method_properties | null;
	zip?: D.Out_payment_method_config_resource_payment_method_properties | null;
} & Record<string, unknown>;
export type Out_payment_method_crypto = Record<string, unknown>;
export type Out_payment_method_custom = {
	display_name?: string | null;
	logo?: D.Out_custom_logo | null;
	type?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_customer_balance = Record<string, unknown>;
export type Out_payment_method_details = {
	ach_credit_transfer?: D.Out_payment_method_details_ach_credit_transfer | null;
	ach_debit?: D.Out_payment_method_details_ach_debit | null;
	acss_debit?: D.Out_payment_method_details_acss_debit | null;
	affirm?: D.Out_payment_method_details_affirm | null;
	afterpay_clearpay?: D.Out_payment_method_details_afterpay_clearpay | null;
	alipay?: D.Out_payment_method_details_alipay | null;
	alma?: D.Out_payment_method_details_alma | null;
	amazon_pay?: D.Out_payment_method_details_amazon_pay | null;
	au_becs_debit?: D.Out_payment_method_details_au_becs_debit | null;
	bacs_debit?: D.Out_payment_method_details_bacs_debit | null;
	bancontact?: D.Out_payment_method_details_bancontact | null;
	billie?: D.Out_payment_method_details_billie | null;
	bizum?: D.Out_payment_method_details_bizum | null;
	blik?: D.Out_payment_method_details_blik | null;
	boleto?: D.Out_payment_method_details_boleto | null;
	card?: D.Out_payment_method_details_card | null;
	card_present?: D.Out_payment_method_details_card_present | null;
	cashapp?: D.Out_payment_method_details_cashapp | null;
	crypto?: D.Out_payment_method_details_crypto | null;
	customer_balance?: D.Out_payment_method_details_customer_balance | null;
	eps?: D.Out_payment_method_details_eps | null;
	fpx?: D.Out_payment_method_details_fpx | null;
	giropay?: D.Out_payment_method_details_giropay | null;
	grabpay?: D.Out_payment_method_details_grabpay | null;
	ideal?: D.Out_payment_method_details_ideal | null;
	interac_present?: D.Out_payment_method_details_interac_present | null;
	kakao_pay?: D.Out_payment_method_details_kakao_pay | null;
	klarna?: D.Out_payment_method_details_klarna | null;
	konbini?: D.Out_payment_method_details_konbini | null;
	kr_card?: D.Out_payment_method_details_kr_card | null;
	link?: D.Out_payment_method_details_link | null;
	mb_way?: D.Out_payment_method_details_mb_way | null;
	mobilepay?: D.Out_payment_method_details_mobilepay | null;
	multibanco?: D.Out_payment_method_details_multibanco | null;
	naver_pay?: D.Out_payment_method_details_naver_pay | null;
	nz_bank_account?: D.Out_payment_method_details_nz_bank_account | null;
	oxxo?: D.Out_payment_method_details_oxxo | null;
	p24?: D.Out_payment_method_details_p24 | null;
	pay_by_bank?: D.Out_payment_method_details_pay_by_bank | null;
	payco?: D.Out_payment_method_details_payco | null;
	paynow?: D.Out_payment_method_details_paynow | null;
	paypal?: D.Out_payment_method_details_paypal | null;
	paypay?: D.Out_payment_method_details_paypay | null;
	payto?: D.Out_payment_method_details_payto | null;
	pix?: D.Out_payment_method_details_pix | null;
	promptpay?: D.Out_payment_method_details_promptpay | null;
	revolut_pay?: D.Out_payment_method_details_revolut_pay | null;
	samsung_pay?: D.Out_payment_method_details_samsung_pay | null;
	satispay?: D.Out_payment_method_details_satispay | null;
	scalapay?: D.Out_payment_method_details_scalapay | null;
	sepa_credit_transfer?: D.Out_payment_method_details_sepa_credit_transfer | null;
	sepa_debit?: D.Out_payment_method_details_sepa_debit | null;
	sequra?: D.Out_payment_method_details_sequra | null;
	sofort?: D.Out_payment_method_details_sofort | null;
	stripe_account?: D.Out_payment_method_details_stripe_account | null;
	sunbit?: D.Out_payment_method_details_sunbit | null;
	swish?: D.Out_payment_method_details_swish | null;
	twint?: D.Out_payment_method_details_twint | null;
	type?: string | null;
	upi?: D.Out_payment_method_details_upi | null;
	us_bank_account?: D.Out_payment_method_details_us_bank_account | null;
	wechat?: D.Out_payment_method_details_wechat | null;
	wechat_pay?: D.Out_payment_method_details_wechat_pay | null;
	zip?: D.Out_payment_method_details_zip | null;
} & Record<string, unknown>;
export type Out_payment_method_details_ach_credit_transfer = {
	account_number?: string | null;
	bank_name?: string | null;
	routing_number?: string | null;
	swift_code?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_ach_debit = {
	account_holder_type?: ('company' | 'individual' | (string & {})) | null;
	bank_name?: string | null;
	country?: string | null;
	fingerprint?: string | null;
	last4?: string | null;
	routing_number?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_acss_debit = {
	bank_name?: string | null;
	expected_debit_date?: string | null;
	fingerprint?: string | null;
	institution_number?: string | null;
	last4?: string | null;
	mandate?: string | null;
	transit_number?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_affirm = {
	location?: string | null;
	reader?: string | null;
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_afterpay_clearpay = {
	order_id?: string | null;
	reference?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_alipay = {
	buyer_id?: string | null;
	fingerprint?: string | null;
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_alma = {
	installments?: D.Out_payment_flows_private_payment_methods_alma_details_resource_installments | null;
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_amazon_pay = {
	funding?: D.Out_amazon_pay_underlying_payment_method_funding_details | null;
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_au_becs_debit = {
	bsb_number?: string | null;
	expected_debit_date?: string | null;
	fingerprint?: string | null;
	last4?: string | null;
	mandate?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_bacs_debit = {
	expected_debit_date?: string | null;
	fingerprint?: string | null;
	last4?: string | null;
	mandate?: string | null;
	sort_code?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_bancontact = {
	bank_code?: string | null;
	bank_name?: string | null;
	bic?: string | null;
	generated_sepa_debit?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	generated_sepa_debit_mandate?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	iban_last4?: string | null;
	preferred_language?: ('de' | 'en' | 'fr' | 'nl' | (string & {})) | null;
	verified_name?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_billie = {
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_bizum = {
	buyer_id?: string | null;
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_blik = {
	buyer_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_boleto = {
	tax_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_card = {
	amount_authorized?: number | null;
	authorization_code?: string | null;
	brand?: string | null;
	capture_before?: number | null;
	checks?: D.Out_payment_method_details_card_checks | null;
	country?: string | null;
	description?: string | null;
	electronic_commerce_indicator?: string | null;
	exp_month?: number | null;
	exp_year?: number | null;
	extended_authorization?: D.Out_payment_flows_private_payment_methods_card_details_api_resource_enterprise_features_extended_authorization_extended_authorization | null;
	fingerprint?: string | null;
	funding?: string | null;
	iin?: string | null;
	incremental_authorization?: D.Out_payment_flows_private_payment_methods_card_details_api_resource_enterprise_features_incremental_authorization_incremental_authorization | null;
	installments?: D.Out_payment_method_details_card_installments | null;
	issuer?: string | null;
	last4?: string | null;
	mandate?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	moto?: boolean | null;
	multicapture?: D.Out_payment_flows_private_payment_methods_card_details_api_resource_multicapture | null;
	network?: string | null;
	network_token?: D.Out_payment_method_details_card_network_token | null;
	network_transaction_id?: string | null;
	overcapture?: D.Out_payment_flows_private_payment_methods_card_details_api_resource_enterprise_features_overcapture_overcapture | null;
	regulated_status?: ('regulated' | 'unregulated' | (string & {})) | null;
	setup_credential_usage?:
		| 'installment'
		| 'recurring'
		| 'unscheduled'
		| (string & {})
		| null;
	stored_credential_usage?:
		| 'installment'
		| 'recurring'
		| 'unscheduled'
		| (string & {})
		| null;
	three_d_secure?: D.Out_three_d_secure_details_charge | null;
	transaction_link_id?: string | null;
	wallet?: D.Out_payment_method_details_card_wallet | null;
} & Record<string, unknown>;
export type Out_payment_method_details_card_checks = {
	address_line1_check?: string | null;
	address_postal_code_check?: string | null;
	cvc_check?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_card_installments = {
	plan?: D.Out_payment_method_details_card_installments_plan | null;
} & Record<string, unknown>;
export type Out_payment_method_details_card_installments_plan = {
	count?: number | null;
	interval?: ('month' | (string & {})) | null;
	type?: 'bonus' | 'fixed_count' | 'revolving' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_details_card_network_token = {
	used?: boolean | null;
} & Record<string, unknown>;
export type Out_payment_method_details_card_present = {
	amount_authorized?: number | null;
	brand?: string | null;
	brand_product?: string | null;
	capture_before?: number | null;
	cardholder_name?: string | null;
	country?: string | null;
	description?: string | null;
	emv_auth_data?: string | null;
	exp_month?: number | null;
	exp_year?: number | null;
	fingerprint?: string | null;
	funding?: string | null;
	generated_card?: string | null;
	iin?: string | null;
	incremental_authorization_supported?: boolean | null;
	issuer?: string | null;
	last4?: string | null;
	location?: string | null;
	network?: string | null;
	network_transaction_id?: string | null;
	offline?: D.Out_payment_method_details_card_present_offline | null;
	overcapture_supported?: boolean | null;
	preferred_locales?: Array<string | null> | null;
	read_method?:
		| (
				| 'contact_emv'
				| 'contactless_emv'
				| 'contactless_magstripe_mode'
				| 'magnetic_stripe_fallback'
				| 'magnetic_stripe_track2'
				| (string & {})
		  )
		| null;
	reader?: string | null;
	receipt?: D.Out_payment_method_details_card_present_receipt | null;
	wallet?: D.Out_payment_flows_private_payment_methods_card_present_common_wallet | null;
} & Record<string, unknown>;
export type Out_payment_method_details_card_present_offline = {
	stored_at?: number | null;
	type?: ('deferred' | (string & {})) | null;
} & Record<string, unknown>;
export type Out_payment_method_details_card_present_receipt = {
	account_type?:
		| 'checking'
		| 'credit'
		| 'prepaid'
		| 'unknown'
		| (string & {})
		| null;
	application_cryptogram?: string | null;
	application_preferred_name?: string | null;
	authorization_code?: string | null;
	authorization_response_code?: string | null;
	cardholder_verification_method?: string | null;
	dedicated_file_name?: string | null;
	terminal_verification_results?: string | null;
	transaction_status_information?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_card_wallet = {
	amex_express_checkout?: D.Out_payment_method_details_card_wallet_amex_express_checkout | null;
	apple_pay?: D.Out_payment_method_details_card_wallet_apple_pay | null;
	dynamic_last4?: string | null;
	google_pay?: D.Out_payment_method_details_card_wallet_google_pay | null;
	link?: D.Out_payment_method_details_card_wallet_link | null;
	masterpass?: D.Out_payment_method_details_card_wallet_masterpass | null;
	samsung_pay?: D.Out_payment_method_details_card_wallet_samsung_pay | null;
	type?:
		| 'amex_express_checkout'
		| 'apple_pay'
		| 'google_pay'
		| 'link'
		| 'masterpass'
		| 'samsung_pay'
		| 'visa_checkout'
		| (string & {})
		| null;
	visa_checkout?: D.Out_payment_method_details_card_wallet_visa_checkout | null;
} & Record<string, unknown>;
export type Out_payment_method_details_card_wallet_amex_express_checkout =
	Record<string, unknown>;
export type Out_payment_method_details_card_wallet_apple_pay = Record<
	string,
	unknown
>;
export type Out_payment_method_details_card_wallet_google_pay = Record<
	string,
	unknown
>;
export type Out_payment_method_details_card_wallet_link = {
	funding_source_group?: string | null;
	funding_sources?: Array<D.Out_payment_method_details_link_funding_source | null> | null;
} & Record<string, unknown>;
export type Out_payment_method_details_card_wallet_masterpass = {
	billing_address?: D.Out_address | null;
	email?: string | null;
	name?: string | null;
	shipping_address?: D.Out_address | null;
} & Record<string, unknown>;
export type Out_payment_method_details_card_wallet_samsung_pay = Record<
	string,
	unknown
>;
export type Out_payment_method_details_card_wallet_visa_checkout = {
	billing_address?: D.Out_address | null;
	email?: string | null;
	name?: string | null;
	shipping_address?: D.Out_address | null;
} & Record<string, unknown>;
export type Out_payment_method_details_cashapp = {
	buyer_id?: string | null;
	cashtag?: string | null;
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_crypto = {
	buyer_address?: string | null;
	network?:
		| 'base'
		| 'ethereum'
		| 'polygon'
		| 'solana'
		| 'sui'
		| 'tempo'
		| 'tron'
		| (string & {})
		| null;
	token_currency?:
		| 'ousd'
		| 'phantom_cash'
		| 'usdc'
		| 'usdg'
		| 'usdp'
		| 'usdsui'
		| 'usdt'
		| (string & {})
		| null;
	transaction_hash?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_customer_balance = Record<
	string,
	unknown
>;
export type Out_payment_method_details_eps = {
	bank?:
		| (
				| 'arzte_und_apotheker_bank'
				| 'austrian_anadi_bank_ag'
				| 'bank_austria'
				| 'bankhaus_carl_spangler'
				| 'bankhaus_schelhammer_und_schattera_ag'
				| 'bawag_psk_ag'
				| 'bks_bank_ag'
				| 'brull_kallmus_bank_ag'
				| 'btv_vier_lander_bank'
				| 'capital_bank_grawe_gruppe_ag'
				| 'deutsche_bank_ag'
				| 'dolomitenbank'
				| 'easybank_ag'
				| 'erste_bank_und_sparkassen'
				| 'hypo_alpeadriabank_international_ag'
				| 'hypo_bank_burgenland_aktiengesellschaft'
				| 'hypo_noe_lb_fur_niederosterreich_u_wien'
				| 'hypo_oberosterreich_salzburg_steiermark'
				| 'hypo_tirol_bank_ag'
				| 'hypo_vorarlberg_bank_ag'
				| 'marchfelder_bank'
				| 'oberbank_ag'
				| 'raiffeisen_bankengruppe_osterreich'
				| 'schoellerbank_ag'
				| 'sparda_bank_wien'
				| 'volksbank_gruppe'
				| 'volkskreditbank_ag'
				| 'vr_bank_braunau'
				| (string & {})
		  )
		| null;
	verified_name?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_fpx = {
	account_holder_type?: ('company' | 'individual' | (string & {})) | null;
	bank?:
		| 'affin_bank'
		| 'agrobank'
		| 'alliance_bank'
		| 'ambank'
		| 'bank_islam'
		| 'bank_muamalat'
		| 'bank_of_china'
		| 'bank_rakyat'
		| 'bnp_paribas'
		| 'bsn'
		| 'cimb'
		| 'citibank'
		| 'deutsche_bank'
		| 'hong_leong_bank'
		| 'hsbc'
		| 'kfh'
		| 'maybank2e'
		| 'maybank2u'
		| 'mbsb_bank'
		| 'ocbc'
		| 'pb_enterprise'
		| 'public_bank'
		| 'rhb'
		| 'standard_chartered'
		| 'uob'
		| (string & {})
		| null;
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_giropay = {
	bank_code?: string | null;
	bank_name?: string | null;
	bic?: string | null;
	verified_name?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_grabpay = {
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_ideal = {
	bank?:
		| (
				| 'abn_amro'
				| 'adyen'
				| 'asn_bank'
				| 'bunq'
				| 'buut'
				| 'finom'
				| 'handelsbanken'
				| 'ing'
				| 'knab'
				| 'mollie'
				| 'moneyou'
				| 'n26'
				| 'nn'
				| 'rabobank'
				| 'regiobank'
				| 'revolut'
				| 'sns_bank'
				| 'triodos_bank'
				| 'van_lanschot'
				| 'yoursafe'
				| (string & {})
		  )
		| null;
	bic?:
		| (
				| 'ABNANL2A'
				| 'ADYBNL2A'
				| 'ASNBNL21'
				| 'BITSNL2A'
				| 'BUNQNL2A'
				| 'BUUTNL2A'
				| 'FNOMNL22'
				| 'FVLBNL22'
				| 'HANDNL2A'
				| 'INGBNL2A'
				| 'KNABNL2H'
				| 'MLLENL2A'
				| 'MOYONL21'
				| 'NNBANL2G'
				| 'NTSBDEB1'
				| 'RABONL2U'
				| 'RBRBNL21'
				| 'REVOIE23'
				| 'REVOLT21'
				| 'SNSBNL2A'
				| 'TRIONL2U'
				| (string & {})
		  )
		| null;
	generated_sepa_debit?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	generated_sepa_debit_mandate?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	iban_last4?: string | null;
	transaction_id?: string | null;
	verified_name?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_interac_present = {
	brand?: string | null;
	cardholder_name?: string | null;
	country?: string | null;
	description?: string | null;
	emv_auth_data?: string | null;
	exp_month?: number | null;
	exp_year?: number | null;
	fingerprint?: string | null;
	funding?: string | null;
	generated_card?: string | null;
	iin?: string | null;
	issuer?: string | null;
	last4?: string | null;
	location?: string | null;
	network?: string | null;
	network_transaction_id?: string | null;
	preferred_locales?: Array<string | null> | null;
	read_method?:
		| (
				| 'contact_emv'
				| 'contactless_emv'
				| 'contactless_magstripe_mode'
				| 'magnetic_stripe_fallback'
				| 'magnetic_stripe_track2'
				| (string & {})
		  )
		| null;
	reader?: string | null;
	receipt?: D.Out_payment_method_details_interac_present_receipt | null;
} & Record<string, unknown>;
export type Out_payment_method_details_interac_present_receipt = {
	account_type?: 'checking' | 'savings' | 'unknown' | (string & {}) | null;
	application_cryptogram?: string | null;
	application_preferred_name?: string | null;
	authorization_code?: string | null;
	authorization_response_code?: string | null;
	cardholder_verification_method?: string | null;
	dedicated_file_name?: string | null;
	terminal_verification_results?: string | null;
	transaction_status_information?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_kakao_pay = {
	buyer_id?: string | null;
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_klarna = {
	location?: string | null;
	payer_details?: D.Out_klarna_payer_details | null;
	payment_method_category?: string | null;
	preferred_locale?: string | null;
	reader?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_konbini = {
	store?: D.Out_payment_flows_private_payment_methods_konbini_details_resource_store | null;
} & Record<string, unknown>;
export type Out_payment_method_details_kr_card = {
	brand?:
		| (
				| 'bc'
				| 'citi'
				| 'hana'
				| 'hyundai'
				| 'jeju'
				| 'jeonbuk'
				| 'kakaobank'
				| 'kbank'
				| 'kdbbank'
				| 'kookmin'
				| 'kwangju'
				| 'lotte'
				| 'mg'
				| 'nh'
				| 'post'
				| 'samsung'
				| 'savingsbank'
				| 'shinhan'
				| 'shinhyup'
				| 'suhyup'
				| 'tossbank'
				| 'woori'
				| (string & {})
		  )
		| null;
	buyer_id?: string | null;
	last4?: string | null;
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_link = {
	country?: string | null;
	funding_source_group?: string | null;
	funding_sources?: Array<D.Out_payment_method_details_link_funding_source | null> | null;
} & Record<string, unknown>;
export type Out_payment_method_details_link_funding_source = {
	card?: D.Out_payment_method_details_link_funding_source_card | null;
	type?: 'card' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_details_link_funding_source_card = {
	amount_authorized?: number | null;
	authorization_code?: string | null;
	brand?: string | null;
	checks?: D.Out_payment_method_details_card_checks | null;
	country?: string | null;
	description?: string | null;
	electronic_commerce_indicator?: string | null;
	exp_month?: number | null;
	exp_year?: number | null;
	fingerprint?: string | null;
	funding?: string | null;
	iin?: string | null;
	issuer?: string | null;
	last4?: string | null;
	network?: string | null;
	network_token?: D.Out_payment_method_details_card_network_token | null;
	network_transaction_id?: string | null;
	regulated_status?: ('regulated' | 'unregulated' | (string & {})) | null;
	three_d_secure?: D.Out_three_d_secure_details_charge | null;
	transaction_link_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_mb_way = Record<string, unknown>;
export type Out_payment_method_details_mobilepay = {
	card?: D.Out_internal_card | null;
} & Record<string, unknown>;
export type Out_payment_method_details_multibanco = {
	entity?: string | null;
	reference?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_naver_pay = {
	buyer_id?: string | null;
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_nz_bank_account = {
	account_holder_name?: string | null;
	bank_code?: string | null;
	bank_name?: string | null;
	branch_code?: string | null;
	expected_debit_date?: string | null;
	last4?: string | null;
	suffix?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_oxxo = {
	number?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_p24 = {
	bank?:
		| (
				| 'alior_bank'
				| 'bank_millennium'
				| 'bank_nowy_bfg_sa'
				| 'bank_pekao_sa'
				| 'banki_spbdzielcze'
				| 'blik'
				| 'bnp_paribas'
				| 'boz'
				| 'citi_handlowy'
				| 'credit_agricole'
				| 'envelobank'
				| 'etransfer_pocztowy24'
				| 'getin_bank'
				| 'ideabank'
				| 'ing'
				| 'inteligo'
				| 'mbank_mtransfer'
				| 'nest_przelew'
				| 'noble_pay'
				| 'pbac_z_ipko'
				| 'plus_bank'
				| 'santander_przelew24'
				| 'tmobile_usbugi_bankowe'
				| 'toyota_bank'
				| 'velobank'
				| 'volkswagen_bank'
				| (string & {})
		  )
		| null;
	reference?: string | null;
	verified_name?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_passthrough_card = {
	brand?: string | null;
	country?: string | null;
	exp_month?: number | null;
	exp_year?: number | null;
	funding?: string | null;
	last4?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_pay_by_bank = Record<string, unknown>;
export type Out_payment_method_details_payco = {
	buyer_id?: string | null;
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_acss_debit = {
	bank_name?: string | null;
	expected_debit_date?: string | null;
	fingerprint?: string | null;
	institution_number?: string | null;
	last4?: string | null;
	mandate?: string | null;
	transit_number?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_affirm = {
	location?: string | null;
	reader?: string | null;
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_afterpay_clearpay = {
	order_id?: string | null;
	reference?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_alipay = {
	buyer_id?: string | null;
	fingerprint?: string | null;
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_alma = {
	installments?: D.Out_payments_primitives_payment_records_resource_payment_method_alma_details_resource_installments | null;
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_amazon_pay = {
	funding?: D.Out_payments_primitives_payment_records_resource_payment_method_amazon_pay_details_resource_funding | null;
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_au_becs_debit = {
	bsb_number?: string | null;
	expected_debit_date?: string | null;
	fingerprint?: string | null;
	last4?: string | null;
	mandate?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_bacs_debit = {
	expected_debit_date?: string | null;
	fingerprint?: string | null;
	last4?: string | null;
	mandate?: string | null;
	sort_code?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_bancontact = {
	bank_code?: string | null;
	bank_name?: string | null;
	bic?: string | null;
	generated_sepa_debit?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	generated_sepa_debit_mandate?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	iban_last4?: string | null;
	preferred_language?: ('de' | 'en' | 'fr' | 'nl' | (string & {})) | null;
	verified_name?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_billie = {
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_bizum = {
	buyer_id?: string | null;
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_blik = {
	buyer_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_boleto = {
	tax_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_cashapp = {
	buyer_id?: string | null;
	cashtag?: string | null;
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_eps = {
	bank?:
		| (
				| 'arzte_und_apotheker_bank'
				| 'austrian_anadi_bank_ag'
				| 'bank_austria'
				| 'bankhaus_carl_spangler'
				| 'bankhaus_schelhammer_und_schattera_ag'
				| 'bawag_psk_ag'
				| 'bks_bank_ag'
				| 'brull_kallmus_bank_ag'
				| 'btv_vier_lander_bank'
				| 'capital_bank_grawe_gruppe_ag'
				| 'deutsche_bank_ag'
				| 'dolomitenbank'
				| 'easybank_ag'
				| 'erste_bank_und_sparkassen'
				| 'hypo_alpeadriabank_international_ag'
				| 'hypo_bank_burgenland_aktiengesellschaft'
				| 'hypo_noe_lb_fur_niederosterreich_u_wien'
				| 'hypo_oberosterreich_salzburg_steiermark'
				| 'hypo_tirol_bank_ag'
				| 'hypo_vorarlberg_bank_ag'
				| 'marchfelder_bank'
				| 'oberbank_ag'
				| 'raiffeisen_bankengruppe_osterreich'
				| 'schoellerbank_ag'
				| 'sparda_bank_wien'
				| 'volksbank_gruppe'
				| 'volkskreditbank_ag'
				| 'vr_bank_braunau'
				| (string & {})
		  )
		| null;
	verified_name?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_giropay = {
	bank_code?: string | null;
	bank_name?: string | null;
	bic?: string | null;
	verified_name?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_ideal = {
	bank?:
		| (
				| 'abn_amro'
				| 'adyen'
				| 'asn_bank'
				| 'bunq'
				| 'buut'
				| 'finom'
				| 'handelsbanken'
				| 'ing'
				| 'knab'
				| 'mollie'
				| 'moneyou'
				| 'n26'
				| 'nn'
				| 'rabobank'
				| 'regiobank'
				| 'revolut'
				| 'sns_bank'
				| 'triodos_bank'
				| 'van_lanschot'
				| 'yoursafe'
				| (string & {})
		  )
		| null;
	bic?:
		| (
				| 'ABNANL2A'
				| 'ADYBNL2A'
				| 'ASNBNL21'
				| 'BITSNL2A'
				| 'BUNQNL2A'
				| 'BUUTNL2A'
				| 'FNOMNL22'
				| 'FVLBNL22'
				| 'HANDNL2A'
				| 'INGBNL2A'
				| 'KNABNL2H'
				| 'MLLENL2A'
				| 'MOYONL21'
				| 'NNBANL2G'
				| 'NTSBDEB1'
				| 'RABONL2U'
				| 'RBRBNL21'
				| 'REVOIE23'
				| 'REVOLT21'
				| 'SNSBNL2A'
				| 'TRIONL2U'
				| (string & {})
		  )
		| null;
	generated_sepa_debit?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	generated_sepa_debit_mandate?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	iban_last4?: string | null;
	transaction_id?: string | null;
	verified_name?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_kakao_pay = {
	buyer_id?: string | null;
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_klarna = {
	location?: string | null;
	payer_details?: D.Out_payments_primitives_payment_records_resource_payment_method_klarna_details_resource_payer_details | null;
	payment_method_category?: string | null;
	preferred_locale?: string | null;
	reader?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_konbini = {
	store?: D.Out_payments_primitives_payment_records_resource_payment_method_konbini_details_resource_store | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_link = {
	country?: string | null;
	funding_source_group?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_mb_way = Record<
	string,
	unknown
>;
export type Out_payment_method_details_payment_record_mobilepay = {
	card?: D.Out_payments_primitives_payment_records_resource_payment_method_mobilepay_details_resource_card | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_momo = {
	fingerprint?: string | null;
	mandate?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_multibanco = {
	entity?: string | null;
	reference?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_naver_pay = {
	buyer_id?: string | null;
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_nz_bank_account = {
	account_holder_name?: string | null;
	bank_code?: string | null;
	bank_name?: string | null;
	branch_code?: string | null;
	expected_debit_date?: string | null;
	last4?: string | null;
	suffix?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_oxxo = {
	number?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_p24 = {
	bank?:
		| (
				| 'alior_bank'
				| 'bank_millennium'
				| 'bank_nowy_bfg_sa'
				| 'bank_pekao_sa'
				| 'banki_spbdzielcze'
				| 'blik'
				| 'bnp_paribas'
				| 'boz'
				| 'citi_handlowy'
				| 'credit_agricole'
				| 'envelobank'
				| 'etransfer_pocztowy24'
				| 'getin_bank'
				| 'ideabank'
				| 'ing'
				| 'inteligo'
				| 'mbank_mtransfer'
				| 'nest_przelew'
				| 'noble_pay'
				| 'pbac_z_ipko'
				| 'plus_bank'
				| 'santander_przelew24'
				| 'tmobile_usbugi_bankowe'
				| 'toyota_bank'
				| 'velobank'
				| 'volkswagen_bank'
				| (string & {})
		  )
		| null;
	reference?: string | null;
	verified_name?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_pay_by_bank = Record<
	string,
	unknown
>;
export type Out_payment_method_details_payment_record_payco = {
	buyer_id?: string | null;
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_paynow = {
	location?: string | null;
	reader?: string | null;
	reference?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_paypay = {
	fingerprint?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_payto = {
	bsb_number?: string | null;
	last4?: string | null;
	mandate?: string | null;
	pay_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_pix = {
	bank_transaction_id?: string | null;
	mandate?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_promptpay = {
	reference?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_revolut_pay = {
	funding?: D.Out_payments_primitives_payment_records_resource_payment_method_revolut_pay_details_resource_funding | null;
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_samsung_pay = {
	buyer_id?: string | null;
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_satispay = {
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_scalapay = {
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_sepa_debit = {
	bank_code?: string | null;
	branch_code?: string | null;
	country?: string | null;
	expected_debit_date?: string | null;
	fingerprint?: string | null;
	last4?: string | null;
	mandate?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_sequra = {
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_sofort = {
	bank_code?: string | null;
	bank_name?: string | null;
	bic?: string | null;
	country?: string | null;
	generated_sepa_debit?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	generated_sepa_debit_mandate?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	iban_last4?: string | null;
	preferred_language?:
		| ('de' | 'en' | 'es' | 'fr' | 'it' | 'nl' | 'pl' | (string & {}))
		| null;
	verified_name?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_sunbit = {
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_swish = {
	fingerprint?: string | null;
	payment_reference?: string | null;
	verified_phone_last4?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_twint = {
	mandate?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_upi = {
	vpa?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_us_bank_account = {
	account_holder_type?: ('company' | 'individual' | (string & {})) | null;
	account_type?: ('checking' | 'savings' | (string & {})) | null;
	bank_name?: string | null;
	expected_debit_date?: string | null;
	fingerprint?: string | null;
	last4?: string | null;
	mandate?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	payment_reference?: string | null;
	routing_number?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_wechat_pay = {
	fingerprint?: string | null;
	location?: string | null;
	reader?: string | null;
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payment_record_zip = Record<
	string,
	unknown
>;
export type Out_payment_method_details_paynow = {
	location?: string | null;
	reader?: string | null;
	reference?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_paypal = {
	country?: string | null;
	payer_email?: string | null;
	payer_id?: string | null;
	payer_name?: string | null;
	seller_protection?: D.Out_paypal_seller_protection | null;
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_paypay = {
	fingerprint?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_payto = {
	bsb_number?: string | null;
	last4?: string | null;
	mandate?: string | null;
	pay_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_pix = {
	bank_transaction_id?: string | null;
	fingerprint?: string | null;
	mandate?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_promptpay = {
	reference?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_revolut_pay = {
	funding?: D.Out_revolut_pay_underlying_payment_method_funding_details | null;
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_samsung_pay = {
	buyer_id?: string | null;
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_satispay = {
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_scalapay = {
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_sepa_credit_transfer = {
	bank_name?: string | null;
	bic?: string | null;
	iban?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_sepa_debit = {
	bank_code?: string | null;
	branch_code?: string | null;
	country?: string | null;
	expected_debit_date?: string | null;
	fingerprint?: string | null;
	last4?: string | null;
	mandate?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_sequra = {
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_sofort = {
	bank_code?: string | null;
	bank_name?: string | null;
	bic?: string | null;
	country?: string | null;
	generated_sepa_debit?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	generated_sepa_debit_mandate?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	iban_last4?: string | null;
	preferred_language?:
		| ('de' | 'en' | 'es' | 'fr' | 'it' | 'nl' | 'pl' | (string & {}))
		| null;
	verified_name?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_stripe_account = Record<string, unknown>;
export type Out_payment_method_details_sunbit = {
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_swish = {
	fingerprint?: string | null;
	payment_reference?: string | null;
	verified_phone_last4?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_twint = {
	mandate?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_upi = {
	vpa?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_us_bank_account = {
	account_holder_type?: ('company' | 'individual' | (string & {})) | null;
	account_type?: ('checking' | 'savings' | (string & {})) | null;
	bank_name?: string | null;
	expected_debit_date?: string | null;
	fingerprint?: string | null;
	last4?: string | null;
	mandate?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	payment_reference?: string | null;
	routing_number?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_wechat = Record<string, unknown>;
export type Out_payment_method_details_wechat_pay = {
	fingerprint?: string | null;
	location?: string | null;
	reader?: string | null;
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_details_zip = Record<string, unknown>;
export type Out_payment_method_domain = {
	amazon_pay?: D.Out_payment_method_domain_resource_payment_method_status | null;
	apple_pay?: D.Out_payment_method_domain_resource_payment_method_status | null;
	created?: number | null;
	domain_name?: string | null;
	enabled?: boolean | null;
	google_pay?: D.Out_payment_method_domain_resource_payment_method_status | null;
	id?: string | null;
	klarna?: D.Out_payment_method_domain_resource_payment_method_status | null;
	link?: D.Out_payment_method_domain_resource_payment_method_status | null;
	livemode?: boolean | null;
	object?: 'payment_method_domain' | (string & {}) | null;
	paypal?: D.Out_payment_method_domain_resource_payment_method_status | null;
} & Record<string, unknown>;
export type Out_payment_method_domain_resource_payment_method_status = {
	status?: 'active' | 'inactive' | (string & {}) | null;
	status_details?: D.Out_payment_method_domain_resource_payment_method_status_details | null;
} & Record<string, unknown>;
export type Out_payment_method_domain_resource_payment_method_status_details = {
	error_message?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_eps = {
	bank?:
		| (
				| 'arzte_und_apotheker_bank'
				| 'austrian_anadi_bank_ag'
				| 'bank_austria'
				| 'bankhaus_carl_spangler'
				| 'bankhaus_schelhammer_und_schattera_ag'
				| 'bawag_psk_ag'
				| 'bks_bank_ag'
				| 'brull_kallmus_bank_ag'
				| 'btv_vier_lander_bank'
				| 'capital_bank_grawe_gruppe_ag'
				| 'deutsche_bank_ag'
				| 'dolomitenbank'
				| 'easybank_ag'
				| 'erste_bank_und_sparkassen'
				| 'hypo_alpeadriabank_international_ag'
				| 'hypo_bank_burgenland_aktiengesellschaft'
				| 'hypo_noe_lb_fur_niederosterreich_u_wien'
				| 'hypo_oberosterreich_salzburg_steiermark'
				| 'hypo_tirol_bank_ag'
				| 'hypo_vorarlberg_bank_ag'
				| 'marchfelder_bank'
				| 'oberbank_ag'
				| 'raiffeisen_bankengruppe_osterreich'
				| 'schoellerbank_ag'
				| 'sparda_bank_wien'
				| 'volksbank_gruppe'
				| 'volkskreditbank_ag'
				| 'vr_bank_braunau'
				| (string & {})
		  )
		| null;
} & Record<string, unknown>;
export type Out_payment_method_fpx = {
	account_holder_type?: ('company' | 'individual' | (string & {})) | null;
	bank?:
		| 'affin_bank'
		| 'agrobank'
		| 'alliance_bank'
		| 'ambank'
		| 'bank_islam'
		| 'bank_muamalat'
		| 'bank_of_china'
		| 'bank_rakyat'
		| 'bnp_paribas'
		| 'bsn'
		| 'cimb'
		| 'citibank'
		| 'deutsche_bank'
		| 'hong_leong_bank'
		| 'hsbc'
		| 'kfh'
		| 'maybank2e'
		| 'maybank2u'
		| 'mbsb_bank'
		| 'ocbc'
		| 'pb_enterprise'
		| 'public_bank'
		| 'rhb'
		| 'standard_chartered'
		| 'uob'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_payment_method_giropay = Record<string, unknown>;
export type Out_payment_method_grabpay = Record<string, unknown>;
export type Out_payment_method_ideal = {
	bank?:
		| (
				| 'abn_amro'
				| 'adyen'
				| 'asn_bank'
				| 'bunq'
				| 'buut'
				| 'finom'
				| 'handelsbanken'
				| 'ing'
				| 'knab'
				| 'mollie'
				| 'moneyou'
				| 'n26'
				| 'nn'
				| 'rabobank'
				| 'regiobank'
				| 'revolut'
				| 'sns_bank'
				| 'triodos_bank'
				| 'van_lanschot'
				| 'yoursafe'
				| (string & {})
		  )
		| null;
	bic?:
		| (
				| 'ABNANL2A'
				| 'ADYBNL2A'
				| 'ASNBNL21'
				| 'BITSNL2A'
				| 'BUNQNL2A'
				| 'BUUTNL2A'
				| 'FNOMNL22'
				| 'FVLBNL22'
				| 'HANDNL2A'
				| 'INGBNL2A'
				| 'KNABNL2H'
				| 'MLLENL2A'
				| 'MOYONL21'
				| 'NNBANL2G'
				| 'NTSBDEB1'
				| 'RABONL2U'
				| 'RBRBNL21'
				| 'REVOIE23'
				| 'REVOLT21'
				| 'SNSBNL2A'
				| 'TRIONL2U'
				| (string & {})
		  )
		| null;
} & Record<string, unknown>;
export type Out_payment_method_interac_present = {
	brand?: string | null;
	cardholder_name?: string | null;
	country?: string | null;
	description?: string | null;
	exp_month?: number | null;
	exp_year?: number | null;
	fingerprint?: string | null;
	funding?: string | null;
	iin?: string | null;
	issuer?: string | null;
	last4?: string | null;
	networks?: D.Out_payment_method_card_present_networks | null;
	preferred_locales?: Array<string | null> | null;
	read_method?:
		| (
				| 'contact_emv'
				| 'contactless_emv'
				| 'contactless_magstripe_mode'
				| 'magnetic_stripe_fallback'
				| 'magnetic_stripe_track2'
				| (string & {})
		  )
		| null;
} & Record<string, unknown>;
export type Out_payment_method_kakao_pay = Record<string, unknown>;
export type Out_payment_method_klarna = {
	dob?: D.Out_payment_flows_private_payment_methods_klarna_dob | null;
} & Record<string, unknown>;
export type Out_payment_method_konbini = Record<string, unknown>;
export type Out_payment_method_kr_card = {
	brand?:
		| (
				| 'bc'
				| 'citi'
				| 'hana'
				| 'hyundai'
				| 'jeju'
				| 'jeonbuk'
				| 'kakaobank'
				| 'kbank'
				| 'kdbbank'
				| 'kookmin'
				| 'kwangju'
				| 'lotte'
				| 'mg'
				| 'nh'
				| 'post'
				| 'samsung'
				| 'savingsbank'
				| 'shinhan'
				| 'shinhyup'
				| 'suhyup'
				| 'tossbank'
				| 'woori'
				| (string & {})
		  )
		| null;
	last4?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_link = {
	email?: string | null;
	persistent_token?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_mb_way = Record<string, unknown>;
export type Out_payment_method_mobilepay = Record<string, unknown>;
export type Out_payment_method_multibanco = Record<string, unknown>;
export type Out_payment_method_naver_pay = {
	buyer_id?: string | null;
	funding?: 'card' | 'points' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_nz_bank_account = {
	account_holder_name?: string | null;
	bank_code?: string | null;
	bank_name?: string | null;
	branch_code?: string | null;
	last4?: string | null;
	suffix?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_options_affirm = {
	capture_method?: 'manual' | (string & {}) | null;
	preferred_locale?: string | null;
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_options_afterpay_clearpay = {
	capture_method?: 'manual' | (string & {}) | null;
	reference?: string | null;
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_options_alipay = {
	setup_future_usage?: 'none' | 'off_session' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_options_alma = {
	capture_method?: 'manual' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_options_amazon_pay = {
	capture_method?: 'manual' | (string & {}) | null;
	setup_future_usage?: 'none' | 'off_session' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_options_bancontact = {
	preferred_language?: 'de' | 'en' | 'fr' | 'nl' | (string & {}) | null;
	setup_future_usage?: 'none' | 'off_session' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_options_billie = {
	capture_method?: 'manual' | (string & {}) | null;
	company_details?: D.Out_payment_flows_private_payment_methods_billie_payment_method_options_resource_company_details | null;
	reference?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_options_bizum = Record<string, unknown>;
export type Out_payment_method_options_boleto = {
	expires_after_days?: number | null;
	setup_future_usage?:
		| 'none'
		| 'off_session'
		| 'on_session'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_payment_method_options_card_installments = {
	available_plans?: Array<D.Out_payment_method_details_card_installments_plan | null> | null;
	enabled?: boolean | null;
	plan?: D.Out_payment_method_details_card_installments_plan | null;
} & Record<string, unknown>;
export type Out_payment_method_options_card_mandate_options = {
	amount?: number | null;
	amount_type?: 'fixed' | 'maximum' | (string & {}) | null;
	description?: string | null;
	end_date?: number | null;
	interval?:
		| 'day'
		| 'month'
		| 'sporadic'
		| 'week'
		| 'year'
		| (string & {})
		| null;
	interval_count?: number | null;
	reference?: string | null;
	start_date?: number | null;
	supported_types?: Array<'india' | (string & {}) | null> | null;
} & Record<string, unknown>;
export type Out_payment_method_options_card_present = {
	capture_method?: 'manual' | 'manual_preferred' | (string & {}) | null;
	request_extended_authorization?: boolean | null;
	request_incremental_authorization_support?: boolean | null;
	routing?: D.Out_payment_method_options_card_present_routing | null;
} & Record<string, unknown>;
export type Out_payment_method_options_card_present_routing = {
	requested_priority?: ('domestic' | 'international' | (string & {})) | null;
} & Record<string, unknown>;
export type Out_payment_method_options_cashapp = {
	capture_method?: 'manual' | (string & {}) | null;
	setup_future_usage?:
		| 'none'
		| 'off_session'
		| 'on_session'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_payment_method_options_crypto = {
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_options_customer_balance = {
	bank_transfer?: D.Out_payment_method_options_customer_balance_bank_transfer | null;
	funding_type?: ('bank_transfer' | (string & {})) | null;
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_options_customer_balance_bank_transfer = {
	eu_bank_transfer?: D.Out_payment_method_options_customer_balance_eu_bank_account | null;
	requested_address_types?: Array<
		| 'aba'
		| 'iban'
		| 'sepa'
		| 'sort_code'
		| 'spei'
		| 'swift'
		| 'zengin'
		| (string & {})
		| null
	> | null;
	type?:
		| (
				| 'eu_bank_transfer'
				| 'gb_bank_transfer'
				| 'jp_bank_transfer'
				| 'mx_bank_transfer'
				| 'us_bank_transfer'
				| (string & {})
		  )
		| null;
} & Record<string, unknown>;
export type Out_payment_method_options_customer_balance_eu_bank_account = {
	country?: 'BE' | 'DE' | 'ES' | 'FR' | 'IE' | 'NL' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_options_fpx = {
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_options_giropay = {
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_options_grabpay = {
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_options_ideal = {
	setup_future_usage?: 'none' | 'off_session' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_options_interac_present = Record<
	string,
	unknown
>;
export type Out_payment_method_options_klarna = {
	capture_method?: 'manual' | (string & {}) | null;
	preferred_locale?: string | null;
	setup_future_usage?:
		| 'none'
		| 'off_session'
		| 'on_session'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_payment_method_options_konbini = {
	confirmation_number?: string | null;
	expires_after_days?: number | null;
	expires_at?: number | null;
	product_description?: string | null;
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_options_kr_card = {
	capture_method?: 'manual' | (string & {}) | null;
	setup_future_usage?: 'none' | 'off_session' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_options_mandate_options_pix = {
	amount?: number | null;
	amount_includes_iof?: 'always' | 'never' | (string & {}) | null;
	amount_type?: 'fixed' | 'maximum' | (string & {}) | null;
	currency?: string | null;
	end_date?: string | null;
	payment_schedule?:
		| 'halfyearly'
		| 'monthly'
		| 'quarterly'
		| 'weekly'
		| 'yearly'
		| (string & {})
		| null;
	reference?: string | null;
	start_date?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_options_mandate_options_upi = {
	amount?: number | null;
	amount_type?: ('fixed' | 'maximum' | (string & {})) | null;
	description?: string | null;
	end_date?: number | null;
} & Record<string, unknown>;
export type Out_payment_method_options_mb_way = {
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_options_multibanco = {
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_options_oxxo = {
	expires_after_days?: number | null;
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_options_p24 = {
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_options_pay_by_bank = Record<string, unknown>;
export type Out_payment_method_options_paynow = {
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_options_paypal = {
	capture_method?: 'manual' | (string & {}) | null;
	preferred_locale?: string | null;
	reference?: string | null;
	setup_future_usage?: 'none' | 'off_session' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_options_paypay = Record<string, unknown>;
export type Out_payment_method_options_pix = {
	amount_includes_iof?: 'always' | 'never' | (string & {}) | null;
	expires_after_seconds?: number | null;
	expires_at?: number | null;
	mandate_options?: D.Out_payment_method_options_mandate_options_pix | null;
	setup_future_usage?: 'none' | 'off_session' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_options_promptpay = {
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_options_revolut_pay = {
	capture_method?: 'manual' | (string & {}) | null;
	setup_future_usage?: 'none' | 'off_session' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_options_satispay = {
	capture_method?: 'manual' | (string & {}) | null;
	setup_future_usage?:
		| 'none'
		| 'off_session'
		| 'on_session'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_payment_method_options_scalapay = {
	capture_method?: 'manual' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_options_sequra = {
	capture_method?: 'manual' | (string & {}) | null;
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_options_sofort = {
	preferred_language?:
		| ('de' | 'en' | 'es' | 'fr' | 'it' | 'nl' | 'pl' | (string & {}))
		| null;
	setup_future_usage?: 'none' | 'off_session' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_options_sunbit = {
	capture_method?: 'manual' | (string & {}) | null;
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_options_twint = {
	setup_future_usage?: 'none' | 'off_session' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_options_upi = {
	setup_future_usage?: 'off_session' | 'on_session' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_options_us_bank_account_mandate_options = {
	collection_method?: 'paper' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_options_wechat_pay = {
	app_id?: string | null;
	client?: ('android' | 'ios' | 'web' | (string & {})) | null;
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_options_zip = {
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_method_oxxo = Record<string, unknown>;
export type Out_payment_method_p24 = {
	bank?:
		| (
				| 'alior_bank'
				| 'bank_millennium'
				| 'bank_nowy_bfg_sa'
				| 'bank_pekao_sa'
				| 'banki_spbdzielcze'
				| 'blik'
				| 'bnp_paribas'
				| 'boz'
				| 'citi_handlowy'
				| 'credit_agricole'
				| 'envelobank'
				| 'etransfer_pocztowy24'
				| 'getin_bank'
				| 'ideabank'
				| 'ing'
				| 'inteligo'
				| 'mbank_mtransfer'
				| 'nest_przelew'
				| 'noble_pay'
				| 'pbac_z_ipko'
				| 'plus_bank'
				| 'santander_przelew24'
				| 'tmobile_usbugi_bankowe'
				| 'toyota_bank'
				| 'velobank'
				| 'volkswagen_bank'
				| (string & {})
		  )
		| null;
} & Record<string, unknown>;
export type Out_payment_method_pay_by_bank = Record<string, unknown>;
export type Out_payment_method_payco = Record<string, unknown>;
export type Out_payment_method_paynow = Record<string, unknown>;
export type Out_payment_method_paypal = {
	country?: string | null;
	payer_email?: string | null;
	payer_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_paypay = Record<string, unknown>;
export type Out_payment_method_payto = {
	bsb_number?: string | null;
	last4?: string | null;
	pay_id?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_pix = {
	fingerprint?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_promptpay = Record<string, unknown>;
export type Out_payment_method_revolut_pay = Record<string, unknown>;
export type Out_payment_method_samsung_pay = Record<string, unknown>;
export type Out_payment_method_satispay = Record<string, unknown>;
export type Out_payment_method_scalapay = Record<string, unknown>;
export type Out_payment_method_sepa_debit = {
	bank_code?: string | null;
	branch_code?: string | null;
	country?: string | null;
	fingerprint?: string | null;
	generated_from?: D.Out_sepa_debit_generated_from | null;
	last4?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_sequra = Record<string, unknown>;
export type Out_payment_method_sofort = {
	country?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_sunbit = Record<string, unknown>;
export type Out_payment_method_swish = Record<string, unknown>;
export type Out_payment_method_twint = Record<string, unknown>;
export type Out_payment_method_upi = {
	vpa?: string | null;
} & Record<string, unknown>;
export type Out_payment_method_us_bank_account = {
	account_holder_type?: ('company' | 'individual' | (string & {})) | null;
	account_type?: ('checking' | 'savings' | (string & {})) | null;
	bank_name?: string | null;
	financial_connections_account?: string | null;
	fingerprint?: string | null;
	last4?: string | null;
	networks?: D.Out_us_bank_account_networks | null;
	routing_number?: string | null;
	status_details?: D.Out_payment_method_us_bank_account_status_details | null;
} & Record<string, unknown>;
export type Out_payment_method_us_bank_account_blocked = {
	network_code?:
		| (
				| 'R02'
				| 'R03'
				| 'R04'
				| 'R05'
				| 'R07'
				| 'R08'
				| 'R10'
				| 'R11'
				| 'R16'
				| 'R20'
				| 'R29'
				| 'R31'
				| (string & {})
		  )
		| null;
	reason?:
		| (
				| 'bank_account_closed'
				| 'bank_account_frozen'
				| 'bank_account_invalid_details'
				| 'bank_account_restricted'
				| 'bank_account_unusable'
				| 'debit_not_authorized'
				| 'tokenized_account_number_deactivated'
				| (string & {})
		  )
		| null;
} & Record<string, unknown>;
export type Out_payment_method_us_bank_account_status_details = {
	blocked?: D.Out_payment_method_us_bank_account_blocked | null;
} & Record<string, unknown>;
export type Out_payment_method_wechat_pay = Record<string, unknown>;
export type Out_payment_method_zip = Record<string, unknown>;
export type Out_payment_pages_checkout_session_adaptive_pricing = {
	enabled?: boolean | null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_after_expiration = {
	recovery?: D.Out_payment_pages_checkout_session_after_expiration_recovery | null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_after_expiration_recovery = {
	allow_promotion_codes?: boolean | null;
	enabled?: boolean | null;
	expires_at?: number | null;
	url?: string | null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_automatic_tax = {
	address_collection_precision?: ('full' | 'minimal' | (string & {})) | null;
	enabled?: boolean | null;
	liability?: D.Out_connect_account_reference | null;
	provider?: string | null;
	status?:
		| ('complete' | 'failed' | 'requires_location_inputs' | (string & {}))
		| null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_branding_settings = {
	background_color?: string | null;
	border_style?: 'pill' | 'rectangular' | 'rounded' | (string & {}) | null;
	button_color?: string | null;
	display_name?: string | null;
	font_family?: string | null;
	icon?: D.Out_payment_pages_checkout_session_branding_settings_icon | null;
	logo?: D.Out_payment_pages_checkout_session_branding_settings_logo | null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_branding_settings_icon = {
	file?: string | null;
	type?: 'file' | 'url' | (string & {}) | null;
	url?: string | null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_branding_settings_logo = {
	file?: string | null;
	type?: 'file' | 'url' | (string & {}) | null;
	url?: string | null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_business_name = {
	enabled?: boolean | null;
	optional?: boolean | null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_checkout_address_details = {
	address?: D.Out_address | null;
	name?: string | null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_collected_information = {
	business_name?: string | null;
	individual_name?: string | null;
	shipping_details?: D.Out_payment_pages_checkout_session_checkout_address_details | null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_consent = {
	promotions?: ('opt_in' | 'opt_out' | (string & {})) | null;
	terms_of_service?: ('accepted' | (string & {})) | null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_consent_collection = {
	payment_method_reuse_agreement?: D.Out_payment_pages_checkout_session_payment_method_reuse_agreement | null;
	promotions?: ('auto' | 'none' | (string & {})) | null;
	terms_of_service?: ('none' | 'required' | (string & {})) | null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_currency_conversion = {
	amount_subtotal?: number | null;
	amount_total?: number | null;
	fx_rate?: string | null;
	source_currency?: string | null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_custom_fields = {
	dropdown?: D.Out_payment_pages_checkout_session_custom_fields_dropdown | null;
	key?: string | null;
	label?: D.Out_payment_pages_checkout_session_custom_fields_label | null;
	numeric?: D.Out_payment_pages_checkout_session_custom_fields_numeric | null;
	optional?: boolean | null;
	text?: D.Out_payment_pages_checkout_session_custom_fields_text | null;
	type?: 'dropdown' | 'numeric' | 'text' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_custom_fields_dropdown = {
	default_value?: string | null;
	options?: Array<D.Out_payment_pages_checkout_session_custom_fields_option | null> | null;
	value?: string | null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_custom_fields_label = {
	custom?: string | null;
	type?: 'custom' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_custom_fields_numeric = {
	default_value?: string | null;
	maximum_length?: number | null;
	minimum_length?: number | null;
	value?: string | null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_custom_fields_option = {
	label?: string | null;
	value?: string | null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_custom_fields_text = {
	default_value?: string | null;
	maximum_length?: number | null;
	minimum_length?: number | null;
	value?: string | null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_custom_text = {
	after_submit?: D.Out_payment_pages_checkout_session_custom_text_position | null;
	shipping_address?: D.Out_payment_pages_checkout_session_custom_text_position | null;
	submit?: D.Out_payment_pages_checkout_session_custom_text_position | null;
	terms_of_service_acceptance?: D.Out_payment_pages_checkout_session_custom_text_position | null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_custom_text_position = {
	message?: string | null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_customer_details = {
	address?: D.Out_address | null;
	business_name?: string | null;
	email?: string | null;
	individual_name?: string | null;
	name?: string | null;
	phone?: string | null;
	tax_exempt?: ('exempt' | 'none' | 'reverse' | (string & {})) | null;
	tax_ids?: Array<D.Out_payment_pages_checkout_session_tax_id | null> | null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_discount = {
	coupon?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	promotion_code?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_individual_name = {
	enabled?: boolean | null;
	optional?: boolean | null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_invoice_creation = {
	enabled?: boolean | null;
	invoice_data?: D.Out_payment_pages_checkout_session_invoice_settings | null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_invoice_settings = {
	account_tax_ids?: Array<
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	custom_fields?: Array<D.Out_invoice_setting_custom_field | null> | null;
	description?: string | null;
	footer?: string | null;
	issuer?: D.Out_connect_account_reference | null;
	metadata?: Record<string, string> | null;
	rendering_options?: D.Out_invoice_setting_checkout_rendering_options | null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_managed_payments = {
	enabled?: boolean | null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_name_collection = {
	business?: D.Out_payment_pages_checkout_session_business_name | null;
	individual?: D.Out_payment_pages_checkout_session_individual_name | null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_optional_item = {
	adjustable_quantity?: D.Out_payment_pages_checkout_session_optional_item_adjustable_quantity | null;
	price?: string | null;
	quantity?: number | null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_optional_item_adjustable_quantity =
	{
		enabled?: boolean | null;
		maximum?: number | null;
		minimum?: number | null;
	} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_payment_method_reuse_agreement =
	{
		position?: 'auto' | 'hidden' | (string & {}) | null;
	} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_permissions = {
	update_shipping_details?:
		| ('client_only' | 'server_only' | (string & {}))
		| null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_phone_number_collection = {
	enabled?: boolean | null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_saved_payment_method_options = {
	allow_redisplay_filters?: Array<
		'always' | 'limited' | 'unspecified' | (string & {}) | null
	> | null;
	payment_method_remove?: ('disabled' | 'enabled' | (string & {})) | null;
	payment_method_save?: ('disabled' | 'enabled' | (string & {})) | null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_shipping_address_collection = {
	allowed_countries?: Array<
		| 'AC'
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
		| 'MK'
		| 'ML'
		| 'MM'
		| 'MN'
		| 'MO'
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
		| 'PY'
		| 'QA'
		| 'RE'
		| 'RO'
		| 'RS'
		| 'RU'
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
		| 'TA'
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
		| 'US'
		| 'UY'
		| 'UZ'
		| 'VA'
		| 'VC'
		| 'VE'
		| 'VG'
		| 'VN'
		| 'VU'
		| 'WF'
		| 'WS'
		| 'XK'
		| 'YE'
		| 'YT'
		| 'ZA'
		| 'ZM'
		| 'ZW'
		| 'ZZ'
		| (string & {})
		| null
	> | null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_shipping_cost = {
	amount_subtotal?: number | null;
	amount_tax?: number | null;
	amount_total?: number | null;
	shipping_rate?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	taxes?: Array<D.Out_line_items_tax_amount | null> | null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_shipping_option = {
	shipping_amount?: number | null;
	shipping_rate?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_tax_id = {
	type?:
		| 'ad_nrt'
		| 'ae_trn'
		| 'al_tin'
		| 'am_tin'
		| 'ao_tin'
		| 'ar_cuit'
		| 'au_abn'
		| 'au_acn'
		| 'au_arn'
		| 'au_wpn'
		| 'aw_tin'
		| 'az_tin'
		| 'ba_tin'
		| 'bb_tin'
		| 'bd_bin'
		| 'bf_ifu'
		| 'bg_uic'
		| 'bh_vat'
		| 'bj_ifu'
		| 'bo_tin'
		| 'br_cnpj'
		| 'br_cpf'
		| 'bs_tin'
		| 'bw_vat'
		| 'by_tin'
		| 'ca_bn'
		| 'ca_gst_hst'
		| 'ca_pst_bc'
		| 'ca_pst_mb'
		| 'ca_pst_sk'
		| 'ca_qst'
		| 'cd_nif'
		| 'ch_uid'
		| 'ch_vat'
		| 'ci_vat'
		| 'cl_tin'
		| 'cm_niu'
		| 'cn_tin'
		| 'co_nit'
		| 'cr_tin'
		| 'cv_nif'
		| 'cz_dic'
		| 'de_stn'
		| 'do_rcn'
		| 'ec_ruc'
		| 'eg_tin'
		| 'es_cif'
		| 'et_tin'
		| 'eu_oss_vat'
		| 'eu_vat'
		| 'fo_vat'
		| 'fr_siren'
		| 'fr_siret'
		| 'fr_spi'
		| 'gb_vat'
		| 'ge_vat'
		| 'gh_tin'
		| 'gi_tin'
		| 'gn_nif'
		| 'hk_br'
		| 'hr_oib'
		| 'hu_tin'
		| 'ic_nif'
		| 'id_npwp'
		| 'il_vat'
		| 'in_gst'
		| 'is_kt'
		| 'is_vat'
		| 'it_cf'
		| 'jp_cn'
		| 'jp_rn'
		| 'jp_trn'
		| 'ke_pin'
		| 'kg_tin'
		| 'kh_tin'
		| 'kr_brn'
		| 'kz_bin'
		| 'la_tin'
		| 'li_uid'
		| 'li_vat'
		| 'lk_vat'
		| 'ma_vat'
		| 'md_cf'
		| 'md_vat'
		| 'me_pib'
		| 'mk_vat'
		| 'mr_nif'
		| 'mu_vat'
		| 'mx_rfc'
		| 'my_frp'
		| 'my_itn'
		| 'my_sst'
		| 'mz_nuit'
		| 'ng_tin'
		| 'no_vat'
		| 'no_voec'
		| 'np_pan'
		| 'nz_bn'
		| 'nz_gst'
		| 'om_vat'
		| 'pe_ruc'
		| 'ph_tin'
		| 'pl_nip'
		| 'pt_nif'
		| 'py_ruc'
		| 'ro_tin'
		| 'rs_pib'
		| 'ru_inn'
		| 'ru_kpp'
		| 'sa_vat'
		| 'sg_gst'
		| 'sg_uen'
		| 'si_tin'
		| 'sm_coe'
		| 'sn_ninea'
		| 'sr_fin'
		| 'sv_nit'
		| 'th_vat'
		| 'tj_tin'
		| 'tr_tin'
		| 'tt_bir'
		| 'tt_vat'
		| 'tw_vat'
		| 'tz_vat'
		| 'ua_vat'
		| 'ug_tin'
		| 'unknown'
		| 'us_ein'
		| 'uy_ruc'
		| 'uz_tin'
		| 'uz_vat'
		| 've_rif'
		| 'vn_tin'
		| 'za_vat'
		| 'zm_tin'
		| 'zw_tin'
		| (string & {})
		| null;
	value?: string | null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_tax_id_collection = {
	enabled?: boolean | null;
	required?: 'if_supported' | 'never' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_total_details = {
	amount_discount?: number | null;
	amount_shipping?: number | null;
	amount_tax?: number | null;
	breakdown?: D.Out_payment_pages_checkout_session_total_details_resource_breakdown | null;
} & Record<string, unknown>;
export type Out_payment_pages_checkout_session_total_details_resource_breakdown =
	{
		discounts?: Array<D.Out_line_items_discount_amount | null> | null;
		taxes?: Array<D.Out_line_items_tax_amount | null> | null;
	} & Record<string, unknown>;
export type Out_payment_pages_private_card_payment_method_options_resource_restrictions =
	{
		brands_blocked?: Array<
			| 'american_express'
			| 'discover_global_network'
			| 'mastercard'
			| 'visa'
			| (string & {})
			| null
		> | null;
		funding_types_blocked?: Array<
			'credit' | 'debit' | 'prepaid' | (string & {}) | null
		> | null;
	} & Record<string, unknown>;
export type Out_payment_record = {
	amount?: D.Out_payments_primitives_payment_records_resource_amount | null;
	amount_authorized?: D.Out_payments_primitives_payment_records_resource_amount | null;
	amount_canceled?: D.Out_payments_primitives_payment_records_resource_amount | null;
	amount_failed?: D.Out_payments_primitives_payment_records_resource_amount | null;
	amount_guaranteed?: D.Out_payments_primitives_payment_records_resource_amount | null;
	amount_refunded?: D.Out_payments_primitives_payment_records_resource_amount | null;
	amount_requested?: D.Out_payments_primitives_payment_records_resource_amount | null;
	application?: string | null;
	created?: number | null;
	customer_details?: D.Out_payments_primitives_payment_records_resource_customer_details | null;
	customer_presence?: ('off_session' | 'on_session' | (string & {})) | null;
	description?: string | null;
	id?: string | null;
	latest_payment_attempt_record?: string | null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	object?: 'payment_record' | (string & {}) | null;
	payment_method_details?: D.Out_payments_primitives_payment_records_resource_payment_method_details | null;
	processor_details?: D.Out_payments_primitives_payment_records_resource_processor_details | null;
	reported_by?: 'self' | 'stripe' | (string & {}) | null;
	shipping_details?: D.Out_payments_primitives_payment_records_resource_shipping_details | null;
} & Record<string, unknown>;
export type Out_payment_source =
	| D.Out_account
	| D.Out_bank_account
	| D.Out_card
	| D.Out_source;
export type Out_payments_primitives_payment_records_resource_address = {
	city?: string | null;
	country?: string | null;
	line1?: string | null;
	line2?: string | null;
	postal_code?: string | null;
	state?: string | null;
} & Record<string, unknown>;
export type Out_payments_primitives_payment_records_resource_amount = {
	currency?: string | null;
	value?: number | null;
} & Record<string, unknown>;
export type Out_payments_primitives_payment_records_resource_billing_details = {
	address?: D.Out_payments_primitives_payment_records_resource_address | null;
	email?: string | null;
	name?: string | null;
	phone?: string | null;
} & Record<string, unknown>;
export type Out_payments_primitives_payment_records_resource_customer_details =
	{
		customer?: string | null;
		email?: string | null;
		name?: string | null;
		phone?: string | null;
	} & Record<string, unknown>;
export type Out_payments_primitives_payment_records_resource_payment_method_alma_details_resource_installments =
	{
		count?: number | null;
	} & Record<string, unknown>;
export type Out_payments_primitives_payment_records_resource_payment_method_amazon_pay_details_resource_funding =
	{
		card?: D.Out_payments_primitives_payment_records_resource_payment_method_amazon_pay_details_resource_funding_resource_funding_card | null;
		type?: ('card' | (string & {})) | null;
	} & Record<string, unknown>;
export type Out_payments_primitives_payment_records_resource_payment_method_amazon_pay_details_resource_funding_resource_funding_card =
	{
		brand?: string | null;
		country?: string | null;
		exp_month?: number | null;
		exp_year?: number | null;
		funding?: string | null;
		last4?: string | null;
	} & Record<string, unknown>;
export type Out_payments_primitives_payment_records_resource_payment_method_card_details =
	{
		authorization_code?: string | null;
		brand?:
			| (
					| 'amex'
					| 'cartes_bancaires'
					| 'diners'
					| 'discover'
					| 'eftpos_au'
					| 'interac'
					| 'jcb'
					| 'link'
					| 'mastercard'
					| 'unionpay'
					| 'unknown'
					| 'visa'
					| (string & {})
			  )
			| null;
		capture_before?: number | null;
		checks?: D.Out_payments_primitives_payment_records_resource_payment_method_card_details_resource_checks | null;
		country?: string | null;
		description?: string | null;
		exp_month?: number | null;
		exp_year?: number | null;
		fingerprint?: string | null;
		funding?:
			| ('credit' | 'debit' | 'prepaid' | 'unknown' | (string & {}))
			| null;
		iin?: string | null;
		installments?: D.Out_payments_primitives_payment_records_resource_payment_method_card_details_resource_installments | null;
		issuer?: string | null;
		last4?: string | null;
		moto?: boolean | null;
		network?:
			| (
					| 'amex'
					| 'cartes_bancaires'
					| 'diners'
					| 'discover'
					| 'eftpos_au'
					| 'interac'
					| 'jcb'
					| 'link'
					| 'mastercard'
					| 'unionpay'
					| 'unknown'
					| 'visa'
					| (string & {})
			  )
			| null;
		network_advice_code?: string | null;
		network_decline_code?: string | null;
		network_token?: D.Out_payments_primitives_payment_records_resource_payment_method_card_details_resource_network_token | null;
		network_transaction_id?: string | null;
		stored_credential_usage?:
			| ('installment' | 'recurring' | 'unscheduled' | (string & {}))
			| null;
		three_d_secure?: D.Out_payments_primitives_payment_records_resource_payment_method_card_details_resource_three_d_secure | null;
		wallet?: D.Out_payments_primitives_payment_records_resource_payment_method_card_details_resource_wallet | null;
	} & Record<string, unknown>;
export type Out_payments_primitives_payment_records_resource_payment_method_card_details_resource_checks =
	{
		address_line1_check?:
			| ('fail' | 'pass' | 'unavailable' | 'unchecked' | (string & {}))
			| null;
		address_postal_code_check?:
			| ('fail' | 'pass' | 'unavailable' | 'unchecked' | (string & {}))
			| null;
		cvc_check?:
			| ('fail' | 'pass' | 'unavailable' | 'unchecked' | (string & {}))
			| null;
	} & Record<string, unknown>;
export type Out_payments_primitives_payment_records_resource_payment_method_card_details_resource_installment_plan =
	{
		count?: number | null;
		interval?: ('month' | (string & {})) | null;
		type?: 'bonus' | 'fixed_count' | 'revolving' | (string & {}) | null;
	} & Record<string, unknown>;
export type Out_payments_primitives_payment_records_resource_payment_method_card_details_resource_installments =
	{
		plan?: D.Out_payments_primitives_payment_records_resource_payment_method_card_details_resource_installment_plan | null;
	} & Record<string, unknown>;
export type Out_payments_primitives_payment_records_resource_payment_method_card_details_resource_network_token =
	{
		used?: boolean | null;
	} & Record<string, unknown>;
export type Out_payments_primitives_payment_records_resource_payment_method_card_details_resource_three_d_secure =
	{
		authentication_flow?: ('challenge' | 'frictionless' | (string & {})) | null;
		electronic_commerce_indicator?:
			| ('01' | '02' | '03' | '04' | '05' | '06' | '07' | (string & {}))
			| null;
		exemption_indicator?: ('low_risk' | 'none' | (string & {})) | null;
		exemption_indicator_applied?: boolean | null;
		result?:
			| (
					| 'attempt_acknowledged'
					| 'authenticated'
					| 'data_share_only'
					| 'exempted'
					| 'failed'
					| 'not_supported'
					| 'processing_error'
					| (string & {})
			  )
			| null;
		result_reason?:
			| (
					| 'abandoned'
					| 'bypassed'
					| 'canceled'
					| 'card_not_enrolled'
					| 'network_not_supported'
					| 'protocol_error'
					| 'rejected'
					| (string & {})
			  )
			| null;
		version?:
			| ('1.0.2' | '2.1.0' | '2.2.0' | '2.3.0' | '2.3.1' | (string & {}))
			| null;
	} & Record<string, unknown>;
export type Out_payments_primitives_payment_records_resource_payment_method_card_details_resource_wallet =
	{
		apple_pay?: D.Out_payments_primitives_payment_records_resource_payment_method_card_details_resource_wallet_resource_apple_pay | null;
		dynamic_last4?: string | null;
		google_pay?: D.Out_payments_primitives_payment_records_resource_payment_method_card_details_resource_wallet_resource_google_pay | null;
		link?: D.Out_payments_primitives_payment_records_resource_payment_method_card_details_resource_wallet_resource_link | null;
		type?: string | null;
	} & Record<string, unknown>;
export type Out_payments_primitives_payment_records_resource_payment_method_card_details_resource_wallet_resource_apple_pay =
	{
		type?: string | null;
	} & Record<string, unknown>;
export type Out_payments_primitives_payment_records_resource_payment_method_card_details_resource_wallet_resource_google_pay =
	Record<string, unknown>;
export type Out_payments_primitives_payment_records_resource_payment_method_card_details_resource_wallet_resource_link =
	Record<string, unknown>;
export type Out_payments_primitives_payment_records_resource_payment_method_custom_details =
	{
		display_name?: string | null;
		type?: string | null;
	} & Record<string, unknown>;
export type Out_payments_primitives_payment_records_resource_payment_method_details =
	{
		ach_credit_transfer?: D.Out_payment_method_details_ach_credit_transfer | null;
		ach_debit?: D.Out_payment_method_details_ach_debit | null;
		acss_debit?: D.Out_payment_method_details_payment_record_acss_debit | null;
		affirm?: D.Out_payment_method_details_payment_record_affirm | null;
		afterpay_clearpay?: D.Out_payment_method_details_payment_record_afterpay_clearpay | null;
		alipay?: D.Out_payment_method_details_payment_record_alipay | null;
		alma?: D.Out_payment_method_details_payment_record_alma | null;
		amazon_pay?: D.Out_payment_method_details_payment_record_amazon_pay | null;
		au_becs_debit?: D.Out_payment_method_details_payment_record_au_becs_debit | null;
		bacs_debit?: D.Out_payment_method_details_payment_record_bacs_debit | null;
		bancontact?: D.Out_payment_method_details_payment_record_bancontact | null;
		billie?: D.Out_payment_method_details_payment_record_billie | null;
		billing_details?: D.Out_payments_primitives_payment_records_resource_billing_details | null;
		bizum?: D.Out_payment_method_details_payment_record_bizum | null;
		blik?: D.Out_payment_method_details_payment_record_blik | null;
		boleto?: D.Out_payment_method_details_payment_record_boleto | null;
		card?: D.Out_payments_primitives_payment_records_resource_payment_method_card_details | null;
		card_present?: D.Out_payment_method_details_card_present | null;
		cashapp?: D.Out_payment_method_details_payment_record_cashapp | null;
		crypto?: D.Out_payment_method_details_crypto | null;
		custom?: D.Out_payments_primitives_payment_records_resource_payment_method_custom_details | null;
		customer_balance?: D.Out_payment_method_details_customer_balance | null;
		eps?: D.Out_payment_method_details_payment_record_eps | null;
		fpx?: D.Out_payment_method_details_fpx | null;
		giropay?: D.Out_payment_method_details_payment_record_giropay | null;
		grabpay?: D.Out_payment_method_details_grabpay | null;
		ideal?: D.Out_payment_method_details_payment_record_ideal | null;
		interac_present?: D.Out_payment_method_details_interac_present | null;
		kakao_pay?: D.Out_payment_method_details_payment_record_kakao_pay | null;
		klarna?: D.Out_payment_method_details_payment_record_klarna | null;
		konbini?: D.Out_payment_method_details_payment_record_konbini | null;
		kr_card?: D.Out_payment_method_details_kr_card | null;
		link?: D.Out_payment_method_details_payment_record_link | null;
		mb_way?: D.Out_payment_method_details_payment_record_mb_way | null;
		mobilepay?: D.Out_payment_method_details_payment_record_mobilepay | null;
		momo?: D.Out_payment_method_details_payment_record_momo | null;
		multibanco?: D.Out_payment_method_details_payment_record_multibanco | null;
		naver_pay?: D.Out_payment_method_details_payment_record_naver_pay | null;
		nz_bank_account?: D.Out_payment_method_details_payment_record_nz_bank_account | null;
		oxxo?: D.Out_payment_method_details_payment_record_oxxo | null;
		p24?: D.Out_payment_method_details_payment_record_p24 | null;
		pay_by_bank?: D.Out_payment_method_details_payment_record_pay_by_bank | null;
		payco?: D.Out_payment_method_details_payment_record_payco | null;
		payment_method?: string | null;
		paynow?: D.Out_payment_method_details_payment_record_paynow | null;
		paypal?: D.Out_payment_method_details_paypal | null;
		paypay?: D.Out_payment_method_details_payment_record_paypay | null;
		payto?: D.Out_payment_method_details_payment_record_payto | null;
		pix?: D.Out_payment_method_details_payment_record_pix | null;
		promptpay?: D.Out_payment_method_details_payment_record_promptpay | null;
		revolut_pay?: D.Out_payment_method_details_payment_record_revolut_pay | null;
		samsung_pay?: D.Out_payment_method_details_payment_record_samsung_pay | null;
		satispay?: D.Out_payment_method_details_payment_record_satispay | null;
		scalapay?: D.Out_payment_method_details_payment_record_scalapay | null;
		sepa_credit_transfer?: D.Out_payment_method_details_sepa_credit_transfer | null;
		sepa_debit?: D.Out_payment_method_details_payment_record_sepa_debit | null;
		sequra?: D.Out_payment_method_details_payment_record_sequra | null;
		sofort?: D.Out_payment_method_details_payment_record_sofort | null;
		stripe_account?: D.Out_payment_method_details_stripe_account | null;
		sunbit?: D.Out_payment_method_details_payment_record_sunbit | null;
		swish?: D.Out_payment_method_details_payment_record_swish | null;
		twint?: D.Out_payment_method_details_payment_record_twint | null;
		type?: string | null;
		upi?: D.Out_payment_method_details_payment_record_upi | null;
		us_bank_account?: D.Out_payment_method_details_payment_record_us_bank_account | null;
		wechat?: D.Out_payment_method_details_wechat | null;
		wechat_pay?: D.Out_payment_method_details_payment_record_wechat_pay | null;
		zip?: D.Out_payment_method_details_payment_record_zip | null;
	} & Record<string, unknown>;
export type Out_payments_primitives_payment_records_resource_payment_method_klarna_details_resource_payer_details =
	{
		address?: D.Out_payments_primitives_payment_records_resource_payment_method_klarna_details_resource_payer_details_resource_payer_details_address | null;
	} & Record<string, unknown>;
export type Out_payments_primitives_payment_records_resource_payment_method_klarna_details_resource_payer_details_resource_payer_details_address =
	{
		country?: string | null;
	} & Record<string, unknown>;
export type Out_payments_primitives_payment_records_resource_payment_method_konbini_details_resource_store =
	{
		chain?:
			| ('familymart' | 'lawson' | 'ministop' | 'seicomart' | (string & {}))
			| null;
	} & Record<string, unknown>;
export type Out_payments_primitives_payment_records_resource_payment_method_mobilepay_details_resource_card =
	{
		brand?: string | null;
		country?: string | null;
		exp_month?: number | null;
		exp_year?: number | null;
		last4?: string | null;
	} & Record<string, unknown>;
export type Out_payments_primitives_payment_records_resource_payment_method_revolut_pay_details_resource_funding =
	{
		card?: D.Out_payments_primitives_payment_records_resource_payment_method_revolut_pay_details_resource_funding_resource_funding_card | null;
		type?: ('card' | (string & {})) | null;
	} & Record<string, unknown>;
export type Out_payments_primitives_payment_records_resource_payment_method_revolut_pay_details_resource_funding_resource_funding_card =
	{
		brand?: string | null;
		country?: string | null;
		exp_month?: number | null;
		exp_year?: number | null;
		funding?: string | null;
		last4?: string | null;
	} & Record<string, unknown>;
export type Out_payments_primitives_payment_records_resource_processor_details =
	{
		custom?: D.Out_payments_primitives_payment_records_resource_processor_details_resource_custom_details | null;
		type?: 'custom' | (string & {}) | null;
	} & Record<string, unknown>;
export type Out_payments_primitives_payment_records_resource_processor_details_resource_custom_details =
	{
		payment_reference?: string | null;
	} & Record<string, unknown>;
export type Out_payments_primitives_payment_records_resource_shipping_details =
	{
		address?: D.Out_payments_primitives_payment_records_resource_address | null;
		name?: string | null;
		phone?: string | null;
	} & Record<string, unknown>;
export type Out_payout = {
	amount?: number | null;
	application_fee?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	application_fee_amount?: number | null;
	arrival_date?: number | null;
	automatic?: boolean | null;
	balance_transaction?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	created?: number | null;
	currency?: string | null;
	description?: string | null;
	destination?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	failure_balance_transaction?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	failure_code?: string | null;
	failure_message?: string | null;
	id?: string | null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	method?: string | null;
	object?: 'payout' | (string & {}) | null;
	original_payout?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	payout_method?: string | null;
	reconciliation_status?:
		| 'completed'
		| 'in_progress'
		| 'not_applicable'
		| (string & {})
		| null;
	reversed_by?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	source_type?: string | null;
	statement_descriptor?: string | null;
	status?: string | null;
	trace_id?: D.Out_payouts_trace_id | null;
	type?: 'bank_account' | 'card' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_payouts_trace_id = {
	status?: string | null;
	value?: string | null;
} & Record<string, unknown>;
export type Out_paypal_seller_protection = {
	dispute_categories?: Array<
		'fraudulent' | 'product_not_received' | (string & {}) | null
	> | null;
	status?:
		| 'eligible'
		| 'not_eligible'
		| 'partially_eligible'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_person = {
	account?: string | null;
	additional_tos_acceptances?: D.Out_person_additional_tos_acceptances | null;
	address?: D.Out_address | null;
	address_kana?: D.Out_legal_entity_japan_address | null;
	address_kanji?: D.Out_legal_entity_japan_address | null;
	created?: number | null;
	dob?: D.Out_legal_entity_dob | null;
	email?: string | null;
	first_name?: string | null;
	first_name_kana?: string | null;
	first_name_kanji?: string | null;
	full_name_aliases?: Array<string | null> | null;
	future_requirements?: D.Out_person_future_requirements | null;
	gender?: string | null;
	id?: string | null;
	id_number_provided?: boolean | null;
	id_number_secondary_provided?: boolean | null;
	last_name?: string | null;
	last_name_kana?: string | null;
	last_name_kanji?: string | null;
	maiden_name?: string | null;
	metadata?: Record<string, string> | null;
	nationality?: string | null;
	object?: 'person' | (string & {}) | null;
	phone?: string | null;
	political_exposure?: 'existing' | 'none' | (string & {}) | null;
	registered_address?: D.Out_address | null;
	relationship?: D.Out_person_relationship | null;
	requirements?: D.Out_person_requirements | null;
	ssn_last_4_provided?: boolean | null;
	us_cfpb_data?: D.Out_person_us_cfpb_data | null;
	verification?: D.Out_legal_entity_person_verification | null;
} & Record<string, unknown>;
export type Out_person_additional_tos_acceptance = {
	date?: number | null;
	ip?: string | null;
	user_agent?: string | null;
} & Record<string, unknown>;
export type Out_person_additional_tos_acceptances = {
	account?: D.Out_person_additional_tos_acceptance | null;
} & Record<string, unknown>;
export type Out_person_ethnicity_details = {
	ethnicity?: Array<
		| 'cuban'
		| 'hispanic_or_latino'
		| 'mexican'
		| 'not_hispanic_or_latino'
		| 'other_hispanic_or_latino'
		| 'prefer_not_to_answer'
		| 'puerto_rican'
		| (string & {})
		| null
	> | null;
	ethnicity_other?: string | null;
} & Record<string, unknown>;
export type Out_person_future_requirements = {
	alternatives?: Array<D.Out_account_requirements_alternative | null> | null;
	currently_due?: Array<string | null> | null;
	errors?: Array<D.Out_account_requirements_error | null> | null;
	eventually_due?: Array<string | null> | null;
	past_due?: Array<string | null> | null;
	pending_verification?: Array<string | null> | null;
} & Record<string, unknown>;
export type Out_person_race_details = {
	race?: Array<
		| 'african_american'
		| 'american_indian_or_alaska_native'
		| 'asian'
		| 'asian_indian'
		| 'black_or_african_american'
		| 'chinese'
		| 'ethiopian'
		| 'filipino'
		| 'guamanian_or_chamorro'
		| 'haitian'
		| 'jamaican'
		| 'japanese'
		| 'korean'
		| 'native_hawaiian'
		| 'native_hawaiian_or_other_pacific_islander'
		| 'nigerian'
		| 'other_asian'
		| 'other_black_or_african_american'
		| 'other_pacific_islander'
		| 'prefer_not_to_answer'
		| 'samoan'
		| 'somali'
		| 'vietnamese'
		| 'white'
		| (string & {})
		| null
	> | null;
	race_other?: string | null;
} & Record<string, unknown>;
export type Out_person_relationship = {
	authorizer?: boolean | null;
	director?: boolean | null;
	executive?: boolean | null;
	legal_guardian?: boolean | null;
	owner?: boolean | null;
	percent_ownership?: number | null;
	representative?: boolean | null;
	title?: string | null;
} & Record<string, unknown>;
export type Out_person_requirements = {
	alternatives?: Array<D.Out_account_requirements_alternative | null> | null;
	currently_due?: Array<string | null> | null;
	errors?: Array<D.Out_account_requirements_error | null> | null;
	eventually_due?: Array<string | null> | null;
	past_due?: Array<string | null> | null;
	pending_verification?: Array<string | null> | null;
} & Record<string, unknown>;
export type Out_person_us_cfpb_data = {
	ethnicity_details?: D.Out_person_ethnicity_details | null;
	race_details?: D.Out_person_race_details | null;
	self_identified_gender?: string | null;
} & Record<string, unknown>;
export type Out_plan = {
	active?: boolean | null;
	amount?: number | null;
	amount_decimal?: string | null;
	billing_scheme?: 'per_unit' | 'tiered' | (string & {}) | null;
	created?: number | null;
	currency?: string | null;
	id?: string | null;
	interval?: 'day' | 'month' | 'week' | 'year' | (string & {}) | null;
	interval_count?: number | null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	meter?: string | null;
	nickname?: string | null;
	object?: 'plan' | (string & {}) | null;
	product?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	tiers?: Array<D.Out_plan_tier | null> | null;
	tiers_mode?: ('graduated' | 'volume' | (string & {})) | null;
	transform_usage?: D.Out_transform_usage | null;
	trial_period_days?: number | null;
	usage_type?: 'licensed' | 'metered' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_plan_tier = {
	flat_amount?: number | null;
	flat_amount_decimal?: string | null;
	unit_amount?: number | null;
	unit_amount_decimal?: string | null;
	up_to?: number | null;
} & Record<string, unknown>;
export type Out_platform_earning_fee_source = {
	charge?: string | null;
	payout?: string | null;
	type?: 'charge' | 'payout' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_portal_after_expiration = {
	customer_login?: D.Out_portal_after_expiration_customer_login | null;
	type?: 'customer_login' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_portal_after_expiration_customer_login = {
	expires_at?: number | null;
} & Record<string, unknown>;
export type Out_portal_business_profile = {
	headline?: string | null;
	privacy_policy_url?: string | null;
	terms_of_service_url?: string | null;
} & Record<string, unknown>;
export type Out_portal_customer_update = {
	allowed_updates?: Array<
		| 'address'
		| 'email'
		| 'name'
		| 'phone'
		| 'shipping'
		| 'tax_id'
		| (string & {})
		| null
	> | null;
	enabled?: boolean | null;
} & Record<string, unknown>;
export type Out_portal_features = {
	customer_update?: D.Out_portal_customer_update | null;
	invoice_history?: D.Out_portal_invoice_list | null;
	payment_method_update?: D.Out_portal_payment_method_update | null;
	subscription_cancel?: D.Out_portal_subscription_cancel | null;
	subscription_pause?: D.Out_portal_subscription_pause | null;
	subscription_update?: D.Out_portal_subscription_update | null;
} & Record<string, unknown>;
export type Out_portal_flows_after_completion_hosted_confirmation = {
	custom_message?: string | null;
} & Record<string, unknown>;
export type Out_portal_flows_after_completion_redirect = {
	return_url?: string | null;
} & Record<string, unknown>;
export type Out_portal_flows_coupon_offer = {
	coupon?: string | null;
} & Record<string, unknown>;
export type Out_portal_flows_flow = {
	after_completion?: D.Out_portal_flows_flow_after_completion | null;
	customer_update?: D.Out_portal_flows_flow_customer_update | null;
	subscription_cancel?: D.Out_portal_flows_flow_subscription_cancel | null;
	subscription_pause?: D.Out_portal_flows_flow_subscription_pause | null;
	subscription_update?: D.Out_portal_flows_flow_subscription_update | null;
	subscription_update_confirm?: D.Out_portal_flows_flow_subscription_update_confirm | null;
	type?:
		| 'customer_update'
		| 'payment_method_update'
		| 'subscription_cancel'
		| 'subscription_pause'
		| 'subscription_update'
		| 'subscription_update_confirm'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_portal_flows_flow_after_completion = {
	hosted_confirmation?: D.Out_portal_flows_after_completion_hosted_confirmation | null;
	redirect?: D.Out_portal_flows_after_completion_redirect | null;
	type?:
		| 'hosted_confirmation'
		| 'portal_homepage'
		| 'redirect'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_portal_flows_flow_customer_update = Record<string, unknown>;
export type Out_portal_flows_flow_subscription_cancel = {
	retention?: D.Out_portal_flows_retention | null;
	subscription?: string | null;
} & Record<string, unknown>;
export type Out_portal_flows_flow_subscription_pause = {
	subscription?: string | null;
} & Record<string, unknown>;
export type Out_portal_flows_flow_subscription_update = {
	subscription?: string | null;
} & Record<string, unknown>;
export type Out_portal_flows_flow_subscription_update_confirm = {
	discounts?: Array<D.Out_portal_flows_subscription_update_confirm_discount | null> | null;
	items?: Array<D.Out_portal_flows_subscription_update_confirm_item | null> | null;
	subscription?: string | null;
} & Record<string, unknown>;
export type Out_portal_flows_retention = {
	coupon_offer?: D.Out_portal_flows_coupon_offer | null;
	type?: 'coupon_offer' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_portal_flows_subscription_update_confirm_discount = {
	coupon?: string | null;
	promotion_code?: string | null;
} & Record<string, unknown>;
export type Out_portal_flows_subscription_update_confirm_item = {
	id?: string | null;
	price?: string | null;
	quantity?: number | null;
} & Record<string, unknown>;
export type Out_portal_invoice_list = {
	enabled?: boolean | null;
} & Record<string, unknown>;
export type Out_portal_login_page = {
	enabled?: boolean | null;
	url?: string | null;
} & Record<string, unknown>;
export type Out_portal_payment_method_update = {
	enabled?: boolean | null;
	payment_method_configuration?: string | null;
} & Record<string, unknown>;
export type Out_portal_resource_schedule_update_at_period_end = {
	conditions?: Array<D.Out_portal_resource_schedule_update_at_period_end_condition | null> | null;
} & Record<string, unknown>;
export type Out_portal_resource_schedule_update_at_period_end_condition = {
	type?:
		| 'decreasing_item_amount'
		| 'shortening_interval'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_portal_subscription_cancel = {
	cancellation_reason?: D.Out_portal_subscription_cancellation_reason | null;
	enabled?: boolean | null;
	mode?: 'at_period_end' | 'immediately' | (string & {}) | null;
	proration_behavior?:
		| 'always_invoice'
		| 'create_prorations'
		| 'none'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_portal_subscription_cancellation_reason = {
	enabled?: boolean | null;
	feedback_options?: Array<
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	options?: Array<
		| 'customer_service'
		| 'low_quality'
		| 'missing_features'
		| 'other'
		| 'switched_service'
		| 'too_complex'
		| 'too_expensive'
		| 'unused'
		| (string & {})
		| null
	> | null;
} & Record<string, unknown>;
export type Out_portal_subscription_pause = {
	duration?: D.Out_portal_subscription_pause_duration | null;
	enabled?: boolean | null;
} & Record<string, unknown>;
export type Out_portal_subscription_pause_duration = {
	interval_options?: Array<D.Out_portal_subscription_pause_interval_option | null> | null;
	type?: 'indefinite' | 'interval_options' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_portal_subscription_pause_interval_option = {
	interval?: 'day' | 'month' | 'week' | 'year' | (string & {}) | null;
	interval_count?: number | null;
} & Record<string, unknown>;
export type Out_portal_subscription_update = {
	billing_cycle_anchor?: ('now' | 'unchanged' | (string & {})) | null;
	default_allowed_updates?: Array<
		'price' | 'promotion_code' | 'quantity' | (string & {}) | null
	> | null;
	enabled?: boolean | null;
	products?: Array<D.Out_portal_subscription_update_product | null> | null;
	proration_behavior?:
		| 'always_invoice'
		| 'create_prorations'
		| 'none'
		| (string & {})
		| null;
	schedule_at_period_end?: D.Out_portal_resource_schedule_update_at_period_end | null;
	trial_update_behavior?: 'continue_trial' | 'end_trial' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_portal_subscription_update_product = {
	adjustable_quantity?: D.Out_portal_subscription_update_product_adjustable_quantity | null;
	prices?: Array<string | null> | null;
	product?: string | null;
} & Record<string, unknown>;
export type Out_portal_subscription_update_product_adjustable_quantity = {
	enabled?: boolean | null;
	maximum?: number | null;
	minimum?: number | null;
} & Record<string, unknown>;
export type Out_price = {
	active?: boolean | null;
	billing_scheme?: 'per_unit' | 'tiered' | (string & {}) | null;
	created?: number | null;
	currency?: string | null;
	currency_options?: Record<string, D.Out_currency_option> | null;
	custom_unit_amount?: D.Out_custom_unit_amount | null;
	id?: string | null;
	livemode?: boolean | null;
	lookup_key?: string | null;
	metadata?: Record<string, string> | null;
	nickname?: string | null;
	object?: 'price' | (string & {}) | null;
	product?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	recurring?: D.Out_recurring | null;
	tax_behavior?:
		| ('exclusive' | 'inclusive' | 'unspecified' | (string & {}))
		| null;
	tiers?: Array<D.Out_price_tier | null> | null;
	tiers_mode?: ('graduated' | 'volume' | (string & {})) | null;
	transform_quantity?: D.Out_transform_quantity | null;
	type?: 'one_time' | 'recurring' | (string & {}) | null;
	unit_amount?: number | null;
	unit_amount_decimal?: string | null;
} & Record<string, unknown>;
export type Out_price_tier = {
	flat_amount?: number | null;
	flat_amount_decimal?: string | null;
	unit_amount?: number | null;
	unit_amount_decimal?: string | null;
	up_to?: number | null;
} & Record<string, unknown>;
export type Out_product = {
	active?: boolean | null;
	created?: number | null;
	default_price?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	description?: string | null;
	id?: string | null;
	images?: Array<string | null> | null;
	livemode?: boolean | null;
	marketing_features?: Array<D.Out_product_marketing_feature | null> | null;
	metadata?: Record<string, string> | null;
	name?: string | null;
	object?: 'product' | (string & {}) | null;
	package_dimensions?: D.Out_package_dimensions | null;
	shippable?: boolean | null;
	statement_descriptor?: string | null;
	tax_code?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	tax_details?: D.Out_tax_product_tax_details_resource_tax_details | null;
	type?: 'good' | 'service' | (string & {}) | null;
	unit_label?: string | null;
	updated?: number | null;
	url?: string | null;
} & Record<string, unknown>;
export type Out_product_catalog_trial_offer = {
	active?: boolean | null;
	duration?: D.Out_product_catalog_impl_endpoints_trial_offer_resource_trial_offer_duration | null;
	end_behavior?: D.Out_product_catalog_impl_endpoints_trial_offer_resource_trial_offer_end_behavior | null;
	id?: string | null;
	livemode?: boolean | null;
	nickname?: string | null;
	object?: 'product_catalog.trial_offer' | (string & {}) | null;
	price?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
export type Out_product_catalog_impl_endpoints_trial_offer_resource_relative_duration =
	{
		iterations?: number | null;
	} & Record<string, unknown>;
export type Out_product_catalog_impl_endpoints_trial_offer_resource_transition =
	{
		price?:
			| string
			| ({
					id?: string | null;
					object?: string | null;
			  } & Record<string, unknown>)
			| null;
	} & Record<string, unknown>;
export type Out_product_catalog_impl_endpoints_trial_offer_resource_trial_offer_duration =
	{
		relative?: D.Out_product_catalog_impl_endpoints_trial_offer_resource_relative_duration | null;
		type?: 'relative' | (string & {}) | null;
	} & Record<string, unknown>;
export type Out_product_catalog_impl_endpoints_trial_offer_resource_trial_offer_end_behavior =
	{
		transition?: D.Out_product_catalog_impl_endpoints_trial_offer_resource_transition | null;
		type?: 'transition' | (string & {}) | null;
	} & Record<string, unknown>;
export type Out_product_feature = {
	entitlement_feature?: D.Out_entitlements_feature | null;
	id?: string | null;
	livemode?: boolean | null;
	object?: 'product_feature' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_product_marketing_feature = {
	loss_message?: string | null;
	name?: string | null;
} & Record<string, unknown>;
export type Out_promotion_code = {
	active?: boolean | null;
	code?: string | null;
	created?: number | null;
	customer?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	customer_account?: string | null;
	expires_at?: number | null;
	id?: string | null;
	livemode?: boolean | null;
	max_redemptions?: number | null;
	metadata?: Record<string, string> | null;
	object?: 'promotion_code' | (string & {}) | null;
	promotion?: D.Out_promotion_codes_resource_promotion | null;
	restrictions?: D.Out_promotion_codes_resource_restrictions | null;
	times_redeemed?: number | null;
} & Record<string, unknown>;
export type Out_promotion_code_currency_option = {
	minimum_amount?: number | null;
} & Record<string, unknown>;
export type Out_promotion_codes_resource_promotion = {
	coupon?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	type?: 'coupon' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_promotion_codes_resource_restrictions = {
	currency_options?: Record<
		string,
		D.Out_promotion_code_currency_option
	> | null;
	first_time_transaction?: boolean | null;
	minimum_amount?: number | null;
	minimum_amount_currency?: string | null;
} & Record<string, unknown>;
export type Out_proration_details = {
	credited_items?: D.Out_invoice_item_proration_credited_items | null;
	discount_amounts?: Array<D.Out_discounts_resource_discount_amount | null> | null;
} & Record<string, unknown>;
export type Out_quote = {
	amount_subtotal?: number | null;
	amount_total?: number | null;
	application?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	application_fee_amount?: number | null;
	application_fee_percent?: number | null;
	automatic_tax?: D.Out_quotes_resource_automatic_tax | null;
	collection_method?:
		| 'charge_automatically'
		| 'send_invoice'
		| (string & {})
		| null;
	computed?: D.Out_quotes_resource_computed | null;
	created?: number | null;
	currency?: string | null;
	customer?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	customer_account?: string | null;
	default_tax_rates?: Array<
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	description?: string | null;
	discounts?: Array<
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	expires_at?: number | null;
	footer?: string | null;
	from_quote?: D.Out_quotes_resource_from_quote | null;
	header?: string | null;
	id?: string | null;
	invoice?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	invoice_settings?: D.Out_invoice_setting_quote_setting | null;
	line_items?:
		| ({
				data?: Array<D.Out_item | null> | null;
				has_more?: boolean | null;
				object?: 'list' | (string & {}) | null;
				url?: string | null;
		  } & Record<string, unknown>)
		| null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	number?: string | null;
	object?: 'quote' | (string & {}) | null;
	on_behalf_of?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	status?: 'accepted' | 'canceled' | 'draft' | 'open' | (string & {}) | null;
	status_transitions?: D.Out_quotes_resource_status_transitions | null;
	subscription?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	subscription_data?: D.Out_quotes_resource_subscription_data_subscription_data | null;
	subscription_schedule?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	test_clock?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	total_details?: D.Out_quotes_resource_total_details | null;
	transfer_data?: D.Out_quotes_resource_transfer_data | null;
} & Record<string, unknown>;
export type Out_quotes_resource_automatic_tax = {
	enabled?: boolean | null;
	liability?: D.Out_connect_account_reference | null;
	provider?: string | null;
	status?:
		| ('complete' | 'failed' | 'requires_location_inputs' | (string & {}))
		| null;
} & Record<string, unknown>;
export type Out_quotes_resource_computed = {
	recurring?: D.Out_quotes_resource_recurring | null;
	upfront?: D.Out_quotes_resource_upfront | null;
} & Record<string, unknown>;
export type Out_quotes_resource_from_quote = {
	is_revision?: boolean | null;
	quote?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
export type Out_quotes_resource_recurring = {
	amount_subtotal?: number | null;
	amount_total?: number | null;
	interval?: 'day' | 'month' | 'week' | 'year' | (string & {}) | null;
	interval_count?: number | null;
	total_details?: D.Out_quotes_resource_total_details | null;
} & Record<string, unknown>;
export type Out_quotes_resource_status_transitions = {
	accepted_at?: number | null;
	canceled_at?: number | null;
	finalized_at?: number | null;
} & Record<string, unknown>;
export type Out_quotes_resource_subscription_data_billing_mode = {
	flexible?: D.Out_subscriptions_resource_billing_mode_flexible | null;
	type?: 'classic' | 'flexible' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_quotes_resource_subscription_data_subscription_data = {
	billing_mode?: D.Out_quotes_resource_subscription_data_billing_mode | null;
	description?: string | null;
	effective_date?: number | null;
	metadata?: Record<string, string> | null;
	trial_period_days?: number | null;
} & Record<string, unknown>;
export type Out_quotes_resource_total_details = {
	amount_discount?: number | null;
	amount_shipping?: number | null;
	amount_tax?: number | null;
	breakdown?: D.Out_quotes_resource_total_details_resource_breakdown | null;
} & Record<string, unknown>;
export type Out_quotes_resource_total_details_resource_breakdown = {
	discounts?: Array<D.Out_line_items_discount_amount | null> | null;
	taxes?: Array<D.Out_line_items_tax_amount | null> | null;
} & Record<string, unknown>;
export type Out_quotes_resource_transfer_data = {
	amount?: number | null;
	amount_percent?: number | null;
	destination?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
export type Out_quotes_resource_upfront = {
	amount_subtotal?: number | null;
	amount_total?: number | null;
	line_items?:
		| ({
				data?: Array<D.Out_item | null> | null;
				has_more?: boolean | null;
				object?: 'list' | (string & {}) | null;
				url?: string | null;
		  } & Record<string, unknown>)
		| null;
	total_details?: D.Out_quotes_resource_total_details | null;
} & Record<string, unknown>;
export type Out_radar_early_fraud_warning = {
	actionable?: boolean | null;
	charge?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	created?: number | null;
	fraud_type?: string | null;
	id?: string | null;
	livemode?: boolean | null;
	object?: 'radar.early_fraud_warning' | (string & {}) | null;
	payment_intent?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
export type Out_radar_payment_evaluation = {
	client_device_metadata_details?: D.Out_insights_resources_payment_evaluation_client_device_metadata | null;
	created_at?: number | null;
	customer_details?: D.Out_insights_resources_payment_evaluation_customer_details | null;
	events?: Array<D.Out_insights_resources_payment_evaluation_event | null> | null;
	id?: string | null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	object?: 'radar.payment_evaluation' | (string & {}) | null;
	outcome?: D.Out_insights_resources_payment_evaluation_outcome | null;
	payment_details?: D.Out_insights_resources_payment_evaluation_payment_details | null;
	recommended_action?: 'block' | 'continue' | (string & {}) | null;
	signals?: D.Out_insights_resources_payment_evaluation_signals | null;
} & Record<string, unknown>;
export type Out_radar_value_list = {
	alias?: string | null;
	created?: number | null;
	created_by?: string | null;
	id?: string | null;
	item_type?:
		| 'account'
		| 'card_bin'
		| 'card_fingerprint'
		| 'case_sensitive_string'
		| 'country'
		| 'crypto_fingerprint'
		| 'customer_id'
		| 'email'
		| 'ip_address'
		| 'sepa_debit_fingerprint'
		| 'string'
		| 'us_bank_account_fingerprint'
		| (string & {})
		| null;
	list_items?:
		| ({
				data?: Array<D.Out_radar_value_list_item | null> | null;
				has_more?: boolean | null;
				object?: 'list' | (string & {}) | null;
				url?: string | null;
		  } & Record<string, unknown>)
		| null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	name?: string | null;
	object?: 'radar.value_list' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_radar_value_list_item = {
	created?: number | null;
	created_by?: string | null;
	id?: string | null;
	livemode?: boolean | null;
	object?: 'radar.value_list_item' | (string & {}) | null;
	value?: string | null;
	value_list?: string | null;
} & Record<string, unknown>;
export type Out_radar_radar_options = {
	session?: string | null;
} & Record<string, unknown>;
export type Out_radar_review_resource_location = {
	city?: string | null;
	country?: string | null;
	latitude?: number | null;
	longitude?: number | null;
	region?: string | null;
} & Record<string, unknown>;
export type Out_radar_review_resource_session = {
	browser?: string | null;
	device?: string | null;
	platform?: string | null;
	version?: string | null;
} & Record<string, unknown>;
export type Out_received_payment_method_details_financial_account = {
	id?: string | null;
	network?: 'stripe' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_recurring = {
	interval?: 'day' | 'month' | 'week' | 'year' | (string & {}) | null;
	interval_count?: number | null;
	meter?: string | null;
	trial_period_days?: number | null;
	usage_type?: 'licensed' | 'metered' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_refund = {
	amount?: number | null;
	application?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	balance_transaction?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	charge?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	created?: number | null;
	currency?: string | null;
	customer?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	customer_account?: string | null;
	description?: string | null;
	destination_details?: D.Out_refund_destination_details | null;
	failure_balance_transaction?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	failure_reason?: string | null;
	id?: string | null;
	instructions_email?: string | null;
	metadata?: Record<string, string> | null;
	next_action?: D.Out_refund_next_action | null;
	object?: 'refund' | (string & {}) | null;
	payment_intent?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	payment_method?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	pending_reason?:
		| 'charge_pending'
		| 'insufficient_funds'
		| 'processing'
		| (string & {})
		| null;
	presentment_details?: D.Out_payment_flows_payment_intent_presentment_details | null;
	reason?:
		| (
				| 'duplicate'
				| 'expired_uncaptured_charge'
				| 'fraudulent'
				| 'requested_by_customer'
				| (string & {})
		  )
		| null;
	receipt_number?: string | null;
	source_transfer_reversal?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	status?: string | null;
	transfer_reversal?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
} & Record<string, unknown>;
export type Out_refund_destination_details = {
	affirm?: D.Out_destination_details_unimplemented | null;
	afterpay_clearpay?: D.Out_refund_destination_details_afterpay_clearpay | null;
	alipay?: D.Out_destination_details_unimplemented | null;
	alma?: D.Out_destination_details_unimplemented | null;
	amazon_pay?: D.Out_destination_details_unimplemented | null;
	au_bank_transfer?: D.Out_destination_details_unimplemented | null;
	bizum?: D.Out_refund_destination_details_bizum | null;
	blik?: D.Out_refund_destination_details_blik | null;
	br_bank_transfer?: D.Out_refund_destination_details_br_bank_transfer | null;
	card?: D.Out_refund_destination_details_card | null;
	cashapp?: D.Out_destination_details_unimplemented | null;
	crypto?: D.Out_refund_destination_details_crypto | null;
	customer_cash_balance?: D.Out_destination_details_unimplemented | null;
	eps?: D.Out_destination_details_unimplemented | null;
	eu_bank_transfer?: D.Out_refund_destination_details_eu_bank_transfer | null;
	gb_bank_transfer?: D.Out_refund_destination_details_gb_bank_transfer | null;
	giropay?: D.Out_destination_details_unimplemented | null;
	grabpay?: D.Out_destination_details_unimplemented | null;
	jp_bank_transfer?: D.Out_refund_destination_details_jp_bank_transfer | null;
	klarna?: D.Out_refund_destination_details_klarna | null;
	mb_way?: D.Out_refund_destination_details_mb_way | null;
	multibanco?: D.Out_refund_destination_details_multibanco | null;
	mx_bank_transfer?: D.Out_refund_destination_details_mx_bank_transfer | null;
	nz_bank_transfer?: D.Out_destination_details_unimplemented | null;
	p24?: D.Out_refund_destination_details_p24 | null;
	paynow?: D.Out_destination_details_unimplemented | null;
	paypal?: D.Out_refund_destination_details_paypal | null;
	pix?: D.Out_destination_details_unimplemented | null;
	revolut?: D.Out_destination_details_unimplemented | null;
	scalapay?: D.Out_destination_details_unimplemented | null;
	sofort?: D.Out_destination_details_unimplemented | null;
	swish?: D.Out_refund_destination_details_swish | null;
	th_bank_transfer?: D.Out_refund_destination_details_th_bank_transfer | null;
	twint?: D.Out_destination_details_unimplemented | null;
	type?: string | null;
	upi?: D.Out_refund_destination_details_upi | null;
	us_bank_transfer?: D.Out_refund_destination_details_us_bank_transfer | null;
	wechat_pay?: D.Out_destination_details_unimplemented | null;
	zip?: D.Out_destination_details_unimplemented | null;
} & Record<string, unknown>;
export type Out_refund_destination_details_afterpay_clearpay = {
	reference?: string | null;
	reference_status?: string | null;
} & Record<string, unknown>;
export type Out_refund_destination_details_bizum = {
	reference?: string | null;
	reference_status?: string | null;
} & Record<string, unknown>;
export type Out_refund_destination_details_blik = {
	network_decline_code?: string | null;
	reference?: string | null;
	reference_status?: string | null;
} & Record<string, unknown>;
export type Out_refund_destination_details_br_bank_transfer = {
	reference?: string | null;
	reference_status?: string | null;
} & Record<string, unknown>;
export type Out_refund_destination_details_card = {
	reference?: string | null;
	reference_status?: string | null;
	reference_type?: string | null;
	type?: 'pending' | 'refund' | 'reversal' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_refund_destination_details_crypto = {
	reference?: string | null;
} & Record<string, unknown>;
export type Out_refund_destination_details_eu_bank_transfer = {
	reference?: string | null;
	reference_status?: string | null;
} & Record<string, unknown>;
export type Out_refund_destination_details_gb_bank_transfer = {
	reference?: string | null;
	reference_status?: string | null;
} & Record<string, unknown>;
export type Out_refund_destination_details_jp_bank_transfer = {
	reference?: string | null;
	reference_status?: string | null;
} & Record<string, unknown>;
export type Out_refund_destination_details_klarna = {
	reference?: string | null;
	reference_status?: string | null;
} & Record<string, unknown>;
export type Out_refund_destination_details_mb_way = {
	reference?: string | null;
	reference_status?: string | null;
} & Record<string, unknown>;
export type Out_refund_destination_details_multibanco = {
	reference?: string | null;
	reference_status?: string | null;
} & Record<string, unknown>;
export type Out_refund_destination_details_mx_bank_transfer = {
	reference?: string | null;
	reference_status?: string | null;
} & Record<string, unknown>;
export type Out_refund_destination_details_p24 = {
	reference?: string | null;
	reference_status?: string | null;
} & Record<string, unknown>;
export type Out_refund_destination_details_paypal = {
	network_decline_code?: string | null;
	reference?: string | null;
	reference_status?: string | null;
} & Record<string, unknown>;
export type Out_refund_destination_details_swish = {
	network_decline_code?: string | null;
	reference?: string | null;
	reference_status?: string | null;
} & Record<string, unknown>;
export type Out_refund_destination_details_th_bank_transfer = {
	reference?: string | null;
	reference_status?: string | null;
} & Record<string, unknown>;
export type Out_refund_destination_details_upi = {
	reference?: string | null;
	reference_status?: string | null;
} & Record<string, unknown>;
export type Out_refund_destination_details_us_bank_transfer = {
	reference?: string | null;
	reference_status?: string | null;
} & Record<string, unknown>;
export type Out_refund_next_action = {
	display_details?: D.Out_refund_next_action_display_details | null;
	type?: string | null;
} & Record<string, unknown>;
export type Out_refund_next_action_display_details = {
	email_sent?: D.Out_email_sent | null;
	expires_at?: number | null;
} & Record<string, unknown>;
export type Out_reporting_report_run = {
	created?: number | null;
	error?: string | null;
	id?: string | null;
	livemode?: boolean | null;
	object?: 'reporting.report_run' | (string & {}) | null;
	parameters?: D.Out_financial_reporting_finance_report_run_run_parameters | null;
	report_type?: string | null;
	result?: D.Out_file | null;
	status?: string | null;
	succeeded_at?: number | null;
} & Record<string, unknown>;
export type Out_reporting_report_type = {
	data_available_end?: number | null;
	data_available_start?: number | null;
	default_columns?: Array<string | null> | null;
	id?: string | null;
	livemode?: boolean | null;
	name?: string | null;
	object?: 'reporting.report_type' | (string & {}) | null;
	updated?: number | null;
	version?: number | null;
} & Record<string, unknown>;
export type Out_review = {
	billing_zip?: string | null;
	charge?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	closed_reason?:
		| (
				| 'acknowledged'
				| 'approved'
				| 'canceled'
				| 'disputed'
				| 'payment_never_settled'
				| 'redacted'
				| 'refunded'
				| 'refunded_as_fraud'
				| (string & {})
		  )
		| null;
	created?: number | null;
	id?: string | null;
	ip_address?: string | null;
	ip_address_location?: D.Out_radar_review_resource_location | null;
	livemode?: boolean | null;
	object?: 'review' | (string & {}) | null;
	open?: boolean | null;
	opened_reason?: 'manual' | 'rule' | (string & {}) | null;
	payment_intent?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	reason?: string | null;
	session?: D.Out_radar_review_resource_session | null;
} & Record<string, unknown>;
export type Out_revolut_pay_underlying_payment_method_funding_details = {
	card?: D.Out_payment_method_details_passthrough_card | null;
	type?: ('card' | (string & {})) | null;
} & Record<string, unknown>;
export type Out_scheduled_query_run = {
	created?: number | null;
	data_load_time?: number | null;
	error?: D.Out_sigma_scheduled_query_run_error | null;
	file?: D.Out_file | null;
	id?: string | null;
	livemode?: boolean | null;
	object?: 'scheduled_query_run' | (string & {}) | null;
	result_available_until?: number | null;
	sql?: string | null;
	status?: string | null;
	title?: string | null;
} & Record<string, unknown>;
export type Out_schedules_phase_automatic_tax = {
	disabled_reason?: ('requires_location_inputs' | (string & {})) | null;
	enabled?: boolean | null;
	liability?: D.Out_connect_account_reference | null;
} & Record<string, unknown>;
export type Out_secret_service_resource_scope = {
	type?: 'account' | 'user' | (string & {}) | null;
	user?: string | null;
} & Record<string, unknown>;
export type Out_sepa_debit_generated_from = {
	charge?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	setup_attempt?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
} & Record<string, unknown>;
export type Out_setup_attempt = {
	application?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	attach_to_self?: boolean | null;
	created?: number | null;
	customer?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	customer_account?: string | null;
	flow_directions?: Array<'inbound' | 'outbound' | (string & {}) | null> | null;
	id?: string | null;
	livemode?: boolean | null;
	object?: 'setup_attempt' | (string & {}) | null;
	on_behalf_of?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	payment_method?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	payment_method_details?: D.Out_setup_attempt_payment_method_details | null;
	setup_error?: D.Out_api_errors | null;
	setup_intent?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	status?: string | null;
	usage?: string | null;
} & Record<string, unknown>;
export type Out_setup_attempt_payment_method_details = {
	acss_debit?: D.Out_setup_attempt_payment_method_details_acss_debit | null;
	amazon_pay?: D.Out_setup_attempt_payment_method_details_amazon_pay | null;
	au_becs_debit?: D.Out_setup_attempt_payment_method_details_au_becs_debit | null;
	bacs_debit?: D.Out_setup_attempt_payment_method_details_bacs_debit | null;
	bancontact?: D.Out_setup_attempt_payment_method_details_bancontact | null;
	blik?: D.Out_setup_attempt_payment_method_details_blik | null;
	boleto?: D.Out_setup_attempt_payment_method_details_boleto | null;
	card?: D.Out_setup_attempt_payment_method_details_card | null;
	card_present?: D.Out_setup_attempt_payment_method_details_card_present | null;
	cashapp?: D.Out_setup_attempt_payment_method_details_cashapp | null;
	ideal?: D.Out_setup_attempt_payment_method_details_ideal | null;
	kakao_pay?: D.Out_setup_attempt_payment_method_details_kakao_pay | null;
	klarna?: D.Out_setup_attempt_payment_method_details_klarna | null;
	kr_card?: D.Out_setup_attempt_payment_method_details_kr_card | null;
	link?: D.Out_setup_attempt_payment_method_details_link | null;
	naver_pay?: D.Out_setup_attempt_payment_method_details_naver_pay | null;
	nz_bank_account?: D.Out_setup_attempt_payment_method_details_nz_bank_account | null;
	paypal?: D.Out_setup_attempt_payment_method_details_paypal | null;
	payto?: D.Out_setup_attempt_payment_method_details_payto | null;
	pix?: D.Out_setup_attempt_payment_method_details_pix | null;
	revolut_pay?: D.Out_setup_attempt_payment_method_details_revolut_pay | null;
	satispay?: D.Out_payment_flows_private_payment_methods_satispay_setup_attempt_details | null;
	sepa_debit?: D.Out_setup_attempt_payment_method_details_sepa_debit | null;
	sofort?: D.Out_setup_attempt_payment_method_details_sofort | null;
	twint?: D.Out_setup_attempt_payment_method_details_twint | null;
	type?: string | null;
	upi?: D.Out_setup_attempt_payment_method_details_upi | null;
	us_bank_account?: D.Out_setup_attempt_payment_method_details_us_bank_account | null;
} & Record<string, unknown>;
export type Out_setup_attempt_payment_method_details_acss_debit = Record<
	string,
	unknown
>;
export type Out_setup_attempt_payment_method_details_amazon_pay = Record<
	string,
	unknown
>;
export type Out_setup_attempt_payment_method_details_au_becs_debit = Record<
	string,
	unknown
>;
export type Out_setup_attempt_payment_method_details_bacs_debit = Record<
	string,
	unknown
>;
export type Out_setup_attempt_payment_method_details_bancontact = {
	bank_code?: string | null;
	bank_name?: string | null;
	bic?: string | null;
	generated_sepa_debit?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	generated_sepa_debit_mandate?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	iban_last4?: string | null;
	preferred_language?: ('de' | 'en' | 'fr' | 'nl' | (string & {})) | null;
	verified_name?: string | null;
} & Record<string, unknown>;
export type Out_setup_attempt_payment_method_details_blik = {
	buyer_id?: string | null;
} & Record<string, unknown>;
export type Out_setup_attempt_payment_method_details_boleto = Record<
	string,
	unknown
>;
export type Out_setup_attempt_payment_method_details_card = {
	brand?: string | null;
	checks?: D.Out_setup_attempt_payment_method_details_card_checks | null;
	country?: string | null;
	description?: string | null;
	exp_month?: number | null;
	exp_year?: number | null;
	fingerprint?: string | null;
	funding?: string | null;
	iin?: string | null;
	issuer?: string | null;
	last4?: string | null;
	moto?: boolean | null;
	network?: string | null;
	three_d_secure?: D.Out_three_d_secure_details | null;
	wallet?: D.Out_setup_attempt_payment_method_details_card_wallet | null;
} & Record<string, unknown>;
export type Out_setup_attempt_payment_method_details_card_checks = {
	address_line1_check?: string | null;
	address_postal_code_check?: string | null;
	cvc_check?: string | null;
} & Record<string, unknown>;
export type Out_setup_attempt_payment_method_details_card_present = {
	generated_card?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	offline?: D.Out_payment_method_details_card_present_offline | null;
} & Record<string, unknown>;
export type Out_setup_attempt_payment_method_details_card_wallet = {
	apple_pay?: D.Out_payment_method_details_card_wallet_apple_pay | null;
	google_pay?: D.Out_payment_method_details_card_wallet_google_pay | null;
	type?: 'apple_pay' | 'google_pay' | 'link' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_setup_attempt_payment_method_details_cashapp = Record<
	string,
	unknown
>;
export type Out_setup_attempt_payment_method_details_ideal = {
	bank?:
		| (
				| 'abn_amro'
				| 'adyen'
				| 'asn_bank'
				| 'bunq'
				| 'buut'
				| 'finom'
				| 'handelsbanken'
				| 'ing'
				| 'knab'
				| 'mollie'
				| 'moneyou'
				| 'n26'
				| 'nn'
				| 'rabobank'
				| 'regiobank'
				| 'revolut'
				| 'sns_bank'
				| 'triodos_bank'
				| 'van_lanschot'
				| 'yoursafe'
				| (string & {})
		  )
		| null;
	bic?:
		| (
				| 'ABNANL2A'
				| 'ADYBNL2A'
				| 'ASNBNL21'
				| 'BITSNL2A'
				| 'BUNQNL2A'
				| 'BUUTNL2A'
				| 'FNOMNL22'
				| 'FVLBNL22'
				| 'HANDNL2A'
				| 'INGBNL2A'
				| 'KNABNL2H'
				| 'MLLENL2A'
				| 'MOYONL21'
				| 'NNBANL2G'
				| 'NTSBDEB1'
				| 'RABONL2U'
				| 'RBRBNL21'
				| 'REVOIE23'
				| 'REVOLT21'
				| 'SNSBNL2A'
				| 'TRIONL2U'
				| (string & {})
		  )
		| null;
	generated_sepa_debit?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	generated_sepa_debit_mandate?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	iban_last4?: string | null;
	verified_name?: string | null;
} & Record<string, unknown>;
export type Out_setup_attempt_payment_method_details_kakao_pay = Record<
	string,
	unknown
>;
export type Out_setup_attempt_payment_method_details_klarna = Record<
	string,
	unknown
>;
export type Out_setup_attempt_payment_method_details_kr_card = Record<
	string,
	unknown
>;
export type Out_setup_attempt_payment_method_details_link = Record<
	string,
	unknown
>;
export type Out_setup_attempt_payment_method_details_naver_pay = {
	buyer_id?: string | null;
} & Record<string, unknown>;
export type Out_setup_attempt_payment_method_details_nz_bank_account = Record<
	string,
	unknown
>;
export type Out_setup_attempt_payment_method_details_paypal = Record<
	string,
	unknown
>;
export type Out_setup_attempt_payment_method_details_payto = Record<
	string,
	unknown
>;
export type Out_setup_attempt_payment_method_details_pix = {
	fingerprint?: string | null;
} & Record<string, unknown>;
export type Out_setup_attempt_payment_method_details_revolut_pay = Record<
	string,
	unknown
>;
export type Out_setup_attempt_payment_method_details_sepa_debit = Record<
	string,
	unknown
>;
export type Out_setup_attempt_payment_method_details_sofort = {
	bank_code?: string | null;
	bank_name?: string | null;
	bic?: string | null;
	generated_sepa_debit?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	generated_sepa_debit_mandate?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	iban_last4?: string | null;
	preferred_language?: ('de' | 'en' | 'fr' | 'nl' | (string & {})) | null;
	verified_name?: string | null;
} & Record<string, unknown>;
export type Out_setup_attempt_payment_method_details_twint = Record<
	string,
	unknown
>;
export type Out_setup_attempt_payment_method_details_upi = Record<
	string,
	unknown
>;
export type Out_setup_attempt_payment_method_details_us_bank_account = Record<
	string,
	unknown
>;
export type Out_setup_intent = {
	allowed_payment_method_types?: Array<
		| 'acss_debit'
		| 'affirm'
		| 'afterpay_clearpay'
		| 'alipay'
		| 'alma'
		| 'amazon_pay'
		| 'au_becs_debit'
		| 'bacs_debit'
		| 'bancontact'
		| 'billie'
		| 'bizum'
		| 'blik'
		| 'boku_promptpay'
		| 'boleto'
		| 'capchase_pay'
		| 'card'
		| 'card_present'
		| 'cashapp'
		| 'check_scan'
		| 'click_to_pay'
		| 'crypto'
		| 'customer_balance'
		| 'demo_pay'
		| 'duitnow'
		| 'dummy_auth_push'
		| 'dummy_passthrough_card'
		| 'edenred'
		| 'eps'
		| 'fpx'
		| 'gcash'
		| 'getbalance'
		| 'gift_card'
		| 'giropay'
		| 'gopay'
		| 'grabpay'
		| 'id_bank_transfer'
		| 'ideal'
		| 'interac_present'
		| 'kakao_pay'
		| 'klarna'
		| 'knet'
		| 'konbini'
		| 'kr_card'
		| 'kr_market'
		| 'kriya'
		| 'link'
		| 'mb_way'
		| 'mobilepay'
		| 'momo'
		| 'mondu'
		| 'multibanco'
		| 'naver_pay'
		| 'netbanking'
		| 'ng_bank'
		| 'ng_bank_transfer'
		| 'ng_card'
		| 'ng_market'
		| 'ng_ussd'
		| 'ng_wallet'
		| 'nz_bank_account'
		| 'octopus'
		| 'oxxo'
		| 'p24'
		| 'paper_check'
		| 'pay_by_bank'
		| 'payco'
		| 'paynow'
		| 'paypal'
		| 'paypay'
		| 'payto'
		| 'pix'
		| 'promptpay'
		| 'qris'
		| 'rechnung'
		| 'revolut_pay'
		| 'samsung_pay'
		| 'satispay'
		| 'scalapay'
		| 'sepa_debit'
		| 'sequra'
		| 'shop_pay'
		| 'shopeepay'
		| 'sofort'
		| 'south_korea_market'
		| 'stripe_balance'
		| 'sunbit'
		| 'swish'
		| 'tamara'
		| 'test_pay'
		| 'touch_n_go'
		| 'truemoney'
		| 'twint'
		| 'upi'
		| 'us_bank_account'
		| 'us_cash_voucher'
		| 'vipps'
		| 'wechat_pay'
		| 'wero'
		| 'zip'
		| (string & {})
		| null
	> | null;
	application?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	attach_to_self?: boolean | null;
	automatic_payment_methods?: D.Out_payment_flows_automatic_payment_methods_setup_intent | null;
	cancellation_reason?:
		| ('abandoned' | 'duplicate' | 'requested_by_customer' | (string & {}))
		| null;
	client_secret?: string | null;
	created?: number | null;
	customer?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	customer_account?: string | null;
	description?: string | null;
	excluded_payment_method_types?: Array<
		| 'acss_debit'
		| 'affirm'
		| 'afterpay_clearpay'
		| 'alipay'
		| 'alma'
		| 'amazon_pay'
		| 'au_becs_debit'
		| 'bacs_debit'
		| 'bancontact'
		| 'billie'
		| 'bizum'
		| 'blik'
		| 'boleto'
		| 'card'
		| 'cashapp'
		| 'crypto'
		| 'customer_balance'
		| 'eps'
		| 'fpx'
		| 'giropay'
		| 'grabpay'
		| 'ideal'
		| 'kakao_pay'
		| 'klarna'
		| 'konbini'
		| 'kr_card'
		| 'mb_way'
		| 'mobilepay'
		| 'multibanco'
		| 'naver_pay'
		| 'nz_bank_account'
		| 'oxxo'
		| 'p24'
		| 'pay_by_bank'
		| 'payco'
		| 'paynow'
		| 'paypal'
		| 'paypay'
		| 'payto'
		| 'pix'
		| 'promptpay'
		| 'revolut_pay'
		| 'samsung_pay'
		| 'satispay'
		| 'scalapay'
		| 'sepa_debit'
		| 'sequra'
		| 'sofort'
		| 'sunbit'
		| 'swish'
		| 'twint'
		| 'upi'
		| 'us_bank_account'
		| 'wechat_pay'
		| 'zip'
		| (string & {})
		| null
	> | null;
	flow_directions?: Array<'inbound' | 'outbound' | (string & {}) | null> | null;
	id?: string | null;
	last_setup_error?: D.Out_api_errors | null;
	latest_attempt?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	livemode?: boolean | null;
	managed_payments?: D.Out_smor_resource_managed_payments | null;
	mandate?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	metadata?: Record<string, string> | null;
	next_action?: D.Out_setup_intent_next_action | null;
	object?: 'setup_intent' | (string & {}) | null;
	on_behalf_of?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	payment_method?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	payment_method_configuration_details?: D.Out_payment_method_config_biz_payment_method_configuration_details | null;
	payment_method_options?: D.Out_setup_intent_payment_method_options | null;
	payment_method_types?: Array<string | null> | null;
	single_use_mandate?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	status?:
		| 'canceled'
		| 'processing'
		| 'requires_action'
		| 'requires_confirmation'
		| 'requires_payment_method'
		| 'succeeded'
		| (string & {})
		| null;
	usage?: string | null;
} & Record<string, unknown>;
export type Out_setup_intent_next_action = {
	blik_authorize?: D.Out_payment_intent_next_action_blik_authorize | null;
	cashapp_handle_redirect_or_display_qr_code?: D.Out_payment_intent_next_action_cashapp_handle_redirect_or_display_qr_code | null;
	pix_display_qr_code?: D.Out_setup_intent_next_action_pix_display_qr_code | null;
	redirect_to_url?: D.Out_setup_intent_next_action_redirect_to_url | null;
	type?: string | null;
	upi_handle_redirect_or_display_qr_code?: D.Out_payment_intent_next_action_upi_handle_redirect_or_display_qr_code | null;
	use_stripe_sdk?: Record<string, unknown> | null;
	verify_with_microdeposits?: D.Out_setup_intent_next_action_verify_with_microdeposits | null;
} & Record<string, unknown>;
export type Out_setup_intent_next_action_pix_display_qr_code = {
	data?: string | null;
	expires_at?: number | null;
	hosted_instructions_url?: string | null;
	image_url_png?: string | null;
	image_url_svg?: string | null;
} & Record<string, unknown>;
export type Out_setup_intent_next_action_redirect_to_url = {
	return_url?: string | null;
	url?: string | null;
} & Record<string, unknown>;
export type Out_setup_intent_next_action_verify_with_microdeposits = {
	arrival_date?: number | null;
	hosted_verification_url?: string | null;
	microdeposit_type?: ('amounts' | 'descriptor_code' | (string & {})) | null;
} & Record<string, unknown>;
export type Out_setup_intent_payment_method_options = {
	acss_debit?: D.Out_setup_intent_payment_method_options_acss_debit | null;
	amazon_pay?: D.Out_setup_intent_payment_method_options_amazon_pay | null;
	bacs_debit?: D.Out_setup_intent_payment_method_options_bacs_debit | null;
	bizum?: D.Out_setup_intent_payment_method_options_bizum | null;
	blik?: D.Out_setup_intent_payment_method_options_blik | null;
	card?: D.Out_setup_intent_payment_method_options_card | null;
	card_present?: D.Out_setup_intent_payment_method_options_card_present | null;
	klarna?: D.Out_setup_intent_payment_method_options_klarna | null;
	link?: D.Out_setup_intent_payment_method_options_link | null;
	paypal?: D.Out_setup_intent_payment_method_options_paypal | null;
	payto?: D.Out_setup_intent_payment_method_options_payto | null;
	pix?: D.Out_setup_intent_payment_method_options_pix | null;
	sepa_debit?: D.Out_setup_intent_payment_method_options_sepa_debit | null;
	upi?: D.Out_setup_intent_payment_method_options_upi | null;
	us_bank_account?: D.Out_setup_intent_payment_method_options_us_bank_account | null;
} & Record<string, unknown>;
export type Out_setup_intent_payment_method_options_acss_debit = {
	currency?: ('cad' | 'usd' | (string & {})) | null;
	mandate_options?: D.Out_setup_intent_payment_method_options_mandate_options_acss_debit | null;
	verification_method?:
		| 'automatic'
		| 'instant'
		| 'microdeposits'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_setup_intent_payment_method_options_amazon_pay = Record<
	string,
	unknown
>;
export type Out_setup_intent_payment_method_options_bacs_debit = {
	mandate_options?: D.Out_setup_intent_payment_method_options_mandate_options_bacs_debit | null;
} & Record<string, unknown>;
export type Out_setup_intent_payment_method_options_bizum = Record<
	string,
	unknown
>;
export type Out_setup_intent_payment_method_options_blik = {
	mandate_options?: D.Out_setup_intent_payment_method_options_mandate_options_blik | null;
} & Record<string, unknown>;
export type Out_setup_intent_payment_method_options_card = {
	mandate_options?: D.Out_setup_intent_payment_method_options_card_mandate_options | null;
	network?:
		| (
				| 'amex'
				| 'cartes_bancaires'
				| 'diners'
				| 'discover'
				| 'eftpos_au'
				| 'girocard'
				| 'interac'
				| 'jcb'
				| 'link'
				| 'mastercard'
				| 'unionpay'
				| 'unknown'
				| 'visa'
				| (string & {})
		  )
		| null;
	request_three_d_secure?:
		| ('any' | 'automatic' | 'challenge' | (string & {}))
		| null;
	setup_credential_usage?:
		| 'installment'
		| 'recurring'
		| 'unscheduled'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_setup_intent_payment_method_options_card_mandate_options = {
	amount?: number | null;
	amount_type?: 'fixed' | 'maximum' | (string & {}) | null;
	currency?: string | null;
	description?: string | null;
	end_date?: number | null;
	interval?:
		| 'day'
		| 'month'
		| 'sporadic'
		| 'week'
		| 'year'
		| (string & {})
		| null;
	interval_count?: number | null;
	reference?: string | null;
	start_date?: number | null;
	supported_types?: Array<'india' | (string & {}) | null> | null;
} & Record<string, unknown>;
export type Out_setup_intent_payment_method_options_card_present = Record<
	string,
	unknown
>;
export type Out_setup_intent_payment_method_options_klarna = {
	currency?: string | null;
	preferred_locale?: string | null;
} & Record<string, unknown>;
export type Out_setup_intent_payment_method_options_link = {
	persistent_token?: string | null;
} & Record<string, unknown>;
export type Out_setup_intent_payment_method_options_mandate_options_acss_debit =
	{
		custom_mandate_url?: string | null;
		default_for?: Array<
			'invoice' | 'subscription' | (string & {}) | null
		> | null;
		interval_description?: string | null;
		payment_schedule?:
			| ('combined' | 'interval' | 'sporadic' | (string & {}))
			| null;
		transaction_type?: ('business' | 'personal' | (string & {})) | null;
	} & Record<string, unknown>;
export type Out_setup_intent_payment_method_options_mandate_options_bacs_debit =
	{
		reference_prefix?: string | null;
	} & Record<string, unknown>;
export type Out_setup_intent_payment_method_options_mandate_options_blik = {
	expires_at?: number | null;
	type?: ('off_session' | (string & {})) | null;
} & Record<string, unknown>;
export type Out_setup_intent_payment_method_options_mandate_options_payto = {
	amount?: number | null;
	amount_type?: ('fixed' | 'maximum' | (string & {})) | null;
	end_date?: string | null;
	payment_schedule?:
		| (
				| 'adhoc'
				| 'annual'
				| 'daily'
				| 'fortnightly'
				| 'monthly'
				| 'quarterly'
				| 'semi_annual'
				| 'weekly'
				| (string & {})
		  )
		| null;
	payments_per_period?: number | null;
	purpose?:
		| (
				| 'dependant_support'
				| 'government'
				| 'loan'
				| 'mortgage'
				| 'other'
				| 'pension'
				| 'personal'
				| 'retail'
				| 'salary'
				| 'tax'
				| 'utility'
				| (string & {})
		  )
		| null;
	start_date?: string | null;
} & Record<string, unknown>;
export type Out_setup_intent_payment_method_options_mandate_options_sepa_debit =
	{
		reference_prefix?: string | null;
	} & Record<string, unknown>;
export type Out_setup_intent_payment_method_options_paypal = {
	billing_agreement_id?: string | null;
} & Record<string, unknown>;
export type Out_setup_intent_payment_method_options_payto = {
	mandate_options?: D.Out_setup_intent_payment_method_options_mandate_options_payto | null;
} & Record<string, unknown>;
export type Out_setup_intent_payment_method_options_pix = {
	mandate_options?: D.Out_payment_method_options_mandate_options_pix | null;
} & Record<string, unknown>;
export type Out_setup_intent_payment_method_options_sepa_debit = {
	mandate_options?: D.Out_setup_intent_payment_method_options_mandate_options_sepa_debit | null;
} & Record<string, unknown>;
export type Out_setup_intent_payment_method_options_upi = {
	mandate_options?: D.Out_payment_method_options_mandate_options_upi | null;
} & Record<string, unknown>;
export type Out_setup_intent_payment_method_options_us_bank_account = {
	financial_connections?: D.Out_linked_account_options_common | null;
	mandate_options?: D.Out_payment_method_options_us_bank_account_mandate_options | null;
	verification_method?:
		| 'automatic'
		| 'instant'
		| 'microdeposits'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_shipping = {
	address?: D.Out_address | null;
	carrier?: string | null;
	name?: string | null;
	phone?: string | null;
	tracking_number?: string | null;
} & Record<string, unknown>;
export type Out_shipping_rate = {
	active?: boolean | null;
	created?: number | null;
	delivery_estimate?: D.Out_shipping_rate_delivery_estimate | null;
	display_name?: string | null;
	fixed_amount?: D.Out_shipping_rate_fixed_amount | null;
	id?: string | null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	object?: 'shipping_rate' | (string & {}) | null;
	tax_behavior?:
		| ('exclusive' | 'inclusive' | 'unspecified' | (string & {}))
		| null;
	tax_code?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	type?: 'fixed_amount' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_shipping_rate_currency_option = {
	amount?: number | null;
	tax_behavior?:
		| 'exclusive'
		| 'inclusive'
		| 'unspecified'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_shipping_rate_delivery_estimate = {
	maximum?: D.Out_shipping_rate_delivery_estimate_bound | null;
	minimum?: D.Out_shipping_rate_delivery_estimate_bound | null;
} & Record<string, unknown>;
export type Out_shipping_rate_delivery_estimate_bound = {
	unit?:
		| 'business_day'
		| 'day'
		| 'hour'
		| 'month'
		| 'week'
		| (string & {})
		| null;
	value?: number | null;
} & Record<string, unknown>;
export type Out_shipping_rate_fixed_amount = {
	amount?: number | null;
	currency?: string | null;
	currency_options?: Record<string, D.Out_shipping_rate_currency_option> | null;
} & Record<string, unknown>;
export type Out_sigma_scheduled_query_run_error = {
	message?: string | null;
} & Record<string, unknown>;
export type Out_smor_resource_managed_payments = {
	enabled?: boolean | null;
} & Record<string, unknown>;
export type Out_source = {
	ach_credit_transfer?: D.Out_source_type_ach_credit_transfer | null;
	ach_debit?: D.Out_source_type_ach_debit | null;
	acss_debit?: D.Out_source_type_acss_debit | null;
	alipay?: D.Out_source_type_alipay | null;
	allow_redisplay?:
		| ('always' | 'limited' | 'unspecified' | (string & {}))
		| null;
	amount?: number | null;
	au_becs_debit?: D.Out_source_type_au_becs_debit | null;
	bancontact?: D.Out_source_type_bancontact | null;
	card?: D.Out_source_type_card | null;
	card_present?: D.Out_source_type_card_present | null;
	client_secret?: string | null;
	code_verification?: D.Out_source_code_verification_flow | null;
	created?: number | null;
	currency?: string | null;
	customer?: string | null;
	eps?: D.Out_source_type_eps | null;
	flow?: string | null;
	giropay?: D.Out_source_type_giropay | null;
	id?: string | null;
	ideal?: D.Out_source_type_ideal | null;
	klarna?: D.Out_source_type_klarna | null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	multibanco?: D.Out_source_type_multibanco | null;
	object?: 'source' | (string & {}) | null;
	owner?: D.Out_source_owner | null;
	p24?: D.Out_source_type_p24 | null;
	receiver?: D.Out_source_receiver_flow | null;
	redirect?: D.Out_source_redirect_flow | null;
	sepa_credit_transfer?: D.Out_source_type_sepa_credit_transfer | null;
	sepa_debit?: D.Out_source_type_sepa_debit | null;
	sofort?: D.Out_source_type_sofort | null;
	source_order?: D.Out_source_order | null;
	statement_descriptor?: string | null;
	status?: string | null;
	three_d_secure?: D.Out_source_type_three_d_secure | null;
	type?:
		| 'ach_credit_transfer'
		| 'ach_debit'
		| 'acss_debit'
		| 'alipay'
		| 'au_becs_debit'
		| 'bancontact'
		| 'card'
		| 'card_present'
		| 'eps'
		| 'giropay'
		| 'ideal'
		| 'klarna'
		| 'multibanco'
		| 'p24'
		| 'sepa_credit_transfer'
		| 'sepa_debit'
		| 'sofort'
		| 'three_d_secure'
		| 'wechat'
		| (string & {})
		| null;
	usage?: string | null;
	wechat?: D.Out_source_type_wechat | null;
} & Record<string, unknown>;
export type Out_source_code_verification_flow = {
	attempts_remaining?: number | null;
	status?: string | null;
} & Record<string, unknown>;
export type Out_source_order = {
	amount?: number | null;
	currency?: string | null;
	email?: string | null;
	items?: Array<D.Out_source_order_item | null> | null;
	shipping?: D.Out_shipping | null;
} & Record<string, unknown>;
export type Out_source_order_item = {
	amount?: number | null;
	currency?: string | null;
	description?: string | null;
	parent?: string | null;
	quantity?: number | null;
	type?: string | null;
} & Record<string, unknown>;
export type Out_source_owner = {
	address?: D.Out_address | null;
	email?: string | null;
	name?: string | null;
	phone?: string | null;
	verified_address?: D.Out_address | null;
	verified_email?: string | null;
	verified_name?: string | null;
	verified_phone?: string | null;
} & Record<string, unknown>;
export type Out_source_receiver_flow = {
	address?: string | null;
	amount_charged?: number | null;
	amount_received?: number | null;
	amount_returned?: number | null;
	refund_attributes_method?: string | null;
	refund_attributes_status?: string | null;
} & Record<string, unknown>;
export type Out_source_redirect_flow = {
	failure_reason?: string | null;
	return_url?: string | null;
	status?: string | null;
	url?: string | null;
} & Record<string, unknown>;
export type Out_source_transaction = {
	ach_credit_transfer?: D.Out_source_transaction_ach_credit_transfer_data | null;
	amount?: number | null;
	chf_credit_transfer?: D.Out_source_transaction_chf_credit_transfer_data | null;
	created?: number | null;
	currency?: string | null;
	gbp_credit_transfer?: D.Out_source_transaction_gbp_credit_transfer_data | null;
	id?: string | null;
	livemode?: boolean | null;
	object?: 'source_transaction' | (string & {}) | null;
	paper_check?: D.Out_source_transaction_paper_check_data | null;
	sepa_credit_transfer?: D.Out_source_transaction_sepa_credit_transfer_data | null;
	source?: string | null;
	status?: string | null;
	type?:
		| 'ach_credit_transfer'
		| 'ach_debit'
		| 'alipay'
		| 'bancontact'
		| 'card'
		| 'card_present'
		| 'eps'
		| 'giropay'
		| 'ideal'
		| 'klarna'
		| 'multibanco'
		| 'p24'
		| 'sepa_debit'
		| 'sofort'
		| 'three_d_secure'
		| 'wechat'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_source_transaction_ach_credit_transfer_data = {
	customer_data?: string | null;
	fingerprint?: string | null;
	last4?: string | null;
	routing_number?: string | null;
} & Record<string, unknown>;
export type Out_source_transaction_chf_credit_transfer_data = {
	reference?: string | null;
	sender_address_country?: string | null;
	sender_address_line1?: string | null;
	sender_iban?: string | null;
	sender_name?: string | null;
} & Record<string, unknown>;
export type Out_source_transaction_gbp_credit_transfer_data = {
	fingerprint?: string | null;
	funding_method?: string | null;
	last4?: string | null;
	reference?: string | null;
	sender_account_number?: string | null;
	sender_name?: string | null;
	sender_sort_code?: string | null;
} & Record<string, unknown>;
export type Out_source_transaction_paper_check_data = {
	available_at?: string | null;
	invoices?: string | null;
} & Record<string, unknown>;
export type Out_source_transaction_sepa_credit_transfer_data = {
	reference?: string | null;
	sender_iban?: string | null;
	sender_name?: string | null;
} & Record<string, unknown>;
export type Out_source_type_ach_credit_transfer = {
	account_number?: string | null;
	bank_name?: string | null;
	fingerprint?: string | null;
	refund_account_holder_name?: string | null;
	refund_account_holder_type?: string | null;
	refund_routing_number?: string | null;
	routing_number?: string | null;
	swift_code?: string | null;
} & Record<string, unknown>;
export type Out_source_type_ach_debit = {
	bank_name?: string | null;
	country?: string | null;
	fingerprint?: string | null;
	last4?: string | null;
	routing_number?: string | null;
	type?: string | null;
} & Record<string, unknown>;
export type Out_source_type_acss_debit = {
	bank_address_city?: string | null;
	bank_address_line_1?: string | null;
	bank_address_line_2?: string | null;
	bank_address_postal_code?: string | null;
	bank_name?: string | null;
	category?: string | null;
	country?: string | null;
	fingerprint?: string | null;
	last4?: string | null;
	routing_number?: string | null;
} & Record<string, unknown>;
export type Out_source_type_alipay = {
	data_string?: string | null;
	native_url?: string | null;
	statement_descriptor?: string | null;
} & Record<string, unknown>;
export type Out_source_type_au_becs_debit = {
	bsb_number?: string | null;
	fingerprint?: string | null;
	last4?: string | null;
} & Record<string, unknown>;
export type Out_source_type_bancontact = {
	bank_code?: string | null;
	bank_name?: string | null;
	bic?: string | null;
	iban_last4?: string | null;
	preferred_language?: string | null;
	statement_descriptor?: string | null;
} & Record<string, unknown>;
export type Out_source_type_card = {
	address_line1_check?: string | null;
	address_zip_check?: string | null;
	brand?: string | null;
	country?: string | null;
	cvc_check?: string | null;
	description?: string | null;
	dynamic_last4?: string | null;
	exp_month?: number | null;
	exp_year?: number | null;
	fingerprint?: string | null;
	funding?: string | null;
	iin?: string | null;
	issuer?: string | null;
	last4?: string | null;
	name?: string | null;
	three_d_secure?: string | null;
	tokenization_method?: string | null;
} & Record<string, unknown>;
export type Out_source_type_card_present = {
	application_cryptogram?: string | null;
	application_preferred_name?: string | null;
	authorization_code?: string | null;
	authorization_response_code?: string | null;
	brand?: string | null;
	country?: string | null;
	cvm_type?: string | null;
	data_type?: string | null;
	dedicated_file_name?: string | null;
	description?: string | null;
	emv_auth_data?: string | null;
	evidence_customer_signature?: string | null;
	evidence_transaction_certificate?: string | null;
	exp_month?: number | null;
	exp_year?: number | null;
	fingerprint?: string | null;
	funding?: string | null;
	iin?: string | null;
	issuer?: string | null;
	last4?: string | null;
	pos_device_id?: string | null;
	pos_entry_mode?: string | null;
	read_method?: string | null;
	reader?: string | null;
	terminal_verification_results?: string | null;
	transaction_status_information?: string | null;
} & Record<string, unknown>;
export type Out_source_type_eps = {
	reference?: string | null;
	statement_descriptor?: string | null;
} & Record<string, unknown>;
export type Out_source_type_giropay = {
	bank_code?: string | null;
	bank_name?: string | null;
	bic?: string | null;
	statement_descriptor?: string | null;
} & Record<string, unknown>;
export type Out_source_type_ideal = {
	bank?: string | null;
	bic?: string | null;
	iban_last4?: string | null;
	statement_descriptor?: string | null;
} & Record<string, unknown>;
export type Out_source_type_klarna = {
	background_image_url?: string | null;
	client_token?: string | null;
	first_name?: string | null;
	last_name?: string | null;
	locale?: string | null;
	logo_url?: string | null;
	page_title?: string | null;
	pay_later_asset_urls_descriptive?: string | null;
	pay_later_asset_urls_standard?: string | null;
	pay_later_name?: string | null;
	pay_later_redirect_url?: string | null;
	pay_now_asset_urls_descriptive?: string | null;
	pay_now_asset_urls_standard?: string | null;
	pay_now_name?: string | null;
	pay_now_redirect_url?: string | null;
	pay_over_time_asset_urls_descriptive?: string | null;
	pay_over_time_asset_urls_standard?: string | null;
	pay_over_time_name?: string | null;
	pay_over_time_redirect_url?: string | null;
	payment_method_categories?: string | null;
	purchase_country?: string | null;
	purchase_type?: string | null;
	redirect_url?: string | null;
	shipping_delay?: number | null;
	shipping_first_name?: string | null;
	shipping_last_name?: string | null;
} & Record<string, unknown>;
export type Out_source_type_multibanco = {
	entity?: string | null;
	reference?: string | null;
	refund_account_holder_address_city?: string | null;
	refund_account_holder_address_country?: string | null;
	refund_account_holder_address_line1?: string | null;
	refund_account_holder_address_line2?: string | null;
	refund_account_holder_address_postal_code?: string | null;
	refund_account_holder_address_state?: string | null;
	refund_account_holder_name?: string | null;
	refund_iban?: string | null;
} & Record<string, unknown>;
export type Out_source_type_p24 = {
	reference?: string | null;
} & Record<string, unknown>;
export type Out_source_type_sepa_credit_transfer = {
	bank_name?: string | null;
	bic?: string | null;
	iban?: string | null;
	refund_account_holder_address_city?: string | null;
	refund_account_holder_address_country?: string | null;
	refund_account_holder_address_line1?: string | null;
	refund_account_holder_address_line2?: string | null;
	refund_account_holder_address_postal_code?: string | null;
	refund_account_holder_address_state?: string | null;
	refund_account_holder_name?: string | null;
	refund_iban?: string | null;
} & Record<string, unknown>;
export type Out_source_type_sepa_debit = {
	bank_code?: string | null;
	branch_code?: string | null;
	country?: string | null;
	fingerprint?: string | null;
	last4?: string | null;
	mandate_reference?: string | null;
	mandate_url?: string | null;
} & Record<string, unknown>;
export type Out_source_type_sofort = {
	bank_code?: string | null;
	bank_name?: string | null;
	bic?: string | null;
	country?: string | null;
	iban_last4?: string | null;
	preferred_language?: string | null;
	statement_descriptor?: string | null;
} & Record<string, unknown>;
export type Out_source_type_three_d_secure = {
	address_line1_check?: string | null;
	address_zip_check?: string | null;
	authenticated?: boolean | null;
	brand?: string | null;
	card?: string | null;
	country?: string | null;
	customer?: string | null;
	cvc_check?: string | null;
	description?: string | null;
	dynamic_last4?: string | null;
	exp_month?: number | null;
	exp_year?: number | null;
	fingerprint?: string | null;
	funding?: string | null;
	iin?: string | null;
	issuer?: string | null;
	last4?: string | null;
	name?: string | null;
	three_d_secure?: string | null;
	tokenization_method?: string | null;
} & Record<string, unknown>;
export type Out_source_type_wechat = {
	prepay_id?: string | null;
	qr_code_url?: string | null;
	statement_descriptor?: string | null;
} & Record<string, unknown>;
export type Out_stackable_discount_with_discount_settings = {
	coupon?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	discount?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	promotion_code?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
} & Record<string, unknown>;
export type Out_stackable_discount_with_discount_settings_and_discount_end = {
	coupon?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	discount?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	promotion_code?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
} & Record<string, unknown>;
export type Out_subscription = {
	application?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	application_fee_percent?: number | null;
	automatic_tax?: D.Out_subscription_automatic_tax | null;
	billing_cycle_anchor?: number | null;
	billing_cycle_anchor_config?: D.Out_subscriptions_resource_billing_cycle_anchor_config | null;
	billing_mode?: D.Out_subscriptions_resource_billing_mode | null;
	billing_schedules?: Array<D.Out_subscriptions_resource_billing_schedules | null> | null;
	billing_thresholds?: D.Out_subscription_billing_thresholds | null;
	cancel_at?: number | null;
	cancel_at_period_end?: boolean | null;
	canceled_at?: number | null;
	cancellation_details?: D.Out_cancellation_details | null;
	collection_method?:
		| 'charge_automatically'
		| 'send_invoice'
		| (string & {})
		| null;
	created?: number | null;
	currency?: string | null;
	customer?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	customer_account?: string | null;
	days_until_due?: number | null;
	default_payment_method?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	default_source?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	default_tax_rates?: Array<D.Out_tax_rate | null> | null;
	description?: string | null;
	discounts?: Array<
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	ended_at?: number | null;
	id?: string | null;
	invoice_settings?: D.Out_subscriptions_resource_subscription_invoice_settings | null;
	items?:
		| ({
				data?: Array<D.Out_subscription_item | null> | null;
				has_more?: boolean | null;
				object?: 'list' | (string & {}) | null;
				url?: string | null;
		  } & Record<string, unknown>)
		| null;
	latest_invoice?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	livemode?: boolean | null;
	managed_payments?: D.Out_smor_resource_managed_payments | null;
	metadata?: Record<string, string> | null;
	next_pending_invoice_item_invoice?: number | null;
	object?: 'subscription' | (string & {}) | null;
	on_behalf_of?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	pause_collection?: D.Out_subscriptions_resource_pause_collection | null;
	payment_settings?: D.Out_subscriptions_resource_payment_settings | null;
	pending_invoice_item_interval?: D.Out_subscription_pending_invoice_item_interval | null;
	pending_setup_intent?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	pending_update?: D.Out_subscriptions_resource_pending_update | null;
	presentment_details?: D.Out_subscriptions_resource_subscription_presentment_details | null;
	schedule?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	start_date?: number | null;
	status?:
		| 'active'
		| 'canceled'
		| 'incomplete'
		| 'incomplete_expired'
		| 'past_due'
		| 'paused'
		| 'trialing'
		| 'unpaid'
		| (string & {})
		| null;
	status_details?: D.Out_subscriptions_resource_status_details_public | null;
	test_clock?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	transfer_data?: D.Out_subscription_transfer_data | null;
	trial_end?: number | null;
	trial_settings?: D.Out_subscriptions_resource_trial_settings_trial_settings | null;
	trial_start?: number | null;
} & Record<string, unknown>;
export type Out_subscription_automatic_tax = {
	disabled_reason?: ('requires_location_inputs' | (string & {})) | null;
	enabled?: boolean | null;
	liability?: D.Out_connect_account_reference | null;
} & Record<string, unknown>;
export type Out_subscription_billing_thresholds = {
	amount_gte?: number | null;
	reset_billing_cycle_anchor?: boolean | null;
} & Record<string, unknown>;
export type Out_subscription_item = {
	billed_until?: number | null;
	billing_thresholds?: D.Out_subscription_item_billing_thresholds | null;
	created?: number | null;
	current_period_end?: number | null;
	current_period_start?: number | null;
	current_trial?: D.Out_subscriptions_trials_resource_current_trial | null;
	discounts?: Array<
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	id?: string | null;
	metadata?: Record<string, string> | null;
	object?: 'subscription_item' | (string & {}) | null;
	plan?: D.Out_plan | null;
	price?: D.Out_price | null;
	quantity?: number | null;
	subscription?: string | null;
	tax_rates?: Array<D.Out_tax_rate | null> | null;
} & Record<string, unknown>;
export type Out_subscription_item_billing_thresholds = {
	usage_gte?: number | null;
} & Record<string, unknown>;
export type Out_subscription_payment_method_options_billie = {
	company_details?: D.Out_subscription_payment_method_options_billie_company_details | null;
} & Record<string, unknown>;
export type Out_subscription_payment_method_options_billie_company_details = {
	registered_address?: D.Out_subscription_payment_method_options_billie_company_details_registered_address | null;
	registered_name?: string | null;
	registration_number?: string | null;
	registration_type?:
		| 'ch_ein'
		| 'de_hrb'
		| 'dk_cvr'
		| 'es_cif'
		| 'fi_tunnus'
		| 'fr_siren'
		| 'fr_siret'
		| 'it_rea'
		| 'nl_kvk'
		| 'no_org_number'
		| 'no_pno'
		| 'se_org_number'
		| 'se_pno'
		| 'uk_crn'
		| (string & {})
		| null;
	vat?: string | null;
} & Record<string, unknown>;
export type Out_subscription_payment_method_options_billie_company_details_registered_address =
	{
		city?: string | null;
		country?: string | null;
		line1?: string | null;
		line2?: string | null;
		postal_code?: string | null;
		state?: string | null;
	} & Record<string, unknown>;
export type Out_subscription_payment_method_options_blik = {
	mandate_options?: D.Out_subscription_payment_method_options_mandate_options_blik | null;
} & Record<string, unknown>;
export type Out_subscription_payment_method_options_card = {
	mandate_options?: D.Out_invoice_mandate_options_card | null;
	network?:
		| (
				| 'amex'
				| 'cartes_bancaires'
				| 'diners'
				| 'discover'
				| 'eftpos_au'
				| 'girocard'
				| 'interac'
				| 'jcb'
				| 'link'
				| 'mastercard'
				| 'unionpay'
				| 'unknown'
				| 'visa'
				| (string & {})
		  )
		| null;
	request_three_d_secure?:
		| ('any' | 'automatic' | 'challenge' | (string & {}))
		| null;
} & Record<string, unknown>;
export type Out_subscription_payment_method_options_mandate_options_blik = {
	expires_at?: number | null;
} & Record<string, unknown>;
export type Out_subscription_payment_method_options_mandate_options_pix = {
	amount?: number | null;
	amount_includes_iof?: ('always' | 'never' | (string & {})) | null;
	end_date?: string | null;
	payment_schedule?:
		| (
				| 'halfyearly'
				| 'monthly'
				| 'quarterly'
				| 'weekly'
				| 'yearly'
				| (string & {})
		  )
		| null;
} & Record<string, unknown>;
export type Out_subscription_payment_method_options_pix = {
	expires_after_seconds?: number | null;
	mandate_options?: D.Out_subscription_payment_method_options_mandate_options_pix | null;
} & Record<string, unknown>;
export type Out_subscription_payment_method_options_sepa_debit = Record<
	string,
	unknown
>;
export type Out_subscription_payment_method_options_upi = {
	mandate_options?: D.Out_invoice_payment_method_options_mandate_options_upi | null;
} & Record<string, unknown>;
export type Out_subscription_pending_invoice_item_interval = {
	interval?: 'day' | 'month' | 'week' | 'year' | (string & {}) | null;
	interval_count?: number | null;
} & Record<string, unknown>;
export type Out_subscription_schedule = {
	application?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	billing_mode?: D.Out_subscriptions_resource_billing_mode | null;
	canceled_at?: number | null;
	completed_at?: number | null;
	created?: number | null;
	current_phase?: D.Out_subscription_schedule_current_phase | null;
	customer?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	customer_account?: string | null;
	default_settings?: D.Out_subscription_schedules_resource_default_settings | null;
	end_behavior?: 'cancel' | 'none' | 'release' | 'renew' | (string & {}) | null;
	id?: string | null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	object?: 'subscription_schedule' | (string & {}) | null;
	pause_schedules?: Array<D.Out_subscription_schedules_resource_pause_schedule | null> | null;
	phases?: Array<D.Out_subscription_schedule_phase_configuration | null> | null;
	released_at?: number | null;
	released_subscription?: string | null;
	status?:
		| 'active'
		| 'canceled'
		| 'completed'
		| 'not_started'
		| 'released'
		| (string & {})
		| null;
	subscription?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	test_clock?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
} & Record<string, unknown>;
export type Out_subscription_schedule_add_invoice_item = {
	discountable?: boolean | null;
	discounts?: Array<D.Out_discounts_resource_stackable_discount_with_discount_end | null> | null;
	metadata?: Record<string, string> | null;
	period?: D.Out_subscription_schedule_add_invoice_item_period | null;
	price?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	quantity?: number | null;
	tax_rates?: Array<D.Out_tax_rate | null> | null;
} & Record<string, unknown>;
export type Out_subscription_schedule_add_invoice_item_period = {
	end?: D.Out_subscription_schedules_resource_invoice_item_period_resource_period_end | null;
	start?: D.Out_subscription_schedules_resource_invoice_item_period_resource_period_start | null;
} & Record<string, unknown>;
export type Out_subscription_schedule_configuration_item = {
	billing_thresholds?: D.Out_subscription_item_billing_thresholds | null;
	discounts?: Array<D.Out_stackable_discount_with_discount_settings | null> | null;
	metadata?: Record<string, string> | null;
	plan?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	price?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	quantity?: number | null;
	tax_rates?: Array<D.Out_tax_rate | null> | null;
} & Record<string, unknown>;
export type Out_subscription_schedule_current_phase = {
	end_date?: number | null;
	start_date?: number | null;
} & Record<string, unknown>;
export type Out_subscription_schedule_phase_configuration = {
	add_invoice_items?: Array<D.Out_subscription_schedule_add_invoice_item | null> | null;
	application_fee_percent?: number | null;
	automatic_tax?: D.Out_schedules_phase_automatic_tax | null;
	billing_cycle_anchor?: ('automatic' | 'phase_start' | (string & {})) | null;
	billing_thresholds?: D.Out_subscription_billing_thresholds | null;
	collection_method?:
		| ('charge_automatically' | 'send_invoice' | (string & {}))
		| null;
	currency?: string | null;
	default_payment_method?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	default_tax_rates?: Array<D.Out_tax_rate | null> | null;
	description?: string | null;
	discounts?: Array<D.Out_stackable_discount_with_discount_settings_and_discount_end | null> | null;
	end_date?: number | null;
	invoice_settings?: D.Out_invoice_setting_subscription_schedule_phase_setting | null;
	items?: Array<D.Out_subscription_schedule_configuration_item | null> | null;
	metadata?: Record<string, string> | null;
	on_behalf_of?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	proration_behavior?:
		| 'always_invoice'
		| 'create_prorations'
		| 'none'
		| (string & {})
		| null;
	start_date?: number | null;
	transfer_data?: D.Out_subscription_transfer_data | null;
	trial?: boolean | null;
	trial_end?: number | null;
} & Record<string, unknown>;
export type Out_subscription_schedules_resource_default_settings = {
	application_fee_percent?: number | null;
	automatic_tax?: D.Out_subscription_schedules_resource_default_settings_automatic_tax | null;
	billing_cycle_anchor?: 'automatic' | 'phase_start' | (string & {}) | null;
	billing_thresholds?: D.Out_subscription_billing_thresholds | null;
	collection_method?:
		| ('charge_automatically' | 'send_invoice' | (string & {}))
		| null;
	default_payment_method?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	description?: string | null;
	invoice_settings?: D.Out_invoice_setting_subscription_schedule_setting | null;
	on_behalf_of?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	transfer_data?: D.Out_subscription_transfer_data | null;
} & Record<string, unknown>;
export type Out_subscription_schedules_resource_default_settings_automatic_tax =
	{
		disabled_reason?: ('requires_location_inputs' | (string & {})) | null;
		enabled?: boolean | null;
		liability?: D.Out_connect_account_reference | null;
	} & Record<string, unknown>;
export type Out_subscription_schedules_resource_invoice_item_period_resource_period_end =
	{
		timestamp?: number | null;
		type?:
			| 'min_item_period_end'
			| 'phase_end'
			| 'timestamp'
			| (string & {})
			| null;
	} & Record<string, unknown>;
export type Out_subscription_schedules_resource_invoice_item_period_resource_period_start =
	{
		timestamp?: number | null;
		type?:
			| 'max_item_period_start'
			| 'phase_start'
			| 'timestamp'
			| (string & {})
			| null;
	} & Record<string, unknown>;
export type Out_subscription_schedules_resource_pause_schedule = {
	key?: string | null;
	pause?: D.Out_subscription_schedules_resource_pause_schedule_pause | null;
	resume?: D.Out_subscription_schedules_resource_pause_schedule_resume | null;
} & Record<string, unknown>;
export type Out_subscription_schedules_resource_pause_schedule_bill_for = {
	outstanding_usage_through?: D.Out_subscription_schedules_resource_pause_schedule_outstanding_usage_through | null;
	unused_time_from?: D.Out_subscription_schedules_resource_pause_schedule_unused_time_from | null;
} & Record<string, unknown>;
export type Out_subscription_schedules_resource_pause_schedule_outstanding_usage_through =
	{
		type?: 'none' | 'pause_at' | (string & {}) | null;
	} & Record<string, unknown>;
export type Out_subscription_schedules_resource_pause_schedule_pause = {
	pause_at?: number | null;
	settings?: D.Out_subscription_schedules_resource_pause_schedule_pause_settings | null;
	status?: D.Out_subscription_schedules_resource_pause_schedule_pause_status | null;
} & Record<string, unknown>;
export type Out_subscription_schedules_resource_pause_schedule_pause_settings =
	{
		bill_for?: D.Out_subscription_schedules_resource_pause_schedule_bill_for | null;
		invoicing_behavior?:
			| 'invoice'
			| 'pending_invoice_item'
			| (string & {})
			| null;
		type?: 'subscription' | (string & {}) | null;
	} & Record<string, unknown>;
export type Out_subscription_schedules_resource_pause_schedule_pause_status = {
	error?: D.Out_subscription_schedules_resource_pause_schedule_status_error | null;
	type?: 'error' | 'scheduled' | 'succeeded' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_subscription_schedules_resource_pause_schedule_resume = {
	resume_at?: number | null;
	settings?: D.Out_subscription_schedules_resource_pause_schedule_resume_settings | null;
	status?: D.Out_subscription_schedules_resource_pause_schedule_resume_status | null;
} & Record<string, unknown>;
export type Out_subscription_schedules_resource_pause_schedule_resume_settings =
	{
		billing_cycle_anchor?: 'resume_at' | 'unchanged' | (string & {}) | null;
		payment_behavior?:
			| 'resume_on_payment_attempt'
			| 'resume_on_payment_success'
			| (string & {})
			| null;
		proration_behavior?:
			| 'always_invoice'
			| 'create_prorations'
			| 'none'
			| (string & {})
			| null;
	} & Record<string, unknown>;
export type Out_subscription_schedules_resource_pause_schedule_resume_status = {
	error?: D.Out_subscription_schedules_resource_pause_schedule_status_error | null;
	type?:
		| 'error'
		| 'pending'
		| 'requires_action'
		| 'scheduled'
		| 'succeeded'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_subscription_schedules_resource_pause_schedule_status_error = {
	code?: string | null;
	message?: string | null;
} & Record<string, unknown>;
export type Out_subscription_schedules_resource_pause_schedule_unused_time_from =
	{
		type?:
			| 'item_current_period_start'
			| 'none'
			| 'pause_at'
			| (string & {})
			| null;
	} & Record<string, unknown>;
export type Out_subscription_transfer_data = {
	amount_percent?: number | null;
	destination?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
export type Out_subscriptions_resource_billing_cycle_anchor_config = {
	day_of_month?: number | null;
	hour?: number | null;
	minute?: number | null;
	month?: number | null;
	second?: number | null;
} & Record<string, unknown>;
export type Out_subscriptions_resource_billing_mode = {
	flexible?: D.Out_subscriptions_resource_billing_mode_flexible | null;
	type?: 'classic' | 'flexible' | (string & {}) | null;
	updated_at?: number | null;
} & Record<string, unknown>;
export type Out_subscriptions_resource_billing_mode_flexible = {
	proration_discounts?: 'included' | 'itemized' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_subscriptions_resource_billing_schedules = {
	applies_to?: Array<D.Out_subscriptions_resource_billing_schedules_applies_to | null> | null;
	bill_until?: D.Out_subscriptions_resource_billing_schedules_bill_until | null;
	key?: string | null;
} & Record<string, unknown>;
export type Out_subscriptions_resource_billing_schedules_applies_to = {
	price?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	type?: 'price' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_subscriptions_resource_billing_schedules_bill_until = {
	computed_timestamp?: number | null;
	duration?: D.Out_subscriptions_resource_billing_schedules_bill_until_duration | null;
	timestamp?: number | null;
	type?: 'duration' | 'timestamp' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_subscriptions_resource_billing_schedules_bill_until_duration = {
	interval?: 'day' | 'month' | 'week' | 'year' | (string & {}) | null;
	interval_count?: number | null;
} & Record<string, unknown>;
export type Out_subscriptions_resource_pause_collection = {
	behavior?:
		| 'keep_as_draft'
		| 'mark_uncollectible'
		| 'void'
		| (string & {})
		| null;
	resumes_at?: number | null;
} & Record<string, unknown>;
export type Out_subscriptions_resource_paused_status_details_public = {
	subscription?: D.Out_subscriptions_resource_paused_status_details_subscription | null;
	transitioned_at?: number | null;
	type?: 'subscription' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_subscriptions_resource_paused_status_details_subscription = {
	type?:
		| 'final_payment_failure'
		| 'first_payment_failure'
		| 'pause_requested'
		| 'system'
		| 'trial_end_without_payment_method'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_subscriptions_resource_payment_method_options = {
	acss_debit?: D.Out_invoice_payment_method_options_acss_debit | null;
	bancontact?: D.Out_invoice_payment_method_options_bancontact | null;
	billie?: D.Out_subscription_payment_method_options_billie | null;
	blik?: D.Out_subscription_payment_method_options_blik | null;
	card?: D.Out_subscription_payment_method_options_card | null;
	customer_balance?: D.Out_invoice_payment_method_options_customer_balance | null;
	konbini?: D.Out_invoice_payment_method_options_konbini | null;
	payto?: D.Out_invoice_payment_method_options_payto | null;
	pix?: D.Out_subscription_payment_method_options_pix | null;
	sepa_debit?: D.Out_subscription_payment_method_options_sepa_debit | null;
	upi?: D.Out_subscription_payment_method_options_upi | null;
	us_bank_account?: D.Out_invoice_payment_method_options_us_bank_account | null;
} & Record<string, unknown>;
export type Out_subscriptions_resource_payment_settings = {
	payment_method_options?: D.Out_subscriptions_resource_payment_method_options | null;
	payment_method_types?: Array<
		| 'ach_credit_transfer'
		| 'ach_debit'
		| 'acss_debit'
		| 'affirm'
		| 'alipay'
		| 'amazon_pay'
		| 'au_becs_debit'
		| 'bacs_debit'
		| 'bancontact'
		| 'billie'
		| 'blik'
		| 'boleto'
		| 'card'
		| 'cashapp'
		| 'crypto'
		| 'custom'
		| 'customer_balance'
		| 'eps'
		| 'fpx'
		| 'giropay'
		| 'grabpay'
		| 'ideal'
		| 'jp_credit_transfer'
		| 'kakao_pay'
		| 'klarna'
		| 'konbini'
		| 'kr_card'
		| 'link'
		| 'mb_way'
		| 'multibanco'
		| 'naver_pay'
		| 'nz_bank_account'
		| 'p24'
		| 'pay_by_bank'
		| 'payco'
		| 'paynow'
		| 'paypal'
		| 'payto'
		| 'pix'
		| 'promptpay'
		| 'revolut_pay'
		| 'satispay'
		| 'sepa_credit_transfer'
		| 'sepa_debit'
		| 'sequra'
		| 'sofort'
		| 'swish'
		| 'twint'
		| 'upi'
		| 'us_bank_account'
		| 'wechat_pay'
		| (string & {})
		| null
	> | null;
	save_default_payment_method?:
		| ('off' | 'on_subscription' | (string & {}))
		| null;
} & Record<string, unknown>;
export type Out_subscriptions_resource_pending_update = {
	billing_cycle_anchor?: number | null;
	cancel_at_period_end?: boolean | null;
	discount?: D.Out_discount | null;
	discounts?: Array<
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	expires_at?: number | null;
	metadata?: Record<string, string> | null;
	subscription_items?: Array<D.Out_subscription_item | null> | null;
	trial_end?: number | null;
	trial_from_plan?: boolean | null;
} & Record<string, unknown>;
export type Out_subscriptions_resource_status_details_public = {
	paused?: D.Out_subscriptions_resource_paused_status_details_public | null;
} & Record<string, unknown>;
export type Out_subscriptions_resource_subscription_invoice_settings = {
	account_tax_ids?: Array<
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	custom_fields?: Array<D.Out_invoice_setting_custom_field | null> | null;
	description?: string | null;
	footer?: string | null;
	issuer?: D.Out_connect_account_reference | null;
} & Record<string, unknown>;
export type Out_subscriptions_resource_subscription_presentment_details = {
	presentment_currency?: string | null;
} & Record<string, unknown>;
export type Out_subscriptions_resource_trial_settings_end_behavior = {
	billing_cycle_anchor?: ('now' | 'unchanged' | (string & {})) | null;
	missing_payment_method?:
		| 'cancel'
		| 'create_invoice'
		| 'pause'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_subscriptions_resource_trial_settings_trial_settings = {
	end_behavior?: D.Out_subscriptions_resource_trial_settings_end_behavior | null;
} & Record<string, unknown>;
export type Out_subscriptions_trials_resource_current_trial = {
	end_date?: number | null;
	start_date?: number | null;
	trial_offer?: string | null;
} & Record<string, unknown>;
export type Out_subscriptions_trials_resource_end_behavior = {
	missing_payment_method?:
		| 'cancel'
		| 'create_invoice'
		| 'pause'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_subscriptions_trials_resource_trial_settings = {
	end_behavior?: D.Out_subscriptions_trials_resource_end_behavior | null;
} & Record<string, unknown>;
export type Out_tax_association = {
	calculation?: string | null;
	id?: string | null;
	object?: 'tax.association' | (string & {}) | null;
	payment_intent?: string | null;
	tax_transaction_attempts?: Array<D.Out_tax_product_resource_tax_association_transaction_attempts | null> | null;
} & Record<string, unknown>;
export type Out_tax_calculation = {
	amount_total?: number | null;
	currency?: string | null;
	customer?: string | null;
	customer_details?: D.Out_tax_product_resource_customer_details | null;
	expires_at?: number | null;
	id?: string | null;
	line_items?:
		| ({
				data?: Array<D.Out_tax_calculation_line_item | null> | null;
				has_more?: boolean | null;
				object?: 'list' | (string & {}) | null;
				url?: string | null;
		  } & Record<string, unknown>)
		| null;
	livemode?: boolean | null;
	object?: 'tax.calculation' | (string & {}) | null;
	ship_from_details?: D.Out_tax_product_resource_ship_from_details | null;
	shipping_cost?: D.Out_tax_product_resource_tax_calculation_shipping_cost | null;
	tax_amount_exclusive?: number | null;
	tax_amount_inclusive?: number | null;
	tax_breakdown?: Array<D.Out_tax_product_resource_tax_breakdown | null> | null;
	tax_date?: number | null;
} & Record<string, unknown>;
export type Out_tax_calculation_line_item = {
	amount?: number | null;
	amount_tax?: number | null;
	id?: string | null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	object?: 'tax.calculation_line_item' | (string & {}) | null;
	performance_location?: string | null;
	product?: string | null;
	quantity?: number | null;
	reference?: string | null;
	tax_behavior?: 'exclusive' | 'inclusive' | (string & {}) | null;
	tax_breakdown?: Array<D.Out_tax_product_resource_line_item_tax_breakdown | null> | null;
	tax_code?: string | null;
} & Record<string, unknown>;
export type Out_tax_location = {
	address?: D.Out_address | null;
	description?: string | null;
	id?: string | null;
	livemode?: boolean | null;
	object?: 'tax.location' | (string & {}) | null;
	type?: 'performance' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_tax_registration = {
	active_from?: number | null;
	country?: string | null;
	country_options?: D.Out_tax_product_registrations_resource_country_options | null;
	created?: number | null;
	expires_at?: number | null;
	id?: string | null;
	livemode?: boolean | null;
	object?: 'tax.registration' | (string & {}) | null;
	status?: 'active' | 'expired' | 'scheduled' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_tax_settings = {
	defaults?: D.Out_tax_product_resource_tax_settings_defaults | null;
	head_office?: D.Out_tax_product_resource_tax_settings_head_office | null;
	livemode?: boolean | null;
	object?: 'tax.settings' | (string & {}) | null;
	status?: 'active' | 'pending' | (string & {}) | null;
	status_details?: D.Out_tax_product_resource_tax_settings_status_details | null;
} & Record<string, unknown>;
export type Out_tax_transaction = {
	created?: number | null;
	currency?: string | null;
	customer?: string | null;
	customer_details?: D.Out_tax_product_resource_customer_details | null;
	id?: string | null;
	line_items?:
		| ({
				data?: Array<D.Out_tax_transaction_line_item | null> | null;
				has_more?: boolean | null;
				object?: 'list' | (string & {}) | null;
				url?: string | null;
		  } & Record<string, unknown>)
		| null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	object?: 'tax.transaction' | (string & {}) | null;
	posted_at?: number | null;
	reference?: string | null;
	reversal?: D.Out_tax_product_resource_tax_transaction_resource_reversal | null;
	ship_from_details?: D.Out_tax_product_resource_ship_from_details | null;
	shipping_cost?: D.Out_tax_product_resource_tax_transaction_shipping_cost | null;
	tax_date?: number | null;
	type?: 'reversal' | 'transaction' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_tax_transaction_line_item = {
	amount?: number | null;
	amount_tax?: number | null;
	id?: string | null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	object?: 'tax.transaction_line_item' | (string & {}) | null;
	product?: string | null;
	quantity?: number | null;
	reference?: string | null;
	reversal?: D.Out_tax_product_resource_tax_transaction_line_item_resource_reversal | null;
	tax_behavior?: 'exclusive' | 'inclusive' | (string & {}) | null;
	tax_code?: string | null;
	type?: 'reversal' | 'transaction' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_tax_code = {
	description?: string | null;
	id?: string | null;
	name?: string | null;
	object?: 'tax_code' | (string & {}) | null;
	requirements?: D.Out_tax_code_requirements | null;
} & Record<string, unknown>;
export type Out_tax_code_requirements = {
	performance_location?: 'optional' | 'required' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_tax_i_ds_owner = {
	account?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	application?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	customer?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	customer_account?: string | null;
	type?: 'account' | 'application' | 'customer' | 'self' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_tax_id = {
	country?: string | null;
	created?: number | null;
	customer?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	customer_account?: string | null;
	id?: string | null;
	livemode?: boolean | null;
	object?: 'tax_id' | (string & {}) | null;
	owner?: D.Out_tax_i_ds_owner | null;
	type?:
		| 'ad_nrt'
		| 'ae_trn'
		| 'al_tin'
		| 'am_tin'
		| 'ao_tin'
		| 'ar_cuit'
		| 'au_abn'
		| 'au_acn'
		| 'au_arn'
		| 'au_wpn'
		| 'aw_tin'
		| 'az_tin'
		| 'ba_tin'
		| 'bb_tin'
		| 'bd_bin'
		| 'bf_ifu'
		| 'bg_uic'
		| 'bh_vat'
		| 'bj_ifu'
		| 'bo_tin'
		| 'br_cnpj'
		| 'br_cpf'
		| 'bs_tin'
		| 'bw_vat'
		| 'by_tin'
		| 'ca_bn'
		| 'ca_gst_hst'
		| 'ca_pst_bc'
		| 'ca_pst_mb'
		| 'ca_pst_sk'
		| 'ca_qst'
		| 'cd_nif'
		| 'ch_uid'
		| 'ch_vat'
		| 'ci_vat'
		| 'cl_tin'
		| 'cm_niu'
		| 'cn_tin'
		| 'co_nit'
		| 'cr_tin'
		| 'cv_nif'
		| 'cz_dic'
		| 'de_stn'
		| 'do_rcn'
		| 'ec_ruc'
		| 'eg_tin'
		| 'es_cif'
		| 'et_tin'
		| 'eu_oss_vat'
		| 'eu_vat'
		| 'fo_vat'
		| 'fr_siren'
		| 'fr_siret'
		| 'fr_spi'
		| 'gb_vat'
		| 'ge_vat'
		| 'gh_tin'
		| 'gi_tin'
		| 'gn_nif'
		| 'hk_br'
		| 'hr_oib'
		| 'hu_tin'
		| 'ic_nif'
		| 'id_npwp'
		| 'il_vat'
		| 'in_gst'
		| 'is_kt'
		| 'is_vat'
		| 'it_cf'
		| 'jp_cn'
		| 'jp_rn'
		| 'jp_trn'
		| 'ke_pin'
		| 'kg_tin'
		| 'kh_tin'
		| 'kr_brn'
		| 'kz_bin'
		| 'la_tin'
		| 'li_uid'
		| 'li_vat'
		| 'lk_vat'
		| 'ma_vat'
		| 'md_cf'
		| 'md_vat'
		| 'me_pib'
		| 'mk_vat'
		| 'mr_nif'
		| 'mu_vat'
		| 'mx_rfc'
		| 'my_frp'
		| 'my_itn'
		| 'my_sst'
		| 'mz_nuit'
		| 'ng_tin'
		| 'no_vat'
		| 'no_voec'
		| 'np_pan'
		| 'nz_bn'
		| 'nz_gst'
		| 'om_vat'
		| 'pe_ruc'
		| 'ph_tin'
		| 'pl_nip'
		| 'pt_nif'
		| 'py_ruc'
		| 'ro_tin'
		| 'rs_pib'
		| 'ru_inn'
		| 'ru_kpp'
		| 'sa_vat'
		| 'sg_gst'
		| 'sg_uen'
		| 'si_tin'
		| 'sm_coe'
		| 'sn_ninea'
		| 'sr_fin'
		| 'sv_nit'
		| 'th_vat'
		| 'tj_tin'
		| 'tr_tin'
		| 'tt_bir'
		| 'tt_vat'
		| 'tw_vat'
		| 'tz_vat'
		| 'ua_vat'
		| 'ug_tin'
		| 'unknown'
		| 'us_ein'
		| 'uy_ruc'
		| 'uz_tin'
		| 'uz_vat'
		| 've_rif'
		| 'vn_tin'
		| 'za_vat'
		| 'zm_tin'
		| 'zw_tin'
		| (string & {})
		| null;
	value?: string | null;
	verification?: D.Out_tax_id_verification | null;
} & Record<string, unknown>;
export type Out_tax_id_verification = {
	status?:
		| 'pending'
		| 'unavailable'
		| 'unverified'
		| 'verified'
		| (string & {})
		| null;
	verified_address?: string | null;
	verified_name?: string | null;
} & Record<string, unknown>;
export type Out_tax_product_registrations_resource_country_options = {
	ae?: D.Out_tax_product_registrations_resource_country_options_default_inbound_goods | null;
	al?: D.Out_tax_product_registrations_resource_country_options_default | null;
	am?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	ao?: D.Out_tax_product_registrations_resource_country_options_default | null;
	at?: D.Out_tax_product_registrations_resource_country_options_europe | null;
	au?: D.Out_tax_product_registrations_resource_country_options_default_inbound_goods | null;
	aw?: D.Out_tax_product_registrations_resource_country_options_default | null;
	az?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	ba?: D.Out_tax_product_registrations_resource_country_options_default | null;
	bb?: D.Out_tax_product_registrations_resource_country_options_default | null;
	bd?: D.Out_tax_product_registrations_resource_country_options_default | null;
	be?: D.Out_tax_product_registrations_resource_country_options_europe | null;
	bf?: D.Out_tax_product_registrations_resource_country_options_default | null;
	bg?: D.Out_tax_product_registrations_resource_country_options_europe | null;
	bh?: D.Out_tax_product_registrations_resource_country_options_default | null;
	bj?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	bs?: D.Out_tax_product_registrations_resource_country_options_default | null;
	bw?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	by?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	ca?: D.Out_tax_product_registrations_resource_country_options_canada | null;
	cd?: D.Out_tax_product_registrations_resource_country_options_default | null;
	ch?: D.Out_tax_product_registrations_resource_country_options_default_inbound_goods | null;
	ci?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	cl?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	cm?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	co?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	cr?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	cv?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	cy?: D.Out_tax_product_registrations_resource_country_options_europe | null;
	cz?: D.Out_tax_product_registrations_resource_country_options_europe | null;
	de?: D.Out_tax_product_registrations_resource_country_options_europe | null;
	dk?: D.Out_tax_product_registrations_resource_country_options_europe | null;
	ec?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	ee?: D.Out_tax_product_registrations_resource_country_options_europe | null;
	eg?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	es?: D.Out_tax_product_registrations_resource_country_options_spain | null;
	et?: D.Out_tax_product_registrations_resource_country_options_default | null;
	fi?: D.Out_tax_product_registrations_resource_country_options_europe | null;
	fr?: D.Out_tax_product_registrations_resource_country_options_europe | null;
	gb?: D.Out_tax_product_registrations_resource_country_options_default_inbound_goods | null;
	ge?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	gh?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	gn?: D.Out_tax_product_registrations_resource_country_options_default | null;
	gr?: D.Out_tax_product_registrations_resource_country_options_europe | null;
	hr?: D.Out_tax_product_registrations_resource_country_options_europe | null;
	hu?: D.Out_tax_product_registrations_resource_country_options_europe | null;
	id?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	ie?: D.Out_tax_product_registrations_resource_country_options_europe | null;
	in?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	is?: D.Out_tax_product_registrations_resource_country_options_default | null;
	it?: D.Out_tax_product_registrations_resource_country_options_europe | null;
	jp?: D.Out_tax_product_registrations_resource_country_options_default_inbound_goods | null;
	ke?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	kg?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	kh?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	kr?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	kz?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	la?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	lk?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	lt?: D.Out_tax_product_registrations_resource_country_options_europe | null;
	lu?: D.Out_tax_product_registrations_resource_country_options_europe | null;
	lv?: D.Out_tax_product_registrations_resource_country_options_europe | null;
	ma?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	md?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	me?: D.Out_tax_product_registrations_resource_country_options_default | null;
	mk?: D.Out_tax_product_registrations_resource_country_options_default | null;
	mr?: D.Out_tax_product_registrations_resource_country_options_default | null;
	mt?: D.Out_tax_product_registrations_resource_country_options_europe | null;
	mu?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	mx?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	my?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	ng?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	nl?: D.Out_tax_product_registrations_resource_country_options_europe | null;
	no?: D.Out_tax_product_registrations_resource_country_options_default_inbound_goods | null;
	np?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	nz?: D.Out_tax_product_registrations_resource_country_options_default_inbound_goods | null;
	om?: D.Out_tax_product_registrations_resource_country_options_default | null;
	pe?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	ph?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	pl?: D.Out_tax_product_registrations_resource_country_options_europe | null;
	pt?: D.Out_tax_product_registrations_resource_country_options_europe | null;
	ro?: D.Out_tax_product_registrations_resource_country_options_europe | null;
	rs?: D.Out_tax_product_registrations_resource_country_options_default | null;
	ru?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	sa?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	se?: D.Out_tax_product_registrations_resource_country_options_europe | null;
	sg?: D.Out_tax_product_registrations_resource_country_options_default_inbound_goods | null;
	si?: D.Out_tax_product_registrations_resource_country_options_europe | null;
	sk?: D.Out_tax_product_registrations_resource_country_options_europe | null;
	sn?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	sr?: D.Out_tax_product_registrations_resource_country_options_default | null;
	th?: D.Out_tax_product_registrations_resource_country_options_thailand | null;
	tj?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	tr?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	tw?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	tz?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	ua?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	ug?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	us?: D.Out_tax_product_registrations_resource_country_options_united_states | null;
	uy?: D.Out_tax_product_registrations_resource_country_options_default | null;
	uz?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	vn?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	za?: D.Out_tax_product_registrations_resource_country_options_default | null;
	zm?: D.Out_tax_product_registrations_resource_country_options_simplified | null;
	zw?: D.Out_tax_product_registrations_resource_country_options_default | null;
} & Record<string, unknown>;
export type Out_tax_product_registrations_resource_country_options_ca_province_standard =
	{
		province?: string | null;
	} & Record<string, unknown>;
export type Out_tax_product_registrations_resource_country_options_canada = {
	province_standard?: D.Out_tax_product_registrations_resource_country_options_ca_province_standard | null;
	type?: 'province_standard' | 'simplified' | 'standard' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_tax_product_registrations_resource_country_options_default = {
	type?: 'standard' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_tax_product_registrations_resource_country_options_default_inbound_goods =
	{
		standard?: D.Out_tax_product_registrations_resource_country_options_default_standard | null;
		type?: 'standard' | (string & {}) | null;
	} & Record<string, unknown>;
export type Out_tax_product_registrations_resource_country_options_default_standard =
	{
		place_of_supply_scheme?:
			| 'inbound_goods'
			| 'standard'
			| (string & {})
			| null;
	} & Record<string, unknown>;
export type Out_tax_product_registrations_resource_country_options_eu_standard =
	{
		place_of_supply_scheme?:
			| 'inbound_goods'
			| 'small_seller'
			| 'standard'
			| (string & {})
			| null;
	} & Record<string, unknown>;
export type Out_tax_product_registrations_resource_country_options_europe = {
	standard?: D.Out_tax_product_registrations_resource_country_options_eu_standard | null;
	type?:
		| 'ioss'
		| 'oss_non_union'
		| 'oss_union'
		| 'standard'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_tax_product_registrations_resource_country_options_igic = {
	place_of_supply_scheme?: 'inbound_goods' | 'standard' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_tax_product_registrations_resource_country_options_simplified =
	{
		type?: 'simplified' | (string & {}) | null;
	} & Record<string, unknown>;
export type Out_tax_product_registrations_resource_country_options_spain = {
	igic?: D.Out_tax_product_registrations_resource_country_options_igic | null;
	standard?: D.Out_tax_product_registrations_resource_country_options_eu_standard | null;
	type?:
		| 'igic'
		| 'ioss'
		| 'oss_non_union'
		| 'oss_union'
		| 'standard'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_tax_product_registrations_resource_country_options_thailand = {
	type?: 'simplified' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_tax_product_registrations_resource_country_options_united_states =
	{
		admissions_tax?: D.Out_tax_product_registrations_resource_country_options_us_admissions_tax | null;
		attendance_tax?: D.Out_tax_product_registrations_resource_country_options_us_attendance_tax | null;
		entertainment_tax?: D.Out_tax_product_registrations_resource_country_options_us_entertainment_tax | null;
		gross_receipts_tax?: D.Out_tax_product_registrations_resource_country_options_us_gross_receipts_tax | null;
		hospitality_tax?: D.Out_tax_product_registrations_resource_country_options_us_hospitality_tax | null;
		local_amusement_tax?: D.Out_tax_product_registrations_resource_country_options_us_local_amusement_tax | null;
		local_lease_tax?: D.Out_tax_product_registrations_resource_country_options_us_local_lease_tax | null;
		luxury_tax?: D.Out_tax_product_registrations_resource_country_options_us_luxury_tax | null;
		mass_transit_parking_tax?: D.Out_tax_product_registrations_resource_country_options_us_mass_transit_parking_tax | null;
		parking_tax?: D.Out_tax_product_registrations_resource_country_options_us_parking_tax | null;
		resort_tax?: D.Out_tax_product_registrations_resource_country_options_us_resort_tax | null;
		state?: string | null;
		state_sales_tax?: D.Out_tax_product_registrations_resource_country_options_us_state_sales_tax | null;
		tourism_tax?: D.Out_tax_product_registrations_resource_country_options_us_tourism_tax | null;
		type?:
			| 'admissions_tax'
			| 'attendance_tax'
			| 'digital_excise_tax'
			| 'entertainment_tax'
			| 'gross_receipts_tax'
			| 'hospitality_tax'
			| 'local_amusement_tax'
			| 'local_lease_tax'
			| 'luxury_tax'
			| 'mass_transit_parking_tax'
			| 'parking_tax'
			| 'resort_tax'
			| 'state_communications_tax'
			| 'state_retail_delivery_fee'
			| 'state_sales_tax'
			| 'tourism_tax'
			| 'utility_users_tax'
			| (string & {})
			| null;
		utility_users_tax?: D.Out_tax_product_registrations_resource_country_options_us_utility_users_tax | null;
	} & Record<string, unknown>;
export type Out_tax_product_registrations_resource_country_options_us_admissions_tax =
	{
		jurisdiction?: string | null;
	} & Record<string, unknown>;
export type Out_tax_product_registrations_resource_country_options_us_attendance_tax =
	{
		jurisdiction?: string | null;
	} & Record<string, unknown>;
export type Out_tax_product_registrations_resource_country_options_us_entertainment_tax =
	{
		jurisdiction?: string | null;
	} & Record<string, unknown>;
export type Out_tax_product_registrations_resource_country_options_us_gross_receipts_tax =
	{
		jurisdiction?: string | null;
	} & Record<string, unknown>;
export type Out_tax_product_registrations_resource_country_options_us_hospitality_tax =
	{
		jurisdiction?: string | null;
	} & Record<string, unknown>;
export type Out_tax_product_registrations_resource_country_options_us_local_amusement_tax =
	{
		jurisdiction?: string | null;
	} & Record<string, unknown>;
export type Out_tax_product_registrations_resource_country_options_us_local_lease_tax =
	{
		jurisdiction?: string | null;
	} & Record<string, unknown>;
export type Out_tax_product_registrations_resource_country_options_us_luxury_tax =
	{
		jurisdiction?: string | null;
	} & Record<string, unknown>;
export type Out_tax_product_registrations_resource_country_options_us_mass_transit_parking_tax =
	{
		jurisdiction?: string | null;
	} & Record<string, unknown>;
export type Out_tax_product_registrations_resource_country_options_us_parking_tax =
	{
		jurisdiction?: string | null;
	} & Record<string, unknown>;
export type Out_tax_product_registrations_resource_country_options_us_resort_tax =
	{
		jurisdiction?: string | null;
	} & Record<string, unknown>;
export type Out_tax_product_registrations_resource_country_options_us_state_sales_tax =
	{
		elections?: Array<D.Out_tax_product_registrations_resource_country_options_us_state_sales_tax_election | null> | null;
	} & Record<string, unknown>;
export type Out_tax_product_registrations_resource_country_options_us_state_sales_tax_election =
	{
		jurisdiction?: string | null;
		type?:
			| 'local_use_tax'
			| 'simplified_sellers_use_tax'
			| 'single_local_use_tax'
			| (string & {})
			| null;
	} & Record<string, unknown>;
export type Out_tax_product_registrations_resource_country_options_us_tourism_tax =
	{
		jurisdiction?: string | null;
	} & Record<string, unknown>;
export type Out_tax_product_registrations_resource_country_options_us_utility_users_tax =
	{
		jurisdiction?: string | null;
	} & Record<string, unknown>;
export type Out_tax_product_resource_customer_details = {
	address?: D.Out_tax_product_resource_postal_address | null;
	address_source?: ('billing' | 'shipping' | (string & {})) | null;
	ip_address?: string | null;
	tax_ids?: Array<D.Out_tax_product_resource_customer_details_resource_tax_id | null> | null;
	taxability_override?:
		| 'customer_exempt'
		| 'none'
		| 'reverse_charge'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_tax_product_resource_customer_details_resource_tax_id = {
	type?:
		| 'ad_nrt'
		| 'ae_trn'
		| 'al_tin'
		| 'am_tin'
		| 'ao_tin'
		| 'ar_cuit'
		| 'au_abn'
		| 'au_acn'
		| 'au_arn'
		| 'au_wpn'
		| 'aw_tin'
		| 'az_tin'
		| 'ba_tin'
		| 'bb_tin'
		| 'bd_bin'
		| 'bf_ifu'
		| 'bg_uic'
		| 'bh_vat'
		| 'bj_ifu'
		| 'bo_tin'
		| 'br_cnpj'
		| 'br_cpf'
		| 'bs_tin'
		| 'bw_vat'
		| 'by_tin'
		| 'ca_bn'
		| 'ca_gst_hst'
		| 'ca_pst_bc'
		| 'ca_pst_mb'
		| 'ca_pst_sk'
		| 'ca_qst'
		| 'cd_nif'
		| 'ch_uid'
		| 'ch_vat'
		| 'ci_vat'
		| 'cl_tin'
		| 'cm_niu'
		| 'cn_tin'
		| 'co_nit'
		| 'cr_tin'
		| 'cv_nif'
		| 'cz_dic'
		| 'de_stn'
		| 'do_rcn'
		| 'ec_ruc'
		| 'eg_tin'
		| 'es_cif'
		| 'et_tin'
		| 'eu_oss_vat'
		| 'eu_vat'
		| 'fo_vat'
		| 'fr_siren'
		| 'fr_siret'
		| 'fr_spi'
		| 'gb_vat'
		| 'ge_vat'
		| 'gh_tin'
		| 'gi_tin'
		| 'gn_nif'
		| 'hk_br'
		| 'hr_oib'
		| 'hu_tin'
		| 'ic_nif'
		| 'id_npwp'
		| 'il_vat'
		| 'in_gst'
		| 'is_kt'
		| 'is_vat'
		| 'it_cf'
		| 'jp_cn'
		| 'jp_rn'
		| 'jp_trn'
		| 'ke_pin'
		| 'kg_tin'
		| 'kh_tin'
		| 'kr_brn'
		| 'kz_bin'
		| 'la_tin'
		| 'li_uid'
		| 'li_vat'
		| 'lk_vat'
		| 'ma_vat'
		| 'md_cf'
		| 'md_vat'
		| 'me_pib'
		| 'mk_vat'
		| 'mr_nif'
		| 'mu_vat'
		| 'mx_rfc'
		| 'my_frp'
		| 'my_itn'
		| 'my_sst'
		| 'mz_nuit'
		| 'ng_tin'
		| 'no_vat'
		| 'no_voec'
		| 'np_pan'
		| 'nz_bn'
		| 'nz_gst'
		| 'om_vat'
		| 'pe_ruc'
		| 'ph_tin'
		| 'pl_nip'
		| 'pt_nif'
		| 'py_ruc'
		| 'ro_tin'
		| 'rs_pib'
		| 'ru_inn'
		| 'ru_kpp'
		| 'sa_vat'
		| 'sg_gst'
		| 'sg_uen'
		| 'si_tin'
		| 'sm_coe'
		| 'sn_ninea'
		| 'sr_fin'
		| 'sv_nit'
		| 'th_vat'
		| 'tj_tin'
		| 'tr_tin'
		| 'tt_bir'
		| 'tt_vat'
		| 'tw_vat'
		| 'tz_vat'
		| 'ua_vat'
		| 'ug_tin'
		| 'unknown'
		| 'us_ein'
		| 'uy_ruc'
		| 'uz_tin'
		| 'uz_vat'
		| 've_rif'
		| 'vn_tin'
		| 'za_vat'
		| 'zm_tin'
		| 'zw_tin'
		| (string & {})
		| null;
	value?: string | null;
} & Record<string, unknown>;
export type Out_tax_product_resource_jurisdiction = {
	country?: string | null;
	display_name?: string | null;
	level?:
		| 'city'
		| 'country'
		| 'county'
		| 'district'
		| 'state'
		| (string & {})
		| null;
	state?: string | null;
} & Record<string, unknown>;
export type Out_tax_product_resource_line_item_tax_breakdown = {
	amount?: number | null;
	jurisdiction?: D.Out_tax_product_resource_jurisdiction | null;
	sourcing?: 'destination' | 'origin' | 'performance' | (string & {}) | null;
	tax_rate_details?: D.Out_tax_product_resource_line_item_tax_rate_details | null;
	taxability_reason?:
		| 'customer_exempt'
		| 'not_collecting'
		| 'not_subject_to_tax'
		| 'not_supported'
		| 'portion_product_exempt'
		| 'portion_reduced_rated'
		| 'portion_standard_rated'
		| 'product_exempt'
		| 'product_exempt_holiday'
		| 'proportionally_rated'
		| 'reduced_rated'
		| 'reverse_charge'
		| 'standard_rated'
		| 'taxable_basis_reduced'
		| 'zero_rated'
		| (string & {})
		| null;
	taxable_amount?: number | null;
} & Record<string, unknown>;
export type Out_tax_product_resource_line_item_tax_rate_details = {
	display_name?: string | null;
	percentage_decimal?: string | null;
	tax_type?:
		| 'admissions_tax'
		| 'amusement_tax'
		| 'attendance_tax'
		| 'communications_tax'
		| 'digital_excise_tax'
		| 'entertainment_tax'
		| 'get_fund'
		| 'gross_receipts_tax'
		| 'gst'
		| 'hospitality_tax'
		| 'hst'
		| 'igst'
		| 'jct'
		| 'lease_tax'
		| 'luxury_tax'
		| 'mass_transit_parking_tax'
		| 'nhil'
		| 'parking_tax'
		| 'pst'
		| 'qst'
		| 'recycling_fee'
		| 'resort_tax'
		| 'retail_delivery_fee'
		| 'rst'
		| 'sales_tax'
		| 'service_tax'
		| 'tourism_tax'
		| 'utility_users_tax'
		| 'vat'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_tax_product_resource_postal_address = {
	city?: string | null;
	country?: string | null;
	line1?: string | null;
	line2?: string | null;
	postal_code?: string | null;
	state?: string | null;
} & Record<string, unknown>;
export type Out_tax_product_resource_ship_from_details = {
	address?: D.Out_tax_product_resource_postal_address | null;
} & Record<string, unknown>;
export type Out_tax_product_resource_tax_association_transaction_attempts = {
	committed?: D.Out_tax_product_resource_tax_association_transaction_attempts_resource_committed | null;
	errored?: D.Out_tax_product_resource_tax_association_transaction_attempts_resource_errored | null;
	source?: string | null;
	status?: string | null;
} & Record<string, unknown>;
export type Out_tax_product_resource_tax_association_transaction_attempts_resource_committed =
	{
		transaction?: string | null;
	} & Record<string, unknown>;
export type Out_tax_product_resource_tax_association_transaction_attempts_resource_errored =
	{
		reason?:
			| 'another_payment_associated_with_calculation'
			| 'calculation_expired'
			| 'currency_mismatch'
			| 'original_transaction_voided'
			| 'unique_reference_violation'
			| (string & {})
			| null;
	} & Record<string, unknown>;
export type Out_tax_product_resource_tax_breakdown = {
	amount?: number | null;
	inclusive?: boolean | null;
	tax_rate_details?: D.Out_tax_product_resource_tax_rate_details | null;
	taxability_reason?:
		| 'customer_exempt'
		| 'not_collecting'
		| 'not_subject_to_tax'
		| 'not_supported'
		| 'portion_product_exempt'
		| 'portion_reduced_rated'
		| 'portion_standard_rated'
		| 'product_exempt'
		| 'product_exempt_holiday'
		| 'proportionally_rated'
		| 'reduced_rated'
		| 'reverse_charge'
		| 'standard_rated'
		| 'taxable_basis_reduced'
		| 'zero_rated'
		| (string & {})
		| null;
	taxable_amount?: number | null;
} & Record<string, unknown>;
export type Out_tax_product_resource_tax_calculation_shipping_cost = {
	amount?: number | null;
	amount_tax?: number | null;
	shipping_rate?: string | null;
	tax_behavior?: 'exclusive' | 'inclusive' | (string & {}) | null;
	tax_breakdown?: Array<D.Out_tax_product_resource_line_item_tax_breakdown | null> | null;
	tax_code?: string | null;
} & Record<string, unknown>;
export type Out_tax_product_resource_tax_rate_details = {
	country?: string | null;
	flat_amount?: D.Out_tax_rate_flat_amount | null;
	percentage_decimal?: string | null;
	rate_type?: ('flat_amount' | 'percentage' | (string & {})) | null;
	state?: string | null;
	tax_type?:
		| (
				| 'admissions_tax'
				| 'amusement_tax'
				| 'attendance_tax'
				| 'communications_tax'
				| 'digital_excise_tax'
				| 'entertainment_tax'
				| 'get_fund'
				| 'gross_receipts_tax'
				| 'gst'
				| 'hospitality_tax'
				| 'hst'
				| 'igst'
				| 'jct'
				| 'lease_tax'
				| 'luxury_tax'
				| 'mass_transit_parking_tax'
				| 'nhil'
				| 'parking_tax'
				| 'pst'
				| 'qst'
				| 'recycling_fee'
				| 'resort_tax'
				| 'retail_delivery_fee'
				| 'rst'
				| 'sales_tax'
				| 'service_tax'
				| 'tourism_tax'
				| 'utility_users_tax'
				| 'vat'
				| (string & {})
		  )
		| null;
} & Record<string, unknown>;
export type Out_tax_product_resource_tax_settings_defaults = {
	provider?: 'anrok' | 'avalara' | 'sphere' | 'stripe' | (string & {}) | null;
	tax_behavior?:
		| ('exclusive' | 'inclusive' | 'inferred_by_currency' | (string & {}))
		| null;
	tax_code?: string | null;
} & Record<string, unknown>;
export type Out_tax_product_resource_tax_settings_head_office = {
	address?: D.Out_address | null;
} & Record<string, unknown>;
export type Out_tax_product_resource_tax_settings_status_details = {
	active?: D.Out_tax_product_resource_tax_settings_status_details_resource_active | null;
	pending?: D.Out_tax_product_resource_tax_settings_status_details_resource_pending | null;
} & Record<string, unknown>;
export type Out_tax_product_resource_tax_settings_status_details_resource_active =
	Record<string, unknown>;
export type Out_tax_product_resource_tax_settings_status_details_resource_pending =
	{
		missing_fields?: Array<string | null> | null;
	} & Record<string, unknown>;
export type Out_tax_product_resource_tax_transaction_line_item_resource_reversal =
	{
		original_line_item?: string | null;
	} & Record<string, unknown>;
export type Out_tax_product_resource_tax_transaction_resource_reversal = {
	original_transaction?: string | null;
} & Record<string, unknown>;
export type Out_tax_product_resource_tax_transaction_shipping_cost = {
	amount?: number | null;
	amount_tax?: number | null;
	shipping_rate?: string | null;
	tax_behavior?: 'exclusive' | 'inclusive' | (string & {}) | null;
	tax_breakdown?: Array<D.Out_tax_product_resource_line_item_tax_breakdown | null> | null;
	tax_code?: string | null;
} & Record<string, unknown>;
export type Out_tax_product_tax_details_resource_tax_details = {
	performance_location?: string | null;
	tax_code?: string | null;
} & Record<string, unknown>;
export type Out_tax_rate = {
	active?: boolean | null;
	country?: string | null;
	created?: number | null;
	description?: string | null;
	display_name?: string | null;
	effective_percentage?: number | null;
	flat_amount?: D.Out_tax_rate_flat_amount | null;
	id?: string | null;
	inclusive?: boolean | null;
	jurisdiction?: string | null;
	jurisdiction_level?:
		| (
				| 'city'
				| 'country'
				| 'county'
				| 'district'
				| 'multiple'
				| 'state'
				| (string & {})
		  )
		| null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	object?: 'tax_rate' | (string & {}) | null;
	percentage?: number | null;
	rate_type?: ('flat_amount' | 'percentage' | (string & {})) | null;
	state?: string | null;
	tax_type?:
		| (
				| 'admissions_tax'
				| 'amusement_tax'
				| 'attendance_tax'
				| 'communications_tax'
				| 'digital_excise_tax'
				| 'entertainment_tax'
				| 'get_fund'
				| 'gross_receipts_tax'
				| 'gst'
				| 'hospitality_tax'
				| 'hst'
				| 'igst'
				| 'jct'
				| 'lease_tax'
				| 'luxury_tax'
				| 'mass_transit_parking_tax'
				| 'nhil'
				| 'parking_tax'
				| 'pst'
				| 'qst'
				| 'resort_tax'
				| 'retail_delivery_fee'
				| 'rst'
				| 'sales_tax'
				| 'service_tax'
				| 'tourism_tax'
				| 'utility_users_tax'
				| 'vat'
				| (string & {})
		  )
		| null;
} & Record<string, unknown>;
export type Out_tax_rate_flat_amount = {
	amount?: number | null;
	currency?: string | null;
} & Record<string, unknown>;
export type Out_terminal_configuration = {
	bbpos_wisepad3?: D.Out_terminal_configuration_configuration_resource_device_type_specific_config | null;
	bbpos_wisepos_e?: D.Out_terminal_configuration_configuration_resource_device_type_specific_config | null;
	cellular?: D.Out_terminal_configuration_configuration_resource_cellular_config | null;
	id?: string | null;
	is_account_default?: boolean | null;
	livemode?: boolean | null;
	name?: string | null;
	object?: 'terminal.configuration' | (string & {}) | null;
	offline?: D.Out_terminal_configuration_configuration_resource_offline_config | null;
	reader_security?: D.Out_terminal_configuration_configuration_resource_reader_security_config | null;
	reboot_window?: D.Out_terminal_configuration_configuration_resource_reboot_window | null;
	stripe_s700?: D.Out_terminal_configuration_configuration_resource_device_type_specific_config | null;
	stripe_s710?: D.Out_terminal_configuration_configuration_resource_device_type_specific_config | null;
	stripe_t600?: D.Out_terminal_configuration_configuration_resource_device_type_specific_config | null;
	tipping?: D.Out_terminal_configuration_configuration_resource_tipping | null;
	verifone_m425?: D.Out_terminal_configuration_configuration_resource_device_type_specific_config | null;
	verifone_p400?: D.Out_terminal_configuration_configuration_resource_device_type_specific_config | null;
	verifone_p630?: D.Out_terminal_configuration_configuration_resource_device_type_specific_config | null;
	verifone_ux700?: D.Out_terminal_configuration_configuration_resource_device_type_specific_config | null;
	verifone_v660p?: D.Out_terminal_configuration_configuration_resource_device_type_specific_config | null;
	wifi?: D.Out_terminal_configuration_configuration_resource_wifi_config | null;
} & Record<string, unknown>;
export type Out_terminal_connection_token = {
	location?: string | null;
	object?: 'terminal.connection_token' | (string & {}) | null;
	secret?: string | null;
} & Record<string, unknown>;
export type Out_terminal_location = {
	address?: D.Out_address_api_resource_terminal | null;
	address_kana?: D.Out_legal_entity_japan_address | null;
	address_kanji?: D.Out_legal_entity_japan_address | null;
	configuration_overrides?: string | null;
	display_name?: string | null;
	display_name_kana?: string | null;
	display_name_kanji?: string | null;
	id?: string | null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	object?: 'terminal.location' | (string & {}) | null;
	phone?: string | null;
} & Record<string, unknown>;
export type Out_terminal_onboarding_link = {
	link_options?: D.Out_terminal_onboarding_link_link_options | null;
	link_type?: 'apple_terms_and_conditions' | (string & {}) | null;
	object?: 'terminal.onboarding_link' | (string & {}) | null;
	on_behalf_of?: string | null;
	redirect_url?: string | null;
} & Record<string, unknown>;
export type Out_terminal_reader = {
	action?: D.Out_terminal_reader_reader_resource_reader_action | null;
	device_sw_version?: string | null;
	device_type?:
		| 'bbpos_chipper2x'
		| 'bbpos_wisepad3'
		| 'bbpos_wisepos_e'
		| 'mobile_phone_reader'
		| 'simulated_stripe_s700'
		| 'simulated_stripe_s710'
		| 'simulated_stripe_t600'
		| 'simulated_verifone_m425'
		| 'simulated_verifone_p630'
		| 'simulated_verifone_ux700'
		| 'simulated_verifone_v660p'
		| 'simulated_wisepos_e'
		| 'stripe_m2'
		| 'stripe_s700'
		| 'stripe_s700_devkit'
		| 'stripe_s710'
		| 'stripe_s710_devkit'
		| 'stripe_t600'
		| 'stripe_t600_devkit'
		| 'verifone_P400'
		| 'verifone_m425'
		| 'verifone_p630'
		| 'verifone_ux700'
		| 'verifone_ux700_devkit'
		| 'verifone_v660p'
		| 'verifone_v660p_devkit'
		| (string & {})
		| null;
	id?: string | null;
	ip_address?: string | null;
	label?: string | null;
	last_seen_at?: number | null;
	livemode?: boolean | null;
	location?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	metadata?: Record<string, string> | null;
	object?: 'terminal.reader' | (string & {}) | null;
	serial_number?: string | null;
	status?: ('offline' | 'online' | (string & {})) | null;
} & Record<string, unknown>;
export type Out_terminal_configuration_configuration_resource_cellular_config =
	{
		enabled?: boolean | null;
	} & Record<string, unknown>;
export type Out_terminal_configuration_configuration_resource_currency_specific_config =
	{
		fixed_amounts?: Array<number | null> | null;
		percentages?: Array<number | null> | null;
		smart_tip_threshold?: number | null;
	} & Record<string, unknown>;
export type Out_terminal_configuration_configuration_resource_device_type_specific_config =
	{
		splashscreen?:
			| string
			| ({
					id?: string | null;
					object?: string | null;
			  } & Record<string, unknown>)
			| null;
	} & Record<string, unknown>;
export type Out_terminal_configuration_configuration_resource_enterprise_peap_wifi =
	{
		ca_certificate_file?: string | null;
		password?: string | null;
		ssid?: string | null;
		username?: string | null;
	} & Record<string, unknown>;
export type Out_terminal_configuration_configuration_resource_enterprise_tls_wifi =
	{
		ca_certificate_file?: string | null;
		client_certificate_file?: string | null;
		private_key_file?: string | null;
		private_key_file_password?: string | null;
		ssid?: string | null;
	} & Record<string, unknown>;
export type Out_terminal_configuration_configuration_resource_offline_config = {
	enabled?: boolean | null;
} & Record<string, unknown>;
export type Out_terminal_configuration_configuration_resource_personal_psk_wifi =
	{
		password?: string | null;
		ssid?: string | null;
	} & Record<string, unknown>;
export type Out_terminal_configuration_configuration_resource_reader_security_config =
	{
		admin_menu_passcode?: string | null;
	} & Record<string, unknown>;
export type Out_terminal_configuration_configuration_resource_reboot_window = {
	end_hour?: number | null;
	start_hour?: number | null;
} & Record<string, unknown>;
export type Out_terminal_configuration_configuration_resource_tipping = {
	aed?: D.Out_terminal_configuration_configuration_resource_currency_specific_config | null;
	aud?: D.Out_terminal_configuration_configuration_resource_currency_specific_config | null;
	cad?: D.Out_terminal_configuration_configuration_resource_currency_specific_config | null;
	chf?: D.Out_terminal_configuration_configuration_resource_currency_specific_config | null;
	czk?: D.Out_terminal_configuration_configuration_resource_currency_specific_config | null;
	dkk?: D.Out_terminal_configuration_configuration_resource_currency_specific_config | null;
	eur?: D.Out_terminal_configuration_configuration_resource_currency_specific_config | null;
	gbp?: D.Out_terminal_configuration_configuration_resource_currency_specific_config | null;
	gip?: D.Out_terminal_configuration_configuration_resource_currency_specific_config | null;
	hkd?: D.Out_terminal_configuration_configuration_resource_currency_specific_config | null;
	huf?: D.Out_terminal_configuration_configuration_resource_currency_specific_config | null;
	jpy?: D.Out_terminal_configuration_configuration_resource_currency_specific_config | null;
	mxn?: D.Out_terminal_configuration_configuration_resource_currency_specific_config | null;
	myr?: D.Out_terminal_configuration_configuration_resource_currency_specific_config | null;
	nok?: D.Out_terminal_configuration_configuration_resource_currency_specific_config | null;
	nzd?: D.Out_terminal_configuration_configuration_resource_currency_specific_config | null;
	pln?: D.Out_terminal_configuration_configuration_resource_currency_specific_config | null;
	ron?: D.Out_terminal_configuration_configuration_resource_currency_specific_config | null;
	sek?: D.Out_terminal_configuration_configuration_resource_currency_specific_config | null;
	sgd?: D.Out_terminal_configuration_configuration_resource_currency_specific_config | null;
	usd?: D.Out_terminal_configuration_configuration_resource_currency_specific_config | null;
} & Record<string, unknown>;
export type Out_terminal_configuration_configuration_resource_wifi_config = {
	enterprise_eap_peap?: D.Out_terminal_configuration_configuration_resource_enterprise_peap_wifi | null;
	enterprise_eap_tls?: D.Out_terminal_configuration_configuration_resource_enterprise_tls_wifi | null;
	personal_psk?: D.Out_terminal_configuration_configuration_resource_personal_psk_wifi | null;
	type?:
		| 'enterprise_eap_peap'
		| 'enterprise_eap_tls'
		| 'personal_psk'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_terminal_onboarding_link_apple_terms_and_conditions = {
	allow_relinking?: boolean | null;
	merchant_display_name?: string | null;
} & Record<string, unknown>;
export type Out_terminal_onboarding_link_link_options = {
	apple_terms_and_conditions?: D.Out_terminal_onboarding_link_apple_terms_and_conditions | null;
} & Record<string, unknown>;
export type Out_terminal_reader_reader_resource_cart = {
	currency?: string | null;
	line_items?: Array<D.Out_terminal_reader_reader_resource_line_item | null> | null;
	tax?: number | null;
	total?: number | null;
} & Record<string, unknown>;
export type Out_terminal_reader_reader_resource_choice = {
	id?: string | null;
	style?: ('primary' | 'secondary' | (string & {})) | null;
	text?: string | null;
} & Record<string, unknown>;
export type Out_terminal_reader_reader_resource_collect_config = {
	enable_customer_cancellation?: boolean | null;
	skip_tipping?: boolean | null;
	tipping?: D.Out_terminal_reader_reader_resource_tipping_config | null;
} & Record<string, unknown>;
export type Out_terminal_reader_reader_resource_collect_inputs_action = {
	inputs?: Array<D.Out_terminal_reader_reader_resource_input | null> | null;
	metadata?: Record<string, string> | null;
} & Record<string, unknown>;
export type Out_terminal_reader_reader_resource_collect_payment_method_action =
	{
		collect_config?: D.Out_terminal_reader_reader_resource_collect_config | null;
		payment_intent?:
			| string
			| ({
					id?: string | null;
					object?: string | null;
			  } & Record<string, unknown>)
			| null;
		payment_method?: D.Out_payment_method | null;
	} & Record<string, unknown>;
export type Out_terminal_reader_reader_resource_confirm_config = {
	return_url?: string | null;
} & Record<string, unknown>;
export type Out_terminal_reader_reader_resource_confirm_payment_intent_action =
	{
		confirm_config?: D.Out_terminal_reader_reader_resource_confirm_config | null;
		payment_intent?:
			| string
			| ({
					id?: string | null;
					object?: string | null;
			  } & Record<string, unknown>)
			| null;
	} & Record<string, unknown>;
export type Out_terminal_reader_reader_resource_custom_text = {
	description?: string | null;
	skip_button?: string | null;
	submit_button?: string | null;
	title?: string | null;
} & Record<string, unknown>;
export type Out_terminal_reader_reader_resource_email = {
	value?: string | null;
} & Record<string, unknown>;
export type Out_terminal_reader_reader_resource_file_metadata = {
	created_at?: number | null;
	filename?: string | null;
	size?: number | null;
	type?: string | null;
} & Record<string, unknown>;
export type Out_terminal_reader_reader_resource_input = {
	custom_text?: D.Out_terminal_reader_reader_resource_custom_text | null;
	email?: D.Out_terminal_reader_reader_resource_email | null;
	numeric?: D.Out_terminal_reader_reader_resource_numeric | null;
	phone?: D.Out_terminal_reader_reader_resource_phone | null;
	required?: boolean | null;
	selection?: D.Out_terminal_reader_reader_resource_selection | null;
	signature?: D.Out_terminal_reader_reader_resource_signature | null;
	skipped?: boolean | null;
	text?: D.Out_terminal_reader_reader_resource_text | null;
	toggles?: Array<D.Out_terminal_reader_reader_resource_toggle | null> | null;
	type?:
		| 'email'
		| 'numeric'
		| 'phone'
		| 'selection'
		| 'signature'
		| 'text'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_terminal_reader_reader_resource_line_item = {
	amount?: number | null;
	description?: string | null;
	quantity?: number | null;
} & Record<string, unknown>;
export type Out_terminal_reader_reader_resource_numeric = {
	value?: string | null;
} & Record<string, unknown>;
export type Out_terminal_reader_reader_resource_phone = {
	value?: string | null;
} & Record<string, unknown>;
export type Out_terminal_reader_reader_resource_print_content = {
	image?: D.Out_terminal_reader_reader_resource_file_metadata | null;
	type?: 'image' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_terminal_reader_reader_resource_process_config = {
	enable_customer_cancellation?: boolean | null;
	return_url?: string | null;
	skip_tipping?: boolean | null;
	tipping?: D.Out_terminal_reader_reader_resource_tipping_config | null;
} & Record<string, unknown>;
export type Out_terminal_reader_reader_resource_process_payment_intent_action =
	{
		payment_intent?:
			| string
			| ({
					id?: string | null;
					object?: string | null;
			  } & Record<string, unknown>)
			| null;
		process_config?: D.Out_terminal_reader_reader_resource_process_config | null;
	} & Record<string, unknown>;
export type Out_terminal_reader_reader_resource_process_setup_config = {
	enable_customer_cancellation?: boolean | null;
} & Record<string, unknown>;
export type Out_terminal_reader_reader_resource_process_setup_intent_action = {
	generated_card?: string | null;
	process_config?: D.Out_terminal_reader_reader_resource_process_setup_config | null;
	setup_intent?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
export type Out_terminal_reader_reader_resource_reader_action = {
	api_error?: D.Out_api_errors | null;
	collect_inputs?: D.Out_terminal_reader_reader_resource_collect_inputs_action | null;
	collect_payment_method?: D.Out_terminal_reader_reader_resource_collect_payment_method_action | null;
	confirm_payment_intent?: D.Out_terminal_reader_reader_resource_confirm_payment_intent_action | null;
	failure_code?: string | null;
	failure_message?: string | null;
	print_content?: D.Out_terminal_reader_reader_resource_print_content | null;
	process_payment_intent?: D.Out_terminal_reader_reader_resource_process_payment_intent_action | null;
	process_setup_intent?: D.Out_terminal_reader_reader_resource_process_setup_intent_action | null;
	refund_payment?: D.Out_terminal_reader_reader_resource_refund_payment_action | null;
	set_reader_display?: D.Out_terminal_reader_reader_resource_set_reader_display_action | null;
	status?: 'failed' | 'in_progress' | 'succeeded' | (string & {}) | null;
	type?:
		| 'collect_inputs'
		| 'collect_payment_method'
		| 'confirm_payment_intent'
		| 'print_content'
		| 'process_payment_intent'
		| 'process_setup_intent'
		| 'refund_payment'
		| 'set_reader_display'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_terminal_reader_reader_resource_refund_payment_action = {
	amount?: number | null;
	charge?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	metadata?: Record<string, string> | null;
	payment_intent?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	reason?:
		| 'duplicate'
		| 'fraudulent'
		| 'requested_by_customer'
		| (string & {})
		| null;
	refund?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	refund_application_fee?: boolean | null;
	refund_payment_config?: D.Out_terminal_reader_reader_resource_refund_payment_config | null;
	reverse_transfer?: boolean | null;
} & Record<string, unknown>;
export type Out_terminal_reader_reader_resource_refund_payment_config = {
	enable_customer_cancellation?: boolean | null;
} & Record<string, unknown>;
export type Out_terminal_reader_reader_resource_selection = {
	choices?: Array<D.Out_terminal_reader_reader_resource_choice | null> | null;
	id?: string | null;
	text?: string | null;
} & Record<string, unknown>;
export type Out_terminal_reader_reader_resource_set_reader_display_action = {
	cart?: D.Out_terminal_reader_reader_resource_cart | null;
	type?: 'cart' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_terminal_reader_reader_resource_signature = {
	value?: string | null;
} & Record<string, unknown>;
export type Out_terminal_reader_reader_resource_text = {
	value?: string | null;
} & Record<string, unknown>;
export type Out_terminal_reader_reader_resource_tipping_config = {
	amount_eligible?: number | null;
} & Record<string, unknown>;
export type Out_terminal_reader_reader_resource_toggle = {
	default_value?: ('disabled' | 'enabled' | (string & {})) | null;
	description?: string | null;
	title?: string | null;
	value?: ('disabled' | 'enabled' | (string & {})) | null;
} & Record<string, unknown>;
export type Out_test_helpers_test_clock = {
	created?: number | null;
	deletes_after?: number | null;
	frozen_time?: number | null;
	id?: string | null;
	livemode?: boolean | null;
	name?: string | null;
	object?: 'test_helpers.test_clock' | (string & {}) | null;
	status?: 'advancing' | 'internal_failure' | 'ready' | (string & {}) | null;
	status_details?: D.Out_billing_clocks_resource_status_details_status_details | null;
} & Record<string, unknown>;
export type Out_three_d_secure_authentication = {
	acquirer_details?: D.Out_three_d_secure_standalone_resource_acquirer_details | null;
	amount?: number | null;
	challenge_url?: string | null;
	channel?: D.Out_three_d_secure_standalone_resource_channel | null;
	created?: number | null;
	currency?: string | null;
	directory_server?:
		| 'american_express'
		| 'cartes_bancaires'
		| 'discover'
		| 'mastercard'
		| 'visa'
		| (string & {})
		| null;
	fingerprinting_url?: string | null;
	flow_preference?: D.Out_three_d_secure_standalone_resource_flow_preference | null;
	future_usage?: D.Out_three_d_secure_standalone_resource_future_usage | null;
	id?: string | null;
	livemode?: boolean | null;
	message_category?:
		| 'non_payment_authentication'
		| 'payment_authentication'
		| (string & {})
		| null;
	metadata?: Record<string, string> | null;
	object?: 'three_d_secure.authentication' | (string & {}) | null;
	outcome?:
		| 'abandoned'
		| 'attempt_acknowledged'
		| 'authenticated'
		| 'canceled'
		| 'denied'
		| 'informational'
		| 'internal_error'
		| 'not_supported'
		| 'not_triggered'
		| 'processing_error'
		| 'rejected'
		| (string & {})
		| null;
	outcome_details?: D.Out_three_d_secure_standalone_resource_outcome_details | null;
	payment_method?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	reason?:
		| 'cardholder_authentication'
		| 'issuer_requested'
		| 'liability_shift'
		| 'processing_costs'
		| 'regulatory_compliance'
		| (string & {})
		| null;
	shipping_address?: D.Out_three_d_secure_standalone_resource_shipping_address | null;
	status?:
		| 'canceled'
		| 'error'
		| 'failed'
		| 'requires_challenge'
		| 'requires_submission'
		| 'succeeded'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_three_d_secure_details = {
	authentication_flow?: ('challenge' | 'frictionless' | (string & {})) | null;
	electronic_commerce_indicator?:
		| ('01' | '02' | '05' | '06' | '07' | (string & {}))
		| null;
	result?:
		| (
				| 'attempt_acknowledged'
				| 'authenticated'
				| 'data_share_only'
				| 'exempted'
				| 'failed'
				| 'not_supported'
				| 'processing_error'
				| (string & {})
		  )
		| null;
	result_reason?:
		| (
				| 'abandoned'
				| 'bypassed'
				| 'canceled'
				| 'card_not_enrolled'
				| 'network_not_supported'
				| 'protocol_error'
				| 'rejected'
				| (string & {})
		  )
		| null;
	transaction_id?: string | null;
	version?:
		| ('1.0.2' | '2.1.0' | '2.2.0' | '2.3.0' | '2.3.1' | (string & {}))
		| null;
} & Record<string, unknown>;
export type Out_three_d_secure_details_charge = {
	authentication_flow?: ('challenge' | 'frictionless' | (string & {})) | null;
	electronic_commerce_indicator?:
		| ('01' | '02' | '05' | '06' | '07' | (string & {}))
		| null;
	exemption_indicator?: ('low_risk' | 'none' | (string & {})) | null;
	exemption_indicator_applied?: boolean | null;
	result?:
		| (
				| 'attempt_acknowledged'
				| 'authenticated'
				| 'data_share_only'
				| 'exempted'
				| 'failed'
				| 'not_supported'
				| 'processing_error'
				| (string & {})
		  )
		| null;
	result_reason?:
		| (
				| 'abandoned'
				| 'bypassed'
				| 'canceled'
				| 'card_not_enrolled'
				| 'network_not_supported'
				| 'protocol_error'
				| 'rejected'
				| (string & {})
		  )
		| null;
	transaction_id?: string | null;
	version?:
		| ('1.0.2' | '2.1.0' | '2.2.0' | '2.3.0' | '2.3.1' | (string & {}))
		| null;
} & Record<string, unknown>;
export type Out_three_d_secure_standalone_resource_acquirer_details = {
	acquirer_bin?: string | null;
	acquirer_country?: string | null;
	acquirer_merchant_id?: string | null;
	mcc?: string | null;
	merchant_name?: string | null;
	requestor_id?: string | null;
} & Record<string, unknown>;
export type Out_three_d_secure_standalone_resource_browser_details = {
	accept_header?: string | null;
	color_depth?: number | null;
	ip_address?: string | null;
	java_enabled?: boolean | null;
	javascript_enabled?: boolean | null;
	language?: string | null;
	screen_height?: number | null;
	screen_width?: number | null;
	timezone_offset?: number | null;
	user_agent?: string | null;
} & Record<string, unknown>;
export type Out_three_d_secure_standalone_resource_cartes_bancaires = {
	avalgo?: string | null;
	cb_exemption?: string | null;
	cb_score?: string | null;
} & Record<string, unknown>;
export type Out_three_d_secure_standalone_resource_challenge_details = {
	type?: 'mandated' | 'preferred' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_three_d_secure_standalone_resource_channel = {
	browser?: D.Out_three_d_secure_standalone_resource_browser_details | null;
	three_r_i?: D.Out_three_d_secure_standalone_resource_three_ri_details | null;
	type?: 'browser' | 'three_r_i' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_three_d_secure_standalone_resource_data_share_details = {
	type?: 'ds_specific' | 'emv_standard' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_three_d_secure_standalone_resource_expiry = {
	date?: string | null;
	type?: 'date' | 'never' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_three_d_secure_standalone_resource_flow_preference = {
	challenge?: D.Out_three_d_secure_standalone_resource_challenge_details | null;
	data_share?: D.Out_three_d_secure_standalone_resource_data_share_details | null;
	frictionless?: D.Out_three_d_secure_standalone_resource_frictionless_details | null;
	type?: 'challenge' | 'data_share' | 'frictionless' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_three_d_secure_standalone_resource_frictionless_details = {
	type?: 'low_risk' | 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_three_d_secure_standalone_resource_future_usage = {
	installment?: D.Out_three_d_secure_standalone_resource_installment | null;
	recurring?: D.Out_three_d_secure_standalone_resource_recurring | null;
	type?: 'card_on_file' | 'installment' | 'recurring' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_three_d_secure_standalone_resource_installment = {
	amount?: number | null;
	expiry?: D.Out_three_d_secure_standalone_resource_expiry | null;
	interval?: 'day' | (string & {}) | null;
	interval_count?: number | null;
	number?: number | null;
} & Record<string, unknown>;
export type Out_three_d_secure_standalone_resource_network_details = {
	cartes_bancaires?: D.Out_three_d_secure_standalone_resource_cartes_bancaires | null;
} & Record<string, unknown>;
export type Out_three_d_secure_standalone_resource_outcome_details = {
	acs_transaction_id?: string | null;
	ares?: string | null;
	ares_trans_status?:
		| 'A'
		| 'C'
		| 'D'
		| 'I'
		| 'N'
		| 'R'
		| 'S'
		| 'U'
		| 'Y'
		| (string & {})
		| null;
	cryptogram?: string | null;
	ds_transaction_id?: string | null;
	eci?: string | null;
	network_details?: D.Out_three_d_secure_standalone_resource_network_details | null;
	protocol_version?: '2.1.0' | '2.2.0' | '2.3.1' | (string & {}) | null;
	requestor_challenge_indicator?:
		| '01'
		| '02'
		| '03'
		| '04'
		| '05'
		| '06'
		| (string & {})
		| null;
	rreq?: string | null;
	rreq_trans_status?:
		| 'A'
		| 'C'
		| 'D'
		| 'I'
		| 'N'
		| 'R'
		| 'S'
		| 'U'
		| 'Y'
		| (string & {})
		| null;
	three_ds_server_transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_three_d_secure_standalone_resource_recurring = {
	amount?: number | null;
	expiry?: D.Out_three_d_secure_standalone_resource_expiry | null;
	interval?: 'day' | (string & {}) | null;
	interval_count?: number | null;
} & Record<string, unknown>;
export type Out_three_d_secure_standalone_resource_shipping_address = {
	city?: string | null;
	country?: string | null;
	line1?: string | null;
	line2?: string | null;
	postal_code?: string | null;
	state?: string | null;
} & Record<string, unknown>;
export type Out_three_d_secure_standalone_resource_three_ri_details = {
	previous_authentication?: string | null;
	type?:
		| 'delayed_shipment'
		| 'other_payment'
		| 'recurring'
		| 'split_shipment'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_three_d_secure_usage = {
	supported?: boolean | null;
} & Record<string, unknown>;
export type Out_thresholds_resource_usage_alert_filter = {
	customer?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	type?: 'customer' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_thresholds_resource_usage_threshold_config = {
	filters?: Array<D.Out_thresholds_resource_usage_alert_filter | null> | null;
	gte?: number | null;
	meter?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	recurrence?: 'one_time' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_token = {
	bank_account?: D.Out_bank_account | null;
	card?: D.Out_card | null;
	client_ip?: string | null;
	created?: number | null;
	id?: string | null;
	livemode?: boolean | null;
	object?: 'token' | (string & {}) | null;
	type?: string | null;
	used?: boolean | null;
} & Record<string, unknown>;
export type Out_token_card_networks = {
	preferred?: string | null;
} & Record<string, unknown>;
export type Out_topup = {
	amount?: number | null;
	balance_transaction?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	created?: number | null;
	currency?: string | null;
	description?: string | null;
	expected_availability_date?: number | null;
	failure_code?: string | null;
	failure_message?: string | null;
	id?: string | null;
	initiated_by?: ('stripe' | 'user' | (string & {})) | null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	object?: 'topup' | (string & {}) | null;
	payment_method?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	payment_method_options?: D.Out_topup_resource_payment_method_options | null;
	source?: D.Out_source | null;
	statement_descriptor?: string | null;
	status?:
		| 'canceled'
		| 'failed'
		| 'pending'
		| 'reversed'
		| 'succeeded'
		| (string & {})
		| null;
	transfer_group?: string | null;
} & Record<string, unknown>;
export type Out_topup_resource_payment_method_options = {
	us_bank_account?: D.Out_topup_resource_us_bank_account | null;
} & Record<string, unknown>;
export type Out_topup_resource_us_bank_account = {
	network?: 'ach' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_transfer = {
	amount?: number | null;
	amount_reversed?: number | null;
	balance_transaction?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	created?: number | null;
	currency?: string | null;
	description?: string | null;
	destination?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	destination_payment?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	id?: string | null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	object?: 'transfer' | (string & {}) | null;
	reversals?:
		| ({
				data?: Array<D.Out_transfer_reversal | null> | null;
				has_more?: boolean | null;
				object?: 'list' | (string & {}) | null;
				url?: string | null;
		  } & Record<string, unknown>)
		| null;
	reversed?: boolean | null;
	source_transaction?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	source_type?: string | null;
	transfer_group?: string | null;
} & Record<string, unknown>;
export type Out_transfer_data = {
	amount?: number | null;
	description?: string | null;
	destination?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	metadata?: Record<string, string> | null;
	payment_data?: D.Out_payment_data | null;
} & Record<string, unknown>;
export type Out_transfer_reversal = {
	amount?: number | null;
	balance_transaction?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	created?: number | null;
	currency?: string | null;
	destination_payment_refund?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	id?: string | null;
	metadata?: Record<string, string> | null;
	object?: 'transfer_reversal' | (string & {}) | null;
	source_refund?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	transfer?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
export type Out_transfer_schedule = {
	delay_days?: number | null;
	interval?: string | null;
	monthly_anchor?: number | null;
	monthly_payout_days?: Array<number | null> | null;
	weekly_anchor?: string | null;
	weekly_payout_days?: Array<
		| 'friday'
		| 'monday'
		| 'thursday'
		| 'tuesday'
		| 'wednesday'
		| (string & {})
		| null
	> | null;
} & Record<string, unknown>;
export type Out_transform_quantity = {
	divide_by?: number | null;
	round?: 'down' | 'up' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_transform_usage = {
	divide_by?: number | null;
	round?: 'down' | 'up' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_treasury_credit_reversal = {
	amount?: number | null;
	created?: number | null;
	currency?: string | null;
	financial_account?: string | null;
	hosted_regulatory_receipt_url?: string | null;
	id?: string | null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	network?: 'ach' | 'stripe' | (string & {}) | null;
	object?: 'treasury.credit_reversal' | (string & {}) | null;
	received_credit?: string | null;
	status?: 'canceled' | 'posted' | 'processing' | (string & {}) | null;
	status_transitions?: D.Out_treasury_received_credits_resource_status_transitions | null;
	transaction?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
} & Record<string, unknown>;
export type Out_treasury_debit_reversal = {
	amount?: number | null;
	created?: number | null;
	currency?: string | null;
	financial_account?: string | null;
	hosted_regulatory_receipt_url?: string | null;
	id?: string | null;
	linked_flows?: D.Out_treasury_received_debits_resource_debit_reversal_linked_flows | null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	network?: 'ach' | 'card' | (string & {}) | null;
	object?: 'treasury.debit_reversal' | (string & {}) | null;
	received_debit?: string | null;
	status?: 'failed' | 'processing' | 'succeeded' | (string & {}) | null;
	status_transitions?: D.Out_treasury_received_debits_resource_status_transitions | null;
	transaction?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
} & Record<string, unknown>;
export type Out_treasury_financial_account = {
	active_features?: Array<
		| 'card_issuing'
		| 'deposit_insurance'
		| 'financial_addresses.aba'
		| 'financial_addresses.aba.forwarding'
		| 'inbound_transfers.ach'
		| 'intra_stripe_flows'
		| 'outbound_payments.ach'
		| 'outbound_payments.us_domestic_wire'
		| 'outbound_transfers.ach'
		| 'outbound_transfers.us_domestic_wire'
		| 'remote_deposit_capture'
		| (string & {})
		| null
	> | null;
	balance?: D.Out_treasury_financial_accounts_resource_balance | null;
	country?: string | null;
	created?: number | null;
	features?: D.Out_treasury_financial_account_features | null;
	financial_addresses?: Array<D.Out_treasury_financial_accounts_resource_financial_address | null> | null;
	id?: string | null;
	is_default?: boolean | null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	nickname?: string | null;
	object?: 'treasury.financial_account' | (string & {}) | null;
	pending_features?: Array<
		| 'card_issuing'
		| 'deposit_insurance'
		| 'financial_addresses.aba'
		| 'financial_addresses.aba.forwarding'
		| 'inbound_transfers.ach'
		| 'intra_stripe_flows'
		| 'outbound_payments.ach'
		| 'outbound_payments.us_domestic_wire'
		| 'outbound_transfers.ach'
		| 'outbound_transfers.us_domestic_wire'
		| 'remote_deposit_capture'
		| (string & {})
		| null
	> | null;
	platform_restrictions?: D.Out_treasury_financial_accounts_resource_platform_restrictions | null;
	restricted_features?: Array<
		| 'card_issuing'
		| 'deposit_insurance'
		| 'financial_addresses.aba'
		| 'financial_addresses.aba.forwarding'
		| 'inbound_transfers.ach'
		| 'intra_stripe_flows'
		| 'outbound_payments.ach'
		| 'outbound_payments.us_domestic_wire'
		| 'outbound_transfers.ach'
		| 'outbound_transfers.us_domestic_wire'
		| 'remote_deposit_capture'
		| (string & {})
		| null
	> | null;
	status?: 'closed' | 'open' | (string & {}) | null;
	status_details?: D.Out_treasury_financial_accounts_resource_status_details | null;
	supported_currencies?: Array<string | null> | null;
} & Record<string, unknown>;
export type Out_treasury_financial_account_features = {
	card_issuing?: D.Out_treasury_financial_accounts_resource_toggle_settings | null;
	deposit_insurance?: D.Out_treasury_financial_accounts_resource_toggle_settings | null;
	financial_addresses?: D.Out_treasury_financial_accounts_resource_financial_addresses_features | null;
	inbound_transfers?: D.Out_treasury_financial_accounts_resource_inbound_transfers | null;
	intra_stripe_flows?: D.Out_treasury_financial_accounts_resource_toggle_settings | null;
	object?: 'treasury.financial_account_features' | (string & {}) | null;
	outbound_payments?: D.Out_treasury_financial_accounts_resource_outbound_payments | null;
	outbound_transfers?: D.Out_treasury_financial_accounts_resource_outbound_transfers | null;
} & Record<string, unknown>;
export type Out_treasury_inbound_transfer = {
	amount?: number | null;
	cancelable?: boolean | null;
	created?: number | null;
	currency?: string | null;
	description?: string | null;
	failure_details?: D.Out_treasury_inbound_transfers_resource_failure_details | null;
	financial_account?: string | null;
	hosted_regulatory_receipt_url?: string | null;
	id?: string | null;
	linked_flows?: D.Out_treasury_inbound_transfers_resource_inbound_transfer_resource_linked_flows | null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	object?: 'treasury.inbound_transfer' | (string & {}) | null;
	origin_payment_method?: string | null;
	origin_payment_method_details?: D.Out_inbound_transfers | null;
	returned?: boolean | null;
	statement_descriptor?: string | null;
	status?:
		| 'canceled'
		| 'failed'
		| 'processing'
		| 'succeeded'
		| (string & {})
		| null;
	status_transitions?: D.Out_treasury_inbound_transfers_resource_inbound_transfer_resource_status_transitions | null;
	transaction?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
} & Record<string, unknown>;
export type Out_treasury_outbound_payment = {
	amount?: number | null;
	cancelable?: boolean | null;
	created?: number | null;
	currency?: string | null;
	customer?: string | null;
	description?: string | null;
	destination_payment_method?: string | null;
	destination_payment_method_details?: D.Out_outbound_payments_payment_method_details | null;
	end_user_details?: D.Out_treasury_outbound_payments_resource_outbound_payment_resource_end_user_details | null;
	expected_arrival_date?: number | null;
	financial_account?: string | null;
	hosted_regulatory_receipt_url?: string | null;
	id?: string | null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	object?: 'treasury.outbound_payment' | (string & {}) | null;
	returned_details?: D.Out_treasury_outbound_payments_resource_returned_status | null;
	statement_descriptor?: string | null;
	status?:
		| 'canceled'
		| 'failed'
		| 'posted'
		| 'processing'
		| 'returned'
		| (string & {})
		| null;
	status_transitions?: D.Out_treasury_outbound_payments_resource_outbound_payment_resource_status_transitions | null;
	tracking_details?: D.Out_treasury_outbound_payments_resource_outbound_payment_resource_tracking_details | null;
	transaction?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
export type Out_treasury_outbound_transfer = {
	amount?: number | null;
	cancelable?: boolean | null;
	created?: number | null;
	currency?: string | null;
	description?: string | null;
	destination_payment_method?: string | null;
	destination_payment_method_details?: D.Out_outbound_transfers_payment_method_details | null;
	expected_arrival_date?: number | null;
	financial_account?: string | null;
	hosted_regulatory_receipt_url?: string | null;
	id?: string | null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	object?: 'treasury.outbound_transfer' | (string & {}) | null;
	returned_details?: D.Out_treasury_outbound_transfers_resource_returned_details | null;
	statement_descriptor?: string | null;
	status?:
		| 'canceled'
		| 'failed'
		| 'posted'
		| 'processing'
		| 'returned'
		| (string & {})
		| null;
	status_transitions?: D.Out_treasury_outbound_transfers_resource_status_transitions | null;
	tracking_details?: D.Out_treasury_outbound_transfers_resource_outbound_transfer_resource_tracking_details | null;
	transaction?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
export type Out_treasury_received_credit = {
	amount?: number | null;
	created?: number | null;
	currency?: string | null;
	description?: string | null;
	failure_code?:
		| (
				| 'account_closed'
				| 'account_frozen'
				| 'international_transaction'
				| 'other'
				| (string & {})
		  )
		| null;
	financial_account?: string | null;
	hosted_regulatory_receipt_url?: string | null;
	id?: string | null;
	initiating_payment_method_details?: D.Out_treasury_shared_resource_initiating_payment_method_details_initiating_payment_method_details | null;
	linked_flows?: D.Out_treasury_received_credits_resource_linked_flows | null;
	livemode?: boolean | null;
	network?:
		| 'ach'
		| 'card'
		| 'rtp'
		| 'stripe'
		| 'us_domestic_wire'
		| (string & {})
		| null;
	object?: 'treasury.received_credit' | (string & {}) | null;
	reversal_details?: D.Out_treasury_received_credits_resource_reversal_details | null;
	status?: 'failed' | 'succeeded' | (string & {}) | null;
	transaction?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
} & Record<string, unknown>;
export type Out_treasury_received_debit = {
	amount?: number | null;
	created?: number | null;
	currency?: string | null;
	description?: string | null;
	failure_code?:
		| (
				| 'account_closed'
				| 'account_frozen'
				| 'insufficient_funds'
				| 'international_transaction'
				| 'other'
				| (string & {})
		  )
		| null;
	financial_account?: string | null;
	hosted_regulatory_receipt_url?: string | null;
	id?: string | null;
	initiating_payment_method_details?: D.Out_treasury_shared_resource_initiating_payment_method_details_initiating_payment_method_details | null;
	linked_flows?: D.Out_treasury_received_debits_resource_linked_flows | null;
	livemode?: boolean | null;
	network?: 'ach' | 'card' | 'stripe' | (string & {}) | null;
	object?: 'treasury.received_debit' | (string & {}) | null;
	reversal_details?: D.Out_treasury_received_debits_resource_reversal_details | null;
	status?: 'failed' | 'succeeded' | (string & {}) | null;
	transaction?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
} & Record<string, unknown>;
export type Out_treasury_transaction = {
	amount?: number | null;
	balance_impact?: D.Out_treasury_transactions_resource_balance_impact | null;
	created?: number | null;
	currency?: string | null;
	description?: string | null;
	entries?:
		| ({
				data?: Array<D.Out_treasury_transaction_entry | null> | null;
				has_more?: boolean | null;
				object?: 'list' | (string & {}) | null;
				url?: string | null;
		  } & Record<string, unknown>)
		| null;
	financial_account?: string | null;
	flow?: string | null;
	flow_details?: D.Out_treasury_transactions_resource_flow_details | null;
	flow_type?:
		| 'credit_reversal'
		| 'debit_reversal'
		| 'inbound_transfer'
		| 'issuing_authorization'
		| 'other'
		| 'outbound_payment'
		| 'outbound_transfer'
		| 'received_credit'
		| 'received_debit'
		| (string & {})
		| null;
	id?: string | null;
	livemode?: boolean | null;
	object?: 'treasury.transaction' | (string & {}) | null;
	status?: 'open' | 'posted' | 'void' | (string & {}) | null;
	status_transitions?: D.Out_treasury_transactions_resource_abstract_transaction_resource_status_transitions | null;
} & Record<string, unknown>;
export type Out_treasury_transaction_entry = {
	balance_impact?: D.Out_treasury_transactions_resource_balance_impact | null;
	created?: number | null;
	currency?: string | null;
	effective_at?: number | null;
	financial_account?: string | null;
	flow?: string | null;
	flow_details?: D.Out_treasury_transactions_resource_flow_details | null;
	flow_type?:
		| 'credit_reversal'
		| 'debit_reversal'
		| 'inbound_transfer'
		| 'issuing_authorization'
		| 'other'
		| 'outbound_payment'
		| 'outbound_transfer'
		| 'received_credit'
		| 'received_debit'
		| (string & {})
		| null;
	id?: string | null;
	livemode?: boolean | null;
	object?: 'treasury.transaction_entry' | (string & {}) | null;
	transaction?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	type?:
		| 'credit_reversal'
		| 'credit_reversal_posting'
		| 'debit_reversal'
		| 'inbound_transfer'
		| 'inbound_transfer_return'
		| 'issuing_authorization_hold'
		| 'issuing_authorization_release'
		| 'other'
		| 'outbound_payment'
		| 'outbound_payment_cancellation'
		| 'outbound_payment_failure'
		| 'outbound_payment_posting'
		| 'outbound_payment_return'
		| 'outbound_transfer'
		| 'outbound_transfer_cancellation'
		| 'outbound_transfer_failure'
		| 'outbound_transfer_posting'
		| 'outbound_transfer_return'
		| 'received_credit'
		| 'received_debit'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_treasury_financial_accounts_resource_aba_record = {
	account_holder_name?: string | null;
	account_number?: string | null;
	account_number_last4?: string | null;
	bank_name?: string | null;
	routing_number?: string | null;
} & Record<string, unknown>;
export type Out_treasury_financial_accounts_resource_aba_toggle_settings = {
	requested?: boolean | null;
	status?: 'active' | 'pending' | 'restricted' | (string & {}) | null;
	status_details?: Array<D.Out_treasury_financial_accounts_resource_toggles_setting_status_details | null> | null;
} & Record<string, unknown>;
export type Out_treasury_financial_accounts_resource_balance = {
	cash?: Record<string, number> | null;
	inbound_pending?: Record<string, number> | null;
	outbound_pending?: Record<string, number> | null;
} & Record<string, unknown>;
export type Out_treasury_financial_accounts_resource_closed_status_details = {
	reasons?: Array<
		'account_rejected' | 'closed_by_platform' | 'other' | (string & {}) | null
	> | null;
} & Record<string, unknown>;
export type Out_treasury_financial_accounts_resource_financial_address = {
	aba?: D.Out_treasury_financial_accounts_resource_aba_record | null;
	supported_networks?: Array<
		'ach' | 'rtp' | 'us_domestic_wire' | (string & {}) | null
	> | null;
	type?: 'aba' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_treasury_financial_accounts_resource_financial_addresses_features =
	{
		aba?: D.Out_treasury_financial_accounts_resource_aba_toggle_settings | null;
	} & Record<string, unknown>;
export type Out_treasury_financial_accounts_resource_inbound_ach_toggle_settings =
	{
		requested?: boolean | null;
		status?: 'active' | 'pending' | 'restricted' | (string & {}) | null;
		status_details?: Array<D.Out_treasury_financial_accounts_resource_toggles_setting_status_details | null> | null;
	} & Record<string, unknown>;
export type Out_treasury_financial_accounts_resource_inbound_transfers = {
	ach?: D.Out_treasury_financial_accounts_resource_inbound_ach_toggle_settings | null;
} & Record<string, unknown>;
export type Out_treasury_financial_accounts_resource_outbound_ach_toggle_settings =
	{
		requested?: boolean | null;
		status?: 'active' | 'pending' | 'restricted' | (string & {}) | null;
		status_details?: Array<D.Out_treasury_financial_accounts_resource_toggles_setting_status_details | null> | null;
	} & Record<string, unknown>;
export type Out_treasury_financial_accounts_resource_outbound_payments = {
	ach?: D.Out_treasury_financial_accounts_resource_outbound_ach_toggle_settings | null;
	us_domestic_wire?: D.Out_treasury_financial_accounts_resource_toggle_settings | null;
} & Record<string, unknown>;
export type Out_treasury_financial_accounts_resource_outbound_transfers = {
	ach?: D.Out_treasury_financial_accounts_resource_outbound_ach_toggle_settings | null;
	us_domestic_wire?: D.Out_treasury_financial_accounts_resource_toggle_settings | null;
} & Record<string, unknown>;
export type Out_treasury_financial_accounts_resource_platform_restrictions = {
	inbound_flows?: ('restricted' | 'unrestricted' | (string & {})) | null;
	outbound_flows?: ('restricted' | 'unrestricted' | (string & {})) | null;
} & Record<string, unknown>;
export type Out_treasury_financial_accounts_resource_status_details = {
	closed?: D.Out_treasury_financial_accounts_resource_closed_status_details | null;
} & Record<string, unknown>;
export type Out_treasury_financial_accounts_resource_toggle_settings = {
	requested?: boolean | null;
	status?: 'active' | 'pending' | 'restricted' | (string & {}) | null;
	status_details?: Array<D.Out_treasury_financial_accounts_resource_toggles_setting_status_details | null> | null;
} & Record<string, unknown>;
export type Out_treasury_financial_accounts_resource_toggles_setting_status_details =
	{
		code?:
			| 'activating'
			| 'capability_not_requested'
			| 'financial_account_closed'
			| 'rejected_other'
			| 'rejected_unsupported_business'
			| 'requirements_past_due'
			| 'requirements_pending_verification'
			| 'restricted_by_platform'
			| 'restricted_other'
			| (string & {})
			| null;
		resolution?:
			| (
					| 'contact_stripe'
					| 'provide_information'
					| 'remove_restriction'
					| (string & {})
			  )
			| null;
		restriction?: 'inbound_flows' | 'outbound_flows' | (string & {}) | null;
	} & Record<string, unknown>;
export type Out_treasury_inbound_transfers_resource_failure_details = {
	code?:
		| 'account_closed'
		| 'account_frozen'
		| 'bank_account_restricted'
		| 'bank_ownership_changed'
		| 'debit_not_authorized'
		| 'incorrect_account_holder_address'
		| 'incorrect_account_holder_name'
		| 'incorrect_account_holder_tax_id'
		| 'insufficient_funds'
		| 'invalid_account_number'
		| 'invalid_currency'
		| 'no_account'
		| 'other'
		| (string & {})
		| null;
	network_details?: D.Out_treasury_inbound_transfers_resource_failure_details_resource_network_details | null;
} & Record<string, unknown>;
export type Out_treasury_inbound_transfers_resource_failure_details_resource_network_details =
	{
		ach?: D.Out_treasury_shared_resource_failure_details_ach | null;
	} & Record<string, unknown>;
export type Out_treasury_inbound_transfers_resource_inbound_transfer_resource_linked_flows =
	{
		received_debit?: string | null;
	} & Record<string, unknown>;
export type Out_treasury_inbound_transfers_resource_inbound_transfer_resource_status_transitions =
	{
		canceled_at?: number | null;
		failed_at?: number | null;
		succeeded_at?: number | null;
	} & Record<string, unknown>;
export type Out_treasury_outbound_payments_resource_ach_tracking_details = {
	trace_id?: string | null;
} & Record<string, unknown>;
export type Out_treasury_outbound_payments_resource_outbound_payment_resource_end_user_details =
	{
		ip_address?: string | null;
		present?: boolean | null;
	} & Record<string, unknown>;
export type Out_treasury_outbound_payments_resource_outbound_payment_resource_status_transitions =
	{
		canceled_at?: number | null;
		failed_at?: number | null;
		posted_at?: number | null;
		returned_at?: number | null;
	} & Record<string, unknown>;
export type Out_treasury_outbound_payments_resource_outbound_payment_resource_tracking_details =
	{
		ach?: D.Out_treasury_outbound_payments_resource_ach_tracking_details | null;
		type?: 'ach' | 'us_domestic_wire' | (string & {}) | null;
		us_domestic_wire?: D.Out_treasury_outbound_payments_resource_us_domestic_wire_tracking_details | null;
	} & Record<string, unknown>;
export type Out_treasury_outbound_payments_resource_returned_status = {
	code?:
		| 'account_closed'
		| 'account_frozen'
		| 'bank_account_restricted'
		| 'bank_ownership_changed'
		| 'declined'
		| 'incorrect_account_holder_name'
		| 'invalid_account_number'
		| 'invalid_currency'
		| 'no_account'
		| 'other'
		| (string & {})
		| null;
	network_details?: D.Out_treasury_shared_resource_failure_details_network_details | null;
	transaction?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
export type Out_treasury_outbound_payments_resource_us_domestic_wire_tracking_details =
	{
		chips?: string | null;
		imad?: string | null;
		omad?: string | null;
	} & Record<string, unknown>;
export type Out_treasury_outbound_transfers_resource_ach_tracking_details = {
	trace_id?: string | null;
} & Record<string, unknown>;
export type Out_treasury_outbound_transfers_resource_outbound_transfer_resource_tracking_details =
	{
		ach?: D.Out_treasury_outbound_transfers_resource_ach_tracking_details | null;
		type?: 'ach' | 'us_domestic_wire' | (string & {}) | null;
		us_domestic_wire?: D.Out_treasury_outbound_transfers_resource_us_domestic_wire_tracking_details | null;
	} & Record<string, unknown>;
export type Out_treasury_outbound_transfers_resource_returned_details = {
	code?:
		| 'account_closed'
		| 'account_frozen'
		| 'bank_account_restricted'
		| 'bank_ownership_changed'
		| 'declined'
		| 'incorrect_account_holder_name'
		| 'invalid_account_number'
		| 'invalid_currency'
		| 'no_account'
		| 'other'
		| (string & {})
		| null;
	network_details?: D.Out_treasury_shared_resource_failure_details_network_details | null;
	transaction?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
export type Out_treasury_outbound_transfers_resource_status_transitions = {
	canceled_at?: number | null;
	failed_at?: number | null;
	posted_at?: number | null;
	returned_at?: number | null;
} & Record<string, unknown>;
export type Out_treasury_outbound_transfers_resource_us_domestic_wire_tracking_details =
	{
		chips?: string | null;
		imad?: string | null;
		omad?: string | null;
	} & Record<string, unknown>;
export type Out_treasury_received_credits_resource_linked_flows = {
	credit_reversal?: string | null;
	issuing_authorization?: string | null;
	issuing_transaction?: string | null;
	source_flow?: string | null;
	source_flow_details?: D.Out_treasury_received_credits_resource_source_flows_details | null;
	source_flow_type?: string | null;
} & Record<string, unknown>;
export type Out_treasury_received_credits_resource_reversal_details = {
	deadline?: number | null;
	restricted_reason?:
		| (
				| 'already_reversed'
				| 'deadline_passed'
				| 'network_restricted'
				| 'other'
				| 'source_flow_restricted'
				| (string & {})
		  )
		| null;
} & Record<string, unknown>;
export type Out_treasury_received_credits_resource_source_flows_details = {
	credit_reversal?: D.Out_treasury_credit_reversal | null;
	outbound_payment?: D.Out_treasury_outbound_payment | null;
	outbound_transfer?: D.Out_treasury_outbound_transfer | null;
	payout?: D.Out_payout | null;
	type?:
		| 'credit_reversal'
		| 'other'
		| 'outbound_payment'
		| 'outbound_transfer'
		| 'payout'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_treasury_received_credits_resource_status_transitions = {
	posted_at?: number | null;
} & Record<string, unknown>;
export type Out_treasury_received_debits_resource_debit_reversal_linked_flows =
	{
		issuing_dispute?: string | null;
	} & Record<string, unknown>;
export type Out_treasury_received_debits_resource_linked_flows = {
	debit_reversal?: string | null;
	inbound_transfer?: string | null;
	issuing_authorization?: string | null;
	issuing_transaction?: string | null;
	payout?: string | null;
	topup?: string | null;
} & Record<string, unknown>;
export type Out_treasury_received_debits_resource_reversal_details = {
	deadline?: number | null;
	restricted_reason?:
		| (
				| 'already_reversed'
				| 'deadline_passed'
				| 'network_restricted'
				| 'other'
				| 'source_flow_restricted'
				| (string & {})
		  )
		| null;
} & Record<string, unknown>;
export type Out_treasury_received_debits_resource_status_transitions = {
	completed_at?: number | null;
} & Record<string, unknown>;
export type Out_treasury_shared_resource_billing_details = {
	address?: D.Out_address | null;
	email?: string | null;
	name?: string | null;
} & Record<string, unknown>;
export type Out_treasury_shared_resource_failure_details_ach = {
	return_code?: string | null;
	return_reason?: string | null;
} & Record<string, unknown>;
export type Out_treasury_shared_resource_failure_details_network_details = {
	ach?: D.Out_treasury_shared_resource_failure_details_ach | null;
} & Record<string, unknown>;
export type Out_treasury_shared_resource_initiating_payment_method_details_initiating_payment_method_details =
	{
		balance?: 'payments' | (string & {}) | null;
		billing_details?: D.Out_treasury_shared_resource_billing_details | null;
		financial_account?: D.Out_received_payment_method_details_financial_account | null;
		issuing_card?: string | null;
		type?:
			| 'balance'
			| 'financial_account'
			| 'issuing_card'
			| 'stripe'
			| 'us_bank_account'
			| (string & {})
			| null;
		us_bank_account?: D.Out_treasury_shared_resource_initiating_payment_method_details_us_bank_account | null;
	} & Record<string, unknown>;
export type Out_treasury_shared_resource_initiating_payment_method_details_us_bank_account =
	{
		bank_name?: string | null;
		last4?: string | null;
		routing_number?: string | null;
	} & Record<string, unknown>;
export type Out_treasury_transactions_resource_abstract_transaction_resource_status_transitions =
	{
		posted_at?: number | null;
		void_at?: number | null;
	} & Record<string, unknown>;
export type Out_treasury_transactions_resource_balance_impact = {
	cash?: number | null;
	inbound_pending?: number | null;
	outbound_pending?: number | null;
} & Record<string, unknown>;
export type Out_treasury_transactions_resource_flow_details = {
	credit_reversal?: D.Out_treasury_credit_reversal | null;
	debit_reversal?: D.Out_treasury_debit_reversal | null;
	inbound_transfer?: D.Out_treasury_inbound_transfer | null;
	issuing_authorization?: D.Out_issuing_authorization | null;
	outbound_payment?: D.Out_treasury_outbound_payment | null;
	outbound_transfer?: D.Out_treasury_outbound_transfer | null;
	received_credit?: D.Out_treasury_received_credit | null;
	received_debit?: D.Out_treasury_received_debit | null;
	type?:
		| 'credit_reversal'
		| 'debit_reversal'
		| 'inbound_transfer'
		| 'issuing_authorization'
		| 'other'
		| 'outbound_payment'
		| 'outbound_transfer'
		| 'received_credit'
		| 'received_debit'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_us_bank_account_networks = {
	preferred?: string | null;
	supported?: Array<'ach' | 'us_domestic_wire' | (string & {}) | null> | null;
} & Record<string, unknown>;
export type Out_verification_session_redaction = {
	status?: 'processing' | 'redacted' | 'validated' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_webhook_endpoint = {
	api_version?: string | null;
	application?: string | null;
	created?: number | null;
	description?: string | null;
	enabled_events?: Array<string | null> | null;
	id?: string | null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	object?: 'webhook_endpoint' | (string & {}) | null;
	secret?: string | null;
	status?: string | null;
	url?: string | null;
} & Record<string, unknown>;

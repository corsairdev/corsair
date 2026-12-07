// Generated from stripe/openapi@19469236f0bc (2026-11-18.endive). Run the Stripe generator to update.
import type * as D from './operation-type-defs';
export type Out_account = {
	business_profile?: D.Out_account_business_profile | null;
	business_type?:
		| (
				| 'company'
				| 'government_entity'
				| 'individual'
				| 'non_profit'
				| (string & {})
		  )
		| null;
	capabilities?: D.Out_account_capabilities | null;
	charges_enabled?: boolean | null;
	company?: D.Out_legal_entity_company | null;
	controller?: D.Out_account_unification_account_controller | null;
	country?: string | null;
	created?: number | null;
	default_currency?: string | null;
	details_submitted?: boolean | null;
	email?: string | null;
	external_accounts?:
		| ({
				data?: Array<D.Out_external_account | null> | null;
				has_more?: boolean | null;
				object?: 'list' | (string & {}) | null;
				url?: string | null;
		  } & Record<string, unknown>)
		| null;
	future_requirements?: D.Out_account_future_requirements | null;
	groups?: D.Out_account_group_membership | null;
	id?: string | null;
	individual?: D.Out_person | null;
	metadata?: Record<string, string> | null;
	object?: 'account' | (string & {}) | null;
	payouts_enabled?: boolean | null;
	requirements?: D.Out_account_requirements | null;
	settings?: D.Out_account_settings | null;
	tos_acceptance?: D.Out_account_tos_acceptance | null;
	type?: 'custom' | 'express' | 'none' | 'standard' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_account_annual_revenue = {
	amount?: number | null;
	currency?: string | null;
	fiscal_year_end?: string | null;
} & Record<string, unknown>;
export type Out_account_bacs_debit_payments_settings = {
	display_name?: string | null;
	service_user_number?: string | null;
} & Record<string, unknown>;
export type Out_account_branding_settings = {
	icon?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	logo?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	primary_color?: string | null;
	secondary_color?: string | null;
} & Record<string, unknown>;
export type Out_account_business_profile = {
	annual_revenue?: D.Out_account_annual_revenue | null;
	estimated_worker_count?: number | null;
	mcc?: string | null;
	minority_owned_business_designation?: Array<
		| 'lgbtqi_owned_business'
		| 'minority_owned_business'
		| 'none_of_these_apply'
		| 'prefer_not_to_answer'
		| 'women_owned_business'
		| (string & {})
		| null
	> | null;
	monthly_estimated_revenue?: D.Out_account_monthly_estimated_revenue | null;
	name?: string | null;
	product_description?: string | null;
	specified_commercial_transactions_act_url?: string | null;
	support_address?: D.Out_address | null;
	support_email?: string | null;
	support_phone?: string | null;
	support_url?: string | null;
	url?: string | null;
} & Record<string, unknown>;
export type Out_account_capabilities = {
	acss_debit_payments?:
		| 'active'
		| 'inactive'
		| 'pending'
		| (string & {})
		| null;
	affirm_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	afterpay_clearpay_payments?:
		| 'active'
		| 'inactive'
		| 'pending'
		| (string & {})
		| null;
	alma_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	amazon_pay_payments?:
		| 'active'
		| 'inactive'
		| 'pending'
		| (string & {})
		| null;
	app_distribution?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	au_becs_debit_payments?:
		| 'active'
		| 'inactive'
		| 'pending'
		| (string & {})
		| null;
	bacs_debit_payments?:
		| 'active'
		| 'inactive'
		| 'pending'
		| (string & {})
		| null;
	bancontact_payments?:
		| 'active'
		| 'inactive'
		| 'pending'
		| (string & {})
		| null;
	bank_transfer_payments?:
		| 'active'
		| 'inactive'
		| 'pending'
		| (string & {})
		| null;
	billie_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	bizum_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	blik_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	blik_recurring_payments?:
		| 'active'
		| 'inactive'
		| 'pending'
		| (string & {})
		| null;
	boleto_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	card_issuing?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	card_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	cartes_bancaires_payments?:
		| 'active'
		| 'inactive'
		| 'pending'
		| (string & {})
		| null;
	cashapp_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	crypto_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	eps_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	fpx_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	gb_bank_transfer_payments?:
		| 'active'
		| 'inactive'
		| 'pending'
		| (string & {})
		| null;
	giropay_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	grabpay_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	ideal_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	india_international_payments?:
		| 'active'
		| 'inactive'
		| 'pending'
		| (string & {})
		| null;
	jcb_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	jp_bank_transfer_payments?:
		| 'active'
		| 'inactive'
		| 'pending'
		| (string & {})
		| null;
	kakao_pay_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	klarna_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	konbini_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	kr_card_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	legacy_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	link_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	mb_way_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	mobilepay_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	multibanco_payments?:
		| 'active'
		| 'inactive'
		| 'pending'
		| (string & {})
		| null;
	mx_bank_transfer_payments?:
		| 'active'
		| 'inactive'
		| 'pending'
		| (string & {})
		| null;
	naver_pay_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	nz_bank_account_becs_debit_payments?:
		| 'active'
		| 'inactive'
		| 'pending'
		| (string & {})
		| null;
	oxxo_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	p24_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	pay_by_bank_payments?:
		| 'active'
		| 'inactive'
		| 'pending'
		| (string & {})
		| null;
	payco_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	paynow_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	paypay_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	payto_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	pix_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	promptpay_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	revolut_pay_payments?:
		| 'active'
		| 'inactive'
		| 'pending'
		| (string & {})
		| null;
	samsung_pay_payments?:
		| 'active'
		| 'inactive'
		| 'pending'
		| (string & {})
		| null;
	satispay_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	scalapay_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	sepa_bank_transfer_payments?:
		| 'active'
		| 'inactive'
		| 'pending'
		| (string & {})
		| null;
	sepa_debit_payments?:
		| 'active'
		| 'inactive'
		| 'pending'
		| (string & {})
		| null;
	sequra_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	sofort_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	sunbit_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	swish_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	tax_reporting_us_1099_k?:
		| 'active'
		| 'inactive'
		| 'pending'
		| (string & {})
		| null;
	tax_reporting_us_1099_misc?:
		| 'active'
		| 'inactive'
		| 'pending'
		| (string & {})
		| null;
	transfers?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	treasury?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	twint_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	upi_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	us_bank_account_ach_payments?:
		| 'active'
		| 'inactive'
		| 'pending'
		| (string & {})
		| null;
	us_bank_transfer_payments?:
		| 'active'
		| 'inactive'
		| 'pending'
		| (string & {})
		| null;
	wero_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	zip_payments?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_account_capability_future_requirements = {
	alternatives?: Array<D.Out_account_requirements_alternative | null> | null;
	current_deadline?: number | null;
	currently_due?: Array<string | null> | null;
	disabled_reason?:
		| (
				| 'other'
				| 'paused.inactivity'
				| 'pending.onboarding'
				| 'pending.review'
				| 'platform_disabled'
				| 'platform_paused'
				| 'rejected.inactivity'
				| 'rejected.other'
				| 'rejected.unsupported_business'
				| 'requirements.fields_needed'
				| (string & {})
		  )
		| null;
	errors?: Array<D.Out_account_requirements_error | null> | null;
	eventually_due?: Array<string | null> | null;
	past_due?: Array<string | null> | null;
	pending_verification?: Array<string | null> | null;
} & Record<string, unknown>;
export type Out_account_capability_requirements = {
	alternatives?: Array<D.Out_account_requirements_alternative | null> | null;
	current_deadline?: number | null;
	currently_due?: Array<string | null> | null;
	disabled_reason?:
		| (
				| 'other'
				| 'paused.inactivity'
				| 'pending.onboarding'
				| 'pending.review'
				| 'platform_disabled'
				| 'platform_paused'
				| 'rejected.inactivity'
				| 'rejected.other'
				| 'rejected.unsupported_business'
				| 'requirements.fields_needed'
				| (string & {})
		  )
		| null;
	errors?: Array<D.Out_account_requirements_error | null> | null;
	eventually_due?: Array<string | null> | null;
	past_due?: Array<string | null> | null;
	pending_verification?: Array<string | null> | null;
} & Record<string, unknown>;
export type Out_account_card_issuing_settings = {
	tos_acceptance?: D.Out_card_issuing_account_terms_of_service | null;
} & Record<string, unknown>;
export type Out_account_card_payments_settings = {
	decline_on?: D.Out_account_decline_charge_on | null;
	statement_descriptor_prefix?: string | null;
	statement_descriptor_prefix_kana?: string | null;
	statement_descriptor_prefix_kanji?: string | null;
} & Record<string, unknown>;
export type Out_account_dashboard_settings = {
	display_name?: string | null;
	timezone?: string | null;
} & Record<string, unknown>;
export type Out_account_decline_charge_on = {
	avs_failure?: boolean | null;
	cvc_failure?: boolean | null;
} & Record<string, unknown>;
export type Out_account_future_requirements = {
	alternatives?: Array<D.Out_account_requirements_alternative | null> | null;
	current_deadline?: number | null;
	currently_due?: Array<string | null> | null;
	disabled_reason?:
		| (
				| 'action_required.requested_capabilities'
				| 'listed'
				| 'other'
				| 'platform_paused'
				| 'rejected.fraud'
				| 'rejected.incomplete_verification'
				| 'rejected.listed'
				| 'rejected.other'
				| 'rejected.platform_fraud'
				| 'rejected.platform_other'
				| 'rejected.platform_terms_of_service'
				| 'rejected.terms_of_service'
				| 'requirements.past_due'
				| 'requirements.pending_verification'
				| 'under_review'
				| (string & {})
		  )
		| null;
	errors?: Array<D.Out_account_requirements_error | null> | null;
	eventually_due?: Array<string | null> | null;
	past_due?: Array<string | null> | null;
	pending_verification?: Array<string | null> | null;
} & Record<string, unknown>;
export type Out_account_group_membership = {
	payments_pricing?: string | null;
} & Record<string, unknown>;
export type Out_account_invoices_settings = {
	default_account_tax_ids?: Array<
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	hosted_payment_method_save?:
		| ('always' | 'never' | 'offer' | (string & {}))
		| null;
} & Record<string, unknown>;
export type Out_account_link = {
	created?: number | null;
	expires_at?: number | null;
	object?: 'account_link' | (string & {}) | null;
	url?: string | null;
} & Record<string, unknown>;
export type Out_account_monthly_estimated_revenue = {
	amount?: number | null;
	currency?: string | null;
} & Record<string, unknown>;
export type Out_account_payments_settings = {
	statement_descriptor?: string | null;
	statement_descriptor_kana?: string | null;
	statement_descriptor_kanji?: string | null;
	statement_descriptor_prefix_kana?: string | null;
	statement_descriptor_prefix_kanji?: string | null;
} & Record<string, unknown>;
export type Out_account_payout_settings = {
	debit_negative_balances?: boolean | null;
	schedule?: D.Out_transfer_schedule | null;
	statement_descriptor?: string | null;
} & Record<string, unknown>;
export type Out_account_paypay_payments_settings = {
	additional_files?: Array<string | null> | null;
	goods_type?: 'digital_content' | 'other' | (string & {}) | null;
	site?: D.Out_account_paypay_site_settings | null;
} & Record<string, unknown>;
export type Out_account_paypay_site_accessible_settings = Record<
	string,
	unknown
>;
export type Out_account_paypay_site_in_development_settings = {
	password_provided?: boolean | null;
	username?: string | null;
} & Record<string, unknown>;
export type Out_account_paypay_site_restricted_settings = {
	payment_flow_file?: string | null;
} & Record<string, unknown>;
export type Out_account_paypay_site_settings = {
	accessible?: D.Out_account_paypay_site_accessible_settings | null;
	in_development?: D.Out_account_paypay_site_in_development_settings | null;
	restricted?: D.Out_account_paypay_site_restricted_settings | null;
	type?: 'accessible' | 'in_development' | 'restricted' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_account_requirements = {
	alternatives?: Array<D.Out_account_requirements_alternative | null> | null;
	current_deadline?: number | null;
	currently_due?: Array<string | null> | null;
	disabled_reason?:
		| (
				| 'action_required.requested_capabilities'
				| 'listed'
				| 'other'
				| 'platform_paused'
				| 'rejected.fraud'
				| 'rejected.incomplete_verification'
				| 'rejected.listed'
				| 'rejected.other'
				| 'rejected.platform_fraud'
				| 'rejected.platform_other'
				| 'rejected.platform_terms_of_service'
				| 'rejected.terms_of_service'
				| 'requirements.past_due'
				| 'requirements.pending_verification'
				| 'under_review'
				| (string & {})
		  )
		| null;
	errors?: Array<D.Out_account_requirements_error | null> | null;
	eventually_due?: Array<string | null> | null;
	past_due?: Array<string | null> | null;
	pending_verification?: Array<string | null> | null;
} & Record<string, unknown>;
export type Out_account_requirements_alternative = {
	alternative_fields_due?: Array<string | null> | null;
	original_fields_due?: Array<string | null> | null;
} & Record<string, unknown>;
export type Out_account_requirements_error = {
	code?:
		| 'external_request'
		| 'information_missing'
		| 'invalid_address_city_state_postal_code'
		| 'invalid_address_cmra_address'
		| 'invalid_address_highway_contract_box'
		| 'invalid_address_private_mailbox'
		| 'invalid_address_registered_agent_address'
		| 'invalid_business_profile_name'
		| 'invalid_business_profile_name_denylisted'
		| 'invalid_company_name_denylisted'
		| 'invalid_dob_age_over_maximum'
		| 'invalid_dob_age_under_18'
		| 'invalid_dob_age_under_minimum'
		| 'invalid_product_description_length'
		| 'invalid_product_description_url_match'
		| 'invalid_representative_country'
		| 'invalid_signator'
		| 'invalid_statement_descriptor_business_mismatch'
		| 'invalid_statement_descriptor_denylisted'
		| 'invalid_statement_descriptor_length'
		| 'invalid_statement_descriptor_prefix_denylisted'
		| 'invalid_statement_descriptor_prefix_mismatch'
		| 'invalid_street_address'
		| 'invalid_tax_id'
		| 'invalid_tax_id_format'
		| 'invalid_tos_acceptance'
		| 'invalid_url_denylisted'
		| 'invalid_url_format'
		| 'invalid_url_length'
		| 'invalid_url_web_presence_detected'
		| 'invalid_url_website_business_information_mismatch'
		| 'invalid_url_website_empty'
		| 'invalid_url_website_inaccessible'
		| 'invalid_url_website_inaccessible_geoblocked'
		| 'invalid_url_website_inaccessible_password_protected'
		| 'invalid_url_website_incomplete'
		| 'invalid_url_website_incomplete_cancellation_policy'
		| 'invalid_url_website_incomplete_customer_service_details'
		| 'invalid_url_website_incomplete_legal_restrictions'
		| 'invalid_url_website_incomplete_refund_policy'
		| 'invalid_url_website_incomplete_return_policy'
		| 'invalid_url_website_incomplete_terms_and_conditions'
		| 'invalid_url_website_incomplete_under_construction'
		| 'invalid_url_website_other'
		| 'invalid_value_other'
		| 'unsupported_business_type'
		| 'verification_directors_mismatch'
		| 'verification_document_address_mismatch'
		| 'verification_document_address_missing'
		| 'verification_document_corrupt'
		| 'verification_document_country_not_supported'
		| 'verification_document_directors_mismatch'
		| 'verification_document_dob_mismatch'
		| 'verification_document_duplicate_type'
		| 'verification_document_expired'
		| 'verification_document_failed_copy'
		| 'verification_document_failed_greyscale'
		| 'verification_document_failed_other'
		| 'verification_document_failed_test_mode'
		| 'verification_document_fraudulent'
		| 'verification_document_id_number_mismatch'
		| 'verification_document_id_number_missing'
		| 'verification_document_incomplete'
		| 'verification_document_invalid'
		| 'verification_document_issue_or_expiry_date_missing'
		| 'verification_document_manipulated'
		| 'verification_document_missing_back'
		| 'verification_document_missing_front'
		| 'verification_document_name_mismatch'
		| 'verification_document_name_missing'
		| 'verification_document_nationality_mismatch'
		| 'verification_document_not_readable'
		| 'verification_document_not_signed'
		| 'verification_document_not_uploaded'
		| 'verification_document_photo_mismatch'
		| 'verification_document_too_large'
		| 'verification_document_type_not_supported'
		| 'verification_extraneous_directors'
		| 'verification_failed_address_match'
		| 'verification_failed_authorizer_authority'
		| 'verification_failed_business_iec_number'
		| 'verification_failed_document_match'
		| 'verification_failed_id_number_match'
		| 'verification_failed_keyed_identity'
		| 'verification_failed_keyed_match'
		| 'verification_failed_name_match'
		| 'verification_failed_other'
		| 'verification_failed_representative_authority'
		| 'verification_failed_residential_address'
		| 'verification_failed_tax_id_match'
		| 'verification_failed_tax_id_not_issued'
		| 'verification_legal_entity_structure_mismatch'
		| 'verification_missing_directors'
		| 'verification_missing_executives'
		| 'verification_missing_owners'
		| 'verification_rejected_ownership_exemption_reason'
		| 'verification_requires_additional_memorandum_of_associations'
		| 'verification_requires_additional_proof_of_registration'
		| 'verification_supportability'
		| (string & {})
		| null;
	reason?: string | null;
	requirement?: string | null;
} & Record<string, unknown>;
export type Out_account_sepa_debit_payments_settings = {
	creditor_id?: string | null;
} & Record<string, unknown>;
export type Out_account_session = {
	account?: string | null;
	client_secret?: string | null;
	components?: D.Out_connect_embedded_account_session_create_components | null;
	expires_at?: number | null;
	livemode?: boolean | null;
	object?: 'account_session' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_account_settings = {
	bacs_debit_payments?: D.Out_account_bacs_debit_payments_settings | null;
	branding?: D.Out_account_branding_settings | null;
	card_issuing?: D.Out_account_card_issuing_settings | null;
	card_payments?: D.Out_account_card_payments_settings | null;
	dashboard?: D.Out_account_dashboard_settings | null;
	invoices?: D.Out_account_invoices_settings | null;
	payments?: D.Out_account_payments_settings | null;
	payouts?: D.Out_account_payout_settings | null;
	paypay_payments?: D.Out_account_paypay_payments_settings | null;
	sepa_debit_payments?: D.Out_account_sepa_debit_payments_settings | null;
	treasury?: D.Out_account_treasury_settings | null;
} & Record<string, unknown>;
export type Out_account_terms_of_service = {
	date?: number | null;
	ip?: string | null;
	user_agent?: string | null;
} & Record<string, unknown>;
export type Out_account_tos_acceptance = {
	date?: number | null;
	ip?: string | null;
	service_agreement?: string | null;
	user_agent?: string | null;
} & Record<string, unknown>;
export type Out_account_treasury_settings = {
	tos_acceptance?: D.Out_account_terms_of_service | null;
} & Record<string, unknown>;
export type Out_account_unification_account_controller = {
	fees?: D.Out_account_unification_account_controller_fees | null;
	is_controller?: boolean | null;
	losses?: D.Out_account_unification_account_controller_losses | null;
	requirement_collection?: 'application' | 'stripe' | (string & {}) | null;
	stripe_dashboard?: D.Out_account_unification_account_controller_stripe_dashboard | null;
	type?: 'account' | 'application' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_account_unification_account_controller_fees = {
	payer?:
		| 'account'
		| 'application'
		| 'application_custom'
		| 'application_express'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_account_unification_account_controller_losses = {
	payments?: 'application' | 'stripe' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_account_unification_account_controller_stripe_dashboard = {
	type?: 'express' | 'full' | 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_address = {
	city?: string | null;
	country?: string | null;
	line1?: string | null;
	line2?: string | null;
	postal_code?: string | null;
	state?: string | null;
} & Record<string, unknown>;
export type Out_address_api_resource_terminal = {
	city?: string | null;
	country?: string | null;
	line1?: string | null;
	line2?: string | null;
	postal_code?: string | null;
	state?: string | null;
} & Record<string, unknown>;
export type Out_amazon_pay_underlying_payment_method_funding_details = {
	card?: D.Out_payment_method_details_passthrough_card | null;
	type?: ('card' | (string & {})) | null;
} & Record<string, unknown>;
export type Out_api_errors = {
	advice_code?: string | null;
	charge?: string | null;
	code?:
		| 'account_closed'
		| 'account_country_invalid_address'
		| 'account_error_country_change_requires_additional_steps'
		| 'account_information_mismatch'
		| 'account_invalid'
		| 'account_number_invalid'
		| 'account_token_required_for_v2_account'
		| 'acss_debit_session_incomplete'
		| 'action_blocked'
		| 'alipay_upgrade_required'
		| 'amount_too_large'
		| 'amount_too_small'
		| 'anomalous_money_movement_request'
		| 'api_key_expired'
		| 'application_fees_not_allowed'
		| 'approval_required'
		| 'authentication_failure'
		| 'authentication_required'
		| 'balance_insufficient'
		| 'balance_invalid_parameter'
		| 'bank_account_bad_routing_numbers'
		| 'bank_account_declined'
		| 'bank_account_exists'
		| 'bank_account_restricted'
		| 'bank_account_unusable'
		| 'bank_account_unverified'
		| 'bank_account_verification_failed'
		| 'billing_invalid_mandate'
		| 'bitcoin_upgrade_required'
		| 'capability_not_active'
		| 'capture_charge_authorization_expired'
		| 'capture_unauthorized_payment'
		| 'card_decline_rate_limit_exceeded'
		| 'card_declined'
		| 'cardholder_phone_number_required'
		| 'charge_already_captured'
		| 'charge_already_refunded'
		| 'charge_disputed'
		| 'charge_exceeds_source_limit'
		| 'charge_exceeds_transaction_limit'
		| 'charge_expired_for_capture'
		| 'charge_invalid_parameter'
		| 'charge_not_refundable'
		| 'clearing_code_unsupported'
		| 'country_code_invalid'
		| 'country_unsupported'
		| 'coupon_expired'
		| 'customer_max_payment_methods'
		| 'customer_max_subscriptions'
		| 'customer_session_expired'
		| 'customer_tax_location_invalid'
		| 'debit_not_authorized'
		| 'dispute_evidence_page_limit_exceeded'
		| 'email_invalid'
		| 'expired_card'
		| 'expired_payment_method'
		| 'failed_tax_calculation'
		| 'financial_account_balance_does_not_support_currency'
		| 'financial_account_capability_not_enabled'
		| 'financial_account_capability_restricted'
		| 'financial_connections_account_inactive'
		| 'financial_connections_account_pending_account_numbers'
		| 'financial_connections_account_unavailable_account_numbers'
		| 'financial_connections_consent_locale_invalid'
		| 'financial_connections_consent_locale_unsupported'
		| 'financial_connections_no_successful_transaction_refresh'
		| 'forwarding_api_inactive'
		| 'forwarding_api_invalid_parameter'
		| 'forwarding_api_retryable_upstream_error'
		| 'forwarding_api_upstream_connection_error'
		| 'forwarding_api_upstream_connection_timeout'
		| 'forwarding_api_upstream_error'
		| 'idempotency_key_in_use'
		| 'inactive_api_operation_confirmation_required'
		| 'incorrect_address'
		| 'incorrect_cvc'
		| 'incorrect_number'
		| 'incorrect_postal_code'
		| 'incorrect_zip'
		| 'india_recurring_payment_mandate_canceled'
		| 'instant_payouts_config_disabled'
		| 'instant_payouts_currency_disabled'
		| 'instant_payouts_limit_exceeded'
		| 'instant_payouts_unsupported'
		| 'insufficient_funds'
		| 'intent_invalid_state'
		| 'intent_verification_method_missing'
		| 'invalid_canceled_subscription_fields'
		| 'invalid_card_type'
		| 'invalid_characters'
		| 'invalid_charge_amount'
		| 'invalid_cvc'
		| 'invalid_expiry_month'
		| 'invalid_expiry_year'
		| 'invalid_mandate_reference_prefix_format'
		| 'invalid_number'
		| 'invalid_source_usage'
		| 'invalid_tax_location'
		| 'invoice_no_customer_line_items'
		| 'invoice_no_payment_method_types'
		| 'invoice_no_subscription_line_items'
		| 'invoice_not_editable'
		| 'invoice_on_behalf_of_not_editable'
		| 'invoice_payment_intent_requires_action'
		| 'invoice_upcoming_none'
		| 'livemode_mismatch'
		| 'lock_timeout'
		| 'missing'
		| 'no_account'
		| 'not_allowed_on_standard_account'
		| 'out_of_inventory'
		| 'ownership_declaration_not_allowed'
		| 'parameter_invalid_empty'
		| 'parameter_invalid_integer'
		| 'parameter_invalid_string_blank'
		| 'parameter_invalid_string_empty'
		| 'parameter_missing'
		| 'parameter_unknown'
		| 'parameters_exclusive'
		| 'payment_evaluation_on_api_version_not_supported'
		| 'payment_intent_action_required'
		| 'payment_intent_authentication_failure'
		| 'payment_intent_incompatible_payment_method'
		| 'payment_intent_invalid_parameter'
		| 'payment_intent_konbini_rejected_confirmation_number'
		| 'payment_intent_mandate_invalid'
		| 'payment_intent_payment_attempt_expired'
		| 'payment_intent_payment_attempt_failed'
		| 'payment_intent_rate_limit_exceeded'
		| 'payment_intent_unexpected_state'
		| 'payment_method_bank_account_already_verified'
		| 'payment_method_bank_account_blocked'
		| 'payment_method_billing_details_address_missing'
		| 'payment_method_configuration_failures'
		| 'payment_method_currency_mismatch'
		| 'payment_method_customer_decline'
		| 'payment_method_invalid_parameter'
		| 'payment_method_invalid_parameter_testmode'
		| 'payment_method_microdeposit_failed'
		| 'payment_method_microdeposit_processing_error'
		| 'payment_method_microdeposit_verification_amounts_invalid'
		| 'payment_method_microdeposit_verification_amounts_mismatch'
		| 'payment_method_microdeposit_verification_attempts_exceeded'
		| 'payment_method_microdeposit_verification_descriptor_code_mismatch'
		| 'payment_method_microdeposit_verification_timeout'
		| 'payment_method_not_available'
		| 'payment_method_provider_decline'
		| 'payment_method_provider_timeout'
		| 'payment_method_restricted'
		| 'payment_method_unactivated'
		| 'payment_method_unexpected_state'
		| 'payment_method_unsupported_type'
		| 'payout_reconciliation_not_ready'
		| 'payouts_limit_exceeded'
		| 'payouts_not_allowed'
		| 'platform_account_required'
		| 'platform_api_key_expired'
		| 'postal_code_invalid'
		| 'processing_error'
		| 'product_inactive'
		| 'progressive_onboarding_limit_exceeded'
		| 'rate_limit'
		| 'refer_to_customer'
		| 'refund_disputed_payment'
		| 'request_blocked'
		| 'resource_already_exists'
		| 'resource_missing'
		| 'return_intent_already_processed'
		| 'routing_number_invalid'
		| 'secret_key_required'
		| 'sepa_unsupported_account'
		| 'service_period_coupon_with_metered_tiered_item_unsupported'
		| 'setup_attempt_failed'
		| 'setup_intent_authentication_failure'
		| 'setup_intent_invalid_parameter'
		| 'setup_intent_mandate_invalid'
		| 'setup_intent_mobile_wallet_unsupported'
		| 'setup_intent_setup_attempt_expired'
		| 'setup_intent_unexpected_state'
		| 'shipping_address_invalid'
		| 'shipping_calculation_failed'
		| 'siret_invalid'
		| 'sku_inactive'
		| 'smart_disputes_not_available'
		| 'state_unsupported'
		| 'status_transition_invalid'
		| 'storer_capability_missing'
		| 'storer_capability_not_active'
		| 'stripe_tax_inactive'
		| 'subscription_update_trial_after_billing_cycle_anchor'
		| 'tax_id_invalid'
		| 'tax_id_prohibited'
		| 'taxes_calculation_failed'
		| 'terminal_location_country_unsupported'
		| 'terminal_reader_busy'
		| 'terminal_reader_hardware_fault'
		| 'terminal_reader_invalid_location_for_activation'
		| 'terminal_reader_invalid_location_for_payment'
		| 'terminal_reader_offline'
		| 'terminal_reader_timeout'
		| 'testmode_charges_only'
		| 'three_d_secure_authentication_not_supported'
		| 'three_d_secure_authentication_upstream_error'
		| 'tls_version_unsupported'
		| 'token_already_used'
		| 'token_card_network_invalid'
		| 'token_in_use'
		| 'transfer_source_balance_parameters_mismatch'
		| 'transfers_not_allowed'
		| 'url_invalid'
		| (string & {})
		| null;
	decline_code?: string | null;
	doc_url?: string | null;
	message?: string | null;
	network_advice_code?: string | null;
	network_decline_code?: string | null;
	param?: string | null;
	payment_intent?: D.Out_payment_intent | null;
	payment_method?: D.Out_payment_method | null;
	payment_method_type?: string | null;
	request_log_url?: string | null;
	setup_intent?: D.Out_setup_intent | null;
	source?: D.Out_payment_source | null;
	type?:
		| 'api_error'
		| 'card_error'
		| 'idempotency_error'
		| 'invalid_request_error'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_app_service_resource_install_content_security_policy = {
	connect_src?: Array<string | null> | null;
	image_src?: Array<string | null> | null;
} & Record<string, unknown>;
export type Out_apple_pay_domain = {
	created?: number | null;
	domain_name?: string | null;
	id?: string | null;
	livemode?: boolean | null;
	object?: 'apple_pay_domain' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_application_fee = {
	account?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	amount?: number | null;
	amount_refunded?: number | null;
	application?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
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
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	created?: number | null;
	currency?: string | null;
	fee_source?: D.Out_platform_earning_fee_source | null;
	id?: string | null;
	livemode?: boolean | null;
	object?: 'application_fee' | (string & {}) | null;
	originating_transaction?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	refunded?: boolean | null;
	refunds?:
		| ({
				data?: Array<D.Out_fee_refund | null> | null;
				has_more?: boolean | null;
				object?: 'list' | (string & {}) | null;
				url?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
export type Out_apps_install = {
	account?: string | null;
	app?: string | null;
	approval_required?: boolean | null;
	auth_code?: string | null;
	channel?:
		| 'private_live'
		| 'private_test'
		| 'public'
		| 'review'
		| 'testing'
		| (string & {})
		| null;
	content_security_policy_granted?: D.Out_app_service_resource_install_content_security_policy | null;
	content_security_policy_pending?: D.Out_app_service_resource_install_content_security_policy | null;
	created?: number | null;
	created_by?: string | null;
	endpoints_granted?: Array<string | null> | null;
	endpoints_pending?: Array<string | null> | null;
	id?: string | null;
	livemode?: boolean | null;
	object?: 'apps.install' | (string & {}) | null;
	permissions_granted?: Array<string | null> | null;
	permissions_pending?: Array<string | null> | null;
	status?:
		| 'install_failed'
		| 'installed'
		| 'installing'
		| 'uninstall_failed'
		| 'uninstalling'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_apps_secret = {
	created?: number | null;
	deleted?: boolean | null;
	expires_at?: number | null;
	id?: string | null;
	livemode?: boolean | null;
	name?: string | null;
	object?: 'apps.secret' | (string & {}) | null;
	payload?: string | null;
	scope?: D.Out_secret_service_resource_scope | null;
} & Record<string, unknown>;
export type Out_automatic_tax = {
	disabled_reason?:
		| (
				| 'finalization_requires_location_inputs'
				| 'finalization_system_error'
				| (string & {})
		  )
		| null;
	enabled?: boolean | null;
	liability?: D.Out_connect_account_reference | null;
	provider?: string | null;
	status?:
		| ('complete' | 'failed' | 'requires_location_inputs' | (string & {}))
		| null;
} & Record<string, unknown>;
export type Out_balance_settings = {
	object?: 'balance_settings' | (string & {}) | null;
	payments?: D.Out_balance_settings_resource_payments | null;
} & Record<string, unknown>;
export type Out_balance_settings_resource_automatic_transfer_rule = {
	payout_method?: string | null;
	transfer_up_to_amount?: number | null;
	type?: 'transfer_all' | 'transfer_up_to_amount' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_balance_settings_resource_payments = {
	debit_negative_balances?: boolean | null;
	payouts?: D.Out_balance_settings_resource_payouts | null;
	settlement_timing?: D.Out_balance_settings_resource_settlement_timing | null;
} & Record<string, unknown>;
export type Out_balance_settings_resource_payout_schedule = {
	interval?: ('daily' | 'manual' | 'monthly' | 'weekly' | (string & {})) | null;
	monthly_payout_days?: Array<number | null> | null;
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
export type Out_balance_settings_resource_payouts = {
	automatic_transfer_rules_by_currency?: Record<
		string,
		Array<D.Out_balance_settings_resource_automatic_transfer_rule | null>
	> | null;
	minimum_balance_by_currency?: Record<string, number> | null;
	schedule?: D.Out_balance_settings_resource_payout_schedule | null;
	statement_descriptor?: string | null;
	status?: 'disabled' | 'enabled' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_balance_settings_resource_settlement_timing = {
	delay_days?: number | null;
	delay_days_override?: number | null;
	start_of_day?: D.Out_balance_settings_resource_start_of_day | null;
} & Record<string, unknown>;
export type Out_balance_settings_resource_start_of_day = {
	hour?: number | null;
	minutes?: number | null;
	timezone?: string | null;
} & Record<string, unknown>;
export type Out_balance_transaction = {
	amount?: number | null;
	available_on?: number | null;
	balance_type?:
		| 'issuing'
		| 'payments'
		| 'refund_and_dispute_prefunding'
		| 'risk_reserved'
		| (string & {})
		| null;
	created?: number | null;
	currency?: string | null;
	description?: string | null;
	exchange_rate?: number | null;
	fee?: number | null;
	fee_details?: Array<D.Out_fee | null> | null;
	id?: string | null;
	net?: number | null;
	object?: 'balance_transaction' | (string & {}) | null;
	reporting_category?: string | null;
	source?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	status?: string | null;
	type?:
		| 'adjustment'
		| 'advance'
		| 'advance_funding'
		| 'anticipation_repayment'
		| 'application_fee'
		| 'application_fee_refund'
		| 'charge'
		| 'climate_order_purchase'
		| 'climate_order_refund'
		| 'connect_collection_transfer'
		| 'contribution'
		| 'fee_credit_funding'
		| 'inbound_transfer'
		| 'inbound_transfer_reversal'
		| 'issuing_authorization_hold'
		| 'issuing_authorization_release'
		| 'issuing_dispute'
		| 'issuing_dispute_provisional_credit'
		| 'issuing_dispute_provisional_credit_reversal'
		| 'issuing_transaction'
		| 'obligation_outbound'
		| 'obligation_reversal_inbound'
		| 'payment'
		| 'payment_failure_refund'
		| 'payment_network_reserve_hold'
		| 'payment_network_reserve_release'
		| 'payment_refund'
		| 'payment_reversal'
		| 'payment_unreconciled'
		| 'payout'
		| 'payout_cancel'
		| 'payout_failure'
		| 'payout_minimum_balance_hold'
		| 'payout_minimum_balance_release'
		| 'refund'
		| 'refund_failure'
		| 'reserve_hold'
		| 'reserve_release'
		| 'reserve_transaction'
		| 'reserved_funds'
		| 'stripe_balance_payment_debit'
		| 'stripe_balance_payment_debit_reversal'
		| 'stripe_fee'
		| 'stripe_fx_fee'
		| 'tax_fee'
		| 'tax_fund'
		| 'topup'
		| 'topup_reversal'
		| 'transfer'
		| 'transfer_cancel'
		| 'transfer_failure'
		| 'transfer_refund'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_bank_account = {
	account?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	account_holder_name?: string | null;
	account_holder_type?: string | null;
	account_type?: string | null;
	available_payout_methods?: Array<
		'instant' | 'standard' | (string & {}) | null
	> | null;
	bank_name?: string | null;
	country?: string | null;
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
	default_for_currency?: boolean | null;
	fingerprint?: string | null;
	future_requirements?: D.Out_external_account_requirements | null;
	id?: string | null;
	last4?: string | null;
	metadata?: Record<string, string> | null;
	object?: 'bank_account' | (string & {}) | null;
	requirements?: D.Out_external_account_requirements | null;
	routing_number?: string | null;
	status?: string | null;
} & Record<string, unknown>;
export type Out_bank_connections_resource_account_number_details = {
	expected_expiry_date?: number | null;
	identifier_type?:
		| 'account_number'
		| 'tokenized_account_number'
		| (string & {})
		| null;
	status?:
		| 'deactivated'
		| 'expired'
		| 'pending'
		| 'transactable'
		| (string & {})
		| null;
	supported_networks?: Array<'ach' | (string & {}) | null> | null;
} & Record<string, unknown>;
export type Out_bank_connections_resource_account_status_details = {
	active?: D.Out_bank_connections_resource_account_status_details_api_resource_active_status_details | null;
} & Record<string, unknown>;
export type Out_bank_connections_resource_account_status_details_api_resource_active_status_details =
	{
		action?: 'none' | 'relink_required' | (string & {}) | null;
		cause?:
			| 'access_expired'
			| 'institution_requirement'
			| 'unspecified'
			| (string & {})
			| null;
		expected_deactivation_date?: number | null;
	} & Record<string, unknown>;
export type Out_bank_connections_resource_accountholder = {
	account?:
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
	type?: 'account' | 'customer' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_bank_connections_resource_balance = {
	as_of?: number | null;
	cash?: D.Out_bank_connections_resource_balance_api_resource_cash_balance | null;
	credit?: D.Out_bank_connections_resource_balance_api_resource_credit_balance | null;
	current?: Record<string, number> | null;
	type?: 'cash' | 'credit' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_bank_connections_resource_balance_api_resource_cash_balance = {
	available?: Record<string, number> | null;
} & Record<string, unknown>;
export type Out_bank_connections_resource_balance_api_resource_credit_balance =
	{
		used?: Record<string, number> | null;
	} & Record<string, unknown>;
export type Out_bank_connections_resource_balance_refresh = {
	last_attempted_at?: number | null;
	next_refresh_available_at?: number | null;
	status?: 'failed' | 'pending' | 'succeeded' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_bank_connections_resource_link_account_session_filters = {
	account_subcategories?: Array<
		| 'checking'
		| 'credit_card'
		| 'line_of_credit'
		| 'mortgage'
		| 'savings'
		| (string & {})
		| null
	> | null;
	country?: string | null;
	require_payment_method_support?:
		| 'all'
		| 'at_least_one'
		| 'none'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_bank_connections_resource_link_account_session_limits = {
	accounts?: number | null;
} & Record<string, unknown>;
export type Out_bank_connections_resource_link_account_session_manual_entry = {
	mode?: 'automatic' | 'disabled' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_bank_connections_resource_ownership_refresh = {
	last_attempted_at?: number | null;
	next_refresh_available_at?: number | null;
	status?: 'failed' | 'pending' | 'succeeded' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_bank_connections_resource_transaction_refresh = {
	id?: string | null;
	last_attempted_at?: number | null;
	next_refresh_available_at?: number | null;
	status?: 'failed' | 'pending' | 'succeeded' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_bank_connections_resource_transaction_resource_status_transitions =
	{
		posted_at?: number | null;
		void_at?: number | null;
	} & Record<string, unknown>;
export type Out_billing_alert = {
	alert_type?: 'usage_threshold' | (string & {}) | null;
	id?: string | null;
	livemode?: boolean | null;
	object?: 'billing.alert' | (string & {}) | null;
	status?: ('active' | 'archived' | 'inactive' | (string & {})) | null;
	title?: string | null;
	usage_threshold?: D.Out_thresholds_resource_usage_threshold_config | null;
} & Record<string, unknown>;
export type Out_billing_credit_balance_summary = {
	balances?: Array<D.Out_credit_balance | null> | null;
	customer?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	customer_account?: string | null;
	livemode?: boolean | null;
	object?: 'billing.credit_balance_summary' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_billing_credit_balance_transaction = {
	created?: number | null;
	credit?: D.Out_billing_credit_grants_resource_balance_credit | null;
	credit_grant?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	debit?: D.Out_billing_credit_grants_resource_balance_debit | null;
	effective_at?: number | null;
	id?: string | null;
	livemode?: boolean | null;
	object?: 'billing.credit_balance_transaction' | (string & {}) | null;
	test_clock?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	type?: ('credit' | 'debit' | (string & {})) | null;
} & Record<string, unknown>;
export type Out_billing_credit_grant = {
	amount?: D.Out_billing_credit_grants_resource_amount | null;
	applicability_config?: D.Out_billing_credit_grants_resource_applicability_config | null;
	category?: 'paid' | 'promotional' | (string & {}) | null;
	created?: number | null;
	customer?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	customer_account?: string | null;
	effective_at?: number | null;
	expires_at?: number | null;
	id?: string | null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	name?: string | null;
	object?: 'billing.credit_grant' | (string & {}) | null;
	priority?: number | null;
	test_clock?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	updated?: number | null;
	voided_at?: number | null;
} & Record<string, unknown>;
export type Out_billing_feedback_option = {
	description?: string | null;
	id?: string | null;
	livemode?: boolean | null;
	object?: 'billing.feedback_option' | (string & {}) | null;
	status?: 'active' | 'inactive' | (string & {}) | null;
	status_transitions?: D.Out_feedback_options_status_transitions | null;
} & Record<string, unknown>;
export type Out_billing_meter = {
	created?: number | null;
	customer_mapping?: D.Out_billing_meter_resource_customer_mapping_settings | null;
	default_aggregation?: D.Out_billing_meter_resource_aggregation_settings | null;
	display_name?: string | null;
	event_name?: string | null;
	event_time_window?: ('day' | 'hour' | (string & {})) | null;
	id?: string | null;
	livemode?: boolean | null;
	object?: 'billing.meter' | (string & {}) | null;
	status?: 'active' | 'inactive' | (string & {}) | null;
	status_transitions?: D.Out_billing_meter_resource_billing_meter_status_transitions | null;
	updated?: number | null;
	value_settings?: D.Out_billing_meter_resource_billing_meter_value | null;
} & Record<string, unknown>;
export type Out_billing_meter_event = {
	created?: number | null;
	event_name?: string | null;
	identifier?: string | null;
	livemode?: boolean | null;
	object?: 'billing.meter_event' | (string & {}) | null;
	payload?: Record<string, string> | null;
	timestamp?: number | null;
} & Record<string, unknown>;
export type Out_billing_meter_event_adjustment = {
	cancel?: D.Out_billing_meter_resource_billing_meter_event_adjustment_cancel | null;
	event_name?: string | null;
	livemode?: boolean | null;
	object?: 'billing.meter_event_adjustment' | (string & {}) | null;
	status?: 'complete' | 'pending' | (string & {}) | null;
	type?: 'cancel' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_billing_meter_event_summary = {
	aggregated_value?: number | null;
	end_time?: number | null;
	id?: string | null;
	livemode?: boolean | null;
	meter?: string | null;
	object?: 'billing.meter_event_summary' | (string & {}) | null;
	start_time?: number | null;
} & Record<string, unknown>;
export type Out_billing_bill_resource_invoice_item_parents_invoice_item_parent =
	{
		subscription_details?: D.Out_billing_bill_resource_invoice_item_parents_invoice_item_subscription_parent | null;
		type?: 'subscription_details' | (string & {}) | null;
	} & Record<string, unknown>;
export type Out_billing_bill_resource_invoice_item_parents_invoice_item_subscription_parent =
	{
		subscription?: string | null;
		subscription_item?: string | null;
	} & Record<string, unknown>;
export type Out_billing_bill_resource_invoicing_lines_common_credited_items = {
	invoice?: string | null;
	invoice_line_items?: Array<string | null> | null;
} & Record<string, unknown>;
export type Out_billing_bill_resource_invoicing_lines_common_proration_details =
	{
		credited_items?: D.Out_billing_bill_resource_invoicing_lines_common_credited_items | null;
	} & Record<string, unknown>;
export type Out_billing_bill_resource_invoicing_lines_parents_invoice_line_item_invoice_item_parent =
	{
		invoice_item?: string | null;
		proration?: boolean | null;
		proration_details?: D.Out_billing_bill_resource_invoicing_lines_common_proration_details | null;
		subscription?: string | null;
	} & Record<string, unknown>;
export type Out_billing_bill_resource_invoicing_lines_parents_invoice_line_item_parent =
	{
		invoice_item_details?: D.Out_billing_bill_resource_invoicing_lines_parents_invoice_line_item_invoice_item_parent | null;
		subscription_item_details?: D.Out_billing_bill_resource_invoicing_lines_parents_invoice_line_item_subscription_item_parent | null;
		type?:
			| 'invoice_item_details'
			| 'subscription_item_details'
			| (string & {})
			| null;
	} & Record<string, unknown>;
export type Out_billing_bill_resource_invoicing_lines_parents_invoice_line_item_subscription_item_parent =
	{
		invoice_item?: string | null;
		proration?: boolean | null;
		proration_details?: D.Out_billing_bill_resource_invoicing_lines_common_proration_details | null;
		subscription?: string | null;
		subscription_item?: string | null;
	} & Record<string, unknown>;
export type Out_billing_bill_resource_invoicing_parents_invoice_parent = {
	quote_details?: D.Out_billing_bill_resource_invoicing_parents_invoice_quote_parent | null;
	subscription_details?: D.Out_billing_bill_resource_invoicing_parents_invoice_subscription_parent | null;
	type?: 'quote_details' | 'subscription_details' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_billing_bill_resource_invoicing_parents_invoice_quote_parent = {
	quote?: string | null;
} & Record<string, unknown>;
export type Out_billing_bill_resource_invoicing_parents_invoice_subscription_parent =
	{
		metadata?: Record<string, string> | null;
		subscription?:
			| string
			| ({
					id?: string | null;
					object?: string | null;
			  } & Record<string, unknown>)
			| null;
		subscription_proration_date?: number | null;
	} & Record<string, unknown>;
export type Out_billing_bill_resource_invoicing_pricing_pricing = {
	price_details?: D.Out_billing_bill_resource_invoicing_pricing_pricing_price_details | null;
	type?: 'price_details' | (string & {}) | null;
	unit_amount_decimal?: string | null;
} & Record<string, unknown>;
export type Out_billing_bill_resource_invoicing_pricing_pricing_price_details =
	{
		price?:
			| string
			| ({
					id?: string | null;
					object?: string | null;
			  } & Record<string, unknown>)
			| null;
		product?: string | null;
	} & Record<string, unknown>;
export type Out_billing_bill_resource_invoicing_taxes_tax = {
	amount?: number | null;
	tax_behavior?: 'exclusive' | 'inclusive' | (string & {}) | null;
	tax_rate_details?: D.Out_billing_bill_resource_invoicing_taxes_tax_rate_details | null;
	taxability_reason?:
		| 'customer_exempt'
		| 'not_available'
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
	type?: 'tax_rate_details' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_billing_bill_resource_invoicing_taxes_tax_rate_details = {
	tax_rate?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
export type Out_billing_clocks_resource_status_details_advancing_status_details =
	{
		target_frozen_time?: number | null;
	} & Record<string, unknown>;
export type Out_billing_clocks_resource_status_details_status_details = {
	advancing?: D.Out_billing_clocks_resource_status_details_advancing_status_details | null;
} & Record<string, unknown>;
export type Out_billing_credit_grants_resource_amount = {
	monetary?: D.Out_billing_credit_grants_resource_monetary_amount | null;
	type?: 'monetary' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_billing_credit_grants_resource_applicability_config = {
	scope?: D.Out_billing_credit_grants_resource_scope | null;
} & Record<string, unknown>;
export type Out_billing_credit_grants_resource_applicable_price = {
	id?: string | null;
} & Record<string, unknown>;
export type Out_billing_credit_grants_resource_balance_credit = {
	amount?: D.Out_billing_credit_grants_resource_amount | null;
	credits_application_invoice_voided?: D.Out_billing_credit_grants_resource_balance_credits_application_invoice_voided | null;
	type?:
		| 'credits_application_invoice_voided'
		| 'credits_granted'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_billing_credit_grants_resource_balance_credits_application_invoice_voided =
	{
		invoice?:
			| string
			| ({
					id?: string | null;
					object?: string | null;
			  } & Record<string, unknown>)
			| null;
		invoice_line_item?: string | null;
	} & Record<string, unknown>;
export type Out_billing_credit_grants_resource_balance_credits_applied = {
	invoice?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	invoice_line_item?: string | null;
} & Record<string, unknown>;
export type Out_billing_credit_grants_resource_balance_debit = {
	amount?: D.Out_billing_credit_grants_resource_amount | null;
	credits_applied?: D.Out_billing_credit_grants_resource_balance_credits_applied | null;
	type?:
		| 'credits_applied'
		| 'credits_expired'
		| 'credits_voided'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_billing_credit_grants_resource_monetary_amount = {
	currency?: string | null;
	value?: number | null;
} & Record<string, unknown>;
export type Out_billing_credit_grants_resource_scope = {
	price_type?: 'metered' | (string & {}) | null;
	prices?: Array<D.Out_billing_credit_grants_resource_applicable_price | null> | null;
} & Record<string, unknown>;
export type Out_billing_details = {
	address?: D.Out_address | null;
	email?: string | null;
	name?: string | null;
	phone?: string | null;
	tax_id?: string | null;
} & Record<string, unknown>;
export type Out_billing_meter_resource_aggregation_settings = {
	formula?: 'count' | 'last' | 'sum' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_billing_meter_resource_billing_meter_event_adjustment_cancel = {
	identifier?: string | null;
} & Record<string, unknown>;
export type Out_billing_meter_resource_billing_meter_status_transitions = {
	deactivated_at?: number | null;
} & Record<string, unknown>;
export type Out_billing_meter_resource_billing_meter_value = {
	event_payload_key?: string | null;
} & Record<string, unknown>;
export type Out_billing_meter_resource_customer_mapping_settings = {
	event_payload_key?: string | null;
	type?: 'by_id' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_billing_portal_configuration = {
	active?: boolean | null;
	application?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	business_profile?: D.Out_portal_business_profile | null;
	created?: number | null;
	default_return_url?: string | null;
	features?: D.Out_portal_features | null;
	id?: string | null;
	is_default?: boolean | null;
	livemode?: boolean | null;
	login_page?: D.Out_portal_login_page | null;
	metadata?: Record<string, string> | null;
	name?: string | null;
	object?: 'billing_portal.configuration' | (string & {}) | null;
	updated?: number | null;
} & Record<string, unknown>;
export type Out_billing_portal_session = {
	after_expiration?: D.Out_portal_after_expiration | null;
	configuration?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	created?: number | null;
	customer?: string | null;
	customer_account?: string | null;
	flow?: D.Out_portal_flows_flow | null;
	id?: string | null;
	livemode?: boolean | null;
	locale?:
		| (
				| 'auto'
				| 'bg'
				| 'cs'
				| 'da'
				| 'de'
				| 'el'
				| 'en'
				| 'en-AU'
				| 'en-CA'
				| 'en-GB'
				| 'en-IE'
				| 'en-IN'
				| 'en-NZ'
				| 'en-SG'
				| 'es'
				| 'es-419'
				| 'et'
				| 'fi'
				| 'fil'
				| 'fr'
				| 'fr-CA'
				| 'hr'
				| 'hu'
				| 'id'
				| 'it'
				| 'ja'
				| 'ko'
				| 'lt'
				| 'lv'
				| 'ms'
				| 'mt'
				| 'nb'
				| 'nl'
				| 'pl'
				| 'pt'
				| 'pt-BR'
				| 'ro'
				| 'ru'
				| 'sk'
				| 'sl'
				| 'sv'
				| 'th'
				| 'tr'
				| 'vi'
				| 'zh'
				| 'zh-HK'
				| 'zh-TW'
				| (string & {})
		  )
		| null;
	object?: 'billing_portal.session' | (string & {}) | null;
	on_behalf_of?: string | null;
	return_url?: string | null;
	url?: string | null;
} & Record<string, unknown>;
export type Out_cancellation_details = {
	comment?: string | null;
	feedback?:
		| (
				| 'customer_service'
				| 'low_quality'
				| 'missing_features'
				| 'other'
				| 'switched_service'
				| 'too_complex'
				| 'too_expensive'
				| 'unused'
				| (string & {})
		  )
		| null;
	feedback_option?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	reason?:
		| (
				| 'canceled_by_retention_policy'
				| 'cancellation_requested'
				| 'payment_disputed'
				| 'payment_failed'
				| (string & {})
		  )
		| null;
} & Record<string, unknown>;
export type Out_capability = {
	account?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	future_requirements?: D.Out_account_capability_future_requirements | null;
	id?: string | null;
	object?: 'capability' | (string & {}) | null;
	requested?: boolean | null;
	requested_at?: number | null;
	requirements?: D.Out_account_capability_requirements | null;
	status?:
		| 'active'
		| 'inactive'
		| 'pending'
		| 'unrequested'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_card = {
	account?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	address_city?: string | null;
	address_country?: string | null;
	address_line1?: string | null;
	address_line1_check?: string | null;
	address_line2?: string | null;
	address_state?: string | null;
	address_zip?: string | null;
	address_zip_check?: string | null;
	allow_redisplay?:
		| ('always' | 'limited' | 'unspecified' | (string & {}))
		| null;
	available_payout_methods?: Array<
		'instant' | 'standard' | (string & {}) | null
	> | null;
	brand?: string | null;
	country?: string | null;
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
	cvc_check?: string | null;
	default_for_currency?: boolean | null;
	description?: string | null;
	dynamic_last4?: string | null;
	exp_month?: number | null;
	exp_year?: number | null;
	fingerprint?: string | null;
	funding?: string | null;
	id?: string | null;
	iin?: string | null;
	issuer?: string | null;
	last4?: string | null;
	metadata?: Record<string, string> | null;
	name?: string | null;
	networks?: D.Out_token_card_networks | null;
	object?: 'card' | (string & {}) | null;
	regulated_status?: ('regulated' | 'unregulated' | (string & {})) | null;
	status?: string | null;
	tokenization_method?: string | null;
} & Record<string, unknown>;
export type Out_card_generated_from_payment_method_details = {
	card_present?: D.Out_payment_method_details_card_present | null;
	type?: string | null;
} & Record<string, unknown>;
export type Out_card_issuing_account_terms_of_service = {
	date?: number | null;
	ip?: string | null;
	user_agent?: string | null;
} & Record<string, unknown>;
export type Out_card_mandate_payment_method_details = {
	india?: D.Out_card_mandate_payment_method_details_india | null;
} & Record<string, unknown>;
export type Out_card_mandate_payment_method_details_india = {
	inactive_reason?:
		| (
				| 'canceled'
				| 'card_not_supported'
				| 'currency_not_supported'
				| 'expired'
				| 'issuer_not_supported'
				| 'processing_error'
				| 'undetermined'
				| (string & {})
		  )
		| null;
} & Record<string, unknown>;
export type Out_cash_balance = {
	available?: Record<string, number> | null;
	customer?: string | null;
	customer_account?: string | null;
	livemode?: boolean | null;
	object?: 'cash_balance' | (string & {}) | null;
	settings?: D.Out_customer_balance_customer_balance_settings | null;
} & Record<string, unknown>;
export type Out_charge = {
	amount?: number | null;
	amount_captured?: number | null;
	amount_refunded?: number | null;
	application?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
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
	authorization_code?: string | null;
	balance_transaction?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	billing_details?: D.Out_billing_details | null;
	calculated_statement_descriptor?: string | null;
	captured?: boolean | null;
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
	description?: string | null;
	disputed?: boolean | null;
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
	fraud_details?: D.Out_charge_fraud_details | null;
	id?: string | null;
	level3?: D.Out_level3 | null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	object?: 'charge' | (string & {}) | null;
	on_behalf_of?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	outcome?: D.Out_charge_outcome | null;
	paid?: boolean | null;
	payment_intent?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	payment_method?: string | null;
	payment_method_details?: D.Out_payment_method_details | null;
	presentment_details?: D.Out_payment_flows_payment_intent_presentment_details | null;
	radar_options?: D.Out_radar_radar_options | null;
	receipt_email?: string | null;
	receipt_number?: string | null;
	receipt_url?: string | null;
	refunded?: boolean | null;
	refunds?:
		| ({
				data?: Array<D.Out_refund | null> | null;
				has_more?: boolean | null;
				object?: 'list' | (string & {}) | null;
				url?: string | null;
		  } & Record<string, unknown>)
		| null;
	review?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	shipping?: D.Out_shipping | null;
	source?: D.Out_payment_source | null;
	source_transfer?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	statement_descriptor?: string | null;
	statement_descriptor_suffix?: string | null;
	status?: 'failed' | 'pending' | 'succeeded' | (string & {}) | null;
	transfer?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	transfer_data?: D.Out_charge_transfer_data | null;
	transfer_group?: string | null;
} & Record<string, unknown>;
export type Out_charge_fraud_details = {
	stripe_report?: string | null;
	user_report?: string | null;
} & Record<string, unknown>;
export type Out_charge_outcome = {
	advice_code?:
		| (
				| 'confirm_card_data'
				| 'do_not_try_again'
				| 'try_again_later'
				| (string & {})
		  )
		| null;
	network_advice_code?: string | null;
	network_decline_code?: string | null;
	network_status?: string | null;
	reason?: string | null;
	risk_level?: string | null;
	risk_score?: number | null;
	rule?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	seller_message?: string | null;
	type?: string | null;
} & Record<string, unknown>;
export type Out_charge_transfer_data = {
	amount?: number | null;
	destination?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
export type Out_checkout_session = {
	adaptive_pricing?: D.Out_payment_pages_checkout_session_adaptive_pricing | null;
	after_expiration?: D.Out_payment_pages_checkout_session_after_expiration | null;
	allow_promotion_codes?: boolean | null;
	allowed_payment_method_types?: Array<string | null> | null;
	amount_subtotal?: number | null;
	amount_total?: number | null;
	automatic_tax?: D.Out_payment_pages_checkout_session_automatic_tax | null;
	billing_address_collection?: ('auto' | 'required' | (string & {})) | null;
	branding_settings?: D.Out_payment_pages_checkout_session_branding_settings | null;
	cancel_url?: string | null;
	client_reference_id?: string | null;
	client_secret?: string | null;
	collected_information?: D.Out_payment_pages_checkout_session_collected_information | null;
	consent?: D.Out_payment_pages_checkout_session_consent | null;
	consent_collection?: D.Out_payment_pages_checkout_session_consent_collection | null;
	created?: number | null;
	currency?: string | null;
	currency_conversion?: D.Out_payment_pages_checkout_session_currency_conversion | null;
	custom_fields?: Array<D.Out_payment_pages_checkout_session_custom_fields | null> | null;
	custom_text?: D.Out_payment_pages_checkout_session_custom_text | null;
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
	customer_creation?: ('always' | 'if_required' | (string & {})) | null;
	customer_details?: D.Out_payment_pages_checkout_session_customer_details | null;
	customer_email?: string | null;
	discounts?: Array<D.Out_payment_pages_checkout_session_discount | null> | null;
	excluded_payment_method_types?: Array<string | null> | null;
	expires_at?: number | null;
	id?: string | null;
	integration_identifier?: string | null;
	invoice?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	invoice_creation?: D.Out_payment_pages_checkout_session_invoice_creation | null;
	line_items?:
		| ({
				data?: Array<D.Out_item | null> | null;
				has_more?: boolean | null;
				object?: 'list' | (string & {}) | null;
				url?: string | null;
		  } & Record<string, unknown>)
		| null;
	livemode?: boolean | null;
	locale?:
		| (
				| 'auto'
				| 'bg'
				| 'cs'
				| 'da'
				| 'de'
				| 'el'
				| 'en'
				| 'en-GB'
				| 'es'
				| 'es-419'
				| 'et'
				| 'fi'
				| 'fil'
				| 'fr'
				| 'fr-CA'
				| 'hi-IN'
				| 'hr'
				| 'hu'
				| 'id'
				| 'it'
				| 'ja'
				| 'ko'
				| 'lt'
				| 'lv'
				| 'ms'
				| 'mt'
				| 'nb'
				| 'nl'
				| 'pl'
				| 'pt'
				| 'pt-BR'
				| 'ro'
				| 'ru'
				| 'sk'
				| 'sl'
				| 'sv'
				| 'th'
				| 'tr'
				| 'vi'
				| 'zh'
				| 'zh-HK'
				| 'zh-TW'
				| (string & {})
		  )
		| null;
	managed_payments?: D.Out_payment_pages_checkout_session_managed_payments | null;
	metadata?: Record<string, string> | null;
	mode?: 'payment' | 'setup' | 'subscription' | (string & {}) | null;
	name_collection?: D.Out_payment_pages_checkout_session_name_collection | null;
	object?: 'checkout.session' | (string & {}) | null;
	optional_items?: Array<D.Out_payment_pages_checkout_session_optional_item | null> | null;
	origin_context?: ('mobile_app' | 'web' | (string & {})) | null;
	payment_intent?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	payment_link?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	payment_method_collection?: ('always' | 'if_required' | (string & {})) | null;
	payment_method_configuration_details?: D.Out_payment_method_config_biz_payment_method_configuration_details | null;
	payment_method_options?: D.Out_checkout_session_payment_method_options | null;
	payment_method_types?: Array<string | null> | null;
	payment_status?:
		| 'no_payment_required'
		| 'paid'
		| 'unpaid'
		| (string & {})
		| null;
	permissions?: D.Out_payment_pages_checkout_session_permissions | null;
	phone_number_collection?: D.Out_payment_pages_checkout_session_phone_number_collection | null;
	presentment_details?: D.Out_payment_flows_payment_intent_presentment_details | null;
	recovered_from?: string | null;
	redirect_on_completion?:
		| 'always'
		| 'if_required'
		| 'never'
		| (string & {})
		| null;
	return_url?: string | null;
	saved_payment_method_options?: D.Out_payment_pages_checkout_session_saved_payment_method_options | null;
	setup_intent?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	shipping_address_collection?: D.Out_payment_pages_checkout_session_shipping_address_collection | null;
	shipping_cost?: D.Out_payment_pages_checkout_session_shipping_cost | null;
	shipping_options?: Array<D.Out_payment_pages_checkout_session_shipping_option | null> | null;
	status?: ('complete' | 'expired' | 'open' | (string & {})) | null;
	submit_type?:
		| ('auto' | 'book' | 'donate' | 'pay' | 'subscribe' | (string & {}))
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
	success_url?: string | null;
	tax_id_collection?: D.Out_payment_pages_checkout_session_tax_id_collection | null;
	total_details?: D.Out_payment_pages_checkout_session_total_details | null;
	ui_mode?:
		| ('elements' | 'embedded_page' | 'form' | 'hosted_page' | (string & {}))
		| null;
	url?: string | null;
	wallet_options?: D.Out_checkout_session_wallet_options | null;
} & Record<string, unknown>;
export type Out_checkout_acss_debit_mandate_options = {
	custom_mandate_url?: string | null;
	default_for?: Array<'invoice' | 'subscription' | (string & {}) | null> | null;
	interval_description?: string | null;
	payment_schedule?:
		| ('combined' | 'interval' | 'sporadic' | (string & {}))
		| null;
	transaction_type?: ('business' | 'personal' | (string & {})) | null;
} & Record<string, unknown>;
export type Out_checkout_acss_debit_payment_method_options = {
	currency?: 'cad' | 'usd' | (string & {}) | null;
	mandate_options?: D.Out_checkout_acss_debit_mandate_options | null;
	setup_future_usage?:
		| 'none'
		| 'off_session'
		| 'on_session'
		| (string & {})
		| null;
	target_date?: string | null;
	verification_method?:
		| 'automatic'
		| 'instant'
		| 'microdeposits'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_checkout_affirm_payment_method_options = {
	capture_method?: 'manual' | (string & {}) | null;
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_afterpay_clearpay_payment_method_options = {
	capture_method?: 'manual' | (string & {}) | null;
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_alipay_payment_method_options = {
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_alma_payment_method_options = {
	capture_method?: 'manual' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_amazon_pay_payment_method_options = {
	capture_method?: 'manual' | (string & {}) | null;
	setup_future_usage?: 'none' | 'off_session' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_au_becs_debit_payment_method_options = {
	setup_future_usage?: 'none' | (string & {}) | null;
	target_date?: string | null;
} & Record<string, unknown>;
export type Out_checkout_bacs_debit_payment_method_options = {
	mandate_options?: D.Out_checkout_payment_method_options_mandate_options_bacs_debit | null;
	setup_future_usage?:
		| 'none'
		| 'off_session'
		| 'on_session'
		| (string & {})
		| null;
	target_date?: string | null;
} & Record<string, unknown>;
export type Out_checkout_bancontact_payment_method_options = {
	setup_future_usage?: 'none' | 'off_session' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_billie_payment_method_options = {
	capture_method?: 'manual' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_boleto_payment_method_options = {
	expires_after_days?: number | null;
	setup_future_usage?:
		| 'none'
		| 'off_session'
		| 'on_session'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_checkout_card_installments_options = {
	enabled?: boolean | null;
} & Record<string, unknown>;
export type Out_checkout_card_payment_method_options = {
	capture_method?: 'manual' | (string & {}) | null;
	installments?: D.Out_checkout_card_installments_options | null;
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
		| 'any'
		| 'automatic'
		| 'challenge'
		| (string & {})
		| null;
	restrictions?: D.Out_payment_pages_private_card_payment_method_options_resource_restrictions | null;
	setup_future_usage?:
		| 'none'
		| 'off_session'
		| 'on_session'
		| (string & {})
		| null;
	statement_descriptor_suffix_kana?: string | null;
	statement_descriptor_suffix_kanji?: string | null;
} & Record<string, unknown>;
export type Out_checkout_cashapp_payment_method_options = {
	capture_method?: 'manual' | (string & {}) | null;
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_customer_balance_bank_transfer_payment_method_options =
	{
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
export type Out_checkout_customer_balance_payment_method_options = {
	bank_transfer?: D.Out_checkout_customer_balance_bank_transfer_payment_method_options | null;
	funding_type?: ('bank_transfer' | (string & {})) | null;
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_eps_payment_method_options = {
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_financial_connections_payment_method_options = {
	filters?: D.Out_checkout_financial_connections_payment_method_options_filters | null;
	permissions?: Array<
		| 'balances'
		| 'ownership'
		| 'payment_method'
		| 'transactions'
		| (string & {})
		| null
	> | null;
	prefetch?: Array<
		'balances' | 'ownership' | 'transactions' | (string & {}) | null
	> | null;
	return_url?: string | null;
} & Record<string, unknown>;
export type Out_checkout_financial_connections_payment_method_options_filters =
	{
		account_subcategories?: Array<
			'checking' | 'savings' | (string & {}) | null
		> | null;
	} & Record<string, unknown>;
export type Out_checkout_fpx_payment_method_options = {
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_giropay_payment_method_options = {
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_grab_pay_payment_method_options = {
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_ideal_payment_method_options = {
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_kakao_pay_payment_method_options = {
	capture_method?: 'manual' | (string & {}) | null;
	setup_future_usage?: 'none' | 'off_session' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_klarna_payment_method_options = {
	capture_method?: 'manual' | (string & {}) | null;
	setup_future_usage?:
		| 'none'
		| 'off_session'
		| 'on_session'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_checkout_konbini_payment_method_options = {
	expires_after_days?: number | null;
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_kr_card_payment_method_options = {
	capture_method?: 'manual' | (string & {}) | null;
	setup_future_usage?: 'none' | 'off_session' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_link_payment_method_options = {
	capture_method?: 'manual' | (string & {}) | null;
	setup_future_usage?: 'none' | 'off_session' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_link_wallet_options = {
	display?: 'auto' | 'never' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_mobilepay_payment_method_options = {
	capture_method?: 'manual' | (string & {}) | null;
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_multibanco_payment_method_options = {
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_naver_pay_payment_method_options = {
	capture_method?: 'manual' | (string & {}) | null;
	setup_future_usage?: 'none' | 'off_session' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_oxxo_payment_method_options = {
	expires_after_days?: number | null;
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_p24_payment_method_options = {
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_payco_payment_method_options = {
	capture_method?: 'manual' | (string & {}) | null;
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_payment_method_options_mandate_options_bacs_debit = {
	reference_prefix?: string | null;
} & Record<string, unknown>;
export type Out_checkout_payment_method_options_mandate_options_sepa_debit = {
	reference_prefix?: string | null;
} & Record<string, unknown>;
export type Out_checkout_paynow_payment_method_options = {
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_paypal_payment_method_options = {
	capture_method?: 'manual' | (string & {}) | null;
	preferred_locale?: string | null;
	reference?: string | null;
	setup_future_usage?: 'none' | 'off_session' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_payto_payment_method_options = {
	mandate_options?: D.Out_mandate_options_payto | null;
	setup_future_usage?: 'none' | 'off_session' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_pix_payment_method_options = {
	amount_includes_iof?: 'always' | 'never' | (string & {}) | null;
	expires_after_seconds?: number | null;
	mandate_options?: D.Out_payment_method_options_mandate_options_pix | null;
	setup_future_usage?: 'none' | 'off_session' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_revolut_pay_payment_method_options = {
	capture_method?: 'manual' | (string & {}) | null;
	setup_future_usage?: 'none' | 'off_session' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_samsung_pay_payment_method_options = {
	capture_method?: 'manual' | (string & {}) | null;
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_satispay_payment_method_options = {
	capture_method?: 'manual' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_scalapay_payment_method_options = {
	capture_method?: 'manual' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_sepa_debit_payment_method_options = {
	mandate_options?: D.Out_checkout_payment_method_options_mandate_options_sepa_debit | null;
	setup_future_usage?:
		| 'none'
		| 'off_session'
		| 'on_session'
		| (string & {})
		| null;
	target_date?: string | null;
} & Record<string, unknown>;
export type Out_checkout_sequra_payment_method_options = {
	capture_method?: 'manual' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_session_payment_method_options = {
	acss_debit?: D.Out_checkout_acss_debit_payment_method_options | null;
	affirm?: D.Out_checkout_affirm_payment_method_options | null;
	afterpay_clearpay?: D.Out_checkout_afterpay_clearpay_payment_method_options | null;
	alipay?: D.Out_checkout_alipay_payment_method_options | null;
	alma?: D.Out_checkout_alma_payment_method_options | null;
	amazon_pay?: D.Out_checkout_amazon_pay_payment_method_options | null;
	au_becs_debit?: D.Out_checkout_au_becs_debit_payment_method_options | null;
	bacs_debit?: D.Out_checkout_bacs_debit_payment_method_options | null;
	bancontact?: D.Out_checkout_bancontact_payment_method_options | null;
	billie?: D.Out_checkout_billie_payment_method_options | null;
	boleto?: D.Out_checkout_boleto_payment_method_options | null;
	card?: D.Out_checkout_card_payment_method_options | null;
	cashapp?: D.Out_checkout_cashapp_payment_method_options | null;
	customer_balance?: D.Out_checkout_customer_balance_payment_method_options | null;
	eps?: D.Out_checkout_eps_payment_method_options | null;
	fpx?: D.Out_checkout_fpx_payment_method_options | null;
	giropay?: D.Out_checkout_giropay_payment_method_options | null;
	grabpay?: D.Out_checkout_grab_pay_payment_method_options | null;
	ideal?: D.Out_checkout_ideal_payment_method_options | null;
	kakao_pay?: D.Out_checkout_kakao_pay_payment_method_options | null;
	klarna?: D.Out_checkout_klarna_payment_method_options | null;
	konbini?: D.Out_checkout_konbini_payment_method_options | null;
	kr_card?: D.Out_checkout_kr_card_payment_method_options | null;
	link?: D.Out_checkout_link_payment_method_options | null;
	mobilepay?: D.Out_checkout_mobilepay_payment_method_options | null;
	multibanco?: D.Out_checkout_multibanco_payment_method_options | null;
	naver_pay?: D.Out_checkout_naver_pay_payment_method_options | null;
	oxxo?: D.Out_checkout_oxxo_payment_method_options | null;
	p24?: D.Out_checkout_p24_payment_method_options | null;
	payco?: D.Out_checkout_payco_payment_method_options | null;
	paynow?: D.Out_checkout_paynow_payment_method_options | null;
	paypal?: D.Out_checkout_paypal_payment_method_options | null;
	payto?: D.Out_checkout_payto_payment_method_options | null;
	pix?: D.Out_checkout_pix_payment_method_options | null;
	revolut_pay?: D.Out_checkout_revolut_pay_payment_method_options | null;
	samsung_pay?: D.Out_checkout_samsung_pay_payment_method_options | null;
	satispay?: D.Out_checkout_satispay_payment_method_options | null;
	scalapay?: D.Out_checkout_scalapay_payment_method_options | null;
	sepa_debit?: D.Out_checkout_sepa_debit_payment_method_options | null;
	sequra?: D.Out_checkout_sequra_payment_method_options | null;
	sofort?: D.Out_checkout_sofort_payment_method_options | null;
	sunbit?: D.Out_checkout_sunbit_payment_method_options | null;
	swish?: D.Out_checkout_swish_payment_method_options | null;
	twint?: D.Out_checkout_twint_payment_method_options | null;
	upi?: D.Out_checkout_upi_payment_method_options | null;
	us_bank_account?: D.Out_checkout_us_bank_account_payment_method_options | null;
	wechat_pay?: D.Out_checkout_wechat_pay_payment_method_options | null;
} & Record<string, unknown>;
export type Out_checkout_session_wallet_options = {
	link?: D.Out_checkout_link_wallet_options | null;
} & Record<string, unknown>;
export type Out_checkout_sofort_payment_method_options = {
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_sunbit_payment_method_options = {
	capture_method?: 'manual' | (string & {}) | null;
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_swish_payment_method_options = {
	reference?: string | null;
} & Record<string, unknown>;
export type Out_checkout_twint_payment_method_options = {
	setup_future_usage?: 'none' | 'off_session' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_upi_payment_method_options = {
	mandate_options?: D.Out_mandate_options_upi | null;
	setup_future_usage?:
		| 'none'
		| 'off_session'
		| 'on_session'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_checkout_us_bank_account_payment_method_options = {
	financial_connections?: D.Out_checkout_financial_connections_payment_method_options | null;
	setup_future_usage?:
		| 'none'
		| 'off_session'
		| 'on_session'
		| (string & {})
		| null;
	target_date?: string | null;
	verification_method?: 'automatic' | 'instant' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_checkout_wechat_pay_payment_method_options = {
	app_id?: string | null;
	client?: ('android' | 'ios' | 'web' | (string & {})) | null;
	setup_future_usage?: 'none' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_climate_order = {
	amount_fees?: number | null;
	amount_subtotal?: number | null;
	amount_total?: number | null;
	beneficiary?: D.Out_climate_removals_beneficiary | null;
	canceled_at?: number | null;
	cancellation_reason?:
		| ('expired' | 'product_unavailable' | 'requested' | (string & {}))
		| null;
	certificate?: string | null;
	confirmed_at?: number | null;
	created?: number | null;
	currency?: string | null;
	delayed_at?: number | null;
	delivered_at?: number | null;
	delivery_details?: Array<D.Out_climate_removals_order_deliveries | null> | null;
	expected_delivery_year?: number | null;
	id?: string | null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	metric_tons?: string | null;
	object?: 'climate.order' | (string & {}) | null;
	product?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	product_substituted_at?: number | null;
	status?:
		| 'awaiting_funds'
		| 'canceled'
		| 'confirmed'
		| 'delivered'
		| 'open'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_climate_product = {
	created?: number | null;
	current_prices_per_metric_ton?: Record<
		string,
		D.Out_climate_removals_products_price
	> | null;
	delivery_year?: number | null;
	id?: string | null;
	livemode?: boolean | null;
	metric_tons_available?: string | null;
	name?: string | null;
	object?: 'climate.product' | (string & {}) | null;
	suppliers?: Array<D.Out_climate_supplier | null> | null;
} & Record<string, unknown>;
export type Out_climate_supplier = {
	id?: string | null;
	info_url?: string | null;
	livemode?: boolean | null;
	locations?: Array<D.Out_climate_removals_location | null> | null;
	name?: string | null;
	object?: 'climate.supplier' | (string & {}) | null;
	removal_pathway?:
		| 'biomass_carbon_removal_and_storage'
		| 'direct_air_capture'
		| 'enhanced_weathering'
		| 'marine_carbon_removal'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_climate_removals_beneficiary = {
	public_name?: string | null;
} & Record<string, unknown>;
export type Out_climate_removals_location = {
	city?: string | null;
	country?: string | null;
	latitude?: number | null;
	longitude?: number | null;
	region?: string | null;
} & Record<string, unknown>;
export type Out_climate_removals_order_deliveries = {
	delivered_at?: number | null;
	location?: D.Out_climate_removals_location | null;
	metric_tons?: string | null;
	registry_url?: string | null;
	supplier?: D.Out_climate_supplier | null;
} & Record<string, unknown>;
export type Out_climate_removals_products_price = {
	amount_fees?: number | null;
	amount_subtotal?: number | null;
	amount_total?: number | null;
} & Record<string, unknown>;
export type Out_confirmation_token = {
	created?: number | null;
	expires_at?: number | null;
	id?: string | null;
	livemode?: boolean | null;
	mandate_data?: D.Out_confirmation_tokens_resource_mandate_data | null;
	metadata?: Record<string, string> | null;
	object?: 'confirmation_token' | (string & {}) | null;
	payment_intent?: string | null;
	payment_method_options?: D.Out_confirmation_tokens_resource_payment_method_options | null;
	payment_method_preview?: D.Out_confirmation_tokens_resource_payment_method_preview | null;
	return_url?: string | null;
	setup_future_usage?: ('off_session' | 'on_session' | (string & {})) | null;
	setup_intent?: string | null;
	shipping?: D.Out_confirmation_tokens_resource_shipping | null;
	use_stripe_sdk?: boolean | null;
} & Record<string, unknown>;
export type Out_confirmation_token_payment_method_preview_card = {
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
	wallet?: D.Out_confirmation_token_payment_method_preview_card_wallet | null;
} & Record<string, unknown>;
export type Out_confirmation_token_payment_method_preview_card_wallet = {
	amex_express_checkout?: D.Out_payment_method_card_wallet_amex_express_checkout | null;
	apple_pay?: D.Out_payment_method_card_wallet_apple_pay | null;
	dynamic_last4?: string | null;
	google_pay?: D.Out_payment_method_card_wallet_google_pay | null;
	link?: D.Out_confirmation_token_payment_method_preview_card_wallet_link | null;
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
export type Out_confirmation_token_payment_method_preview_card_wallet_link =
	Record<string, unknown>;
export type Out_confirmation_token_payment_method_preview_link = {
	email?: string | null;
	persistent_token?: string | null;
} & Record<string, unknown>;
export type Out_confirmation_tokens_resource_mandate_data = {
	customer_acceptance?: D.Out_confirmation_tokens_resource_mandate_data_resource_customer_acceptance | null;
} & Record<string, unknown>;
export type Out_confirmation_tokens_resource_mandate_data_resource_customer_acceptance =
	{
		online?: D.Out_confirmation_tokens_resource_mandate_data_resource_customer_acceptance_resource_online | null;
		type?: string | null;
	} & Record<string, unknown>;
export type Out_confirmation_tokens_resource_mandate_data_resource_customer_acceptance_resource_online =
	{
		ip_address?: string | null;
		user_agent?: string | null;
	} & Record<string, unknown>;
export type Out_confirmation_tokens_resource_payment_method_options = {
	card?: D.Out_confirmation_tokens_resource_payment_method_options_resource_card | null;
} & Record<string, unknown>;
export type Out_confirmation_tokens_resource_payment_method_options_resource_card =
	{
		cvc_token?: string | null;
		installments?: D.Out_confirmation_tokens_resource_payment_method_options_resource_card_resource_installment | null;
	} & Record<string, unknown>;
export type Out_confirmation_tokens_resource_payment_method_options_resource_card_resource_installment =
	{
		plan?: D.Out_payment_method_details_card_installments_plan | null;
	} & Record<string, unknown>;
export type Out_confirmation_tokens_resource_payment_method_preview = {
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
	card?: D.Out_confirmation_token_payment_method_preview_card | null;
	card_present?: D.Out_payment_method_card_present | null;
	cashapp?: D.Out_payment_method_cashapp | null;
	crypto?: D.Out_payment_method_crypto | null;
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
	ideal?: D.Out_payment_method_ideal | null;
	interac_present?: D.Out_payment_method_interac_present | null;
	kakao_pay?: D.Out_payment_method_kakao_pay | null;
	klarna?: D.Out_payment_method_klarna | null;
	konbini?: D.Out_payment_method_konbini | null;
	kr_card?: D.Out_payment_method_kr_card | null;
	link?: D.Out_confirmation_token_payment_method_preview_link | null;
	mb_way?: D.Out_payment_method_mb_way | null;
	mobilepay?: D.Out_payment_method_mobilepay | null;
	multibanco?: D.Out_payment_method_multibanco | null;
	naver_pay?: D.Out_payment_method_naver_pay | null;
	nz_bank_account?: D.Out_payment_method_nz_bank_account | null;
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
export type Out_confirmation_tokens_resource_shipping = {
	address?: D.Out_address | null;
	name?: string | null;
	phone?: string | null;
} & Record<string, unknown>;
export type Out_connect_account_reference = {
	account?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	type?: 'account' | 'self' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_connect_embedded_account_config_claim = {
	enabled?: boolean | null;
	features?: D.Out_connect_embedded_account_features_claim | null;
} & Record<string, unknown>;
export type Out_connect_embedded_account_features_claim = {
	disable_stripe_user_authentication?: boolean | null;
	external_account_collection?: boolean | null;
} & Record<string, unknown>;
export type Out_connect_embedded_account_session_create_components = {
	account_management?: D.Out_connect_embedded_account_config_claim | null;
	account_onboarding?: D.Out_connect_embedded_account_config_claim | null;
	balance_report?: D.Out_connect_embedded_base_config_claim | null;
	balances?: D.Out_connect_embedded_payouts_config | null;
	disputes_list?: D.Out_connect_embedded_disputes_list_config | null;
	documents?: D.Out_connect_embedded_base_config_claim | null;
	financial_account?: D.Out_connect_embedded_financial_account_config_claim | null;
	financial_account_transactions?: D.Out_connect_embedded_financial_account_transactions_config_claim | null;
	instant_payouts_promotion?: D.Out_connect_embedded_instant_payouts_promotion_config | null;
	issuing_card?: D.Out_connect_embedded_issuing_card_config_claim | null;
	issuing_cards_list?: D.Out_connect_embedded_issuing_cards_list_config_claim | null;
	notification_banner?: D.Out_connect_embedded_notification_banner_config | null;
	payment_details?: D.Out_connect_embedded_payments_config_claim | null;
	payment_disputes?: D.Out_connect_embedded_payment_disputes_config | null;
	payment_method_settings?: D.Out_connect_embedded_payment_method_settings_config_claim | null;
	payments?: D.Out_connect_embedded_payments_config_claim | null;
	payout_details?: D.Out_connect_embedded_base_config_claim | null;
	payout_reconciliation_report?: D.Out_connect_embedded_base_config_claim | null;
	payouts?: D.Out_connect_embedded_payouts_config | null;
	payouts_list?: D.Out_connect_embedded_base_config_claim | null;
	reporting_chart?: D.Out_connect_embedded_base_config | null;
	tax_registrations?: D.Out_connect_embedded_base_config_claim | null;
	tax_settings?: D.Out_connect_embedded_base_config_claim | null;
	terminal_hardware_orders?: D.Out_connect_embedded_base_config | null;
	terminal_hardware_shop?: D.Out_connect_embedded_base_config | null;
} & Record<string, unknown>;
export type Out_connect_embedded_base_config = {
	enabled?: boolean | null;
	features?: D.Out_connect_embedded_base_features | null;
} & Record<string, unknown>;
export type Out_connect_embedded_base_config_claim = {
	enabled?: boolean | null;
	features?: D.Out_connect_embedded_base_features | null;
} & Record<string, unknown>;
export type Out_connect_embedded_base_features = Record<string, unknown>;
export type Out_connect_embedded_disputes_list_config = {
	enabled?: boolean | null;
	features?: D.Out_connect_embedded_disputes_list_features | null;
} & Record<string, unknown>;
export type Out_connect_embedded_disputes_list_features = {
	capture_payments?: boolean | null;
	destination_on_behalf_of_charge_management?: boolean | null;
	dispute_management?: boolean | null;
	refund_management?: boolean | null;
	smart_disputes_management?: boolean | null;
} & Record<string, unknown>;
export type Out_connect_embedded_financial_account_config_claim = {
	enabled?: boolean | null;
	features?: D.Out_connect_embedded_financial_account_features | null;
} & Record<string, unknown>;
export type Out_connect_embedded_financial_account_features = {
	disable_stripe_user_authentication?: boolean | null;
	external_account_collection?: boolean | null;
	send_money?: boolean | null;
	transfer_balance?: boolean | null;
} & Record<string, unknown>;
export type Out_connect_embedded_financial_account_transactions_config_claim = {
	enabled?: boolean | null;
	features?: D.Out_connect_embedded_financial_account_transactions_features | null;
} & Record<string, unknown>;
export type Out_connect_embedded_financial_account_transactions_features = {
	card_spend_dispute_management?: boolean | null;
} & Record<string, unknown>;
export type Out_connect_embedded_instant_payouts_promotion_config = {
	enabled?: boolean | null;
	features?: D.Out_connect_embedded_instant_payouts_promotion_features | null;
} & Record<string, unknown>;
export type Out_connect_embedded_instant_payouts_promotion_features = {
	disable_stripe_user_authentication?: boolean | null;
	external_account_collection?: boolean | null;
	instant_payouts?: boolean | null;
} & Record<string, unknown>;
export type Out_connect_embedded_issuing_card_config_claim = {
	enabled?: boolean | null;
	features?: D.Out_connect_embedded_issuing_card_features | null;
} & Record<string, unknown>;
export type Out_connect_embedded_issuing_card_features = {
	card_management?: boolean | null;
	card_spend_dispute_management?: boolean | null;
	cardholder_management?: boolean | null;
	spend_control_management?: boolean | null;
} & Record<string, unknown>;
export type Out_connect_embedded_issuing_cards_list_config_claim = {
	enabled?: boolean | null;
	features?: D.Out_connect_embedded_issuing_cards_list_features | null;
} & Record<string, unknown>;
export type Out_connect_embedded_issuing_cards_list_features = {
	card_management?: boolean | null;
	card_spend_dispute_management?: boolean | null;
	cardholder_management?: boolean | null;
	disable_stripe_user_authentication?: boolean | null;
	spend_control_management?: boolean | null;
} & Record<string, unknown>;
export type Out_connect_embedded_notification_banner_config = {
	enabled?: boolean | null;
	features?: D.Out_connect_embedded_notification_banner_features | null;
} & Record<string, unknown>;
export type Out_connect_embedded_notification_banner_features = {
	disable_stripe_user_authentication?: boolean | null;
	external_account_collection?: boolean | null;
} & Record<string, unknown>;
export type Out_connect_embedded_payment_disputes_config = {
	enabled?: boolean | null;
	features?: D.Out_connect_embedded_payment_disputes_features | null;
} & Record<string, unknown>;
export type Out_connect_embedded_payment_disputes_features = {
	destination_on_behalf_of_charge_management?: boolean | null;
	dispute_management?: boolean | null;
	refund_management?: boolean | null;
	smart_disputes_management?: boolean | null;
} & Record<string, unknown>;
export type Out_connect_embedded_payment_method_settings_config_claim = {
	enabled?: boolean | null;
	features?: D.Out_connect_embedded_payment_method_settings_features | null;
} & Record<string, unknown>;
export type Out_connect_embedded_payment_method_settings_features = {
	disable_stripe_user_authentication?: boolean | null;
} & Record<string, unknown>;
export type Out_connect_embedded_payments_config_claim = {
	enabled?: boolean | null;
	features?: D.Out_connect_embedded_payments_features | null;
} & Record<string, unknown>;
export type Out_connect_embedded_payments_features = {
	capture_payments?: boolean | null;
	destination_on_behalf_of_charge_management?: boolean | null;
	dispute_management?: boolean | null;
	refund_management?: boolean | null;
	smart_disputes_management?: boolean | null;
} & Record<string, unknown>;
export type Out_connect_embedded_payouts_config = {
	enabled?: boolean | null;
	features?: D.Out_connect_embedded_payouts_features | null;
} & Record<string, unknown>;
export type Out_connect_embedded_payouts_features = {
	disable_stripe_user_authentication?: boolean | null;
	edit_payout_schedule?: boolean | null;
	external_account_collection?: boolean | null;
	instant_payouts?: boolean | null;
	standard_payouts?: boolean | null;
} & Record<string, unknown>;
export type Out_country_spec = {
	default_currency?: string | null;
	id?: string | null;
	object?: 'country_spec' | (string & {}) | null;
	supported_bank_account_currencies?: Record<
		string,
		Array<string | null>
	> | null;
	supported_payment_currencies?: Array<string | null> | null;
	supported_payment_methods?: Array<string | null> | null;
	supported_transfer_countries?: Array<string | null> | null;
	verification_fields?: D.Out_country_spec_verification_fields | null;
} & Record<string, unknown>;
export type Out_country_spec_verification_field_details = {
	additional?: Array<string | null> | null;
	minimum?: Array<string | null> | null;
} & Record<string, unknown>;
export type Out_country_spec_verification_fields = {
	company?: D.Out_country_spec_verification_field_details | null;
	individual?: D.Out_country_spec_verification_field_details | null;
} & Record<string, unknown>;
export type Out_coupon = {
	amount_off?: number | null;
	applies_to?: D.Out_coupon_applies_to | null;
	created?: number | null;
	currency?: string | null;
	currency_options?: Record<string, D.Out_coupon_currency_option> | null;
	duration?: 'forever' | 'once' | 'repeating' | (string & {}) | null;
	duration_in_months?: number | null;
	id?: string | null;
	livemode?: boolean | null;
	max_redemptions?: number | null;
	metadata?: Record<string, string> | null;
	name?: string | null;
	object?: 'coupon' | (string & {}) | null;
	percent_off?: number | null;
	redeem_by?: number | null;
	times_redeemed?: number | null;
	valid?: boolean | null;
} & Record<string, unknown>;
export type Out_coupon_applies_to = {
	products?: Array<string | null> | null;
} & Record<string, unknown>;
export type Out_coupon_currency_option = {
	amount_off?: number | null;
} & Record<string, unknown>;
export type Out_credit_balance = {
	available_balance?: D.Out_billing_credit_grants_resource_amount | null;
	ledger_balance?: D.Out_billing_credit_grants_resource_amount | null;
} & Record<string, unknown>;
export type Out_credit_note = {
	amount?: number | null;
	amount_shipping?: number | null;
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
	customer_balance_transaction?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	discount_amount?: number | null;
	discount_amounts?: Array<D.Out_discounts_resource_discount_amount | null> | null;
	effective_at?: number | null;
	id?: string | null;
	invoice?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	lines?:
		| ({
				data?: Array<D.Out_credit_note_line_item | null> | null;
				has_more?: boolean | null;
				object?: 'list' | (string & {}) | null;
				url?: string | null;
		  } & Record<string, unknown>)
		| null;
	livemode?: boolean | null;
	memo?: string | null;
	metadata?: Record<string, string> | null;
	number?: string | null;
	object?: 'credit_note' | (string & {}) | null;
	out_of_band_amount?: number | null;
	pdf?: string | null;
	post_payment_amount?: number | null;
	pre_payment_amount?: number | null;
	pretax_credit_amounts?: Array<D.Out_credit_notes_pretax_credit_amount | null> | null;
	reason?:
		| (
				| 'duplicate'
				| 'fraudulent'
				| 'order_change'
				| 'product_unsatisfactory'
				| (string & {})
		  )
		| null;
	refunds?: Array<D.Out_credit_note_refund | null> | null;
	shipping_cost?: D.Out_invoices_resource_shipping_cost | null;
	status?: 'issued' | 'void' | (string & {}) | null;
	subtotal?: number | null;
	subtotal_excluding_tax?: number | null;
	total?: number | null;
	total_excluding_tax?: number | null;
	total_taxes?: Array<D.Out_billing_bill_resource_invoicing_taxes_tax | null> | null;
	type?: 'mixed' | 'post_payment' | 'pre_payment' | (string & {}) | null;
	voided_at?: number | null;
} & Record<string, unknown>;
export type Out_credit_note_line_item = {
	amount?: number | null;
	description?: string | null;
	discount_amount?: number | null;
	discount_amounts?: Array<D.Out_discounts_resource_discount_amount | null> | null;
	id?: string | null;
	invoice_line_item?: string | null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	object?: 'credit_note_line_item' | (string & {}) | null;
	pretax_credit_amounts?: Array<D.Out_credit_notes_pretax_credit_amount | null> | null;
	quantity?: number | null;
	tax_rates?: Array<D.Out_tax_rate | null> | null;
	taxes?: Array<D.Out_billing_bill_resource_invoicing_taxes_tax | null> | null;
	type?: 'custom_line_item' | 'invoice_line_item' | (string & {}) | null;
	unit_amount?: number | null;
	unit_amount_decimal?: string | null;
} & Record<string, unknown>;
export type Out_credit_note_refund = {
	amount_refunded?: number | null;
	payment_record_refund?: D.Out_credit_notes_payment_record_refund | null;
	refund?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	type?: ('payment_record_refund' | 'refund' | (string & {})) | null;
} & Record<string, unknown>;
export type Out_credit_notes_payment_record_refund = {
	payment_record?: string | null;
	refund_group?: string | null;
} & Record<string, unknown>;
export type Out_credit_notes_pretax_credit_amount = {
	amount?: number | null;
	credit_balance_transaction?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	discount?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	type?: 'credit_balance_transaction' | 'discount' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_credited_items_invoice_line_items = {
	invoice?: string | null;
	invoice_line_items?: Array<string | null> | null;
} & Record<string, unknown>;
export type Out_currency_option = {
	custom_unit_amount?: D.Out_custom_unit_amount | null;
	tax_behavior?:
		| ('exclusive' | 'inclusive' | 'unspecified' | (string & {}))
		| null;
	tiers?: Array<D.Out_price_tier | null> | null;
	unit_amount?: number | null;
	unit_amount_decimal?: string | null;
} & Record<string, unknown>;
export type Out_custom_logo = {
	content_type?: string | null;
	url?: string | null;
} & Record<string, unknown>;
export type Out_custom_unit_amount = {
	maximum?: number | null;
	minimum?: number | null;
	preset?: number | null;
} & Record<string, unknown>;
export type Out_customer = {
	address?: D.Out_address | null;
	balance?: number | null;
	business_name?: string | null;
	cash_balance?: D.Out_cash_balance | null;
	created?: number | null;
	currency?: string | null;
	customer_account?: string | null;
	default_source?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	delinquent?: boolean | null;
	description?: string | null;
	discount?: D.Out_discount | null;
	email?: string | null;
	id?: string | null;
	individual_name?: string | null;
	invoice_credit_balance?: Record<string, number> | null;
	invoice_prefix?: string | null;
	invoice_settings?: D.Out_invoice_setting_customer_setting | null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	name?: string | null;
	next_invoice_sequence?: number | null;
	object?: 'customer' | (string & {}) | null;
	phone?: string | null;
	preferred_locales?: Array<string | null> | null;
	shipping?: D.Out_shipping | null;
	sources?:
		| ({
				data?: Array<D.Out_payment_source | null> | null;
				has_more?: boolean | null;
				object?: 'list' | (string & {}) | null;
				url?: string | null;
		  } & Record<string, unknown>)
		| null;
	subscriptions?:
		| ({
				data?: Array<D.Out_subscription | null> | null;
				has_more?: boolean | null;
				object?: 'list' | (string & {}) | null;
				url?: string | null;
		  } & Record<string, unknown>)
		| null;
	tax?: D.Out_customer_tax | null;
	tax_exempt?: ('exempt' | 'none' | 'reverse' | (string & {})) | null;
	tax_ids?:
		| ({
				data?: Array<D.Out_tax_id | null> | null;
				has_more?: boolean | null;
				object?: 'list' | (string & {}) | null;
				url?: string | null;
		  } & Record<string, unknown>)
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
export type Out_customer_acceptance = {
	accepted_at?: number | null;
	offline?: D.Out_offline_acceptance | null;
	online?: D.Out_online_acceptance | null;
	type?: 'offline' | 'online' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_customer_balance_customer_balance_settings = {
	reconciliation_mode?: 'automatic' | 'manual' | (string & {}) | null;
	using_merchant_default?: boolean | null;
} & Record<string, unknown>;
export type Out_customer_balance_resource_cash_balance_transaction_resource_adjusted_for_overdraft =
	{
		balance_transaction?:
			| string
			| ({
					id?: string | null;
					object?: string | null;
			  } & Record<string, unknown>)
			| null;
		linked_transaction?:
			| string
			| ({
					id?: string | null;
					object?: string | null;
			  } & Record<string, unknown>)
			| null;
	} & Record<string, unknown>;
export type Out_customer_balance_resource_cash_balance_transaction_resource_applied_to_payment_transaction =
	{
		payment_intent?:
			| string
			| ({
					id?: string | null;
					object?: string | null;
			  } & Record<string, unknown>)
			| null;
	} & Record<string, unknown>;
export type Out_customer_balance_resource_cash_balance_transaction_resource_funded_transaction =
	{
		bank_transfer?: D.Out_customer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer | null;
	} & Record<string, unknown>;
export type Out_customer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer =
	{
		eu_bank_transfer?: D.Out_customer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_eu_bank_transfer | null;
		gb_bank_transfer?: D.Out_customer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_gb_bank_transfer | null;
		jp_bank_transfer?: D.Out_customer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_jp_bank_transfer | null;
		reference?: string | null;
		type?:
			| 'eu_bank_transfer'
			| 'gb_bank_transfer'
			| 'jp_bank_transfer'
			| 'mx_bank_transfer'
			| 'us_bank_transfer'
			| (string & {})
			| null;
		us_bank_transfer?: D.Out_customer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_us_bank_transfer | null;
	} & Record<string, unknown>;
export type Out_customer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_eu_bank_transfer =
	{
		bic?: string | null;
		iban_last4?: string | null;
		sender_name?: string | null;
	} & Record<string, unknown>;
export type Out_customer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_gb_bank_transfer =
	{
		account_number_last4?: string | null;
		sender_name?: string | null;
		sort_code?: string | null;
	} & Record<string, unknown>;
export type Out_customer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_jp_bank_transfer =
	{
		sender_bank?: string | null;
		sender_branch?: string | null;
		sender_name?: string | null;
	} & Record<string, unknown>;
export type Out_customer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_us_bank_transfer =
	{
		network?:
			| 'ach'
			| 'domestic_wire_us'
			| 'fednow'
			| 'rtp'
			| 'swift'
			| (string & {})
			| null;
		sender_name?: string | null;
	} & Record<string, unknown>;
export type Out_customer_balance_resource_cash_balance_transaction_resource_refunded_from_payment_transaction =
	{
		refund?:
			| string
			| ({
					id?: string | null;
					object?: string | null;
			  } & Record<string, unknown>)
			| null;
	} & Record<string, unknown>;
export type Out_customer_balance_resource_cash_balance_transaction_resource_transferred_to_balance =
	{
		balance_transaction?:
			| string
			| ({
					id?: string | null;
					object?: string | null;
			  } & Record<string, unknown>)
			| null;
	} & Record<string, unknown>;
export type Out_customer_balance_resource_cash_balance_transaction_resource_unapplied_from_payment_transaction =
	{
		payment_intent?:
			| string
			| ({
					id?: string | null;
					object?: string | null;
			  } & Record<string, unknown>)
			| null;
	} & Record<string, unknown>;
export type Out_customer_balance_transaction = {
	amount?: number | null;
	checkout_session?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	created?: number | null;
	credit_note?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	currency?: string | null;
	customer?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	customer_account?: string | null;
	description?: string | null;
	ending_balance?: number | null;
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
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	object?: 'customer_balance_transaction' | (string & {}) | null;
	type?:
		| 'adjustment'
		| 'applied_to_invoice'
		| 'checkout_session_subscription_payment'
		| 'checkout_session_subscription_payment_canceled'
		| 'credit_note'
		| 'initial'
		| 'invoice_overpaid'
		| 'invoice_too_large'
		| 'invoice_too_small'
		| 'migration'
		| 'unapplied_from_invoice'
		| 'unspent_receiver_credit'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_customer_cash_balance_transaction = {
	adjusted_for_overdraft?: D.Out_customer_balance_resource_cash_balance_transaction_resource_adjusted_for_overdraft | null;
	applied_to_payment?: D.Out_customer_balance_resource_cash_balance_transaction_resource_applied_to_payment_transaction | null;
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
	ending_balance?: number | null;
	funded?: D.Out_customer_balance_resource_cash_balance_transaction_resource_funded_transaction | null;
	id?: string | null;
	livemode?: boolean | null;
	net_amount?: number | null;
	object?: 'customer_cash_balance_transaction' | (string & {}) | null;
	refunded_from_payment?: D.Out_customer_balance_resource_cash_balance_transaction_resource_refunded_from_payment_transaction | null;
	transferred_to_balance?: D.Out_customer_balance_resource_cash_balance_transaction_resource_transferred_to_balance | null;
	type?:
		| 'adjusted_for_overdraft'
		| 'applied_to_payment'
		| 'funded'
		| 'funding_reversed'
		| 'refunded_from_payment'
		| 'return_canceled'
		| 'return_initiated'
		| 'transferred_to_balance'
		| 'unapplied_from_payment'
		| (string & {})
		| null;
	unapplied_from_payment?: D.Out_customer_balance_resource_cash_balance_transaction_resource_unapplied_from_payment_transaction | null;
} & Record<string, unknown>;
export type Out_customer_session = {
	client_secret?: string | null;
	components?: D.Out_customer_session_resource_components | null;
	created?: number | null;
	customer?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	customer_account?: string | null;
	expires_at?: number | null;
	livemode?: boolean | null;
	object?: 'customer_session' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_customer_session_resource_components = {
	active_entitlements?: D.Out_customer_session_resource_components_resource_active_entitlements | null;
	buy_button?: D.Out_customer_session_resource_components_resource_buy_button | null;
	customer_portal?: D.Out_customer_session_resource_components_resource_customer_portal | null;
	customer_sheet?: D.Out_customer_session_resource_components_resource_customer_sheet | null;
	mobile_payment_element?: D.Out_customer_session_resource_components_resource_mobile_payment_element | null;
	payment_element?: D.Out_customer_session_resource_components_resource_payment_element | null;
	pricing_table?: D.Out_customer_session_resource_components_resource_pricing_table | null;
} & Record<string, unknown>;
export type Out_customer_session_resource_components_resource_active_entitlements =
	{
		enabled?: boolean | null;
	} & Record<string, unknown>;
export type Out_customer_session_resource_components_resource_buy_button = {
	enabled?: boolean | null;
} & Record<string, unknown>;
export type Out_customer_session_resource_components_resource_customer_portal =
	{
		enabled?: boolean | null;
	} & Record<string, unknown>;
export type Out_customer_session_resource_components_resource_customer_sheet = {
	enabled?: boolean | null;
	features?: D.Out_customer_session_resource_components_resource_customer_sheet_resource_features | null;
} & Record<string, unknown>;
export type Out_customer_session_resource_components_resource_customer_sheet_resource_features =
	{
		payment_method_allow_redisplay_filters?: Array<
			'always' | 'limited' | 'unspecified' | (string & {}) | null
		> | null;
		payment_method_remove?: ('disabled' | 'enabled' | (string & {})) | null;
	} & Record<string, unknown>;
export type Out_customer_session_resource_components_resource_mobile_payment_element =
	{
		enabled?: boolean | null;
		features?: D.Out_customer_session_resource_components_resource_mobile_payment_element_resource_features | null;
	} & Record<string, unknown>;
export type Out_customer_session_resource_components_resource_mobile_payment_element_resource_features =
	{
		payment_method_allow_redisplay_filters?: Array<
			'always' | 'limited' | 'unspecified' | (string & {}) | null
		> | null;
		payment_method_redisplay?: ('disabled' | 'enabled' | (string & {})) | null;
		payment_method_remove?: ('disabled' | 'enabled' | (string & {})) | null;
		payment_method_save?: ('disabled' | 'enabled' | (string & {})) | null;
		payment_method_save_allow_redisplay_override?:
			| ('always' | 'limited' | 'unspecified' | (string & {}))
			| null;
	} & Record<string, unknown>;
export type Out_customer_session_resource_components_resource_payment_element =
	{
		enabled?: boolean | null;
		features?: D.Out_customer_session_resource_components_resource_payment_element_resource_features | null;
	} & Record<string, unknown>;
export type Out_customer_session_resource_components_resource_payment_element_resource_features =
	{
		payment_method_allow_redisplay_filters?: Array<
			'always' | 'limited' | 'unspecified' | (string & {}) | null
		> | null;
		payment_method_redisplay?: 'disabled' | 'enabled' | (string & {}) | null;
		payment_method_redisplay_limit?: number | null;
		payment_method_remove?: 'disabled' | 'enabled' | (string & {}) | null;
		payment_method_save?: 'disabled' | 'enabled' | (string & {}) | null;
		payment_method_save_usage?:
			| ('off_session' | 'on_session' | (string & {}))
			| null;
	} & Record<string, unknown>;
export type Out_customer_session_resource_components_resource_pricing_table = {
	enabled?: boolean | null;
} & Record<string, unknown>;
export type Out_customer_tax = {
	automatic_tax?:
		| 'failed'
		| 'not_collecting'
		| 'supported'
		| 'unrecognized_location'
		| (string & {})
		| null;
	ip_address?: string | null;
	location?: D.Out_customer_tax_location | null;
	provider?: 'anrok' | 'avalara' | 'sphere' | 'stripe' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_customer_tax_location = {
	country?: string | null;
	source?:
		| 'billing_address'
		| 'ip_address'
		| 'payment_method'
		| 'shipping_destination'
		| (string & {})
		| null;
	state?: string | null;
} & Record<string, unknown>;
export type Out_deleted_account = {
	deleted?: true | null;
	id?: string | null;
	object?: 'account' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_deleted_apple_pay_domain = {
	deleted?: true | null;
	id?: string | null;
	object?: 'apple_pay_domain' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_deleted_bank_account = {
	currency?: string | null;
	deleted?: true | null;
	id?: string | null;
	object?: 'bank_account' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_deleted_card = {
	currency?: string | null;
	deleted?: true | null;
	id?: string | null;
	object?: 'card' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_deleted_coupon = {
	deleted?: true | null;
	id?: string | null;
	object?: 'coupon' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_deleted_discount = {
	checkout_session?: string | null;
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
	deleted?: true | null;
	id?: string | null;
	invoice?: string | null;
	invoice_item?: string | null;
	object?: 'discount' | (string & {}) | null;
	promotion_code?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	source?: D.Out_discount_source | null;
	start?: number | null;
	subscription?: string | null;
	subscription_item?: string | null;
} & Record<string, unknown>;
export type Out_deleted_external_account =
	| D.Out_deleted_bank_account
	| D.Out_deleted_card;
export type Out_deleted_invoice = {
	deleted?: true | null;
	id?: string | null;
	object?: 'invoice' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_deleted_invoiceitem = {
	deleted?: true | null;
	id?: string | null;
	object?: 'invoiceitem' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_deleted_payment_source =
	| D.Out_deleted_bank_account
	| D.Out_deleted_card;
export type Out_deleted_person = {
	deleted?: true | null;
	id?: string | null;
	object?: 'person' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_deleted_plan = {
	deleted?: true | null;
	id?: string | null;
	object?: 'plan' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_deleted_product = {
	deleted?: true | null;
	id?: string | null;
	object?: 'product' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_deleted_product_feature = {
	deleted?: true | null;
	id?: string | null;
	object?: 'product_feature' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_deleted_radar_value_list = {
	deleted?: true | null;
	id?: string | null;
	object?: 'radar.value_list' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_deleted_radar_value_list_item = {
	deleted?: true | null;
	id?: string | null;
	object?: 'radar.value_list_item' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_deleted_subscription_item = {
	deleted?: true | null;
	id?: string | null;
	object?: 'subscription_item' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_deleted_tax_id = {
	deleted?: true | null;
	id?: string | null;
	object?: 'tax_id' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_deleted_terminal_configuration = {
	deleted?: true | null;
	id?: string | null;
	object?: 'terminal.configuration' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_deleted_terminal_location = {
	deleted?: true | null;
	id?: string | null;
	object?: 'terminal.location' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_deleted_terminal_reader = {
	deleted?: true | null;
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
	object?: 'terminal.reader' | (string & {}) | null;
	serial_number?: string | null;
} & Record<string, unknown>;
export type Out_deleted_test_helpers_test_clock = {
	deleted?: true | null;
	id?: string | null;
	object?: 'test_helpers.test_clock' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_deleted_webhook_endpoint = {
	deleted?: true | null;
	id?: string | null;
	object?: 'webhook_endpoint' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_destination_details_unimplemented = Record<string, unknown>;
export type Out_discount = {
	checkout_session?: string | null;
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
	end?: number | null;
	id?: string | null;
	invoice?: string | null;
	invoice_item?: string | null;
	object?: 'discount' | (string & {}) | null;
	promotion_code?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	source?: D.Out_discount_source | null;
	start?: number | null;
	subscription?: string | null;
	subscription_item?: string | null;
} & Record<string, unknown>;
export type Out_discount_source = {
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
export type Out_discounts_resource_discount_amount = {
	amount?: number | null;
	discount?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
export type Out_discounts_resource_stackable_discount_with_discount_end = {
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
export type Out_dispute = {
	amount?: number | null;
	balance_transactions?: Array<D.Out_balance_transaction | null> | null;
	charge?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	created?: number | null;
	currency?: string | null;
	enhanced_eligibility_types?: Array<
		| 'mastercard_compliance'
		| 'visa_compelling_evidence_3'
		| 'visa_compliance'
		| (string & {})
		| null
	> | null;
	evidence?: D.Out_dispute_evidence | null;
	evidence_details?: D.Out_dispute_evidence_details | null;
	id?: string | null;
	intended_submission_method?:
		| (
				| 'manual'
				| 'prefer_manual'
				| 'prefer_smart_disputes'
				| 'smart_disputes'
				| (string & {})
		  )
		| null;
	is_charge_refundable?: boolean | null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	network_reason_code?: string | null;
	object?: 'dispute' | (string & {}) | null;
	payment_intent?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	payment_method_details?: D.Out_dispute_payment_method_details | null;
	reason?: string | null;
	status?:
		| 'appeal_needs_response'
		| 'appeal_under_review'
		| 'lost'
		| 'needs_response'
		| 'prevented'
		| 'under_review'
		| 'warning_closed'
		| 'warning_needs_response'
		| 'warning_under_review'
		| 'won'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_dispute_appeal = {
	card?: D.Out_dispute_appeal_card | null;
} & Record<string, unknown>;
export type Out_dispute_appeal_card = {
	reason_for_filing?: string | null;
	supporting_files?: Array<string | null> | null;
} & Record<string, unknown>;
export type Out_dispute_enhanced_eligibility = {
	mastercard_compliance?: D.Out_dispute_enhanced_eligibility_mastercard_compliance | null;
	visa_compelling_evidence_3?: D.Out_dispute_enhanced_eligibility_visa_compelling_evidence3 | null;
	visa_compliance?: D.Out_dispute_enhanced_eligibility_visa_compliance | null;
} & Record<string, unknown>;
export type Out_dispute_enhanced_eligibility_mastercard_compliance = {
	status?:
		| 'fee_acknowledged'
		| 'requires_fee_acknowledgement'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_dispute_enhanced_eligibility_visa_compelling_evidence3 = {
	required_actions?: Array<
		| 'missing_customer_identifiers'
		| 'missing_disputed_transaction_description'
		| 'missing_merchandise_or_services'
		| 'missing_prior_undisputed_transaction_description'
		| 'missing_prior_undisputed_transactions'
		| (string & {})
		| null
	> | null;
	status?:
		| 'not_qualified'
		| 'qualified'
		| 'requires_action'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_dispute_enhanced_eligibility_visa_compliance = {
	status?:
		| 'fee_acknowledged'
		| 'requires_fee_acknowledgement'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_dispute_enhanced_evidence = {
	mastercard_compliance?: D.Out_dispute_enhanced_evidence_mastercard_compliance | null;
	visa_compelling_evidence_3?: D.Out_dispute_enhanced_evidence_visa_compelling_evidence3 | null;
	visa_compliance?: D.Out_dispute_enhanced_evidence_visa_compliance | null;
} & Record<string, unknown>;
export type Out_dispute_enhanced_evidence_mastercard_compliance = {
	fee_acknowledged?: boolean | null;
} & Record<string, unknown>;
export type Out_dispute_enhanced_evidence_visa_compelling_evidence3 = {
	disputed_transaction?: D.Out_dispute_visa_compelling_evidence3_disputed_transaction | null;
	prior_undisputed_transactions?: Array<D.Out_dispute_visa_compelling_evidence3_prior_undisputed_transaction | null> | null;
} & Record<string, unknown>;
export type Out_dispute_enhanced_evidence_visa_compliance = {
	fee_acknowledged?: boolean | null;
} & Record<string, unknown>;
export type Out_dispute_evidence = {
	access_activity_log?: string | null;
	appeal?: D.Out_dispute_appeal | null;
	billing_address?: string | null;
	cancellation_policy?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	cancellation_policy_disclosure?: string | null;
	cancellation_rebuttal?: string | null;
	customer_communication?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	customer_email_address?: string | null;
	customer_name?: string | null;
	customer_purchase_ip?: string | null;
	customer_signature?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	duplicate_charge_documentation?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	duplicate_charge_explanation?: string | null;
	duplicate_charge_id?: string | null;
	enhanced_evidence?: D.Out_dispute_enhanced_evidence | null;
	product_description?: string | null;
	receipt?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	refund_policy?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	refund_policy_disclosure?: string | null;
	refund_refusal_explanation?: string | null;
	service_date?: string | null;
	service_documentation?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	shipping_address?: string | null;
	shipping_carrier?: string | null;
	shipping_date?: string | null;
	shipping_documentation?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	shipping_tracking_number?: string | null;
	uncategorized_file?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	uncategorized_text?: string | null;
} & Record<string, unknown>;
export type Out_dispute_evidence_details = {
	due_by?: number | null;
	enhanced_eligibility?: D.Out_dispute_enhanced_eligibility | null;
	has_evidence?: boolean | null;
	past_due?: boolean | null;
	submission_count?: number | null;
	submission_method?:
		| 'manual'
		| 'not_submitted'
		| 'smart_disputes'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_dispute_payment_method_details = {
	amazon_pay?: D.Out_dispute_payment_method_details_amazon_pay | null;
	card?: D.Out_dispute_payment_method_details_card | null;
	klarna?: D.Out_dispute_payment_method_details_klarna | null;
	paypal?: D.Out_dispute_payment_method_details_paypal | null;
	type?: 'amazon_pay' | 'card' | 'klarna' | 'paypal' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_dispute_payment_method_details_amazon_pay = {
	dispute_type?: ('chargeback' | 'claim' | (string & {})) | null;
} & Record<string, unknown>;
export type Out_dispute_payment_method_details_card = {
	brand?: string | null;
	case_type?:
		| 'block'
		| 'chargeback'
		| 'compliance'
		| 'inquiry'
		| 'resolution'
		| (string & {})
		| null;
	network?: string | null;
	network_reason_code?: string | null;
} & Record<string, unknown>;
export type Out_dispute_payment_method_details_klarna = {
	chargeback_loss_reason_code?: string | null;
	reason_code?: string | null;
} & Record<string, unknown>;
export type Out_dispute_payment_method_details_paypal = {
	case_id?: string | null;
	reason_code?: string | null;
} & Record<string, unknown>;
export type Out_dispute_transaction_shipping_address = {
	city?: string | null;
	country?: string | null;
	line1?: string | null;
	line2?: string | null;
	postal_code?: string | null;
	state?: string | null;
} & Record<string, unknown>;
export type Out_dispute_visa_compelling_evidence3_disputed_transaction = {
	customer_account_id?: string | null;
	customer_device_fingerprint?: string | null;
	customer_device_id?: string | null;
	customer_email_address?: string | null;
	customer_purchase_ip?: string | null;
	merchandise_or_services?: ('merchandise' | 'services' | (string & {})) | null;
	product_description?: string | null;
	shipping_address?: D.Out_dispute_transaction_shipping_address | null;
} & Record<string, unknown>;
export type Out_dispute_visa_compelling_evidence3_prior_undisputed_transaction =
	{
		charge?: string | null;
		customer_account_id?: string | null;
		customer_device_fingerprint?: string | null;
		customer_device_id?: string | null;
		customer_email_address?: string | null;
		customer_purchase_ip?: string | null;
		product_description?: string | null;
		shipping_address?: D.Out_dispute_transaction_shipping_address | null;
	} & Record<string, unknown>;
export type Out_email_sent = {
	email_sent_at?: number | null;
	email_sent_to?: string | null;
} & Record<string, unknown>;
export type Out_entitlements_active_entitlement = {
	feature?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	id?: string | null;
	livemode?: boolean | null;
	lookup_key?: string | null;
	object?: 'entitlements.active_entitlement' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_entitlements_feature = {
	active?: boolean | null;
	id?: string | null;
	livemode?: boolean | null;
	lookup_key?: string | null;
	metadata?: Record<string, string> | null;
	name?: string | null;
	object?: 'entitlements.feature' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_ephemeral_key = {
	created?: number | null;
	expires?: number | null;
	id?: string | null;
	livemode?: boolean | null;
	object?: 'ephemeral_key' | (string & {}) | null;
	secret?: string | null;
} & Record<string, unknown>;
export type Out_event = {
	account?: string | null;
	api_version?: string | null;
	context?: string | null;
	created?: number | null;
	data?: D.Out_notification_event_data | null;
	id?: string | null;
	livemode?: boolean | null;
	object?: 'event' | (string & {}) | null;
	pending_webhooks?: number | null;
	request?: D.Out_notification_event_request | null;
	type?:
		| 'account.application.authorized'
		| 'account.application.deauthorized'
		| 'account.external_account.created'
		| 'account.external_account.deleted'
		| 'account.external_account.updated'
		| 'account.updated'
		| 'application_fee.created'
		| 'application_fee.refund.updated'
		| 'application_fee.refunded'
		| 'apps.install.created'
		| 'apps.install.deleted'
		| 'apps.install.updated'
		| 'balance.available'
		| 'balance_settings.updated'
		| 'billing.alert.triggered'
		| 'billing.credit_balance_transaction.created'
		| 'billing.credit_grant.created'
		| 'billing.credit_grant.updated'
		| 'billing.meter.created'
		| 'billing.meter.deactivated'
		| 'billing.meter.reactivated'
		| 'billing.meter.updated'
		| 'billing_portal.configuration.created'
		| 'billing_portal.configuration.updated'
		| 'billing_portal.session.created'
		| 'capability.updated'
		| 'cash_balance.funds_available'
		| 'charge.captured'
		| 'charge.dispute.closed'
		| 'charge.dispute.created'
		| 'charge.dispute.funds_reinstated'
		| 'charge.dispute.funds_withdrawn'
		| 'charge.dispute.updated'
		| 'charge.expired'
		| 'charge.failed'
		| 'charge.pending'
		| 'charge.refund.updated'
		| 'charge.refunded'
		| 'charge.succeeded'
		| 'charge.updated'
		| 'checkout.session.async_payment_failed'
		| 'checkout.session.async_payment_succeeded'
		| 'checkout.session.completed'
		| 'checkout.session.expired'
		| 'climate.order.canceled'
		| 'climate.order.created'
		| 'climate.order.delayed'
		| 'climate.order.delivered'
		| 'climate.order.product_substituted'
		| 'climate.product.created'
		| 'climate.product.pricing_updated'
		| 'coupon.created'
		| 'coupon.deleted'
		| 'coupon.updated'
		| 'credit_note.created'
		| 'credit_note.updated'
		| 'credit_note.voided'
		| 'customer.created'
		| 'customer.deleted'
		| 'customer.discount.created'
		| 'customer.discount.deleted'
		| 'customer.discount.updated'
		| 'customer.source.created'
		| 'customer.source.deleted'
		| 'customer.source.expiring'
		| 'customer.source.updated'
		| 'customer.subscription.created'
		| 'customer.subscription.deleted'
		| 'customer.subscription.paused'
		| 'customer.subscription.pending_update_applied'
		| 'customer.subscription.pending_update_expired'
		| 'customer.subscription.resumed'
		| 'customer.subscription.trial_will_end'
		| 'customer.subscription.updated'
		| 'customer.tax_id.created'
		| 'customer.tax_id.deleted'
		| 'customer.tax_id.updated'
		| 'customer.updated'
		| 'customer_cash_balance_transaction.created'
		| 'entitlements.active_entitlement_summary.updated'
		| 'file.created'
		| 'financial_connections.account.account_numbers_updated'
		| 'financial_connections.account.created'
		| 'financial_connections.account.deactivated'
		| 'financial_connections.account.disconnected'
		| 'financial_connections.account.expected_deactivation_date_updated'
		| 'financial_connections.account.reactivated'
		| 'financial_connections.account.refreshed_balance'
		| 'financial_connections.account.refreshed_ownership'
		| 'financial_connections.account.refreshed_transactions'
		| 'financial_connections.account.supported_payment_method_types_updated'
		| 'financial_connections.account.upcoming_account_number_expiry'
		| 'financial_connections.account.upcoming_deactivation'
		| 'financial_connections.authorization.expected_deactivation_date_updated'
		| 'financial_connections.authorization.upcoming_deactivation'
		| 'identity.verification_session.canceled'
		| 'identity.verification_session.created'
		| 'identity.verification_session.processing'
		| 'identity.verification_session.redacted'
		| 'identity.verification_session.requires_input'
		| 'identity.verification_session.verified'
		| 'invoice.created'
		| 'invoice.deleted'
		| 'invoice.finalization_failed'
		| 'invoice.finalized'
		| 'invoice.marked_uncollectible'
		| 'invoice.overdue'
		| 'invoice.overpaid'
		| 'invoice.paid'
		| 'invoice.payment_action_required'
		| 'invoice.payment_attempt_required'
		| 'invoice.payment_failed'
		| 'invoice.payment_succeeded'
		| 'invoice.sent'
		| 'invoice.upcoming'
		| 'invoice.updated'
		| 'invoice.voided'
		| 'invoice.will_be_due'
		| 'invoice_payment.paid'
		| 'invoiceitem.created'
		| 'invoiceitem.deleted'
		| 'issuing_authorization.created'
		| 'issuing_authorization.request'
		| 'issuing_authorization.updated'
		| 'issuing_card.created'
		| 'issuing_card.updated'
		| 'issuing_cardholder.created'
		| 'issuing_cardholder.updated'
		| 'issuing_dispute.closed'
		| 'issuing_dispute.created'
		| 'issuing_dispute.funds_reinstated'
		| 'issuing_dispute.funds_rescinded'
		| 'issuing_dispute.submitted'
		| 'issuing_dispute.updated'
		| 'issuing_personalization_design.activated'
		| 'issuing_personalization_design.deactivated'
		| 'issuing_personalization_design.rejected'
		| 'issuing_personalization_design.updated'
		| 'issuing_token.created'
		| 'issuing_token.updated'
		| 'issuing_transaction.created'
		| 'issuing_transaction.purchase_details_receipt_updated'
		| 'issuing_transaction.updated'
		| 'mandate.updated'
		| 'payment_intent.amount_capturable_updated'
		| 'payment_intent.canceled'
		| 'payment_intent.created'
		| 'payment_intent.partially_funded'
		| 'payment_intent.payment_failed'
		| 'payment_intent.processing'
		| 'payment_intent.requires_action'
		| 'payment_intent.succeeded'
		| 'payment_link.created'
		| 'payment_link.updated'
		| 'payment_method.attached'
		| 'payment_method.automatically_updated'
		| 'payment_method.detached'
		| 'payment_method.updated'
		| 'payout.canceled'
		| 'payout.created'
		| 'payout.failed'
		| 'payout.paid'
		| 'payout.reconciliation_completed'
		| 'payout.updated'
		| 'person.created'
		| 'person.deleted'
		| 'person.updated'
		| 'plan.created'
		| 'plan.deleted'
		| 'plan.updated'
		| 'price.created'
		| 'price.deleted'
		| 'price.updated'
		| 'product.created'
		| 'product.deleted'
		| 'product.updated'
		| 'promotion_code.created'
		| 'promotion_code.updated'
		| 'quote.accepted'
		| 'quote.canceled'
		| 'quote.created'
		| 'quote.finalized'
		| 'radar.early_fraud_warning.created'
		| 'radar.early_fraud_warning.updated'
		| 'refund.created'
		| 'refund.failed'
		| 'refund.updated'
		| 'reporting.report_run.failed'
		| 'reporting.report_run.succeeded'
		| 'reporting.report_type.updated'
		| 'reserve.hold.created'
		| 'reserve.hold.updated'
		| 'reserve.plan.created'
		| 'reserve.plan.disabled'
		| 'reserve.plan.expired'
		| 'reserve.plan.updated'
		| 'reserve.release.created'
		| 'review.closed'
		| 'review.opened'
		| 'setup_intent.canceled'
		| 'setup_intent.created'
		| 'setup_intent.requires_action'
		| 'setup_intent.setup_failed'
		| 'setup_intent.succeeded'
		| 'sigma.scheduled_query_run.created'
		| 'source.canceled'
		| 'source.chargeable'
		| 'source.failed'
		| 'source.mandate_notification'
		| 'source.refund_attributes_required'
		| 'source.transaction.created'
		| 'source.transaction.updated'
		| 'subscription_schedule.aborted'
		| 'subscription_schedule.canceled'
		| 'subscription_schedule.completed'
		| 'subscription_schedule.created'
		| 'subscription_schedule.expiring'
		| 'subscription_schedule.released'
		| 'subscription_schedule.updated'
		| 'tax.settings.updated'
		| 'tax_rate.created'
		| 'tax_rate.updated'
		| 'terminal.reader.action_failed'
		| 'terminal.reader.action_succeeded'
		| 'terminal.reader.action_updated'
		| 'test_helpers.test_clock.advancing'
		| 'test_helpers.test_clock.created'
		| 'test_helpers.test_clock.deleted'
		| 'test_helpers.test_clock.internal_failure'
		| 'test_helpers.test_clock.ready'
		| 'three_d_secure.authentication.canceled'
		| 'three_d_secure.authentication.challenge_started'
		| 'three_d_secure.authentication.errored'
		| 'three_d_secure.authentication.failed'
		| 'three_d_secure.authentication.requires_challenge'
		| 'three_d_secure.authentication.requires_submission'
		| 'three_d_secure.authentication.succeeded'
		| 'topup.canceled'
		| 'topup.created'
		| 'topup.failed'
		| 'topup.reversed'
		| 'topup.succeeded'
		| 'transfer.created'
		| 'transfer.reversed'
		| 'transfer.updated'
		| 'treasury.credit_reversal.created'
		| 'treasury.credit_reversal.posted'
		| 'treasury.debit_reversal.completed'
		| 'treasury.debit_reversal.created'
		| 'treasury.debit_reversal.initial_credit_granted'
		| 'treasury.financial_account.closed'
		| 'treasury.financial_account.created'
		| 'treasury.financial_account.features_status_updated'
		| 'treasury.inbound_transfer.canceled'
		| 'treasury.inbound_transfer.created'
		| 'treasury.inbound_transfer.failed'
		| 'treasury.inbound_transfer.succeeded'
		| 'treasury.outbound_payment.canceled'
		| 'treasury.outbound_payment.created'
		| 'treasury.outbound_payment.expected_arrival_date_updated'
		| 'treasury.outbound_payment.failed'
		| 'treasury.outbound_payment.posted'
		| 'treasury.outbound_payment.returned'
		| 'treasury.outbound_payment.tracking_details_updated'
		| 'treasury.outbound_transfer.canceled'
		| 'treasury.outbound_transfer.created'
		| 'treasury.outbound_transfer.expected_arrival_date_updated'
		| 'treasury.outbound_transfer.failed'
		| 'treasury.outbound_transfer.posted'
		| 'treasury.outbound_transfer.returned'
		| 'treasury.outbound_transfer.tracking_details_updated'
		| 'treasury.received_credit.created'
		| 'treasury.received_credit.failed'
		| 'treasury.received_credit.succeeded'
		| 'treasury.received_debit.created'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_exchange_rate = {
	id?: string | null;
	object?: 'exchange_rate' | (string & {}) | null;
	rates?: Record<string, number> | null;
} & Record<string, unknown>;
export type Out_external_account = D.Out_bank_account | D.Out_card;
export type Out_external_account_requirements = {
	currently_due?: Array<string | null> | null;
	errors?: Array<D.Out_account_requirements_error | null> | null;
	past_due?: Array<string | null> | null;
	pending_verification?: Array<string | null> | null;
} & Record<string, unknown>;
export type Out_fee = {
	amount?: number | null;
	application?: string | null;
	currency?: string | null;
	description?: string | null;
	type?: string | null;
} & Record<string, unknown>;
export type Out_fee_refund = {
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
	fee?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	id?: string | null;
	metadata?: Record<string, string> | null;
	object?: 'fee_refund' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_feedback_options_status_transitions = {
	deactivated_at?: number | null;
} & Record<string, unknown>;
export type Out_file = {
	created?: number | null;
	expires_at?: number | null;
	filename?: string | null;
	id?: string | null;
	links?:
		| ({
				data?: Array<D.Out_file_link | null> | null;
				has_more?: boolean | null;
				object?: 'list' | (string & {}) | null;
				url?: string | null;
		  } & Record<string, unknown>)
		| null;
	object?: 'file' | (string & {}) | null;
	purpose?:
		| 'account_requirement'
		| 'additional_verification'
		| 'business_icon'
		| 'business_logo'
		| 'customer_signature'
		| 'dispute_evidence'
		| 'document_provider_identity_document'
		| 'finance_report_run'
		| 'financial_account_statement'
		| 'identity_document'
		| 'identity_document_downloadable'
		| 'issuing_regulatory_reporting'
		| 'pci_document'
		| 'platform_terms_of_service'
		| 'selfie'
		| 'sigma_scheduled_query'
		| 'tax_document_user_upload'
		| 'terminal_android_apk'
		| 'terminal_reader_splashscreen'
		| 'terminal_wifi_certificate'
		| 'terminal_wifi_private_key'
		| (string & {})
		| null;
	size?: number | null;
	title?: string | null;
	type?: string | null;
	url?: string | null;
} & Record<string, unknown>;
export type Out_file_link = {
	created?: number | null;
	expired?: boolean | null;
	expires_at?: number | null;
	file?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	id?: string | null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	object?: 'file_link' | (string & {}) | null;
	url?: string | null;
} & Record<string, unknown>;
export type Out_financial_connections_account = {
	account_holder?: D.Out_bank_connections_resource_accountholder | null;
	account_numbers?: Array<D.Out_bank_connections_resource_account_number_details | null> | null;
	balance?: D.Out_bank_connections_resource_balance | null;
	balance_refresh?: D.Out_bank_connections_resource_balance_refresh | null;
	category?: 'cash' | 'credit' | 'investment' | 'other' | (string & {}) | null;
	created?: number | null;
	display_name?: string | null;
	id?: string | null;
	institution_name?: string | null;
	last4?: string | null;
	livemode?: boolean | null;
	object?: 'financial_connections.account' | (string & {}) | null;
	ownership?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	ownership_refresh?: D.Out_bank_connections_resource_ownership_refresh | null;
	permissions?: Array<
		| 'balances'
		| 'ownership'
		| 'payment_method'
		| 'transactions'
		| (string & {})
		| null
	> | null;
	status?: 'active' | 'disconnected' | 'inactive' | (string & {}) | null;
	status_details?: D.Out_bank_connections_resource_account_status_details | null;
	subcategory?:
		| 'checking'
		| 'credit_card'
		| 'line_of_credit'
		| 'mortgage'
		| 'other'
		| 'savings'
		| (string & {})
		| null;
	subscriptions?: Array<'transactions' | (string & {}) | null> | null;
	supported_payment_method_types?: Array<
		'link' | 'us_bank_account' | (string & {}) | null
	> | null;
	transaction_refresh?: D.Out_bank_connections_resource_transaction_refresh | null;
} & Record<string, unknown>;
export type Out_financial_connections_account_owner = {
	email?: string | null;
	id?: string | null;
	name?: string | null;
	object?: 'financial_connections.account_owner' | (string & {}) | null;
	ownership?: string | null;
	phone?: string | null;
	raw_address?: string | null;
	refreshed_at?: number | null;
} & Record<string, unknown>;
export type Out_financial_connections_session = {
	account_holder?: D.Out_bank_connections_resource_accountholder | null;
	accounts?:
		| ({
				data?: Array<D.Out_financial_connections_account | null> | null;
				has_more?: boolean | null;
				object?: 'list' | (string & {}) | null;
				url?: string | null;
		  } & Record<string, unknown>)
		| null;
	bank_account_token?: D.Out_token | null;
	client_secret?: string | null;
	filters?: D.Out_bank_connections_resource_link_account_session_filters | null;
	id?: string | null;
	limits?: D.Out_bank_connections_resource_link_account_session_limits | null;
	livemode?: boolean | null;
	manual_entry?: D.Out_bank_connections_resource_link_account_session_manual_entry | null;
	object?: 'financial_connections.session' | (string & {}) | null;
	permissions?: Array<
		| 'balances'
		| 'ownership'
		| 'payment_method'
		| 'transactions'
		| (string & {})
		| null
	> | null;
	prefetch?: Array<
		'balances' | 'ownership' | 'transactions' | (string & {}) | null
	> | null;
	return_url?: string | null;
} & Record<string, unknown>;
export type Out_financial_connections_transaction = {
	account?: string | null;
	amount?: number | null;
	currency?: string | null;
	description?: string | null;
	id?: string | null;
	livemode?: boolean | null;
	object?: 'financial_connections.transaction' | (string & {}) | null;
	status?: 'pending' | 'posted' | 'void' | (string & {}) | null;
	status_transitions?: D.Out_bank_connections_resource_transaction_resource_status_transitions | null;
	transacted_at?: number | null;
	transaction_refresh?: string | null;
	updated?: number | null;
} & Record<string, unknown>;
export type Out_financial_reporting_finance_report_run_run_parameters = {
	columns?: Array<string | null> | null;
	connected_account?: string | null;
	currency?: string | null;
	interval_end?: number | null;
	interval_start?: number | null;
	payout?: string | null;
	reporting_category?: string | null;
	tax_invoice_month?: string | null;
	timezone?: string | null;
} & Record<string, unknown>;
export type Out_forwarded_request_context = {
	destination_duration?: number | null;
	destination_ip_address?: string | null;
} & Record<string, unknown>;
export type Out_forwarded_request_details = {
	body?: string | null;
	headers?: Array<D.Out_forwarded_request_header | null> | null;
	http_method?: 'POST' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_forwarded_request_header = {
	name?: string | null;
	value?: string | null;
} & Record<string, unknown>;
export type Out_forwarded_response_details = {
	body?: string | null;
	headers?: Array<D.Out_forwarded_request_header | null> | null;
	status?: number | null;
} & Record<string, unknown>;
export type Out_forwarding_request = {
	created?: number | null;
	id?: string | null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	object?: 'forwarding.request' | (string & {}) | null;
	payment_method?: string | null;
	replacements?: Array<
		| 'card_cvc'
		| 'card_expiry'
		| 'card_number'
		| 'cardholder_name'
		| 'request_signature'
		| (string & {})
		| null
	> | null;
	request_context?: D.Out_forwarded_request_context | null;
	request_details?: D.Out_forwarded_request_details | null;
	response_details?: D.Out_forwarded_response_details | null;
	url?: string | null;
} & Record<string, unknown>;
export type Out_funding_instructions = {
	bank_transfer?: D.Out_funding_instructions_bank_transfer | null;
	currency?: string | null;
	funding_type?: 'bank_transfer' | (string & {}) | null;
	livemode?: boolean | null;
	object?: 'funding_instructions' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_funding_instructions_bank_transfer = {
	country?: string | null;
	financial_addresses?: Array<D.Out_funding_instructions_bank_transfer_financial_address | null> | null;
	type?: 'eu_bank_transfer' | 'jp_bank_transfer' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_funding_instructions_bank_transfer_aba_record = {
	account_holder_address?: D.Out_address | null;
	account_holder_name?: string | null;
	account_number?: string | null;
	account_type?: string | null;
	bank_address?: D.Out_address | null;
	bank_name?: string | null;
	routing_number?: string | null;
} & Record<string, unknown>;
export type Out_funding_instructions_bank_transfer_financial_address = {
	aba?: D.Out_funding_instructions_bank_transfer_aba_record | null;
	iban?: D.Out_funding_instructions_bank_transfer_iban_record | null;
	sort_code?: D.Out_funding_instructions_bank_transfer_sort_code_record | null;
	spei?: D.Out_funding_instructions_bank_transfer_spei_record | null;
	supported_networks?: Array<
		| 'ach'
		| 'bacs'
		| 'chaps'
		| 'domestic_wire_us'
		| 'fps'
		| 'sepa'
		| 'spei'
		| 'swift'
		| 'zengin'
		| (string & {})
		| null
	> | null;
	swift?: D.Out_funding_instructions_bank_transfer_swift_record | null;
	type?:
		| 'aba'
		| 'iban'
		| 'sort_code'
		| 'spei'
		| 'swift'
		| 'zengin'
		| (string & {})
		| null;
	zengin?: D.Out_funding_instructions_bank_transfer_zengin_record | null;
} & Record<string, unknown>;
export type Out_funding_instructions_bank_transfer_iban_record = {
	account_holder_address?: D.Out_address | null;
	account_holder_name?: string | null;
	bank_address?: D.Out_address | null;
	bic?: string | null;
	country?: string | null;
	iban?: string | null;
} & Record<string, unknown>;
export type Out_funding_instructions_bank_transfer_sort_code_record = {
	account_holder_address?: D.Out_address | null;
	account_holder_name?: string | null;
	account_number?: string | null;
	bank_address?: D.Out_address | null;
	sort_code?: string | null;
} & Record<string, unknown>;
export type Out_funding_instructions_bank_transfer_spei_record = {
	account_holder_address?: D.Out_address | null;
	account_holder_name?: string | null;
	bank_address?: D.Out_address | null;
	bank_code?: string | null;
	bank_name?: string | null;
	clabe?: string | null;
} & Record<string, unknown>;
export type Out_funding_instructions_bank_transfer_swift_record = {
	account_holder_address?: D.Out_address | null;
	account_holder_name?: string | null;
	account_number?: string | null;
	account_type?: string | null;
	bank_address?: D.Out_address | null;
	bank_name?: string | null;
	swift_code?: string | null;
} & Record<string, unknown>;
export type Out_funding_instructions_bank_transfer_zengin_record = {
	account_holder_address?: D.Out_address | null;
	account_holder_name?: string | null;
	account_number?: string | null;
	account_type?: string | null;
	bank_address?: D.Out_address | null;
	bank_code?: string | null;
	bank_name?: string | null;
	branch_code?: string | null;
	branch_name?: string | null;
} & Record<string, unknown>;
export type Out_gelato_data_document_report_date_of_birth = {
	day?: number | null;
	month?: number | null;
	year?: number | null;
} & Record<string, unknown>;
export type Out_gelato_data_document_report_expiration_date = {
	day?: number | null;
	month?: number | null;
	year?: number | null;
} & Record<string, unknown>;
export type Out_gelato_data_document_report_issued_date = {
	day?: number | null;
	month?: number | null;
	year?: number | null;
} & Record<string, unknown>;
export type Out_gelato_data_id_number_report_date = {
	day?: number | null;
	month?: number | null;
	year?: number | null;
} & Record<string, unknown>;
export type Out_gelato_data_verified_outputs_date = {
	day?: number | null;
	month?: number | null;
	year?: number | null;
} & Record<string, unknown>;
export type Out_gelato_document_report = {
	address?: D.Out_address | null;
	dob?: D.Out_gelato_data_document_report_date_of_birth | null;
	error?: D.Out_gelato_document_report_error | null;
	expiration_date?: D.Out_gelato_data_document_report_expiration_date | null;
	files?: Array<string | null> | null;
	first_name?: string | null;
	issued_date?: D.Out_gelato_data_document_report_issued_date | null;
	issuing_country?: string | null;
	last_name?: string | null;
	number?: string | null;
	sex?: ('[redacted]' | 'female' | 'male' | 'unknown' | (string & {})) | null;
	status?: 'unverified' | 'verified' | (string & {}) | null;
	type?: ('driving_license' | 'id_card' | 'passport' | (string & {})) | null;
	unparsed_place_of_birth?: string | null;
	unparsed_sex?: string | null;
} & Record<string, unknown>;
export type Out_gelato_document_report_error = {
	code?:
		| (
				| 'document_expired'
				| 'document_type_not_supported'
				| 'document_unverified_other'
				| (string & {})
		  )
		| null;
	reason?: string | null;
} & Record<string, unknown>;
export type Out_gelato_email_report = {
	email?: string | null;
	error?: D.Out_gelato_email_report_error | null;
	status?: 'unverified' | 'verified' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_gelato_email_report_error = {
	code?:
		| ('email_unverified_other' | 'email_verification_declined' | (string & {}))
		| null;
	reason?: string | null;
} & Record<string, unknown>;
export type Out_gelato_id_number_report = {
	dob?: D.Out_gelato_data_id_number_report_date | null;
	error?: D.Out_gelato_id_number_report_error | null;
	first_name?: string | null;
	id_number?: string | null;
	id_number_type?: ('br_cpf' | 'sg_nric' | 'us_ssn' | (string & {})) | null;
	last_name?: string | null;
	status?: 'unverified' | 'verified' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_gelato_id_number_report_error = {
	code?:
		| (
				| 'id_number_insufficient_document_data'
				| 'id_number_mismatch'
				| 'id_number_unverified_other'
				| (string & {})
		  )
		| null;
	reason?: string | null;
} & Record<string, unknown>;
export type Out_gelato_phone_report = {
	error?: D.Out_gelato_phone_report_error | null;
	phone?: string | null;
	status?: 'unverified' | 'verified' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_gelato_phone_report_error = {
	code?:
		| ('phone_unverified_other' | 'phone_verification_declined' | (string & {}))
		| null;
	reason?: string | null;
} & Record<string, unknown>;
export type Out_gelato_provided_details = {
	email?: string | null;
	phone?: string | null;
} & Record<string, unknown>;
export type Out_gelato_related_person = {
	account?: string | null;
	person?: string | null;
} & Record<string, unknown>;
export type Out_gelato_report_document_options = {
	allowed_types?: Array<
		'driving_license' | 'id_card' | 'passport' | (string & {}) | null
	> | null;
	require_id_number?: boolean | null;
	require_live_capture?: boolean | null;
	require_matching_selfie?: boolean | null;
} & Record<string, unknown>;
export type Out_gelato_report_id_number_options = Record<string, unknown>;
export type Out_gelato_selfie_report = {
	document?: string | null;
	error?: D.Out_gelato_selfie_report_error | null;
	selfie?: string | null;
	status?: 'unverified' | 'verified' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_gelato_selfie_report_error = {
	code?:
		| (
				| 'selfie_document_missing_photo'
				| 'selfie_face_mismatch'
				| 'selfie_manipulated'
				| 'selfie_unverified_other'
				| (string & {})
		  )
		| null;
	reason?: string | null;
} & Record<string, unknown>;
export type Out_gelato_session_document_options = {
	allowed_types?: Array<
		'driving_license' | 'id_card' | 'passport' | (string & {}) | null
	> | null;
	require_id_number?: boolean | null;
	require_live_capture?: boolean | null;
	require_matching_selfie?: boolean | null;
} & Record<string, unknown>;
export type Out_gelato_session_email_options = {
	require_verification?: boolean | null;
} & Record<string, unknown>;
export type Out_gelato_session_id_number_options = Record<string, unknown>;
export type Out_gelato_session_last_error = {
	code?:
		| (
				| 'abandoned'
				| 'consent_declined'
				| 'country_not_supported'
				| 'device_not_supported'
				| 'document_expired'
				| 'document_type_not_supported'
				| 'document_unverified_other'
				| 'email_unverified_other'
				| 'email_verification_declined'
				| 'id_number_insufficient_document_data'
				| 'id_number_mismatch'
				| 'id_number_unverified_other'
				| 'phone_unverified_other'
				| 'phone_verification_declined'
				| 'selfie_document_missing_photo'
				| 'selfie_face_mismatch'
				| 'selfie_manipulated'
				| 'selfie_unverified_other'
				| 'under_supported_age'
				| (string & {})
		  )
		| null;
	reason?: string | null;
} & Record<string, unknown>;
export type Out_gelato_session_matching_options = {
	dob?: 'none' | 'similar' | (string & {}) | null;
	name?: 'none' | 'similar' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_gelato_session_phone_options = {
	require_verification?: boolean | null;
} & Record<string, unknown>;
export type Out_gelato_verification_report_options = {
	document?: D.Out_gelato_report_document_options | null;
	id_number?: D.Out_gelato_report_id_number_options | null;
} & Record<string, unknown>;
export type Out_gelato_verification_session_options = {
	document?: D.Out_gelato_session_document_options | null;
	email?: D.Out_gelato_session_email_options | null;
	id_number?: D.Out_gelato_session_id_number_options | null;
	matching?: D.Out_gelato_session_matching_options | null;
	phone?: D.Out_gelato_session_phone_options | null;
} & Record<string, unknown>;
export type Out_gelato_verified_outputs = {
	address?: D.Out_address | null;
	dob?: D.Out_gelato_data_verified_outputs_date | null;
	email?: string | null;
	first_name?: string | null;
	id_number?: string | null;
	id_number_type?: ('br_cpf' | 'sg_nric' | 'us_ssn' | (string & {})) | null;
	last_name?: string | null;
	phone?: string | null;
	sex?: ('[redacted]' | 'female' | 'male' | 'unknown' | (string & {})) | null;
	unparsed_place_of_birth?: string | null;
	unparsed_sex?: string | null;
} & Record<string, unknown>;
export type Out_identity_verification_report = {
	client_reference_id?: string | null;
	created?: number | null;
	document?: D.Out_gelato_document_report | null;
	email?: D.Out_gelato_email_report | null;
	id?: string | null;
	id_number?: D.Out_gelato_id_number_report | null;
	livemode?: boolean | null;
	object?: 'identity.verification_report' | (string & {}) | null;
	options?: D.Out_gelato_verification_report_options | null;
	phone?: D.Out_gelato_phone_report | null;
	selfie?: D.Out_gelato_selfie_report | null;
	type?: 'document' | 'id_number' | 'verification_flow' | (string & {}) | null;
	verification_flow?: string | null;
	verification_session?: string | null;
} & Record<string, unknown>;
export type Out_identity_verification_session = {
	client_reference_id?: string | null;
	client_secret?: string | null;
	created?: number | null;
	id?: string | null;
	last_error?: D.Out_gelato_session_last_error | null;
	last_verification_report?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	object?: 'identity.verification_session' | (string & {}) | null;
	options?: D.Out_gelato_verification_session_options | null;
	provided_details?: D.Out_gelato_provided_details | null;
	redaction?: D.Out_verification_session_redaction | null;
	related_customer?: string | null;
	related_customer_account?: string | null;
	related_person?: D.Out_gelato_related_person | null;
	status?:
		| 'canceled'
		| 'processing'
		| 'requires_input'
		| 'verified'
		| (string & {})
		| null;
	type?: 'document' | 'id_number' | 'verification_flow' | (string & {}) | null;
	url?: string | null;
	verification_flow?: string | null;
	verified_outputs?: D.Out_gelato_verified_outputs | null;
} & Record<string, unknown>;
export type Out_inbound_transfers = {
	billing_details?: D.Out_treasury_shared_resource_billing_details | null;
	type?: 'us_bank_account' | (string & {}) | null;
	us_bank_account?: D.Out_inbound_transfers_payment_method_details_us_bank_account | null;
} & Record<string, unknown>;
export type Out_inbound_transfers_payment_method_details_us_bank_account = {
	account_holder_type?: ('company' | 'individual' | (string & {})) | null;
	account_type?: ('checking' | 'savings' | (string & {})) | null;
	bank_name?: string | null;
	fingerprint?: string | null;
	last4?: string | null;
	mandate?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	network?: 'ach' | (string & {}) | null;
	routing_number?: string | null;
} & Record<string, unknown>;
export type Out_insights_resources_payment_evaluation_address = {
	city?: string | null;
	country?: string | null;
	line1?: string | null;
	line2?: string | null;
	postal_code?: string | null;
	state?: string | null;
} & Record<string, unknown>;
export type Out_insights_resources_payment_evaluation_billing_details = {
	address?: D.Out_insights_resources_payment_evaluation_address | null;
	email?: string | null;
	name?: string | null;
	phone?: string | null;
} & Record<string, unknown>;
export type Out_insights_resources_payment_evaluation_client_device_metadata = {
	radar_session?: string | null;
} & Record<string, unknown>;
export type Out_insights_resources_payment_evaluation_customer_details = {
	customer?: string | null;
	customer_account?: string | null;
	email?: string | null;
	name?: string | null;
	phone?: string | null;
} & Record<string, unknown>;
export type Out_insights_resources_payment_evaluation_dispute_opened = {
	amount?: number | null;
	currency?: string | null;
	reason?:
		| 'account_not_available'
		| 'credit_not_processed'
		| 'customer_initiated'
		| 'duplicate'
		| 'fraudulent'
		| 'general'
		| 'noncompliant'
		| 'product_not_received'
		| 'product_unacceptable'
		| 'subscription_canceled'
		| 'unrecognized'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_insights_resources_payment_evaluation_early_fraud_warning_received =
	{
		fraud_type?:
			| 'made_with_lost_card'
			| 'made_with_stolen_card'
			| 'other'
			| 'unauthorized_use_of_card'
			| (string & {})
			| null;
	} & Record<string, unknown>;
export type Out_insights_resources_payment_evaluation_event = {
	dispute_opened?: D.Out_insights_resources_payment_evaluation_dispute_opened | null;
	early_fraud_warning_received?: D.Out_insights_resources_payment_evaluation_early_fraud_warning_received | null;
	occurred_at?: number | null;
	refunded?: D.Out_insights_resources_payment_evaluation_refunded | null;
	type?:
		| 'dispute_opened'
		| 'early_fraud_warning_received'
		| 'refunded'
		| 'user_intervention_raised'
		| 'user_intervention_resolved'
		| (string & {})
		| null;
	user_intervention_raised?: D.Out_insights_resources_payment_evaluation_user_intervention_raised | null;
	user_intervention_resolved?: D.Out_insights_resources_payment_evaluation_user_intervention_resolved | null;
} & Record<string, unknown>;
export type Out_insights_resources_payment_evaluation_merchant_blocked = {
	reason?:
		| 'authentication_required'
		| 'blocked_for_fraud'
		| 'invalid_payment'
		| 'other'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_insights_resources_payment_evaluation_money_movement_card = {
	customer_presence?: ('off_session' | 'on_session' | (string & {})) | null;
	payment_type?:
		| (
				| 'one_off'
				| 'recurring'
				| 'setup_one_off'
				| 'setup_recurring'
				| (string & {})
		  )
		| null;
} & Record<string, unknown>;
export type Out_insights_resources_payment_evaluation_money_movement_details = {
	card?: D.Out_insights_resources_payment_evaluation_money_movement_card | null;
	money_movement_type?: 'card' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_insights_resources_payment_evaluation_outcome = {
	merchant_blocked?: D.Out_insights_resources_payment_evaluation_merchant_blocked | null;
	payment_intent_id?: string | null;
	rejected?: D.Out_insights_resources_payment_evaluation_rejected | null;
	succeeded?: D.Out_insights_resources_payment_evaluation_succeeded | null;
	type?:
		| 'failed'
		| 'merchant_blocked'
		| 'rejected'
		| 'rerouted'
		| 'succeeded'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_insights_resources_payment_evaluation_payment_details = {
	amount?: number | null;
	currency?: string | null;
	description?: string | null;
	money_movement_details?: D.Out_insights_resources_payment_evaluation_money_movement_details | null;
	payment_method_details?: D.Out_insights_resources_payment_evaluation_payment_method_details | null;
	shipping_details?: D.Out_insights_resources_payment_evaluation_shipping | null;
	statement_descriptor?: string | null;
} & Record<string, unknown>;
export type Out_insights_resources_payment_evaluation_payment_method_details = {
	billing_details?: D.Out_insights_resources_payment_evaluation_billing_details | null;
	payment_method?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
export type Out_insights_resources_payment_evaluation_refunded = {
	amount?: number | null;
	currency?: string | null;
	reason?:
		| 'duplicate'
		| 'fraudulent'
		| 'other'
		| 'requested_by_customer'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_insights_resources_payment_evaluation_rejected = {
	card?: D.Out_insights_resources_payment_evaluation_rejected_card | null;
} & Record<string, unknown>;
export type Out_insights_resources_payment_evaluation_rejected_card = {
	address_line1_check?:
		| 'fail'
		| 'pass'
		| 'unavailable'
		| 'unchecked'
		| (string & {})
		| null;
	address_postal_code_check?:
		| 'fail'
		| 'pass'
		| 'unavailable'
		| 'unchecked'
		| (string & {})
		| null;
	cvc_check?:
		| 'fail'
		| 'pass'
		| 'unavailable'
		| 'unchecked'
		| (string & {})
		| null;
	reason?:
		| 'authentication_failed'
		| 'do_not_honor'
		| 'expired'
		| 'incorrect_cvc'
		| 'incorrect_number'
		| 'incorrect_postal_code'
		| 'insufficient_funds'
		| 'invalid_account'
		| 'lost_card'
		| 'other'
		| 'processing_error'
		| 'reported_stolen'
		| 'try_again_later'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_insights_resources_payment_evaluation_shipping = {
	address?: D.Out_insights_resources_payment_evaluation_address | null;
	name?: string | null;
	phone?: string | null;
} & Record<string, unknown>;
export type Out_insights_resources_payment_evaluation_signal_v2 = {
	evaluated_at?: number | null;
	risk_level?:
		| 'elevated'
		| 'highest'
		| 'low'
		| 'normal'
		| 'not_assessed'
		| 'unknown'
		| (string & {})
		| null;
	score?: number | null;
} & Record<string, unknown>;
export type Out_insights_resources_payment_evaluation_signals = {
	early_fraud_warning?: D.Out_insights_resources_payment_evaluation_signal_v2 | null;
	fraudulent_dispute?: D.Out_insights_resources_payment_evaluation_signal_v2 | null;
	fraudulent_payment?: D.Out_insights_resources_payment_evaluation_signal_v2 | null;
} & Record<string, unknown>;
export type Out_insights_resources_payment_evaluation_succeeded = {
	card?: D.Out_insights_resources_payment_evaluation_succeeded_card | null;
} & Record<string, unknown>;
export type Out_insights_resources_payment_evaluation_succeeded_card = {
	address_line1_check?:
		| 'fail'
		| 'pass'
		| 'unavailable'
		| 'unchecked'
		| (string & {})
		| null;
	address_postal_code_check?:
		| 'fail'
		| 'pass'
		| 'unavailable'
		| 'unchecked'
		| (string & {})
		| null;
	cvc_check?:
		| 'fail'
		| 'pass'
		| 'unavailable'
		| 'unchecked'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_insights_resources_payment_evaluation_user_intervention_raised =
	{
		custom?: D.Out_insights_resources_payment_evaluation_user_intervention_raised_custom | null;
		key?: string | null;
		type?: '3ds' | 'captcha' | 'custom' | (string & {}) | null;
	} & Record<string, unknown>;
export type Out_insights_resources_payment_evaluation_user_intervention_raised_custom =
	{
		type?: string | null;
	} & Record<string, unknown>;
export type Out_insights_resources_payment_evaluation_user_intervention_resolved =
	{
		key?: string | null;
		outcome?: ('abandoned' | 'failed' | 'passed' | (string & {})) | null;
	} & Record<string, unknown>;
export type Out_internal_card = {
	brand?: string | null;
	country?: string | null;
	exp_month?: number | null;
	exp_year?: number | null;
	last4?: string | null;
} & Record<string, unknown>;
export type Out_invoice = {
	account_country?: string | null;
	account_name?: string | null;
	account_tax_ids?: Array<
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	amount_due?: number | null;
	amount_overpaid?: number | null;
	amount_paid?: number | null;
	amount_paid_off_stripe?: number | null;
	amount_remaining?: number | null;
	amount_shipping?: number | null;
	application?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	attempt_count?: number | null;
	attempted?: boolean | null;
	auto_advance?: boolean | null;
	automatic_tax?: D.Out_automatic_tax | null;
	automatically_finalizes_at?: number | null;
	billing_reason?:
		| (
				| 'automatic_pending_invoice_item_invoice'
				| 'manual'
				| 'quote_accept'
				| 'subscription'
				| 'subscription_create'
				| 'subscription_cycle'
				| 'subscription_threshold'
				| 'subscription_update'
				| 'upcoming'
				| (string & {})
		  )
		| null;
	collection_method?:
		| 'charge_automatically'
		| 'send_invoice'
		| (string & {})
		| null;
	confirmation_secret?: D.Out_invoices_resource_confirmation_secret | null;
	created?: number | null;
	currency?: string | null;
	custom_fields?: Array<D.Out_invoice_setting_custom_field | null> | null;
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
	customer_address?: D.Out_address | null;
	customer_email?: string | null;
	customer_name?: string | null;
	customer_phone?: string | null;
	customer_shipping?: D.Out_shipping | null;
	customer_tax_exempt?: ('exempt' | 'none' | 'reverse' | (string & {})) | null;
	customer_tax_ids?: Array<D.Out_invoices_resource_invoice_tax_id | null> | null;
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
	due_date?: number | null;
	effective_at?: number | null;
	ending_balance?: number | null;
	footer?: string | null;
	from_invoice?: D.Out_invoices_resource_from_invoice | null;
	hosted_invoice_url?: string | null;
	id?: string | null;
	invoice_pdf?: string | null;
	issuer?: D.Out_connect_account_reference | null;
	last_finalization_error?: D.Out_api_errors | null;
	latest_revision?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	lines?:
		| ({
				data?: Array<D.Out_line_item | null> | null;
				has_more?: boolean | null;
				object?: 'list' | (string & {}) | null;
				url?: string | null;
		  } & Record<string, unknown>)
		| null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	next_payment_attempt?: number | null;
	number?: string | null;
	object?: 'invoice' | (string & {}) | null;
	on_behalf_of?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	parent?: D.Out_billing_bill_resource_invoicing_parents_invoice_parent | null;
	payment_settings?: D.Out_invoices_payment_settings | null;
	payments?:
		| ({
				data?: Array<D.Out_invoice_payment | null> | null;
				has_more?: boolean | null;
				object?: 'list' | (string & {}) | null;
				url?: string | null;
		  } & Record<string, unknown>)
		| null;
	period_end?: number | null;
	period_start?: number | null;
	post_payment_credit_notes_amount?: number | null;
	pre_payment_credit_notes_amount?: number | null;
	receipt_number?: string | null;
	rendering?: D.Out_invoices_resource_invoice_rendering | null;
	shipping_cost?: D.Out_invoices_resource_shipping_cost | null;
	shipping_details?: D.Out_shipping | null;
	starting_balance?: number | null;
	statement_descriptor?: string | null;
	status?:
		| ('draft' | 'open' | 'paid' | 'uncollectible' | 'void' | (string & {}))
		| null;
	status_details?: D.Out_invoices_resource_status_details | null;
	status_transitions?: D.Out_invoices_resource_status_transitions | null;
	subscription?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	subtotal?: number | null;
	subtotal_excluding_tax?: number | null;
	test_clock?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	threshold_reason?: D.Out_invoice_threshold_reason | null;
	total?: number | null;
	total_discount_amounts?: Array<D.Out_discounts_resource_discount_amount | null> | null;
	total_excluding_tax?: number | null;
	total_pretax_credit_amounts?: Array<D.Out_invoices_resource_pretax_credit_amount | null> | null;
	total_taxes?: Array<D.Out_billing_bill_resource_invoicing_taxes_tax | null> | null;
	webhooks_delivered_at?: number | null;
} & Record<string, unknown>;
export type Out_invoice_installments_card = {
	enabled?: boolean | null;
} & Record<string, unknown>;
export type Out_invoice_item_proration_credited_items = {
	invoice_item?: string | null;
	invoice_line_item_details?: D.Out_credited_items_invoice_line_items | null;
	type?: 'invoice_item' | 'invoice_line_items' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_invoice_item_threshold_reason = {
	line_item_ids?: Array<string | null> | null;
	usage_gte?: number | null;
} & Record<string, unknown>;
export type Out_invoice_line_item_period = {
	end?: number | null;
	start?: number | null;
} & Record<string, unknown>;
export type Out_invoice_mandate_options_card = {
	amount?: number | null;
	amount_type?: ('fixed' | 'maximum' | (string & {})) | null;
	description?: string | null;
} & Record<string, unknown>;
export type Out_invoice_mandate_options_payto = {
	amount?: number | null;
	amount_type?: ('fixed' | 'maximum' | (string & {})) | null;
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
export type Out_invoice_payment = {
	amount_paid?: number | null;
	amount_requested?: number | null;
	created?: number | null;
	currency?: string | null;
	id?: string | null;
	invoice?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	is_default?: boolean | null;
	livemode?: boolean | null;
	object?: 'invoice_payment' | (string & {}) | null;
	payment?: D.Out_invoices_payments_invoice_payment_associated_payment | null;
	status?: string | null;
	status_transitions?: D.Out_invoices_payments_invoice_payment_status_transitions | null;
} & Record<string, unknown>;
export type Out_invoice_payment_method_options_acss_debit = {
	mandate_options?: D.Out_invoice_payment_method_options_acss_debit_mandate_options | null;
	verification_method?:
		| 'automatic'
		| 'instant'
		| 'microdeposits'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_invoice_payment_method_options_acss_debit_mandate_options = {
	transaction_type?: ('business' | 'personal' | (string & {})) | null;
} & Record<string, unknown>;
export type Out_invoice_payment_method_options_bancontact = {
	preferred_language?: 'de' | 'en' | 'fr' | 'nl' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_invoice_payment_method_options_billie = {
	company_details?: D.Out_invoice_payment_method_options_billie_company_details | null;
	reference?: string | null;
} & Record<string, unknown>;
export type Out_invoice_payment_method_options_billie_company_details = {
	registered_address?: D.Out_invoice_payment_method_options_billie_company_details_registered_address | null;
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
export type Out_invoice_payment_method_options_billie_company_details_registered_address =
	{
		city?: string | null;
		country?: string | null;
		line1?: string | null;
		line2?: string | null;
		postal_code?: string | null;
		state?: string | null;
	} & Record<string, unknown>;
export type Out_invoice_payment_method_options_blik = Record<string, unknown>;
export type Out_invoice_payment_method_options_card = {
	installments?: D.Out_invoice_installments_card | null;
	request_three_d_secure?:
		| ('any' | 'automatic' | 'challenge' | (string & {}))
		| null;
} & Record<string, unknown>;
export type Out_invoice_payment_method_options_customer_balance = {
	bank_transfer?: D.Out_invoice_payment_method_options_customer_balance_bank_transfer | null;
	funding_type?: ('bank_transfer' | (string & {})) | null;
} & Record<string, unknown>;
export type Out_invoice_payment_method_options_customer_balance_bank_transfer =
	{
		eu_bank_transfer?: D.Out_invoice_payment_method_options_customer_balance_bank_transfer_eu_bank_transfer | null;
		type?: string | null;
	} & Record<string, unknown>;
export type Out_invoice_payment_method_options_customer_balance_bank_transfer_eu_bank_transfer =
	{
		country?: 'BE' | 'DE' | 'ES' | 'FR' | 'IE' | 'NL' | (string & {}) | null;
	} & Record<string, unknown>;
export type Out_invoice_payment_method_options_konbini = Record<
	string,
	unknown
>;
export type Out_invoice_payment_method_options_mandate_options_upi = {
	amount?: number | null;
	amount_type?: ('fixed' | 'maximum' | (string & {})) | null;
	description?: string | null;
	end_date?: number | null;
} & Record<string, unknown>;
export type Out_invoice_payment_method_options_payto = {
	mandate_options?: D.Out_invoice_mandate_options_payto | null;
} & Record<string, unknown>;
export type Out_invoice_payment_method_options_pix = {
	amount_includes_iof?: ('always' | 'never' | (string & {})) | null;
	expires_after_seconds?: number | null;
} & Record<string, unknown>;
export type Out_invoice_payment_method_options_sepa_debit = Record<
	string,
	unknown
>;
export type Out_invoice_payment_method_options_upi = {
	mandate_options?: D.Out_invoice_payment_method_options_mandate_options_upi | null;
} & Record<string, unknown>;
export type Out_invoice_payment_method_options_us_bank_account = {
	financial_connections?: D.Out_invoice_payment_method_options_us_bank_account_linked_account_options | null;
	verification_method?:
		| 'automatic'
		| 'instant'
		| 'microdeposits'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_invoice_payment_method_options_us_bank_account_linked_account_options =
	{
		filters?: D.Out_invoice_payment_method_options_us_bank_account_linked_account_options_filters | null;
		permissions?: Array<
			| 'balances'
			| 'ownership'
			| 'payment_method'
			| 'transactions'
			| (string & {})
			| null
		> | null;
		prefetch?: Array<
			'balances' | 'ownership' | 'transactions' | (string & {}) | null
		> | null;
	} & Record<string, unknown>;
export type Out_invoice_payment_method_options_us_bank_account_linked_account_options_filters =
	{
		account_subcategories?: Array<
			'checking' | 'savings' | (string & {}) | null
		> | null;
	} & Record<string, unknown>;
export type Out_invoice_rendering_pdf = {
	page_size?: ('a4' | 'auto' | 'letter' | (string & {})) | null;
} & Record<string, unknown>;
export type Out_invoice_rendering_template = {
	created?: number | null;
	id?: string | null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	nickname?: string | null;
	object?: 'invoice_rendering_template' | (string & {}) | null;
	status?: 'active' | 'archived' | (string & {}) | null;
	version?: number | null;
} & Record<string, unknown>;
export type Out_invoice_setting_checkout_rendering_options = {
	amount_tax_display?: string | null;
	template?: string | null;
} & Record<string, unknown>;
export type Out_invoice_setting_custom_field = {
	name?: string | null;
	value?: string | null;
} & Record<string, unknown>;
export type Out_invoice_setting_customer_rendering_options = {
	amount_tax_display?: string | null;
	template?: string | null;
} & Record<string, unknown>;
export type Out_invoice_setting_customer_setting = {
	custom_fields?: Array<D.Out_invoice_setting_custom_field | null> | null;
	default_payment_method?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	footer?: string | null;
	rendering_options?: D.Out_invoice_setting_customer_rendering_options | null;
} & Record<string, unknown>;
export type Out_invoice_setting_quote_setting = {
	custom_fields?: Array<D.Out_invoice_setting_custom_field | null> | null;
	days_until_due?: number | null;
	description?: string | null;
	footer?: string | null;
	issuer?: D.Out_connect_account_reference | null;
} & Record<string, unknown>;
export type Out_invoice_setting_subscription_schedule_phase_setting = {
	account_tax_ids?: Array<
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	custom_fields?: Array<D.Out_invoice_setting_custom_field | null> | null;
	days_until_due?: number | null;
	description?: string | null;
	footer?: string | null;
	issuer?: D.Out_connect_account_reference | null;
} & Record<string, unknown>;
export type Out_invoice_setting_subscription_schedule_setting = {
	account_tax_ids?: Array<
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	custom_fields?: Array<D.Out_invoice_setting_custom_field | null> | null;
	days_until_due?: number | null;
	description?: string | null;
	footer?: string | null;
	issuer?: D.Out_connect_account_reference | null;
} & Record<string, unknown>;
export type Out_invoice_threshold_reason = {
	amount_gte?: number | null;
	item_reasons?: Array<D.Out_invoice_item_threshold_reason | null> | null;
} & Record<string, unknown>;
export type Out_invoiceitem = {
	amount?: number | null;
	currency?: string | null;
	customer?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	customer_account?: string | null;
	date?: number | null;
	description?: string | null;
	discountable?: boolean | null;
	discounts?: Array<
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	frozen_fields?: Array<
		'discounts' | 'pricing' | 'quantity' | (string & {}) | null
	> | null;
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
	invoicing_rules?: Array<D.Out_invoicing_rule | null> | null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	net_amount?: number | null;
	object?: 'invoiceitem' | (string & {}) | null;
	parent?: D.Out_billing_bill_resource_invoice_item_parents_invoice_item_parent | null;
	period?: D.Out_invoice_line_item_period | null;
	pricing?: D.Out_billing_bill_resource_invoicing_pricing_pricing | null;
	proration?: boolean | null;
	proration_details?: D.Out_proration_details | null;
	quantity?: number | null;
	quantity_decimal?: string | null;
	tax_rates?: Array<D.Out_tax_rate | null> | null;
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
export type Out_invoices_payment_method_options = {
	acss_debit?: D.Out_invoice_payment_method_options_acss_debit | null;
	bancontact?: D.Out_invoice_payment_method_options_bancontact | null;
	billie?: D.Out_invoice_payment_method_options_billie | null;
	blik?: D.Out_invoice_payment_method_options_blik | null;
	card?: D.Out_invoice_payment_method_options_card | null;
	customer_balance?: D.Out_invoice_payment_method_options_customer_balance | null;
	konbini?: D.Out_invoice_payment_method_options_konbini | null;
	payto?: D.Out_invoice_payment_method_options_payto | null;
	pix?: D.Out_invoice_payment_method_options_pix | null;
	sepa_debit?: D.Out_invoice_payment_method_options_sepa_debit | null;
	upi?: D.Out_invoice_payment_method_options_upi | null;
	us_bank_account?: D.Out_invoice_payment_method_options_us_bank_account | null;
} & Record<string, unknown>;
export type Out_invoices_payment_settings = {
	default_mandate?: string | null;
	payment_method_options?: D.Out_invoices_payment_method_options | null;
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
} & Record<string, unknown>;
export type Out_invoices_payments_invoice_payment_associated_payment = {
	charge?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	payment_intent?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	payment_record?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	type?: 'charge' | 'payment_intent' | 'payment_record' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_invoices_payments_invoice_payment_status_transitions = {
	canceled_at?: number | null;
	paid_at?: number | null;
} & Record<string, unknown>;
export type Out_invoices_resource_confirmation_secret = {
	client_secret?: string | null;
	type?: string | null;
} & Record<string, unknown>;
export type Out_invoices_resource_from_invoice = {
	action?: string | null;
	invoice?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
export type Out_invoices_resource_invoice_rendering = {
	amount_tax_display?: string | null;
	pdf?: D.Out_invoice_rendering_pdf | null;
	template?: string | null;
	template_version?: number | null;
} & Record<string, unknown>;
export type Out_invoices_resource_invoice_tax_id = {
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
export type Out_invoices_resource_pretax_credit_amount = {
	amount?: number | null;
	credit_balance_transaction?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	discount?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	type?: 'credit_balance_transaction' | 'discount' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_invoices_resource_shipping_cost = {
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
export type Out_invoices_resource_status_details = {
	uncollectible?: D.Out_invoices_resource_uncollectible_status_details | null;
} & Record<string, unknown>;
export type Out_invoices_resource_status_transitions = {
	finalized_at?: number | null;
	marked_uncollectible_at?: number | null;
	paid_at?: number | null;
	voided_at?: number | null;
} & Record<string, unknown>;
export type Out_invoices_resource_uncollectible_status_details = {
	reason?:
		| (
				| 'max_payment_attempts'
				| 'payment_not_received'
				| 'subscription_canceled'
				| 'subscription_paused'
				| 'user_forgiven'
				| (string & {})
		  )
		| null;
} & Record<string, unknown>;
export type Out_invoicing_rule = {
	type?: 'defer_until_credited_items_resolved' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_issuing_authorization = {
	amount?: number | null;
	amount_details?: D.Out_issuing_authorization_amount_details | null;
	approved?: boolean | null;
	authorization_method?:
		| 'chip'
		| 'contactless'
		| 'keyed_in'
		| 'online'
		| 'swipe'
		| (string & {})
		| null;
	balance_transactions?: Array<D.Out_balance_transaction | null> | null;
	card?: D.Out_issuing_card | null;
	card_presence?: ('not_present' | 'present' | (string & {})) | null;
	cardholder?:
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
	fleet?: D.Out_issuing_authorization_fleet_data | null;
	fraud_challenges?: Array<D.Out_issuing_authorization_fraud_challenge | null> | null;
	fuel?: D.Out_issuing_authorization_fuel_data | null;
	id?: string | null;
	livemode?: boolean | null;
	merchant_amount?: number | null;
	merchant_currency?: string | null;
	merchant_data?: D.Out_issuing_authorization_merchant_data | null;
	metadata?: Record<string, string> | null;
	network_data?: D.Out_issuing_authorization_network_data | null;
	object?: 'issuing.authorization' | (string & {}) | null;
	pending_request?: D.Out_issuing_authorization_pending_request | null;
	request_history?: Array<D.Out_issuing_authorization_request | null> | null;
	status?: 'closed' | 'expired' | 'pending' | 'reversed' | (string & {}) | null;
	token?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	transactions?: Array<D.Out_issuing_transaction | null> | null;
	treasury?: D.Out_issuing_authorization_treasury | null;
	verification_data?: D.Out_issuing_authorization_verification_data | null;
	verified_by_fraud_challenge?: boolean | null;
	wallet?: string | null;
} & Record<string, unknown>;
export type Out_issuing_card = {
	brand?: string | null;
	cancellation_reason?:
		| (
				| 'design_rejected'
				| 'fulfillment_error'
				| 'lost'
				| 'stolen'
				| (string & {})
		  )
		| null;
	cardholder?: D.Out_issuing_cardholder | null;
	created?: number | null;
	currency?: string | null;
	cvc?: string | null;
	exp_month?: number | null;
	exp_year?: number | null;
	financial_account?: string | null;
	id?: string | null;
	last4?: string | null;
	latest_fraud_warning?: D.Out_issuing_card_fraud_warning | null;
	lifecycle_controls?: D.Out_issuing_card_lifecycle_controls | null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	number?: string | null;
	object?: 'issuing.card' | (string & {}) | null;
	personalization_design?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	replaced_by?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	replacement_for?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	replacement_reason?:
		| (
				| 'damaged'
				| 'expired'
				| 'fulfillment_error'
				| 'lost'
				| 'stolen'
				| (string & {})
		  )
		| null;
	second_line?: string | null;
	shipping?: D.Out_issuing_card_shipping | null;
	spending_controls?: D.Out_issuing_card_authorization_controls | null;
	status?: 'active' | 'canceled' | 'inactive' | (string & {}) | null;
	type?: 'physical' | 'virtual' | (string & {}) | null;
	wallets?: D.Out_issuing_card_wallets | null;
} & Record<string, unknown>;
export type Out_issuing_cardholder = {
	billing?: D.Out_issuing_cardholder_address | null;
	company?: D.Out_issuing_cardholder_company | null;
	created?: number | null;
	email?: string | null;
	id?: string | null;
	individual?: D.Out_issuing_cardholder_individual | null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	name?: string | null;
	object?: 'issuing.cardholder' | (string & {}) | null;
	phone_number?: string | null;
	preferred_locales?: Array<
		'de' | 'en' | 'es' | 'fr' | 'it' | (string & {}) | null
	> | null;
	requirements?: D.Out_issuing_cardholder_requirements | null;
	spending_controls?: D.Out_issuing_cardholder_authorization_controls | null;
	status?: 'active' | 'blocked' | 'inactive' | (string & {}) | null;
	type?: 'company' | 'individual' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_issuing_dispute = {
	amount?: number | null;
	balance_transactions?: Array<D.Out_balance_transaction | null> | null;
	created?: number | null;
	currency?: string | null;
	evidence?: D.Out_issuing_dispute_evidence | null;
	id?: string | null;
	livemode?: boolean | null;
	loss_reason?:
		| 'cardholder_authentication_issuer_liability'
		| 'eci5_token_transaction_with_tavv'
		| 'excess_disputes_in_timeframe'
		| 'has_not_met_the_minimum_dispute_amount_requirements'
		| 'invalid_duplicate_dispute'
		| 'invalid_incorrect_amount_dispute'
		| 'invalid_no_authorization'
		| 'invalid_use_of_disputes'
		| 'merchandise_delivered_or_shipped'
		| 'merchandise_or_service_as_described'
		| 'not_cancelled'
		| 'other'
		| 'refund_issued'
		| 'submitted_beyond_allowable_time_limit'
		| 'transaction_3ds_required'
		| 'transaction_approved_after_prior_fraud_dispute'
		| 'transaction_authorized'
		| 'transaction_electronically_read'
		| 'transaction_qualifies_for_visa_easy_payment_service'
		| 'transaction_unattended'
		| (string & {})
		| null;
	metadata?: Record<string, string> | null;
	object?: 'issuing.dispute' | (string & {}) | null;
	status?:
		| 'expired'
		| 'lost'
		| 'submitted'
		| 'unsubmitted'
		| 'won'
		| (string & {})
		| null;
	transaction?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	treasury?: D.Out_issuing_dispute_treasury | null;
} & Record<string, unknown>;
export type Out_issuing_personalization_design = {
	card_logo?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	carrier_text?: D.Out_issuing_personalization_design_carrier_text | null;
	created?: number | null;
	id?: string | null;
	livemode?: boolean | null;
	lookup_key?: string | null;
	metadata?: Record<string, string> | null;
	name?: string | null;
	object?: 'issuing.personalization_design' | (string & {}) | null;
	physical_bundle?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	preferences?: D.Out_issuing_personalization_design_preferences | null;
	rejection_reasons?: D.Out_issuing_personalization_design_rejection_reasons | null;
	status?: 'active' | 'inactive' | 'rejected' | 'review' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_issuing_physical_bundle = {
	features?: D.Out_issuing_physical_bundle_features | null;
	id?: string | null;
	livemode?: boolean | null;
	name?: string | null;
	object?: 'issuing.physical_bundle' | (string & {}) | null;
	status?: 'active' | 'inactive' | 'review' | (string & {}) | null;
	type?: 'custom' | 'standard' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_issuing_token = {
	card?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	created?: number | null;
	device_fingerprint?: string | null;
	id?: string | null;
	last4?: string | null;
	livemode?: boolean | null;
	network?: 'mastercard' | 'visa' | (string & {}) | null;
	network_data?: D.Out_issuing_network_token_network_data | null;
	network_updated_at?: number | null;
	object?: 'issuing.token' | (string & {}) | null;
	status?:
		| 'active'
		| 'deleted'
		| 'requested'
		| 'suspended'
		| (string & {})
		| null;
	wallet_provider?:
		| 'apple_pay'
		| 'google_pay'
		| 'samsung_pay'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_issuing_transaction = {
	amount?: number | null;
	amount_details?: D.Out_issuing_transaction_amount_details | null;
	authorization?:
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
	card?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	cardholder?:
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
	dispute?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	id?: string | null;
	livemode?: boolean | null;
	merchant_amount?: number | null;
	merchant_currency?: string | null;
	merchant_data?: D.Out_issuing_authorization_merchant_data | null;
	metadata?: Record<string, string> | null;
	network_data?: D.Out_issuing_transaction_network_data | null;
	object?: 'issuing.transaction' | (string & {}) | null;
	purchase_details?: D.Out_issuing_transaction_purchase_details | null;
	token?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	treasury?: D.Out_issuing_transaction_treasury | null;
	type?: 'capture' | 'refund' | (string & {}) | null;
	wallet?: ('apple_pay' | 'google_pay' | 'samsung_pay' | (string & {})) | null;
} & Record<string, unknown>;
export type Out_issuing_authorization_amount_details = {
	atm_fee?: number | null;
	cashback_amount?: number | null;
} & Record<string, unknown>;
export type Out_issuing_authorization_authentication_exemption = {
	claimed_by?: 'acquirer' | 'issuer' | (string & {}) | null;
	type?:
		| 'low_value_transaction'
		| 'transaction_risk_analysis'
		| 'unknown'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_issuing_authorization_fleet_cardholder_prompt_data = {
	alphanumeric_id?: string | null;
	driver_id?: string | null;
	odometer?: number | null;
	unspecified_id?: string | null;
	user_id?: string | null;
	vehicle_number?: string | null;
} & Record<string, unknown>;
export type Out_issuing_authorization_fleet_data = {
	cardholder_prompt_data?: D.Out_issuing_authorization_fleet_cardholder_prompt_data | null;
	purchase_type?:
		| (
				| 'fuel_and_non_fuel_purchase'
				| 'fuel_purchase'
				| 'non_fuel_purchase'
				| (string & {})
		  )
		| null;
	reported_breakdown?: D.Out_issuing_authorization_fleet_reported_breakdown | null;
	service_type?:
		| ('full_service' | 'non_fuel_transaction' | 'self_service' | (string & {}))
		| null;
} & Record<string, unknown>;
export type Out_issuing_authorization_fleet_fuel_price_data = {
	gross_amount_decimal?: string | null;
} & Record<string, unknown>;
export type Out_issuing_authorization_fleet_non_fuel_price_data = {
	gross_amount_decimal?: string | null;
} & Record<string, unknown>;
export type Out_issuing_authorization_fleet_reported_breakdown = {
	fuel?: D.Out_issuing_authorization_fleet_fuel_price_data | null;
	non_fuel?: D.Out_issuing_authorization_fleet_non_fuel_price_data | null;
	tax?: D.Out_issuing_authorization_fleet_tax_data | null;
} & Record<string, unknown>;
export type Out_issuing_authorization_fleet_tax_data = {
	local_amount_decimal?: string | null;
	national_amount_decimal?: string | null;
} & Record<string, unknown>;
export type Out_issuing_authorization_fraud_challenge = {
	channel?: 'sms' | (string & {}) | null;
	status?:
		| 'expired'
		| 'pending'
		| 'rejected'
		| 'undeliverable'
		| 'verified'
		| (string & {})
		| null;
	undeliverable_reason?:
		| ('no_phone_number' | 'unsupported_phone_number' | (string & {}))
		| null;
} & Record<string, unknown>;
export type Out_issuing_authorization_fuel_data = {
	industry_product_code?: string | null;
	quantity_decimal?: string | null;
	type?:
		| (
				| 'diesel'
				| 'other'
				| 'unleaded_plus'
				| 'unleaded_regular'
				| 'unleaded_super'
				| (string & {})
		  )
		| null;
	unit?:
		| (
				| 'charging_minute'
				| 'imperial_gallon'
				| 'kilogram'
				| 'kilowatt_hour'
				| 'liter'
				| 'other'
				| 'pound'
				| 'us_gallon'
				| (string & {})
		  )
		| null;
	unit_cost_decimal?: string | null;
} & Record<string, unknown>;
export type Out_issuing_authorization_merchant_data = {
	category?: string | null;
	category_code?: string | null;
	city?: string | null;
	country?: string | null;
	name?: string | null;
	network_id?: string | null;
	postal_code?: string | null;
	state?: string | null;
	tax_id?: string | null;
	terminal_id?: string | null;
	url?: string | null;
} & Record<string, unknown>;
export type Out_issuing_authorization_network_data = {
	acquiring_institution_id?: string | null;
	system_trace_audit_number?: string | null;
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_issuing_authorization_pending_request = {
	amount?: number | null;
	amount_details?: D.Out_issuing_authorization_amount_details | null;
	currency?: string | null;
	is_amount_controllable?: boolean | null;
	merchant_amount?: number | null;
	merchant_currency?: string | null;
	network_risk_score?: number | null;
} & Record<string, unknown>;
export type Out_issuing_authorization_request = {
	amount?: number | null;
	amount_details?: D.Out_issuing_authorization_amount_details | null;
	approved?: boolean | null;
	authorization_code?: string | null;
	created?: number | null;
	currency?: string | null;
	merchant_amount?: number | null;
	merchant_currency?: string | null;
	network_risk_score?: number | null;
	reason?:
		| 'account_disabled'
		| 'card_active'
		| 'card_canceled'
		| 'card_expired'
		| 'card_inactive'
		| 'cardholder_blocked'
		| 'cardholder_inactive'
		| 'cardholder_verification_required'
		| 'insecure_authorization_method'
		| 'insufficient_funds'
		| 'network_fallback'
		| 'not_allowed'
		| 'pin_blocked'
		| 'spending_controls'
		| 'stripe_internal_error'
		| 'suspected_fraud'
		| 'verification_failed'
		| 'webhook_approved'
		| 'webhook_declined'
		| 'webhook_error'
		| 'webhook_timeout'
		| (string & {})
		| null;
	reason_message?: string | null;
	requested_at?: number | null;
} & Record<string, unknown>;
export type Out_issuing_authorization_three_d_secure = {
	result?:
		| 'attempt_acknowledged'
		| 'authenticated'
		| 'failed'
		| 'required'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_issuing_authorization_treasury = {
	received_credits?: Array<string | null> | null;
	received_debits?: Array<string | null> | null;
	transaction?: string | null;
} & Record<string, unknown>;
export type Out_issuing_authorization_verification_data = {
	address_line1_check?:
		| 'match'
		| 'mismatch'
		| 'not_provided'
		| (string & {})
		| null;
	address_postal_code_check?:
		| 'match'
		| 'mismatch'
		| 'not_provided'
		| (string & {})
		| null;
	authentication_exemption?: D.Out_issuing_authorization_authentication_exemption | null;
	cvc_check?: 'match' | 'mismatch' | 'not_provided' | (string & {}) | null;
	expiry_check?: 'match' | 'mismatch' | 'not_provided' | (string & {}) | null;
	postal_code?: string | null;
	three_d_secure?: D.Out_issuing_authorization_three_d_secure | null;
} & Record<string, unknown>;
export type Out_issuing_card_apple_pay = {
	eligible?: boolean | null;
	ineligible_reason?:
		| (
				| 'missing_agreement'
				| 'missing_cardholder_contact'
				| 'unsupported_region'
				| (string & {})
		  )
		| null;
} & Record<string, unknown>;
export type Out_issuing_card_authorization_controls = {
	allowed_card_presences?: Array<
		'not_present' | 'present' | (string & {}) | null
	> | null;
	allowed_categories?: Array<
		| 'ac_refrigeration_repair'
		| 'accounting_bookkeeping_services'
		| 'advertising_services'
		| 'agricultural_cooperative'
		| 'airlines_air_carriers'
		| 'airports_flying_fields'
		| 'ambulance_services'
		| 'amusement_parks_carnivals'
		| 'antique_reproductions'
		| 'antique_shops'
		| 'aquariums'
		| 'architectural_surveying_services'
		| 'art_dealers_and_galleries'
		| 'artists_supply_and_craft_shops'
		| 'auto_and_home_supply_stores'
		| 'auto_body_repair_shops'
		| 'auto_paint_shops'
		| 'auto_service_shops'
		| 'automated_cash_disburse'
		| 'automated_fuel_dispensers'
		| 'automobile_associations'
		| 'automotive_parts_and_accessories_stores'
		| 'automotive_tire_stores'
		| 'bail_and_bond_payments'
		| 'bakeries'
		| 'bands_orchestras'
		| 'barber_and_beauty_shops'
		| 'betting_casino_gambling'
		| 'bicycle_shops'
		| 'billiard_pool_establishments'
		| 'boat_dealers'
		| 'boat_rentals_and_leases'
		| 'book_stores'
		| 'books_periodicals_and_newspapers'
		| 'bowling_alleys'
		| 'bus_lines'
		| 'business_secretarial_schools'
		| 'buying_shopping_services'
		| 'cable_satellite_and_other_pay_television_and_radio'
		| 'camera_and_photographic_supply_stores'
		| 'candy_nut_and_confectionery_stores'
		| 'car_and_truck_dealers_new_used'
		| 'car_and_truck_dealers_used_only'
		| 'car_rental_agencies'
		| 'car_washes'
		| 'carpentry_services'
		| 'carpet_upholstery_cleaning'
		| 'caterers'
		| 'charitable_and_social_service_organizations_fundraising'
		| 'chemicals_and_allied_products'
		| 'child_care_services'
		| 'childrens_and_infants_wear_stores'
		| 'chiropodists_podiatrists'
		| 'chiropractors'
		| 'cigar_stores_and_stands'
		| 'civic_social_fraternal_associations'
		| 'cleaning_and_maintenance'
		| 'clothing_rental'
		| 'colleges_universities'
		| 'commercial_equipment'
		| 'commercial_footwear'
		| 'commercial_photography_art_and_graphics'
		| 'commuter_transport_and_ferries'
		| 'computer_network_services'
		| 'computer_programming'
		| 'computer_repair'
		| 'computer_software_stores'
		| 'computers_peripherals_and_software'
		| 'concrete_work_services'
		| 'construction_materials'
		| 'consulting_public_relations'
		| 'correspondence_schools'
		| 'cosmetic_stores'
		| 'counseling_services'
		| 'country_clubs'
		| 'courier_services'
		| 'court_costs'
		| 'credit_reporting_agencies'
		| 'cruise_lines'
		| 'dairy_products_stores'
		| 'dance_hall_studios_schools'
		| 'dating_escort_services'
		| 'dentists_orthodontists'
		| 'department_stores'
		| 'detective_agencies'
		| 'digital_goods_applications'
		| 'digital_goods_games'
		| 'digital_goods_large_volume'
		| 'digital_goods_media'
		| 'direct_marketing_catalog_merchant'
		| 'direct_marketing_combination_catalog_and_retail_merchant'
		| 'direct_marketing_inbound_telemarketing'
		| 'direct_marketing_insurance_services'
		| 'direct_marketing_other'
		| 'direct_marketing_outbound_telemarketing'
		| 'direct_marketing_subscription'
		| 'direct_marketing_travel'
		| 'discount_stores'
		| 'doctors'
		| 'door_to_door_sales'
		| 'drapery_window_covering_and_upholstery_stores'
		| 'drinking_places'
		| 'drug_stores_and_pharmacies'
		| 'drugs_drug_proprietaries_and_druggist_sundries'
		| 'dry_cleaners'
		| 'durable_goods'
		| 'duty_free_stores'
		| 'eating_places_restaurants'
		| 'educational_services'
		| 'electric_razor_stores'
		| 'electric_vehicle_charging'
		| 'electrical_parts_and_equipment'
		| 'electrical_services'
		| 'electronics_repair_shops'
		| 'electronics_stores'
		| 'elementary_secondary_schools'
		| 'emergency_services_gcas_visa_use_only'
		| 'employment_temp_agencies'
		| 'equipment_rental'
		| 'exterminating_services'
		| 'family_clothing_stores'
		| 'fast_food_restaurants'
		| 'financial_institutions'
		| 'fines_government_administrative_entities'
		| 'fireplace_fireplace_screens_and_accessories_stores'
		| 'floor_covering_stores'
		| 'florists'
		| 'florists_supplies_nursery_stock_and_flowers'
		| 'freezer_and_locker_meat_provisioners'
		| 'fuel_dealers_non_automotive'
		| 'funeral_services_crematories'
		| 'furniture_home_furnishings_and_equipment_stores_except_appliances'
		| 'furniture_repair_refinishing'
		| 'furriers_and_fur_shops'
		| 'general_services'
		| 'gift_card_novelty_and_souvenir_shops'
		| 'glass_paint_and_wallpaper_stores'
		| 'glassware_crystal_stores'
		| 'golf_courses_public'
		| 'government_licensed_horse_dog_racing_us_region_only'
		| 'government_licensed_online_casions_online_gambling_us_region_only'
		| 'government_owned_lotteries_non_us_region'
		| 'government_owned_lotteries_us_region_only'
		| 'government_services'
		| 'grocery_stores_supermarkets'
		| 'hardware_equipment_and_supplies'
		| 'hardware_stores'
		| 'health_and_beauty_spas'
		| 'hearing_aids_sales_and_supplies'
		| 'heating_plumbing_a_c'
		| 'hobby_toy_and_game_shops'
		| 'home_supply_warehouse_stores'
		| 'hospitals'
		| 'hotels_motels_and_resorts'
		| 'household_appliance_stores'
		| 'industrial_supplies'
		| 'information_retrieval_services'
		| 'insurance_default'
		| 'insurance_underwriting_premiums'
		| 'intra_company_purchases'
		| 'jewelry_stores_watches_clocks_and_silverware_stores'
		| 'landscaping_services'
		| 'laundries'
		| 'laundry_cleaning_services'
		| 'legal_services_attorneys'
		| 'luggage_and_leather_goods_stores'
		| 'lumber_building_materials_stores'
		| 'manual_cash_disburse'
		| 'marinas_service_and_supplies'
		| 'marketplaces'
		| 'masonry_stonework_and_plaster'
		| 'massage_parlors'
		| 'medical_and_dental_labs'
		| 'medical_dental_ophthalmic_and_hospital_equipment_and_supplies'
		| 'medical_services'
		| 'membership_organizations'
		| 'mens_and_boys_clothing_and_accessories_stores'
		| 'mens_womens_clothing_stores'
		| 'metal_service_centers'
		| 'miscellaneous'
		| 'miscellaneous_apparel_and_accessory_shops'
		| 'miscellaneous_auto_dealers'
		| 'miscellaneous_business_services'
		| 'miscellaneous_food_stores'
		| 'miscellaneous_general_merchandise'
		| 'miscellaneous_general_services'
		| 'miscellaneous_home_furnishing_specialty_stores'
		| 'miscellaneous_publishing_and_printing'
		| 'miscellaneous_recreation_services'
		| 'miscellaneous_repair_shops'
		| 'miscellaneous_specialty_retail'
		| 'mobile_home_dealers'
		| 'motion_picture_theaters'
		| 'motor_freight_carriers_and_trucking'
		| 'motor_homes_dealers'
		| 'motor_vehicle_supplies_and_new_parts'
		| 'motorcycle_shops_and_dealers'
		| 'motorcycle_shops_dealers'
		| 'music_stores_musical_instruments_pianos_and_sheet_music'
		| 'news_dealers_and_newsstands'
		| 'non_fi_money_orders'
		| 'non_fi_stored_value_card_purchase_load'
		| 'nondurable_goods'
		| 'nurseries_lawn_and_garden_supply_stores'
		| 'nursing_personal_care'
		| 'office_and_commercial_furniture'
		| 'opticians_eyeglasses'
		| 'optometrists_ophthalmologist'
		| 'orthopedic_goods_prosthetic_devices'
		| 'osteopaths'
		| 'package_stores_beer_wine_and_liquor'
		| 'paints_varnishes_and_supplies'
		| 'parking_lots_garages'
		| 'passenger_railways'
		| 'pawn_shops'
		| 'pet_shops_pet_food_and_supplies'
		| 'petroleum_and_petroleum_products'
		| 'photo_developing'
		| 'photographic_photocopy_microfilm_equipment_and_supplies'
		| 'photographic_studios'
		| 'picture_video_production'
		| 'piece_goods_notions_and_other_dry_goods'
		| 'plumbing_heating_equipment_and_supplies'
		| 'political_organizations'
		| 'postal_services_government_only'
		| 'precious_stones_and_metals_watches_and_jewelry'
		| 'professional_services'
		| 'public_warehousing_and_storage'
		| 'quick_copy_repro_and_blueprint'
		| 'railroads'
		| 'real_estate_agents_and_managers_rentals'
		| 'record_stores'
		| 'recreational_vehicle_rentals'
		| 'religious_goods_stores'
		| 'religious_organizations'
		| 'roofing_siding_sheet_metal'
		| 'secretarial_support_services'
		| 'security_brokers_dealers'
		| 'service_stations'
		| 'sewing_needlework_fabric_and_piece_goods_stores'
		| 'shoe_repair_hat_cleaning'
		| 'shoe_stores'
		| 'small_appliance_repair'
		| 'snowmobile_dealers'
		| 'special_trade_services'
		| 'specialty_cleaning'
		| 'sporting_goods_stores'
		| 'sporting_recreation_camps'
		| 'sports_and_riding_apparel_stores'
		| 'sports_clubs_fields'
		| 'stamp_and_coin_stores'
		| 'stationary_office_supplies_printing_and_writing_paper'
		| 'stationery_stores_office_and_school_supply_stores'
		| 'swimming_pools_sales'
		| 't_ui_travel_germany'
		| 'tailors_alterations'
		| 'tax_payments_government_agencies'
		| 'tax_preparation_services'
		| 'taxicabs_limousines'
		| 'telecommunication_equipment_and_telephone_sales'
		| 'telecommunication_services'
		| 'telegraph_services'
		| 'tent_and_awning_shops'
		| 'testing_laboratories'
		| 'theatrical_ticket_agencies'
		| 'timeshares'
		| 'tire_retreading_and_repair'
		| 'tolls_bridge_fees'
		| 'tourist_attractions_and_exhibits'
		| 'towing_services'
		| 'trailer_parks_campgrounds'
		| 'transportation_services'
		| 'travel_agencies_tour_operators'
		| 'truck_stop_iteration'
		| 'truck_utility_trailer_rentals'
		| 'typesetting_plate_making_and_related_services'
		| 'typewriter_stores'
		| 'u_s_federal_government_agencies_or_departments'
		| 'uniforms_commercial_clothing'
		| 'used_merchandise_and_secondhand_stores'
		| 'utilities'
		| 'variety_stores'
		| 'veterinary_services'
		| 'video_amusement_game_supplies'
		| 'video_game_arcades'
		| 'video_tape_rental_stores'
		| 'vocational_trade_schools'
		| 'watch_jewelry_repair'
		| 'welding_repair'
		| 'wholesale_clubs'
		| 'wig_and_toupee_stores'
		| 'wires_money_orders'
		| 'womens_accessory_and_specialty_shops'
		| 'womens_ready_to_wear_stores'
		| 'wrecking_and_salvage_yards'
		| (string & {})
		| null
	> | null;
	allowed_merchant_countries?: Array<string | null> | null;
	blocked_card_presences?: Array<
		'not_present' | 'present' | (string & {}) | null
	> | null;
	blocked_categories?: Array<
		| 'ac_refrigeration_repair'
		| 'accounting_bookkeeping_services'
		| 'advertising_services'
		| 'agricultural_cooperative'
		| 'airlines_air_carriers'
		| 'airports_flying_fields'
		| 'ambulance_services'
		| 'amusement_parks_carnivals'
		| 'antique_reproductions'
		| 'antique_shops'
		| 'aquariums'
		| 'architectural_surveying_services'
		| 'art_dealers_and_galleries'
		| 'artists_supply_and_craft_shops'
		| 'auto_and_home_supply_stores'
		| 'auto_body_repair_shops'
		| 'auto_paint_shops'
		| 'auto_service_shops'
		| 'automated_cash_disburse'
		| 'automated_fuel_dispensers'
		| 'automobile_associations'
		| 'automotive_parts_and_accessories_stores'
		| 'automotive_tire_stores'
		| 'bail_and_bond_payments'
		| 'bakeries'
		| 'bands_orchestras'
		| 'barber_and_beauty_shops'
		| 'betting_casino_gambling'
		| 'bicycle_shops'
		| 'billiard_pool_establishments'
		| 'boat_dealers'
		| 'boat_rentals_and_leases'
		| 'book_stores'
		| 'books_periodicals_and_newspapers'
		| 'bowling_alleys'
		| 'bus_lines'
		| 'business_secretarial_schools'
		| 'buying_shopping_services'
		| 'cable_satellite_and_other_pay_television_and_radio'
		| 'camera_and_photographic_supply_stores'
		| 'candy_nut_and_confectionery_stores'
		| 'car_and_truck_dealers_new_used'
		| 'car_and_truck_dealers_used_only'
		| 'car_rental_agencies'
		| 'car_washes'
		| 'carpentry_services'
		| 'carpet_upholstery_cleaning'
		| 'caterers'
		| 'charitable_and_social_service_organizations_fundraising'
		| 'chemicals_and_allied_products'
		| 'child_care_services'
		| 'childrens_and_infants_wear_stores'
		| 'chiropodists_podiatrists'
		| 'chiropractors'
		| 'cigar_stores_and_stands'
		| 'civic_social_fraternal_associations'
		| 'cleaning_and_maintenance'
		| 'clothing_rental'
		| 'colleges_universities'
		| 'commercial_equipment'
		| 'commercial_footwear'
		| 'commercial_photography_art_and_graphics'
		| 'commuter_transport_and_ferries'
		| 'computer_network_services'
		| 'computer_programming'
		| 'computer_repair'
		| 'computer_software_stores'
		| 'computers_peripherals_and_software'
		| 'concrete_work_services'
		| 'construction_materials'
		| 'consulting_public_relations'
		| 'correspondence_schools'
		| 'cosmetic_stores'
		| 'counseling_services'
		| 'country_clubs'
		| 'courier_services'
		| 'court_costs'
		| 'credit_reporting_agencies'
		| 'cruise_lines'
		| 'dairy_products_stores'
		| 'dance_hall_studios_schools'
		| 'dating_escort_services'
		| 'dentists_orthodontists'
		| 'department_stores'
		| 'detective_agencies'
		| 'digital_goods_applications'
		| 'digital_goods_games'
		| 'digital_goods_large_volume'
		| 'digital_goods_media'
		| 'direct_marketing_catalog_merchant'
		| 'direct_marketing_combination_catalog_and_retail_merchant'
		| 'direct_marketing_inbound_telemarketing'
		| 'direct_marketing_insurance_services'
		| 'direct_marketing_other'
		| 'direct_marketing_outbound_telemarketing'
		| 'direct_marketing_subscription'
		| 'direct_marketing_travel'
		| 'discount_stores'
		| 'doctors'
		| 'door_to_door_sales'
		| 'drapery_window_covering_and_upholstery_stores'
		| 'drinking_places'
		| 'drug_stores_and_pharmacies'
		| 'drugs_drug_proprietaries_and_druggist_sundries'
		| 'dry_cleaners'
		| 'durable_goods'
		| 'duty_free_stores'
		| 'eating_places_restaurants'
		| 'educational_services'
		| 'electric_razor_stores'
		| 'electric_vehicle_charging'
		| 'electrical_parts_and_equipment'
		| 'electrical_services'
		| 'electronics_repair_shops'
		| 'electronics_stores'
		| 'elementary_secondary_schools'
		| 'emergency_services_gcas_visa_use_only'
		| 'employment_temp_agencies'
		| 'equipment_rental'
		| 'exterminating_services'
		| 'family_clothing_stores'
		| 'fast_food_restaurants'
		| 'financial_institutions'
		| 'fines_government_administrative_entities'
		| 'fireplace_fireplace_screens_and_accessories_stores'
		| 'floor_covering_stores'
		| 'florists'
		| 'florists_supplies_nursery_stock_and_flowers'
		| 'freezer_and_locker_meat_provisioners'
		| 'fuel_dealers_non_automotive'
		| 'funeral_services_crematories'
		| 'furniture_home_furnishings_and_equipment_stores_except_appliances'
		| 'furniture_repair_refinishing'
		| 'furriers_and_fur_shops'
		| 'general_services'
		| 'gift_card_novelty_and_souvenir_shops'
		| 'glass_paint_and_wallpaper_stores'
		| 'glassware_crystal_stores'
		| 'golf_courses_public'
		| 'government_licensed_horse_dog_racing_us_region_only'
		| 'government_licensed_online_casions_online_gambling_us_region_only'
		| 'government_owned_lotteries_non_us_region'
		| 'government_owned_lotteries_us_region_only'
		| 'government_services'
		| 'grocery_stores_supermarkets'
		| 'hardware_equipment_and_supplies'
		| 'hardware_stores'
		| 'health_and_beauty_spas'
		| 'hearing_aids_sales_and_supplies'
		| 'heating_plumbing_a_c'
		| 'hobby_toy_and_game_shops'
		| 'home_supply_warehouse_stores'
		| 'hospitals'
		| 'hotels_motels_and_resorts'
		| 'household_appliance_stores'
		| 'industrial_supplies'
		| 'information_retrieval_services'
		| 'insurance_default'
		| 'insurance_underwriting_premiums'
		| 'intra_company_purchases'
		| 'jewelry_stores_watches_clocks_and_silverware_stores'
		| 'landscaping_services'
		| 'laundries'
		| 'laundry_cleaning_services'
		| 'legal_services_attorneys'
		| 'luggage_and_leather_goods_stores'
		| 'lumber_building_materials_stores'
		| 'manual_cash_disburse'
		| 'marinas_service_and_supplies'
		| 'marketplaces'
		| 'masonry_stonework_and_plaster'
		| 'massage_parlors'
		| 'medical_and_dental_labs'
		| 'medical_dental_ophthalmic_and_hospital_equipment_and_supplies'
		| 'medical_services'
		| 'membership_organizations'
		| 'mens_and_boys_clothing_and_accessories_stores'
		| 'mens_womens_clothing_stores'
		| 'metal_service_centers'
		| 'miscellaneous'
		| 'miscellaneous_apparel_and_accessory_shops'
		| 'miscellaneous_auto_dealers'
		| 'miscellaneous_business_services'
		| 'miscellaneous_food_stores'
		| 'miscellaneous_general_merchandise'
		| 'miscellaneous_general_services'
		| 'miscellaneous_home_furnishing_specialty_stores'
		| 'miscellaneous_publishing_and_printing'
		| 'miscellaneous_recreation_services'
		| 'miscellaneous_repair_shops'
		| 'miscellaneous_specialty_retail'
		| 'mobile_home_dealers'
		| 'motion_picture_theaters'
		| 'motor_freight_carriers_and_trucking'
		| 'motor_homes_dealers'
		| 'motor_vehicle_supplies_and_new_parts'
		| 'motorcycle_shops_and_dealers'
		| 'motorcycle_shops_dealers'
		| 'music_stores_musical_instruments_pianos_and_sheet_music'
		| 'news_dealers_and_newsstands'
		| 'non_fi_money_orders'
		| 'non_fi_stored_value_card_purchase_load'
		| 'nondurable_goods'
		| 'nurseries_lawn_and_garden_supply_stores'
		| 'nursing_personal_care'
		| 'office_and_commercial_furniture'
		| 'opticians_eyeglasses'
		| 'optometrists_ophthalmologist'
		| 'orthopedic_goods_prosthetic_devices'
		| 'osteopaths'
		| 'package_stores_beer_wine_and_liquor'
		| 'paints_varnishes_and_supplies'
		| 'parking_lots_garages'
		| 'passenger_railways'
		| 'pawn_shops'
		| 'pet_shops_pet_food_and_supplies'
		| 'petroleum_and_petroleum_products'
		| 'photo_developing'
		| 'photographic_photocopy_microfilm_equipment_and_supplies'
		| 'photographic_studios'
		| 'picture_video_production'
		| 'piece_goods_notions_and_other_dry_goods'
		| 'plumbing_heating_equipment_and_supplies'
		| 'political_organizations'
		| 'postal_services_government_only'
		| 'precious_stones_and_metals_watches_and_jewelry'
		| 'professional_services'
		| 'public_warehousing_and_storage'
		| 'quick_copy_repro_and_blueprint'
		| 'railroads'
		| 'real_estate_agents_and_managers_rentals'
		| 'record_stores'
		| 'recreational_vehicle_rentals'
		| 'religious_goods_stores'
		| 'religious_organizations'
		| 'roofing_siding_sheet_metal'
		| 'secretarial_support_services'
		| 'security_brokers_dealers'
		| 'service_stations'
		| 'sewing_needlework_fabric_and_piece_goods_stores'
		| 'shoe_repair_hat_cleaning'
		| 'shoe_stores'
		| 'small_appliance_repair'
		| 'snowmobile_dealers'
		| 'special_trade_services'
		| 'specialty_cleaning'
		| 'sporting_goods_stores'
		| 'sporting_recreation_camps'
		| 'sports_and_riding_apparel_stores'
		| 'sports_clubs_fields'
		| 'stamp_and_coin_stores'
		| 'stationary_office_supplies_printing_and_writing_paper'
		| 'stationery_stores_office_and_school_supply_stores'
		| 'swimming_pools_sales'
		| 't_ui_travel_germany'
		| 'tailors_alterations'
		| 'tax_payments_government_agencies'
		| 'tax_preparation_services'
		| 'taxicabs_limousines'
		| 'telecommunication_equipment_and_telephone_sales'
		| 'telecommunication_services'
		| 'telegraph_services'
		| 'tent_and_awning_shops'
		| 'testing_laboratories'
		| 'theatrical_ticket_agencies'
		| 'timeshares'
		| 'tire_retreading_and_repair'
		| 'tolls_bridge_fees'
		| 'tourist_attractions_and_exhibits'
		| 'towing_services'
		| 'trailer_parks_campgrounds'
		| 'transportation_services'
		| 'travel_agencies_tour_operators'
		| 'truck_stop_iteration'
		| 'truck_utility_trailer_rentals'
		| 'typesetting_plate_making_and_related_services'
		| 'typewriter_stores'
		| 'u_s_federal_government_agencies_or_departments'
		| 'uniforms_commercial_clothing'
		| 'used_merchandise_and_secondhand_stores'
		| 'utilities'
		| 'variety_stores'
		| 'veterinary_services'
		| 'video_amusement_game_supplies'
		| 'video_game_arcades'
		| 'video_tape_rental_stores'
		| 'vocational_trade_schools'
		| 'watch_jewelry_repair'
		| 'welding_repair'
		| 'wholesale_clubs'
		| 'wig_and_toupee_stores'
		| 'wires_money_orders'
		| 'womens_accessory_and_specialty_shops'
		| 'womens_ready_to_wear_stores'
		| 'wrecking_and_salvage_yards'
		| (string & {})
		| null
	> | null;
	blocked_merchant_countries?: Array<string | null> | null;
	spending_limits?: Array<D.Out_issuing_card_spending_limit | null> | null;
	spending_limits_currency?: string | null;
} & Record<string, unknown>;
export type Out_issuing_card_fraud_warning = {
	started_at?: number | null;
	type?:
		| (
				| 'card_testing_exposure'
				| 'fraud_dispute_filed'
				| 'third_party_reported'
				| 'user_indicated_fraud'
				| (string & {})
		  )
		| null;
} & Record<string, unknown>;
export type Out_issuing_card_google_pay = {
	eligible?: boolean | null;
	ineligible_reason?:
		| (
				| 'missing_agreement'
				| 'missing_cardholder_contact'
				| 'unsupported_region'
				| (string & {})
		  )
		| null;
} & Record<string, unknown>;
export type Out_issuing_card_lifecycle_conditions = {
	payment_count?: number | null;
} & Record<string, unknown>;
export type Out_issuing_card_lifecycle_controls = {
	cancel_after?: D.Out_issuing_card_lifecycle_conditions | null;
} & Record<string, unknown>;
export type Out_issuing_card_shipping = {
	address?: D.Out_address | null;
	address_validation?: D.Out_issuing_card_shipping_address_validation | null;
	business_name?: string | null;
	carrier?:
		| ('correos' | 'dhl' | 'fedex' | 'royal_mail' | 'usps' | (string & {}))
		| null;
	customs?: D.Out_issuing_card_shipping_customs | null;
	delivered_at?: number | null;
	eta?: number | null;
	name?: string | null;
	phone_number?: string | null;
	require_signature?: boolean | null;
	service?: 'express' | 'priority' | 'standard' | (string & {}) | null;
	shipped_at?: number | null;
	status?:
		| (
				| 'canceled'
				| 'delivered'
				| 'failure'
				| 'pending'
				| 'returned'
				| 'shipped'
				| 'submitted'
				| (string & {})
		  )
		| null;
	tracking_number?: string | null;
	tracking_url?: string | null;
	type?: 'bulk' | 'individual' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_issuing_card_shipping_address_validation = {
	mode?:
		| 'disabled'
		| 'normalization_only'
		| 'validation_and_normalization'
		| (string & {})
		| null;
	normalized_address?: D.Out_address | null;
	result?:
		| (
				| 'indeterminate'
				| 'likely_deliverable'
				| 'likely_undeliverable'
				| (string & {})
		  )
		| null;
} & Record<string, unknown>;
export type Out_issuing_card_shipping_customs = {
	eori_number?: string | null;
} & Record<string, unknown>;
export type Out_issuing_card_spending_limit = {
	amount?: number | null;
	categories?: Array<
		| 'ac_refrigeration_repair'
		| 'accounting_bookkeeping_services'
		| 'advertising_services'
		| 'agricultural_cooperative'
		| 'airlines_air_carriers'
		| 'airports_flying_fields'
		| 'ambulance_services'
		| 'amusement_parks_carnivals'
		| 'antique_reproductions'
		| 'antique_shops'
		| 'aquariums'
		| 'architectural_surveying_services'
		| 'art_dealers_and_galleries'
		| 'artists_supply_and_craft_shops'
		| 'auto_and_home_supply_stores'
		| 'auto_body_repair_shops'
		| 'auto_paint_shops'
		| 'auto_service_shops'
		| 'automated_cash_disburse'
		| 'automated_fuel_dispensers'
		| 'automobile_associations'
		| 'automotive_parts_and_accessories_stores'
		| 'automotive_tire_stores'
		| 'bail_and_bond_payments'
		| 'bakeries'
		| 'bands_orchestras'
		| 'barber_and_beauty_shops'
		| 'betting_casino_gambling'
		| 'bicycle_shops'
		| 'billiard_pool_establishments'
		| 'boat_dealers'
		| 'boat_rentals_and_leases'
		| 'book_stores'
		| 'books_periodicals_and_newspapers'
		| 'bowling_alleys'
		| 'bus_lines'
		| 'business_secretarial_schools'
		| 'buying_shopping_services'
		| 'cable_satellite_and_other_pay_television_and_radio'
		| 'camera_and_photographic_supply_stores'
		| 'candy_nut_and_confectionery_stores'
		| 'car_and_truck_dealers_new_used'
		| 'car_and_truck_dealers_used_only'
		| 'car_rental_agencies'
		| 'car_washes'
		| 'carpentry_services'
		| 'carpet_upholstery_cleaning'
		| 'caterers'
		| 'charitable_and_social_service_organizations_fundraising'
		| 'chemicals_and_allied_products'
		| 'child_care_services'
		| 'childrens_and_infants_wear_stores'
		| 'chiropodists_podiatrists'
		| 'chiropractors'
		| 'cigar_stores_and_stands'
		| 'civic_social_fraternal_associations'
		| 'cleaning_and_maintenance'
		| 'clothing_rental'
		| 'colleges_universities'
		| 'commercial_equipment'
		| 'commercial_footwear'
		| 'commercial_photography_art_and_graphics'
		| 'commuter_transport_and_ferries'
		| 'computer_network_services'
		| 'computer_programming'
		| 'computer_repair'
		| 'computer_software_stores'
		| 'computers_peripherals_and_software'
		| 'concrete_work_services'
		| 'construction_materials'
		| 'consulting_public_relations'
		| 'correspondence_schools'
		| 'cosmetic_stores'
		| 'counseling_services'
		| 'country_clubs'
		| 'courier_services'
		| 'court_costs'
		| 'credit_reporting_agencies'
		| 'cruise_lines'
		| 'dairy_products_stores'
		| 'dance_hall_studios_schools'
		| 'dating_escort_services'
		| 'dentists_orthodontists'
		| 'department_stores'
		| 'detective_agencies'
		| 'digital_goods_applications'
		| 'digital_goods_games'
		| 'digital_goods_large_volume'
		| 'digital_goods_media'
		| 'direct_marketing_catalog_merchant'
		| 'direct_marketing_combination_catalog_and_retail_merchant'
		| 'direct_marketing_inbound_telemarketing'
		| 'direct_marketing_insurance_services'
		| 'direct_marketing_other'
		| 'direct_marketing_outbound_telemarketing'
		| 'direct_marketing_subscription'
		| 'direct_marketing_travel'
		| 'discount_stores'
		| 'doctors'
		| 'door_to_door_sales'
		| 'drapery_window_covering_and_upholstery_stores'
		| 'drinking_places'
		| 'drug_stores_and_pharmacies'
		| 'drugs_drug_proprietaries_and_druggist_sundries'
		| 'dry_cleaners'
		| 'durable_goods'
		| 'duty_free_stores'
		| 'eating_places_restaurants'
		| 'educational_services'
		| 'electric_razor_stores'
		| 'electric_vehicle_charging'
		| 'electrical_parts_and_equipment'
		| 'electrical_services'
		| 'electronics_repair_shops'
		| 'electronics_stores'
		| 'elementary_secondary_schools'
		| 'emergency_services_gcas_visa_use_only'
		| 'employment_temp_agencies'
		| 'equipment_rental'
		| 'exterminating_services'
		| 'family_clothing_stores'
		| 'fast_food_restaurants'
		| 'financial_institutions'
		| 'fines_government_administrative_entities'
		| 'fireplace_fireplace_screens_and_accessories_stores'
		| 'floor_covering_stores'
		| 'florists'
		| 'florists_supplies_nursery_stock_and_flowers'
		| 'freezer_and_locker_meat_provisioners'
		| 'fuel_dealers_non_automotive'
		| 'funeral_services_crematories'
		| 'furniture_home_furnishings_and_equipment_stores_except_appliances'
		| 'furniture_repair_refinishing'
		| 'furriers_and_fur_shops'
		| 'general_services'
		| 'gift_card_novelty_and_souvenir_shops'
		| 'glass_paint_and_wallpaper_stores'
		| 'glassware_crystal_stores'
		| 'golf_courses_public'
		| 'government_licensed_horse_dog_racing_us_region_only'
		| 'government_licensed_online_casions_online_gambling_us_region_only'
		| 'government_owned_lotteries_non_us_region'
		| 'government_owned_lotteries_us_region_only'
		| 'government_services'
		| 'grocery_stores_supermarkets'
		| 'hardware_equipment_and_supplies'
		| 'hardware_stores'
		| 'health_and_beauty_spas'
		| 'hearing_aids_sales_and_supplies'
		| 'heating_plumbing_a_c'
		| 'hobby_toy_and_game_shops'
		| 'home_supply_warehouse_stores'
		| 'hospitals'
		| 'hotels_motels_and_resorts'
		| 'household_appliance_stores'
		| 'industrial_supplies'
		| 'information_retrieval_services'
		| 'insurance_default'
		| 'insurance_underwriting_premiums'
		| 'intra_company_purchases'
		| 'jewelry_stores_watches_clocks_and_silverware_stores'
		| 'landscaping_services'
		| 'laundries'
		| 'laundry_cleaning_services'
		| 'legal_services_attorneys'
		| 'luggage_and_leather_goods_stores'
		| 'lumber_building_materials_stores'
		| 'manual_cash_disburse'
		| 'marinas_service_and_supplies'
		| 'marketplaces'
		| 'masonry_stonework_and_plaster'
		| 'massage_parlors'
		| 'medical_and_dental_labs'
		| 'medical_dental_ophthalmic_and_hospital_equipment_and_supplies'
		| 'medical_services'
		| 'membership_organizations'
		| 'mens_and_boys_clothing_and_accessories_stores'
		| 'mens_womens_clothing_stores'
		| 'metal_service_centers'
		| 'miscellaneous'
		| 'miscellaneous_apparel_and_accessory_shops'
		| 'miscellaneous_auto_dealers'
		| 'miscellaneous_business_services'
		| 'miscellaneous_food_stores'
		| 'miscellaneous_general_merchandise'
		| 'miscellaneous_general_services'
		| 'miscellaneous_home_furnishing_specialty_stores'
		| 'miscellaneous_publishing_and_printing'
		| 'miscellaneous_recreation_services'
		| 'miscellaneous_repair_shops'
		| 'miscellaneous_specialty_retail'
		| 'mobile_home_dealers'
		| 'motion_picture_theaters'
		| 'motor_freight_carriers_and_trucking'
		| 'motor_homes_dealers'
		| 'motor_vehicle_supplies_and_new_parts'
		| 'motorcycle_shops_and_dealers'
		| 'motorcycle_shops_dealers'
		| 'music_stores_musical_instruments_pianos_and_sheet_music'
		| 'news_dealers_and_newsstands'
		| 'non_fi_money_orders'
		| 'non_fi_stored_value_card_purchase_load'
		| 'nondurable_goods'
		| 'nurseries_lawn_and_garden_supply_stores'
		| 'nursing_personal_care'
		| 'office_and_commercial_furniture'
		| 'opticians_eyeglasses'
		| 'optometrists_ophthalmologist'
		| 'orthopedic_goods_prosthetic_devices'
		| 'osteopaths'
		| 'package_stores_beer_wine_and_liquor'
		| 'paints_varnishes_and_supplies'
		| 'parking_lots_garages'
		| 'passenger_railways'
		| 'pawn_shops'
		| 'pet_shops_pet_food_and_supplies'
		| 'petroleum_and_petroleum_products'
		| 'photo_developing'
		| 'photographic_photocopy_microfilm_equipment_and_supplies'
		| 'photographic_studios'
		| 'picture_video_production'
		| 'piece_goods_notions_and_other_dry_goods'
		| 'plumbing_heating_equipment_and_supplies'
		| 'political_organizations'
		| 'postal_services_government_only'
		| 'precious_stones_and_metals_watches_and_jewelry'
		| 'professional_services'
		| 'public_warehousing_and_storage'
		| 'quick_copy_repro_and_blueprint'
		| 'railroads'
		| 'real_estate_agents_and_managers_rentals'
		| 'record_stores'
		| 'recreational_vehicle_rentals'
		| 'religious_goods_stores'
		| 'religious_organizations'
		| 'roofing_siding_sheet_metal'
		| 'secretarial_support_services'
		| 'security_brokers_dealers'
		| 'service_stations'
		| 'sewing_needlework_fabric_and_piece_goods_stores'
		| 'shoe_repair_hat_cleaning'
		| 'shoe_stores'
		| 'small_appliance_repair'
		| 'snowmobile_dealers'
		| 'special_trade_services'
		| 'specialty_cleaning'
		| 'sporting_goods_stores'
		| 'sporting_recreation_camps'
		| 'sports_and_riding_apparel_stores'
		| 'sports_clubs_fields'
		| 'stamp_and_coin_stores'
		| 'stationary_office_supplies_printing_and_writing_paper'
		| 'stationery_stores_office_and_school_supply_stores'
		| 'swimming_pools_sales'
		| 't_ui_travel_germany'
		| 'tailors_alterations'
		| 'tax_payments_government_agencies'
		| 'tax_preparation_services'
		| 'taxicabs_limousines'
		| 'telecommunication_equipment_and_telephone_sales'
		| 'telecommunication_services'
		| 'telegraph_services'
		| 'tent_and_awning_shops'
		| 'testing_laboratories'
		| 'theatrical_ticket_agencies'
		| 'timeshares'
		| 'tire_retreading_and_repair'
		| 'tolls_bridge_fees'
		| 'tourist_attractions_and_exhibits'
		| 'towing_services'
		| 'trailer_parks_campgrounds'
		| 'transportation_services'
		| 'travel_agencies_tour_operators'
		| 'truck_stop_iteration'
		| 'truck_utility_trailer_rentals'
		| 'typesetting_plate_making_and_related_services'
		| 'typewriter_stores'
		| 'u_s_federal_government_agencies_or_departments'
		| 'uniforms_commercial_clothing'
		| 'used_merchandise_and_secondhand_stores'
		| 'utilities'
		| 'variety_stores'
		| 'veterinary_services'
		| 'video_amusement_game_supplies'
		| 'video_game_arcades'
		| 'video_tape_rental_stores'
		| 'vocational_trade_schools'
		| 'watch_jewelry_repair'
		| 'welding_repair'
		| 'wholesale_clubs'
		| 'wig_and_toupee_stores'
		| 'wires_money_orders'
		| 'womens_accessory_and_specialty_shops'
		| 'womens_ready_to_wear_stores'
		| 'wrecking_and_salvage_yards'
		| (string & {})
		| null
	> | null;
	interval?:
		| 'all_time'
		| 'daily'
		| 'monthly'
		| 'per_authorization'
		| 'weekly'
		| 'yearly'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_issuing_card_wallets = {
	apple_pay?: D.Out_issuing_card_apple_pay | null;
	google_pay?: D.Out_issuing_card_google_pay | null;
	primary_account_identifier?: string | null;
} & Record<string, unknown>;
export type Out_issuing_cardholder_address = {
	address?: D.Out_address | null;
} & Record<string, unknown>;
export type Out_issuing_cardholder_authorization_controls = {
	allowed_card_presences?: Array<
		'not_present' | 'present' | (string & {}) | null
	> | null;
	allowed_categories?: Array<
		| 'ac_refrigeration_repair'
		| 'accounting_bookkeeping_services'
		| 'advertising_services'
		| 'agricultural_cooperative'
		| 'airlines_air_carriers'
		| 'airports_flying_fields'
		| 'ambulance_services'
		| 'amusement_parks_carnivals'
		| 'antique_reproductions'
		| 'antique_shops'
		| 'aquariums'
		| 'architectural_surveying_services'
		| 'art_dealers_and_galleries'
		| 'artists_supply_and_craft_shops'
		| 'auto_and_home_supply_stores'
		| 'auto_body_repair_shops'
		| 'auto_paint_shops'
		| 'auto_service_shops'
		| 'automated_cash_disburse'
		| 'automated_fuel_dispensers'
		| 'automobile_associations'
		| 'automotive_parts_and_accessories_stores'
		| 'automotive_tire_stores'
		| 'bail_and_bond_payments'
		| 'bakeries'
		| 'bands_orchestras'
		| 'barber_and_beauty_shops'
		| 'betting_casino_gambling'
		| 'bicycle_shops'
		| 'billiard_pool_establishments'
		| 'boat_dealers'
		| 'boat_rentals_and_leases'
		| 'book_stores'
		| 'books_periodicals_and_newspapers'
		| 'bowling_alleys'
		| 'bus_lines'
		| 'business_secretarial_schools'
		| 'buying_shopping_services'
		| 'cable_satellite_and_other_pay_television_and_radio'
		| 'camera_and_photographic_supply_stores'
		| 'candy_nut_and_confectionery_stores'
		| 'car_and_truck_dealers_new_used'
		| 'car_and_truck_dealers_used_only'
		| 'car_rental_agencies'
		| 'car_washes'
		| 'carpentry_services'
		| 'carpet_upholstery_cleaning'
		| 'caterers'
		| 'charitable_and_social_service_organizations_fundraising'
		| 'chemicals_and_allied_products'
		| 'child_care_services'
		| 'childrens_and_infants_wear_stores'
		| 'chiropodists_podiatrists'
		| 'chiropractors'
		| 'cigar_stores_and_stands'
		| 'civic_social_fraternal_associations'
		| 'cleaning_and_maintenance'
		| 'clothing_rental'
		| 'colleges_universities'
		| 'commercial_equipment'
		| 'commercial_footwear'
		| 'commercial_photography_art_and_graphics'
		| 'commuter_transport_and_ferries'
		| 'computer_network_services'
		| 'computer_programming'
		| 'computer_repair'
		| 'computer_software_stores'
		| 'computers_peripherals_and_software'
		| 'concrete_work_services'
		| 'construction_materials'
		| 'consulting_public_relations'
		| 'correspondence_schools'
		| 'cosmetic_stores'
		| 'counseling_services'
		| 'country_clubs'
		| 'courier_services'
		| 'court_costs'
		| 'credit_reporting_agencies'
		| 'cruise_lines'
		| 'dairy_products_stores'
		| 'dance_hall_studios_schools'
		| 'dating_escort_services'
		| 'dentists_orthodontists'
		| 'department_stores'
		| 'detective_agencies'
		| 'digital_goods_applications'
		| 'digital_goods_games'
		| 'digital_goods_large_volume'
		| 'digital_goods_media'
		| 'direct_marketing_catalog_merchant'
		| 'direct_marketing_combination_catalog_and_retail_merchant'
		| 'direct_marketing_inbound_telemarketing'
		| 'direct_marketing_insurance_services'
		| 'direct_marketing_other'
		| 'direct_marketing_outbound_telemarketing'
		| 'direct_marketing_subscription'
		| 'direct_marketing_travel'
		| 'discount_stores'
		| 'doctors'
		| 'door_to_door_sales'
		| 'drapery_window_covering_and_upholstery_stores'
		| 'drinking_places'
		| 'drug_stores_and_pharmacies'
		| 'drugs_drug_proprietaries_and_druggist_sundries'
		| 'dry_cleaners'
		| 'durable_goods'
		| 'duty_free_stores'
		| 'eating_places_restaurants'
		| 'educational_services'
		| 'electric_razor_stores'
		| 'electric_vehicle_charging'
		| 'electrical_parts_and_equipment'
		| 'electrical_services'
		| 'electronics_repair_shops'
		| 'electronics_stores'
		| 'elementary_secondary_schools'
		| 'emergency_services_gcas_visa_use_only'
		| 'employment_temp_agencies'
		| 'equipment_rental'
		| 'exterminating_services'
		| 'family_clothing_stores'
		| 'fast_food_restaurants'
		| 'financial_institutions'
		| 'fines_government_administrative_entities'
		| 'fireplace_fireplace_screens_and_accessories_stores'
		| 'floor_covering_stores'
		| 'florists'
		| 'florists_supplies_nursery_stock_and_flowers'
		| 'freezer_and_locker_meat_provisioners'
		| 'fuel_dealers_non_automotive'
		| 'funeral_services_crematories'
		| 'furniture_home_furnishings_and_equipment_stores_except_appliances'
		| 'furniture_repair_refinishing'
		| 'furriers_and_fur_shops'
		| 'general_services'
		| 'gift_card_novelty_and_souvenir_shops'
		| 'glass_paint_and_wallpaper_stores'
		| 'glassware_crystal_stores'
		| 'golf_courses_public'
		| 'government_licensed_horse_dog_racing_us_region_only'
		| 'government_licensed_online_casions_online_gambling_us_region_only'
		| 'government_owned_lotteries_non_us_region'
		| 'government_owned_lotteries_us_region_only'
		| 'government_services'
		| 'grocery_stores_supermarkets'
		| 'hardware_equipment_and_supplies'
		| 'hardware_stores'
		| 'health_and_beauty_spas'
		| 'hearing_aids_sales_and_supplies'
		| 'heating_plumbing_a_c'
		| 'hobby_toy_and_game_shops'
		| 'home_supply_warehouse_stores'
		| 'hospitals'
		| 'hotels_motels_and_resorts'
		| 'household_appliance_stores'
		| 'industrial_supplies'
		| 'information_retrieval_services'
		| 'insurance_default'
		| 'insurance_underwriting_premiums'
		| 'intra_company_purchases'
		| 'jewelry_stores_watches_clocks_and_silverware_stores'
		| 'landscaping_services'
		| 'laundries'
		| 'laundry_cleaning_services'
		| 'legal_services_attorneys'
		| 'luggage_and_leather_goods_stores'
		| 'lumber_building_materials_stores'
		| 'manual_cash_disburse'
		| 'marinas_service_and_supplies'
		| 'marketplaces'
		| 'masonry_stonework_and_plaster'
		| 'massage_parlors'
		| 'medical_and_dental_labs'
		| 'medical_dental_ophthalmic_and_hospital_equipment_and_supplies'
		| 'medical_services'
		| 'membership_organizations'
		| 'mens_and_boys_clothing_and_accessories_stores'
		| 'mens_womens_clothing_stores'
		| 'metal_service_centers'
		| 'miscellaneous'
		| 'miscellaneous_apparel_and_accessory_shops'
		| 'miscellaneous_auto_dealers'
		| 'miscellaneous_business_services'
		| 'miscellaneous_food_stores'
		| 'miscellaneous_general_merchandise'
		| 'miscellaneous_general_services'
		| 'miscellaneous_home_furnishing_specialty_stores'
		| 'miscellaneous_publishing_and_printing'
		| 'miscellaneous_recreation_services'
		| 'miscellaneous_repair_shops'
		| 'miscellaneous_specialty_retail'
		| 'mobile_home_dealers'
		| 'motion_picture_theaters'
		| 'motor_freight_carriers_and_trucking'
		| 'motor_homes_dealers'
		| 'motor_vehicle_supplies_and_new_parts'
		| 'motorcycle_shops_and_dealers'
		| 'motorcycle_shops_dealers'
		| 'music_stores_musical_instruments_pianos_and_sheet_music'
		| 'news_dealers_and_newsstands'
		| 'non_fi_money_orders'
		| 'non_fi_stored_value_card_purchase_load'
		| 'nondurable_goods'
		| 'nurseries_lawn_and_garden_supply_stores'
		| 'nursing_personal_care'
		| 'office_and_commercial_furniture'
		| 'opticians_eyeglasses'
		| 'optometrists_ophthalmologist'
		| 'orthopedic_goods_prosthetic_devices'
		| 'osteopaths'
		| 'package_stores_beer_wine_and_liquor'
		| 'paints_varnishes_and_supplies'
		| 'parking_lots_garages'
		| 'passenger_railways'
		| 'pawn_shops'
		| 'pet_shops_pet_food_and_supplies'
		| 'petroleum_and_petroleum_products'
		| 'photo_developing'
		| 'photographic_photocopy_microfilm_equipment_and_supplies'
		| 'photographic_studios'
		| 'picture_video_production'
		| 'piece_goods_notions_and_other_dry_goods'
		| 'plumbing_heating_equipment_and_supplies'
		| 'political_organizations'
		| 'postal_services_government_only'
		| 'precious_stones_and_metals_watches_and_jewelry'
		| 'professional_services'
		| 'public_warehousing_and_storage'
		| 'quick_copy_repro_and_blueprint'
		| 'railroads'
		| 'real_estate_agents_and_managers_rentals'
		| 'record_stores'
		| 'recreational_vehicle_rentals'
		| 'religious_goods_stores'
		| 'religious_organizations'
		| 'roofing_siding_sheet_metal'
		| 'secretarial_support_services'
		| 'security_brokers_dealers'
		| 'service_stations'
		| 'sewing_needlework_fabric_and_piece_goods_stores'
		| 'shoe_repair_hat_cleaning'
		| 'shoe_stores'
		| 'small_appliance_repair'
		| 'snowmobile_dealers'
		| 'special_trade_services'
		| 'specialty_cleaning'
		| 'sporting_goods_stores'
		| 'sporting_recreation_camps'
		| 'sports_and_riding_apparel_stores'
		| 'sports_clubs_fields'
		| 'stamp_and_coin_stores'
		| 'stationary_office_supplies_printing_and_writing_paper'
		| 'stationery_stores_office_and_school_supply_stores'
		| 'swimming_pools_sales'
		| 't_ui_travel_germany'
		| 'tailors_alterations'
		| 'tax_payments_government_agencies'
		| 'tax_preparation_services'
		| 'taxicabs_limousines'
		| 'telecommunication_equipment_and_telephone_sales'
		| 'telecommunication_services'
		| 'telegraph_services'
		| 'tent_and_awning_shops'
		| 'testing_laboratories'
		| 'theatrical_ticket_agencies'
		| 'timeshares'
		| 'tire_retreading_and_repair'
		| 'tolls_bridge_fees'
		| 'tourist_attractions_and_exhibits'
		| 'towing_services'
		| 'trailer_parks_campgrounds'
		| 'transportation_services'
		| 'travel_agencies_tour_operators'
		| 'truck_stop_iteration'
		| 'truck_utility_trailer_rentals'
		| 'typesetting_plate_making_and_related_services'
		| 'typewriter_stores'
		| 'u_s_federal_government_agencies_or_departments'
		| 'uniforms_commercial_clothing'
		| 'used_merchandise_and_secondhand_stores'
		| 'utilities'
		| 'variety_stores'
		| 'veterinary_services'
		| 'video_amusement_game_supplies'
		| 'video_game_arcades'
		| 'video_tape_rental_stores'
		| 'vocational_trade_schools'
		| 'watch_jewelry_repair'
		| 'welding_repair'
		| 'wholesale_clubs'
		| 'wig_and_toupee_stores'
		| 'wires_money_orders'
		| 'womens_accessory_and_specialty_shops'
		| 'womens_ready_to_wear_stores'
		| 'wrecking_and_salvage_yards'
		| (string & {})
		| null
	> | null;
	allowed_merchant_countries?: Array<string | null> | null;
	blocked_card_presences?: Array<
		'not_present' | 'present' | (string & {}) | null
	> | null;
	blocked_categories?: Array<
		| 'ac_refrigeration_repair'
		| 'accounting_bookkeeping_services'
		| 'advertising_services'
		| 'agricultural_cooperative'
		| 'airlines_air_carriers'
		| 'airports_flying_fields'
		| 'ambulance_services'
		| 'amusement_parks_carnivals'
		| 'antique_reproductions'
		| 'antique_shops'
		| 'aquariums'
		| 'architectural_surveying_services'
		| 'art_dealers_and_galleries'
		| 'artists_supply_and_craft_shops'
		| 'auto_and_home_supply_stores'
		| 'auto_body_repair_shops'
		| 'auto_paint_shops'
		| 'auto_service_shops'
		| 'automated_cash_disburse'
		| 'automated_fuel_dispensers'
		| 'automobile_associations'
		| 'automotive_parts_and_accessories_stores'
		| 'automotive_tire_stores'
		| 'bail_and_bond_payments'
		| 'bakeries'
		| 'bands_orchestras'
		| 'barber_and_beauty_shops'
		| 'betting_casino_gambling'
		| 'bicycle_shops'
		| 'billiard_pool_establishments'
		| 'boat_dealers'
		| 'boat_rentals_and_leases'
		| 'book_stores'
		| 'books_periodicals_and_newspapers'
		| 'bowling_alleys'
		| 'bus_lines'
		| 'business_secretarial_schools'
		| 'buying_shopping_services'
		| 'cable_satellite_and_other_pay_television_and_radio'
		| 'camera_and_photographic_supply_stores'
		| 'candy_nut_and_confectionery_stores'
		| 'car_and_truck_dealers_new_used'
		| 'car_and_truck_dealers_used_only'
		| 'car_rental_agencies'
		| 'car_washes'
		| 'carpentry_services'
		| 'carpet_upholstery_cleaning'
		| 'caterers'
		| 'charitable_and_social_service_organizations_fundraising'
		| 'chemicals_and_allied_products'
		| 'child_care_services'
		| 'childrens_and_infants_wear_stores'
		| 'chiropodists_podiatrists'
		| 'chiropractors'
		| 'cigar_stores_and_stands'
		| 'civic_social_fraternal_associations'
		| 'cleaning_and_maintenance'
		| 'clothing_rental'
		| 'colleges_universities'
		| 'commercial_equipment'
		| 'commercial_footwear'
		| 'commercial_photography_art_and_graphics'
		| 'commuter_transport_and_ferries'
		| 'computer_network_services'
		| 'computer_programming'
		| 'computer_repair'
		| 'computer_software_stores'
		| 'computers_peripherals_and_software'
		| 'concrete_work_services'
		| 'construction_materials'
		| 'consulting_public_relations'
		| 'correspondence_schools'
		| 'cosmetic_stores'
		| 'counseling_services'
		| 'country_clubs'
		| 'courier_services'
		| 'court_costs'
		| 'credit_reporting_agencies'
		| 'cruise_lines'
		| 'dairy_products_stores'
		| 'dance_hall_studios_schools'
		| 'dating_escort_services'
		| 'dentists_orthodontists'
		| 'department_stores'
		| 'detective_agencies'
		| 'digital_goods_applications'
		| 'digital_goods_games'
		| 'digital_goods_large_volume'
		| 'digital_goods_media'
		| 'direct_marketing_catalog_merchant'
		| 'direct_marketing_combination_catalog_and_retail_merchant'
		| 'direct_marketing_inbound_telemarketing'
		| 'direct_marketing_insurance_services'
		| 'direct_marketing_other'
		| 'direct_marketing_outbound_telemarketing'
		| 'direct_marketing_subscription'
		| 'direct_marketing_travel'
		| 'discount_stores'
		| 'doctors'
		| 'door_to_door_sales'
		| 'drapery_window_covering_and_upholstery_stores'
		| 'drinking_places'
		| 'drug_stores_and_pharmacies'
		| 'drugs_drug_proprietaries_and_druggist_sundries'
		| 'dry_cleaners'
		| 'durable_goods'
		| 'duty_free_stores'
		| 'eating_places_restaurants'
		| 'educational_services'
		| 'electric_razor_stores'
		| 'electric_vehicle_charging'
		| 'electrical_parts_and_equipment'
		| 'electrical_services'
		| 'electronics_repair_shops'
		| 'electronics_stores'
		| 'elementary_secondary_schools'
		| 'emergency_services_gcas_visa_use_only'
		| 'employment_temp_agencies'
		| 'equipment_rental'
		| 'exterminating_services'
		| 'family_clothing_stores'
		| 'fast_food_restaurants'
		| 'financial_institutions'
		| 'fines_government_administrative_entities'
		| 'fireplace_fireplace_screens_and_accessories_stores'
		| 'floor_covering_stores'
		| 'florists'
		| 'florists_supplies_nursery_stock_and_flowers'
		| 'freezer_and_locker_meat_provisioners'
		| 'fuel_dealers_non_automotive'
		| 'funeral_services_crematories'
		| 'furniture_home_furnishings_and_equipment_stores_except_appliances'
		| 'furniture_repair_refinishing'
		| 'furriers_and_fur_shops'
		| 'general_services'
		| 'gift_card_novelty_and_souvenir_shops'
		| 'glass_paint_and_wallpaper_stores'
		| 'glassware_crystal_stores'
		| 'golf_courses_public'
		| 'government_licensed_horse_dog_racing_us_region_only'
		| 'government_licensed_online_casions_online_gambling_us_region_only'
		| 'government_owned_lotteries_non_us_region'
		| 'government_owned_lotteries_us_region_only'
		| 'government_services'
		| 'grocery_stores_supermarkets'
		| 'hardware_equipment_and_supplies'
		| 'hardware_stores'
		| 'health_and_beauty_spas'
		| 'hearing_aids_sales_and_supplies'
		| 'heating_plumbing_a_c'
		| 'hobby_toy_and_game_shops'
		| 'home_supply_warehouse_stores'
		| 'hospitals'
		| 'hotels_motels_and_resorts'
		| 'household_appliance_stores'
		| 'industrial_supplies'
		| 'information_retrieval_services'
		| 'insurance_default'
		| 'insurance_underwriting_premiums'
		| 'intra_company_purchases'
		| 'jewelry_stores_watches_clocks_and_silverware_stores'
		| 'landscaping_services'
		| 'laundries'
		| 'laundry_cleaning_services'
		| 'legal_services_attorneys'
		| 'luggage_and_leather_goods_stores'
		| 'lumber_building_materials_stores'
		| 'manual_cash_disburse'
		| 'marinas_service_and_supplies'
		| 'marketplaces'
		| 'masonry_stonework_and_plaster'
		| 'massage_parlors'
		| 'medical_and_dental_labs'
		| 'medical_dental_ophthalmic_and_hospital_equipment_and_supplies'
		| 'medical_services'
		| 'membership_organizations'
		| 'mens_and_boys_clothing_and_accessories_stores'
		| 'mens_womens_clothing_stores'
		| 'metal_service_centers'
		| 'miscellaneous'
		| 'miscellaneous_apparel_and_accessory_shops'
		| 'miscellaneous_auto_dealers'
		| 'miscellaneous_business_services'
		| 'miscellaneous_food_stores'
		| 'miscellaneous_general_merchandise'
		| 'miscellaneous_general_services'
		| 'miscellaneous_home_furnishing_specialty_stores'
		| 'miscellaneous_publishing_and_printing'
		| 'miscellaneous_recreation_services'
		| 'miscellaneous_repair_shops'
		| 'miscellaneous_specialty_retail'
		| 'mobile_home_dealers'
		| 'motion_picture_theaters'
		| 'motor_freight_carriers_and_trucking'
		| 'motor_homes_dealers'
		| 'motor_vehicle_supplies_and_new_parts'
		| 'motorcycle_shops_and_dealers'
		| 'motorcycle_shops_dealers'
		| 'music_stores_musical_instruments_pianos_and_sheet_music'
		| 'news_dealers_and_newsstands'
		| 'non_fi_money_orders'
		| 'non_fi_stored_value_card_purchase_load'
		| 'nondurable_goods'
		| 'nurseries_lawn_and_garden_supply_stores'
		| 'nursing_personal_care'
		| 'office_and_commercial_furniture'
		| 'opticians_eyeglasses'
		| 'optometrists_ophthalmologist'
		| 'orthopedic_goods_prosthetic_devices'
		| 'osteopaths'
		| 'package_stores_beer_wine_and_liquor'
		| 'paints_varnishes_and_supplies'
		| 'parking_lots_garages'
		| 'passenger_railways'
		| 'pawn_shops'
		| 'pet_shops_pet_food_and_supplies'
		| 'petroleum_and_petroleum_products'
		| 'photo_developing'
		| 'photographic_photocopy_microfilm_equipment_and_supplies'
		| 'photographic_studios'
		| 'picture_video_production'
		| 'piece_goods_notions_and_other_dry_goods'
		| 'plumbing_heating_equipment_and_supplies'
		| 'political_organizations'
		| 'postal_services_government_only'
		| 'precious_stones_and_metals_watches_and_jewelry'
		| 'professional_services'
		| 'public_warehousing_and_storage'
		| 'quick_copy_repro_and_blueprint'
		| 'railroads'
		| 'real_estate_agents_and_managers_rentals'
		| 'record_stores'
		| 'recreational_vehicle_rentals'
		| 'religious_goods_stores'
		| 'religious_organizations'
		| 'roofing_siding_sheet_metal'
		| 'secretarial_support_services'
		| 'security_brokers_dealers'
		| 'service_stations'
		| 'sewing_needlework_fabric_and_piece_goods_stores'
		| 'shoe_repair_hat_cleaning'
		| 'shoe_stores'
		| 'small_appliance_repair'
		| 'snowmobile_dealers'
		| 'special_trade_services'
		| 'specialty_cleaning'
		| 'sporting_goods_stores'
		| 'sporting_recreation_camps'
		| 'sports_and_riding_apparel_stores'
		| 'sports_clubs_fields'
		| 'stamp_and_coin_stores'
		| 'stationary_office_supplies_printing_and_writing_paper'
		| 'stationery_stores_office_and_school_supply_stores'
		| 'swimming_pools_sales'
		| 't_ui_travel_germany'
		| 'tailors_alterations'
		| 'tax_payments_government_agencies'
		| 'tax_preparation_services'
		| 'taxicabs_limousines'
		| 'telecommunication_equipment_and_telephone_sales'
		| 'telecommunication_services'
		| 'telegraph_services'
		| 'tent_and_awning_shops'
		| 'testing_laboratories'
		| 'theatrical_ticket_agencies'
		| 'timeshares'
		| 'tire_retreading_and_repair'
		| 'tolls_bridge_fees'
		| 'tourist_attractions_and_exhibits'
		| 'towing_services'
		| 'trailer_parks_campgrounds'
		| 'transportation_services'
		| 'travel_agencies_tour_operators'
		| 'truck_stop_iteration'
		| 'truck_utility_trailer_rentals'
		| 'typesetting_plate_making_and_related_services'
		| 'typewriter_stores'
		| 'u_s_federal_government_agencies_or_departments'
		| 'uniforms_commercial_clothing'
		| 'used_merchandise_and_secondhand_stores'
		| 'utilities'
		| 'variety_stores'
		| 'veterinary_services'
		| 'video_amusement_game_supplies'
		| 'video_game_arcades'
		| 'video_tape_rental_stores'
		| 'vocational_trade_schools'
		| 'watch_jewelry_repair'
		| 'welding_repair'
		| 'wholesale_clubs'
		| 'wig_and_toupee_stores'
		| 'wires_money_orders'
		| 'womens_accessory_and_specialty_shops'
		| 'womens_ready_to_wear_stores'
		| 'wrecking_and_salvage_yards'
		| (string & {})
		| null
	> | null;
	blocked_merchant_countries?: Array<string | null> | null;
	spending_limits?: Array<D.Out_issuing_cardholder_spending_limit | null> | null;
	spending_limits_currency?: string | null;
} & Record<string, unknown>;
export type Out_issuing_cardholder_card_issuing = {
	user_terms_acceptance?: D.Out_issuing_cardholder_user_terms_acceptance | null;
} & Record<string, unknown>;
export type Out_issuing_cardholder_company = {
	tax_id_provided?: boolean | null;
} & Record<string, unknown>;
export type Out_issuing_cardholder_id_document = {
	back?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	front?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
} & Record<string, unknown>;
export type Out_issuing_cardholder_individual = {
	card_issuing?: D.Out_issuing_cardholder_card_issuing | null;
	dob?: D.Out_issuing_cardholder_individual_dob | null;
	first_name?: string | null;
	last_name?: string | null;
	verification?: D.Out_issuing_cardholder_verification | null;
} & Record<string, unknown>;
export type Out_issuing_cardholder_individual_dob = {
	day?: number | null;
	month?: number | null;
	year?: number | null;
} & Record<string, unknown>;
export type Out_issuing_cardholder_requirements = {
	disabled_reason?:
		| (
				| 'listed'
				| 'rejected.listed'
				| 'requirements.past_due'
				| 'under_review'
				| (string & {})
		  )
		| null;
	past_due?: Array<
		| 'company.tax_id'
		| 'individual.card_issuing.user_terms_acceptance.date'
		| 'individual.card_issuing.user_terms_acceptance.ip'
		| 'individual.dob.day'
		| 'individual.dob.month'
		| 'individual.dob.year'
		| 'individual.first_name'
		| 'individual.last_name'
		| 'individual.verification.document'
		| (string & {})
		| null
	> | null;
} & Record<string, unknown>;
export type Out_issuing_cardholder_spending_limit = {
	amount?: number | null;
	categories?: Array<
		| 'ac_refrigeration_repair'
		| 'accounting_bookkeeping_services'
		| 'advertising_services'
		| 'agricultural_cooperative'
		| 'airlines_air_carriers'
		| 'airports_flying_fields'
		| 'ambulance_services'
		| 'amusement_parks_carnivals'
		| 'antique_reproductions'
		| 'antique_shops'
		| 'aquariums'
		| 'architectural_surveying_services'
		| 'art_dealers_and_galleries'
		| 'artists_supply_and_craft_shops'
		| 'auto_and_home_supply_stores'
		| 'auto_body_repair_shops'
		| 'auto_paint_shops'
		| 'auto_service_shops'
		| 'automated_cash_disburse'
		| 'automated_fuel_dispensers'
		| 'automobile_associations'
		| 'automotive_parts_and_accessories_stores'
		| 'automotive_tire_stores'
		| 'bail_and_bond_payments'
		| 'bakeries'
		| 'bands_orchestras'
		| 'barber_and_beauty_shops'
		| 'betting_casino_gambling'
		| 'bicycle_shops'
		| 'billiard_pool_establishments'
		| 'boat_dealers'
		| 'boat_rentals_and_leases'
		| 'book_stores'
		| 'books_periodicals_and_newspapers'
		| 'bowling_alleys'
		| 'bus_lines'
		| 'business_secretarial_schools'
		| 'buying_shopping_services'
		| 'cable_satellite_and_other_pay_television_and_radio'
		| 'camera_and_photographic_supply_stores'
		| 'candy_nut_and_confectionery_stores'
		| 'car_and_truck_dealers_new_used'
		| 'car_and_truck_dealers_used_only'
		| 'car_rental_agencies'
		| 'car_washes'
		| 'carpentry_services'
		| 'carpet_upholstery_cleaning'
		| 'caterers'
		| 'charitable_and_social_service_organizations_fundraising'
		| 'chemicals_and_allied_products'
		| 'child_care_services'
		| 'childrens_and_infants_wear_stores'
		| 'chiropodists_podiatrists'
		| 'chiropractors'
		| 'cigar_stores_and_stands'
		| 'civic_social_fraternal_associations'
		| 'cleaning_and_maintenance'
		| 'clothing_rental'
		| 'colleges_universities'
		| 'commercial_equipment'
		| 'commercial_footwear'
		| 'commercial_photography_art_and_graphics'
		| 'commuter_transport_and_ferries'
		| 'computer_network_services'
		| 'computer_programming'
		| 'computer_repair'
		| 'computer_software_stores'
		| 'computers_peripherals_and_software'
		| 'concrete_work_services'
		| 'construction_materials'
		| 'consulting_public_relations'
		| 'correspondence_schools'
		| 'cosmetic_stores'
		| 'counseling_services'
		| 'country_clubs'
		| 'courier_services'
		| 'court_costs'
		| 'credit_reporting_agencies'
		| 'cruise_lines'
		| 'dairy_products_stores'
		| 'dance_hall_studios_schools'
		| 'dating_escort_services'
		| 'dentists_orthodontists'
		| 'department_stores'
		| 'detective_agencies'
		| 'digital_goods_applications'
		| 'digital_goods_games'
		| 'digital_goods_large_volume'
		| 'digital_goods_media'
		| 'direct_marketing_catalog_merchant'
		| 'direct_marketing_combination_catalog_and_retail_merchant'
		| 'direct_marketing_inbound_telemarketing'
		| 'direct_marketing_insurance_services'
		| 'direct_marketing_other'
		| 'direct_marketing_outbound_telemarketing'
		| 'direct_marketing_subscription'
		| 'direct_marketing_travel'
		| 'discount_stores'
		| 'doctors'
		| 'door_to_door_sales'
		| 'drapery_window_covering_and_upholstery_stores'
		| 'drinking_places'
		| 'drug_stores_and_pharmacies'
		| 'drugs_drug_proprietaries_and_druggist_sundries'
		| 'dry_cleaners'
		| 'durable_goods'
		| 'duty_free_stores'
		| 'eating_places_restaurants'
		| 'educational_services'
		| 'electric_razor_stores'
		| 'electric_vehicle_charging'
		| 'electrical_parts_and_equipment'
		| 'electrical_services'
		| 'electronics_repair_shops'
		| 'electronics_stores'
		| 'elementary_secondary_schools'
		| 'emergency_services_gcas_visa_use_only'
		| 'employment_temp_agencies'
		| 'equipment_rental'
		| 'exterminating_services'
		| 'family_clothing_stores'
		| 'fast_food_restaurants'
		| 'financial_institutions'
		| 'fines_government_administrative_entities'
		| 'fireplace_fireplace_screens_and_accessories_stores'
		| 'floor_covering_stores'
		| 'florists'
		| 'florists_supplies_nursery_stock_and_flowers'
		| 'freezer_and_locker_meat_provisioners'
		| 'fuel_dealers_non_automotive'
		| 'funeral_services_crematories'
		| 'furniture_home_furnishings_and_equipment_stores_except_appliances'
		| 'furniture_repair_refinishing'
		| 'furriers_and_fur_shops'
		| 'general_services'
		| 'gift_card_novelty_and_souvenir_shops'
		| 'glass_paint_and_wallpaper_stores'
		| 'glassware_crystal_stores'
		| 'golf_courses_public'
		| 'government_licensed_horse_dog_racing_us_region_only'
		| 'government_licensed_online_casions_online_gambling_us_region_only'
		| 'government_owned_lotteries_non_us_region'
		| 'government_owned_lotteries_us_region_only'
		| 'government_services'
		| 'grocery_stores_supermarkets'
		| 'hardware_equipment_and_supplies'
		| 'hardware_stores'
		| 'health_and_beauty_spas'
		| 'hearing_aids_sales_and_supplies'
		| 'heating_plumbing_a_c'
		| 'hobby_toy_and_game_shops'
		| 'home_supply_warehouse_stores'
		| 'hospitals'
		| 'hotels_motels_and_resorts'
		| 'household_appliance_stores'
		| 'industrial_supplies'
		| 'information_retrieval_services'
		| 'insurance_default'
		| 'insurance_underwriting_premiums'
		| 'intra_company_purchases'
		| 'jewelry_stores_watches_clocks_and_silverware_stores'
		| 'landscaping_services'
		| 'laundries'
		| 'laundry_cleaning_services'
		| 'legal_services_attorneys'
		| 'luggage_and_leather_goods_stores'
		| 'lumber_building_materials_stores'
		| 'manual_cash_disburse'
		| 'marinas_service_and_supplies'
		| 'marketplaces'
		| 'masonry_stonework_and_plaster'
		| 'massage_parlors'
		| 'medical_and_dental_labs'
		| 'medical_dental_ophthalmic_and_hospital_equipment_and_supplies'
		| 'medical_services'
		| 'membership_organizations'
		| 'mens_and_boys_clothing_and_accessories_stores'
		| 'mens_womens_clothing_stores'
		| 'metal_service_centers'
		| 'miscellaneous'
		| 'miscellaneous_apparel_and_accessory_shops'
		| 'miscellaneous_auto_dealers'
		| 'miscellaneous_business_services'
		| 'miscellaneous_food_stores'
		| 'miscellaneous_general_merchandise'
		| 'miscellaneous_general_services'
		| 'miscellaneous_home_furnishing_specialty_stores'
		| 'miscellaneous_publishing_and_printing'
		| 'miscellaneous_recreation_services'
		| 'miscellaneous_repair_shops'
		| 'miscellaneous_specialty_retail'
		| 'mobile_home_dealers'
		| 'motion_picture_theaters'
		| 'motor_freight_carriers_and_trucking'
		| 'motor_homes_dealers'
		| 'motor_vehicle_supplies_and_new_parts'
		| 'motorcycle_shops_and_dealers'
		| 'motorcycle_shops_dealers'
		| 'music_stores_musical_instruments_pianos_and_sheet_music'
		| 'news_dealers_and_newsstands'
		| 'non_fi_money_orders'
		| 'non_fi_stored_value_card_purchase_load'
		| 'nondurable_goods'
		| 'nurseries_lawn_and_garden_supply_stores'
		| 'nursing_personal_care'
		| 'office_and_commercial_furniture'
		| 'opticians_eyeglasses'
		| 'optometrists_ophthalmologist'
		| 'orthopedic_goods_prosthetic_devices'
		| 'osteopaths'
		| 'package_stores_beer_wine_and_liquor'
		| 'paints_varnishes_and_supplies'
		| 'parking_lots_garages'
		| 'passenger_railways'
		| 'pawn_shops'
		| 'pet_shops_pet_food_and_supplies'
		| 'petroleum_and_petroleum_products'
		| 'photo_developing'
		| 'photographic_photocopy_microfilm_equipment_and_supplies'
		| 'photographic_studios'
		| 'picture_video_production'
		| 'piece_goods_notions_and_other_dry_goods'
		| 'plumbing_heating_equipment_and_supplies'
		| 'political_organizations'
		| 'postal_services_government_only'
		| 'precious_stones_and_metals_watches_and_jewelry'
		| 'professional_services'
		| 'public_warehousing_and_storage'
		| 'quick_copy_repro_and_blueprint'
		| 'railroads'
		| 'real_estate_agents_and_managers_rentals'
		| 'record_stores'
		| 'recreational_vehicle_rentals'
		| 'religious_goods_stores'
		| 'religious_organizations'
		| 'roofing_siding_sheet_metal'
		| 'secretarial_support_services'
		| 'security_brokers_dealers'
		| 'service_stations'
		| 'sewing_needlework_fabric_and_piece_goods_stores'
		| 'shoe_repair_hat_cleaning'
		| 'shoe_stores'
		| 'small_appliance_repair'
		| 'snowmobile_dealers'
		| 'special_trade_services'
		| 'specialty_cleaning'
		| 'sporting_goods_stores'
		| 'sporting_recreation_camps'
		| 'sports_and_riding_apparel_stores'
		| 'sports_clubs_fields'
		| 'stamp_and_coin_stores'
		| 'stationary_office_supplies_printing_and_writing_paper'
		| 'stationery_stores_office_and_school_supply_stores'
		| 'swimming_pools_sales'
		| 't_ui_travel_germany'
		| 'tailors_alterations'
		| 'tax_payments_government_agencies'
		| 'tax_preparation_services'
		| 'taxicabs_limousines'
		| 'telecommunication_equipment_and_telephone_sales'
		| 'telecommunication_services'
		| 'telegraph_services'
		| 'tent_and_awning_shops'
		| 'testing_laboratories'
		| 'theatrical_ticket_agencies'
		| 'timeshares'
		| 'tire_retreading_and_repair'
		| 'tolls_bridge_fees'
		| 'tourist_attractions_and_exhibits'
		| 'towing_services'
		| 'trailer_parks_campgrounds'
		| 'transportation_services'
		| 'travel_agencies_tour_operators'
		| 'truck_stop_iteration'
		| 'truck_utility_trailer_rentals'
		| 'typesetting_plate_making_and_related_services'
		| 'typewriter_stores'
		| 'u_s_federal_government_agencies_or_departments'
		| 'uniforms_commercial_clothing'
		| 'used_merchandise_and_secondhand_stores'
		| 'utilities'
		| 'variety_stores'
		| 'veterinary_services'
		| 'video_amusement_game_supplies'
		| 'video_game_arcades'
		| 'video_tape_rental_stores'
		| 'vocational_trade_schools'
		| 'watch_jewelry_repair'
		| 'welding_repair'
		| 'wholesale_clubs'
		| 'wig_and_toupee_stores'
		| 'wires_money_orders'
		| 'womens_accessory_and_specialty_shops'
		| 'womens_ready_to_wear_stores'
		| 'wrecking_and_salvage_yards'
		| (string & {})
		| null
	> | null;
	interval?:
		| 'all_time'
		| 'daily'
		| 'monthly'
		| 'per_authorization'
		| 'weekly'
		| 'yearly'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_issuing_cardholder_user_terms_acceptance = {
	date?: number | null;
	ip?: string | null;
	user_agent?: string | null;
} & Record<string, unknown>;
export type Out_issuing_cardholder_verification = {
	document?: D.Out_issuing_cardholder_id_document | null;
} & Record<string, unknown>;
export type Out_issuing_dispute_canceled_evidence = {
	additional_documentation?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	canceled_at?: number | null;
	cancellation_policy_provided?: boolean | null;
	cancellation_reason?: string | null;
	expected_at?: number | null;
	explanation?: string | null;
	product_description?: string | null;
	product_type?: ('merchandise' | 'service' | (string & {})) | null;
	return_status?: ('merchant_rejected' | 'successful' | (string & {})) | null;
	returned_at?: number | null;
} & Record<string, unknown>;
export type Out_issuing_dispute_duplicate_evidence = {
	additional_documentation?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	card_statement?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	cash_receipt?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	check_image?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	explanation?: string | null;
	original_transaction?: string | null;
} & Record<string, unknown>;
export type Out_issuing_dispute_evidence = {
	canceled?: D.Out_issuing_dispute_canceled_evidence | null;
	duplicate?: D.Out_issuing_dispute_duplicate_evidence | null;
	fraudulent?: D.Out_issuing_dispute_fraudulent_evidence | null;
	merchandise_not_as_described?: D.Out_issuing_dispute_merchandise_not_as_described_evidence | null;
	no_valid_authorization?: D.Out_issuing_dispute_no_valid_authorization_evidence | null;
	not_received?: D.Out_issuing_dispute_not_received_evidence | null;
	other?: D.Out_issuing_dispute_other_evidence | null;
	reason?:
		| 'canceled'
		| 'duplicate'
		| 'fraudulent'
		| 'merchandise_not_as_described'
		| 'no_valid_authorization'
		| 'not_received'
		| 'other'
		| 'service_not_as_described'
		| (string & {})
		| null;
	service_not_as_described?: D.Out_issuing_dispute_service_not_as_described_evidence | null;
} & Record<string, unknown>;
export type Out_issuing_dispute_fraudulent_evidence = {
	additional_documentation?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	explanation?: string | null;
} & Record<string, unknown>;
export type Out_issuing_dispute_merchandise_not_as_described_evidence = {
	additional_documentation?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	explanation?: string | null;
	received_at?: number | null;
	return_description?: string | null;
	return_status?: ('merchant_rejected' | 'successful' | (string & {})) | null;
	returned_at?: number | null;
} & Record<string, unknown>;
export type Out_issuing_dispute_no_valid_authorization_evidence = {
	additional_documentation?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	explanation?: string | null;
} & Record<string, unknown>;
export type Out_issuing_dispute_not_received_evidence = {
	additional_documentation?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	expected_at?: number | null;
	explanation?: string | null;
	product_description?: string | null;
	product_type?: ('merchandise' | 'service' | (string & {})) | null;
} & Record<string, unknown>;
export type Out_issuing_dispute_other_evidence = {
	additional_documentation?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	explanation?: string | null;
	product_description?: string | null;
	product_type?: ('merchandise' | 'service' | (string & {})) | null;
} & Record<string, unknown>;
export type Out_issuing_dispute_service_not_as_described_evidence = {
	additional_documentation?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	canceled_at?: number | null;
	cancellation_reason?: string | null;
	explanation?: string | null;
	received_at?: number | null;
} & Record<string, unknown>;
export type Out_issuing_dispute_treasury = {
	debit_reversal?: string | null;
	received_debit?: string | null;
} & Record<string, unknown>;
export type Out_issuing_network_token_address = {
	line1?: string | null;
	postal_code?: string | null;
} & Record<string, unknown>;
export type Out_issuing_network_token_device = {
	device_fingerprint?: string | null;
	ip_address?: string | null;
	location?: string | null;
	name?: string | null;
	phone_number?: string | null;
	type?: 'other' | 'phone' | 'watch' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_issuing_network_token_mastercard = {
	card_reference_id?: string | null;
	token_reference_id?: string | null;
	token_requestor_id?: string | null;
	token_requestor_name?: string | null;
} & Record<string, unknown>;
export type Out_issuing_network_token_network_data = {
	device?: D.Out_issuing_network_token_device | null;
	mastercard?: D.Out_issuing_network_token_mastercard | null;
	type?: 'mastercard' | 'visa' | (string & {}) | null;
	visa?: D.Out_issuing_network_token_visa | null;
	wallet_provider?: D.Out_issuing_network_token_wallet_provider | null;
} & Record<string, unknown>;
export type Out_issuing_network_token_visa = {
	card_reference_id?: string | null;
	token_reference_id?: string | null;
	token_requestor_id?: string | null;
	token_risk_score?: string | null;
} & Record<string, unknown>;
export type Out_issuing_network_token_wallet_provider = {
	account_id?: string | null;
	account_trust_score?: number | null;
	card_number_source?:
		| 'app'
		| 'manual'
		| 'on_file'
		| 'other'
		| (string & {})
		| null;
	cardholder_address?: D.Out_issuing_network_token_address | null;
	cardholder_name?: string | null;
	device_trust_score?: number | null;
	hashed_account_email_address?: string | null;
	reason_codes?: Array<
		| 'account_card_too_new'
		| 'account_recently_changed'
		| 'account_too_new'
		| 'account_too_new_since_launch'
		| 'additional_device'
		| 'data_expired'
		| 'defer_id_v_decision'
		| 'device_recently_lost'
		| 'good_activity_history'
		| 'has_suspended_tokens'
		| 'high_risk'
		| 'inactive_account'
		| 'long_account_tenure'
		| 'low_account_score'
		| 'low_device_score'
		| 'low_phone_number_score'
		| 'network_service_error'
		| 'outside_home_territory'
		| 'provisioning_cardholder_mismatch'
		| 'provisioning_device_and_cardholder_mismatch'
		| 'provisioning_device_mismatch'
		| 'same_device_no_prior_authentication'
		| 'same_device_successful_prior_authentication'
		| 'software_update'
		| 'suspicious_activity'
		| 'too_many_different_cardholders'
		| 'too_many_recent_attempts'
		| 'too_many_recent_tokens'
		| (string & {})
		| null
	> | null;
	suggested_decision?:
		| 'approve'
		| 'decline'
		| 'require_auth'
		| (string & {})
		| null;
	suggested_decision_version?: string | null;
} & Record<string, unknown>;
export type Out_issuing_personalization_design_carrier_text = {
	footer_body?: string | null;
	footer_title?: string | null;
	header_body?: string | null;
	header_title?: string | null;
} & Record<string, unknown>;
export type Out_issuing_personalization_design_preferences = {
	is_default?: boolean | null;
	is_platform_default?: boolean | null;
} & Record<string, unknown>;
export type Out_issuing_personalization_design_rejection_reasons = {
	card_logo?: Array<
		| 'geographic_location'
		| 'inappropriate'
		| 'network_name'
		| 'non_binary_image'
		| 'non_fiat_currency'
		| 'other'
		| 'other_entity'
		| 'promotional_material'
		| (string & {})
		| null
	> | null;
	carrier_text?: Array<
		| 'geographic_location'
		| 'inappropriate'
		| 'network_name'
		| 'non_fiat_currency'
		| 'other'
		| 'other_entity'
		| 'promotional_material'
		| (string & {})
		| null
	> | null;
} & Record<string, unknown>;
export type Out_issuing_physical_bundle_features = {
	card_logo?: 'optional' | 'required' | 'unsupported' | (string & {}) | null;
	carrier_text?: 'optional' | 'required' | 'unsupported' | (string & {}) | null;
	second_line?: 'optional' | 'required' | 'unsupported' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_issuing_transaction_amount_details = {
	atm_fee?: number | null;
	cashback_amount?: number | null;
} & Record<string, unknown>;
export type Out_issuing_transaction_fleet_cardholder_prompt_data = {
	driver_id?: string | null;
	odometer?: number | null;
	unspecified_id?: string | null;
	user_id?: string | null;
	vehicle_number?: string | null;
} & Record<string, unknown>;
export type Out_issuing_transaction_fleet_data = {
	cardholder_prompt_data?: D.Out_issuing_transaction_fleet_cardholder_prompt_data | null;
	purchase_type?: string | null;
	reported_breakdown?: D.Out_issuing_transaction_fleet_reported_breakdown | null;
	service_type?: string | null;
} & Record<string, unknown>;
export type Out_issuing_transaction_fleet_fuel_price_data = {
	gross_amount_decimal?: string | null;
} & Record<string, unknown>;
export type Out_issuing_transaction_fleet_non_fuel_price_data = {
	gross_amount_decimal?: string | null;
} & Record<string, unknown>;
export type Out_issuing_transaction_fleet_reported_breakdown = {
	fuel?: D.Out_issuing_transaction_fleet_fuel_price_data | null;
	non_fuel?: D.Out_issuing_transaction_fleet_non_fuel_price_data | null;
	tax?: D.Out_issuing_transaction_fleet_tax_data | null;
} & Record<string, unknown>;
export type Out_issuing_transaction_fleet_tax_data = {
	local_amount_decimal?: string | null;
	national_amount_decimal?: string | null;
} & Record<string, unknown>;
export type Out_issuing_transaction_flight_data = {
	departure_at?: number | null;
	passenger_name?: string | null;
	refundable?: boolean | null;
	segments?: Array<D.Out_issuing_transaction_flight_data_leg | null> | null;
	travel_agency?: string | null;
} & Record<string, unknown>;
export type Out_issuing_transaction_flight_data_leg = {
	arrival_airport_code?: string | null;
	carrier?: string | null;
	departure_airport_code?: string | null;
	flight_number?: string | null;
	service_class?: string | null;
	stopover_allowed?: boolean | null;
} & Record<string, unknown>;
export type Out_issuing_transaction_fuel_data = {
	industry_product_code?: string | null;
	quantity_decimal?: string | null;
	type?: string | null;
	unit?: string | null;
	unit_cost_decimal?: string | null;
} & Record<string, unknown>;
export type Out_issuing_transaction_lodging_data = {
	check_in_at?: number | null;
	nights?: number | null;
} & Record<string, unknown>;
export type Out_issuing_transaction_network_data = {
	authorization_code?: string | null;
	processing_date?: string | null;
	transaction_id?: string | null;
} & Record<string, unknown>;
export type Out_issuing_transaction_purchase_details = {
	fleet?: D.Out_issuing_transaction_fleet_data | null;
	flight?: D.Out_issuing_transaction_flight_data | null;
	fuel?: D.Out_issuing_transaction_fuel_data | null;
	lodging?: D.Out_issuing_transaction_lodging_data | null;
	receipt?: Array<D.Out_issuing_transaction_receipt_data | null> | null;
	reference?: string | null;
} & Record<string, unknown>;
export type Out_issuing_transaction_receipt_data = {
	description?: string | null;
	quantity?: number | null;
	total?: number | null;
	unit_cost?: number | null;
} & Record<string, unknown>;
export type Out_issuing_transaction_treasury = {
	received_credit?: string | null;
	received_debit?: string | null;
} & Record<string, unknown>;
export type Out_item = {
	adjustable_quantity?: D.Out_line_items_adjustable_quantity | null;
	amount_discount?: number | null;
	amount_subtotal?: number | null;
	amount_tax?: number | null;
	amount_total?: number | null;
	currency?: string | null;
	description?: string | null;
	discounts?: Array<D.Out_line_items_discount_amount | null> | null;
	id?: string | null;
	metadata?: Record<string, string> | null;
	object?: 'item' | (string & {}) | null;
	price?: D.Out_price | null;
	quantity?: number | null;
	taxes?: Array<D.Out_line_items_tax_amount | null> | null;
} & Record<string, unknown>;
export type Out_klarna_address = {
	country?: string | null;
} & Record<string, unknown>;
export type Out_klarna_payer_details = {
	address?: D.Out_klarna_address | null;
} & Record<string, unknown>;
export type Out_legal_entity_company = {
	address?: D.Out_address | null;
	address_kana?: D.Out_legal_entity_japan_address | null;
	address_kanji?: D.Out_legal_entity_japan_address | null;
	administrative_address?: D.Out_address | null;
	directors_provided?: boolean | null;
	directorship_declaration?: D.Out_legal_entity_directorship_declaration | null;
	executives_provided?: boolean | null;
	export_license_id?: string | null;
	export_purpose_code?: string | null;
	name?: string | null;
	name_kana?: string | null;
	name_kanji?: string | null;
	owners_provided?: boolean | null;
	ownership_declaration?: D.Out_legal_entity_ubo_declaration | null;
	ownership_exemption_reason?:
		| 'qualified_entity_exceeds_ownership_threshold'
		| 'qualifies_as_financial_institution'
		| (string & {})
		| null;
	phone?: string | null;
	physical_address?: D.Out_address | null;
	principal_place_of_business?: D.Out_address | null;
	registration_date?: D.Out_legal_entity_registration_date | null;
	representative_declaration?: D.Out_legal_entity_representative_declaration | null;
	structure?:
		| 'free_zone_establishment'
		| 'free_zone_llc'
		| 'government_instrumentality'
		| 'governmental_unit'
		| 'incorporated_non_profit'
		| 'incorporated_partnership'
		| 'limited_liability_partnership'
		| 'llc'
		| 'multi_member_llc'
		| 'private_company'
		| 'private_corporation'
		| 'private_partnership'
		| 'public_company'
		| 'public_corporation'
		| 'public_partnership'
		| 'registered_charity'
		| 'single_member_llc'
		| 'sole_establishment'
		| 'sole_proprietorship'
		| 'tax_exempt_government_instrumentality'
		| 'unincorporated_association'
		| 'unincorporated_non_profit'
		| 'unincorporated_partnership'
		| (string & {})
		| null;
	tax_id_provided?: boolean | null;
	tax_id_registrar?: string | null;
	vat_id_provided?: boolean | null;
	verification?: D.Out_legal_entity_company_verification | null;
} & Record<string, unknown>;
export type Out_legal_entity_company_verification = {
	document?: D.Out_legal_entity_company_verification_document | null;
} & Record<string, unknown>;
export type Out_legal_entity_company_verification_document = {
	back?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	details?: string | null;
	details_code?: string | null;
	front?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
} & Record<string, unknown>;
export type Out_legal_entity_directorship_declaration = {
	date?: number | null;
	ip?: string | null;
	user_agent?: string | null;
} & Record<string, unknown>;
export type Out_legal_entity_dob = {
	day?: number | null;
	month?: number | null;
	year?: number | null;
} & Record<string, unknown>;
export type Out_legal_entity_japan_address = {
	city?: string | null;
	country?: string | null;
	line1?: string | null;
	line2?: string | null;
	postal_code?: string | null;
	state?: string | null;
	town?: string | null;
} & Record<string, unknown>;
export type Out_legal_entity_person_verification = {
	additional_document?: D.Out_legal_entity_person_verification_document | null;
	details?: string | null;
	details_code?: string | null;
	document?: D.Out_legal_entity_person_verification_document | null;
	status?: string | null;
} & Record<string, unknown>;
export type Out_legal_entity_person_verification_document = {
	back?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	details?: string | null;
	details_code?: string | null;
	front?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
} & Record<string, unknown>;
export type Out_legal_entity_registration_date = {
	day?: number | null;
	month?: number | null;
	year?: number | null;
} & Record<string, unknown>;
export type Out_legal_entity_representative_declaration = {
	date?: number | null;
	ip?: string | null;
	user_agent?: string | null;
} & Record<string, unknown>;
export type Out_legal_entity_ubo_declaration = {
	date?: number | null;
	ip?: string | null;
	user_agent?: string | null;
} & Record<string, unknown>;
export type Out_level3 = {
	customer_reference?: string | null;
	line_items?: Array<D.Out_level3_line_items | null> | null;
	merchant_reference?: string | null;
	shipping_address_zip?: string | null;
	shipping_amount?: number | null;
	shipping_from_zip?: string | null;
} & Record<string, unknown>;
export type Out_level3_line_items = {
	discount_amount?: number | null;
	product_code?: string | null;
	product_description?: string | null;
	quantity?: number | null;
	tax_amount?: number | null;
	unit_cost?: number | null;
} & Record<string, unknown>;
export type Out_line_item = {
	amount?: number | null;
	currency?: string | null;
	description?: string | null;
	discount_amounts?: Array<D.Out_discounts_resource_discount_amount | null> | null;
	discountable?: boolean | null;
	discounts?: Array<
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	id?: string | null;
	invoice?: string | null;
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	object?: 'line_item' | (string & {}) | null;
	parent?: D.Out_billing_bill_resource_invoicing_lines_parents_invoice_line_item_parent | null;
	period?: D.Out_invoice_line_item_period | null;
	pretax_credit_amounts?: Array<D.Out_invoices_resource_pretax_credit_amount | null> | null;
	pricing?: D.Out_billing_bill_resource_invoicing_pricing_pricing | null;
	quantity?: number | null;
	quantity_decimal?: string | null;
	subscription?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	subtotal?: number | null;
	taxes?: Array<D.Out_billing_bill_resource_invoicing_taxes_tax | null> | null;
} & Record<string, unknown>;
export type Out_line_items_adjustable_quantity = {
	enabled?: boolean | null;
	maximum?: number | null;
	minimum?: number | null;
} & Record<string, unknown>;
export type Out_line_items_discount_amount = {
	amount?: number | null;
	discount?: D.Out_discount | null;
} & Record<string, unknown>;
export type Out_line_items_tax_amount = {
	amount?: number | null;
	rate?: D.Out_tax_rate | null;
	taxability_reason?:
		| (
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
		  )
		| null;
	taxable_amount?: number | null;
} & Record<string, unknown>;
export type Out_linked_account_options_common = {
	filters?: D.Out_payment_flows_private_payment_methods_financial_connections_common_linked_account_options_filters | null;
	permissions?: Array<
		| 'balances'
		| 'ownership'
		| 'payment_method'
		| 'transactions'
		| (string & {})
		| null
	> | null;
	prefetch?: Array<
		'balances' | 'ownership' | 'transactions' | (string & {}) | null
	> | null;
	return_url?: string | null;
} & Record<string, unknown>;
export type Out_login_link = {
	created?: number | null;
	object?: 'login_link' | (string & {}) | null;
	url?: string | null;
} & Record<string, unknown>;
export type Out_mandate = {
	customer_acceptance?: D.Out_customer_acceptance | null;
	id?: string | null;
	livemode?: boolean | null;
	multi_use?: D.Out_mandate_multi_use | null;
	object?: 'mandate' | (string & {}) | null;
	on_behalf_of?: string | null;
	payment_method?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	payment_method_details?: D.Out_mandate_payment_method_details | null;
	single_use?: D.Out_mandate_single_use | null;
	status?: 'active' | 'inactive' | 'pending' | (string & {}) | null;
	type?: 'multi_use' | 'single_use' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_mandate_acss_debit = {
	default_for?: Array<'invoice' | 'subscription' | (string & {}) | null> | null;
	interval_description?: string | null;
	payment_schedule?:
		| 'combined'
		| 'interval'
		| 'sporadic'
		| (string & {})
		| null;
	transaction_type?: 'business' | 'personal' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_mandate_amazon_pay = Record<string, unknown>;
export type Out_mandate_au_becs_debit = {
	url?: string | null;
} & Record<string, unknown>;
export type Out_mandate_bacs_debit = {
	display_name?: string | null;
	network_status?:
		| 'accepted'
		| 'pending'
		| 'refused'
		| 'revoked'
		| (string & {})
		| null;
	reference?: string | null;
	revocation_reason?:
		| (
				| 'account_closed'
				| 'bank_account_restricted'
				| 'bank_ownership_changed'
				| 'could_not_process'
				| 'debit_not_authorized'
				| (string & {})
		  )
		| null;
	service_user_number?: string | null;
	url?: string | null;
} & Record<string, unknown>;
export type Out_mandate_blik = {
	expires_at?: number | null;
	type?: 'off_session' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_mandate_cashapp = Record<string, unknown>;
export type Out_mandate_kakao_pay = Record<string, unknown>;
export type Out_mandate_klarna = Record<string, unknown>;
export type Out_mandate_kr_card = Record<string, unknown>;
export type Out_mandate_link = Record<string, unknown>;
export type Out_mandate_multi_use = {
	amount?: number | null;
	currency?: string | null;
} & Record<string, unknown>;
export type Out_mandate_naver_pay = Record<string, unknown>;
export type Out_mandate_nz_bank_account = Record<string, unknown>;
export type Out_mandate_options_payto = {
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
export type Out_mandate_options_upi = {
	amount?: number | null;
	amount_type?: ('fixed' | 'maximum' | (string & {})) | null;
	description?: string | null;
	end_date?: number | null;
} & Record<string, unknown>;
export type Out_mandate_payment_method_details = {
	acss_debit?: D.Out_mandate_acss_debit | null;
	amazon_pay?: D.Out_mandate_amazon_pay | null;
	au_becs_debit?: D.Out_mandate_au_becs_debit | null;
	bacs_debit?: D.Out_mandate_bacs_debit | null;
	blik?: D.Out_mandate_blik | null;
	card?: D.Out_card_mandate_payment_method_details | null;
	cashapp?: D.Out_mandate_cashapp | null;
	kakao_pay?: D.Out_mandate_kakao_pay | null;
	klarna?: D.Out_mandate_klarna | null;
	kr_card?: D.Out_mandate_kr_card | null;
	link?: D.Out_mandate_link | null;
	naver_pay?: D.Out_mandate_naver_pay | null;
	nz_bank_account?: D.Out_mandate_nz_bank_account | null;
	paypal?: D.Out_mandate_paypal | null;
	payto?: D.Out_mandate_payto | null;
	pix?: D.Out_mandate_pix | null;
	revolut_pay?: D.Out_mandate_revolut_pay | null;
	sepa_debit?: D.Out_mandate_sepa_debit | null;
	twint?: D.Out_mandate_twint | null;
	type?: string | null;
	upi?: D.Out_mandate_upi | null;
	us_bank_account?: D.Out_mandate_us_bank_account | null;
} & Record<string, unknown>;
export type Out_mandate_paypal = {
	billing_agreement_id?: string | null;
	payer_id?: string | null;
} & Record<string, unknown>;
export type Out_mandate_payto = {
	amount?: number | null;
	amount_type?: 'fixed' | 'maximum' | (string & {}) | null;
	end_date?: string | null;
	payment_schedule?:
		| 'adhoc'
		| 'annual'
		| 'daily'
		| 'fortnightly'
		| 'monthly'
		| 'quarterly'
		| 'semi_annual'
		| 'weekly'
		| (string & {})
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
export type Out_mandate_pix = {
	amount_includes_iof?: 'always' | 'never' | (string & {}) | null;
	amount_type?: 'fixed' | 'maximum' | (string & {}) | null;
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
export type Out_mandate_revolut_pay = Record<string, unknown>;
export type Out_mandate_sepa_debit = {
	reference?: string | null;
	url?: string | null;
} & Record<string, unknown>;
export type Out_mandate_single_use = {
	amount?: number | null;
	currency?: string | null;
} & Record<string, unknown>;
export type Out_mandate_twint = Record<string, unknown>;
export type Out_mandate_upi = {
	amount?: number | null;
	amount_type?: ('fixed' | 'maximum' | (string & {})) | null;
	description?: string | null;
	end_date?: number | null;
} & Record<string, unknown>;
export type Out_mandate_us_bank_account = {
	collection_method?: 'paper' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_networks = {
	available?: Array<string | null> | null;
	preferred?: string | null;
} & Record<string, unknown>;
export type Out_notification_event_data = {
	object?: Record<string, unknown> | null;
	previous_attributes?: Record<string, unknown> | null;
} & Record<string, unknown>;
export type Out_notification_event_request = {
	id?: string | null;
	idempotency_key?: string | null;
} & Record<string, unknown>;
export type Out_offline_acceptance = Record<string, unknown>;
export type Out_online_acceptance = {
	ip_address?: string | null;
	user_agent?: string | null;
} & Record<string, unknown>;
export type Out_outbound_payments_payment_method_details = {
	billing_details?: D.Out_treasury_shared_resource_billing_details | null;
	financial_account?: D.Out_outbound_payments_payment_method_details_financial_account | null;
	type?: 'financial_account' | 'us_bank_account' | (string & {}) | null;
	us_bank_account?: D.Out_outbound_payments_payment_method_details_us_bank_account | null;
} & Record<string, unknown>;
export type Out_outbound_payments_payment_method_details_financial_account = {
	id?: string | null;
	network?: 'stripe' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_outbound_payments_payment_method_details_us_bank_account = {
	account_holder_type?: ('company' | 'individual' | (string & {})) | null;
	account_type?: ('checking' | 'savings' | (string & {})) | null;
	bank_name?: string | null;
	fingerprint?: string | null;
	last4?: string | null;
	mandate?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	network?: 'ach' | 'us_domestic_wire' | (string & {}) | null;
	routing_number?: string | null;
} & Record<string, unknown>;
export type Out_outbound_transfers_payment_method_details = {
	billing_details?: D.Out_treasury_shared_resource_billing_details | null;
	financial_account?: D.Out_outbound_transfers_payment_method_details_financial_account | null;
	type?: 'financial_account' | 'us_bank_account' | (string & {}) | null;
	us_bank_account?: D.Out_outbound_transfers_payment_method_details_us_bank_account | null;
} & Record<string, unknown>;
export type Out_outbound_transfers_payment_method_details_financial_account = {
	id?: string | null;
	network?: 'stripe' | (string & {}) | null;
} & Record<string, unknown>;
export type Out_outbound_transfers_payment_method_details_us_bank_account = {
	account_holder_type?: ('company' | 'individual' | (string & {})) | null;
	account_type?: ('checking' | 'savings' | (string & {})) | null;
	bank_name?: string | null;
	fingerprint?: string | null;
	last4?: string | null;
	mandate?:
		| string
		| ({
				id?: string | null;
				object?: string | null;
		  } & Record<string, unknown>)
		| null;
	network?: 'ach' | 'us_domestic_wire' | (string & {}) | null;
	routing_number?: string | null;
} & Record<string, unknown>;
export type Out_package_dimensions = {
	height?: number | null;
	length?: number | null;
	weight?: number | null;
	width?: number | null;
} & Record<string, unknown>;
export type Out_payment_attempt_record = {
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
	livemode?: boolean | null;
	metadata?: Record<string, string> | null;
	object?: 'payment_attempt_record' | (string & {}) | null;
	payment_method_details?: D.Out_payments_primitives_payment_records_resource_payment_method_details | null;
	payment_record?: string | null;
	processor_details?: D.Out_payments_primitives_payment_records_resource_processor_details | null;
	reported_by?: 'self' | 'stripe' | (string & {}) | null;
	shipping_details?: D.Out_payments_primitives_payment_records_resource_shipping_details | null;
} & Record<string, unknown>;
export type Out_payment_data = {
	description?: string | null;
	metadata?: Record<string, string> | null;
} & Record<string, unknown>;
export type Out_payment_flows_amount_details = {
	discount_amount?: number | null;
	error?: D.Out_payment_flows_amount_details_resource_error | null;
	line_items?:
		| ({
				data?: Array<D.Out_payment_intent_amount_details_line_item | null> | null;
				has_more?: boolean | null;
				object?: 'list' | (string & {}) | null;
				url?: string | null;
		  } & Record<string, unknown>)
		| null;
	shipping?: D.Out_payment_flows_amount_details_resource_shipping | null;
	tax?: D.Out_payment_flows_amount_details_resource_tax | null;
	tip?: D.Out_payment_flows_amount_details_client_resource_tip | null;
} & Record<string, unknown>;
export type Out_payment_flows_amount_details_client_resource_tip = {
	amount?: number | null;
} & Record<string, unknown>;
export type Out_payment_flows_amount_details_resource_error = {
	code?:
		| (
				| 'amount_details_amount_mismatch'
				| 'amount_details_tax_shipping_discount_greater_than_amount'
				| (string & {})
		  )
		| null;
	message?: string | null;
} & Record<string, unknown>;
export type Out_payment_flows_amount_details_resource_line_items_list_resource_line_item_resource_payment_method_options =
	{
		card?: D.Out_payment_flows_private_payment_methods_card_payment_intent_amount_details_line_item_payment_method_options | null;
		card_present?: D.Out_payment_flows_private_payment_methods_card_present_amount_details_line_item_payment_method_options | null;
		klarna?: D.Out_payment_flows_private_payment_methods_klarna_payment_intent_amount_details_line_item_payment_method_options | null;
		paypal?: D.Out_payment_flows_private_payment_methods_paypal_amount_details_line_item_payment_method_options | null;
	} & Record<string, unknown>;
export type Out_payment_flows_amount_details_resource_line_items_list_resource_line_item_resource_tax =
	{
		total_tax_amount?: number | null;
	} & Record<string, unknown>;
export type Out_payment_flows_amount_details_resource_shipping = {
	amount?: number | null;
	from_postal_code?: string | null;
	to_postal_code?: string | null;
} & Record<string, unknown>;
export type Out_payment_flows_amount_details_resource_tax = {
	total_tax_amount?: number | null;
} & Record<string, unknown>;
export type Out_payment_flows_automatic_payment_methods_payment_intent = {
	allow_redirects?: 'always' | 'never' | (string & {}) | null;
	enabled?: boolean | null;
} & Record<string, unknown>;
export type Out_payment_flows_automatic_payment_methods_setup_intent = {
	allow_redirects?: 'always' | 'never' | (string & {}) | null;
	enabled?: boolean | null;
} & Record<string, unknown>;
export type Out_payment_flows_industry_metadata_car_rental_data_resource_car_rental =
	{
		affiliate?: D.Out_payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_affiliate | null;
		booking_number?: string | null;
		carrier_name?: string | null;
		customer_service_phone_number?: string | null;
		days_rented?: number | null;
		distance?: D.Out_payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_distance | null;
		drivers?: Array<D.Out_payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_driver | null> | null;
		drop_off?: D.Out_payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_location | null;
		insurances?: Array<D.Out_payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_insurance | null> | null;
		no_show_indicator?: boolean | null;
		pickup?: D.Out_payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_location | null;
		renter_name?: string | null;
		total?: D.Out_payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_total | null;
		vehicle?: D.Out_payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_vehicle | null;
	} & Record<string, unknown>;
export type Out_payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_affiliate =
	{
		code?: string | null;
		name?: string | null;
	} & Record<string, unknown>;
export type Out_payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_date_of_birth =
	{
		day?: number | null;
		month?: number | null;
		year?: number | null;
	} & Record<string, unknown>;
export type Out_payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_discounts =
	{
		corporate_client_code?: string | null;
		coupon?: string | null;
		maximum_free_miles_or_kilometers?: number | null;
	} & Record<string, unknown>;
export type Out_payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_distance =
	{
		amount?: number | null;
		unit?: 'kilometers' | 'miles' | (string & {}) | null;
	} & Record<string, unknown>;
export type Out_payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_driver =
	{
		date_of_birth?: D.Out_payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_date_of_birth | null;
		driver_identification_number?: string | null;
		driver_tax_number?: string | null;
		name?: string | null;
	} & Record<string, unknown>;
export type Out_payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_extra_charge =
	{
		amount?: number | null;
		type?:
			| 'extra_mileage'
			| 'gas'
			| 'gps'
			| 'late_charge'
			| 'one_way_drop_off'
			| 'other'
			| 'parking'
			| 'phone'
			| 'regular_mileage'
			| 'towing'
			| (string & {})
			| null;
	} & Record<string, unknown>;
export type Out_payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_insurance =
	{
		amount?: number | null;
		currency?: string | null;
		insurance_company_name?: string | null;
		insurance_type?:
			| 'liability_supplement'
			| 'loss_damage_waiver'
			| 'other'
			| 'partial_damage_waiver'
			| 'personal_accident'
			| 'personal_effects'
			| (string & {})
			| null;
	} & Record<string, unknown>;
export type Out_payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_location =
	{
		address?: D.Out_address | null;
		location_name?: string | null;
		time?: number | null;
	} & Record<string, unknown>;
export type Out_payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_tax =
	{
		tax_exempt_indicator?: boolean | null;
		tax_items?: Array<D.Out_payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_tax_item | null> | null;
	} & Record<string, unknown>;
export type Out_payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_tax_item =
	{
		amount?: number | null;
		rate?: number | null;
		type?: string | null;
	} & Record<string, unknown>;
export type Out_payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_total =
	{
		amount?: number | null;
		currency?: string | null;
		discounts?: D.Out_payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_discounts | null;
		extra_charges?: Array<D.Out_payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_extra_charge | null> | null;
		rate_per_unit?: number | null;
		rate_unit?: 'kilometers' | 'miles' | (string & {}) | null;
		tax?: D.Out_payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_tax | null;
	} & Record<string, unknown>;
export type Out_payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_vehicle =
	{
		make?: string | null;
		model?: string | null;
		odometer?: number | null;
		type?:
			| 'cargo_van'
			| 'compact'
			| 'economy'
			| 'exotic'
			| 'exotic_suv'
			| 'fifteen_passenger_van'
			| 'four_wheel_drive'
			| 'full_size'
			| 'intermediate'
			| 'large_suv'
			| 'large_truck'
			| 'luxury'
			| 'medium_suv'
			| 'midsize'
			| 'mini'
			| 'minivan'
			| 'miscellaneous'
			| 'moped'
			| 'moving_van'
			| 'premium'
			| 'regular'
			| 'small_medium_truck'
			| 'small_suv'
			| 'special'
			| 'standard'
			| 'stretch'
			| 'subcompact'
			| 'taxi'
			| 'twelve_foot_truck'
			| 'twelve_passenger_van'
			| 'twenty_foot_truck'
			| 'twenty_four_foot_truck'
			| 'twenty_six_foot_truck'
			| 'unique'
			| (string & {})
			| null;
		vehicle_class?:
			| 'business'
			| 'economy'
			| 'first_class'
			| 'premium_economy'
			| (string & {})
			| null;
		vehicle_identification_number?: string | null;
	} & Record<string, unknown>;
export type Out_payment_flows_industry_metadata_lodging_data_resource_lodging =
	{
		accommodation?: D.Out_payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_accommodation | null;
		affiliate?: D.Out_payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_affiliate | null;
		booking_number?: string | null;
		checkin_at?: number | null;
		checkout_at?: number | null;
		customer_service_phone_number?: string | null;
		fire_safety_act_compliance_indicator?: boolean | null;
		guests?: Array<D.Out_payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_guest | null> | null;
		host?: D.Out_payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_host | null;
		insurances?: Array<D.Out_payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_insurance | null> | null;
		no_show_indicator?: boolean | null;
		renter_id_number?: string | null;
		renter_name?: string | null;
		total?: D.Out_payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_total | null;
	} & Record<string, unknown>;
export type Out_payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_accommodation =
	{
		accommodation_type?:
			| (
					| 'apartment'
					| 'cabana'
					| 'house'
					| 'penthouse'
					| 'room'
					| 'standard'
					| 'suite'
					| 'villa'
					| (string & {})
			  )
			| null;
		bed_type?: string | null;
		daily_rate_amount?: number | null;
		nights?: number | null;
		number_of_rooms?: number | null;
		rate_type?: string | null;
		smoking_indicator?: boolean | null;
	} & Record<string, unknown>;
export type Out_payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_affiliate =
	{
		code?: string | null;
		name?: string | null;
	} & Record<string, unknown>;
export type Out_payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_discount =
	{
		corporate_client_code?: string | null;
		coupon?: string | null;
	} & Record<string, unknown>;
export type Out_payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_extra_charge =
	{
		amount?: number | null;
		type?:
			| 'gift_shop'
			| 'laundry'
			| 'mini_bar'
			| 'other'
			| 'phone'
			| 'restaurant'
			| (string & {})
			| null;
	} & Record<string, unknown>;
export type Out_payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_guest =
	{
		name?: string | null;
	} & Record<string, unknown>;
export type Out_payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_host =
	{
		address?: D.Out_address | null;
		country_of_domicile?: string | null;
		host_reference?: string | null;
		host_type?:
			| 'hostel'
			| 'hotel'
			| 'owner'
			| 'rental_agency'
			| (string & {})
			| null;
		name?: string | null;
		number_of_reservations?: number | null;
		property_phone_number?: string | null;
		registered_at?: number | null;
	} & Record<string, unknown>;
export type Out_payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_insurance =
	{
		amount?: number | null;
		currency?: string | null;
		insurance_company_name?: string | null;
		insurance_type?:
			| 'bankruptcy'
			| 'cancelation'
			| 'emergency'
			| 'medical'
			| (string & {})
			| null;
	} & Record<string, unknown>;
export type Out_payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_tax =
	{
		tax_exempt_indicator?: boolean | null;
		tax_items?: Array<D.Out_payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_tax_item | null> | null;
	} & Record<string, unknown>;
export type Out_payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_tax_item =
	{
		amount?: number | null;
		rate?: number | null;
		type?: string | null;
	} & Record<string, unknown>;
export type Out_payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_total =
	{
		amount?: number | null;
		cash_advances?: number | null;
		currency?: string | null;
		discounts?: D.Out_payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_discount | null;
		extra_charges?: Array<D.Out_payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_extra_charge | null> | null;
		prepaid_amount?: number | null;
		tax?: D.Out_payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_tax | null;
	} & Record<string, unknown>;
export type Out_payment_flows_payment_details = {
	car_rental_data?: Array<D.Out_payment_flows_industry_metadata_car_rental_data_resource_car_rental | null> | null;
	customer_reference?: string | null;
	lodging_data?: Array<D.Out_payment_flows_industry_metadata_lodging_data_resource_lodging | null> | null;
	order_reference?: string | null;
} & Record<string, unknown>;
export type Out_payment_flows_payment_intent_async_workflows = {
	inputs?: D.Out_payment_flows_payment_intent_async_workflows_resource_inputs | null;
} & Record<string, unknown>;
export type Out_payment_flows_payment_intent_async_workflows_resource_inputs = {
	tax?: D.Out_payment_flows_payment_intent_async_workflows_resource_inputs_resource_tax | null;
} & Record<string, unknown>;
export type Out_payment_flows_payment_intent_async_workflows_resource_inputs_resource_tax =
	{
		calculation?: string | null;
	} & Record<string, unknown>;
export type Out_payment_flows_payment_intent_presentment_details = {
	presentment_amount?: number | null;
	presentment_currency?: string | null;
} & Record<string, unknown>;
export type Out_payment_flows_private_payment_methods_alipay = Record<
	string,
	unknown
>;
export type Out_payment_flows_private_payment_methods_alma_details_resource_installments =
	{
		count?: number | null;
	} & Record<string, unknown>;
export type Out_payment_flows_private_payment_methods_billie_payment_method_options_resource_company_details =
	{
		registered_address?: D.Out_payment_flows_private_payment_methods_billie_payment_method_options_resource_company_details_resource_company_details_registered_address | null;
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
export type Out_payment_flows_private_payment_methods_billie_payment_method_options_resource_company_details_resource_company_details_registered_address =
	{
		city?: string | null;
		country?: string | null;
		line1?: string | null;
		line2?: string | null;
		postal_code?: string | null;
		state?: string | null;
	} & Record<string, unknown>;
export type Out_payment_flows_private_payment_methods_card_details_api_resource_enterprise_features_extended_authorization_extended_authorization =
	{
		status?: 'disabled' | 'enabled' | (string & {}) | null;
	} & Record<string, unknown>;
export type Out_payment_flows_private_payment_methods_card_details_api_resource_enterprise_features_incremental_authorization_incremental_authorization =
	{
		status?: 'available' | 'unavailable' | (string & {}) | null;
	} & Record<string, unknown>;
export type Out_payment_flows_private_payment_methods_card_details_api_resource_enterprise_features_overcapture_overcapture =
	{
		maximum_amount_capturable?: number | null;
		status?: 'available' | 'unavailable' | (string & {}) | null;
	} & Record<string, unknown>;
export type Out_payment_flows_private_payment_methods_card_details_api_resource_multicapture =
	{
		status?: 'available' | 'unavailable' | (string & {}) | null;
	} & Record<string, unknown>;
export type Out_payment_flows_private_payment_methods_card_payment_intent_amount_details_line_item_payment_method_options =
	{
		commodity_code?: string | null;
	} & Record<string, unknown>;
export type Out_payment_flows_private_payment_methods_card_present_amount_details_line_item_payment_method_options =
	{
		commodity_code?: string | null;
	} & Record<string, unknown>;
export type Out_payment_flows_private_payment_methods_card_present_common_wallet =
	{
		type?:
			| 'apple_pay'
			| 'google_pay'
			| 'samsung_pay'
			| 'unknown'
			| (string & {})
			| null;
	} & Record<string, unknown>;
export type Out_payment_flows_private_payment_methods_financial_connections_common_linked_account_options_filters =
	{
		account_subcategories?: Array<
			'checking' | 'savings' | (string & {}) | null
		> | null;
	} & Record<string, unknown>;
export type Out_payment_flows_private_payment_methods_kakao_pay_payment_method_options =
	{
		capture_method?: 'manual' | (string & {}) | null;
		setup_future_usage?: 'none' | 'off_session' | (string & {}) | null;
	} & Record<string, unknown>;
export type Out_payment_flows_private_payment_methods_klarna_dob = {
	day?: number | null;
	month?: number | null;
	year?: number | null;
} & Record<string, unknown>;
export type Out_payment_flows_private_payment_methods_klarna_payment_intent_amount_details_line_item_payment_method_options =
	{
		image_url?: string | null;
		product_url?: string | null;
		reference?: string | null;
		subscription_reference?: string | null;
	} & Record<string, unknown>;
export type Out_payment_flows_private_payment_methods_konbini_details_resource_store =
	{
		chain?:
			| ('familymart' | 'lawson' | 'ministop' | 'seicomart' | (string & {}))
			| null;
	} & Record<string, unknown>;
export type Out_payment_flows_private_payment_methods_naver_pay_payment_method_options =
	{
		capture_method?: 'manual' | (string & {}) | null;
		setup_future_usage?: 'none' | 'off_session' | (string & {}) | null;
	} & Record<string, unknown>;
export type Out_payment_flows_private_payment_methods_payco_payment_method_options =
	{
		capture_method?: 'manual' | (string & {}) | null;
		setup_future_usage?: 'none' | (string & {}) | null;
	} & Record<string, unknown>;
export type Out_payment_flows_private_payment_methods_paypal_amount_details_line_item_payment_method_options =
	{
		category?:
			| 'digital_goods'
			| 'donation'
			| 'physical_goods'
			| (string & {})
			| null;
		description?: string | null;
		sold_by?: string | null;
	} & Record<string, unknown>;
export type Out_payment_flows_private_payment_methods_samsung_pay_payment_method_options =
	{
		capture_method?: 'manual' | (string & {}) | null;
		setup_future_usage?: 'none' | (string & {}) | null;
	} & Record<string, unknown>;
export type Out_payment_flows_private_payment_methods_satispay_setup_attempt_details =
	Record<string, unknown>;
export type Out_payment_intent = {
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
	amount?: number | null;
	amount_capturable?: number | null;
	amount_details?: D.Out_payment_flows_amount_details | null;
	amount_received?: number | null;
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
	automatic_payment_methods?: D.Out_payment_flows_automatic_payment_methods_payment_intent | null;
	canceled_at?: number | null;
	cancellation_reason?:
		| (
				| 'abandoned'
				| 'automatic'
				| 'duplicate'
				| 'expired'
				| 'failed_invoice'
				| 'fraudulent'
				| 'requested_by_customer'
				| 'void_invoice'
				| (string & {})
		  )
		| null;
	capture_method?:
		| 'automatic'
		| 'automatic_async'
		| 'manual'
		| (string & {})
		| null;
	client_secret?: string | null;
	confirmation_method?: 'automatic' | 'manual' | (string & {}) | null;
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
	hooks?: D.Out_payment_flows_payment_intent_async_workflows | null;
	id?: string | null;
	last_payment_error?: D.Out_api_errors | null;
	latest_charge?:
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
	next_action?: D.Out_payment_intent_next_action | null;
	object?: 'payment_intent' | (string & {}) | null;
	on_behalf_of?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	payment_details?: D.Out_payment_flows_payment_details | null;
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
	payment_method_options?: D.Out_payment_intent_payment_method_options | null;
	payment_method_types?: Array<string | null> | null;
	payment_record?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	presentment_details?: D.Out_payment_flows_payment_intent_presentment_details | null;
	processing?: D.Out_payment_intent_processing | null;
	receipt_email?: string | null;
	review?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	setup_future_usage?: ('off_session' | 'on_session' | (string & {})) | null;
	shipping?: D.Out_shipping | null;
	source?:
		| (
				| string
				| ({
						id?: string | null;
						object?: string | null;
				  } & Record<string, unknown>)
		  )
		| null;
	statement_descriptor?: string | null;
	statement_descriptor_suffix?: string | null;
	status?:
		| 'canceled'
		| 'processing'
		| 'requires_action'
		| 'requires_capture'
		| 'requires_confirmation'
		| 'requires_payment_method'
		| 'succeeded'
		| (string & {})
		| null;
	transfer_data?: D.Out_transfer_data | null;
	transfer_group?: string | null;
} & Record<string, unknown>;
export type Out_payment_intent_amount_details_line_item = {
	discount_amount?: number | null;
	id?: string | null;
	object?: 'payment_intent_amount_details_line_item' | (string & {}) | null;
	payment_method_options?: D.Out_payment_flows_amount_details_resource_line_items_list_resource_line_item_resource_payment_method_options | null;
	product_code?: string | null;
	product_name?: string | null;
	quantity?: number | null;
	tax?: D.Out_payment_flows_amount_details_resource_line_items_list_resource_line_item_resource_tax | null;
	unit_cost?: number | null;
	unit_of_measure?: string | null;
} & Record<string, unknown>;
export type Out_payment_intent_card_processing = {
	customer_notification?: D.Out_payment_intent_processing_customer_notification | null;
} & Record<string, unknown>;
export type Out_payment_intent_next_action = {
	alipay_handle_redirect?: D.Out_payment_intent_next_action_alipay_handle_redirect | null;
	blik_authorize?: D.Out_payment_intent_next_action_blik_authorize | null;
	boleto_display_details?: D.Out_payment_intent_next_action_boleto | null;
	card_await_notification?: D.Out_payment_intent_next_action_card_await_notification | null;
	cashapp_handle_redirect_or_display_qr_code?: D.Out_payment_intent_next_action_cashapp_handle_redirect_or_display_qr_code | null;
	display_bank_transfer_instructions?: D.Out_payment_intent_next_action_display_bank_transfer_instructions | null;
	klarna_display_qr_code?: D.Out_payment_intent_next_action_klarna_display_qr_code | null;
	konbini_display_details?: D.Out_payment_intent_next_action_konbini | null;
	multibanco_display_details?: D.Out_payment_intent_next_action_display_multibanco_details | null;
	oxxo_display_details?: D.Out_payment_intent_next_action_display_oxxo_details | null;
	paynow_display_qr_code?: D.Out_payment_intent_next_action_paynow_display_qr_code | null;
	pix_display_qr_code?: D.Out_payment_intent_next_action_pix_display_qr_code | null;
	promptpay_display_qr_code?: D.Out_payment_intent_next_action_promptpay_display_qr_code | null;
	redirect_to_url?: D.Out_payment_intent_next_action_redirect_to_url | null;
	swish_handle_redirect_or_display_qr_code?: D.Out_payment_intent_next_action_swish_handle_redirect_or_display_qr_code | null;
	type?: string | null;
	upi_handle_redirect_or_display_qr_code?: D.Out_payment_intent_next_action_upi_handle_redirect_or_display_qr_code | null;
	use_stripe_sdk?: Record<string, unknown> | null;
	verify_with_microdeposits?: D.Out_payment_intent_next_action_verify_with_microdeposits | null;
	wechat_pay_display_qr_code?: D.Out_payment_intent_next_action_wechat_pay_display_qr_code | null;
	wechat_pay_redirect_to_android_app?: D.Out_payment_intent_next_action_wechat_pay_redirect_to_android_app | null;
	wechat_pay_redirect_to_ios_app?: D.Out_payment_intent_next_action_wechat_pay_redirect_to_ios_app | null;
} & Record<string, unknown>;
export type Out_payment_intent_next_action_alipay_handle_redirect = {
	native_data?: string | null;
	native_url?: string | null;
	return_url?: string | null;
	url?: string | null;
} & Record<string, unknown>;
export type Out_payment_intent_next_action_blik_authorize = Record<
	string,
	unknown
>;
export type Out_payment_intent_next_action_boleto = {
	expires_at?: number | null;
	hosted_voucher_url?: string | null;
	number?: string | null;
	pdf?: string | null;
} & Record<string, unknown>;
export type Out_payment_intent_next_action_card_await_notification = {
	charge_attempt_at?: number | null;
	customer_approval_required?: boolean | null;
} & Record<string, unknown>;
export type Out_payment_intent_next_action_cashapp_handle_redirect_or_display_qr_code =
	{
		hosted_instructions_url?: string | null;
		mobile_auth_url?: string | null;
		qr_code?: D.Out_payment_intent_next_action_cashapp_qr_code | null;
	} & Record<string, unknown>;
export type Out_payment_intent_next_action_cashapp_qr_code = {
	expires_at?: number | null;
	image_url_png?: string | null;
	image_url_svg?: string | null;
} & Record<string, unknown>;
export type Out_payment_intent_next_action_display_bank_transfer_instructions =
	{
		amount_remaining?: number | null;
		currency?: string | null;
		financial_addresses?: Array<D.Out_funding_instructions_bank_transfer_financial_address | null> | null;
		hosted_instructions_url?: string | null;
		reference?: string | null;
		type?:
			| 'eu_bank_transfer'
			| 'gb_bank_transfer'
			| 'jp_bank_transfer'
			| 'mx_bank_transfer'
			| 'us_bank_transfer'
			| (string & {})
			| null;
	} & Record<string, unknown>;
export type Out_payment_intent_next_action_display_multibanco_details = {
	entity?: string | null;
	expires_at?: number | null;
	hosted_voucher_url?: string | null;
	reference?: string | null;
} & Record<string, unknown>;
export type Out_payment_intent_next_action_display_oxxo_details = {
	expires_after?: number | null;
	hosted_voucher_url?: string | null;
	number?: string | null;
} & Record<string, unknown>;
export type Out_payment_intent_next_action_klarna_display_qr_code = {
	data?: string | null;
	expires_at?: number | null;
	image_url_png?: string | null;
	image_url_svg?: string | null;
} & Record<string, unknown>;
export type Out_payment_intent_next_action_konbini = {
	expires_at?: number | null;
	hosted_voucher_url?: string | null;
	stores?: D.Out_payment_intent_next_action_konbini_stores | null;
} & Record<string, unknown>;
export type Out_payment_intent_next_action_konbini_familymart = {
	confirmation_number?: string | null;
	payment_code?: string | null;
} & Record<string, unknown>;
export type Out_payment_intent_next_action_konbini_lawson = {
	confirmation_number?: string | null;
	payment_code?: string | null;
} & Record<string, unknown>;
export type Out_payment_intent_next_action_konbini_ministop = {
	confirmation_number?: string | null;
	payment_code?: string | null;
} & Record<string, unknown>;
export type Out_payment_intent_next_action_konbini_seicomart = {
	confirmation_number?: string | null;
	payment_code?: string | null;
} & Record<string, unknown>;
export type Out_payment_intent_next_action_konbini_stores = {
	familymart?: D.Out_payment_intent_next_action_konbini_familymart | null;
	lawson?: D.Out_payment_intent_next_action_konbini_lawson | null;
	ministop?: D.Out_payment_intent_next_action_konbini_ministop | null;
	seicomart?: D.Out_payment_intent_next_action_konbini_seicomart | null;
} & Record<string, unknown>;
export type Out_payment_intent_next_action_paynow_display_qr_code = {
	data?: string | null;
	hosted_instructions_url?: string | null;
	image_url_png?: string | null;
	image_url_svg?: string | null;
} & Record<string, unknown>;
export type Out_payment_intent_next_action_pix_display_qr_code = {
	data?: string | null;
	expires_at?: number | null;
	hosted_instructions_url?: string | null;
	image_url_png?: string | null;
	image_url_svg?: string | null;
} & Record<string, unknown>;
export type Out_payment_intent_next_action_promptpay_display_qr_code = {
	data?: string | null;
	hosted_instructions_url?: string | null;
	image_url_png?: string | null;
	image_url_svg?: string | null;
} & Record<string, unknown>;
export type Out_payment_intent_next_action_redirect_to_url = {
	return_url?: string | null;
	url?: string | null;
} & Record<string, unknown>;
export type Out_payment_intent_next_action_swish_handle_redirect_or_display_qr_code =
	{
		hosted_instructions_url?: string | null;
		mobile_auth_url?: string | null;
		qr_code?: D.Out_payment_intent_next_action_swish_qr_code | null;
	} & Record<string, unknown>;
export type Out_payment_intent_next_action_swish_qr_code = {
	data?: string | null;
	expires_at?: number | null;
	image_url_png?: string | null;
	image_url_svg?: string | null;
} & Record<string, unknown>;
export type Out_payment_intent_next_action_upi_handle_redirect_or_display_qr_code =
	{
		hosted_instructions_url?: string | null;
		qr_code?: D.Out_payment_intent_next_action_upiqr_code | null;
	} & Record<string, unknown>;
export type Out_payment_intent_next_action_upiqr_code = {
	expires_at?: number | null;
	image_url_png?: string | null;
	image_url_svg?: string | null;
} & Record<string, unknown>;
export type Out_payment_intent_next_action_verify_with_microdeposits = {
	arrival_date?: number | null;
	hosted_verification_url?: string | null;
	microdeposit_type?: ('amounts' | 'descriptor_code' | (string & {})) | null;
} & Record<string, unknown>;
export type Out_payment_intent_next_action_wechat_pay_display_qr_code = {
	data?: string | null;
	hosted_instructions_url?: string | null;
	image_data_url?: string | null;
	image_url_png?: string | null;
	image_url_svg?: string | null;
} & Record<string, unknown>;
export type Out_payment_intent_next_action_wechat_pay_redirect_to_android_app =
	{
		app_id?: string | null;
		nonce_str?: string | null;
		package?: string | null;
		partner_id?: string | null;
		prepay_id?: string | null;
		sign?: string | null;
		timestamp?: string | null;
	} & Record<string, unknown>;
export type Out_payment_intent_next_action_wechat_pay_redirect_to_ios_app = {
	native_url?: string | null;
} & Record<string, unknown>;
export type Out_payment_intent_payment_method_options = {
	acss_debit?: D.Out_payment_intent_payment_method_options_acss_debit | null;
	affirm?: D.Out_payment_method_options_affirm | null;
	afterpay_clearpay?: D.Out_payment_method_options_afterpay_clearpay | null;
	alipay?: D.Out_payment_method_options_alipay | null;
	alma?: D.Out_payment_method_options_alma | null;
	amazon_pay?: D.Out_payment_method_options_amazon_pay | null;
	au_becs_debit?: D.Out_payment_intent_payment_method_options_au_becs_debit | null;
	bacs_debit?: D.Out_payment_intent_payment_method_options_bacs_debit | null;
	bancontact?: D.Out_payment_method_options_bancontact | null;
	billie?: D.Out_payment_method_options_billie | null;
	bizum?: D.Out_payment_method_options_bizum | null;
	blik?: D.Out_payment_intent_payment_method_options_blik | null;
	boleto?: D.Out_payment_method_options_boleto | null;
	card?: D.Out_payment_intent_payment_method_options_card | null;
	card_present?: D.Out_payment_method_options_card_present | null;
	cashapp?: D.Out_payment_method_options_cashapp | null;
	crypto?: D.Out_payment_method_options_crypto | null;
	customer_balance?: D.Out_payment_method_options_customer_balance | null;
	eps?: D.Out_payment_intent_payment_method_options_eps | null;
	fpx?: D.Out_payment_method_options_fpx | null;
	giropay?: D.Out_payment_method_options_giropay | null;
	grabpay?: D.Out_payment_method_options_grabpay | null;
	ideal?: D.Out_payment_method_options_ideal | null;
	interac_present?: D.Out_payment_method_options_interac_present | null;
	kakao_pay?: D.Out_payment_flows_private_payment_methods_kakao_pay_payment_method_options | null;
	klarna?: D.Out_payment_method_options_klarna | null;
	konbini?: D.Out_payment_method_options_konbini | null;
	kr_card?: D.Out_payment_method_options_kr_card | null;
	link?: D.Out_payment_intent_payment_method_options_link | null;
	mb_way?: D.Out_payment_method_options_mb_way | null;
	mobilepay?: D.Out_payment_intent_payment_method_options_mobilepay | null;
	multibanco?: D.Out_payment_method_options_multibanco | null;
	naver_pay?: D.Out_payment_flows_private_payment_methods_naver_pay_payment_method_options | null;
	nz_bank_account?: D.Out_payment_intent_payment_method_options_nz_bank_account | null;
	oxxo?: D.Out_payment_method_options_oxxo | null;
	p24?: D.Out_payment_method_options_p24 | null;
	pay_by_bank?: D.Out_payment_method_options_pay_by_bank | null;
	payco?: D.Out_payment_flows_private_payment_methods_payco_payment_method_options | null;
	paynow?: D.Out_payment_method_options_paynow | null;
	paypal?: D.Out_payment_method_options_paypal | null;
	paypay?: D.Out_payment_method_options_paypay | null;
	payto?: D.Out_payment_intent_payment_method_options_payto | null;
	pix?: D.Out_payment_method_options_pix | null;
	promptpay?: D.Out_payment_method_options_promptpay | null;
	revolut_pay?: D.Out_payment_method_options_revolut_pay | null;
	samsung_pay?: D.Out_payment_flows_private_payment_methods_samsung_pay_payment_method_options | null;
	satispay?: D.Out_payment_method_options_satispay | null;
	scalapay?: D.Out_payment_method_options_scalapay | null;
	sepa_debit?: D.Out_payment_intent_payment_method_options_sepa_debit | null;
	sequra?: D.Out_payment_method_options_sequra | null;
	sofort?: D.Out_payment_method_options_sofort | null;
	sunbit?: D.Out_payment_method_options_sunbit | null;
	swish?: D.Out_payment_intent_payment_method_options_swish | null;
	twint?: D.Out_payment_method_options_twint | null;
	upi?: D.Out_payment_method_options_upi | null;
	us_bank_account?: D.Out_payment_intent_payment_method_options_us_bank_account | null;
	wechat_pay?: D.Out_payment_method_options_wechat_pay | null;
	zip?: D.Out_payment_method_options_zip | null;
} & Record<string, unknown>;
export type Out_payment_intent_payment_method_options_acss_debit = {
	mandate_options?: D.Out_payment_intent_payment_method_options_mandate_options_acss_debit | null;
	setup_future_usage?:
		| 'none'
		| 'off_session'
		| 'on_session'
		| (string & {})
		| null;
	target_date?: string | null;
	verification_method?:
		| 'automatic'
		| 'instant'
		| 'microdeposits'
		| (string & {})
		| null;
} & Record<string, unknown>;
export type Out_payment_intent_payment_method_options_au_becs_debit = {
	setup_future_usage?:
		| 'none'
		| 'off_session'
		| 'on_session'
		| (string & {})
		| null;
	target_date?: string | null;
} & Record<string, unknown>;
export type Out_payment_intent_payment_method_options_bacs_debit = {
	mandate_options?: D.Out_payment_intent_payment_method_options_mandate_options_bacs_debit | null;
	setup_future_usage?:
		| 'none'
		| 'off_session'
		| 'on_session'
		| (string & {})
		| null;
	target_date?: string | null;
} & Record<string, unknown>;
export type Out_payment_intent_payment_method_options_blik = {
	mandate_options?: D.Out_payment_intent_payment_method_options_mandate_options_blik | null;
	setup_future_usage?: 'none' | 'off_session' | (string & {}) | null;
} & Record<string, unknown>;

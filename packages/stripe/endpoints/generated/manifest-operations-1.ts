// Generated from stripe/openapi@19469236f0bc (2026-11-18.endive). Run the Stripe generator to update.
// Entries are StripeOperation values; manifest.ts reads them.
export const operationData1: Record<string, () => unknown> = {
	'accounts.update': () => ({
		id: 'accounts.update',
		method: 'POST',
		path: '/v1/accounts/{account}',
		request: 'form',
		response: 'json',
		fields: [
			['account', 'path', 'account'],
			['account_token', 'body', 'account_token'],
			['business_profile', 'body', 'business_profile'],
			['business_type', 'body', 'business_type'],
			['capabilities', 'body', 'capabilities'],
			['company', 'body', 'company'],
			['default_currency', 'body', 'default_currency'],
			['documents', 'body', 'documents'],
			['email', 'body', 'email'],
			['expand', 'body', 'expand'],
			['external_account', 'body', 'external_account'],
			['groups', 'body', 'groups'],
			['individual', 'body', 'individual'],
			['metadata', 'body', 'metadata'],
			['settings', 'body', 'settings'],
			['tos_acceptance', 'body', 'tos_acceptance'],
		],
		input: {
			type: 'object',
			properties: {
				account: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				account_token: {
					type: 'string',
					description:
						'An [account token](https://docs.stripe.com/api#create_account_token), used to securely provide details to the account.',
					maxLength: 5000,
				},
				business_profile: {
					type: 'object',
					description: 'Business information about the account.',
					properties: {
						annual_revenue: {
							type: 'object',
							description:
								"The applicant's gross annual revenue for its preceding fiscal year.",
							required: ['amount', 'currency', 'fiscal_year_end'],
							properties: {
								amount: {
									type: 'integer',
									description:
										'A non-negative integer representing the amount in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).',
								},
								currency: {
									type: 'string',
									format: 'currency',
									description:
										'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
								},
								fiscal_year_end: {
									type: 'string',
									description:
										'The close-out date of the preceding fiscal year in ISO 8601 format. E.g. 2023-12-31 for the 31st of December, 2023.',
									maxLength: 5000,
								},
							},
						},
						estimated_worker_count: {
							type: 'integer',
							description:
								'An estimated upper bound of employees, contractors, vendors, etc. currently working for the business.',
						},
						mcc: {
							type: 'string',
							description:
								'[The merchant category code for the account](https://docs.stripe.com/connect/setting-mcc). MCCs are used to classify businesses based on the goods or services they provide.',
							maxLength: 4,
						},
						minority_owned_business_designation: {
							type: 'array',
							description:
								'Whether the business is a minority-owned, women-owned, and/or LGBTQI+ -owned business.',
							items: {
								type: 'string',
								enum: [
									'lgbtqi_owned_business',
									'minority_owned_business',
									'none_of_these_apply',
									'prefer_not_to_answer',
									'women_owned_business',
								],
							},
						},
						monthly_estimated_revenue: {
							type: 'object',
							description:
								'An estimate of the monthly revenue of the business. Only accepted for accounts in Brazil and India.',
							required: ['amount', 'currency'],
							properties: {
								amount: {
									type: 'integer',
									description:
										'A non-negative integer representing how much to charge in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).',
								},
								currency: {
									type: 'string',
									format: 'currency',
									description:
										'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
								},
							},
						},
						name: {
							type: 'string',
							description: 'The customer-facing business name.',
							maxLength: 5000,
						},
						product_description: {
							type: 'string',
							description:
								'Internal-only description of the product sold by, or service provided by, the business. Used by Stripe for risk and underwriting purposes.',
							maxLength: 40000,
						},
						specified_commercial_transactions_act_url: {
							description:
								"A link to the business's publicly available terms related to the Specified Commercial Transaction Act. Only used for accounts in Japan.",
							anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
						},
						support_address: {
							type: 'object',
							description:
								'A publicly available mailing address for sending support issues to.',
							properties: {
								city: {
									type: 'string',
									description: 'City, district, suburb, town, or village.',
									maxLength: 100,
								},
								country: {
									type: 'string',
									description:
										'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
									maxLength: 5000,
								},
								line1: {
									type: 'string',
									description:
										'Address line 1, such as the street, PO Box, or company name.',
									maxLength: 200,
								},
								line2: {
									type: 'string',
									description:
										'Address line 2, such as the apartment, suite, unit, or building.',
									maxLength: 200,
								},
								postal_code: {
									type: 'string',
									description: 'ZIP or postal code.',
									maxLength: 5000,
								},
								state: {
									type: 'string',
									description:
										'State, county, province, or region ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).',
									maxLength: 5000,
								},
							},
						},
						support_email: {
							type: 'string',
							description:
								'A publicly available email address for sending support issues to.',
							maxLength: 800,
						},
						support_phone: {
							type: 'string',
							description:
								'A publicly available phone number to call with support issues.',
							maxLength: 5000,
						},
						support_url: {
							description:
								'A publicly available website for handling support issues.',
							anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
						},
						url: {
							type: 'string',
							description: "The business's publicly available website.",
						},
					},
				},
				business_type: {
					type: 'string',
					description:
						'The business type. Once you create an [Account Link](https://docs.stripe.com/api/account_links) or [Account Session](https://docs.stripe.com/api/account_sessions), this property can only be updated for accounts where [controller.requirement_collection](https://docs.stripe.com/api/accounts/object#account_object-controller-requirement_collection) is `application`, which includes Custom accounts.',
					enum: ['company', 'government_entity', 'individual', 'non_profit'],
				},
				capabilities: {
					type: 'object',
					description:
						'Each key of the dictionary represents a capability, and each capability maps to its settings (for example, whether it has been requested or not). Each capability is inactive until you have provided its specific requirements and Stripe has verified them. An account might have some of its requested capabilities be active and some be inactive. Required when [account.controller.stripe_dashboard.type](https://docs.stripe.com/api/accounts/create#create_account-controller-dashboard-type) is `none`, which includes Custom accounts.',
					properties: {
						acss_debit_payments: {
							type: 'object',
							description: 'The acss_debit_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						affirm_payments: {
							type: 'object',
							description: 'The affirm_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						afterpay_clearpay_payments: {
							type: 'object',
							description: 'The afterpay_clearpay_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						alma_payments: {
							type: 'object',
							description: 'The alma_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						amazon_pay_payments: {
							type: 'object',
							description: 'The amazon_pay_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						app_distribution: {
							type: 'object',
							description: 'The app_distribution capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						au_becs_debit_payments: {
							type: 'object',
							description: 'The au_becs_debit_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						bacs_debit_payments: {
							type: 'object',
							description: 'The bacs_debit_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						bancontact_payments: {
							type: 'object',
							description: 'The bancontact_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						bank_transfer_payments: {
							type: 'object',
							description: 'The bank_transfer_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						billie_payments: {
							type: 'object',
							description: 'The billie_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						bizum_payments: {
							type: 'object',
							description: 'The bizum_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						blik_payments: {
							type: 'object',
							description: 'The blik_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						blik_recurring_payments: {
							type: 'object',
							description: 'The blik_recurring_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						boleto_payments: {
							type: 'object',
							description: 'The boleto_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						card_issuing: {
							type: 'object',
							description: 'The card_issuing capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						card_payments: {
							type: 'object',
							description: 'The card_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						cartes_bancaires_payments: {
							type: 'object',
							description: 'The cartes_bancaires_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						cashapp_payments: {
							type: 'object',
							description: 'The cashapp_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						crypto_payments: {
							type: 'object',
							description: 'The crypto_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						eps_payments: {
							type: 'object',
							description: 'The eps_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						fpx_payments: {
							type: 'object',
							description: 'The fpx_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						gb_bank_transfer_payments: {
							type: 'object',
							description: 'The gb_bank_transfer_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						giropay_payments: {
							type: 'object',
							description: 'The giropay_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						grabpay_payments: {
							type: 'object',
							description: 'The grabpay_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						ideal_payments: {
							type: 'object',
							description: 'The ideal_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						india_international_payments: {
							type: 'object',
							description: 'The india_international_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						jcb_payments: {
							type: 'object',
							description: 'The jcb_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						jp_bank_transfer_payments: {
							type: 'object',
							description: 'The jp_bank_transfer_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						kakao_pay_payments: {
							type: 'object',
							description: 'The kakao_pay_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						klarna_payments: {
							type: 'object',
							description: 'The klarna_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						konbini_payments: {
							type: 'object',
							description: 'The konbini_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						kr_card_payments: {
							type: 'object',
							description: 'The kr_card_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						legacy_payments: {
							type: 'object',
							description: 'The legacy_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						link_payments: {
							type: 'object',
							description: 'The link_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						mb_way_payments: {
							type: 'object',
							description: 'The mb_way_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						mobilepay_payments: {
							type: 'object',
							description: 'The mobilepay_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						multibanco_payments: {
							type: 'object',
							description: 'The multibanco_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						mx_bank_transfer_payments: {
							type: 'object',
							description: 'The mx_bank_transfer_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						naver_pay_payments: {
							type: 'object',
							description: 'The naver_pay_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						nz_bank_account_becs_debit_payments: {
							type: 'object',
							description:
								'The nz_bank_account_becs_debit_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						oxxo_payments: {
							type: 'object',
							description: 'The oxxo_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						p24_payments: {
							type: 'object',
							description: 'The p24_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						pay_by_bank_payments: {
							type: 'object',
							description: 'The pay_by_bank_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						payco_payments: {
							type: 'object',
							description: 'The payco_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						paynow_payments: {
							type: 'object',
							description: 'The paynow_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						paypay_payments: {
							type: 'object',
							description: 'The paypay_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						payto_payments: {
							type: 'object',
							description: 'The payto_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						pix_payments: {
							type: 'object',
							description: 'The pix_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						promptpay_payments: {
							type: 'object',
							description: 'The promptpay_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						revolut_pay_payments: {
							type: 'object',
							description: 'The revolut_pay_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						samsung_pay_payments: {
							type: 'object',
							description: 'The samsung_pay_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						satispay_payments: {
							type: 'object',
							description: 'The satispay_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						scalapay_payments: {
							type: 'object',
							description: 'The scalapay_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						sepa_bank_transfer_payments: {
							type: 'object',
							description: 'The sepa_bank_transfer_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						sepa_debit_payments: {
							type: 'object',
							description: 'The sepa_debit_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						sequra_payments: {
							type: 'object',
							description: 'The sequra_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						sofort_payments: {
							type: 'object',
							description: 'The sofort_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						sunbit_payments: {
							type: 'object',
							description: 'The sunbit_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						swish_payments: {
							type: 'object',
							description: 'The swish_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						tax_reporting_us_1099_k: {
							type: 'object',
							description: 'The tax_reporting_us_1099_k capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						tax_reporting_us_1099_misc: {
							type: 'object',
							description: 'The tax_reporting_us_1099_misc capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						transfers: {
							type: 'object',
							description: 'The transfers capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						treasury: {
							type: 'object',
							description: 'The treasury capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						twint_payments: {
							type: 'object',
							description: 'The twint_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						upi_payments: {
							type: 'object',
							description: 'The upi_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						us_bank_account_ach_payments: {
							type: 'object',
							description: 'The us_bank_account_ach_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						us_bank_transfer_payments: {
							type: 'object',
							description: 'The us_bank_transfer_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						wero_payments: {
							type: 'object',
							description: 'The wero_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						zip_payments: {
							type: 'object',
							description: 'The zip_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
					},
				},
				company: {
					type: 'object',
					description:
						'Information about the company or business. This field is available for any `business_type`. Once you create an [Account Link](https://docs.stripe.com/api/account_links) or [Account Session](https://docs.stripe.com/api/account_sessions), this property can only be updated for accounts where [controller.requirement_collection](https://docs.stripe.com/api/accounts/object#account_object-controller-requirement_collection) is `application`, which includes Custom accounts.',
					properties: {
						address: {
							type: 'object',
							description: "The company's primary address.",
							properties: {
								city: {
									type: 'string',
									description: 'City, district, suburb, town, or village.',
									maxLength: 100,
								},
								country: {
									type: 'string',
									description:
										'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
									maxLength: 5000,
								},
								line1: {
									type: 'string',
									description:
										'Address line 1, such as the street, PO Box, or company name.',
									maxLength: 200,
								},
								line2: {
									type: 'string',
									description:
										'Address line 2, such as the apartment, suite, unit, or building.',
									maxLength: 200,
								},
								postal_code: {
									type: 'string',
									description: 'ZIP or postal code.',
									maxLength: 5000,
								},
								state: {
									type: 'string',
									description:
										'State, county, province, or region ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).',
									maxLength: 5000,
								},
							},
						},
						address_kana: {
							type: 'object',
							description:
								"The Kana variation of the company's primary address (Japan only).",
							properties: {
								city: {
									type: 'string',
									description: 'City or ward.',
									maxLength: 5000,
								},
								country: {
									type: 'string',
									description:
										'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
									maxLength: 5000,
								},
								line1: {
									type: 'string',
									description: 'Block or building number.',
									maxLength: 5000,
								},
								line2: {
									type: 'string',
									description: 'Building details.',
									maxLength: 5000,
								},
								postal_code: {
									type: 'string',
									description: 'Postal code.',
									maxLength: 5000,
								},
								state: {
									type: 'string',
									description: 'Prefecture.',
									maxLength: 5000,
								},
								town: {
									type: 'string',
									description: 'Town or cho-me.',
									maxLength: 5000,
								},
							},
						},
						address_kanji: {
							type: 'object',
							description:
								"The Kanji variation of the company's primary address (Japan only).",
							properties: {
								city: {
									type: 'string',
									description: 'City or ward.',
									maxLength: 5000,
								},
								country: {
									type: 'string',
									description:
										'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
									maxLength: 5000,
								},
								line1: {
									type: 'string',
									description: 'Block or building number.',
									maxLength: 5000,
								},
								line2: {
									type: 'string',
									description: 'Building details.',
									maxLength: 5000,
								},
								postal_code: {
									type: 'string',
									description: 'Postal code.',
									maxLength: 5000,
								},
								state: {
									type: 'string',
									description: 'Prefecture.',
									maxLength: 5000,
								},
								town: {
									type: 'string',
									description: 'Town or cho-me.',
									maxLength: 5000,
								},
							},
						},
						administrative_address: {
							type: 'object',
							description: 'The location where the business is administered.',
							properties: {
								city: {
									type: 'string',
									description: 'City, district, suburb, town, or village.',
									maxLength: 100,
								},
								country: {
									type: 'string',
									description:
										'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
									maxLength: 5000,
								},
								line1: {
									type: 'string',
									description:
										'Address line 1, such as the street, PO Box, or company name.',
									maxLength: 200,
								},
								line2: {
									type: 'string',
									description:
										'Address line 2, such as the apartment, suite, unit, or building.',
									maxLength: 200,
								},
								postal_code: {
									type: 'string',
									description: 'ZIP or postal code.',
									maxLength: 5000,
								},
								state: {
									type: 'string',
									description:
										'State, county, province, or region ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).',
									maxLength: 5000,
								},
							},
						},
						directors_provided: {
							type: 'boolean',
							description:
								"Whether the company's directors have been provided. Set this Boolean to `true` after creating all the company's directors with [the Persons API](https://docs.stripe.com/api/persons) for accounts with a `relationship.director` requirement. This value is not automatically set to `true` after creating directors, so it needs to be updated to indicate all directors have been provided.",
						},
						directorship_declaration: {
							type: 'object',
							description:
								'This hash is used to attest that the directors information provided to Stripe is both current and correct.',
							properties: {
								date: {
									type: 'integer',
									format: 'unix-time',
									description:
										'The Unix timestamp marking when the directorship declaration attestation was made.',
								},
								ip: {
									type: 'string',
									description:
										'The IP address from which the directorship declaration attestation was made.',
								},
								user_agent: {
									type: 'string',
									description:
										'The user agent of the browser from which the directorship declaration attestation was made.',
									maxLength: 5000,
								},
							},
						},
						executives_provided: {
							type: 'boolean',
							description:
								"Whether the company's executives have been provided. Set this Boolean to `true` after creating all the company's executives with [the Persons API](https://docs.stripe.com/api/persons) for accounts with a `relationship.executive` requirement.",
						},
						export_license_id: {
							type: 'string',
							description:
								'The export license ID number of the company, also referred as Import Export Code (India only).',
							maxLength: 5000,
						},
						export_purpose_code: {
							type: 'string',
							description:
								'The purpose code to use for export transactions (India only).',
							maxLength: 5000,
						},
						name: {
							type: 'string',
							description: "The company's legal name.",
							maxLength: 200,
						},
						name_kana: {
							type: 'string',
							description:
								"The Kana variation of the company's legal name (Japan only).",
							maxLength: 200,
						},
						name_kanji: {
							type: 'string',
							description:
								"The Kanji variation of the company's legal name (Japan only).",
							maxLength: 200,
						},
						owners_provided: {
							type: 'boolean',
							description:
								"Whether the company's owners have been provided. Set this Boolean to `true` after creating all the company's owners with [the Persons API](https://docs.stripe.com/api/persons) for accounts with a `relationship.owner` requirement.",
						},
						ownership_declaration: {
							type: 'object',
							description:
								'This hash is used to attest that the beneficial owner information provided to Stripe is both current and correct.',
							properties: {
								date: {
									type: 'integer',
									format: 'unix-time',
									description:
										'The Unix timestamp marking when the beneficial owner attestation was made.',
								},
								ip: {
									type: 'string',
									description:
										'The IP address from which the beneficial owner attestation was made.',
								},
								user_agent: {
									type: 'string',
									description:
										'The user agent of the browser from which the beneficial owner attestation was made.',
									maxLength: 5000,
								},
							},
						},
						ownership_exemption_reason: {
							type: 'string',
							description:
								'This value is used to determine if a business is exempt from providing ultimate beneficial owners. See [this support article](https://support.stripe.com/questions/exemption-from-providing-ownership-details) and [changelog](https://docs.stripe.com/changelog/acacia/2025-01-27/ownership-exemption-reason-accounts-api) for more details.',
							enum: [
								'',
								'qualified_entity_exceeds_ownership_threshold',
								'qualifies_as_financial_institution',
							],
						},
						phone: {
							type: 'string',
							description:
								"The company's phone number (used for verification).",
							maxLength: 5000,
						},
						physical_address: {
							type: 'object',
							description:
								'A location where the business has a meaningful physical operating presence.',
							properties: {
								city: {
									type: 'string',
									description: 'City, district, suburb, town, or village.',
									maxLength: 100,
								},
								country: {
									type: 'string',
									description:
										'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
									maxLength: 5000,
								},
								line1: {
									type: 'string',
									description:
										'Address line 1, such as the street, PO Box, or company name.',
									maxLength: 200,
								},
								line2: {
									type: 'string',
									description:
										'Address line 2, such as the apartment, suite, unit, or building.',
									maxLength: 200,
								},
								postal_code: {
									type: 'string',
									description: 'ZIP or postal code.',
									maxLength: 5000,
								},
								state: {
									type: 'string',
									description:
										'State, county, province, or region ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).',
									maxLength: 5000,
								},
							},
						},
						principal_place_of_business: {
							type: 'object',
							description:
								'The primary location where the business conducts operations.',
							properties: {
								city: {
									type: 'string',
									description: 'City, district, suburb, town, or village.',
									maxLength: 100,
								},
								country: {
									type: 'string',
									description:
										'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
									maxLength: 5000,
								},
								line1: {
									type: 'string',
									description:
										'Address line 1, such as the street, PO Box, or company name.',
									maxLength: 200,
								},
								line2: {
									type: 'string',
									description:
										'Address line 2, such as the apartment, suite, unit, or building.',
									maxLength: 200,
								},
								postal_code: {
									type: 'string',
									description: 'ZIP or postal code.',
									maxLength: 5000,
								},
								state: {
									type: 'string',
									description:
										'State, county, province, or region ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).',
									maxLength: 5000,
								},
							},
						},
						registration_date: {
							anyOf: [
								{
									type: 'object',
									required: ['day', 'month', 'year'],
									properties: {
										day: {
											type: 'integer',
											description: 'The day of registration, between 1 and 31.',
										},
										month: {
											type: 'integer',
											description:
												'The month of registration, between 1 and 12.',
										},
										year: {
											type: 'integer',
											description: 'The four-digit year of registration.',
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						registration_number: {
							type: 'string',
							description:
								'The identification number given to a company when it is registered or incorporated, if distinct from the identification number used for filing taxes. (Examples are the CIN for companies and LLP IN for partnerships in India, and the Company Registration Number in Hong Kong).',
							maxLength: 5000,
						},
						representative_declaration: {
							type: 'object',
							description:
								'This hash is used to attest that the representative is authorized to act as the representative of their legal entity.',
							properties: {
								date: {
									type: 'integer',
									format: 'unix-time',
									description:
										'The Unix timestamp marking when the representative declaration attestation was made.',
								},
								ip: {
									type: 'string',
									description:
										'The IP address from which the representative declaration attestation was made.',
								},
								user_agent: {
									type: 'string',
									description:
										'The user agent of the browser from which the representative declaration attestation was made.',
									maxLength: 5000,
								},
							},
						},
						structure: {
							type: 'string',
							description:
								'The category identifying the legal structure of the company or legal entity. See [Business structure](https://docs.stripe.com/connect/identity-verification#business-structure) for more details. Pass an empty string to unset this value.',
							enum: [
								'',
								'free_zone_establishment',
								'free_zone_llc',
								'government_instrumentality',
								'governmental_unit',
								'incorporated_non_profit',
								'incorporated_partnership',
								'limited_liability_partnership',
								'llc',
								'multi_member_llc',
								'private_company',
								'private_corporation',
								'private_partnership',
								'public_company',
								'public_corporation',
								'public_partnership',
								'registered_charity',
								'single_member_llc',
								'sole_establishment',
								'sole_proprietorship',
								'tax_exempt_government_instrumentality',
								'unincorporated_association',
								'unincorporated_non_profit',
								'unincorporated_partnership',
							],
						},
						tax_id: {
							type: 'string',
							description:
								'The business ID number of the company, as appropriate for the company’s country. (Examples are an Employer ID Number in the U.S., a Business Number in Canada, or a Company Number in the UK.) Changing this value requires that the account re-accept the [terms of service](https://docs.stripe.com/api/accounts/object#account_object-tos_acceptance).',
							maxLength: 5000,
						},
						tax_id_registrar: {
							type: 'string',
							description:
								'The jurisdiction in which the `tax_id` is registered (Germany-based companies only).',
							maxLength: 5000,
						},
						vat_id: {
							type: 'string',
							description: 'The VAT number of the company.',
							maxLength: 5000,
						},
						verification: {
							type: 'object',
							description:
								'Information on the verification state of the company.',
							properties: {
								document: {
									type: 'object',
									description: 'A document verifying the business.',
									properties: {
										back: {
											type: 'string',
											description:
												'The back of a document returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `additional_verification`. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.',
											maxLength: 500,
										},
										front: {
											type: 'string',
											description:
												'The front of a document returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `additional_verification`. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.',
											maxLength: 500,
										},
									},
								},
							},
						},
					},
				},
				default_currency: {
					type: 'string',
					format: 'currency',
					description:
						"Three-letter ISO currency code representing the default currency for the account. This must be a currency that [Stripe supports in the account's country](https://docs.stripe.com/payouts).",
				},
				documents: {
					type: 'object',
					description:
						'Documents that may be submitted to satisfy various informational requests.',
					properties: {
						bank_account_ownership_verification: {
							type: 'object',
							description:
								'One or more documents that support the [Bank account ownership verification](https://support.stripe.com/questions/bank-account-ownership-verification) requirement. Must be a document associated with the account’s primary active bank account that displays the last 4 digits of the account number, either a statement or a check.',
							properties: {
								files: {
									type: 'array',
									description:
										'One or more document ids returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `account_requirement`.',
									items: { type: 'string', maxLength: 500 },
								},
							},
						},
						company_license: {
							type: 'object',
							description:
								"One or more documents that demonstrate proof of a company's license to operate.",
							properties: {
								files: {
									type: 'array',
									description:
										'One or more document ids returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `account_requirement`.',
									items: { type: 'string', maxLength: 500 },
								},
							},
						},
						company_memorandum_of_association: {
							type: 'object',
							description:
								"One or more documents showing the company's governing document (for example, a memorandum of association, constitution, or articles of association).",
							properties: {
								files: {
									type: 'array',
									description:
										'One or more document ids returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `account_requirement`.',
									items: { type: 'string', maxLength: 500 },
								},
							},
						},
						company_ministerial_decree: {
							type: 'object',
							description:
								"(Certain countries only) One or more documents showing the ministerial decree legalizing the company's establishment.",
							properties: {
								files: {
									type: 'array',
									description:
										'One or more document ids returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `account_requirement`.',
									items: { type: 'string', maxLength: 500 },
								},
							},
						},
						company_registration_verification: {
							type: 'object',
							description:
								"One or more documents that demonstrate proof of a company's registration with the appropriate local authorities.",
							properties: {
								files: {
									type: 'array',
									description:
										'One or more document ids returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `account_requirement`.',
									items: { type: 'string', maxLength: 500 },
								},
							},
						},
						company_tax_id_verification: {
							type: 'object',
							description:
								"One or more documents that demonstrate proof of a company's tax ID.",
							properties: {
								files: {
									type: 'array',
									description:
										'One or more document ids returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `account_requirement`.',
									items: { type: 'string', maxLength: 500 },
								},
							},
						},
						proof_of_address: {
							type: 'object',
							description:
								'One or more documents that demonstrate proof of address.',
							properties: {
								files: {
									type: 'array',
									description:
										'One or more document ids returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `account_requirement`.',
									items: { type: 'string', maxLength: 500 },
								},
							},
						},
						proof_of_business_presence: {
							type: 'object',
							description:
								'One or more documents that demonstrate proof of business presence.',
							properties: {
								files: {
									type: 'array',
									description:
										'One or more document ids returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `account_requirement`.',
									items: { type: 'string', maxLength: 500 },
								},
							},
						},
						proof_of_registration: {
							type: 'object',
							description:
								'One or more documents showing the company’s proof of registration with the national business registry.',
							properties: {
								files: {
									type: 'array',
									description:
										'One or more document ids returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `account_requirement`.',
									items: { type: 'string', maxLength: 500 },
								},
								signer: {
									type: 'object',
									description:
										'Information regarding the person signing the document if applicable.',
									properties: {
										person: {
											type: 'string',
											description:
												'The token of the person signing the document, if applicable.',
											maxLength: 5000,
										},
									},
								},
							},
						},
						proof_of_ultimate_beneficial_ownership: {
							type: 'object',
							description:
								'One or more documents that demonstrate proof of ultimate beneficial ownership.',
							properties: {
								files: {
									type: 'array',
									description:
										'One or more document ids returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `account_requirement`.',
									items: { type: 'string', maxLength: 500 },
								},
								signer: {
									type: 'object',
									description:
										'Information regarding the person signing the document if applicable.',
									properties: {
										person: {
											type: 'string',
											description:
												'The token of the person signing the document, if applicable.',
											maxLength: 5000,
										},
									},
								},
							},
						},
					},
				},
				email: {
					type: 'string',
					description:
						"The email address of the account holder. This is only to make the account easier to identify to you. If [controller.requirement_collection](https://docs.stripe.com/api/accounts/object#account_object-controller-requirement_collection) is `application`, which includes Custom accounts, Stripe doesn't email the account without your consent.",
					maxLength: 800,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				external_account: {
					type: 'string',
					description:
						'A card or bank account to attach to the account for receiving [payouts](https://docs.stripe.com/connect/bank-debit-card-payouts) (you won’t be able to use it for top-ups). You can provide either a token, like the ones returned by [Stripe.js](https://docs.stripe.com/js), or a dictionary, as documented in the `external_account` parameter for [bank account](https://docs.stripe.com/api#account_create_bank_account) creation. By default, providing an external account sets it as the new default external account for its currency, and deletes the old default if one exists. To add additional...',
					maxLength: 5000,
				},
				groups: {
					type: 'object',
					description:
						'A hash of account group type to tokens. These are account groups this account should be added to.',
					properties: {
						payments_pricing: {
							description:
								'The group the account is in to determine their payments pricing, and null if the account is on customized pricing. [See the Platform pricing tool documentation](https://docs.stripe.com/connect/platform-pricing-tools) for details.',
							anyOf: [
								{ type: 'string', maxLength: 5000 },
								{ type: 'string', enum: [''] },
							],
						},
					},
				},
				individual: {
					type: 'object',
					description:
						'Information about the person represented by the account. This field is null unless `business_type` is set to `individual`. Once you create an [Account Link](https://docs.stripe.com/api/account_links) or [Account Session](https://docs.stripe.com/api/account_sessions), this property can only be updated for accounts where [controller.requirement_collection](https://docs.stripe.com/api/accounts/object#account_object-controller-requirement_collection) is `application`, which includes Custom accounts.',
					properties: {
						address: {
							type: 'object',
							description: "The individual's primary address.",
							properties: {
								city: {
									type: 'string',
									description: 'City, district, suburb, town, or village.',
									maxLength: 100,
								},
								country: {
									type: 'string',
									description:
										'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
									maxLength: 5000,
								},
								line1: {
									type: 'string',
									description:
										'Address line 1, such as the street, PO Box, or company name.',
									maxLength: 200,
								},
								line2: {
									type: 'string',
									description:
										'Address line 2, such as the apartment, suite, unit, or building.',
									maxLength: 200,
								},
								postal_code: {
									type: 'string',
									description: 'ZIP or postal code.',
									maxLength: 5000,
								},
								state: {
									type: 'string',
									description:
										'State, county, province, or region ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).',
									maxLength: 5000,
								},
							},
						},
						address_kana: {
							type: 'object',
							description:
								"The Kana variation of the individual's primary address (Japan only).",
							properties: {
								city: {
									type: 'string',
									description: 'City or ward.',
									maxLength: 5000,
								},
								country: {
									type: 'string',
									description:
										'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
									maxLength: 5000,
								},
								line1: {
									type: 'string',
									description: 'Block or building number.',
									maxLength: 5000,
								},
								line2: {
									type: 'string',
									description: 'Building details.',
									maxLength: 5000,
								},
								postal_code: {
									type: 'string',
									description: 'Postal code.',
									maxLength: 5000,
								},
								state: {
									type: 'string',
									description: 'Prefecture.',
									maxLength: 5000,
								},
								town: {
									type: 'string',
									description: 'Town or cho-me.',
									maxLength: 5000,
								},
							},
						},
						address_kanji: {
							type: 'object',
							description:
								"The Kanji variation of the individual's primary address (Japan only).",
							properties: {
								city: {
									type: 'string',
									description: 'City or ward.',
									maxLength: 5000,
								},
								country: {
									type: 'string',
									description:
										'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
									maxLength: 5000,
								},
								line1: {
									type: 'string',
									description: 'Block or building number.',
									maxLength: 5000,
								},
								line2: {
									type: 'string',
									description: 'Building details.',
									maxLength: 5000,
								},
								postal_code: {
									type: 'string',
									description: 'Postal code.',
									maxLength: 5000,
								},
								state: {
									type: 'string',
									description: 'Prefecture.',
									maxLength: 5000,
								},
								town: {
									type: 'string',
									description: 'Town or cho-me.',
									maxLength: 5000,
								},
							},
						},
						dob: {
							description: "The individual's date of birth.",
							anyOf: [
								{
									type: 'object',
									required: ['day', 'month', 'year'],
									properties: {
										day: {
											type: 'integer',
											description: 'The day of birth, between 1 and 31.',
										},
										month: {
											type: 'integer',
											description: 'The month of birth, between 1 and 12.',
										},
										year: {
											type: 'integer',
											description: 'The four-digit year of birth.',
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						email: {
							type: 'string',
							description: "The individual's email address.",
							maxLength: 800,
						},
						first_name: {
							type: 'string',
							description: "The individual's first name.",
							maxLength: 100,
						},
						first_name_kana: {
							type: 'string',
							description:
								"The Kana variation of the individual's first name (Japan only).",
							maxLength: 5000,
						},
						first_name_kanji: {
							type: 'string',
							description:
								"The Kanji variation of the individual's first name (Japan only).",
							maxLength: 5000,
						},
						full_name_aliases: {
							description:
								'A list of alternate names or aliases that the individual is known by.',
							anyOf: [
								{ type: 'array', items: { type: 'string', maxLength: 300 } },
								{ type: 'string', enum: [''] },
							],
						},
						gender: { type: 'string', description: "The individual's gender" },
						id_number: {
							type: 'string',
							description:
								"The government-issued ID number of the individual, as appropriate for the representative's country. (Examples are a Social Security Number in the U.S., or a Social Insurance Number in Canada). Instead of the number itself, you can also provide a [PII token created with Stripe.js](https://docs.stripe.com/js/tokens/create_token?type=pii).",
							maxLength: 5000,
						},
						id_number_secondary: {
							type: 'string',
							description:
								"The government-issued secondary ID number of the individual, as appropriate for the representative's country, will be used for enhanced verification checks. In Thailand, this would be the laser code found on the back of an ID card. Instead of the number itself, you can also provide a [PII token created with Stripe.js](https://docs.stripe.com/js/tokens/create_token?type=pii).",
							maxLength: 5000,
						},
						last_name: {
							type: 'string',
							description: "The individual's last name.",
							maxLength: 100,
						},
						last_name_kana: {
							type: 'string',
							description:
								"The Kana variation of the individual's last name (Japan only).",
							maxLength: 5000,
						},
						last_name_kanji: {
							type: 'string',
							description:
								"The Kanji variation of the individual's last name (Japan only).",
							maxLength: 5000,
						},
						maiden_name: {
							type: 'string',
							description: "The individual's maiden name.",
							maxLength: 5000,
						},
						metadata: {
							description:
								'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
							anyOf: [
								{ type: 'object', additionalProperties: { type: 'string' } },
								{ type: 'string', enum: [''] },
							],
						},
						phone: {
							type: 'string',
							description: "The individual's phone number.",
						},
						political_exposure: {
							type: 'string',
							description:
								'Indicates if the person or any of their representatives, family members, or other closely related persons, declares that they hold or have held an important public job or function, in any jurisdiction.',
							enum: ['existing', 'none'],
						},
						registered_address: {
							type: 'object',
							description: "The individual's registered address.",
							properties: {
								city: {
									type: 'string',
									description: 'City, district, suburb, town, or village.',
									maxLength: 100,
								},
								country: {
									type: 'string',
									description:
										'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
									maxLength: 5000,
								},
								line1: {
									type: 'string',
									description:
										'Address line 1, such as the street, PO Box, or company name.',
									maxLength: 200,
								},
								line2: {
									type: 'string',
									description:
										'Address line 2, such as the apartment, suite, unit, or building.',
									maxLength: 200,
								},
								postal_code: {
									type: 'string',
									description: 'ZIP or postal code.',
									maxLength: 5000,
								},
								state: {
									type: 'string',
									description:
										'State, county, province, or region ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).',
									maxLength: 5000,
								},
							},
						},
						relationship: {
							type: 'object',
							description:
								'Describes the person’s relationship to the account.',
							properties: {
								director: {
									type: 'boolean',
									description:
										"Whether the person is a director of the account's legal entity. Directors are typically members of the governing board of the company, or responsible for ensuring the company meets its regulatory obligations.",
								},
								executive: {
									type: 'boolean',
									description:
										'Whether the person has significant responsibility to control, manage, or direct the organization.',
								},
								owner: {
									type: 'boolean',
									description:
										'Whether the person is an owner of the account’s legal entity.',
								},
								percent_ownership: {
									description:
										"The percent owned by the person of the account's legal entity.",
									anyOf: [{ type: 'number' }, { type: 'string', enum: [''] }],
								},
								title: {
									type: 'string',
									description:
										"The person's title (e.g., CEO, Support Engineer).",
									maxLength: 5000,
								},
							},
						},
						ssn_last_4: {
							type: 'string',
							description:
								"The last four digits of the individual's Social Security Number (U.S. only).",
							maxLength: 5000,
						},
						verification: {
							type: 'object',
							description:
								"The individual's verification document information.",
							properties: {
								additional_document: {
									type: 'object',
									description:
										'A document showing address, either a passport, local ID card, or utility bill from a well-known utility company.',
									properties: {
										back: {
											type: 'string',
											description:
												'The back of an ID returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `identity_document`. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.',
											maxLength: 500,
										},
										front: {
											type: 'string',
											description:
												'The front of an ID returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `identity_document`. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.',
											maxLength: 500,
										},
									},
								},
								document: {
									type: 'object',
									description:
										'An identifying document, either a passport or local ID card.',
									properties: {
										back: {
											type: 'string',
											description:
												'The back of an ID returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `identity_document`. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.',
											maxLength: 500,
										},
										front: {
											type: 'string',
											description:
												'The front of an ID returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `identity_document`. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.',
											maxLength: 500,
										},
									},
								},
							},
						},
					},
				},
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
				settings: {
					type: 'object',
					description:
						'Options for customizing how the account functions within Stripe.',
					properties: {
						bacs_debit_payments: {
							type: 'object',
							description: 'Settings specific to Bacs Direct Debit payments.',
							properties: {
								display_name: {
									type: 'string',
									description:
										'The Bacs Direct Debit Display Name for this account. For payments made with Bacs Direct Debit, this name appears on the mandate as the statement descriptor. Mobile banking apps display it as the name of the business. To use custom branding, set the Bacs Direct Debit Display Name during or right after creation. Custom branding incurs an additional monthly fee for the platform. If you don\'t set the display name before requesting Bacs capability, it\'s automatically set as "Stripe" and the account is onboarded to Stripe branding, which is free.',
								},
							},
						},
						branding: {
							type: 'object',
							description:
								"Settings used to apply the account's branding to email receipts, invoices, Checkout, and other products.",
							properties: {
								icon: {
									type: 'string',
									description:
										'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) An icon for the account. Must be square and at least 128px x 128px.',
									maxLength: 5000,
								},
								logo: {
									type: 'string',
									description:
										"(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) A logo for the account that will be used in Checkout instead of the icon and without the account's name next to it if provided. Must be at least 128px x 128px.",
									maxLength: 5000,
								},
								primary_color: {
									type: 'string',
									description:
										'A CSS hex color value representing the primary branding color for this account.',
									maxLength: 5000,
								},
								secondary_color: {
									type: 'string',
									description:
										'A CSS hex color value representing the secondary branding color for this account.',
									maxLength: 5000,
								},
							},
						},
						card_issuing: {
							type: 'object',
							description:
								"Settings specific to the account's use of the Card Issuing product.",
							properties: {
								tos_acceptance: {
									type: 'object',
									description:
										"Details on the account's acceptance of the [Stripe Issuing Terms and Disclosures](https://docs.stripe.com/issuing/connect/tos_acceptance).",
									properties: {
										date: {
											type: 'integer',
											format: 'unix-time',
											description:
												'The Unix timestamp marking when the account representative accepted the service agreement.',
										},
										ip: {
											type: 'string',
											description:
												'The IP address from which the account representative accepted the service agreement.',
										},
										user_agent: {
											description:
												'The user agent of the browser from which the account representative accepted the service agreement.',
											anyOf: [
												{ type: 'string', maxLength: 5000 },
												{ type: 'string', enum: [''] },
											],
										},
									},
								},
							},
						},
						card_payments: {
							type: 'object',
							description: 'Settings specific to card charging on the account.',
							properties: {
								decline_on: {
									type: 'object',
									description:
										'Automatically declines certain charge types regardless of whether the card issuer accepted or declined the charge.',
									properties: {
										avs_failure: {
											type: 'boolean',
											description:
												'Whether Stripe automatically declines charges with an incorrect ZIP or postal code. This setting only applies when a ZIP or postal code is provided and they fail bank verification.',
										},
										cvc_failure: {
											type: 'boolean',
											description:
												'Whether Stripe automatically declines charges with an incorrect CVC. This setting only applies when a CVC is provided and it fails bank verification.',
										},
									},
								},
								statement_descriptor_prefix: {
									type: 'string',
									description:
										'The default text that appears on credit card statements when a charge is made. This field prefixes any dynamic `statement_descriptor` specified on the charge. `statement_descriptor_prefix` is useful for maximizing descriptor space for the dynamic portion.',
									maxLength: 10,
								},
								statement_descriptor_prefix_kana: {
									description:
										'The Kana variation of the default text that appears on credit card statements when a charge is made (Japan only). This field prefixes any dynamic `statement_descriptor_suffix_kana` specified on the charge. `statement_descriptor_prefix_kana` is useful for maximizing descriptor space for the dynamic portion.',
									anyOf: [
										{ type: 'string', maxLength: 10 },
										{ type: 'string', enum: [''] },
									],
								},
								statement_descriptor_prefix_kanji: {
									description:
										'The Kanji variation of the default text that appears on credit card statements when a charge is made (Japan only). This field prefixes any dynamic `statement_descriptor_suffix_kanji` specified on the charge. `statement_descriptor_prefix_kanji` is useful for maximizing descriptor space for the dynamic portion.',
									anyOf: [
										{ type: 'string', maxLength: 10 },
										{ type: 'string', enum: [''] },
									],
								},
							},
						},
						invoices: {
							type: 'object',
							description:
								"Settings specific to the account's use of Invoices.",
							properties: {
								default_account_tax_ids: {
									description:
										'The list of default Account Tax IDs to automatically include on invoices. Account Tax IDs get added when an invoice is finalized.',
									anyOf: [
										{
											type: 'array',
											items: { type: 'string', maxLength: 5000 },
										},
										{ type: 'string', enum: [''] },
									],
								},
								hosted_payment_method_save: {
									type: 'string',
									description:
										'Whether to save the payment method after a payment is completed for a one-time invoice or a subscription invoice when the customer already has a default payment method on the hosted invoice page.',
									enum: ['always', 'never', 'offer'],
								},
							},
						},
						payments: {
							type: 'object',
							description:
								'Settings that apply across payment methods for charging on the account.',
							properties: {
								statement_descriptor: {
									type: 'string',
									description:
										"The default text that appears on statements for non-card charges outside of Japan. For card charges, if you don't set a `statement_descriptor_prefix`, this text is also used as the statement descriptor prefix. In that case, if concatenating the statement descriptor suffix causes the combined statement descriptor to exceed 22 characters, we truncate the `statement_descriptor` text to limit the full descriptor to 22 characters. For more information about statement descriptors and their requirements, see the [account settings...",
									maxLength: 22,
								},
								statement_descriptor_kana: {
									type: 'string',
									description:
										'The Kana variation of `statement_descriptor` used for charges in Japan. Japanese statement descriptors have [special requirements](https://docs.stripe.com/get-started/account/statement-descriptors#set-japanese-statement-descriptors).',
									maxLength: 22,
								},
								statement_descriptor_kanji: {
									type: 'string',
									description:
										'The Kanji variation of `statement_descriptor` used for charges in Japan. Japanese statement descriptors have [special requirements](https://docs.stripe.com/get-started/account/statement-descriptors#set-japanese-statement-descriptors).',
									maxLength: 22,
								},
							},
						},
						payouts: {
							type: 'object',
							description: "Settings specific to the account's payouts.",
							properties: {
								debit_negative_balances: {
									type: 'boolean',
									description:
										'A Boolean indicating whether Stripe should try to reclaim negative balances from an attached bank account. For details, see [Understanding Connect Account Balances](https://docs.stripe.com/connect/account-balances).',
								},
								schedule: {
									type: 'object',
									description:
										'Details on when funds from charges are available, and when they are paid out to an external account. For details, see our [Setting Bank and Debit Card Payouts](https://docs.stripe.com/connect/bank-transfers#payout-information) documentation.',
									properties: {
										delay_days: {
											description:
												'The number of days charge funds are held before being paid out. May also be set to `minimum`, representing the lowest available value for the account country. Default is `minimum`. The `delay_days` parameter remains at the last configured value if `interval` is `manual`. [Learn more about controlling payout delay days](https://docs.stripe.com/connect/manage-payout-schedule).',
											anyOf: [
												{ type: 'string', enum: ['minimum'], maxLength: 5000 },
												{ type: 'integer' },
											],
										},
										interval: {
											type: 'string',
											description:
												'How frequently available funds are paid out. One of: `daily`, `manual`, `weekly`, or `monthly`. Default is `daily`.',
											enum: ['daily', 'manual', 'monthly', 'weekly'],
											maxLength: 5000,
										},
										monthly_anchor: {
											type: 'integer',
											description:
												'The day of the month when available funds are paid out, specified as a number between 1--31. Payouts nominally scheduled between the 29th and 31st of the month are instead sent on the last day of a shorter month. Required and applicable only if `interval` is `monthly`.',
										},
										monthly_payout_days: {
											type: 'array',
											description:
												'The days of the month when available funds are paid out, specified as an array of numbers between 1--31. Payouts nominally scheduled between the 29th and 31st of the month are instead sent on the last day of a shorter month. Required and applicable only if `interval` is `monthly` and `monthly_anchor` is not set.',
											items: { type: 'integer' },
										},
										weekly_anchor: {
											type: 'string',
											description:
												'The day of the week when available funds are paid out, specified as `monday`, `tuesday`, etc. Required and applicable only if `interval` is `weekly`.',
											enum: [
												'friday',
												'monday',
												'saturday',
												'sunday',
												'thursday',
												'tuesday',
												'wednesday',
											],
											maxLength: 5000,
										},
										weekly_payout_days: {
											type: 'array',
											description:
												'The days of the week when available funds are paid out, specified as an array, e.g., [`monday`, `tuesday`]. Required and applicable only if `interval` is `weekly`.',
											items: {
												type: 'string',
												enum: [
													'friday',
													'monday',
													'thursday',
													'tuesday',
													'wednesday',
												],
											},
										},
									},
								},
								statement_descriptor: {
									type: 'string',
									description:
										"The text that appears on the bank account statement for payouts. If not set, this defaults to the platform's bank descriptor as set in the Dashboard.",
									maxLength: 22,
								},
							},
						},
						paypay_payments: {
							type: 'object',
							description: 'Settings specific to the PayPay payments method.',
							properties: {
								additional_files: {
									type: 'array',
									description:
										'Additional files that are required to support the onboarding process of your business.',
									items: { type: 'string', maxLength: 5000 },
								},
								goods_type: {
									type: 'string',
									description:
										'The type of goods your business sells. Use `digital_content` if you sell digital content. Use `other` for all other types of goods or services.',
									enum: ['digital_content', 'other'],
								},
								site: {
									type: 'object',
									description: "Details regarding your business's website.",
									properties: {
										accessible: {
											type: 'object',
											description:
												"Additional information about your business's website.",
											properties: {},
										},
										in_development: {
											type: 'object',
											description:
												"Additional information about your business's website.",
											required: ['password'],
											properties: {
												password: {
													type: 'string',
													description:
														"The password needed to access your business's website.",
													maxLength: 5000,
												},
												username: {
													type: 'string',
													description:
														"The username needed to access your business's website.",
													maxLength: 5000,
												},
											},
										},
										restricted: {
											type: 'object',
											description:
												"Additional information about your business's website.",
											properties: {
												payment_flow_file: {
													type: 'string',
													description:
														'The file explaining the payment flow for your business.',
													maxLength: 5000,
												},
											},
										},
										type: {
											type: 'string',
											description: "The status of your business's website.",
											enum: ['accessible', 'in_development', 'restricted'],
										},
									},
								},
							},
						},
						sepa_debit_payments: {
							type: 'object',
							description: 'Settings specific to SEPA Direct Debit payments.',
							properties: {
								creditor_id: {
									type: 'string',
									description:
										'The business creditor id for european payments.',
								},
							},
						},
						treasury: {
							type: 'object',
							description:
								"Settings specific to the account's Treasury FinancialAccounts.",
							properties: {
								tos_acceptance: {
									type: 'object',
									description:
										"Details on the account's acceptance of the Stripe Treasury Services Agreement.",
									properties: {
										date: {
											type: 'integer',
											format: 'unix-time',
											description:
												'The Unix timestamp marking when the account representative accepted the service agreement.',
										},
										ip: {
											type: 'string',
											description:
												'The IP address from which the account representative accepted the service agreement.',
										},
										user_agent: {
											description:
												'The user agent of the browser from which the account representative accepted the service agreement.',
											anyOf: [
												{ type: 'string', maxLength: 5000 },
												{ type: 'string', enum: [''] },
											],
										},
									},
								},
							},
						},
					},
				},
				tos_acceptance: {
					type: 'object',
					description:
						"Details on the account's acceptance of the [Stripe Services Agreement](https://docs.stripe.com/connect/updating-accounts#tos-acceptance). This property can only be updated for accounts where [controller.requirement_collection](https://docs.stripe.com/api/accounts/object#account_object-controller-requirement_collection) is `application`, which includes Custom accounts. This property defaults to a `full` service agreement when empty.",
					properties: {
						date: {
							type: 'integer',
							format: 'unix-time',
							description:
								'The Unix timestamp marking when the account representative accepted their service agreement.',
						},
						ip: {
							type: 'string',
							description:
								'The IP address from which the account representative accepted their service agreement.',
						},
						service_agreement: {
							type: 'string',
							description: "The user's service agreement type.",
							maxLength: 5000,
						},
						user_agent: {
							type: 'string',
							description:
								'The user agent of the browser from which the account representative accepted their service agreement.',
							maxLength: 5000,
						},
					},
				},
			},
			required: ['account'],
		},
		output: { $ref: 'account' },
		empty: false,
		bodyAlternatives: [],
	}),
	'accounts.updateCapability': () => ({
		id: 'accounts.updateCapability',
		method: 'POST',
		path: '/v1/accounts/{account}/capabilities/{capability}',
		request: 'form',
		response: 'json',
		fields: [
			['account', 'path', 'account'],
			['capability', 'path', 'capability'],
			['expand', 'body', 'expand'],
			['requested', 'body', 'requested'],
		],
		input: {
			type: 'object',
			properties: {
				account: { type: 'string', maxLength: 5000 },
				capability: {
					type: 'string',
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				requested: {
					type: 'boolean',
					description:
						"To request a new capability for an account, pass true. There can be a delay before the requested capability becomes active. If the capability has any activation requirements, the response includes them in the `requirements` arrays. If a capability isn't permanent, you can remove it from the account by passing false. Some capabilities are permanent after they've been requested. Attempting to remove a permanent capability returns an error.",
				},
			},
			required: ['account', 'capability'],
		},
		output: { $ref: 'capability' },
		empty: false,
		bodyAlternatives: [],
	}),
	'accounts.updateExternalAccount': () => ({
		id: 'accounts.updateExternalAccount',
		method: 'POST',
		path: '/v1/accounts/{account}/external_accounts/{id}',
		request: 'form',
		response: 'json',
		fields: [
			['account', 'path', 'account'],
			['id', 'path', 'id'],
			['account_holder_name', 'body', 'account_holder_name'],
			['account_holder_type', 'body', 'account_holder_type'],
			['account_type', 'body', 'account_type'],
			['address_city', 'body', 'address_city'],
			['address_country', 'body', 'address_country'],
			['address_line1', 'body', 'address_line1'],
			['address_line2', 'body', 'address_line2'],
			['address_state', 'body', 'address_state'],
			['address_zip', 'body', 'address_zip'],
			['default_for_currency', 'body', 'default_for_currency'],
			['documents', 'body', 'documents'],
			['exp_month', 'body', 'exp_month'],
			['exp_year', 'body', 'exp_year'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
			['name', 'body', 'name'],
		],
		input: {
			type: 'object',
			properties: {
				account: { type: 'string', maxLength: 5000 },
				id: { type: 'string' },
				account_holder_name: {
					type: 'string',
					description:
						'The name of the person or business that owns the bank account.',
					maxLength: 5000,
				},
				account_holder_type: {
					type: 'string',
					description:
						'The type of entity that holds the account. This can be either `individual` or `company`.',
					enum: ['', 'company', 'individual'],
					maxLength: 5000,
				},
				account_type: {
					type: 'string',
					description:
						'The bank account type. This can only be `checking` or `savings` in most countries. In Japan, this can only be `futsu` or `toza`.',
					enum: ['checking', 'futsu', 'savings', 'toza'],
					maxLength: 5000,
				},
				address_city: {
					type: 'string',
					description: 'City/District/Suburb/Town/Village.',
					maxLength: 5000,
				},
				address_country: {
					type: 'string',
					description:
						'Billing address country, if provided when creating card.',
					maxLength: 5000,
				},
				address_line1: {
					type: 'string',
					description: 'Address line 1 (Street address/PO Box/Company name).',
					maxLength: 5000,
				},
				address_line2: {
					type: 'string',
					description: 'Address line 2 (Apartment/Suite/Unit/Building).',
					maxLength: 5000,
				},
				address_state: {
					type: 'string',
					description: 'State/County/Province/Region.',
					maxLength: 5000,
				},
				address_zip: {
					type: 'string',
					description: 'ZIP or postal code.',
					maxLength: 5000,
				},
				default_for_currency: {
					type: 'boolean',
					description:
						'When set to true, this becomes the default external account for its currency.',
				},
				documents: {
					type: 'object',
					description:
						'Documents that may be submitted to satisfy various informational requests.',
					properties: {
						bank_account_ownership_verification: {
							type: 'object',
							description:
								'One or more documents that support the [Bank account ownership verification](https://support.stripe.com/questions/bank-account-ownership-verification) requirement. Must be a document associated with the bank account that displays the last 4 digits of the account number, either a statement or a check.',
							properties: {
								files: {
									type: 'array',
									description:
										'One or more document ids returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `account_requirement`.',
									items: { type: 'string', maxLength: 500 },
								},
							},
						},
					},
				},
				exp_month: {
					type: 'string',
					description:
						'Two digit number representing the card’s expiration month.',
					maxLength: 5000,
				},
				exp_year: {
					type: 'string',
					description:
						'Four digit number representing the card’s expiration year.',
					maxLength: 5000,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
				name: {
					type: 'string',
					description: 'Cardholder name.',
					maxLength: 5000,
				},
			},
			required: ['account', 'id'],
		},
		output: { $ref: 'external_account' },
		empty: false,
		bodyAlternatives: [],
	}),
	'accounts.updatePerson': () => ({
		id: 'accounts.updatePerson',
		method: 'POST',
		path: '/v1/accounts/{account}/persons/{person}',
		request: 'form',
		response: 'json',
		fields: [
			['account', 'path', 'account'],
			['person', 'path', 'person'],
			['additional_tos_acceptances', 'body', 'additional_tos_acceptances'],
			['address', 'body', 'address'],
			['address_kana', 'body', 'address_kana'],
			['address_kanji', 'body', 'address_kanji'],
			['dob', 'body', 'dob'],
			['documents', 'body', 'documents'],
			['email', 'body', 'email'],
			['expand', 'body', 'expand'],
			['first_name', 'body', 'first_name'],
			['first_name_kana', 'body', 'first_name_kana'],
			['first_name_kanji', 'body', 'first_name_kanji'],
			['full_name_aliases', 'body', 'full_name_aliases'],
			['gender', 'body', 'gender'],
			['id_number', 'body', 'id_number'],
			['id_number_secondary', 'body', 'id_number_secondary'],
			['last_name', 'body', 'last_name'],
			['last_name_kana', 'body', 'last_name_kana'],
			['last_name_kanji', 'body', 'last_name_kanji'],
			['maiden_name', 'body', 'maiden_name'],
			['metadata', 'body', 'metadata'],
			['nationality', 'body', 'nationality'],
			['person_token', 'body', 'person_token'],
			['phone', 'body', 'phone'],
			['political_exposure', 'body', 'political_exposure'],
			['registered_address', 'body', 'registered_address'],
			['relationship', 'body', 'relationship'],
			['ssn_last_4', 'body', 'ssn_last_4'],
			['us_cfpb_data', 'body', 'us_cfpb_data'],
			['verification', 'body', 'verification'],
		],
		input: {
			type: 'object',
			properties: {
				account: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				person: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				additional_tos_acceptances: {
					type: 'object',
					description:
						"Details on the legal guardian's or authorizer's acceptance of the required Stripe agreements.",
					properties: {
						account: {
							type: 'object',
							description:
								"Details on the legal guardian's acceptance of the main Stripe service agreement.",
							properties: {
								date: {
									type: 'integer',
									format: 'unix-time',
									description:
										'The Unix timestamp marking when the account representative accepted the service agreement.',
								},
								ip: {
									type: 'string',
									description:
										'The IP address from which the account representative accepted the service agreement.',
								},
								user_agent: {
									description:
										'The user agent of the browser from which the account representative accepted the service agreement.',
									anyOf: [
										{ type: 'string', maxLength: 5000 },
										{ type: 'string', enum: [''] },
									],
								},
							},
						},
					},
				},
				address: {
					type: 'object',
					description: "The person's address.",
					properties: {
						city: {
							type: 'string',
							description: 'City, district, suburb, town, or village.',
							maxLength: 100,
						},
						country: {
							type: 'string',
							description:
								'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
							maxLength: 5000,
						},
						line1: {
							type: 'string',
							description:
								'Address line 1, such as the street, PO Box, or company name.',
							maxLength: 200,
						},
						line2: {
							type: 'string',
							description:
								'Address line 2, such as the apartment, suite, unit, or building.',
							maxLength: 200,
						},
						postal_code: {
							type: 'string',
							description: 'ZIP or postal code.',
							maxLength: 5000,
						},
						state: {
							type: 'string',
							description:
								'State, county, province, or region ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).',
							maxLength: 5000,
						},
					},
				},
				address_kana: {
					type: 'object',
					description:
						"The Kana variation of the person's address (Japan only).",
					properties: {
						city: {
							type: 'string',
							description: 'City or ward.',
							maxLength: 5000,
						},
						country: {
							type: 'string',
							description:
								'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
							maxLength: 5000,
						},
						line1: {
							type: 'string',
							description: 'Block or building number.',
							maxLength: 5000,
						},
						line2: {
							type: 'string',
							description: 'Building details.',
							maxLength: 5000,
						},
						postal_code: {
							type: 'string',
							description: 'Postal code.',
							maxLength: 5000,
						},
						state: {
							type: 'string',
							description: 'Prefecture.',
							maxLength: 5000,
						},
						town: {
							type: 'string',
							description: 'Town or cho-me.',
							maxLength: 5000,
						},
					},
				},
				address_kanji: {
					type: 'object',
					description:
						"The Kanji variation of the person's address (Japan only).",
					properties: {
						city: {
							type: 'string',
							description: 'City or ward.',
							maxLength: 5000,
						},
						country: {
							type: 'string',
							description:
								'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
							maxLength: 5000,
						},
						line1: {
							type: 'string',
							description: 'Block or building number.',
							maxLength: 5000,
						},
						line2: {
							type: 'string',
							description: 'Building details.',
							maxLength: 5000,
						},
						postal_code: {
							type: 'string',
							description: 'Postal code.',
							maxLength: 5000,
						},
						state: {
							type: 'string',
							description: 'Prefecture.',
							maxLength: 5000,
						},
						town: {
							type: 'string',
							description: 'Town or cho-me.',
							maxLength: 5000,
						},
					},
				},
				dob: {
					description: "The person's date of birth.",
					anyOf: [
						{
							type: 'object',
							required: ['day', 'month', 'year'],
							properties: {
								day: {
									type: 'integer',
									description: 'The day of birth, between 1 and 31.',
								},
								month: {
									type: 'integer',
									description: 'The month of birth, between 1 and 12.',
								},
								year: {
									type: 'integer',
									description: 'The four-digit year of birth.',
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				documents: {
					type: 'object',
					description:
						'Documents that may be submitted to satisfy various informational requests.',
					properties: {
						company_authorization: {
							type: 'object',
							description:
								'One or more documents that demonstrate proof that this person is authorized to represent the company.',
							properties: {
								files: {
									type: 'array',
									description:
										'One or more document ids returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `account_requirement`.',
									items: {
										anyOf: [
											{ type: 'string', maxLength: 500 },
											{ type: 'string', enum: [''] },
										],
									},
								},
							},
						},
						passport: {
							type: 'object',
							description:
								"One or more documents showing the person's passport page with photo and personal data.",
							properties: {
								files: {
									type: 'array',
									description:
										'One or more document ids returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `account_requirement`.',
									items: {
										anyOf: [
											{ type: 'string', maxLength: 500 },
											{ type: 'string', enum: [''] },
										],
									},
								},
							},
						},
						visa: {
							type: 'object',
							description:
								"One or more documents showing the person's visa required for living in the country where they are residing.",
							properties: {
								files: {
									type: 'array',
									description:
										'One or more document ids returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `account_requirement`.',
									items: {
										anyOf: [
											{ type: 'string', maxLength: 500 },
											{ type: 'string', enum: [''] },
										],
									},
								},
							},
						},
					},
				},
				email: {
					type: 'string',
					description: "The person's email address.",
					maxLength: 800,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				first_name: {
					type: 'string',
					description: "The person's first name.",
					maxLength: 5000,
				},
				first_name_kana: {
					type: 'string',
					description:
						"The Kana variation of the person's first name (Japan only).",
					maxLength: 5000,
				},
				first_name_kanji: {
					type: 'string',
					description:
						"The Kanji variation of the person's first name (Japan only).",
					maxLength: 5000,
				},
				full_name_aliases: {
					description:
						'A list of alternate names or aliases that the person is known by.',
					anyOf: [
						{ type: 'array', items: { type: 'string', maxLength: 5000 } },
						{ type: 'string', enum: [''] },
					],
				},
				gender: {
					type: 'string',
					description:
						'The person\'s gender (International regulations require either "male" or "female").',
				},
				id_number: {
					type: 'string',
					description:
						"The person's ID number, as appropriate for their country. For example, a social security number in the U.S., social insurance number in Canada, etc. Instead of the number itself, you can also provide a [PII token provided by Stripe.js](https://docs.stripe.com/js/tokens/create_token?type=pii). Changing this value for the account's representative requires that the account re-accept the [terms of service](https://docs.stripe.com/api/accounts/object#account_object-tos_acceptance).",
					maxLength: 5000,
				},
				id_number_secondary: {
					type: 'string',
					description:
						"The person's secondary ID number, as appropriate for their country, will be used for enhanced verification checks. In Thailand, this would be the laser code found on the back of an ID card. Instead of the number itself, you can also provide a [PII token provided by Stripe.js](https://docs.stripe.com/js/tokens/create_token?type=pii). Changing this value for the account's representative requires that the account re-accept the [terms of service](https://docs.stripe.com/api/accounts/object#account_object-tos_acceptance).",
					maxLength: 5000,
				},
				last_name: {
					type: 'string',
					description: "The person's last name.",
					maxLength: 5000,
				},
				last_name_kana: {
					type: 'string',
					description:
						"The Kana variation of the person's last name (Japan only).",
					maxLength: 5000,
				},
				last_name_kanji: {
					type: 'string',
					description:
						"The Kanji variation of the person's last name (Japan only).",
					maxLength: 5000,
				},
				maiden_name: {
					type: 'string',
					description: "The person's maiden name.",
					maxLength: 5000,
				},
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
				nationality: {
					type: 'string',
					description:
						'The country where the person is a national. Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)), or "XX" if unavailable.',
					maxLength: 5000,
				},
				person_token: {
					type: 'string',
					description:
						'A [person token](https://docs.stripe.com/connect/account-tokens), used to securely provide details to the person.',
					maxLength: 5000,
				},
				phone: { type: 'string', description: "The person's phone number." },
				political_exposure: {
					type: 'string',
					description:
						'Indicates if the person or any of their representatives, family members, or other closely related persons, declares that they hold or have held an important public job or function, in any jurisdiction.',
					enum: ['existing', 'none'],
				},
				registered_address: {
					type: 'object',
					description: "The person's registered address.",
					properties: {
						city: {
							type: 'string',
							description: 'City, district, suburb, town, or village.',
							maxLength: 100,
						},
						country: {
							type: 'string',
							description:
								'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
							maxLength: 5000,
						},
						line1: {
							type: 'string',
							description:
								'Address line 1, such as the street, PO Box, or company name.',
							maxLength: 200,
						},
						line2: {
							type: 'string',
							description:
								'Address line 2, such as the apartment, suite, unit, or building.',
							maxLength: 200,
						},
						postal_code: {
							type: 'string',
							description: 'ZIP or postal code.',
							maxLength: 5000,
						},
						state: {
							type: 'string',
							description:
								'State, county, province, or region ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).',
							maxLength: 5000,
						},
					},
				},
				relationship: {
					type: 'object',
					description:
						"The relationship that this person has with the account's legal entity.",
					properties: {
						authorizer: {
							type: 'boolean',
							description:
								"Whether the person is the authorizer of the account's representative.",
						},
						director: {
							type: 'boolean',
							description:
								"Whether the person is a director of the account's legal entity. Directors are typically members of the governing board of the company, or responsible for ensuring the company meets its regulatory obligations.",
						},
						executive: {
							type: 'boolean',
							description:
								'Whether the person has significant responsibility to control, manage, or direct the organization.',
						},
						legal_guardian: {
							type: 'boolean',
							description:
								"Whether the person is the legal guardian of the account's representative.",
						},
						owner: {
							type: 'boolean',
							description:
								'Whether the person is an owner of the account’s legal entity.',
						},
						percent_ownership: {
							description:
								"The percent owned by the person of the account's legal entity.",
							anyOf: [{ type: 'number' }, { type: 'string', enum: [''] }],
						},
						representative: {
							type: 'boolean',
							description:
								'Whether the person is authorized as the primary representative of the account. This is the person nominated by the business to provide information about themselves, and general information about the account. There can only be one representative at any given time. At the time the account is created, this person should be set to the person responsible for opening the account.',
						},
						title: {
							type: 'string',
							description: "The person's title (e.g., CEO, Support Engineer).",
							maxLength: 5000,
						},
					},
				},
				ssn_last_4: {
					type: 'string',
					description:
						"The last four digits of the person's Social Security number (U.S. only). Changing this value for the account's representative requires that the account re-accept the [terms of service](https://docs.stripe.com/api/accounts/object#account_object-tos_acceptance).",
				},
				us_cfpb_data: {
					type: 'object',
					description: 'Demographic data related to the person.',
					properties: {
						ethnicity_details: {
							type: 'object',
							description: 'The persons ethnicity details',
							properties: {
								ethnicity: {
									type: 'array',
									description: 'The persons ethnicity',
									items: {
										type: 'string',
										enum: [
											'cuban',
											'hispanic_or_latino',
											'mexican',
											'not_hispanic_or_latino',
											'other_hispanic_or_latino',
											'prefer_not_to_answer',
											'puerto_rican',
										],
									},
								},
								ethnicity_other: {
									type: 'string',
									description:
										'Please specify your origin, when other is selected.',
									maxLength: 5000,
								},
							},
						},
						race_details: {
							type: 'object',
							description: 'The persons race details',
							properties: {
								race: {
									type: 'array',
									description: 'The persons race.',
									items: {
										type: 'string',
										enum: [
											'african_american',
											'american_indian_or_alaska_native',
											'asian',
											'asian_indian',
											'black_or_african_american',
											'chinese',
											'ethiopian',
											'filipino',
											'guamanian_or_chamorro',
											'haitian',
											'jamaican',
											'japanese',
											'korean',
											'native_hawaiian',
											'native_hawaiian_or_other_pacific_islander',
											'nigerian',
											'other_asian',
											'other_black_or_african_american',
											'other_pacific_islander',
											'prefer_not_to_answer',
											'samoan',
											'somali',
											'vietnamese',
											'white',
										],
									},
								},
								race_other: {
									type: 'string',
									description:
										'Please specify your race, when other is selected.',
									maxLength: 5000,
								},
							},
						},
						self_identified_gender: {
							type: 'string',
							description: 'The persons self-identified gender',
							maxLength: 5000,
						},
					},
				},
				verification: {
					type: 'object',
					description: "The person's verification status.",
					properties: {
						additional_document: {
							type: 'object',
							description:
								'A document showing address, either a passport, local ID card, or utility bill from a well-known utility company.',
							properties: {
								back: {
									type: 'string',
									description:
										'The back of an ID returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `identity_document`. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.',
									maxLength: 500,
								},
								front: {
									type: 'string',
									description:
										'The front of an ID returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `identity_document`. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.',
									maxLength: 500,
								},
							},
						},
						document: {
							type: 'object',
							description:
								'An identifying document, either a passport or local ID card.',
							properties: {
								back: {
									type: 'string',
									description:
										'The back of an ID returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `identity_document`. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.',
									maxLength: 500,
								},
								front: {
									type: 'string',
									description:
										'The front of an ID returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `identity_document`. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.',
									maxLength: 500,
								},
							},
						},
					},
				},
			},
			required: ['account', 'person'],
		},
		output: { $ref: 'person' },
		empty: false,
		bodyAlternatives: [],
	}),
	'applePay.domains.create': () => ({
		id: 'applePay.domains.create',
		method: 'POST',
		path: '/v1/apple_pay/domains',
		request: 'form',
		response: 'json',
		fields: [
			['domain_name', 'body', 'domain_name'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				domain_name: { type: 'string' },
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['domain_name'],
		},
		output: { $ref: 'apple_pay_domain' },
		empty: false,
		bodyAlternatives: [],
	}),
	'applePay.domains.delete': () => ({
		id: 'applePay.domains.delete',
		method: 'DELETE',
		path: '/v1/apple_pay/domains/{domain}',
		request: 'none',
		response: 'json',
		fields: [['domain', 'path', 'domain']],
		input: {
			type: 'object',
			properties: { domain: { type: 'string', maxLength: 5000 } },
			required: ['domain'],
		},
		output: { $ref: 'deleted_apple_pay_domain' },
		empty: false,
		bodyAlternatives: [],
	}),
	'applePay.domains.get': () => ({
		id: 'applePay.domains.get',
		method: 'GET',
		path: '/v1/apple_pay/domains/{domain}',
		request: 'none',
		response: 'json',
		fields: [
			['domain', 'path', 'domain'],
			['expand', 'query', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				domain: { type: 'string', maxLength: 5000 },
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
			},
			required: ['domain'],
		},
		output: { $ref: 'apple_pay_domain' },
		empty: false,
		bodyAlternatives: [],
	}),
	'applePay.domains.list': () => ({
		id: 'applePay.domains.list',
		method: 'GET',
		path: '/v1/apple_pay/domains',
		request: 'none',
		response: 'json',
		fields: [
			['domain_name', 'query', 'domain_name'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				domain_name: { type: 'string', maxLength: 5000 },
				ending_before: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'apple_pay_domain' } },
				has_more: {
					type: 'boolean',
					description:
						'True if this list has another page of items after this one that can be fetched.',
				},
				object: {
					type: 'string',
					description:
						"String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
					enum: ['list'],
				},
				url: {
					type: 'string',
					description: 'The URL where this list can be accessed.',
					maxLength: 5000,
					pattern: '^/v1/apple_pay/domains',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'applicationFees.createRefund': () => ({
		id: 'applicationFees.createRefund',
		method: 'POST',
		path: '/v1/application_fees/{id}/refunds',
		request: 'form',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['amount', 'body', 'amount'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				amount: {
					type: 'integer',
					description:
						'A positive integer, in _cents (or local equivalent)_, representing how much of this fee to refund. Can refund only up to the remaining unrefunded amount of the fee.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				metadata: {
					type: 'object',
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					additionalProperties: { type: 'string' },
				},
			},
			required: ['id'],
		},
		output: { $ref: 'fee_refund' },
		empty: false,
		bodyAlternatives: [],
	}),
	'applicationFees.get': () => ({
		id: 'applicationFees.get',
		method: 'GET',
		path: '/v1/application_fees/{id}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['id', 'path', 'id'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['id'],
		},
		output: { $ref: 'application_fee' },
		empty: false,
		bodyAlternatives: [],
	}),
	'applicationFees.getRefund': () => ({
		id: 'applicationFees.getRefund',
		method: 'GET',
		path: '/v1/application_fees/{fee}/refunds/{id}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['fee', 'path', 'fee'],
			['id', 'path', 'id'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				fee: { type: 'string', maxLength: 5000 },
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['fee', 'id'],
		},
		output: { $ref: 'fee_refund' },
		empty: false,
		bodyAlternatives: [],
	}),
	'applicationFees.list': () => ({
		id: 'applicationFees.list',
		method: 'GET',
		path: '/v1/application_fees',
		request: 'none',
		response: 'json',
		fields: [
			['charge', 'query', 'charge'],
			['created', 'query', 'created'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				charge: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return application fees for the charge specified by this charge ID.',
				},
				created: {
					anyOf: [
						{
							type: 'object',
							properties: {
								gt: {
									type: 'integer',
									description: 'Minimum value to filter by (exclusive)',
								},
								gte: {
									type: 'integer',
									description: 'Minimum value to filter by (inclusive)',
								},
								lt: {
									type: 'integer',
									description: 'Maximum value to filter by (exclusive)',
								},
								lte: {
									type: 'integer',
									description: 'Maximum value to filter by (inclusive)',
								},
							},
						},
						{ type: 'integer' },
					],
					description:
						'Only return applications fees that were created during the given date interval.',
				},
				ending_before: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'application_fee' } },
				has_more: {
					type: 'boolean',
					description:
						'True if this list has another page of items after this one that can be fetched.',
				},
				object: {
					type: 'string',
					description:
						"String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
					enum: ['list'],
				},
				url: {
					type: 'string',
					description: 'The URL where this list can be accessed.',
					maxLength: 5000,
					pattern: '^/v1/application_fees',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'applicationFees.listRefunds': () => ({
		id: 'applicationFees.listRefunds',
		method: 'GET',
		path: '/v1/application_fees/{id}/refunds',
		request: 'none',
		response: 'json',
		fields: [
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['id', 'path', 'id'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				ending_before: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: {
					type: 'array',
					description: 'Details about each object.',
					items: { $ref: 'fee_refund' },
				},
				has_more: {
					type: 'boolean',
					description:
						'True if this list has another page of items after this one that can be fetched.',
				},
				object: {
					type: 'string',
					description:
						"String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
					enum: ['list'],
				},
				url: {
					type: 'string',
					description: 'The URL where this list can be accessed.',
					maxLength: 5000,
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'applicationFees.updateRefund': () => ({
		id: 'applicationFees.updateRefund',
		method: 'POST',
		path: '/v1/application_fees/{fee}/refunds/{id}',
		request: 'form',
		response: 'json',
		fields: [
			['fee', 'path', 'fee'],
			['id', 'path', 'id'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
		],
		input: {
			type: 'object',
			properties: {
				fee: { type: 'string', maxLength: 5000 },
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
			},
			required: ['fee', 'id'],
		},
		output: { $ref: 'fee_refund' },
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.installs.create': () => ({
		id: 'apps.installs.create',
		method: 'POST',
		path: '/v1/apps/installs',
		request: 'form',
		response: 'json',
		fields: [
			['app', 'body', 'app'],
			['channel', 'body', 'channel'],
			['code_challenge', 'body', 'code_challenge'],
			['code_challenge_method', 'body', 'code_challenge_method'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				app: {
					type: 'string',
					description: 'The ID of the app to install.',
					maxLength: 5000,
				},
				channel: {
					type: 'string',
					description:
						'The distribution channel to install from. Defaults to `public`, which only app developers and embedding platforms can use. An account installing its own private app must pass `private_test` or `private_live`, matching the mode of the API key.',
					enum: ['private_live', 'private_test', 'public', 'testing'],
				},
				code_challenge: {
					type: 'string',
					description:
						'For OAuth apps, the PKCE code challenge used to issue the `auth_code` returned on the install. Must be 43 to 128 characters and contain only letters, numbers, `-`, `.`, `_`, and `~`. Only applies to installs made by the app developer or an embedding platform; ignored when an account installs its own private app.',
					maxLength: 5000,
				},
				code_challenge_method: {
					type: 'string',
					description:
						'The method used to derive `code_challenge`. Required when `code_challenge` is provided, and must be `S256`.',
					maxLength: 5000,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['app'],
		},
		output: { $ref: 'apps.install' },
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.installs.get': () => ({
		id: 'apps.installs.get',
		method: 'GET',
		path: '/v1/apps/installs/{id}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['id', 'path', 'id'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['id'],
		},
		output: { $ref: 'apps.install' },
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.installs.list': () => ({
		id: 'apps.installs.list',
		method: 'GET',
		path: '/v1/apps/installs',
		request: 'none',
		response: 'json',
		fields: [
			['account', 'query', 'account'],
			['app', 'query', 'app'],
			['approval_required', 'query', 'approval_required'],
			['channel', 'query', 'channel'],
			['created', 'query', 'created'],
			['created_by', 'query', 'created_by'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
			['status', 'query', 'status'],
		],
		input: {
			type: 'object',
			properties: {
				account: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return installs made by this account. Only useful to an app developer filtering by its own app with its own key, whose list spans the accounts that installed the app; other lists only accept the authenticated account.',
				},
				app: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return installs for the app specified by this app ID.',
				},
				approval_required: {
					type: 'boolean',
					description:
						'Only return installs whose installer must authorize pending permissions, content security policy entries, or endpoints.',
				},
				channel: {
					type: 'string',
					enum: ['private_live', 'private_test', 'public', 'testing'],
					description:
						'Only return installs in the distribution channel specified by this channel name.',
				},
				created: {
					anyOf: [
						{
							type: 'object',
							properties: {
								gt: {
									type: 'integer',
									description: 'Minimum value to filter by (exclusive)',
								},
								gte: {
									type: 'integer',
									description: 'Minimum value to filter by (inclusive)',
								},
								lt: {
									type: 'integer',
									description: 'Maximum value to filter by (exclusive)',
								},
								lte: {
									type: 'integer',
									description: 'Maximum value to filter by (inclusive)',
								},
							},
						},
						{ type: 'integer' },
					],
					description:
						'Only return app installs that were created during the given date interval.',
				},
				created_by: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return installs created by the embedding platform specified by this account ID.',
				},
				ending_before: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
				status: {
					type: 'string',
					enum: [
						'install_failed',
						'installed',
						'installing',
						'uninstall_failed',
						'uninstalling',
					],
					maxLength: 5000,
					description:
						'Only return installs with the given status: `installed`, `installing`, `install_failed`, `uninstalling`, or `uninstall_failed`.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'apps.install' } },
				has_more: {
					type: 'boolean',
					description:
						'True if this list has another page of items after this one that can be fetched.',
				},
				object: {
					type: 'string',
					description:
						"String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
					enum: ['list'],
				},
				url: {
					type: 'string',
					description: 'The URL where this list can be accessed.',
					maxLength: 5000,
					pattern: '^/v1/apps/installs',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.installs.uninstall': () => ({
		id: 'apps.installs.uninstall',
		method: 'POST',
		path: '/v1/apps/installs/{id}/uninstall',
		request: 'form',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['id'],
		},
		output: { $ref: 'apps.install' },
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.installs.update': () => ({
		id: 'apps.installs.update',
		method: 'POST',
		path: '/v1/apps/installs/{id}',
		request: 'form',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['id'],
		},
		output: { $ref: 'apps.install' },
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.secrets.create': () => ({
		id: 'apps.secrets.create',
		method: 'POST',
		path: '/v1/apps/secrets',
		request: 'form',
		response: 'json',
		fields: [
			['expand', 'body', 'expand'],
			['expires_at', 'body', 'expires_at'],
			['name', 'body', 'name'],
			['payload', 'body', 'payload'],
			['scope', 'body', 'scope'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				expires_at: {
					type: 'integer',
					format: 'unix-time',
					description:
						'The Unix timestamp for the expiry time of the secret, after which the secret deletes.',
				},
				name: {
					type: 'string',
					description: "A name for the secret that's unique within the scope.",
					maxLength: 5000,
				},
				payload: {
					type: 'string',
					description: 'The plaintext secret value to be stored.',
					maxLength: 5000,
				},
				scope: {
					type: 'object',
					description:
						'Specifies the scoping of the secret. Requests originating from UI extensions can only access account-scoped secrets or secrets scoped to their own user.',
					required: ['type'],
					properties: {
						type: {
							type: 'string',
							description: 'The secret scope type.',
							enum: ['account', 'user'],
						},
						user: {
							type: 'string',
							description:
								'The user ID. This field is required if `type` is set to `user`, and should not be provided if `type` is set to `account`.',
							maxLength: 5000,
						},
					},
				},
			},
			required: ['name', 'payload', 'scope'],
		},
		output: { $ref: 'apps.secret' },
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.secrets.deleteWhere': () => ({
		id: 'apps.secrets.deleteWhere',
		method: 'POST',
		path: '/v1/apps/secrets/delete',
		request: 'form',
		response: 'json',
		fields: [
			['expand', 'body', 'expand'],
			['name', 'body', 'name'],
			['scope', 'body', 'scope'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				name: {
					type: 'string',
					description: "A name for the secret that's unique within the scope.",
					maxLength: 5000,
				},
				scope: {
					type: 'object',
					description:
						'Specifies the scoping of the secret. Requests originating from UI extensions can only access account-scoped secrets or secrets scoped to their own user.',
					required: ['type'],
					properties: {
						type: {
							type: 'string',
							description: 'The secret scope type.',
							enum: ['account', 'user'],
						},
						user: {
							type: 'string',
							description:
								'The user ID. This field is required if `type` is set to `user`, and should not be provided if `type` is set to `account`.',
							maxLength: 5000,
						},
					},
				},
			},
			required: ['name', 'scope'],
		},
		output: { $ref: 'apps.secret' },
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.secrets.find': () => ({
		id: 'apps.secrets.find',
		method: 'GET',
		path: '/v1/apps/secrets/find',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['name', 'query', 'name'],
			['scope', 'query', 'scope'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				name: {
					type: 'string',
					maxLength: 5000,
					description: "A name for the secret that's unique within the scope.",
				},
				scope: {
					type: 'object',
					required: ['type'],
					properties: {
						type: {
							type: 'string',
							description: 'The secret scope type.',
							enum: ['account', 'user'],
						},
						user: {
							type: 'string',
							description:
								'The user ID. This field is required if `type` is set to `user`, and should not be provided if `type` is set to `account`.',
							maxLength: 5000,
						},
					},
					description:
						'Specifies the scoping of the secret. Requests originating from UI extensions can only access account-scoped secrets or secrets scoped to their own user.',
				},
			},
			required: ['name', 'scope'],
		},
		output: { $ref: 'apps.secret' },
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.secrets.list': () => ({
		id: 'apps.secrets.list',
		method: 'GET',
		path: '/v1/apps/secrets',
		request: 'none',
		response: 'json',
		fields: [
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['scope', 'query', 'scope'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				ending_before: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				scope: {
					type: 'object',
					required: ['type'],
					properties: {
						type: {
							type: 'string',
							description: 'The secret scope type.',
							enum: ['account', 'user'],
						},
						user: {
							type: 'string',
							description:
								'The user ID. This field is required if `type` is set to `user`, and should not be provided if `type` is set to `account`.',
							maxLength: 5000,
						},
					},
					description:
						'Specifies the scoping of the secret. Requests originating from UI extensions can only access account-scoped secrets or secrets scoped to their own user.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
			},
			required: ['scope'],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'apps.secret' } },
				has_more: {
					type: 'boolean',
					description:
						'True if this list has another page of items after this one that can be fetched.',
				},
				object: {
					type: 'string',
					description:
						"String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
					enum: ['list'],
				},
				url: {
					type: 'string',
					description: 'The URL where this list can be accessed.',
					maxLength: 5000,
					pattern: '^/v1/apps/secrets',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'balanceSettings.get': () => ({
		id: 'balanceSettings.get',
		method: 'GET',
		path: '/v1/balance_settings',
		request: 'none',
		response: 'json',
		fields: [['expand', 'query', 'expand']],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
			},
			required: [],
		},
		output: { $ref: 'balance_settings' },
		empty: false,
		bodyAlternatives: [],
	}),
	'balanceSettings.update': () => ({
		id: 'balanceSettings.update',
		method: 'POST',
		path: '/v1/balance_settings',
		request: 'form',
		response: 'json',
		fields: [
			['expand', 'body', 'expand'],
			['payments', 'body', 'payments'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				payments: {
					type: 'object',
					description:
						'Settings that apply to the [Payments Balance](https://docs.stripe.com/api/balance).',
					properties: {
						debit_negative_balances: {
							type: 'boolean',
							description:
								'A Boolean indicating whether Stripe should try to reclaim negative balances from an attached bank account. For details, see [Understanding Connect Account Balances](https://docs.stripe.com/connect/account-balances).',
						},
						payouts: {
							type: 'object',
							description: "Settings specific to the account's payouts.",
							properties: {
								automatic_transfer_rules_by_currency: {
									description:
										'Configures per-currency rules for automatically transferring funds from the payments balance to a FinancialAccount.',
									anyOf: [
										{
											type: 'object',
											additionalProperties: {
												anyOf: [
													{
														type: 'array',
														items: {
															type: 'object',
															required: ['payout_method', 'type'],
															properties: {
																payout_method: {
																	type: 'string',
																	description:
																		'The ID of the FinancialAccount that funds will be transferred to during automatic transfers.',
																},
																transfer_up_to_amount: {
																	type: 'integer',
																	description:
																		'The maximum amount in minor units to transfer to the FinancialAccount. Required and only applicable when `type` is `transfer_up_to_amount`.',
																},
																type: {
																	type: 'string',
																	description:
																		'The type of automatic transfer rule.',
																	enum: [
																		'transfer_all',
																		'transfer_up_to_amount',
																	],
																},
															},
														},
													},
													{ type: 'string', enum: [''] },
												],
											},
										},
										{ type: 'string', enum: [''] },
									],
								},
								minimum_balance_by_currency: {
									description:
										'The minimum balance amount to retain per currency after automatic payouts. Only funds that exceed these amounts are paid out. Learn more about the [minimum balances for automatic payouts](https://docs.stripe.com/payouts/minimum-balances-for-automatic-payouts).',
									anyOf: [
										{
											type: 'object',
											additionalProperties: {
												anyOf: [
													{ type: 'integer' },
													{ type: 'string', enum: [''] },
												],
											},
										},
										{ type: 'string', enum: [''] },
									],
								},
								schedule: {
									type: 'object',
									description:
										'Details on when funds from charges are available, and when they are paid out to an external account. For details, see our [Setting Bank and Debit Card Payouts](https://docs.stripe.com/connect/bank-transfers#payout-information) documentation.',
									properties: {
										interval: {
											type: 'string',
											description:
												'How frequently available funds are paid out. One of: `daily`, `manual`, `weekly`, or `monthly`. Default is `daily`.',
											enum: ['daily', 'manual', 'monthly', 'weekly'],
										},
										monthly_payout_days: {
											type: 'array',
											description:
												'The days of the month when available funds are paid out, specified as an array of numbers between 1--31. Payouts nominally scheduled between the 29th and 31st of the month are instead sent on the last day of a shorter month. Required and applicable only if `interval` is `monthly`.',
											items: { type: 'integer' },
										},
										weekly_payout_days: {
											type: 'array',
											description:
												'The days of the week when available funds are paid out, specified as an array, e.g., [`monday`, `tuesday`]. Required and applicable only if `interval` is `weekly`.',
											items: {
												type: 'string',
												enum: [
													'friday',
													'monday',
													'thursday',
													'tuesday',
													'wednesday',
												],
											},
										},
									},
								},
								statement_descriptor: {
									type: 'string',
									description:
										"The text that appears on the bank account statement for payouts. If not set, this defaults to the platform's bank descriptor as set in the Dashboard.",
									maxLength: 22,
								},
							},
						},
						settlement_timing: {
							type: 'object',
							description:
								"Settings related to the account's balance settlement timing.",
							properties: {
								delay_days_override: {
									description:
										'Change `delay_days` for this account, which determines the number of days charge funds are held before becoming available. The maximum value is 31. Passing an empty string to `delay_days_override` will return `delay_days` to the default, which is the lowest available value for the account. [Learn more about controlling delay days](https://docs.stripe.com/connect/manage-payout-schedule).',
									anyOf: [{ type: 'integer' }, { type: 'string', enum: [''] }],
								},
								start_of_day: {
									description:
										'Customized start of day configuration for automatic payouts to group and send payments in local timezones with a customized day starting time. For details, see our [Customized start of day](https://docs.stripe.com/connect/customized-start-of-day) documentation.',
									anyOf: [
										{
											type: 'object',
											properties: {
												hour: {
													type: 'integer',
													description:
														'Hour at which the customized start of day begins according to the given timezone. Must be a [supported customized start of day hour](https://docs.stripe.com/connect/customized-start-of-day#available-timezones-and-cutoffs).',
												},
												minutes: {
													type: 'integer',
													description:
														'Minutes at which the customized start of day begins according to the given timezone. Must be either 0 or 30.',
												},
												timezone: {
													type: 'string',
													description:
														'Timezone for the customized start of day. Must be a [supported customized start of day timezone](https://docs.stripe.com/connect/customized-start-of-day#available-timezones-and-cutoffs).',
													maxLength: 5000,
												},
											},
										},
										{ type: 'string', enum: [''] },
									],
								},
							},
						},
					},
				},
			},
			required: [],
		},
		output: { $ref: 'balance_settings' },
		empty: false,
		bodyAlternatives: [],
	}),
	'balanceTransactions.get': () => ({
		id: 'balanceTransactions.get',
		method: 'GET',
		path: '/v1/balance_transactions/{id}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['id', 'path', 'id'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['id'],
		},
		output: { $ref: 'balance_transaction' },
		empty: false,
		bodyAlternatives: [],
	}),
	'balanceTransactions.list': () => ({
		id: 'balanceTransactions.list',
		method: 'GET',
		path: '/v1/balance_transactions',
		request: 'none',
		response: 'json',
		fields: [
			['created', 'query', 'created'],
			['currency', 'query', 'currency'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['payout', 'query', 'payout'],
			['source', 'query', 'source'],
			['starting_after', 'query', 'starting_after'],
			['type', 'query', 'type'],
		],
		input: {
			type: 'object',
			properties: {
				created: {
					anyOf: [
						{
							type: 'object',
							properties: {
								gt: {
									type: 'integer',
									description: 'Minimum value to filter by (exclusive)',
								},
								gte: {
									type: 'integer',
									description: 'Minimum value to filter by (inclusive)',
								},
								lt: {
									type: 'integer',
									description: 'Maximum value to filter by (exclusive)',
								},
								lte: {
									type: 'integer',
									description: 'Maximum value to filter by (inclusive)',
								},
							},
						},
						{ type: 'integer' },
					],
					description:
						'Only return transactions that were created during the given date interval.',
				},
				currency: {
					type: 'string',
					format: 'currency',
					description:
						'Only return transactions in a certain currency. Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
				},
				ending_before: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				payout: {
					type: 'string',
					maxLength: 5000,
					description:
						'For automatic Stripe payouts only, only returns transactions that were paid out on the specified payout ID.',
				},
				source: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only returns transactions associated with the given object.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
				type: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only returns transactions of the given type. One of: `tax_fund`, `adjustment`, `advance`, `advance_funding`, `anticipation_repayment`, `application_fee`, `application_fee_refund`, `charge`, `climate_order_purchase`, `climate_order_refund`, `connect_collection_transfer`, `contribution`, `inbound_transfer`, `inbound_transfer_reversal`, `issuing_authorization_hold`, `issuing_authorization_release`, `issuing_dispute`, `issuing_dispute_provisional_credit`, `issuing_dispute_provisional_credit_reversal`, `issuing_transaction`, `obligation_outbound`, `obligation_reversal_inbound`, `payment`, `payment_',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'balance_transaction' } },
				has_more: {
					type: 'boolean',
					description:
						'True if this list has another page of items after this one that can be fetched.',
				},
				object: {
					type: 'string',
					description:
						"String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
					enum: ['list'],
				},
				url: {
					type: 'string',
					description: 'The URL where this list can be accessed.',
					maxLength: 5000,
					pattern: '^/v1/balance_transactions',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.alerts.activate': () => ({
		id: 'billing.alerts.activate',
		method: 'POST',
		path: '/v1/billing/alerts/{id}/activate',
		request: 'form',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['id'],
		},
		output: { $ref: 'billing.alert' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.alerts.archive': () => ({
		id: 'billing.alerts.archive',
		method: 'POST',
		path: '/v1/billing/alerts/{id}/archive',
		request: 'form',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['id'],
		},
		output: { $ref: 'billing.alert' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.alerts.create': () => ({
		id: 'billing.alerts.create',
		method: 'POST',
		path: '/v1/billing/alerts',
		request: 'form',
		response: 'json',
		fields: [
			['alert_type', 'body', 'alert_type'],
			['expand', 'body', 'expand'],
			['title', 'body', 'title'],
			['usage_threshold', 'body', 'usage_threshold'],
		],
		input: {
			type: 'object',
			properties: {
				alert_type: {
					type: 'string',
					description: 'The type of alert to create.',
					enum: ['usage_threshold'],
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				title: {
					type: 'string',
					description: 'The title of the alert.',
					maxLength: 256,
				},
				usage_threshold: {
					type: 'object',
					description: 'The configuration of the usage threshold.',
					required: ['gte', 'meter', 'recurrence'],
					properties: {
						filters: {
							type: 'array',
							description:
								'The filters allows limiting the scope of this usage alert. You can only specify up to one filter at this time.',
							items: {
								type: 'object',
								required: ['type'],
								properties: {
									customer: {
										type: 'string',
										description:
											'Limit the scope to this usage alert only to this customer.',
										maxLength: 5000,
									},
									type: {
										type: 'string',
										description:
											'What type of filter is being applied to this usage alert.',
										enum: ['customer'],
									},
								},
							},
						},
						gte: {
							type: 'integer',
							description:
								'Defines the threshold value that triggers the alert. The value must be greater than 0.',
						},
						meter: {
							type: 'string',
							description:
								'The [Billing Meter](https://docs.stripe.com/api/billing/meter) ID whose usage is monitored.',
							maxLength: 5000,
						},
						recurrence: {
							type: 'string',
							description: 'Defines how the alert will behave.',
							enum: ['one_time'],
						},
					},
				},
			},
			required: ['alert_type', 'title'],
		},
		output: { $ref: 'billing.alert' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.alerts.deactivate': () => ({
		id: 'billing.alerts.deactivate',
		method: 'POST',
		path: '/v1/billing/alerts/{id}/deactivate',
		request: 'form',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['id'],
		},
		output: { $ref: 'billing.alert' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.alerts.get': () => ({
		id: 'billing.alerts.get',
		method: 'GET',
		path: '/v1/billing/alerts/{id}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['id', 'path', 'id'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['id'],
		},
		output: { $ref: 'billing.alert' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.alerts.list': () => ({
		id: 'billing.alerts.list',
		method: 'GET',
		path: '/v1/billing/alerts',
		request: 'none',
		response: 'json',
		fields: [
			['alert_type', 'query', 'alert_type'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['meter', 'query', 'meter'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				alert_type: {
					type: 'string',
					enum: ['usage_threshold'],
					description: 'Filter results to only include this type of alert.',
				},
				ending_before: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				meter: {
					type: 'string',
					maxLength: 5000,
					description:
						'Filter results to only include alerts with the given meter.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'billing.alert' } },
				has_more: {
					type: 'boolean',
					description:
						'True if this list has another page of items after this one that can be fetched.',
				},
				object: {
					type: 'string',
					description:
						"String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
					enum: ['list'],
				},
				url: {
					type: 'string',
					description: 'The URL where this list can be accessed.',
					maxLength: 5000,
					pattern: '^/v1/billing/alerts',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
};

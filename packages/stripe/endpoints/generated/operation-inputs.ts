// Generated from stripe/openapi@19469236f0bc (2026-11-18.endive). Run the Stripe generator to update.

import type { FileInput } from 'corsair/http';
export type StripeOperationInputs = {
	'account.get': {
		expand?: Array<string>;
	};
	'accountLinks.create': {
		account: string;
		collect?: 'currently_due' | 'eventually_due';
		collection_options?: {
			fields?: 'currently_due' | 'eventually_due';
			future_requirements?: 'include' | 'omit';
		};
		expand?: Array<string>;
		refresh_url?: string;
		return_url?: string;
		type: 'account_onboarding' | 'account_update';
	};
	'accountSessions.create': {
		account: string;
		components: {
			account_management?: {
				enabled: boolean;
				features?: {
					disable_stripe_user_authentication?: boolean;
					external_account_collection?: boolean;
				};
			};
			account_onboarding?: {
				enabled: boolean;
				features?: {
					disable_stripe_user_authentication?: boolean;
					external_account_collection?: boolean;
				};
			};
			balance_report?: {
				enabled: boolean;
				features?: Record<string, unknown>;
			};
			balances?: {
				enabled: boolean;
				features?: {
					disable_stripe_user_authentication?: boolean;
					edit_payout_schedule?: boolean;
					external_account_collection?: boolean;
					instant_payouts?: boolean;
					standard_payouts?: boolean;
				};
			};
			disputes_list?: {
				enabled: boolean;
				features?: {
					capture_payments?: boolean;
					destination_on_behalf_of_charge_management?: boolean;
					dispute_management?: boolean;
					refund_management?: boolean;
					smart_disputes_management?: boolean;
				};
			};
			documents?: {
				enabled: boolean;
				features?: Record<string, unknown>;
			};
			financial_account?: {
				enabled: boolean;
				features?: {
					disable_stripe_user_authentication?: boolean;
					external_account_collection?: boolean;
					send_money?: boolean;
					transfer_balance?: boolean;
				};
			};
			financial_account_transactions?: {
				enabled: boolean;
				features?: {
					card_spend_dispute_management?: boolean;
				};
			};
			instant_payouts_promotion?: {
				enabled: boolean;
				features?: {
					disable_stripe_user_authentication?: boolean;
					external_account_collection?: boolean;
					instant_payouts?: boolean;
				};
			};
			issuing_card?: {
				enabled: boolean;
				features?: {
					card_management?: boolean;
					card_spend_dispute_management?: boolean;
					cardholder_management?: boolean;
					spend_control_management?: boolean;
				};
			};
			issuing_cards_list?: {
				enabled: boolean;
				features?: {
					card_management?: boolean;
					card_spend_dispute_management?: boolean;
					cardholder_management?: boolean;
					disable_stripe_user_authentication?: boolean;
					spend_control_management?: boolean;
				};
			};
			notification_banner?: {
				enabled: boolean;
				features?: {
					disable_stripe_user_authentication?: boolean;
					external_account_collection?: boolean;
				};
			};
			payment_details?: {
				enabled: boolean;
				features?: {
					capture_payments?: boolean;
					destination_on_behalf_of_charge_management?: boolean;
					dispute_management?: boolean;
					refund_management?: boolean;
					smart_disputes_management?: boolean;
				};
			};
			payment_disputes?: {
				enabled: boolean;
				features?: {
					destination_on_behalf_of_charge_management?: boolean;
					dispute_management?: boolean;
					refund_management?: boolean;
					smart_disputes_management?: boolean;
				};
			};
			payment_method_settings?: {
				enabled: boolean;
				features?: {
					disable_stripe_user_authentication?: boolean;
				};
			};
			payments?: {
				enabled: boolean;
				features?: {
					capture_payments?: boolean;
					destination_on_behalf_of_charge_management?: boolean;
					dispute_management?: boolean;
					refund_management?: boolean;
					smart_disputes_management?: boolean;
				};
			};
			payout_details?: {
				enabled: boolean;
				features?: Record<string, unknown>;
			};
			payout_reconciliation_report?: {
				enabled: boolean;
				features?: Record<string, unknown>;
			};
			payouts?: {
				enabled: boolean;
				features?: {
					disable_stripe_user_authentication?: boolean;
					edit_payout_schedule?: boolean;
					external_account_collection?: boolean;
					instant_payouts?: boolean;
					standard_payouts?: boolean;
				};
			};
			payouts_list?: {
				enabled: boolean;
				features?: Record<string, unknown>;
			};
			reporting_chart?: {
				enabled: boolean;
				features?: Record<string, unknown>;
			};
			tax_registrations?: {
				enabled: boolean;
				features?: Record<string, unknown>;
			};
			tax_settings?: {
				enabled: boolean;
				features?: Record<string, unknown>;
			};
			terminal_hardware_orders?: {
				enabled: boolean;
				features?: Record<string, unknown>;
			};
			terminal_hardware_shop?: {
				enabled: boolean;
				features?: Record<string, unknown>;
			};
		};
		expand?: Array<string>;
	};
	'accounts.create': {
		account_token?: string;
		business_profile?: {
			annual_revenue?: {
				amount: number;
				currency: string;
				fiscal_year_end: string;
			};
			estimated_worker_count?: number;
			mcc?: string;
			minority_owned_business_designation?: Array<
				| 'lgbtqi_owned_business'
				| 'minority_owned_business'
				| 'none_of_these_apply'
				| 'prefer_not_to_answer'
				| 'women_owned_business'
			>;
			monthly_estimated_revenue?: {
				amount: number;
				currency: string;
			};
			name?: string;
			product_description?: string;
			specified_commercial_transactions_act_url?: string | '';
			support_address?: {
				city?: string;
				country?: string;
				line1?: string;
				line2?: string;
				postal_code?: string;
				state?: string;
			};
			support_email?: string;
			support_phone?: string;
			support_url?: string | '';
			url?: string;
		};
		business_type?:
			| 'company'
			| 'government_entity'
			| 'individual'
			| 'non_profit';
		capabilities?: {
			acss_debit_payments?: {
				requested?: boolean;
			};
			affirm_payments?: {
				requested?: boolean;
			};
			afterpay_clearpay_payments?: {
				requested?: boolean;
			};
			alma_payments?: {
				requested?: boolean;
			};
			amazon_pay_payments?: {
				requested?: boolean;
			};
			app_distribution?: {
				requested?: boolean;
			};
			au_becs_debit_payments?: {
				requested?: boolean;
			};
			bacs_debit_payments?: {
				requested?: boolean;
			};
			bancontact_payments?: {
				requested?: boolean;
			};
			bank_transfer_payments?: {
				requested?: boolean;
			};
			billie_payments?: {
				requested?: boolean;
			};
			bizum_payments?: {
				requested?: boolean;
			};
			blik_payments?: {
				requested?: boolean;
			};
			blik_recurring_payments?: {
				requested?: boolean;
			};
			boleto_payments?: {
				requested?: boolean;
			};
			card_issuing?: {
				requested?: boolean;
			};
			card_payments?: {
				requested?: boolean;
			};
			cartes_bancaires_payments?: {
				requested?: boolean;
			};
			cashapp_payments?: {
				requested?: boolean;
			};
			crypto_payments?: {
				requested?: boolean;
			};
			eps_payments?: {
				requested?: boolean;
			};
			fpx_payments?: {
				requested?: boolean;
			};
			gb_bank_transfer_payments?: {
				requested?: boolean;
			};
			giropay_payments?: {
				requested?: boolean;
			};
			grabpay_payments?: {
				requested?: boolean;
			};
			ideal_payments?: {
				requested?: boolean;
			};
			india_international_payments?: {
				requested?: boolean;
			};
			jcb_payments?: {
				requested?: boolean;
			};
			jp_bank_transfer_payments?: {
				requested?: boolean;
			};
			kakao_pay_payments?: {
				requested?: boolean;
			};
			klarna_payments?: {
				requested?: boolean;
			};
			konbini_payments?: {
				requested?: boolean;
			};
			kr_card_payments?: {
				requested?: boolean;
			};
			legacy_payments?: {
				requested?: boolean;
			};
			link_payments?: {
				requested?: boolean;
			};
			mb_way_payments?: {
				requested?: boolean;
			};
			mobilepay_payments?: {
				requested?: boolean;
			};
			multibanco_payments?: {
				requested?: boolean;
			};
			mx_bank_transfer_payments?: {
				requested?: boolean;
			};
			naver_pay_payments?: {
				requested?: boolean;
			};
			nz_bank_account_becs_debit_payments?: {
				requested?: boolean;
			};
			oxxo_payments?: {
				requested?: boolean;
			};
			p24_payments?: {
				requested?: boolean;
			};
			pay_by_bank_payments?: {
				requested?: boolean;
			};
			payco_payments?: {
				requested?: boolean;
			};
			paynow_payments?: {
				requested?: boolean;
			};
			paypay_payments?: {
				requested?: boolean;
			};
			payto_payments?: {
				requested?: boolean;
			};
			pix_payments?: {
				requested?: boolean;
			};
			promptpay_payments?: {
				requested?: boolean;
			};
			revolut_pay_payments?: {
				requested?: boolean;
			};
			samsung_pay_payments?: {
				requested?: boolean;
			};
			satispay_payments?: {
				requested?: boolean;
			};
			scalapay_payments?: {
				requested?: boolean;
			};
			sepa_bank_transfer_payments?: {
				requested?: boolean;
			};
			sepa_debit_payments?: {
				requested?: boolean;
			};
			sequra_payments?: {
				requested?: boolean;
			};
			sofort_payments?: {
				requested?: boolean;
			};
			sunbit_payments?: {
				requested?: boolean;
			};
			swish_payments?: {
				requested?: boolean;
			};
			tax_reporting_us_1099_k?: {
				requested?: boolean;
			};
			tax_reporting_us_1099_misc?: {
				requested?: boolean;
			};
			transfers?: {
				requested?: boolean;
			};
			treasury?: {
				requested?: boolean;
			};
			twint_payments?: {
				requested?: boolean;
			};
			upi_payments?: {
				requested?: boolean;
			};
			us_bank_account_ach_payments?: {
				requested?: boolean;
			};
			us_bank_transfer_payments?: {
				requested?: boolean;
			};
			wero_payments?: {
				requested?: boolean;
			};
			zip_payments?: {
				requested?: boolean;
			};
		};
		company?: {
			address?: {
				city?: string;
				country?: string;
				line1?: string;
				line2?: string;
				postal_code?: string;
				state?: string;
			};
			address_kana?: {
				city?: string;
				country?: string;
				line1?: string;
				line2?: string;
				postal_code?: string;
				state?: string;
				town?: string;
			};
			address_kanji?: {
				city?: string;
				country?: string;
				line1?: string;
				line2?: string;
				postal_code?: string;
				state?: string;
				town?: string;
			};
			administrative_address?: {
				city?: string;
				country?: string;
				line1?: string;
				line2?: string;
				postal_code?: string;
				state?: string;
			};
			directors_provided?: boolean;
			directorship_declaration?: {
				date?: number;
				ip?: string;
				user_agent?: string;
			};
			executives_provided?: boolean;
			export_license_id?: string;
			export_purpose_code?: string;
			name?: string;
			name_kana?: string;
			name_kanji?: string;
			owners_provided?: boolean;
			ownership_declaration?: {
				date?: number;
				ip?: string;
				user_agent?: string;
			};
			ownership_exemption_reason?:
				| ''
				| 'qualified_entity_exceeds_ownership_threshold'
				| 'qualifies_as_financial_institution';
			phone?: string;
			physical_address?: {
				city?: string;
				country?: string;
				line1?: string;
				line2?: string;
				postal_code?: string;
				state?: string;
			};
			principal_place_of_business?: {
				city?: string;
				country?: string;
				line1?: string;
				line2?: string;
				postal_code?: string;
				state?: string;
			};
			registration_date?:
				| {
						day: number;
						month: number;
						year: number;
				  }
				| '';
			registration_number?: string;
			representative_declaration?: {
				date?: number;
				ip?: string;
				user_agent?: string;
			};
			structure?:
				| ''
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
				| 'unincorporated_partnership';
			tax_id?: string;
			tax_id_registrar?: string;
			vat_id?: string;
			verification?: {
				document?: {
					back?: string;
					front?: string;
				};
			};
		};
		controller?: {
			fees?: {
				payer?: 'account' | 'application';
			};
			losses?: {
				payments?: 'application' | 'stripe';
			};
			requirement_collection?: 'application' | 'stripe';
			stripe_dashboard?: {
				type?: 'express' | 'full' | 'none';
			};
		};
		country?: string;
		default_currency?: string;
		documents?: {
			bank_account_ownership_verification?: {
				files?: Array<string>;
			};
			company_license?: {
				files?: Array<string>;
			};
			company_memorandum_of_association?: {
				files?: Array<string>;
			};
			company_ministerial_decree?: {
				files?: Array<string>;
			};
			company_registration_verification?: {
				files?: Array<string>;
			};
			company_tax_id_verification?: {
				files?: Array<string>;
			};
			proof_of_address?: {
				files?: Array<string>;
			};
			proof_of_business_presence?: {
				files?: Array<string>;
			};
			proof_of_ultimate_beneficial_ownership?: {
				files?: Array<string>;
				signer?: {
					person?: string;
				};
			};
		};
		email?: string;
		expand?: Array<string>;
		external_account?: string;
		groups?: {
			payments_pricing?: string | '';
		};
		individual?: {
			address?: {
				city?: string;
				country?: string;
				line1?: string;
				line2?: string;
				postal_code?: string;
				state?: string;
			};
			address_kana?: {
				city?: string;
				country?: string;
				line1?: string;
				line2?: string;
				postal_code?: string;
				state?: string;
				town?: string;
			};
			address_kanji?: {
				city?: string;
				country?: string;
				line1?: string;
				line2?: string;
				postal_code?: string;
				state?: string;
				town?: string;
			};
			dob?:
				| {
						day: number;
						month: number;
						year: number;
				  }
				| '';
			email?: string;
			first_name?: string;
			first_name_kana?: string;
			first_name_kanji?: string;
			full_name_aliases?: Array<string> | '';
			gender?: string;
			id_number?: string;
			id_number_secondary?: string;
			last_name?: string;
			last_name_kana?: string;
			last_name_kanji?: string;
			maiden_name?: string;
			metadata?: Record<string, string> | '';
			phone?: string;
			political_exposure?: 'existing' | 'none';
			registered_address?: {
				city?: string;
				country?: string;
				line1?: string;
				line2?: string;
				postal_code?: string;
				state?: string;
			};
			relationship?: {
				director?: boolean;
				executive?: boolean;
				owner?: boolean;
				percent_ownership?: number | '';
				title?: string;
			};
			ssn_last_4?: string;
			verification?: {
				additional_document?: {
					back?: string;
					front?: string;
				};
				document?: {
					back?: string;
					front?: string;
				};
			};
		};
		metadata?: Record<string, string> | '';
		settings?: {
			bacs_debit_payments?: {
				display_name?: string;
			};
			branding?: {
				icon?: string;
				logo?: string;
				primary_color?: string;
				secondary_color?: string;
			};
			card_issuing?: {
				tos_acceptance?: {
					date?: number;
					ip?: string;
					user_agent?: string | '';
				};
			};
			card_payments?: {
				decline_on?: {
					avs_failure?: boolean;
					cvc_failure?: boolean;
				};
				statement_descriptor_prefix?: string;
				statement_descriptor_prefix_kana?: string | '';
				statement_descriptor_prefix_kanji?: string | '';
			};
			invoices?: {
				hosted_payment_method_save?: 'always' | 'never' | 'offer';
			};
			payments?: {
				statement_descriptor?: string;
				statement_descriptor_kana?: string;
				statement_descriptor_kanji?: string;
			};
			payouts?: {
				debit_negative_balances?: boolean;
				schedule?: {
					delay_days?: 'minimum' | number;
					interval?: 'daily' | 'manual' | 'monthly' | 'weekly';
					monthly_anchor?: number;
					monthly_payout_days?: Array<number>;
					weekly_anchor?:
						| 'friday'
						| 'monday'
						| 'saturday'
						| 'sunday'
						| 'thursday'
						| 'tuesday'
						| 'wednesday';
					weekly_payout_days?: Array<
						'friday' | 'monday' | 'thursday' | 'tuesday' | 'wednesday'
					>;
				};
				statement_descriptor?: string;
			};
			paypay_payments?: {
				additional_files?: Array<string>;
				goods_type?: 'digital_content' | 'other';
				site?: {
					accessible?: Record<string, unknown>;
					in_development?: {
						password: string;
						username?: string;
					};
					restricted?: {
						payment_flow_file?: string;
					};
					type?: 'accessible' | 'in_development' | 'restricted';
				};
			};
			sepa_debit_payments?: {
				creditor_id?: string;
			};
			treasury?: {
				tos_acceptance?: {
					date?: number;
					ip?: string;
					user_agent?: string | '';
				};
			};
		};
		tos_acceptance?: {
			date?: number;
			ip?: string;
			service_agreement?: string;
			user_agent?: string;
		};
		type?: 'custom' | 'express' | 'standard';
	};
	'accounts.createExternalAccount': {
		account: string;
		default_for_currency?: boolean;
		expand?: Array<string>;
		external_account: string;
		metadata?: Record<string, string>;
	};
	'accounts.createLoginLink': {
		account: string;
		expand?: Array<string>;
	};
	'accounts.createPerson': {
		account: string;
		additional_tos_acceptances?: {
			account?: {
				date?: number;
				ip?: string;
				user_agent?: string | '';
			};
		};
		address?: {
			city?: string;
			country?: string;
			line1?: string;
			line2?: string;
			postal_code?: string;
			state?: string;
		};
		address_kana?: {
			city?: string;
			country?: string;
			line1?: string;
			line2?: string;
			postal_code?: string;
			state?: string;
			town?: string;
		};
		address_kanji?: {
			city?: string;
			country?: string;
			line1?: string;
			line2?: string;
			postal_code?: string;
			state?: string;
			town?: string;
		};
		dob?:
			| {
					day: number;
					month: number;
					year: number;
			  }
			| '';
		documents?: {
			company_authorization?: {
				files?: Array<string | ''>;
			};
			passport?: {
				files?: Array<string | ''>;
			};
			visa?: {
				files?: Array<string | ''>;
			};
		};
		email?: string;
		expand?: Array<string>;
		first_name?: string;
		first_name_kana?: string;
		first_name_kanji?: string;
		full_name_aliases?: Array<string> | '';
		gender?: string;
		id_number?: string;
		id_number_secondary?: string;
		last_name?: string;
		last_name_kana?: string;
		last_name_kanji?: string;
		maiden_name?: string;
		metadata?: Record<string, string> | '';
		nationality?: string;
		person_token?: string;
		phone?: string;
		political_exposure?: 'existing' | 'none';
		registered_address?: {
			city?: string;
			country?: string;
			line1?: string;
			line2?: string;
			postal_code?: string;
			state?: string;
		};
		relationship?: {
			authorizer?: boolean;
			director?: boolean;
			executive?: boolean;
			legal_guardian?: boolean;
			owner?: boolean;
			percent_ownership?: number | '';
			representative?: boolean;
			title?: string;
		};
		ssn_last_4?: string;
		us_cfpb_data?: {
			ethnicity_details?: {
				ethnicity?: Array<
					| 'cuban'
					| 'hispanic_or_latino'
					| 'mexican'
					| 'not_hispanic_or_latino'
					| 'other_hispanic_or_latino'
					| 'prefer_not_to_answer'
					| 'puerto_rican'
				>;
				ethnicity_other?: string;
			};
			race_details?: {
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
				>;
				race_other?: string;
			};
			self_identified_gender?: string;
		};
		verification?: {
			additional_document?: {
				back?: string;
				front?: string;
			};
			document?: {
				back?: string;
				front?: string;
			};
		};
	};
	'accounts.delete': {
		account: string;
	};
	'accounts.deleteExternalAccount': {
		account: string;
		id: string;
	};
	'accounts.deletePerson': {
		account: string;
		person: string;
	};
	'accounts.get': {
		account: string;
		expand?: Array<string>;
	};
	'accounts.getCapability': {
		account: string;
		capability: string;
		expand?: Array<string>;
	};
	'accounts.getExternalAccount': {
		account: string;
		expand?: Array<string>;
		id: string;
	};
	'accounts.getPerson': {
		account: string;
		expand?: Array<string>;
		person: string;
	};
	'accounts.list': {
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
	};
	'accounts.listCapabilities': {
		account: string;
		expand?: Array<string>;
	};
	'accounts.listExternalAccounts': {
		account: string;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		object?: 'bank_account' | 'card';
		starting_after?: string;
	};
	'accounts.listPersons': {
		account: string;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		relationship?: {
			authorizer?: boolean;
			director?: boolean;
			executive?: boolean;
			legal_guardian?: boolean;
			owner?: boolean;
			representative?: boolean;
		};
		starting_after?: string;
	};
	'accounts.reject': {
		account: string;
		expand?: Array<string>;
		payouts_action?: 'none' | 'pause';
		reason:
			| 'credit'
			| 'fraud_no_intent_to_fulfill'
			| 'fraud_other'
			| 'fraud_payment_method_casher'
			| 'fraud_payment_method_tester'
			| 'other'
			| 'terms_of_service';
	};
	'accounts.unreject': {
		account: string;
		expand?: Array<string>;
	};
	'accounts.update': {
		account: string;
		account_token?: string;
		business_profile?: {
			annual_revenue?: {
				amount: number;
				currency: string;
				fiscal_year_end: string;
			};
			estimated_worker_count?: number;
			mcc?: string;
			minority_owned_business_designation?: Array<
				| 'lgbtqi_owned_business'
				| 'minority_owned_business'
				| 'none_of_these_apply'
				| 'prefer_not_to_answer'
				| 'women_owned_business'
			>;
			monthly_estimated_revenue?: {
				amount: number;
				currency: string;
			};
			name?: string;
			product_description?: string;
			specified_commercial_transactions_act_url?: string | '';
			support_address?: {
				city?: string;
				country?: string;
				line1?: string;
				line2?: string;
				postal_code?: string;
				state?: string;
			};
			support_email?: string;
			support_phone?: string;
			support_url?: string | '';
			url?: string;
		};
		business_type?:
			| 'company'
			| 'government_entity'
			| 'individual'
			| 'non_profit';
		capabilities?: {
			acss_debit_payments?: {
				requested?: boolean;
			};
			affirm_payments?: {
				requested?: boolean;
			};
			afterpay_clearpay_payments?: {
				requested?: boolean;
			};
			alma_payments?: {
				requested?: boolean;
			};
			amazon_pay_payments?: {
				requested?: boolean;
			};
			app_distribution?: {
				requested?: boolean;
			};
			au_becs_debit_payments?: {
				requested?: boolean;
			};
			bacs_debit_payments?: {
				requested?: boolean;
			};
			bancontact_payments?: {
				requested?: boolean;
			};
			bank_transfer_payments?: {
				requested?: boolean;
			};
			billie_payments?: {
				requested?: boolean;
			};
			bizum_payments?: {
				requested?: boolean;
			};
			blik_payments?: {
				requested?: boolean;
			};
			blik_recurring_payments?: {
				requested?: boolean;
			};
			boleto_payments?: {
				requested?: boolean;
			};
			card_issuing?: {
				requested?: boolean;
			};
			card_payments?: {
				requested?: boolean;
			};
			cartes_bancaires_payments?: {
				requested?: boolean;
			};
			cashapp_payments?: {
				requested?: boolean;
			};
			crypto_payments?: {
				requested?: boolean;
			};
			eps_payments?: {
				requested?: boolean;
			};
			fpx_payments?: {
				requested?: boolean;
			};
			gb_bank_transfer_payments?: {
				requested?: boolean;
			};
			giropay_payments?: {
				requested?: boolean;
			};
			grabpay_payments?: {
				requested?: boolean;
			};
			ideal_payments?: {
				requested?: boolean;
			};
			india_international_payments?: {
				requested?: boolean;
			};
			jcb_payments?: {
				requested?: boolean;
			};
			jp_bank_transfer_payments?: {
				requested?: boolean;
			};
			kakao_pay_payments?: {
				requested?: boolean;
			};
			klarna_payments?: {
				requested?: boolean;
			};
			konbini_payments?: {
				requested?: boolean;
			};
			kr_card_payments?: {
				requested?: boolean;
			};
			legacy_payments?: {
				requested?: boolean;
			};
			link_payments?: {
				requested?: boolean;
			};
			mb_way_payments?: {
				requested?: boolean;
			};
			mobilepay_payments?: {
				requested?: boolean;
			};
			multibanco_payments?: {
				requested?: boolean;
			};
			mx_bank_transfer_payments?: {
				requested?: boolean;
			};
			naver_pay_payments?: {
				requested?: boolean;
			};
			nz_bank_account_becs_debit_payments?: {
				requested?: boolean;
			};
			oxxo_payments?: {
				requested?: boolean;
			};
			p24_payments?: {
				requested?: boolean;
			};
			pay_by_bank_payments?: {
				requested?: boolean;
			};
			payco_payments?: {
				requested?: boolean;
			};
			paynow_payments?: {
				requested?: boolean;
			};
			paypay_payments?: {
				requested?: boolean;
			};
			payto_payments?: {
				requested?: boolean;
			};
			pix_payments?: {
				requested?: boolean;
			};
			promptpay_payments?: {
				requested?: boolean;
			};
			revolut_pay_payments?: {
				requested?: boolean;
			};
			samsung_pay_payments?: {
				requested?: boolean;
			};
			satispay_payments?: {
				requested?: boolean;
			};
			scalapay_payments?: {
				requested?: boolean;
			};
			sepa_bank_transfer_payments?: {
				requested?: boolean;
			};
			sepa_debit_payments?: {
				requested?: boolean;
			};
			sequra_payments?: {
				requested?: boolean;
			};
			sofort_payments?: {
				requested?: boolean;
			};
			sunbit_payments?: {
				requested?: boolean;
			};
			swish_payments?: {
				requested?: boolean;
			};
			tax_reporting_us_1099_k?: {
				requested?: boolean;
			};
			tax_reporting_us_1099_misc?: {
				requested?: boolean;
			};
			transfers?: {
				requested?: boolean;
			};
			treasury?: {
				requested?: boolean;
			};
			twint_payments?: {
				requested?: boolean;
			};
			upi_payments?: {
				requested?: boolean;
			};
			us_bank_account_ach_payments?: {
				requested?: boolean;
			};
			us_bank_transfer_payments?: {
				requested?: boolean;
			};
			wero_payments?: {
				requested?: boolean;
			};
			zip_payments?: {
				requested?: boolean;
			};
		};
		company?: {
			address?: {
				city?: string;
				country?: string;
				line1?: string;
				line2?: string;
				postal_code?: string;
				state?: string;
			};
			address_kana?: {
				city?: string;
				country?: string;
				line1?: string;
				line2?: string;
				postal_code?: string;
				state?: string;
				town?: string;
			};
			address_kanji?: {
				city?: string;
				country?: string;
				line1?: string;
				line2?: string;
				postal_code?: string;
				state?: string;
				town?: string;
			};
			administrative_address?: {
				city?: string;
				country?: string;
				line1?: string;
				line2?: string;
				postal_code?: string;
				state?: string;
			};
			directors_provided?: boolean;
			directorship_declaration?: {
				date?: number;
				ip?: string;
				user_agent?: string;
			};
			executives_provided?: boolean;
			export_license_id?: string;
			export_purpose_code?: string;
			name?: string;
			name_kana?: string;
			name_kanji?: string;
			owners_provided?: boolean;
			ownership_declaration?: {
				date?: number;
				ip?: string;
				user_agent?: string;
			};
			ownership_exemption_reason?:
				| ''
				| 'qualified_entity_exceeds_ownership_threshold'
				| 'qualifies_as_financial_institution';
			phone?: string;
			physical_address?: {
				city?: string;
				country?: string;
				line1?: string;
				line2?: string;
				postal_code?: string;
				state?: string;
			};
			principal_place_of_business?: {
				city?: string;
				country?: string;
				line1?: string;
				line2?: string;
				postal_code?: string;
				state?: string;
			};
			registration_date?:
				| {
						day: number;
						month: number;
						year: number;
				  }
				| '';
			registration_number?: string;
			representative_declaration?: {
				date?: number;
				ip?: string;
				user_agent?: string;
			};
			structure?:
				| ''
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
				| 'unincorporated_partnership';
			tax_id?: string;
			tax_id_registrar?: string;
			vat_id?: string;
			verification?: {
				document?: {
					back?: string;
					front?: string;
				};
			};
		};
		default_currency?: string;
		documents?: {
			bank_account_ownership_verification?: {
				files?: Array<string>;
			};
			company_license?: {
				files?: Array<string>;
			};
			company_memorandum_of_association?: {
				files?: Array<string>;
			};
			company_ministerial_decree?: {
				files?: Array<string>;
			};
			company_registration_verification?: {
				files?: Array<string>;
			};
			company_tax_id_verification?: {
				files?: Array<string>;
			};
			proof_of_address?: {
				files?: Array<string>;
			};
			proof_of_business_presence?: {
				files?: Array<string>;
			};
			proof_of_registration?: {
				files?: Array<string>;
				signer?: {
					person?: string;
				};
			};
			proof_of_ultimate_beneficial_ownership?: {
				files?: Array<string>;
				signer?: {
					person?: string;
				};
			};
		};
		email?: string;
		expand?: Array<string>;
		external_account?: string;
		groups?: {
			payments_pricing?: string | '';
		};
		individual?: {
			address?: {
				city?: string;
				country?: string;
				line1?: string;
				line2?: string;
				postal_code?: string;
				state?: string;
			};
			address_kana?: {
				city?: string;
				country?: string;
				line1?: string;
				line2?: string;
				postal_code?: string;
				state?: string;
				town?: string;
			};
			address_kanji?: {
				city?: string;
				country?: string;
				line1?: string;
				line2?: string;
				postal_code?: string;
				state?: string;
				town?: string;
			};
			dob?:
				| {
						day: number;
						month: number;
						year: number;
				  }
				| '';
			email?: string;
			first_name?: string;
			first_name_kana?: string;
			first_name_kanji?: string;
			full_name_aliases?: Array<string> | '';
			gender?: string;
			id_number?: string;
			id_number_secondary?: string;
			last_name?: string;
			last_name_kana?: string;
			last_name_kanji?: string;
			maiden_name?: string;
			metadata?: Record<string, string> | '';
			phone?: string;
			political_exposure?: 'existing' | 'none';
			registered_address?: {
				city?: string;
				country?: string;
				line1?: string;
				line2?: string;
				postal_code?: string;
				state?: string;
			};
			relationship?: {
				director?: boolean;
				executive?: boolean;
				owner?: boolean;
				percent_ownership?: number | '';
				title?: string;
			};
			ssn_last_4?: string;
			verification?: {
				additional_document?: {
					back?: string;
					front?: string;
				};
				document?: {
					back?: string;
					front?: string;
				};
			};
		};
		metadata?: Record<string, string> | '';
		settings?: {
			bacs_debit_payments?: {
				display_name?: string;
			};
			branding?: {
				icon?: string;
				logo?: string;
				primary_color?: string;
				secondary_color?: string;
			};
			card_issuing?: {
				tos_acceptance?: {
					date?: number;
					ip?: string;
					user_agent?: string | '';
				};
			};
			card_payments?: {
				decline_on?: {
					avs_failure?: boolean;
					cvc_failure?: boolean;
				};
				statement_descriptor_prefix?: string;
				statement_descriptor_prefix_kana?: string | '';
				statement_descriptor_prefix_kanji?: string | '';
			};
			invoices?: {
				default_account_tax_ids?: Array<string> | '';
				hosted_payment_method_save?: 'always' | 'never' | 'offer';
			};
			payments?: {
				statement_descriptor?: string;
				statement_descriptor_kana?: string;
				statement_descriptor_kanji?: string;
			};
			payouts?: {
				debit_negative_balances?: boolean;
				schedule?: {
					delay_days?: 'minimum' | number;
					interval?: 'daily' | 'manual' | 'monthly' | 'weekly';
					monthly_anchor?: number;
					monthly_payout_days?: Array<number>;
					weekly_anchor?:
						| 'friday'
						| 'monday'
						| 'saturday'
						| 'sunday'
						| 'thursday'
						| 'tuesday'
						| 'wednesday';
					weekly_payout_days?: Array<
						'friday' | 'monday' | 'thursday' | 'tuesday' | 'wednesday'
					>;
				};
				statement_descriptor?: string;
			};
			paypay_payments?: {
				additional_files?: Array<string>;
				goods_type?: 'digital_content' | 'other';
				site?: {
					accessible?: Record<string, unknown>;
					in_development?: {
						password: string;
						username?: string;
					};
					restricted?: {
						payment_flow_file?: string;
					};
					type?: 'accessible' | 'in_development' | 'restricted';
				};
			};
			sepa_debit_payments?: {
				creditor_id?: string;
			};
			treasury?: {
				tos_acceptance?: {
					date?: number;
					ip?: string;
					user_agent?: string | '';
				};
			};
		};
		tos_acceptance?: {
			date?: number;
			ip?: string;
			service_agreement?: string;
			user_agent?: string;
		};
	};
	'accounts.updateCapability': {
		account: string;
		capability: string;
		expand?: Array<string>;
		requested?: boolean;
	};
	'accounts.updateExternalAccount': {
		account: string;
		id: string;
		account_holder_name?: string;
		account_holder_type?: '' | 'company' | 'individual';
		account_type?: 'checking' | 'futsu' | 'savings' | 'toza';
		address_city?: string;
		address_country?: string;
		address_line1?: string;
		address_line2?: string;
		address_state?: string;
		address_zip?: string;
		default_for_currency?: boolean;
		documents?: {
			bank_account_ownership_verification?: {
				files?: Array<string>;
			};
		};
		exp_month?: string;
		exp_year?: string;
		expand?: Array<string>;
		metadata?: Record<string, string> | '';
		name?: string;
	};
	'accounts.updatePerson': {
		account: string;
		person: string;
		additional_tos_acceptances?: {
			account?: {
				date?: number;
				ip?: string;
				user_agent?: string | '';
			};
		};
		address?: {
			city?: string;
			country?: string;
			line1?: string;
			line2?: string;
			postal_code?: string;
			state?: string;
		};
		address_kana?: {
			city?: string;
			country?: string;
			line1?: string;
			line2?: string;
			postal_code?: string;
			state?: string;
			town?: string;
		};
		address_kanji?: {
			city?: string;
			country?: string;
			line1?: string;
			line2?: string;
			postal_code?: string;
			state?: string;
			town?: string;
		};
		dob?:
			| {
					day: number;
					month: number;
					year: number;
			  }
			| '';
		documents?: {
			company_authorization?: {
				files?: Array<string | ''>;
			};
			passport?: {
				files?: Array<string | ''>;
			};
			visa?: {
				files?: Array<string | ''>;
			};
		};
		email?: string;
		expand?: Array<string>;
		first_name?: string;
		first_name_kana?: string;
		first_name_kanji?: string;
		full_name_aliases?: Array<string> | '';
		gender?: string;
		id_number?: string;
		id_number_secondary?: string;
		last_name?: string;
		last_name_kana?: string;
		last_name_kanji?: string;
		maiden_name?: string;
		metadata?: Record<string, string> | '';
		nationality?: string;
		person_token?: string;
		phone?: string;
		political_exposure?: 'existing' | 'none';
		registered_address?: {
			city?: string;
			country?: string;
			line1?: string;
			line2?: string;
			postal_code?: string;
			state?: string;
		};
		relationship?: {
			authorizer?: boolean;
			director?: boolean;
			executive?: boolean;
			legal_guardian?: boolean;
			owner?: boolean;
			percent_ownership?: number | '';
			representative?: boolean;
			title?: string;
		};
		ssn_last_4?: string;
		us_cfpb_data?: {
			ethnicity_details?: {
				ethnicity?: Array<
					| 'cuban'
					| 'hispanic_or_latino'
					| 'mexican'
					| 'not_hispanic_or_latino'
					| 'other_hispanic_or_latino'
					| 'prefer_not_to_answer'
					| 'puerto_rican'
				>;
				ethnicity_other?: string;
			};
			race_details?: {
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
				>;
				race_other?: string;
			};
			self_identified_gender?: string;
		};
		verification?: {
			additional_document?: {
				back?: string;
				front?: string;
			};
			document?: {
				back?: string;
				front?: string;
			};
		};
	};
	'applePay.domains.create': {
		domain_name: string;
		expand?: Array<string>;
	};
	'applePay.domains.delete': {
		domain: string;
	};
	'applePay.domains.get': {
		domain: string;
		expand?: Array<string>;
	};
	'applePay.domains.list': {
		domain_name?: string;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
	};
	'applicationFees.createRefund': {
		id: string;
		amount?: number;
		expand?: Array<string>;
		metadata?: Record<string, string>;
	};
	'applicationFees.get': {
		expand?: Array<string>;
		id: string;
	};
	'applicationFees.getRefund': {
		expand?: Array<string>;
		fee: string;
		id: string;
	};
	'applicationFees.list': {
		charge?: string;
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
	};
	'applicationFees.listRefunds': {
		ending_before?: string;
		expand?: Array<string>;
		id: string;
		limit?: number;
		starting_after?: string;
	};
	'applicationFees.updateRefund': {
		fee: string;
		id: string;
		expand?: Array<string>;
		metadata?: Record<string, string> | '';
	};
	'apps.installs.create': {
		app: string;
		channel?: 'private_live' | 'private_test' | 'public' | 'testing';
		code_challenge?: string;
		code_challenge_method?: string;
		expand?: Array<string>;
	};
	'apps.installs.get': {
		expand?: Array<string>;
		id: string;
	};
	'apps.installs.list': {
		account?: string;
		app?: string;
		approval_required?: boolean;
		channel?: 'private_live' | 'private_test' | 'public' | 'testing';
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		created_by?: string;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
		status?:
			| 'install_failed'
			| 'installed'
			| 'installing'
			| 'uninstall_failed'
			| 'uninstalling';
	};
	'apps.installs.uninstall': {
		id: string;
		expand?: Array<string>;
	};
	'apps.installs.update': {
		id: string;
		expand?: Array<string>;
	};
	'apps.secrets.create': {
		expand?: Array<string>;
		expires_at?: number;
		name: string;
		payload: string;
		scope: {
			type: 'account' | 'user';
			user?: string;
		};
	};
	'apps.secrets.deleteWhere': {
		expand?: Array<string>;
		name: string;
		scope: {
			type: 'account' | 'user';
			user?: string;
		};
	};
	'apps.secrets.find': {
		expand?: Array<string>;
		name: string;
		scope: {
			type: 'account' | 'user';
			user?: string;
		};
	};
	'apps.secrets.list': {
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		scope: {
			type: 'account' | 'user';
			user?: string;
		};
		starting_after?: string;
	};
	'balanceSettings.get': {
		expand?: Array<string>;
	};
	'balanceSettings.update': {
		expand?: Array<string>;
		payments?: {
			debit_negative_balances?: boolean;
			payouts?: {
				automatic_transfer_rules_by_currency?:
					| Record<
							string,
							| Array<{
									payout_method: string;
									transfer_up_to_amount?: number;
									type: 'transfer_all' | 'transfer_up_to_amount';
							  }>
							| ''
					  >
					| '';
				minimum_balance_by_currency?: Record<string, number | ''> | '';
				schedule?: {
					interval?: 'daily' | 'manual' | 'monthly' | 'weekly';
					monthly_payout_days?: Array<number>;
					weekly_payout_days?: Array<
						'friday' | 'monday' | 'thursday' | 'tuesday' | 'wednesday'
					>;
				};
				statement_descriptor?: string;
			};
			settlement_timing?: {
				delay_days_override?: number | '';
				start_of_day?:
					| {
							hour?: number;
							minutes?: number;
							timezone?: string;
					  }
					| '';
			};
		};
	};
	'balanceTransactions.get': {
		expand?: Array<string>;
		id: string;
	};
	'balanceTransactions.list': {
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		currency?: string;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		payout?: string;
		source?: string;
		starting_after?: string;
		type?: string;
	};
	'billing.alerts.activate': {
		id: string;
		expand?: Array<string>;
	};
	'billing.alerts.archive': {
		id: string;
		expand?: Array<string>;
	};
	'billing.alerts.create': {
		alert_type: 'usage_threshold';
		expand?: Array<string>;
		title: string;
		usage_threshold?: {
			filters?: Array<{
				customer?: string;
				type: 'customer';
			}>;
			gte: number;
			meter: string;
			recurrence: 'one_time';
		};
	};
	'billing.alerts.deactivate': {
		id: string;
		expand?: Array<string>;
	};
	'billing.alerts.get': {
		expand?: Array<string>;
		id: string;
	};
	'billing.alerts.list': {
		alert_type?: 'usage_threshold';
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		meter?: string;
		starting_after?: string;
	};
	'billing.creditBalanceSummary.get': {
		customer?: string;
		customer_account?: string;
		expand?: Array<string>;
		filter: {
			applicability_scope?: {
				price_type?: 'metered';
				prices?: Array<{
					id: string;
				}>;
			};
			credit_grant?: string;
			type: 'applicability_scope' | 'credit_grant';
		};
	};
	'billing.creditBalanceTransactions.get': {
		expand?: Array<string>;
		id: string;
	};
	'billing.creditBalanceTransactions.list': {
		credit_grant?: string;
		customer?: string;
		customer_account?: string;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
	};
	'billing.creditGrants.create': {
		amount: {
			monetary?: {
				currency: string;
				value: number;
			};
			type: 'monetary';
		};
		applicability_config: {
			scope: {
				price_type?: 'metered';
				prices?: Array<{
					id: string;
				}>;
			};
		};
		category?: 'paid' | 'promotional';
		customer?: string;
		customer_account?: string;
		effective_at?: number;
		expand?: Array<string>;
		expires_at?: number;
		metadata?: Record<string, string>;
		name?: string;
		priority?: number;
	};
	'billing.creditGrants.expire': {
		id: string;
		expand?: Array<string>;
	};
	'billing.creditGrants.get': {
		expand?: Array<string>;
		id: string;
	};
	'billing.creditGrants.list': {
		customer?: string;
		customer_account?: string;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
	};
	'billing.creditGrants.update': {
		id: string;
		expand?: Array<string>;
		expires_at?: number | '';
		metadata?: Record<string, string>;
	};
	'billing.creditGrants.voidGrant': {
		id: string;
		expand?: Array<string>;
	};
	'billing.feedbackOptions.create': {
		description: string;
		expand?: Array<string>;
	};
	'billing.feedbackOptions.deactivate': {
		id: string;
		expand?: Array<string>;
	};
	'billing.feedbackOptions.get': {
		expand?: Array<string>;
		id: string;
	};
	'billing.feedbackOptions.list': {
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
		status?: 'active' | 'inactive';
	};
	'billing.feedbackOptions.update': {
		id: string;
		description?: string;
		expand?: Array<string>;
	};
	'billing.meterEventAdjustments.create': {
		cancel?: {
			identifier?: string;
		};
		event_name: string;
		expand?: Array<string>;
		type: 'cancel';
	};
	'billing.meterEvents.create': {
		event_name: string;
		expand?: Array<string>;
		identifier?: string;
		payload: Record<string, string>;
		timestamp?: number;
	};
	'billing.meters.create': {
		customer_mapping?: {
			event_payload_key: string;
			type: 'by_id';
		};
		default_aggregation: {
			formula: 'count' | 'last' | 'sum';
		};
		display_name: string;
		event_name: string;
		event_time_window?: 'day' | 'hour';
		expand?: Array<string>;
		value_settings?: {
			event_payload_key: string;
		};
	};
	'billing.meters.deactivate': {
		id: string;
		expand?: Array<string>;
	};
	'billing.meters.get': {
		expand?: Array<string>;
		id: string;
	};
	'billing.meters.list': {
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
		status?: 'active' | 'inactive';
	};
	'billing.meters.listEventSummaries': {
		customer: string;
		end_time: number;
		ending_before?: string;
		expand?: Array<string>;
		id: string;
		limit?: number;
		start_time: number;
		starting_after?: string;
		value_grouping_window?: 'day' | 'hour';
	};
	'billing.meters.reactivate': {
		id: string;
		expand?: Array<string>;
	};
	'billing.meters.update': {
		id: string;
		display_name?: string;
		expand?: Array<string>;
	};
	'billingPortal.configurations.create': {
		business_profile?: {
			headline?: string | '';
			privacy_policy_url?: string;
			terms_of_service_url?: string;
		};
		default_return_url?: string | '';
		expand?: Array<string>;
		features: {
			customer_update?: {
				allowed_updates?:
					| Array<
							'address' | 'email' | 'name' | 'phone' | 'shipping' | 'tax_id'
					  >
					| '';
				enabled: boolean;
			};
			invoice_history?: {
				enabled: boolean;
			};
			payment_method_update?: {
				enabled: boolean;
				payment_method_configuration?: string | '';
			};
			subscription_cancel?: {
				cancellation_reason?: {
					enabled: boolean;
					feedback_options?: Array<string> | '';
					options:
						| Array<
								| 'customer_service'
								| 'low_quality'
								| 'missing_features'
								| 'other'
								| 'switched_service'
								| 'too_complex'
								| 'too_expensive'
								| 'unused'
						  >
						| '';
				};
				enabled: boolean;
				mode?: 'at_period_end' | 'immediately';
				proration_behavior?: 'always_invoice' | 'create_prorations' | 'none';
			};
			subscription_pause?: {
				duration?: {
					interval_options?:
						| Array<{
								interval: 'day' | 'month' | 'week' | 'year';
								interval_count?: number;
						  }>
						| '';
					type: 'indefinite' | 'interval_options';
				};
				enabled?: boolean;
			};
			subscription_update?: {
				billing_cycle_anchor?: 'now' | 'unchanged';
				default_allowed_updates?:
					| Array<'price' | 'promotion_code' | 'quantity'>
					| '';
				enabled: boolean;
				products?:
					| Array<{
							adjustable_quantity?: {
								enabled: boolean;
								maximum?: number;
								minimum?: number;
							};
							prices: Array<string>;
							product: string;
					  }>
					| '';
				proration_behavior?: 'always_invoice' | 'create_prorations' | 'none';
				schedule_at_period_end?: {
					conditions?: Array<{
						type: 'decreasing_item_amount' | 'shortening_interval';
					}>;
				};
				trial_update_behavior?: 'continue_trial' | 'end_trial';
			};
		};
		login_page?: {
			enabled: boolean;
		};
		metadata?: Record<string, string>;
		name?: string | '';
	};
	'billingPortal.configurations.get': {
		configuration: string;
		expand?: Array<string>;
	};
	'billingPortal.configurations.list': {
		active?: boolean;
		ending_before?: string;
		expand?: Array<string>;
		is_default?: boolean;
		limit?: number;
		starting_after?: string;
	};
	'billingPortal.configurations.update': {
		configuration: string;
		active?: boolean;
		business_profile?: {
			headline?: string | '';
			privacy_policy_url?: string | '';
			terms_of_service_url?: string | '';
		};
		default_return_url?: string | '';
		expand?: Array<string>;
		features?: {
			customer_update?: {
				allowed_updates?:
					| Array<
							'address' | 'email' | 'name' | 'phone' | 'shipping' | 'tax_id'
					  >
					| '';
				enabled?: boolean;
			};
			invoice_history?: {
				enabled: boolean;
			};
			payment_method_update?: {
				enabled: boolean;
				payment_method_configuration?: string | '';
			};
			subscription_cancel?: {
				cancellation_reason?: {
					enabled: boolean;
					feedback_options?: Array<string> | '';
					options?:
						| Array<
								| 'customer_service'
								| 'low_quality'
								| 'missing_features'
								| 'other'
								| 'switched_service'
								| 'too_complex'
								| 'too_expensive'
								| 'unused'
						  >
						| '';
				};
				enabled?: boolean;
				mode?: 'at_period_end' | 'immediately';
				proration_behavior?: 'always_invoice' | 'create_prorations' | 'none';
			};
			subscription_pause?: {
				duration?: {
					interval_options?:
						| Array<{
								interval: 'day' | 'month' | 'week' | 'year';
								interval_count?: number;
						  }>
						| '';
					type: 'indefinite' | 'interval_options';
				};
				enabled?: boolean;
			};
			subscription_update?: {
				billing_cycle_anchor?: 'now' | 'unchanged';
				default_allowed_updates?:
					| Array<'price' | 'promotion_code' | 'quantity'>
					| '';
				enabled?: boolean;
				products?:
					| Array<{
							adjustable_quantity?: {
								enabled: boolean;
								maximum?: number;
								minimum?: number;
							};
							prices: Array<string>;
							product: string;
					  }>
					| '';
				proration_behavior?: 'always_invoice' | 'create_prorations' | 'none';
				schedule_at_period_end?: {
					conditions?:
						| Array<{
								type: 'decreasing_item_amount' | 'shortening_interval';
						  }>
						| '';
				};
				trial_update_behavior?: 'continue_trial' | 'end_trial';
			};
		};
		login_page?: {
			enabled: boolean;
		};
		metadata?: Record<string, string> | '';
		name?: string | '';
	};
	'billingPortal.sessions.create': {
		after_expiration?: {
			customer_login?: {
				expires_at?: number;
			};
			type: 'customer_login';
		};
		configuration?: string;
		customer?: string;
		customer_account?: string;
		expand?: Array<string>;
		flow_data?: {
			after_completion?: {
				hosted_confirmation?: {
					custom_message?: string;
				};
				redirect?: {
					return_url: string;
				};
				type: 'hosted_confirmation' | 'portal_homepage' | 'redirect';
			};
			subscription_cancel?: {
				retention?: {
					coupon_offer: {
						coupon: string;
					};
					type: 'coupon_offer';
				};
				subscription: string;
			};
			subscription_pause?: {
				subscription: string;
			};
			subscription_update?: {
				subscription: string;
			};
			subscription_update_confirm?: {
				discounts?: Array<{
					coupon?: string;
					promotion_code?: string;
				}>;
				items: Array<{
					id: string;
					price?: string;
					quantity?: number;
				}>;
				subscription: string;
			};
			type:
				| 'customer_update'
				| 'payment_method_update'
				| 'subscription_cancel'
				| 'subscription_pause'
				| 'subscription_update'
				| 'subscription_update_confirm';
		};
		locale?:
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
			| 'zh-TW';
		on_behalf_of?: string;
		return_url?: string;
	};
	'charges.capture': {
		charge: string;
		amount?: number;
		application_fee?: number;
		application_fee_amount?: number;
		expand?: Array<string>;
		receipt_email?: string;
		statement_descriptor?: string;
		statement_descriptor_suffix?: string;
		transfer_data?: {
			amount?: number;
		};
		transfer_group?: string;
	};
	'charges.getRefund': {
		charge: string;
		expand?: Array<string>;
		refund: string;
	};
	'charges.listRefunds': {
		charge: string;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
	};
	'charges.search': {
		expand?: Array<string>;
		limit?: number;
		page?: string;
		query: string;
	};
	'checkout.sessions.create': {
		adaptive_pricing?: {
			enabled?: boolean;
		};
		after_expiration?: {
			recovery?: {
				allow_promotion_codes?: boolean;
				enabled: boolean;
			};
		};
		allow_promotion_codes?: boolean;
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
		>;
		automatic_tax?: {
			address_collection_precision?: 'full' | 'minimal';
			enabled: boolean;
			liability?: {
				account?: string;
				type: 'account' | 'self';
			};
		};
		billing_address_collection?: 'auto' | 'required';
		branding_settings?: {
			background_color?: string | '';
			border_style?: '' | 'pill' | 'rectangular' | 'rounded';
			button_color?: string | '';
			display_name?: string;
			font_family?:
				| ''
				| 'be_vietnam_pro'
				| 'bitter'
				| 'chakra_petch'
				| 'default'
				| 'hahmlet'
				| 'inconsolata'
				| 'inter'
				| 'lato'
				| 'lora'
				| 'm_plus_1_code'
				| 'montserrat'
				| 'noto_sans'
				| 'noto_sans_jp'
				| 'noto_serif'
				| 'nunito'
				| 'open_sans'
				| 'pridi'
				| 'pt_sans'
				| 'pt_serif'
				| 'raleway'
				| 'roboto'
				| 'roboto_slab'
				| 'source_sans_pro'
				| 'titillium_web'
				| 'ubuntu_mono'
				| 'zen_maru_gothic';
			icon?: {
				file?: string;
				type: 'file' | 'url';
				url?: string;
			};
			logo?: {
				file?: string;
				type: 'file' | 'url';
				url?: string;
			};
		};
		cancel_url?: string;
		client_reference_id?: string;
		consent_collection?: {
			payment_method_reuse_agreement?: {
				position: 'auto' | 'hidden';
			};
			promotions?: 'auto' | 'none';
			terms_of_service?: 'none' | 'required';
		};
		currency?: string;
		custom_fields?: Array<{
			dropdown?: {
				default_value?: string;
				options: Array<{
					label: string;
					value: string;
				}>;
			};
			key: string;
			label: {
				custom: string;
				type: 'custom';
			};
			numeric?: {
				default_value?: string;
				maximum_length?: number;
				minimum_length?: number;
			};
			optional?: boolean;
			text?: {
				default_value?: string;
				maximum_length?: number;
				minimum_length?: number;
			};
			type: 'dropdown' | 'numeric' | 'text';
		}>;
		custom_text?: {
			after_submit?:
				| {
						message: string;
				  }
				| '';
			shipping_address?:
				| {
						message: string;
				  }
				| '';
			submit?:
				| {
						message: string;
				  }
				| '';
			terms_of_service_acceptance?:
				| {
						message: string;
				  }
				| '';
		};
		customer?: string;
		customer_account?: string;
		customer_creation?: 'always' | 'if_required';
		customer_email?: string;
		customer_update?: {
			address?: 'auto' | 'never';
			name?: 'auto' | 'never';
			shipping?: 'auto' | 'never';
		};
		discounts?: Array<{
			coupon?: string;
			promotion_code?: string;
		}>;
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
		>;
		expand?: Array<string>;
		expires_at?: number;
		integration_identifier?: string;
		invoice_creation?: {
			enabled: boolean;
			invoice_data?: {
				account_tax_ids?: Array<string> | '';
				custom_fields?:
					| Array<{
							name: string;
							value: string;
					  }>
					| '';
				description?: string;
				footer?: string;
				issuer?: {
					account?: string;
					type: 'account' | 'self';
				};
				metadata?: Record<string, string>;
				rendering_options?:
					| {
							amount_tax_display?: '' | 'exclude_tax' | 'include_inclusive_tax';
							template?: string;
					  }
					| '';
			};
		};
		line_items?: Array<{
			adjustable_quantity?: {
				enabled: boolean;
				maximum?: number;
				minimum?: number;
			};
			metadata?: Record<string, string>;
			price?: string;
			price_data?: {
				currency: string;
				product?: string;
				product_data?: {
					description?: string;
					images?: Array<string>;
					metadata?: Record<string, string>;
					name: string;
					tax_code?: string;
					tax_details?: {
						performance_location?: string;
						tax_code?: string | '';
					};
					unit_label?: string;
				};
				recurring?: {
					interval: 'day' | 'month' | 'week' | 'year';
					interval_count?: number;
				};
				tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
				unit_amount?: number;
				unit_amount_decimal?: string;
			};
			quantity?: number;
			tax_rates?: Array<string>;
		}>;
		locale?:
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
			| 'zh-TW';
		managed_payments?: {
			enabled?: boolean;
		};
		metadata?: Record<string, string>;
		mode?: 'payment' | 'setup' | 'subscription';
		name_collection?: {
			business?: {
				enabled: boolean;
				optional?: boolean;
			};
			individual?: {
				enabled: boolean;
				optional?: boolean;
			};
		};
		optional_items?: Array<{
			adjustable_quantity?: {
				enabled: boolean;
				maximum?: number;
				minimum?: number;
			};
			price: string;
			quantity: number;
		}>;
		origin_context?: 'mobile_app' | 'web';
		payment_intent_data?: {
			application_fee_amount?: number;
			capture_method?: 'automatic' | 'automatic_async' | 'manual';
			description?: string;
			metadata?: Record<string, string>;
			on_behalf_of?: string;
			receipt_email?: string;
			setup_future_usage?: 'off_session' | 'on_session';
			shipping?: {
				address: {
					city?: string;
					country?: string;
					line1: string;
					line2?: string;
					postal_code?: string;
					state?: string;
				};
				carrier?: string;
				name: string;
				phone?: string;
				tracking_number?: string;
			};
			statement_descriptor?: string;
			statement_descriptor_suffix?: string;
			transfer_data?: {
				amount?: number;
				destination: string;
			};
			transfer_group?: string;
		};
		payment_method_collection?: 'always' | 'if_required';
		payment_method_configuration?: string;
		payment_method_data?: {
			allow_redisplay?: 'always' | 'limited' | 'unspecified';
		};
		payment_method_options?: {
			acss_debit?: {
				currency?: 'cad' | 'usd';
				mandate_options?: {
					custom_mandate_url?: string | '';
					default_for?: Array<'invoice' | 'subscription'>;
					interval_description?: string;
					payment_schedule?: 'combined' | 'interval' | 'sporadic';
					transaction_type?: 'business' | 'personal';
				};
				setup_future_usage?: 'none' | 'off_session' | 'on_session';
				target_date?: string;
				verification_method?: 'automatic' | 'instant' | 'microdeposits';
			};
			affirm?: {
				capture_method?: 'manual';
				setup_future_usage?: 'none';
			};
			afterpay_clearpay?: {
				capture_method?: 'manual';
				setup_future_usage?: 'none';
			};
			alipay?: {
				setup_future_usage?: 'none';
			};
			alma?: {
				capture_method?: 'manual';
			};
			amazon_pay?: {
				capture_method?: 'manual';
				setup_future_usage?: 'none' | 'off_session';
			};
			au_becs_debit?: {
				setup_future_usage?: 'none';
				target_date?: string;
			};
			bacs_debit?: {
				mandate_options?: {
					reference_prefix?: string | '';
				};
				setup_future_usage?: 'none' | 'off_session' | 'on_session';
				target_date?: string;
			};
			bancontact?: {
				setup_future_usage?: 'none' | 'off_session';
			};
			billie?: {
				capture_method?: 'manual';
			};
			blik?: {
				mandate_options?: {
					expires_at?: number;
				};
				setup_future_usage?: '' | 'none' | 'off_session';
			};
			boleto?: {
				expires_after_days?: number;
				setup_future_usage?: 'none' | 'off_session' | 'on_session';
			};
			card?: {
				capture_method?: 'manual';
				installments?: {
					enabled?: boolean;
				};
				request_extended_authorization?: 'if_available' | 'never';
				request_incremental_authorization?: 'if_available' | 'never';
				request_multicapture?: 'if_available' | 'never';
				request_overcapture?: 'if_available' | 'never';
				request_three_d_secure?: 'any' | 'automatic' | 'challenge';
				restrictions?: {
					brands_blocked?: Array<
						| 'american_express'
						| 'discover_global_network'
						| 'mastercard'
						| 'visa'
					>;
					funding_types_blocked?: Array<'credit' | 'debit' | 'prepaid'>;
				};
				setup_future_usage?: 'off_session' | 'on_session';
				statement_descriptor_suffix_kana?: string;
				statement_descriptor_suffix_kanji?: string;
			};
			cashapp?: {
				capture_method?: 'manual';
				setup_future_usage?: 'none' | 'off_session' | 'on_session';
			};
			crypto?: {
				setup_future_usage?: 'none';
			};
			customer_balance?: {
				bank_transfer?: {
					eu_bank_transfer?: {
						country: string;
					};
					requested_address_types?: Array<
						'aba' | 'iban' | 'sepa' | 'sort_code' | 'spei' | 'swift' | 'zengin'
					>;
					type:
						| 'eu_bank_transfer'
						| 'gb_bank_transfer'
						| 'jp_bank_transfer'
						| 'mx_bank_transfer'
						| 'us_bank_transfer';
				};
				funding_type?: 'bank_transfer';
				setup_future_usage?: 'none';
			};
			demo_pay?: {
				setup_future_usage?: 'none' | 'off_session';
			};
			eps?: {
				setup_future_usage?: 'none';
			};
			fpx?: {
				setup_future_usage?: 'none';
			};
			giropay?: {
				setup_future_usage?: 'none';
			};
			grabpay?: {
				setup_future_usage?: 'none';
			};
			ideal?: {
				setup_future_usage?: 'none';
			};
			kakao_pay?: {
				capture_method?: 'manual';
				setup_future_usage?: 'none' | 'off_session';
			};
			klarna?: {
				capture_method?: 'manual';
				setup_future_usage?: 'none';
				subscriptions?:
					| Array<{
							interval: 'day' | 'month' | 'week' | 'year';
							interval_count?: number;
							name?: string;
							next_billing: {
								amount: number;
								date: string;
							};
							reference: string;
					  }>
					| '';
			};
			konbini?: {
				expires_after_days?: number;
				setup_future_usage?: 'none';
			};
			kr_card?: {
				capture_method?: 'manual';
				setup_future_usage?: 'none' | 'off_session';
			};
			link?: {
				capture_method?: 'manual';
				setup_future_usage?: 'none' | 'off_session';
			};
			mobilepay?: {
				capture_method?: 'manual';
				setup_future_usage?: 'none';
			};
			multibanco?: {
				setup_future_usage?: 'none';
			};
			naver_pay?: {
				capture_method?: 'manual';
				setup_future_usage?: 'none' | 'off_session';
			};
			oxxo?: {
				expires_after_days?: number;
				setup_future_usage?: 'none';
			};
			p24?: {
				setup_future_usage?: 'none';
				tos_shown_and_accepted?: boolean;
			};
			pay_by_bank?: Record<string, unknown>;
			payco?: {
				capture_method?: 'manual';
				setup_future_usage?: 'none';
			};
			paynow?: {
				setup_future_usage?: 'none';
			};
			paypal?: {
				capture_method?: '' | 'manual';
				preferred_locale?:
					| 'cs-CZ'
					| 'da-DK'
					| 'de-AT'
					| 'de-DE'
					| 'de-LU'
					| 'el-GR'
					| 'en-GB'
					| 'en-US'
					| 'es-ES'
					| 'fi-FI'
					| 'fr-BE'
					| 'fr-FR'
					| 'fr-LU'
					| 'hu-HU'
					| 'it-IT'
					| 'nl-BE'
					| 'nl-NL'
					| 'pl-PL'
					| 'pt-PT'
					| 'sk-SK'
					| 'sv-SE';
				reference?: string;
				risk_correlation_id?: string;
				setup_future_usage?: '' | 'none' | 'off_session';
			};
			payto?: {
				mandate_options?: {
					amount?: number | '';
					amount_type?: '' | 'fixed' | 'maximum';
					end_date?: string | '';
					payment_schedule?:
						| ''
						| 'adhoc'
						| 'annual'
						| 'daily'
						| 'fortnightly'
						| 'monthly'
						| 'quarterly'
						| 'semi_annual'
						| 'weekly';
					payments_per_period?: number | '';
					purpose?:
						| ''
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
						| 'utility';
					start_date?: string | '';
				};
				setup_future_usage?: 'none' | 'off_session';
			};
			pix?: {
				amount_includes_iof?: 'always' | 'never';
				expires_after_seconds?: number;
				mandate_options?: {
					amount?: number;
					amount_includes_iof?: 'always' | 'never';
					amount_type?: 'fixed' | 'maximum';
					currency?: string;
					end_date?: string;
					payment_schedule?:
						| 'halfyearly'
						| 'monthly'
						| 'quarterly'
						| 'weekly'
						| 'yearly';
					reference?: string;
					start_date?: string;
				};
				setup_future_usage?: 'none' | 'off_session';
			};
			revolut_pay?: {
				capture_method?: 'manual';
				setup_future_usage?: 'none' | 'off_session';
			};
			samsung_pay?: {
				capture_method?: 'manual';
				setup_future_usage?: 'none';
			};
			satispay?: {
				capture_method?: 'manual';
			};
			scalapay?: {
				capture_method?: 'manual';
			};
			sepa_debit?: {
				mandate_options?: {
					reference_prefix?: string | '';
				};
				setup_future_usage?: 'none' | 'off_session' | 'on_session';
				target_date?: string;
			};
			sequra?: {
				capture_method?: 'manual';
			};
			sofort?: {
				setup_future_usage?: 'none';
			};
			sunbit?: {
				capture_method?: 'manual';
				setup_future_usage?: 'none';
			};
			swish?: {
				reference?: string;
			};
			twint?: {
				setup_future_usage?: 'none' | 'off_session';
			};
			upi?: {
				mandate_options?: {
					amount?: number;
					amount_type?: 'fixed' | 'maximum';
					description?: string;
					end_date?: number;
				};
				setup_future_usage?: '' | 'none' | 'off_session' | 'on_session';
			};
			us_bank_account?: {
				financial_connections?: {
					permissions?: Array<
						'balances' | 'ownership' | 'payment_method' | 'transactions'
					>;
					prefetch?: Array<'balances' | 'ownership' | 'transactions'>;
				};
				setup_future_usage?: 'none' | 'off_session' | 'on_session';
				target_date?: string;
				verification_method?: 'automatic' | 'instant';
			};
			wechat_pay?: {
				app_id?: string;
				client: 'android' | 'ios' | 'web';
				setup_future_usage?: 'none';
			};
		};
		permissions?: {
			update_shipping_details?: 'client_only' | 'server_only';
		};
		phone_number_collection?: {
			enabled: boolean;
		};
		redirect_on_completion?: 'always' | 'if_required' | 'never';
		return_url?: string;
		saved_payment_method_options?: {
			allow_redisplay_filters?: Array<'always' | 'limited' | 'unspecified'>;
			payment_method_remove?: 'disabled' | 'enabled';
			payment_method_save?: 'disabled' | 'enabled';
		};
		setup_intent_data?: {
			description?: string;
			metadata?: Record<string, string>;
			on_behalf_of?: string;
		};
		shipping_address_collection?: {
			allowed_countries: Array<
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
			>;
		};
		shipping_options?: Array<{
			shipping_rate?: string;
			shipping_rate_data?: {
				delivery_estimate?: {
					maximum?: {
						unit: 'business_day' | 'day' | 'hour' | 'month' | 'week';
						value: number;
					};
					minimum?: {
						unit: 'business_day' | 'day' | 'hour' | 'month' | 'week';
						value: number;
					};
				};
				display_name: string;
				fixed_amount?: {
					amount: number;
					currency: string;
					currency_options?: Record<
						string,
						{
							amount: number;
							tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
						}
					>;
				};
				metadata?: Record<string, string>;
				tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
				tax_code?: string;
				type?: 'fixed_amount';
			};
		}>;
		submit_type?: 'auto' | 'book' | 'donate' | 'pay' | 'subscribe';
		subscription_data?: {
			application_fee_percent?: number;
			billing_cycle_anchor?: number;
			billing_cycle_anchor_config?: {
				day_of_month: number;
				hour?: number;
				minute?: number;
				month?: number;
				second?: number;
			};
			billing_mode?: {
				flexible?: {
					proration_discounts?: 'included' | 'itemized';
				};
				type: 'classic' | 'flexible';
			};
			default_tax_rates?: Array<string>;
			description?: string;
			invoice_settings?: {
				account_tax_ids?: Array<string> | '';
				custom_fields?:
					| Array<{
							name: string;
							value: string;
					  }>
					| '';
				description?: string;
				footer?: string;
				issuer?: {
					account?: string;
					type: 'account' | 'self';
				};
			};
			metadata?: Record<string, string>;
			on_behalf_of?: string;
			pending_invoice_item_interval?: {
				interval: 'day' | 'month' | 'week' | 'year';
				interval_count?: number;
			};
			proration_behavior?: 'create_prorations' | 'none';
			transfer_data?: {
				amount_percent?: number;
				destination: string;
			};
			trial_end?: number;
			trial_period_days?: number;
			trial_settings?: {
				end_behavior: {
					missing_payment_method: 'cancel' | 'create_invoice' | 'pause';
				};
			};
		};
		success_url?: string;
		tax_id_collection?: {
			enabled: boolean;
			required?: 'if_supported' | 'never';
		};
		ui_mode?: 'elements' | 'embedded_page' | 'form' | 'hosted_page';
		wallet_options?: {
			link?: {
				display?: 'auto' | 'never';
			};
		};
	};
	'checkout.sessions.expire': {
		session: string;
		expand?: Array<string>;
	};
	'checkout.sessions.get': {
		expand?: Array<string>;
		session: string;
	};
	'checkout.sessions.list': {
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		customer?: string;
		customer_account?: string;
		customer_details?: {
			email: string;
		};
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		payment_intent?: string;
		payment_link?: string;
		starting_after?: string;
		status?: 'complete' | 'expired' | 'open';
		subscription?: string;
	};
	'checkout.sessions.listLineItems': {
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		session: string;
		starting_after?: string;
	};
	'checkout.sessions.update': {
		session: string;
		collected_information?: {
			shipping_details?: {
				address: {
					city?: string;
					country: string;
					line1: string;
					line2?: string;
					postal_code?: string;
					state?: string;
				};
				name: string;
			};
		};
		expand?: Array<string>;
		line_items?: Array<{
			adjustable_quantity?: {
				enabled: boolean;
				maximum?: number;
				minimum?: number;
			};
			id?: string;
			metadata?: Record<string, string> | '';
			price?: string;
			price_data?: {
				currency: string;
				product?: string;
				product_data?: {
					description?: string;
					images?: Array<string>;
					metadata?: Record<string, string>;
					name: string;
					tax_code?: string;
					tax_details?: {
						performance_location?: string;
						tax_code?: string | '';
					};
					unit_label?: string;
				};
				recurring?: {
					interval: 'day' | 'month' | 'week' | 'year';
					interval_count?: number;
				};
				tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
				unit_amount?: number;
				unit_amount_decimal?: string;
			};
			quantity?: number;
			tax_rates?: Array<string> | '';
		}>;
		metadata?: Record<string, string> | '';
		payment_intent_data?: {
			description?: string | '';
			metadata?: Record<string, string> | '';
			setup_future_usage?: '' | 'off_session' | 'on_session';
			statement_descriptor?: string | '';
			statement_descriptor_suffix?: string | '';
		};
		shipping_options?:
			| Array<{
					shipping_rate?: string;
					shipping_rate_data?: {
						delivery_estimate?: {
							maximum?: {
								unit: 'business_day' | 'day' | 'hour' | 'month' | 'week';
								value: number;
							};
							minimum?: {
								unit: 'business_day' | 'day' | 'hour' | 'month' | 'week';
								value: number;
							};
						};
						display_name: string;
						fixed_amount?: {
							amount: number;
							currency: string;
							currency_options?: Record<
								string,
								{
									amount: number;
									tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
								}
							>;
						};
						metadata?: Record<string, string>;
						tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
						tax_code?: string;
						type?: 'fixed_amount';
					};
			  }>
			| '';
	};
	'climate.orders.cancel': {
		order: string;
		expand?: Array<string>;
	};
	'climate.orders.create': {
		amount?: number;
		beneficiary?: {
			public_name: string;
		};
		currency?: string;
		expand?: Array<string>;
		metadata?: Record<string, string>;
		metric_tons?: string;
		product: string;
	};
	'climate.orders.get': {
		expand?: Array<string>;
		order: string;
	};
	'climate.orders.list': {
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
	};
	'climate.orders.update': {
		order: string;
		beneficiary?:
			| {
					public_name: string | '';
			  }
			| '';
		expand?: Array<string>;
		metadata?: Record<string, string>;
	};
	'climate.products.get': {
		expand?: Array<string>;
		product: string;
	};
	'climate.products.list': {
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
	};
	'climate.suppliers.get': {
		expand?: Array<string>;
		supplier: string;
	};
	'climate.suppliers.list': {
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
	};
	'confirmationTokens.get': {
		confirmation_token: string;
		expand?: Array<string>;
	};
	'countrySpecs.get': {
		country: string;
		expand?: Array<string>;
	};
	'countrySpecs.list': {
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
	};
	'coupons.delete': {
		coupon: string;
	};
	'coupons.get': {
		coupon: string;
		expand?: Array<string>;
	};
	'coupons.update': {
		coupon: string;
		currency_options?: Record<
			string,
			{
				amount_off: number;
			}
		>;
		expand?: Array<string>;
		metadata?: Record<string, string> | '';
		name?: string;
	};
	'creditNotes.create': {
		amount?: number;
		credit_amount?: number;
		effective_at?: number;
		email_type?: 'credit_note' | 'none';
		expand?: Array<string>;
		invoice: string;
		lines?: Array<{
			amount?: number;
			description?: string;
			invoice_line_item?: string;
			metadata?: Record<string, string>;
			quantity?: number;
			tax_amounts?:
				| Array<{
						amount: number;
						tax_rate: string;
						taxable_amount: number;
				  }>
				| '';
			tax_rates?: Array<string> | '';
			type: 'custom_line_item' | 'invoice_line_item';
			unit_amount?: number;
			unit_amount_decimal?: string;
		}>;
		memo?: string;
		metadata?: Record<string, string>;
		out_of_band_amount?: number;
		reason?:
			| 'duplicate'
			| 'fraudulent'
			| 'order_change'
			| 'product_unsatisfactory';
		refund_amount?: number;
		refunds?: Array<{
			amount_refunded?: number;
			payment_record_refund?: {
				payment_record: string;
				refund_group: string;
			};
			refund?: string;
			type?: 'payment_record_refund' | 'refund';
		}>;
		shipping_cost?: {
			shipping_rate?: string;
		};
	};
	'creditNotes.get': {
		expand?: Array<string>;
		id: string;
	};
	'creditNotes.list': {
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		customer?: string;
		customer_account?: string;
		ending_before?: string;
		expand?: Array<string>;
		invoice?: string;
		limit?: number;
		starting_after?: string;
	};
	'creditNotes.listLines': {
		credit_note: string;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
	};
	'creditNotes.preview': {
		amount?: number;
		credit_amount?: number;
		effective_at?: number;
		email_type?: 'credit_note' | 'none';
		expand?: Array<string>;
		invoice: string;
		lines?: Array<{
			amount?: number;
			description?: string;
			invoice_line_item?: string;
			metadata?: Record<string, string>;
			quantity?: number;
			tax_amounts?:
				| Array<{
						amount: number;
						tax_rate: string;
						taxable_amount: number;
				  }>
				| '';
			tax_rates?: Array<string> | '';
			type: 'custom_line_item' | 'invoice_line_item';
			unit_amount?: number;
			unit_amount_decimal?: string;
		}>;
		memo?: string;
		metadata?: Record<string, string>;
		out_of_band_amount?: number;
		reason?:
			| 'duplicate'
			| 'fraudulent'
			| 'order_change'
			| 'product_unsatisfactory';
		refund_amount?: number;
		refunds?: Array<{
			amount_refunded?: number;
			payment_record_refund?: {
				payment_record: string;
				refund_group: string;
			};
			refund?: string;
			type?: 'payment_record_refund' | 'refund';
		}>;
		shipping_cost?: {
			shipping_rate?: string;
		};
	};
	'creditNotes.previewLines': {
		amount?: number;
		credit_amount?: number;
		effective_at?: number;
		email_type?: 'credit_note' | 'none';
		ending_before?: string;
		expand?: Array<string>;
		invoice: string;
		limit?: number;
		lines?: Array<{
			amount?: number;
			description?: string;
			invoice_line_item?: string;
			metadata?: Record<string, string>;
			quantity?: number;
			tax_amounts?:
				| Array<{
						amount: number;
						tax_rate: string;
						taxable_amount: number;
				  }>
				| '';
			tax_rates?: Array<string> | '';
			type: 'custom_line_item' | 'invoice_line_item';
			unit_amount?: number;
			unit_amount_decimal?: string;
		}>;
		memo?: string;
		metadata?: Record<string, string>;
		out_of_band_amount?: number;
		reason?:
			| 'duplicate'
			| 'fraudulent'
			| 'order_change'
			| 'product_unsatisfactory';
		refund_amount?: number;
		refunds?: Array<{
			amount_refunded?: number;
			payment_record_refund?: {
				payment_record: string;
				refund_group: string;
			};
			refund?: string;
			type?: 'payment_record_refund' | 'refund';
		}>;
		shipping_cost?: {
			shipping_rate?: string;
		};
		starting_after?: string;
	};
	'creditNotes.update': {
		id: string;
		expand?: Array<string>;
		memo?: string;
		metadata?: Record<string, string>;
	};
	'creditNotes.voidCreditNote': {
		id: string;
		expand?: Array<string>;
	};
	'customerSessions.create': {
		components: {
			active_entitlements?: {
				enabled: boolean;
			};
			buy_button?: {
				enabled: boolean;
			};
			customer_portal?: {
				enabled: boolean;
			};
			customer_sheet?: {
				enabled: boolean;
				features?: {
					payment_method_allow_redisplay_filters?: Array<
						'always' | 'limited' | 'unspecified'
					>;
					payment_method_remove?: 'disabled' | 'enabled';
				};
			};
			mobile_payment_element?: {
				enabled: boolean;
				features?: {
					payment_method_allow_redisplay_filters?: Array<
						'always' | 'limited' | 'unspecified'
					>;
					payment_method_redisplay?: 'disabled' | 'enabled';
					payment_method_remove?: 'disabled' | 'enabled';
					payment_method_save?: 'disabled' | 'enabled';
					payment_method_save_allow_redisplay_override?:
						| 'always'
						| 'limited'
						| 'unspecified';
				};
			};
			payment_element?: {
				enabled: boolean;
				features?: {
					payment_method_allow_redisplay_filters?: Array<
						'always' | 'limited' | 'unspecified'
					>;
					payment_method_redisplay?: 'disabled' | 'enabled';
					payment_method_redisplay_limit?: number;
					payment_method_remove?: 'disabled' | 'enabled';
					payment_method_save?: 'disabled' | 'enabled';
					payment_method_save_usage?: 'off_session' | 'on_session';
				};
			};
			pricing_table?: {
				enabled: boolean;
			};
		};
		customer?: string;
		customer_account?: string;
		expand?: Array<string>;
	};
	'customers.createBalanceTransaction': {
		customer: string;
		amount: number;
		currency: string;
		description?: string;
		expand?: Array<string>;
		metadata?: Record<string, string> | '';
	};
	'customers.createFundingInstructions': {
		customer: string;
		bank_transfer: {
			eu_bank_transfer?: {
				country: string;
			};
			requested_address_types?: Array<'iban' | 'sort_code' | 'spei' | 'zengin'>;
			type:
				| 'eu_bank_transfer'
				| 'gb_bank_transfer'
				| 'jp_bank_transfer'
				| 'mx_bank_transfer'
				| 'us_bank_transfer';
		};
		currency: string;
		expand?: Array<string>;
		funding_type: 'bank_transfer';
	};
	'customers.createSource': {
		customer: string;
		expand?: Array<string>;
		metadata?: Record<string, string>;
		source: string;
		validate?: boolean;
	};
	'customers.createTaxId': {
		customer: string;
		expand?: Array<string>;
		type:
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
			| 'us_ein'
			| 'uy_ruc'
			| 'uz_tin'
			| 'uz_vat'
			| 've_rif'
			| 'vn_tin'
			| 'za_vat'
			| 'zm_tin'
			| 'zw_tin';
		value: string;
	};
	'customers.deleteDiscount': {
		customer: string;
	};
	'customers.deleteSource': {
		customer: string;
		id: string;
		expand?: Array<string>;
	};
	'customers.deleteTaxId': {
		customer: string;
		id: string;
	};
	'customers.getBalanceTransaction': {
		customer: string;
		expand?: Array<string>;
		transaction: string;
	};
	'customers.getCashBalance': {
		customer: string;
		expand?: Array<string>;
	};
	'customers.getCashBalanceTransaction': {
		customer: string;
		expand?: Array<string>;
		transaction: string;
	};
	'customers.getPaymentMethod': {
		customer: string;
		expand?: Array<string>;
		payment_method: string;
	};
	'customers.getSource': {
		customer: string;
		expand?: Array<string>;
		id: string;
	};
	'customers.getTaxId': {
		customer: string;
		expand?: Array<string>;
		id: string;
	};
	'customers.listBalanceTransactions': {
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		customer: string;
		ending_before?: string;
		expand?: Array<string>;
		invoice?: string;
		limit?: number;
		starting_after?: string;
	};
	'customers.listCashBalanceTransactions': {
		customer: string;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
	};
	'customers.listPaymentMethods': {
		allow_redisplay?: 'always' | 'limited' | 'unspecified';
		customer: string;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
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
			| 'cashapp'
			| 'crypto'
			| 'custom'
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
			| 'zip';
	};
	'customers.listSources': {
		customer: string;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		object?: string;
		starting_after?: string;
	};
	'customers.listTaxIds': {
		customer: string;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
	};
	'customers.search': {
		expand?: Array<string>;
		limit?: number;
		page?: string;
		query: string;
	};
	'customers.update': {
		customer: string;
		address?:
			| {
					city?: string;
					country?: string;
					line1?: string;
					line2?: string;
					postal_code?: string;
					state?: string;
			  }
			| '';
		balance?: number;
		business_name?: string | '';
		cash_balance?: {
			settings?: {
				reconciliation_mode?: 'automatic' | 'manual' | 'merchant_default';
			};
		};
		default_source?: string;
		description?: string;
		email?: string;
		expand?: Array<string>;
		individual_name?: string | '';
		invoice_prefix?: string;
		invoice_settings?: {
			custom_fields?:
				| Array<{
						name: string;
						value: string;
				  }>
				| '';
			default_payment_method?: string;
			footer?: string;
			rendering_options?:
				| {
						amount_tax_display?: '' | 'exclude_tax' | 'include_inclusive_tax';
						template?: string;
				  }
				| '';
		};
		metadata?: Record<string, string> | '';
		name?: string;
		next_invoice_sequence?: number;
		phone?: string;
		preferred_locales?: Array<string>;
		shipping?:
			| {
					address: {
						city?: string;
						country?: string;
						line1?: string;
						line2?: string;
						postal_code?: string;
						state?: string;
					};
					name: string;
					phone?: string;
			  }
			| '';
		source?: string;
		tax?: {
			ip_address?: string | '';
			validate_location?: 'auto' | 'deferred' | 'immediately';
		};
		tax_exempt?: '' | 'exempt' | 'none' | 'reverse';
		validate?: boolean;
	};
	'customers.updateBalanceTransaction': {
		customer: string;
		transaction: string;
		description?: string;
		expand?: Array<string>;
		metadata?: Record<string, string> | '';
	};
	'customers.updateCashBalance': {
		customer: string;
		expand?: Array<string>;
		settings?: {
			reconciliation_mode?: 'automatic' | 'manual' | 'merchant_default';
		};
	};
	'customers.updateSource': {
		customer: string;
		id: string;
		account_holder_name?: string;
		account_holder_type?: 'company' | 'individual';
		address_city?: string;
		address_country?: string;
		address_line1?: string;
		address_line2?: string;
		address_state?: string;
		address_zip?: string;
		exp_month?: string;
		exp_year?: string;
		expand?: Array<string>;
		metadata?: Record<string, string> | '';
		name?: string;
		owner?: {
			address?: {
				city?: string;
				country?: string;
				line1?: string;
				line2?: string;
				postal_code?: string;
				state?: string;
			};
			email?: string;
			name?: string;
			phone?: string;
		};
	};
	'customers.verify': {
		customer: string;
		id: string;
		amounts?: Array<number>;
		expand?: Array<string>;
	};
	'disputes.close': {
		dispute: string;
		expand?: Array<string>;
	};
	'disputes.get': {
		dispute: string;
		expand?: Array<string>;
	};
	'disputes.list': {
		charge?: string;
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		payment_intent?: string;
		starting_after?: string;
	};
	'disputes.update': {
		dispute: string;
		evidence?: {
			access_activity_log?: string;
			appeal?:
				| {
						card?:
							| {
									reason_for_filing?: string | '';
									supporting_files?: Array<string> | '';
							  }
							| '';
				  }
				| '';
			billing_address?: string;
			cancellation_policy?: string;
			cancellation_policy_disclosure?: string;
			cancellation_rebuttal?: string;
			customer_communication?: string;
			customer_email_address?: string;
			customer_name?: string;
			customer_purchase_ip?: string;
			customer_signature?: string;
			duplicate_charge_documentation?: string;
			duplicate_charge_explanation?: string;
			duplicate_charge_id?: string;
			enhanced_evidence?:
				| {
						mastercard_compliance?: {
							fee_acknowledged?: boolean;
						};
						visa_compelling_evidence_3?: {
							disputed_transaction?: {
								customer_account_id?: string | '';
								customer_device_fingerprint?: string | '';
								customer_device_id?: string | '';
								customer_email_address?: string | '';
								customer_purchase_ip?: string | '';
								merchandise_or_services?: 'merchandise' | 'services';
								product_description?: string | '';
								shipping_address?: {
									city?: string | '';
									country?: string | '';
									line1?: string | '';
									line2?: string | '';
									postal_code?: string | '';
									state?: string | '';
								};
							};
							prior_undisputed_transactions?: Array<{
								charge: string;
								customer_account_id?: string | '';
								customer_device_fingerprint?: string | '';
								customer_device_id?: string | '';
								customer_email_address?: string | '';
								customer_purchase_ip?: string | '';
								product_description?: string | '';
								shipping_address?: {
									city?: string | '';
									country?: string | '';
									line1?: string | '';
									line2?: string | '';
									postal_code?: string | '';
									state?: string | '';
								};
							}>;
						};
						visa_compliance?: {
							fee_acknowledged?: boolean;
						};
				  }
				| '';
			product_description?: string;
			receipt?: string;
			refund_policy?: string;
			refund_policy_disclosure?: string;
			refund_refusal_explanation?: string;
			service_date?: string;
			service_documentation?: string;
			shipping_address?: string;
			shipping_carrier?: string;
			shipping_date?: string;
			shipping_documentation?: string;
			shipping_tracking_number?: string;
			uncategorized_file?: string;
			uncategorized_text?: string;
		};
		expand?: Array<string>;
		intended_submission_method?:
			| 'manual'
			| 'prefer_manual'
			| 'prefer_smart_disputes'
			| 'smart_disputes';
		metadata?: Record<string, string> | '';
		submit?: boolean;
	};
	'entitlements.activeEntitlements.get': {
		expand?: Array<string>;
		id: string;
	};
	'entitlements.activeEntitlements.list': {
		customer: string;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
	};
	'entitlements.features.create': {
		expand?: Array<string>;
		lookup_key: string;
		metadata?: Record<string, string>;
		name: string;
	};
	'entitlements.features.get': {
		expand?: Array<string>;
		id: string;
	};
	'entitlements.features.list': {
		archived?: boolean;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		lookup_key?: string;
		starting_after?: string;
	};
	'entitlements.features.update': {
		id: string;
		active?: boolean;
		expand?: Array<string>;
		metadata?: Record<string, string> | '';
		name?: string;
	};
	'ephemeralKeys.create': {
		customer?: string;
		expand?: Array<string>;
		issuing_card?: string;
		nonce?: string;
		verification_session?: string;
	};
	'ephemeralKeys.delete': {
		key: string;
		expand?: Array<string>;
	};
	'events.get': {
		expand?: Array<string>;
		id: string;
	};
	'events.list': {
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		delivery_success?: boolean;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
		type?: string;
		types?: Array<string>;
	};
	'exchangeRates.get': {
		expand?: Array<string>;
		rate_id: string;
	};
	'exchangeRates.list': {
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
	};
	'fileLinks.create': {
		expand?: Array<string>;
		expires_at?: number;
		file: string;
		metadata?: Record<string, string> | '';
	};
	'fileLinks.get': {
		expand?: Array<string>;
		link: string;
	};
	'fileLinks.list': {
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		ending_before?: string;
		expand?: Array<string>;
		expired?: boolean;
		file?: string;
		limit?: number;
		starting_after?: string;
	};
	'fileLinks.update': {
		link: string;
		expand?: Array<string>;
		expires_at?: 'now' | number | '';
		metadata?: Record<string, string> | '';
	};
	'files.create': {
		expand?: Array<string>;
		file: FileInput;
		file_link_data?: {
			create: boolean;
			expires_at?: number;
			metadata?: Record<string, string> | '';
		};
		purpose:
			| 'account_requirement'
			| 'additional_verification'
			| 'business_icon'
			| 'business_logo'
			| 'customer_signature'
			| 'dispute_evidence'
			| 'identity_document'
			| 'issuing_regulatory_reporting'
			| 'pci_document'
			| 'platform_terms_of_service'
			| 'tax_document_user_upload'
			| 'terminal_android_apk'
			| 'terminal_reader_splashscreen'
			| 'terminal_wifi_certificate'
			| 'terminal_wifi_private_key';
	};
	'files.get': {
		expand?: Array<string>;
		file: string;
	};
	'files.list': {
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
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
			| 'terminal_wifi_private_key';
		starting_after?: string;
	};
	'financialConnections.accounts.disconnect': {
		account: string;
		expand?: Array<string>;
	};
	'financialConnections.accounts.get': {
		account: string;
		expand?: Array<string>;
	};
	'financialConnections.accounts.list': {
		account_holder?: {
			account?: string;
			customer?: string;
			customer_account?: string;
		};
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		session?: string;
		starting_after?: string;
	};
	'financialConnections.accounts.listOwners': {
		account: string;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		ownership: string;
		starting_after?: string;
	};
	'financialConnections.accounts.refresh': {
		account: string;
		expand?: Array<string>;
		features: Array<'balance' | 'ownership' | 'transactions'>;
	};
	'financialConnections.accounts.subscribe': {
		account: string;
		expand?: Array<string>;
		features: Array<'transactions'>;
	};
	'financialConnections.accounts.unsubscribe': {
		account: string;
		expand?: Array<string>;
		features: Array<'transactions'>;
	};
	'financialConnections.sessions.create': {
		account_holder: {
			account?: string;
			customer?: string;
			customer_account?: string;
			type: 'account' | 'customer';
		};
		expand?: Array<string>;
		filters?: {
			account_subcategories?: Array<
				'checking' | 'credit_card' | 'line_of_credit' | 'mortgage' | 'savings'
			>;
			country?: string;
			require_payment_method_support?: 'all' | 'at_least_one' | 'none';
		};
		limits?: {
			accounts: number | '';
		};
		manual_entry?: {
			mode?: 'automatic' | 'disabled';
		};
		permissions: Array<
			'balances' | 'ownership' | 'payment_method' | 'transactions'
		>;
		prefetch?: Array<'balances' | 'ownership' | 'transactions'>;
		return_url?: string;
	};
	'financialConnections.sessions.get': {
		expand?: Array<string>;
		session: string;
	};
	'financialConnections.transactions.get': {
		expand?: Array<string>;
		transaction: string;
	};
	'financialConnections.transactions.list': {
		account: string;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
		transacted_at?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		transaction_refresh?: {
			after: string;
		};
	};
	'forwarding.requests.create': {
		expand?: Array<string>;
		metadata?: Record<string, string>;
		payment_method: string;
		replacements: Array<
			| 'card_cvc'
			| 'card_expiry'
			| 'card_number'
			| 'cardholder_name'
			| 'request_signature'
		>;
		request?: {
			body?: string;
			headers?: Array<{
				name: string;
				value: string;
			}>;
		};
		url: string;
	};
	'forwarding.requests.get': {
		expand?: Array<string>;
		id: string;
	};
	'forwarding.requests.list': {
		created?: {
			gt?: number;
			gte?: number;
			lt?: number;
			lte?: number;
		};
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
	};
	'identity.verificationReports.get': {
		expand?: Array<string>;
		report: string;
	};
	'identity.verificationReports.list': {
		client_reference_id?: string;
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
		type?: 'document' | 'id_number';
		verification_session?: string;
	};
	'identity.verificationSessions.cancel': {
		session: string;
		expand?: Array<string>;
	};
	'identity.verificationSessions.create': {
		client_reference_id?: string;
		expand?: Array<string>;
		metadata?: Record<string, string>;
		options?: {
			document?:
				| {
						allowed_types?: Array<'driving_license' | 'id_card' | 'passport'>;
						require_id_number?: boolean;
						require_live_capture?: boolean;
						require_matching_selfie?: boolean;
				  }
				| '';
		};
		provided_details?: {
			email?: string;
			phone?: string;
		};
		related_customer?: string;
		related_customer_account?: string;
		related_person?: {
			account: string;
			person: string;
		};
		return_url?: string;
		type?: 'document' | 'id_number';
		verification_flow?: string;
	};
	'identity.verificationSessions.get': {
		expand?: Array<string>;
		session: string;
	};
	'identity.verificationSessions.list': {
		client_reference_id?: string;
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		related_customer?: string;
		related_customer_account?: string;
		starting_after?: string;
		status?: 'canceled' | 'processing' | 'requires_input' | 'verified';
	};
	'identity.verificationSessions.redact': {
		session: string;
		expand?: Array<string>;
	};
	'identity.verificationSessions.update': {
		session: string;
		expand?: Array<string>;
		metadata?: Record<string, string>;
		options?: {
			document?:
				| {
						allowed_types?: Array<'driving_license' | 'id_card' | 'passport'>;
						require_id_number?: boolean;
						require_live_capture?: boolean;
						require_matching_selfie?: boolean;
				  }
				| '';
		};
		provided_details?: {
			email?: string;
			phone?: string;
		};
		type?: 'document' | 'id_number';
	};
	'invoicePayments.get': {
		expand?: Array<string>;
		invoice_payment: string;
	};
	'invoicePayments.list': {
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		ending_before?: string;
		expand?: Array<string>;
		invoice?: string;
		limit?: number;
		payment?: {
			payment_intent?: string;
			payment_record?: string;
			type: 'payment_intent' | 'payment_record';
		};
		starting_after?: string;
		status?: 'canceled' | 'open' | 'paid';
	};
	'invoiceRenderingTemplates.archive': {
		template: string;
		expand?: Array<string>;
	};
	'invoiceRenderingTemplates.get': {
		expand?: Array<string>;
		template: string;
		version?: number;
	};
	'invoiceRenderingTemplates.list': {
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
		status?: 'active' | 'archived';
	};
	'invoiceRenderingTemplates.unarchive': {
		template: string;
		expand?: Array<string>;
	};
	'invoiceitems.create': {
		amount?: number;
		currency?: string;
		customer?: string;
		customer_account?: string;
		description?: string;
		discountable?: boolean;
		discounts?:
			| Array<{
					coupon?: string;
					discount?: string;
					promotion_code?: string;
			  }>
			| '';
		expand?: Array<string>;
		invoice?: string;
		metadata?: Record<string, string> | '';
		period?: {
			end: number;
			start: number;
		};
		price_data?: {
			currency: string;
			product: string;
			tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
			unit_amount?: number;
			unit_amount_decimal?: string;
		};
		pricing?: {
			price?: string;
		};
		quantity?: number;
		quantity_decimal?: string;
		subscription?: string;
		tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
		tax_code?: string | '';
		tax_rates?: Array<string>;
		unit_amount_decimal?: string;
	};
	'invoiceitems.delete': {
		invoiceitem: string;
	};
	'invoiceitems.get': {
		expand?: Array<string>;
		invoiceitem: string;
	};
	'invoiceitems.list': {
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		customer?: string;
		customer_account?: string;
		ending_before?: string;
		expand?: Array<string>;
		invoice?: string;
		limit?: number;
		pending?: boolean;
		starting_after?: string;
	};
	'invoiceitems.update': {
		invoiceitem: string;
		amount?: number;
		description?: string;
		discountable?: boolean;
		discounts?:
			| Array<{
					coupon?: string;
					discount?: string;
					promotion_code?: string;
			  }>
			| '';
		expand?: Array<string>;
		invoicing_rules?: '';
		metadata?: Record<string, string> | '';
		period?: {
			end: number;
			start: number;
		};
		price_data?: {
			currency: string;
			product: string;
			tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
			unit_amount?: number;
			unit_amount_decimal?: string;
		};
		pricing?: {
			price?: string;
		};
		quantity?: number;
		quantity_decimal?: string;
		tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
		tax_code?: string | '';
		tax_rates?: Array<string> | '';
		unit_amount_decimal?: string;
	};
	'invoices.addLines': {
		invoice: string;
		expand?: Array<string>;
		invoice_metadata?: Record<string, string> | '';
		lines: Array<{
			amount?: number;
			description?: string;
			discountable?: boolean;
			discounts?:
				| Array<{
						coupon?: string;
						discount?: string;
						promotion_code?: string;
				  }>
				| '';
			invoice_item?: string;
			metadata?: Record<string, string> | '';
			period?: {
				end: number;
				start: number;
			};
			price_data?: {
				currency: string;
				product?: string;
				product_data?: {
					description?: string;
					images?: Array<string>;
					metadata?: Record<string, string>;
					name: string;
					tax_code?: string;
					tax_details?: {
						performance_location?: string;
						tax_code?: string | '';
					};
					unit_label?: string;
				};
				tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
				unit_amount?: number;
				unit_amount_decimal?: string;
			};
			pricing?: {
				price?: string;
			};
			quantity?: number;
			quantity_decimal?: string;
			tax_amounts?:
				| Array<{
						amount: number;
						tax_rate_data: {
							country?: string;
							description?: string;
							display_name: string;
							inclusive: boolean;
							jurisdiction?: string;
							jurisdiction_level?:
								| 'city'
								| 'country'
								| 'county'
								| 'district'
								| 'multiple'
								| 'state';
							percentage: number;
							state?: string;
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
								| 'resort_tax'
								| 'retail_delivery_fee'
								| 'rst'
								| 'sales_tax'
								| 'service_tax'
								| 'tourism_tax'
								| 'utility_users_tax'
								| 'vat';
						};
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
							| 'zero_rated';
						taxable_amount: number;
				  }>
				| '';
			tax_rates?: Array<string> | '';
		}>;
	};
	'invoices.attachPayment': {
		invoice: string;
		expand?: Array<string>;
		payment_intent?: string;
		payment_record?: string;
	};
	'invoices.create': {
		account_tax_ids?: Array<string> | '';
		application_fee_amount?: number;
		auto_advance?: boolean;
		automatic_tax?: {
			enabled: boolean;
			liability?: {
				account?: string;
				type: 'account' | 'self';
			};
		};
		automatically_finalizes_at?: number;
		collection_method?: 'charge_automatically' | 'send_invoice';
		currency?: string;
		custom_fields?:
			| Array<{
					name: string;
					value: string;
			  }>
			| '';
		customer?: string;
		customer_account?: string;
		days_until_due?: number;
		default_payment_method?: string;
		default_source?: string;
		default_tax_rates?: Array<string>;
		description?: string;
		discounts?:
			| Array<{
					coupon?: string;
					discount?: string;
					promotion_code?: string;
			  }>
			| '';
		due_date?: number;
		effective_at?: number;
		expand?: Array<string>;
		footer?: string;
		from_invoice?: {
			action: 'revision';
			invoice: string;
		};
		issuer?: {
			account?: string;
			type: 'account' | 'self';
		};
		metadata?: Record<string, string> | '';
		number?: string;
		on_behalf_of?: string;
		payment_settings?: {
			default_mandate?: string | '';
			payment_method_options?: {
				acss_debit?:
					| {
							mandate_options?: {
								transaction_type?: 'business' | 'personal';
							};
							verification_method?: 'automatic' | 'instant' | 'microdeposits';
					  }
					| '';
				bancontact?:
					| {
							preferred_language?: 'de' | 'en' | 'fr' | 'nl';
					  }
					| '';
				billie?:
					| {
							company_details?:
								| {
										registered_address?:
											| {
													city?: string;
													country?: string;
													line1?: string;
													line2?: string;
													postal_code?: string;
													state?: string;
											  }
											| '';
										registered_name?: string;
										registration_number?: string;
										registration_type?:
											| ''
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
											| 'uk_crn';
										vat?: string;
								  }
								| '';
							reference?: string;
					  }
					| '';
				blik?: Record<string, unknown> | '';
				card?:
					| {
							installments?: {
								enabled?: boolean;
								plan?:
									| {
											count?: number;
											interval?: 'month';
											type: 'bonus' | 'fixed_count' | 'revolving';
									  }
									| '';
							};
							request_three_d_secure?: 'any' | 'automatic' | 'challenge';
					  }
					| '';
				customer_balance?:
					| {
							bank_transfer?: {
								eu_bank_transfer?: {
									country: string;
								};
								type?: string;
							};
							funding_type?: string;
					  }
					| '';
				konbini?: Record<string, unknown> | '';
				payto?:
					| {
							mandate_options?: {
								amount?: number;
								purpose?:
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
									| 'utility';
							};
					  }
					| '';
				pix?:
					| {
							amount_includes_iof?: 'always' | 'never';
							expires_after_seconds?: number;
					  }
					| '';
				sepa_debit?: Record<string, unknown> | '';
				upi?:
					| {
							mandate_options?: {
								amount?: number;
								amount_type?: 'fixed' | 'maximum';
								description?: string;
								end_date?: number;
							};
					  }
					| '';
				us_bank_account?:
					| {
							financial_connections?: {
								filters?: {
									account_subcategories?: Array<'checking' | 'savings'>;
								};
								permissions?: Array<
									'balances' | 'ownership' | 'payment_method' | 'transactions'
								>;
								prefetch?: Array<'balances' | 'ownership' | 'transactions'>;
							};
							verification_method?: 'automatic' | 'instant' | 'microdeposits';
					  }
					| '';
			};
			payment_method_types?:
				| Array<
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
				  >
				| '';
		};
		pending_invoice_items_behavior?: 'exclude' | 'include';
		rendering?: {
			amount_tax_display?: '' | 'exclude_tax' | 'include_inclusive_tax';
			pdf?: {
				page_size?: 'a4' | 'auto' | 'letter';
			};
			template?: string;
			template_version?: number | '';
		};
		shipping_cost?: {
			shipping_rate?: string;
			shipping_rate_data?: {
				delivery_estimate?: {
					maximum?: {
						unit: 'business_day' | 'day' | 'hour' | 'month' | 'week';
						value: number;
					};
					minimum?: {
						unit: 'business_day' | 'day' | 'hour' | 'month' | 'week';
						value: number;
					};
				};
				display_name: string;
				fixed_amount?: {
					amount: number;
					currency: string;
					currency_options?: Record<
						string,
						{
							amount: number;
							tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
						}
					>;
				};
				metadata?: Record<string, string>;
				tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
				tax_code?: string;
				type?: 'fixed_amount';
			};
		};
		shipping_details?: {
			address: {
				city?: string;
				country?: string;
				line1?: string;
				line2?: string;
				postal_code?: string;
				state?: string;
			};
			name: string;
			phone?: string | '';
		};
		statement_descriptor?: string;
		subscription?: string;
		transfer_data?: {
			amount?: number;
			destination: string;
		};
	};
	'invoices.createPreview': {
		automatic_tax?: {
			enabled: boolean;
			liability?: {
				account?: string;
				type: 'account' | 'self';
			};
		};
		currency?: string;
		customer?: string;
		customer_account?: string;
		customer_details?: {
			address?:
				| {
						city?: string;
						country?: string;
						line1?: string;
						line2?: string;
						postal_code?: string;
						state?: string;
				  }
				| '';
			shipping?:
				| {
						address: {
							city?: string;
							country?: string;
							line1?: string;
							line2?: string;
							postal_code?: string;
							state?: string;
						};
						name: string;
						phone?: string;
				  }
				| '';
			tax?: {
				ip_address?: string | '';
			};
			tax_exempt?: '' | 'exempt' | 'none' | 'reverse';
			tax_ids?: Array<{
				type:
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
					| 'us_ein'
					| 'uy_ruc'
					| 'uz_tin'
					| 'uz_vat'
					| 've_rif'
					| 'vn_tin'
					| 'za_vat'
					| 'zm_tin'
					| 'zw_tin';
				value: string;
			}>;
		};
		discounts?:
			| Array<{
					coupon?: string;
					discount?: string;
					promotion_code?: string;
			  }>
			| '';
		expand?: Array<string>;
		invoice_items?: Array<{
			amount?: number;
			currency?: string;
			description?: string;
			discountable?: boolean;
			discounts?:
				| Array<{
						coupon?: string;
						discount?: string;
						promotion_code?: string;
				  }>
				| '';
			invoiceitem?: string;
			metadata?: Record<string, string> | '';
			period?: {
				end: number;
				start: number;
			};
			price?: string;
			price_data?: {
				currency: string;
				product: string;
				tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
				unit_amount?: number;
				unit_amount_decimal?: string;
			};
			quantity?: number;
			quantity_decimal?: string;
			tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
			tax_code?: string | '';
			tax_rates?: Array<string> | '';
			unit_amount?: number;
			unit_amount_decimal?: string;
		}>;
		issuer?: {
			account?: string;
			type: 'account' | 'self';
		};
		on_behalf_of?: string | '';
		preview_mode?: 'next' | 'recurring';
		schedule?: string;
		schedule_details?: {
			billing_mode?: {
				flexible?: {
					proration_discounts?: 'included' | 'itemized';
				};
				type: 'classic' | 'flexible';
			};
			end_behavior?: 'cancel' | 'release';
			pause_schedules?:
				| Array<{
						key?: string;
						pause?: {
							pause_at?: {
								timestamp?: number;
								type: 'now' | 'timestamp';
							};
							settings?: {
								bill_for?: {
									outstanding_usage_through?: {
										type?: 'none' | 'pause_at';
									};
									unused_time_from?: {
										type?: 'item_current_period_start' | 'none' | 'pause_at';
									};
								};
								invoicing_behavior?: 'invoice' | 'pending_invoice_item';
								type?: 'subscription';
							};
						};
						resume?:
							| {
									resume_at?: {
										duration?: {
											interval: 'day' | 'month' | 'week' | 'year';
											interval_count?: number;
										};
										timestamp?: number;
										type: 'duration' | 'now' | 'timestamp';
									};
									settings?: {
										billing_cycle_anchor?: 'resume_at' | 'unchanged';
										payment_behavior?:
											| 'resume_on_payment_attempt'
											| 'resume_on_payment_success';
										proration_behavior?:
											| 'always_invoice'
											| 'create_prorations'
											| 'none';
									};
							  }
							| '';
				  }>
				| '';
			phases?: Array<{
				add_invoice_items?: Array<{
					discountable?: boolean;
					discounts?: Array<{
						coupon?: string;
						discount?: string;
						promotion_code?: string;
					}>;
					metadata?: Record<string, string>;
					period?: {
						end: {
							timestamp?: number;
							type: 'min_item_period_end' | 'phase_end' | 'timestamp';
						};
						start: {
							timestamp?: number;
							type: 'max_item_period_start' | 'phase_start' | 'timestamp';
						};
					};
					price?: string;
					price_data?: {
						currency: string;
						product: string;
						tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
						unit_amount?: number;
						unit_amount_decimal?: string;
					};
					quantity?: number;
					tax_rates?: Array<string> | '';
				}>;
				application_fee_percent?: number;
				automatic_tax?: {
					enabled: boolean;
					liability?: {
						account?: string;
						type: 'account' | 'self';
					};
				};
				billing_cycle_anchor?: 'automatic' | 'phase_start';
				billing_thresholds?:
					| {
							amount_gte?: number;
							reset_billing_cycle_anchor?: boolean;
					  }
					| '';
				collection_method?: 'charge_automatically' | 'send_invoice';
				currency?: string;
				default_payment_method?: string;
				default_tax_rates?: Array<string> | '';
				description?: string | '';
				discounts?:
					| Array<{
							coupon?: string;
							discount?: string;
							promotion_code?: string;
					  }>
					| '';
				duration?: {
					interval: 'day' | 'month' | 'week' | 'year';
					interval_count?: number;
				};
				end_date?: number | 'now';
				invoice_settings?: {
					account_tax_ids?: Array<string> | '';
					days_until_due?: number;
					issuer?: {
						account?: string;
						type: 'account' | 'self';
					};
				};
				items: Array<{
					billing_thresholds?:
						| {
								usage_gte: number;
						  }
						| '';
					discounts?:
						| Array<{
								coupon?: string;
								discount?: string;
								promotion_code?: string;
						  }>
						| '';
					metadata?: Record<string, string>;
					plan?: string;
					price?: string;
					price_data?: {
						currency: string;
						product: string;
						recurring: {
							interval: 'day' | 'month' | 'week' | 'year';
							interval_count?: number;
						};
						tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
						unit_amount?: number;
						unit_amount_decimal?: string;
					};
					quantity?: number;
					tax_rates?: Array<string> | '';
				}>;
				metadata?: Record<string, string>;
				on_behalf_of?: string;
				proration_behavior?: 'always_invoice' | 'create_prorations' | 'none';
				start_date?: number | 'now';
				transfer_data?: {
					amount_percent?: number;
					destination: string;
				};
				trial?: boolean;
				trial_end?: number | 'now';
			}>;
			proration_behavior?: 'always_invoice' | 'create_prorations' | 'none';
		};
		subscription?: string;
		subscription_details?: {
			billing_cycle_anchor?: {
				timestamp?: number;
				type: 'now' | 'timestamp' | 'unchanged';
			};
			billing_mode?: {
				flexible?: {
					proration_discounts?: 'included' | 'itemized';
				};
				type: 'classic' | 'flexible';
			};
			billing_schedules?:
				| Array<{
						applies_to?: Array<{
							price?: string;
							type: 'price';
						}>;
						bill_until?: {
							duration?: {
								interval: 'day' | 'month' | 'week' | 'year';
								interval_count?: number;
							};
							timestamp?: number;
							type: 'duration' | 'timestamp';
						};
						key?: string;
				  }>
				| '';
			cancel_at?:
				| number
				| ''
				| ('max_billed_until' | 'max_period_end' | 'min_period_end');
			cancel_at_period_end?: boolean;
			cancel_now?: boolean;
			default_tax_rates?: Array<string> | '';
			items?: Array<{
				billing_thresholds?:
					| {
							usage_gte: number;
					  }
					| '';
				clear_usage?: boolean;
				current_trial?: {
					trial_offer: string;
				};
				deleted?: boolean;
				discounts?:
					| Array<{
							coupon?: string;
							discount?: string;
							promotion_code?: string;
					  }>
					| '';
				id?: string;
				metadata?: Record<string, string> | '';
				plan?: string;
				price?: string;
				price_data?: {
					currency: string;
					product: string;
					recurring: {
						interval: 'day' | 'month' | 'week' | 'year';
						interval_count?: number;
					};
					tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
					unit_amount?: number;
					unit_amount_decimal?: string;
				};
				quantity?: number;
				tax_rates?: Array<string> | '';
			}>;
			metadata?: Record<string, string> | '';
			pause?: {
				bill_for?: {
					outstanding_usage_through?: {
						type: 'none' | 'now';
					};
					unused_time_from?: {
						type: 'item_current_period_start' | 'none' | 'now';
					};
				};
				invoicing_behavior?: 'invoice' | 'pending_invoice_item';
				type?: 'subscription';
			};
			proration_behavior?: 'always_invoice' | 'create_prorations' | 'none';
			proration_date?: number;
			resume_at?: 'now';
			start_date?: number;
			trial_end?: 'now' | number;
		};
	};
	'invoices.delete': {
		invoice: string;
	};
	'invoices.finalizeInvoice': {
		invoice: string;
		auto_advance?: boolean;
		expand?: Array<string>;
	};
	'invoices.get': {
		expand?: Array<string>;
		invoice: string;
	};
	'invoices.list': {
		collection_method?: 'charge_automatically' | 'send_invoice';
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		customer?: string;
		customer_account?: string;
		due_date?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
		status?: 'draft' | 'open' | 'paid' | 'uncollectible' | 'void';
		subscription?: string;
	};
	'invoices.listLines': {
		ending_before?: string;
		expand?: Array<string>;
		invoice: string;
		limit?: number;
		starting_after?: string;
	};
	'invoices.markUncollectible': {
		invoice: string;
		expand?: Array<string>;
	};
	'invoices.pay': {
		invoice: string;
		expand?: Array<string>;
		forgive?: boolean;
		mandate?: string | '';
		off_session?: boolean;
		paid_out_of_band?: boolean;
		payment_method?: string;
		source?: string;
	};
	'invoices.removeLines': {
		invoice: string;
		expand?: Array<string>;
		invoice_metadata?: Record<string, string> | '';
		lines: Array<{
			behavior: 'delete' | 'unassign';
			id: string;
		}>;
	};
	'invoices.search': {
		expand?: Array<string>;
		limit?: number;
		page?: string;
		query: string;
	};
	'invoices.sendInvoice': {
		invoice: string;
		expand?: Array<string>;
	};
	'invoices.update': {
		invoice: string;
		account_tax_ids?: Array<string> | '';
		application_fee_amount?: number;
		auto_advance?: boolean;
		automatic_tax?: {
			enabled: boolean;
			liability?: {
				account?: string;
				type: 'account' | 'self';
			};
		};
		automatically_finalizes_at?: number;
		collection_method?: 'charge_automatically' | 'send_invoice';
		custom_fields?:
			| Array<{
					name: string;
					value: string;
			  }>
			| '';
		days_until_due?: number;
		default_payment_method?: string;
		default_source?: string | '';
		default_tax_rates?: Array<string> | '';
		description?: string;
		discounts?:
			| Array<{
					coupon?: string;
					discount?: string;
					promotion_code?: string;
			  }>
			| '';
		due_date?: number;
		effective_at?: number | '';
		expand?: Array<string>;
		footer?: string;
		issuer?: {
			account?: string;
			type: 'account' | 'self';
		};
		metadata?: Record<string, string> | '';
		number?: string | '';
		on_behalf_of?: string | '';
		payment_settings?: {
			default_mandate?: string | '';
			payment_method_options?: {
				acss_debit?:
					| {
							mandate_options?: {
								transaction_type?: 'business' | 'personal';
							};
							verification_method?: 'automatic' | 'instant' | 'microdeposits';
					  }
					| '';
				bancontact?:
					| {
							preferred_language?: 'de' | 'en' | 'fr' | 'nl';
					  }
					| '';
				billie?:
					| {
							company_details?:
								| {
										registered_address?:
											| {
													city?: string;
													country?: string;
													line1?: string;
													line2?: string;
													postal_code?: string;
													state?: string;
											  }
											| '';
										registered_name?: string;
										registration_number?: string;
										registration_type?:
											| ''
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
											| 'uk_crn';
										vat?: string;
								  }
								| '';
							reference?: string;
					  }
					| '';
				blik?: Record<string, unknown> | '';
				card?:
					| {
							installments?: {
								enabled?: boolean;
								plan?:
									| {
											count?: number;
											interval?: 'month';
											type: 'bonus' | 'fixed_count' | 'revolving';
									  }
									| '';
							};
							request_three_d_secure?: 'any' | 'automatic' | 'challenge';
					  }
					| '';
				customer_balance?:
					| {
							bank_transfer?: {
								eu_bank_transfer?: {
									country: string;
								};
								type?: string;
							};
							funding_type?: string;
					  }
					| '';
				konbini?: Record<string, unknown> | '';
				payto?:
					| {
							mandate_options?: {
								amount?: number;
								purpose?:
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
									| 'utility';
							};
					  }
					| '';
				pix?:
					| {
							amount_includes_iof?: 'always' | 'never';
							expires_after_seconds?: number;
					  }
					| '';
				sepa_debit?: Record<string, unknown> | '';
				upi?:
					| {
							mandate_options?: {
								amount?: number;
								amount_type?: 'fixed' | 'maximum';
								description?: string;
								end_date?: number;
							};
					  }
					| '';
				us_bank_account?:
					| {
							financial_connections?: {
								filters?: {
									account_subcategories?: Array<'checking' | 'savings'>;
								};
								permissions?: Array<
									'balances' | 'ownership' | 'payment_method' | 'transactions'
								>;
								prefetch?: Array<'balances' | 'ownership' | 'transactions'>;
							};
							verification_method?: 'automatic' | 'instant' | 'microdeposits';
					  }
					| '';
			};
			payment_method_types?:
				| Array<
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
				  >
				| '';
		};
		rendering?: {
			amount_tax_display?: '' | 'exclude_tax' | 'include_inclusive_tax';
			pdf?: {
				page_size?: 'a4' | 'auto' | 'letter';
			};
			template?: string;
			template_version?: number | '';
		};
		shipping_cost?:
			| {
					shipping_rate?: string;
					shipping_rate_data?: {
						delivery_estimate?: {
							maximum?: {
								unit: 'business_day' | 'day' | 'hour' | 'month' | 'week';
								value: number;
							};
							minimum?: {
								unit: 'business_day' | 'day' | 'hour' | 'month' | 'week';
								value: number;
							};
						};
						display_name: string;
						fixed_amount?: {
							amount: number;
							currency: string;
							currency_options?: Record<
								string,
								{
									amount: number;
									tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
								}
							>;
						};
						metadata?: Record<string, string>;
						tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
						tax_code?: string;
						type?: 'fixed_amount';
					};
			  }
			| '';
		shipping_details?:
			| {
					address: {
						city?: string;
						country?: string;
						line1?: string;
						line2?: string;
						postal_code?: string;
						state?: string;
					};
					name: string;
					phone?: string | '';
			  }
			| '';
		statement_descriptor?: string;
		transfer_data?:
			| {
					amount?: number;
					destination: string;
			  }
			| '';
	};
	'invoices.updateLine': {
		invoice: string;
		line_item_id: string;
		amount?: number;
		description?: string;
		discountable?: boolean;
		discounts?:
			| Array<{
					coupon?: string;
					discount?: string;
					promotion_code?: string;
			  }>
			| '';
		expand?: Array<string>;
		metadata?: Record<string, string> | '';
		period?: {
			end: number;
			start: number;
		};
		price_data?: {
			currency: string;
			product?: string;
			product_data?: {
				description?: string;
				images?: Array<string>;
				metadata?: Record<string, string>;
				name: string;
				tax_code?: string;
				tax_details?: {
					performance_location?: string;
					tax_code?: string | '';
				};
				unit_label?: string;
			};
			tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
			unit_amount?: number;
			unit_amount_decimal?: string;
		};
		pricing?: {
			price?: string;
		};
		quantity?: number;
		quantity_decimal?: string;
		tax_amounts?:
			| Array<{
					amount: number;
					tax_rate_data: {
						country?: string;
						description?: string;
						display_name: string;
						inclusive: boolean;
						jurisdiction?: string;
						jurisdiction_level?:
							| 'city'
							| 'country'
							| 'county'
							| 'district'
							| 'multiple'
							| 'state';
						percentage: number;
						state?: string;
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
							| 'resort_tax'
							| 'retail_delivery_fee'
							| 'rst'
							| 'sales_tax'
							| 'service_tax'
							| 'tourism_tax'
							| 'utility_users_tax'
							| 'vat';
					};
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
						| 'zero_rated';
					taxable_amount: number;
			  }>
			| '';
		tax_rates?: Array<string> | '';
	};
	'invoices.updateLines': {
		invoice: string;
		expand?: Array<string>;
		invoice_metadata?: Record<string, string> | '';
		lines: Array<{
			amount?: number;
			description?: string;
			discountable?: boolean;
			discounts?:
				| Array<{
						coupon?: string;
						discount?: string;
						promotion_code?: string;
				  }>
				| '';
			id: string;
			metadata?: Record<string, string> | '';
			period?: {
				end: number;
				start: number;
			};
			price_data?: {
				currency: string;
				product?: string;
				product_data?: {
					description?: string;
					images?: Array<string>;
					metadata?: Record<string, string>;
					name: string;
					tax_code?: string;
					tax_details?: {
						performance_location?: string;
						tax_code?: string | '';
					};
					unit_label?: string;
				};
				tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
				unit_amount?: number;
				unit_amount_decimal?: string;
			};
			pricing?: {
				price?: string;
			};
			quantity?: number;
			quantity_decimal?: string;
			tax_amounts?:
				| Array<{
						amount: number;
						tax_rate_data: {
							country?: string;
							description?: string;
							display_name: string;
							inclusive: boolean;
							jurisdiction?: string;
							jurisdiction_level?:
								| 'city'
								| 'country'
								| 'county'
								| 'district'
								| 'multiple'
								| 'state';
							percentage: number;
							state?: string;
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
								| 'resort_tax'
								| 'retail_delivery_fee'
								| 'rst'
								| 'sales_tax'
								| 'service_tax'
								| 'tourism_tax'
								| 'utility_users_tax'
								| 'vat';
						};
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
							| 'zero_rated';
						taxable_amount: number;
				  }>
				| '';
			tax_rates?: Array<string> | '';
		}>;
	};
	'invoices.voidInvoice': {
		invoice: string;
		expand?: Array<string>;
	};
	'issuing.authorizations.get': {
		authorization: string;
		expand?: Array<string>;
	};
	'issuing.authorizations.list': {
		card?: string;
		cardholder?: string;
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
		status?: 'closed' | 'expired' | 'pending' | 'reversed';
	};
	'issuing.authorizations.update': {
		authorization: string;
		expand?: Array<string>;
		metadata?: Record<string, string> | '';
	};
	'issuing.cardholders.create': {
		billing: {
			address: {
				city: string;
				country: string;
				line1: string;
				line2?: string;
				postal_code: string;
				state?: string;
			};
		};
		company?: {
			tax_id?: string;
		};
		email?: string;
		expand?: Array<string>;
		individual?: {
			card_issuing?: {
				user_terms_acceptance?: {
					date?: number;
					ip?: string;
					user_agent?: string | '';
				};
			};
			dob?: {
				day: number;
				month: number;
				year: number;
			};
			first_name?: string;
			last_name?: string;
			verification?: {
				document?: {
					back?: string;
					front?: string;
				};
			};
		};
		metadata?: Record<string, string>;
		name: string;
		phone_number?: string;
		preferred_locales?: Array<'de' | 'en' | 'es' | 'fr' | 'it'>;
		spending_controls?: {
			allowed_card_presences?: Array<'not_present' | 'present'>;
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
			>;
			allowed_merchant_countries?: Array<string>;
			blocked_card_presences?: Array<'not_present' | 'present'>;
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
			>;
			blocked_merchant_countries?: Array<string>;
			spending_limits?: Array<{
				amount: number;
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
				>;
				interval:
					| 'all_time'
					| 'daily'
					| 'monthly'
					| 'per_authorization'
					| 'weekly'
					| 'yearly';
			}>;
			spending_limits_currency?: string;
		};
		status?: 'active' | 'inactive';
		type?: 'company' | 'individual';
	};
	'issuing.cardholders.get': {
		cardholder: string;
		expand?: Array<string>;
	};
	'issuing.cardholders.list': {
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		email?: string;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		phone_number?: string;
		starting_after?: string;
		status?: 'active' | 'blocked' | 'inactive';
		type?: 'company' | 'individual';
	};
	'issuing.cardholders.update': {
		cardholder: string;
		billing?: {
			address: {
				city: string;
				country: string;
				line1: string;
				line2?: string;
				postal_code: string;
				state?: string;
			};
		};
		company?: {
			tax_id?: string;
		};
		email?: string;
		expand?: Array<string>;
		individual?: {
			card_issuing?: {
				user_terms_acceptance?: {
					date?: number;
					ip?: string;
					user_agent?: string | '';
				};
			};
			dob?: {
				day: number;
				month: number;
				year: number;
			};
			first_name?: string;
			last_name?: string;
			verification?: {
				document?: {
					back?: string;
					front?: string;
				};
			};
		};
		metadata?: Record<string, string>;
		phone_number?: string;
		preferred_locales?: Array<'de' | 'en' | 'es' | 'fr' | 'it'>;
		spending_controls?: {
			allowed_card_presences?: Array<'not_present' | 'present'>;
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
			>;
			allowed_merchant_countries?: Array<string>;
			blocked_card_presences?: Array<'not_present' | 'present'>;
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
			>;
			blocked_merchant_countries?: Array<string>;
			spending_limits?: Array<{
				amount: number;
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
				>;
				interval:
					| 'all_time'
					| 'daily'
					| 'monthly'
					| 'per_authorization'
					| 'weekly'
					| 'yearly';
			}>;
			spending_limits_currency?: string;
		};
		status?: 'active' | 'inactive';
	};
	'issuing.cards.create': {
		cardholder?: string;
		currency: string;
		exp_month?: number;
		exp_year?: number;
		expand?: Array<string>;
		financial_account?: string;
		lifecycle_controls?: {
			cancel_after: {
				payment_count: number;
			};
		};
		metadata?: Record<string, string>;
		personalization_design?: string;
		pin?: {
			encrypted_number?: string;
		};
		replacement_for?: string;
		replacement_reason?: 'damaged' | 'expired' | 'lost' | 'stolen';
		second_line?: string | '';
		shipping?: {
			address: {
				city: string;
				country: string;
				line1: string;
				line2?: string;
				postal_code: string;
				state?: string;
			};
			address_validation?: {
				mode:
					| 'disabled'
					| 'normalization_only'
					| 'validation_and_normalization';
			};
			business_name?: string;
			customs?: {
				eori_number?: string;
			};
			name: string;
			phone_number?: string;
			require_signature?: boolean;
			service?: 'express' | 'priority' | 'standard';
			type?: 'bulk' | 'individual';
		};
		spending_controls?: {
			allowed_card_presences?: Array<'not_present' | 'present'>;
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
			>;
			allowed_merchant_countries?: Array<string>;
			blocked_card_presences?: Array<'not_present' | 'present'>;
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
			>;
			blocked_merchant_countries?: Array<string>;
			spending_limits?: Array<{
				amount: number;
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
				>;
				interval:
					| 'all_time'
					| 'daily'
					| 'monthly'
					| 'per_authorization'
					| 'weekly'
					| 'yearly';
			}>;
		};
		status?: 'active' | 'inactive';
		type: 'physical' | 'virtual';
	};
	'issuing.cards.get': {
		card: string;
		expand?: Array<string>;
	};
	'issuing.cards.list': {
		cardholder?: string;
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		ending_before?: string;
		exp_month?: number;
		exp_year?: number;
		expand?: Array<string>;
		last4?: string;
		limit?: number;
		personalization_design?: string;
		starting_after?: string;
		status?: 'active' | 'canceled' | 'inactive';
		type?: 'physical' | 'virtual';
	};
	'issuing.cards.update': {
		card: string;
		cancellation_reason?: 'lost' | 'stolen';
		expand?: Array<string>;
		financial_account?: string;
		metadata?: Record<string, string> | '';
		personalization_design?: string;
		pin?: {
			encrypted_number?: string;
		};
		shipping?: {
			address: {
				city: string;
				country: string;
				line1: string;
				line2?: string;
				postal_code: string;
				state?: string;
			};
			address_validation?: {
				mode:
					| 'disabled'
					| 'normalization_only'
					| 'validation_and_normalization';
			};
			business_name?: string;
			customs?: {
				eori_number?: string;
			};
			name: string;
			phone_number?: string;
			require_signature?: boolean;
			service?: 'express' | 'priority' | 'standard';
			type?: 'bulk' | 'individual';
		};
		spending_controls?: {
			allowed_card_presences?: Array<'not_present' | 'present'>;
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
			>;
			allowed_merchant_countries?: Array<string>;
			blocked_card_presences?: Array<'not_present' | 'present'>;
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
			>;
			blocked_merchant_countries?: Array<string>;
			spending_limits?: Array<{
				amount: number;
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
				>;
				interval:
					| 'all_time'
					| 'daily'
					| 'monthly'
					| 'per_authorization'
					| 'weekly'
					| 'yearly';
			}>;
		};
		status?: 'active' | 'canceled' | 'inactive';
	};
	'issuing.disputes.create': {
		amount?: number;
		evidence?: {
			canceled?:
				| {
						additional_documentation?: string | '';
						canceled_at?: number | '';
						cancellation_policy_provided?: boolean | '';
						cancellation_reason?: string | '';
						expected_at?: number | '';
						explanation?: string | '';
						product_description?: string | '';
						product_type?: '' | 'merchandise' | 'service';
						return_status?: '' | 'merchant_rejected' | 'successful';
						returned_at?: number | '';
				  }
				| '';
			duplicate?:
				| {
						additional_documentation?: string | '';
						card_statement?: string | '';
						cash_receipt?: string | '';
						check_image?: string | '';
						explanation?: string | '';
						original_transaction?: string;
				  }
				| '';
			fraudulent?:
				| {
						additional_documentation?: string | '';
						explanation?: string | '';
				  }
				| '';
			merchandise_not_as_described?:
				| {
						additional_documentation?: string | '';
						explanation?: string | '';
						received_at?: number | '';
						return_description?: string | '';
						return_status?: '' | 'merchant_rejected' | 'successful';
						returned_at?: number | '';
				  }
				| '';
			no_valid_authorization?:
				| {
						additional_documentation?: string | '';
						explanation?: string | '';
				  }
				| '';
			not_received?:
				| {
						additional_documentation?: string | '';
						expected_at?: number | '';
						explanation?: string | '';
						product_description?: string | '';
						product_type?: '' | 'merchandise' | 'service';
				  }
				| '';
			other?:
				| {
						additional_documentation?: string | '';
						explanation?: string | '';
						product_description?: string | '';
						product_type?: '' | 'merchandise' | 'service';
				  }
				| '';
			reason?:
				| 'canceled'
				| 'duplicate'
				| 'fraudulent'
				| 'merchandise_not_as_described'
				| 'no_valid_authorization'
				| 'not_received'
				| 'other'
				| 'service_not_as_described';
			service_not_as_described?:
				| {
						additional_documentation?: string | '';
						canceled_at?: number | '';
						cancellation_reason?: string | '';
						explanation?: string | '';
						received_at?: number | '';
				  }
				| '';
		};
		expand?: Array<string>;
		metadata?: Record<string, string>;
		transaction?: string;
		treasury?: {
			received_debit: string;
		};
	};
	'issuing.disputes.get': {
		dispute: string;
		expand?: Array<string>;
	};
	'issuing.disputes.list': {
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
		status?: 'expired' | 'lost' | 'submitted' | 'unsubmitted' | 'won';
		transaction?: string;
	};
	'issuing.disputes.submit': {
		dispute: string;
		expand?: Array<string>;
		metadata?: Record<string, string> | '';
	};
	'issuing.disputes.update': {
		dispute: string;
		amount?: number;
		evidence?: {
			canceled?:
				| {
						additional_documentation?: string | '';
						canceled_at?: number | '';
						cancellation_policy_provided?: boolean | '';
						cancellation_reason?: string | '';
						expected_at?: number | '';
						explanation?: string | '';
						product_description?: string | '';
						product_type?: '' | 'merchandise' | 'service';
						return_status?: '' | 'merchant_rejected' | 'successful';
						returned_at?: number | '';
				  }
				| '';
			duplicate?:
				| {
						additional_documentation?: string | '';
						card_statement?: string | '';
						cash_receipt?: string | '';
						check_image?: string | '';
						explanation?: string | '';
						original_transaction?: string;
				  }
				| '';
			fraudulent?:
				| {
						additional_documentation?: string | '';
						explanation?: string | '';
				  }
				| '';
			merchandise_not_as_described?:
				| {
						additional_documentation?: string | '';
						explanation?: string | '';
						received_at?: number | '';
						return_description?: string | '';
						return_status?: '' | 'merchant_rejected' | 'successful';
						returned_at?: number | '';
				  }
				| '';
			no_valid_authorization?:
				| {
						additional_documentation?: string | '';
						explanation?: string | '';
				  }
				| '';
			not_received?:
				| {
						additional_documentation?: string | '';
						expected_at?: number | '';
						explanation?: string | '';
						product_description?: string | '';
						product_type?: '' | 'merchandise' | 'service';
				  }
				| '';
			other?:
				| {
						additional_documentation?: string | '';
						explanation?: string | '';
						product_description?: string | '';
						product_type?: '' | 'merchandise' | 'service';
				  }
				| '';
			reason?:
				| 'canceled'
				| 'duplicate'
				| 'fraudulent'
				| 'merchandise_not_as_described'
				| 'no_valid_authorization'
				| 'not_received'
				| 'other'
				| 'service_not_as_described';
			service_not_as_described?:
				| {
						additional_documentation?: string | '';
						canceled_at?: number | '';
						cancellation_reason?: string | '';
						explanation?: string | '';
						received_at?: number | '';
				  }
				| '';
		};
		expand?: Array<string>;
		metadata?: Record<string, string> | '';
	};
	'issuing.personalizationDesigns.create': {
		card_logo?: string;
		carrier_text?: {
			footer_body?: string | '';
			footer_title?: string | '';
			header_body?: string | '';
			header_title?: string | '';
		};
		expand?: Array<string>;
		lookup_key?: string;
		metadata?: Record<string, string>;
		name?: string;
		physical_bundle: string;
		preferences?: {
			is_default: boolean;
		};
		transfer_lookup_key?: boolean;
	};
	'issuing.personalizationDesigns.get': {
		expand?: Array<string>;
		personalization_design: string;
	};
	'issuing.personalizationDesigns.list': {
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		lookup_keys?: Array<string>;
		preferences?: {
			is_default?: boolean;
			is_platform_default?: boolean;
		};
		starting_after?: string;
		status?: 'active' | 'inactive' | 'rejected' | 'review';
	};
	'issuing.personalizationDesigns.update': {
		personalization_design: string;
		card_logo?: string | '';
		carrier_text?:
			| {
					footer_body?: string | '';
					footer_title?: string | '';
					header_body?: string | '';
					header_title?: string | '';
			  }
			| '';
		expand?: Array<string>;
		lookup_key?: string | '';
		metadata?: Record<string, string>;
		name?: string | '';
		physical_bundle?: string;
		preferences?: {
			is_default: boolean;
		};
		transfer_lookup_key?: boolean;
	};
	'issuing.physicalBundles.get': {
		expand?: Array<string>;
		physical_bundle: string;
	};
	'issuing.physicalBundles.list': {
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
		status?: 'active' | 'inactive' | 'review';
		type?: 'custom' | 'standard';
	};
	'issuing.tokens.get': {
		expand?: Array<string>;
		token: string;
	};
	'issuing.tokens.list': {
		card: string;
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
		status?: 'active' | 'deleted' | 'requested' | 'suspended';
	};
	'issuing.tokens.update': {
		token: string;
		expand?: Array<string>;
		status: 'active' | 'deleted' | 'suspended';
	};
	'issuing.transactions.get': {
		expand?: Array<string>;
		transaction: string;
	};
	'issuing.transactions.list': {
		card?: string;
		cardholder?: string;
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
		type?: 'capture' | 'refund';
	};
	'issuing.transactions.update': {
		transaction: string;
		expand?: Array<string>;
		metadata?: Record<string, string> | '';
	};
	'mandates.get': {
		expand?: Array<string>;
		mandate: string;
	};
	'paymentAttemptRecords.get': {
		expand?: Array<string>;
		id: string;
	};
	'paymentAttemptRecords.list': {
		expand?: Array<string>;
		limit?: number;
		payment_record: string;
		starting_after?: string;
	};
	'paymentIntents.applyCustomerBalance': {
		intent: string;
		amount?: number;
		currency?: string;
		expand?: Array<string>;
	};
	'paymentIntents.cancel': {
		intent: string;
		cancellation_reason?:
			| 'abandoned'
			| 'duplicate'
			| 'fraudulent'
			| 'requested_by_customer';
		expand?: Array<string>;
	};
	'paymentIntents.capture': {
		intent: string;
		amount_details?: {
			discount_amount?: number | '';
			enforce_arithmetic_validation?: boolean;
			line_items?:
				| Array<{
						discount_amount?: number;
						payment_method_options?: {
							card?: {
								commodity_code?: string;
							};
							card_present?: {
								commodity_code?: string;
							};
							klarna?: {
								image_url?: string;
								product_url?: string;
								reference?: string;
								subscription_reference?: string;
							};
							paypal?: {
								category?: 'digital_goods' | 'donation' | 'physical_goods';
								description?: string;
								sold_by?: string;
							};
						};
						product_code?: string;
						product_name: string;
						quantity: number;
						tax?: {
							total_tax_amount: number;
						};
						unit_cost: number;
						unit_of_measure?: string;
				  }>
				| '';
			shipping?:
				| {
						amount?: number | '';
						from_postal_code?: string | '';
						to_postal_code?: string | '';
				  }
				| '';
			tax?:
				| {
						total_tax_amount: number;
				  }
				| '';
		};
		amount_to_capture?: number;
		application_fee_amount?: number;
		expand?: Array<string>;
		final_capture?: boolean;
		hooks?: {
			inputs?: {
				tax?: {
					calculation: string | '';
				};
			};
		};
		metadata?: Record<string, string> | '';
		payment_details?:
			| {
					car_rental_data?:
						| Array<{
								affiliate?: {
									code?: string;
									name?: string;
								};
								booking_number?: string;
								carrier_name?: string;
								customer_service_phone_number?: string;
								days_rented?: number;
								distance?: {
									amount: number;
									unit: 'kilometers' | 'miles';
								};
								drivers?: Array<{
									date_of_birth?: {
										day: number;
										month: number;
										year: number;
									};
									driver_identification_number?: string;
									driver_tax_number?: string;
									name: string;
								}>;
								drop_off: {
									address: {
										city: string;
										country: string;
										line1: string;
										line2?: string;
										postal_code: string;
										state?: string;
									};
									location_name?: string;
									time: number;
								};
								insurances?: Array<{
									amount: number;
									currency?: string;
									insurance_company_name?: string;
									insurance_type:
										| 'liability_supplement'
										| 'loss_damage_waiver'
										| 'other'
										| 'partial_damage_waiver'
										| 'personal_accident'
										| 'personal_effects';
								}>;
								no_show_indicator?: boolean;
								pickup: {
									address: {
										city: string;
										country: string;
										line1: string;
										line2?: string;
										postal_code: string;
										state?: string;
									};
									location_name?: string;
									time: number;
								};
								renter_name?: string;
								total: {
									amount: number;
									currency?: string;
									discounts?: {
										corporate_client_code?: string;
										coupon?: string;
										maximum_free_miles_or_kilometers?: number;
									};
									extra_charges?: Array<{
										amount: number;
										type:
											| 'extra_mileage'
											| 'gas'
											| 'gps'
											| 'late_charge'
											| 'one_way_drop_off'
											| 'other'
											| 'parking'
											| 'phone'
											| 'regular_mileage'
											| 'towing';
									}>;
									rate_per_unit?: number;
									rate_unit?:
										| 'days'
										| 'kilometers'
										| 'miles'
										| 'months'
										| 'weeks';
									tax?: {
										tax_exempt_indicator?: boolean;
										tax_items?: Array<{
											amount?: number;
											rate?: number;
											type?: string;
										}>;
									};
								};
								vehicle?: {
									make?: string;
									model?: string;
									odometer?: number;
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
										| 'unique';
									vehicle_class?:
										| 'business'
										| 'economy'
										| 'first_class'
										| 'premium_economy';
									vehicle_identification_number?: string;
								};
						  }>
						| '';
					customer_reference?: string | '';
					lodging_data?:
						| Array<{
								accommodation?: {
									accommodation_type?:
										| 'apartment'
										| 'cabana'
										| 'house'
										| 'penthouse'
										| 'room'
										| 'standard'
										| 'suite'
										| 'villa';
									bed_type?: string;
									daily_rate_amount?: number;
									nights?: number;
									number_of_rooms?: number;
									rate_type?: string;
									smoking_indicator?: boolean;
								};
								affiliate?: {
									code?: string;
									name?: string;
								};
								booking_number?: string;
								checkin_at: number;
								checkout_at: number;
								customer_service_phone_number?: string;
								fire_safety_act_compliance_indicator?: boolean;
								guests?: Array<{
									name: string;
								}>;
								host?: {
									address?: {
										city: string;
										country: string;
										line1: string;
										line2?: string;
										postal_code: string;
										state?: string;
									};
									country_of_domicile?: string;
									host_reference?: string;
									host_type?: 'hostel' | 'hotel' | 'owner' | 'rental_agency';
									name?: string;
									number_of_reservations?: number;
									property_phone_number?: string;
									registered_at?: number;
								};
								insurances?: Array<{
									amount: number;
									currency?: string;
									insurance_company_name?: string;
									insurance_type:
										| 'bankruptcy'
										| 'cancelation'
										| 'emergency'
										| 'medical';
								}>;
								no_show_indicator?: boolean;
								renter_id_number?: string;
								renter_name?: string;
								total: {
									amount: number;
									cash_advances?: number;
									currency?: string;
									discounts?: {
										corporate_client_code?: string;
										coupon?: string;
									};
									extra_charges?: Array<{
										amount?: number;
										type?:
											| 'gift_shop'
											| 'laundry'
											| 'mini_bar'
											| 'other'
											| 'phone'
											| 'restaurant';
									}>;
									prepaid_amount?: number;
									tax?: {
										tax_exempt_indicator?: boolean;
										tax_items?: Array<{
											amount?: number;
											rate?: number;
											type?: string;
										}>;
									};
								};
						  }>
						| '';
					order_reference?: string | '';
			  }
			| '';
		statement_descriptor?: string;
		statement_descriptor_suffix?: string;
		transfer_data?: {
			amount?: number;
		};
	};
	'paymentIntents.confirm': {
		intent: string;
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
		>;
		amount_details?:
			| {
					discount_amount?: number | '';
					enforce_arithmetic_validation?: boolean;
					line_items?:
						| Array<{
								discount_amount?: number;
								payment_method_options?: {
									card?: {
										commodity_code?: string;
									};
									card_present?: {
										commodity_code?: string;
									};
									klarna?: {
										image_url?: string;
										product_url?: string;
										reference?: string;
										subscription_reference?: string;
									};
									paypal?: {
										category?: 'digital_goods' | 'donation' | 'physical_goods';
										description?: string;
										sold_by?: string;
									};
								};
								product_code?: string;
								product_name: string;
								quantity: number;
								tax?: {
									total_tax_amount: number;
								};
								unit_cost: number;
								unit_of_measure?: string;
						  }>
						| '';
					shipping?:
						| {
								amount?: number | '';
								from_postal_code?: string | '';
								to_postal_code?: string | '';
						  }
						| '';
					tax?:
						| {
								total_tax_amount: number;
						  }
						| '';
			  }
			| '';
		amount_to_confirm?: number;
		capture_method?: 'automatic' | 'automatic_async' | 'manual';
		confirmation_token?: string;
		error_on_requires_action?: boolean;
		excluded_payment_method_types?:
			| Array<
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
			  >
			| '';
		expand?: Array<string>;
		hooks?: {
			inputs?: {
				tax?: {
					calculation: string | '';
				};
			};
		};
		mandate?: string;
		mandate_data?:
			| {
					customer_acceptance: {
						accepted_at?: number;
						offline?: Record<string, unknown>;
						online?: {
							ip_address: string;
							user_agent: string;
						};
						type: 'offline' | 'online';
					};
			  }
			| ''
			| {
					customer_acceptance: {
						online: {
							ip_address?: string;
							user_agent?: string;
						};
						type: 'online';
					};
			  };
		off_session?: boolean | ('one_off' | 'recurring');
		payment_details?:
			| {
					car_rental_data?:
						| Array<{
								affiliate?: {
									code?: string;
									name?: string;
								};
								booking_number?: string;
								carrier_name?: string;
								customer_service_phone_number?: string;
								days_rented?: number;
								distance?: {
									amount: number;
									unit: 'kilometers' | 'miles';
								};
								drivers?: Array<{
									date_of_birth?: {
										day: number;
										month: number;
										year: number;
									};
									driver_identification_number?: string;
									driver_tax_number?: string;
									name: string;
								}>;
								drop_off: {
									address: {
										city: string;
										country: string;
										line1: string;
										line2?: string;
										postal_code: string;
										state?: string;
									};
									location_name?: string;
									time: number;
								};
								insurances?: Array<{
									amount: number;
									currency?: string;
									insurance_company_name?: string;
									insurance_type:
										| 'liability_supplement'
										| 'loss_damage_waiver'
										| 'other'
										| 'partial_damage_waiver'
										| 'personal_accident'
										| 'personal_effects';
								}>;
								no_show_indicator?: boolean;
								pickup: {
									address: {
										city: string;
										country: string;
										line1: string;
										line2?: string;
										postal_code: string;
										state?: string;
									};
									location_name?: string;
									time: number;
								};
								renter_name?: string;
								total: {
									amount: number;
									currency?: string;
									discounts?: {
										corporate_client_code?: string;
										coupon?: string;
										maximum_free_miles_or_kilometers?: number;
									};
									extra_charges?: Array<{
										amount: number;
										type:
											| 'extra_mileage'
											| 'gas'
											| 'gps'
											| 'late_charge'
											| 'one_way_drop_off'
											| 'other'
											| 'parking'
											| 'phone'
											| 'regular_mileage'
											| 'towing';
									}>;
									rate_per_unit?: number;
									rate_unit?:
										| 'days'
										| 'kilometers'
										| 'miles'
										| 'months'
										| 'weeks';
									tax?: {
										tax_exempt_indicator?: boolean;
										tax_items?: Array<{
											amount?: number;
											rate?: number;
											type?: string;
										}>;
									};
								};
								vehicle?: {
									make?: string;
									model?: string;
									odometer?: number;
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
										| 'unique';
									vehicle_class?:
										| 'business'
										| 'economy'
										| 'first_class'
										| 'premium_economy';
									vehicle_identification_number?: string;
								};
						  }>
						| '';
					customer_reference?: string | '';
					lodging_data?:
						| Array<{
								accommodation?: {
									accommodation_type?:
										| 'apartment'
										| 'cabana'
										| 'house'
										| 'penthouse'
										| 'room'
										| 'standard'
										| 'suite'
										| 'villa';
									bed_type?: string;
									daily_rate_amount?: number;
									nights?: number;
									number_of_rooms?: number;
									rate_type?: string;
									smoking_indicator?: boolean;
								};
								affiliate?: {
									code?: string;
									name?: string;
								};
								booking_number?: string;
								checkin_at: number;
								checkout_at: number;
								customer_service_phone_number?: string;
								fire_safety_act_compliance_indicator?: boolean;
								guests?: Array<{
									name: string;
								}>;
								host?: {
									address?: {
										city: string;
										country: string;
										line1: string;
										line2?: string;
										postal_code: string;
										state?: string;
									};
									country_of_domicile?: string;
									host_reference?: string;
									host_type?: 'hostel' | 'hotel' | 'owner' | 'rental_agency';
									name?: string;
									number_of_reservations?: number;
									property_phone_number?: string;
									registered_at?: number;
								};
								insurances?: Array<{
									amount: number;
									currency?: string;
									insurance_company_name?: string;
									insurance_type:
										| 'bankruptcy'
										| 'cancelation'
										| 'emergency'
										| 'medical';
								}>;
								no_show_indicator?: boolean;
								renter_id_number?: string;
								renter_name?: string;
								total: {
									amount: number;
									cash_advances?: number;
									currency?: string;
									discounts?: {
										corporate_client_code?: string;
										coupon?: string;
									};
									extra_charges?: Array<{
										amount?: number;
										type?:
											| 'gift_shop'
											| 'laundry'
											| 'mini_bar'
											| 'other'
											| 'phone'
											| 'restaurant';
									}>;
									prepaid_amount?: number;
									tax?: {
										tax_exempt_indicator?: boolean;
										tax_items?: Array<{
											amount?: number;
											rate?: number;
											type?: string;
										}>;
									};
								};
						  }>
						| '';
					order_reference?: string | '';
			  }
			| '';
		payment_method?: string;
		payment_method_data?: {
			acss_debit?: {
				account_number: string;
				institution_number: string;
				transit_number: string;
			};
			affirm?: Record<string, unknown>;
			afterpay_clearpay?: Record<string, unknown>;
			alipay?: Record<string, unknown>;
			allow_redisplay?: 'always' | 'limited' | 'unspecified';
			alma?: Record<string, unknown>;
			amazon_pay?: Record<string, unknown>;
			au_becs_debit?: {
				account_number: string;
				bsb_number: string;
			};
			bacs_debit?: {
				account_number?: string;
				sort_code?: string;
			};
			bancontact?: Record<string, unknown>;
			billie?: Record<string, unknown>;
			billing_details?: {
				address?:
					| {
							city?: string;
							country?: string;
							line1?: string;
							line2?: string;
							postal_code?: string;
							state?: string;
					  }
					| '';
				email?: string | '';
				name?: string | '';
				phone?: string | '';
				tax_id?: string;
			};
			bizum?: Record<string, unknown>;
			blik?: Record<string, unknown>;
			boleto?: {
				tax_id: string;
			};
			cashapp?: Record<string, unknown>;
			crypto?: Record<string, unknown>;
			customer_balance?: Record<string, unknown>;
			eps?: {
				bank?:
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
					| 'vr_bank_braunau';
			};
			fpx?: {
				account_holder_type?: 'company' | 'individual';
				bank:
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
					| 'uob';
			};
			giropay?: Record<string, unknown>;
			grabpay?: Record<string, unknown>;
			ideal?: {
				bank?:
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
					| 'yoursafe';
			};
			interac_present?: Record<string, unknown>;
			kakao_pay?: Record<string, unknown>;
			klarna?: {
				dob?: {
					day: number;
					month: number;
					year: number;
				};
			};
			konbini?: Record<string, unknown>;
			kr_card?: Record<string, unknown>;
			link?: Record<string, unknown>;
			mb_way?: Record<string, unknown>;
			metadata?: Record<string, string>;
			mobilepay?: Record<string, unknown>;
			multibanco?: Record<string, unknown>;
			naver_pay?: {
				funding?: 'card' | 'points';
			};
			nz_bank_account?: {
				account_holder_name?: string;
				account_number: string;
				bank_code: string;
				branch_code: string;
				reference?: string;
				suffix: string;
			};
			oxxo?: Record<string, unknown>;
			p24?: {
				bank?:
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
					| 'volkswagen_bank';
			};
			pay_by_bank?: Record<string, unknown>;
			payco?: Record<string, unknown>;
			paynow?: Record<string, unknown>;
			paypal?: Record<string, unknown>;
			paypay?: Record<string, unknown>;
			payto?: {
				account_number?: string;
				bsb_number?: string;
				pay_id?: string;
			};
			pix?: Record<string, unknown>;
			promptpay?: Record<string, unknown>;
			radar_options?: {
				session?: string;
			};
			revolut_pay?: Record<string, unknown>;
			samsung_pay?: Record<string, unknown>;
			satispay?: Record<string, unknown>;
			scalapay?: Record<string, unknown>;
			sepa_debit?: {
				iban: string;
			};
			sequra?: Record<string, unknown>;
			sofort?: {
				country: 'AT' | 'BE' | 'DE' | 'ES' | 'IT' | 'NL';
			};
			sunbit?: Record<string, unknown>;
			swish?: Record<string, unknown>;
			twint?: Record<string, unknown>;
			type:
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
				| 'zip';
			upi?: {
				mandate_options?: {
					amount?: number;
					amount_type?: 'fixed' | 'maximum';
					description?: string;
					end_date?: number;
				};
			};
			us_bank_account?: {
				account_holder_type?: 'company' | 'individual';
				account_number?: string;
				account_type?: 'checking' | 'savings';
				financial_connections_account?: string;
				routing_number?: string;
			};
			wechat_pay?: Record<string, unknown>;
			zip?: Record<string, unknown>;
		};
		payment_method_options?: {
			acss_debit?:
				| {
						mandate_options?: {
							custom_mandate_url?: string | '';
							interval_description?: string;
							payment_schedule?: 'combined' | 'interval' | 'sporadic';
							transaction_type?: 'business' | 'personal';
						};
						setup_future_usage?: '' | 'none' | 'off_session' | 'on_session';
						target_date?: string;
						verification_method?: 'automatic' | 'instant' | 'microdeposits';
				  }
				| '';
			affirm?:
				| {
						capture_method?: '' | 'manual';
						preferred_locale?: string;
						setup_future_usage?: 'none';
				  }
				| '';
			afterpay_clearpay?:
				| {
						capture_method?: '' | 'manual';
						reference?: string;
						setup_future_usage?: 'none';
				  }
				| '';
			alipay?:
				| {
						setup_future_usage?: '' | 'none' | 'off_session';
				  }
				| '';
			alma?:
				| {
						capture_method?: '' | 'manual';
				  }
				| '';
			amazon_pay?:
				| {
						capture_method?: '' | 'manual';
						setup_future_usage?: '' | 'none' | 'off_session';
				  }
				| '';
			au_becs_debit?:
				| {
						setup_future_usage?: '' | 'none' | 'off_session' | 'on_session';
						target_date?: string;
				  }
				| '';
			bacs_debit?:
				| {
						mandate_options?: {
							reference_prefix?: string | '';
						};
						setup_future_usage?: '' | 'none' | 'off_session' | 'on_session';
						target_date?: string;
				  }
				| '';
			bancontact?:
				| {
						preferred_language?: 'de' | 'en' | 'fr' | 'nl';
						setup_future_usage?: '' | 'none' | 'off_session';
				  }
				| '';
			billie?:
				| {
						capture_method?: '' | 'manual';
						company_details?:
							| {
									registered_address?:
										| {
												city?: string;
												country?: string;
												line1?: string;
												line2?: string;
												postal_code?: string;
												state?: string;
										  }
										| '';
									registered_name?: string;
									registration_number?: string;
									registration_type?:
										| ''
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
										| 'uk_crn';
									vat?: string;
							  }
							| '';
						reference?: string;
				  }
				| '';
			bizum?: Record<string, unknown> | '';
			blik?:
				| {
						code?: string;
						mandate_options?: {
							expires_at?: number;
						};
						setup_future_usage?: '' | 'none' | 'off_session';
				  }
				| '';
			boleto?:
				| {
						expires_after_days?: number;
						setup_future_usage?: '' | 'none' | 'off_session' | 'on_session';
				  }
				| '';
			card?:
				| {
						capture_method?: '' | 'manual';
						cvc_token?: string;
						installments?: {
							enabled?: boolean;
							plan?:
								| {
										count?: number;
										interval?: 'month';
										type: 'bonus' | 'fixed_count' | 'revolving';
								  }
								| '';
						};
						mandate_options?: {
							amount: number;
							amount_type: 'fixed' | 'maximum';
							description?: string;
							end_date?: number;
							interval: 'day' | 'month' | 'sporadic' | 'week' | 'year';
							interval_count?: number;
							reference: string;
							start_date: number;
							supported_types?: Array<'india'>;
						};
						moto?: boolean;
						network?:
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
							| 'visa';
						request_extended_authorization?: 'if_available' | 'never';
						request_incremental_authorization?: 'if_available' | 'never';
						request_multicapture?: 'if_available' | 'never';
						request_overcapture?: 'if_available' | 'never';
						request_three_d_secure?: 'any' | 'automatic' | 'challenge';
						require_cvc_recollection?: boolean;
						setup_credential_usage?:
							| 'installment'
							| 'recurring'
							| 'unscheduled';
						setup_future_usage?: '' | 'none' | 'off_session' | 'on_session';
						statement_descriptor_suffix_kana?: string | '';
						statement_descriptor_suffix_kanji?: string | '';
						stored_credential_usage?:
							| 'installment'
							| 'recurring'
							| 'unscheduled';
						three_d_secure?: {
							ares_trans_status?: 'A' | 'C' | 'I' | 'N' | 'R' | 'U' | 'Y';
							cryptogram: string;
							electronic_commerce_indicator?: '01' | '02' | '05' | '06' | '07';
							exemption_indicator?: 'low_risk' | 'none';
							network_options?: {
								cartes_bancaires?: {
									cb_avalgo: '0' | '1' | '2' | '3' | '4' | 'A';
									cb_exemption?: string;
									cb_score?: number;
								};
							};
							requestor_challenge_indicator?: string;
							transaction_id: string;
							version: '1.0.2' | '2.1.0' | '2.2.0' | '2.3.0' | '2.3.1';
						};
				  }
				| '';
			card_present?:
				| {
						capture_method?: 'manual' | 'manual_preferred';
						request_extended_authorization?: boolean;
						request_incremental_authorization_support?: boolean;
						routing?: {
							requested_priority?: 'domestic' | 'international';
						};
				  }
				| '';
			cashapp?:
				| {
						capture_method?: '' | 'manual';
						setup_future_usage?: '' | 'none' | 'off_session' | 'on_session';
				  }
				| '';
			crypto?:
				| {
						setup_future_usage?: 'none';
				  }
				| '';
			customer_balance?:
				| {
						bank_transfer?: {
							eu_bank_transfer?: {
								country: string;
							};
							requested_address_types?: Array<
								| 'aba'
								| 'iban'
								| 'sepa'
								| 'sort_code'
								| 'spei'
								| 'swift'
								| 'zengin'
							>;
							type:
								| 'eu_bank_transfer'
								| 'gb_bank_transfer'
								| 'jp_bank_transfer'
								| 'mx_bank_transfer'
								| 'us_bank_transfer';
						};
						funding_type?: 'bank_transfer';
						setup_future_usage?: 'none';
				  }
				| '';
			eps?:
				| {
						setup_future_usage?: 'none';
				  }
				| '';
			fpx?:
				| {
						setup_future_usage?: 'none';
				  }
				| '';
			giropay?:
				| {
						setup_future_usage?: 'none';
				  }
				| '';
			grabpay?:
				| {
						setup_future_usage?: 'none';
				  }
				| '';
			ideal?:
				| {
						setup_future_usage?: '' | 'none' | 'off_session';
				  }
				| '';
			interac_present?: Record<string, unknown> | '';
			kakao_pay?:
				| {
						capture_method?: '' | 'manual';
						setup_future_usage?: '' | 'none' | 'off_session';
				  }
				| '';
			klarna?:
				| {
						capture_method?: '' | 'manual';
						on_demand?: {
							average_amount?: number;
							maximum_amount?: number;
							minimum_amount?: number;
							purchase_interval?: 'day' | 'month' | 'week' | 'year';
							purchase_interval_count?: number;
						};
						preferred_locale?:
							| 'cs-CZ'
							| 'da-DK'
							| 'de-AT'
							| 'de-CH'
							| 'de-DE'
							| 'el-GR'
							| 'en-AT'
							| 'en-AU'
							| 'en-BE'
							| 'en-CA'
							| 'en-CH'
							| 'en-CZ'
							| 'en-DE'
							| 'en-DK'
							| 'en-ES'
							| 'en-FI'
							| 'en-FR'
							| 'en-GB'
							| 'en-GR'
							| 'en-IE'
							| 'en-IT'
							| 'en-NL'
							| 'en-NO'
							| 'en-NZ'
							| 'en-PL'
							| 'en-PT'
							| 'en-RO'
							| 'en-SE'
							| 'en-US'
							| 'es-ES'
							| 'es-US'
							| 'fi-FI'
							| 'fr-BE'
							| 'fr-CA'
							| 'fr-CH'
							| 'fr-FR'
							| 'it-CH'
							| 'it-IT'
							| 'nb-NO'
							| 'nl-BE'
							| 'nl-NL'
							| 'pl-PL'
							| 'pt-PT'
							| 'ro-RO'
							| 'sv-FI'
							| 'sv-SE';
						setup_future_usage?: 'none' | 'off_session' | 'on_session';
						subscriptions?:
							| Array<{
									interval: 'day' | 'month' | 'week' | 'year';
									interval_count?: number;
									name?: string;
									next_billing?: {
										amount: number;
										date: string;
									};
									reference: string;
							  }>
							| '';
				  }
				| '';
			konbini?:
				| {
						confirmation_number?: string | '';
						expires_after_days?: number | '';
						expires_at?: number | '';
						product_description?: string | '';
						setup_future_usage?: 'none';
				  }
				| '';
			kr_card?:
				| {
						capture_method?: '' | 'manual';
						setup_future_usage?: '' | 'none' | 'off_session';
				  }
				| '';
			link?:
				| {
						capture_method?: '' | 'manual';
						persistent_token?: string;
						setup_future_usage?: '' | 'none' | 'off_session';
				  }
				| '';
			mb_way?:
				| {
						setup_future_usage?: 'none';
				  }
				| '';
			mobilepay?:
				| {
						capture_method?: '' | 'manual';
						setup_future_usage?: 'none';
				  }
				| '';
			multibanco?:
				| {
						setup_future_usage?: 'none';
				  }
				| '';
			naver_pay?:
				| {
						capture_method?: '' | 'manual';
						setup_future_usage?: '' | 'none' | 'off_session';
				  }
				| '';
			nz_bank_account?:
				| {
						setup_future_usage?: '' | 'none' | 'off_session' | 'on_session';
						target_date?: string;
				  }
				| '';
			oxxo?:
				| {
						expires_after_days?: number;
						setup_future_usage?: 'none';
				  }
				| '';
			p24?:
				| {
						setup_future_usage?: 'none';
						tos_shown_and_accepted?: boolean;
				  }
				| '';
			pay_by_bank?: Record<string, unknown> | '';
			payco?:
				| {
						capture_method?: '' | 'manual';
						setup_future_usage?: 'none';
				  }
				| '';
			paynow?:
				| {
						setup_future_usage?: 'none';
				  }
				| '';
			paypal?:
				| {
						capture_method?: '' | 'manual';
						preferred_locale?:
							| 'cs-CZ'
							| 'da-DK'
							| 'de-AT'
							| 'de-DE'
							| 'de-LU'
							| 'el-GR'
							| 'en-GB'
							| 'en-US'
							| 'es-ES'
							| 'fi-FI'
							| 'fr-BE'
							| 'fr-FR'
							| 'fr-LU'
							| 'hu-HU'
							| 'it-IT'
							| 'nl-BE'
							| 'nl-NL'
							| 'pl-PL'
							| 'pt-PT'
							| 'sk-SK'
							| 'sv-SE';
						reference?: string;
						risk_correlation_id?: string;
						setup_future_usage?: '' | 'none' | 'off_session';
				  }
				| '';
			paypay?: Record<string, unknown> | '';
			payto?:
				| {
						mandate_options?: {
							amount?: number | '';
							amount_type?: '' | 'fixed' | 'maximum';
							end_date?: string | '';
							payment_schedule?:
								| ''
								| 'adhoc'
								| 'annual'
								| 'daily'
								| 'fortnightly'
								| 'monthly'
								| 'quarterly'
								| 'semi_annual'
								| 'weekly';
							payments_per_period?: number | '';
							purpose?:
								| ''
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
								| 'utility';
						};
						setup_future_usage?: '' | 'none' | 'off_session';
				  }
				| '';
			pix?:
				| {
						amount_includes_iof?: 'always' | 'never';
						expires_after_seconds?: number;
						expires_at?: number;
						mandate_options?: {
							amount?: number;
							amount_includes_iof?: 'always' | 'never';
							amount_type?: 'fixed' | 'maximum';
							currency?: string;
							end_date?: string;
							payment_schedule?:
								| 'halfyearly'
								| 'monthly'
								| 'quarterly'
								| 'weekly'
								| 'yearly';
							reference?: string;
							start_date?: string;
						};
						setup_future_usage?: 'none' | 'off_session';
				  }
				| '';
			promptpay?:
				| {
						setup_future_usage?: 'none';
				  }
				| '';
			revolut_pay?:
				| {
						capture_method?: '' | 'manual';
						setup_future_usage?: '' | 'none' | 'off_session';
				  }
				| '';
			samsung_pay?:
				| {
						capture_method?: '' | 'manual';
						setup_future_usage?: 'none';
				  }
				| '';
			satispay?:
				| {
						capture_method?: '' | 'manual';
						setup_future_usage?: '' | 'none' | 'off_session' | 'on_session';
				  }
				| '';
			scalapay?:
				| {
						capture_method?: '' | 'manual';
				  }
				| '';
			sepa_debit?:
				| {
						mandate_options?: {
							reference_prefix?: string | '';
						};
						setup_future_usage?: '' | 'none' | 'off_session' | 'on_session';
						target_date?: string;
				  }
				| '';
			sequra?:
				| {
						capture_method?: '' | 'manual';
						setup_future_usage?: 'none';
				  }
				| '';
			sofort?:
				| {
						preferred_language?:
							| ''
							| 'de'
							| 'en'
							| 'es'
							| 'fr'
							| 'it'
							| 'nl'
							| 'pl';
						setup_future_usage?: '' | 'none' | 'off_session';
				  }
				| '';
			sunbit?:
				| {
						capture_method?: '' | 'manual';
						setup_future_usage?: 'none';
				  }
				| '';
			swish?:
				| {
						reference?: string | '';
						setup_future_usage?: 'none';
				  }
				| '';
			twint?:
				| {
						setup_future_usage?: 'none' | 'off_session';
				  }
				| '';
			upi?:
				| {
						mandate_options?: {
							amount?: number;
							amount_type?: 'fixed' | 'maximum';
							description?: string;
							end_date?: number;
						};
						setup_future_usage?: '' | 'none' | 'off_session' | 'on_session';
				  }
				| '';
			us_bank_account?:
				| {
						financial_connections?: {
							filters?: {
								account_subcategories?: Array<'checking' | 'savings'>;
							};
							permissions?: Array<
								'balances' | 'ownership' | 'payment_method' | 'transactions'
							>;
							prefetch?: Array<'balances' | 'ownership' | 'transactions'>;
							return_url?: string;
						};
						mandate_options?: {
							collection_method?: '' | 'paper';
						};
						networks?: {
							requested?: Array<'ach' | 'us_domestic_wire'>;
						};
						setup_future_usage?: '' | 'none' | 'off_session' | 'on_session';
						target_date?: string;
						transaction_purpose?:
							| ''
							| 'goods'
							| 'other'
							| 'services'
							| 'unspecified';
						verification_method?: 'automatic' | 'instant' | 'microdeposits';
				  }
				| '';
			wechat_pay?:
				| {
						app_id?: string;
						client?: 'android' | 'ios' | 'web';
						setup_future_usage?: 'none';
				  }
				| '';
			zip?:
				| {
						setup_future_usage?: 'none';
				  }
				| '';
		};
		radar_options?: {
			referrer?: string | '';
			session?: string;
		};
		receipt_email?: string | '';
		return_url?: string;
		setup_future_usage?: '' | 'off_session' | 'on_session';
		shipping?:
			| {
					address: {
						city?: string;
						country?: string;
						line1?: string;
						line2?: string;
						postal_code?: string;
						state?: string;
					};
					carrier?: string;
					name: string;
					phone?: string;
					tracking_number?: string;
			  }
			| '';
		use_stripe_sdk?: boolean;
	};
	'paymentIntents.incrementAuthorization': {
		intent: string;
		amount: number;
		amount_details?: {
			discount_amount?: number | '';
			enforce_arithmetic_validation?: boolean;
			line_items?:
				| Array<{
						discount_amount?: number;
						payment_method_options?: {
							card?: {
								commodity_code?: string;
							};
							card_present?: {
								commodity_code?: string;
							};
							klarna?: {
								image_url?: string;
								product_url?: string;
								reference?: string;
								subscription_reference?: string;
							};
							paypal?: {
								category?: 'digital_goods' | 'donation' | 'physical_goods';
								description?: string;
								sold_by?: string;
							};
						};
						product_code?: string;
						product_name: string;
						quantity: number;
						tax?: {
							total_tax_amount: number;
						};
						unit_cost: number;
						unit_of_measure?: string;
				  }>
				| '';
			shipping?:
				| {
						amount?: number | '';
						from_postal_code?: string | '';
						to_postal_code?: string | '';
				  }
				| '';
			tax?:
				| {
						total_tax_amount: number;
				  }
				| '';
		};
		application_fee_amount?: number;
		description?: string;
		expand?: Array<string>;
		hooks?: {
			inputs?: {
				tax?: {
					calculation: string | '';
				};
			};
		};
		metadata?: Record<string, string>;
		payment_details?: {
			customer_reference?: string | '';
			order_reference?: string | '';
		};
		statement_descriptor?: string;
		transfer_data?: {
			amount?: number;
		};
	};
	'paymentIntents.listAmountDetailsLineItems': {
		ending_before?: string;
		expand?: Array<string>;
		intent: string;
		limit?: number;
		starting_after?: string;
	};
	'paymentIntents.search': {
		expand?: Array<string>;
		limit?: number;
		page?: string;
		query: string;
	};
	'paymentIntents.verifyMicrodeposits': {
		intent: string;
		amounts?: Array<number>;
		descriptor_code?: string;
		expand?: Array<string>;
	};
	'paymentLinks.create': {
		after_completion?: {
			hosted_confirmation?: {
				custom_message?: string;
			};
			redirect?: {
				url: string;
			};
			type: 'hosted_confirmation' | 'redirect';
		};
		allow_promotion_codes?: boolean;
		application_fee_amount?: number;
		application_fee_percent?: number;
		automatic_tax?: {
			enabled: boolean;
			liability?: {
				account?: string;
				type: 'account' | 'self';
			};
		};
		billing_address_collection?: 'auto' | 'required';
		consent_collection?: {
			payment_method_reuse_agreement?: {
				position: 'auto' | 'hidden';
			};
			promotions?: 'auto' | 'none';
			terms_of_service?: 'none' | 'required';
		};
		currency?: string;
		custom_fields?: Array<{
			dropdown?: {
				default_value?: string;
				options: Array<{
					label: string;
					value: string;
				}>;
			};
			key: string;
			label: {
				custom: string;
				type: 'custom';
			};
			numeric?: {
				default_value?: string;
				maximum_length?: number;
				minimum_length?: number;
			};
			optional?: boolean;
			text?: {
				default_value?: string;
				maximum_length?: number;
				minimum_length?: number;
			};
			type: 'dropdown' | 'numeric' | 'text';
		}>;
		custom_text?: {
			after_submit?:
				| {
						message: string;
				  }
				| '';
			shipping_address?:
				| {
						message: string;
				  }
				| '';
			submit?:
				| {
						message: string;
				  }
				| '';
			terms_of_service_acceptance?:
				| {
						message: string;
				  }
				| '';
		};
		customer_creation?: 'always' | 'if_required';
		expand?: Array<string>;
		inactive_message?: string;
		invoice_creation?: {
			enabled: boolean;
			invoice_data?: {
				account_tax_ids?: Array<string> | '';
				custom_fields?:
					| Array<{
							name: string;
							value: string;
					  }>
					| '';
				description?: string;
				footer?: string;
				issuer?: {
					account?: string;
					type: 'account' | 'self';
				};
				metadata?: Record<string, string> | '';
				rendering_options?:
					| {
							amount_tax_display?: '' | 'exclude_tax' | 'include_inclusive_tax';
							template?: string;
					  }
					| '';
			};
		};
		line_items: Array<{
			adjustable_quantity?: {
				enabled: boolean;
				maximum?: number;
				minimum?: number;
			};
			price?: string;
			price_data?: {
				currency: string;
				product?: string;
				product_data?: {
					description?: string;
					images?: Array<string>;
					metadata?: Record<string, string>;
					name: string;
					tax_code?: string;
					tax_details?: {
						performance_location?: string;
						tax_code?: string | '';
					};
					unit_label?: string;
				};
				recurring?: {
					interval: 'day' | 'month' | 'week' | 'year';
					interval_count?: number;
				};
				tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
				unit_amount?: number;
				unit_amount_decimal?: string;
			};
			quantity: number;
		}>;
		managed_payments?: {
			enabled?: boolean;
		};
		metadata?: Record<string, string>;
		name_collection?: {
			business?: {
				enabled: boolean;
				optional?: boolean;
			};
			individual?: {
				enabled: boolean;
				optional?: boolean;
			};
		};
		on_behalf_of?: string;
		optional_items?: Array<{
			adjustable_quantity?: {
				enabled: boolean;
				maximum?: number;
				minimum?: number;
			};
			price: string;
			quantity: number;
		}>;
		payment_intent_data?: {
			capture_method?: '' | 'automatic' | 'automatic_async' | 'manual';
			description?: string;
			metadata?: Record<string, string>;
			setup_future_usage?: 'off_session' | 'on_session';
			statement_descriptor?: string;
			statement_descriptor_suffix?: string;
			transfer_group?: string;
		};
		payment_method_collection?: 'always' | 'if_required';
		payment_method_options?: {
			card?: {
				restrictions?: {
					brands_blocked?: Array<
						| 'american_express'
						| 'discover_global_network'
						| 'mastercard'
						| 'visa'
					>;
				};
			};
		};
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
		>;
		phone_number_collection?: {
			enabled: boolean;
		};
		restrictions?: {
			completed_sessions: {
				limit: number;
			};
		};
		shipping_address_collection?: {
			allowed_countries: Array<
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
			>;
		};
		shipping_options?: Array<{
			shipping_rate?: string;
		}>;
		submit_type?: 'auto' | 'book' | 'donate' | 'pay' | 'subscribe';
		subscription_data?: {
			description?: string;
			invoice_settings?: {
				account_tax_ids?: Array<string> | '';
				custom_fields?:
					| Array<{
							name: string;
							value: string;
					  }>
					| '';
				description?: string;
				footer?: string;
				issuer?: {
					account?: string;
					type: 'account' | 'self';
				};
			};
			metadata?: Record<string, string>;
			trial_period_days?: number;
			trial_settings?: {
				end_behavior: {
					missing_payment_method: 'cancel' | 'create_invoice' | 'pause';
				};
			};
		};
		tax_id_collection?: {
			enabled: boolean;
			required?: 'if_supported' | 'never';
		};
		transfer_data?: {
			amount?: number;
			destination: string;
		};
	};
	'paymentLinks.get': {
		expand?: Array<string>;
		payment_link: string;
	};
	'paymentLinks.list': {
		active?: boolean;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
	};
	'paymentLinks.listLineItems': {
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		payment_link: string;
		starting_after?: string;
	};
	'paymentLinks.update': {
		payment_link: string;
		active?: boolean;
		after_completion?: {
			hosted_confirmation?: {
				custom_message?: string;
			};
			redirect?: {
				url: string;
			};
			type: 'hosted_confirmation' | 'redirect';
		};
		allow_promotion_codes?: boolean;
		application_fee_amount?: number | '';
		application_fee_percent?: number | '';
		automatic_tax?: {
			enabled: boolean;
			liability?: {
				account?: string;
				type: 'account' | 'self';
			};
		};
		billing_address_collection?: 'auto' | 'required';
		consent_collection?: {
			payment_method_reuse_agreement?: {
				position: 'auto' | 'hidden';
			};
			promotions?: 'auto' | 'none';
			terms_of_service?: 'none' | 'required';
		};
		custom_fields?:
			| Array<{
					dropdown?: {
						default_value?: string;
						options: Array<{
							label: string;
							value: string;
						}>;
					};
					key: string;
					label: {
						custom: string;
						type: 'custom';
					};
					numeric?: {
						default_value?: string;
						maximum_length?: number;
						minimum_length?: number;
					};
					optional?: boolean;
					text?: {
						default_value?: string;
						maximum_length?: number;
						minimum_length?: number;
					};
					type: 'dropdown' | 'numeric' | 'text';
			  }>
			| '';
		custom_text?: {
			after_submit?:
				| {
						message: string;
				  }
				| '';
			shipping_address?:
				| {
						message: string;
				  }
				| '';
			submit?:
				| {
						message: string;
				  }
				| '';
			terms_of_service_acceptance?:
				| {
						message: string;
				  }
				| '';
		};
		customer_creation?: 'always' | 'if_required';
		expand?: Array<string>;
		inactive_message?: string | '';
		invoice_creation?: {
			enabled: boolean;
			invoice_data?: {
				account_tax_ids?: Array<string> | '';
				custom_fields?:
					| Array<{
							name: string;
							value: string;
					  }>
					| '';
				description?: string;
				footer?: string;
				issuer?: {
					account?: string;
					type: 'account' | 'self';
				};
				metadata?: Record<string, string> | '';
				rendering_options?:
					| {
							amount_tax_display?: '' | 'exclude_tax' | 'include_inclusive_tax';
							template?: string;
					  }
					| '';
			};
		};
		line_items?: Array<{
			adjustable_quantity?: {
				enabled: boolean;
				maximum?: number;
				minimum?: number;
			};
			id: string;
			quantity?: number;
		}>;
		metadata?: Record<string, string>;
		name_collection?:
			| {
					business?: {
						enabled: boolean;
						optional?: boolean;
					};
					individual?: {
						enabled: boolean;
						optional?: boolean;
					};
			  }
			| '';
		on_behalf_of?: string | '';
		optional_items?:
			| Array<{
					adjustable_quantity?: {
						enabled: boolean;
						maximum?: number;
						minimum?: number;
					};
					price: string;
					quantity: number;
			  }>
			| '';
		payment_intent_data?: {
			capture_method?: '' | 'automatic' | 'automatic_async' | 'manual';
			description?: string | '';
			metadata?: Record<string, string> | '';
			setup_future_usage?: '' | 'off_session' | 'on_session';
			statement_descriptor?: string | '';
			statement_descriptor_suffix?: string | '';
			transfer_group?: string | '';
		};
		payment_method_collection?: 'always' | 'if_required';
		payment_method_options?:
			| {
					card?:
						| {
								restrictions?:
									| {
											brands_blocked?:
												| Array<
														| 'american_express'
														| 'discover_global_network'
														| 'mastercard'
														| 'visa'
												  >
												| '';
									  }
									| '';
						  }
						| '';
			  }
			| '';
		payment_method_types?:
			| Array<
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
			  >
			| '';
		phone_number_collection?: {
			enabled: boolean;
		};
		restrictions?:
			| {
					completed_sessions: {
						limit: number;
					};
			  }
			| '';
		shipping_address_collection?:
			| {
					allowed_countries: Array<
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
					>;
			  }
			| '';
		shipping_options?:
			| Array<{
					shipping_rate?: string;
			  }>
			| '';
		submit_type?: 'auto' | 'book' | 'donate' | 'pay' | 'subscribe';
		subscription_data?: {
			invoice_settings?: {
				account_tax_ids?: Array<string> | '';
				custom_fields?:
					| Array<{
							name: string;
							value: string;
					  }>
					| '';
				description?: string;
				footer?: string;
				issuer?: {
					account?: string;
					type: 'account' | 'self';
				};
			};
			metadata?: Record<string, string> | '';
			trial_period_days?: number | '';
			trial_settings?:
				| {
						end_behavior: {
							missing_payment_method: 'cancel' | 'create_invoice' | 'pause';
						};
				  }
				| '';
		};
		tax_id_collection?: {
			enabled: boolean;
			required?: 'if_supported' | 'never';
		};
		transfer_data?:
			| {
					amount?: number | '';
					destination: string;
			  }
			| '';
	};
	'paymentMethodConfigurations.create': {
		acss_debit?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		affirm?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		afterpay_clearpay?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		alipay?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		alma?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		amazon_pay?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		apple_pay?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		apple_pay_later?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		au_becs_debit?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		bacs_debit?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		bancontact?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		billie?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		bizum?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		blik?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		boleto?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		card?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		cartes_bancaires?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		cashapp?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		crypto?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		customer_balance?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		eps?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		expand?: Array<string>;
		fpx?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		fr_meal_voucher_conecs?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		giropay?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		google_pay?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		grabpay?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		ideal?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		jcb?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		kakao_pay?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		klarna?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		konbini?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		kr_card?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		link?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		mb_way?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		mobilepay?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		multibanco?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		name?: string;
		naver_pay?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		nz_bank_account?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		oxxo?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		p24?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		parent?: string;
		pay_by_bank?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		payco?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		paynow?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		paypal?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		paypay?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		payto?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		pix?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		promptpay?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		revolut_pay?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		samsung_pay?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		satispay?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		scalapay?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		sepa_debit?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		sequra?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		sofort?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		sunbit?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		swish?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		twint?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		upi?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		us_bank_account?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		wechat_pay?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		zip?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
	};
	'paymentMethodConfigurations.get': {
		configuration: string;
		expand?: Array<string>;
	};
	'paymentMethodConfigurations.list': {
		active?: boolean;
		application?: string | '';
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
	};
	'paymentMethodConfigurations.update': {
		configuration: string;
		acss_debit?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		active?: boolean;
		affirm?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		afterpay_clearpay?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		alipay?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		alma?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		amazon_pay?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		apple_pay?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		apple_pay_later?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		au_becs_debit?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		bacs_debit?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		bancontact?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		billie?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		bizum?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		blik?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		boleto?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		card?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		cartes_bancaires?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		cashapp?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		crypto?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		customer_balance?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		eps?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		expand?: Array<string>;
		fpx?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		fr_meal_voucher_conecs?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		giropay?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		google_pay?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		grabpay?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		ideal?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		jcb?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		kakao_pay?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		klarna?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		konbini?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		kr_card?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		link?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		mb_way?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		mobilepay?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		multibanco?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		name?: string;
		naver_pay?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		nz_bank_account?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		oxxo?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		p24?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		pay_by_bank?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		payco?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		paynow?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		paypal?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		paypay?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		payto?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		pix?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		promptpay?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		revolut_pay?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		samsung_pay?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		satispay?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		scalapay?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		sepa_debit?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		sequra?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		sofort?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		sunbit?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		swish?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		twint?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		upi?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		us_bank_account?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		wechat_pay?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
		zip?: {
			display_preference?: {
				preference?: 'none' | 'off' | 'on';
			};
		};
	};
	'paymentMethodDomains.create': {
		domain_name: string;
		enabled?: boolean;
		expand?: Array<string>;
	};
	'paymentMethodDomains.get': {
		expand?: Array<string>;
		payment_method_domain: string;
	};
	'paymentMethodDomains.list': {
		domain_name?: string;
		enabled?: boolean;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
	};
	'paymentMethodDomains.update': {
		payment_method_domain: string;
		enabled?: boolean;
		expand?: Array<string>;
	};
	'paymentMethodDomains.validate': {
		payment_method_domain: string;
		expand?: Array<string>;
	};
	'paymentMethods.attach': {
		payment_method: string;
		customer?: string;
		customer_account?: string;
		expand?: Array<string>;
	};
	'paymentMethods.create': {
		acss_debit?: {
			account_number: string;
			institution_number: string;
			transit_number: string;
		};
		affirm?: Record<string, unknown>;
		afterpay_clearpay?: Record<string, unknown>;
		alipay?: Record<string, unknown>;
		allow_redisplay?: 'always' | 'limited' | 'unspecified';
		alma?: Record<string, unknown>;
		amazon_pay?: Record<string, unknown>;
		au_becs_debit?: {
			account_number: string;
			bsb_number: string;
		};
		bacs_debit?: {
			account_number?: string;
			sort_code?: string;
		};
		bancontact?: Record<string, unknown>;
		billie?: Record<string, unknown>;
		billing_details?: {
			address?:
				| {
						city?: string;
						country?: string;
						line1?: string;
						line2?: string;
						postal_code?: string;
						state?: string;
				  }
				| '';
			email?: string | '';
			name?: string | '';
			phone?: string | '';
			tax_id?: string;
		};
		bizum?: Record<string, unknown>;
		blik?: Record<string, unknown>;
		boleto?: {
			tax_id: string;
		};
		card?:
			| {
					cvc?: string;
					exp_month: number;
					exp_year: number;
					networks?: {
						preferred?: 'cartes_bancaires' | 'mastercard' | 'visa';
					};
					number: string;
			  }
			| {
					token: string;
			  };
		cashapp?: Record<string, unknown>;
		crypto?: Record<string, unknown>;
		custom?: {
			type: string;
		};
		customer?: string;
		customer_balance?: Record<string, unknown>;
		eps?: {
			bank?:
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
				| 'vr_bank_braunau';
		};
		expand?: Array<string>;
		fpx?: {
			account_holder_type?: 'company' | 'individual';
			bank:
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
				| 'uob';
		};
		giropay?: Record<string, unknown>;
		grabpay?: Record<string, unknown>;
		ideal?: {
			bank?:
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
				| 'yoursafe';
		};
		interac_present?: Record<string, unknown>;
		kakao_pay?: Record<string, unknown>;
		klarna?: {
			dob?: {
				day: number;
				month: number;
				year: number;
			};
		};
		konbini?: Record<string, unknown>;
		kr_card?: Record<string, unknown>;
		link?: Record<string, unknown>;
		mb_way?: Record<string, unknown>;
		metadata?: Record<string, string>;
		mobilepay?: Record<string, unknown>;
		multibanco?: Record<string, unknown>;
		naver_pay?: {
			funding?: 'card' | 'points';
		};
		nz_bank_account?: {
			account_holder_name?: string;
			account_number: string;
			bank_code: string;
			branch_code: string;
			reference?: string;
			suffix: string;
		};
		oxxo?: Record<string, unknown>;
		p24?: {
			bank?:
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
				| 'volkswagen_bank';
		};
		pay_by_bank?: Record<string, unknown>;
		payco?: Record<string, unknown>;
		payment_method?: string;
		paynow?: Record<string, unknown>;
		paypal?: Record<string, unknown>;
		paypay?: Record<string, unknown>;
		payto?: {
			account_number?: string;
			bsb_number?: string;
			pay_id?: string;
		};
		pix?: Record<string, unknown>;
		promptpay?: Record<string, unknown>;
		radar_options?: {
			session?: string;
		};
		revolut_pay?: Record<string, unknown>;
		samsung_pay?: Record<string, unknown>;
		satispay?: Record<string, unknown>;
		scalapay?: Record<string, unknown>;
		sepa_debit?: {
			iban: string;
		};
		sequra?: Record<string, unknown>;
		sofort?: {
			country: 'AT' | 'BE' | 'DE' | 'ES' | 'IT' | 'NL';
		};
		sunbit?: Record<string, unknown>;
		swish?: Record<string, unknown>;
		twint?: Record<string, unknown>;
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
			| 'cashapp'
			| 'crypto'
			| 'custom'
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
			| 'zip';
		upi?: {
			mandate_options?: {
				amount?: number;
				amount_type?: 'fixed' | 'maximum';
				description?: string;
				end_date?: number;
			};
		};
		us_bank_account?: {
			account_holder_type?: 'company' | 'individual';
			account_number?: string;
			account_type?: 'checking' | 'savings';
			financial_connections_account?: string;
			routing_number?: string;
		};
		wechat_pay?: Record<string, unknown>;
		zip?: Record<string, unknown>;
	};
	'paymentMethods.detach': {
		payment_method: string;
		expand?: Array<string>;
	};
	'paymentMethods.get': {
		expand?: Array<string>;
		payment_method: string;
	};
	'paymentMethods.list': {
		allow_redisplay?: 'always' | 'limited' | 'unspecified';
		customer?: string;
		customer_account?: string;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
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
			| 'cashapp'
			| 'crypto'
			| 'custom'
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
			| 'zip';
	};
	'paymentMethods.update': {
		payment_method: string;
		allow_redisplay?: 'always' | 'limited' | 'unspecified';
		billing_details?: {
			address?:
				| {
						city?: string;
						country?: string;
						line1?: string;
						line2?: string;
						postal_code?: string;
						state?: string;
				  }
				| '';
			email?: string | '';
			name?: string | '';
			phone?: string | '';
			tax_id?: string;
		};
		card?: {
			exp_month?: number;
			exp_year?: number;
			networks?: {
				preferred?: '' | 'cartes_bancaires' | 'mastercard' | 'visa';
			};
		};
		expand?: Array<string>;
		metadata?: Record<string, string> | '';
		us_bank_account?: {
			account_holder_type?: 'company' | 'individual';
			account_type?: 'checking' | 'savings';
		};
	};
	'paymentRecords.get': {
		expand?: Array<string>;
		id: string;
	};
	'paymentRecords.list': {
		created_after?: number;
		created_before?: number;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
	};
	'paymentRecords.reportPayment': {
		amount_requested: {
			currency: string;
			value: number;
		};
		canceled?: {
			canceled_at: number;
		};
		customer_details?: {
			customer?: string;
			email?: string;
			name?: string;
			phone?: string;
		};
		customer_presence?: 'off_session' | 'on_session';
		description?: string;
		expand?: Array<string>;
		failed?: {
			failed_at: number;
		};
		guaranteed?: {
			guaranteed_at: number;
		};
		initiated_at: number;
		metadata?: Record<string, string> | '';
		outcome?: 'canceled' | 'failed' | 'guaranteed';
		payment_method_details: {
			billing_details?: {
				address?: {
					city?: string;
					country?: string;
					line1?: string;
					line2?: string;
					postal_code?: string;
					state?: string;
				};
				email?: string;
				name?: string;
				phone?: string;
			};
			custom?: {
				display_name?: string;
				type?: string;
			};
			payment_method?: string;
			type?: 'custom';
		};
		processor_details?: {
			custom?: {
				payment_reference: string;
			};
			type: 'custom';
		};
		shipping_details?: {
			address?: {
				city?: string;
				country?: string;
				line1?: string;
				line2?: string;
				postal_code?: string;
				state?: string;
			};
			name?: string;
			phone?: string;
		};
	};
	'paymentRecords.reportPaymentAttempt': {
		id: string;
		canceled?: {
			canceled_at: number;
		};
		description?: string;
		expand?: Array<string>;
		failed?: {
			failed_at: number;
		};
		guaranteed?: {
			guaranteed_at: number;
		};
		initiated_at: number;
		metadata?: Record<string, string> | '';
		outcome?: 'canceled' | 'failed' | 'guaranteed';
		payment_method_details?: {
			billing_details?: {
				address?: {
					city?: string;
					country?: string;
					line1?: string;
					line2?: string;
					postal_code?: string;
					state?: string;
				};
				email?: string;
				name?: string;
				phone?: string;
			};
			custom?: {
				display_name?: string;
				type?: string;
			};
			payment_method?: string;
			type?: 'custom';
		};
		shipping_details?: {
			address?: {
				city?: string;
				country?: string;
				line1?: string;
				line2?: string;
				postal_code?: string;
				state?: string;
			};
			name?: string;
			phone?: string;
		};
	};
	'paymentRecords.reportPaymentAttemptCanceled': {
		id: string;
		canceled_at: number;
		expand?: Array<string>;
		metadata?: Record<string, string> | '';
	};
	'paymentRecords.reportPaymentAttemptFailed': {
		id: string;
		expand?: Array<string>;
		failed_at: number;
		metadata?: Record<string, string> | '';
	};
	'paymentRecords.reportPaymentAttemptGuaranteed': {
		id: string;
		expand?: Array<string>;
		guaranteed_at: number;
		metadata?: Record<string, string> | '';
	};
	'paymentRecords.reportPaymentAttemptInformational': {
		id: string;
		customer_details?: {
			customer?: string;
			email?: string;
			name?: string;
			phone?: string;
		};
		description?: string | '';
		expand?: Array<string>;
		metadata?: Record<string, string> | '';
		shipping_details?:
			| {
					address?: {
						city?: string;
						country?: string;
						line1?: string;
						line2?: string;
						postal_code?: string;
						state?: string;
					};
					name?: string;
					phone?: string;
			  }
			| '';
	};
	'paymentRecords.reportRefund': {
		id: string;
		amount?: {
			currency: string;
			value: number;
		};
		expand?: Array<string>;
		initiated_at?: number;
		metadata?: Record<string, string> | '';
		outcome: 'refunded';
		processor_details: {
			custom?: {
				refund_reference: string;
			};
			type: 'custom';
		};
		refunded?: {
			refunded_at: number;
		};
	};
	'payouts.cancel': {
		payout: string;
		expand?: Array<string>;
	};
	'payouts.create': {
		amount: number;
		currency: string;
		description?: string;
		destination?: string;
		expand?: Array<string>;
		metadata?: Record<string, string>;
		method?: 'instant' | 'standard';
		payout_method?: string;
		source_type?: 'bank_account' | 'card' | 'fpx';
		statement_descriptor?: string;
	};
	'payouts.get': {
		expand?: Array<string>;
		payout: string;
	};
	'payouts.list': {
		arrival_date?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		destination?: string;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
		status?: string;
	};
	'payouts.reverse': {
		payout: string;
		expand?: Array<string>;
		metadata?: Record<string, string>;
	};
	'payouts.update': {
		payout: string;
		expand?: Array<string>;
		metadata?: Record<string, string> | '';
	};
	'plans.create': {
		active?: boolean;
		amount?: number;
		amount_decimal?: string;
		billing_scheme?: 'per_unit' | 'tiered';
		currency: string;
		expand?: Array<string>;
		id?: string;
		interval: 'day' | 'month' | 'week' | 'year';
		interval_count?: number;
		metadata?: Record<string, string> | '';
		meter?: string;
		nickname?: string;
		product?:
			| {
					active?: boolean;
					id?: string;
					metadata?: Record<string, string>;
					name: string;
					statement_descriptor?: string;
					tax_code?: string;
					tax_details?: {
						performance_location?: string;
						tax_code?: string | '';
					};
					unit_label?: string;
			  }
			| string;
		tiers?: Array<{
			flat_amount?: number;
			flat_amount_decimal?: string;
			unit_amount?: number;
			unit_amount_decimal?: string;
			up_to: 'inf' | number;
		}>;
		tiers_mode?: 'graduated' | 'volume';
		transform_usage?: {
			divide_by: number;
			round: 'down' | 'up';
		};
		trial_period_days?: number;
		usage_type?: 'licensed' | 'metered';
	};
	'plans.delete': {
		plan: string;
	};
	'plans.get': {
		expand?: Array<string>;
		plan: string;
	};
	'plans.list': {
		active?: boolean;
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		product?: string;
		starting_after?: string;
	};
	'plans.update': {
		plan: string;
		active?: boolean;
		expand?: Array<string>;
		metadata?: Record<string, string> | '';
		nickname?: string;
		product?: string;
		trial_period_days?: number;
	};
	'prices.get': {
		expand?: Array<string>;
		price: string;
	};
	'prices.search': {
		expand?: Array<string>;
		limit?: number;
		page?: string;
		query: string;
	};
	'prices.update': {
		price: string;
		active?: boolean;
		currency_options?:
			| Record<
					string,
					{
						custom_unit_amount?: {
							enabled: boolean;
							maximum?: number;
							minimum?: number;
							preset?: number;
						};
						tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
						tiers?: Array<{
							flat_amount?: number;
							flat_amount_decimal?: string;
							unit_amount?: number;
							unit_amount_decimal?: string;
							up_to: 'inf' | number;
						}>;
						unit_amount?: number;
						unit_amount_decimal?: string;
					}
			  >
			| '';
		expand?: Array<string>;
		lookup_key?: string;
		metadata?: Record<string, string> | '';
		nickname?: string;
		tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
		transfer_lookup_key?: boolean;
	};
	'productCatalog.trialOffers.create': {
		active?: boolean;
		duration: {
			relative?: {
				iterations: number;
			};
			type: 'relative';
		};
		end_behavior: {
			transition: {
				price: string;
			};
		};
		expand?: Array<string>;
		nickname?: string;
		price: string;
	};
	'productCatalog.trialOffers.get': {
		expand?: Array<string>;
		id: string;
	};
	'productCatalog.trialOffers.list': {
		active?: boolean;
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		prices?: Array<string>;
		starting_after?: string;
	};
	'productCatalog.trialOffers.update': {
		id: string;
		active?: boolean;
		expand?: Array<string>;
	};
	'products.create': {
		active?: boolean;
		default_price_data?: {
			currency: string;
			currency_options?: Record<
				string,
				{
					custom_unit_amount?: {
						enabled: boolean;
						maximum?: number;
						minimum?: number;
						preset?: number;
					};
					tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
					tiers?: Array<{
						flat_amount?: number;
						flat_amount_decimal?: string;
						unit_amount?: number;
						unit_amount_decimal?: string;
						up_to: 'inf' | number;
					}>;
					unit_amount?: number;
					unit_amount_decimal?: string;
				}
			>;
			custom_unit_amount?: {
				enabled: boolean;
				maximum?: number;
				minimum?: number;
				preset?: number;
			};
			metadata?: Record<string, string>;
			recurring?: {
				interval: 'day' | 'month' | 'week' | 'year';
				interval_count?: number;
			};
			tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
			unit_amount?: number;
			unit_amount_decimal?: string;
		};
		description?: string;
		expand?: Array<string>;
		id?: string;
		images?: Array<string>;
		marketing_features?: Array<{
			loss_message?: string | '';
			name: string;
		}>;
		metadata?: Record<string, string>;
		name: string;
		package_dimensions?: {
			height: number;
			length: number;
			weight: number;
			width: number;
		};
		shippable?: boolean;
		statement_descriptor?: string;
		tax_code?: string;
		tax_details?: {
			performance_location?: string;
			tax_code?: string | '';
		};
		type?: 'good' | 'service';
		unit_label?: string;
		url?: string;
	};
	'products.createFeature': {
		product: string;
		entitlement_feature: string;
		expand?: Array<string>;
	};
	'products.delete': {
		id: string;
	};
	'products.deleteFeature': {
		id: string;
		product: string;
	};
	'products.get': {
		expand?: Array<string>;
		id: string;
	};
	'products.getFeature': {
		expand?: Array<string>;
		id: string;
		product: string;
	};
	'products.list': {
		active?: boolean;
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		ending_before?: string;
		expand?: Array<string>;
		ids?: Array<string>;
		limit?: number;
		shippable?: boolean;
		starting_after?: string;
		type?: 'good' | 'service';
		url?: string;
	};
	'products.listFeatures': {
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		product: string;
		starting_after?: string;
	};
	'products.search': {
		expand?: Array<string>;
		limit?: number;
		page?: string;
		query: string;
	};
	'products.update': {
		id: string;
		active?: boolean;
		default_price?: string;
		description?: string | '';
		expand?: Array<string>;
		images?: Array<string> | '';
		marketing_features?:
			| Array<{
					loss_message?: string | '';
					name: string;
			  }>
			| '';
		metadata?: Record<string, string> | '';
		name?: string;
		package_dimensions?:
			| {
					height: number;
					length: number;
					weight: number;
					width: number;
			  }
			| '';
		shippable?: boolean;
		statement_descriptor?: string;
		tax_code?: string | '';
		tax_details?:
			| {
					performance_location?: string;
					tax_code?: string | '';
			  }
			| '';
		unit_label?: string | '';
		url?: string | '';
	};
	'promotionCodes.create': {
		active?: boolean;
		code?: string;
		customer?: string;
		customer_account?: string;
		expand?: Array<string>;
		expires_at?: number;
		max_redemptions?: number;
		metadata?: Record<string, string>;
		promotion: {
			coupon?: string;
			type: 'coupon';
		};
		restrictions?: {
			currency_options?: Record<
				string,
				{
					minimum_amount?: number;
				}
			>;
			first_time_transaction?: boolean;
			minimum_amount?: number;
			minimum_amount_currency?: string;
		};
	};
	'promotionCodes.get': {
		expand?: Array<string>;
		promotion_code: string;
	};
	'promotionCodes.list': {
		active?: boolean;
		code?: string;
		coupon?: string;
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		customer?: string;
		customer_account?: string;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
	};
	'promotionCodes.update': {
		promotion_code: string;
		active?: boolean;
		expand?: Array<string>;
		metadata?: Record<string, string> | '';
		restrictions?: {
			currency_options?: Record<
				string,
				{
					minimum_amount?: number;
				}
			>;
		};
	};
	'quotes.accept': {
		quote: string;
		expand?: Array<string>;
	};
	'quotes.cancel': {
		quote: string;
		expand?: Array<string>;
	};
	'quotes.create': {
		application_fee_amount?: number | '';
		application_fee_percent?: number | '';
		automatic_tax?: {
			enabled: boolean;
			liability?: {
				account?: string;
				type: 'account' | 'self';
			};
		};
		collection_method?: 'charge_automatically' | 'send_invoice';
		customer?: string;
		customer_account?: string;
		default_tax_rates?: Array<string> | '';
		description?: string | '';
		discounts?:
			| Array<{
					coupon?: string;
					discount?: string;
					promotion_code?: string;
			  }>
			| '';
		expand?: Array<string>;
		expires_at?: number;
		footer?: string | '';
		from_quote?: {
			is_revision?: boolean;
			quote: string;
		};
		header?: string | '';
		invoice_settings?: {
			custom_fields?:
				| Array<{
						name: string;
						value: string;
				  }>
				| '';
			days_until_due?: number;
			description?: string | '';
			footer?: string | '';
			issuer?: {
				account?: string;
				type: 'account' | 'self';
			};
		};
		line_items?: Array<{
			discounts?:
				| Array<{
						coupon?: string;
						discount?: string;
						promotion_code?: string;
				  }>
				| '';
			price?: string;
			price_data?: {
				currency: string;
				product: string;
				recurring?: {
					interval: 'day' | 'month' | 'week' | 'year';
					interval_count?: number;
				};
				tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
				unit_amount?: number;
				unit_amount_decimal?: string;
			};
			quantity?: number;
			tax_rates?: Array<string> | '';
		}>;
		metadata?: Record<string, string>;
		on_behalf_of?: string | '';
		subscription_data?: {
			billing_mode?: {
				flexible?: {
					proration_discounts?: 'included' | 'itemized';
				};
				type: 'classic' | 'flexible';
			};
			description?: string;
			effective_date?: 'current_period_end' | number | '';
			metadata?: Record<string, string>;
			trial_period_days?: number | '';
		};
		test_clock?: string;
		transfer_data?:
			| {
					amount?: number;
					amount_percent?: number;
					destination: string;
			  }
			| '';
	};
	'quotes.finalizeQuote': {
		quote: string;
		expand?: Array<string>;
		expires_at?: number;
	};
	'quotes.get': {
		expand?: Array<string>;
		quote: string;
	};
	'quotes.list': {
		customer?: string;
		customer_account?: string;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
		status?: 'accepted' | 'canceled' | 'draft' | 'open';
		test_clock?: string;
	};
	'quotes.listComputedUpfrontLineItems': {
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		quote: string;
		starting_after?: string;
	};
	'quotes.listLineItems': {
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		quote: string;
		starting_after?: string;
	};
	'quotes.pdf': {
		expand?: Array<string>;
		quote: string;
	};
	'quotes.update': {
		quote: string;
		application_fee_amount?: number | '';
		application_fee_percent?: number | '';
		automatic_tax?: {
			enabled: boolean;
			liability?: {
				account?: string;
				type: 'account' | 'self';
			};
		};
		collection_method?: 'charge_automatically' | 'send_invoice';
		customer?: string;
		customer_account?: string;
		default_tax_rates?: Array<string> | '';
		description?: string | '';
		discounts?:
			| Array<{
					coupon?: string;
					discount?: string;
					promotion_code?: string;
			  }>
			| '';
		expand?: Array<string>;
		expires_at?: number;
		footer?: string | '';
		header?: string | '';
		invoice_settings?: {
			custom_fields?:
				| Array<{
						name: string;
						value: string;
				  }>
				| '';
			days_until_due?: number;
			description?: string | '';
			footer?: string | '';
			issuer?: {
				account?: string;
				type: 'account' | 'self';
			};
		};
		line_items?: Array<{
			discounts?:
				| Array<{
						coupon?: string;
						discount?: string;
						promotion_code?: string;
				  }>
				| '';
			id?: string;
			price?: string;
			price_data?: {
				currency: string;
				product: string;
				recurring?: {
					interval: 'day' | 'month' | 'week' | 'year';
					interval_count?: number;
				};
				tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
				unit_amount?: number;
				unit_amount_decimal?: string;
			};
			quantity?: number;
			tax_rates?: Array<string> | '';
		}>;
		metadata?: Record<string, string>;
		on_behalf_of?: string | '';
		subscription_data?: {
			description?: string | '';
			effective_date?: 'current_period_end' | number | '';
			metadata?: Record<string, string>;
			trial_period_days?: number | '';
		};
		transfer_data?:
			| {
					amount?: number;
					amount_percent?: number;
					destination: string;
			  }
			| '';
	};
	'radar.earlyFraudWarnings.get': {
		early_fraud_warning: string;
		expand?: Array<string>;
	};
	'radar.earlyFraudWarnings.list': {
		charge?: string;
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		payment_intent?: string;
		starting_after?: string;
	};
	'radar.paymentEvaluations.create': {
		client_device_metadata_details?: {
			radar_session: string;
		};
		customer_details: {
			customer?: string;
			customer_account?: string;
			email?: string;
			name?: string;
			phone?: string;
		};
		expand?: Array<string>;
		metadata?: Record<string, string>;
		payment_details: {
			amount: number;
			currency: string;
			description?: string;
			money_movement_details?: {
				card?: {
					customer_presence?: 'off_session' | 'on_session';
					payment_type?:
						| 'one_off'
						| 'recurring'
						| 'setup_one_off'
						| 'setup_recurring';
				};
				money_movement_type: 'card';
			};
			payment_method_details: {
				billing_details?: {
					address?: {
						city?: string;
						country?: string;
						line1?: string;
						line2?: string;
						postal_code?: string;
						state?: string;
					};
					email?: string;
					name?: string;
					phone?: string;
				};
				payment_method: string;
			};
			shipping_details?: {
				address?: {
					city?: string;
					country?: string;
					line1?: string;
					line2?: string;
					postal_code?: string;
					state?: string;
				};
				name?: string;
				phone?: string;
			};
			statement_descriptor?: string;
		};
	};
	'radar.valueListItems.create': {
		expand?: Array<string>;
		value: string;
		value_list: string;
	};
	'radar.valueListItems.delete': {
		item: string;
	};
	'radar.valueListItems.get': {
		expand?: Array<string>;
		item: string;
	};
	'radar.valueListItems.list': {
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
		value?: string;
		value_list: string;
	};
	'radar.valueLists.create': {
		alias: string;
		expand?: Array<string>;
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
			| 'us_bank_account_fingerprint';
		metadata?: Record<string, string>;
		name: string;
	};
	'radar.valueLists.delete': {
		value_list: string;
	};
	'radar.valueLists.get': {
		expand?: Array<string>;
		value_list: string;
	};
	'radar.valueLists.list': {
		alias?: string;
		contains?: string;
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
	};
	'radar.valueLists.update': {
		value_list: string;
		alias?: string;
		expand?: Array<string>;
		metadata?: Record<string, string>;
		name?: string;
	};
	'refunds.cancel': {
		refund: string;
		expand?: Array<string>;
	};
	'refunds.create': {
		amount?: number;
		charge?: string;
		currency?: string;
		customer?: string;
		expand?: Array<string>;
		instructions_email?: string;
		metadata?: Record<string, string> | '';
		origin?: 'customer_balance';
		payment_intent?: string;
		reason?: 'duplicate' | 'fraudulent' | 'requested_by_customer';
		refund_application_fee?: boolean;
		reverse_transfer?: boolean;
	};
	'refunds.get': {
		expand?: Array<string>;
		refund: string;
	};
	'refunds.list': {
		charge?: string;
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		payment_intent?: string;
		starting_after?: string;
	};
	'refunds.update': {
		refund: string;
		expand?: Array<string>;
		metadata?: Record<string, string> | '';
	};
	'reporting.reportRuns.create': {
		expand?: Array<string>;
		parameters?: {
			columns?: Array<string>;
			connected_account?: string;
			currency?: string;
			interval_end?: number;
			interval_start?: number;
			payout?: string;
			reporting_category?:
				| 'advance'
				| 'advance_funding'
				| 'anticipation_repayment'
				| 'charge'
				| 'charge_failure'
				| 'climate_order_purchase'
				| 'climate_order_refund'
				| 'connect_collection_transfer'
				| 'connect_reserved_funds'
				| 'contribution'
				| 'dispute'
				| 'dispute_reversal'
				| 'fee'
				| 'financing_paydown'
				| 'financing_paydown_reversal'
				| 'financing_payout'
				| 'financing_payout_reversal'
				| 'issuing_authorization_hold'
				| 'issuing_authorization_release'
				| 'issuing_dispute'
				| 'issuing_transaction'
				| 'network_cost'
				| 'other_adjustment'
				| 'partial_capture_reversal'
				| 'payout'
				| 'payout_reversal'
				| 'platform_earning'
				| 'platform_earning_refund'
				| 'refund'
				| 'refund_failure'
				| 'risk_reserved_funds'
				| 'tax'
				| 'topup'
				| 'topup_reversal'
				| 'transfer'
				| 'transfer_reversal'
				| 'unreconciled_customer_funds';
			tax_invoice_month?: string;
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
				| 'US/Pacific-New'
				| 'US/Samoa'
				| 'UTC'
				| 'Universal'
				| 'W-SU'
				| 'WET'
				| 'Zulu';
		};
		report_type: string;
	};
	'reporting.reportRuns.get': {
		expand?: Array<string>;
		report_run: string;
	};
	'reporting.reportRuns.list': {
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
	};
	'reporting.reportTypes.get': {
		expand?: Array<string>;
		report_type: string;
	};
	'reporting.reportTypes.list': {
		expand?: Array<string>;
	};
	'reviews.approve': {
		review: string;
		expand?: Array<string>;
	};
	'reviews.get': {
		expand?: Array<string>;
		review: string;
	};
	'reviews.list': {
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
	};
	'setupAttempts.list': {
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		setup_intent: string;
		starting_after?: string;
	};
	'setupIntents.cancel': {
		intent: string;
		cancellation_reason?: 'abandoned' | 'duplicate' | 'requested_by_customer';
		expand?: Array<string>;
	};
	'setupIntents.confirm': {
		intent: string;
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
		>;
		confirmation_token?: string;
		expand?: Array<string>;
		mandate_data?:
			| {
					customer_acceptance: {
						accepted_at?: number;
						offline?: Record<string, unknown>;
						online?: {
							ip_address: string;
							user_agent: string;
						};
						type: 'offline' | 'online';
					};
			  }
			| ''
			| {
					customer_acceptance: {
						online: {
							ip_address?: string;
							user_agent?: string;
						};
						type: 'online';
					};
			  };
		payment_method?: string;
		payment_method_data?: {
			acss_debit?: {
				account_number: string;
				institution_number: string;
				transit_number: string;
			};
			affirm?: Record<string, unknown>;
			afterpay_clearpay?: Record<string, unknown>;
			alipay?: Record<string, unknown>;
			allow_redisplay?: 'always' | 'limited' | 'unspecified';
			alma?: Record<string, unknown>;
			amazon_pay?: Record<string, unknown>;
			au_becs_debit?: {
				account_number: string;
				bsb_number: string;
			};
			bacs_debit?: {
				account_number?: string;
				sort_code?: string;
			};
			bancontact?: Record<string, unknown>;
			billie?: Record<string, unknown>;
			billing_details?: {
				address?:
					| {
							city?: string;
							country?: string;
							line1?: string;
							line2?: string;
							postal_code?: string;
							state?: string;
					  }
					| '';
				email?: string | '';
				name?: string | '';
				phone?: string | '';
				tax_id?: string;
			};
			bizum?: Record<string, unknown>;
			blik?: Record<string, unknown>;
			boleto?: {
				tax_id: string;
			};
			cashapp?: Record<string, unknown>;
			crypto?: Record<string, unknown>;
			customer_balance?: Record<string, unknown>;
			eps?: {
				bank?:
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
					| 'vr_bank_braunau';
			};
			fpx?: {
				account_holder_type?: 'company' | 'individual';
				bank:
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
					| 'uob';
			};
			giropay?: Record<string, unknown>;
			grabpay?: Record<string, unknown>;
			ideal?: {
				bank?:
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
					| 'yoursafe';
			};
			interac_present?: Record<string, unknown>;
			kakao_pay?: Record<string, unknown>;
			klarna?: {
				dob?: {
					day: number;
					month: number;
					year: number;
				};
			};
			konbini?: Record<string, unknown>;
			kr_card?: Record<string, unknown>;
			link?: Record<string, unknown>;
			mb_way?: Record<string, unknown>;
			metadata?: Record<string, string>;
			mobilepay?: Record<string, unknown>;
			multibanco?: Record<string, unknown>;
			naver_pay?: {
				funding?: 'card' | 'points';
			};
			nz_bank_account?: {
				account_holder_name?: string;
				account_number: string;
				bank_code: string;
				branch_code: string;
				reference?: string;
				suffix: string;
			};
			oxxo?: Record<string, unknown>;
			p24?: {
				bank?:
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
					| 'volkswagen_bank';
			};
			pay_by_bank?: Record<string, unknown>;
			payco?: Record<string, unknown>;
			paynow?: Record<string, unknown>;
			paypal?: Record<string, unknown>;
			paypay?: Record<string, unknown>;
			payto?: {
				account_number?: string;
				bsb_number?: string;
				pay_id?: string;
			};
			pix?: Record<string, unknown>;
			promptpay?: Record<string, unknown>;
			radar_options?: {
				session?: string;
			};
			revolut_pay?: Record<string, unknown>;
			samsung_pay?: Record<string, unknown>;
			satispay?: Record<string, unknown>;
			scalapay?: Record<string, unknown>;
			sepa_debit?: {
				iban: string;
			};
			sequra?: Record<string, unknown>;
			sofort?: {
				country: 'AT' | 'BE' | 'DE' | 'ES' | 'IT' | 'NL';
			};
			sunbit?: Record<string, unknown>;
			swish?: Record<string, unknown>;
			twint?: Record<string, unknown>;
			type:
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
				| 'zip';
			upi?: {
				mandate_options?: {
					amount?: number;
					amount_type?: 'fixed' | 'maximum';
					description?: string;
					end_date?: number;
				};
			};
			us_bank_account?: {
				account_holder_type?: 'company' | 'individual';
				account_number?: string;
				account_type?: 'checking' | 'savings';
				financial_connections_account?: string;
				routing_number?: string;
			};
			wechat_pay?: Record<string, unknown>;
			zip?: Record<string, unknown>;
		};
		payment_method_options?: {
			acss_debit?: {
				currency?: 'cad' | 'usd';
				mandate_options?: {
					custom_mandate_url?: string | '';
					default_for?: Array<'invoice' | 'subscription'>;
					interval_description?: string;
					payment_schedule?: 'combined' | 'interval' | 'sporadic';
					transaction_type?: 'business' | 'personal';
				};
				verification_method?: 'automatic' | 'instant' | 'microdeposits';
			};
			amazon_pay?: Record<string, unknown>;
			bacs_debit?: {
				mandate_options?: {
					reference_prefix?: string | '';
				};
			};
			bizum?: Record<string, unknown>;
			blik?: {
				code?: string;
				mandate_options?: {
					expires_at?: number;
				};
			};
			card?: {
				mandate_options?: {
					amount: number;
					amount_type: 'fixed' | 'maximum';
					currency: string;
					description?: string;
					end_date?: number;
					interval: 'day' | 'month' | 'sporadic' | 'week' | 'year';
					interval_count?: number;
					reference: string;
					start_date: number;
					supported_types?: Array<'india'>;
				};
				moto?: boolean;
				network?:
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
					| 'visa';
				request_three_d_secure?: 'any' | 'automatic' | 'challenge';
				setup_credential_usage?: 'installment' | 'recurring' | 'unscheduled';
				three_d_secure?: {
					ares_trans_status?: 'A' | 'C' | 'I' | 'N' | 'R' | 'U' | 'Y';
					cryptogram?: string;
					electronic_commerce_indicator?: '01' | '02' | '05' | '06' | '07';
					network_options?: {
						cartes_bancaires?: {
							cb_avalgo: '0' | '1' | '2' | '3' | '4' | 'A';
							cb_exemption?: string;
							cb_score?: number;
						};
					};
					requestor_challenge_indicator?: string;
					transaction_id?: string;
					version?: '1.0.2' | '2.1.0' | '2.2.0' | '2.3.0' | '2.3.1';
				};
			};
			card_present?: Record<string, unknown>;
			klarna?: {
				currency?: string;
				on_demand?: {
					average_amount?: number;
					maximum_amount?: number;
					minimum_amount?: number;
					purchase_interval?: 'day' | 'month' | 'week' | 'year';
					purchase_interval_count?: number;
				};
				preferred_locale?:
					| 'cs-CZ'
					| 'da-DK'
					| 'de-AT'
					| 'de-CH'
					| 'de-DE'
					| 'el-GR'
					| 'en-AT'
					| 'en-AU'
					| 'en-BE'
					| 'en-CA'
					| 'en-CH'
					| 'en-CZ'
					| 'en-DE'
					| 'en-DK'
					| 'en-ES'
					| 'en-FI'
					| 'en-FR'
					| 'en-GB'
					| 'en-GR'
					| 'en-IE'
					| 'en-IT'
					| 'en-NL'
					| 'en-NO'
					| 'en-NZ'
					| 'en-PL'
					| 'en-PT'
					| 'en-RO'
					| 'en-SE'
					| 'en-US'
					| 'es-ES'
					| 'es-US'
					| 'fi-FI'
					| 'fr-BE'
					| 'fr-CA'
					| 'fr-CH'
					| 'fr-FR'
					| 'it-CH'
					| 'it-IT'
					| 'nb-NO'
					| 'nl-BE'
					| 'nl-NL'
					| 'pl-PL'
					| 'pt-PT'
					| 'ro-RO'
					| 'sv-FI'
					| 'sv-SE';
				subscriptions?:
					| Array<{
							interval: 'day' | 'month' | 'week' | 'year';
							interval_count?: number;
							name?: string;
							next_billing: {
								amount: number;
								date: string;
							};
							reference: string;
					  }>
					| '';
			};
			link?: {
				persistent_token?: string;
			};
			paypal?: {
				billing_agreement_id?: string;
			};
			payto?: {
				mandate_options?: {
					amount?: number | '';
					amount_type?: '' | 'fixed' | 'maximum';
					end_date?: string | '';
					payment_schedule?:
						| ''
						| 'adhoc'
						| 'annual'
						| 'daily'
						| 'fortnightly'
						| 'monthly'
						| 'quarterly'
						| 'semi_annual'
						| 'weekly';
					payments_per_period?: number | '';
					purpose?:
						| ''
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
						| 'utility';
					start_date?: string | '';
				};
			};
			pix?: {
				mandate_options?: {
					amount?: number;
					amount_includes_iof?: 'always' | 'never';
					amount_type?: 'fixed' | 'maximum';
					currency?: string;
					end_date?: string;
					payment_schedule?:
						| 'halfyearly'
						| 'monthly'
						| 'quarterly'
						| 'weekly'
						| 'yearly';
					reference?: string;
					start_date?: string;
				};
			};
			sepa_debit?: {
				mandate_options?: {
					reference_prefix?: string | '';
				};
			};
			upi?: {
				mandate_options?: {
					amount?: number;
					amount_type?: 'fixed' | 'maximum';
					description?: string;
					end_date?: number;
				};
				setup_future_usage?: '' | 'none' | 'off_session' | 'on_session';
			};
			us_bank_account?: {
				financial_connections?: {
					filters?: {
						account_subcategories?: Array<'checking' | 'savings'>;
					};
					permissions?: Array<
						'balances' | 'ownership' | 'payment_method' | 'transactions'
					>;
					prefetch?: Array<'balances' | 'ownership' | 'transactions'>;
					return_url?: string;
				};
				mandate_options?: {
					collection_method?: '' | 'paper';
				};
				networks?: {
					requested?: Array<'ach' | 'us_domestic_wire'>;
				};
				verification_method?: 'automatic' | 'instant' | 'microdeposits';
			};
		};
		return_url?: string;
		use_stripe_sdk?: boolean;
	};
	'setupIntents.create': {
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
		>;
		attach_to_self?: boolean;
		automatic_payment_methods?: {
			allow_redirects?: 'always' | 'never';
			enabled: boolean;
		};
		confirm?: boolean;
		confirmation_token?: string;
		customer?: string;
		customer_account?: string;
		description?: string;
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
		>;
		expand?: Array<string>;
		flow_directions?: Array<'inbound' | 'outbound'>;
		mandate_data?:
			| {
					customer_acceptance: {
						accepted_at?: number;
						offline?: Record<string, unknown>;
						online?: {
							ip_address: string;
							user_agent: string;
						};
						type: 'offline' | 'online';
					};
			  }
			| '';
		metadata?: Record<string, string>;
		on_behalf_of?: string;
		payment_method?: string;
		payment_method_configuration?: string;
		payment_method_data?: {
			acss_debit?: {
				account_number: string;
				institution_number: string;
				transit_number: string;
			};
			affirm?: Record<string, unknown>;
			afterpay_clearpay?: Record<string, unknown>;
			alipay?: Record<string, unknown>;
			allow_redisplay?: 'always' | 'limited' | 'unspecified';
			alma?: Record<string, unknown>;
			amazon_pay?: Record<string, unknown>;
			au_becs_debit?: {
				account_number: string;
				bsb_number: string;
			};
			bacs_debit?: {
				account_number?: string;
				sort_code?: string;
			};
			bancontact?: Record<string, unknown>;
			billie?: Record<string, unknown>;
			billing_details?: {
				address?:
					| {
							city?: string;
							country?: string;
							line1?: string;
							line2?: string;
							postal_code?: string;
							state?: string;
					  }
					| '';
				email?: string | '';
				name?: string | '';
				phone?: string | '';
				tax_id?: string;
			};
			bizum?: Record<string, unknown>;
			blik?: Record<string, unknown>;
			boleto?: {
				tax_id: string;
			};
			cashapp?: Record<string, unknown>;
			crypto?: Record<string, unknown>;
			customer_balance?: Record<string, unknown>;
			eps?: {
				bank?:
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
					| 'vr_bank_braunau';
			};
			fpx?: {
				account_holder_type?: 'company' | 'individual';
				bank:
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
					| 'uob';
			};
			giropay?: Record<string, unknown>;
			grabpay?: Record<string, unknown>;
			ideal?: {
				bank?:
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
					| 'yoursafe';
			};
			interac_present?: Record<string, unknown>;
			kakao_pay?: Record<string, unknown>;
			klarna?: {
				dob?: {
					day: number;
					month: number;
					year: number;
				};
			};
			konbini?: Record<string, unknown>;
			kr_card?: Record<string, unknown>;
			link?: Record<string, unknown>;
			mb_way?: Record<string, unknown>;
			metadata?: Record<string, string>;
			mobilepay?: Record<string, unknown>;
			multibanco?: Record<string, unknown>;
			naver_pay?: {
				funding?: 'card' | 'points';
			};
			nz_bank_account?: {
				account_holder_name?: string;
				account_number: string;
				bank_code: string;
				branch_code: string;
				reference?: string;
				suffix: string;
			};
			oxxo?: Record<string, unknown>;
			p24?: {
				bank?:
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
					| 'volkswagen_bank';
			};
			pay_by_bank?: Record<string, unknown>;
			payco?: Record<string, unknown>;
			paynow?: Record<string, unknown>;
			paypal?: Record<string, unknown>;
			paypay?: Record<string, unknown>;
			payto?: {
				account_number?: string;
				bsb_number?: string;
				pay_id?: string;
			};
			pix?: Record<string, unknown>;
			promptpay?: Record<string, unknown>;
			radar_options?: {
				session?: string;
			};
			revolut_pay?: Record<string, unknown>;
			samsung_pay?: Record<string, unknown>;
			satispay?: Record<string, unknown>;
			scalapay?: Record<string, unknown>;
			sepa_debit?: {
				iban: string;
			};
			sequra?: Record<string, unknown>;
			sofort?: {
				country: 'AT' | 'BE' | 'DE' | 'ES' | 'IT' | 'NL';
			};
			sunbit?: Record<string, unknown>;
			swish?: Record<string, unknown>;
			twint?: Record<string, unknown>;
			type:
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
				| 'zip';
			upi?: {
				mandate_options?: {
					amount?: number;
					amount_type?: 'fixed' | 'maximum';
					description?: string;
					end_date?: number;
				};
			};
			us_bank_account?: {
				account_holder_type?: 'company' | 'individual';
				account_number?: string;
				account_type?: 'checking' | 'savings';
				financial_connections_account?: string;
				routing_number?: string;
			};
			wechat_pay?: Record<string, unknown>;
			zip?: Record<string, unknown>;
		};
		payment_method_options?: {
			acss_debit?: {
				currency?: 'cad' | 'usd';
				mandate_options?: {
					custom_mandate_url?: string | '';
					default_for?: Array<'invoice' | 'subscription'>;
					interval_description?: string;
					payment_schedule?: 'combined' | 'interval' | 'sporadic';
					transaction_type?: 'business' | 'personal';
				};
				verification_method?: 'automatic' | 'instant' | 'microdeposits';
			};
			amazon_pay?: Record<string, unknown>;
			bacs_debit?: {
				mandate_options?: {
					reference_prefix?: string | '';
				};
			};
			bizum?: Record<string, unknown>;
			blik?: {
				code?: string;
				mandate_options?: {
					expires_at?: number;
				};
			};
			card?: {
				mandate_options?: {
					amount: number;
					amount_type: 'fixed' | 'maximum';
					currency: string;
					description?: string;
					end_date?: number;
					interval: 'day' | 'month' | 'sporadic' | 'week' | 'year';
					interval_count?: number;
					reference: string;
					start_date: number;
					supported_types?: Array<'india'>;
				};
				moto?: boolean;
				network?:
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
					| 'visa';
				request_three_d_secure?: 'any' | 'automatic' | 'challenge';
				setup_credential_usage?: 'installment' | 'recurring' | 'unscheduled';
				three_d_secure?: {
					ares_trans_status?: 'A' | 'C' | 'I' | 'N' | 'R' | 'U' | 'Y';
					cryptogram?: string;
					electronic_commerce_indicator?: '01' | '02' | '05' | '06' | '07';
					network_options?: {
						cartes_bancaires?: {
							cb_avalgo: '0' | '1' | '2' | '3' | '4' | 'A';
							cb_exemption?: string;
							cb_score?: number;
						};
					};
					requestor_challenge_indicator?: string;
					transaction_id?: string;
					version?: '1.0.2' | '2.1.0' | '2.2.0' | '2.3.0' | '2.3.1';
				};
			};
			card_present?: Record<string, unknown>;
			klarna?: {
				currency?: string;
				on_demand?: {
					average_amount?: number;
					maximum_amount?: number;
					minimum_amount?: number;
					purchase_interval?: 'day' | 'month' | 'week' | 'year';
					purchase_interval_count?: number;
				};
				preferred_locale?:
					| 'cs-CZ'
					| 'da-DK'
					| 'de-AT'
					| 'de-CH'
					| 'de-DE'
					| 'el-GR'
					| 'en-AT'
					| 'en-AU'
					| 'en-BE'
					| 'en-CA'
					| 'en-CH'
					| 'en-CZ'
					| 'en-DE'
					| 'en-DK'
					| 'en-ES'
					| 'en-FI'
					| 'en-FR'
					| 'en-GB'
					| 'en-GR'
					| 'en-IE'
					| 'en-IT'
					| 'en-NL'
					| 'en-NO'
					| 'en-NZ'
					| 'en-PL'
					| 'en-PT'
					| 'en-RO'
					| 'en-SE'
					| 'en-US'
					| 'es-ES'
					| 'es-US'
					| 'fi-FI'
					| 'fr-BE'
					| 'fr-CA'
					| 'fr-CH'
					| 'fr-FR'
					| 'it-CH'
					| 'it-IT'
					| 'nb-NO'
					| 'nl-BE'
					| 'nl-NL'
					| 'pl-PL'
					| 'pt-PT'
					| 'ro-RO'
					| 'sv-FI'
					| 'sv-SE';
				subscriptions?:
					| Array<{
							interval: 'day' | 'month' | 'week' | 'year';
							interval_count?: number;
							name?: string;
							next_billing: {
								amount: number;
								date: string;
							};
							reference: string;
					  }>
					| '';
			};
			link?: {
				persistent_token?: string;
			};
			paypal?: {
				billing_agreement_id?: string;
			};
			payto?: {
				mandate_options?: {
					amount?: number | '';
					amount_type?: '' | 'fixed' | 'maximum';
					end_date?: string | '';
					payment_schedule?:
						| ''
						| 'adhoc'
						| 'annual'
						| 'daily'
						| 'fortnightly'
						| 'monthly'
						| 'quarterly'
						| 'semi_annual'
						| 'weekly';
					payments_per_period?: number | '';
					purpose?:
						| ''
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
						| 'utility';
					start_date?: string | '';
				};
			};
			pix?: {
				mandate_options?: {
					amount?: number;
					amount_includes_iof?: 'always' | 'never';
					amount_type?: 'fixed' | 'maximum';
					currency?: string;
					end_date?: string;
					payment_schedule?:
						| 'halfyearly'
						| 'monthly'
						| 'quarterly'
						| 'weekly'
						| 'yearly';
					reference?: string;
					start_date?: string;
				};
			};
			sepa_debit?: {
				mandate_options?: {
					reference_prefix?: string | '';
				};
			};
			upi?: {
				mandate_options?: {
					amount?: number;
					amount_type?: 'fixed' | 'maximum';
					description?: string;
					end_date?: number;
				};
				setup_future_usage?: '' | 'none' | 'off_session' | 'on_session';
			};
			us_bank_account?: {
				financial_connections?: {
					filters?: {
						account_subcategories?: Array<'checking' | 'savings'>;
					};
					permissions?: Array<
						'balances' | 'ownership' | 'payment_method' | 'transactions'
					>;
					prefetch?: Array<'balances' | 'ownership' | 'transactions'>;
					return_url?: string;
				};
				mandate_options?: {
					collection_method?: '' | 'paper';
				};
				networks?: {
					requested?: Array<'ach' | 'us_domestic_wire'>;
				};
				verification_method?: 'automatic' | 'instant' | 'microdeposits';
			};
		};
		return_url?: string;
		single_use?: {
			amount: number;
			currency: string;
		};
		usage?: 'off_session' | 'on_session';
		use_stripe_sdk?: boolean;
	};
	'setupIntents.get': {
		client_secret?: string;
		expand?: Array<string>;
		intent: string;
	};
	'setupIntents.list': {
		attach_to_self?: boolean;
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		customer?: string;
		customer_account?: string;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		payment_method?: string;
		starting_after?: string;
	};
	'setupIntents.update': {
		intent: string;
		allowed_payment_method_types?:
			| Array<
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
			  >
			| '';
		attach_to_self?: boolean;
		customer?: string;
		customer_account?: string;
		description?: string;
		excluded_payment_method_types?:
			| Array<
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
			  >
			| '';
		expand?: Array<string>;
		flow_directions?: Array<'inbound' | 'outbound'>;
		metadata?: Record<string, string> | '';
		payment_method?: string;
		payment_method_configuration?: string;
		payment_method_data?: {
			acss_debit?: {
				account_number: string;
				institution_number: string;
				transit_number: string;
			};
			affirm?: Record<string, unknown>;
			afterpay_clearpay?: Record<string, unknown>;
			alipay?: Record<string, unknown>;
			allow_redisplay?: 'always' | 'limited' | 'unspecified';
			alma?: Record<string, unknown>;
			amazon_pay?: Record<string, unknown>;
			au_becs_debit?: {
				account_number: string;
				bsb_number: string;
			};
			bacs_debit?: {
				account_number?: string;
				sort_code?: string;
			};
			bancontact?: Record<string, unknown>;
			billie?: Record<string, unknown>;
			billing_details?: {
				address?:
					| {
							city?: string;
							country?: string;
							line1?: string;
							line2?: string;
							postal_code?: string;
							state?: string;
					  }
					| '';
				email?: string | '';
				name?: string | '';
				phone?: string | '';
				tax_id?: string;
			};
			bizum?: Record<string, unknown>;
			blik?: Record<string, unknown>;
			boleto?: {
				tax_id: string;
			};
			cashapp?: Record<string, unknown>;
			crypto?: Record<string, unknown>;
			customer_balance?: Record<string, unknown>;
			eps?: {
				bank?:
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
					| 'vr_bank_braunau';
			};
			fpx?: {
				account_holder_type?: 'company' | 'individual';
				bank:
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
					| 'uob';
			};
			giropay?: Record<string, unknown>;
			grabpay?: Record<string, unknown>;
			ideal?: {
				bank?:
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
					| 'yoursafe';
			};
			interac_present?: Record<string, unknown>;
			kakao_pay?: Record<string, unknown>;
			klarna?: {
				dob?: {
					day: number;
					month: number;
					year: number;
				};
			};
			konbini?: Record<string, unknown>;
			kr_card?: Record<string, unknown>;
			link?: Record<string, unknown>;
			mb_way?: Record<string, unknown>;
			metadata?: Record<string, string>;
			mobilepay?: Record<string, unknown>;
			multibanco?: Record<string, unknown>;
			naver_pay?: {
				funding?: 'card' | 'points';
			};
			nz_bank_account?: {
				account_holder_name?: string;
				account_number: string;
				bank_code: string;
				branch_code: string;
				reference?: string;
				suffix: string;
			};
			oxxo?: Record<string, unknown>;
			p24?: {
				bank?:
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
					| 'volkswagen_bank';
			};
			pay_by_bank?: Record<string, unknown>;
			payco?: Record<string, unknown>;
			paynow?: Record<string, unknown>;
			paypal?: Record<string, unknown>;
			paypay?: Record<string, unknown>;
			payto?: {
				account_number?: string;
				bsb_number?: string;
				pay_id?: string;
			};
			pix?: Record<string, unknown>;
			promptpay?: Record<string, unknown>;
			radar_options?: {
				session?: string;
			};
			revolut_pay?: Record<string, unknown>;
			samsung_pay?: Record<string, unknown>;
			satispay?: Record<string, unknown>;
			scalapay?: Record<string, unknown>;
			sepa_debit?: {
				iban: string;
			};
			sequra?: Record<string, unknown>;
			sofort?: {
				country: 'AT' | 'BE' | 'DE' | 'ES' | 'IT' | 'NL';
			};
			sunbit?: Record<string, unknown>;
			swish?: Record<string, unknown>;
			twint?: Record<string, unknown>;
			type:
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
				| 'zip';
			upi?: {
				mandate_options?: {
					amount?: number;
					amount_type?: 'fixed' | 'maximum';
					description?: string;
					end_date?: number;
				};
			};
			us_bank_account?: {
				account_holder_type?: 'company' | 'individual';
				account_number?: string;
				account_type?: 'checking' | 'savings';
				financial_connections_account?: string;
				routing_number?: string;
			};
			wechat_pay?: Record<string, unknown>;
			zip?: Record<string, unknown>;
		};
		payment_method_options?: {
			acss_debit?: {
				currency?: 'cad' | 'usd';
				mandate_options?: {
					custom_mandate_url?: string | '';
					default_for?: Array<'invoice' | 'subscription'>;
					interval_description?: string;
					payment_schedule?: 'combined' | 'interval' | 'sporadic';
					transaction_type?: 'business' | 'personal';
				};
				verification_method?: 'automatic' | 'instant' | 'microdeposits';
			};
			amazon_pay?: Record<string, unknown>;
			bacs_debit?: {
				mandate_options?: {
					reference_prefix?: string | '';
				};
			};
			bizum?: Record<string, unknown>;
			blik?: {
				code?: string;
				mandate_options?: {
					expires_at?: number;
				};
			};
			card?: {
				mandate_options?: {
					amount: number;
					amount_type: 'fixed' | 'maximum';
					currency: string;
					description?: string;
					end_date?: number;
					interval: 'day' | 'month' | 'sporadic' | 'week' | 'year';
					interval_count?: number;
					reference: string;
					start_date: number;
					supported_types?: Array<'india'>;
				};
				moto?: boolean;
				network?:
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
					| 'visa';
				request_three_d_secure?: 'any' | 'automatic' | 'challenge';
				setup_credential_usage?: 'installment' | 'recurring' | 'unscheduled';
				three_d_secure?: {
					ares_trans_status?: 'A' | 'C' | 'I' | 'N' | 'R' | 'U' | 'Y';
					cryptogram?: string;
					electronic_commerce_indicator?: '01' | '02' | '05' | '06' | '07';
					network_options?: {
						cartes_bancaires?: {
							cb_avalgo: '0' | '1' | '2' | '3' | '4' | 'A';
							cb_exemption?: string;
							cb_score?: number;
						};
					};
					requestor_challenge_indicator?: string;
					transaction_id?: string;
					version?: '1.0.2' | '2.1.0' | '2.2.0' | '2.3.0' | '2.3.1';
				};
			};
			card_present?: Record<string, unknown>;
			klarna?: {
				currency?: string;
				on_demand?: {
					average_amount?: number;
					maximum_amount?: number;
					minimum_amount?: number;
					purchase_interval?: 'day' | 'month' | 'week' | 'year';
					purchase_interval_count?: number;
				};
				preferred_locale?:
					| 'cs-CZ'
					| 'da-DK'
					| 'de-AT'
					| 'de-CH'
					| 'de-DE'
					| 'el-GR'
					| 'en-AT'
					| 'en-AU'
					| 'en-BE'
					| 'en-CA'
					| 'en-CH'
					| 'en-CZ'
					| 'en-DE'
					| 'en-DK'
					| 'en-ES'
					| 'en-FI'
					| 'en-FR'
					| 'en-GB'
					| 'en-GR'
					| 'en-IE'
					| 'en-IT'
					| 'en-NL'
					| 'en-NO'
					| 'en-NZ'
					| 'en-PL'
					| 'en-PT'
					| 'en-RO'
					| 'en-SE'
					| 'en-US'
					| 'es-ES'
					| 'es-US'
					| 'fi-FI'
					| 'fr-BE'
					| 'fr-CA'
					| 'fr-CH'
					| 'fr-FR'
					| 'it-CH'
					| 'it-IT'
					| 'nb-NO'
					| 'nl-BE'
					| 'nl-NL'
					| 'pl-PL'
					| 'pt-PT'
					| 'ro-RO'
					| 'sv-FI'
					| 'sv-SE';
				subscriptions?:
					| Array<{
							interval: 'day' | 'month' | 'week' | 'year';
							interval_count?: number;
							name?: string;
							next_billing: {
								amount: number;
								date: string;
							};
							reference: string;
					  }>
					| '';
			};
			link?: {
				persistent_token?: string;
			};
			paypal?: {
				billing_agreement_id?: string;
			};
			payto?: {
				mandate_options?: {
					amount?: number | '';
					amount_type?: '' | 'fixed' | 'maximum';
					end_date?: string | '';
					payment_schedule?:
						| ''
						| 'adhoc'
						| 'annual'
						| 'daily'
						| 'fortnightly'
						| 'monthly'
						| 'quarterly'
						| 'semi_annual'
						| 'weekly';
					payments_per_period?: number | '';
					purpose?:
						| ''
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
						| 'utility';
					start_date?: string | '';
				};
			};
			pix?: {
				mandate_options?: {
					amount?: number;
					amount_includes_iof?: 'always' | 'never';
					amount_type?: 'fixed' | 'maximum';
					currency?: string;
					end_date?: string;
					payment_schedule?:
						| 'halfyearly'
						| 'monthly'
						| 'quarterly'
						| 'weekly'
						| 'yearly';
					reference?: string;
					start_date?: string;
				};
			};
			sepa_debit?: {
				mandate_options?: {
					reference_prefix?: string | '';
				};
			};
			upi?: {
				mandate_options?: {
					amount?: number;
					amount_type?: 'fixed' | 'maximum';
					description?: string;
					end_date?: number;
				};
				setup_future_usage?: '' | 'none' | 'off_session' | 'on_session';
			};
			us_bank_account?: {
				financial_connections?: {
					filters?: {
						account_subcategories?: Array<'checking' | 'savings'>;
					};
					permissions?: Array<
						'balances' | 'ownership' | 'payment_method' | 'transactions'
					>;
					prefetch?: Array<'balances' | 'ownership' | 'transactions'>;
					return_url?: string;
				};
				mandate_options?: {
					collection_method?: '' | 'paper';
				};
				networks?: {
					requested?: Array<'ach' | 'us_domestic_wire'>;
				};
				verification_method?: 'automatic' | 'instant' | 'microdeposits';
			};
		};
	};
	'setupIntents.verifyMicrodeposits': {
		intent: string;
		amounts?: Array<number>;
		descriptor_code?: string;
		expand?: Array<string>;
	};
	'shippingRates.create': {
		delivery_estimate?: {
			maximum?: {
				unit: 'business_day' | 'day' | 'hour' | 'month' | 'week';
				value: number;
			};
			minimum?: {
				unit: 'business_day' | 'day' | 'hour' | 'month' | 'week';
				value: number;
			};
		};
		display_name: string;
		expand?: Array<string>;
		fixed_amount?: {
			amount: number;
			currency: string;
			currency_options?: Record<
				string,
				{
					amount: number;
					tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
				}
			>;
		};
		metadata?: Record<string, string>;
		tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
		tax_code?: string;
		type?: 'fixed_amount';
	};
	'shippingRates.get': {
		expand?: Array<string>;
		shipping_rate_token: string;
	};
	'shippingRates.list': {
		active?: boolean;
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		currency?: string;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
	};
	'shippingRates.update': {
		shipping_rate_token: string;
		active?: boolean;
		expand?: Array<string>;
		fixed_amount?: {
			currency_options?: Record<
				string,
				{
					amount?: number;
					tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
				}
			>;
		};
		metadata?: Record<string, string> | '';
		tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
	};
	'sigma.scheduledQueryRuns.get': {
		expand?: Array<string>;
		scheduled_query_run: string;
	};
	'sigma.scheduledQueryRuns.list': {
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
	};
	'sources.sourceTransactions': {
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		source: string;
		starting_after?: string;
	};
	'sources.update': {
		source: string;
		amount?: number;
		expand?: Array<string>;
		mandate?: {
			acceptance?: {
				date?: number;
				ip?: string;
				offline?: {
					contact_email: string;
				};
				online?: {
					date?: number;
					ip?: string;
					user_agent?: string;
				};
				status: 'accepted' | 'pending' | 'refused' | 'revoked';
				type?: 'offline' | 'online';
				user_agent?: string;
			};
			amount?: number | '';
			currency?: string;
			interval?: 'one_time' | 'scheduled' | 'variable';
			notification_method?:
				| 'deprecated_none'
				| 'email'
				| 'manual'
				| 'none'
				| 'stripe_email';
		};
		metadata?: Record<string, string> | '';
		owner?: {
			address?: {
				city?: string;
				country?: string;
				line1?: string;
				line2?: string;
				postal_code?: string;
				state?: string;
			};
			email?: string;
			name?: string;
			phone?: string;
		};
		source_order?: {
			items?: Array<{
				amount?: number;
				currency?: string;
				description?: string;
				parent?: string;
				quantity?: number;
				type?: 'discount' | 'shipping' | 'sku' | 'tax';
			}>;
			shipping?: {
				address: {
					city?: string;
					country?: string;
					line1: string;
					line2?: string;
					postal_code?: string;
					state?: string;
				};
				carrier?: string;
				name?: string;
				phone?: string;
				tracking_number?: string;
			};
		};
	};
	'sources.verify': {
		source: string;
		expand?: Array<string>;
		values: Array<string>;
	};
	'subscriptionItems.create': {
		billing_thresholds?:
			| {
					usage_gte: number;
			  }
			| '';
		current_trial?: {
			trial_offer: string;
		};
		discounts?:
			| Array<{
					coupon?: string;
					discount?: string;
					promotion_code?: string;
			  }>
			| '';
		expand?: Array<string>;
		metadata?: Record<string, string>;
		payment_behavior?:
			| 'allow_incomplete'
			| 'default_incomplete'
			| 'error_if_incomplete'
			| 'pending_if_incomplete';
		plan?: string;
		price?: string;
		price_data?: {
			currency: string;
			product: string;
			recurring: {
				interval: 'day' | 'month' | 'week' | 'year';
				interval_count?: number;
			};
			tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
			unit_amount?: number;
			unit_amount_decimal?: string;
		};
		proration_behavior?: 'always_invoice' | 'create_prorations' | 'none';
		proration_date?: number;
		quantity?: number;
		subscription: string;
		tax_rates?: Array<string> | '';
	};
	'subscriptionItems.delete': {
		item: string;
		clear_usage?: boolean;
		payment_behavior?:
			| 'allow_incomplete'
			| 'default_incomplete'
			| 'error_if_incomplete'
			| 'pending_if_incomplete';
		proration_behavior?: 'always_invoice' | 'create_prorations' | 'none';
		proration_date?: number;
	};
	'subscriptionItems.get': {
		expand?: Array<string>;
		item: string;
	};
	'subscriptionItems.list': {
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
		subscription: string;
	};
	'subscriptionItems.update': {
		item: string;
		billing_thresholds?:
			| {
					usage_gte: number;
			  }
			| '';
		current_trial?: {
			trial_offer: string;
		};
		discounts?:
			| Array<{
					coupon?: string;
					discount?: string;
					promotion_code?: string;
			  }>
			| '';
		expand?: Array<string>;
		metadata?: Record<string, string> | '';
		off_session?: boolean;
		payment_behavior?:
			| 'allow_incomplete'
			| 'default_incomplete'
			| 'error_if_incomplete'
			| 'pending_if_incomplete';
		plan?: string;
		price?: string;
		price_data?: {
			currency: string;
			product: string;
			recurring: {
				interval: 'day' | 'month' | 'week' | 'year';
				interval_count?: number;
			};
			tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
			unit_amount?: number;
			unit_amount_decimal?: string;
		};
		proration_behavior?: 'always_invoice' | 'create_prorations' | 'none';
		proration_date?: number;
		quantity?: number;
		tax_rates?: Array<string> | '';
	};
	'subscriptionSchedules.cancel': {
		schedule: string;
		expand?: Array<string>;
		invoice_now?: boolean;
		prorate?: boolean;
	};
	'subscriptionSchedules.create': {
		billing_mode?: {
			flexible?: {
				proration_discounts?: 'included' | 'itemized';
			};
			type: 'classic' | 'flexible';
		};
		customer?: string;
		customer_account?: string;
		default_settings?: {
			application_fee_percent?: number;
			automatic_tax?: {
				enabled: boolean;
				liability?: {
					account?: string;
					type: 'account' | 'self';
				};
			};
			billing_cycle_anchor?: 'automatic' | 'phase_start';
			billing_thresholds?:
				| {
						amount_gte?: number;
						reset_billing_cycle_anchor?: boolean;
				  }
				| '';
			collection_method?: 'charge_automatically' | 'send_invoice';
			default_payment_method?: string;
			description?: string | '';
			invoice_settings?: {
				account_tax_ids?: Array<string> | '';
				custom_fields?:
					| Array<{
							name: string;
							value: string;
					  }>
					| '';
				days_until_due?: number;
				description?: string | '';
				footer?: string | '';
				issuer?: {
					account?: string;
					type: 'account' | 'self';
				};
			};
			on_behalf_of?: string | '';
			transfer_data?:
				| {
						amount_percent?: number;
						destination: string;
				  }
				| '';
		};
		end_behavior?: 'cancel' | 'none' | 'release' | 'renew';
		expand?: Array<string>;
		from_subscription?: string;
		metadata?: Record<string, string> | '';
		pause_schedules?: Array<{
			key?: string;
			pause?: {
				pause_at: {
					timestamp?: number;
					type: 'now' | 'timestamp';
				};
				settings?: {
					bill_for?: {
						outstanding_usage_through?: {
							type?: 'none' | 'pause_at';
						};
						unused_time_from?: {
							type?: 'item_current_period_start' | 'none' | 'pause_at';
						};
					};
					invoicing_behavior?: 'invoice' | 'pending_invoice_item';
					type?: 'subscription';
				};
			};
			resume?: {
				resume_at: {
					duration?: {
						interval: 'day' | 'month' | 'week' | 'year';
						interval_count?: number;
					};
					timestamp?: number;
					type: 'duration' | 'now' | 'timestamp';
				};
				settings?: {
					billing_cycle_anchor?: 'resume_at' | 'unchanged';
					payment_behavior?:
						| 'resume_on_payment_attempt'
						| 'resume_on_payment_success';
					proration_behavior?: 'always_invoice' | 'create_prorations' | 'none';
				};
			};
		}>;
		phases?: Array<{
			add_invoice_items?: Array<{
				discountable?: boolean;
				discounts?: Array<{
					coupon?: string;
					discount?: string;
					promotion_code?: string;
				}>;
				metadata?: Record<string, string>;
				period?: {
					end: {
						timestamp?: number;
						type: 'min_item_period_end' | 'phase_end' | 'timestamp';
					};
					start: {
						timestamp?: number;
						type: 'max_item_period_start' | 'phase_start' | 'timestamp';
					};
				};
				price?: string;
				price_data?: {
					currency: string;
					product: string;
					tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
					unit_amount?: number;
					unit_amount_decimal?: string;
				};
				quantity?: number;
				tax_rates?: Array<string> | '';
			}>;
			application_fee_percent?: number;
			automatic_tax?: {
				enabled: boolean;
				liability?: {
					account?: string;
					type: 'account' | 'self';
				};
			};
			billing_cycle_anchor?: 'automatic' | 'phase_start';
			billing_thresholds?:
				| {
						amount_gte?: number;
						reset_billing_cycle_anchor?: boolean;
				  }
				| '';
			collection_method?: 'charge_automatically' | 'send_invoice';
			currency?: string;
			default_payment_method?: string;
			default_tax_rates?: Array<string> | '';
			description?: string | '';
			discounts?:
				| Array<{
						coupon?: string;
						discount?: string;
						promotion_code?: string;
				  }>
				| '';
			duration?: {
				interval: 'day' | 'month' | 'week' | 'year';
				interval_count?: number;
			};
			end_date?: number;
			invoice_settings?: {
				account_tax_ids?: Array<string> | '';
				custom_fields?:
					| Array<{
							name: string;
							value: string;
					  }>
					| '';
				days_until_due?: number;
				description?: string | '';
				footer?: string | '';
				issuer?: {
					account?: string;
					type: 'account' | 'self';
				};
			};
			items: Array<{
				billing_thresholds?:
					| {
							usage_gte: number;
					  }
					| '';
				discounts?:
					| Array<{
							coupon?: string;
							discount?: string;
							promotion_code?: string;
					  }>
					| '';
				metadata?: Record<string, string>;
				plan?: string;
				price?: string;
				price_data?: {
					currency: string;
					product: string;
					recurring: {
						interval: 'day' | 'month' | 'week' | 'year';
						interval_count?: number;
					};
					tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
					unit_amount?: number;
					unit_amount_decimal?: string;
				};
				quantity?: number;
				tax_rates?: Array<string> | '';
			}>;
			metadata?: Record<string, string>;
			on_behalf_of?: string;
			proration_behavior?: 'always_invoice' | 'create_prorations' | 'none';
			transfer_data?: {
				amount_percent?: number;
				destination: string;
			};
			trial?: boolean;
			trial_end?: number;
		}>;
		start_date?: number | 'now';
	};
	'subscriptionSchedules.get': {
		expand?: Array<string>;
		schedule: string;
	};
	'subscriptionSchedules.list': {
		canceled_at?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		completed_at?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		customer?: string;
		customer_account?: string;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		released_at?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		scheduled?: boolean;
		starting_after?: string;
	};
	'subscriptionSchedules.release': {
		schedule: string;
		expand?: Array<string>;
		preserve_cancel_date?: boolean;
	};
	'subscriptionSchedules.update': {
		schedule: string;
		default_settings?: {
			application_fee_percent?: number;
			automatic_tax?: {
				enabled: boolean;
				liability?: {
					account?: string;
					type: 'account' | 'self';
				};
			};
			billing_cycle_anchor?: 'automatic' | 'phase_start';
			billing_thresholds?:
				| {
						amount_gte?: number;
						reset_billing_cycle_anchor?: boolean;
				  }
				| '';
			collection_method?: 'charge_automatically' | 'send_invoice';
			default_payment_method?: string;
			description?: string | '';
			invoice_settings?: {
				account_tax_ids?: Array<string> | '';
				custom_fields?:
					| Array<{
							name: string;
							value: string;
					  }>
					| '';
				days_until_due?: number;
				description?: string | '';
				footer?: string | '';
				issuer?: {
					account?: string;
					type: 'account' | 'self';
				};
			};
			on_behalf_of?: string | '';
			transfer_data?:
				| {
						amount_percent?: number;
						destination: string;
				  }
				| '';
		};
		end_behavior?: 'cancel' | 'none' | 'release' | 'renew';
		expand?: Array<string>;
		metadata?: Record<string, string> | '';
		pause_schedules?:
			| Array<{
					key?: string;
					pause?: {
						pause_at?: {
							timestamp?: number;
							type: 'now' | 'timestamp';
						};
						settings?: {
							bill_for?: {
								outstanding_usage_through?: {
									type?: 'none' | 'pause_at';
								};
								unused_time_from?: {
									type?: 'item_current_period_start' | 'none' | 'pause_at';
								};
							};
							invoicing_behavior?: 'invoice' | 'pending_invoice_item';
							type?: 'subscription';
						};
					};
					resume?:
						| {
								resume_at?: {
									duration?: {
										interval: 'day' | 'month' | 'week' | 'year';
										interval_count?: number;
									};
									timestamp?: number;
									type: 'duration' | 'now' | 'timestamp';
								};
								settings?: {
									billing_cycle_anchor?: 'resume_at' | 'unchanged';
									payment_behavior?:
										| 'resume_on_payment_attempt'
										| 'resume_on_payment_success';
									proration_behavior?:
										| 'always_invoice'
										| 'create_prorations'
										| 'none';
								};
						  }
						| '';
			  }>
			| '';
		phases?: Array<{
			add_invoice_items?: Array<{
				discountable?: boolean;
				discounts?: Array<{
					coupon?: string;
					discount?: string;
					promotion_code?: string;
				}>;
				metadata?: Record<string, string>;
				period?: {
					end: {
						timestamp?: number;
						type: 'min_item_period_end' | 'phase_end' | 'timestamp';
					};
					start: {
						timestamp?: number;
						type: 'max_item_period_start' | 'phase_start' | 'timestamp';
					};
				};
				price?: string;
				price_data?: {
					currency: string;
					product: string;
					tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
					unit_amount?: number;
					unit_amount_decimal?: string;
				};
				quantity?: number;
				tax_rates?: Array<string> | '';
			}>;
			application_fee_percent?: number;
			automatic_tax?: {
				enabled: boolean;
				liability?: {
					account?: string;
					type: 'account' | 'self';
				};
			};
			billing_cycle_anchor?: 'automatic' | 'phase_start';
			billing_thresholds?:
				| {
						amount_gte?: number;
						reset_billing_cycle_anchor?: boolean;
				  }
				| '';
			collection_method?: 'charge_automatically' | 'send_invoice';
			currency?: string;
			default_payment_method?: string;
			default_tax_rates?: Array<string> | '';
			description?: string | '';
			discounts?:
				| Array<{
						coupon?: string;
						discount?: string;
						promotion_code?: string;
				  }>
				| '';
			duration?: {
				interval: 'day' | 'month' | 'week' | 'year';
				interval_count?: number;
			};
			end_date?: number | 'now';
			invoice_settings?: {
				account_tax_ids?: Array<string> | '';
				custom_fields?:
					| Array<{
							name: string;
							value: string;
					  }>
					| '';
				days_until_due?: number;
				description?: string | '';
				footer?: string | '';
				issuer?: {
					account?: string;
					type: 'account' | 'self';
				};
			};
			items: Array<{
				billing_thresholds?:
					| {
							usage_gte: number;
					  }
					| '';
				discounts?:
					| Array<{
							coupon?: string;
							discount?: string;
							promotion_code?: string;
					  }>
					| '';
				metadata?: Record<string, string>;
				plan?: string;
				price?: string;
				price_data?: {
					currency: string;
					product: string;
					recurring: {
						interval: 'day' | 'month' | 'week' | 'year';
						interval_count?: number;
					};
					tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
					unit_amount?: number;
					unit_amount_decimal?: string;
				};
				quantity?: number;
				tax_rates?: Array<string> | '';
			}>;
			metadata?: Record<string, string>;
			on_behalf_of?: string;
			proration_behavior?: 'always_invoice' | 'create_prorations' | 'none';
			start_date?: number | 'now';
			transfer_data?: {
				amount_percent?: number;
				destination: string;
			};
			trial?: boolean;
			trial_end?: number | 'now';
		}>;
		proration_behavior?: 'always_invoice' | 'create_prorations' | 'none';
	};
	'subscriptions.cancel': {
		subscription_exposed_id: string;
		cancellation_details?: {
			comment?: string | '';
			feedback?:
				| ''
				| 'customer_service'
				| 'low_quality'
				| 'missing_features'
				| 'other'
				| 'switched_service'
				| 'too_complex'
				| 'too_expensive'
				| 'unused';
			feedback_option?: string;
		};
		expand?: Array<string>;
		invoice_now?: boolean;
		prorate?: boolean;
	};
	'subscriptions.create': {
		add_invoice_items?: Array<{
			discountable?: boolean;
			discounts?: Array<{
				coupon?: string;
				discount?: string;
				promotion_code?: string;
			}>;
			metadata?: Record<string, string>;
			period?: {
				end: {
					timestamp?: number;
					type: 'min_item_period_end' | 'timestamp';
				};
				start: {
					timestamp?: number;
					type: 'max_item_period_start' | 'now' | 'timestamp';
				};
			};
			price?: string;
			price_data?: {
				currency: string;
				product: string;
				tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
				unit_amount?: number;
				unit_amount_decimal?: string;
			};
			quantity?: number;
			tax_rates?: Array<string> | '';
		}>;
		application_fee_percent?: number | '';
		automatic_tax?: {
			enabled: boolean;
			liability?: {
				account?: string;
				type: 'account' | 'self';
			};
		};
		backdate_start_date?: number;
		billing_cycle_anchor?: number;
		billing_cycle_anchor_config?: {
			day_of_month: number;
			hour?: number;
			minute?: number;
			month?: number;
			second?: number;
		};
		billing_mode?: {
			flexible?: {
				proration_discounts?: 'included' | 'itemized';
			};
			type: 'classic' | 'flexible';
		};
		billing_schedules?: Array<{
			applies_to?: Array<{
				price?: string;
				type: 'price';
			}>;
			bill_until: {
				duration?: {
					interval: 'day' | 'month' | 'week' | 'year';
					interval_count?: number;
				};
				timestamp?: number;
				type: 'duration' | 'timestamp';
			};
			key?: string;
		}>;
		billing_thresholds?:
			| {
					amount_gte?: number;
					reset_billing_cycle_anchor?: boolean;
			  }
			| '';
		cancel_at?:
			| number
			| ('max_billed_until' | 'max_period_end' | 'min_period_end');
		cancel_at_period_end?: boolean;
		collection_method?: 'charge_automatically' | 'send_invoice';
		currency?: string;
		customer?: string;
		customer_account?: string;
		days_until_due?: number;
		default_payment_method?: string;
		default_source?: string;
		default_tax_rates?: Array<string> | '';
		description?: string;
		discounts?:
			| Array<{
					coupon?: string;
					discount?: string;
					promotion_code?: string;
			  }>
			| '';
		expand?: Array<string>;
		invoice_settings?: {
			account_tax_ids?: Array<string> | '';
			custom_fields?:
				| Array<{
						name: string;
						value: string;
				  }>
				| '';
			description?: string;
			footer?: string;
			issuer?: {
				account?: string;
				type: 'account' | 'self';
			};
		};
		items?: Array<{
			billing_thresholds?:
				| {
						usage_gte: number;
				  }
				| '';
			current_trial?: {
				trial_offer: string;
			};
			discounts?:
				| Array<{
						coupon?: string;
						discount?: string;
						promotion_code?: string;
				  }>
				| '';
			metadata?: Record<string, string>;
			plan?: string;
			price?: string;
			price_data?: {
				currency: string;
				product: string;
				recurring: {
					interval: 'day' | 'month' | 'week' | 'year';
					interval_count?: number;
				};
				tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
				unit_amount?: number;
				unit_amount_decimal?: string;
			};
			quantity?: number;
			tax_rates?: Array<string> | '';
		}>;
		metadata?: Record<string, string> | '';
		off_session?: boolean;
		on_behalf_of?: string | '';
		payment_behavior?:
			| 'allow_incomplete'
			| 'default_incomplete'
			| 'error_if_incomplete'
			| 'pending_if_incomplete';
		payment_settings?: {
			payment_method_options?: {
				acss_debit?:
					| {
							mandate_options?: {
								transaction_type?: 'business' | 'personal';
							};
							verification_method?: 'automatic' | 'instant' | 'microdeposits';
					  }
					| '';
				bancontact?:
					| {
							preferred_language?: 'de' | 'en' | 'fr' | 'nl';
					  }
					| '';
				billie?:
					| {
							company_details?:
								| {
										registered_address?:
											| {
													city?: string;
													country?: string;
													line1?: string;
													line2?: string;
													postal_code?: string;
													state?: string;
											  }
											| '';
										registered_name?: string;
										registration_number?: string;
										registration_type?:
											| ''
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
											| 'uk_crn';
										vat?: string;
								  }
								| '';
					  }
					| '';
				blik?:
					| {
							mandate_options?: {
								expires_at?: number;
							};
					  }
					| '';
				card?:
					| {
							mandate_options?: {
								amount?: number;
								amount_type?: 'fixed' | 'maximum';
								description?: string;
							};
							network?:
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
								| 'visa';
							request_three_d_secure?: 'any' | 'automatic' | 'challenge';
					  }
					| '';
				customer_balance?:
					| {
							bank_transfer?: {
								eu_bank_transfer?: {
									country: string;
								};
								type?: string;
							};
							funding_type?: string;
					  }
					| '';
				konbini?: Record<string, unknown> | '';
				payto?:
					| {
							mandate_options?: {
								amount?: number;
								purpose?:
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
									| 'utility';
							};
					  }
					| '';
				pix?:
					| {
							expires_after_seconds?: number;
							mandate_options?: {
								amount?: number;
								amount_includes_iof?: 'always' | 'never';
								end_date?: string;
								payment_schedule?:
									| 'halfyearly'
									| 'monthly'
									| 'quarterly'
									| 'weekly'
									| 'yearly';
							};
					  }
					| '';
				sepa_debit?: Record<string, unknown> | '';
				upi?:
					| {
							mandate_options?: {
								amount?: number;
								amount_type?: 'fixed' | 'maximum';
								description?: string;
								end_date?: number;
							};
					  }
					| '';
				us_bank_account?:
					| {
							financial_connections?: {
								filters?: {
									account_subcategories?: Array<'checking' | 'savings'>;
								};
								permissions?: Array<
									'balances' | 'ownership' | 'payment_method' | 'transactions'
								>;
								prefetch?: Array<'balances' | 'ownership' | 'transactions'>;
							};
							verification_method?: 'automatic' | 'instant' | 'microdeposits';
					  }
					| '';
			};
			payment_method_types?:
				| Array<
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
				  >
				| '';
			save_default_payment_method?: 'off' | 'on_subscription';
		};
		pending_invoice_item_interval?:
			| {
					interval: 'day' | 'month' | 'week' | 'year';
					interval_count?: number;
			  }
			| '';
		proration_behavior?: 'always_invoice' | 'create_prorations' | 'none';
		transfer_data?: {
			amount_percent?: number;
			destination: string;
		};
		trial_end?: 'now' | number;
		trial_from_plan?: boolean;
		trial_period_days?: number;
		trial_settings?: {
			end_behavior: {
				billing_cycle_anchor?: 'now' | 'unchanged';
				missing_payment_method?: 'cancel' | 'create_invoice' | 'pause';
			};
		};
	};
	'subscriptions.deleteDiscount': {
		subscription_exposed_id: string;
	};
	'subscriptions.get': {
		expand?: Array<string>;
		subscription_exposed_id: string;
	};
	'subscriptions.list': {
		automatic_tax?: {
			enabled: boolean;
		};
		collection_method?: 'charge_automatically' | 'send_invoice';
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		current_period_end?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		current_period_start?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		customer?: string;
		customer_account?: string;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		plan?: string;
		price?: string;
		starting_after?: string;
		status?:
			| 'active'
			| 'all'
			| 'canceled'
			| 'ended'
			| 'incomplete'
			| 'incomplete_expired'
			| 'past_due'
			| 'paused'
			| 'trialing'
			| 'unpaid';
		test_clock?: string;
	};
	'subscriptions.migrate': {
		subscription: string;
		billing_mode: {
			flexible?: {
				proration_discounts?: 'included' | 'itemized';
			};
			type: 'flexible';
		};
		expand?: Array<string>;
	};
	'subscriptions.pause': {
		subscription: string;
		bill_for?: {
			outstanding_usage_through?: {
				type: 'none' | 'now';
			};
			unused_time_from?: {
				type: 'item_current_period_start' | 'none' | 'now';
			};
		};
		expand?: Array<string>;
		invoicing_behavior?: 'invoice' | 'pending_invoice_item';
		type?: 'subscription';
	};
	'subscriptions.resume': {
		subscription: string;
		billing_cycle_anchor?: {
			type: 'now' | 'unchanged';
		};
		expand?: Array<string>;
		payment_behavior?:
			| 'resume_on_payment_attempt'
			| 'resume_on_payment_success';
		proration_behavior?: 'always_invoice' | 'create_prorations' | 'none';
		proration_date?: number;
	};
	'subscriptions.search': {
		expand?: Array<string>;
		limit?: number;
		page?: string;
		query: string;
	};
	'subscriptions.update': {
		subscription_exposed_id: string;
		add_invoice_items?: Array<{
			discountable?: boolean;
			discounts?: Array<{
				coupon?: string;
				discount?: string;
				promotion_code?: string;
			}>;
			metadata?: Record<string, string>;
			period?: {
				end: {
					timestamp?: number;
					type: 'min_item_period_end' | 'timestamp';
				};
				start: {
					timestamp?: number;
					type: 'max_item_period_start' | 'now' | 'timestamp';
				};
			};
			price?: string;
			price_data?: {
				currency: string;
				product: string;
				tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
				unit_amount?: number;
				unit_amount_decimal?: string;
			};
			quantity?: number;
			tax_rates?: Array<string> | '';
		}>;
		application_fee_percent?: number | '';
		automatic_tax?: {
			enabled: boolean;
			liability?: {
				account?: string;
				type: 'account' | 'self';
			};
		};
		billing_cycle_anchor?: {
			type: 'now' | 'unchanged';
		};
		billing_schedules?:
			| Array<{
					applies_to?: Array<{
						price?: string;
						type: 'price';
					}>;
					bill_until?: {
						duration?: {
							interval: 'day' | 'month' | 'week' | 'year';
							interval_count?: number;
						};
						timestamp?: number;
						type: 'duration' | 'timestamp';
					};
					key?: string;
			  }>
			| '';
		billing_thresholds?:
			| {
					amount_gte?: number;
					reset_billing_cycle_anchor?: boolean;
			  }
			| '';
		cancel_at?:
			| number
			| ''
			| ('max_billed_until' | 'max_period_end' | 'min_period_end');
		cancel_at_period_end?: boolean;
		cancellation_details?: {
			comment?: string | '';
			feedback?:
				| ''
				| 'customer_service'
				| 'low_quality'
				| 'missing_features'
				| 'other'
				| 'switched_service'
				| 'too_complex'
				| 'too_expensive'
				| 'unused';
			feedback_option?: string;
		};
		collection_method?: 'charge_automatically' | 'send_invoice';
		days_until_due?: number;
		default_payment_method?: string;
		default_source?: string | '';
		default_tax_rates?: Array<string> | '';
		description?: string | '';
		discounts?:
			| Array<{
					coupon?: string;
					discount?: string;
					promotion_code?: string;
			  }>
			| '';
		expand?: Array<string>;
		invoice_settings?: {
			account_tax_ids?: Array<string> | '';
			custom_fields?:
				| Array<{
						name: string;
						value: string;
				  }>
				| '';
			description?: string | '';
			footer?: string | '';
			issuer?: {
				account?: string;
				type: 'account' | 'self';
			};
		};
		items?: Array<{
			billing_thresholds?:
				| {
						usage_gte: number;
				  }
				| '';
			clear_usage?: boolean;
			current_trial?: {
				trial_offer: string;
			};
			deleted?: boolean;
			discounts?:
				| Array<{
						coupon?: string;
						discount?: string;
						promotion_code?: string;
				  }>
				| '';
			id?: string;
			metadata?: Record<string, string> | '';
			plan?: string;
			price?: string;
			price_data?: {
				currency: string;
				product: string;
				recurring: {
					interval: 'day' | 'month' | 'week' | 'year';
					interval_count?: number;
				};
				tax_behavior?: 'exclusive' | 'inclusive' | 'unspecified';
				unit_amount?: number;
				unit_amount_decimal?: string;
			};
			quantity?: number;
			tax_rates?: Array<string> | '';
		}>;
		metadata?: Record<string, string> | '';
		off_session?: boolean;
		on_behalf_of?: string | '';
		pause_collection?:
			| {
					behavior: 'keep_as_draft' | 'mark_uncollectible' | 'void';
					resumes_at?: number;
			  }
			| '';
		payment_behavior?:
			| 'allow_incomplete'
			| 'default_incomplete'
			| 'error_if_incomplete'
			| 'pending_if_incomplete';
		payment_settings?: {
			payment_method_options?: {
				acss_debit?:
					| {
							mandate_options?: {
								transaction_type?: 'business' | 'personal';
							};
							verification_method?: 'automatic' | 'instant' | 'microdeposits';
					  }
					| '';
				bancontact?:
					| {
							preferred_language?: 'de' | 'en' | 'fr' | 'nl';
					  }
					| '';
				billie?:
					| {
							company_details?:
								| {
										registered_address?:
											| {
													city?: string;
													country?: string;
													line1?: string;
													line2?: string;
													postal_code?: string;
													state?: string;
											  }
											| '';
										registered_name?: string;
										registration_number?: string;
										registration_type?:
											| ''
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
											| 'uk_crn';
										vat?: string;
								  }
								| '';
					  }
					| '';
				blik?:
					| {
							mandate_options?: {
								expires_at?: number;
							};
					  }
					| '';
				card?:
					| {
							mandate_options?: {
								amount?: number;
								amount_type?: 'fixed' | 'maximum';
								description?: string;
							};
							network?:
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
								| 'visa';
							request_three_d_secure?: 'any' | 'automatic' | 'challenge';
					  }
					| '';
				customer_balance?:
					| {
							bank_transfer?: {
								eu_bank_transfer?: {
									country: string;
								};
								type?: string;
							};
							funding_type?: string;
					  }
					| '';
				konbini?: Record<string, unknown> | '';
				payto?:
					| {
							mandate_options?: {
								amount?: number;
								purpose?:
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
									| 'utility';
							};
					  }
					| '';
				pix?:
					| {
							expires_after_seconds?: number;
							mandate_options?: {
								amount?: number;
								amount_includes_iof?: 'always' | 'never';
								end_date?: string;
								payment_schedule?:
									| 'halfyearly'
									| 'monthly'
									| 'quarterly'
									| 'weekly'
									| 'yearly';
							};
					  }
					| '';
				sepa_debit?: Record<string, unknown> | '';
				upi?:
					| {
							mandate_options?: {
								amount?: number;
								amount_type?: 'fixed' | 'maximum';
								description?: string;
								end_date?: number;
							};
					  }
					| '';
				us_bank_account?:
					| {
							financial_connections?: {
								filters?: {
									account_subcategories?: Array<'checking' | 'savings'>;
								};
								permissions?: Array<
									'balances' | 'ownership' | 'payment_method' | 'transactions'
								>;
								prefetch?: Array<'balances' | 'ownership' | 'transactions'>;
							};
							verification_method?: 'automatic' | 'instant' | 'microdeposits';
					  }
					| '';
			};
			payment_method_types?:
				| Array<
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
				  >
				| '';
			save_default_payment_method?: 'off' | 'on_subscription';
		};
		pending_invoice_item_interval?:
			| {
					interval: 'day' | 'month' | 'week' | 'year';
					interval_count?: number;
			  }
			| '';
		proration_behavior?: 'always_invoice' | 'create_prorations' | 'none';
		proration_date?: number;
		transfer_data?:
			| {
					amount_percent?: number;
					destination: string;
			  }
			| '';
		trial_end?: 'now' | number;
		trial_from_plan?: boolean;
		trial_settings?: {
			end_behavior: {
				billing_cycle_anchor?: 'now' | 'unchanged';
				missing_payment_method?: 'cancel' | 'create_invoice' | 'pause';
			};
		};
	};
	'tax.associations.find': {
		expand?: Array<string>;
		payment_intent: string;
	};
	'tax.calculations.create': {
		currency: string;
		customer?: string;
		customer_details?: {
			address?: {
				city?: string | '';
				country: string;
				line1?: string | '';
				line2?: string | '';
				postal_code?: string | '';
				state?: string | '';
			};
			address_source?: 'billing' | 'shipping';
			ip_address?: string;
			tax_ids?: Array<{
				type:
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
					| 'us_ein'
					| 'uy_ruc'
					| 'uz_tin'
					| 'uz_vat'
					| 've_rif'
					| 'vn_tin'
					| 'za_vat'
					| 'zm_tin'
					| 'zw_tin';
				value: string;
			}>;
			taxability_override?: 'customer_exempt' | 'none' | 'reverse_charge';
		};
		expand?: Array<string>;
		line_items: Array<{
			amount: number;
			metadata?: Record<string, string>;
			performance_location?: string;
			product?: string;
			quantity?: number;
			reference?: string;
			tax_behavior?: 'exclusive' | 'inclusive';
			tax_code?: string;
		}>;
		ship_from_details?: {
			address: {
				city?: string | '';
				country: string;
				line1?: string | '';
				line2?: string | '';
				postal_code?: string | '';
				state?: string | '';
			};
		};
		shipping_cost?: {
			amount?: number;
			shipping_rate?: string;
			tax_behavior?: 'exclusive' | 'inclusive';
			tax_code?: string;
		};
		tax_date?: number;
	};
	'tax.calculations.get': {
		calculation: string;
		expand?: Array<string>;
	};
	'tax.calculations.listLineItems': {
		calculation: string;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
	};
	'tax.locations.create': {
		address: {
			city?: string | '';
			country: string;
			line1?: string | '';
			line2?: string | '';
			postal_code?: string | '';
			state?: string | '';
		};
		description?: string;
		expand?: Array<string>;
		type: 'performance';
	};
	'tax.locations.get': {
		expand?: Array<string>;
		location: string;
	};
	'tax.locations.list': {
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
		type: 'performance';
	};
	'tax.registrations.create': {
		active_from: 'now' | number;
		country: string;
		country_options: {
			ae?: {
				standard?: {
					place_of_supply_scheme?: 'inbound_goods' | 'standard';
				};
				type: 'standard';
			};
			al?: {
				standard?: {
					place_of_supply_scheme?: 'inbound_goods' | 'standard';
				};
				type: 'standard';
			};
			am?: {
				type: 'simplified';
			};
			ao?: {
				standard?: {
					place_of_supply_scheme?: 'inbound_goods' | 'standard';
				};
				type: 'standard';
			};
			at?: {
				standard?: {
					place_of_supply_scheme: 'inbound_goods' | 'small_seller' | 'standard';
				};
				type: 'ioss' | 'oss_non_union' | 'oss_union' | 'standard';
			};
			au?: {
				standard?: {
					place_of_supply_scheme?: 'inbound_goods' | 'standard';
				};
				type: 'standard';
			};
			aw?: {
				standard?: {
					place_of_supply_scheme?: 'inbound_goods' | 'standard';
				};
				type: 'standard';
			};
			az?: {
				type: 'simplified';
			};
			ba?: {
				standard?: {
					place_of_supply_scheme?: 'inbound_goods' | 'standard';
				};
				type: 'standard';
			};
			bb?: {
				standard?: {
					place_of_supply_scheme?: 'inbound_goods' | 'standard';
				};
				type: 'standard';
			};
			bd?: {
				standard?: {
					place_of_supply_scheme?: 'inbound_goods' | 'standard';
				};
				type: 'standard';
			};
			be?: {
				standard?: {
					place_of_supply_scheme: 'inbound_goods' | 'small_seller' | 'standard';
				};
				type: 'ioss' | 'oss_non_union' | 'oss_union' | 'standard';
			};
			bf?: {
				standard?: {
					place_of_supply_scheme?: 'inbound_goods' | 'standard';
				};
				type: 'standard';
			};
			bg?: {
				standard?: {
					place_of_supply_scheme: 'inbound_goods' | 'small_seller' | 'standard';
				};
				type: 'ioss' | 'oss_non_union' | 'oss_union' | 'standard';
			};
			bh?: {
				standard?: {
					place_of_supply_scheme?: 'inbound_goods' | 'standard';
				};
				type: 'standard';
			};
			bj?: {
				type: 'simplified';
			};
			bs?: {
				standard?: {
					place_of_supply_scheme?: 'inbound_goods' | 'standard';
				};
				type: 'standard';
			};
			bw?: {
				type: 'simplified';
			};
			by?: {
				type: 'simplified';
			};
			ca?: {
				province_standard?: {
					province: string;
				};
				type: 'province_standard' | 'simplified' | 'standard';
			};
			cd?: {
				standard?: {
					place_of_supply_scheme?: 'inbound_goods' | 'standard';
				};
				type: 'standard';
			};
			ch?: {
				standard?: {
					place_of_supply_scheme?: 'inbound_goods' | 'standard';
				};
				type: 'standard';
			};
			ci?: {
				type: 'simplified';
			};
			cl?: {
				type: 'simplified';
			};
			cm?: {
				type: 'simplified';
			};
			co?: {
				type: 'simplified';
			};
			cr?: {
				type: 'simplified';
			};
			cv?: {
				type: 'simplified';
			};
			cy?: {
				standard?: {
					place_of_supply_scheme: 'inbound_goods' | 'small_seller' | 'standard';
				};
				type: 'ioss' | 'oss_non_union' | 'oss_union' | 'standard';
			};
			cz?: {
				standard?: {
					place_of_supply_scheme: 'inbound_goods' | 'small_seller' | 'standard';
				};
				type: 'ioss' | 'oss_non_union' | 'oss_union' | 'standard';
			};
			de?: {
				standard?: {
					place_of_supply_scheme: 'inbound_goods' | 'small_seller' | 'standard';
				};
				type: 'ioss' | 'oss_non_union' | 'oss_union' | 'standard';
			};
			dk?: {
				standard?: {
					place_of_supply_scheme: 'inbound_goods' | 'small_seller' | 'standard';
				};
				type: 'ioss' | 'oss_non_union' | 'oss_union' | 'standard';
			};
			ec?: {
				type: 'simplified';
			};
			ee?: {
				standard?: {
					place_of_supply_scheme: 'inbound_goods' | 'small_seller' | 'standard';
				};
				type: 'ioss' | 'oss_non_union' | 'oss_union' | 'standard';
			};
			eg?: {
				type: 'simplified';
			};
			es?: {
				igic?: {
					place_of_supply_scheme: 'inbound_goods' | 'standard';
				};
				standard?: {
					place_of_supply_scheme: 'inbound_goods' | 'small_seller' | 'standard';
				};
				type: 'igic' | 'ioss' | 'oss_non_union' | 'oss_union' | 'standard';
			};
			et?: {
				standard?: {
					place_of_supply_scheme?: 'inbound_goods' | 'standard';
				};
				type: 'standard';
			};
			fi?: {
				standard?: {
					place_of_supply_scheme: 'inbound_goods' | 'small_seller' | 'standard';
				};
				type: 'ioss' | 'oss_non_union' | 'oss_union' | 'standard';
			};
			fr?: {
				standard?: {
					place_of_supply_scheme: 'inbound_goods' | 'small_seller' | 'standard';
				};
				type: 'ioss' | 'oss_non_union' | 'oss_union' | 'standard';
			};
			gb?: {
				standard?: {
					place_of_supply_scheme?: 'inbound_goods' | 'standard';
				};
				type: 'standard';
			};
			ge?: {
				type: 'simplified';
			};
			gh?: {
				type: 'simplified';
			};
			gn?: {
				standard?: {
					place_of_supply_scheme?: 'inbound_goods' | 'standard';
				};
				type: 'standard';
			};
			gr?: {
				standard?: {
					place_of_supply_scheme: 'inbound_goods' | 'small_seller' | 'standard';
				};
				type: 'ioss' | 'oss_non_union' | 'oss_union' | 'standard';
			};
			hr?: {
				standard?: {
					place_of_supply_scheme: 'inbound_goods' | 'small_seller' | 'standard';
				};
				type: 'ioss' | 'oss_non_union' | 'oss_union' | 'standard';
			};
			hu?: {
				standard?: {
					place_of_supply_scheme: 'inbound_goods' | 'small_seller' | 'standard';
				};
				type: 'ioss' | 'oss_non_union' | 'oss_union' | 'standard';
			};
			id?: {
				type: 'simplified';
			};
			ie?: {
				standard?: {
					place_of_supply_scheme: 'inbound_goods' | 'small_seller' | 'standard';
				};
				type: 'ioss' | 'oss_non_union' | 'oss_union' | 'standard';
			};
			in?: {
				type: 'simplified';
			};
			is?: {
				standard?: {
					place_of_supply_scheme?: 'inbound_goods' | 'standard';
				};
				type: 'standard';
			};
			it?: {
				standard?: {
					place_of_supply_scheme: 'inbound_goods' | 'small_seller' | 'standard';
				};
				type: 'ioss' | 'oss_non_union' | 'oss_union' | 'standard';
			};
			jp?: {
				standard?: {
					place_of_supply_scheme?: 'inbound_goods' | 'standard';
				};
				type: 'standard';
			};
			ke?: {
				type: 'simplified';
			};
			kg?: {
				type: 'simplified';
			};
			kh?: {
				type: 'simplified';
			};
			kr?: {
				type: 'simplified';
			};
			kz?: {
				type: 'simplified';
			};
			la?: {
				type: 'simplified';
			};
			lk?: {
				type: 'simplified';
			};
			lt?: {
				standard?: {
					place_of_supply_scheme: 'inbound_goods' | 'small_seller' | 'standard';
				};
				type: 'ioss' | 'oss_non_union' | 'oss_union' | 'standard';
			};
			lu?: {
				standard?: {
					place_of_supply_scheme: 'inbound_goods' | 'small_seller' | 'standard';
				};
				type: 'ioss' | 'oss_non_union' | 'oss_union' | 'standard';
			};
			lv?: {
				standard?: {
					place_of_supply_scheme: 'inbound_goods' | 'small_seller' | 'standard';
				};
				type: 'ioss' | 'oss_non_union' | 'oss_union' | 'standard';
			};
			ma?: {
				type: 'simplified';
			};
			md?: {
				type: 'simplified';
			};
			me?: {
				standard?: {
					place_of_supply_scheme?: 'inbound_goods' | 'standard';
				};
				type: 'standard';
			};
			mk?: {
				standard?: {
					place_of_supply_scheme?: 'inbound_goods' | 'standard';
				};
				type: 'standard';
			};
			mr?: {
				standard?: {
					place_of_supply_scheme?: 'inbound_goods' | 'standard';
				};
				type: 'standard';
			};
			mt?: {
				standard?: {
					place_of_supply_scheme: 'inbound_goods' | 'small_seller' | 'standard';
				};
				type: 'ioss' | 'oss_non_union' | 'oss_union' | 'standard';
			};
			mu?: {
				type: 'simplified';
			};
			mx?: {
				type: 'simplified';
			};
			my?: {
				type: 'simplified';
			};
			ng?: {
				type: 'simplified';
			};
			nl?: {
				standard?: {
					place_of_supply_scheme: 'inbound_goods' | 'small_seller' | 'standard';
				};
				type: 'ioss' | 'oss_non_union' | 'oss_union' | 'standard';
			};
			no?: {
				standard?: {
					place_of_supply_scheme?: 'inbound_goods' | 'standard';
				};
				type: 'standard';
			};
			np?: {
				type: 'simplified';
			};
			nz?: {
				standard?: {
					place_of_supply_scheme?: 'inbound_goods' | 'standard';
				};
				type: 'standard';
			};
			om?: {
				standard?: {
					place_of_supply_scheme?: 'inbound_goods' | 'standard';
				};
				type: 'standard';
			};
			pe?: {
				type: 'simplified';
			};
			ph?: {
				type: 'simplified';
			};
			pl?: {
				standard?: {
					place_of_supply_scheme: 'inbound_goods' | 'small_seller' | 'standard';
				};
				type: 'ioss' | 'oss_non_union' | 'oss_union' | 'standard';
			};
			pt?: {
				standard?: {
					place_of_supply_scheme: 'inbound_goods' | 'small_seller' | 'standard';
				};
				type: 'ioss' | 'oss_non_union' | 'oss_union' | 'standard';
			};
			ro?: {
				standard?: {
					place_of_supply_scheme: 'inbound_goods' | 'small_seller' | 'standard';
				};
				type: 'ioss' | 'oss_non_union' | 'oss_union' | 'standard';
			};
			rs?: {
				standard?: {
					place_of_supply_scheme?: 'inbound_goods' | 'standard';
				};
				type: 'standard';
			};
			ru?: {
				type: 'simplified';
			};
			sa?: {
				type: 'simplified';
			};
			se?: {
				standard?: {
					place_of_supply_scheme: 'inbound_goods' | 'small_seller' | 'standard';
				};
				type: 'ioss' | 'oss_non_union' | 'oss_union' | 'standard';
			};
			sg?: {
				standard?: {
					place_of_supply_scheme?: 'inbound_goods' | 'standard';
				};
				type: 'standard';
			};
			si?: {
				standard?: {
					place_of_supply_scheme: 'inbound_goods' | 'small_seller' | 'standard';
				};
				type: 'ioss' | 'oss_non_union' | 'oss_union' | 'standard';
			};
			sk?: {
				standard?: {
					place_of_supply_scheme: 'inbound_goods' | 'small_seller' | 'standard';
				};
				type: 'ioss' | 'oss_non_union' | 'oss_union' | 'standard';
			};
			sn?: {
				type: 'simplified';
			};
			sr?: {
				standard?: {
					place_of_supply_scheme?: 'inbound_goods' | 'standard';
				};
				type: 'standard';
			};
			th?: {
				type: 'simplified';
			};
			tj?: {
				type: 'simplified';
			};
			tr?: {
				type: 'simplified';
			};
			tw?: {
				type: 'simplified';
			};
			tz?: {
				type: 'simplified';
			};
			ua?: {
				type: 'simplified';
			};
			ug?: {
				type: 'simplified';
			};
			us?: {
				admissions_tax?: {
					jurisdiction: string;
				};
				attendance_tax?: {
					jurisdiction: string;
				};
				entertainment_tax?: {
					jurisdiction: string;
				};
				gross_receipts_tax?: {
					jurisdiction: string;
				};
				hospitality_tax?: {
					jurisdiction: string;
				};
				local_amusement_tax?: {
					jurisdiction: string;
				};
				local_lease_tax?: {
					jurisdiction: string;
				};
				luxury_tax?: {
					jurisdiction: string;
				};
				mass_transit_parking_tax?: {
					jurisdiction: string;
				};
				parking_tax?: {
					jurisdiction: string;
				};
				resort_tax?: {
					jurisdiction: string;
				};
				state: string;
				state_sales_tax?: {
					elections: Array<{
						jurisdiction?: string;
						type:
							| 'local_use_tax'
							| 'simplified_sellers_use_tax'
							| 'single_local_use_tax';
					}>;
				};
				tourism_tax?: {
					jurisdiction: string;
				};
				type:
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
					| 'utility_users_tax';
				utility_users_tax?: {
					jurisdiction: string;
				};
			};
			uy?: {
				standard?: {
					place_of_supply_scheme?: 'inbound_goods' | 'standard';
				};
				type: 'standard';
			};
			uz?: {
				type: 'simplified';
			};
			vn?: {
				type: 'simplified';
			};
			za?: {
				standard?: {
					place_of_supply_scheme?: 'inbound_goods' | 'standard';
				};
				type: 'standard';
			};
			zm?: {
				type: 'simplified';
			};
			zw?: {
				standard?: {
					place_of_supply_scheme?: 'inbound_goods' | 'standard';
				};
				type: 'standard';
			};
		};
		expand?: Array<string>;
		expires_at?: number;
	};
	'tax.registrations.get': {
		expand?: Array<string>;
		id: string;
	};
	'tax.registrations.list': {
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
		status?: 'active' | 'all' | 'expired' | 'scheduled';
	};
	'tax.registrations.update': {
		id: string;
		active_from?: 'now' | number;
		expand?: Array<string>;
		expires_at?: 'now' | number | '';
	};
	'tax.settings.get': {
		expand?: Array<string>;
	};
	'tax.settings.update': {
		defaults?: {
			tax_behavior?: 'exclusive' | 'inclusive' | 'inferred_by_currency';
			tax_code?: string;
		};
		expand?: Array<string>;
		head_office?: {
			address: {
				city?: string;
				country?: string;
				line1?: string;
				line2?: string;
				postal_code?: string;
				state?: string;
			};
		};
	};
	'tax.transactions.createFromCalculation': {
		calculation: string;
		expand?: Array<string>;
		metadata?: Record<string, string>;
		posted_at?: number;
		reference: string;
	};
	'tax.transactions.createReversal': {
		expand?: Array<string>;
		flat_amount?: number;
		line_items?: Array<{
			amount: number;
			amount_tax: number;
			metadata?: Record<string, string>;
			original_line_item: string;
			quantity?: number;
			reference: string;
		}>;
		metadata?: Record<string, string>;
		mode: 'full' | 'partial';
		original_transaction: string;
		reference: string;
		shipping_cost?: {
			amount: number;
			amount_tax: number;
		};
	};
	'tax.transactions.get': {
		expand?: Array<string>;
		transaction: string;
	};
	'tax.transactions.listLineItems': {
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
		transaction: string;
	};
	'taxCodes.get': {
		expand?: Array<string>;
		id: string;
	};
	'taxCodes.list': {
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
	};
	'taxIds.create': {
		expand?: Array<string>;
		owner?: {
			account?: string;
			customer?: string;
			customer_account?: string;
			type: 'account' | 'application' | 'customer' | 'self';
		};
		type:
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
			| 'us_ein'
			| 'uy_ruc'
			| 'uz_tin'
			| 'uz_vat'
			| 've_rif'
			| 'vn_tin'
			| 'za_vat'
			| 'zm_tin'
			| 'zw_tin';
		value: string;
	};
	'taxIds.delete': {
		id: string;
	};
	'taxIds.get': {
		expand?: Array<string>;
		id: string;
	};
	'taxIds.list': {
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		owner?: {
			account?: string;
			customer?: string;
			customer_account?: string;
			type: 'account' | 'application' | 'customer' | 'self';
		};
		starting_after?: string;
	};
	'taxRates.create': {
		active?: boolean;
		country?: string;
		description?: string;
		display_name: string;
		expand?: Array<string>;
		inclusive: boolean;
		jurisdiction?: string;
		metadata?: Record<string, string>;
		percentage: number;
		state?: string;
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
			| 'resort_tax'
			| 'retail_delivery_fee'
			| 'rst'
			| 'sales_tax'
			| 'service_tax'
			| 'tourism_tax'
			| 'utility_users_tax'
			| 'vat';
	};
	'taxRates.get': {
		expand?: Array<string>;
		tax_rate: string;
	};
	'taxRates.list': {
		active?: boolean;
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		ending_before?: string;
		expand?: Array<string>;
		inclusive?: boolean;
		limit?: number;
		starting_after?: string;
	};
	'taxRates.update': {
		tax_rate: string;
		active?: boolean;
		country?: string;
		description?: string;
		display_name?: string;
		expand?: Array<string>;
		jurisdiction?: string;
		metadata?: Record<string, string> | '';
		state?: string;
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
			| 'resort_tax'
			| 'retail_delivery_fee'
			| 'rst'
			| 'sales_tax'
			| 'service_tax'
			| 'tourism_tax'
			| 'utility_users_tax'
			| 'vat';
	};
	'terminal.configurations.create': {
		bbpos_wisepad3?: {
			splashscreen?: string | '';
		};
		bbpos_wisepos_e?: {
			splashscreen?: string | '';
		};
		cellular?:
			| {
					enabled: boolean;
			  }
			| '';
		expand?: Array<string>;
		name?: string;
		offline?:
			| {
					enabled: boolean;
			  }
			| '';
		reader_security?:
			| {
					admin_menu_passcode?: string | '';
			  }
			| '';
		reboot_window?: {
			end_hour: number;
			start_hour: number;
		};
		stripe_s700?: {
			splashscreen?: string | '';
		};
		stripe_s710?: {
			splashscreen?: string | '';
		};
		stripe_t600?: {
			splashscreen?: string | '';
		};
		tipping?:
			| {
					aed?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					aud?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					cad?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					chf?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					czk?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					dkk?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					eur?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					gbp?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					gip?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					hkd?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					huf?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					jpy?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					mxn?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					myr?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					nok?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					nzd?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					pln?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					ron?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					sek?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					sgd?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					usd?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
			  }
			| '';
		verifone_m425?: {
			splashscreen?: string | '';
		};
		verifone_p400?: {
			splashscreen?: string | '';
		};
		verifone_p630?: {
			splashscreen?: string | '';
		};
		verifone_ux700?: {
			splashscreen?: string | '';
		};
		verifone_v660p?: {
			splashscreen?: string | '';
		};
		wifi?:
			| {
					enterprise_eap_peap?: {
						ca_certificate_file?: string;
						password: string;
						ssid: string;
						username: string;
					};
					enterprise_eap_tls?: {
						ca_certificate_file?: string;
						client_certificate_file: string;
						private_key_file: string;
						private_key_file_password?: string;
						ssid: string;
					};
					personal_psk?: {
						password: string;
						ssid: string;
					};
					type: 'enterprise_eap_peap' | 'enterprise_eap_tls' | 'personal_psk';
			  }
			| '';
	};
	'terminal.configurations.delete': {
		configuration: string;
	};
	'terminal.configurations.get': {
		configuration: string;
		expand?: Array<string>;
	};
	'terminal.configurations.list': {
		ending_before?: string;
		expand?: Array<string>;
		is_account_default?: boolean;
		limit?: number;
		starting_after?: string;
	};
	'terminal.configurations.update': {
		configuration: string;
		bbpos_wisepad3?:
			| {
					splashscreen?: string | '';
			  }
			| '';
		bbpos_wisepos_e?:
			| {
					splashscreen?: string | '';
			  }
			| '';
		cellular?:
			| {
					enabled: boolean;
			  }
			| '';
		expand?: Array<string>;
		name?: string;
		offline?:
			| {
					enabled: boolean;
			  }
			| '';
		reader_security?:
			| {
					admin_menu_passcode?: string | '';
			  }
			| '';
		reboot_window?:
			| {
					end_hour: number;
					start_hour: number;
			  }
			| '';
		stripe_s700?:
			| {
					splashscreen?: string | '';
			  }
			| '';
		stripe_s710?:
			| {
					splashscreen?: string | '';
			  }
			| '';
		stripe_t600?:
			| {
					splashscreen?: string | '';
			  }
			| '';
		tipping?:
			| {
					aed?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					aud?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					cad?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					chf?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					czk?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					dkk?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					eur?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					gbp?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					gip?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					hkd?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					huf?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					jpy?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					mxn?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					myr?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					nok?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					nzd?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					pln?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					ron?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					sek?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					sgd?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
					usd?: {
						fixed_amounts?: Array<number>;
						percentages?: Array<number>;
						smart_tip_threshold?: number;
					};
			  }
			| '';
		verifone_m425?:
			| {
					splashscreen?: string | '';
			  }
			| '';
		verifone_p400?:
			| {
					splashscreen?: string | '';
			  }
			| '';
		verifone_p630?:
			| {
					splashscreen?: string | '';
			  }
			| '';
		verifone_ux700?:
			| {
					splashscreen?: string | '';
			  }
			| '';
		verifone_v660p?:
			| {
					splashscreen?: string | '';
			  }
			| '';
		wifi?:
			| {
					enterprise_eap_peap?: {
						ca_certificate_file?: string;
						password: string;
						ssid: string;
						username: string;
					};
					enterprise_eap_tls?: {
						ca_certificate_file?: string;
						client_certificate_file: string;
						private_key_file: string;
						private_key_file_password?: string;
						ssid: string;
					};
					personal_psk?: {
						password: string;
						ssid: string;
					};
					type: 'enterprise_eap_peap' | 'enterprise_eap_tls' | 'personal_psk';
			  }
			| '';
	};
	'terminal.connectionTokens.create': {
		expand?: Array<string>;
		location?: string;
	};
	'terminal.locations.create': {
		address?: {
			city?: string;
			country: string;
			line1?: string;
			line2?: string;
			postal_code?: string;
			state?: string;
		};
		address_kana?: {
			city?: string;
			country?: string;
			line1?: string;
			line2?: string;
			postal_code?: string;
			state?: string;
			town?: string;
		};
		address_kanji?: {
			city?: string;
			country?: string;
			line1?: string;
			line2?: string;
			postal_code?: string;
			state?: string;
			town?: string;
		};
		configuration_overrides?: string;
		display_name?: string;
		display_name_kana?: string;
		display_name_kanji?: string;
		expand?: Array<string>;
		metadata?: Record<string, string> | '';
		phone?: string;
	};
	'terminal.locations.delete': {
		location: string;
	};
	'terminal.locations.get': {
		expand?: Array<string>;
		location: string;
	};
	'terminal.locations.list': {
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
	};
	'terminal.locations.update': {
		location: string;
		address?: {
			city?: string;
			country?: string;
			line1?: string;
			line2?: string;
			postal_code?: string;
			state?: string;
		};
		address_kana?: {
			city?: string;
			country?: string;
			line1?: string;
			line2?: string;
			postal_code?: string;
			state?: string;
			town?: string;
		};
		address_kanji?: {
			city?: string;
			country?: string;
			line1?: string;
			line2?: string;
			postal_code?: string;
			state?: string;
			town?: string;
		};
		configuration_overrides?: string | '';
		display_name?: string | '';
		display_name_kana?: string | '';
		display_name_kanji?: string | '';
		expand?: Array<string>;
		metadata?: Record<string, string> | '';
		phone?: string | '';
	};
	'terminal.onboardingLinks.create': {
		expand?: Array<string>;
		link_options: {
			apple_terms_and_conditions?: {
				allow_relinking?: boolean;
				merchant_display_name: string;
			};
		};
		link_type: 'apple_terms_and_conditions';
		on_behalf_of?: string;
	};
	'terminal.readers.cancelAction': {
		reader: string;
		expand?: Array<string>;
	};
	'terminal.readers.collectInputs': {
		reader: string;
		expand?: Array<string>;
		inputs: Array<{
			custom_text: {
				description?: string;
				skip_button?: string;
				submit_button?: string;
				title: string;
			};
			required?: boolean;
			selection?: {
				choices: Array<{
					id: string;
					style?: 'primary' | 'secondary';
					text: string;
				}>;
			};
			toggles?: Array<{
				default_value?: 'disabled' | 'enabled';
				description?: string;
				title?: string;
			}>;
			type: 'email' | 'numeric' | 'phone' | 'selection' | 'signature' | 'text';
		}>;
		metadata?: Record<string, string>;
	};
	'terminal.readers.collectPaymentMethod': {
		reader: string;
		collect_config?: {
			allow_redisplay?: 'always' | 'limited' | 'unspecified';
			enable_customer_cancellation?: boolean;
			skip_tipping?: boolean;
			tipping?: {
				amount_eligible?: number;
			};
		};
		expand?: Array<string>;
		payment_intent: string;
	};
	'terminal.readers.confirmPaymentIntent': {
		reader: string;
		confirm_config?: {
			return_url?: string;
		};
		expand?: Array<string>;
		payment_intent: string;
	};
	'terminal.readers.create': {
		expand?: Array<string>;
		label?: string;
		location?: string;
		metadata?: Record<string, string> | '';
		registration_code: string;
	};
	'terminal.readers.delete': {
		reader: string;
	};
	'terminal.readers.get': {
		expand?: Array<string>;
		reader: string;
	};
	'terminal.readers.list': {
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
			| 'verifone_v660p_devkit';
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		location?: string;
		serial_number?: string;
		starting_after?: string;
		status?: 'offline' | 'online';
	};
	'terminal.readers.processPaymentIntent': {
		reader: string;
		expand?: Array<string>;
		payment_intent: string;
		process_config?: {
			allow_redisplay?: 'always' | 'limited' | 'unspecified';
			enable_customer_cancellation?: boolean;
			return_url?: string;
			skip_tipping?: boolean;
			tipping?: {
				amount_eligible?: number;
			};
		};
	};
	'terminal.readers.processSetupIntent': {
		reader: string;
		allow_redisplay: 'always' | 'limited' | 'unspecified';
		expand?: Array<string>;
		process_config?: {
			enable_customer_cancellation?: boolean;
		};
		setup_intent: string;
	};
	'terminal.readers.refundPayment': {
		reader: string;
		amount?: number;
		charge?: string;
		expand?: Array<string>;
		metadata?: Record<string, string>;
		payment_intent?: string;
		refund_application_fee?: boolean;
		refund_payment_config?: {
			enable_customer_cancellation?: boolean;
		};
		reverse_transfer?: boolean;
	};
	'terminal.readers.setReaderDisplay': {
		reader: string;
		cart?: {
			currency: string;
			line_items: Array<{
				amount: number;
				description: string;
				quantity: number;
			}>;
			tax?: number;
			total: number;
		};
		expand?: Array<string>;
		type: 'cart';
	};
	'terminal.readers.update': {
		reader: string;
		expand?: Array<string>;
		label?: string | '';
		metadata?: Record<string, string> | '';
	};
	'testHelpers.confirmationTokens.create': {
		expand?: Array<string>;
		payment_method?: string;
		payment_method_data?: {
			acss_debit?: {
				account_number: string;
				institution_number: string;
				transit_number: string;
			};
			affirm?: Record<string, unknown>;
			afterpay_clearpay?: Record<string, unknown>;
			alipay?: Record<string, unknown>;
			allow_redisplay?: 'always' | 'limited' | 'unspecified';
			alma?: Record<string, unknown>;
			amazon_pay?: Record<string, unknown>;
			au_becs_debit?: {
				account_number: string;
				bsb_number: string;
			};
			bacs_debit?: {
				account_number?: string;
				sort_code?: string;
			};
			bancontact?: Record<string, unknown>;
			billie?: Record<string, unknown>;
			billing_details?: {
				address?:
					| {
							city?: string;
							country?: string;
							line1?: string;
							line2?: string;
							postal_code?: string;
							state?: string;
					  }
					| '';
				email?: string | '';
				name?: string | '';
				phone?: string | '';
				tax_id?: string;
			};
			bizum?: Record<string, unknown>;
			blik?: Record<string, unknown>;
			boleto?: {
				tax_id: string;
			};
			cashapp?: Record<string, unknown>;
			crypto?: Record<string, unknown>;
			customer_balance?: Record<string, unknown>;
			eps?: {
				bank?:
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
					| 'vr_bank_braunau';
			};
			fpx?: {
				account_holder_type?: 'company' | 'individual';
				bank:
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
					| 'uob';
			};
			giropay?: Record<string, unknown>;
			grabpay?: Record<string, unknown>;
			ideal?: {
				bank?:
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
					| 'yoursafe';
			};
			interac_present?: Record<string, unknown>;
			kakao_pay?: Record<string, unknown>;
			klarna?: {
				dob?: {
					day: number;
					month: number;
					year: number;
				};
			};
			konbini?: Record<string, unknown>;
			kr_card?: Record<string, unknown>;
			link?: Record<string, unknown>;
			mb_way?: Record<string, unknown>;
			metadata?: Record<string, string>;
			mobilepay?: Record<string, unknown>;
			multibanco?: Record<string, unknown>;
			naver_pay?: {
				funding?: 'card' | 'points';
			};
			nz_bank_account?: {
				account_holder_name?: string;
				account_number: string;
				bank_code: string;
				branch_code: string;
				reference?: string;
				suffix: string;
			};
			oxxo?: Record<string, unknown>;
			p24?: {
				bank?:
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
					| 'volkswagen_bank';
			};
			pay_by_bank?: Record<string, unknown>;
			payco?: Record<string, unknown>;
			paynow?: Record<string, unknown>;
			paypal?: Record<string, unknown>;
			paypay?: Record<string, unknown>;
			payto?: {
				account_number?: string;
				bsb_number?: string;
				pay_id?: string;
			};
			pix?: Record<string, unknown>;
			promptpay?: Record<string, unknown>;
			radar_options?: {
				session?: string;
			};
			revolut_pay?: Record<string, unknown>;
			samsung_pay?: Record<string, unknown>;
			satispay?: Record<string, unknown>;
			scalapay?: Record<string, unknown>;
			sepa_debit?: {
				iban: string;
			};
			sequra?: Record<string, unknown>;
			sofort?: {
				country: 'AT' | 'BE' | 'DE' | 'ES' | 'IT' | 'NL';
			};
			sunbit?: Record<string, unknown>;
			swish?: Record<string, unknown>;
			twint?: Record<string, unknown>;
			type:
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
				| 'zip';
			upi?: {
				mandate_options?: {
					amount?: number;
					amount_type?: 'fixed' | 'maximum';
					description?: string;
					end_date?: number;
				};
			};
			us_bank_account?: {
				account_holder_type?: 'company' | 'individual';
				account_number?: string;
				account_type?: 'checking' | 'savings';
				financial_connections_account?: string;
				routing_number?: string;
			};
			wechat_pay?: Record<string, unknown>;
			zip?: Record<string, unknown>;
		};
		payment_method_options?: {
			card?: {
				installments?: {
					plan: {
						count?: number;
						interval?: 'month';
						type: 'bonus' | 'fixed_count' | 'revolving';
					};
				};
			};
		};
		return_url?: string;
		setup_future_usage?: 'off_session' | 'on_session';
		shipping?: {
			address: {
				city?: string;
				country?: string;
				line1?: string;
				line2?: string;
				postal_code?: string;
				state?: string;
			};
			name: string;
			phone?: string | '';
		};
	};
	'testHelpers.customers.fundCashBalance': {
		customer: string;
		amount: number;
		currency: string;
		expand?: Array<string>;
		reference?: string;
	};
	'testHelpers.issuing.authorizations.capture': {
		authorization: string;
		capture_amount?: number;
		close_authorization?: boolean;
		expand?: Array<string>;
		purchase_details?: {
			fleet?: {
				cardholder_prompt_data?: {
					driver_id?: string;
					odometer?: number;
					unspecified_id?: string;
					user_id?: string;
					vehicle_number?: string;
				};
				purchase_type?:
					| 'fuel_and_non_fuel_purchase'
					| 'fuel_purchase'
					| 'non_fuel_purchase';
				reported_breakdown?: {
					fuel?: {
						gross_amount_decimal?: string;
					};
					non_fuel?: {
						gross_amount_decimal?: string;
					};
					tax?: {
						local_amount_decimal?: string;
						national_amount_decimal?: string;
					};
				};
				service_type?: 'full_service' | 'non_fuel_transaction' | 'self_service';
			};
			flight?: {
				departure_at?: number;
				passenger_name?: string;
				refundable?: boolean;
				segments?: Array<{
					arrival_airport_code?: string;
					carrier?: string;
					departure_airport_code?: string;
					flight_number?: string;
					service_class?: string;
					stopover_allowed?: boolean;
				}>;
				travel_agency?: string;
			};
			fuel?: {
				industry_product_code?: string;
				quantity_decimal?: string;
				type?:
					| 'diesel'
					| 'other'
					| 'unleaded_plus'
					| 'unleaded_regular'
					| 'unleaded_super';
				unit?:
					| 'charging_minute'
					| 'imperial_gallon'
					| 'kilogram'
					| 'kilowatt_hour'
					| 'liter'
					| 'other'
					| 'pound'
					| 'us_gallon';
				unit_cost_decimal?: string;
			};
			lodging?: {
				check_in_at?: number;
				nights?: number;
			};
			receipt?: Array<{
				description?: string;
				quantity?: string;
				total?: number;
				unit_cost?: number;
			}>;
			reference?: string;
		};
	};
	'testHelpers.issuing.authorizations.create': {
		amount?: number;
		amount_details?: {
			atm_fee?: number;
			cashback_amount?: number;
		};
		authorization_method?:
			| 'chip'
			| 'contactless'
			| 'keyed_in'
			| 'online'
			| 'swipe';
		card: string;
		currency?: string;
		expand?: Array<string>;
		fleet?: {
			cardholder_prompt_data?: {
				driver_id?: string;
				odometer?: number;
				unspecified_id?: string;
				user_id?: string;
				vehicle_number?: string;
			};
			purchase_type?:
				| 'fuel_and_non_fuel_purchase'
				| 'fuel_purchase'
				| 'non_fuel_purchase';
			reported_breakdown?: {
				fuel?: {
					gross_amount_decimal?: string;
				};
				non_fuel?: {
					gross_amount_decimal?: string;
				};
				tax?: {
					local_amount_decimal?: string;
					national_amount_decimal?: string;
				};
			};
			service_type?: 'full_service' | 'non_fuel_transaction' | 'self_service';
		};
		fraud_disputability_likelihood?:
			| 'neutral'
			| 'unknown'
			| 'very_likely'
			| 'very_unlikely';
		fuel?: {
			industry_product_code?: string;
			quantity_decimal?: string;
			type?:
				| 'diesel'
				| 'other'
				| 'unleaded_plus'
				| 'unleaded_regular'
				| 'unleaded_super';
			unit?:
				| 'charging_minute'
				| 'imperial_gallon'
				| 'kilogram'
				| 'kilowatt_hour'
				| 'liter'
				| 'other'
				| 'pound'
				| 'us_gallon';
			unit_cost_decimal?: string;
		};
		is_amount_controllable?: boolean;
		merchant_amount?: number;
		merchant_currency?: string;
		merchant_data?: {
			category?:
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
				| 'wrecking_and_salvage_yards';
			city?: string;
			country?: string;
			name?: string;
			network_id?: string;
			postal_code?: string;
			state?: string;
			terminal_id?: string;
			url?: string;
		};
		network_data?: {
			acquiring_institution_id?: string;
		};
		risk_assessment?: {
			card_testing_risk?: {
				invalid_account_number_decline_rate_past_hour?: number;
				invalid_credentials_decline_rate_past_hour?: number;
				level:
					| 'elevated'
					| 'highest'
					| 'low'
					| 'normal'
					| 'not_assessed'
					| 'unknown';
			};
			fraud_risk?: {
				level:
					| 'elevated'
					| 'highest'
					| 'low'
					| 'normal'
					| 'not_assessed'
					| 'unknown';
				score?: number;
			};
			merchant_dispute_risk?: {
				dispute_rate?: number;
				level:
					| 'elevated'
					| 'highest'
					| 'low'
					| 'normal'
					| 'not_assessed'
					| 'unknown';
			};
		};
		verification_data?: {
			address_line1_check?: 'match' | 'mismatch' | 'not_provided';
			address_postal_code_check?: 'match' | 'mismatch' | 'not_provided';
			authentication_exemption?: {
				claimed_by: 'acquirer' | 'issuer';
				type: 'low_value_transaction' | 'transaction_risk_analysis' | 'unknown';
			};
			cvc_check?: 'match' | 'mismatch' | 'not_provided';
			expiry_check?: 'match' | 'mismatch' | 'not_provided';
			three_d_secure?: {
				result:
					| 'attempt_acknowledged'
					| 'authenticated'
					| 'failed'
					| 'required';
			};
		};
		wallet?: 'apple_pay' | 'google_pay' | 'samsung_pay';
	};
	'testHelpers.issuing.authorizations.expire': {
		authorization: string;
		expand?: Array<string>;
	};
	'testHelpers.issuing.authorizations.finalizeAmount': {
		authorization: string;
		expand?: Array<string>;
		final_amount: number;
		fleet?: {
			cardholder_prompt_data?: {
				driver_id?: string;
				odometer?: number;
				unspecified_id?: string;
				user_id?: string;
				vehicle_number?: string;
			};
			purchase_type?:
				| 'fuel_and_non_fuel_purchase'
				| 'fuel_purchase'
				| 'non_fuel_purchase';
			reported_breakdown?: {
				fuel?: {
					gross_amount_decimal?: string;
				};
				non_fuel?: {
					gross_amount_decimal?: string;
				};
				tax?: {
					local_amount_decimal?: string;
					national_amount_decimal?: string;
				};
			};
			service_type?: 'full_service' | 'non_fuel_transaction' | 'self_service';
		};
		fuel?: {
			industry_product_code?: string;
			quantity_decimal?: string;
			type?:
				| 'diesel'
				| 'other'
				| 'unleaded_plus'
				| 'unleaded_regular'
				| 'unleaded_super';
			unit?:
				| 'charging_minute'
				| 'imperial_gallon'
				| 'kilogram'
				| 'kilowatt_hour'
				| 'liter'
				| 'other'
				| 'pound'
				| 'us_gallon';
			unit_cost_decimal?: string;
		};
	};
	'testHelpers.issuing.authorizations.increment': {
		authorization: string;
		expand?: Array<string>;
		increment_amount: number;
		is_amount_controllable?: boolean;
	};
	'testHelpers.issuing.authorizations.respond': {
		authorization: string;
		confirmed: boolean;
		expand?: Array<string>;
	};
	'testHelpers.issuing.authorizations.reverse': {
		authorization: string;
		expand?: Array<string>;
		reverse_amount?: number;
	};
	'testHelpers.issuing.cards.deliverCard': {
		card: string;
		expand?: Array<string>;
	};
	'testHelpers.issuing.cards.failCard': {
		card: string;
		expand?: Array<string>;
	};
	'testHelpers.issuing.cards.returnCard': {
		card: string;
		expand?: Array<string>;
	};
	'testHelpers.issuing.cards.shipCard': {
		card: string;
		expand?: Array<string>;
	};
	'testHelpers.issuing.cards.submitCard': {
		card: string;
		expand?: Array<string>;
	};
	'testHelpers.issuing.personalizationDesigns.activate': {
		personalization_design: string;
		expand?: Array<string>;
	};
	'testHelpers.issuing.personalizationDesigns.deactivate': {
		personalization_design: string;
		expand?: Array<string>;
	};
	'testHelpers.issuing.personalizationDesigns.reject': {
		personalization_design: string;
		expand?: Array<string>;
		rejection_reasons: {
			card_logo?: Array<
				| 'geographic_location'
				| 'inappropriate'
				| 'network_name'
				| 'non_binary_image'
				| 'non_fiat_currency'
				| 'other'
				| 'other_entity'
				| 'promotional_material'
			>;
			carrier_text?: Array<
				| 'geographic_location'
				| 'inappropriate'
				| 'network_name'
				| 'non_fiat_currency'
				| 'other'
				| 'other_entity'
				| 'promotional_material'
			>;
		};
	};
	'testHelpers.issuing.transactions.createForceCapture': {
		amount: number;
		card: string;
		currency?: string;
		expand?: Array<string>;
		merchant_data?: {
			category?:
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
				| 'wrecking_and_salvage_yards';
			city?: string;
			country?: string;
			name?: string;
			network_id?: string;
			postal_code?: string;
			state?: string;
			terminal_id?: string;
			url?: string;
		};
		purchase_details?: {
			fleet?: {
				cardholder_prompt_data?: {
					driver_id?: string;
					odometer?: number;
					unspecified_id?: string;
					user_id?: string;
					vehicle_number?: string;
				};
				purchase_type?:
					| 'fuel_and_non_fuel_purchase'
					| 'fuel_purchase'
					| 'non_fuel_purchase';
				reported_breakdown?: {
					fuel?: {
						gross_amount_decimal?: string;
					};
					non_fuel?: {
						gross_amount_decimal?: string;
					};
					tax?: {
						local_amount_decimal?: string;
						national_amount_decimal?: string;
					};
				};
				service_type?: 'full_service' | 'non_fuel_transaction' | 'self_service';
			};
			flight?: {
				departure_at?: number;
				passenger_name?: string;
				refundable?: boolean;
				segments?: Array<{
					arrival_airport_code?: string;
					carrier?: string;
					departure_airport_code?: string;
					flight_number?: string;
					service_class?: string;
					stopover_allowed?: boolean;
				}>;
				travel_agency?: string;
			};
			fuel?: {
				industry_product_code?: string;
				quantity_decimal?: string;
				type?:
					| 'diesel'
					| 'other'
					| 'unleaded_plus'
					| 'unleaded_regular'
					| 'unleaded_super';
				unit?:
					| 'charging_minute'
					| 'imperial_gallon'
					| 'kilogram'
					| 'kilowatt_hour'
					| 'liter'
					| 'other'
					| 'pound'
					| 'us_gallon';
				unit_cost_decimal?: string;
			};
			lodging?: {
				check_in_at?: number;
				nights?: number;
			};
			receipt?: Array<{
				description?: string;
				quantity?: string;
				total?: number;
				unit_cost?: number;
			}>;
			reference?: string;
		};
	};
	'testHelpers.issuing.transactions.createUnlinkedRefund': {
		amount: number;
		card: string;
		currency?: string;
		expand?: Array<string>;
		merchant_data?: {
			category?:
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
				| 'wrecking_and_salvage_yards';
			city?: string;
			country?: string;
			name?: string;
			network_id?: string;
			postal_code?: string;
			state?: string;
			terminal_id?: string;
			url?: string;
		};
		purchase_details?: {
			fleet?: {
				cardholder_prompt_data?: {
					driver_id?: string;
					odometer?: number;
					unspecified_id?: string;
					user_id?: string;
					vehicle_number?: string;
				};
				purchase_type?:
					| 'fuel_and_non_fuel_purchase'
					| 'fuel_purchase'
					| 'non_fuel_purchase';
				reported_breakdown?: {
					fuel?: {
						gross_amount_decimal?: string;
					};
					non_fuel?: {
						gross_amount_decimal?: string;
					};
					tax?: {
						local_amount_decimal?: string;
						national_amount_decimal?: string;
					};
				};
				service_type?: 'full_service' | 'non_fuel_transaction' | 'self_service';
			};
			flight?: {
				departure_at?: number;
				passenger_name?: string;
				refundable?: boolean;
				segments?: Array<{
					arrival_airport_code?: string;
					carrier?: string;
					departure_airport_code?: string;
					flight_number?: string;
					service_class?: string;
					stopover_allowed?: boolean;
				}>;
				travel_agency?: string;
			};
			fuel?: {
				industry_product_code?: string;
				quantity_decimal?: string;
				type?:
					| 'diesel'
					| 'other'
					| 'unleaded_plus'
					| 'unleaded_regular'
					| 'unleaded_super';
				unit?:
					| 'charging_minute'
					| 'imperial_gallon'
					| 'kilogram'
					| 'kilowatt_hour'
					| 'liter'
					| 'other'
					| 'pound'
					| 'us_gallon';
				unit_cost_decimal?: string;
			};
			lodging?: {
				check_in_at?: number;
				nights?: number;
			};
			receipt?: Array<{
				description?: string;
				quantity?: string;
				total?: number;
				unit_cost?: number;
			}>;
			reference?: string;
		};
	};
	'testHelpers.issuing.transactions.refund': {
		transaction: string;
		expand?: Array<string>;
		refund_amount?: number;
	};
	'testHelpers.refunds.expire': {
		refund: string;
		expand?: Array<string>;
	};
	'testHelpers.terminal.readers.presentPaymentMethod': {
		reader: string;
		amount_tip?: number;
		card?: {
			cvc?: string;
			exp_month: number;
			exp_year: number;
			number: string;
		};
		card_present?: {
			number?: string;
		};
		expand?: Array<string>;
		interac_present?: {
			number?: string;
		};
		type?: 'card' | 'card_present' | 'interac_present';
	};
	'testHelpers.terminal.readers.succeedInputCollection': {
		reader: string;
		expand?: Array<string>;
		skip_non_required_inputs?: 'all' | 'none';
	};
	'testHelpers.terminal.readers.timeoutInputCollection': {
		reader: string;
		expand?: Array<string>;
	};
	'testHelpers.testClocks.advance': {
		test_clock: string;
		expand?: Array<string>;
		frozen_time: number;
	};
	'testHelpers.testClocks.create': {
		customer?: string;
		expand?: Array<string>;
		frozen_time: number;
		name?: string;
	};
	'testHelpers.testClocks.delete': {
		test_clock: string;
	};
	'testHelpers.testClocks.get': {
		expand?: Array<string>;
		test_clock: string;
	};
	'testHelpers.testClocks.list': {
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
	};
	'testHelpers.treasury.inboundTransfers.fail': {
		id: string;
		expand?: Array<string>;
		failure_details?: {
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
				| 'other';
			network_details?: {
				ach?: {
					return_code: string;
				};
				type: 'ach';
			};
		};
	};
	'testHelpers.treasury.inboundTransfers.returnInboundTransfer': {
		id: string;
		expand?: Array<string>;
		failure_details?: {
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
				| 'other';
			network_details?: {
				ach?: {
					return_code: string;
				};
				type: 'ach';
			};
		};
	};
	'testHelpers.treasury.inboundTransfers.succeed': {
		id: string;
		expand?: Array<string>;
	};
	'testHelpers.treasury.outboundPayments.fail': {
		id: string;
		expand?: Array<string>;
	};
	'testHelpers.treasury.outboundPayments.post': {
		id: string;
		expand?: Array<string>;
	};
	'testHelpers.treasury.outboundPayments.returnOutboundPayment': {
		id: string;
		expand?: Array<string>;
		returned_details?: {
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
				| 'other';
		};
	};
	'testHelpers.treasury.outboundPayments.update': {
		id: string;
		expand?: Array<string>;
		tracking_details: {
			ach?: {
				trace_id: string;
			};
			type: 'ach' | 'us_domestic_wire';
			us_domestic_wire?: {
				chips?: string;
				imad?: string;
				omad?: string;
			};
		};
	};
	'testHelpers.treasury.outboundTransfers.fail': {
		outbound_transfer: string;
		expand?: Array<string>;
	};
	'testHelpers.treasury.outboundTransfers.post': {
		outbound_transfer: string;
		expand?: Array<string>;
	};
	'testHelpers.treasury.outboundTransfers.returnOutboundTransfer': {
		outbound_transfer: string;
		expand?: Array<string>;
		returned_details?: {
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
				| 'other';
		};
	};
	'testHelpers.treasury.outboundTransfers.update': {
		outbound_transfer: string;
		expand?: Array<string>;
		tracking_details: {
			ach?: {
				trace_id: string;
			};
			type: 'ach' | 'us_domestic_wire';
			us_domestic_wire?: {
				chips?: string;
				imad?: string;
				omad?: string;
			};
		};
	};
	'testHelpers.treasury.receivedCredits.create': {
		amount: number;
		currency: string;
		description?: string;
		expand?: Array<string>;
		financial_account: string;
		initiating_payment_method_details?: {
			type: 'us_bank_account';
			us_bank_account?: {
				account_holder_name?: string;
				account_number?: string;
				routing_number?: string;
			};
		};
		network: 'ach' | 'rtp' | 'us_domestic_wire';
	};
	'testHelpers.treasury.receivedDebits.create': {
		amount: number;
		currency: string;
		description?: string;
		expand?: Array<string>;
		financial_account: string;
		initiating_payment_method_details?: {
			type: 'us_bank_account';
			us_bank_account?: {
				account_holder_name?: string;
				account_number?: string;
				routing_number?: string;
			};
		};
		network: 'ach';
	};
	'threeDSecure.authentications.cancel': {
		authentication: string;
		expand?: Array<string>;
		metadata?: Record<string, string> | '';
	};
	'threeDSecure.authentications.create': {
		acquirer_details?: {
			acquirer_bin: string;
			acquirer_country: string;
			acquirer_merchant_id: string;
			mcc?: string;
			merchant_name?: string;
			requestor_id?: string;
		};
		amount?: number;
		channel: {
			browser?: {
				accept_header: string;
				color_depth?: number;
				device_id?: string;
				ip_address: string;
				java_enabled?: boolean;
				javascript_enabled: boolean;
				language: string;
				screen_height?: number;
				screen_width?: number;
				timezone_offset?: number;
				user_agent: string;
			};
			three_r_i?: {
				previous_authentication: string;
				type:
					| 'delayed_shipment'
					| 'other_payment'
					| 'recurring'
					| 'split_shipment';
			};
			type: 'browser' | 'three_r_i';
		};
		currency?: string;
		directory_server?:
			| 'american_express'
			| 'cartes_bancaires'
			| 'discover'
			| 'mastercard'
			| 'visa';
		expand?: Array<string>;
		flow_preference?: {
			challenge?: {
				type: 'mandated' | 'preferred';
			};
			data_share?: {
				type: 'ds_specific' | 'emv_standard';
			};
			frictionless?: {
				type: 'low_risk' | 'none';
			};
			type: 'challenge' | 'data_share' | 'frictionless';
		};
		future_usage?: {
			installment?: {
				amount: number;
				expiry: {
					date?: string;
					type: 'date' | 'never';
				};
				interval?: 'day';
				interval_count?: number;
				number: number;
			};
			recurring?: {
				amount: number;
				expiry: {
					date?: string;
					type: 'date' | 'never';
				};
				interval?: 'day';
				interval_count?: number;
			};
			type: 'card_on_file' | 'installment' | 'recurring';
		};
		message_category: 'non_payment_authentication' | 'payment_authentication';
		metadata?: Record<string, string> | '';
		payment_method?: string;
		payment_method_data?: {
			billing_details?: {
				address?: {
					city?: string;
					country?: string;
					line1?: string;
					line2?: string;
					postal_code?: string;
					state?: string;
				};
				email?: string;
				name?: string;
				phone?: string;
			};
			card:
				| {
						cvc?: string;
						exp_month: number;
						exp_year: number;
						number: string;
				  }
				| {
						token: string;
				  };
			type: 'card';
		};
		reason?:
			| 'cardholder_authentication'
			| 'issuer_requested'
			| 'liability_shift'
			| 'processing_costs'
			| 'regulatory_compliance';
		shipping_address?: {
			city?: string;
			country?: string;
			line1?: string;
			line2?: string;
			postal_code?: string;
			state?: string;
		};
		submit?: 'always' | 'if_fingerprinting_not_supported' | 'never';
	};
	'threeDSecure.authentications.get': {
		authentication: string;
		expand?: Array<string>;
	};
	'threeDSecure.authentications.list': {
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
		status?:
			| 'canceled'
			| 'error'
			| 'failed'
			| 'requires_challenge'
			| 'requires_submission'
			| 'succeeded';
	};
	'threeDSecure.authentications.submit': {
		authentication: string;
		expand?: Array<string>;
		fingerprinting_result?: string;
		metadata?: Record<string, string> | '';
	};
	'tokens.get': {
		expand?: Array<string>;
		token: string;
	};
	'topups.cancel': {
		topup: string;
		expand?: Array<string>;
	};
	'topups.create': {
		amount: number;
		currency: string;
		description?: string;
		expand?: Array<string>;
		metadata?: Record<string, string> | '';
		payment_method?: string;
		payment_method_options?: {
			us_bank_account?: {
				network: 'ach';
			};
		};
		source?: string;
		statement_descriptor?: string;
		transfer_group?: string;
	};
	'topups.get': {
		expand?: Array<string>;
		topup: string;
	};
	'topups.list': {
		amount?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
		status?: 'canceled' | 'failed' | 'pending' | 'succeeded';
	};
	'topups.update': {
		topup: string;
		description?: string;
		expand?: Array<string>;
		metadata?: Record<string, string> | '';
	};
	'transfers.create': {
		amount?: number;
		currency: string;
		description?: string;
		destination: string;
		expand?: Array<string>;
		metadata?: Record<string, string>;
		source_transaction?: string;
		source_type?: 'bank_account' | 'card' | 'fpx';
		transfer_group?: string;
	};
	'transfers.createReversal': {
		id: string;
		amount?: number;
		description?: string;
		expand?: Array<string>;
		metadata?: Record<string, string> | '';
		refund_application_fee?: boolean;
	};
	'transfers.get': {
		expand?: Array<string>;
		transfer: string;
	};
	'transfers.getReversal': {
		expand?: Array<string>;
		id: string;
		transfer: string;
	};
	'transfers.list': {
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		destination?: string;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
		transfer_group?: string;
	};
	'transfers.listReversals': {
		ending_before?: string;
		expand?: Array<string>;
		id: string;
		limit?: number;
		starting_after?: string;
	};
	'transfers.update': {
		transfer: string;
		description?: string;
		expand?: Array<string>;
		metadata?: Record<string, string> | '';
	};
	'transfers.updateReversal': {
		id: string;
		transfer: string;
		expand?: Array<string>;
		metadata?: Record<string, string> | '';
	};
	'treasury.creditReversals.create': {
		expand?: Array<string>;
		metadata?: Record<string, string>;
		received_credit: string;
	};
	'treasury.creditReversals.get': {
		credit_reversal: string;
		expand?: Array<string>;
	};
	'treasury.creditReversals.list': {
		ending_before?: string;
		expand?: Array<string>;
		financial_account: string;
		limit?: number;
		received_credit?: string;
		starting_after?: string;
		status?: 'canceled' | 'posted' | 'processing';
	};
	'treasury.debitReversals.create': {
		expand?: Array<string>;
		metadata?: Record<string, string>;
		received_debit: string;
	};
	'treasury.debitReversals.get': {
		debit_reversal: string;
		expand?: Array<string>;
	};
	'treasury.debitReversals.list': {
		ending_before?: string;
		expand?: Array<string>;
		financial_account: string;
		limit?: number;
		received_debit?: string;
		resolution?: 'lost' | 'won';
		starting_after?: string;
		status?: 'canceled' | 'completed' | 'processing';
	};
	'treasury.financialAccounts.close': {
		financial_account: string;
		expand?: Array<string>;
		forwarding_settings?: {
			financial_account?: string;
			payment_method?: string;
			type: 'financial_account' | 'payment_method';
		};
	};
	'treasury.financialAccounts.create': {
		expand?: Array<string>;
		features?: {
			card_issuing?: {
				requested: boolean;
			};
			deposit_insurance?: {
				requested: boolean;
			};
			financial_addresses?: {
				aba?: {
					requested: boolean;
				};
			};
			inbound_transfers?: {
				ach?: {
					requested: boolean;
				};
			};
			intra_stripe_flows?: {
				requested: boolean;
			};
			outbound_payments?: {
				ach?: {
					requested: boolean;
				};
				us_domestic_wire?: {
					requested: boolean;
				};
			};
			outbound_transfers?: {
				ach?: {
					requested: boolean;
				};
				us_domestic_wire?: {
					requested: boolean;
				};
			};
		};
		metadata?: Record<string, string>;
		nickname?: string | '';
		platform_restrictions?: {
			inbound_flows?: 'restricted' | 'unrestricted';
			outbound_flows?: 'restricted' | 'unrestricted';
		};
		supported_currencies: Array<string>;
	};
	'treasury.financialAccounts.get': {
		expand?: Array<string>;
		financial_account: string;
	};
	'treasury.financialAccounts.getFeatures': {
		expand?: Array<string>;
		financial_account: string;
	};
	'treasury.financialAccounts.list': {
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
		status?: 'closed' | 'open';
	};
	'treasury.financialAccounts.update': {
		financial_account: string;
		expand?: Array<string>;
		features?: {
			card_issuing?: {
				requested: boolean;
			};
			deposit_insurance?: {
				requested: boolean;
			};
			financial_addresses?: {
				aba?: {
					requested: boolean;
				};
			};
			inbound_transfers?: {
				ach?: {
					requested: boolean;
				};
			};
			intra_stripe_flows?: {
				requested: boolean;
			};
			outbound_payments?: {
				ach?: {
					requested: boolean;
				};
				us_domestic_wire?: {
					requested: boolean;
				};
			};
			outbound_transfers?: {
				ach?: {
					requested: boolean;
				};
				us_domestic_wire?: {
					requested: boolean;
				};
			};
		};
		forwarding_settings?: {
			financial_account?: string;
			payment_method?: string;
			type: 'financial_account' | 'payment_method';
		};
		metadata?: Record<string, string>;
		nickname?: string | '';
		platform_restrictions?: {
			inbound_flows?: 'restricted' | 'unrestricted';
			outbound_flows?: 'restricted' | 'unrestricted';
		};
	};
	'treasury.financialAccounts.updateFeatures': {
		financial_account: string;
		card_issuing?: {
			requested: boolean;
		};
		deposit_insurance?: {
			requested: boolean;
		};
		expand?: Array<string>;
		financial_addresses?: {
			aba?: {
				requested: boolean;
			};
		};
		inbound_transfers?: {
			ach?: {
				requested: boolean;
			};
		};
		intra_stripe_flows?: {
			requested: boolean;
		};
		outbound_payments?: {
			ach?: {
				requested: boolean;
			};
			us_domestic_wire?: {
				requested: boolean;
			};
		};
		outbound_transfers?: {
			ach?: {
				requested: boolean;
			};
			us_domestic_wire?: {
				requested: boolean;
			};
		};
	};
	'treasury.inboundTransfers.cancel': {
		inbound_transfer: string;
		expand?: Array<string>;
	};
	'treasury.inboundTransfers.create': {
		amount: number;
		currency: string;
		description?: string;
		expand?: Array<string>;
		financial_account: string;
		metadata?: Record<string, string>;
		origin_payment_method: string;
		statement_descriptor?: string;
	};
	'treasury.inboundTransfers.get': {
		expand?: Array<string>;
		id: string;
	};
	'treasury.inboundTransfers.list': {
		ending_before?: string;
		expand?: Array<string>;
		financial_account: string;
		limit?: number;
		starting_after?: string;
		status?: 'canceled' | 'failed' | 'processing' | 'succeeded';
	};
	'treasury.outboundPayments.cancel': {
		id: string;
		expand?: Array<string>;
	};
	'treasury.outboundPayments.create': {
		amount: number;
		currency: string;
		customer?: string;
		description?: string;
		destination_payment_method?: string;
		destination_payment_method_data?: {
			billing_details?: {
				address?:
					| {
							city?: string;
							country?: string;
							line1?: string;
							line2?: string;
							postal_code?: string;
							state?: string;
					  }
					| '';
				email?: string | '';
				name?: string | '';
				phone?: string | '';
			};
			financial_account?: string;
			metadata?: Record<string, string>;
			type: 'financial_account' | 'us_bank_account';
			us_bank_account?: {
				account_holder_type?: 'company' | 'individual';
				account_number?: string;
				account_type?: 'checking' | 'savings';
				financial_connections_account?: string;
				routing_number?: string;
			};
		};
		destination_payment_method_options?: {
			us_bank_account?:
				| {
						network?: 'ach' | 'us_domestic_wire';
				  }
				| '';
		};
		end_user_details?: {
			ip_address?: string;
			present: boolean;
		};
		expand?: Array<string>;
		financial_account: string;
		metadata?: Record<string, string>;
		statement_descriptor?: string;
	};
	'treasury.outboundPayments.get': {
		expand?: Array<string>;
		id: string;
	};
	'treasury.outboundPayments.list': {
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		customer?: string;
		ending_before?: string;
		expand?: Array<string>;
		financial_account: string;
		limit?: number;
		starting_after?: string;
		status?: 'canceled' | 'failed' | 'posted' | 'processing' | 'returned';
	};
	'treasury.outboundTransfers.cancel': {
		outbound_transfer: string;
		expand?: Array<string>;
	};
	'treasury.outboundTransfers.create': {
		amount: number;
		currency: string;
		description?: string;
		destination_payment_method?: string;
		destination_payment_method_data?: {
			financial_account?: string;
			type: 'financial_account';
		};
		destination_payment_method_options?: {
			us_bank_account?:
				| {
						network?: 'ach' | 'us_domestic_wire';
				  }
				| '';
		};
		expand?: Array<string>;
		financial_account: string;
		metadata?: Record<string, string>;
		statement_descriptor?: string;
	};
	'treasury.outboundTransfers.get': {
		expand?: Array<string>;
		outbound_transfer: string;
	};
	'treasury.outboundTransfers.list': {
		ending_before?: string;
		expand?: Array<string>;
		financial_account: string;
		limit?: number;
		starting_after?: string;
		status?: 'canceled' | 'failed' | 'posted' | 'processing' | 'returned';
	};
	'treasury.receivedCredits.get': {
		expand?: Array<string>;
		id: string;
	};
	'treasury.receivedCredits.list': {
		ending_before?: string;
		expand?: Array<string>;
		financial_account: string;
		limit?: number;
		linked_flows?: {
			source_flow_type:
				| 'credit_reversal'
				| 'other'
				| 'outbound_payment'
				| 'outbound_transfer'
				| 'payout';
		};
		starting_after?: string;
		status?: 'failed' | 'succeeded';
	};
	'treasury.receivedDebits.get': {
		expand?: Array<string>;
		id: string;
	};
	'treasury.receivedDebits.list': {
		ending_before?: string;
		expand?: Array<string>;
		financial_account: string;
		limit?: number;
		starting_after?: string;
		status?: 'failed' | 'succeeded';
	};
	'treasury.transactionEntries.get': {
		expand?: Array<string>;
		id: string;
	};
	'treasury.transactionEntries.list': {
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		effective_at?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		ending_before?: string;
		expand?: Array<string>;
		financial_account: string;
		limit?: number;
		order_by?: 'created' | 'effective_at';
		starting_after?: string;
		transaction?: string;
	};
	'treasury.transactions.get': {
		expand?: Array<string>;
		id: string;
	};
	'treasury.transactions.list': {
		created?:
			| {
					gt?: number;
					gte?: number;
					lt?: number;
					lte?: number;
			  }
			| number;
		ending_before?: string;
		expand?: Array<string>;
		financial_account: string;
		limit?: number;
		order_by?: 'created' | 'posted_at';
		starting_after?: string;
		status?: 'open' | 'posted' | 'void';
		status_transitions?: {
			posted_at?:
				| {
						gt?: number;
						gte?: number;
						lt?: number;
						lte?: number;
				  }
				| number;
		};
	};
	'webhookEndpoints.create': {
		api_version?:
			| '2011-01-01'
			| '2011-06-21'
			| '2011-06-28'
			| '2011-08-01'
			| '2011-09-15'
			| '2011-11-17'
			| '2012-02-23'
			| '2012-03-25'
			| '2012-06-18'
			| '2012-06-28'
			| '2012-07-09'
			| '2012-09-24'
			| '2012-10-26'
			| '2012-11-07'
			| '2013-02-11'
			| '2013-02-13'
			| '2013-07-05'
			| '2013-08-12'
			| '2013-08-13'
			| '2013-10-29'
			| '2013-12-03'
			| '2014-01-31'
			| '2014-03-13'
			| '2014-03-28'
			| '2014-05-19'
			| '2014-06-13'
			| '2014-06-17'
			| '2014-07-22'
			| '2014-07-26'
			| '2014-08-04'
			| '2014-08-20'
			| '2014-09-08'
			| '2014-10-07'
			| '2014-11-05'
			| '2014-11-20'
			| '2014-12-08'
			| '2014-12-17'
			| '2014-12-22'
			| '2015-01-11'
			| '2015-01-26'
			| '2015-02-10'
			| '2015-02-16'
			| '2015-02-18'
			| '2015-03-24'
			| '2015-04-07'
			| '2015-06-15'
			| '2015-07-07'
			| '2015-07-13'
			| '2015-07-28'
			| '2015-08-07'
			| '2015-08-19'
			| '2015-09-03'
			| '2015-09-08'
			| '2015-09-23'
			| '2015-10-01'
			| '2015-10-12'
			| '2015-10-16'
			| '2016-02-03'
			| '2016-02-19'
			| '2016-02-22'
			| '2016-02-23'
			| '2016-02-29'
			| '2016-03-07'
			| '2016-06-15'
			| '2016-07-06'
			| '2016-10-19'
			| '2017-01-27'
			| '2017-02-14'
			| '2017-04-06'
			| '2017-05-25'
			| '2017-06-05'
			| '2017-08-15'
			| '2017-12-14'
			| '2018-01-23'
			| '2018-02-05'
			| '2018-02-06'
			| '2018-02-28'
			| '2018-05-21'
			| '2018-07-27'
			| '2018-08-23'
			| '2018-09-06'
			| '2018-09-24'
			| '2018-10-31'
			| '2018-11-08'
			| '2019-02-11'
			| '2019-02-19'
			| '2019-03-14'
			| '2019-05-16'
			| '2019-08-14'
			| '2019-09-09'
			| '2019-10-08'
			| '2019-10-17'
			| '2019-11-05'
			| '2019-12-03'
			| '2020-03-02'
			| '2020-08-27'
			| '2022-08-01'
			| '2022-11-15'
			| '2023-08-16'
			| '2023-10-16'
			| '2024-04-10'
			| '2024-06-20'
			| '2024-09-30.acacia'
			| '2024-10-28.acacia'
			| '2024-11-20.acacia'
			| '2024-12-18.acacia'
			| '2025-01-27.acacia'
			| '2025-02-24.acacia'
			| '2025-03-01.dashboard'
			| '2025-03-31.basil'
			| '2025-04-30.basil'
			| '2025-05-28.basil'
			| '2025-06-30.basil'
			| '2025-07-30.basil'
			| '2025-08-27.basil'
			| '2025-09-30.clover'
			| '2025-10-29.clover'
			| '2025-11-17.clover'
			| '2025-12-15.clover'
			| '2026-01-28.clover'
			| '2026-02-25.clover'
			| '2026-03-25.dahlia'
			| '2026-04-22.dahlia'
			| '2026-05-27.dahlia'
			| '2026-06-24.dahlia'
			| '2026-07-29.dahlia'
			| '2026-08-26.dahlia'
			| '2026-09-30.endive'
			| '2026-10-28.endive'
			| '2026-11-18.endive';
		connect?: boolean;
		description?: string | '';
		enabled_events: Array<
			| '*'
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
		>;
		expand?: Array<string>;
		metadata?: Record<string, string> | '';
		url: string;
	};
	'webhookEndpoints.delete': {
		webhook_endpoint: string;
	};
	'webhookEndpoints.get': {
		expand?: Array<string>;
		webhook_endpoint: string;
	};
	'webhookEndpoints.list': {
		ending_before?: string;
		expand?: Array<string>;
		limit?: number;
		starting_after?: string;
	};
	'webhookEndpoints.update': {
		webhook_endpoint: string;
		description?: string | '';
		disabled?: boolean;
		enabled_events?: Array<
			| '*'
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
		>;
		expand?: Array<string>;
		metadata?: Record<string, string> | '';
		url?: string;
	};
};

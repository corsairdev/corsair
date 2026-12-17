import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Route } from '../client';
import { send } from '../client';
import type { XenditContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	id: string,
	riskLevel: 'read' | 'write' | 'destructive',
	description: string,
	input: I,
	output: O,
	route: Route,
) {
	const endpoint: CorsairEndpoint<
		XenditContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) throw new Error('Invalid Xendit ' + id + ' input');
		const result = output.safeParse(
			await send(ctx.key, id, route, parsed.data as Record<string, unknown>),
		);
		if (!result.success)
			throw new Error(
				'Invalid or empty Xendit ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		return result.data;
	};
	return { endpoint, input, output, riskLevel, description };
}

// Generated from https://docs.xendit.co/llms.txt
const args0 = z.strictObject({
	dispute_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const result0 = z.object({ dispute_id: z.string(), message: z.string() });
const responseCurrency1 = z.literal([
	'IDR',
	'PHP',
	'VND',
	'THB',
	'SGD',
	'MYR',
	'USD',
	'HKD',
	'AUD',
	'GBP',
	'EUR',
	'JPY',
	'MXN',
	'AED',
	'AFN',
	'ALL',
	'AMD',
	'AOA',
	'ARS',
	'AWG',
	'AZN',
	'BAM',
	'BBD',
	'BDT',
	'BGN',
	'BHD',
	'BIF',
	'BMD',
	'BND',
	'BOB',
	'BOV',
	'BRL',
	'BSD',
	'BTN',
	'BWP',
	'BYN',
	'BZD',
	'CAD',
	'CDF',
	'CHF',
	'CLF',
	'CLP',
	'CNY',
	'COP',
	'COU',
	'CRC',
	'CUC',
	'CUP',
	'CVE',
	'CZK',
	'DJF',
	'DKK',
	'DOP',
	'DZD',
	'EGP',
	'ERN',
	'ETB',
	'FJD',
	'FKP',
	'GEL',
	'GHS',
	'GIP',
	'GMD',
	'GNF',
	'GTQ',
	'GYD',
	'HNL',
	'HTG',
	'HUF',
	'ILS',
	'INR',
	'IQD',
	'IRR',
	'ISK',
	'JMD',
	'JOD',
	'KES',
	'KGS',
	'KHR',
	'KMF',
	'KPW',
	'KRW',
	'KWD',
	'KYD',
	'KZT',
	'LAK',
	'LBP',
	'LKR',
	'LRD',
	'LSL',
	'LYD',
	'MAD',
	'MDL',
	'MGA',
	'MKD',
	'MMK',
	'MNT',
	'MOP',
	'MRU',
	'MUR',
	'MVR',
	'MWK',
	'MZN',
	'NAD',
	'NGN',
	'NIO',
	'NOK',
	'NPR',
	'NZD',
	'OMR',
	'PAB',
	'PEN',
	'PGK',
	'PKR',
	'PLN',
	'PYG',
	'QAR',
	'RON',
	'RSD',
	'RUB',
	'RWF',
	'SAR',
	'SBD',
	'SCR',
	'SDG',
	'SEK',
	'SHP',
	'SLE',
	'SOS',
	'SRD',
	'SSP',
	'STN',
	'SVC',
	'SYP',
	'SZL',
	'TJS',
	'TMT',
	'TND',
	'TOP',
	'TRY',
	'TTD',
	'TWD',
	'TZS',
	'UAH',
	'UGX',
	'UYU',
	'UZS',
	'VEF',
	'VES',
	'VUV',
	'WST',
	'XAF',
	'XCD',
	'XCG',
	'XOF',
	'XPF',
	'YER',
	'ZAR',
	'ZMW',
	'ZWG',
	'ZWL',
]);
const responseCapturesItem2 = z
	.object({
		capture_timestamp: z.string().nullish(),
		capture_id: z.string().nullish(),
		capture_amount: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseStatus3 = z.literal([
	'AUTHORIZED',
	'CANCELED',
	'SUCCEEDED',
	'FAILED',
	'EXPIRED',
	'PENDING',
]);
const responseAuthorizationData4 = z
	.object({
		authorization_code: z.string().nullish(),
		cvn_verification_result: z.literal(['M', 'N']).nullish(),
		address_verification_result: z.literal(['M', 'N']).nullish(),
		retrieval_reference_number: z.string().nullish(),
		network_response_code: z.string().nullish(),
		network_response_code_descriptor: z.string().nullish(),
		network_transaction_id: z.string().nullish(),
		transaction_link_id: z.string().nullish(),
		acquirer_merchant_id: z.string().nullish(),
		reconciliation_id: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseARes5 = z
	.object({
		eci: z.string().nullish(),
		message_version: z.string().nullish(),
		authentication_value: z.string().nullish(),
		ds_trans_id: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseAuthenticationData6 = z
	.object({
		flow: z.literal(['FULL_AUTH', 'FRICTIONLESS']).nullish(),
		a_res: responseARes5.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePaymentDetails7 = z
	.object({
		authorization_data: responseAuthorizationData4.nullish(),
		authentication_data: responseAuthenticationData6.nullish(),
		digital_wallet: z.string().nullish(),
		issuer_name: z.string().nullish(),
		payer_account_number: z.string().nullish(),
		payer_name: z.string().nullish(),
		receipt_id: z.string().nullish(),
		remark: z.string().nullish(),
		network: z.string().nullish(),
		fund_source: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseFailureCode8 = z.literal([
	'ACCOUNT_ACCESS_BLOCKED',
	'INVALID_MERCHANT_SETTINGS',
	'INVALID_ACCOUNT_DETAILS',
	'PAYMENT_ATTEMPT_COUNTS_EXCEEDED',
	'USER_DEVICE_UNREACHABLE',
	'CHANNEL_UNAVAILABLE',
	'INSUFFICIENT_BALANCE',
	'ACCOUNT_NOT_ACTIVATED',
	'INVALID_TOKEN',
	'SERVER_ERROR',
	'PARTNER_TIMEOUT_ERROR',
	'TIMEOUT_ERROR',
	'USER_DECLINED_PAYMENT',
	'USER_DID_NOT_AUTHORIZE',
	'PAYMENT_REQUEST_EXPIRED',
	'FAILURE_DETAILS_UNAVAILABLE',
	'EXPIRED_OTP',
	'INVALID_OTP',
	'PAYMENT_AMOUNT_LIMITS_EXCEEDED',
	'OTP_ATTEMPT_COUNTS_EXCEEDED',
	'CARD_DECLINED',
	'DECLINED_BY_ISSUER',
	'ISSUER_UNAVAILABLE',
	'INVALID_CVV',
	'DECLINED_BY_PROCESSOR',
	'CAPTURE_AMOUNT_EXCEEDED ',
	'AUTHENTICATION_FAILED',
	'PROCESSOR_ERROR',
	'EXPIRED_CARD',
	'STOLEN_CARD',
	'INACTIVE_OR_UNAUTHORIZED_CARD',
	'INVALID_MERCHANT_CREDENTIALS',
	'SUSPECTED_FRAUDULENT',
]);
const responseLatestPayment9 = z
	.object({
		payment_id: z.string().nullish(),
		business_id: z.string().nullish(),
		reference_id: z.string().nullish(),
		payment_request_id: z.string().nullish(),
		payment_token_id: z.string().nullish(),
		customer_id: z.string().nullish(),
		type: z.literal(['PAY', 'PAY_AND_SAVE', 'REUSABLE_PAYMENT_CODE']).nullish(),
		country: z
			.literal(['ID', 'PH', 'VN', 'TH', 'SG', 'MY', 'HK', 'MX'])
			.nullish(),
		currency: responseCurrency1.nullish(),
		request_amount: z.number().nullish(),
		capture_method: z.literal(['AUTOMATIC', 'MANUAL']).nullish(),
		channel_code: z.string().nullish(),
		captures: z.array(responseCapturesItem2).nullish(),
		status: responseStatus3.nullish(),
		payment_details: responsePaymentDetails7.nullish(),
		failure_code: responseFailureCode8.nullish(),
		created: z.string().nullish(),
		updated: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseType10 = z.literal([
	'PRESENT_TO_CUSTOMER',
	'REDIRECT_CUSTOMER',
	'API_POST_REQUEST',
]);
const responseDescriptor11 = z.literal([
	'CAPTURE_PAYMENT',
	'PAYMENT_CODE',
	'QR_STRING',
	'VIRTUAL_ACCOUNT_NUMBER',
	'WEB_URL',
	'DEEPLINK_URL',
	'VALIDATE_OTP',
	'RESEND_OTP',
]);
const responseActionsItem12 = z
	.object({
		type: responseType10.nullish(),
		descriptor: responseDescriptor11.nullish(),
		value: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseStatus13 = z.literal([
	'ACCEPTING_PAYMENTS',
	'REQUIRES_ACTION',
	'AUTHORIZED',
	'CANCELED',
	'EXPIRED',
	'SUCCEEDED',
	'FAILED',
]);
const responseCancelPaymentRequestResult14 = z
	.object({
		business_id: z.string().nullish(),
		reference_id: z.string().nullish(),
		payment_request_id: z.string().nullish(),
		payment_token_id: z.string().nullish(),
		customer_id: z.string().nullish(),
		latest_payment_id: z.string().nullish(),
		latest_payment: responseLatestPayment9.nullish(),
		type: z.literal(['PAY', 'PAY_AND_SAVE', 'REUSABLE_PAYMENT_CODE']).nullish(),
		country: z
			.literal(['ID', 'PH', 'VN', 'TH', 'SG', 'MY', 'HK', 'MX'])
			.nullish(),
		currency: responseCurrency1.nullish(),
		request_amount: z.number().nullish(),
		capture_method: z.literal(['AUTOMATIC', 'MANUAL']).nullish(),
		channel_code: z.string().nullish(),
		channel_properties: z.record(z.string(), z.json()).nullish(),
		actions: z.array(responseActionsItem12).nullish(),
		status: responseStatus13.nullish(),
		failure_code: responseFailureCode8.nullish(),
		description: z.string().nullish(),
		created: z.string().nullish(),
		updated: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args1 = z.strictObject({
	'api-version': z
		.literal(['2024-11-11'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	payment_request_id: z
		.string()
		.min(39)
		.max(39)
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseStatus15 = z.literal([
	'REQUIRES_ACTION',
	'PENDING',
	'ACTIVE',
	'FAILED',
	'EXPIRED',
	'CANCELED',
]);
const responseTokenDetails16 = z
	.object({
		authorization_data: responseAuthorizationData4.nullish(),
		authentication_data: responseAuthenticationData6.nullish(),
		account_name: z.string().nullish(),
		account_balance: z.string().nullish(),
		account_point_balance: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseFailureCode17 = z.literal([
	'ACCOUNT_ALREADY_LINKED',
	'INVALID_ACCOUNT_DETAILS',
	'AUTHENTICATION_FAILED',
	'CARD_DECLINED',
	'CAPTURE_AMOUNT_EXCEEDED ',
	'INSUFFICIENT_BALANCE',
	'ISSUER_UNAVAILABLE',
	'CHANNEL_UNAVAILABLE',
	'INVALID_MERCHANT_SETTINGS',
]);
const responseCancelPaymentTokenResult18 = z
	.object({
		payment_token_id: z.string().nullish(),
		channel_code: z.string().nullish(),
		country: z
			.literal(['ID', 'PH', 'VN', 'TH', 'SG', 'MY', 'HK', 'MX'])
			.nullish(),
		business_id: z.string().nullish(),
		customer_id: z.string().nullish(),
		reference_id: z.string().nullish(),
		currency: responseCurrency1.nullish(),
		channel_properties: z.record(z.string(), z.json()).nullish(),
		actions: z.array(responseActionsItem12).nullish(),
		status: responseStatus15.nullish(),
		token_details: responseTokenDetails16.nullish(),
		failure_code: responseFailureCode17.nullish(),
		description: z.string().nullish(),
		created: z.string().nullish(),
		updated: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args2 = z.strictObject({
	'api-version': z
		.literal(['2024-11-11'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	payment_token_id: z
		.string()
		.min(39)
		.max(39)
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const args3 = z.strictObject({
	'api-version': z
		.literal(['2024-11-11'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	payment_id: z
		.string()
		.min(39)
		.max(39)
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseStatus19 = z.literal([
	'ACCEPTED',
	'PENDING_COMPLIANCE_ASSESSMENT',
	'REJECTED',
	'ROUTING',
	'REQUESTED',
	'READY',
	'LOCKED',
	'EXPIRED',
	'FAILED',
	'SUCCEEDED',
	'CANCELLED',
	'REVERSED',
]);
const responseSourceCurrency20 = z.literal([
	'USD',
	'SGD',
	'IDR',
	'PHP',
	'MYR',
	'THB',
	'VND',
	'HKD',
	'MXN',
	'CNY',
	'KRW',
	'AUD',
	'EUR',
]);
const responsePersonalIdType21 = z.literal([
	'BIRTH_CERTIFICATE',
	'BANK_STATEMENT',
	'DRIVING_LICENSE',
	'IDENTITY_CARD',
	'PASSPORT',
	'VISA',
	'BUSINESS_REGISTRATION',
	'BUSINESS_LICENSE',
]);
const responseDetails22 = z
	.object({
		date_of_birth: z.string().nullish(),
		country_of_birth: z.string().nullish(),
		nationality: z.string().nullish(),
		personal_id_type: responsePersonalIdType21.nullish(),
		personal_id_value: z.string().nullish(),
		personal_id_expiration_date: z.string().nullish(),
		personal_id_country: z.string().nullish(),
		personal_email: z.string().nullish(),
		personal_mobile_number: z.string().nullish(),
		gender: z.literal(['MALE', 'FEMALE', 'OTHER']).nullish(),
		occupation: z.string().nullish(),
		date_of_incorporation: z.string().nullish(),
		registration_number: z.string().nullish(),
		business_phone_number: z.string().nullish(),
		nature_of_business: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseSender23 = z.object({
	type: z.literal(['INDIVIDUAL', 'BUSINESS']),
	business_name: z.string().nullish(),
	given_name: z.string().nullish(),
	given_name_non_roman: z.string().nullish(),
	surname_non_roman: z.string().nullish(),
	details: responseDetails22.nullish(),
});
const responseRelationship24 = z.literal([
	'BRANCH_REPRESENTATIVE_OFFICE',
	'BUSINESS_PARTNER',
	'CHILDREN',
	'CREDITOR',
	'CUSTOMER',
	'DEBTOR',
	'EMPLOYEE',
	'EX_SPOUSE',
	'FRANCHISEE_FRANCHISOR',
	'GRANDPARENTS',
	'HOLDING_COMPANY',
	'MAID',
	'OWNSELF',
	'PARENTS',
	'RELATIVE',
	'SIBLING',
	'SPOUSE',
	'SUBSIDIARY_COMPANY',
	'SUPPLIER',
	'FRIEND',
	'GOVERNMENT_BODY',
	'EDUCATION_INSTITUTION',
	'NON_GOVERNMENT_BODY',
	'OTHER',
]);
const responseRoutingType125 = z.literal([
	'SWIFT',
	'IBAN',
	'SORT_CODE',
	'ABA',
	'BSB',
	'WALLET',
	'CLABE',
	'MOBILE_NO',
	'BUSINESS_REG_NO',
	'NATIONAL_ID',
]);
const responseAccountDetails26 = z.object({
	currency: z.string(),
	account_country: z.string(),
	account_holder_name: z.string(),
	routing_type_1: responseRoutingType125,
	routing_value_1: z.string(),
	routing_type_2: z.string().nullish(),
	routing_value_2: z.string().nullish(),
	account_type: z.literal(['CHECKING', 'SAVINGS']).nullish(),
});
const responseRecipient27 = z.object({
	type: z.literal(['INDIVIDUAL', 'BUSINESS']),
	business_name: z.string().nullish(),
	given_name: z.string().nullish(),
	given_name_non_roman: z.string().nullish(),
	surname_non_roman: z.string().nullish(),
	relationship: responseRelationship24,
	details: responseDetails22.nullish(),
	account_details: responseAccountDetails26,
});
const responseSourceOfFund28 = z.literal([
	'INVESTMENT',
	'PERSONAL_SAVINGS',
	'BUSINESS_REVENUE',
	'LEGACY',
	'BUSINESS_ARRANGEMENT',
	'LOAN',
	'SALARY',
	'OTHER',
]);
const responsePurposeCode29 = z.literal([
	'SELF',
	'FAMILY',
	'EDUCATION',
	'MEDICAL',
	'HOTEL',
	'TRAVEL',
	'UTILITIES',
	'LOAN_REPAYMENT',
	'TAX_PAYMENT',
	'RESIDENCE_PURCHASE',
	'RESIDENCE_RENT',
	'INSURANCE',
	'MUTUAL_FUND',
	'SHARES_INVESTMENT',
	'DONATION',
	'ADVERTISING',
	'ROYALTY_FEES',
	'BROKER_FEES',
	'ADVISORS',
	'OFFICE',
	'CONSTRUCTION',
	'SHIPMENT',
	'EXPORT',
	'DELIVERY',
	'TRADES',
	'SALARY',
	'REFUND',
	'OTHER',
]);
const responseReceiptNotification30 = z.object({
	email_to: z.array(z.string()),
	email_cc: z.array(z.string()).nullish(),
	email_bcc: z.array(z.string()).nullish(),
});
const responseType31 = z.literal([
	'INVOICE',
	'PURCHASE_ORDER',
	'CONTRACT',
	'DELIVERY_SLIP',
	'CUSTOMS_DECLARATION',
	'BILL_OF_LADING',
	'OTHERS',
]);
const responseUnderlyingDocumentsItem32 = z
	.object({
		type: responseType31.nullish(),
		reference_no: z.string().nullish(),
		file_id: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseFailureCode33 = z.literal([
	'INSUFFICIENT_BALANCE',
	'INVALID_DESTINATION',
	'DESTINATION_MAXIMUM_LIMIT',
	'ACCOUNT_NAME_MISMATCH',
	'REJECTED_BY_CHANNEL',
	'TEMPORARY_TRANSFER_ERROR',
	'TRANSFER_ERROR',
	'SLS_SENDER',
	'SLS_RECIPIENT',
]);
const responsePayoutsCancelResult34 = z.object({
	payout_id: z.string(),
	status: responseStatus19,
	reference_id: z.string(),
	type: z.literal(['B2B', 'B2C', 'C2C', 'C2B']),
	processor_reference: z.string().nullish(),
	source_currency: responseSourceCurrency20.nullish(),
	source_amount: z.int().nullish(),
	destination_currency: responseSourceCurrency20,
	destination_amount: z.int(),
	sender: responseSender23,
	recipient: responseRecipient27,
	source_of_fund: responseSourceOfFund28.nullish(),
	purpose_code: responsePurposeCode29.nullish(),
	description: z.string().nullish(),
	receipt_notification: responseReceiptNotification30.nullish(),
	underlying_documents: z.array(responseUnderlyingDocumentsItem32).nullish(),
	created: z.string(),
	updated: z.string(),
	estimated_arrival_time: z.string().nullish(),
	failure_code: responseFailureCode33.nullish(),
	business_id: z.string(),
});
const args4 = z.strictObject({
	'api-version': z.string().refine((value) => /^[ -~]+$/.test(String(value))),
	payout_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseType35 = z.literal([
	'DIGITAL_PRODUCT',
	'PHYSICAL_PRODUCT',
	'DIGITAL_SERVICE',
	'PHYSICAL_SERVICE',
	'FEE',
]);
const responseItemsItem36 = z.object({
	reference_id: z.string(),
	type: responseType35,
	name: z.string(),
	net_unit_amount: z.number(),
	quantity: z.int(),
	url: z.string().nullish(),
	image_url: z.string().nullish(),
	category: z.string(),
	subcategory: z.string().nullish(),
	description: z.string().nullish(),
});
const responseSchedule37 = z.object({
	interval: z.literal(['DAY', 'WEEK', 'MONTH']),
	interval_count: z.int(),
	total_recurrence: z.int().nullish(),
	anchor_date: z.string().nullish(),
	retry_interval: z.literal(['DAY', 'WEEK', 'MONTH']).nullish(),
	retry_interval_count: z.int().nullish(),
	total_retry: z.int().nullish(),
	failed_attempt_notifications: z.array(z.int()).nullish(),
	timezone: z.string().nullish(),
});
const responseSubscription38 = z
	.object({
		schedule: responseSchedule37,
		payment_link_for_failed_attempt: z.boolean().nullish(),
		failed_cycle_action: z.literal(['RESUME', 'STOP']).nullish(),
	})
	.nullable();
const responseComponentsConfiguration39 = z
	.object({
		origins: z.array(z.string()).nullish(),
		return_url: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0)
	.nullable();
const responseCancelSessionByIdResult40 = z
	.object({
		payment_session_id: z.string().nullish(),
		created: z.string().nullish(),
		updated: z.string().nullish(),
		reference_id: z.string().nullish(),
		customer_id: z.string().nullish(),
		session_type: z.literal(['SAVE', 'PAY', 'SUBSCRIPTION']).nullish(),
		allow_save_payment_method: z
			.literal(['DISABLED', 'OPTIONAL', 'FORCED'])
			.nullish(),
		currency: z
			.literal(['IDR', 'PHP', 'VND', 'THB', 'SGD', 'MYR', 'USD'])
			.nullish(),
		amount: z.number().nullish(),
		country: z.literal(['ID', 'PH', 'VN', 'TH', 'SG', 'MY']).nullish(),
		mode: z.literal(['PAYMENT_LINK', 'COMPONENTS']).nullish(),
		capture_method: z.literal(['AUTOMATIC', 'MANUAL']).nullish(),
		channel_properties: z.record(z.string(), z.json()).nullish(),
		allowed_payment_channels: z.array(z.string()).nullish(),
		expires_at: z.string().nullish(),
		expires_ttl: z.int().nullish(),
		locale: z.string().nullish(),
		description: z.string().nullish(),
		items: z.array(responseItemsItem36).nullable().nullish(),
		success_return_url: z.string().nullish(),
		cancel_return_url: z.string().nullish(),
		status: z.literal(['ACTIVE', 'COMPLETED', 'EXPIRED', 'CANCELED']).nullish(),
		notification_channels: z.array(z.literal(['EMAIL'])).nullish(),
		subscription: responseSubscription38.nullish(),
		payment_token_id: z.string().nullable().nullish(),
		payment_id: z.string().nullable().nullish(),
		payment_request_id: z.string().nullable().nullish(),
		latest_payment_request_id: z.string().nullable().nullish(),
		latest_payment_token_id: z.string().nullable().nullish(),
		recurring_plan_id: z.string().nullable().nullish(),
		business_id: z.string().nullish(),
		components_sdk_key: z.string().nullable().nullish(),
		components_configuration: responseComponentsConfiguration39.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args5 = z.strictObject({
	session_id: z
		.string()
		.min(27)
		.max(27)
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'for-user-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const responseStatus41 = z.literal([
	'SCHEDULED',
	'PENDING',
	'RETRYING',
	'FAILED',
	'SUCCEEDED',
	'CANCELLED',
]);
const responseStatus42 = z.literal([
	'SUCCEEDED',
	'FAILED',
	'PENDING',
	'PENDING_FROM_SESSION',
]);
const responsePaymentSession43 = z
	.object({ session_id: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0)
	.nullable();
const responseAttemptDetailsItem44 = z.object({
	attempt_number: z.int(),
	action_number: z.int(),
	type: z.literal(['INITIAL', 'RETRY', 'FORCED', 'PAYMENT_LINK']),
	created: z.string(),
	payment_id: z.string().nullable(),
	payment_token_id: z.string().nullable().nullish(),
	status: responseStatus42,
	failure_code: z.string().nullable(),
	next_retry_timestamp: z.string().nullable(),
	payment_session: responsePaymentSession43.nullish(),
});
const responseCancelRecurringCycleResult45 = z.object({
	id: z.string().min(1),
	type: z.literal(['SCHEDULED', 'IMMEDIATE']).nullish(),
	reference_id: z.string().nullish(),
	plan_id: z.string().nullish(),
	customer_id: z.string().nullish(),
	cycle_number: z.int().nullish(),
	status: responseStatus41.nullish(),
	attempt_details: z.array(responseAttemptDetailsItem44).nullish(),
	attempt_count: z.int().nullish(),
	forced_attempt_count: z.int().nullish(),
	scheduled_timestamp: z.string().nullish(),
	currency: z.string().nullish(),
	amount: z.number().nullish(),
	created: z.string().nullish(),
	updated: z.string().nullish(),
});
const args6 = z.strictObject({
	'api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'for-user-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	plan_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const args7 = z.strictObject({
	'api-version': z
		.literal(['2024-11-11'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	payment_id: z
		.string()
		.min(39)
		.max(39)
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ capture_amount: z.number().min(0).optional() }),
});
const inputPaymentOptionsBody46 = z.strictObject({
	channel_code: z.string(),
	country: z.literal(['ID', 'PH', 'VN', 'TH', 'SG', 'MY', 'HK', 'MX']),
	amount: z.number(),
	currency: responseCurrency1,
	customer_id: z.string().max(41).optional(),
	channel_properties: z
		.strictObject({ card_number: z.string().nullable().optional() })
		.optional(),
});
const responseInstallmentPlansItem47 = z.object({
	interval: z.string(),
	interval_count: z.number(),
	terms: z.number(),
	installment_amount: z.number(),
	total_amount: z.number(),
	interest_rate: z.number().nullable().nullish(),
	description: z.string().nullable().nullish(),
	code: z.string().nullable().nullish(),
});
const responsePaymentOptionsResult48 = z
	.object({
		channel_code: z.string().nullish(),
		country: z
			.literal(['ID', 'PH', 'VN', 'TH', 'SG', 'MY', 'HK', 'MX'])
			.nullish(),
		amount: z.number().nullish(),
		currency: responseCurrency1.nullish(),
		installment_plans: z.array(responseInstallmentPlansItem47).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args8 = z.strictObject({
	'api-version': z
		.literal(['2024-10-31', '2024-11-11'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'business-id': z.string().refine((value) => /^[ -~]+$/.test(String(value))),
	body: inputPaymentOptionsBody46,
});
const inputReason49 = z.literal([
	'FRAUDULENT',
	'DUPLICATE',
	'REQUESTED_BY_CUSTOMER',
	'CANCELLATION',
	'OTHERS',
]);
const inputMetadata50 = z.record(
	z.string(),
	z.union([z.string().max(500).nullable(), z.number(), z.boolean()]),
);
const inputCreateRefundBody51 = z.strictObject({
	reference_id: z.string().min(1).max(255),
	payment_id: z.string().min(1),
	amount: z.number().min(0).optional(),
	reason: inputReason49,
	metadata: inputMetadata50.optional(),
});
const responseRefundDetails52 = z
	.object({ acquirer_reference_id: z.string().nullable().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseCreateRefundResult53 = z
	.object({
		refund_id: z.string().nullish(),
		reference_id: z.string().nullish(),
		business_id: z.string().nullish(),
		payment_id: z.string().nullish(),
		status: z.literal(['SUCCEEDED', 'FAILED', 'PENDING']).nullish(),
		amount: z.number().nullish(),
		currency: responseCurrency1.nullish(),
		channel_code: z.string().nullish(),
		reason: inputReason49.nullish(),
		created: z.string().nullish(),
		updated: z.string().nullish(),
		failure_code: z.string().nullable().nullish(),
		refund_details: responseRefundDetails52.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args9 = z.strictObject({
	'api-version': z
		.literal(['2024-11-11'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'for-user-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateRefundBody51,
});
const args10 = z.strictObject({
	'api-version': z
		.literal(['2024-11-11'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'for-user-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	payment_id: z.string().min(1),
});
const result10 = z.array(responseCreateRefundResult53);
const inputConversionsCreateBody54 = z.strictObject({
	quote_id: z.string(),
	reference_id: z.string(),
});
const responseConversionsCreateResult55 = z.object({
	conversion_id: z.string(),
	quote_id: z.string(),
	reference_id: z.string(),
	source_amount: z.number(),
	source_currency: responseSourceCurrency20,
	destination_amount: z.number(),
	destination_currency: responseSourceCurrency20,
	fx_rate: z.number(),
	status: z.literal(['PENDING', 'SUCCEEDED', 'FAILED']),
	created: z.string(),
	updated: z.string(),
	failure_code: z.literal(['INSUFFICIENT_BALANCE']).nullish(),
});
const args11 = z.strictObject({
	'api-version': z.string().refine((value) => /^[ -~]+$/.test(String(value))),
	body: inputConversionsCreateBody54,
});
const inputEmployment56 = z
	.strictObject({
		employer_name: z.string().min(1).max(50).optional(),
		nature_of_business: z.string().min(1).max(50).optional(),
		role_description: z.string().min(1).max(50).optional(),
	})
	.nullable();
const inputIndividualDetail57 = z.strictObject({
	given_names: z.string().min(1).max(50),
	surname: z.string().min(1).max(50).nullable().optional(),
	nationality: z.string().min(2).max(2).nullable().optional(),
	place_of_birth: z.string().min(1).max(60).nullable().optional(),
	date_of_birth: z.string().min(10).max(10).nullable().optional(),
	gender: z.literal(['MALE', 'FEMALE', 'OTHER']).nullable().optional(),
	employment: inputEmployment56.optional(),
});
const inputBusinessType58 = z.literal([
	'SOLE_PROPRIETOR',
	'PARTNERSHIP',
	'COOPERATIVE',
	'TRUST',
	'NON_PROFIT',
	'GOVERNMENT',
	'CORPORATION',
]);
const inputBusinessDetail59 = z.strictObject({
	business_name: z.string().min(1).max(50),
	trading_name: z.string().min(1).max(50).nullable().optional(),
	business_type: inputBusinessType58.optional(),
	nature_of_business: z.string().min(1).max(50).nullable().optional(),
	business_domicile: z.string().nullable().optional(),
	date_of_registration: z.iso.date().nullable().optional(),
});
const inputAddresses60 = z.strictObject({
	country: z.string().min(2).max(2),
	street_line1: z.string().min(1).max(255).optional(),
	street_line2: z.string().min(1).max(255).optional(),
	city: z.string().min(1).max(255).optional(),
	province_state: z.string().min(1).max(255).optional(),
	postal_code: z.string().min(1).max(255).optional(),
	category: z.literal(['HOME', 'WORK', 'PROVINCIAL']).optional(),
	is_primary: z.boolean().optional(),
});
const inputSubType61 = z.literal([
	'NATIONAL_ID',
	'CONSULAR_ID',
	'VOTER_ID',
	'POSTAL_ID',
	'RESIDENCE_PERMIT',
	'TAX_ID',
	'STUDENT_ID',
	'MILITARY_ID',
	'MEDICAL_ID',
	'OTHERS',
]);
const inputKycDocumentsItem62 = z.strictObject({
	country: z.string().min(2).max(2),
	type: responsePersonalIdType21.optional(),
	sub_type: inputSubType61.optional(),
	document_name: z.string().max(255).optional(),
	document_number: z.string().max(255).optional(),
	expires_at: z.string().nullable().optional(),
	holder_name: z.string().max(255).optional(),
	document_images: z.array(z.string()).optional(),
});
const inputCreateCustomerBody63 = z.strictObject({
	reference_id: z.string().min(1).max(255),
	type: z.literal(['INDIVIDUAL', 'BUSINESS']),
	individual_detail: inputIndividualDetail57.optional(),
	business_detail: inputBusinessDetail59.optional(),
	mobile_number: z.string().min(7).max(15).nullable().optional(),
	phone_number: z.string().min(7).max(15).nullable().optional(),
	email: z.email().min(1).max(50).nullable().optional(),
	addresses: inputAddresses60.optional(),
	kyc_documents: z.array(inputKycDocumentsItem62).optional(),
	description: z.string().min(2).max(500).nullable().optional(),
	date_of_registration: z.iso.date().optional(),
	domicile_of_registration: z.string().min(2).max(2).optional(),
	metadata: z.record(z.string(), z.json()).optional(),
});
const responseEmployment64 = z
	.object({
		employer_name: z.string().nullish(),
		nature_of_business: z.string().nullish(),
		role_description: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0)
	.nullable();
const responseIndividualDetail65 = z
	.object({
		nationality: z.string().nullable().nullish(),
		place_of_birth: z.string().nullable().nullish(),
		date_of_birth: z.string().nullable().nullish(),
		gender: z.literal(['MALE', 'FEMALE', 'OTHER']).nullable().nullish(),
		employment: responseEmployment64.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0)
	.nullable();
const responseBusinessDetail66 = z
	.object({
		business_name: z.string(),
		trading_name: z.string().nullable().nullish(),
		business_type: inputBusinessType58.nullish(),
		nature_of_business: z.string().nullable().nullish(),
		business_domicile: z.string().nullable().nullish(),
		date_of_registration: z.string().nullable().nullish(),
	})
	.nullable();
const responseIdentityAccountsItem67 = z
	.object({
		type: z.literal(['CREDIT_CARD', 'DEBIT_CARD', 'BANK_ACCOUNT']).nullish(),
		company: z.string().nullish(),
		description: z.string().nullish(),
		country: z.string().nullish(),
		properties: z.record(z.string(), z.json()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseKycDocumentsItem68 = z.object({
	country: z.string(),
	type: responsePersonalIdType21.nullish(),
	sub_type: inputSubType61.nullish(),
	document_name: z.string().nullish(),
	document_number: z.string().nullish(),
	expires_at: z.string().nullable().nullish(),
	holder_name: z.string().nullish(),
	document_images: z.array(z.string()).nullish(),
});
const responseCreateCustomerResult69 = z.object({
	id: z.string().min(1).nullish(),
	reference_id: z.string(),
	type: z.literal(['INDIVIDUAL', 'BUSINESS']).nullish(),
	individual_detail: responseIndividualDetail65.nullish(),
	business_detail: responseBusinessDetail66.nullish(),
	hashed_phone_number: z.string().nullable().nullish(),
	identity_accounts: z.array(responseIdentityAccountsItem67).nullish(),
	kyc_documents: z.array(responseKycDocumentsItem68).nullish(),
	description: z.string().nullable().nullish(),
	date_of_registration: z.string().nullish(),
	domicile_of_registration: z.string().nullish(),
	created: z.string().nullish(),
	updated: z.string().nullish(),
});
const args12 = z.strictObject({
	'idempotency-key': z
		.string()
		.min(1)
		.max(100)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'api-version': z
		.literal(['2020-10-31', '2020-05-19'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'for-user-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateCustomerBody63,
});
const responseGetCustomersResult70 = z
	.object({
		data: z.array(responseCreateCustomerResult69).nullish(),
		has_more: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args13 = z.strictObject({
	'api-version': z
		.literal(['2020-10-31', '2020-05-19'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'for-user-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	reference_id: z.string().min(1).max(255),
});
const inputCreateBillPaymentInquiryBody71 = z.strictObject({
	product_id: z.string(),
	customer_number: z.string(),
	additional_properties: z.record(z.string(), z.json()).optional(),
});
const responseProperties72 = z.object({
	product_id: z.string(),
	admin_amount: z.number(),
	base_amount: z.number(),
	total_amount: z.number(),
	revenue_share_amount: z.number(),
	currency: z.string(),
	customer_number: z.string(),
	customer_details: z.array(z.object({ key: z.string(), value: z.string() })),
	product_details: z.array(z.object({ key: z.string(), value: z.string() })),
	bill_details: z.array(z.object({ key: z.string(), value: z.string() })),
});
const responseData73 = z.object({
	business_id: z.string(),
	type: z.literal(['inquiry']),
	id: z.string().min(1),
	properties: responseProperties72,
});
const args14 = z.strictObject({ body: inputCreateBillPaymentInquiryBody71 });
const result14 = z.object({ data: responseData73 });
const inputType74 = z.literal([
	'PAY',
	'PAY_AND_SAVE',
	'REUSABLE_PAYMENT_CODE',
	'VERIFY_PAYMENT_METHOD',
]);
const inputIndividualDetail75 = z.strictObject({
	given_names: z.string().min(1).max(50),
	surname: z.string().min(1).max(50).optional(),
	nationality: z.string().min(2).max(2).optional(),
	place_of_birth: z.string().min(1).max(60).optional(),
	date_of_birth: z.string().min(10).max(10).optional(),
	gender: z.literal(['MALE', 'FEMALE', 'OTHER']).optional(),
});
const inputCustomer76 = z.strictObject({
	type: z.literal(['INDIVIDUAL']),
	reference_id: z.string().min(1).max(255),
	email: z.email().min(4).max(50).optional(),
	mobile_number: z.string().min(1).max(50).optional(),
	individual_detail: inputIndividualDetail75,
});
const inputCreatePaymentRequestBody77 = z.strictObject({
	reference_id: z.string().min(1).max(255),
	type: inputType74,
	country: z
		.literal(['ID', 'PH', 'VN', 'TH', 'SG', 'MY', 'HK', 'MX'])
		.optional(),
	currency: responseCurrency1,
	channel_code: z.string().optional(),
	channel_properties: z.record(z.string(), z.json()).optional(),
	request_amount: z.number().min(0).optional(),
	payment_token_id: z.string().optional(),
	capture_method: z.literal(['AUTOMATIC', 'MANUAL']).optional(),
	description: z.string().min(1).max(1000).optional(),
	customer_id: z.string().max(41).optional(),
	customer: inputCustomer76.optional(),
	metadata: z.record(z.string(), z.json()).optional(),
});
const args15 = z.strictObject({
	'api-version': z
		.literal(['2024-11-11'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'for-user-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'with-split-rule': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreatePaymentRequestBody77,
});
const inputCreatePaymentTokenBody78 = z.strictObject({
	reference_id: z.string().min(1).max(255),
	country: z.literal(['ID', 'PH', 'VN', 'TH', 'SG', 'MY', 'HK', 'MX']),
	currency: responseCurrency1,
	channel_code: z.string(),
	channel_properties: z.record(z.string(), z.json()),
	customer_id: z.string().max(41).optional(),
	customer: inputCustomer76.optional(),
	description: z.string().min(1).max(1000).optional(),
	metadata: z.record(z.string(), z.json()).optional(),
});
const args16 = z.strictObject({
	'api-version': z
		.literal(['2024-11-11'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'for-user-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreatePaymentTokenBody78,
});
const args17 = z.strictObject({
	'api-version': z
		.literal(['2024-11-11'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'for-user-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	customer_id: z.string().min(1),
});
const result17 = z.object({
	data: z.array(responseCancelPaymentTokenResult18),
});
const inputCreateBillPaymentBody79 = z.strictObject({
	product_id: z.string(),
	customer_number: z.string(),
	inquiry_id: z.string().optional(),
	reference_id: z.string(),
	total_amount: z.number(),
	additional_properties: z.record(z.string(), z.json()).optional(),
});
const responseProperties80 = z.object({
	reference_id: z.string(),
	product_id: z.string(),
	customer_number: z.string(),
	admin_amount: z.number(),
	base_amount: z.number(),
	total_amount: z.number(),
	currency: z.string(),
	status: z.literal(['PENDING', 'SUCCEEDED', 'FAILED']),
	fulfilled_at: z.string().nullable(),
	failure_code: z.string().nullable().nullish(),
	failure_reason: z.string().nullable().nullish(),
	customer_details: z.array(z.object({ key: z.string(), value: z.string() })),
	product_details: z.array(z.object({ key: z.string(), value: z.string() })),
	bill_details: z.array(z.object({ key: z.string(), value: z.string() })),
	payment_details: z.array(z.object({ key: z.string(), value: z.string() })),
});
const responseData81 = z.object({
	business_id: z.string(),
	type: z.literal(['payment']),
	id: z.string().min(1),
	properties: responseProperties80,
});
const args18 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: inputCreateBillPaymentBody79,
});
const result18 = z.object({ data: responseData81 });
const inputDetails82 = z.strictObject({
	date_of_birth: z.iso.date().optional(),
	country_of_birth: z.string().optional(),
	nationality: z.string().optional(),
	personal_id_type: responsePersonalIdType21.optional(),
	personal_id_value: z.string().max(255).optional(),
	personal_id_expiration_date: z.iso.date().optional(),
	personal_id_country: z.string().optional(),
	personal_email: z.email().max(50).optional(),
	personal_mobile_number: z.string().min(7).max(15).optional(),
	gender: z.literal(['MALE', 'FEMALE', 'OTHER']).optional(),
	occupation: z.string().max(50).optional(),
	date_of_incorporation: z.iso.date().optional(),
	registration_number: z.string().max(50).optional(),
	business_phone_number: z.string().min(7).max(15).optional(),
	nature_of_business: z.string().max(50).optional(),
});
const inputAddress83 = z.strictObject({
	country: z.string().optional(),
	province_state: z.string().max(255).optional(),
	city: z.string().max(255).optional(),
	street_line_1: z.string().max(255).optional(),
	street_line_2: z.string().max(255).optional(),
	postal_code: z.string().max(255).optional(),
});
const inputSender84 = z.strictObject({
	type: z.literal(['INDIVIDUAL', 'BUSINESS']),
	business_name: z.string().max(50).optional(),
	given_name: z.string().max(50).optional(),
	surname: z.string().max(50).optional(),
	given_name_non_roman: z.string().max(50).optional(),
	surname_non_roman: z.string().max(50).optional(),
	details: inputDetails82.optional(),
	address: inputAddress83.optional(),
});
const inputAccountDetails85 = z.strictObject({
	currency: z.string(),
	account_country: z.string(),
	account_holder_name: z.string().max(255),
	account_number: z.string(),
	routing_type_1: responseRoutingType125,
	routing_value_1: z.string(),
	routing_type_2: z.string().optional(),
	routing_value_2: z.string().optional(),
	account_type: z.literal(['CHECKING', 'SAVINGS']).optional(),
});
const inputRecipient86 = z.strictObject({
	type: z.literal(['INDIVIDUAL', 'BUSINESS']),
	business_name: z.string().max(50).optional(),
	given_name: z.string().max(50).optional(),
	surname: z.string().max(50).optional(),
	given_name_non_roman: z.string().max(50).optional(),
	surname_non_roman: z.string().max(50).optional(),
	relationship: responseRelationship24,
	details: inputDetails82.optional(),
	account_details: inputAccountDetails85,
	address: inputAddress83,
});
const inputPayoutDetails87 = z.strictObject({
	quote_id: z.string().optional(),
	source_currency: responseSourceCurrency20.optional(),
	source_amount: z.int().optional(),
	destination_currency: responseSourceCurrency20.optional(),
	destination_amount: z.int().optional(),
});
const inputReceiptNotification88 = z.strictObject({
	email_to: z.array(z.email()),
	email_cc: z.array(z.email()).optional(),
	email_bcc: z.array(z.email()).optional(),
});
const inputUnderlyingDocumentsItem89 = z.strictObject({
	type: responseType31.optional(),
	reference_no: z.string().max(100).optional(),
	file_id: z.string().optional(),
});
const inputPayoutsCreateBody90 = z.strictObject({
	reference_id: z.string().max(255),
	sender: inputSender84.optional(),
	recipient: inputRecipient86,
	payout_details: inputPayoutDetails87,
	source_of_fund: responseSourceOfFund28,
	purpose_code: responsePurposeCode29,
	description: z.string().max(100).optional(),
	receipt_notification: inputReceiptNotification88.optional(),
	underlying_documents: z.array(inputUnderlyingDocumentsItem89).optional(),
	metadata: z.record(z.string(), z.json()).optional(),
});
const args19 = z.strictObject({
	'api-version': z.string().refine((value) => /^[ -~]+$/.test(String(value))),
	'idempotency-key': z
		.string()
		.max(100)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPayoutsCreateBody90,
});
const inputDestinationCurrency91 = z.literal([
	'USD',
	'SGD',
	'IDR',
	'PHP',
	'MYR',
	'THB',
	'VND',
	'HKD',
	'CNY',
	'KRW',
	'AUD',
	'EUR',
]);
const inputQuotesCreateBody92 = z.strictObject({
	reference_id: z.string(),
	type: z.literal(['CONVERSION', 'PAYOUT']),
	source_currency: z.literal(['USD', 'SGD', 'IDR', 'PHP', 'MYR', 'THB', 'HKD']),
	destination_currency: inputDestinationCurrency91,
	source_amount: z.int().optional(),
	destination_amount: z.int().optional(),
});
const responseSourceCurrency93 = z.literal([
	'USD',
	'SGD',
	'IDR',
	'PHP',
	'MYR',
	'THB',
	'VND',
	'HKD',
	'CNY',
	'KRW',
	'AUD',
	'EUR',
	'MXN',
]);
const responseQuotesCreateResult94 = z.object({
	quote_id: z.string(),
	reference_id: z.string(),
	source_currency: responseSourceCurrency93,
	source_amount: z.int(),
	destination_currency: responseSourceCurrency93,
	destination_amount: z.int(),
	fx_rate: z.number(),
	type: z.literal(['CONVERSION', 'PAYOUT']),
	created: z.string(),
	updated: z.string(),
	expires: z.string(),
});
const args20 = z.strictObject({
	'api-version': z.string().refine((value) => /^[ -~]+$/.test(String(value))),
	body: inputQuotesCreateBody92,
});
const inputSchedule95 = z.strictObject({
	interval: z.literal(['DAY', 'WEEK', 'MONTH', 'YEAR']),
	interval_count: z.int().min(1).max(365),
	total_recurrence: z.int().min(1).max(32000).nullable().optional(),
	anchor_date: z.iso.datetime({ offset: true }),
	retry_interval: z.literal(['DAY', null]).nullable().optional(),
	retry_interval_count: z.int().min(1).max(365).nullable().optional(),
	total_retry: z.int().min(1).max(10).nullable().optional(),
	failed_attempt_notifications: z.array(z.int().min(1).max(10)).optional(),
});
const inputPaymentTokensItem96 = z.strictObject({
	payment_token_id: z.string(),
	rank: z.int().min(1).max(5),
});
const inputItemsItem97 = z.strictObject({
	type: responseType35,
	reference_id: z.string().min(1).max(255),
	name: z.string().min(1).max(255),
	net_unit_amount: z.number(),
	quantity: z.int(),
	url: z.string().nullable().optional(),
	category: z.string().max(255),
	subcategory: z.string().max(255).nullable().optional(),
	description: z.string().max(255).nullable().optional(),
	metadata: z.record(z.string(), z.string()).nullable().optional(),
});
const inputCreateRecurringPlanBody98 = z.strictObject({
	reference_id: z.string().min(1),
	customer_id: z.string(),
	currency: z.string(),
	amount: z.number().min(0),
	schedule: inputSchedule95,
	payment_tokens: z.array(inputPaymentTokensItem96).max(5),
	immediate_payment: z.boolean().optional(),
	failed_cycle_action: z.literal(['RESUME', 'STOP']).optional(),
	notification_channels: z.array(z.literal(['WHATSAPP', 'EMAIL'])).optional(),
	locale: z.string().optional(),
	payment_link_for_failed_attempt: z.boolean().optional(),
	metadata: z.record(z.string(), z.string()).nullable().optional(),
	description: z.string().max(1000).nullable().optional(),
	items: z.array(inputItemsItem97).nullable().optional(),
});
const responseSchedule99 = z.object({
	interval: z.literal(['DAY', 'WEEK', 'MONTH', 'YEAR']),
	interval_count: z.int(),
	total_recurrence: z.int().nullable(),
	anchor_date: z.string(),
	retry_interval: z.string().nullable(),
	retry_interval_count: z.int().nullable(),
	total_retry: z.int().nullable(),
	failed_attempt_notifications: z.array(z.int()),
	created: z.string(),
	updated: z.string(),
});
const responsePaymentTokens100 = z.array(
	z.object({ payment_token_id: z.string(), rank: z.int() }),
);
const responseItemsItem101 = z.object({
	type: responseType35,
	reference_id: z.string(),
	name: z.string(),
	net_unit_amount: z.number(),
	quantity: z.int(),
	url: z.string().nullable().nullish(),
	category: z.string(),
	subcategory: z.string().nullable().nullish(),
	description: z.string().nullable().nullish(),
});
const responseActionsItem102 = z.object({
	action: z.string(),
	url_type: z.literal(['WEB']).nullish(),
	url: z.string().nullish(),
	method: z.literal(['GET', 'POST']).nullish(),
});
const responseCreateRecurringPlanResult103 = z.object({
	reference_id: z.string(),
	customer_id: z.string(),
	currency: z.string(),
	amount: z.number(),
	schedule: responseSchedule99,
	payment_tokens: responsePaymentTokens100,
	immediate_payment: z.boolean().nullish(),
	failed_cycle_action: z.literal(['RESUME', 'STOP']).nullish(),
	notification_channels: z.array(z.literal(['WHATSAPP', 'EMAIL'])).nullish(),
	locale: z.string().nullish(),
	payment_link_for_failed_attempt: z.boolean().nullish(),
	description: z.string().nullable().nullish(),
	items: z.array(responseItemsItem101).nullable().nullish(),
	id: z.string().min(1).nullish(),
	status: z
		.literal(['ACTIVE', 'INACTIVE', 'PENDING', 'REQUIRES_ACTION'])
		.nullish(),
	failure_code: z.string().nullable().nullish(),
	country: z.string().nullable().nullish(),
	payment_session_id: z.string().nullable().nullish(),
	recurring_cycle_count: z.int().nullish(),
	actions: z.array(responseActionsItem102).nullish(),
	created: z.string().nullish(),
	updated: z.string().nullish(),
});
const args21 = z.strictObject({
	'api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'for-user-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'with-split-rule': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateRecurringPlanBody98,
});
const inputIndividualDetail104 = z.strictObject({
	given_names: z.string(),
	surname: z.string().optional(),
	nationality: z.string().optional(),
	place_of_birth: z.string().optional(),
	date_of_birth: z.string().optional(),
	gender: z.literal(['MALE', 'FEMALE', 'OTHER']).optional(),
});
const inputCustomer105 = z.strictObject({
	type: z.literal(['INDIVIDUAL']),
	reference_id: z.string(),
	email: z.email().optional(),
	mobile_number: z.string().optional(),
	individual_detail: inputIndividualDetail104,
});
const inputItemsItem106 = z.strictObject({
	reference_id: z.string().min(1).max(255),
	type: responseType35,
	name: z.string().min(1).max(255),
	net_unit_amount: z.number(),
	quantity: z.int().min(1),
	url: z.string().optional(),
	image_url: z.string().optional(),
	category: z.string().max(255),
	subcategory: z.string().max(255).optional(),
	description: z.string().max(255).optional(),
	metadata: z.record(z.string(), z.json()).nullable().optional(),
});
const inputSchedule107 = z.strictObject({
	interval: z.literal(['DAY', 'WEEK', 'MONTH']),
	interval_count: z.int().min(1),
	total_recurrence: z.int().min(1).optional(),
	anchor_date: z.iso.datetime({ offset: true }).optional(),
	retry_interval: z.literal(['DAY', 'WEEK', 'MONTH']).optional(),
	retry_interval_count: z.int().min(1).optional(),
	total_retry: z.int().min(1).optional(),
	failed_attempt_notifications: z.array(z.int().min(1)).optional(),
	timezone: z.string().optional(),
});
const inputSubscription108 = z
	.strictObject({
		schedule: inputSchedule107,
		payment_link_for_failed_attempt: z.boolean().optional(),
		failed_cycle_action: z.literal(['RESUME', 'STOP']).optional(),
	})
	.nullable();
const inputCreateSessionBody109 = z.strictObject({
	reference_id: z.string().min(1).max(64),
	customer_id: z.string().min(41).max(41).optional(),
	customer: inputCustomer105.optional(),
	session_type: z.literal(['SAVE', 'PAY', 'SUBSCRIPTION']),
	allow_save_payment_method: z
		.literal(['DISABLED', 'OPTIONAL', 'FORCED'])
		.optional(),
	currency: z.literal(['IDR', 'PHP', 'VND', 'THB', 'SGD', 'MYR', 'USD']),
	amount: z.number().min(0),
	mode: z.literal(['PAYMENT_LINK', 'COMPONENTS']),
	capture_method: z.literal(['AUTOMATIC', 'MANUAL']).optional(),
	country: z.literal(['ID', 'PH', 'VN', 'TH', 'SG', 'MY']),
	channel_properties: z.record(z.string(), z.json()).optional(),
	allowed_payment_channels: z.array(z.string()).optional(),
	expires_at: z.iso.datetime({ offset: true }).optional(),
	locale: z.string().optional(),
	metadata: z.record(z.string(), z.json()).nullable().optional(),
	description: z.string().min(1).max(1000).optional(),
	items: z.array(inputItemsItem106).nullable().optional(),
	notification_channels: z.array(z.literal(['EMAIL'])).optional(),
	subscription: inputSubscription108.optional(),
	success_return_url: z.string().optional(),
	cancel_return_url: z.string().optional(),
});
const args22 = z.strictObject({
	'for-user-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'with-split-rule': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateSessionBody109,
});
const args23 = z.strictObject({
	'api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'for-user-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const args24 = z.strictObject({
	dispute_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	evidence_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const result24 = z.object({ status: z.literal(204) });
const args25 = z.strictObject({
	dispute_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	evidence_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ text_content: z.string() }),
});
const responseDeleteFileByIdResult110 = z.object({
	id: z.string().min(1),
	business_id: z.string().nullish(),
	is_deleted: z.boolean().nullish(),
});
const args26 = z.strictObject({
	file_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseGetFileByIdResult111 = z.object({
	id: z.string().min(1),
	business_id: z.string().nullish(),
	purpose: z.literal(['KYC_DOCUMENT', 'CHARGEBACK_EVIDENCE']).nullish(),
	created: z.string().nullish(),
	updated: z.string().nullish(),
	type: z.string().nullish(),
	size: z.int().nullish(),
	url: z.string().nullish(),
});
const args30 = z.strictObject({
	'api-version': z
		.literal(['2024-11-11'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'for-user-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	refund_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const args31 = z.strictObject({
	'api-version': z.string().refine((value) => /^[ -~]+$/.test(String(value))),
	conversion_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const args32 = z.strictObject({
	'api-version': z
		.literal(['2020-10-31', '2020-05-19'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'for-user-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	customer_id: z
		.string()
		.max(41)
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputUpdateCustomerBody112 = z.strictObject({
	individual_detail: inputIndividualDetail57.optional(),
	business_detail: inputBusinessDetail59.optional(),
	mobile_number: z.string().min(7).max(15).nullable().optional(),
	phone_number: z.string().min(7).max(15).nullable().optional(),
	email: z.email().min(1).max(50).nullable().optional(),
	addresses: inputAddresses60.optional(),
	kyc_documents: z.array(inputKycDocumentsItem62).optional(),
	description: z.string().min(2).max(500).nullable().optional(),
	date_of_registration: z.iso.date().optional(),
	domicile_of_registration: z.string().min(2).max(2).optional(),
	metadata: z.record(z.string(), z.json()).optional(),
});
const args33 = z.strictObject({
	'api-version': z
		.literal(['2020-10-31', '2020-05-19'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'for-user-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	customer_id: z
		.string()
		.max(41)
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateCustomerBody112,
});
const responseStatusReason113 = z
	.literal([
		'EXCEEDED_DEADLINE',
		'ACCEPTED',
		'CHALLENGED',
		'WITHDRAWN',
		'ARBITRATION',
		'NEED_MORE_INFORMATION',
	])
	.nullable();
const responseAmount114 = z.object({
	initial: z.string(),
	terminal: z.string().nullable(),
});
const responseEvidencesItem115 = z.object({
	id: z.string().min(1),
	type: z.literal(['FILE', 'TEXT']),
	category_slug: z.string(),
	text_content: z.string().nullable().nullish(),
	mime_type: z.string().nullable().nullish(),
	filename: z.string().nullable().nullish(),
	content_hash: z.string().nullable().nullish(),
	created_at: z.string(),
});
const responseAllowedEvidenceItem116 = z.object({
	name: z.string(),
	type: z.literal(['FILE', 'TEXT']),
	max_length: z.int(),
	is_recommended: z.boolean(),
	max_evidences: z.int(),
});
const responseCategory117 = z
	.object({
		name: z.string(),
		allowed_evidence: z.array(responseAllowedEvidenceItem116),
	})
	.nullable();
const responseActor118 = z.literal([
	'MERCHANT_VIA_DASHBOARD',
	'MERCHANT_VIA_API',
	'XENDIT',
]);
const responseAmount119 = z
	.object({ initial: z.string(), terminal: z.string().nullable() })
	.nullable();
const responseTimelineItem120 = z.object({
	status: z.literal(['ACTION_REQUIRED', 'UNDER_REVIEW', 'WON', 'LOST']),
	status_reason: responseStatusReason113,
	actor: responseActor118,
	action: z.string(),
	note: z.string().nullable().nullish(),
	due_date: z.string().nullable().nullish(),
	amount: responseAmount119.nullish(),
	evidences: z.array(z.string()).nullish(),
	timestamp: z.string(),
});
const responseGetDisputeResult121 = z.object({
	id: z.string().min(1),
	created_at: z.string(),
	updated_at: z.string(),
	channel_code: z.string(),
	card_brands: z.string().nullable().nullish(),
	status: z.literal(['ACTION_REQUIRED', 'UNDER_REVIEW', 'WON', 'LOST']),
	status_reason: responseStatusReason113.nullish(),
	currency: z.string(),
	amount: responseAmount114,
	note: z.string().nullable(),
	due_date: z.string(),
	evidences: z.array(responseEvidencesItem115),
	category: responseCategory117,
	related_disputes: z.array(z.string()),
	payment_id: z.string().nullable(),
	reference_id: z.string().nullable(),
	timeline: z.array(responseTimelineItem120).nullish(),
});
const args34 = z.strictObject({
	dispute_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	include_timeline: z.boolean().optional(),
});
const responseListRecurringCyclesResult122 = z.object({
	data: z.array(responseCancelRecurringCycleResult45),
	has_more: z.boolean(),
});
const args35 = z.strictObject({
	'api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'for-user-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	limit: z.int().min(1).max(100).optional(),
	before_id: z.string().optional(),
	after_id: z.string().optional(),
});
const args36 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputChannelProperties123 = z.strictObject({
	expires_at: z.iso.datetime({ offset: true }).optional(),
});
const inputUpdatePaymentRequestBody124 = z.strictObject({
	channel_properties: inputChannelProperties123.optional(),
	description: z.string().min(1).max(1000).optional(),
	request_amount: z.number().min(0).optional(),
});
const args38 = z.strictObject({
	'api-version': z
		.literal(['2024-11-11'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	payment_request_id: z
		.string()
		.min(39)
		.max(39)
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdatePaymentRequestBody124,
});
const responseAvailabilityStatus125 = z.literal([
	'AVAILABLE',
	'TEMPORARILY_UNAVAILABLE',
	'DISCONTINUED',
]);
const responseProperties126 = z.object({
	product_name: z.string(),
	category: z.literal(['ELECTRICITY']),
	biller: z.string(),
	country: z.string(),
	currency: z.string(),
	requires_inquiry: z.boolean(),
	availability_status: responseAvailabilityStatus125,
	admin_amount: z.number(),
	base_amount: z.number(),
	total_amount: z.number(),
	revenue_share_amount: z.number(),
	locale: z
		.object({ en: z.string().nullish(), id: z.string().min(1) })
		.nullish(),
});
const responseGetBillPaymentProductByIdResult127 = z.object({
	type: z.literal(['product']),
	id: z.string().min(1),
	properties: responseProperties126,
});
const responseGetBillPaymentProductListResult128 = z.object({
	data: z.array(responseGetBillPaymentProductByIdResult127),
	next_cursor: z.string().nullish(),
	limit: z.int(),
});
const args43 = z.strictObject({
	id: z.string().optional(),
	biller: z.string().optional(),
	category: z.literal(['ELECTRICITY']).optional(),
	country: z.string().optional(),
	availability_status: responseAvailabilityStatus125.optional(),
	requires_inquiry: z.boolean().optional(),
	limit: z.int().optional(),
	cursor: z.string().optional(),
});
const args44 = z.strictObject({
	'api-version': z.string().refine((value) => /^[ -~]+$/.test(String(value))),
	quote_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputUpdateRecurringCycleBody129 = z.strictObject({
	scheduled_timestamp: z.string().optional(),
	currency: z.string().optional(),
	amount: z.number().min(0).optional(),
	metadata: z.record(z.string(), z.json()).nullable().optional(),
});
const args47 = z.strictObject({
	'api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'for-user-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	plan_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateRecurringCycleBody129,
});
const args48 = z.strictObject({
	'api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'for-user-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputSchedule130 = z.strictObject({
	interval: z.literal(['DAY', 'WEEK', 'MONTH', 'YEAR']),
	interval_count: z.int().min(1).max(365),
	total_recurrence: z.int().min(1).max(32000).nullable().optional(),
	anchor_date: z.iso.datetime({ offset: true }).optional(),
	retry_interval: z.literal(['DAY', null]).nullable().optional(),
	retry_interval_count: z.int().min(1).max(365).nullable().optional(),
	total_retry: z.int().min(1).max(10).nullable().optional(),
	failed_attempt_notifications: z.array(z.int().min(1).max(10)).optional(),
});
const inputUpdateRecurringPlanBody131 = z.strictObject({
	amount: z.number().min(0).optional(),
	locale: z.string().optional(),
	notification_channels: z.array(z.literal(['WHATSAPP', 'EMAIL'])).optional(),
	description: z.string().max(1000).nullable().optional(),
	items: z.array(inputItemsItem97).nullable().optional(),
	payment_link_for_failed_attempt: z.boolean().optional(),
	metadata: z.record(z.string(), z.string()).nullable().optional(),
	payment_tokens: z.array(inputPaymentTokensItem96).min(1).max(5).optional(),
	schedule: inputSchedule130.optional(),
});
const args49 = z.strictObject({
	'api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'for-user-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputUpdateRecurringPlanBody131,
});
const responseDataItem132 = z.object({
	id: z.string().min(1),
	status: z.literal(['ACTION_REQUIRED', 'UNDER_REVIEW', 'WON', 'LOST']),
	status_reason: responseStatusReason113,
	channel_code: z.string(),
	card_brands: z.string().nullable().nullish(),
	currency: z.string(),
	amount: responseAmount114,
	due_date: z.string(),
	note: z.string().nullable(),
	category: z.string(),
	payment_id: z.string().nullable(),
	reference_id: z.string().nullable(),
	created_at: z.string(),
	updated_at: z.string(),
});
const responsePagination133 = z.object({
	next_cursor: z.string().nullable(),
	has_more: z.boolean(),
});
const responseListDisputesResult134 = z.object({
	data: z.array(responseDataItem132),
	pagination: responsePagination133,
});
const args50 = z.strictObject({
	limit: z.int().max(100).optional(),
	cursor: z.string().optional(),
	status: z
		.literal(['ACTION_REQUIRED', 'UNDER_REVIEW', 'WON', 'LOST'])
		.optional(),
	payment_id: z.string().optional(),
	channel_code: z.string().optional(),
	card_brands: z.string().optional(),
	currency: z.string().optional(),
	created_after: z.iso.datetime({ offset: true }).optional(),
	created_before: z.iso.datetime({ offset: true }).optional(),
	due_date_after: z.iso.datetime({ offset: true }).optional(),
	due_date_before: z.iso.datetime({ offset: true }).optional(),
	search: z.string().optional(),
});
const inputSimulateDisputeBody135 = z.strictObject({
	scenario: z.literal(['CREATE_DISPUTE', 'CREATE_DISPUTE_EXCEED_DEADLINE']),
	payment_id: z.string(),
	amount: z.string(),
	currency: z.string(),
	product_type: z.literal(['CARDS', 'QR']),
	channel_code: z.string(),
	deadline: z.literal(['instant', '1m', '2m', '3m', '5m']).optional(),
});
const inputSimulateDisputeBody136 = z.strictObject({
	scenario: z.literal(['DISPUTE_WON', 'DISPUTE_LOST']),
	dispute_id: z.string(),
	amount: z.string().optional(),
});
const inputSimulateDisputeBody137 = z.union([
	inputSimulateDisputeBody135,
	inputSimulateDisputeBody136,
]);
const responseSimulateDisputeResult138 = z.object({
	dispute_id: z.string(),
	payment_id: z.string().nullable(),
});
const args51 = z.strictObject({ body: inputSimulateDisputeBody137 });
const args52 = z.strictObject({
	'api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'for-user-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	plan_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ amount: z.number().min(0) }),
});
const responseSimulatePaymentResult139 = z
	.object({ status: z.string().nullish(), message: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const args53 = z.strictObject({
	'api-version': z
		.literal(['2024-11-11'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	payment_request_id: z
		.string()
		.min(39)
		.max(39)
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ amount: z.number().optional() }),
});
const args54 = z.strictObject({
	account_type: z.string().optional(),
	at_timestamp: z.string().optional(),
	currency: z.string().optional(),
	'for-user-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const result54 = z.object({ balance: z.number() });
const responseGetTransactionResult140 = z.object({
	id: z.string().min(1),
	product_id: z.string().nullish(),
	type: z.string().nullish(),
	status: z.string(),
	channel_category: z.string().nullish(),
	channel_code: z.string().nullish(),
	reference_id: z.string().nullish(),
	currency: z.string().nullish(),
	net_amount_currency: z.string().nullish(),
	cashflow: z.string().nullish(),
	settlement_status: z.string().nullish(),
	created: z.string().nullish(),
	updated: z.string().nullish(),
	amount: z.number().nullish(),
	net_amount: z.number().nullish(),
});
const args55 = z.strictObject({
	'for-user-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	transaction_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseListTransactionsResult141 = z.object({
	has_more: z.boolean(),
	data: z.array(responseGetTransactionResult140),
});
const args56 = z.strictObject({
	types: z.string().optional(),
	statuses: z.string().optional(),
	channel_categories: z.string().optional(),
	reference_id: z.string().optional(),
	product_id: z.string().optional(),
	account_identifier: z.string().optional(),
	currency: z.string().optional(),
	amount: z.number().optional(),
	'created[gte]': z.string().optional(),
	'created[lte]': z.string().optional(),
	'updated[gte]': z.string().optional(),
	'updated[lte]': z.string().optional(),
	limit: z.number().optional(),
	after_id: z.string().optional(),
	before_id: z.string().optional(),
	'for-user-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const responseGetTransferResult142 = z.object({
	transfer_id: z.string(),
	reference: z.string().nullish(),
	source_user_id: z.string().nullish(),
	destination_user_id: z.string().nullish(),
	created: z.string().nullish(),
	status: z.string(),
	amount: z.union([z.number(), z.string()]).nullish(),
});
const args57 = z.strictObject({
	reference: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputCreateTransferBody143 = z.strictObject({
	reference: z.string(),
	source_user_id: z.string(),
	destination_user_id: z.string(),
	amount: z.number().min(1),
});
const args58 = z.strictObject({ body: inputCreateTransferBody143 });
const operations: {
	'disputes.acceptDispute': ReturnType<
		typeof operation<typeof args0, typeof result0>
	>;
	'paymentRequest.cancelPaymentRequest': ReturnType<
		typeof operation<typeof args1, typeof responseCancelPaymentRequestResult14>
	>;
	'paymentToken.cancelPaymentToken': ReturnType<
		typeof operation<typeof args2, typeof responseCancelPaymentTokenResult18>
	>;
	'payment.cancelPayment': ReturnType<
		typeof operation<typeof args3, typeof responseLatestPayment9>
	>;
	'payout.payoutsCancel': ReturnType<
		typeof operation<typeof args4, typeof responsePayoutsCancelResult34>
	>;
	'session.cancelSessionById': ReturnType<
		typeof operation<typeof args5, typeof responseCancelSessionByIdResult40>
	>;
	'subscriptions.cancelRecurringCycle': ReturnType<
		typeof operation<typeof args6, typeof responseCancelRecurringCycleResult45>
	>;
	'payment.capturePayment': ReturnType<
		typeof operation<typeof args7, typeof responseLatestPayment9>
	>;
	'paymentRequest.paymentOptions': ReturnType<
		typeof operation<typeof args8, typeof responsePaymentOptionsResult48>
	>;
	'refund.createRefund': ReturnType<
		typeof operation<typeof args9, typeof responseCreateRefundResult53>
	>;
	'refund.getRefunds': ReturnType<
		typeof operation<typeof args10, typeof result10>
	>;
	'foreignExchange.conversionsCreate': ReturnType<
		typeof operation<typeof args11, typeof responseConversionsCreateResult55>
	>;
	'customers.createCustomer': ReturnType<
		typeof operation<typeof args12, typeof responseCreateCustomerResult69>
	>;
	'customers.getCustomers': ReturnType<
		typeof operation<typeof args13, typeof responseGetCustomersResult70>
	>;
	'billPayments.createBillPaymentInquiry': ReturnType<
		typeof operation<typeof args14, typeof result14>
	>;
	'paymentRequest.createPaymentRequest': ReturnType<
		typeof operation<typeof args15, typeof responseCancelPaymentRequestResult14>
	>;
	'paymentToken.createPaymentToken': ReturnType<
		typeof operation<typeof args16, typeof responseCancelPaymentTokenResult18>
	>;
	'paymentToken.listPaymentTokens': ReturnType<
		typeof operation<typeof args17, typeof result17>
	>;
	'billPayments.createBillPayment': ReturnType<
		typeof operation<typeof args18, typeof result18>
	>;
	'payout.payoutsCreate': ReturnType<
		typeof operation<typeof args19, typeof responsePayoutsCancelResult34>
	>;
	'foreignExchange.quotesCreate': ReturnType<
		typeof operation<typeof args20, typeof responseQuotesCreateResult94>
	>;
	'subscriptions.createRecurringPlan': ReturnType<
		typeof operation<typeof args21, typeof responseCreateRecurringPlanResult103>
	>;
	'session.createSession': ReturnType<
		typeof operation<typeof args22, typeof responseCancelSessionByIdResult40>
	>;
	'subscriptions.deactivateRecurringPlan': ReturnType<
		typeof operation<typeof args23, typeof responseCreateRecurringPlanResult103>
	>;
	'disputes.deleteDisputeEvidence': ReturnType<
		typeof operation<typeof args24, typeof result24>
	>;
	'disputes.updateDisputeEvidence': ReturnType<
		typeof operation<typeof args25, typeof result24>
	>;
	'files.deleteFileById': ReturnType<
		typeof operation<typeof args26, typeof responseDeleteFileByIdResult110>
	>;
	'files.getFileById': ReturnType<
		typeof operation<typeof args26, typeof responseGetFileByIdResult111>
	>;
	'disputes.challengeDispute': ReturnType<
		typeof operation<typeof args0, typeof result0>
	>;
	'subscriptions.forceAttemptRecurringCycle': ReturnType<
		typeof operation<typeof args6, typeof responseCancelRecurringCycleResult45>
	>;
	'refund.getRefund': ReturnType<
		typeof operation<typeof args30, typeof responseCreateRefundResult53>
	>;
	'foreignExchange.conversionsRead': ReturnType<
		typeof operation<typeof args31, typeof responseConversionsCreateResult55>
	>;
	'customers.getCustomerById': ReturnType<
		typeof operation<typeof args32, typeof responseCreateCustomerResult69>
	>;
	'customers.updateCustomer': ReturnType<
		typeof operation<typeof args33, typeof responseCreateCustomerResult69>
	>;
	'disputes.getDispute': ReturnType<
		typeof operation<typeof args34, typeof responseGetDisputeResult121>
	>;
	'subscriptions.listRecurringCycles': ReturnType<
		typeof operation<typeof args35, typeof responseListRecurringCyclesResult122>
	>;
	'billPayments.getBillPaymentDetail': ReturnType<
		typeof operation<typeof args36, typeof result18>
	>;
	'paymentRequest.getPaymentRequest': ReturnType<
		typeof operation<typeof args1, typeof responseCancelPaymentRequestResult14>
	>;
	'paymentRequest.updatePaymentRequest': ReturnType<
		typeof operation<typeof args38, typeof responseCancelPaymentRequestResult14>
	>;
	'paymentToken.getPaymentToken': ReturnType<
		typeof operation<typeof args2, typeof responseCancelPaymentTokenResult18>
	>;
	'payment.getPayment': ReturnType<
		typeof operation<typeof args3, typeof responseLatestPayment9>
	>;
	'payout.payoutsRead': ReturnType<
		typeof operation<typeof args4, typeof responsePayoutsCancelResult34>
	>;
	'billPayments.getBillPaymentProductById': ReturnType<
		typeof operation<
			typeof args36,
			typeof responseGetBillPaymentProductByIdResult127
		>
	>;
	'billPayments.getBillPaymentProductList': ReturnType<
		typeof operation<
			typeof args43,
			typeof responseGetBillPaymentProductListResult128
		>
	>;
	'foreignExchange.quotesRead': ReturnType<
		typeof operation<typeof args44, typeof responseQuotesCreateResult94>
	>;
	'session.getSessionById': ReturnType<
		typeof operation<typeof args5, typeof responseCancelSessionByIdResult40>
	>;
	'subscriptions.getRecurringCycle': ReturnType<
		typeof operation<typeof args6, typeof responseCancelRecurringCycleResult45>
	>;
	'subscriptions.updateRecurringCycle': ReturnType<
		typeof operation<typeof args47, typeof responseCancelRecurringCycleResult45>
	>;
	'subscriptions.getRecurringPlan': ReturnType<
		typeof operation<typeof args48, typeof responseCreateRecurringPlanResult103>
	>;
	'subscriptions.updateRecurringPlan': ReturnType<
		typeof operation<typeof args49, typeof responseCreateRecurringPlanResult103>
	>;
	'disputes.listDisputes': ReturnType<
		typeof operation<typeof args50, typeof responseListDisputesResult134>
	>;
	'disputes.simulateDispute': ReturnType<
		typeof operation<typeof args51, typeof responseSimulateDisputeResult138>
	>;
	'subscriptions.simulateRecurringCycle': ReturnType<
		typeof operation<typeof args52, typeof responseCancelRecurringCycleResult45>
	>;
	'paymentRequest.simulatePayment': ReturnType<
		typeof operation<typeof args53, typeof responseSimulatePaymentResult139>
	>;
	'balances.getBalance': ReturnType<
		typeof operation<typeof args54, typeof result54>
	>;
	'transactions.getTransaction': ReturnType<
		typeof operation<typeof args55, typeof responseGetTransactionResult140>
	>;
	'transactions.listTransactions': ReturnType<
		typeof operation<typeof args56, typeof responseListTransactionsResult141>
	>;
	'transfers.getTransfer': ReturnType<
		typeof operation<typeof args57, typeof responseGetTransferResult142>
	>;
	'transfers.createTransfer': ReturnType<
		typeof operation<typeof args58, typeof responseGetTransferResult142>
	>;
} = {
	'disputes.acceptDispute': operation(
		'disputes.acceptDispute',
		'destructive',
		'Accept a dispute',
		args0,
		result0,
		{
			path: '/v1/disputes/{dispute_id}/accept',
			method: 'POST',
			fields: { dispute_id: ['path', 'dispute_id'] },
		},
	),
	'paymentRequest.cancelPaymentRequest': operation(
		'paymentRequest.cancelPaymentRequest',
		'destructive',
		'Cancel a payment request',
		args1,
		responseCancelPaymentRequestResult14,
		{
			path: '/v3/payment_requests/{payment_request_id}/cancel',
			method: 'POST',
			fields: {
				'api-version': ['header', 'api-version'],
				payment_request_id: ['path', 'payment_request_id'],
			},
		},
	),
	'paymentToken.cancelPaymentToken': operation(
		'paymentToken.cancelPaymentToken',
		'destructive',
		'Cancel and deactivate a payment token',
		args2,
		responseCancelPaymentTokenResult18,
		{
			path: '/v3/payment_tokens/{payment_token_id}/cancel',
			method: 'POST',
			fields: {
				'api-version': ['header', 'api-version'],
				payment_token_id: ['path', 'payment_token_id'],
			},
		},
	),
	'payment.cancelPayment': operation(
		'payment.cancelPayment',
		'destructive',
		'Cancel a payment',
		args3,
		responseLatestPayment9,
		{
			path: '/v3/payments/{payment_id}/cancel',
			method: 'POST',
			fields: {
				'api-version': ['header', 'api-version'],
				payment_id: ['path', 'payment_id'],
			},
		},
	),
	'payout.payoutsCancel': operation(
		'payout.payoutsCancel',
		'destructive',
		'Cancel Payout',
		args4,
		responsePayoutsCancelResult34,
		{
			path: '/v3/payouts/{payout_id}/cancel',
			method: 'POST',
			fields: {
				'api-version': ['header', 'api-version'],
				payout_id: ['path', 'payout_id'],
			},
		},
	),
	'session.cancelSessionById': operation(
		'session.cancelSessionById',
		'destructive',
		'Cancel a session',
		args5,
		responseCancelSessionByIdResult40,
		{
			path: '/sessions/{session_id}/cancel',
			method: 'POST',
			fields: {
				session_id: ['path', 'session_id'],
				'for-user-id': ['header', 'for-user-id'],
			},
		},
	),
	'subscriptions.cancelRecurringCycle': operation(
		'subscriptions.cancelRecurringCycle',
		'destructive',
		'Cancel Subscription Cycle',
		args6,
		responseCancelRecurringCycleResult45,
		{
			path: '/recurring/plans/{plan_id}/cycles/{id}/cancel',
			method: 'POST',
			fields: {
				'api-version': ['header', 'api-version'],
				'for-user-id': ['header', 'for-user-id'],
				plan_id: ['path', 'plan_id'],
				id: ['path', 'id'],
			},
		},
	),
	'payment.capturePayment': operation(
		'payment.capturePayment',
		'destructive',
		'Capture a payment',
		args7,
		responseLatestPayment9,
		{
			path: '/v3/payments/{payment_id}/capture',
			method: 'POST',
			fields: {
				'api-version': ['header', 'api-version'],
				payment_id: ['path', 'payment_id'],
			},
		},
	),
	'paymentRequest.paymentOptions': operation(
		'paymentRequest.paymentOptions',
		'read',
		'Check available installment plans',
		args8,
		responsePaymentOptionsResult48,
		{
			path: '/v3/payment_options',
			method: 'POST',
			fields: {
				'api-version': ['header', 'api-version'],
				'business-id': ['header', 'business-id'],
			},
		},
	),
	'refund.createRefund': operation(
		'refund.createRefund',
		'destructive',
		'Create a refund',
		args9,
		responseCreateRefundResult53,
		{
			path: '/v3/refunds',
			method: 'POST',
			fields: {
				'api-version': ['header', 'api-version'],
				'for-user-id': ['header', 'for-user-id'],
			},
		},
	),
	'refund.getRefunds': operation(
		'refund.getRefunds',
		'read',
		'List refunds for a payment',
		args10,
		result10,
		{
			path: '/v3/refunds',
			method: 'GET',
			fields: {
				'api-version': ['header', 'api-version'],
				'for-user-id': ['header', 'for-user-id'],
				payment_id: ['query', 'payment_id'],
			},
		},
	),
	'foreignExchange.conversionsCreate': operation(
		'foreignExchange.conversionsCreate',
		'destructive',
		'Create Conversion',
		args11,
		responseConversionsCreateResult55,
		{
			path: '/conversions',
			method: 'POST',
			fields: { 'api-version': ['header', 'api-version'] },
		},
	),
	'customers.createCustomer': operation(
		'customers.createCustomer',
		'write',
		'Create customer request',
		args12,
		responseCreateCustomerResult69,
		{
			path: '/customers',
			method: 'POST',
			fields: {
				'idempotency-key': ['header', 'idempotency-key'],
				'api-version': ['header', 'api-version'],
				'for-user-id': ['header', 'for-user-id'],
			},
		},
	),
	'customers.getCustomers': operation(
		'customers.getCustomers',
		'read',
		'Get customers list',
		args13,
		responseGetCustomersResult70,
		{
			path: '/customers',
			method: 'GET',
			fields: {
				'api-version': ['header', 'api-version'],
				'for-user-id': ['header', 'for-user-id'],
				reference_id: ['query', 'reference_id'],
			},
		},
	),
	'billPayments.createBillPaymentInquiry': operation(
		'billPayments.createBillPaymentInquiry',
		'destructive',
		'Create Inquiry',
		args14,
		result14,
		{ path: '/bill-payments/v1/inquiry', method: 'POST', fields: {} },
	),
	'paymentRequest.createPaymentRequest': operation(
		'paymentRequest.createPaymentRequest',
		'destructive',
		'Create a payment request',
		args15,
		responseCancelPaymentRequestResult14,
		{
			path: '/v3/payment_requests',
			method: 'POST',
			fields: {
				'api-version': ['header', 'api-version'],
				'for-user-id': ['header', 'for-user-id'],
				'with-split-rule': ['header', 'with-split-rule'],
			},
		},
	),
	'paymentToken.createPaymentToken': operation(
		'paymentToken.createPaymentToken',
		'destructive',
		'Create a new payment token',
		args16,
		responseCancelPaymentTokenResult18,
		{
			path: '/v3/payment_tokens',
			method: 'POST',
			fields: {
				'api-version': ['header', 'api-version'],
				'for-user-id': ['header', 'for-user-id'],
			},
		},
	),
	'paymentToken.listPaymentTokens': operation(
		'paymentToken.listPaymentTokens',
		'read',
		'List payment tokens of a customer',
		args17,
		result17,
		{
			path: '/v3/payment_tokens',
			method: 'GET',
			fields: {
				'api-version': ['header', 'api-version'],
				'for-user-id': ['header', 'for-user-id'],
				customer_id: ['query', 'customer_id'],
			},
		},
	),
	'billPayments.createBillPayment': operation(
		'billPayments.createBillPayment',
		'destructive',
		'Create Payment',
		args18,
		result18,
		{
			path: '/bill-payments/v1/payment',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'payout.payoutsCreate': operation(
		'payout.payoutsCreate',
		'destructive',
		'Create Payout',
		args19,
		responsePayoutsCancelResult34,
		{
			path: '/v3/payouts',
			method: 'POST',
			fields: {
				'api-version': ['header', 'api-version'],
				'idempotency-key': ['header', 'idempotency-key'],
			},
		},
	),
	'foreignExchange.quotesCreate': operation(
		'foreignExchange.quotesCreate',
		'destructive',
		'Create Quote',
		args20,
		responseQuotesCreateResult94,
		{
			path: '/quotes',
			method: 'POST',
			fields: { 'api-version': ['header', 'api-version'] },
		},
	),
	'subscriptions.createRecurringPlan': operation(
		'subscriptions.createRecurringPlan',
		'destructive',
		'Create Subscription Plan',
		args21,
		responseCreateRecurringPlanResult103,
		{
			path: '/recurring/plans',
			method: 'POST',
			fields: {
				'api-version': ['header', 'api-version'],
				'for-user-id': ['header', 'for-user-id'],
				'with-split-rule': ['header', 'with-split-rule'],
			},
		},
	),
	'session.createSession': operation(
		'session.createSession',
		'destructive',
		'Create a session',
		args22,
		responseCancelSessionByIdResult40,
		{
			path: '/sessions',
			method: 'POST',
			fields: {
				'for-user-id': ['header', 'for-user-id'],
				'with-split-rule': ['header', 'with-split-rule'],
			},
		},
	),
	'subscriptions.deactivateRecurringPlan': operation(
		'subscriptions.deactivateRecurringPlan',
		'destructive',
		'Deactivate Subscription Plan',
		args23,
		responseCreateRecurringPlanResult103,
		{
			path: '/recurring/plans/{id}/deactivate',
			method: 'POST',
			fields: {
				'api-version': ['header', 'api-version'],
				id: ['path', 'id'],
				'for-user-id': ['header', 'for-user-id'],
			},
		},
	),
	'disputes.deleteDisputeEvidence': operation(
		'disputes.deleteDisputeEvidence',
		'destructive',
		'Delete a submitted evidence',
		args24,
		result24,
		{
			path: '/v1/disputes/{dispute_id}/evidences/{evidence_id}',
			method: 'DELETE',
			fields: {
				dispute_id: ['path', 'dispute_id'],
				evidence_id: ['path', 'evidence_id'],
			},
			empty: 204,
		},
	),
	'disputes.updateDisputeEvidence': operation(
		'disputes.updateDisputeEvidence',
		'write',
		'Update text evidence',
		args25,
		result24,
		{
			path: '/v1/disputes/{dispute_id}/evidences/{evidence_id}',
			method: 'PATCH',
			fields: {
				dispute_id: ['path', 'dispute_id'],
				evidence_id: ['path', 'evidence_id'],
			},
			empty: 204,
		},
	),
	'files.deleteFileById': operation(
		'files.deleteFileById',
		'destructive',
		'Delete file by ID',
		args26,
		responseDeleteFileByIdResult110,
		{
			path: '/files/{file_id}',
			method: 'DELETE',
			fields: { file_id: ['path', 'file_id'] },
		},
	),
	'files.getFileById': operation(
		'files.getFileById',
		'read',
		'Get file by ID',
		args26,
		responseGetFileByIdResult111,
		{
			path: '/files/{file_id}',
			method: 'GET',
			fields: { file_id: ['path', 'file_id'] },
		},
	),
	'disputes.challengeDispute': operation(
		'disputes.challengeDispute',
		'destructive',
		'Finalize and submit evidence',
		args0,
		result0,
		{
			path: '/v1/disputes/{dispute_id}/challenge',
			method: 'POST',
			fields: { dispute_id: ['path', 'dispute_id'] },
		},
	),
	'subscriptions.forceAttemptRecurringCycle': operation(
		'subscriptions.forceAttemptRecurringCycle',
		'destructive',
		'Force Attempt Subscription Cycle',
		args6,
		responseCancelRecurringCycleResult45,
		{
			path: '/recurring/plans/{plan_id}/cycles/{id}/force_attempt',
			method: 'POST',
			fields: {
				'api-version': ['header', 'api-version'],
				'for-user-id': ['header', 'for-user-id'],
				plan_id: ['path', 'plan_id'],
				id: ['path', 'id'],
			},
		},
	),
	'refund.getRefund': operation(
		'refund.getRefund',
		'read',
		'Get a refund',
		args30,
		responseCreateRefundResult53,
		{
			path: '/v3/refunds/{refund_id}',
			method: 'GET',
			fields: {
				'api-version': ['header', 'api-version'],
				'for-user-id': ['header', 'for-user-id'],
				refund_id: ['path', 'refund_id'],
			},
		},
	),
	'foreignExchange.conversionsRead': operation(
		'foreignExchange.conversionsRead',
		'read',
		'Get Conversion by ID',
		args31,
		responseConversionsCreateResult55,
		{
			path: '/conversions/{conversion_id}',
			method: 'GET',
			fields: {
				'api-version': ['header', 'api-version'],
				conversion_id: ['path', 'conversion_id'],
			},
		},
	),
	'customers.getCustomerById': operation(
		'customers.getCustomerById',
		'read',
		'Get customer by id',
		args32,
		responseCreateCustomerResult69,
		{
			path: '/customers/{customer_id}',
			method: 'GET',
			fields: {
				'api-version': ['header', 'api-version'],
				'for-user-id': ['header', 'for-user-id'],
				customer_id: ['path', 'customer_id'],
			},
		},
	),
	'customers.updateCustomer': operation(
		'customers.updateCustomer',
		'write',
		'Update Customer',
		args33,
		responseCreateCustomerResult69,
		{
			path: '/customers/{customer_id}',
			method: 'PATCH',
			fields: {
				'api-version': ['header', 'api-version'],
				'for-user-id': ['header', 'for-user-id'],
				customer_id: ['path', 'customer_id'],
			},
		},
	),
	'disputes.getDispute': operation(
		'disputes.getDispute',
		'read',
		'Get dispute details',
		args34,
		responseGetDisputeResult121,
		{
			path: '/v1/disputes/{dispute_id}',
			method: 'GET',
			fields: {
				dispute_id: ['path', 'dispute_id'],
				include_timeline: ['query', 'include_timeline'],
			},
		},
	),
	'subscriptions.listRecurringCycles': operation(
		'subscriptions.listRecurringCycles',
		'read',
		'Get List of Subscription Cycles',
		args35,
		responseListRecurringCyclesResult122,
		{
			path: '/recurring/plans/{id}/cycles',
			method: 'GET',
			fields: {
				'api-version': ['header', 'api-version'],
				'for-user-id': ['header', 'for-user-id'],
				id: ['path', 'id'],
				limit: ['query', 'limit'],
				before_id: ['query', 'before_id'],
				after_id: ['query', 'after_id'],
			},
		},
	),
	'billPayments.getBillPaymentDetail': operation(
		'billPayments.getBillPaymentDetail',
		'read',
		'Get Payment Detail',
		args36,
		result18,
		{
			path: '/bill-payments/v1/payment/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'paymentRequest.getPaymentRequest': operation(
		'paymentRequest.getPaymentRequest',
		'read',
		'Get the status of a payment request',
		args1,
		responseCancelPaymentRequestResult14,
		{
			path: '/v3/payment_requests/{payment_request_id}',
			method: 'GET',
			fields: {
				'api-version': ['header', 'api-version'],
				payment_request_id: ['path', 'payment_request_id'],
			},
		},
	),
	'paymentRequest.updatePaymentRequest': operation(
		'paymentRequest.updatePaymentRequest',
		'destructive',
		'Update a payment request',
		args38,
		responseCancelPaymentRequestResult14,
		{
			path: '/v3/payment_requests/{payment_request_id}',
			method: 'PATCH',
			fields: {
				'api-version': ['header', 'api-version'],
				payment_request_id: ['path', 'payment_request_id'],
			},
		},
	),
	'paymentToken.getPaymentToken': operation(
		'paymentToken.getPaymentToken',
		'read',
		'Get the status of a payment token',
		args2,
		responseCancelPaymentTokenResult18,
		{
			path: '/v3/payment_tokens/{payment_token_id}',
			method: 'GET',
			fields: {
				'api-version': ['header', 'api-version'],
				payment_token_id: ['path', 'payment_token_id'],
			},
		},
	),
	'payment.getPayment': operation(
		'payment.getPayment',
		'read',
		'Get the status of a payment',
		args3,
		responseLatestPayment9,
		{
			path: '/v3/payments/{payment_id}',
			method: 'GET',
			fields: {
				'api-version': ['header', 'api-version'],
				payment_id: ['path', 'payment_id'],
			},
		},
	),
	'payout.payoutsRead': operation(
		'payout.payoutsRead',
		'read',
		'Get Payout by ID',
		args4,
		responsePayoutsCancelResult34,
		{
			path: '/v3/payouts/{payout_id}',
			method: 'GET',
			fields: {
				'api-version': ['header', 'api-version'],
				payout_id: ['path', 'payout_id'],
			},
		},
	),
	'billPayments.getBillPaymentProductById': operation(
		'billPayments.getBillPaymentProductById',
		'read',
		'Get Product by ID',
		args36,
		responseGetBillPaymentProductByIdResult127,
		{
			path: '/bill-payments/v1/product/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'billPayments.getBillPaymentProductList': operation(
		'billPayments.getBillPaymentProductList',
		'read',
		'Get Product List',
		args43,
		responseGetBillPaymentProductListResult128,
		{
			path: '/bill-payments/v1/product',
			method: 'GET',
			fields: {
				id: ['query', 'id'],
				biller: ['query', 'biller'],
				category: ['query', 'category'],
				country: ['query', 'country'],
				availability_status: ['query', 'availability_status'],
				requires_inquiry: ['query', 'requires_inquiry'],
				limit: ['query', 'limit'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'foreignExchange.quotesRead': operation(
		'foreignExchange.quotesRead',
		'read',
		'Get Quote by ID',
		args44,
		responseQuotesCreateResult94,
		{
			path: '/quotes/{quote_id}',
			method: 'GET',
			fields: {
				'api-version': ['header', 'api-version'],
				quote_id: ['path', 'quote_id'],
			},
		},
	),
	'session.getSessionById': operation(
		'session.getSessionById',
		'read',
		'Get the status of a session',
		args5,
		responseCancelSessionByIdResult40,
		{
			path: '/sessions/{session_id}',
			method: 'GET',
			fields: {
				session_id: ['path', 'session_id'],
				'for-user-id': ['header', 'for-user-id'],
			},
		},
	),
	'subscriptions.getRecurringCycle': operation(
		'subscriptions.getRecurringCycle',
		'read',
		'Get Subscription Cycle',
		args6,
		responseCancelRecurringCycleResult45,
		{
			path: '/recurring/plans/{plan_id}/cycles/{id}',
			method: 'GET',
			fields: {
				'api-version': ['header', 'api-version'],
				'for-user-id': ['header', 'for-user-id'],
				plan_id: ['path', 'plan_id'],
				id: ['path', 'id'],
			},
		},
	),
	'subscriptions.updateRecurringCycle': operation(
		'subscriptions.updateRecurringCycle',
		'destructive',
		'Update Subscription Cycle',
		args47,
		responseCancelRecurringCycleResult45,
		{
			path: '/recurring/plans/{plan_id}/cycles/{id}',
			method: 'PATCH',
			fields: {
				'api-version': ['header', 'api-version'],
				'for-user-id': ['header', 'for-user-id'],
				plan_id: ['path', 'plan_id'],
				id: ['path', 'id'],
			},
		},
	),
	'subscriptions.getRecurringPlan': operation(
		'subscriptions.getRecurringPlan',
		'read',
		'Get Subscription Plan',
		args48,
		responseCreateRecurringPlanResult103,
		{
			path: '/recurring/plans/{id}',
			method: 'GET',
			fields: {
				'api-version': ['header', 'api-version'],
				'for-user-id': ['header', 'for-user-id'],
				id: ['path', 'id'],
			},
		},
	),
	'subscriptions.updateRecurringPlan': operation(
		'subscriptions.updateRecurringPlan',
		'destructive',
		'Update Subscription Plan',
		args49,
		responseCreateRecurringPlanResult103,
		{
			path: '/recurring/plans/{id}',
			method: 'PATCH',
			fields: {
				'api-version': ['header', 'api-version'],
				id: ['path', 'id'],
				'for-user-id': ['header', 'for-user-id'],
			},
		},
	),
	'disputes.listDisputes': operation(
		'disputes.listDisputes',
		'read',
		'List all disputes',
		args50,
		responseListDisputesResult134,
		{
			path: '/v1/disputes',
			method: 'GET',
			fields: {
				limit: ['query', 'limit'],
				cursor: ['query', 'cursor'],
				status: ['query', 'status'],
				payment_id: ['query', 'payment_id'],
				channel_code: ['query', 'channel_code'],
				card_brands: ['query', 'card_brands'],
				currency: ['query', 'currency'],
				created_after: ['query', 'created_after'],
				created_before: ['query', 'created_before'],
				due_date_after: ['query', 'due_date_after'],
				due_date_before: ['query', 'due_date_before'],
				search: ['query', 'search'],
			},
		},
	),
	'disputes.simulateDispute': operation(
		'disputes.simulateDispute',
		'destructive',
		'Simulate a dispute (Sandbox Only)',
		args51,
		responseSimulateDisputeResult138,
		{ path: '/v1/disputes/simulate', method: 'POST', fields: {} },
	),
	'subscriptions.simulateRecurringCycle': operation(
		'subscriptions.simulateRecurringCycle',
		'destructive',
		'Simulate cycle payment',
		args52,
		responseCancelRecurringCycleResult45,
		{
			path: '/recurring/plans/{plan_id}/cycles/{id}/simulate',
			method: 'POST',
			fields: {
				'api-version': ['header', 'api-version'],
				'for-user-id': ['header', 'for-user-id'],
				plan_id: ['path', 'plan_id'],
				id: ['path', 'id'],
			},
		},
	),
	'paymentRequest.simulatePayment': operation(
		'paymentRequest.simulatePayment',
		'destructive',
		'Simulate payment [test mode]',
		args53,
		responseSimulatePaymentResult139,
		{
			path: '/v3/payment_requests/{payment_request_id}/simulate',
			method: 'POST',
			fields: {
				'api-version': ['header', 'api-version'],
				payment_request_id: ['path', 'payment_request_id'],
			},
		},
	),
	'balances.getBalance': operation(
		'balances.getBalance',
		'read',
		'Get balance',
		args54,
		result54,
		{
			path: '/balance',
			method: 'GET',
			fields: {
				account_type: ['query', 'account_type'],
				at_timestamp: ['query', 'at_timestamp'],
				currency: ['query', 'currency'],
				'for-user-id': ['header', 'for-user-id'],
			},
		},
	),
	'transactions.getTransaction': operation(
		'transactions.getTransaction',
		'read',
		'Get transaction',
		args55,
		responseGetTransactionResult140,
		{
			path: '/transactions/{transaction_id}',
			method: 'GET',
			fields: {
				'for-user-id': ['header', 'for-user-id'],
				transaction_id: ['path', 'transaction_id'],
			},
		},
	),
	'transactions.listTransactions': operation(
		'transactions.listTransactions',
		'read',
		'List transactions',
		args56,
		responseListTransactionsResult141,
		{
			path: '/transactions',
			method: 'GET',
			fields: {
				types: ['query', 'types'],
				statuses: ['query', 'statuses'],
				channel_categories: ['query', 'channel_categories'],
				reference_id: ['query', 'reference_id'],
				product_id: ['query', 'product_id'],
				account_identifier: ['query', 'account_identifier'],
				currency: ['query', 'currency'],
				amount: ['query', 'amount'],
				'created[gte]': ['query', 'created[gte]'],
				'created[lte]': ['query', 'created[lte]'],
				'updated[gte]': ['query', 'updated[gte]'],
				'updated[lte]': ['query', 'updated[lte]'],
				limit: ['query', 'limit'],
				after_id: ['query', 'after_id'],
				before_id: ['query', 'before_id'],
				'for-user-id': ['header', 'for-user-id'],
			},
		},
	),
	'transfers.getTransfer': operation(
		'transfers.getTransfer',
		'read',
		'Get transfer',
		args57,
		responseGetTransferResult142,
		{
			path: '/transfers/reference={reference}',
			method: 'GET',
			fields: { reference: ['path', 'reference'] },
		},
	),
	'transfers.createTransfer': operation(
		'transfers.createTransfer',
		'destructive',
		'Create transfer',
		args58,
		responseGetTransferResult142,
		{ path: '/transfers', method: 'POST', fields: {} },
	),
} as const;
export const xenditEndpoints: {
	disputes: {
		acceptDispute: Operations['disputes.acceptDispute']['endpoint'];
		deleteDisputeEvidence: Operations['disputes.deleteDisputeEvidence']['endpoint'];
		updateDisputeEvidence: Operations['disputes.updateDisputeEvidence']['endpoint'];
		challengeDispute: Operations['disputes.challengeDispute']['endpoint'];
		getDispute: Operations['disputes.getDispute']['endpoint'];
		listDisputes: Operations['disputes.listDisputes']['endpoint'];
		simulateDispute: Operations['disputes.simulateDispute']['endpoint'];
	};
	paymentRequest: {
		cancelPaymentRequest: Operations['paymentRequest.cancelPaymentRequest']['endpoint'];
		paymentOptions: Operations['paymentRequest.paymentOptions']['endpoint'];
		createPaymentRequest: Operations['paymentRequest.createPaymentRequest']['endpoint'];
		getPaymentRequest: Operations['paymentRequest.getPaymentRequest']['endpoint'];
		updatePaymentRequest: Operations['paymentRequest.updatePaymentRequest']['endpoint'];
		simulatePayment: Operations['paymentRequest.simulatePayment']['endpoint'];
	};
	paymentToken: {
		cancelPaymentToken: Operations['paymentToken.cancelPaymentToken']['endpoint'];
		createPaymentToken: Operations['paymentToken.createPaymentToken']['endpoint'];
		listPaymentTokens: Operations['paymentToken.listPaymentTokens']['endpoint'];
		getPaymentToken: Operations['paymentToken.getPaymentToken']['endpoint'];
	};
	payment: {
		cancelPayment: Operations['payment.cancelPayment']['endpoint'];
		capturePayment: Operations['payment.capturePayment']['endpoint'];
		getPayment: Operations['payment.getPayment']['endpoint'];
	};
	payout: {
		payoutsCancel: Operations['payout.payoutsCancel']['endpoint'];
		payoutsCreate: Operations['payout.payoutsCreate']['endpoint'];
		payoutsRead: Operations['payout.payoutsRead']['endpoint'];
	};
	session: {
		cancelSessionById: Operations['session.cancelSessionById']['endpoint'];
		createSession: Operations['session.createSession']['endpoint'];
		getSessionById: Operations['session.getSessionById']['endpoint'];
	};
	subscriptions: {
		cancelRecurringCycle: Operations['subscriptions.cancelRecurringCycle']['endpoint'];
		createRecurringPlan: Operations['subscriptions.createRecurringPlan']['endpoint'];
		deactivateRecurringPlan: Operations['subscriptions.deactivateRecurringPlan']['endpoint'];
		forceAttemptRecurringCycle: Operations['subscriptions.forceAttemptRecurringCycle']['endpoint'];
		listRecurringCycles: Operations['subscriptions.listRecurringCycles']['endpoint'];
		getRecurringCycle: Operations['subscriptions.getRecurringCycle']['endpoint'];
		updateRecurringCycle: Operations['subscriptions.updateRecurringCycle']['endpoint'];
		getRecurringPlan: Operations['subscriptions.getRecurringPlan']['endpoint'];
		updateRecurringPlan: Operations['subscriptions.updateRecurringPlan']['endpoint'];
		simulateRecurringCycle: Operations['subscriptions.simulateRecurringCycle']['endpoint'];
	};
	refund: {
		createRefund: Operations['refund.createRefund']['endpoint'];
		getRefunds: Operations['refund.getRefunds']['endpoint'];
		getRefund: Operations['refund.getRefund']['endpoint'];
	};
	foreignExchange: {
		conversionsCreate: Operations['foreignExchange.conversionsCreate']['endpoint'];
		quotesCreate: Operations['foreignExchange.quotesCreate']['endpoint'];
		conversionsRead: Operations['foreignExchange.conversionsRead']['endpoint'];
		quotesRead: Operations['foreignExchange.quotesRead']['endpoint'];
	};
	customers: {
		createCustomer: Operations['customers.createCustomer']['endpoint'];
		getCustomers: Operations['customers.getCustomers']['endpoint'];
		getCustomerById: Operations['customers.getCustomerById']['endpoint'];
		updateCustomer: Operations['customers.updateCustomer']['endpoint'];
	};
	billPayments: {
		createBillPaymentInquiry: Operations['billPayments.createBillPaymentInquiry']['endpoint'];
		createBillPayment: Operations['billPayments.createBillPayment']['endpoint'];
		getBillPaymentDetail: Operations['billPayments.getBillPaymentDetail']['endpoint'];
		getBillPaymentProductById: Operations['billPayments.getBillPaymentProductById']['endpoint'];
		getBillPaymentProductList: Operations['billPayments.getBillPaymentProductList']['endpoint'];
	};
	files: {
		deleteFileById: Operations['files.deleteFileById']['endpoint'];
		getFileById: Operations['files.getFileById']['endpoint'];
	};
	balances: { getBalance: Operations['balances.getBalance']['endpoint'] };
	transactions: {
		getTransaction: Operations['transactions.getTransaction']['endpoint'];
		listTransactions: Operations['transactions.listTransactions']['endpoint'];
	};
	transfers: {
		getTransfer: Operations['transfers.getTransfer']['endpoint'];
		createTransfer: Operations['transfers.createTransfer']['endpoint'];
	};
} = {
	disputes: {
		acceptDispute: operations['disputes.acceptDispute'].endpoint,
		deleteDisputeEvidence:
			operations['disputes.deleteDisputeEvidence'].endpoint,
		updateDisputeEvidence:
			operations['disputes.updateDisputeEvidence'].endpoint,
		challengeDispute: operations['disputes.challengeDispute'].endpoint,
		getDispute: operations['disputes.getDispute'].endpoint,
		listDisputes: operations['disputes.listDisputes'].endpoint,
		simulateDispute: operations['disputes.simulateDispute'].endpoint,
	},
	paymentRequest: {
		cancelPaymentRequest:
			operations['paymentRequest.cancelPaymentRequest'].endpoint,
		paymentOptions: operations['paymentRequest.paymentOptions'].endpoint,
		createPaymentRequest:
			operations['paymentRequest.createPaymentRequest'].endpoint,
		getPaymentRequest: operations['paymentRequest.getPaymentRequest'].endpoint,
		updatePaymentRequest:
			operations['paymentRequest.updatePaymentRequest'].endpoint,
		simulatePayment: operations['paymentRequest.simulatePayment'].endpoint,
	},
	paymentToken: {
		cancelPaymentToken: operations['paymentToken.cancelPaymentToken'].endpoint,
		createPaymentToken: operations['paymentToken.createPaymentToken'].endpoint,
		listPaymentTokens: operations['paymentToken.listPaymentTokens'].endpoint,
		getPaymentToken: operations['paymentToken.getPaymentToken'].endpoint,
	},
	payment: {
		cancelPayment: operations['payment.cancelPayment'].endpoint,
		capturePayment: operations['payment.capturePayment'].endpoint,
		getPayment: operations['payment.getPayment'].endpoint,
	},
	payout: {
		payoutsCancel: operations['payout.payoutsCancel'].endpoint,
		payoutsCreate: operations['payout.payoutsCreate'].endpoint,
		payoutsRead: operations['payout.payoutsRead'].endpoint,
	},
	session: {
		cancelSessionById: operations['session.cancelSessionById'].endpoint,
		createSession: operations['session.createSession'].endpoint,
		getSessionById: operations['session.getSessionById'].endpoint,
	},
	subscriptions: {
		cancelRecurringCycle:
			operations['subscriptions.cancelRecurringCycle'].endpoint,
		createRecurringPlan:
			operations['subscriptions.createRecurringPlan'].endpoint,
		deactivateRecurringPlan:
			operations['subscriptions.deactivateRecurringPlan'].endpoint,
		forceAttemptRecurringCycle:
			operations['subscriptions.forceAttemptRecurringCycle'].endpoint,
		listRecurringCycles:
			operations['subscriptions.listRecurringCycles'].endpoint,
		getRecurringCycle: operations['subscriptions.getRecurringCycle'].endpoint,
		updateRecurringCycle:
			operations['subscriptions.updateRecurringCycle'].endpoint,
		getRecurringPlan: operations['subscriptions.getRecurringPlan'].endpoint,
		updateRecurringPlan:
			operations['subscriptions.updateRecurringPlan'].endpoint,
		simulateRecurringCycle:
			operations['subscriptions.simulateRecurringCycle'].endpoint,
	},
	refund: {
		createRefund: operations['refund.createRefund'].endpoint,
		getRefunds: operations['refund.getRefunds'].endpoint,
		getRefund: operations['refund.getRefund'].endpoint,
	},
	foreignExchange: {
		conversionsCreate: operations['foreignExchange.conversionsCreate'].endpoint,
		quotesCreate: operations['foreignExchange.quotesCreate'].endpoint,
		conversionsRead: operations['foreignExchange.conversionsRead'].endpoint,
		quotesRead: operations['foreignExchange.quotesRead'].endpoint,
	},
	customers: {
		createCustomer: operations['customers.createCustomer'].endpoint,
		getCustomers: operations['customers.getCustomers'].endpoint,
		getCustomerById: operations['customers.getCustomerById'].endpoint,
		updateCustomer: operations['customers.updateCustomer'].endpoint,
	},
	billPayments: {
		createBillPaymentInquiry:
			operations['billPayments.createBillPaymentInquiry'].endpoint,
		createBillPayment: operations['billPayments.createBillPayment'].endpoint,
		getBillPaymentDetail:
			operations['billPayments.getBillPaymentDetail'].endpoint,
		getBillPaymentProductById:
			operations['billPayments.getBillPaymentProductById'].endpoint,
		getBillPaymentProductList:
			operations['billPayments.getBillPaymentProductList'].endpoint,
	},
	files: {
		deleteFileById: operations['files.deleteFileById'].endpoint,
		getFileById: operations['files.getFileById'].endpoint,
	},
	balances: { getBalance: operations['balances.getBalance'].endpoint },
	transactions: {
		getTransaction: operations['transactions.getTransaction'].endpoint,
		listTransactions: operations['transactions.listTransactions'].endpoint,
	},
	transfers: {
		getTransfer: operations['transfers.getTransfer'].endpoint,
		createTransfer: operations['transfers.createTransfer'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses literal keys. Each projection below keeps the original
// operation name paired with fields taken only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(
			operations as Record<
				string,
				{
					input: z.ZodType;
					output: z.ZodType;
					description: string;
					riskLevel: string;
					endpoint: unknown;
				}
			>,
		).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
export const xenditEndpointSchemas = Object.fromEntries(
	Object.entries(
		operations as Record<
			string,
			{
				input: z.ZodType;
				output: z.ZodType;
				description: string;
				riskLevel: string;
				endpoint: unknown;
			}
		>,
	).map(([name, { input, output }]) => [name, { input, output }]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const xenditEndpointMeta = Object.fromEntries(
	Object.entries(
		operations as Record<
			string,
			{
				input: z.ZodType;
				output: z.ZodType;
				description: string;
				riskLevel: string;
				endpoint: unknown;
			}
		>,
	).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const xenditEndpointInputSchemas: {
	[Id in OperationId]: Operations[Id]['input'];
} = project('input');
export const xenditEndpointOutputSchemas: {
	[Id in OperationId]: Operations[Id]['output'];
} = project('output');

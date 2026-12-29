import type {
	OrdersFeedbackResponse,
	OrdersGetResultResponse,
	OrdersScreenResponse,
	PaymentsFeedbackResponse,
	UsersFeedbackResponse,
	UsersGetResultResponse,
	UsersScreenResponse,
	VerificationGetResultResponse,
	VerificationSendResponse,
} from './endpoints/types';

export const TEST_API_KEY = 'FLP_TEST_SECRET_KEY_9876543210';

export const ORDER_SCREEN_RESPONSE = {
	ip_geolocation: {
		ip: '146.112.62.105',
		continent: 'North America',
		country_code: 'US',
		country_name: 'United States of America',
		region: 'California',
		city: 'San Francisco',
		latitude: 37.7757,
		longitude: -122.3952,
		zip_code: '94107',
		timezone: '-07:00',
		isp_name: 'Cisco OpenDNS LLC',
		domain: 'opendns.com',
		netspeed: 'T1',
		mobile_mnc: null,
		mobile_mcc: null,
		mobile_brand: null,
		elevation: 18,
		usage_type: ['Data Center/Web Hosting/Transit'],
		is_proxy: false,
		proxy_type: null,
		is_in_blacklist: false,
	},
	billing_address: {
		ip_distance_in_km: 2486.44,
		ip_distance_in_mile: 1545,
		is_ip_country_match: true,
	},
	shipping_address: {
		is_address_ship_forward: false,
		is_bill_city_match: false,
		is_bill_state_match: true,
		is_bill_country_match: true,
		is_bill_postcode_match: false,
		is_export_controlled_country: false,
		is_in_blacklist: false,
	},
	email_address: {
		is_free: true,
		is_disposable: false,
		is_domain_exist: true,
		is_new_domain_name: false,
		is_in_blacklist: false,
	},
	phone_number: {
		is_disposable: false,
		is_in_blacklist: false,
	},
	username: {
		is_high_risk: false,
		is_in_blacklist: false,
	},
	credit_card: {
		card_brand: 'VISA',
		card_type: 'CREDIT',
		card_subtype: 'CLASSIC',
		card_issuing_bank: 'Example Bank',
		card_issuing_country: 'US',
		is_prepaid: false,
		is_bin_exist: true,
		is_bin_country_match: true,
		is_in_blacklist: false,
	},
	device: {
		is_malware_exploit: false,
		is_in_blacklist: false,
	},
	user_order_id: 'ORD-67398',
	fraudlabspro_id: '20261203-NHAEUK',
	fraudlabspro_score: 12,
	fraudlabspro_status: 'APPROVE',
	fraudlabspro_rules: [],
	api_version: '2.0.0',
	remaining_credits: 499,
} satisfies OrdersScreenResponse;

export const ORDER_RESULT_RESPONSE = {
	...ORDER_SCREEN_RESPONSE,
	api_version: undefined,
	remaining_credits: undefined,
} satisfies OrdersGetResultResponse;

export const ORDER_FEEDBACK_RESPONSE = {
	fraudlabspro_id: '20261203-NHAEUK',
} satisfies OrdersFeedbackResponse;

export const PAYMENT_FEEDBACK_RESPONSE = {
	result: 'SUCCESS',
} satisfies PaymentsFeedbackResponse;

export const USER_SCREEN_RESPONSE = {
	user_score: 25,
	user_transaction_id: '20261203-DEF3CR',
	user_transaction_status: 'APPROVE',
	reason: [],
} satisfies UsersScreenResponse;

export const USER_RESULT_RESPONSE = {
	ip_geolocation: ORDER_SCREEN_RESPONSE.ip_geolocation,
	email_address: ORDER_SCREEN_RESPONSE.email_address,
	phone_number: ORDER_SCREEN_RESPONSE.phone_number,
	device: {
		browser: 'Chrome 130',
		device_type: 'desktop',
		operating_system: 'Linux',
		is_malware_exploit: false,
		is_in_blacklist: false,
	},
	user_score: 25,
	user_transaction_id: '20261203-DEF3CR',
	user_transaction_status: 'APPROVE',
	user_transaction_rules: [],
} satisfies UsersGetResultResponse;

export const USER_FEEDBACK_RESPONSE = {
	user_transaction_id: '20261203-DEF3CR',
} satisfies UsersFeedbackResponse;

// Matches the real response from POST /v2/verification/send in sandbox mode.
export const VERIFICATION_SEND_RESPONSE = {
	tran_id: 'AAAAAAAAAA0000000000',
	credits_remaining: '9999',
} satisfies VerificationSendResponse;

// Matches the real response from GET /v2/verification/result in sandbox mode.
export const VERIFICATION_RESULT_RESPONSE = {
	result: 'Y',
} satisfies VerificationGetResultResponse;

export function errorEnvelope(errorCode: number, errorMessage: string) {
	return {
		error: {
			error_code: errorCode,
			error_message: errorMessage,
		},
	};
}

export function respondJson(
	fetchMock: jest.SpyInstance,
	body: unknown /* unknown: test fixture payload serialized to JSON for mocked fetch. */,
	status = 200,
	headers: Record<string, string> = {},
): void {
	fetchMock.mockResolvedValueOnce(
		new Response(JSON.stringify(body), {
			status,
			headers: { 'Content-Type': 'application/json', ...headers },
		}),
	);
}

export async function captureError<T>(
	promise: Promise<T>,
): Promise<unknown /* unknown: promise rejection reason has no static type; callers narrow it. */> {
	return promise.catch(
		(caught: unknown /* unknown: rejected value forwarded for assertion. */) =>
			caught,
	);
}

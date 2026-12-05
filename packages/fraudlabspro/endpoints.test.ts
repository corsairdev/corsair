import type { ZodType } from 'zod';
import { ZodError } from 'zod';
import {
	FraudLabsProEndpointInputSchemas as Inputs,
	FraudLabsProEndpointOutputSchemas as Outputs,
} from './endpoints/types';
import {
	ORDER_FEEDBACK_RESPONSE,
	ORDER_RESULT_RESPONSE,
	ORDER_SCREEN_RESPONSE,
	PAYMENT_FEEDBACK_RESPONSE,
	USER_FEEDBACK_RESPONSE,
	USER_RESULT_RESPONSE,
	USER_SCREEN_RESPONSE,
	VERIFICATION_RESULT_RESPONSE,
	VERIFICATION_SEND_RESPONSE,
} from './test-fixtures';

const HTML_BODY = '<html><body>error</body></html>';
const OTP_MESSAGE = 'Your code is <otp>';
const VALID_TEL = '+12015550123';
const VALID_IP = '203.0.113.10';

type OutputCase = {
	name: string;
	schema: ZodType;
	fixture: object;
	idKey: string;
	idValue: string;
	wrong: object;
};

const outputCases: OutputCase[] = [
	{
		name: 'orders.screen',
		schema: Outputs.ordersScreen,
		fixture: ORDER_SCREEN_RESPONSE,
		idKey: 'fraudlabspro_id',
		idValue: ORDER_SCREEN_RESPONSE.fraudlabspro_id,
		wrong: { ...ORDER_SCREEN_RESPONSE, fraudlabspro_score: 'high' },
	},
	{
		name: 'orders.getResult',
		schema: Outputs.ordersGetResult,
		fixture: ORDER_RESULT_RESPONSE,
		idKey: 'fraudlabspro_id',
		idValue: ORDER_RESULT_RESPONSE.fraudlabspro_id,
		wrong: { ...ORDER_RESULT_RESPONSE, fraudlabspro_score: 'high' },
	},
	{
		name: 'orders.feedback',
		schema: Outputs.ordersFeedback,
		fixture: ORDER_FEEDBACK_RESPONSE,
		idKey: 'fraudlabspro_id',
		idValue: ORDER_FEEDBACK_RESPONSE.fraudlabspro_id,
		wrong: { fraudlabspro_id: 15 },
	},
	{
		name: 'payments.feedback',
		schema: Outputs.paymentsFeedback,
		fixture: PAYMENT_FEEDBACK_RESPONSE,
		idKey: 'result',
		idValue: PAYMENT_FEEDBACK_RESPONSE.result,
		wrong: { result: 1 },
	},
	{
		name: 'users.screen',
		schema: Outputs.usersScreen,
		fixture: USER_SCREEN_RESPONSE,
		idKey: 'user_transaction_id',
		idValue: USER_SCREEN_RESPONSE.user_transaction_id,
		wrong: { ...USER_SCREEN_RESPONSE, user_score: 'high' },
	},
	{
		name: 'users.getResult',
		schema: Outputs.usersGetResult,
		fixture: USER_RESULT_RESPONSE,
		idKey: 'user_transaction_id',
		idValue: USER_RESULT_RESPONSE.user_transaction_id,
		wrong: { ...USER_RESULT_RESPONSE, user_score: 'high' },
	},
	{
		name: 'users.feedback',
		schema: Outputs.usersFeedback,
		fixture: USER_FEEDBACK_RESPONSE,
		idKey: 'user_transaction_id',
		idValue: USER_FEEDBACK_RESPONSE.user_transaction_id,
		wrong: { user_transaction_id: 9 },
	},
	{
		name: 'verification.send',
		schema: Outputs.verificationSend,
		fixture: VERIFICATION_SEND_RESPONSE,
		idKey: 'tran_id',
		idValue: VERIFICATION_SEND_RESPONSE.tran_id,
		wrong: { tran_id: 5 },
	},
	{
		name: 'verification.getResult',
		schema: Outputs.verificationGetResult,
		fixture: VERIFICATION_RESULT_RESPONSE,
		idKey: 'result',
		idValue: VERIFICATION_RESULT_RESPONSE.result,
		wrong: { result: true },
	},
];

function without(fixture: object, key: string): object {
	return Object.fromEntries(
		Object.entries(fixture).filter(([entry]) => entry !== key),
	);
}

function assertParses(
	schema: ZodType,
	fixture: object,
	idKey: string,
	idValue: string,
): void {
	expect(schema.parse(fixture)).toEqual(
		expect.objectContaining({ [idKey]: idValue }),
	);
}

function assertKeepsExtra(schema: ZodType, fixture: object): void {
	expect(schema.parse({ ...fixture, provider_trace_id: 'trace-1' })).toEqual(
		expect.objectContaining({ provider_trace_id: 'trace-1' }),
	);
}

function assertRejects(schema: ZodType, value: object | string): void {
	expect(() => schema.parse(value)).toThrow(ZodError);
}

describe('output schemas', () => {
	it.each(outputCases)(
		'$name parses the fixture',
		({ schema, fixture, idKey, idValue }) => {
			assertParses(schema, fixture, idKey, idValue);
		},
	);

	it.each(outputCases)(
		'$name keeps an extra provider field',
		({ schema, fixture }) => {
			assertKeepsExtra(schema, fixture);
		},
	);

	it.each(outputCases)('$name rejects a bare string', ({ schema }) => {
		assertRejects(schema, 'APPROVE');
	});

	it.each(outputCases)('$name rejects an html payload', ({ schema }) => {
		assertRejects(schema, HTML_BODY);
	});

	it.each(outputCases)(
		'$name accepts a missing or null identifier',
		({ schema, fixture, idKey }) => {
			const omitted = without(fixture, idKey);
			expect(schema.parse(omitted)).toEqual(omitted);
			const nullish = { ...omitted, [idKey]: null };
			expect(schema.parse(nullish)).toEqual(nullish);
		},
	);

	it.each(outputCases)(
		'$name rejects a wrong field type',
		({ schema, wrong }) => {
			assertRejects(schema, wrong);
		},
	);

	it('orders.screen rejects a string proxy flag', () => {
		assertRejects(Outputs.ordersScreen, {
			...ORDER_SCREEN_RESPONSE,
			ip_geolocation: {
				...ORDER_SCREEN_RESPONSE.ip_geolocation,
				is_proxy: 'yes',
			},
		});
	});

	it('orders.getResult rejects a string proxy flag', () => {
		assertRejects(Outputs.ordersGetResult, {
			...ORDER_RESULT_RESPONSE,
			ip_geolocation: {
				...ORDER_RESULT_RESPONSE.ip_geolocation,
				is_proxy: 'yes',
			},
		});
	});

	it('users.getResult rejects a string proxy flag', () => {
		assertRejects(Outputs.usersGetResult, {
			...USER_RESULT_RESPONSE,
			ip_geolocation: {
				...USER_RESULT_RESPONSE.ip_geolocation,
				is_proxy: 'yes',
			},
		});
	});

	it('orders.screen accepts null on nullish fields', () => {
		const parsed = Outputs.ordersScreen.parse({
			...ORDER_SCREEN_RESPONSE,
			fraudlabspro_score: null,
			fraudlabspro_status: null,
			fraudlabspro_rules: null,
			api_version: null,
			remaining_credits: null,
			user_order_id: null,
			billing_address: null,
			shipping_address: null,
			email_address: null,
			phone_number: null,
			username: null,
			credit_card: null,
			device: null,
			ip_geolocation: {
				ip: null,
				is_proxy: null,
				is_in_blacklist: null,
			},
		});
		expect(parsed.fraudlabspro_id).toBe(ORDER_SCREEN_RESPONSE.fraudlabspro_id);
		expect(parsed.fraudlabspro_score).toBeNull();
		expect(parsed.fraudlabspro_status).toBeNull();
		expect(parsed.ip_geolocation?.is_proxy).toBeNull();
		expect(parsed.billing_address).toBeNull();
	});

	it('orders.getResult accepts null on nullish fields', () => {
		const parsed = Outputs.ordersGetResult.parse({
			...ORDER_RESULT_RESPONSE,
			fraudlabspro_score: null,
			fraudlabspro_status: null,
			device: null,
		});
		expect(parsed.fraudlabspro_id).toBe(ORDER_RESULT_RESPONSE.fraudlabspro_id);
		expect(parsed.fraudlabspro_score).toBeNull();
		expect(parsed.device).toBeNull();
	});

	it('users.screen accepts null on nullish fields', () => {
		const parsed = Outputs.usersScreen.parse({
			...USER_SCREEN_RESPONSE,
			user_score: null,
			user_transaction_status: null,
			reason: null,
		});
		expect(parsed.user_transaction_id).toBe(
			USER_SCREEN_RESPONSE.user_transaction_id,
		);
		expect(parsed.user_score).toBeNull();
		expect(parsed.reason).toBeNull();
	});

	it('users.getResult accepts null on nullish fields', () => {
		const parsed = Outputs.usersGetResult.parse({
			...USER_RESULT_RESPONSE,
			user_score: null,
			ip_geolocation: null,
			email_address: null,
			phone_number: null,
			device: {
				browser: 'Chrome 130',
				is_malware_exploit: null,
				is_in_blacklist: null,
			},
		});
		expect(parsed.user_transaction_id).toBe(
			USER_RESULT_RESPONSE.user_transaction_id,
		);
		expect(parsed.user_score).toBeNull();
		expect(parsed.ip_geolocation).toBeNull();
		expect(parsed.device?.is_malware_exploit).toBeNull();
		expect(parsed.device?.browser).toBe('Chrome 130');
	});

	it('verification.send accepts null credits_remaining', () => {
		const parsed = Outputs.verificationSend.parse({
			...VERIFICATION_SEND_RESPONSE,
			credits_remaining: null,
		});
		expect(parsed.tran_id).toBe(VERIFICATION_SEND_RESPONSE.tran_id);
		expect(parsed.credits_remaining).toBeNull();
	});
});

describe('ordersScreen input', () => {
	const orderId = '1234567890123456';

	it.each([
		['empty ip', { ip: '' }],
		['3-letter bill_country', { ip: VALID_IP, bill_country: 'USA' }],
		['1-letter ship_country', { ip: VALID_IP, ship_country: 'U' }],
		['2-letter currency', { ip: VALID_IP, currency: 'US' }],
		['16-character user_order_id', { ip: VALID_IP, user_order_id: orderId }],
		['negative amount', { ip: VALID_IP, amount: -1 }],
		['amount above 10000000', { ip: VALID_IP, amount: 10_000_001 }],
		['quantity above 100000', { ip: VALID_IP, quantity: 100_001 }],
		['5-digit bin_no', { ip: VALID_IP, bin_no: '12345' }],
		['7-digit bin_no', { ip: VALID_IP, bin_no: '1234567' }],
		['non-digit bin_no', { ip: VALID_IP, bin_no: '12345a' }],
		['2-character avs_result', { ip: VALID_IP, avs_result: 'YY' }],
		['2-character cvv_result', { ip: VALID_IP, cvv_result: 'NN' }],
		['unlisted payment_mode', { ip: VALID_IP, payment_mode: 'bitcoin' }],
		['unlisted ship_method', { ip: VALID_IP, ship_method: 'express' }],
		['empty items', { ip: VALID_IP, items: [] }],
	])('rejects %s', (_label, input) => {
		expect(orderId).toHaveLength(16);
		expect(() => Inputs.ordersScreen.parse(input)).toThrow(ZodError);
	});
});

describe('ordersFeedback input', () => {
	it('rejects an invalid action', () => {
		expect(() =>
			Inputs.ordersFeedback.parse({
				id: '20261203-NHAEUK',
				action: 'HOLD',
			}),
		).toThrow(ZodError);
	});
});

describe('ordersFeedback action', () => {
	it('rejects IGNORE, which the API answers with error 10014', () => {
		expect(() =>
			Inputs.ordersFeedback.parse({
				id: '20261203-BCBQD4',
				action: 'IGNORE',
			}),
		).toThrow(ZodError);
	});
});

describe('usersFeedback input', () => {
	it('rejects IGNORE', () => {
		expect(() =>
			Inputs.usersFeedback.parse({
				id: '20261203-DEF3CR',
				action: 'IGNORE',
				reason: 'not fraud',
			}),
		).toThrow(ZodError);
	});

	it('rejects an empty reason', () => {
		expect(() =>
			Inputs.usersFeedback.parse({
				id: '20261203-DEF3CR',
				action: 'APPROVE',
				reason: '',
			}),
		).toThrow(ZodError);
	});
});

describe('verificationSend input', () => {
	it.each(['12015550123', '+1-201-555'])('rejects tel %s', (tel) => {
		expect(() =>
			Inputs.verificationSend.parse({ tel, mesg: OTP_MESSAGE }),
		).toThrow(ZodError);
	});

	it('accepts the sandbox number +11', () => {
		expect(
			Inputs.verificationSend.parse({
				tel: '+11',
				mesg: OTP_MESSAGE,
			}).tel,
		).toBe('+11');
	});

	it('rejects a message without the otp placeholder', () => {
		expect(() =>
			Inputs.verificationSend.parse({
				tel: VALID_TEL,
				mesg: 'Your code is 123456',
			}),
		).toThrow(ZodError);
	});

	it('rejects a message longer than 140 characters', () => {
		const mesg = `<otp>${'x'.repeat(136)}`;
		expect(mesg.length).toBe(141);
		expect(() =>
			Inputs.verificationSend.parse({ tel: VALID_TEL, mesg }),
		).toThrow(ZodError);
	});

	it('rejects a message that contains a url', () => {
		expect(() =>
			Inputs.verificationSend.parse({
				tel: VALID_TEL,
				mesg: 'See https://example.com for <otp>',
			}),
		).toThrow(ZodError);
	});

	it.each([14, 86401])('rejects otp_timeout %s', (otpTimeout) => {
		expect(() =>
			Inputs.verificationSend.parse({
				tel: VALID_TEL,
				mesg: OTP_MESSAGE,
				otp_timeout: otpTimeout,
			}),
		).toThrow(ZodError);
	});
});

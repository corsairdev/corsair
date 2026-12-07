import { logEventFromContext } from 'corsair/core';
import { Orders, Payments, Users, Verification } from './endpoints';
import type {
	OrdersFeedbackInput,
	OrdersGetResultInput,
	OrdersScreenInput,
	PaymentsFeedbackInput,
	UsersFeedbackInput,
	UsersGetResultInput,
	UsersScreenInput,
	VerificationGetResultInput,
	VerificationSendInput,
} from './endpoints/types';
import type { FraudLabsProContext } from './index';
import {
	ORDER_FEEDBACK_RESPONSE,
	ORDER_RESULT_RESPONSE,
	ORDER_SCREEN_RESPONSE,
	PAYMENT_FEEDBACK_RESPONSE,
	respondJson,
	TEST_API_KEY,
	USER_FEEDBACK_RESPONSE,
	USER_RESULT_RESPONSE,
	USER_SCREEN_RESPONSE,
	VERIFICATION_RESULT_RESPONSE,
	VERIFICATION_SEND_RESPONSE,
} from './test-fixtures';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const mockLog = jest.mocked(logEventFromContext);

const SECRET_EMAIL = 'buyer@shop.example';
const SECRET_IP = '203.0.113.44';
const SECRET_PHONE = '+12015550199';

let fetchMock: jest.SpyInstance;

function makeCtx(): FraudLabsProContext {
	// Endpoints read ctx.key. The event logger is mocked, so no database is required.
	return { key: TEST_API_KEY } as FraudLabsProContext;
}

function lastCall(): { url: URL; init: RequestInit } {
	const call = fetchMock.mock.calls.at(-1);
	if (!call) {
		throw new Error('expected a fetch call');
	}
	const rawUrl = call[0];
	const init = call[1];
	if (typeof rawUrl !== 'string' || !init) {
		throw new Error('expected a url and request init');
	}
	return { url: new URL(rawUrl), init: init as RequestInit };
}

function jsonBody(init: RequestInit) {
	return JSON.parse(String(init.body));
}

function loggedText(): string {
	const events = mockLog.mock.calls
		.map((call) => JSON.stringify(call.slice(1)))
		.join('\n');
	const consoleText = [console.log, console.warn, console.error]
		.flatMap((fn) => jest.mocked(fn).mock.calls)
		.map((args) => args.map((arg) => JSON.stringify(arg)).join(' '))
		.join('\n');
	return `${events}\n${consoleText}`;
}

beforeEach(() => {
	fetchMock = jest.spyOn(globalThis, 'fetch').mockImplementation(() => {
		throw new Error('unmocked fetch in a unit test');
	});
	jest.spyOn(console, 'log').mockImplementation(() => undefined);
	jest.spyOn(console, 'warn').mockImplementation(() => undefined);
	jest.spyOn(console, 'error').mockImplementation(() => undefined);
	mockLog.mockClear();
	mockLog.mockResolvedValue(null);
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('orders.screen', () => {
	it('posts the screen to /v2/order/screen', async () => {
		respondJson(fetchMock, ORDER_SCREEN_RESPONSE);
		const input: OrdersScreenInput = {
			ip: '203.0.113.10',
			first_name: 'Ada',
			last_name: 'Lovelace',
			bill_addr: '1 Market St',
			bill_city: 'San Francisco',
			bill_state: 'CA',
			bill_country: 'US',
			bill_zip_code: '94107',
			ship_first_name: 'Ada',
			ship_last_name: 'Lovelace',
			ship_addr: '2 Ship St',
			ship_city: 'Oakland',
			ship_state: 'CA',
			ship_country: 'US',
			ship_zip_code: '94607',
			items: [{ sku: 'SKU-1', quantity: 1, price: 19.99 }],
			payment_mode: 'creditcard',
			ship_method: 'standard_delivery',
			amount: 19.99,
			quantity: 1,
			currency: 'USD',
			user_order_id: 'ORD-67398',
		};

		const result = await Orders.screen(makeCtx(), input);

		const { url, init } = lastCall();
		const { items, ...fields } = input;
		const body = jsonBody(init);
		expect(url.origin + url.pathname).toBe(
			'https://api.fraudlabspro.com/v2/order/screen',
		);
		expect(init.method).toBe('POST');
		expect(body).toMatchObject({
			key: TEST_API_KEY,
			format: 'json',
			...fields,
		});
		expect(body.items).toBe(JSON.stringify(items));
		expect(Array.isArray(body.items)).toBe(false);
		expect(result.fraudlabspro_id).toBe(ORDER_SCREEN_RESPONSE.fraudlabspro_id);
		expect(result.fraudlabspro_score).toBe(
			ORDER_SCREEN_RESPONSE.fraudlabspro_score,
		);
		expect(result.fraudlabspro_status).toBe(
			ORDER_SCREEN_RESPONSE.fraudlabspro_status,
		);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});
});

describe('orders.getResult', () => {
	it('reads /v2/order/result with the transaction id', async () => {
		respondJson(fetchMock, ORDER_RESULT_RESPONSE);
		const input: OrdersGetResultInput = {
			id: ORDER_RESULT_RESPONSE.fraudlabspro_id,
		};

		const result = await Orders.getResult(makeCtx(), input);

		const { url, init } = lastCall();
		expect(url.origin + url.pathname).toBe(
			'https://api.fraudlabspro.com/v2/order/result',
		);
		expect(init.method).toBe('GET');
		expect(url.searchParams.get('key')).toBe(TEST_API_KEY);
		expect(url.searchParams.get('format')).toBe('json');
		expect(url.searchParams.get('id')).toBe(input.id);
		expect(result.fraudlabspro_id).toBe(ORDER_RESULT_RESPONSE.fraudlabspro_id);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});
});

describe('orders.feedback', () => {
	it('posts feedback to /v2/order/feedback', async () => {
		respondJson(fetchMock, ORDER_FEEDBACK_RESPONSE);
		const input: OrdersFeedbackInput = {
			id: '20261203-NHAEUK',
			action: 'APPROVE',
			note: 'reviewed by analyst',
		};

		const result = await Orders.feedback(makeCtx(), input);

		const { url, init } = lastCall();
		expect(url.origin + url.pathname).toBe(
			'https://api.fraudlabspro.com/v2/order/feedback',
		);
		expect(init.method).toBe('POST');
		expect(jsonBody(init)).toMatchObject({
			key: TEST_API_KEY,
			format: 'json',
			...input,
		});
		expect(result.fraudlabspro_id).toBe(
			ORDER_FEEDBACK_RESPONSE.fraudlabspro_id,
		);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});
});

describe('payments.feedback', () => {
	it('posts payment feedback without a format field', async () => {
		respondJson(fetchMock, PAYMENT_FEEDBACK_RESPONSE);
		const input: PaymentsFeedbackInput = {
			email: 'buyer@shop.example',
			status: 'declined',
			message: 'Do not honor',
			fraudlabspro_id: '20261203-NHAEUK',
		};

		const result = await Payments.feedback(makeCtx(), input);

		const { url, init } = lastCall();
		expect(url.origin + url.pathname).toBe(
			'https://api.fraudlabspro.com/v2/payment/feedback',
		);
		expect(init.method).toBe('POST');
		const body = jsonBody(init);
		expect(body).toMatchObject({
			key: TEST_API_KEY,
			...input,
		});
		expect(body.format).toBeUndefined();
		expect(result.result).toBe(PAYMENT_FEEDBACK_RESPONSE.result);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});
});

describe('users.screen', () => {
	it('posts the user screen to /v2/user/screen', async () => {
		respondJson(fetchMock, USER_SCREEN_RESPONSE);
		const input: UsersScreenInput = {
			email: 'buyer@shop.example',
			ip: '203.0.113.10',
			first_name: 'Ada',
			last_name: 'Lovelace',
			phone: '+12015550123',
		};

		const result = await Users.screen(makeCtx(), input);

		const { url, init } = lastCall();
		expect(url.origin + url.pathname).toBe(
			'https://api.fraudlabspro.com/v2/user/screen',
		);
		expect(init.method).toBe('POST');
		expect(jsonBody(init)).toMatchObject({
			key: TEST_API_KEY,
			format: 'json',
			...input,
		});
		expect(result.user_transaction_id).toBe(
			USER_SCREEN_RESPONSE.user_transaction_id,
		);
		expect(result.user_score).toBe(USER_SCREEN_RESPONSE.user_score);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});
});

describe('users.getResult', () => {
	it('reads /v2/user/result with the transaction id', async () => {
		respondJson(fetchMock, USER_RESULT_RESPONSE);
		const input: UsersGetResultInput = {
			id: USER_RESULT_RESPONSE.user_transaction_id,
		};

		const result = await Users.getResult(makeCtx(), input);

		const { url, init } = lastCall();
		expect(url.origin + url.pathname).toBe(
			'https://api.fraudlabspro.com/v2/user/result',
		);
		expect(init.method).toBe('GET');
		expect(url.searchParams.get('key')).toBe(TEST_API_KEY);
		expect(url.searchParams.get('format')).toBe('json');
		expect(url.searchParams.get('id')).toBe(input.id);
		expect(result.user_transaction_id).toBe(
			USER_RESULT_RESPONSE.user_transaction_id,
		);
		expect(result.device?.browser).toBe('Chrome 130');
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});
});

describe('users.feedback', () => {
	it('posts user feedback to /v2/user/feedback', async () => {
		respondJson(fetchMock, USER_FEEDBACK_RESPONSE);
		const input: UsersFeedbackInput = {
			id: '20261203-DEF3CR',
			action: 'REJECT',
			reason: 'chargeback',
		};

		const result = await Users.feedback(makeCtx(), input);

		const { url, init } = lastCall();
		expect(url.origin + url.pathname).toBe(
			'https://api.fraudlabspro.com/v2/user/feedback',
		);
		expect(init.method).toBe('POST');
		expect(jsonBody(init)).toMatchObject({
			key: TEST_API_KEY,
			format: 'json',
			...input,
		});
		expect(result.user_transaction_id).toBe(
			USER_FEEDBACK_RESPONSE.user_transaction_id,
		);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});
});

describe('verification.send', () => {
	it('posts the sms template to /v2/verification/send', async () => {
		respondJson(fetchMock, VERIFICATION_SEND_RESPONSE);
		const input: VerificationSendInput = {
			tel: '+12015550123',
			mesg: 'Your code is <otp>',
			country_code: 'US',
			otp_timeout: 60,
		};

		const result = await Verification.send(makeCtx(), input);

		const { url, init } = lastCall();
		expect(url.origin + url.pathname).toBe(
			'https://api.fraudlabspro.com/v2/verification/send',
		);
		expect(init.method).toBe('POST');
		expect(jsonBody(init)).toMatchObject({
			key: TEST_API_KEY,
			format: 'json',
			...input,
		});
		expect(result.tran_id).toBe(VERIFICATION_SEND_RESPONSE.tran_id);
		expect(result.credits_remaining).toBe(
			VERIFICATION_SEND_RESPONSE.credits_remaining,
		);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});
});

describe('verification.getResult', () => {
	it('reads /v2/verification/result with the tran id and otp', async () => {
		respondJson(fetchMock, VERIFICATION_RESULT_RESPONSE);
		const input: VerificationGetResultInput = {
			tran_id: 'AAAAAAAAAA0000000000',
			otp: '123456',
		};

		const result = await Verification.getResult(makeCtx(), input);

		const { url, init } = lastCall();
		expect(url.origin + url.pathname).toBe(
			'https://api.fraudlabspro.com/v2/verification/result',
		);
		expect(init.method).toBe('GET');
		expect(url.searchParams.get('key')).toBe(TEST_API_KEY);
		expect(url.searchParams.get('format')).toBe('json');
		expect(url.searchParams.get('tran_id')).toBe(input.tran_id);
		expect(url.searchParams.get('otp')).toBe(input.otp);
		expect(result.result).toBe(VERIFICATION_RESULT_RESPONSE.result);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});
});

describe('event logging', () => {
	it('leaves customer email, ip, phone, and the api key out of logs', async () => {
		respondJson(fetchMock, {
			...ORDER_SCREEN_RESPONSE,
			ip_geolocation: {
				...ORDER_SCREEN_RESPONSE.ip_geolocation,
				ip: SECRET_IP,
			},
		});
		respondJson(fetchMock, VERIFICATION_SEND_RESPONSE);

		await Orders.screen(makeCtx(), {
			ip: SECRET_IP,
			email: SECRET_EMAIL,
			user_phone: SECRET_PHONE,
		});
		await Verification.send(makeCtx(), {
			tel: SECRET_PHONE,
			mesg: 'Your code is <otp>',
		});

		const sent = JSON.stringify(fetchMock.mock.calls);
		expect(sent).toContain(SECRET_EMAIL);
		expect(sent).toContain(SECRET_IP);
		expect(sent).toContain(SECRET_PHONE);
		expect(sent).toContain(TEST_API_KEY);

		expect(mockLog).toHaveBeenNthCalledWith(
			1,
			expect.anything(),
			'fraudlabspro.orders.screen',
			{
				fraudlabsproId: ORDER_SCREEN_RESPONSE.fraudlabspro_id,
				status: ORDER_SCREEN_RESPONSE.fraudlabspro_status ?? undefined,
				score: ORDER_SCREEN_RESPONSE.fraudlabspro_score ?? undefined,
			},
			'completed',
		);
		expect(mockLog).toHaveBeenNthCalledWith(
			2,
			expect.anything(),
			'fraudlabspro.verification.send',
			{ tranId: VERIFICATION_SEND_RESPONSE.tran_id },
			'completed',
		);

		const logs = loggedText();
		for (const secret of [
			SECRET_EMAIL,
			SECRET_IP,
			SECRET_PHONE,
			TEST_API_KEY,
		]) {
			expect(logs).not.toContain(secret);
		}
	});
});

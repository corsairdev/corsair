import * as util from 'node:util';
import type { FraudLabsProRequest } from './client';
import {
	extractFraudLabsProError,
	FraudLabsProAPIError,
	makeFraudLabsProRequest,
} from './client';
import {
	captureError,
	errorEnvelope,
	respondJson,
	TEST_API_KEY,
} from './test-fixtures';

let fetchMock: jest.SpyInstance;

beforeEach(() => {
	fetchMock = jest.spyOn(globalThis, 'fetch').mockImplementation(() => {
		return Promise.reject(new Error('unmocked fetch'));
	});
});

afterEach(() => {
	fetchMock.mockRestore();
});

function lastCall(): { url: string; init: RequestInit } {
	const call = fetchMock.mock.calls.at(-1);
	if (!call) throw new Error('fetch was not called');
	const [input, init] = call;
	if (typeof input !== 'string') throw new Error('expected a string url');
	return { url: input, init: init ?? {} };
}

function readBody(body: RequestInit['body']): Record<string, string> {
	if (typeof body !== 'string') {
		throw new Error('expected a JSON string body');
	}
	return JSON.parse(body) as Record<string, string>;
}

function causeName(error: FraudLabsProAPIError): string {
	if (!(error.cause instanceof Error)) {
		throw new Error('expected an Error cause');
	}
	return error.cause.name;
}

async function thrown(req: FraudLabsProRequest): Promise<FraudLabsProAPIError> {
	const caught = await captureError(makeFraudLabsProRequest(TEST_API_KEY, req));
	if (!(caught instanceof FraudLabsProAPIError)) {
		const detail = caught instanceof Error ? caught.message : typeof caught;
		throw new Error(`expected FraudLabsProAPIError, got ${detail}`);
	}
	return caught;
}

function expectKeyHidden(error: FraudLabsProAPIError, secrets: string[]): void {
	const inspected = util.inspect(error, { depth: 5 });
	const serialized = JSON.stringify(error);
	for (const secret of secrets) {
		expect(error.message).not.toContain(secret);
		expect(serialized).not.toContain(secret);
		expect(inspected).not.toContain(secret);
	}
}

describe('makeFraudLabsProRequest', () => {
	it('sends key and format in the GET query string and no body', async () => {
		respondJson(fetchMock, { ok: true });

		await makeFraudLabsProRequest(TEST_API_KEY, {
			method: 'GET',
			path: '/v2/order/result',
			query: { id: '20261203-NHAEUK' },
			replayable: true,
		});

		const { url, init } = lastCall();
		const params = new URL(url).searchParams;
		expect(init.method).toBe('GET');
		expect(init.body).toBeUndefined();
		expect(params.get('key')).toBe(TEST_API_KEY);
		expect(params.get('format')).toBe('json');
		expect(params.get('id')).toBe('20261203-NHAEUK');
	});

	it('sends key and format in the POST JSON body', async () => {
		respondJson(fetchMock, { ok: true });

		await makeFraudLabsProRequest(TEST_API_KEY, {
			method: 'POST',
			path: '/v2/order/screen',
			body: { ip: '146.112.62.105' },
			replayable: false,
		});

		const { init } = lastCall();
		expect(init.method).toBe('POST');
		expect(new Headers(init.headers).get('content-type')).toBe(
			'application/json',
		);
		expect(readBody(init.body)).toEqual({
			key: TEST_API_KEY,
			format: 'json',
			ip: '146.112.62.105',
		});
	});

	it('omits format from the payment feedback JSON body', async () => {
		respondJson(fetchMock, { result: 'SUCCESS' });

		await makeFraudLabsProRequest(TEST_API_KEY, {
			method: 'POST',
			path: '/v2/payment/feedback',
			body: { id: '20261203-NHAEUK', status: 'APPROVE' },
			includeFormat: false,
			replayable: false,
		});

		const { init } = lastCall();
		expect(new Headers(init.headers).get('content-type')).toBe(
			'application/json',
		);
		expect(readBody(init.body)).toEqual({
			key: TEST_API_KEY,
			id: '20261203-NHAEUK',
			status: 'APPROVE',
		});
		expect(readBody(init.body)).not.toHaveProperty('format');
	});

	it('throws an auth error for HTTP 400 error code 10001', async () => {
		respondJson(fetchMock, errorEnvelope(10001, 'INVALID API KEY'), 400);
		const req: FraudLabsProRequest = {
			method: 'POST',
			path: '/v2/order/screen',
			body: { ip: '146.112.62.105' },
			replayable: true,
		};

		const error = await thrown(req);

		expect(error).toMatchObject({
			status: 400,
			errorCode: 10001,
			isAuthError: true,
			replayable: req.replayable,
		});
	});

	it('classifies HTTP 401 error code 10061 as an unsupported plan', async () => {
		respondJson(fetchMock, errorEnvelope(10061, 'UNSUPPORTED PLAN'), 401);

		const error = await thrown({
			method: 'GET',
			path: '/v2/order/result',
			query: { id: '20261203-NHAEUK' },
			replayable: true,
		});

		expect(error).toMatchObject({
			status: 401,
			errorCode: 10061,
			isUnsupportedPlan: true,
			isPermissionError: true,
			isAuthError: false,
		});
	});

	it('throws an insufficient credits error for a 200 envelope', async () => {
		respondJson(fetchMock, errorEnvelope(10007, 'INSUFFICIENT CREDIT'), 200);

		const error = await thrown({
			method: 'GET',
			path: '/v2/order/result',
			query: { id: '20261203-NHAEUK' },
			replayable: true,
		});

		expect(error).toMatchObject({
			status: 200,
			errorCode: 10007,
			isInsufficientCredits: true,
		});
	});

	it('reads Retry-After on HTTP 429', async () => {
		respondJson(fetchMock, { message: 'slow down' }, 429, {
			'Retry-After': '5',
		});

		const error = await thrown({
			method: 'GET',
			path: '/v2/order/result',
			replayable: true,
		});

		expect(fetchMock).toHaveBeenCalledTimes(1);
		expect(error.isRateLimit).toBe(true);
		expect(error.retryAfter).toBe(5000);
	});

	it.each([
		['TypeError', new TypeError('fetch failed')],
		['TimeoutError', new DOMException('timeout', 'TimeoutError')],
	])('keeps a %s transport failure', async (name, failure) => {
		fetchMock.mockRejectedValueOnce(failure);

		const error = await thrown({
			method: 'GET',
			path: '/v2/order/result',
			replayable: true,
		});

		expect(error.isTransportError).toBe(true);
		expect(causeName(error)).toBe(name);
	});

	it('hides the key from a POST 400 error', async () => {
		respondJson(fetchMock, errorEnvelope(10001, 'INVALID API KEY'), 400);

		const error = await thrown({
			method: 'POST',
			path: '/v2/order/screen',
			body: { ip: '146.112.62.105' },
			replayable: false,
		});

		expect(String(lastCall().init.body)).toContain(TEST_API_KEY);
		expectKeyHidden(error, [TEST_API_KEY]);
	});

	it('hides the key from a GET 400 error', async () => {
		respondJson(fetchMock, errorEnvelope(10001, 'INVALID API KEY'), 400);

		const error = await thrown({
			method: 'GET',
			path: '/v2/order/result',
			query: { id: '20261203-NHAEUK' },
			replayable: true,
		});

		expect(new URL(lastCall().url).searchParams.get('key')).toBe(TEST_API_KEY);
		expectKeyHidden(error, [TEST_API_KEY]);
	});

	it('hides a key echoed by a transport error', async () => {
		const encoded = encodeURIComponent(TEST_API_KEY);
		fetchMock.mockRejectedValueOnce(
			new TypeError(`fetch failed ${TEST_API_KEY} ${encoded}`),
		);

		const error = await thrown({
			method: 'GET',
			path: '/v2/order/result',
			replayable: true,
		});

		expectKeyHidden(error, [TEST_API_KEY, encoded]);
	});
});

describe('extractFraudLabsProError', () => {
	it('reads a numeric error_code', () => {
		expect(
			extractFraudLabsProError(errorEnvelope(10001, 'INVALID API KEY')),
		).toEqual({
			errorCode: 10001,
			errorMessage: 'INVALID API KEY',
		});
	});

	it('reads a numeric string error_code', () => {
		expect(
			extractFraudLabsProError({
				error: {
					error_code: '10007',
					error_message: 'INSUFFICIENT CREDIT',
				},
			}),
		).toEqual({
			errorCode: 10007,
			errorMessage: 'INSUFFICIENT CREDIT',
		});
	});

	it('returns undefined when the error field is missing', () => {
		expect(extractFraudLabsProError({})).toBeUndefined();
		expect(
			extractFraudLabsProError({ fraudlabspro_id: '20261203-NHAEUK' }),
		).toBeUndefined();
	});

	it('returns undefined for non-object bodies', () => {
		expect(extractFraudLabsProError(null)).toBeUndefined();
		expect(extractFraudLabsProError('INVALID API KEY')).toBeUndefined();
		expect(extractFraudLabsProError(10001)).toBeUndefined();
		expect(extractFraudLabsProError(true)).toBeUndefined();
		expect(extractFraudLabsProError(['error'])).toBeUndefined();
	});
});

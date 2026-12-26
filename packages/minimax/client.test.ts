import { AuthMissingError } from 'corsair/core';
import { ApiError, request } from 'corsair/http';
import {
	MINIMAX_API_BASE,
	MINIMAX_API_BASES,
	MinimaxAPIError,
	makeMinimaxRequest,
} from './client';
import { errorHandlers } from './error-handlers';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = jest.mocked(request);

/** Lets the lookup of a key's platform accept it on the global one, and forgets that call. */
async function onGlobal(...keys: string[]) {
	mockRequest.mockResolvedValue({ object: 'list', data: [] });
	for (const key of keys) await makeMinimaxRequest('/v1/models', key);
	mockRequest.mockReset();
}

function apiError(status: number, message: string, retryAfter?: number) {
	return new ApiError(
		{ method: 'POST', url: '/v1/text/chatcompletion_v2' },
		{
			url: 'https://api.minimax.io/v1/text/chatcompletion_v2',
			ok: false,
			status,
			statusText: message,
			body: {},
		},
		message,
		retryAfter === undefined ? undefined : { retryAfter },
	);
}

beforeEach(async () => {
	await onGlobal('test-key', 'test-key-123');
});

describe('makeMinimaxRequest', () => {
	it('sends Authorization: Bearer <apiKey> and does not set TOKEN in config', async () => {
		mockRequest.mockResolvedValue({ id: 'chat-1' });

		await makeMinimaxRequest('/v1/text/chatcompletion_v2', 'test-key-123', {
			method: 'POST',
			body: { model: 'MiniMax-M2' },
			query: { trace: 'on' },
		});

		expect(mockRequest).toHaveBeenCalledTimes(1);
		expect(mockRequest.mock.calls[0]?.[0]).toMatchObject({
			BASE: MINIMAX_API_BASE,
			HEADERS: {
				Authorization: 'Bearer test-key-123',
				'Content-Type': 'application/json',
			},
		});
		expect(mockRequest.mock.calls[0]?.[0]).not.toHaveProperty('TOKEN');
		expect(mockRequest.mock.calls[0]?.[1]).toEqual(
			expect.objectContaining({
				method: 'POST',
				url: '/v1/text/chatcompletion_v2',
				body: { model: 'MiniMax-M2' },
				query: { trace: 'on' },
			}),
		);
		expect(mockRequest.mock.calls[0]?.[2]).toEqual({
			rateLimitConfig: expect.objectContaining({ maxRetries: 0 }),
		});
		// There is no 5xx handler in this plugin, so a 503 must not be treated
		// as a rate limit: retrying a generation POST could duplicate a
		// billable task.
		const retryConfig = mockRequest.mock.calls[0]?.[2]?.rateLimitConfig;
		expect(retryConfig?.isRateLimitError?.(429, {})).toBe(true);
		expect(retryConfig?.isRateLimitError?.(503, {})).toBe(false);
	});

	it('defaults to GET and omits Authorization when no key is supplied', async () => {
		mockRequest.mockResolvedValue({ object: 'list', data: [] });

		await makeMinimaxRequest('/v1/models');

		expect(mockRequest).toHaveBeenCalledTimes(1);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).not.toHaveProperty(
			'Authorization',
		);
		expect(mockRequest.mock.calls[0]?.[1]).toEqual(
			expect.objectContaining({ method: 'GET', url: '/v1/models' }),
		);
	});

	it('throws AuthMissingError for an explicitly empty key without sending a request', async () => {
		mockRequest.mockResolvedValue({ data: [] });

		await expect(
			makeMinimaxRequest('/v1/models', '', { method: 'GET' }),
		).rejects.toThrow(AuthMissingError);

		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('rethrows a 429 ApiError with retryAfter intact', async () => {
		const rateLimited = apiError(429, 'Too Many Requests', 3000);
		mockRequest.mockRejectedValue(rateLimited);

		await expect(
			makeMinimaxRequest('/v1/text/chatcompletion_v2', 'test-key', {
				method: 'POST',
			}),
		).rejects.toBe(rateLimited);

		expect(errorHandlers.RATE_LIMIT_ERROR.match(rateLimited)).toBe(true);
		await expect(
			errorHandlers.RATE_LIMIT_ERROR.handler(rateLimited),
		).resolves.toEqual({
			maxRetries: 5,
			headersRetryAfterMs: 3000,
		});
	});

	it('turns a non-zero base_resp status_code into a MinimaxAPIError', async () => {
		// MiniMax returns HTTP 200 with a non-zero base_resp.status_code on
		// failure; the client must surface it as a real error.
		mockRequest.mockResolvedValue({
			base_resp: { status_code: 2056, status_msg: 'usage limit exceeded' },
		});

		await expect(
			makeMinimaxRequest('/v1/text/chatcompletion_v2', 'test-key', {
				method: 'POST',
			}),
		).rejects.toMatchObject({
			name: 'MinimaxAPIError',
			message: 'usage limit exceeded',
			code: '2056',
		});

		expect(
			errorHandlers.INSUFFICIENT_CREDITS_ERROR.match(
				new Error('usage limit exceeded'),
			),
		).toBe(true);
	});

	it('returns the body unchanged when base_resp.status_code is zero', async () => {
		const body = {
			base_resp: { status_code: 0, status_msg: 'success' },
			id: 'chat-1',
		};
		mockRequest.mockResolvedValue(body);

		await expect(
			makeMinimaxRequest('/v1/text/chatcompletion_v2', 'test-key', {
				method: 'POST',
			}),
		).resolves.toBe(body);
	});

	it('wraps a non-Error rejection in a MinimaxAPIError', async () => {
		mockRequest.mockRejectedValue('boom');

		await expect(
			makeMinimaxRequest('/v1/models', 'test-key'),
		).rejects.toBeInstanceOf(MinimaxAPIError);
	});
});

describe('platform of a key', () => {
	const refused = () => apiError(401, 'invalid api key (2049)');
	const models = { object: 'list', data: [] };
	const calls = () =>
		mockRequest.mock.calls.map(([config, options]) => [
			config.BASE,
			options.url,
		]);
	const { global, china } = MINIMAX_API_BASES;

	/** Answers each platform by its host. */
	// unknown: the tests also reply with bodies MiniMax never sends, to show they are not taken as a yes.
	function answer(replies: Record<string, () => unknown>) {
		const reply = async (base: string) => replies[base]?.();
		mockRequest.mockImplementation(
			// The transport returns its own cancelable promise, which corsair/http does
			// not export. Safe: the client only awaits it and never cancels.
			(config) => reply(config.BASE) as ReturnType<typeof request>,
		);
	}
	const fail = (error: Error) => () => {
		throw error;
	};

	const generate = (key: string) =>
		makeMinimaxRequest('/v1/image_generation', key, {
			method: 'POST',
			body: { prompt: 'a private prompt' },
		});

	it('uses the global platform for a key it accepts, and never asks China', async () => {
		answer({ [global]: () => models, [china]: fail(refused()) });
		await generate('global-key');
		await generate('global-key');
		expect(calls()).toEqual([
			[global, '/v1/models'],
			[global, '/v1/image_generation'],
			[global, '/v1/image_generation'],
		]);
	});

	it('finds a mainland China key once and sends the prompt only there', async () => {
		answer({ [global]: fail(refused()), [china]: () => models });
		await generate('china-key');
		await generate('china-key');
		expect(calls()).toEqual([
			[global, '/v1/models'],
			[china, '/v1/models'],
			[china, '/v1/image_generation'],
			[china, '/v1/image_generation'],
		]);
	});

	it.each([1004, 2049])(
		'reads status_code %i in an HTTP 200 envelope as a refusal',
		async (status_code) => {
			answer({
				[global]: () => ({ base_resp: { status_code, status_msg: 'no' } }),
				[china]: () => models,
			});
			await generate(`envelope-key-${status_code}`);
			expect(calls().at(-1)).toEqual([china, '/v1/image_generation']);
		},
	);

	it('reports a key that both refuse, sends no prompt, and looks again next time', async () => {
		const error = refused();
		answer({ [global]: fail(error), [china]: fail(refused()) });
		await expect(generate('bad-key')).rejects.toBe(error);
		await expect(generate('bad-key')).rejects.toBe(error);
		expect(calls()).toEqual([
			[global, '/v1/models'],
			[china, '/v1/models'],
			[global, '/v1/models'],
			[china, '/v1/models'],
		]);
	});

	it('does not call a key refused when China could not be reached', async () => {
		const outage = apiError(503, 'unavailable');
		answer({ [global]: fail(refused()), [china]: fail(outage) });
		await expect(generate('unreachable-key')).rejects.toBe(outage);
	});

	it.each([429, 503])(
		'never sends a key to China when the global lookup answers %i, and asks again next time',
		async (status) => {
			const key = `outage-key-${status}`;
			const outage = apiError(status, 'unavailable');
			answer({ [global]: fail(outage), [china]: () => models });
			await expect(generate(key)).rejects.toBe(outage);
			expect(calls()).toEqual([
				[global, '/v1/models'],
				[global, '/v1/image_generation'],
			]);
			answer({ [global]: fail(refused()), [china]: () => models });
			await generate(key);
			expect(calls().at(-1)).toEqual([china, '/v1/image_generation']);
		},
	);

	it.each([undefined, {}, '<html></html>'])(
		'does not take %j from China as a yes',
		async (body) => {
			answer({ [global]: fail(refused()), [china]: () => body });
			await expect(generate(`malformed-key-${body}`)).rejects.toThrow();
			expect(calls()).toEqual([
				[global, '/v1/models'],
				[china, '/v1/models'],
			]);
		},
	);

	it('shares one lookup between calls made together', async () => {
		answer({ [global]: fail(refused()), [china]: () => models });
		await Promise.all([generate('shared-key'), generate('shared-key')]);
		expect(calls().filter(([, url]) => url === '/v1/models')).toHaveLength(2);
	});

	it('looks again after a call says the key is no longer valid', async () => {
		answer({ [global]: () => models });
		await generate('revoked-key');
		answer({ [global]: fail(refused()), [china]: () => models });
		await expect(generate('revoked-key')).rejects.toMatchObject({
			status: 401,
		});
		await generate('revoked-key');
		expect(calls().at(-1)).toEqual([china, '/v1/image_generation']);
	});
});

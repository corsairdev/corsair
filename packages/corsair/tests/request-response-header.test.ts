import { ApiError } from '../async-core/ApiError';
import type { OpenAPIConfig } from '../async-core/OpenAPI';
import { request } from '../async-core/request';

// A plugin can ask for a response header (RocketReach's RR-Request-ID,
// SendGrid's X-Message-Id) to be returned instead of the body. That swap is
// for a successful call only: a failed one must keep the provider's error body.

const config: OpenAPIConfig = {
	BASE: 'https://api.example.com',
	VERSION: '1',
	WITH_CREDENTIALS: false,
	CREDENTIALS: 'same-origin',
};

function reply(status: number, body: object) {
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		new Response(JSON.stringify(body), {
			status,
			headers: {
				'content-type': 'application/json',
				'RR-Request-ID': 'req-123',
			},
		}),
	);
}

afterEach(() => {
	jest.restoreAllMocks();
});

describe('request with responseHeader', () => {
	it('returns the header on success', async () => {
		reply(200, { ignored: true });

		await expect(
			request(config, {
				method: 'POST',
				url: '/bulkLookup',
				responseHeader: 'RR-Request-ID',
			}),
		).resolves.toBe('req-123');
	});

	it.each([
		[400, 'Bad Request: Daily lookup limit reached'],
		[422, 'Daily lookup limit reached'],
	])('keeps the error body on a %s', async (status, message) => {
		const body = { message: 'Daily lookup limit reached', code: 'limit' };
		reply(status, body);

		const call = request(config, {
			method: 'POST',
			url: '/bulkLookup',
			responseHeader: 'RR-Request-ID',
		});

		await expect(call).rejects.toBeInstanceOf(ApiError);
		await expect(call).rejects.toMatchObject({ body, message });
	});
});

it('expands repeated path parameters while preserving literal and unknown segments', async () => {
	reply(200, {});
	await request(
		{ ...config, ENCODE_PATH: encodeURIComponent },
		{
			method: 'GET',
			url: '/{api-version}/{id}/{id}/{unknown}/{unfinished',
			path: { id: 'a/b' },
		},
	);
	expect(jest.mocked(globalThis.fetch).mock.calls.at(-1)?.[0]).toBe(
		'https://api.example.com/1/a%2Fb/a%2Fb/{unknown}/{unfinished',
	);
	jest.restoreAllMocks();
});

it.each([
	['45', 45000],
	['Wed, 09 Dec 2026 00:00:45 GMT', 45000],
	['Tuesday, 08-Dec-26 00:00:00 GMT', 0],
	['Wed Dec  9 00:00:45 2026', 45000],
	['invalid', undefined],
])(
	'reports Retry-After %s on an opted-in 503 without replaying',
	async (header, expected) => {
		jest.spyOn(Date, 'now').mockReturnValue(Date.UTC(2026, 11, 9));
		const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('{}', {
				status: 503,
				headers: {
					'content-type': 'application/json',
					'retry-after': String(header),
					'x-ratelimit-reset': String(Date.UTC(2026, 11, 10) / 1000),
				},
			}),
		);
		await expect(
			request(config, {
				method: 'POST',
				url: '/example',
				includeServerRetryAfter: true,
			}),
		).rejects.toMatchObject({ status: 503, retryAfter: expected });
		expect(fetchMock).toHaveBeenCalledTimes(1);
	},
);

it('preserves bytes when a binary request also requires JSON', async () => {
	reply(200, { ok: true });
	await expect(
		request(config, {
			method: 'GET',
			url: '/file',
			responseType: 'binary',
			requireJsonResponse: true,
		}),
	).resolves.toEqual({
		bytes: new TextEncoder().encode('{"ok":true}'),
		contentType: 'application/json',
	});
});

it('distinguishes a successful 204 deletion from an invalid JSON body', async () => {
	const options = {
		method: 'DELETE',
		url: '/resource',
		requireJsonResponse: true,
	} as const;
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }))
		.mockResolvedValueOnce(
			new Response('{', {
				status: 200,
				headers: { 'content-type': 'application/json' },
			}),
		)
		.mockResolvedValueOnce(
			new Response('{"ok":true}', {
				status: 200,
				headers: { 'content-type': 'application/json' },
			}),
		);
	try {
		await expect(request(config, options)).resolves.toBeUndefined();
		await expect(request(config, options)).rejects.toThrow(
			'Expected a valid JSON response',
		);
		await expect(request(config, options)).resolves.toEqual({ ok: true });
	} finally {
		jest.restoreAllMocks();
	}
});

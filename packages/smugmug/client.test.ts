import { ApiError } from 'corsair/http';
import {
	createOAuthAuthorization,
	makeSmugMugRequest,
	makeSmugMugUpload,
	oauthEncode,
	parseSmugMugCredentials,
} from './client';

const credentials = {
	consumerKey: 'key-123',
	consumerSecret: 'consumer & secret',
	accessToken: 'token-456',
	accessTokenSecret: 'token / secret',
};
const key = JSON.stringify(credentials);

afterEach(() => jest.restoreAllMocks());

// `unknown` values because each case sends another reply body.
const answers = (status: number, body: Record<string, unknown>) => {
	const calls: { url: string; authorization: string | null }[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (resource, init) => {
		calls.push({
			url: String(resource),
			authorization: new Headers(init?.headers).get('authorization'),
		});
		return new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json' },
		});
	});
	return calls;
};

const keyOnly = JSON.stringify({ consumerKey: 'key-123' });

describe('an API key alone', () => {
	it('reads public resources unsigned, with the key in the query', async () => {
		const calls = answers(200, { Code: 200 });
		await makeSmugMugRequest(keyOnly, {
			method: 'GET',
			path: '/api/v2/user/cmac!albums',
			query: { count: 2 },
		});
		expect(calls).toHaveLength(1);
		const url = new URL(calls[0]!.url);
		expect(url.searchParams.get('APIKey')).toBe('key-123');
		expect(url.searchParams.get('count')).toBe('2');
		expect(calls[0]!.authorization).toBeNull();
	});

	it('asks for the access token before a change, an upload or a read about the person, and sends nothing', async () => {
		const calls = answers(200, { Code: 200 });
		const missing = { authType: 'access_token', pluginId: 'smugmug' };
		await expect(
			makeSmugMugRequest(keyOnly, { method: 'PATCH', path: '/api/v2/album/a' }),
		).rejects.toMatchObject(missing);
		await expect(
			makeSmugMugRequest(keyOnly, {
				method: 'GET',
				path: '/api/v2!authuser',
				account: true,
			}),
		).rejects.toMatchObject(missing);
		await expect(
			makeSmugMugUpload(keyOnly, {
				fileBase64: 'aGk=',
				contentType: 'image/jpeg',
				fileName: 'a.jpg',
				albumUri: '/api/v2/album/a',
			}),
		).rejects.toMatchObject(missing);
		expect(calls).toHaveLength(0);
	});

	it('never puts the key in the query of a signed request', async () => {
		const calls = answers(200, { Code: 200 });
		await makeSmugMugRequest(key, { method: 'GET', path: '/api/v2/user/cmac' });
		expect(calls[0]!.url).not.toContain('APIKey');
		expect(calls[0]!.authorization).toMatch(/^OAuth /);
	});
});

describe('which value SmugMug refused', () => {
	it.each([
		[
			'oauth_problem=token_rejected',
			'the access token is wrong or was revoked',
		],
		[
			'oauth_problem=signature_invalid&debug_sbs=GET',
			'the API secret or the access token secret is wrong',
		],
		['Invalid API key', 'the API key is wrong'],
	])('%s', async (Message, said) => {
		answers(401, { Code: 401, Message });
		await expect(
			makeSmugMugRequest(key, { method: 'GET', path: '/api/v2/status' }),
		).rejects.toMatchObject({
			status: 401,
			message: `SmugMug request failed with HTTP 401: ${said}`,
			body: { message: `SmugMug request failed with HTTP 401: ${said}` },
		});
	});

	it('says what a 404 means, and that a key alone cannot see private galleries', async () => {
		const found = (credentials: string) =>
			makeSmugMugRequest(credentials, {
				method: 'GET',
				path: '/api/v2/node/gone',
			});
		answers(404, { Code: 404, Message: 'Not Found' });
		await expect(found(key)).rejects.toMatchObject({
			status: 404,
			message: 'SmugMug found nothing there. Check the id, name or address.',
		});
		await expect(found(keyOnly)).rejects.toMatchObject({
			status: 404,
			message: expect.stringContaining('For private ones, add the API secret'),
		});
	});

	it("repeats nothing else of SmugMug's reply", async () => {
		answers(400, { Code: 400, Message: 'Album "Q3 layoffs" is private' });
		await expect(
			makeSmugMugRequest(key, { method: 'GET', path: '/api/v2/status' }),
		).rejects.toMatchObject({
			message: 'SmugMug request failed with HTTP 400',
		});
	});
});

describe('OAuth 1.0a request signing', () => {
	it('signs URL parameters and supplies a fresh authorization for a rate-limit retry', async () => {
		const base = 'https://api.smugmug.com/api/v2/user';
		expect(
			createOAuthAuthorization(
				'GET',
				base + '?tag=a&tag=b',
				{},
				credentials,
				1000,
				'fixed',
			),
		).toBe(
			createOAuthAuthorization(
				'GET',
				base,
				{ tag: ['a', 'b'] },
				credentials,
				1000,
				'fixed',
			),
		);
		const headers: string[] = [];
		jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (_resource, init) => {
				headers.push(new Headers(init?.headers).get('authorization') ?? '');
				return headers.length === 1
					? new Response('{}', {
							status: 429,
							headers: {
								'retry-after': '0',
								'content-type': 'application/json',
							},
						})
					: new Response('{}', {
							headers: { 'content-type': 'application/json' },
						});
			});
		await makeSmugMugRequest(key, { method: 'GET', path: '/api/v2/user' });
		expect(headers).toHaveLength(2);
		expect(headers[0]).toContain('oauth_nonce');
		expect(headers[0]).not.toBe(headers[1]);
	});

	it('uses RFC 3986 encoding and HMAC-SHA1 with the access-token secret', () => {
		expect(oauthEncode("!*'() ")).toBe('%21%2A%27%28%29%20');
		const authorization = createOAuthAuthorization(
			'GET',
			'https://api.smugmug.com/api/v2/node/node-1',
			{ count: 10 },
			credentials,
			1_700_000_000_000,
			'fixed-nonce',
		);
		const fields = Object.fromEntries(
			authorization
				.slice('OAuth '.length)
				.split(', ')
				.map((part) => {
					const [name, value] = part.split('=');
					return [
						decodeURIComponent(name ?? ''),
						decodeURIComponent((value ?? '').replace(/^"|"$/g, '')),
					];
				}),
		);
		expect(fields.oauth_signature).toBe('lS0rp5r51VdAPA90BNCkLHGp8xc=');
		expect(fields.oauth_signature_method).toBe('HMAC-SHA1');
		expect(fields.oauth_token).toBe(credentials.accessToken);
		expect(authorization).not.toContain(credentials.consumerSecret);
		expect(authorization).not.toContain(credentials.accessTokenSecret);
	});

	it('sends an authenticated v2 JSON request to api.smugmug.com', async () => {
		let requestedUrl = '';
		let sentHeaders = new Headers();
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
			requestedUrl = String(input);
			sentHeaders = new Headers(init?.headers);
			return new Response(
				JSON.stringify({ Response: {}, Code: 200, Message: 'Ok' }),
				{
					status: 200,
					headers: { 'content-type': 'application/json' },
				},
			);
		});

		await makeSmugMugRequest(key, {
			method: 'GET',
			path: '/api/v2/node/node-1',
			query: { count: 10 },
		});

		expect(requestedUrl).toBe(
			'https://api.smugmug.com/api/v2/node/node-1?count=10',
		);
		expect(sentHeaders.get('authorization')).toContain(
			'oauth_signature_method="HMAC-SHA1"',
		);
		expect(sentHeaders.get('authorization')).toContain(
			'oauth_consumer_key="key-123"',
		);
		expect(sentHeaders.get('authorization')).not.toContain(
			credentials.consumerSecret,
		);
		expect(sentHeaders.get('accept')).toBe('application/json');
	});

	it('uploads raw bytes to upload.smugmug.com with provider headers and JSON result', async () => {
		let requestedUrl = '';
		let sentHeaders = new Headers();
		let sentBody: Blob | string | null | undefined;
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
			requestedUrl = String(input);
			sentHeaders = new Headers(init?.headers);
			sentBody =
				init?.body instanceof Blob ||
				typeof init?.body === 'string' ||
				init?.body === null
					? init.body
					: undefined;
			return new Response(JSON.stringify({ stat: 'ok' }), {
				status: 200,
				headers: { 'content-type': 'application/json' },
			});
		});
		const result = await makeSmugMugUpload(key, {
			fileBase64: 'aGVsbG8=',
			contentType: 'image/jpeg',
			fileName: 'photo.jpg',
			albumUri: '/api/v2/album/album-1',
		});
		expect(requestedUrl).toBe('https://upload.smugmug.com/');
		expect(sentHeaders.get('x-smug-albumuri')).toBe('/api/v2/album/album-1');
		expect(sentHeaders.get('x-smug-responsetype')).toBe('JSON');
		expect(sentHeaders.get('x-smug-version')).toBe('v2');
		expect(sentHeaders.get('content-md5')).toBe('XUFAKrxLKna5cZ2REBfFkg==');
		expect(sentHeaders.get('authorization')).toContain('HMAC-SHA1');
		expect(sentBody).toBeInstanceOf(Blob);
		expect(await (sentBody as Blob).text()).toBe('hello');
		expect(result).toEqual({ stat: 'ok' });
	});

	it('rejects missing and malformed OAuth 1.0a credentials without a request', async () => {
		expect(() => parseSmugMugCredentials('')).toThrow(
			'auth-missing:smugmug:api_key',
		);
		expect(() => parseSmugMugCredentials('not-json')).toThrow(
			/Enter the SmugMug API key/,
		);
		await expect(
			makeSmugMugRequest('bad', { method: 'GET', path: '/api/v2/user/ada' }),
		).rejects.toThrow();
	});

	it('does not propagate provider-echoed request values or body data', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(JSON.stringify({ message: 'private caption echoed' }), {
				status: 400,
				headers: { 'content-type': 'application/json' },
			}),
		);
		const caught = await makeSmugMugRequest(key, {
			method: 'PATCH',
			path: '/api/v2/image/image-1',
			body: { Caption: 'private caption' },
		}).catch(
			// `unknown` because a rejected promise may carry any value.
			(error: unknown) => error,
		);
		expect(caught).toBeInstanceOf(ApiError);
		if (!(caught instanceof ApiError)) throw new Error('Expected ApiError');
		expect(caught.message).toBe('SmugMug request failed with HTTP 400');
		expect(caught.request.body).toBeUndefined();
		expect(caught.request.url).toBe('/');
		expect(caught.url).toBe('/');
		expect(JSON.stringify(caught.body)).not.toContain('private caption');
	});
});

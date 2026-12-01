import { createHmac } from 'node:crypto';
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

describe('OAuth 1.0a request signing', () => {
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
		const params = {
			count: '10',
			oauth_consumer_key: credentials.consumerKey,
			oauth_nonce: 'fixed-nonce',
			oauth_signature_method: 'HMAC-SHA1',
			oauth_timestamp: '1700000000',
			oauth_token: credentials.accessToken,
			oauth_version: '1.0',
		};
		const normalized = Object.entries(params)
			.map(([name, value]) => [oauthEncode(name), oauthEncode(value)] as const)
			.sort(([keyA, valueA], [keyB, valueB]) =>
				keyA === keyB
					? valueA < valueB
						? -1
						: valueA > valueB
							? 1
							: 0
					: keyA < keyB
						? -1
						: 1,
			)
			.map(([name, value]) => `${name}=${value}`)
			.join('&');
		const base = [
			'GET',
			oauthEncode('https://api.smugmug.com/api/v2/node/node-1'),
			oauthEncode(normalized),
		].join('&');
		const expected = createHmac(
			'sha1',
			`${oauthEncode(credentials.consumerSecret)}&${oauthEncode(credentials.accessTokenSecret)}`,
		)
			.update(base)
			.digest('base64');
		expect(fields.oauth_signature).toBe(expected);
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
		await makeSmugMugUpload(key, {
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
	});

	it('rejects missing and malformed OAuth 1.0a credentials without a request', async () => {
		expect(() => parseSmugMugCredentials('')).toThrow(
			'auth-missing:smugmug:api_key',
		);
		expect(() => parseSmugMugCredentials('not-json')).toThrow(/OAuth 1\.0a/);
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
		expect(JSON.stringify(caught.body)).not.toContain('private caption');
	});
});

import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { pingoneEndpointMeta } from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import type { PingOneContext, PingOneKeyBuilderContext } from './index';
import { clearPingOneTokens, createPingOneOperation, pingone } from './index';

// Hand-written wire cases with literal URLs, bodies and answers from the
// PingOne Platform API reference (https://developer.pingidentity.com/pingone-api/)
// and the 12-09 live trial environment (ids replaced with the reference's own).

const CLIENT_ID = '7b0c9e2a-41d3-4f6e-8a5b-2c9d0e1f3a4b';
const CLIENT_SECRET =
	'xS2fK8vQ1nW5rT0yU3iO7pA4sD6gH9jL.cZ2xV5bN8mQ1wE4rT7yU0iO3pA6sD9f';
const KEY = `${CLIENT_ID}:${CLIENT_SECRET}`;
const ENV = 'abfba8f6-49eb-49f5-a5d9-80ad5c98f9f6';
const OTHER_ENV = '38b56b78-eb38-4f7a-afcc-0a1c0f5acd32';
const USER_ID = '2f9c3699-217e-4acb-9e80-9649311b3eb5';
const ACCESS_TOKEN = 'eyJhbGciOiJSUzI1NiJ9.fixture-access-token.c2lnbmF0dXJl';
const API = 'https://api.pingone.com/v1';
const TOKEN_URL = `https://auth.pingone.com/${ENV}/as/token`;

const ctx = (
	options: PingOneContext['options'] = { environmentId: ENV },
	extra = {},
) =>
	({
		key: KEY,
		options,
		$getAccountId: async () => 'test-account',
		...extra,
	}) as PingOneContext;

/** PingOne's token answer (live 2026-12-09: one-hour tokens). */
const tokenAnswer = (accessToken = ACCESS_TOKEN, expiresIn = 3600) =>
	Response.json({
		access_token: accessToken,
		token_type: 'Bearer',
		expires_in: expiresIn,
	});

const isToken = (input: unknown) => String(input).endsWith('/as/token');

/** Answers every token endpoint with `token()` and every API call with the next of `answers`. */
function mockPingOne(
	answers: Array<() => Response>,
	token: () => Response = () => tokenAnswer(),
) {
	const queue = [...answers];
	return jest.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
		if (isToken(input)) return token();
		const next = queue.shift();
		if (!next) throw new Error(`unexpected call ${String(input)}`);
		return next();
	});
}

const apiCalls = (fetch: jest.SpyInstance) =>
	fetch.mock.calls.filter(([url]) => !isToken(url));
const tokenCalls = (fetch: jest.SpyInstance) =>
	fetch.mock.calls.filter(([url]) => isToken(url));
const headersOf = (call: unknown[] | undefined) =>
	new Headers((call?.[1] as RequestInit | undefined)?.headers);

beforeEach(() => clearPingOneTokens());
afterEach(() => {
	jest.restoreAllMocks();
	jest.useRealTimers();
});

const USER = {
	_links: { self: { href: `${API}/environments/${ENV}/users/${USER_ID}` } },
	id: USER_ID,
	environment: { id: ENV },
	population: { id: '706ff5fd-c2bc-4c2d-9037-bfa39112a651' },
	createdAt: '2020-03-11T18:50:09.074Z',
	enabled: true,
	lifecycle: { status: 'ACCOUNT_OK' },
	mfaEnabled: false,
	updatedAt: '2020-03-11T18:50:09.074Z',
	username: 'wingar_helena',
	verifyStatus: 'NOT_INITIATED',
};

it('pages a filtered user list with limit and the cursor from _links.next', async () => {
	const page = {
		_links: {
			self: { href: `${API}/environments/${ENV}/users?limit=2` },
			next: {
				href: `${API}/environments/${ENV}/users?cursor=xygdhs&limit=2`,
			},
		},
		_embedded: { users: [USER] },
		count: 3,
		size: 2,
	};
	const fetch = mockPingOne([() => Response.json(page)]);
	await expect(
		createPingOneOperation('users.list')(ctx(), {
			environmentID: ENV,
			filter: 'username eq "wingar_helena"',
			limit: 2,
			cursor: 'xygdhs',
		}),
	).resolves.toEqual(page);
	const sent = new URL(String(apiCalls(fetch)[0]?.[0]));
	expect(`${sent.origin}${sent.pathname}`).toBe(
		`${API}/environments/${ENV}/users`,
	);
	expect(Object.fromEntries(sent.searchParams)).toEqual({
		filter: 'username eq "wingar_helena"',
		limit: '2',
		cursor: 'xygdhs',
	});
});

it("keeps PingOne's validation details and leaves every form of the credential out", async () => {
	mockPingOne([
		() =>
			Response.json(
				{
					id: '6c796712-0f16-4062-815a-e0a92f4a2143',
					code: 'INVALID_DATA',
					message:
						'The request could not be completed. One or more validation errors were in the request.',
					details: [
						{
							code: 'REQUIRED_VALUE',
							target: 'username',
							message: 'Username is required and cannot be empty.',
						},
						// Synthetic echoes: a provider that repeats the credential back.
						{
							code: 'INVALID_VALUE',
							target: 'clientSecret',
							message: `Secret ${CLIENT_SECRET} does not belong to ${CLIENT_ID}.`,
						},
					],
					key: KEY,
					authorization: `Bearer ${ACCESS_TOKEN}`,
				},
				{ status: 400 },
			),
	]);
	// The input passes the plugin's own checks; PingOne's answer (mocked above) carries the details.
	const outcome = await createPingOneOperation('users.create')(ctx(), {
		environmentID: ENV,
		username: 'corsair-plugin-test',
		population: { id: '706ff5fd-c2bc-4c2d-9037-bfa39112a651' },
	} as never).catch((error: unknown) => error);
	expect(outcome).toBeInstanceOf(ApiError);
	expect(outcome).toMatchObject({ status: 400 });
	const message = (outcome as Error).message;
	expect(message).toContain(
		'One or more validation errors were in the request.',
	);
	expect(message).toContain(
		'username: Username is required and cannot be empty.',
	);
	const body = JSON.stringify((outcome as ApiError).body);
	expect(body).toContain('Username is required and cannot be empty.');
	for (const secret of [KEY, CLIENT_ID, CLIENT_SECRET, ACCESS_TOKEN]) {
		expect(message).not.toContain(secret);
		expect(body).not.toContain(secret);
	}
});

it("maps PingOne's 404 to the not-found handler", async () => {
	mockPingOne([
		() =>
			Response.json(
				{
					id: '9d4c1a52-7f3e-4b1d-a2c6-5e8f0b7d3c41',
					code: 'NOT_FOUND',
					message:
						'The request could not be completed. The requested resource was not found.',
				},
				{ status: 404 },
			),
	]);
	const outcome = await createPingOneOperation('groups.get')(ctx(), {
		environmentID: ENV,
		groupID: '6d0bbd1a-9b3f-4d4e-8a52-0c7f3e1b2a9d',
	}).catch((error: unknown) => error);
	expect(outcome).toMatchObject({ status: 404 });
	expect(errorHandlers.NOT_FOUND_ERROR.match(outcome as Error)).toBe(true);
});

it('creates a group with the documented JSON body', async () => {
	const group = {
		id: '6d0bbd1a-9b3f-4d4e-8a52-0c7f3e1b2a9d',
		environment: { id: ENV },
		name: 'Managers',
		description: 'This is a test group',
		userFilter: 'title eq "Manager"',
		createdAt: '2026-12-09T05:10:11.204Z',
		updatedAt: '2026-12-09T05:10:11.204Z',
	};
	const fetch = mockPingOne([() => Response.json(group, { status: 201 })]);
	await expect(
		createPingOneOperation('groups.create')(ctx(), {
			environmentID: ENV,
			name: 'Managers',
			description: 'This is a test group',
			userFilter: 'title eq "Manager"',
		}),
	).resolves.toEqual(group);
	const call = apiCalls(fetch)[0];
	expect(call?.[0]).toBe(`${API}/environments/${ENV}/groups`);
	expect((call?.[1] as RequestInit).method).toBe('POST');
	expect(JSON.parse(String((call?.[1] as RequestInit).body))).toEqual({
		name: 'Managers',
		description: 'This is a test group',
		userFilter: 'title eq "Manager"',
	});
	expect(headersOf(call).get('content-type')).toBe('application/json');
});

it('deletes a group; PingOne answers 204 with no body', async () => {
	const fetch = mockPingOne([() => new Response(null, { status: 204 })]);
	await createPingOneOperation('groups.delete')(ctx(), {
		environmentID: ENV,
		groupID: '6d0bbd1a-9b3f-4d4e-8a52-0c7f3e1b2a9d',
	});
	const call = apiCalls(fetch)[0];
	expect(call?.[0]).toBe(
		`${API}/environments/${ENV}/groups/6d0bbd1a-9b3f-4d4e-8a52-0c7f3e1b2a9d`,
	);
	expect((call?.[1] as RequestInit).method).toBe('DELETE');
});

it("locks a user's account with the account.lock media type on the user's own route", async () => {
	const fetch = mockPingOne([() => Response.json(USER)]);
	await createPingOneOperation('users.lockAccount')(ctx(), {
		environmentID: ENV,
		userID: USER_ID,
		unlockAt: '2023-06-07T23:59:59Z',
	});
	const call = apiCalls(fetch)[0];
	expect(call?.[0]).toBe(`${API}/environments/${ENV}/users/${USER_ID}`);
	expect((call?.[1] as RequestInit).method).toBe('POST');
	expect(headersOf(call).get('content-type')).toBe(
		'application/vnd.pingidentity.account.lock+json',
	);
	expect(JSON.parse(String((call?.[1] as RequestInit).body))).toEqual({
		unlockAt: '2023-06-07T23:59:59Z',
	});
	expect(pingoneEndpointMeta['users.lockAccount'].riskLevel).toBe(
		'destructive',
	);
});

it('exports a key as PEM by asking for application/x-x509-ca-cert', async () => {
	const pem =
		'-----BEGIN CERTIFICATE-----\nMIIDXTCCAkWgAwIBAgIJAKoK\n-----END CERTIFICATE-----\n';
	const fetch = mockPingOne([
		() =>
			new Response(pem, {
				headers: { 'content-type': 'application/x-x509-ca-cert' },
			}),
	]);
	await createPingOneOperation('keys.exportPem')(ctx(), {
		environmentID: ENV,
		keyID: 'a8ad5a35-5fe5-4c2e-b8e1-0b1c4e0f9b52',
	});
	const call = apiCalls(fetch)[0];
	expect(call?.[0]).toBe(
		`${API}/environments/${ENV}/keys/a8ad5a35-5fe5-4c2e-b8e1-0b1c4e0f9b52`,
	);
	expect(headersOf(call).get('accept')).toBe('application/x-x509-ca-cert');
});

it.each([
	[
		'certificates.exportPkcs7',
		'application/x-pkcs7-certificates',
		`/certificates/${'c1d2e3f4-a5b6-4c7d-8e9f-0a1b2c3d4e5f'}`,
	],
	[
		'certificates.exportPem',
		'application/x-x509-ca-cert',
		`/certificates/${'c1d2e3f4-a5b6-4c7d-8e9f-0a1b2c3d4e5f'}`,
	],
	['certificates.exportAllPkcs12', 'application/x-pkcs12', '/certificates'],
	['certificates.exportAllPem', 'application/x-pem-file', '/certificates'],
] as const)(
	'%s asks for %s on the certificate route and returns the file',
	async (id, type, path) => {
		const fetch = mockPingOne([
			() =>
				new Response(new Uint8Array([0x30, 0x82, 0x01, 0x0a]), {
					headers: { 'content-type': type },
				}),
		]);
		const result = (await createPingOneOperation(id)(ctx(), {
			environmentID: ENV,
			...(path === '/certificates'
				? {}
				: { certID: 'c1d2e3f4-a5b6-4c7d-8e9f-0a1b2c3d4e5f' }),
		})) as { contentType?: string };
		const call = apiCalls(fetch)[0];
		expect(call?.[0]).toBe(`${API}/environments/${ENV}${path}`);
		expect(headersOf(call).get('accept')).toBe(type);
		expect(result.contentType).toBe(type);
	},
);

it('exports a key as a JWKS by asking for application/jwk-set+json', async () => {
	const fetch = mockPingOne([
		() =>
			new Response(JSON.stringify({ keys: [] }), {
				headers: { 'content-type': 'application/jwk-set+json' },
			}),
	]);
	await createPingOneOperation('keys.exportJwks')(ctx(), {
		environmentID: ENV,
		keyID: 'a8ad5a35-5fe5-4c2e-b8e1-0b1c4e0f9b52',
	});
	expect(headersOf(apiCalls(fetch)[0]).get('accept')).toBe(
		'application/jwk-set+json',
	);
});

it('uploads an image as itself: its own type, its name in Content-Disposition', async () => {
	const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
	const fetch = mockPingOne([
		() =>
			Response.json(
				{
					id: '0e4c3f0a-2b6d-4e8f-9a1c-3d5e7f9b1c2d',
					environment: { id: ENV },
				},
				{ status: 201 },
			),
	]);
	await createPingOneOperation('images.create')(ctx(), {
		environmentID: ENV,
		file: { base64: png.toString('base64'), filename: 'logo.png' },
	});
	const call = apiCalls(fetch)[0];
	expect(call?.[0]).toBe(`${API}/environments/${ENV}/images`);
	expect(headersOf(call).get('content-type')).toBe('image/png');
	expect(headersOf(call).get('content-disposition')).toBe(
		'attachment; filename="logo.png"',
	);
});

it('refuses an upload that is not an image before any request', async () => {
	const fetch = mockPingOne([]);
	await expect(
		createPingOneOperation('images.create')(ctx(), {
			environmentID: ENV,
			file: {
				base64: Buffer.from('plain text').toString('base64'),
				filename: 'notes.txt',
			},
		}),
	).rejects.toThrow(/must be image files/);
	expect(apiCalls(fetch)).toHaveLength(0);
});

it('names an upload whose file name is not ASCII by its extension: header values are ASCII', async () => {
	const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
	const fetch = mockPingOne([
		() =>
			Response.json(
				{ id: '0e4c3f0a-2b6d-4e8f-9a1c-3d5e7f9b1c2d' },
				{ status: 201 },
			),
	]);
	await createPingOneOperation('images.create')(ctx(), {
		environmentID: ENV,
		file: { base64: png.toString('base64'), filename: 'ロゴ.png' },
	});
	expect(headersOf(apiCalls(fetch)[0]).get('content-disposition')).toBe(
		'attachment; filename="image.png"',
	);
});

it('refuses an answer with no body on a route that documents JSON', async () => {
	mockPingOne([() => new Response(null, { status: 200 })]);
	await expect(
		createPingOneOperation('activities.get')(ctx(), {
			environmentID: ENV,
			activityID: '9d4c1a52-7f3e-4b1d-a2c6-5e8f0b7d3c41',
		}),
	).rejects.toThrow(/answered with no body/);
});

it('refuses a required field given as undefined before any request', async () => {
	const fetch = mockPingOne([]);
	await expect(
		createPingOneOperation('presentationSessions.create')(ctx(), {
			environmentID: ENV,
			requestedCredentials: undefined,
		} as never),
	).rejects.toThrow(/requestedCredentials/);
	expect(apiCalls(fetch)).toHaveLength(0);
});

it('returns the decision PingOne evaluated, so DENY and PERMIT stay apart', async () => {
	const fetch = mockPingOne([
		() =>
			Response.json({
				id: '07ffb9f8-151e-4509-8205-31c46e2a4784',
				decision: 'DENY',
			}),
		() =>
			Response.json({
				id: '07ffb9f8-151e-4509-8205-31c46e2a4785',
				decision: 'PERMIT',
			}),
	]);
	const evaluate = createPingOneOperation('decisionEndpoints.evaluate');
	const args = {
		environmentID: ENV,
		decisionEndpointID: '2027cfbe-4fcc-46f8-9c2f-d1f34983a43f',
		// The policy's own attribute names, each a string.
		parameters: { 'authPolicy.policyId': 'corsair-plugin-test' },
	};
	await expect(evaluate(ctx(), args)).resolves.toMatchObject({
		decision: 'DENY',
	});
	await expect(evaluate(ctx(), args)).resolves.toMatchObject({
		decision: 'PERMIT',
	});
	expect(JSON.parse(String(apiCalls(fetch)[0]?.[1]?.body))).toEqual({
		parameters: { 'authPolicy.policyId': 'corsair-plugin-test' },
	});
});

it('retries a 5xx by the operation that failed: flows.validate reads, flows.clone on the same route writes', async () => {
	const route = '/environments/{environmentID}/flows/{flowID}';
	const error = new ApiError(
		{ method: 'POST', url: route },
		{
			url: `${API}${route}`,
			ok: false,
			status: 503,
			statusText: 'x',
			body: {},
		},
		'PingOne 503',
	);
	await expect(
		errorHandlers.SERVER_ERROR.handler(error, { operation: 'flows.validate' }),
	).resolves.toEqual({ maxRetries: 2, retryStrategy: 'exponential_backoff' });
	await expect(
		errorHandlers.SERVER_ERROR.handler(error, { operation: 'flows.clone' }),
	).resolves.toEqual({ maxRetries: 0 });
	// Without an operation id, a route that also writes is not retried.
	await expect(errorHandlers.SERVER_ERROR.handler(error)).resolves.toEqual({
		maxRetries: 0,
	});
});

it('rates a password check and a wallet push request destructive', () => {
	// A failed check counts toward the lockout; the native request pushes to the user's wallet.
	for (const id of [
		'users.checkPassword',
		'presentationSessions.create',
	] as const) {
		expect(pingoneEndpointMeta[id].riskLevel).toBe('destructive');
	}
});

it('sends the bodies the reference documents for verify status, identity provider, nickname and email code', async () => {
	const fetch = mockPingOne([
		() => Response.json({}),
		() => Response.json({}),
		() => Response.json({}),
		() => Response.json({}),
	]);
	await createPingOneOperation('users.updateVerifyStatus')(ctx(), {
		environmentID: ENV,
		userID: USER_ID,
		verifyStatus: 'DISABLED',
	});
	await createPingOneOperation('users.updateIdentityProvider')(ctx(), {
		environmentID: ENV,
		userID: USER_ID,
		id: '0e4c3f0a-2b6d-4e8f-9a1c-3d5e7f9b1c2d',
	});
	await createPingOneOperation('users.devices.updateNickname')(ctx(), {
		environmentID: ENV,
		userID: USER_ID,
		deviceID: '6d0bbd1a-9b3f-4d4e-8a52-0c7f3e1b2a9d',
		nickname: 'Work phone',
	});
	await createPingOneOperation('users.verifyEmail')(ctx(), {
		environmentID: ENV,
		userID: USER_ID,
		verificationCode: '123456',
	});
	const bodies = apiCalls(fetch).map((call) =>
		JSON.parse(String(call[1]?.body)),
	);
	expect(bodies).toEqual([
		{ verifyStatus: 'DISABLED' },
		{ id: '0e4c3f0a-2b6d-4e8f-9a1c-3d5e7f9b1c2d' },
		{ nickname: 'Work phone' },
		{ verificationCode: '123456' },
	]);
});

it('rates reads that return a credential destructive', () => {
	for (const id of [
		'applications.getSecret',
		'resources.getSecret',
		'davinciApplications.get',
		'davinciApplications.list',
		'identityProviders.get',
		'identityProviders.list',
		'recaptchaV2Config.get',
		'propagation.stores.get',
		'propagation.stores.list',
		'variables.get',
		'variables.list',
		'subscriptions.get',
		'subscriptions.list',
		'dataExplorations.get',
		'users.verifyTransactions.getDocument',
	] as const) {
		expect([id, pingoneEndpointMeta[id].riskLevel]).toEqual([
			id,
			'destructive',
		]);
	}
	expect(pingoneEndpointMeta['users.list'].riskLevel).toBe('read');
	expect(pingoneEndpointMeta['activities.search'].riskLevel).toBe('read');
});

describe('client credentials', () => {
	it("exchanges the worker app's ID and secret at its environment's token endpoint and sends the token as Bearer", async () => {
		const fetch = mockPingOne([
			() => Response.json({ _embedded: { populations: [] } }),
			() => Response.json({ _embedded: { populations: [] } }),
		]);
		await createPingOneOperation('populations.list')(ctx(), {
			environmentID: ENV,
		});
		await createPingOneOperation('populations.list')(ctx(), {
			environmentID: ENV,
		});
		// One exchange serves both calls.
		expect(tokenCalls(fetch)).toHaveLength(1);
		const call = tokenCalls(fetch)[0];
		expect(call?.[0]).toBe(TOKEN_URL);
		expect((call?.[1] as RequestInit).method).toBe('POST');
		expect(headersOf(call).get('authorization')).toBe(
			`Basic ${Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString('base64')}`,
		);
		expect(headersOf(call).get('content-type')).toBe(
			'application/x-www-form-urlencoded',
		);
		expect(
			Object.fromEntries(
				new URLSearchParams(String((call?.[1] as RequestInit).body)),
			),
		).toEqual({ grant_type: 'client_credentials' });
		for (const api of apiCalls(fetch)) {
			expect(api[0]).toBe(`${API}/environments/${ENV}/populations`);
			expect(headersOf(api).get('authorization')).toBe(
				`Bearer ${ACCESS_TOKEN}`,
			);
		}
	});

	it("uses the region's own hosts for the token and the API", async () => {
		const fetch = mockPingOne([
			() => Response.json({ _embedded: { populations: [] } }),
		]);
		await createPingOneOperation('populations.list')(
			ctx({ environmentId: ENV, region: 'au' }),
			{ environmentID: ENV },
		);
		expect(tokenCalls(fetch)[0]?.[0]).toBe(
			`https://auth.pingone.com.au/${ENV}/as/token`,
		);
		expect(apiCalls(fetch)[0]?.[0]).toBe(
			`https://api.pingone.com.au/v1/environments/${ENV}/populations`,
		);
	});

	it('reads a stored domain ending (com, com.au) as the region it names', async () => {
		const fetch = mockPingOne([
			() => Response.json({}),
			() => Response.json({}),
		]);
		for (const ending of ['com', 'com.au']) {
			await createPingOneOperation('populations.list')(
				ctx(
					{},
					{
						tenantId: 'acme',
						keys: {
							get_environment_id: async () => ENV,
							get_region: async () => ending,
						},
					},
				),
				{ environmentID: ENV },
			);
		}
		expect(apiCalls(fetch).map(([url]) => String(url))).toEqual([
			`${API}/environments/${ENV}/populations`,
			`https://api.pingone.com.au/v1/environments/${ENV}/populations`,
		]);
	});

	it('renews the token a minute before it expires', async () => {
		jest.useFakeTimers({ now: new Date('2026-12-09T05:00:00Z') });
		let minted = 0;
		const fetch = mockPingOne(
			[
				() => Response.json({}),
				() => Response.json({}),
				() => Response.json({}),
			],
			() => tokenAnswer(`token-${++minted}`, 3600),
		);
		const list = () =>
			createPingOneOperation('populations.list')(ctx(), { environmentID: ENV });
		await list();
		jest.setSystemTime(new Date('2026-12-09T05:58:00Z'));
		await list();
		jest.setSystemTime(new Date('2026-12-09T05:59:30Z'));
		await list();
		expect(tokenCalls(fetch)).toHaveLength(2);
		expect(
			apiCalls(fetch).map((call) => headersOf(call).get('authorization')),
		).toEqual(['Bearer token-1', 'Bearer token-1', 'Bearer token-2']);
	});

	it('never hands a token to another environment or other credentials', async () => {
		let minted = 0;
		const fetch = mockPingOne(
			[
				() => Response.json({}),
				() => Response.json({}),
				() => Response.json({}),
			],
			() => tokenAnswer(`token-${++minted}`),
		);
		await createPingOneOperation('populations.list')(ctx(), {
			environmentID: ENV,
		});
		await createPingOneOperation('populations.list')(
			ctx({ environmentId: OTHER_ENV }),
			{ environmentID: OTHER_ENV },
		);
		await createPingOneOperation('populations.list')(
			ctx(
				{ environmentId: ENV },
				{ key: `${CLIENT_ID}:another-secret-value-for-tests` },
			),
			{ environmentID: ENV },
		);
		expect(tokenCalls(fetch).map(([url]) => String(url))).toEqual([
			TOKEN_URL,
			`https://auth.pingone.com/${OTHER_ENV}/as/token`,
			TOKEN_URL,
		]);
		expect(
			apiCalls(fetch).map((call) => headersOf(call).get('authorization')),
		).toEqual(['Bearer token-1', 'Bearer token-2', 'Bearer token-3']);
	});

	it('asks the tenant to reconnect when PingOne refuses the credentials (401 invalid_client)', async () => {
		const fetch = mockPingOne([], () =>
			Response.json(
				{
					error: 'invalid_client',
					error_description:
						'Request denied: Invalid client credentials (Correlation ID: 3c1c2e7d)',
				},
				{ status: 401 },
			),
		);
		const outcome = await createPingOneOperation('populations.list')(ctx(), {
			environmentID: ENV,
		}).catch((error: unknown) => error);
		expect(outcome).toBeInstanceOf(AuthMissingError);
		expect(String((outcome as Error).message)).not.toContain(CLIENT_SECRET);
		expect(apiCalls(fetch)).toHaveLength(0);
	});

	it('gives every call waiting on one exchange its failure, and the next call tries again', async () => {
		let exchanges = 0;
		const fetch = mockPingOne([() => Response.json({})], () =>
			++exchanges === 1
				? new Response('Service Unavailable', { status: 503 })
				: tokenAnswer(),
		);
		const outcomes = await Promise.allSettled(
			[1, 2, 3].map(() =>
				createPingOneOperation('populations.list')(ctx(), {
					environmentID: ENV,
				}),
			),
		);
		expect(outcomes.map((outcome) => outcome.status)).toEqual([
			'rejected',
			'rejected',
			'rejected',
		]);
		expect(tokenCalls(fetch)).toHaveLength(1);
		await createPingOneOperation('populations.list')(ctx(), {
			environmentID: ENV,
		});
		expect(tokenCalls(fetch)).toHaveLength(2);
	});

	it('retries a rate-limited token exchange after 1 then 2 seconds, and keeps the 429 once two retries are spent', async () => {
		// PingOne documents its 429 (LIMIT_EXCEEDED, base rate limits per rate
		// limit group) but no Retry-After header, so these answers send none and
		// the waits are the fallback's.
		jest.useFakeTimers();
		let exchanges = 0;
		const fetch = mockPingOne([() => Response.json({})], () =>
			++exchanges === 1
				? new Response('Too Many Requests', { status: 429 })
				: tokenAnswer(),
		);
		const first = createPingOneOperation('populations.list')(ctx(), {
			environmentID: ENV,
		});
		await jest.advanceTimersByTimeAsync(1000);
		await first;
		expect(tokenCalls(fetch)).toHaveLength(2);

		clearPingOneTokens();
		jest.restoreAllMocks();
		const limited = mockPingOne(
			[],
			() => new Response('Too Many Requests', { status: 429 }),
		);
		const outcome = createPingOneOperation('populations.list')(ctx(), {
			environmentID: ENV,
		}).catch((error: unknown) => error);
		await jest.advanceTimersByTimeAsync(1000);
		expect(tokenCalls(limited)).toHaveLength(2);
		await jest.advanceTimersByTimeAsync(2000);
		const error = await outcome;
		expect(error).toMatchObject({ status: 429 });
		expect(errorHandlers.RATE_LIMIT_ERROR.match(error as Error)).toBe(true);
		expect(tokenCalls(limited)).toHaveLength(3);
	});

	it('drops a token the API rejects, so the next call gets a new one', async () => {
		let minted = 0;
		const fetch = mockPingOne(
			[
				() =>
					Response.json(
						{
							id: '4b2d6e8f-0a1c-4e3b-9d5f-7a8c0e2b4d6f',
							code: 'INVALID_TOKEN',
							message:
								'The request could not be completed. The access token is invalid.',
						},
						{ status: 401 },
					),
				() => Response.json({}),
			],
			() => tokenAnswer(`token-${++minted}`),
		);
		await expect(
			createPingOneOperation('populations.list')(ctx(), { environmentID: ENV }),
		).rejects.toMatchObject({ status: 401 });
		await createPingOneOperation('populations.list')(ctx(), {
			environmentID: ENV,
		});
		expect(tokenCalls(fetch)).toHaveLength(2);
		expect(headersOf(apiCalls(fetch)[1]).get('authorization')).toBe(
			'Bearer token-2',
		);
	});

	it('keeps a token minted after the one PingOne rejected', async () => {
		let minted = 0;
		let release = () => {};
		const held = new Promise<void>((resolve) => {
			release = resolve;
		});
		const answers: Array<() => Promise<Response>> = [
			async () => {
				await held;
				return Response.json(
					{ code: 'INVALID_TOKEN', message: 'The access token is invalid.' },
					{ status: 401 },
				);
			},
			async () => Response.json({}),
			async () => Response.json({}),
		];
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (input) => {
				if (isToken(input)) {
					minted += 1;
					// The first token is within a minute of expiry, so the next call renews it.
					return tokenAnswer(`token-${minted}`, minted === 1 ? 30 : 3600);
				}
				const next = answers.shift();
				if (!next) throw new Error(`unexpected call ${String(input)}`);
				return next();
			});
		const list = () =>
			createPingOneOperation('populations.list')(ctx(), { environmentID: ENV });
		const first = list().catch((error: unknown) => error);
		for (let i = 0; i < 100 && apiCalls(fetch).length < 1; i++) {
			await new Promise((resolve) => setImmediate(resolve));
		}
		await list();
		release();
		await expect(first).resolves.toMatchObject({ status: 401 });
		await list();
		expect(tokenCalls(fetch)).toHaveLength(2);
		expect(headersOf(apiCalls(fetch)[2]).get('authorization')).toBe(
			'Bearer token-2',
		);
	});

	it('refuses a key that is not "client_id:client_secret", a missing environment and an unknown region before any request', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		await expect(
			createPingOneOperation('populations.list')(
				ctx({ environmentId: ENV }, { key: 'only-a-client-id' }),
				{ environmentID: ENV },
			),
		).rejects.toThrow(/client ID and client secret with a colon/);
		await expect(
			createPingOneOperation('populations.list')(ctx({}), {
				environmentID: ENV,
			}),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			createPingOneOperation('populations.list')(
				ctx({ environmentId: 'not-an-environment-id' }),
				{ environmentID: ENV },
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			createPingOneOperation('populations.list')(
				ctx({ environmentId: ENV, region: 'us' as never }),
				{ environmentID: ENV },
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(fetch).not.toHaveBeenCalled();
	});
});

describe('a named tenant', () => {
	it('uses its stored environment and region over the factory options; the options serve the default tenant', async () => {
		const fetch = mockPingOne([
			() => Response.json({}),
			() => Response.json({}),
		]);
		const keys = {
			get_environment_id: async () => OTHER_ENV,
			get_region: async () => 'EU',
		};
		await createPingOneOperation('populations.list')(
			ctx({ environmentId: ENV, region: 'na' }, { tenantId: 'acme', keys }),
			{ environmentID: OTHER_ENV },
		);
		await createPingOneOperation('populations.list')(
			ctx({ environmentId: ENV, region: 'na' }, { tenantId: 'default', keys }),
			{ environmentID: ENV },
		);
		expect(tokenCalls(fetch).map(([url]) => String(url))).toEqual([
			`https://auth.pingone.eu/${OTHER_ENV}/as/token`,
			TOKEN_URL,
		]);
		expect(apiCalls(fetch).map(([url]) => String(url))).toEqual([
			`https://api.pingone.eu/v1/environments/${OTHER_ENV}/populations`,
			`${API}/environments/${ENV}/populations`,
		]);
	});

	it('uses its stored worker app credentials over the factory key; the factory key serves the default tenant', async () => {
		jest.spyOn(globalThis, 'fetch');
		const keyBuilder = pingone({
			key: 'factory-id:factory-secret',
			environmentId: ENV,
		}).keyBuilder as unknown as (
			ctx: PingOneKeyBuilderContext,
			source: 'endpoint' | 'webhook',
		) => Promise<string>;
		const keys = { get_api_key: async () => KEY };
		await expect(
			keyBuilder(
				{ tenantId: 'acme', keys } as unknown as PingOneKeyBuilderContext,
				'endpoint',
			),
		).resolves.toBe(KEY);
		await expect(
			keyBuilder(
				{ tenantId: 'default', keys } as unknown as PingOneKeyBuilderContext,
				'endpoint',
			),
		).resolves.toBe('factory-id:factory-secret');
	});
});

describe('answers the live environment sent that the SDK spec gets wrong', () => {
	it('reads an application with no metadata and an unset reCAPTCHA config: PingOne answers 204 with no body', async () => {
		const fetch = mockPingOne([
			() => new Response(null, { status: 204 }),
			() => new Response(null, { status: 204 }),
		]);
		await expect(
			createPingOneOperation('applications.getMetadata')(ctx(), {
				environmentID: ENV,
				applicationID: '3ff6d3d6-e2b7-4b4a-9a3c-1b4d5e6f7a8b',
			}),
		).resolves.not.toThrow();
		await expect(
			createPingOneOperation('recaptchaV2Config.get')(ctx(), {
				environmentID: ENV,
			}),
		).resolves.not.toThrow();
		expect(apiCalls(fetch).map(([url]) => url)).toEqual([
			`${API}/environments/${ENV}/applications/3ff6d3d6-e2b7-4b4a-9a3c-1b4d5e6f7a8b/metadata`,
			`${API}/environments/${ENV}/recaptchaV2Config`,
		]);
	});

	it('reads total identities with each date as an ISO timestamp', async () => {
		mockPingOne([
			() =>
				Response.json({
					_links: {
						self: { href: `${API}/environments/${ENV}/totalIdentities` },
					},
					_embedded: {
						totalIdentities: [
							{ date: '2019-05-01T00:00:00.000Z', totalIdentities: 0 },
							{ date: '2019-05-02T00:00:00.000Z' },
						],
					},
				}),
		]);
		const result = (await createPingOneOperation(
			'environments.getTotalIdentities',
		)(ctx(), {
			environmentID: ENV,
			filter:
				'startDate eq "2019-05-01T00:00:00Z" and endDate eq "2019-05-31T00:00:00Z"',
		})) as { _embedded: { totalIdentities: Array<{ date: unknown }> } };
		expect(result._embedded.totalIdentities[0]?.date).toBe(
			'2019-05-01T00:00:00.000Z',
		);
	});

	it('reads an integration attribute whose schema is a JSON Schema object', async () => {
		const schema = {
			type: 'object',
			required: ['name', 'value', 'required', 'mappingType'],
			properties: {
				name: { const: 'SAML_SUBJECT' },
				mappingType: { const: 'CORE' },
				value: { default: '${user.username}' },
			},
		};
		mockPingOne([
			() =>
				Response.json({
					id: '9c4e2b1a-7d3f-4e8a-b5c6-0d1e2f3a4b5c',
					name: 'SAML_SUBJECT',
					required: false,
					schema,
				}),
		]);
		const result = (await createPingOneOperation(
			'integrations.versions.getAttribute',
		)(ctx(), {
			environmentID: ENV,
			integrationID: '5a6b7c8d-9e0f-4a1b-8c2d-3e4f5a6b7c8d',
			integrationVersionID: '1b2c3d4e-5f6a-4b7c-8d9e-0f1a2b3c4d5e',
			integrationVersionAttributeID: '9c4e2b1a-7d3f-4e8a-b5c6-0d1e2f3a4b5c',
		})) as { schema: unknown };
		expect(result.schema).toEqual(schema);
	});

	it('reads an authorization version as HAL JSON: PingOne answers 409 to Accept application/json', async () => {
		const version = {
			id: '0c1d2e3f-4a5b-4c6d-8e7f-9a0b1c2d3e4f',
			createdAt: '2026-12-09T10:00:00.000Z',
			changeDetails: {
				changeType: 'CREATE',
				changedEntityName: 'corsair-plugin-test',
			},
			environment: { id: ENV },
		};
		// PingOne's live answer: HAL JSON, which core hands back as text.
		const fetch = mockPingOne([
			() =>
				new Response(JSON.stringify(version), {
					headers: { 'content-type': 'application/hal+json;charset=UTF-8' },
				}),
		]);
		const result = await createPingOneOperation('authorizationVersions.get')(
			ctx(),
			{
				environmentID: ENV,
				authorizationVersionID: '0c1d2e3f-4a5b-4c6d-8e7f-9a0b1c2d3e4f',
			},
		);
		expect(result).toMatchObject(version);
		const call = apiCalls(fetch)[0];
		expect(call?.[0]).toBe(
			`${API}/environments/${ENV}/authorizationVersions/0c1d2e3f-4a5b-4c6d-8e7f-9a0b1c2d3e4f`,
		);
		expect(headersOf(call).get('accept')).toBe('application/hal+json');
	});

	it("downloads an authorization version's deployment package with its custom media type", async () => {
		const type =
			'application/vnd.pingidentity.authorizationpolicyversion.deploymentpackage+octet-stream';
		const fetch = mockPingOne([
			() =>
				new Response(
					'[{"class":"DeploymentPackage","name":"corsair-plugin-test"}]',
					{
						headers: { 'content-type': `${type};charset=utf-8` },
					},
				),
		]);
		const result = (await createPingOneOperation(
			'authorizationVersions.getDeploymentPackage',
		)(ctx(), {
			environmentID: ENV,
			authorizationVersionID: '0c1d2e3f-4a5b-4c6d-8e7f-9a0b1c2d3e4f',
		})) as { contentType?: string };
		const call = apiCalls(fetch)[0];
		expect(call?.[0]).toBe(
			`${API}/environments/${ENV}/authorizationVersions/0c1d2e3f-4a5b-4c6d-8e7f-9a0b1c2d3e4f`,
		);
		expect(headersOf(call).get('accept')).toBe(type);
		expect(result.contentType).toContain(type);
	});

	it('lists keys whose serial numbers are longer than a safe JavaScript integer', async () => {
		mockPingOne([
			() =>
				new Response(
					`{"_embedded":{"keys":[{"id":"6e7f8a9b-0c1d-4e2f-9a3b-4c5d6e7f8a9b","name":"corsair-plugin-test","serialNumber":573648341348265303687769105226963543490518857441,"algorithm":"RSA","usageType":"SIGNING","status":"VALID"}]}}`,
					{ status: 200, headers: { 'content-type': 'application/json' } },
				),
		]);
		const result = (await createPingOneOperation('keys.list')(ctx(), {
			environmentID: ENV,
		})) as { _embedded: { keys: Array<{ serialNumber: unknown }> } };
		expect(typeof result._embedded.keys[0]?.serialNumber).toBe('number');
	});
});

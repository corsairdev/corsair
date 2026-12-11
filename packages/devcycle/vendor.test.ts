import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { devcycleEndpointMeta } from './endpoints/catalog';
import {
	devcycleInputSchemas,
	devcycleOutputSchemas,
} from './endpoints/openapi-schema';
import { errorHandlers } from './error-handlers';
import type { DevCycleContext, DevCycleKeyBuilderContext } from './index';
import {
	clearDevCycleTokens,
	createDevCycleOperation,
	devcycle,
} from './index';

// Hand-written wire cases with literal URLs, bodies and responses from DevCycle's
// Management API docs (https://docs.devcycle.com/management-api/) and the 12-08
// live test organization (ids replaced).

const CLIENT_ID = 'Xq3vN8bK2mT5wR7yL1pD4hF6jC9sA0eG';
const CLIENT_SECRET =
	'k4Jd8sLq2Wn6Rv0Tz3Yb7Pc1Xm5Gf9Hh2Ka6Ne8Qs4Uw0Ey3Ii7Oo1Mm5Ll9Bb2Vc';
const KEY = `${CLIENT_ID}:${CLIENT_SECRET}`;
const TOKEN_URL = 'https://auth.devcycle.com/oauth/token';
const ACCESS_TOKEN = 'eyJhbGciOiJSUzI1NiJ9.fixture-access-token.c2lnbmF0dXJl';

const ctx = (key = KEY) =>
	({
		key,
		options: {},
		$getAccountId: async () => 'test-account',
	}) as DevCycleContext;

/** DevCycle's token answer (live 2026-12-08: 24-hour tokens with these scopes). */
const tokenAnswer = (accessToken = ACCESS_TOKEN, expiresIn = 86400) =>
	Response.json({
		access_token: accessToken,
		scope:
			'create:resources update:resources read:resources delete:resources publish:resources',
		expires_in: expiresIn,
		token_type: 'Bearer',
	});

/** Answers the token endpoint with `token()` and every API call with the next of `answers`. */
function mockDevCycle(
	answers: Array<() => Response>,
	token: () => Response = () => tokenAnswer(),
) {
	const queue = [...answers];
	return jest.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
		if (String(input) === TOKEN_URL) return token();
		const next = queue.shift();
		if (!next) throw new Error(`unexpected call ${String(input)}`);
		return next();
	});
}

const apiCalls = (fetch: jest.SpyInstance) =>
	fetch.mock.calls.filter(([url]) => String(url) !== TOKEN_URL);
const tokenCalls = (fetch: jest.SpyInstance) =>
	fetch.mock.calls.filter(([url]) => String(url) === TOKEN_URL);
const headersOf = (call: unknown[] | undefined) =>
	new Headers((call?.[1] as RequestInit | undefined)?.headers);

beforeEach(() => clearDevCycleTokens());
afterEach(() => {
	jest.restoreAllMocks();
	jest.useRealTimers();
});

const VARIABLE = {
	_id: '6745b2f1c3a8e90012d4f7b2',
	_project: '6745b2f1c3a8e90012d4f7a0',
	_feature: '6745b2f1c3a8e90012d4f7a1',
	key: 'show-saved-cards',
	name: 'Show saved cards',
	type: 'Boolean',
	status: 'active',
	source: 'api',
	createdAt: '2026-12-08T18:20:11.204Z',
	updatedAt: '2026-12-08T18:20:11.204Z',
	persistent: false,
	tags: [],
};

it('pages and filters the feature list with the documented query values', async () => {
	const fetch = mockDevCycle([() => Response.json([])]);
	await expect(
		createDevCycleOperation('features.list')(ctx(), {
			project: 'checkout-web',
			page: 2,
			perPage: 50,
			sortBy: 'updatedAt',
			sortOrder: 'desc',
			status: 'active',
			type: 'release',
		}),
	).resolves.toEqual([]);
	const [url] = apiCalls(fetch)[0] ?? [];
	const sent = new URL(String(url));
	expect(`${sent.origin}${sent.pathname}`).toBe(
		'https://api.devcycle.com/v2/projects/checkout-web/features',
	);
	expect(Object.fromEntries(sent.searchParams)).toEqual({
		page: '2',
		perPage: '50',
		sortBy: 'updatedAt',
		sortOrder: 'desc',
		status: 'active',
		type: 'release',
	});
});

it("keeps DevCycle's 404 message and leaves every form of the credential out", async () => {
	mockDevCycle([
		() =>
			Response.json(
				{
					statusCode: 404,
					message: "Feature with key 'old-checkout' not found",
					error: 'Not Found',
				},
				{ status: 404 },
			),
	]);
	const outcome = await createDevCycleOperation('features.get')(ctx(), {
		project: 'checkout-web',
		feature: 'old-checkout',
	}).catch((error: unknown) => error);
	expect(outcome).toBeInstanceOf(ApiError);
	expect(outcome).toMatchObject({ status: 404 });
	const message = (outcome as Error).message;
	// The feature key the caller sent is scrubbed like any sent value.
	expect(message).toContain("Feature with key '[REDACTED]' not found");
	expect(message).not.toContain('old-checkout');
	for (const secret of [KEY, CLIENT_ID, CLIENT_SECRET, ACCESS_TOKEN]) {
		expect(message).not.toContain(secret);
	}
	expect(errorHandlers.NOT_FOUND_ERROR.match(outcome as Error)).toBe(true);
});

it('creates a variable with the documented JSON body', async () => {
	const fetch = mockDevCycle([() => Response.json(VARIABLE, { status: 201 })]);
	await expect(
		createDevCycleOperation('variables.create')(ctx(), {
			project: 'checkout-web',
			key: 'show-saved-cards',
			name: 'Show saved cards',
			type: 'Boolean',
		}),
	).resolves.toEqual(VARIABLE);
	const call = apiCalls(fetch)[0];
	expect(call?.[0]).toBe(
		'https://api.devcycle.com/v1/projects/checkout-web/variables',
	);
	expect((call?.[1] as RequestInit).method).toBe('POST');
	expect(JSON.parse(String((call?.[1] as RequestInit).body))).toEqual({
		key: 'show-saved-cards',
		name: 'Show saved cards',
		type: 'Boolean',
	});
	expect(headersOf(call).get('content-type')).toBe('application/json');
});

it('deletes a feature with its variables (v1 route, empty 200 answer)', async () => {
	const fetch = mockDevCycle([() => new Response(null, { status: 200 })]);
	await expect(
		createDevCycleOperation('features.delete')(ctx(), {
			project: 'checkout-web',
			feature: 'old-checkout',
			deleteVariables: true,
		}),
	).resolves.toEqual({ success: true });
	const call = apiCalls(fetch)[0];
	expect(call?.[0]).toBe(
		'https://api.devcycle.com/v1/projects/checkout-web/features/old-checkout?deleteVariables=true',
	);
	expect((call?.[1] as RequestInit).method).toBe('DELETE');
});

it('reads a webhook whose outputFormat is the string "json", as DevCycle answers it', async () => {
	// Live 2026-12-08: the spec declares outputFormat an object, DevCycle sends "json".
	const webhook = {
		_id: '6745b2f1c3a8e90012d4f7a2',
		_project: '61450f3daec96f5cf4a49946',
		_environments: [],
		name: 'Feature changes',
		url: 'https://hooks.devcycle.com/devcycle',
		description: 'Posts feature changes',
		events: ['modifiedFeature'],
		source: 'api',
		createdAt: '2026-12-08T18:04:16.499Z',
		updatedAt: '2026-12-08T18:04:16.499Z',
		outputFormat: 'json',
	};
	const fetch = mockDevCycle([() => Response.json(webhook)]);
	await expect(
		createDevCycleOperation('webhooks.get')(ctx(), {
			project: 'checkout-web',
			id: webhook._id,
		}),
	).resolves.toEqual(webhook);
	expect(apiCalls(fetch)[0]?.[0]).toBe(
		`https://api.devcycle.com/v1/projects/checkout-web/webhooks/${webhook._id}`,
	);
});

it('creates several features from a list of definitions; refused ones come back as errors in the 201 answer', async () => {
	// Live 2026-12-08: the body is a list of feature definitions (the spec says strings), and a
	// duplicate key does not fail the call: its item is the error.
	const created = {
		_id: '6745b2f1c3a8e90012d4f7a3',
		_project: '61450f3daec96f5cf4a49946',
		source: 'api',
		status: 'active',
		type: 'release',
		name: 'Saved cards',
		key: 'saved-cards',
		createdAt: '2026-12-08T18:11:30.594Z',
		updatedAt: '2026-12-08T18:11:30.594Z',
		controlVariation: '',
		variations: [],
		variables: [],
		tags: [],
		readonly: false,
		configurations: [],
		summary: { maintainers: [], links: [], markdown: '' },
	};
	const refused = {
		name: 'ConflictException',
		message: "Duplicate feature key 'new-checkout-flow'",
	};
	const fetch = mockDevCycle([
		() => Response.json([created, refused], { status: 201 }),
	]);
	await expect(
		createDevCycleOperation('features.createMultiple')(ctx(), {
			project: 'checkout-web',
			features: [
				{ name: 'Saved cards', key: 'saved-cards' },
				{ name: 'New checkout flow', key: 'new-checkout-flow' },
			],
		}),
	).resolves.toEqual([created, refused]);
	const call = apiCalls(fetch)[0];
	expect(call?.[0]).toBe(
		'https://api.devcycle.com/v1/projects/checkout-web/features/multiple',
	);
	expect(JSON.parse(String((call?.[1] as RequestInit).body))).toEqual([
		{ name: 'Saved cards', key: 'saved-cards' },
		{ name: 'New checkout flow', key: 'new-checkout-flow' },
	]);
});

it('changes the stale-feature email through the Publisher settings route', async () => {
	// Live 2026-12-08: this route accepts only settings.staleness.email and settings.dynatrace.
	const fetch = mockDevCycle([
		() =>
			Response.json({
				_id: '61450f3daec96f5cf4a49946',
				name: 'Checkout web',
				key: 'checkout-web',
				createdAt: '2026-12-08T17:52:15.894Z',
				updatedAt: '2026-12-08T18:20:00.000Z',
			}),
	]);
	await createDevCycleOperation('projects.settings.update')(ctx(), {
		key: 'checkout-web',
		settings: {
			staleness: {
				email: { enabled: true, frequency: 'monthly', users: [] },
			},
		},
	});
	const call = apiCalls(fetch)[0];
	expect(call?.[0]).toBe(
		'https://api.devcycle.com/v1/projects/checkout-web/settings',
	);
	expect((call?.[1] as RequestInit).method).toBe('PATCH');
	expect(JSON.parse(String((call?.[1] as RequestInit).body))).toEqual({
		settings: {
			staleness: { email: { enabled: true, frequency: 'monthly', users: [] } },
		},
	});
});

it('renames a project with newKey: the path key names the project, the body key is the new one', async () => {
	const fetch = mockDevCycle([
		() =>
			Response.json({
				_id: '61450f3daec96f5cf4a49946',
				name: 'Checkout v2',
				key: 'checkout-v2',
				createdAt: '2026-12-08T17:52:15.894Z',
				updatedAt: '2026-12-08T18:30:00.000Z',
			}),
	]);
	await createDevCycleOperation('projects.update')(ctx(), {
		key: 'checkout-web',
		newKey: 'checkout-v2',
		name: 'Checkout v2',
	});
	const call = apiCalls(fetch)[0];
	expect(call?.[0]).toBe('https://api.devcycle.com/v1/projects/checkout-web');
	expect(JSON.parse(String((call?.[1] as RequestInit).body))).toEqual({
		key: 'checkout-v2',
		name: 'Checkout v2',
	});
});

it('offers newKey on every update route whose body takes a new key beside the path key', () => {
	for (const id of [
		'projects.update',
		'environments.update',
		'audiences.update',
		'variables.update',
		'variations.update',
		'customProperties.update',
		'metrics.update',
	]) {
		const shape = (
			devcycleInputSchemas[id] as unknown as { shape?: Record<string, unknown> }
		).shape;
		expect([id, shape && 'newKey' in shape]).toEqual([id, true]);
	}
});

it('refuses Publisher settings DevCycle does not take on that route, before any request', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	for (const settings of [
		{ staleness: { enabled: true } },
		{ optIn: { enabled: true } },
	]) {
		await expect(
			createDevCycleOperation('projects.settings.update')(ctx(), {
				key: 'checkout-web',
				settings,
			} as never),
		).rejects.toThrow();
	}
	expect(fetch).not.toHaveBeenCalled();
});

it('takes a list of values in a customData audience filter (DevCycle documents [0])', () => {
	const audience = (values: unknown) => ({
		project: 'checkout-web',
		name: 'Paid plans',
		key: 'paid-plans',
		filters: {
			operator: 'and',
			filters: [
				{
					type: 'user',
					subType: 'customData',
					dataKey: 'plan',
					dataKeyType: 'Number',
					comparator: '=',
					values,
				},
			],
		},
	});
	const schema = devcycleInputSchemas['audiences.create'];
	expect(schema?.safeParse(audience([0, 2])).success).toBe(true);
	expect(schema?.safeParse(audience({ plan: 0 })).success).toBe(false);
});

it('tells created features from refusals in the bulk-create answer, and refuses an item that is neither', () => {
	const schema = devcycleOutputSchemas['features.createMultiple'];
	expect(
		schema?.safeParse([
			{
				_id: '6745b2f1c3a8e90012d4f7a3',
				key: 'saved-cards',
				name: 'Saved cards',
			},
			{
				name: 'ConflictException',
				message: "Duplicate feature key 'new-checkout-flow'",
			},
		]).success,
	).toBe(true);
	expect(schema?.safeParse([{ name: 'Saved cards', key: 123 }]).success).toBe(
		false,
	);
	expect(schema?.safeParse([{ name: 'ConflictException' }]).success).toBe(
		false,
	);
});

it('rates feature creation destructive: active targeting in configurations serves at once', () => {
	expect(devcycleEndpointMeta['features.create'].riskLevel).toBe('destructive');
	expect(devcycleEndpointMeta['features.createMultiple'].riskLevel).toBe(
		'destructive',
	);
});

describe('client credentials', () => {
	it('exchanges the client ID and secret for a token and sends it as Bearer', async () => {
		const fetch = mockDevCycle([
			() => Response.json([]),
			() => Response.json([]),
		]);
		await createDevCycleOperation('projects.list')(ctx(), {});
		await createDevCycleOperation('projects.list')(ctx(), {});
		// One exchange serves both calls.
		expect(tokenCalls(fetch)).toHaveLength(1);
		const [, init] = tokenCalls(fetch)[0] ?? [];
		expect((init as RequestInit).method).toBe('POST');
		expect(headersOf(tokenCalls(fetch)[0]).get('content-type')).toBe(
			'application/x-www-form-urlencoded',
		);
		expect(
			Object.fromEntries(
				new URLSearchParams(String((init as RequestInit).body)),
			),
		).toEqual({
			grant_type: 'client_credentials',
			audience: 'https://api.devcycle.com/',
			client_id: CLIENT_ID,
			client_secret: CLIENT_SECRET,
		});
		for (const call of apiCalls(fetch)) {
			expect(call[0]).toBe('https://api.devcycle.com/v1/projects');
			expect(headersOf(call).get('authorization')).toBe(
				`Bearer ${ACCESS_TOKEN}`,
			);
		}
	});

	it('renews the token a minute before it expires', async () => {
		jest.useFakeTimers({ now: new Date('2026-12-08T18:00:00Z') });
		let minted = 0;
		const fetch = mockDevCycle(
			[
				() => Response.json([]),
				() => Response.json([]),
				() => Response.json([]),
			],
			() => tokenAnswer(`token-${++minted}`, 3600),
		);
		await createDevCycleOperation('projects.list')(ctx(), {});
		jest.setSystemTime(new Date('2026-12-08T18:58:00Z'));
		await createDevCycleOperation('projects.list')(ctx(), {});
		jest.setSystemTime(new Date('2026-12-08T18:59:30Z'));
		await createDevCycleOperation('projects.list')(ctx(), {});
		expect(tokenCalls(fetch)).toHaveLength(2);
		expect(
			apiCalls(fetch).map((call) => headersOf(call).get('authorization')),
		).toEqual(['Bearer token-1', 'Bearer token-1', 'Bearer token-2']);
	});

	it("never hands one client's token to other credentials", async () => {
		const other =
			'Bz7cN1mQ5wE9rT3yU6iO0pA2sD4fG8hJ:other-client-secret-value-for-tests';
		let minted = 0;
		const fetch = mockDevCycle(
			[() => Response.json([]), () => Response.json([])],
			() => tokenAnswer(`token-${++minted}`),
		);
		await createDevCycleOperation('projects.list')(ctx(), {});
		await createDevCycleOperation('projects.list')(ctx(other), {});
		expect(tokenCalls(fetch)).toHaveLength(2);
		expect(
			new URLSearchParams(
				String((tokenCalls(fetch)[1]?.[1] as RequestInit).body),
			).get('client_id'),
		).toBe('Bz7cN1mQ5wE9rT3yU6iO0pA2sD4fG8hJ');
		expect(
			apiCalls(fetch).map((call) => headersOf(call).get('authorization')),
		).toEqual(['Bearer token-1', 'Bearer token-2']);
	});

	it('asks the tenant to reconnect when DevCycle refuses the credentials (Auth0 401)', async () => {
		const fetch = mockDevCycle([], () =>
			Response.json(
				{ error: 'access_denied', error_description: 'Unauthorized' },
				{ status: 401 },
			),
		);
		const outcome = await createDevCycleOperation('projects.list')(
			ctx(),
			{},
		).catch((error: unknown) => error);
		expect(outcome).toBeInstanceOf(AuthMissingError);
		expect(String((outcome as Error).message)).not.toContain(CLIENT_SECRET);
		expect(apiCalls(fetch)).toHaveLength(0);
	});

	it('gives every call waiting on one exchange its failure, and the next call tries again', async () => {
		let exchanges = 0;
		const fetch = mockDevCycle([() => Response.json([])], () =>
			++exchanges === 1
				? new Response('Service Unavailable', { status: 503 })
				: tokenAnswer(),
		);
		const outcomes = await Promise.allSettled(
			[1, 2, 3].map(() => createDevCycleOperation('projects.list')(ctx(), {})),
		);
		expect(outcomes.map((outcome) => outcome.status)).toEqual([
			'rejected',
			'rejected',
			'rejected',
		]);
		// One exchange for the three calls; the waiters don't start their own.
		expect(tokenCalls(fetch)).toHaveLength(1);
		await createDevCycleOperation('projects.list')(ctx(), {});
		expect(tokenCalls(fetch)).toHaveLength(2);
	});

	it('retries a rate-limited token exchange after its Retry-After', async () => {
		let exchanges = 0;
		const fetch = mockDevCycle([() => Response.json([])], () =>
			++exchanges === 1
				? new Response('Too Many Requests', {
						status: 429,
						headers: { 'Retry-After': '0' },
					})
				: tokenAnswer(),
		);
		await createDevCycleOperation('projects.list')(ctx(), {});
		expect(tokenCalls(fetch)).toHaveLength(2);
		expect(apiCalls(fetch)).toHaveLength(1);
	});

	it('keeps a token-endpoint 429 as a rate-limit error with its Retry-After once two retries are spent', async () => {
		const fetch = mockDevCycle(
			[],
			() =>
				new Response('Too Many Requests', {
					status: 429,
					headers: { 'Retry-After': '0' },
				}),
		);
		const outcome = await createDevCycleOperation('projects.list')(
			ctx(),
			{},
		).catch((error: unknown) => error);
		expect(outcome).toBeInstanceOf(ApiError);
		expect(outcome).toMatchObject({ status: 429, retryAfter: 0 });
		expect(errorHandlers.RATE_LIMIT_ERROR.match(outcome as Error)).toBe(true);
		expect(String((outcome as Error).message)).not.toContain(CLIENT_SECRET);
		expect(tokenCalls(fetch)).toHaveLength(3);
		expect(apiCalls(fetch)).toHaveLength(0);
	});

	it('does not wait out a long Retry-After from the token endpoint: the 429 comes back with it', async () => {
		const fetch = mockDevCycle(
			[],
			() =>
				new Response('Too Many Requests', {
					status: 429,
					headers: { 'Retry-After': '120' },
				}),
		);
		await expect(
			createDevCycleOperation('projects.list')(ctx(), {}),
		).rejects.toMatchObject({ status: 429, retryAfter: 120_000 });
		expect(tokenCalls(fetch)).toHaveLength(1);
	});

	it('refuses a key that is not "client_id:client_secret" before any request', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		await expect(
			createDevCycleOperation('projects.list')(ctx('only-a-client-id'), {}),
		).rejects.toThrow(/client ID and client secret with a colon/);
		expect(fetch).not.toHaveBeenCalled();
	});

	it('drops a token the API rejects, so the next call gets a new one', async () => {
		let minted = 0;
		const fetch = mockDevCycle(
			[
				() =>
					Response.json(
						{
							message: 'failed to retrieve signing key',
							error: 'Unauthorized',
							statusCode: 401,
						},
						{ status: 401 },
					),
				() => Response.json([]),
			],
			() => tokenAnswer(`token-${++minted}`),
		);
		await expect(
			createDevCycleOperation('projects.list')(ctx(), {}),
		).rejects.toMatchObject({
			status: 401,
		});
		await createDevCycleOperation('projects.list')(ctx(), {});
		expect(tokenCalls(fetch)).toHaveLength(2);
		expect(headersOf(apiCalls(fetch)[1]).get('authorization')).toBe(
			'Bearer token-2',
		);
	});
});

describe("a named tenant's credentials", () => {
	const FACTORY_KEY =
		'Fa1ct2or3y4c5l6i7e8n9t0i1d2a3b4c:factory-client-secret-value-for-tests';
	const ACME_KEY =
		'Ac1m2e3c4l5i6e7n8t9i0d1a2b3c4d5e:acme-client-secret-value-for-tests';

	it('uses the stored api_key over the factory key; the factory key serves the default tenant', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		// The keyBuilder as core calls it (the factory's public type hides its context).
		const keyBuilder = devcycle({ key: FACTORY_KEY }).keyBuilder as unknown as (
			ctx: DevCycleKeyBuilderContext,
			source: 'endpoint' | 'webhook',
		) => Promise<string>;
		const keys = { get_api_key: async () => ACME_KEY };
		await expect(
			keyBuilder(
				{ tenantId: 'acme', keys } as unknown as DevCycleKeyBuilderContext,
				'endpoint',
			),
		).resolves.toBe(ACME_KEY);
		await expect(
			keyBuilder(
				{ tenantId: 'default', keys } as unknown as DevCycleKeyBuilderContext,
				'endpoint',
			),
		).resolves.toBe(FACTORY_KEY);
		// Building a key never calls DevCycle; the exchange runs on the first request.
		expect(fetch).not.toHaveBeenCalled();
	});

	it("mints the token with the named tenant's own client ID", async () => {
		const fetch = mockDevCycle([() => Response.json([])]);
		await createDevCycleOperation('projects.list')(ctx(ACME_KEY), {});
		expect(
			new URLSearchParams(
				String((tokenCalls(fetch)[0]?.[1] as RequestInit).body),
			).get('client_id'),
		).toBe(ACME_KEY.split(':')[0]);
	});
});

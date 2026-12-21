import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { send, withoutSecrets } from './client';
import { operations } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import type { CopernicusContext } from './index';
import { copernicus } from './index';

let client = 0;
/** A new client each time, because tokens are cached per client. */
const newKey = () =>
	JSON.stringify({ clientId: `sh-${++client}`, clientSecret: 'top-secret' });
const token = (value = 'token', expires_in = 1800) =>
	Response.json({ access_token: value, expires_in });
type Reply = (url: string, init: RequestInit) => Response | Promise<Response>;

function serve(reply: Reply) {
	const calls: { url: string; init: RequestInit }[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init = {}) => {
		calls.push({ url: String(url), init });
		return reply(String(url), init);
	});
	return calls;
}
const isToken = (url: string) => url.endsWith('/token');
const auth = (init: RequestInit) =>
	new Headers(init.headers).get('Authorization');
const grids = { host: 'sentinelHub', path: '/batch/v2/tilinggrids' } as const;
const failure = async (work: Promise<unknown>) => {
	const error = await work.then(
		() => undefined,
		(reason: unknown) => reason,
	);
	if (!(error instanceof ApiError)) throw new Error('expected an ApiError');
	return error;
};

afterEach(() => {
	jest.useRealTimers();
	jest.restoreAllMocks();
});

describe('sign-in', () => {
	test('exchanges the client once for concurrent calls and asks for openid', async () => {
		const calls = serve((url) =>
			isToken(url) ? token() : Response.json({ data: [] }),
		);
		const key = newKey();
		await Promise.all([send(key, grids), send(key, grids), send(key, grids)]);
		await send(key, grids);
		const exchanges = calls.filter(({ url }) => isToken(url));
		expect(exchanges).toHaveLength(1);
		expect(
			Object.fromEntries(new URLSearchParams(String(exchanges[0]!.init.body))),
		).toEqual({
			grant_type: 'client_credentials',
			client_id: `sh-${client}`,
			client_secret: 'top-secret',
			scope: 'openid',
		});
		expect(auth(calls.at(-1)!.init)).toBe('Bearer token');
	});

	test('names the identity provider for openEO', async () => {
		const calls = serve((url) =>
			isToken(url) ? token() : Response.json({ user_id: 'a' }),
		);
		await send(newKey(), { host: 'openeo', path: '/me' });
		expect(auth(calls.at(-1)!.init)).toBe('Bearer oidc/CDSE/token');
	});

	test('gets a new token shortly before the old one expires', async () => {
		jest.useFakeTimers({ doNotFake: ['setTimeout', 'nextTick'] });
		let issued = 0;
		const calls = serve((url) =>
			isToken(url) ? token(`token-${++issued}`) : Response.json({ data: [] }),
		);
		const key = newKey();
		await send(key, grids);
		jest.setSystemTime(Date.now() + 1741 * 1000);
		await send(key, grids);
		expect(auth(calls.at(-1)!.init)).toBe('Bearer token-2');
	});

	test.each([
		['sentinelHub', 401, {}],
		['openeo', 403, { code: 'TokenInvalid', message: 'Expired' }],
	] as const)(
		'replaces a refused token once on %s',
		async (host, status, body) => {
			let issued = 0;
			const calls = serve((url, init) => {
				if (isToken(url)) return token(`token-${++issued}`);
				return auth(init)?.endsWith('token-1')
					? Response.json(body, { status })
					: Response.json({ data: [] });
			});
			await expect(send(newKey(), { host, path: '/x' })).resolves.toEqual({
				data: [],
			});
			expect(calls).toHaveLength(4);
		},
	);

	test('does not retry a 403 that is about permissions', async () => {
		const calls = serve((url) =>
			isToken(url)
				? token()
				: Response.json(
						{
							error: {
								message: 'You are not authorized to perform this action.',
								code: 'COMMON_INSUFFICIENT_PERMISSIONS',
							},
						},
						{ status: 403 },
					),
		);
		const error = await failure(send(newKey(), grids));
		expect(calls).toHaveLength(2);
		expect(error.message).toContain('account type may not include this API');
	});

	test('reports a wrong secret as a 401, without the secret, and tries again next time', async () => {
		const key = newKey();
		let good = false;
		serve((url) =>
			!isToken(url)
				? Response.json({ data: [] })
				: good
					? token()
					: Response.json(
							{
								error: 'invalid_client',
								error_description: 'Invalid client credentials top-secret',
							},
							{ status: 401 },
						),
		);
		const error = await failure(send(key, grids));
		expect(error.status).toBe(401);
		expect(error.message).toContain('Invalid client credentials');
		expect(JSON.stringify(error) + error.message).not.toContain('top-secret');
		good = true;
		await expect(send(key, grids)).resolves.toEqual({ data: [] });
	});

	test('searches without an account and asks for one only when needed', async () => {
		const calls = serve(() => Response.json({ features: [] }));
		const ctx = { key: '{}' } as CopernicusContext;
		await expect(
			operations.catalog.search.endpoint(ctx, {
				collections: ['sentinel-2-l2a'],
			}),
		).resolves.toEqual({ features: [] });
		expect(auth(calls[0]!.init)).toBeNull();
		await expect(
			operations.imagery.listCollections.endpoint(ctx, {}),
		).rejects.toThrow(AuthMissingError);
		expect(calls).toHaveLength(1);
	});
});

describe('replies', () => {
	test('waits for the milliseconds Sentinel Hub asks for', async () => {
		const sent: number[] = [];
		serve((url) => {
			if (isToken(url)) return token();
			sent.push(Date.now());
			return sent.length === 1
				? Response.json(
						{ error: { message: 'You have exceeded your rate limit' } },
						{ status: 429, headers: { 'Retry-After': '60' } },
					)
				: Response.json({ data: [] });
		});
		await expect(send(newKey(), grids)).resolves.toEqual({ data: [] });
		expect(sent).toHaveLength(2);
		const waited = sent[1]! - sent[0]!;
		// Timers can fire a millisecond early.
		expect(waited).toBeGreaterThanOrEqual(58);
		expect(waited).toBeLessThan(2000);
	});

	test('reports a long wait at once, in milliseconds', async () => {
		const calls = serve((url) =>
			isToken(url)
				? token()
				: Response.json(
						{},
						{ status: 429, headers: { 'Retry-After': '60000' } },
					),
		);
		const error = await failure(send(newKey(), grids));
		expect(error.retryAfter).toBe(60_000);
		expect(calls).toHaveLength(2);
	});

	test('reads geo+json and schema+json as JSON', async () => {
		const calls = serve(
			() =>
				new Response('{"features":[]}', {
					headers: { 'Content-Type': 'application/geo+json' },
				}),
		);
		await expect(
			send('{}', { host: 'stac', path: '/search', public: true }),
		).resolves.toEqual({ features: [] });
		expect(new Headers(calls[0]!.init.headers).get('Accept')).toContain('*/*');
	});

	test.each([
		[{ detail: { message: 'Invalid field: foo' } }, 'Invalid field: foo'],
		[{ detail: 'Method Not Allowed' }, 'Method Not Allowed'],
		[
			{ detail: [{ loc: ['query', 'start'], msg: 'invalid date' }] },
			'query.start invalid date',
		],
		[{ code: 'JobNotFound', message: 'No such job' }, 'No such job'],
		[{ code: 'NotFoundError', description: 'No collection' }, 'No collection'],
		[
			{
				error: {
					message: 'Invalid request',
					errors: [{ parameter: 'input->data', violation: 'must not be null' }],
				},
			},
			'Invalid request. input->data must not be null',
		],
	])('explains %j', async (body, message) => {
		serve(() => Response.json(body, { status: 400 }));
		const error = await failure(
			send('{}', { host: 'odata', path: '/Products', public: true }),
		);
		expect(error.message).toBe(`Copernicus 400: ${message}`);
	});

	test('keeps storage keys out of errors and results', async () => {
		const s3 = { url: 's3://b', accessKey: 'AKIA1', secretAccessKey: 'shh1' };
		serve((url) =>
			isToken(url)
				? token()
				: Response.json(
						{ error: { message: 'Bad key AKIA1 shh1' } },
						{ status: 400 },
					),
		);
		const error = await failure(
			send(newKey(), { ...grids, method: 'POST', body: { output: { s3 } } }),
		);
		expect(JSON.stringify(error) + error.message).not.toMatch(/AKIA1|shh1/);
		expect(withoutSecrets({ request: [{ s3 }] })).toEqual({
			request: [{ s3: { url: 's3://b' } }],
		});
	});

	test('keeps storage keys out of batch statistics errors', async () => {
		serve((url) =>
			isToken(url)
				? token()
				: Response.json(
						{ error: { message: 'Bad key AKIA2 shh2' } },
						{ status: 400 },
					),
		);
		const s3 = { url: 's3://b/x', accessKey: 'AKIA2', secretAccessKey: 'shh2' };
		const error = await failure(
			operations.batchStatistics.create.endpoint(
				{ key: newKey() } as CopernicusContext,
				{
					input: { features: { s3 }, data: [{ type: 'sentinel-2-l2a' }] },
					aggregation: {
						timeRange: {
							from: '2026-06-01T00:00:00Z',
							to: '2026-06-02T00:00:00Z',
						},
						aggregationInterval: { of: 'P1D' },
						evalscript: '//VERSION=3',
					},
					output: { s3 },
				},
			),
		);
		expect(error.message).toContain('[REDACTED]');
		expect(JSON.stringify(error) + error.message).not.toMatch(/AKIA2|shh2/);
	});

	test('refuses a reply that does not match', async () => {
		serve(() => Response.json({ unexpected: true }));
		await expect(
			operations.products.search.endpoint(
				{ key: '{}' } as CopernicusContext,
				{},
			),
		).rejects.toThrow('Unexpected Copernicus response');
	});
});

describe('requests', () => {
	const ctx = { key: '{}' } as CopernicusContext;
	const filterOf = async (
		args: Parameters<typeof operations.products.search.endpoint>[1],
	) => {
		const calls = serve(() => Response.json({ value: [] }));
		await operations.products.search.endpoint(ctx, args);
		return new URL(calls[0]!.url).searchParams.get('$filter');
	};

	test('quotes text in product filters', async () => {
		expect(await filterOf({ nameContains: "x') or contains(Name,'S1" })).toBe(
			"contains(Name,'x'') or contains(Name,''S1')",
		);
	});

	test('types attribute filters and keeps a raw filter apart', async () => {
		expect(
			await filterOf({
				bbox: [12, 41, 13, 42],
				attributes: [
					{ name: 'orbitNumber', op: 'gt', value: 5, type: 'Integer' },
				],
				online: true,
				filter: 'a eq 1 or b eq 2',
			}),
		).toBe(
			"OData.CSC.Intersects(area=geography'SRID=4326;POLYGON((12 41,13 41,13 42,12 42,12 41))') and Attributes/OData.CSC.IntegerAttribute/any(att:att/Name eq 'orbitNumber' and att/OData.CSC.IntegerAttribute/Value gt 5) and Online eq true and (a eq 1 or b eq 2)",
		);
	});

	test.each([
		{ bbox: [12, 41, 13, 42], point: { latitude: 1, longitude: 1 } },
		{ wkt: "POINT(1 1)') or (1 eq 1" },
		{ sensedFrom: 'yesterday' },
		{ limit: 5000 },
	])('refuses %j before sending', async (args) => {
		const calls = serve(() => Response.json({ value: [] }));
		await expect(
			operations.products.search.endpoint(ctx, args),
		).rejects.toThrow('Invalid Copernicus input');
		expect(calls).toHaveLength(0);
	});

	test('refuses a path that would change the route', async () => {
		const calls = serve(() => Response.json({}));
		await expect(
			operations.catalog.getCollection.endpoint(ctx, { collectionId: '..' }),
		).rejects.toThrow('Invalid Copernicus ID');
		expect(calls).toHaveLength(0);
	});

	test.each([
		['float' as const, '"lowEdge":-1.0,"highEdge":0.5,"bins":[0.0,1.0]'],
		['integer' as const, '"lowEdge":-1,"highEdge":0.5,"bins":[0,1]'],
	])(
		'writes %s histogram bounds the way Copernicus reads them',
		async (valueType, wire) => {
			const calls = serve((url) =>
				isToken(url) ? token() : Response.json({ data: [] }),
			);
			await operations.imagery.statistics.endpoint(
				{ key: newKey() } as CopernicusContext,
				{
					input: {
						bounds: { bbox: [12, 41, 13, 42] },
						data: [{ type: 'sentinel-2-l2a' }],
					},
					aggregation: {
						timeRange: {
							from: '2026-06-01T00:00:00Z',
							to: '2026-06-11T00:00:00Z',
						},
						aggregationInterval: { of: 'P1D' },
						evalscript: '//VERSION=3',
					},
					calculations: {
						default: {
							histograms: {
								default: {
									valueType,
									lowEdge: -1,
									highEdge: 0.5,
									bins: [0, 1],
								},
							},
						},
					},
				},
			);
			const { init } = calls.at(-1)!;
			expect(await (init.body as Blob).text()).toContain(wire);
			expect(new Headers(init.headers).get('Content-Type')).toBe(
				'application/json',
			);
		},
	);

	test('asks for an archive when a render has several outputs', async () => {
		const calls = serve((url) =>
			isToken(url)
				? token()
				: new Response('tar', {
						headers: { 'Content-Type': 'application/x-tar' },
					}),
		);
		const format = { type: 'image/png' as const };
		const file = await operations.imagery.render.endpoint(
			{ key: newKey() } as CopernicusContext,
			{
				input: {
					bounds: { bbox: [12, 41, 13, 42] },
					data: [{ type: 'sentinel-2-l2a' }],
				},
				output: {
					responses: [
						{ identifier: 'a', format },
						{ identifier: 'b', format },
					],
				},
				evalscript: '//VERSION=3',
			},
		);
		expect(new Headers(calls.at(-1)!.init.headers).get('Accept')).toBe(
			'application/tar',
		);
		expect(file.filename).toBe('copernicus-image.tar');
	});
});

describe('plugin', () => {
	type Build = NonNullable<ReturnType<typeof copernicus>['keyBuilder']>;
	const build = (
		options: Parameters<typeof copernicus>[0],
		ctx: {
			id?: string | null;
			secret?: string | null;
			tenantId?: string;
			explicit?: boolean;
		},
	) => {
		const plugin = copernicus(options);
		return plugin.keyBuilder!(
			{
				authType: 'api_key',
				options: plugin.options,
				tenantId: ctx.tenantId ?? 'default',
				hasExplicitAccount: ctx.explicit ?? false,
				keys: {
					get_client_id: async () => ctx.id ?? null,
					get_api_key: async () => ctx.secret ?? null,
				},
				// keyBuilder reads only these fields. The full context needs a database and an
				// encryption key, which would test the SDK's key store and not this plugin.
			} as unknown as Parameters<Build>[0],
			'endpoint',
		);
	};
	const options = { clientId: 'option-id', key: 'option-secret' };

	test('prefers the stored client', async () => {
		expect(JSON.parse(await build(options, { id: 'a', secret: 'b' }))).toEqual({
			clientId: 'a',
			clientSecret: 'b',
		});
	});

	test('uses the options only for the implicit default account', async () => {
		expect(JSON.parse(await build(options, {}))).toEqual({
			clientId: 'option-id',
			clientSecret: 'option-secret',
		});
		expect(await build(options, { tenantId: 'acme' })).toBe('{}');
		expect(await build(options, { explicit: true })).toBe('{}');
		expect(await build(options, { id: 'a' })).toBe('{}');
	});

	test('retries a failed read and never a write or a spent limit', async () => {
		const failed = (method: 'GET' | 'POST', status: number) =>
			new ApiError(
				{ method, url: '/x' },
				{ url: '/x', ok: false, status, statusText: '', body: {} },
				'failed',
			);
		const { SERVER_ERROR, RATE_LIMIT_ERROR } = errorHandlers;
		expect(SERVER_ERROR.match(failed('GET', 503))).toBe(true);
		expect(await SERVER_ERROR.handler(failed('GET', 503))).toMatchObject({
			maxRetries: 2,
		});
		expect(await SERVER_ERROR.handler(failed('POST', 503))).toEqual({
			maxRetries: 0,
		});
		expect(RATE_LIMIT_ERROR.match(failed('GET', 429))).toBe(true);
		expect(await RATE_LIMIT_ERROR.handler()).toEqual({ maxRetries: 0 });
	});
});

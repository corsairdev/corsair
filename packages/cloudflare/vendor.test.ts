import { ApiError } from 'corsair/http';
import { cloudflareDefaultAccountId, resolveCloudflareTarget } from './auth';
import {
	cloudflareErrorMessage,
	cloudflareErrorsText,
	cloudflareRequestUrl,
} from './client';
import {
	cloudflareEndpointMeta,
	cloudflareEndpointsNested,
} from './endpoints/catalog';
import { cloudflareManifestOperation } from './endpoints/manifest';
import { customerMapKeys } from './endpoints/openapi-schema';
import { unwrapEnvelope } from './endpoints/operations';
import type {
	CloudflareContext,
	WorkersUploadInput,
	ZonesListResponse,
} from './index';
import { cloudflare } from './index';
import { matchCloudflareTenantWebhook } from './webhooks/tenant-matcher';

// Cloudflare specifics, through the real client and core transport; only fetch is fake.

const KEY = 'cf_test_token_value';
const ACCOUNT = '023e105f4ecef8ad9ca31a8372d0c353';
const ZONE = '9a7806061c88ada191ed06f989cc3dac';
const BASE = 'https://api.cloudflare.com/client/v4';

type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is a JSON string, a FormData or a Blob.
	body: unknown;
};

let calls: Captured[] = [];

function reply(
	status: number,
	// `unknown` because each case answers its own body.
	body: unknown,
	contentType = 'application/json',
) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const headers: Record<string, string> = {};
		new Headers(init?.headers).forEach((value, key) => {
			headers[key] = value;
		});
		calls.push({
			url: String(input),
			method: init?.method ?? 'GET',
			headers,
			body: init?.body,
		});
		const payload =
			body instanceof Uint8Array
				? body
				: typeof body === 'string'
					? body
					: JSON.stringify(body);
		return new Response(payload, {
			status,
			headers: { 'content-type': contentType },
		});
	});
}

// `unknown` because the result is any JSON value.
function ok(result: unknown, resultInfo?: unknown) {
	return {
		success: true,
		errors: [],
		messages: [],
		result,
		...(resultInfo === undefined ? {} : { result_info: resultInfo }),
	};
}

type Db = Record<
	string,
	{
		upsertByEntityId: jest.Mock;
		deleteByEntityId: jest.Mock;
	}
>;

function makeDb(): Db {
	const db: Db = {};
	for (const name of [
		'zones',
		'dnsRecords',
		'workerScripts',
		'workerRoutes',
		'rulesets',
	]) {
		db[name] = {
			upsertByEntityId: jest.fn().mockResolvedValue(undefined),
			deleteByEntityId: jest.fn().mockResolvedValue(undefined),
		};
	}
	return db;
}

function ctx(
	options: Record<string, string> = {},
	storedAccount: string | null = ACCOUNT,
	db: Db = {},
	key = KEY,
): CloudflareContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key,
		options,
		keys: {
			get_api_key: () => Promise.resolve(key),
			get_account_id: () => Promise.resolve(storedAccount),
		},
		db,
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as CloudflareContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: CloudflareContext, input: unknown) => Promise<unknown>;

function endpoint(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = cloudflareEndpointsNested;
	for (const part of id.split('.')) {
		node = (node as Record<string, unknown>)[part];
	}
	if (typeof node !== 'function') throw new Error(`no endpoint ${id}`);
	return node as AnyEndpoint;
}

beforeEach(() => {
	calls = [];
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('names', () => {
	it('keeps every operation name of the hand-written plugin (0.1.x)', () => {
		const legacy: Array<[string, string, string]> = [
			['zones.list', 'GET', '/zones'],
			['zones.get', 'GET', '/zones/{zone_id}'],
			['zones.create', 'POST', '/zones'],
			['zones.edit', 'PATCH', '/zones/{zone_id}'],
			['zones.delete', 'DELETE', '/zones/{zone_id}'],
			['dns.list', 'GET', '/zones/{zone_id}/dns_records'],
			['dns.get', 'GET', '/zones/{zone_id}/dns_records/{dns_record_id}'],
			['dns.create', 'POST', '/zones/{zone_id}/dns_records'],
			['dns.edit', 'PATCH', '/zones/{zone_id}/dns_records/{dns_record_id}'],
			['dns.delete', 'DELETE', '/zones/{zone_id}/dns_records/{dns_record_id}'],
			['workers.scripts.list', 'GET', '/accounts/{account_id}/workers/scripts'],
			[
				'workers.scripts.get',
				'GET',
				'/accounts/{account_id}/workers/scripts/{script_name}',
			],
			[
				'workers.scripts.upload',
				'PUT',
				'/accounts/{account_id}/workers/scripts/{script_name}',
			],
			[
				'workers.scripts.delete',
				'DELETE',
				'/accounts/{account_id}/workers/scripts/{script_name}',
			],
			['workers.routes.list', 'GET', '/zones/{zone_id}/workers/routes'],
			[
				'workers.routes.get',
				'GET',
				'/zones/{zone_id}/workers/routes/{route_id}',
			],
			['workers.routes.create', 'POST', '/zones/{zone_id}/workers/routes'],
			[
				'workers.routes.edit',
				'PUT',
				'/zones/{zone_id}/workers/routes/{route_id}',
			],
			[
				'workers.routes.delete',
				'DELETE',
				'/zones/{zone_id}/workers/routes/{route_id}',
			],
			[
				'rulesets.list',
				'GET',
				'/{account_or_zone}/{account_or_zone_id}/rulesets',
			],
			[
				'rulesets.get',
				'GET',
				'/{account_or_zone}/{account_or_zone_id}/rulesets/{ruleset_id}',
			],
			[
				'rulesets.create',
				'POST',
				'/{account_or_zone}/{account_or_zone_id}/rulesets',
			],
			[
				'rulesets.update',
				'PUT',
				'/{account_or_zone}/{account_or_zone_id}/rulesets/{ruleset_id}',
			],
			[
				'rulesets.delete',
				'DELETE',
				'/{account_or_zone}/{account_or_zone_id}/rulesets/{ruleset_id}',
			],
		];
		for (const [id, method, path] of legacy) {
			const operation = cloudflareManifestOperation(id);
			expect([id, operation?.method, operation?.path]).toEqual([
				id,
				method,
				path,
			]);
		}
	});

	it('covers every operation of the deprecated cloudflareapikey plugin', () => {
		// cloudflareapikey name -> this plugin's operation, same method and route.
		const mapped: Array<[string, string, string, string]> = [
			['zones.list', 'zones.list', 'GET', '/zones'],
			['zones.get', 'zones.get', 'GET', '/zones/{zone_id}'],
			['zones.update', 'zones.edit', 'PATCH', '/zones/{zone_id}'],
			['zones.delete', 'zones.delete', 'DELETE', '/zones/{zone_id}'],
			[
				'zones.rerunActivationCheck',
				'zones.rerunActivationCheck',
				'PUT',
				'/zones/{zone_id}/activation_check',
			],
			['dns.list', 'dns.list', 'GET', '/zones/{zone_id}/dns_records'],
			['dns.create', 'dns.create', 'POST', '/zones/{zone_id}/dns_records'],
			[
				'dns.overwrite',
				'dns.update',
				'PUT',
				'/zones/{zone_id}/dns_records/{dns_record_id}',
			],
			[
				'dns.delete',
				'dns.delete',
				'DELETE',
				'/zones/{zone_id}/dns_records/{dns_record_id}',
			],
			['dnssec.update', 'dnssec.edit', 'PATCH', '/zones/{zone_id}/dnssec'],
			['dnssec.delete', 'dnssec.delete', 'DELETE', '/zones/{zone_id}/dnssec'],
			[
				'lockdowns.create',
				'firewall.lockdowns.create',
				'POST',
				'/zones/{zone_id}/firewall/lockdowns',
			],
			[
				'lockdowns.get',
				'firewall.lockdowns.get',
				'GET',
				'/zones/{zone_id}/firewall/lockdowns/{lock_downs_id}',
			],
			[
				'lockdowns.update',
				'firewall.lockdowns.update',
				'PUT',
				'/zones/{zone_id}/firewall/lockdowns/{lock_downs_id}',
			],
			[
				'rulesets.get',
				'rulesets.get',
				'GET',
				'/{account_or_zone}/{account_or_zone_id}/rulesets/{ruleset_id}',
			],
			[
				'rulesets.create',
				'rulesets.create',
				'POST',
				'/{account_or_zone}/{account_or_zone_id}/rulesets',
			],
			[
				'rulesets.update',
				'rulesets.update',
				'PUT',
				'/{account_or_zone}/{account_or_zone_id}/rulesets/{ruleset_id}',
			],
			[
				'rulesets.delete',
				'rulesets.delete',
				'DELETE',
				'/{account_or_zone}/{account_or_zone_id}/rulesets/{ruleset_id}',
			],
			[
				'rulesets.createRule',
				'rulesets.rules.create',
				'POST',
				'/{account_or_zone}/{account_or_zone_id}/rulesets/{ruleset_id}/rules',
			],
			[
				'rulesets.updateRule',
				'rulesets.rules.edit',
				'PATCH',
				'/{account_or_zone}/{account_or_zone_id}/rulesets/{ruleset_id}/rules/{rule_id}',
			],
			[
				'rulesets.deleteRule',
				'rulesets.rules.delete',
				'DELETE',
				'/{account_or_zone}/{account_or_zone_id}/rulesets/{ruleset_id}/rules/{rule_id}',
			],
			[
				'rulesets.getEntrypointVersion',
				'rulesets.phases.entrypoint.versions.get',
				'GET',
				'/{account_or_zone}/{account_or_zone_id}/rulesets/phases/{ruleset_phase}/entrypoint/versions/{ruleset_version}',
			],
			[
				'cache.getRegionalTieredCache',
				'cache.regionalTieredCache.get',
				'GET',
				'/zones/{zone_id}/cache/regional_tiered_cache',
			],
			['ips.get', 'ips.get', 'GET', '/ips'],
			[
				's3.upload',
				'r2.buckets.objects.upload',
				'PUT',
				'/accounts/{account_id}/r2/buckets/{bucket_name}/objects/{object_key}',
			],
		];
		expect(mapped).toHaveLength(25);
		for (const [old, id, method, path] of mapped) {
			const operation = cloudflareManifestOperation(id);
			expect([old, operation?.method, operation?.path]).toEqual([
				old,
				method,
				path,
			]);
		}
	});
});

describe('envelope', () => {
	it('returns result, { result, result_info } or { success } by route', () => {
		expect(unwrapEnvelope('result', ok({ id: 'a' }))).toEqual({ id: 'a' });
		expect(unwrapEnvelope('result', ok(null))).toBeNull();
		expect(
			unwrapEnvelope('paged', ok([{ id: 'a' }], { page: 2, count: 1 })),
		).toEqual({
			result: [{ id: 'a' }],
			result_info: { page: 2, count: 1 },
		});
		expect(unwrapEnvelope('paged', ok([]))).toEqual({
			result: [],
			result_info: null,
		});
		expect(unwrapEnvelope('success', ok(null))).toEqual({ success: true });
		expect(unwrapEnvelope('success', ok({ id: 'x' }))).toEqual({
			success: true,
			result: { id: 'x' },
		});
		// A route without the envelope (Workers AI, SQL) answers its own JSON.
		expect(unwrapEnvelope(undefined, { rows: [] })).toEqual({ rows: [] });
	});

	it('unwraps a list and keeps its paging info', async () => {
		reply(
			200,
			ok([{ id: ZONE, name: 'example.com' }], {
				page: 1,
				per_page: 5,
				total_pages: 3,
				count: 1,
				total_count: 11,
			}),
		);
		const result = await endpoint('zones.list')(ctx(), {
			page: 1,
			per_page: 5,
		});
		expect(result).toEqual({
			result: [{ id: ZONE, name: 'example.com' }],
			result_info: {
				page: 1,
				per_page: 5,
				total_pages: 3,
				count: 1,
				total_count: 11,
			},
		});
		const url = new URL(String(calls[0]?.url));
		expect(url.pathname).toBe('/client/v4/zones');
		expect(url.searchParams.get('page')).toBe('1');
		expect(url.searchParams.get('per_page')).toBe('5');
	});

	it('passes a cursor back for cursor-paged lists', async () => {
		reply(200, ok([], { cursor: 'next-123', per_page: 20 }));
		const result = (await endpoint('rulesets.list')(ctx(), {
			zone_id: ZONE,
			cursor: 'abc',
		})) as { result_info: { cursor: string } };
		expect(result.result_info.cursor).toBe('next-123');
		expect(new URL(String(calls[0]?.url)).searchParams.get('cursor')).toBe(
			'abc',
		);
	});

	it("treats a 2xx success: false as an error with Cloudflare's codes", async () => {
		reply(200, {
			success: false,
			errors: [{ code: 81057, message: 'Record already exists.' }],
			messages: [],
			result: null,
		});
		const error = await endpoint('dns.create')(ctx(), {
			zone_id: ZONE,
			type: 'A',
			name: 'www.example.com',
			content: '203.0.113.10',
		}).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).message).toBe(
			'Cloudflare 200: [81057] Record already exists.',
		);
		expect(JSON.stringify((error as ApiError).request)).not.toContain(KEY);
		expect(JSON.stringify((error as ApiError).request)).not.toContain(
			'203.0.113.10',
		);
	});
});

describe('errors', () => {
	it('shows codes, messages and the error chain', () => {
		expect(
			cloudflareErrorsText([
				{ code: 10000, message: 'Authentication error' },
				{
					code: 1004,
					message: 'DNS Validation Error',
					error_chain: [
						{
							code: 9005,
							message: 'Content for A record must be a valid IPv4 address.',
						},
					],
				},
			]),
		).toBe(
			'[10000] Authentication error; [1004] DNS Validation Error ([9005] Content for A record must be a valid IPv4 address.)',
		);
		expect(
			cloudflareErrorMessage(403, 'Forbidden', {
				success: false,
				errors: [{ code: 10000, message: 'Authentication error' }],
			}),
		).toBe('Cloudflare 403: [10000] Authentication error');
		expect(cloudflareErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'Cloudflare 502: Bad Gateway',
		);
	});

	it('keeps the status for the error handlers and scrubs the sent record', async () => {
		reply(400, {
			success: false,
			errors: [
				{
					code: 9005,
					message: 'Content for A record 203.0.113.999 is invalid',
				},
			],
			messages: [],
		});
		const error = (await endpoint('dns.create')(ctx(), {
			zone_id: ZONE,
			type: 'A',
			name: 'www.example.com',
			content: '203.0.113.999',
		}).catch((e: unknown) => e)) as ApiError;
		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(400);
		expect(error.message).toContain('[9005]');
		expect(error.message).not.toContain('203.0.113.999');
		expect(error.url).toBe(`${BASE}/zones/{zone_id}/dns_records`);
	});
});

describe('account and zone', () => {
	it('fills account_id from the connected account', async () => {
		reply(200, ok([]));
		await endpoint('workers.scripts.list')(ctx(), {});
		expect(new URL(String(calls[0]?.url)).pathname).toBe(
			`/client/v4/accounts/${ACCOUNT}/workers/scripts`,
		);
	});

	it('prefers an explicit account_id, then the accountId option', async () => {
		reply(200, ok([]));
		await endpoint('workers.scripts.list')(ctx(), {
			account_id: 'aaaabbbbccccddddeeeeffff00001111',
		});
		await endpoint('workers.scripts.list')(
			ctx({ accountId: 'ffffeeeeddddccccbbbbaaaa00001111' }),
			{},
		);
		expect(new URL(String(calls[0]?.url)).pathname).toContain(
			'/accounts/aaaabbbbccccddddeeeeffff00001111/',
		);
		expect(new URL(String(calls[1]?.url)).pathname).toContain(
			'/accounts/ffffeeeeddddccccbbbbaaaa00001111/',
		);
	});

	it('asks for an account id when none is set and the token reaches no account', async () => {
		reply(200, ok([]));
		await expect(
			endpoint('workers.scripts.list')(ctx({}, null), {}),
		).rejects.toThrow(/account_id is not set/);
		// Only the account lookup went out.
		expect(calls.map((c) => new URL(c.url).pathname)).toEqual([
			'/client/v4/accounts',
		]);
		await expect(
			cloudflareDefaultAccountId({ options: { accountId: '../x' } }),
		).rejects.toThrow(/account id/);
	});

	it('sends account-or-zone routes to the zone when zone_id is given', async () => {
		reply(200, ok([]));
		await endpoint('rulesets.list')(ctx(), { zone_id: ZONE });
		await endpoint('rulesets.list')(ctx(), {
			account_id: 'aaaabbbbccccddddeeeeffff00001111',
		});
		await endpoint('rulesets.list')(ctx(), {});
		expect(calls.map((c) => new URL(c.url).pathname)).toEqual([
			`/client/v4/zones/${ZONE}/rulesets`,
			'/client/v4/accounts/aaaabbbbccccddddeeeeffff00001111/rulesets',
			`/client/v4/accounts/${ACCOUNT}/rulesets`,
		]);
	});
});

describe('auth', () => {
	it('sends API tokens and OAuth access tokens as bearer tokens', async () => {
		reply(200, ok({ id: 'tok', status: 'active' }));
		await endpoint('user.tokens.verify')(
			ctx({}, ACCOUNT, {}, 'eyJhbGciOiJSUzI1NiJ9.e30.c2ln'),
			{},
		);
		await endpoint('accounts.tokens.verify')(
			ctx({}, ACCOUNT, {}, 'cfat_account_token'),
			{},
		);
		expect(calls[0]?.headers.authorization).toBe(
			'Bearer eyJhbGciOiJSUzI1NiJ9.e30.c2ln',
		);
		expect(new URL(String(calls[0]?.url)).pathname).toBe(
			'/client/v4/user/tokens/verify',
		);
		expect(calls[1]?.headers.authorization).toBe('Bearer cfat_account_token');
		expect(new URL(String(calls[1]?.url)).pathname).toBe(
			`/client/v4/accounts/${ACCOUNT}/tokens/verify`,
		);
	});

	it('uses a Pages upload token instead of the API token where the route takes one', async () => {
		reply(200, ok([]));
		await endpoint('pages.assets.checkMissing')(ctx(), {
			upload_token: 'pages.upload.jwt',
			hashes: ['0123456789abcdef0123456789abcdef'],
		});
		expect(calls[0]?.headers.authorization).toBe('Bearer pages.upload.jwt');
	});

	it('only sends calls to the v4 API or a K2 stream host', async () => {
		await expect(
			resolveCloudflareTarget({ key: KEY }, 'evil.example.com'),
		).rejects.toThrow(/unknown API host/);
		const target = await resolveCloudflareTarget(
			{ key: KEY },
			'abc123.k2.cloudflarestorage.com',
		);
		expect(target.base).toBe('https://abc123.k2.cloudflarestorage.com');
		reply(200, {});
		await expect(
			endpoint('k2.subscriptions.list')(ctx(), { stream_id: 'evil.com/x' }),
		).rejects.toThrow(/Invalid input/);
		expect(calls).toHaveLength(0);
	});
});

describe('bodies', () => {
	it('uploads Worker modules as parts named by file name', async () => {
		reply(200, ok({ id: 'my-worker' }));
		await endpoint('workers.scripts.upload')(ctx(), {
			script_name: 'my-worker',
			metadata: { main_module: 'index.js', compatibility_date: '2026-11-01' },
			files: [
				{
					base64: Buffer.from(
						'export default { fetch() { return new Response("hi") } }',
					).toString('base64'),
					filename: 'index.js',
					contentType: 'application/javascript+module',
				},
			],
		});
		const form = calls[0]?.body as FormData;
		expect(form).toBeInstanceOf(FormData);
		expect(JSON.parse(String(form.get('metadata')))).toEqual({
			main_module: 'index.js',
			compatibility_date: '2026-11-01',
		});
		const part = form.get('index.js') as File;
		expect(part.name).toBe('index.js');
		expect(part.type).toBe('application/javascript+module');
		expect(form.get('files')).toBeNull();
		expect(calls[0]?.method).toBe('PUT');
	});

	it('still takes the older { script_content, bindings } upload input', async () => {
		reply(200, ok({ id: 'legacy-worker' }));
		await endpoint('workers.scripts.upload')(ctx(), {
			script_name: 'legacy-worker',
			script_content:
				'addEventListener("fetch", (e) => e.respondWith(new Response("ok")))',
			bindings: [{ type: 'plain_text', name: 'GREETING', text: 'hi' }],
		});
		const form = calls[0]?.body as FormData;
		expect(JSON.parse(String(form.get('metadata')))).toEqual({
			body_part: 'script',
			bindings: [{ type: 'plain_text', name: 'GREETING', text: 'hi' }],
		});
		await expect((form.get('script') as File).text()).resolves.toContain(
			'addEventListener',
		);
	});

	it('uploads an R2 object as the raw body with its own content type', async () => {
		reply(200, ok({ key: 'notes/hello.txt', size: '5' }));
		await endpoint('r2.buckets.objects.upload')(ctx(), {
			bucket_name: 'example-bucket',
			object_key: 'notes/hello.txt',
			file: {
				base64: Buffer.from('hello').toString('base64'),
				filename: 'hello.txt',
				contentType: 'text/plain',
			},
		});
		const body = calls[0]?.body as Blob;
		expect(body).toBeInstanceOf(Blob);
		await expect(body.text()).resolves.toBe('hello');
		expect(calls[0]?.headers['content-type']).toBe('text/plain');
		expect(decodeURIComponent(new URL(String(calls[0]?.url)).pathname)).toBe(
			`/client/v4/accounts/${ACCOUNT}/r2/buckets/example-bucket/objects/notes/hello.txt`,
		);
	});

	it('downloads an R2 object as a file', async () => {
		reply(200, new Uint8Array([104, 105]), 'application/octet-stream');
		const file = (await endpoint('r2.buckets.objects.get')(ctx(), {
			bucket_name: 'example-bucket',
			object_key: 'hello.txt',
		})) as { contentBase64?: string; byteLength: number };
		expect(file.byteLength).toBe(2);
		expect(Buffer.from(String(file.contentBase64), 'base64').toString()).toBe(
			'hi',
		);
	});

	it('sends SQL as a raw text body', async () => {
		reply(200, { meta: [], data: [], rows: 0 });
		await endpoint('analyticsEngine.sql.create')(ctx(), {
			body: 'SELECT 1',
		}).catch(() => undefined);
		const body = calls[0]?.body as Blob;
		await expect(body.text()).resolves.toBe('SELECT 1');
		expect(calls[0]?.headers['content-type']).toBe('text/plain');
	});

	it('purges the cache by URL (destructive)', async () => {
		reply(200, ok({ id: ZONE }));
		await endpoint('cache.purge')(ctx(), {
			zone_id: ZONE,
			files: ['https://example.com/a.css'],
		});
		expect(JSON.parse(String(calls[0]?.body))).toEqual({
			files: ['https://example.com/a.css'],
		});
		expect(cloudflareEndpointMeta['cache.purge'].riskLevel).toBe('destructive');
	});
});

describe('live-run fixes', () => {
	it('returns the created Turnstile widget, not a page', async () => {
		reply(
			200,
			ok({ sitekey: '0x4AAF00AAAABn0R22HWm-YUc', name: 'w' }, { page: 1 }),
		);
		const widget = (await endpoint('turnstile.widgets.create')(ctx(), {
			name: 'w',
			domains: ['example.com'],
			mode: 'managed',
		})) as { sitekey: string };
		expect(widget.sitekey).toBe('0x4AAF00AAAABn0R22HWm-YUc');
	});

	it('creates a ruleset without the server-assigned ids', async () => {
		reply(
			200,
			ok({
				id: '2f2feab2026849078ba485f918791bdc',
				name: 'n',
				kind: 'zone',
				phase: 'http_request_dynamic_redirect',
				rules: [],
			}),
		);
		await endpoint('rulesets.create')(ctx(), {
			zone_id: ZONE,
			name: 'n',
			kind: 'zone',
			phase: 'http_request_dynamic_redirect',
			rules: [
				{
					expression: 'true',
					action: 'redirect',
					action_parameters: {
						from_value: { target_url: { value: 'https://example.com/' } },
					},
				},
			],
		});
		expect(JSON.parse(String(calls[0]?.body)).rules[0]).not.toHaveProperty(
			'id',
		);
	});

	it('reads the BIND export sent as application/octet-stream', async () => {
		reply(
			200,
			'www.example.com. 300 IN A 203.0.113.10\n',
			'application/octet-stream',
		);
		const exported = (await endpoint('dns.export.get')(ctx(), {
			zone_id: ZONE,
		})) as { text: string };
		expect(exported.text).toContain('IN A');
	});

	it('parses application/scim+json answers', async () => {
		reply(
			200,
			JSON.stringify({
				schemas: ['urn:ietf:params:scim:api:messages:2.0:ListResponse'],
				Resources: [],
			}),
			'application/scim+json',
		);
		const config = (await endpoint('scim.v2.schemas.get')(ctx(), {})) as {
			Resources: unknown[];
		};
		expect(config.Resources).toEqual([]);
	});

	it('unwraps an envelope the spec leaves undocumented', async () => {
		reply(200, ok([{ id: 1 }]));
		await expect(
			endpoint('cloudforceOne.events.categories.list')(ctx(), {}),
		).resolves.toEqual([{ id: 1 }]);
	});

	it('turns a 2xx "could not find" failure into a 404', async () => {
		reply(200, {
			success: false,
			errors: [
				{
					code: 10003,
					message:
						'could not find entrypoint ruleset in the http_request_cloud_connector phase',
				},
			],
			messages: [],
			result: null,
		});
		const error = (await endpoint('zones.cloudConnector.rules.list')(ctx(), {
			zone_id: ZONE,
		}).catch((e: unknown) => e)) as ApiError;
		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(404);
	});
});

describe('review fixes', () => {
	it('returns the TUS upload URL stream.create sends in Location', async () => {
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
			calls.push({
				url: String(input),
				method: init?.method ?? 'GET',
				headers: {},
				body: init?.body,
			});
			return new Response(null, {
				status: 201,
				headers: {
					location: 'https://upload.videodelivery.net/tus/abc',
					'stream-media-id': 'abc',
				},
			});
		});
		const created = await endpoint('stream.create')(ctx(), {
			tus_resumable: '1.0.0',
			upload_length: 1024,
		});
		expect(created).toEqual({
			success: true,
			location: 'https://upload.videodelivery.net/tus/abc',
			stream_media_id: 'abc',
		});
		expect(calls[0]?.method).toBe('POST');
	});

	it("keeps Cloudflare's Retry-After when stream.create is rate limited", async () => {
		jest.spyOn(globalThis, 'fetch').mockImplementation(
			async () =>
				new Response(JSON.stringify({ success: false, errors: [] }), {
					status: 429,
					headers: { 'retry-after': '120' },
				}),
		);
		await expect(
			endpoint('stream.create')(ctx(), {
				tus_resumable: '1.0.0',
				upload_length: 1024,
			}),
		).rejects.toMatchObject({ status: 429, retryAfter: 120_000 });
	});

	it('sends the assets upload session JWT as the bearer token', async () => {
		reply(201, ok({ jwt: 'completion-token' }));
		await endpoint('workers.assets.upload')(ctx(), {
			upload_token: 'assets.session.jwt',
			base64: true,
		});
		expect(calls[0]?.headers.authorization).toBe('Bearer assets.session.jwt');
	});

	it('sends a Workers AI run once: its 429 can be the spent daily quota', async () => {
		reply(429, {
			success: false,
			errors: [{ code: 3036, message: 'daily allocation exhausted' }],
		});
		const error = (await endpoint('ai.run')(ctx(), {
			model_name: '@cf/meta/llama-3.1-8b-instruct',
			prompt: 'hi',
		}).catch((e: unknown) => e)) as ApiError;
		expect(error.status).toBe(429);
		expect(calls).toHaveLength(1);
	});

	it('keeps the saved ruleset after a dry-run delete', async () => {
		const db = makeDb();
		reply(200, ok(null));
		await endpoint('rulesets.delete')(ctx({}, ACCOUNT, db), {
			zone_id: ZONE,
			ruleset_id: '2f2feab2026849078ba485f918791bdc',
			dry_run: true,
		}).catch(() => undefined);
		expect(db.rulesets?.deleteByEntityId).not.toHaveBeenCalled();
	});

	it("drops Cloudflare's free text from errors on raw SQL bodies", async () => {
		reply(400, {
			success: false,
			errors: [
				{ code: 7400, message: "unknown column near 'ada@example.com'" },
			],
		});
		const error = (await endpoint('analyticsEngine.sql.create')(ctx(), {
			body: "SELECT * FROM events WHERE email = 'ada@example.com'",
		}).catch((e: unknown) => e)) as ApiError;
		expect(error.status).toBe(400);
		expect(error.message).toContain('[7400]');
		expect(error.message).not.toContain('ada@example.com');
		expect(JSON.stringify(error.body)).not.toContain('ada@example.com');
	});

	it('collects 150,000 metadata keys of a bulk write without a RangeError', () => {
		const schema = {
			type: 'object',
			properties: {
				body: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							metadata: { type: 'object', additionalProperties: {} },
						},
					},
				},
			},
		};
		const metadata = Object.fromEntries(
			Array.from({ length: 15 }, (_, i) => [`k${i}`, 'v']),
		);
		const body = Array.from({ length: 10_000 }, () => ({ metadata }));
		expect(customerMapKeys(schema, { body })).toHaveLength(150_000);
	});

	it('sends K2 data-plane calls to the stream host', async () => {
		reply(200, { results: [] });
		await endpoint('k2.produce')(ctx(), {
			stream_id: 'abc123',
			records: [{ content: 'e30=' }],
		}).catch(() => undefined);
		expect(new URL(String(calls[0]?.url)).host).toBe(
			'abc123.k2.cloudflarestorage.com',
		);
		expect(cloudflareEndpointMeta['k2.produce'].description).toContain(
			'<stream_id>',
		);
	});

	it('fills a route of many braces in linear time', () => {
		const started = Date.now();
		cloudflareRequestUrl(BASE, {
			method: 'GET',
			path: `/${'{'.repeat(50_000)}`,
		});
		expect(Date.now() - started).toBeLessThan(200);
	});

	it('asks a BYO OAuth client only for the scopes it is registered with', () => {
		expect(
			cloudflare({ oauthScopes: ['dns.read', 'offline_access'] }).oauthConfig
				?.scopes,
		).toEqual(['dns.read', 'offline_access']);
	});

	it('keeps the old named endpoint types', () => {
		const legacy: WorkersUploadInput = {
			script_name: 'w',
			script_content: 'x',
		};
		const zones: ZonesListResponse = { result: [] };
		expect([legacy.script_name, zones.result]).toEqual(['w', []]);
	});
});

describe('risk levels', () => {
	it('marks spending, credentials, purges and AI runs destructive', () => {
		for (const id of [
			'cache.purge',
			'zones.delete',
			'user.tokens.create',
			'accounts.tokens.value.update',
			'turnstile.widgets.rotateSecret',
			'billing.invoices.pay',
			'accounts.registrar.registrations.create',
			'ai.run',
			'd1.database.query',
			'kv.namespaces.bulk.delete',
			'aiGateway.loggingState.edit',
			'dataSecurity.posture.webhooks.evaluate',
			'dataSecurity.posture.webhooks.evaluateByWebhookId',
			'r2.buckets.jobs.create',
		] as const) {
			expect([id, cloudflareEndpointMeta[id].riskLevel]).toEqual([
				id,
				'destructive',
			]);
		}
		expect(cloudflareEndpointMeta['zones.list'].riskLevel).toBe('read');
		expect(cloudflareEndpointMeta['dns.create'].riskLevel).toBe('write');
		expect(cloudflareEndpointMeta['analytics.sql.query'].riskLevel).toBe(
			'read',
		);
	});
});

describe('database', () => {
	it('saves zones and DNS records it reads, and removes what it deletes', async () => {
		const db = makeDb();
		reply(
			200,
			ok([{ id: ZONE, name: 'example.com', status: 'active' }], { page: 1 }),
		);
		await endpoint('zones.list')(ctx({}, ACCOUNT, db), {});
		expect(db.zones?.upsertByEntityId).toHaveBeenCalledWith(
			ZONE,
			expect.objectContaining({ id: ZONE, name: 'example.com' }),
		);
		jest.restoreAllMocks();
		reply(200, ok({ id: 'rec1' }));
		await endpoint('dns.delete')(ctx({}, ACCOUNT, db), {
			zone_id: ZONE,
			dns_record_id: 'rec1',
		});
		expect(db.dnsRecords?.deleteByEntityId).toHaveBeenCalledWith('rec1');
	});

	it('saves zone rulesets but not account rulesets', async () => {
		const db = makeDb();
		reply(
			200,
			ok(
				[
					{
						id: 'rs1',
						name: 'r',
						kind: 'zone',
						phase: 'http_request_firewall_custom',
					},
				],
				{},
			),
		);
		await endpoint('rulesets.list')(ctx({}, ACCOUNT, db), { zone_id: ZONE });
		await endpoint('rulesets.list')(ctx({}, ACCOUNT, db), {});
		expect(db.rulesets?.upsertByEntityId).toHaveBeenCalledTimes(1);
		expect(db.rulesets?.upsertByEntityId).toHaveBeenCalledWith(
			'rs1',
			expect.objectContaining({ zone_id: ZONE }),
		);
	});
});

describe('webhooks', () => {
	it('matches notification webhooks to the account', () => {
		const match = matchCloudflareTenantWebhook({
			headers: {},
			body: { account_id: ACCOUNT, alert_type: 'universal_ssl_event_type' },
		} as unknown as Parameters<typeof matchCloudflareTenantWebhook>[0]);
		expect(match).toEqual({ linkType: 'account_id', externalId: ACCOUNT });
	});
});

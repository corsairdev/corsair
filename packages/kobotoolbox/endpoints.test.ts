import assert from 'node:assert/strict';
import { ApiError } from 'corsair/http';
import { KOBOTOOLBOX_API_BASE, kobotoolboxErrorMessage } from './client';
import { kobotoolboxEndpointsNested } from './endpoints/catalog';
import {
	kobotoolboxDefinitions,
	kobotoolboxOperations,
} from './endpoints/manifest';
import { queryValue } from './endpoints/operations';
import type { KoboToolboxContext, KoboToolboxPluginOptions } from './index';

// Every call goes through the real client and core transport; only fetch is fake.

type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is a JSON string.
	body: unknown;
};

let calls: Captured[] = [];

function reply(
	status: number,
	// `unknown` because each case answers its own JSON body.
	body: unknown,
	contentType = 'application/json',
) {
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async (input, init) => {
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
					: body === undefined
						? null
						: typeof body === 'string' && contentType !== 'application/json'
							? body
							: JSON.stringify(body);
			return new Response(payload, {
				status,
				headers: body === undefined ? {} : { 'content-type': contentType },
			});
		});
}

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

const KEY = 'mock-kobotoolbox-key';

function ctx(
	options: Partial<KoboToolboxPluginOptions> = {},
	storedOrigin?: string,
	tenantId = 'default',
): KoboToolboxContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		tenantId,
		options,
		keys: {
			get_api_key: () => Promise.resolve(KEY),
			get_api_origin: () => Promise.resolve(storedOrigin),
		},
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as KoboToolboxContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (
	ctx: KoboToolboxContext,
	input: unknown,
) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = kobotoolboxEndpointsNested;
	for (const part of id.split('.')) {
		node = (node as Record<string, unknown>)[part];
	}
	if (typeof node !== 'function') throw new Error(`no endpoint ${id}`);
	return node as AnyEndpoint;
}

// `unknown` because the schema is raw JSON Schema from the manifest.
function resolveSchema(schema: unknown): Record<string, unknown> {
	let current = schema as Record<string, unknown> | undefined;
	for (let i = 0; i < 10 && typeof current?.$ref === 'string'; i++) {
		current = kobotoolboxDefinitions[current.$ref];
	}
	return current ?? {};
}

// The server of KEY is known from here on, so each test sees only its own requests.
beforeAll(async () => {
	reply(200, { results: [] });
	reply(200, { results: [] });
	await endpointFor('assets.list')(ctx(), {});
	jest.restoreAllMocks();
});

beforeEach(() => {
	calls = [];
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('every operation', () => {
	it.each(kobotoolboxOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
			if (operation.response === 'empty') {
				reply(204, undefined);
			} else {
				reply(
					200,
					output.type === 'array'
						? []
						: output.type === 'string'
							? 'ok'
							: output.type === 'integer' || output.type === 'number'
								? 1
								: output.type === 'boolean'
									? true
									: {},
				);
			}
			const args = docs.apiExamples[id]?.args ?? {};
			const result = await endpointFor(id)(ctx(), args);
			expect(calls).toHaveLength(1);
			if (operation.response === 'empty') {
				expect(result).toEqual({ success: true });
			}
			const url = new URL(String(calls[0]?.url));
			const base = new URL(KOBOTOOLBOX_API_BASE);
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const byWire = new Map(
				Object.entries(properties).map(([name, schema]) => [
					(schema['x-corsair-name'] as string | undefined) ?? name,
					name,
				]),
			);
			const route = operation.path.replace(/\{(\w+)\}/g, (_, wire: string) =>
				encodeURIComponent(String(args[byWire.get(wire) ?? wire])),
			);
			expect(url.host).toBe(base.host);
			expect(decodeURIComponent(url.pathname)).toBe(
				decodeURIComponent(`${base.pathname.replace(/\/$/, '')}${route}`),
			);
			expect(calls[0]?.method).toBe(operation.method);
			expect(calls[0]?.headers['authorization']).toBe(`Token ${KEY}`);
			if (operation.request === 'json' && !operation.bodyField) {
				const body = JSON.parse(String(calls[0]?.body ?? '{}'));
				for (const [name, value] of Object.entries(args)) {
					const where = properties[name]?.['x-corsair-in'] ?? 'body';
					const wire =
						(properties[name]?.['x-corsair-name'] as string | undefined) ??
						name;
					if (where === 'body') {
						// Every body field of the example goes out as sent.
						expect([wire, body[wire]]).toEqual([wire, value]);
					} else {
						expect(body).not.toHaveProperty(name);
					}
				}
			}
			if (operation.request === 'json' && operation.bodyField) {
				const body = JSON.parse(String(calls[0]?.body ?? 'null'));
				expect(body).toEqual(args[operation.bodyField]);
			}
			// Every query field of the example reaches the URL.
			for (const [name, value] of Object.entries(args)) {
				if (properties[name]?.['x-corsair-in'] !== 'query') continue;
				// Maps go out as name[key]=value; vendor tests check those.
				if (
					typeof value === 'object' &&
					value !== null &&
					!Array.isArray(value)
				)
					continue;
				const wire =
					(properties[name]?.['x-corsair-name'] as string | undefined) ?? name;
				const join = properties[name]?.['x-corsair-join'] as string | undefined;
				const sent = queryValue(value, join);
				expect([wire, url.searchParams.getAll(wire)]).toEqual([
					wire,
					(Array.isArray(sent) ? sent : [sent]).map(String),
				]);
			}
		},
	);
});

describe('requests', () => {
	it('encodes path values so they stay one segment', async () => {
		// A GET whose path field takes free text (no pattern or format).
		let found: [string, string] | undefined;
		for (const o of kobotoolboxOperations) {
			if (o.method !== 'GET') continue;
			const free = Object.entries(
				(o.input.properties ?? {}) as Record<
					string,
					// `unknown` because property schemas are raw JSON Schema documents.
					Record<string, unknown>
				>,
			).find(
				([, schema]) =>
					schema['x-corsair-in'] === 'path' &&
					schema.type === 'string' &&
					!schema.pattern &&
					!schema.format &&
					!schema.enum,
			);
			if (free) {
				found = [o.id, free[0]];
				break;
			}
		}
		assert.ok(found);
		const [id, field] = found;
		reply(200, {});
		const args = { ...(docs.apiExamples[id]?.args ?? {}) };
		args[field] = 'a/../b c';
		await endpointFor(id)(ctx(), args).catch(() => undefined);
		expect(calls[0]?.url).toContain('a%2F..%2Fb%20c');
	});

	it('rejects bad input before sending anything', async () => {
		const operation = kobotoolboxOperations.find(
			(o) => (o.input.required as string[] | undefined)?.length,
		);
		assert.ok(operation);
		reply(200, {});
		await expect(endpointFor(operation.id)(ctx(), {})).rejects.toThrow(
			/Invalid input/,
		);
		expect(calls).toHaveLength(0);
	});
});

describe('responses', () => {
	it('refuses an object route that answers a list', async () => {
		const operation = kobotoolboxOperations.find(
			(o) =>
				o.method === 'GET' &&
				o.response === 'json' &&
				resolveSchema(o.output).type === 'object',
		);
		assert.ok(operation);
		reply(200, [1, 2]);
		await expect(
			endpointFor(operation.id)(
				ctx(),
				docs.apiExamples[operation.id]?.args ?? {},
			),
		).rejects.toThrow(/did not match its documented schema/);
	});

	// The EU server sends a list (2027-01-02). The spec says an object.
	it.each([
		['a list', [{ style: 'pages' }]],
		['an object', { style: 'pages' }],
	])(
		"reads a form's questions when its settings are %s",
		async (_form, settings) => {
			const form = {
				kind: 'asset.content',
				uid_asset: 'aExample',
				data: {
					survey: [{ type: 'text', name: 'q1', label: 'Name?' }],
					choices: [{ list_name: 'yn', name: 'y', label: 'Yes' }],
					settings,
				},
			};
			reply(200, form);
			await expect(
				endpointFor('assets.getContent')(ctx(), { uid_asset: 'aExample' }),
			).resolves.toEqual(form);
		},
	);

	it("refuses a form's settings that are neither", async () => {
		reply(200, { kind: 'asset.content', data: { settings: 'pages' } });
		await expect(
			endpointFor('assets.getContent')(ctx(), { uid_asset: 'aExample' }),
		).rejects.toThrow(/data\.settings/);
	});
});

describe('errors', () => {
	it('keeps the status and reason and drops the request data', async () => {
		const operation = kobotoolboxOperations.find((o) => o.request === 'json');
		assert.ok(operation);
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('KoboToolbox 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('reads the common error body shapes', () => {
		expect(kobotoolboxErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'KoboToolbox 404: gone',
		);
		expect(kobotoolboxErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'KoboToolbox 400: nope',
		);
		expect(
			kobotoolboxErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('KoboToolbox 400: nested');
		expect(
			kobotoolboxErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('KoboToolbox 422: name: field required');
		expect(kobotoolboxErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'KoboToolbox 502: Bad Gateway',
		);
	});
});

describe('the server of a key', () => {
	const GLOBAL = 'https://kf.kobotoolbox.org';
	const EU = 'https://eu.kobotoolbox.org';
	const with_ = (key: string, storedOrigin?: string) => ({
		...ctx({}, storedOrigin, 'team-two'),
		key,
	});
	const origins = () => calls.map(({ url }) => new URL(url).origin);
	const invalid = { detail: 'Invalid token.' };

	it('is found with a bare read, and nothing of the caller goes to the other one', async () => {
		reply(401, invalid);
		reply(200, { results: [] });
		reply(201, { uid: 'aNew' });
		await endpointFor('assets.create')(with_('eu-key'), {
			asset_type: 'survey',
			name: 'Clinic visits',
			settings: {},
		});
		expect(origins()).toEqual([GLOBAL, EU, EU]);
		expect(calls.map(({ method }) => method)).toEqual(['GET', 'GET', 'POST']);
		expect(calls[0]?.url).toBe(`${GLOBAL}/api/v2/assets/?limit=1`);
		expect(calls[0]?.body).toBeUndefined();
	});

	it('is remembered, and looked for again once the key is refused', async () => {
		reply(200, { results: [] });
		for (let i = 0; i < 2; i++) reply(200, { results: [] });
		const list = () => endpointFor('assets.list')(with_('global-key'), {});
		await list();
		await list();
		expect(origins()).toEqual([GLOBAL, GLOBAL, GLOBAL]);
		reply(401, invalid);
		await expect(list()).rejects.toMatchObject({ status: 401 });
		reply(401, invalid);
		reply(200, { results: [] });
		reply(200, { results: [] });
		await list();
		expect(origins().slice(-3)).toEqual([GLOBAL, EU, EU]);
	});

	it('says that neither knows a wrong key, with the 401 a form checks for', async () => {
		reply(401, invalid);
		reply(401, invalid);
		await expect(
			endpointFor('assets.list')(with_('wrong-key'), {}),
		).rejects.toMatchObject({
			status: 401,
			body: {
				detail:
					'Neither the Global nor the EU server of KoboToolbox knows this key.',
			},
		});
		expect(calls).toHaveLength(2);
	});

	it("doesn't call a key wrong while a server is down", async () => {
		reply(503, undefined);
		reply(401, invalid);
		await expect(
			endpointFor('assets.list')(with_('unlucky-key'), {}),
		).rejects.toMatchObject({ status: 503 });
	});

	it('is not taken from a server that only asks to wait', async () => {
		const list = () => endpointFor('assets.list')(with_('busy-key'), {});
		reply(429, undefined);
		reply(200, { results: [] });
		reply(200, { results: [] });
		await list();
		expect(origins()).toEqual([GLOBAL, EU, EU]);
	});

	const answer = (status: number, headers: Record<string, string> = {}) =>
		jest.spyOn(globalThis, 'fetch').mockImplementationOnce(async (url) => {
			calls.push({ url: String(url), method: 'GET', headers, body: undefined });
			return new Response(
				JSON.stringify(status === 200 ? { results: [] } : invalid),
				{ status, headers: { 'content-type': 'application/json', ...headers } },
			);
		});

	it('is asked for again after the wait a busy server names', async () => {
		answer(429, { 'retry-after': '0' });
		answer(401);
		answer(200);
		answer(200);
		await endpointFor('assets.list')(with_('waiting-key'), {});
		expect(origins()).toEqual([GLOBAL, EU, GLOBAL, GLOBAL]);
	});

	it('hands on a wait that is too long to sit out, and remembers nothing', async () => {
		const list = () => endpointFor('assets.list')(with_('blocked-key'), {});
		answer(429, { 'retry-after': '120' });
		answer(401);
		await expect(list()).rejects.toMatchObject({
			status: 429,
			retryAfter: 120_000,
		});
		expect(calls).toHaveLength(2);
		answer(200);
		answer(200);
		await list();
		expect(origins().slice(2)).toEqual([GLOBAL, GLOBAL]);
	});

	it('waits as long as the busier server asks, in either order', async () => {
		for (const [first, second] of [
			['120', '0'],
			['0', '120'],
		] as const) {
			calls = [];
			answer(429, { 'retry-after': first });
			answer(429, { 'retry-after': second });
			await expect(
				endpointFor('assets.list')(with_(`both-busy-${first}`), {}),
			).rejects.toMatchObject({ status: 429, retryAfter: 120_000 });
			expect(calls).toHaveLength(2);
		}
	});

	it('is found although a refused reply fails to close', async () => {
		jest.spyOn(globalThis, 'fetch').mockImplementationOnce(async (url) => {
			calls.push({
				url: String(url),
				method: 'GET',
				headers: {},
				body: undefined,
			});
			const body = new ReadableStream({
				cancel: () => Promise.reject(new Error('connection lost')),
			});
			return new Response(body, { status: 401 });
		});
		answer(200);
		answer(200);
		await endpointFor('assets.list')(with_('broken-reply-key'), {});
		expect(origins()).toEqual([GLOBAL, EU, EU]);
	});

	it('is not looked for when an origin is stored', async () => {
		reply(200, { results: [] });
		await endpointFor('assets.list')(with_('stored-key', EU), {});
		expect(origins()).toEqual([EU]);
	});
});

describe('KoboToolbox API contract', () => {
	it('prefers the stored region and falls back to the default tenant option when absent', async () => {
		reply(200, { results: [] });
		await endpointFor('assets.list')(
			ctx(
				{ apiOrigin: 'https://kf.kobotoolbox.org' },
				'https://eu.kobotoolbox.org',
			),
			{},
		);
		expect(new URL(calls[0]?.url ?? '').origin).toBe(
			'https://eu.kobotoolbox.org',
		);
		reply(200, { results: [] });
		await endpointFor('assets.list')(
			ctx({ apiOrigin: 'https://eu.kobotoolbox.org' }),
			{},
		);
		expect(new URL(calls[1]?.url ?? '').origin).toBe(
			'https://eu.kobotoolbox.org',
		);
		expect(calls[1]?.headers.authorization).toBe(`Token ${KEY}`);
	});

	it('does not send a named tenant to the factory origin option', async () => {
		reply(200, { results: [] });
		await endpointFor('assets.list')(
			ctx({ apiOrigin: 'https://eu.kobotoolbox.org' }, undefined, 'team-two'),
			{},
		);
		expect(new URL(calls[0]?.url ?? '').origin).toBe(
			'https://kf.kobotoolbox.org',
		);
	});

	it('allows operator-approved private HTTPS origins and rejects unapproved ones before fetch', async () => {
		reply(200, { results: [] });
		await expect(
			endpointFor('assets.list')(
				ctx({ apiOrigin: 'https://private.example' }),
				{},
			),
		).rejects.toThrow('KoboToolbox origin is not in allowedPrivateOrigins');
		expect(calls).toHaveLength(0);
		await endpointFor('assets.list')(
			ctx(
				{ allowedPrivateOrigins: ['https://private.example'] },
				'https://private.example',
				'team-two',
			),
			{},
		);
		expect(calls[0]?.url).toBe('https://private.example/api/v2/assets/');
	});

	it('preserves JSON filter encoding and submission question names without leaking download links', async () => {
		reply(200, {
			results: [
				{
					_id: 9,
					'group/region': 'north',
					_attachments: [
						{ filename: 'pic.jpg', download_url: 'https://example.test/mock' },
					],
				},
			],
		});
		const result = await endpointFor('submissions.list')(ctx(), {
			uid_asset: 'aExample',
			query: '{"group/region":"north"}',
			limit: 10,
			start: 3,
		});
		expect(result).toMatchObject({
			results: [
				{
					_id: 9,
					'group/region': 'north',
					_attachments: [{ filename: 'pic.jpg' }],
				},
			],
		});
		expect(JSON.stringify(result)).not.toContain('download_url');
		const request = new URL(calls[0]?.url ?? '');
		expect(request.pathname).toBe('/api/v2/assets/aExample/data/');
		expect(request.searchParams.get('query')).toBe('{"group/region":"north"}');
		expect(request.searchParams.get('start')).toBe('3');
	});

	it('acknowledges an empty read and an accepted write without exposing returned secrets', async () => {
		reply(204, undefined);
		await expect(endpointFor('assets.list')(ctx(), {})).resolves.toEqual({
			ok: true,
			status: 204,
		});
		reply(201, [{ password: 'mock-private-field', created: true }]);
		await expect(
			endpointFor('assets.create')(ctx(), {
				name: 'Test',
				asset_type: 'survey',
				settings: {},
			}),
		).resolves.toEqual({
			ok: true,
			status: 201,
			responseVerified: false,
			response: [{ created: true }],
		});
	});

	it.each(['', ' ', '-'])(
		'keeps an error reason when the settings description is %j',
		async (description) => {
			reply(400, {
				detail: 'Project could not be created, check permissions.',
			});
			await expect(
				endpointFor('assets.create')(ctx(), {
					name: 'Test',
					asset_type: 'survey',
					settings: { description },
				}),
			).rejects.toThrow(
				'KoboToolbox 400: Project could not be created, check permissions.',
			);
		},
	);
});

it('paginates organization assets and accepts limited-count markers', async () => {
	reply(200, { count: 'many', results: [] });
	await expect(
		endpointFor('organizations.listAssets')(ctx(), {
			uid_organization: 'orgTest',
			start: 10,
			limit: 5,
		}),
	).resolves.toEqual({ count: 'many', results: [] });
	const url = new URL(calls[0]?.url ?? '');
	expect(url.searchParams.get('start')).toBe('10');
	expect(url.searchParams.get('limit')).toBe('5');
});

it('uses numeric submission IDs and accepts Unix validation timestamps', async () => {
	const status = {
		timestamp: 1_700_000_000,
		uid: 'validation_status_on_hold',
		label: 'On hold',
		by_whom: 'operator',
	};
	reply(200, status);
	await expect(
		endpointFor('validation.update')(ctx(), {
			uid_asset: 'aExample',
			id: 9,
			'validation_status.uid': 'validation_status_on_hold',
		}),
	).resolves.toEqual(status);
	expect(new URL(calls[0]?.url ?? '').pathname).toBe(
		'/api/v2/assets/aExample/data/9/validation_status/',
	);
	reply(200, status);
	await expect(
		endpointFor('validation.get')(ctx(), { uid_asset: 'aExample', id: 9 }),
	).resolves.toEqual(status);
});

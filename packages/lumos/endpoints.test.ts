import assert from 'node:assert/strict';
import { ApiError } from 'corsair/http';
import { baseUrlOf, LUMOS_API_BASE, lumosErrorMessage } from './client';
import { lumosEndpointsNested } from './endpoints/catalog';
import { lumosDefinitions, lumosOperations } from './endpoints/manifest';
import { queryValue } from './endpoints/operations';
import type { LumosContext } from './index';

// Every call goes through the real client and core transport; only fetch is fake.

type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is a JSON string or a FormData.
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

const KEY = 'mock-lumos-key';

function ctx(options: Record<string, string> = {}): LumosContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as LumosContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: LumosContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = lumosEndpointsNested;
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
		current = lumosDefinitions[current.$ref];
	}
	return current ?? {};
}

beforeEach(() => {
	calls = [];
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('every operation', () => {
	it.each(lumosOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
			if (operation.response === 'empty') {
				reply(204, undefined);
			} else {
				reply(
					200,
					id === 'operations.getOperation'
						? { id: 'mock-operation', done: true }
						: output.type === 'array'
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
			const base = new URL(LUMOS_API_BASE);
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
			expect(calls[0]?.headers['authorization']).toBe(`Bearer ${KEY}`);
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
				expect(body).toEqual(args[operation.bodyField] ?? null);
			}
			if (operation.request === 'multipart') {
				expect(calls[0]?.body).toBeInstanceOf(FormData);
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
		for (const o of lumosOperations) {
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

	it('uses the baseUrl option for a proxy', async () => {
		expect(baseUrlOf({ key: KEY, options: {} })).toBe(LUMOS_API_BASE);
		expect(
			baseUrlOf({
				key: KEY,
				options: { baseUrl: 'https://egress-proxy.acme-support.dev/' },
			}),
		).toBe('https://egress-proxy.acme-support.dev');
		expect(() =>
			baseUrlOf({ key: KEY, options: { baseUrl: 'file:///etc/passwd' } }),
		).toThrow('https URL');
		// The key goes in a header: never over plain http to another host.
		expect(() =>
			baseUrlOf({
				key: KEY,
				options: { baseUrl: 'http://egress-proxy.acme-support.dev' },
			}),
		).toThrow('https URL');
		expect(
			baseUrlOf({ key: KEY, options: { baseUrl: 'http://localhost:8283/' } }),
		).toBe('http://localhost:8283');
	});

	it('rejects bad input before sending anything', async () => {
		const operation = lumosOperations.find(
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
	it('rejects an empty documented read', async () => {
		reply(200, undefined);
		await expect(lumosEndpointsNested.apps.list(ctx(), {})).rejects.toThrow(
			'empty response body',
		);
	});

	it('refuses an object route that answers a list', async () => {
		const operation = lumosOperations.find((o) => o.id === 'apps.list');
		assert.ok(operation);
		reply(200, [1, 2]);
		await expect(
			endpointFor(operation.id)(
				ctx(),
				docs.apiExamples[operation.id]?.args ?? {},
			),
		).rejects.toThrow(/did not match its documented schema/);
	});
});

describe('errors', () => {
	it('keeps the status and reason and drops the request data', async () => {
		const operation = lumosOperations.find((o) => o.request === 'json');
		assert.ok(operation);
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('Lumos 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('reads the common error body shapes', () => {
		expect(lumosErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'Lumos 404: gone',
		);
		expect(lumosErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'Lumos 400: nope',
		);
		expect(
			lumosErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('Lumos 400: nested');
		expect(
			lumosErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('Lumos 422: name: field required');
		expect(lumosErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'Lumos 502: Bad Gateway',
		);
	});
});

describe('Lumos v1 reference examples', () => {
	it('passes the opaque pagination token to the next application request', async () => {
		reply(200, { apps: [], next_page_token: 'apps-page-2' });
		reply(200, { apps: [], next_page_token: null });
		await expect(
			lumosEndpointsNested.apps.list(ctx(), { page_size: 25 }),
		).resolves.toEqual({ apps: [], next_page_token: 'apps-page-2' });
		await expect(
			lumosEndpointsNested.apps.list(ctx(), {
				page_size: 25,
				page_token: 'apps-page-2',
			}),
		).resolves.toEqual({ apps: [], next_page_token: null });
		expect(calls.map(({ url }) => url)).toEqual([
			'https://api.lumos.com/v1/apps?page_size=25',
			'https://api.lumos.com/v1/apps?page_token=apps-page-2&page_size=25',
		]);
		expect(calls[0]?.headers.authorization).toBe('Bearer ' + KEY);
	});

	it('sends the documented app overrides and preserves an empty delete response', async () => {
		reply(201, {
			id: '85786053-5d8f-4caf-afc4-97f02f1532d3',
			label: 'Custom HR Portal',
		});
		reply(204, undefined);
		await expect(
			lumosEndpointsNested.apps.create(ctx(), {
				label_override: 'Custom HR Portal',
				category_override: 'HR & Learning',
				description_override: 'Internal HR management portal',
			}),
		).resolves.toMatchObject({ id: '85786053-5d8f-4caf-afc4-97f02f1532d3' });
		await expect(
			lumosEndpointsNested.apps.delete(ctx(), {
				app_id: '85786053-5d8f-4caf-afc4-97f02f1532d3',
			}),
		).resolves.toEqual({ success: true });
		expect(calls[0]).toMatchObject({
			method: 'POST',
			url: 'https://api.lumos.com/v1/apps',
		});
		expect(JSON.parse(String(calls[0]?.body))).toEqual({
			label_override: 'Custom HR Portal',
			category_override: 'HR & Learning',
			description_override: 'Internal HR management portal',
		});
		expect(calls[1]).toMatchObject({
			method: 'DELETE',
			url: 'https://api.lumos.com/v1/apps/85786053-5d8f-4caf-afc4-97f02f1532d3',
		});
	});

	it.each(['123456', '!!!'])(
		'masks credential %s in errors and retains unrelated numeric results',
		async (key) => {
			reply(422, {
				error: {
					code: 'VALIDATION_ERROR',
					detail: `Credential ${key} was rejected`,
				},
			});
			reply(200, { apps: [], total: 123456 });
			const context = { ...ctx(), key };
			await expect(
				lumosEndpointsNested.apps.list(context, { search: '' }),
			).rejects.toMatchObject({
				status: 422,
				message:
					'Lumos 422: Credential [REDACTED] was rejected (VALIDATION_ERROR)',
			});
			await expect(
				lumosEndpointsNested.apps.list(context, {}),
			).resolves.toEqual({ apps: [], total: 123456 });
		},
	);
});

test('uses each file path component on the documented skill update route', async () => {
	reply(200, { title: 'Service Desk' });
	await lumosEndpointsNested.knowledge.putSkillFile(ctx(), {
		skill_id: '85786053-5d8f-4caf-afc4-97f02f1532d3',
		path: 'references/setup guide.md',
		content: '# Setup guide',
	});
	expect(calls[0]).toMatchObject({
		method: 'PUT',
		url: 'https://api.lumos.com/v1/knowledge/skills/85786053-5d8f-4caf-afc4-97f02f1532d3/files/references/setup%20guide.md',
		body: '{"content":"# Setup guide"}',
	});
});

test('sends documented knowledge fields as multipart text when the attachment is omitted', async () => {
	reply(201, { title: 'Service Desk Setup' });
	await lumosEndpointsNested.knowledge.createKnowledgeContext(ctx(), {
		title: 'Service Desk Setup',
		content: 'Request the incident responder role.',
	});
	expect(calls[0]).toMatchObject({
		method: 'POST',
		url: 'https://api.lumos.com/v1/knowledge/context',
	});
	expect(Object.fromEntries((calls[0]?.body as FormData).entries())).toEqual({
		title: 'Service Desk Setup',
		content: 'Request the incident responder role.',
	});
});

test('an accepted sync with no job ID returns provider status and a masked acknowledgment', async () => {
	reply(202, { access_token: 'should-disappear' });
	const args = docs.apiExamples['apps.triggerAppSync']?.args ?? {};
	await expect(
		endpointFor('apps.triggerAppSync')(ctx(), args),
	).resolves.toEqual({
		success: true,
		status: 202,
		responseVerified: false,
		response: {},
	});
});

test.each([
	['apps.triggerAppSync', 202, []],
	['apps.delete', 200, new TextEncoder().encode('{')],
] as const)(
	'%s marks a malformed response as unverified without replaying the write',
	async (id, status, body) => {
		reply(status, body);
		await expect(
			endpointFor(id)(ctx(), docs.apiExamples[id]?.args ?? {}),
		).resolves.toMatchObject({
			success: true,
			status,
			responseVerified: false,
		});
		expect(calls).toHaveLength(1);
	},
);

test.each([
	['knowledge.createKnowledgeContext', 201],
	['knowledge.updateKnowledgeContext', 200],
] as const)(
	'%s sends the attachment filename and bytes as a multipart file',
	async (id, status) => {
		const fileUrl =
			'https://downloads.example.test/guide.txt?signature=mock-file-signature';
		reply(status, { title: 'Service Desk Setup', file_url: fileUrl });
		await expect(
			endpointFor(id)(ctx(), {
				...(id === 'knowledge.updateKnowledgeContext'
					? { knowledge_context_id: '85786053-5d8f-4caf-afc4-97f02f1532d3' }
					: {}),
				title: 'Service Desk Setup',
				file: {
					base64: 'YQ==',
					filename: 'guide.txt',
					contentType: 'text/plain',
				},
			}),
		).resolves.toMatchObject({ file_url: fileUrl });
		const upload = (calls[0]?.body as FormData).get('file');
		assert(upload instanceof File);
		expect(upload.name).toBe('guide.txt');
		expect(await upload.text()).toBe('a');
	},
);

test('preserves connection schema credential field definitions and strips examples of secret values', async () => {
	const apiKey = { type: 'string', writeOnly: true };
	reply(200, {
		app_class_id: 'test',
		auth_schema: {
			properties: { api_key: { ...apiKey, default: 'remove-this' } },
		},
		settings_schema: {
			properties: { region: { type: 'string', enum: ['us'] } },
		},
	});
	const args =
		docs.apiExamples['integrations.getIntegrationConnectionSchema']?.args ?? {};
	await expect(
		endpointFor('integrations.getIntegrationConnectionSchema')(ctx(), args),
	).resolves.toMatchObject({
		auth_schema: { properties: { api_key: apiKey } },
		settings_schema: { properties: { region: { enum: ['us'] } } },
	});
});

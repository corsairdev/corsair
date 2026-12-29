import { ApiError } from 'corsair/http';
import {
	makeStatsigRequest,
	statsigErrorMessage,
	withoutRequestData,
} from './client';
import { statsigEndpointsNested } from './endpoints/catalog';
import { statsigDefinitions, statsigOperations } from './endpoints/manifest';
import { customerMapKeys } from './endpoints/openapi-schema';
import { queryValue } from './endpoints/operations';
import type { StatsigContext } from './index';

// Every call goes through the real client and core transport; only fetch is fake.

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
	// `unknown` because each case answers its own JSON body.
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

const KEY = 'fixture-key';
/** The plugin options every case runs with (the site the key belongs to). */
const OPTIONS = {};
/** Where those options send calls. */
const BASE = 'https://statsigapi.net';

function ctx(options: Record<string, string> = OPTIONS): StatsigContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as StatsigContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: StatsigContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = statsigEndpointsNested;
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
		current = statsigDefinitions[current.$ref];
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
	it.each(statsigOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const documented = resolveSchema(operation.output);
			// A union answer (a count or the rows): the mock answers its first shape.
			const output = Array.isArray(documented.anyOf)
				? resolveSchema(documented.anyOf[0])
				: documented;
			if (operation.response === 'file') {
				reply(
					200,
					new Uint8Array([80, 75, 3, 4]),
					operation.fileTypes?.[0] ?? 'application/octet-stream',
				);
			} else if (operation.response === 'text') {
				reply(200, '# profile', 'text/markdown');
			} else if (operation.response === 'empty') {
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
			const base = new URL(operation.host ? `https://${operation.host}` : BASE);
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const byWire = new Map(
				Object.entries(properties)
					// A body field may share a path parameter's wire name (a folder's new path).
					.filter(([, schema]) => schema['x-corsair-in'] === 'path')
					.map(([name, schema]) => [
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
			expect(calls[0]?.headers['statsig-api-key']).toBe(`${KEY}`);
			if (operation.request === 'json' && !operation.bodyField) {
				const sent = JSON.parse(String(calls[0]?.body ?? '{}'));
				// An enveloped body goes as { <key>: [body] }.
				const body = operation.bodyEnvelope
					? sent[operation.bodyEnvelope]?.[0]
					: sent;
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
				const rawText =
					operation.bodyMediaType?.startsWith('text/') ||
					operation.bodyMediaType === 'application/x-ndjson';
				const sent = calls[0]?.body;
				const body =
					rawText || sent === undefined ? sent : JSON.parse(String(sent));
				expect(body).toEqual(args[operation.bodyField]);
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
	it('requires a start timestamp for a usage billing report', async () => {
		reply(400, {
			message: 'start: 0, is before project creation: 1764547200000',
			status: 400,
			errors: [
				{
					errorMessage: 'start: 0, is before project creation: 1764547200000',
					property: 'start',
				},
			],
		});
		await expect(
			endpointFor('project.usageBillingReport.get')(ctx(), {
				end: 1764633600000,
			}),
		).rejects.toThrow(/Invalid input.*start/);
		expect(calls).toHaveLength(0);
	});

	{
		// A GET whose path field takes free text (no pattern or format).
		let found: [string, string] | undefined;
		for (const o of statsigOperations) {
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
		if (found) {
			it('encodes path values so they stay one segment', async () => {
				const [id, field] = found;
				reply(200, {});
				const args = { ...(docs.apiExamples[id]?.args ?? {}) };
				args[field] = 'a/../b c';
				await endpointFor(id)(ctx(), args).catch(() => undefined);
				expect(calls[0]?.url).toContain('a%2F..%2Fb%20c');
			});
		}
	}

	{
		const operation = statsigOperations.find(
			(o) => (o.input.required as string[] | undefined)?.length,
		);
		if (operation) {
			it('rejects bad input before sending anything', async () => {
				reply(200, {});
				await expect(endpointFor(operation.id)(ctx(), {})).rejects.toThrow(
					/Invalid input/,
				);
				expect(calls).toHaveLength(0);
			});
		}
	}
});

describe('responses', () => {
	{
		const operation = statsigOperations.find(
			(o) => o.response === 'json' && o.emptyOk,
		);
		if (operation) {
			it('refuses a JSON route that answers something other than JSON', async () => {
				reply(200, '<html>proxy</html>', 'text/html');
				await expect(
					endpointFor(operation.id)(
						ctx(),
						docs.apiExamples[operation.id]?.args ?? {},
					),
				).rejects.toThrow(/not JSON/);
			});
		}
	}

	{
		const operation = statsigOperations.find(
			(o) =>
				o.response === 'json' &&
				!o.emptyOk &&
				resolveSchema(o.output).type === 'object',
		);
		if (operation) {
			it('refuses an object route that answers a list', async () => {
				reply(200, [1, 2]);
				await expect(
					endpointFor(operation.id)(
						ctx(),
						docs.apiExamples[operation.id]?.args ?? {},
					),
				).rejects.toThrow(/did not match its documented schema/);
			});
		}
	}
});

describe('errors', () => {
	{
		const operation = statsigOperations.find((o) => o.request === 'json');
		if (operation) {
			it('keeps the status and reason and drops the request data', async () => {
				reply(400, { message: 'bad thing', input: 'echoed secret' });
				const error = await endpointFor(operation.id)(
					ctx(),
					docs.apiExamples[operation.id]?.args ?? {},
				).catch((e: unknown) => e);
				expect(error).toBeInstanceOf(ApiError);
				const api = error as ApiError;
				expect(api.status).toBe(400);
				expect(api.message).toBe('Statsig 400: bad thing');
				expect(JSON.stringify(api.body)).not.toContain('echoed secret');
				expect(api.request.headers).toBeUndefined();
				expect(JSON.stringify(api.request)).not.toContain(KEY);
			});
		}
	}

	it('scrubs sent strings and the key from the error body', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/things/{id}',
				path: { id: 'thing-42' },
				body: { content: 'my private memory about Ada' },
			},
			{
				url: `${BASE}/things/thing-42`,
				ok: false,
				status: 422,
				statusText: 'Unprocessable',
				body: {
					detail: `bad content my private memory about Ada for thing-42 with ${KEY}`,
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, BASE);
		const text = JSON.stringify(clean.body);
		expect(text).not.toContain('my private memory');
		expect(text).not.toContain('thing-42');
		expect(text).not.toContain(KEY);
		expect(clean.url).toBe(`${BASE}/things/{id}`);
		expect(clean.status).toBe(422);
	});

	it('scrubs file names and map keys the caller chose', () => {
		const form = new FormData();
		form.append('note', 'quarterly plan');
		form.append(
			'file',
			new File([new Uint8Array([1])], 'alice@example.test.pdf'),
		);
		const error = new ApiError(
			{ method: 'POST', url: '/upload', formData: undefined, body: form },
			{
				url: `${BASE}/upload`,
				ok: false,
				status: 400,
				statusText: 'Bad',
				body: {
					message:
						'alice@example.test.pdf rejected; key bob@example.test unknown; quarterly plan',
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, BASE, ['bob@example.test']);
		expect(clean.message).not.toContain('alice@example.test');
		expect(clean.message).not.toContain('bob@example.test');
		expect(clean.message).not.toContain('quarterly plan');
	});

	it('finds the keys a caller chose inside map fields', () => {
		const schema = {
			type: 'object',
			properties: {
				name: { type: 'string' },
				metadata: { type: 'object', additionalProperties: { type: 'string' } },
			},
		};
		expect(
			customerMapKeys(schema, {
				name: 'x',
				metadata: { 'carol@example.test': 'y' },
			}),
		).toEqual(['carol@example.test']);
	});

	it('sends a single-attempt request once, even on a 429', async () => {
		reply(429, { message: 'daily limit reached' });
		const error = await makeStatsigRequest(
			{ key: KEY, options: OPTIONS },
			{ method: 'GET', path: '/single-attempt', singleAttempt: true },
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(429);
		expect(calls).toHaveLength(1);
	});

	{
		const operation = statsigOperations.find((o) => o.singleAttempt);
		if (operation) {
			it('marks every single-attempt route in the manifest', async () => {
				reply(429, { message: 'daily limit reached' });
				const error = await endpointFor(operation.id)(
					ctx(),
					docs.apiExamples[operation.id]?.args ?? {},
				).catch((e: unknown) => e);
				expect((error as ApiError).status).toBe(429);
				expect(calls).toHaveLength(1);
			});
		}
	}

	{
		const operation = statsigOperations.find((o) => o.response === 'text');
		if (operation) {
			it('refuses an HTML page on a text route', async () => {
				reply(200, '<html>login</html>', 'text/html');
				await expect(
					endpointFor(operation.id)(
						ctx(),
						docs.apiExamples[operation.id]?.args ?? {},
					),
				).rejects.toThrow(/not text/);
			});
		}
	}

	it('reads the common error body shapes', () => {
		expect(statsigErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'Statsig 404: gone',
		);
		expect(statsigErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'Statsig 400: nope',
		);
		expect(
			statsigErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('Statsig 400: nested');
		expect(
			statsigErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('Statsig 422: name: field required');
		expect(statsigErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'Statsig 502: Bad Gateway',
		);
	});
});

it('redacts an entire sent value that overlaps an email address', () => {
	const privateValue = 'alice@example.test fixture-private-text';
	const error = new ApiError(
		{
			method: 'POST',
			url: '/fixture',
			body: { name: privateValue, domain: 'example' },
		},
		{
			url: 'https://statsigapi.net/fixture',
			ok: false,
			status: 400,
			statusText: 'Bad Request',
			body: { message: `Invalid name ${privateValue}; owner bob@example.test` },
		},
		'Bad Request',
	);
	const clean = withoutRequestData(error, KEY, BASE);
	expect(clean.message).toContain('Invalid name [REDACTED]; owner [REDACTED]');
	expect(clean.body).toEqual({
		message: 'Invalid name [REDACTED]; owner [REDACTED]',
	});
});

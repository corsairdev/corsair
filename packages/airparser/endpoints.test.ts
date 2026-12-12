import assert from 'node:assert/strict';
import { ApiError } from 'corsair/http';
import { AIRPARSER_API_BASE, airparserErrorMessage } from './client';
import { airparserEndpointsNested } from './endpoints/catalog';
import {
	airparserDefinitions,
	airparserOperations,
} from './endpoints/manifest';
import { queryValue } from './endpoints/operations';
import type { AirparserContext } from './index';

// Every call goes through the real client; only fetch is fake.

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

const KEY = 'mock-airparser-key';

function ctx(options: Record<string, string> = {}): AirparserContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as AirparserContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: AirparserContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = airparserEndpointsNested;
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
		current = airparserDefinitions[current.$ref];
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
	it.each(airparserOperations.map((o) => [o.id, o] as const))(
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
				expect(result).toEqual({ ok: true, status: 204 });
			}
			const url = new URL(String(calls[0]?.url));
			const base = new URL(AIRPARSER_API_BASE);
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
			expect(calls[0]?.headers['x-api-key']).toBe(`${KEY}`);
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
		for (const o of airparserOperations) {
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
		const operation = airparserOperations.find(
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

describe('published Airparser contracts', () => {
	it('uploads one file with a JSON meta part and preserves a pending sync response', async () => {
		reply(200, {
			doc_id: 'doc-pending',
			parsing_in_progress: true,
			status: 'parsing',
			json: null,
			name: null,
		});
		await expect(
			endpointFor('documents.parse')(ctx(), {
				inbox_id: 'inbox-a',
				file: {
					base64: 'aW52b2ljZQ==',
					filename: 'invoice.txt',
					contentType: 'text/plain',
				},
				meta: { external_id: 42 },
			}),
		).resolves.toEqual({
			doc_id: 'doc-pending',
			parsing_in_progress: true,
			status: 'parsing',
			json: null,
			name: null,
		});
		const sent = calls[0];
		expect(sent).toMatchObject({
			url: 'https://api.airparser.com/inboxes/inbox-a/upload-sync',
			method: 'POST',
			headers: { 'x-api-key': KEY },
		});
		expect((sent?.body as FormData).get('meta')).toBe('{"external_id":42}');
		expect(await ((sent?.body as FormData).get('file') as File).text()).toBe(
			'invoice',
		);
	});

	it('maps original parsed document details and removes the provider secret', async () => {
		reply(200, {
			_id: 'doc-1',
			secret: 'private-document-key',
			status: 'parsed',
			json: { total: 52 },
		});
		const result = await endpointFor('documents.getExtended')(ctx(), {
			document_id: 'doc-1',
			source: 'parsed',
		});
		expect(result).toEqual({
			_id: 'doc-1',
			status: 'parsed',
			json: { total: 52 },
		});
		expect(calls[0]?.url).toBe(
			'https://api.airparser.com/docs/doc-1/extended?source=parsed',
		);
	});

	it('passes the schema variant as structured JSON and preserves false from a clone', async () => {
		const fields = [
			{ type: 'enum', data: { name: 'state', values: ['open', 'closed'] } },
		];
		reply(200, true);
		await expect(
			endpointFor('schemas.update')(ctx(), { inbox_id: 'inbox-a', fields }),
		).resolves.toBe(true);
		expect(JSON.parse(String(calls[0]?.body))).toEqual({ fields });
		reply(200, false);
		await expect(
			endpointFor('schemas.clone')(ctx(), {
				inbox_id: 'inbox-a',
				destination_inbox_id: 'inbox-b',
			}),
		).resolves.toBe(false);
	});

	it('scrubs numeric and punctuation-only credentials and keeps empty metadata harmless', async () => {
		reply(400, {
			message: 'PIN 7942 and passcode !!!! rejected',
			details: [7942, 52],
		});
		await expect(
			endpointFor('documents.parse')(ctx(), {
				inbox_id: 'inbox-a',
				file: { base64: 'aW52b2ljZQ==', filename: 'invoice.txt' },
				meta: { PIN: 7942, passcode: '!!!!', secret: '', name: '', price: 52 },
			}),
		).rejects.toMatchObject({
			status: 400,
			message: 'Airparser 400: PIN [REDACTED] and passcode [REDACTED] rejected',
			body: { details: ['[REDACTED]', 52] },
		});
	});
});

describe('responses', () => {
	it('refuses an object route that answers a list', async () => {
		const operation = airparserOperations.find(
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
});

describe('errors', () => {
	it('keeps the status and reason and drops the request data', async () => {
		const operation = airparserOperations.find((o) => o.request === 'json');
		assert.ok(operation);
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('Airparser 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('reads the common error body shapes', () => {
		expect(airparserErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'Airparser 404: gone',
		);
		expect(airparserErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'Airparser 400: nope',
		);
		expect(
			airparserErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('Airparser 400: nested');
		expect(
			airparserErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('Airparser 422: name: field required');
		expect(airparserErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'Airparser 502: Bad Gateway',
		);
	});
});

it('preserves the custom extraction keys while removing the provider secret and known credential value', async () => {
	reply(200, {
		_id: 'doc-1',
		secret: 'provider-secret',
		json: { token: 'invoice column', credential_echo: KEY },
	});
	await expect(
		endpointFor('documents.getExtended')(ctx(), { document_id: 'doc-1' }),
	).resolves.toEqual({
		_id: 'doc-1',
		json: { token: 'invoice column', credential_echo: '[REDACTED]' },
	});
});

it('redacts custom metadata labels from provider error text and retains declared locations', async () => {
	reply(422, {
		detail: [
			{
				loc: ['body', 'meta', 'ClientRef-839'],
				msg: 'Invalid label ClientRef-839',
			},
		],
	});
	const error = await endpointFor('documents.parse')(ctx(), {
		inbox_id: 'inbox-a',
		file: { base64: 'YQ==', filename: 'invoice.txt' },
		meta: { 'ClientRef-839': 42 },
	}).catch((error: unknown) => error);
	expect(error).toMatchObject({
		status: 422,
		body: {
			detail: [
				{
					loc: ['body', 'meta', '[REDACTED]'],
					msg: 'Invalid label [REDACTED]',
				},
			],
		},
	});
	expect(JSON.stringify(error)).not.toContain('ClientRef-839');
});

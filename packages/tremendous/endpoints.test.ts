import assert from 'node:assert/strict';
import { ApiError } from 'corsair/http';
import { TREMENDOUS_API_BASE, tremendousErrorMessage } from './client';
import { tremendousEndpointsNested } from './endpoints/catalog';
import {
	tremendousDefinitions,
	tremendousOperations,
} from './endpoints/manifest';
import { queryValue } from './endpoints/operations';
import type { TremendousContext } from './index';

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

const KEY = 'mock-tremendous-key';

function ctx(options: Record<string, string> = {}): TremendousContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as TremendousContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: TremendousContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = tremendousEndpointsNested;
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
		current = tremendousDefinitions[current.$ref];
	}
	return current ?? {};
}

beforeEach(() => {
	calls = [];
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('reward filters', () => {
	it('sends custom field labels as query parameters alongside pagination', async () => {
		reply(200, { rewards: [] });

		await expect(
			tremendousEndpointsNested.rewards.list(ctx(), {
				limit: 10,
				custom_fields: { cohort: 'Team A & QA', region: 'US' },
			}),
		).resolves.toMatchObject({ rewards: [] });

		const [call] = calls;
		assert(call);
		expect(Object.fromEntries(new URL(call.url).searchParams)).toEqual({
			limit: '10',
			cohort: 'Team A & QA',
			region: 'US',
		});
	});

	it('keeps custom labels and values out of errors that echo the query', async () => {
		reply(422, { message: 'private_label=private_value' });

		const error = await tremendousEndpointsNested.rewards
			.list(ctx(), { custom_fields: { private_label: 'private_value' } })
			.catch((failure: unknown) => failure);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status: 422 });
		expect(JSON.stringify(error)).not.toMatch(/private_(?:label|value)/);
	});
});

it('cancels an invoice stream that exceeds the download limit', async () => {
	const chunk = new Uint8Array(1024 * 1024);
	const cancel = jest.fn();
	let remaining = 27;
	const stream = new ReadableStream<Uint8Array>({
		pull(controller) {
			if (remaining === 0) {
				controller.close();
				return;
			}
			remaining--;
			controller.enqueue(chunk);
		},
		cancel,
	});
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(stream, { headers: { 'content-type': 'text/csv' } }),
		);

	await expect(
		tremendousEndpointsNested.invoices.downloadCsv(ctx(), {
			id: '2V3PCCL7QXDA',
		}),
	).rejects.toThrow('Tremendous invoice download exceeds 25 MiB');
	expect(cancel).toHaveBeenCalledTimes(1);
});

describe('every operation', () => {
	it.each(tremendousOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
			if (operation.response === 'file') {
				reply(200, new Uint8Array([80, 75, 3, 4]), 'application/octet-stream');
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
				expect(result).toEqual({ success: true, status: 204 });
			}
			const url = new URL(String(calls[0]?.url));
			const base = new URL(TREMENDOUS_API_BASE);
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
	it('rejects bad input before sending anything', async () => {
		const operation = tremendousOperations.find(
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
		const operation = tremendousOperations.find(
			(o) => o.response === 'json' && resolveSchema(o.output).type === 'object',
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
		const operation = tremendousOperations.find((o) => o.request === 'json');
		assert.ok(operation);
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('Tremendous 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('reads the common error body shapes', () => {
		expect(tremendousErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'Tremendous 404: gone',
		);
		expect(tremendousErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'Tremendous 400: nope',
		);
		expect(
			tremendousErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('Tremendous 400: nested');
		expect(
			tremendousErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('Tremendous 422: name: field required');
		expect(tremendousErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'Tremendous 502: Bad Gateway',
		);
	});
});

import assert from 'node:assert/strict';
import { ApiError } from 'corsair/http';
import { AMAZINGMARVIN_API_BASE, baseUrlOf } from './client';
import { amazingmarvinEndpointsNested } from './endpoints/catalog';
import {
	amazingmarvinDefinitions,
	amazingmarvinOperations,
} from './endpoints/manifest';
import { queryValue } from './endpoints/operations';
import type { AmazingMarvinContext } from './index';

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

const KEY = 'mock-amazingmarvin-key';

function ctx(options: Record<string, string> = {}): AmazingMarvinContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: JSON.stringify({ limited: KEY, full: KEY }),
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as AmazingMarvinContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (
	ctx: AmazingMarvinContext,
	input: unknown,
) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = amazingmarvinEndpointsNested;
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
		current = amazingmarvinDefinitions[current.$ref];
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
	it.each(amazingmarvinOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
			if (operation.response === 'text') {
				reply(
					200,
					operation.id === 'attachments.getDownloadLink'
						? 'https://storage.example.test/mock-download'
						: 'OK',
					'text/plain',
				);
			} else if (operation.response === 'empty') {
				reply(204, undefined);
			} else if (
				['tasks.create', 'projects.create', 'events.create'].includes(id)
			) {
				reply(200, { _id: 'item-example', _rev: '1-example' });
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
			const base = new URL(AMAZINGMARVIN_API_BASE);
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
			const full = [
				'attachments.getDownloadLink',
				'documents.create',
				'documents.delete',
				'documents.get',
				'documents.update',
				'notebooks.get',
				'notebooks.list',
				'reminders.deleteAll',
				'reminders.list',
				'rewards.reset',
			].includes(id);
			expect(
				calls[0]?.headers[full ? 'x-full-access-token' : 'x-api-token'],
			).toBe(KEY);
			expect(
				calls[0]?.headers[full ? 'x-api-token' : 'x-full-access-token'],
			).toBeUndefined();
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
	it('uses the baseUrl option for a proxy', async () => {
		expect(
			baseUrlOf({
				key: JSON.stringify({ limited: KEY, full: KEY }),
				options: {},
			}),
		).toBe(AMAZINGMARVIN_API_BASE);
		expect(
			baseUrlOf({
				key: JSON.stringify({ limited: KEY, full: KEY }),
				options: { baseUrl: 'https://egress-proxy.acme-support.dev/' },
			}),
		).toBe('https://egress-proxy.acme-support.dev');
		expect(() =>
			baseUrlOf({
				key: JSON.stringify({ limited: KEY, full: KEY }),
				options: { baseUrl: 'file:///etc/passwd' },
			}),
		).toThrow('https URL');
		// The key goes in a header: never over plain http to another host.
		expect(() =>
			baseUrlOf({
				key: JSON.stringify({ limited: KEY, full: KEY }),
				options: { baseUrl: 'http://egress-proxy.acme-support.dev' },
			}),
		).toThrow('https URL');
		expect(
			baseUrlOf({
				key: JSON.stringify({ limited: KEY, full: KEY }),
				options: { baseUrl: 'http://localhost:8283/' },
			}),
		).toBe('http://localhost:8283');
	});

	it('rejects bad input before sending anything', async () => {
		const operation = amazingmarvinOperations.find(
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
	it('creates a document without an explicit ID', async () => {
		reply(200, { _id: 'generated-id', db: 'Tasks', title: 'Example' });
		await expect(
			endpointFor('documents.create')(ctx(), {
				document: { db: 'Tasks', title: 'Example' },
			}),
		).resolves.toMatchObject({ _id: 'generated-id' });
		expect(JSON.parse(String(calls[0]?.body))).toEqual({
			db: 'Tasks',
			title: 'Example',
		});
	});

	it('reports the documented missing-document envelope', async () => {
		reply(200, { error: 'not_found', reason: 'missing' });
		await expect(
			endpointFor('documents.get')(ctx(), { id: 'missing-id' }),
		).rejects.toThrow('document not found');
	});

	it('rejects a fractional habit value and an undefined required setter', async () => {
		reply(200, {});
		await expect(
			endpointFor('habits.update')(ctx(), {
				habitId: 'habit-01',
				time: 123,
				value: 1.5,
			}),
		).rejects.toThrow('Invalid input');
		await expect(
			endpointFor('documents.update')(ctx(), {
				itemId: 'test-doc',
				setters: [{ key: 'field', val: undefined }],
			}),
		).rejects.toThrow('Invalid input');
		expect(calls).toHaveLength(0);

		await endpointFor('documents.update')(ctx(), {
			itemId: 'test-doc',
			setters: [{ key: 'field', val: null }],
		});
		expect(JSON.parse(String(calls[0]?.body)).setters).toEqual([
			{ key: 'field', val: null },
		]);
	});

	it('rejects non-JSON custom document and setter values before fetch', async () => {
		reply(200, {});
		await expect(
			endpointFor('documents.create')(ctx(), {
				document: { db: 'Tasks', custom: { amounts: [NaN] } },
			}),
		).rejects.toThrow('Invalid input');
		await expect(
			endpointFor('documents.update')(ctx(), {
				itemId: 'test-doc',
				setters: [{ key: 'field', val: [Infinity] }],
			}),
		).rejects.toThrow('Invalid input');
		expect(calls).toHaveLength(0);
	});

	it('acknowledges an accepted creation with malformed JSON without inventing an ID', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('{"id":', {
				status: 201,
				headers: { 'Content-Type': 'application/json' },
			}),
		);
		await expect(
			endpointFor('tasks.create')(ctx(), { title: 'Example' }),
		).resolves.toEqual({
			success: true,
			status: 201,
			responseUnrecognized: true,
		});
	});

	it('keeps deeply nested document data when removing saved credentials', async () => {
		let document: Record<string, unknown> = {
			title: 'Nested title',
			authorization: 'hidden',
		};
		let expected: Record<string, unknown> = { title: 'Nested title' };
		for (let i = 0; i < 45; i++) {
			document = { item: document };
			expected = { item: expected };
		}
		reply(200, document);
		await expect(
			endpointFor('documents.get')(ctx(), { id: 'test-doc' }),
		).resolves.toEqual(expected);
	});

	it('refuses a JSON route that answers something other than JSON', async () => {
		const operation = amazingmarvinOperations.find(
			(o) => o.response === 'json' && o.emptyOk,
		);
		assert.ok(operation);
		reply(200, '<html>proxy</html>', 'text/html');
		await expect(
			endpointFor(operation.id)(
				ctx(),
				docs.apiExamples[operation.id]?.args ?? {},
			),
		).rejects.toThrow(/not JSON/);
	});

	it('refuses an object route that answers a list', async () => {
		const operation = amazingmarvinOperations.find(
			(o) =>
				o.response === 'json' &&
				!o.emptyOk &&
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
	it('omits provider data from a failed document read', async () => {
		reply(404, { message: 'Private task name', code: 'customer-id' });
		const error = await endpointFor('documents.get')(ctx(), {
			id: 'requested-id',
		}).catch((error: unknown) => error);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status: 404 });
		expect((error as ApiError).message).not.toMatch(
			/Private task name|customer-id|requested-id/,
		);
		expect(JSON.stringify(error)).not.toMatch(
			/Private task name|customer-id|requested-id/,
		);
	});

	it('refuses an HTML page on a text route', async () => {
		const operation = amazingmarvinOperations.find(
			(o) => o.response === 'text',
		);
		assert.ok(operation);
		reply(200, '<html>login</html>', 'text/html');
		await expect(
			endpointFor(operation.id)(
				ctx(),
				docs.apiExamples[operation.id]?.args ?? {},
			),
		).rejects.toThrow(/not text/);
	});
});

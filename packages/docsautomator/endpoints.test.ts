import assert from 'node:assert/strict';
import { ApiError } from 'corsair/http';
import {
	baseUrlOf,
	DOCSAUTOMATOR_API_BASE,
	docsautomatorErrorMessage,
} from './client';
import { docsautomatorEndpointsNested } from './endpoints/catalog';
import {
	docsautomatorDefinitions,
	docsautomatorOperations,
} from './endpoints/manifest';
import { queryValue } from './endpoints/operations';
import type { DocsAutomatorContext } from './index';

// Every call goes through the real client; only fetch is fake.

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

const KEY = 'mock-docsautomator-key';

function ctx(options: Record<string, string> = {}): DocsAutomatorContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as DocsAutomatorContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (
	ctx: DocsAutomatorContext,
	input: unknown,
) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = docsautomatorEndpointsNested;
	for (const part of id.split('.')) {
		node = (node as Record<string, unknown>)[part];
	}
	if (typeof node !== 'function') throw new Error(`no endpoint ${id}`);
	return node as AnyEndpoint;
}

it.each(['automations.get', 'templates.listPlaceholders'])(
	'requires either automation ID in %s and passes the alias unchanged',
	async (id) => {
		await expect(endpointFor(id)(ctx(), {})).rejects.toThrow(/Invalid input/);
		expect(calls).toHaveLength(0);
		reply(200, {});
		await endpointFor(id)(ctx(), { docId: 'automation-example' });
		expect(new URL(String(calls[0]?.url)).searchParams.get('docId')).toBe(
			'automation-example',
		);
	},
);

// `unknown` because the schema is raw JSON Schema from the manifest.
function resolveSchema(schema: unknown): Record<string, unknown> {
	let current = schema as Record<string, unknown> | undefined;
	for (let i = 0; i < 10 && typeof current?.$ref === 'string'; i++) {
		current = docsautomatorDefinitions[current.$ref];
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
	it.each(docsautomatorOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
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
			const args = docs.apiExamples[id]?.args ?? {};
			const result = await endpointFor(id)(ctx(), args);
			expect(calls).toHaveLength(1);
			const url = new URL(String(calls[0]?.url));
			const base = new URL(DOCSAUTOMATOR_API_BASE);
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
	it('encodes path values so they stay one segment', async () => {
		// A GET whose path field takes free text (no pattern or format).
		let found: [string, string] | undefined;
		for (const o of docsautomatorOperations) {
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
		expect(baseUrlOf({ key: KEY, options: {} })).toBe(DOCSAUTOMATOR_API_BASE);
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
		const operation = docsautomatorOperations.find(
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

describe('published DocsAutomator requests', () => {
	it('accepts the legacy docId by itself and sends it unchanged', async () => {
		reply(202, { jobId: 'job-legacy' });
		await expect(
			endpointFor('documents.create')(ctx(), {
				docId: 'legacy-automation',
				async: true,
			}),
		).resolves.toMatchObject({ jobId: 'job-legacy' });
		expect(JSON.parse(String(calls[0]?.body))).toEqual({
			docId: 'legacy-automation',
			async: true,
		});
		await expect(
			endpointFor('documents.create')(ctx(), {
				automationId: 'one',
				docId: 'two',
			}),
		).rejects.toThrow('must match');
		expect(calls).toHaveLength(1);
	});
	it('queues a template merge with the documented async flag and polls the escaped job ID', async () => {
		reply(202, { jobId: 'job/a +?', status: 'queued' });
		const data = {
			reference: 'Sample document',
			line_items_1: [{ quantity: 2 }],
		};
		await expect(
			endpointFor('documents.create')(ctx(), {
				automationId: 'template-1',
				data,
				async: true,
			}),
		).resolves.toMatchObject({ jobId: 'job/a +?' });
		expect(calls[0]).toMatchObject({
			url: 'https://api.docsautomator.co/createDocument',
			method: 'POST',
			headers: {
				authorization: 'Bearer ' + KEY,
				'content-type': 'application/json',
			},
			body: expect.any(String),
		});
		expect(JSON.parse(String(calls[0]?.body))).toEqual({
			automationId: 'template-1',
			data,
			async: true,
		});
		reply(200, {
			jobId: 'job/a +?',
			status: 'completed',
			result: { pdfUrl: 'https://files.docsautomator.co/f/document.pdf' },
		});
		await expect(
			endpointFor('documents.getJob')(ctx(), { jobId: 'job/a +?' }),
		).resolves.toMatchObject({
			status: 'completed',
			result: { pdfUrl: 'https://files.docsautomator.co/f/document.pdf' },
		});
		expect(calls[1]?.url).toBe(
			'https://api.docsautomator.co/job/job%2Fa%20%2B%3F',
		);
	});

	it('separates the automation ID query from the body used to update an automation', async () => {
		reply(200, { message: 'updated' });
		await endpointFor('automations.update')(ctx(), {
			docId: 'template & two',
			isPreview: false,
		});
		expect(calls[0]).toMatchObject({
			url: 'https://api.docsautomator.co/updateAutomation?docId=template+%26+two',
			method: 'PUT',
			body: '{"isPreview":false}',
		});
	});

	it('accepts empty 2xx for reads and writes', async () => {
		reply(200, undefined);
		await expect(endpointFor('automations.list')(ctx(), {})).resolves.toEqual({
			ok: true,
			status: 200,
		});
		reply(204, undefined);
		await expect(
			endpointFor('automations.delete')(ctx(), { docId: 'template-1' }),
		).resolves.toEqual({ ok: true, status: 204 });
	});

	it('keeps an accepted write receipt and removes secret values before returning unexpected JSON', async () => {
		reply(202, [
			{
				signingUrl: 'https://sign.example.test/s/private',
				id: 'job-1',
				detail: KEY,
			},
		]);
		await expect(
			endpointFor('documents.create')(ctx(), { automationId: 'template-1' }),
		).resolves.toEqual({
			ok: true,
			status: 202,
			response: [{ id: 'job-1', detail: '[REDACTED]' }],
		});
	});

	it('does not replay document creation on a 429', async () => {
		reply(429, { message: 'limit reached' });
		await expect(
			endpointFor('documents.create')(ctx(), { automationId: 'template-1' }),
		).rejects.toMatchObject({ status: 429 });
		expect(calls).toHaveLength(1);
	});
});

describe('responses', () => {
	it('refuses an object route that answers a list', async () => {
		reply(200, [1, 2]);
		await expect(endpointFor('automations.list')(ctx(), {})).rejects.toThrow(
			/did not match its documented schema/,
		);
	});
});

describe('errors', () => {
	it('preserves the original provider reason with empty credential and ordinary placeholders', async () => {
		reply(400, { message: 'A document name is required.' });
		await expect(
			endpointFor('documents.create')(ctx(), {
				automationId: 'sample-template',
				data: { PIN: '', label: '' },
			}),
		).rejects.toMatchObject({
			status: 400,
			message: 'DocsAutomator 400: A document name is required.',
		});
	});
	it('scrubs numeric and punctuation-only credential echoes while retaining ordinary numbers', async () => {
		reply(400, {
			message: 'PIN 7942 must match !!!!',
			diagnostics: [7942, 52],
		});
		await expect(
			endpointFor('documents.create')(ctx(), {
				automationId: 'sample-template',
				data: { PIN: 7942, password: '!!!!', subtotal: 52 },
			}),
		).rejects.toMatchObject({
			status: 400,
			message: 'DocsAutomator 400: PIN [REDACTED] must match [REDACTED]',
			body: { diagnostics: ['[REDACTED]', 52] },
		});
	});
	it('keeps the status and reason and drops the request data', async () => {
		const operation = docsautomatorOperations.find((o) => o.request === 'json');
		assert.ok(operation);
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('DocsAutomator 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('reads the common error body shapes', () => {
		expect(
			docsautomatorErrorMessage(404, 'Not Found', { message: 'gone' }),
		).toBe('DocsAutomator 404: gone');
		expect(docsautomatorErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'DocsAutomator 400: nope',
		);
		expect(
			docsautomatorErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('DocsAutomator 400: nested');
		expect(
			docsautomatorErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('DocsAutomator 422: name: field required');
		expect(docsautomatorErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'DocsAutomator 502: Bad Gateway',
		);
	});
});

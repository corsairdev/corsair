import assert from 'node:assert/strict';
import { ApiError } from 'corsair/http';
import {
	baseUrlOf,
	DOCUGENERATE_API_BASE,
	docugenerateErrorMessage,
} from './client';
import { docugenerateEndpointsNested } from './endpoints/catalog';
import {
	docugenerateDefinitions,
	docugenerateOperations,
} from './endpoints/manifest';
import { queryValue } from './endpoints/operations';
import type { DocuGenerateContext } from './index';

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

const KEY = 'mock-docugenerate-key';

function ctx(options: Record<string, string> = {}): DocuGenerateContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as DocuGenerateContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (
	ctx: DocuGenerateContext,
	input: unknown,
) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = docugenerateEndpointsNested;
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
		current = docugenerateDefinitions[current.$ref];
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
	it.each(docugenerateOperations.map((o) => [o.id, o] as const))(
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
			const base = new URL(DOCUGENERATE_API_BASE);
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
			expect(calls[0]?.headers['authorization']).toBe(`${KEY}`);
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
		for (const o of docugenerateOperations) {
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
		expect(baseUrlOf({ key: KEY, options: {} })).toBe(DOCUGENERATE_API_BASE);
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
		const operation = docugenerateOperations.find(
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

describe('published DocuGenerate contracts', () => {
	it('sends inline rows as one multipart JSON value, with the raw API key', async () => {
		reply(201, {
			id: 'doc-1',
			document_uri:
				'https://storage.googleapis.com/docugenerate.appspot.com/file?token=private',
		});
		await expect(
			endpointFor('documents.generate')(ctx(), {
				template_id: 'template-1',
				data: [{ Name: 'Test' }, { Name: 'Other' }],
				output_format: '.pdf',
			}),
		).resolves.toMatchObject({ id: 'doc-1' });
		expect(calls[0]).toMatchObject({
			url: 'https://api.docugenerate.com/v1/document',
			method: 'POST',
			headers: { authorization: KEY, accept: 'application/json' },
		});
		const form = calls[0]?.body as FormData;
		expect(form.getAll('data')).toEqual(['[{"Name":"Test"},{"Name":"Other"}]']);
	});

	it('requests unstored binary output and keeps the exact file bytes', async () => {
		const bytes = new Uint8Array([37, 80, 68, 70, 10, 255]);
		reply(201, bytes, 'application/octet-stream');
		await expect(
			endpointFor('documents.generate')(ctx(), {
				template_id: 'template-1',
				file: {
					base64: 'TmFtZQpUZXN0Cg==',
					filename: 'rows.csv',
					contentType: 'text/csv',
				},
				return_binary: true,
			}),
		).resolves.toMatchObject({
			contentBase64: Buffer.from(bytes).toString('base64'),
			byteLength: bytes.length,
		});
		expect(calls[0]?.headers.accept).toBe('application/octet-stream');
		const form = calls[0]?.body as FormData;
		expect(form.has('return_binary')).toBe(false);
		expect((form.get('file') as File).name).toBe('rows.csv');
	});

	it('uses the stored tenant region before the option and falls back with a stored API key', async () => {
		const tenant = ctx({ region: 'eu' });
		const settings = {
			...tenant,
			keys: { ...tenant.keys, get_region: async () => 'au' },
		} as DocuGenerateContext;
		reply(200, []);
		await endpointFor('templates.list')(settings, {});
		const fallback = {
			...settings,
			keys: { ...settings.keys, get_region: async () => '' },
		} as DocuGenerateContext;
		reply(200, []);
		await endpointFor('templates.list')(fallback, {});
		expect(calls.map((request) => request.url)).toEqual([
			'https://api.au.docugenerate.com/v1/template',
			'https://api.eu.docugenerate.com/v1/template',
		]);
	});

	it('keeps the download flag local and rejects an unexpected download host', async () => {
		reply(200, {
			id: 'doc-1',
			document_uri: 'https://unknown.example.test/file?token=secret',
		});
		await expect(
			endpointFor('documents.get')(ctx(), { id: 'doc-1', download: true }),
		).rejects.toThrow('Could not download the file from DocuGenerate storage.');
		expect(calls).toHaveLength(1);
		expect(calls[0]?.url).toBe(
			'https://api.docugenerate.com/v1/document/doc-1',
		);
	});

	it('does not repeat writes after throttling', async () => {
		reply(429, { message: 'Quota reached' });
		await expect(
			endpointFor('documents.generate')(ctx(), {
				template_id: 'template-1',
				data: {},
			}),
		).rejects.toMatchObject({
			status: 429,
			message: 'DocuGenerate 429: Quota reached',
		});
		expect(calls).toHaveLength(1);
	});

	it('masks numeric and punctuation-only credentials and leaves empty fields harmless', async () => {
		reply(400, {
			message: 'PIN 7942 and passcode !!!! rejected',
			details: [7942, 52],
		});
		await expect(
			endpointFor('documents.generate')(ctx(), {
				template_id: 'template-1',
				data: {
					PIN: 7942,
					passcode: '!!!!',
					subtotal: 52,
					password: '',
					label: '',
				},
			}),
		).rejects.toMatchObject({
			status: 400,
			body: { details: ['[REDACTED]', 52] },
			message:
				'DocuGenerate 400: PIN [REDACTED] and passcode [REDACTED] rejected',
		});
	});
});

describe('responses', () => {
	it('refuses an object route that answers a list', async () => {
		const operation = docugenerateOperations.find(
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
		const operation = docugenerateOperations.find((o) => o.request === 'json');
		assert.ok(operation);
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('DocuGenerate 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('reads the common error body shapes', () => {
		expect(
			docugenerateErrorMessage(404, 'Not Found', { message: 'gone' }),
		).toBe('DocuGenerate 404: gone');
		expect(docugenerateErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'DocuGenerate 400: nope',
		);
		expect(
			docugenerateErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('DocuGenerate 400: nested');
		expect(
			docugenerateErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('DocuGenerate 422: name: field required');
		expect(docugenerateErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'DocuGenerate 502: Bad Gateway',
		);
	});
});

it('accepts plain and nested template tags in the same list', async () => {
	const data = [
		{
			id: 'template-1',
			tags: { valid: ['Date', { Items: ['Name', 'Quantity'] }], invalid: [] },
		},
	];
	reply(200, data);
	await expect(endpointFor('templates.list')(ctx(), {})).resolves.toEqual(data);
});

it('honors the default proxy even when a region setting is present', async () => {
	const context = {
		...ctx({ region: 'eu', baseUrl: 'https://proxy.example.test' }),
		tenantId: 'default',
	} as DocuGenerateContext;
	reply(200, []);
	await endpointFor('templates.list')(context, {
		folder: ['Legal', 'Contracts'],
	});
	expect(calls[0]?.url).toBe(
		'https://proxy.example.test/v1/template?folder=Legal&folder=Contracts',
	);
});

it('reports a lost unstored file as a delivery failure without replaying generation', async () => {
	const stream = new ReadableStream<Uint8Array>({
		start(controller) {
			controller.error(new Error('fixture interruption'));
		},
	});
	const mock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(stream, {
			status: 201,
			headers: { 'content-type': 'application/octet-stream' },
		}),
	);
	await expect(
		endpointFor('documents.generate')(ctx(), {
			template_id: 'template-1',
			data: { Name: 'Example' },
			return_binary: true,
		}),
	).resolves.toEqual({
		ok: true,
		status: 201,
		fileUnavailable: 'transfer_failed',
	});
	expect(mock).toHaveBeenCalledTimes(1);
});

it.each([
	['an empty 201', 201, undefined, 'application/json'],
	['a JSON diagnostic', 200, { message: 'queued' }, 'application/json'],
])(
	'reports %s to return_binary as no file, once',
	async (_name, status, body, type) => {
		reply(status, body, type);
		await expect(
			endpointFor('documents.generate')(ctx(), {
				template_id: 'template-1',
				data: { Name: 'Example' },
				return_binary: true,
			}),
		).resolves.toEqual({ ok: true, status, fileUnavailable: 'not_returned' });
		expect(calls).toHaveLength(1);
	},
);

it('keeps a stored Document when a binary request gets JSON metadata back', async () => {
	reply(201, { id: 'doc_8f2k1x9q', name: 'Invoice' });
	await expect(
		endpointFor('documents.generate')(ctx(), {
			template_id: 'template-1',
			data: { Name: 'Example' },
			return_binary: true,
		}),
	).resolves.toMatchObject({ id: 'doc_8f2k1x9q', name: 'Invoice' });
});

it('returns an unstored file above the 700 KB core default inline, as base64', async () => {
	const bytes = new Uint8Array(1024 * 1024).fill(65);
	reply(201, bytes, 'application/octet-stream');
	const result = (await endpointFor('documents.generate')(ctx(), {
		template_id: 'template-1',
		data: { Name: 'Example' },
		return_binary: true,
	})) as Record<string, unknown>;
	expect(result.contentOmitted).toBeUndefined();
	expect(result.byteLength).toBe(bytes.length);
	expect(Buffer.from(String(result.contentBase64), 'base64')).toEqual(
		Buffer.from(bytes),
	);
});

it('returns a small text file as base64, as return_binary documents', async () => {
	const bytes = new TextEncoder().encode('Name: Example\n');
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(bytes, {
			status: 201,
			headers: {
				'content-type': 'text/plain',
				'content-disposition': 'attachment; filename="out.txt"',
			},
		}),
	);
	const result = (await endpointFor('documents.generate')(ctx(), {
		template_id: 'template-1',
		data: { Name: 'Example' },
		return_binary: true,
	})) as Record<string, unknown>;
	expect(result.text).toBeUndefined();
	expect(result.contentBase64).toBe(Buffer.from(bytes).toString('base64'));
});

import { EAGLEDOC_API_BASE } from './client';
import { eagledocEndpointsNested } from './endpoints/catalog';
import { eagledocDefinitions, eagledocOperations } from './endpoints/manifest';
import { queryValue } from './endpoints/operations';
import type { EagleDocContext } from './index';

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

const KEY = 'mock-eagledoc-key';

function ctx(options: Record<string, string> = {}): EagleDocContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as EagleDocContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: EagleDocContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = eagledocEndpointsNested;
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
		current = eagledocDefinitions[current.$ref];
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
	it.each(eagledocOperations.map((o) => [o.id, o] as const))(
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
			await endpointFor(id)(ctx(), args);
			expect(calls).toHaveLength(1);
			const url = new URL(String(calls[0]?.url));
			const base = new URL(EAGLEDOC_API_BASE);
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
			expect(calls[0]?.headers['api-key']).toBe(`${KEY}`);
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
				const body = calls[0]?.body;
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

it('uploads multiple pages under the repeated file part without setting a multipart boundary manually', async () => {
	const file = {
		base64: 'JVBERi0xLjY=',
		filename: 'invoice.pdf',
		contentType: 'application/pdf',
	};
	reply(200, { docType: 'Invoice', message: 'Processed' });
	await endpointFor('invoices.extract')(ctx(), {
		file: [file, file],
		privacy: true,
		subBusinessRef: 'A-1023',
	});
	const url = new URL(calls[0]?.url ?? '');
	expect(url.origin + url.pathname).toBe(
		'https://de.eagle-doc.com/api/invoice/v1/processing',
	);
	expect(url.searchParams.get('privacy')).toBe('true');
	expect(calls[0]).toMatchObject({
		method: 'POST',
		headers: { 'api-key': 'mock-eagledoc-key', 'x-sub-business-ref': 'A-1023' },
	});
	expect(calls[0]?.headers['content-type']).toBeUndefined();
	expect((calls[0]?.body as FormData).getAll('file')).toHaveLength(2);
});

it('sends the documented raw base64 string to the invoice variant', async () => {
	reply(200, { docType: 'Invoice' });
	await endpointFor('invoices.extractBase64')(ctx(), {
		base64: 'JVBERi0xLjY=',
		polygon: true,
	});
	const url = new URL(calls[0]?.url ?? '');
	expect(url.origin + url.pathname).toBe(
		'https://de.eagle-doc.com/api/invoice/v1/base64/processing',
	);
	expect(url.searchParams.get('polygon')).toBe('true');
	expect(calls[0]?.body).toBe('JVBERi0xLjY=');
	expect(calls[0]?.headers['content-type']).toBe('text/plain');
});

it('polls and deletes a batch task using its query ID', async () => {
	const taskId = '665f1c9d3a2b4e0011cd77ef';
	reply(200, { taskId, status: 'Processing', numberOfFiles: 1 });
	await expect(
		endpointFor('tasks.get')(ctx(), { taskId }),
	).resolves.toMatchObject({ status: 'Processing' });
	reply(204, undefined);
	await expect(endpointFor('tasks.delete')(ctx(), { taskId })).resolves.toEqual(
		{ ok: true, status: 204 },
	);
	expect(calls.map(({ method, url }) => ({ method, url }))).toEqual([
		{
			method: 'GET',
			url: `https://de.eagle-doc.com/api/doc/task/v1?taskId=${taskId}`,
		},
		{
			method: 'DELETE',
			url: `https://de.eagle-doc.com/api/doc/task/v1?taskId=${taskId}`,
		},
	]);
});

it('keeps the provider message code for an exhausted quota', async () => {
	reply(405, { message: 'Access to the API not allowed', messageCode: 1234 });
	await expect(
		endpointFor('usage.getCurrent')(ctx(), {}),
	).rejects.toMatchObject({
		status: 405,
		message: 'EagleDoc 405: Access to the API not allowed (1234)',
	});
});

it('redacts digit-only and punctuation-only credentials and ignores empty values', async () => {
	const { cleanEagleDocError, collectEagleDocInput } = await import(
		'./privacy'
	);
	const sent = new Set<string>(),
		secrets = new Set<string>();
	collectEagleDocInput('memo', '', sent, secrets);
	collectEagleDocInput('api_key', '', sent, secrets);
	collectEagleDocInput('pin', 12345, sent, secrets);
	collectEagleDocInput('token', '!!!', sent, secrets);
	expect(
		cleanEagleDocError(
			{ message: 'Invalid credential 12345 or !!!.' },
			'',
			sent,
			[...secrets],
			undefined,
		).message,
	).toBe('Invalid credential [REDACTED] or [REDACTED].');
});

it('returns structured invoice fields and the text lines from each page', async () => {
	reply(200, {
		docType: 'Invoice',
		general: {
			ShopName: { value: 'Example Company', page: 1, confidence: 0.9 },
		},
		productItems: [{ ProductName: { value: 'Paper', page: 1 } }],
		fullText: [['Use ?code=example in the sample query'], ['Second page']],
	});
	await expect(
		endpointFor('invoices.extractBase64')(ctx(), {
			base64: 'dGVzdA==',
			fullText: true,
		}),
	).resolves.toMatchObject({
		general: { ShopName: { value: 'Example Company' } },
		fullText: [['Use ?code=example in the sample query'], ['Second page']],
	});
});

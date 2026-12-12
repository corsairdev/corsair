import { downloadPublicFile } from 'corsair/http';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	downloadPublicFile: jest.fn(),
}));

import { DIGITS_API_BASE } from './client';
import { digitsEndpointsNested } from './endpoints/catalog';
import { digitsDefinitions, digitsOperations } from './endpoints/manifest';
import { queryValue } from './endpoints/operations';
import type { DigitsContext } from './index';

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

const KEY = 'mock-digits-key';

function ctx(options: Record<string, string> = {}): DigitsContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as DigitsContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: DigitsContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = digitsEndpointsNested;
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
		current = digitsDefinitions[current.$ref];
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
	it.each(digitsOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
			if (operation.response === 'file') {
				reply(200, {
					downloadUrl: 'https://files.digits.com/document.pdf?signature=mock',
				});
				jest.mocked(downloadPublicFile).mockResolvedValueOnce({
					bytes: Buffer.from('%PDF-1.6'),
					contentType: 'application/pdf',
					url: 'https://files.digits.com/document.pdf',
				});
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
			const url = new URL(String(calls[0]?.url));
			const base = new URL(DIGITS_API_BASE);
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

it('maps the entity selector and cursor to literal Digits query names', async () => {
	reply(200, { threads: [], nextCursor: 'next-thread-page' });
	await digitsEndpointsNested.commentThreads.list(ctx(), {
		entityId: 'entity_2025',
		limit: 20,
	});
	reply(200, { threads: [] });
	await digitsEndpointsNested.commentThreads.list(ctx(), {
		entityId: 'entity_2025',
		cursor: 'next-thread-page',
		limit: 20,
	});
	expect(calls[0]).toMatchObject({
		method: 'GET',
		headers: { authorization: 'Bearer mock-digits-key' },
	});
	const first = new URL(calls[0]?.url ?? '');
	const second = new URL(calls[1]?.url ?? '');
	expect(first.origin + first.pathname).toBe(
		'https://connect.digits.com/v1/comments/threads',
	);
	expect(Object.fromEntries(first.searchParams)).toEqual({
		'entity.id': 'entity_2025',
		limit: '20',
	});
	expect(Object.fromEntries(second.searchParams)).toEqual({
		'entity.id': 'entity_2025',
		cursor: 'next-thread-page',
		limit: '20',
	});
});

it('sends an exact multipart file and optional If-None-Match header', async () => {
	reply(200, { id: 'doc_8f2k1x9q', fileName: 'invoice.pdf' });
	await endpointFor('documents.upload')(ctx(), {
		file: {
			base64: 'JVBERi0xLjY=',
			filename: 'invoice.pdf',
			contentType: 'application/pdf',
		},
		externalId: 'invoice-2025',
		entityId: 'entity_2025',
		ifNoneMatch: '*',
	});
	const call = calls[0];
	const url = new URL(call?.url ?? '');
	expect(url.origin + url.pathname).toBe(
		'https://connect.digits.com/v1/document',
	);
	expect(Object.fromEntries(url.searchParams)).toEqual({
		externalId: 'invoice-2025',
		'entity.id': 'entity_2025',
	});
	expect(call?.method).toBe('POST');
	expect(call?.headers['if-none-match']).toBe('*');
	expect(call?.headers['content-type']).toBeUndefined();
	expect(call?.body).toBeInstanceOf(FormData);
	const part = (call?.body as FormData).get('file');
	expect(part).toBeInstanceOf(File);
	expect((part as File).name).toBe('invoice.pdf');
	expect(await (part as File).text()).toBe('%PDF-1.6');
});

it('sends a document-association delete using the declared route', async () => {
	reply(204, undefined);
	const args = docs.apiExamples['documents.dissociate']?.args;
	await endpointFor('documents.dissociate')(ctx(), args);
	expect(calls[0]?.method).toBe('DELETE');
	expect(new URL(calls[0]?.url ?? '').pathname).toMatch(
		/^\/v1\/document\/[^/]+\/associations$/,
	);
});

it('retains Digits status and error details without credential echoes', async () => {
	reply(400, {
		code: 'INVALID_ARGUMENT',
		message: 'Invalid request for mock-digits-key',
	});
	await expect(
		digitsEndpointsNested.organization.get(ctx(), {}),
	).rejects.toMatchObject({
		status: 400,
		message: 'Digits 400: Invalid request for [REDACTED] (INVALID_ARGUMENT)',
	});
});

it('preserves error messages when ordinary and secret leaves are empty', async () => {
	const { cleanDigitsError, collectDigitsInput } = await import('./privacy');
	const sent = new Set<string>();
	const secrets = new Set<string>();
	collectDigitsInput('token', '', sent, secrets);
	collectDigitsInput('memo', '', sent, secrets);
	expect(
		cleanDigitsError(
			{ message: 'A field is missing.' },
			'',
			sent,
			[...secrets],
			undefined,
		).message,
	).toBe('A field is missing.');
});

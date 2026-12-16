import { SAGEACCOUNTING_API_BASE } from './client';
import { sageaccountingEndpointsNested } from './endpoints/catalog';
import {
	sageaccountingDefinitions,
	sageaccountingOperations,
} from './endpoints/manifest';
import { queryValue } from './endpoints/operations';
import type { SageAccountingContext } from './index';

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

const KEY = 'mock-sageaccounting-key';

function ctx(options: Record<string, string> = {}): SageAccountingContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as SageAccountingContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (
	ctx: SageAccountingContext,
	input: unknown,
) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = sageaccountingEndpointsNested;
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
		current = sageaccountingDefinitions[current.$ref];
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
	it.each(sageaccountingOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
			if (operation.response === 'file') {
				reply(200, new Uint8Array([80, 75, 3, 4]), 'application/octet-stream');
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
			const base = new URL(SAGEACCOUNTING_API_BASE);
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

it('uses the stored business ID before default options and sends it with bearer auth', async () => {
	const connection = {
		...ctx({ businessId: 'option-business' }),
		tenantId: 'default',
		keys: { get_business_id: async () => 'stored-business' },
	} as unknown as SageAccountingContext;
	reply(200, {
		$total: 2,
		$page: 1,
		$items: [
			{ id: 'bb8a5c50b8304c08b7c368b4686496c6', displayed_as: 'A contact' },
		],
	});
	await expect(
		sageaccountingEndpointsNested.contacts.list(connection, {
			items_per_page: 1,
			page: 1,
		}),
	).resolves.toMatchObject({
		$items: [{ id: 'bb8a5c50b8304c08b7c368b4686496c6' }],
	});
	reply(200, { $total: 2, $page: 2, $items: [] });
	await sageaccountingEndpointsNested.contacts.list(connection, {
		items_per_page: 1,
		page: 2,
	});
	expect(calls[0]).toMatchObject({
		method: 'GET',
		headers: {
			'x-business': 'stored-business',
			authorization: 'Bearer mock-sageaccounting-key',
		},
	});
	for (const [index, page] of [1, 2].entries()) {
		const url = new URL(calls[index]?.url ?? '');
		expect(url.origin + url.pathname).toBe(
			'https://api.accounting.sage.com/v3.1/contacts',
		);
		expect(Object.fromEntries(url.searchParams)).toEqual({
			items_per_page: '1',
			page: String(page),
		});
	}
});

it('falls back to the default business option when the stored token has no business ID', async () => {
	const connection = {
		...ctx({ businessId: 'option-business' }),
		tenantId: 'default',
		keys: { get_business_id: async () => null },
	} as unknown as SageAccountingContext;
	reply(200, { $items: [] });
	await sageaccountingEndpointsNested.contacts.list(connection, {});
	expect(calls[0]?.headers['x-business']).toBe('option-business');
});

it('sends the required X-Idempotency-Key header on a tax-return request', async () => {
	reply(202, undefined);
	const idempotencyKey = '0014d7b9-618c-40aa-9930-3403e0b425be';
	await endpointFor('draftTaxReturns.create')(ctx(), { idempotencyKey });
	expect(calls[0]).toMatchObject({
		url: 'https://api.accounting.sage.com/v3.1/draft_tax_returns',
		method: 'POST',
		headers: { 'x-idempotency-key': idempotencyKey },
	});
});

it('uses the Sage attachment Accept contract', async () => {
	reply(200, new Uint8Array([37, 80, 68, 70]), 'application/octet-stream');
	await endpointFor('attachments.download')(ctx(), {
		key: 'bb8a5c50b8304c08b7c368b4686496c6',
	});
	expect(calls[0]).toMatchObject({
		url: 'https://api.accounting.sage.com/v3.1/attachments/bb8a5c50b8304c08b7c368b4686496c6/file',
		method: 'GET',
		headers: { accept: 'application/octet-stream' },
	});
});

it('deletes a contact through the exact path', async () => {
	reply(204, undefined);
	await endpointFor('contacts.delete')(ctx(), {
		key: 'bb8a5c50b8304c08b7c368b4686496c6',
	});
	expect(calls[0]).toMatchObject({
		url: 'https://api.accounting.sage.com/v3.1/contacts/bb8a5c50b8304c08b7c368b4686496c6',
		method: 'DELETE',
	});
});

it('keeps the Sage error code and reason and skips empty input values', async () => {
	const { collectSageAccountingInput, cleanSageAccountingError } = await import(
		'./privacy'
	);
	const sent = new Set<string>();
	const secrets = new Set<string>();
	collectSageAccountingInput('description', '', sent, secrets);
	collectSageAccountingInput('api_key', '', sent, secrets);
	expect(
		cleanSageAccountingError(
			[{ $errorCode: 'RecordNotFound', $message: 'Record not found' }],
			'',
			sent,
			[...secrets],
			undefined,
		),
	).toMatchObject({ message: 'Record not found', code: 'RecordNotFound' });
});

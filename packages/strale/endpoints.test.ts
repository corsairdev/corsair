import { STRALE_API_BASE } from './client';
import { straleEndpointsNested } from './endpoints/catalog';
import { straleDefinitions, straleOperations } from './endpoints/manifest';
import { queryValue } from './endpoints/operations';
import type { StraleContext } from './index';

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

const KEY = 'mock-strale-key';

function ctx(options: Record<string, string> = {}): StraleContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as StraleContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: StraleContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = straleEndpointsNested;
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
		current = straleDefinitions[current.$ref];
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
	it.each(straleOperations.map((o) => [o.id, o] as const))(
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
			const base = new URL(STRALE_API_BASE);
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

it('reads the documented wallet balance with bearer auth', async () => {
	reply(200, { balance_cents: 200, currency: 'EUR' });
	await expect(
		straleEndpointsNested.wallet.getBalance(ctx(), {}),
	).resolves.toEqual({
		balance_cents: 200,
		currency: 'EUR',
	});
	expect(calls[0]).toMatchObject({
		url: 'https://api.strale.io/v1/wallet/balance',
		method: 'GET',
		headers: { authorization: 'Bearer mock-strale-key' },
	});
});

it('posts the documented IBAN request and handles the 202 poll response', async () => {
	const id = 'bba7ce65-0542-45cd-a057-ed6199422028';
	reply(202, {
		transaction_id: id,
		status: 'executing',
		capability_used: 'iban-validate',
		price_cents: 0,
	});
	await expect(
		straleEndpointsNested.capabilities.execute(ctx(), {
			capability_slug: 'iban-validate',
			inputs: { iban: 'SE4550000000058398257466' },
			max_price_cents: 5,
		}),
	).resolves.toMatchObject({ transaction_id: id, status: 'executing' });
	expect(calls[0]).toMatchObject({
		url: 'https://api.strale.io/v1/do',
		method: 'POST',
		headers: { 'content-type': 'application/json' },
	});
	expect(JSON.parse(String(calls[0]?.body))).toEqual({
		capability_slug: 'iban-validate',
		inputs: { iban: 'SE4550000000058398257466' },
		max_price_cents: 5,
	});
});

it('passes the binding tenant in an asynchronous callback URL', async () => {
	reply(202, {
		transaction_id: 'bba7ce65-0542-45cd-a057-ed6199422028',
		status: 'executing',
	});
	await straleEndpointsNested.capabilities.execute(
		{ ...ctx(), tenantId: 'finance-a' },
		{
			capability_slug: 'iban-validate',
			inputs: { iban: 'SE4550000000058398257466' },
			max_price_cents: 5,
			callback_url: 'https://example.com/hooks?tenantId=other',
		},
	);
	expect(JSON.parse(String(calls[0]?.body))).toMatchObject({
		callback_url: 'https://example.com/hooks?tenantId=finance-a',
	});
});

it('deletes one documented transaction and accepts a 204', async () => {
	reply(204, undefined);
	await expect(
		straleEndpointsNested.transactions.delete(ctx(), {
			id: 'bba7ce65-0542-45cd-a057-ed6199422028',
		}),
	).resolves.toEqual({ ok: true, status: 204 });
	expect(calls[0]).toMatchObject({
		url: 'https://api.strale.io/v1/transactions/bba7ce65-0542-45cd-a057-ed6199422028',
		method: 'DELETE',
	});
});

it('rejects omitted execution budgets and an unsupported capability before sending', async () => {
	await expect(
		endpointFor('capabilities.execute')(ctx(), {
			capability_slug: 'iban-validate',
			inputs: {},
		}),
	).rejects.toThrow('max_price_cents');
	await expect(
		endpointFor('capabilities.execute')(ctx(), {
			capability_slug: 'resolve-arbitrary-tool',
			inputs: {},
			max_price_cents: 5,
		}),
	).rejects.toThrow('capability_slug');
	expect(calls).toHaveLength(0);
});

it('preserves the documented error fields with empty input leaves', async () => {
	reply(400, {
		error_code: 'budget_exceeded',
		message: 'The capability exceeds the maximum price.',
	});
	await expect(
		straleEndpointsNested.capabilities.execute(ctx(), {
			capability_slug: 'iban-validate',
			inputs: { iban: '', reference: '' },
			max_price_cents: 1,
		}),
	).rejects.toMatchObject({
		status: 400,
		message:
			'Strale 400: The capability exceeds the maximum price. (budget_exceeded)',
	});
});

it('masks account numbers from execution results at any depth', async () => {
	reply(200, {
		result: {
			status: 'completed',
			output: { bban: '50000000058398257466', valid: true },
		},
	});
	const value = await straleEndpointsNested.capabilities.execute(ctx(), {
		capability_slug: 'iban-validate',
		inputs: { iban: 'SE4550000000058398257466' },
		max_price_cents: 5,
	});
	expect(value).toMatchObject({ result: { output: { valid: true } } });
	expect(value).not.toHaveProperty('result.output.bban');
});

it('accepts a fractional per-item time budget for a batch', async () => {
	reply(200, { status: 'completed', batch_id: 'mock-batch' });
	await expect(
		endpointFor('capabilities.executeBatch')(ctx(), {
			capability_slug: 'iban-validate',
			inputs: [{}],
			max_total_price_cents: 5,
			timeout_seconds: 5.5555,
		}),
	).resolves.toMatchObject({ batch_id: 'mock-batch' });
});

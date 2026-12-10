import assert from 'node:assert/strict';
import {
	AMAZON_SP_RESTRICTED_ROUTES,
	AMAZON_SP_SANDBOX_ROUTES,
	amazonSellingPartnerHost,
	baseUrlOf,
} from './client';
import { amazonsellingpartnerEndpointsNested } from './endpoints/catalog';
import {
	amazonsellingpartnerDefinitions,
	amazonsellingpartnerOperations,
} from './endpoints/manifest';
import { schemaFromOpenApi } from './endpoints/openapi-schema';
import { queryValue } from './endpoints/operations';
import type { AmazonSellingPartnerContext } from './index';

// Every call goes through the real client and core transport; only fetch is fake.

type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is whatever fetch was given (a JSON string).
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
		// A restricted operation first asks the Tokens API for its RDT.
		if (String(input).endsWith('/tokens/2021-03-01/restrictedDataToken')) {
			return new Response(
				JSON.stringify({ restrictedDataToken: RDT, expiresIn: 3600 }),
				{ status: 200, headers: { 'content-type': 'application/json' } },
			);
		}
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

const KEY = 'Atza|IwEBIK7c3d9f1a0b2e4';
const RDT = 'Atz.sprdt|IQEBLjAsAhQ7rdt';

function ctx(
	options: Record<string, string> = { region: 'na' },
): AmazonSellingPartnerContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as AmazonSellingPartnerContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (
	ctx: AmazonSellingPartnerContext,
	input: unknown,
) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = amazonsellingpartnerEndpointsNested;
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
		current = amazonsellingpartnerDefinitions[current.$ref];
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
	// Download operations make a second call for the file; vendor.test.ts covers them.
	it.each(
		amazonsellingpartnerOperations
			.filter((o) => !o.path.includes('#'))
			.map((o) => [o.id, o] as const),
	)('%s sends its documented method, route and auth', async (id, operation) => {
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
		const routeKey = `${operation.method} ${operation.path}`;
		const sandbox = AMAZON_SP_SANDBOX_ROUTES.has(routeKey);
		const restricted = AMAZON_SP_RESTRICTED_ROUTES.has(routeKey);
		const host = amazonSellingPartnerHost(
			'na',
			sandbox ? 'sandbox' : 'production',
		);
		const result = await endpointFor(id)(
			ctx(sandbox ? { region: 'na', environment: 'sandbox' } : undefined),
			args,
		);
		if (restricted) {
			// The RDT request names this call's method and path.
			const minted = calls.shift();
			expect(minted?.url).toBe(`${host}/tokens/2021-03-01/restrictedDataToken`);
			expect(minted?.headers['x-amz-access-token']).toBe(KEY);
			const resource = JSON.parse(String(minted?.body)).restrictedResources[0];
			expect(resource.method).toBe(operation.method);
			expect(`${host}${resource.path}`).toBe(
				String(calls[0]?.url).split('?')[0],
			);
		}
		expect(calls).toHaveLength(1);
		if (operation.response === 'empty') {
			expect(result).toEqual({ success: true });
		}
		const url = new URL(String(calls[0]?.url));
		const base = new URL(host);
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
		expect(calls[0]?.headers['x-amz-access-token']).toBe(
			restricted ? RDT : KEY,
		);
		if (operation.request === 'json' && !operation.bodyField) {
			const body = JSON.parse(String(calls[0]?.body ?? '{}'));
			for (const [name, value] of Object.entries(args)) {
				const where = properties[name]?.['x-corsair-in'] ?? 'body';
				const wire =
					(properties[name]?.['x-corsair-name'] as string | undefined) ?? name;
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
			if (typeof value === 'object' && value !== null && !Array.isArray(value))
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
	});
});

describe('requests', () => {
	it('encodes path values so they stay one segment', async () => {
		// An operation whose path field takes free text (no pattern or format).
		let found: [string, string] | undefined;
		for (const o of amazonsellingpartnerOperations) {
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

	it("sends each call to the account's region in the app's environment", async () => {
		const options = { region: 'eu' };
		expect(await baseUrlOf({ options })).toBe(
			'https://sellingpartnerapi-eu.amazon.com',
		);
		expect(
			await baseUrlOf({ options: { ...options, environment: 'sandbox' } }),
		).toBe('https://sandbox.sellingpartnerapi-eu.amazon.com');
		// The account's stored region wins; the option is the default tenant's fallback only.
		const keys = { get_region: () => Promise.resolve(' FE ') };
		expect(await baseUrlOf({ options, keys })).toBe(
			'https://sellingpartnerapi-fe.amazon.com',
		);
		await expect(baseUrlOf({ options, tenantId: 'seller-2' })).rejects.toThrow(
			'region is not set',
		);
		// The environment is app-level: the integration's stored value applies to every tenant.
		const integration = (environment: string) => ({
			get_region: () => Promise.resolve('na'),
			get_integration_credentials: () =>
				Promise.resolve({ client_id: null, client_secret: null, environment }),
		});
		expect(
			await baseUrlOf({
				options: {},
				keys: integration('sandbox'),
				tenantId: 'seller-2',
			}),
		).toBe('https://sandbox.sellingpartnerapi-na.amazon.com');
		await expect(
			baseUrlOf({
				options: { environment: 'production' },
				keys: integration('sandbox'),
			}),
		).rejects.toThrow('disagree');
		await expect(baseUrlOf({ options: { region: 'us' } })).rejects.toThrow(
			'"na", "eu" or "fe"',
		);
	});

	it('refuses a sandbox-only operation in production', async () => {
		reply(200, {});
		await expect(
			endpointFor('fbaInventory.createInventoryItem')(
				ctx(),
				docs.apiExamples['fbaInventory.createInventoryItem']?.args ?? {},
			),
		).rejects.toThrow('only in the sandbox');
		expect(calls).toHaveLength(0);
	});

	it('rejects bad input before sending anything', async () => {
		const operation = amazonsellingpartnerOperations.find(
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
	it("hands back a landed write's answer of an unexpected shape (Y90)", async () => {
		const write = amazonsellingpartnerOperations.find(
			(o) =>
				o.method !== 'GET' &&
				o.response === 'json' &&
				!o.emptyOk &&
				resolveSchema(o.output).type === 'object',
		);
		assert.ok(write);
		reply(200, [1, 2]);
		await expect(
			endpointFor(write.id)(ctx(), docs.apiExamples[write.id]?.args ?? {}),
		).resolves.toEqual([1, 2]);
		reply(200, '<html>proxy</html>', 'text/html');
		await expect(
			endpointFor(write.id)(ctx(), docs.apiExamples[write.id]?.args ?? {}),
		).resolves.toBe('<html>proxy</html>');
		const removal = amazonsellingpartnerOperations.find(
			(o) => o.method !== 'GET' && o.response === 'empty',
		);
		if (removal) {
			reply(200, { id: 'x1' });
			await expect(
				endpointFor(removal.id)(
					ctx(),
					docs.apiExamples[removal.id]?.args ?? {},
				),
			).resolves.toEqual({ success: true, body: { id: 'x1' } });
		}
	});

	it('refuses a JSON route that answers something other than JSON', async () => {
		const operation = amazonsellingpartnerOperations.find(
			(o) => o.method === 'GET' && o.response === 'json',
		);
		assert.ok(operation);
		reply(200, '<html>proxy</html>', 'text/html');
		await expect(
			endpointFor(operation.id)(
				ctx(),
				docs.apiExamples[operation.id]?.args ?? {},
			),
		).rejects.toThrow(/answered without a valid JSON body/);
	});

	it('refuses an object route that answers a list', async () => {
		const operation = amazonsellingpartnerOperations.find(
			(o) =>
				o.method === 'GET' &&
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

describe('allOf', () => {
	it('folds a member that only lists required fields into the object (Y95)', () => {
		const schema = schemaFromOpenApi(
			{
				allOf: [
					{ type: 'object', properties: { label: { type: 'string' } } },
					{ required: ['label'], description: 'The label is required.' },
				],
			},
			'request',
			new Map(),
		);
		expect(schema.safeParse({}).success).toBe(false);
		expect(schema.safeParse({ label: 'a', lable: 'b' }).success).toBe(false);
		expect(schema.safeParse({ label: 'a' }).success).toBe(true);
	});
});

import { ApiError } from 'corsair/http';
import {
	BUSINESSCENTRAL_API_BASE,
	baseUrlOf,
	businesscentralErrorMessage,
	makeBusinessCentralRequest,
	withoutRequestData,
} from './client';
import { businesscentralEndpointsNested } from './endpoints/catalog';
import {
	businesscentralDefinitions,
	businesscentralOperations,
} from './endpoints/manifest';
import { customerMapKeys } from './endpoints/openapi-schema';
import { queryValue } from './endpoints/operations';
import type { BusinessCentralContext } from './index';

// Every call goes through the real client and core transport; only fetch is fake.

type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is a JSON string, a FormData or a Blob.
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

const KEY = 'microsoft-test-token';

function ctx(options: Record<string, string> = {}): BusinessCentralContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as BusinessCentralContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (
	ctx: BusinessCentralContext,
	input: unknown,
) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = businesscentralEndpointsNested;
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
		current = businesscentralDefinitions[current.$ref];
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
	it.each(businesscentralOperations.map((o) => [o.id, o] as const))(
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
				expect(result).toEqual({ success: true });
			}
			const url = new URL(String(calls[0]?.url));
			const base = new URL(BUSINESSCENTRAL_API_BASE);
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
			const route = operation.path.replace(/\{([^{}]+)\}/g, (_, wire: string) =>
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
			for (const [name, value] of Object.entries(args)) {
				const header = properties[name]?.['x-corsair-header'];
				if (typeof header === 'string')
					expect(calls[0]?.headers[header.toLowerCase()]).toBe(String(value));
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
		for (const o of businesscentralOperations) {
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
		if (!found) return;
		const [id, field] = found;
		reply(200, {});
		const args = { ...(docs.apiExamples[id]?.args ?? {}) };
		args[field] = 'a/../b c';
		await endpointFor(id)(ctx(), args).catch(() => undefined);
		expect(calls[0]?.url).toContain('a%2F..%2Fb%20c');
	});

	it('uses the baseUrl option for a self-hosted server or proxy', async () => {
		expect(baseUrlOf({ key: KEY, options: {} })).toBe(BUSINESSCENTRAL_API_BASE);
		expect(
			baseUrlOf({
				key: KEY,
				options: { baseUrl: 'https://proxy.example.com/' },
			}),
		).toBe('https://proxy.example.com');
		expect(() =>
			baseUrlOf({ key: KEY, options: { baseUrl: 'file:///etc/passwd' } }),
		).toThrow('https URL');
		// The key goes in a header: never over plain http to another host.
		expect(() =>
			baseUrlOf({ key: KEY, options: { baseUrl: 'http://proxy.example.com' } }),
		).toThrow('https URL');
		expect(
			baseUrlOf({ key: KEY, options: { baseUrl: 'http://localhost:8283/' } }),
		).toBe('http://localhost:8283');
	});

	it('rejects bad input before sending anything', async () => {
		const operation = businesscentralOperations.find(
			(o) => (o.input.required as string[] | undefined)?.length,
		);
		if (!operation) return;
		reply(200, {});
		await expect(endpointFor(operation.id)(ctx(), {})).rejects.toThrow(
			/Invalid input/,
		);
		expect(calls).toHaveLength(0);
	});
});

describe('responses', () => {
	it('refuses a JSON route that answers something other than JSON', async () => {
		const operation = businesscentralOperations.find(
			(o) => o.response === 'json',
		);
		if (!operation) return;
		reply(200, '<html>proxy</html>', 'text/html');
		await expect(
			endpointFor(operation.id)(
				ctx(),
				docs.apiExamples[operation.id]?.args ?? {},
			),
		).rejects.toThrow(/not JSON/);
	});

	it('refuses an object route that answers a list', async () => {
		const operation = businesscentralOperations.find(
			(o) =>
				o.response === 'json' &&
				!o.emptyOk &&
				resolveSchema(o.output).type === 'object',
		);
		if (!operation) return;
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
		const operation = businesscentralOperations.find(
			(o) => o.request === 'json',
		);
		if (!operation) return;
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('BusinessCentral 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('scrubs sent strings and the key from the error body', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/things/{id}',
				path: { id: 'thing-42' },
				body: { content: 'my private memory about Ada' },
			},
			{
				url: `${BUSINESSCENTRAL_API_BASE}/things/thing-42`,
				ok: false,
				status: 422,
				statusText: 'Unprocessable',
				body: {
					detail: `bad content my private memory about Ada for thing-42 with ${KEY}`,
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY);
		const text = JSON.stringify(clean.body);
		expect(text).not.toContain('my private memory');
		expect(text).not.toContain('thing-42');
		expect(text).not.toContain(KEY);
		expect(clean.url).toBe(`${BUSINESSCENTRAL_API_BASE}/things/{id}`);
		expect(clean.status).toBe(422);
	});

	it('scrubs file names and map keys the caller chose', () => {
		const form = new FormData();
		form.append('note', 'quarterly plan');
		form.append(
			'file',
			new File([new Uint8Array([1])], 'alice@example.test.pdf'),
		);
		const error = new ApiError(
			{ method: 'POST', url: '/upload', formData: undefined, body: form },
			{
				url: `${BUSINESSCENTRAL_API_BASE}/upload`,
				ok: false,
				status: 400,
				statusText: 'Bad',
				body: {
					message:
						'alice@example.test.pdf rejected; key bob@example.test unknown; quarterly plan',
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, BUSINESSCENTRAL_API_BASE, [
			'bob@example.test',
		]);
		expect(clean.message).not.toContain('alice@example.test');
		expect(clean.message).not.toContain('bob@example.test');
		expect(clean.message).not.toContain('quarterly plan');
	});

	it('finds the keys a caller chose inside map fields', () => {
		const schema = {
			type: 'object',
			properties: {
				name: { type: 'string' },
				metadata: { type: 'object', additionalProperties: { type: 'string' } },
			},
		};
		expect(
			customerMapKeys(schema, {
				name: 'x',
				metadata: { 'carol@example.test': 'y' },
			}),
		).toEqual(['carol@example.test']);
	});

	it('sends a single-attempt request once, even on a 429', async () => {
		reply(429, { message: 'daily limit reached' });
		const error = await makeBusinessCentralRequest(
			{ key: 'k', options: {} },
			{ method: 'GET', path: '/single-attempt', singleAttempt: true },
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(429);
		expect(calls).toHaveLength(1);
	});

	it('marks every single-attempt route in the manifest', async () => {
		const operation = businesscentralOperations.find((o) => o.singleAttempt);
		if (!operation) return;
		reply(429, { message: 'daily limit reached' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect((error as ApiError).status).toBe(429);
		expect(calls).toHaveLength(1);
	});

	it('refuses a binary body on a text route', async () => {
		const operation = businesscentralOperations.find(
			(o) => o.response === 'text',
		);
		if (!operation) return;
		reply(200, new Uint8Array([42]), 'application/octet-stream');
		await expect(
			endpointFor(operation.id)(
				ctx(),
				docs.apiExamples[operation.id]?.args ?? {},
			),
		).rejects.toThrow(/not text/);
	});

	it('reads the common error body shapes', () => {
		expect(
			businesscentralErrorMessage(404, 'Not Found', { message: 'gone' }),
		).toBe('BusinessCentral 404: gone');
		expect(businesscentralErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'BusinessCentral 400: nope',
		);
		expect(
			businesscentralErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('BusinessCentral 400: nested');
		expect(
			businesscentralErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('BusinessCentral 422: name: field required');
		expect(
			businesscentralErrorMessage(502, 'Bad Gateway', '<html></html>'),
		).toBe('BusinessCentral 502: Bad Gateway');
	});
});

describe('Microsoft Learn Business Central requests', () => {
	it('follows the OData collection continuation in the same environment', async () => {
		// Tips for working with the APIs and Get companies.
		const company = {
			id: '824820a2-508c-ed11-aada-000d3a298ab3',
			systemVersion: '21.2.49946.51685',
			timestamp: 50516,
			name: 'CRONUS US',
			displayName: 'CRONUS USA, Inc.',
		};
		const nextLink =
			'https://api.businesscentral.dynamics.com/v2.0/Production/api/v2.0/companies?$skiptoken=companies%2Bnext';
		reply(200, { value: [company], '@odata.nextLink': nextLink });
		const list = endpointFor('companies.list');
		await expect(
			list(ctx(), { environment: 'Production', top: 1 }),
		).resolves.toEqual({ value: [company], '@odata.nextLink': nextLink });
		reply(200, { value: [] });
		await expect(
			list(ctx(), { environment: 'Production', nextLink }),
		).resolves.toEqual({ value: [] });
		expect(calls.map(({ method, url }) => [method, url])).toEqual([
			[
				'GET',
				'https://api.businesscentral.dynamics.com/v2.0/Production/api/v2.0/companies?%24top=1',
			],
			['GET', nextLink],
		]);
	});

	it('keeps the documented OData query error reason', async () => {
		reply(400, {
			error: {
				code: 'BadRequest_NotFound',
				message: 'Bad Request - Error in query syntax',
			},
		});
		await expect(
			endpointFor('companies.list')(ctx(), { environment: 'Production' }),
		).rejects.toMatchObject({
			name: 'ApiError',
			status: 400,
			message: expect.stringContaining('Bad Request - Error in query syntax'),
		});
		expect(calls[0]).toMatchObject({
			method: 'GET',
			url: 'https://api.businesscentral.dynamics.com/v2.0/Production/api/v2.0/companies',
		});
	});

	it('sends the documented order fields to a company', async () => {
		// Create salesOrders
		const input = {
			orderDate: '2023-09-01',
			customerNumber: 'GL00000008',
			currencyCode: 'GBP',
			paymentTermsId: '3bb5b4b6-ea4c-43ca-ba1c-3b69e29a6668',
		};
		const order = {
			id: 'b6f4017a-b749-ee11-ad0b-a1422c0f7f1f',
			number: '101005',
			orderDate: '2023-09-01',
			postingDate: '2023-09-02',
			status: 'Draft',
		};
		reply(201, order);
		await expect(
			endpointFor('salesOrders.create')(ctx(), {
				environment: 'Production',
				companyId: '824820a2-508c-ed11-aada-000d3a298ab3',
				...input,
			}),
		).resolves.toEqual(order);
		expect(calls[0]).toMatchObject({
			method: 'POST',
			url: 'https://api.businesscentral.dynamics.com/v2.0/Production/api/v2.0/companies(824820a2-508c-ed11-aada-000d3a298ab3)/salesOrders',
		});
		expect(JSON.parse(String(calls[0]?.body))).toEqual(input);
	});

	it('deletes a customer using the ETag header', async () => {
		// Delete customers
		reply(204, undefined);
		await expect(
			endpointFor('customers.delete')(ctx(), {
				environment: 'Production',
				companyId: '824820a2-508c-ed11-aada-000d3a298ab3',
				customerId: 'f2a5738a-44e3-ea11-bb43-000d3a2feca1',
				ifMatch: 'W/"JzQ0O3h4eCc="',
			}),
		).resolves.toEqual({ success: true });
		expect(calls[0]).toMatchObject({
			method: 'DELETE',
			url: 'https://api.businesscentral.dynamics.com/v2.0/Production/api/v2.0/companies(824820a2-508c-ed11-aada-000d3a298ab3)/customers(f2a5738a-44e3-ea11-bb43-000d3a2feca1)',
			headers: { 'if-match': 'W/"JzQ0O3h4eCc="' },
			body: undefined,
		});
	});

	it('authenticates a sandbox read with the delegated bearer token', async () => {
		reply(200, { value: [] });
		await expect(
			endpointFor('companies.list')(ctx(), { environment: 'Sandbox' }),
		).resolves.toEqual({ value: [] });
		expect(calls[0]).toMatchObject({
			method: 'GET',
			url: 'https://api.businesscentral.dynamics.com/v2.0/Sandbox/api/v2.0/companies',
			headers: { authorization: 'Bearer microsoft-test-token' },
		});
	});
});

describe('Business Central subscriptions', () => {
	it('deletes a subscription using the quoted key and ETag', async () => {
		reply(204, undefined);
		await expect(
			endpointFor('subscriptions.delete')(ctx(), {
				environment: 'Production',
				subscriptionId: 'c670ea73cacb459bb51dc1740da2f1db',
				ifMatch: 'W/"abc123"',
			}),
		).resolves.toEqual({ success: true });
		expect(calls[0]).toMatchObject({
			method: 'DELETE',
			url: "https://api.businesscentral.dynamics.com/v2.0/Production/api/v2.0/subscriptions('c670ea73cacb459bb51dc1740da2f1db')",
			headers: { 'if-match': 'W/"abc123"' },
			body: undefined,
		});
	});
});

describe('Business Central safe diagnostics', () => {
	it('preserves the OData error code without exposing stored customer data', async () => {
		reply(400, {
			error: {
				code: 'Application_DialogException',
				message: 'Customer A123 has a stored balance of 12,345',
				details: [{ message: 'Stored address from a different customer' }],
			},
		});
		await expect(
			endpointFor('companies.list')(ctx(), { environment: 'Production' }),
		).rejects.toMatchObject({
			status: 400,
			body: { error: { code: 'Application_DialogException' } },
			message: 'BusinessCentral 400: Application_DialogException',
		});
	});

	it('redacts a continuation value from proxy error content before reconstructing the public error', async () => {
		reply(400, {
			message: 'Invalid cursor next+page?part or alternate+cursor',
		});
		const nextLink =
			'https://api.businesscentral.dynamics.com/v2.0/Production/api/v2.0/companies?token=next%2Bpage?part&$skiptoken=alternate%2Bcursor';
		await expect(
			endpointFor('companies.list')(ctx(), {
				environment: 'Production',
				nextLink,
			}),
		).rejects.toMatchObject({
			status: 400,
			message: 'BusinessCentral 400: Invalid cursor [REDACTED] or [REDACTED]',
		});
	});
});

it('redacts provider email addresses that overlap with a request value', async () => {
	reply(400, {
		message: 'Cannot use Ada.Lovelace@contoso.example for Contoso',
	});
	await expect(
		endpointFor('companies.list')(ctx(), {
			environment: 'Production',
			nextLink:
				'https://api.businesscentral.dynamics.com/v2.0/Production/api/v2.0/companies?token=Contoso',
		}),
	).rejects.toMatchObject({
		status: 400,
		body: { message: 'Cannot use [REDACTED] for [REDACTED]' },
		message: 'BusinessCentral 400: Cannot use [REDACTED] for [REDACTED]',
	});
});

it('bounds oversized provider diagnostics in both keys and values', async () => {
	const oversized = 'x'.repeat(96_000);
	reply(400, { message: oversized, [oversized]: 'Field diagnostic' });
	await expect(
		endpointFor('companies.list')(ctx(), { environment: 'Production' }),
	).rejects.toMatchObject({
		status: 400,
		body: {
			message: '[REDACTED]',
			'[REDACTED]#1': 'Field diagnostic',
		},
	});
});

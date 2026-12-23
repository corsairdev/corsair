// Every call goes through the real client and core transport; only fetch is fake. The wire shape
// of each route is checked against Salesloft's documented bodies in docs-guides.test.ts and
// vendor.test.ts; this file checks what holds for every operation and the transport edge cases.
import { SALESLOFT_ROUTE_ALIASES } from './client';
import { salesloftEndpointsNested } from './endpoints/catalog';
import { salesloftOperations } from './endpoints/manifest';
import type { SalesloftContext } from './index';

type Captured = {
	url: URL;
	method: string;
	headers: Headers;
	// `unknown` because fetch types the sent body loosely; it is a JSON string here.
	body: unknown;
};

let calls: Captured[] = [];

function reply(status: number, body: string | null) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		calls.push({
			url: new URL(String(input)),
			method: init?.method ?? 'GET',
			headers: new Headers(init?.headers),
			body: init?.body,
		});
		return new Response(body, {
			status,
			headers: body === null ? {} : { 'content-type': 'application/json' },
		});
	});
}

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

const KEY = 'salesloft-test-key-5d81c0';
const WEBHOOK_SECRET = 'whsec-salesloft-test-81f2';

function ctx(): SalesloftContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options: {},
		keys: {
			get_api_key: () => Promise.resolve(KEY),
			get_webhook_signature: () => Promise.resolve(WEBHOOK_SECRET),
		},
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as SalesloftContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: SalesloftContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = salesloftEndpointsNested;
	for (const part of id.split('.')) {
		node = (node as Record<string, unknown>)[part];
	}
	if (typeof node !== 'function') throw new Error(`no endpoint ${id}`);
	return node as AnyEndpoint;
}

beforeEach(() => {
	calls = [];
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('every operation', () => {
	it.each(salesloftOperations.map((o) => [o.id, o] as const))(
		'%s runs its catalog example: one call to api.salesloft.com/v2 with the key',
		async (id, operation) => {
			reply(
				operation.response === 'empty' ? 204 : 200,
				operation.response === 'empty' ? null : JSON.stringify({ data: [] }),
			);
			const args = docs.apiExamples[id]?.args ?? {};
			await endpointFor(id)(ctx(), args).catch(
				// A list-shaped stub doesn't match a single-record answer; the request is what counts.
				(error: Error) => {
					if (!/documented schema/.test(error.message)) throw error;
				},
			);
			expect(calls).toHaveLength(1);
			expect(calls[0]?.method).toBe(operation.method);
			expect(calls[0]?.url.origin).toBe('https://api.salesloft.com');
			const route = (SALESLOFT_ROUTE_ALIASES[operation.path] ?? operation.path)
				.replace(/\{(\w+)\}/g, '[^/]+')
				.replace(/\//g, '\\/');
			expect(calls[0]?.url.pathname).toMatch(new RegExp(`^\\/v2${route}$`));
			expect(calls[0]?.headers.get('authorization')).toBe(`Bearer ${KEY}`);
			if (operation.request === 'json') {
				expect(calls[0]?.headers.get('content-type')).toBe('application/json');
				const body = JSON.parse(String(calls[0]?.body));
				// Every body field of the example goes out as sent, under its own name.
				for (const [name, value] of Object.entries(args)) {
					const where = (
						operation.input.properties as Record<
							string,
							Record<string, unknown>
						>
					)[name]?.['x-corsair-in'];
					if (where === undefined || where === 'body') {
						expect([name, body[name]]).toEqual([name, value]);
					}
				}
			} else {
				expect(calls[0]?.body).toBeUndefined();
			}
		},
	);
});

describe('requests', () => {
	it('encodes a path value so it stays one segment', async () => {
		reply(200, JSON.stringify({ data: {} }));
		await endpointFor('externalIds.deleteOpportunity')(ctx(), {
			external_type: 'crm_lead',
			external_id: 'a/../b c',
		}).catch(() => undefined);
		expect(calls[0]?.url.pathname).toBe(
			'/v2/external/ids/crm_lead/opportunities/a%2F..%2Fb%20c',
		);
	});

	it('writes lists, ranges and modifiers with Rails brackets', async () => {
		reply(200, JSON.stringify({ data: [], metadata: {} }));
		await endpointFor('people.list')(ctx(), {
			ids: [1, 2],
			updated_at: { gt: '2026-01-01T00:00:00Z' },
			per_page: 25,
		});
		const query = calls[0]?.url.searchParams;
		expect(query?.getAll('ids[]')).toEqual(['1', '2']);
		expect(query?.get('updated_at[gt]')).toBe('2026-01-01T00:00:00Z');
		expect(query?.get('per_page')).toBe('25');
		expect(query?.has('ids')).toBe(false);
	});

	it('rejects bad input before sending anything', async () => {
		reply(200, JSON.stringify({ data: {} }));
		await expect(endpointFor('people.get')(ctx(), {})).rejects.toThrow(
			/Invalid input for salesloft people.get: id/,
		);
		expect(calls).toHaveLength(0);
	});

	it('refuses an unknown key at the top and inside a body object (Y18, Y36)', async () => {
		reply(200, JSON.stringify({ data: {} }));
		await expect(
			endpointFor('people.get')(ctx(), { id: '1', include: 'everything' }),
		).rejects.toThrow(/1 unknown field; this operation takes id/);
		await expect(
			endpointFor('people.list')(ctx(), {
				updated_at: { gt: '2026-01-01T00:00:00Z', after: '2026-01-02' },
			}),
		).rejects.toThrow(/updated_at: 1 unknown field/);
		await expect(
			endpointFor('conversations.createCall')(ctx(), {
				to: '+15555550123',
				from: '+15555550199',
				recording: { url: 'https://recordings.acme.example/1.mp3', note: 'x' },
			}),
		).rejects.toThrow(/recording: 1 unknown field/);
		expect(calls).toHaveLength(0);
	});
});

describe('responses', () => {
	it('refuses an HTML page in place of JSON', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response('<html>proxy login</html>', {
				status: 200,
				headers: { 'content-type': 'text/html' },
			}),
		);
		await expect(endpointFor('people.get')(ctx(), { id: '1' })).rejects.toThrow(
			/HTML page/,
		);
	});

	it('refuses a single-record route that answers a list', async () => {
		reply(200, JSON.stringify({ data: [{ id: '1' }] }));
		await expect(endpointFor('people.get')(ctx(), { id: '1' })).rejects.toThrow(
			/did not match its documented schema/,
		);
	});

	it('answers a 204 delete with { success: true }', async () => {
		reply(204, null);
		await expect(
			endpointFor('people.delete')(ctx(), { id: '1' }),
		).resolves.toEqual({ success: true });
	});
});

// Every call goes through the real client and core transport; only fetch is fake. The wire shape
// of each route is checked against Outreach's documented bodies in docs-guides.test.ts and
// vendor.test.ts; this file checks what holds for every operation and the transport edge cases.
import { OUTREACH_MEDIA_TYPE } from './client';
import { outreachEndpointsNested } from './endpoints/catalog';
import { outreachOperations } from './endpoints/manifest';
import type { OutreachContext } from './index';

type Captured = {
	url: URL;
	method: string;
	headers: Headers;
	// `unknown` because fetch types the sent body loosely; it is a JSON string here.
	body: unknown;
};

let calls: Captured[] = [];

function reply(status: number, body: string | null, contentType: string) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		calls.push({
			url: new URL(String(input)),
			method: init?.method ?? 'GET',
			headers: new Headers(init?.headers),
			body: init?.body,
		});
		return new Response(body, {
			status,
			headers: body === null ? {} : { 'content-type': contentType },
		});
	});
}

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

const KEY = 'outreach-test-token-5d81c0';

function ctx(): OutreachContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options: {},
		keys: {
			get_access_token: () => Promise.resolve(KEY),
			get_webhook_signature: () => Promise.resolve('whsec-outreach-test-81f2'),
		},
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as OutreachContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: OutreachContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = outreachEndpointsNested;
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
	it.each(outreachOperations.map((o) => [o.id, o] as const))(
		'%s runs its catalog example: one call to api.outreach.io with the token and JSON:API media',
		async (id, operation) => {
			reply(
				operation.emptyOk ? 204 : 200,
				operation.emptyOk
					? null
					: JSON.stringify({ data: [], definitions: {} }),
				OUTREACH_MEDIA_TYPE,
			);
			await endpointFor(id)(ctx(), docs.apiExamples[id]?.args ?? {}).catch(
				// A list-shaped stub doesn't match a single-resource answer; the request is what counts.
				(error: Error) => {
					if (!/documented schema/.test(error.message)) throw error;
				},
			);
			expect(calls).toHaveLength(1);
			expect(calls[0]?.method).toBe(operation.method);
			expect(calls[0]?.url.origin).toBe('https://api.outreach.io');
			expect(calls[0]?.url.pathname.startsWith('/api/v2/')).toBe(true);
			expect(calls[0]?.headers.get('authorization')).toBe(`Bearer ${KEY}`);
			expect(calls[0]?.headers.get('accept')).toBe(OUTREACH_MEDIA_TYPE);
			if (operation.request === 'json') {
				expect(calls[0]?.headers.get('content-type')).toBe(OUTREACH_MEDIA_TYPE);
				expect(Object.keys(JSON.parse(String(calls[0]?.body)))).toEqual([
					'data',
				]);
			} else {
				expect(calls[0]?.body).toBeUndefined();
			}
		},
	);
});

describe('requests', () => {
	it('encodes a path value so it stays one segment', async () => {
		reply(200, JSON.stringify({ data: [] }), OUTREACH_MEDIA_TYPE);
		await endpointFor('orgSettings.get')(ctx(), { id: 'a/../b c' }).catch(
			() => undefined,
		);
		expect(calls[0]?.url.pathname).toBe('/api/v2/orgSettings/a%2F..%2Fb%20c');
	});

	it('refuses a custom object name that is not an internal name', async () => {
		reply(200, JSON.stringify({ data: [] }), OUTREACH_MEDIA_TYPE);
		await expect(
			endpointFor('customObjects.list')(ctx(), { objectName: '../prospects' }),
		).rejects.toThrow(
			/Invalid input for outreach customObjects.list: objectName/,
		);
		expect(calls).toHaveLength(0);
	});

	it('rejects bad input before sending anything', async () => {
		reply(200, JSON.stringify({ data: [] }), OUTREACH_MEDIA_TYPE);
		await expect(endpointFor('prospects.get')(ctx(), {})).rejects.toThrow(
			/Invalid input for outreach prospects.get: id/,
		);
		expect(calls).toHaveLength(0);
	});
});

describe('responses', () => {
	it('refuses an HTML page in place of JSON', async () => {
		reply(200, '<html>proxy login</html>', 'text/html');
		await expect(
			endpointFor('prospects.get')(ctx(), { id: 1 }),
		).rejects.toThrow();
		expect(calls).toHaveLength(1);
	});

	it('refuses a single-resource route that answers a list', async () => {
		reply(
			200,
			JSON.stringify({ data: [{ type: 'prospect', id: 1 }] }),
			OUTREACH_MEDIA_TYPE,
		);
		await expect(
			endpointFor('prospects.get')(ctx(), { id: 1 }),
		).rejects.toThrow(/did not match its documented schema/);
	});

	it('answers a 204 delete with { success: true }', async () => {
		reply(204, null, OUTREACH_MEDIA_TYPE);
		await expect(
			endpointFor('prospects.delete')(ctx(), { id: 1 }),
		).resolves.toEqual({ success: true });
	});
});

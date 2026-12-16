import assert from 'node:assert/strict';
import { ApiError } from 'corsair/http';
import {
	baseUrlOf,
	makePromptLayerRequest,
	PROMPTLAYER_API_BASE,
	promptlayerErrorMessage,
} from './client';
import { promptlayerEndpointsNested } from './endpoints/catalog';
import { promptlayerOperations } from './endpoints/manifest';
import type { PromptLayerContext } from './index';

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

const KEY = 'mock-promptlayer-key';

function ctx(options: Record<string, string> = {}): PromptLayerContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as PromptLayerContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (
	ctx: PromptLayerContext,
	input: unknown,
) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = promptlayerEndpointsNested;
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

describe('requests', () => {
	it('encodes path values so they stay one segment', async () => {
		// A GET whose path field takes free text (no pattern or format).
		let found: [string, string] | undefined;
		for (const o of promptlayerOperations) {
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
		expect(baseUrlOf({ key: KEY, options: {} })).toBe(PROMPTLAYER_API_BASE);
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
		const operation = promptlayerOperations.find(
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
	it('refuses a read that answers another shape or HTML', async () => {
		reply(200, [1, 2]);
		await expect(
			endpointFor('folders.resolveId')(ctx(), {
				workspace_id: 1,
				path: 'Prompts',
			}),
		).rejects.toThrow(/did not match its documented schema/);
		reply(200, '<html>Sign in</html>', 'text/html');
		await expect(
			endpointFor('folders.resolveId')(ctx(), {
				workspace_id: 1,
				path: 'Prompts',
			}),
		).rejects.toThrow('answered with an HTML page, not JSON');
	});

	it('returns a landed write that answers another shape as raw (Y90)', async () => {
		reply(200, [1, 2]);
		await expect(
			endpointFor('tables.create')(ctx(), { title: 'Regression suite' }),
		).resolves.toEqual({ success: true, raw: [1, 2] });
	});

	it.each([
		[
			'an HTML page',
			'<html>Created</html>',
			'text/html',
			'<html>Created</html>',
		],
		['no body', undefined, 'application/json', ''],
	])(
		'returns a landed write that answers with %s',
		async (_, body, contentType, raw) => {
			reply(201, body, contentType);
			await expect(
				endpointFor('tables.create')(ctx(), { title: 'Regression suite' }),
			).resolves.toEqual({ success: true, raw });
		},
	);

	it('returns the text of a landed write on a route documented without a body', async () => {
		reply(200, 'deleted', 'text/plain');
		await expect(
			endpointFor('promptLabels.delete')(ctx(), { prompt_label_id: 7 }),
		).resolves.toEqual({ success: true, raw: 'deleted' });
	});

	it('masks credentials in a landed answer of another shape (Y110)', async () => {
		reply(200, {
			success: 'yes',
			nodes: [
				{
					name: 'call',
					node_type: 'ENDPOINT',
					configuration: {
						url: 'https://hooks.example.com/run?token=synthetic',
						headers: { Authorization: 'Bearer synthetic' },
					},
				},
			],
		});
		await expect(
			endpointFor('workflows.create')(
				ctx(),
				docs.apiExamples['workflows.create']?.args ?? {},
			),
		).resolves.toEqual({
			success: true,
			raw: {
				success: 'yes',
				nodes: [
					{
						name: 'call',
						node_type: 'ENDPOINT',
						configuration: {
							url: 'https://hooks.example.com/run',
							headers: { Authorization: '***' },
						},
					},
				],
			},
		});
	});
});

describe('errors', () => {
	it('keeps the status and reason and drops the request data', async () => {
		const operation = promptlayerOperations.find((o) => o.request === 'json');
		assert.ok(operation);
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('PromptLayer 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('sends a single-attempt request once, even on a 429', async () => {
		reply(429, {
			success: false,
			message: 'Rate limit exceeded. Please retry later.',
		});
		const error = await makePromptLayerRequest(
			{ key: 'k', options: {} },
			{
				method: 'GET',
				path: '/api/public/v2/requests/suggestions',
				singleAttempt: true,
			},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(429);
		expect(calls).toHaveLength(1);
	});

	it('marks only the documented search and suggestion throttles as single-attempt', () => {
		expect(
			promptlayerOperations
				.filter((operation) => operation.singleAttempt)
				.map((operation) => operation.id)
				.sort(),
		).toEqual(['requests.listSuggestions', 'requests.search']);
	});

	it('reads the common error body shapes', () => {
		expect(promptlayerErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'PromptLayer 404: gone',
		);
		expect(promptlayerErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'PromptLayer 400: nope',
		);
		expect(
			promptlayerErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('PromptLayer 400: nested');
		expect(
			promptlayerErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('PromptLayer 422: name: field required');
		expect(promptlayerErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'PromptLayer 502: Bad Gateway',
		);
	});
});

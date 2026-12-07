import { ApiError } from 'corsair/http';
import {
	baseUrlOf,
	makeVivaEngageRequest,
	VIVAENGAGE_API_BASE,
	vivaengageErrorMessage,
	withoutRequestData,
} from './client';
import { vivaengageEndpointsNested } from './endpoints/catalog';
import {
	vivaengageDefinitions,
	vivaengageOperations,
} from './endpoints/manifest';
import { customerMapKeys } from './endpoints/openapi-schema';
import { queryValue } from './endpoints/operations';
import type { VivaEngageContext } from './index';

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

function ctx(options: Record<string, string> = {}): VivaEngageContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as VivaEngageContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: VivaEngageContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = vivaengageEndpointsNested;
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
		current = vivaengageDefinitions[current.$ref];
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
	it.each(vivaengageOperations.map((o) => [o.id, o] as const))(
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
			const base = new URL(VIVAENGAGE_API_BASE);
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
		for (const o of vivaengageOperations) {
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
		expect(baseUrlOf({ key: KEY, options: {} })).toBe(VIVAENGAGE_API_BASE);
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
		const operation = vivaengageOperations.find(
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
		const operation = vivaengageOperations.find((o) => o.response === 'json');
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
		const operation = vivaengageOperations.find(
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
		const operation = vivaengageOperations.find((o) => o.request === 'json');
		if (!operation) return;
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('VivaEngage 400: bad thing');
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
				url: `${VIVAENGAGE_API_BASE}/things/thing-42`,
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
		expect(clean.url).toBe(`${VIVAENGAGE_API_BASE}/things/{id}`);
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
				url: `${VIVAENGAGE_API_BASE}/upload`,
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
		const clean = withoutRequestData(error, KEY, VIVAENGAGE_API_BASE, [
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
		const error = await makeVivaEngageRequest(
			{ key: 'k', options: {} },
			{ method: 'GET', path: '/single-attempt', singleAttempt: true },
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(429);
		expect(calls).toHaveLength(1);
	});

	it('marks every single-attempt route in the manifest', async () => {
		const operation = vivaengageOperations.find((o) => o.singleAttempt);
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
		const operation = vivaengageOperations.find((o) => o.response === 'text');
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
		expect(vivaengageErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'VivaEngage 404: gone',
		);
		expect(vivaengageErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'VivaEngage 400: nope',
		);
		expect(
			vivaengageErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('VivaEngage 400: nested');
		expect(
			vivaengageErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('VivaEngage 422: name: field required');
		expect(vivaengageErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'VivaEngage 502: Bad Gateway',
		);
	});
});

describe('Microsoft Learn Viva Engage requests', () => {
	it('uses older_than to read an earlier page of network messages', async () => {
		// /messages.json - Get describes the response fields and uses 2912 as the last message.
		const page = {
			messages: [
				{
					id: 2912,
					sender_id: 805,
					network_id: 12,
					thread_id: 2912,
					privacy: 'public',
				},
			],
			meta: { older_available: true },
		};
		reply(200, page);
		const list = endpointFor('messages.list');
		await expect(list(ctx(), {})).resolves.toEqual(page);
		reply(200, { messages: [], meta: { older_available: false } });
		await expect(list(ctx(), { older_than: 2912 })).resolves.toEqual({
			messages: [],
			meta: { older_available: false },
		});
		expect(calls.map(({ method, url }) => [method, url])).toEqual([
			['GET', 'https://www.yammer.com/api/v1/messages.json'],
			['GET', 'https://www.yammer.com/api/v1/messages.json?older_than=2912'],
		]);
	});

	it('maps the documented unauthorized body and keeps its provider message', async () => {
		// Call Yammer APIs
		reply(401, {
			response: { message: 'Token not found.', code: 16, stat: 'fail' },
		});
		await expect(
			endpointFor('users.getCurrent')(ctx(), {}),
		).rejects.toMatchObject({
			name: 'ApiError',
			status: 401,
			message: expect.stringContaining('Token not found.'),
		});
		expect(calls[0]).toMatchObject({
			method: 'GET',
			url: 'https://www.yammer.com/api/v1/users/current.json',
		});
	});

	it('posts a reply as form data using the documented field names', async () => {
		// /messagesPost.json
		const output = {
			messages: [
				{ id: 3516, thread_id: 2912, body: { plain: 'The draft is ready.' } },
			],
		};
		reply(201, output);
		await expect(
			endpointFor('messages.send')(ctx(), {
				body: 'The draft is ready.',
				replied_to_id: 2912,
			}),
		).resolves.toEqual(output);
		expect(calls[0]).toMatchObject({
			method: 'POST',
			url: 'https://www.yammer.com/api/v1/messages.json',
			headers: { 'content-type': 'application/x-www-form-urlencoded' },
		});
		expect(
			Object.fromEntries(new URLSearchParams(String(calls[0]?.body))),
		).toEqual({ body: 'The draft is ready.', replied_to_id: '2912' });
	});

	it('requires one explicit recipient, community, network, or reply destination', async () => {
		await expect(
			endpointFor('messages.send')(ctx(), { body: 'The draft is ready.' }),
		).rejects.toThrow('requires exactly one');
		await expect(
			endpointFor('messages.send')(ctx(), {
				body: 'The draft is ready.',
				group_id: 25,
				network_id: 12,
			}),
		).rejects.toThrow('requires exactly one');
		expect(calls).toHaveLength(0);
	});

	it('deletes a message with query parameters and no body', async () => {
		// /messages/[:id] - Delete
		reply(200, undefined);
		await expect(
			endpointFor('messages.delete')(ctx(), { message_id: 2912, purge: false }),
		).resolves.toEqual({ success: true });
		expect(calls[0]).toMatchObject({
			method: 'DELETE',
			url: 'https://www.yammer.com/api/v1/messages/2912?purge=false',
			body: undefined,
		});
	});

	it('sends the delegated Yammer bearer token with the current user request', async () => {
		// /users/current.json - Get
		const output = { id: 805, name: 'Contoso user', email: 'user@contoso.com' };
		reply(200, output);
		await expect(endpointFor('users.getCurrent')(ctx(), {})).resolves.toEqual(
			output,
		);
		expect(calls[0]).toMatchObject({
			method: 'GET',
			url: 'https://www.yammer.com/api/v1/users/current.json',
			headers: { authorization: 'Bearer microsoft-test-token' },
		});
	});
});

describe('Viva Engage attachments and pagination', () => {
	it('sends one form field for each attached file', async () => {
		reply(201, { messages: [{ id: 3516 }] });
		await endpointFor('messages.send')(ctx(), {
			body: 'Two attachments',
			group_id: 25,
			'attached_objects[]': ['uploaded_file:123456', 'uploaded_file:234567'],
		});
		const form = new URLSearchParams(String(calls[0]?.body));
		expect(form.getAll('attached_objects[]')).toEqual([
			'uploaded_file:123456',
			'uploaded_file:234567',
		]);
	});

	it('paginates users who reacted to a message', async () => {
		reply(200, [{ id: 805 }]);
		await expect(
			endpointFor('users.listReactions')(ctx(), { message_id: 2912, page: 2 }),
		).resolves.toEqual([{ id: 805 }]);
		expect(calls[0]).toMatchObject({
			method: 'GET',
			url: 'https://www.yammer.com/api/v1/users/liked_message/2912.json?page=2',
		});
	});
});

it('keeps decoded form values out of the API error', async () => {
	reply(400, { message: 'Rejected Confidential draft' });
	await expect(
		endpointFor('messages.send')(ctx(), {
			body: 'Confidential draft',
			group_id: 25,
		}),
	).rejects.toMatchObject({
		status: 400,
		body: { message: 'Rejected [REDACTED]' },
	});
});

describe('Viva Engage redacted diagnostics', () => {
	it('matches complete search text and redacts addresses in distinct error keys', async () => {
		const search = 'Confidential draft for ada@example.test';
		reply(400, {
			message: `Rejected ${search}`,
			details: {
				'alice@example.test': 'First diagnostic',
				'bob@example.test': 'Second diagnostic',
			},
		});
		await expect(
			endpointFor('search.query')(ctx(), { search }),
		).rejects.toMatchObject({
			status: 400,
			body: {
				message: 'Rejected [REDACTED]',
				details: {
					'[REDACTED]#0': 'First diagnostic',
					'[REDACTED]#1': 'Second diagnostic',
				},
			},
		});
	});

	it('omits oversized provider diagnostics and preserves the HTTP status', async () => {
		reply(400, { message: 'x'.repeat(96_000) });
		await expect(
			endpointFor('search.query')(ctx(), { search: 'example' }),
		).rejects.toMatchObject({
			status: 400,
			body: { message: '[REDACTED]' },
		});
	});
});

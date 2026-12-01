import { ApiError } from 'corsair/http';
import {
	AGENTPHONE_API_BASE,
	baseUrlOf,
	makeAgentPhoneRequest,
	withoutRequestData,
} from './client';
import { agentphoneEndpointsNested } from './endpoints/catalog';
import {
	agentphoneDefinitions,
	agentphoneOperations,
} from './endpoints/manifest';
import { queryValue } from './endpoints/operations';
import type { AgentPhoneContext } from './index';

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
	once = false,
) {
	const respond: typeof fetch = async (input, init) => {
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
	};
	const fetchMock = jest.spyOn(globalThis, 'fetch');
	if (once) fetchMock.mockImplementationOnce(respond);
	else fetchMock.mockImplementation(respond);
}

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

const KEY = 'agentphone-test-credential';

function ctx(options: Record<string, string> = {}): AgentPhoneContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as AgentPhoneContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: AgentPhoneContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = agentphoneEndpointsNested;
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
		current = agentphoneDefinitions[current.$ref];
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
	const cases = agentphoneOperations
		.filter((operation) => operation.response !== 'text')
		.map((operation) => [operation.id, operation] as const);

	it.each(cases)(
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
			const base = new URL(AGENTPHONE_API_BASE);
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
				const body = calls[0]?.body;
				expect(
					body === undefined ? undefined : JSON.parse(String(body)),
				).toEqual(args[operation.bodyField]);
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
	it('encodes the plus sign in a plain E.164 phone number once', async () => {
		reply(200, {});
		await endpointFor('contacts.getCapabilities')(ctx(), {
			phone_number: '+12025550101',
		});
		const url = new URL(String(calls[0]?.url));
		expect(url.search).toContain('phone_number=%2B12025550101');
		expect(url.searchParams.get('phone_number')).toBe('+12025550101');
	});

	it('keeps the sub-account in the header and message fields in the body', async () => {
		reply(200, {});
		const input = {
			subAccountId: 'sub_example',
			number_id: 'num_example',
			to_number: '+12025550101',
			body: 'Test appointment reminder',
		};
		await endpointFor('messages.send')(ctx(), input);
		expect(calls[0]?.headers['x-sub-account-id']).toBe(input.subAccountId);
		expect(JSON.parse(String(calls[0]?.body))).toEqual({
			number_id: input.number_id,
			to_number: input.to_number,
			body: input.body,
		});
	});

	it('preserves the number message cursor and direction', async () => {
		const page = {
			data: [{ id: 'msg_example', direction: 'inbound', body: 'Sample text' }],
			hasMore: true,
			nextCursor: 'next-page',
		};
		reply(200, page);
		await expect(
			endpointFor('numbers.listMessages')(ctx(), {
				numberId: 'num_example',
				cursor: 'page-first',
				limit: 10,
			}),
		).resolves.toEqual(page);
		const url = new URL(String(calls[0]?.url));
		expect(url.pathname).toBe('/v1/numbers/num_example/messages');
		expect(url.searchParams.get('cursor')).toBe('page-first');
	});

	it('encodes path values so they stay one segment', async () => {
		// A GET whose path field takes free text (no pattern or format).
		let found: [string, string] | undefined;
		for (const o of agentphoneOperations) {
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
		expect(baseUrlOf({ key: KEY, options: {} })).toBe(AGENTPHONE_API_BASE);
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
		const operation = agentphoneOperations.find(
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
	it.each([
		['upstream is unavailable', 'text/plain'],
		['"JSON-shaped text"', 'text/plain'],
		['<html>proxy</html>', 'text/html'],
		[new TextEncoder().encode('{"truncated":'), 'application/json'],
	])(
		'rejects malformed or non-JSON replies on calls.get',
		async (body, contentType) => {
			reply(200, body, contentType);
			await expect(
				endpointFor('calls.get')(ctx(), { callId: 'call_example' }),
			).rejects.toThrow(/not JSON/);
		},
	);

	it('rejects JSON strings containing invalid UTF-8 bytes', async () => {
		reply(200, Uint8Array.from([0x22, 0xff, 0x22]));
		await expect(
			endpointFor('calls.get')(ctx(), { callId: 'call_example' }),
		).rejects.toThrow(/not valid UTF-8/);
	});

	it('preserves valid JSON strings, including text that looks like HTML', async () => {
		reply(200, '<html>JSON string</html>');
		await expect(
			endpointFor('calls.get')(ctx(), { callId: 'call_example' }),
		).resolves.toBe('<html>JSON string</html>');
	});

	it('accepts an empty documented 204 response', async () => {
		reply(204, undefined);
		await expect(
			endpointFor('contacts.delete')(ctx(), { contactId: 'contact_example' }),
		).resolves.toEqual({ success: true });
	});

	it('accepts whitespace-only replies on a bodiless route', async () => {
		reply(200, '\r\n', 'text/plain');
		await expect(
			endpointFor('contacts.delete')(ctx(), { contactId: 'contact_example' }),
		).resolves.toEqual({ success: true });
	});

	it.each([
		[{ success: true }, 'application/json'],
		['<html>proxy</html>', 'text/html'],
	])(
		'rejects unexpected payloads on a bodiless route',
		async (body, contentType) => {
			reply(200, body, contentType);
			await expect(
				endpointFor('contacts.delete')(ctx(), { contactId: 'contact_example' }),
			).rejects.toThrow(/unexpected response body/);
		},
	);

	it('rejects a missing body when JSON is required', async () => {
		reply(200, undefined);
		await expect(
			endpointFor('calls.get')(ctx(), { callId: 'call_example' }),
		).rejects.toThrow(/returned no JSON response/);
	});

	it('refuses an object route that answers a list', async () => {
		const operation = agentphoneOperations.find(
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
	it('keeps HTTP diagnostics while discarding provider text and request data', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/v1/numbers/{number_id}',
				path: { number_id: 'num_private' },
				headers: { Authorization: KEY },
			},
			{
				url: `${AGENTPHONE_API_BASE}/v1/numbers/num_private`,
				ok: false,
				status: 409,
				statusText: 'Unknown contact +12025550102',
				body: {
					error: {
						code: 'DELIVERY_UNCONFIRMED',
						message: 'Contact +12025550103',
						details: { secret: KEY },
					},
				},
			},
			'Provider text and personal data',
			{ retryAfter: 3000, rateLimitRemaining: 0 },
		);
		const clean = withoutRequestData(error);
		expect(clean).toBeInstanceOf(ApiError);
		expect(clean.message).toBe(
			'AgentPhone 409: Conflict (DELIVERY_UNCONFIRMED)',
		);
		expect(clean.statusText).toBe('Conflict');
		expect(clean.body).toEqual({ error: { code: 'DELIVERY_UNCONFIRMED' } });
		expect(clean.request).toEqual({
			method: 'POST',
			url: '/v1/numbers/{number_id}',
		});
		expect(clean.url).toBe(`${AGENTPHONE_API_BASE}/v1/numbers/{number_id}`);
		expect(clean.retryAfter).toBe(3000);
		expect(clean.rateLimitRemaining).toBe(0);
	});

	it('keeps the error code, field names and request id of a live AgentPhone error', () => {
		const requestId = '385a702f-73f5-442a-8a43-107279d40110';
		const validation = withoutRequestData(
			new ApiError(
				{ method: 'GET', url: '/v1/usage/by-agent' },
				{
					url: `${AGENTPHONE_API_BASE}/v1/usage/by-agent`,
					ok: false,
					status: 422,
					statusText: 'Unprocessable Entity',
					body: {
						detail: 'Validation error',
						error: {
							message: 'Validation error',
							code: 'VALIDATION_ERROR',
							type: 'validation_error',
							details: [
								{
									field: 'body.metadata.private_key',
									message: "Input should be 'week'",
									type: 'literal_error',
								},
							],
						},
						request_id: requestId,
					},
				},
				'Validation error',
			),
		);
		expect(validation.message).toBe(
			'AgentPhone 422: Unprocessable Entity (VALIDATION_ERROR: body.metadata)',
		);
		expect(validation.body).toEqual({
			error: {
				code: 'VALIDATION_ERROR',
				type: 'validation_error',
				details: [{ field: 'body.metadata', type: 'literal_error' }],
			},
			request_id: requestId,
		});

		const notFound = withoutRequestData(
			new ApiError(
				{ method: 'GET', url: '/v1/agents/{agent_id}' },
				{
					url: `${AGENTPHONE_API_BASE}/v1/agents/agt_private`,
					ok: false,
					status: 404,
					statusText: 'Not Found',
					body: {
						detail: 'Agent agt_private not found',
						error: {
							message: 'Agent agt_private not found',
							code: 'AGENT_NOT_FOUND',
							type: 'not_found',
						},
					},
				},
				'Agent agt_private not found',
			),
		);
		expect(notFound.message).toBe(
			'AgentPhone 404: Not Found (AGENT_NOT_FOUND)',
		);
		expect(JSON.stringify(notFound.body)).not.toContain('agt_private');
	});

	it('drops unknown provider codes and echoed metadata at any depth', async () => {
		const privateKey = 'private_metadata_key';
		const metadata = Array.from({ length: 15 }).reduce<object>(
			(inner) => ({ nested: inner }),
			{ [privateKey]: 'private value' },
		);
		reply(422, {
			code: privateKey,
			detail: { metadata, phone: '+12025550102' },
		});
		const error = await endpointFor('conversations.update')(ctx(), {
			subAccountId: 'sub_private_scope',
			conversationId: 'conv_example',
			metadata,
		}).catch((cause: unknown) => cause);

		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.message).toMatch(/^AgentPhone 422:/);
		expect(api.message).not.toContain(privateKey);
		expect(api.body).toBeUndefined();
		expect(api.request.body).toBeUndefined();
		expect(api.request.headers).toBeUndefined();
		expect(calls).toHaveLength(1);
		expect(JSON.parse(String(calls[0]?.body))).toEqual({ metadata });
	});

	it('sends a single-attempt request once, even on a 429', async () => {
		reply(429, { message: 'daily limit reached' });
		const error = await makeAgentPhoneRequest(
			{ key: 'k', options: {} },
			{ method: 'GET', path: '/single-attempt', singleAttempt: true },
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(429);
		expect(calls).toHaveLength(1);
	});

	it.each(
		agentphoneOperations.filter(
			(operation) =>
				operation.singleAttempt && operation.id !== 'numbers.lookup',
		),
	)('$id sends a single request on 429', async (operation) => {
		reply(429, {});
		await expect(
			endpointFor(operation.id)(
				ctx(),
				docs.apiExamples[operation.id]?.args ?? {},
			),
		).rejects.toMatchObject({ status: 429 });
		expect(calls).toHaveLength(1);
	});

	it('makes exactly one billed number lookup on 429', async () => {
		reply(429, {});
		await expect(
			endpointFor('numbers.lookup')(ctx(), { phoneNumbers: '+12025550101' }),
		).rejects.toMatchObject({ status: 429 });
		expect(calls).toHaveLength(1);
		expect(
			new URL(String(calls[0]?.url)).searchParams.get('phoneNumbers'),
		).toBe('+12025550101');
	});

	it.each([
		'RATE_LIMITED',
		'OUTBOUND_LIMIT_REACHED',
		'NEW_CONVERSATION_LIMIT_REACHED',
		'CONVERSATION_AWAITING_REPLY',
		'CONVERSATION_STREAK_LIMIT',
		'CONVERSATION_INACTIVE',
	])(
		'preserves the documented rate-limit code %s without retrying a send',
		async (code) => {
			reply(429, {
				error: { code, message: 'A recipient-specific explanation' },
			});
			await expect(
				endpointFor('messages.send')(
					ctx(),
					docs.apiExamples['messages.send']?.args,
				),
			).rejects.toMatchObject({ status: 429, body: { error: { code } } });
			expect(calls).toHaveLength(1);
		},
	);
});

describe('transcript replay', () => {
	const args = { callId: 'call_example', subAccountId: 'sub_example' };
	const turn = 'event: turn\ndata: {"content":"Sample turn"}\n\n';
	const ended = 'event: ended\ndata: {"status":"completed"}\r\n\r\n';

	it('replays a finished call with the same account scope on both requests', async () => {
		reply(200, { status: 'completed' }, 'application/json', true);
		reply(200, turn + ended, 'text/event-stream; charset=utf-8');
		await expect(
			endpointFor('calls.streamTranscript')(ctx(), args),
		).resolves.toEqual({
			text: turn + ended,
			contentType: 'text/event-stream; charset=utf-8',
		});
		expect(
			calls.map(({ method, url }) => [method, new URL(url).pathname]),
		).toEqual([
			['GET', '/v1/calls/call_example'],
			['GET', '/v1/calls/call_example/transcript/stream'],
		]);
		expect(
			calls.every(
				({ headers }) =>
					headers.authorization === `Bearer ${KEY}` &&
					headers['x-sub-account-id'] === args.subAccountId,
			),
		).toBe(true);
		expect(calls[1]?.headers.accept).toBe('text/event-stream');
	});

	it('does not open a live stream for an unfinished call', async () => {
		reply(200, { status: 'in-progress' });
		await expect(
			endpointFor('calls.streamTranscript')(ctx(), args),
		).rejects.toThrow(/requires a finished call/);
		expect(calls).toHaveLength(1);
	});

	it.each([
		[turn, 'text/event-stream', /closed before the ended event/],
		[
			`${turn}event: ended\ndata: {"status":`,
			'text/event-stream',
			/closed before the ended event/,
		],
		[
			turn + 'event: error\ndata: {}\n\n',
			'text/event-stream',
			/stream reported an error/,
		],
		['<html>login</html>', 'text/html', /unexpected transcript format/],
	])(
		'rejects an incomplete or invalid transcript replay',
		async (body, contentType, expectedError) => {
			reply(200, { status: 'completed' }, 'application/json', true);
			reply(200, body, contentType);
			await expect(
				endpointFor('calls.streamTranscript')(ctx(), args),
			).rejects.toThrow(expectedError);
		},
	);
});

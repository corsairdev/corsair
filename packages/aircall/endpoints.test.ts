import { ApiError } from 'corsair/http';
import {
	AIRCALL_API_BASE,
	makeAircallRequest,
	withoutRequestData,
} from './client';
import { aircallEndpointsNested } from './endpoints/catalog';
import { aircallDefinitions, aircallOperations } from './endpoints/manifest';
import { customerMapKeys } from './endpoints/openapi-schema';
import { queryValue } from './endpoints/operations';
import type { AircallContext } from './index';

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

const KEY = 'fixture-api-id:fixture-token';

function ctx(options: Record<string, string> = {}): AircallContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as AircallContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: AircallContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = aircallEndpointsNested;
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
		current = aircallDefinitions[current.$ref];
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
	it.each(aircallOperations.map((o) => [o.id, o] as const))(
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
			const base = new URL(AIRCALL_API_BASE);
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
			expect(calls[0]?.headers['authorization']).toBe(
				`Basic ${Buffer.from(KEY).toString('base64')}`,
			);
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

describe('requests', () => {
	it('encodes path values so they stay one segment', async () => {
		// A GET whose path field takes free text (no pattern or format).
		let found: [string, string] | undefined;
		for (const o of aircallOperations) {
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

	it('rejects bad input before sending anything', async () => {
		const operation = aircallOperations.find(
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
		const operation = aircallOperations.find(
			(o) => o.response === 'json' && o.emptyOk,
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
		const operation = aircallOperations.find(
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
		const operation = aircallOperations.find((o) => o.request === 'json');
		if (!operation) return;
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('Invalid request (Aircall HTTP 400)');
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
				url: `${AIRCALL_API_BASE}/things/thing-42`,
				ok: false,
				status: 422,
				statusText: 'Unprocessable',
				body: {
					detail: `bad content my private memory about Ada for thing-42 with ${KEY}`,
				},
			},
			'x',
		);
		const clean = withoutRequestData(error);
		const text = JSON.stringify(clean.body);
		expect(text).not.toContain('my private memory');
		expect(text).not.toContain('thing-42');
		expect(text).not.toContain(KEY);
		expect(clean.url).toBe(`${AIRCALL_API_BASE}/things/{id}`);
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
				url: `${AIRCALL_API_BASE}/upload`,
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
		const clean = withoutRequestData(error);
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
		const error = await makeAircallRequest(
			{ key: 'k', options: {} },
			{ method: 'GET', path: '/single-attempt', singleAttempt: true },
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(429);
		expect(calls).toHaveLength(1);
	});

	it('marks every single-attempt route in the manifest', async () => {
		const operation = aircallOperations.find((o) => o.singleAttempt);
		if (!operation) return;
		reply(429, { message: 'daily limit reached' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect((error as ApiError).status).toBe(429);
		expect(calls).toHaveLength(1);
	});

	it('refuses an HTML page on a text route', async () => {
		const operation = aircallOperations.find((o) => o.response === 'text');
		if (!operation) return;
		reply(200, '<html>login</html>', 'text/html');
		await expect(
			endpointFor(operation.id)(
				ctx(),
				docs.apiExamples[operation.id]?.args ?? {},
			),
		).rejects.toThrow(/not text/);
	});
});

it('sends the call and availability query controls', async () => {
	reply(200, {});
	await endpointFor('calls.get')(ctx(), {
		id: 812,
		fetch_contact: true,
		fetch_aiva_conv: true,
	});
	await endpointFor('users.listAvailability')(ctx(), { page: 2, per_page: 20 });
	const call = new URL(calls[0]?.url ?? '');
	const availability = new URL(calls[1]?.url ?? '');
	expect(call.pathname).toBe('/v1/calls/812');
	expect(call.searchParams.get('fetch_contact')).toBe('true');
	expect(call.searchParams.get('fetch_aiva_conv')).toBe('true');
	expect(availability.pathname).toBe('/v1/users/availabilities');
	expect(availability.searchParams.get('page')).toBe('2');
	expect(availability.searchParams.get('per_page')).toBe('20');
});

it('sends a user email as one encoded path segment', async () => {
	reply(200, {});
	await endpointFor('users.get')(ctx(), { id: 'agent@example.test' });
	expect(new URL(calls[0]?.url ?? '').pathname).toBe(
		'/v2/users/agent%40example.test',
	);
});

it('uses explicit null to clear number priority', async () => {
	reply(200, {});
	await endpointFor('numbers.update')(ctx(), { id: 812, priority: null });
	expect(JSON.parse(String(calls[0]?.body))).toEqual({ priority: null });
});

it('requires the conversation assignee before sending', async () => {
	await expect(
		endpointFor('conversations.assign')(ctx(), { id: 42 }),
	).rejects.toThrow('assigned_to');
	expect(calls).toHaveLength(0);
});

it('rejects invalid JSON and a malformed call collection', async () => {
	reply(200, new TextEncoder().encode('{truncated'));
	await expect(endpointFor('calls.list')(ctx(), {})).rejects.toThrow(
		'valid JSON body',
	);
	reply(200, { calls: 'invalid' });
	await expect(endpointFor('calls.list')(ctx(), {})).rejects.toThrow(
		'documented schema',
	);
});

it('rejects object tags and sends integer tag IDs', async () => {
	await expect(
		endpointFor('calls.search')(ctx(), { tags: [{ id: 7 }] }),
	).rejects.toThrow('tags');
	expect(calls).toHaveLength(0);
	reply(200, { calls: [] });
	await endpointFor('calls.search')(ctx(), { tags: [7, 8] });
	expect(new URL(calls[0]?.url ?? '').searchParams.getAll('tags')).toEqual([
		'7',
		'8',
	]);
});

it('returns the documented short URL fields on an expanded call', async () => {
	const call = {
		id: 812,
		recording_short_url: 'https://example.test/r',
		voicemail_short_url: null,
	};
	reply(200, { call });
	await expect(
		endpointFor('calls.get')(ctx(), { id: 812, fetch_short_urls: true }),
	).resolves.toEqual({ call });
});

it.each([200, 204])(
	'accepts a bodyless %s response after deleting a team',
	async (status) => {
		reply(status, undefined);
		await expect(
			endpointFor('teams.delete')(ctx(), { id: 679 }),
		).resolves.toEqual({ success: true });
		expect(calls[0]?.method).toBe('DELETE');
		expect(new URL(calls[0]?.url ?? '').pathname).toBe('/v1/teams/679');
	},
);

it.each([
	[
		'calls.comment',
		{ id: 812, content: 'Follow up next week.' },
		201,
		'POST',
		'/v1/calls/812/comments',
	],
	['calls.tag', { id: 812, tags: [545] }, 201, 'POST', '/v1/calls/812/tags'],
	[
		'calls.sendInsightCards',
		{ id: 812, contents: [{ type: 'title', text: 'Support' }] },
		201,
		'POST',
		'/v1/calls/812/insight_cards',
	],
	[
		'recording.deleteMany',
		{ id: 812 },
		200,
		'DELETE',
		'/v1/calls/812/recording',
	],
	[
		'voicemail.deleteMany',
		{ id: 812 },
		200,
		'DELETE',
		'/v1/calls/812/voicemail',
	],
] as const)(
	'accepts the documented empty response for %s',
	async (id, args, status, method, path) => {
		reply(status, undefined);
		await expect(endpointFor(id)(ctx(), args)).resolves.toEqual({
			success: true,
		});
		expect(calls[0]?.method).toBe(method);
		expect(new URL(calls[0]?.url ?? '').pathname).toBe(path);
	},
);

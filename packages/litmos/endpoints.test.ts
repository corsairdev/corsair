import assert from 'node:assert/strict';
import { ApiError } from 'corsair/http';
import { LITMOS_API_BASE } from './client';
import { litmosEndpointsNested } from './endpoints/catalog';
import { litmosDefinitions, litmosOperations } from './endpoints/manifest';
import { queryValue } from './endpoints/operations';
import type { LitmosContext } from './index';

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

const KEY = 'mock-litmos-key';

function ctx(options: Record<string, string> = {}): LitmosContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		tenantId: 'default',
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as LitmosContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: LitmosContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = litmosEndpointsNested;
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
		current = litmosDefinitions[current.$ref];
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
	it.each(litmosOperations.map((o) => [o.id, o] as const))(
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
			const base = new URL(LITMOS_API_BASE);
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
			expect(url.searchParams.get('source')).toBe('corsair');
			expect(url.searchParams.get('format')).toBe('json');
			expect(decodeURIComponent(url.pathname)).toBe(
				decodeURIComponent(`${base.pathname.replace(/\/$/, '')}${route}`),
			);
			expect(calls[0]?.method).toBe(operation.method);
			expect(calls[0]?.headers['apikey']).toBe(`${KEY}`);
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

describe('requests', () => {
	it('encodes path values so they stay one segment', async () => {
		// A GET whose path field takes free text (no pattern or format).
		let found: [string, string] | undefined;
		for (const o of litmosOperations) {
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

	it('rejects bad input before sending anything', async () => {
		const operation = litmosOperations.find(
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
	it('refuses a JSON route that answers something other than JSON', async () => {
		const operation = litmosOperations.find(
			(o) => o.response === 'json' && o.emptyOk,
		);
		assert.ok(operation);
		reply(200, '<html>proxy</html>', 'text/html');
		await expect(
			endpointFor(operation.id)(
				ctx(),
				docs.apiExamples[operation.id]?.args ?? {},
			),
		).rejects.toThrow(/not JSON/);
	});

	it('refuses an object route that answers a list', async () => {
		const operation = litmosOperations.find(
			(o) =>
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

describe('errors', () => {
	it('keeps the status and reason and drops the request data', async () => {
		const operation = litmosOperations.find((o) => o.request === 'json');
		assert.ok(operation);
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('Litmos request failed (HTTP 400).');
		expect(api.body).toBeUndefined();
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});
});

it('routes a stored regional account to its own host and filters login credentials from user output', async () => {
	const account = {
		...ctx({ region: 'au' }),
		keys: { get_region: async () => 'eu' },
	} as unknown as LitmosContext;
	reply(200, {
		Id: 'mock-user',
		Active: true,
		LoginKey: 'secret-login',
		meta: { apikey: KEY, count: 123 },
	});
	await expect(readUser(account)).resolves.toEqual({
		Id: 'mock-user',
		Active: true,
		meta: { count: 123 },
	});
	expect(new URL(calls[0]?.url ?? '').origin).toBe('https://api.litmoseu.com');
});

function readUser(account: LitmosContext) {
	return litmosEndpointsNested.users.get(account, { userId: 'mock-user' });
}

it('puts the path user ID in the update body and accepts documented empty success', async () => {
	const args = docs.apiExamples['users.update']?.args ?? {};
	reply(200, undefined);
	await expect(
		endpointFor('users.update')(ctx(), { ...args, userId: 'mock-user' }),
	).resolves.toEqual({ success: true });
	expect(JSON.parse(String(calls[0]?.body))).toMatchObject({ Id: 'mock-user' });
});

it('rejects an empty 200 read without echoing an 80k error body', async () => {
	reply(200, undefined);
	await expect(litmosEndpointsNested.users.list(ctx(), {})).rejects.toThrow(
		'without a valid JSON body',
	);
	reply(400, { message: 'x'.repeat(80_000) });
	const start = performance.now();
	await expect(litmosEndpointsNested.users.list(ctx(), {})).rejects.toThrow(
		'Litmos request failed (HTTP 400).',
	);
	expect(performance.now() - start).toBeLessThan(1_000);
});

it('sends documented paging, attendance, and registration parameters', async () => {
	const session = {
		courseId: 'sample-course',
		moduleId: 'sample-module',
		sessionId: 'sample-session',
	};
	reply(200, []);
	reply(200, []);
	reply(200, undefined);
	await litmosEndpointsNested.results.list(ctx(), {
		since: '2026-12-01',
		to: '2026-12-02',
		start: 100,
		limit: 50,
	});
	await litmosEndpointsNested.sessionUsers.listAttendance(ctx(), {
		...session,
		showInactive: true,
	});
	await litmosEndpointsNested.sessionUsers.register(ctx(), {
		...session,
		userId: 'sample-user',
		allowOverBooking: true,
	});
	expect(new URL(calls[0]!.url).searchParams.get('start')).toBe('100');
	expect(new URL(calls[0]!.url).searchParams.get('limit')).toBe('50');
	expect(new URL(calls[1]!.url).searchParams.get('ShowInactive')).toBe('true');
	expect(new URL(calls[2]!.url).searchParams.get('allowOverBooking')).toBe(
		'true',
	);
});

it('sends minimal user creation and team detachment', async () => {
	reply(200, { Id: 'sample-user' });
	reply(200, undefined);
	const user = {
		UserName: 'sample@example.test',
		FirstName: 'Sample',
		LastName: 'User',
		AccessLevel: 'Learner',
	};
	await litmosEndpointsNested.users.create(ctx(), user);
	await litmosEndpointsNested.teams.update(ctx(), {
		teamId: 'sample-team',
		Name: 'Sample',
		RemoveFromParent: true,
	});
	expect(JSON.parse(String(calls[0]?.body))).toEqual(user);
	expect(JSON.parse(String(calls[1]?.body))).toEqual({
		Id: 'sample-team',
		Name: 'Sample',
		RemoveFromParent: true,
	});
});

it('honors a bounded 429 retry window without retrying a quota reset', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	fetch.mockResolvedValueOnce(
		new Response(null, { status: 429, headers: { 'Retry-After': '0' } }),
	);
	reply(200, []);
	await expect(litmosEndpointsNested.users.list(ctx(), {})).resolves.toEqual(
		[],
	);
	fetch.mockResolvedValueOnce(
		new Response(null, { status: 429, headers: { 'Retry-After': '86400' } }),
	);
	await expect(
		litmosEndpointsNested.users.list(ctx(), {}),
	).rejects.toMatchObject({ status: 429 });
	expect(fetch).toHaveBeenCalledTimes(3);
});

// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { sidetracker } from './index';

type Id = keyof typeof endpointMeta;
type Case = {
	id: Id;
	// Vendor-defined values are validated at the endpoint boundary. Open maps keep customer-defined fields.
	args: Record<string, unknown>;
	response: unknown;
	path: string;
	method: string;
	status: number;
	risk: string;
};
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const key = randomBytes(24).toString('hex');
const plugin = sidetracker({
	key,

	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).sidetracker.api;
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function call(id: Id, args: object): Promise<unknown> {
	const [group, action] = id.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing fixture group');
	const resource: unknown = Reflect.get(api, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	const method: unknown = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method(args);
}
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => mock.mockRestore());
function reply(data: unknown, status: number) {
	return new Response(status === 204 ? null : JSON.stringify(data), { status });
}
it('has an independent transport case for every operation', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	);
});
it.each(cases)(
	'$id validates the response, parameters, authorization and risk level',
	async (c) => {
		mock.mockResolvedValueOnce(reply(c.response, c.status));
		const result = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
		const [target, init] = mock.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe(
			'https://app.sidetracker.io' + c.path,
		);
		// Identify path variables from the template, independent of the query
		// the transport sent. The full path is checked against the fixture above.
		const pathNames = new Set(
			Array.from(routes[c.id].path.matchAll(/\{(\w+)\}/g), (match) => match[1]),
		);
		const expected = new URLSearchParams();
		for (const [name, value] of Object.entries(c.args)) {
			if (name === 'body' || value == null || pathNames.has(name)) continue;
			for (const item of Array.isArray(value) ? value : [value])
				expected.append(
					name,
					typeof item === 'object' ? JSON.stringify(item) : String(item),
				);
		}
		expected.sort();
		url.searchParams.sort();
		expect([...url.searchParams]).toEqual([...expected]);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			c.args.body,
		);
		const h = new Headers(init?.headers);
		expect(h.get('accept')).toBe('application/json');
		expect(h.get('content-type')).toBe(
			c.args.body !== undefined ? 'application/json' : null,
		);
		expect(h.get('Authorization')).toBe(key);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		mock.mockResolvedValueOnce(new Response('invalid JSON'));
		await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		expect(mock).toHaveBeenCalledTimes(2);
	},
);
it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'lists.list') =>
		plugin.keyBuilder!(
			{ ...s, keys, meteredOperationId: op } as never,
			'endpoint',
		);
	const saved = randomBytes(24).toString('hex');
	expect(await resolve(scope)).toBe(key);
	expect(await resolve(scope, { get_api_key: async () => saved })).toBe(saved);
	for (const s of [
		{},
		{ tenantId: 'default' },
		{ ...scope, tenantId: 'other' },
		{ ...scope, hasExplicitAccount: true },
	]) {
		await expect(resolve(s)).rejects.toThrow();
	}

	expect(mock).not.toHaveBeenCalled();
});
it.each([301, 401, 403, 429, 500])(
	'preserves HTTP %i, hides echoed credentials and does not replay the request',
	async (status) => {
		const c = cases.find((x) => x.risk === 'destructive') ?? cases[0]!;
		mock.mockResolvedValueOnce(
			new Response(key, { status, headers: { 'Retry-After': '120' } }),
		);
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 120000 });
		expect(JSON.stringify(error)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);

it('rejects empty success bodies and malformed input before a second request', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(new Response(''));
	await expect(call(c.id, c.args)).rejects.toThrow();
	await expect(call(c.id, { ...c.args, unexpected: true })).rejects.toThrow();
	expect(mock).toHaveBeenCalledTimes(1);
});

it('rejects invalid path segments before sending credentials', async () => {
	const c = cases.find((c) => routes[c.id].path.includes('{'))!;
	const name = routes[c.id].path.match(/\{(\w+)\}/)![1]!;
	for (const value of ['..', '.', 'a/b', 'a\\b', 'a\u007f', ''])
		await expect(call(c.id, { ...c.args, [name]: value })).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';

it('checks the saved connection with the same read as the live suite', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ results: [{ id: 1, name: 'Example' }], next: null }),
	);
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'sidetracker');
		const { sidetracker: account } = createCorsair({
			plugins: [sidetracker()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		const result = await account.api.lists.list({ page: 1, page_size: 10 });
		expect(result).toBeDefined();
	} finally {
		cleanup();
	}
});

// https://app.sidetracker.io/api/schema — ListCreation and ListRetrieval
it('accepts page numbers above 100 and preserves nested rows and cursors', async () => {
	const payload = {
		results: [
			{ unique_id: 'leads', columns: ['Name'], rows: [{ Name: 'Example' }] },
		],
		next: '102',
	};
	mock.mockResolvedValueOnce(Response.json(payload));
	expect(await api.lists.list({ page: 101 })).toEqual(payload);
	expect(mock.mock.calls[0]?.[0]).toContain('page=101');
	mock.mockResolvedValueOnce(Response.json([]));
	expect(await api.lists.list({})).toEqual([]);
});
it('rejects an inconsistent preset before sending a request', async () => {
	await expect(
		api.lists.create({
			preset: 'checks',
			body: { preset: 'tracking', columns: ['Name'], name: 'Leads' },
		}),
	).rejects.toThrow('preset');
	expect(mock).not.toHaveBeenCalled();
});
it('warns about an uncertain write outcome after a dropped connection', async () => {
	const write = cases.find((c) => c.risk !== 'read')!;
	mock.mockRejectedValueOnce(new TypeError('fetch failed'));
	await expect(call(write.id, write.args)).rejects.toThrow(
		'Check the outcome before retrying.',
	);
	expect(mock).toHaveBeenCalledTimes(1);
});

it.each([200, 201, 202, 204])(
	'accepts empty HTTP %i for a documented no-content operation',
	async (status) => {
		const c = cases.find((x) => x.id === 'lists.delete')!;
		mock.mockResolvedValueOnce(new Response(null, { status }));
		expect(await call(c.id, c.args)).toBeNull();
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('refuses non-printable keys without echoing the value', async () => {
	const invalid = key + '\ninvalid';
	const client = createCorsair({
		plugins: [sidetracker({ key: invalid })],
	}).sidetracker;
	const error = await client.api.lists
		.list({ page: 1, page_size: 10 })
		.catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});

it('returns only the fixed provider code and status on a rejected request', async () => {
	const c = cases.find((v) => v.id === 'lists.list')!;
	mock.mockResolvedValueOnce(
		Response.json(
			{ code: 'invalid_request', message: 'private ' + key },
			{ status: 400 },
		),
	);
	const failure = await call(c.id, c.args).catch((error: unknown) => error);
	expect(failure).toBeInstanceOf(ApiError);
	expect(String(failure)).toContain('invalid_request');
	expect(String(failure)).not.toContain(key);
	expect(String(failure)).not.toContain('Check the outcome');
});

it('rejects an echoed key inside a longer provider code', async () => {
	const c = cases.find((c) => c.risk === 'read')!;
	mock.mockResolvedValueOnce(
		Response.json({ code: 'error_' + key + '_invalid' }, { status: 400 }),
	);
	const error = await call(c.id, c.args).catch((e: unknown) => e);
	expect(error).toBeInstanceOf(ApiError);
	expect(String(error)).not.toContain(key);
});

it('does not retry a GET after quota exhaustion even without a retry header', async () => {
	const c = cases.find((c) => c.risk === 'read')!;
	mock.mockResolvedValueOnce(
		Response.json({ code: 'daily_quota_exceeded' }, { status: 429 }),
	);
	await expect(call(c.id, c.args)).rejects.toMatchObject({ status: 429 });
	expect(mock).toHaveBeenCalledTimes(1);
});

const customerFields = {
	password: 'label',
	api_key: 'custom',
	access_token: 'alias',
	secret: 'customer',
	token: 'name',
	authorization: 'class',
	webhook_url: 'https://example.org/hook',
};

// https://sidetracker.io/wp-content/uploads/2024/02/SideTracker-V1.postman_collection.json_.zip
// The five published Postman bodies are exercised by the wire cases above.
// https://app.sidetracker.io/api/schema — both list creation presets.
it('accepts both published list examples and rejects incorrect note and session casing', () => {
	for (const body of [
		{
			name: 'New Tracking List',
			description: 'A list for tracking various events.',
			preset: 'tracking',
			columns: ['SessionID', 'IpAddress', 'Country', 'Browser'],
		},
		{
			name: 'New Checks List',
			description: 'A list for performing checks.',
			preset: 'checks',
			columns: ['CheckID', 'PageURL', 'EventID'],
		},
	])
		expect(
			endpointSchemas['lists.create'].input.safeParse({
				preset: body.preset,
				body,
			}).success,
		).toBe(true);
	expect(
		endpointSchemas['notes.add'].input.safeParse({
			session_id: 's',
			body: { note: 'old' },
		}).success,
	).toBe(false);
	expect(
		endpointSchemas['sessions.update'].input.safeParse({
			session_id: 's',
			body: { Name: 'old' },
		}).success,
	).toBe(false);
});
it('respects conversion page limits with and without attribution', () => {
	const input = endpointSchemas['sessions.listConversions'].input;
	expect(input.safeParse({ page_size: 101 }).success).toBe(false);
	expect(input.safeParse({ page_size: 500, attribution: '0' }).success).toBe(
		true,
	);
	expect(input.safeParse({ page_size: 501, attribution: '0' }).success).toBe(
		false,
	);
});
it.each(['', 'Bearer ', 'Token '])(
	'uses the raw key first with pasted prefix %s',
	async (prefix) => {
		const client = createCorsair({
			plugins: [sidetracker({ key: prefix + key })],
		}).sidetracker.api;
		mock.mockResolvedValueOnce(Response.json([]));
		await client.lists.list({});
		expect(mock).toHaveBeenCalledTimes(1);
		expect(
			new Headers(mock.mock.calls[0]?.[1]?.headers).get('authorization'),
		).toBe(key);
	},
);
const denied = () =>
	Response.json({ detail: 'No such organization' }, { status: 403 });
it.each(['lists.list', 'notes.add'] as const)(
	'retries %s with Token exactly once after login refusal',
	async (id) => {
		const c = cases.find((v) => v.id === id)!;
		mock
			.mockResolvedValueOnce(denied())
			.mockResolvedValueOnce(Response.json(c.response));
		expect(await call(id, c.args)).toEqual(c.response);
		expect(
			mock.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('authorization'),
			),
		).toEqual([key, 'Token ' + key]);
		expect(mock.mock.calls[1]?.[0]).toBe(mock.mock.calls[0]?.[0]);
		expect(mock.mock.calls[1]?.[1]?.body).toBe(mock.mock.calls[0]?.[1]?.body);
	},
);
it('stops after a second login refusal', async () => {
	mock.mockResolvedValueOnce(denied()).mockResolvedValueOnce(denied());
	await expect(api.lists.list({})).rejects.toMatchObject({ status: 403 });
	expect(mock).toHaveBeenCalledTimes(2);
});
it.each([
	Response.json({ detail: 'Permission denied' }, { status: 403 }),
	Response.json({ detail: 'No such organization', other: 1 }, { status: 403 }),
	Response.json({ detail: 'No such organization' }, { status: 401 }),
	Response.json({ detail: 'No such organization' }, { status: 500 }),
])('never replays a write after another refusal', async (response) => {
	mock.mockResolvedValueOnce(response);
	await expect(
		api.notes.add({ session_id: 's1', body: { content: 'Note' } }),
	).rejects.toMatchObject({ status: response.status });
	expect(mock).toHaveBeenCalledTimes(1);
});
it('does not retry a timed-out write', async () => {
	mock.mockRejectedValueOnce(new DOMException('Timeout', 'TimeoutError'));
	await expect(
		api.notes.add({ session_id: 's1', body: { content: 'Note' } }),
	).rejects.toThrow('Check the outcome');
	expect(mock).toHaveBeenCalledTimes(1);
});
it('keeps custom columns and nested row maps through read, change and save', async () => {
	const ids = { unique_id: 'list', row_id: 'row' };
	const data = {
		Name: 'Original',
		MetaData: customerFields,
		TrackData: customerFields,
		meta_data: customerFields,
		data: customerFields,
		...customerFields,
	};
	mock
		.mockResolvedValueOnce(Response.json(data))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const row = await api.rows.get(ids);
	await call('rows.update', { ...ids, body: { ...row, Name: 'Changed' } });
	expect(JSON.parse(String(mock.mock.calls[1]?.[1]?.body))).toEqual({
		...data,
		Name: 'Changed',
	});
});
it('keeps session metadata intact when changing the session name', async () => {
	const session_id = 'session';
	mock
		.mockResolvedValueOnce(
			Response.json({ metadata: customerFields, name: 'Before' }),
		)
		.mockResolvedValueOnce(Response.json({}));
	const session = await api.sessions.get({ session_id });
	await call('sessions.update', {
		session_id,
		body: { ...session, name: 'After' },
	});
	expect(JSON.parse(String(mock.mock.calls[1]?.[1]?.body))).toEqual({
		metadata: customerFields,
		name: 'After',
	});
});

// https://app.sidetracker.io/api/schema defines no application error envelope for rows.
it.each(['rows.get', 'rows.add'] as const)(
	'returns a customer status column unchanged on %s',
	async (id) => {
		const row = { Name: 'Import job', status: 'error' };
		const args =
			id === 'rows.add'
				? { unique_id: 'jobs', body: row }
				: { unique_id: 'jobs', row_id: 'row' };
		mock.mockResolvedValueOnce(Response.json(row));
		await expect(call(id, args)).resolves.toEqual(row);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);

it('warns before retrying a trigger after an oversized success response', async () => {
	const chunk = new Uint8Array(1024 * 1024);
	const body = new ReadableStream<Uint8Array>({
		pull(controller) {
			controller.enqueue(chunk);
		},
	});
	mock.mockResolvedValueOnce(new Response(body));
	await expect(
		api.triggers.execute({ session_id: 'session', unique_id: 'trigger' }),
	).rejects.toThrow('Response too large. Check the outcome before retrying.');
	expect(mock).toHaveBeenCalledTimes(1);
});

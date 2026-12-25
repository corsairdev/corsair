import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { appcues, appcuesEndpointSchemas as schemas } from './index';

type Id = keyof typeof schemas;
// The fixtures span different operations. Each uses its own schema below.
type Sample = {
	id: Id;
	// Every operation takes its own fields. Its input schema checks them when the test calls it.
	args: Record<string, unknown>;
	// Every operation has its own reply, which its output schema checks.
	response: unknown;
	// What the caller gets, where the plugin leaves a part of the reply out. Its shape differs per operation too.
	expected?: unknown;
	url: string;
	method: string;
	status: number;
	risk: string;
	sent?: string;
	type?: string | null;
	accept?: string;
	file?: string;
	form?: Record<string, string>;
};
const wire: Sample[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
const opts = {
	key: 'fixture',
	apiSecret: 'secret',
	accountId: '17434',
	region: 'us',
};
const plugin = appcues({ ...opts, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has a distinct signature. Dynamic lookup is limited to the test harness.
const api = app.appcues.api as unknown as Record<
	string,
	Record<string, (args: object) => Promise<unknown>>
>;
function call(id: Id, args: object) {
	const [g, v] = id.split('.');
	return api[g!]![v!]!(args);
}
function intercept() {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('unexpected request'));

	return mock;
}
it('covers each registered operation once', () =>
	expect(wire.map((t) => t.id).sort()).toEqual(Object.keys(schemas).sort()));
it.each(wire)('$id sends the documented request', async (t) => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		t.file
			? new Response(Buffer.from(t.file, 'base64'), { status: t.status })
			: t.response === null
				? new Response(null, { status: t.status })
				: Response.json(t.response, { status: t.status }),
	);
	const result = await call(t.id, t.args);
	expect(result).toEqual(t.expected === undefined ? t.response : t.expected);
	expect(endpointMeta[t.id].riskLevel).toBe(t.risk);
	const [url, init] = mock.mock.calls.at(-1)!;
	expect(String(url)).toBe(t.url);
	expect(init).toMatchObject({ method: t.method, redirect: 'error' });
	const headers = new Headers(init?.headers);
	expect(headers.get('accept')).toBe(t.accept ?? 'application/json');
	expect(headers.get('content-type')).toBe(
		t.type !== undefined
			? t.type
			: t.args.body === undefined
				? null
				: 'application/json',
	);
	expect(headers.get('authorization')).toBe('Basic Zml4dHVyZTpzZWNyZXQ=');
	if (t.form) {
		if (!(init?.body instanceof FormData)) throw new Error('Expected a form');
		expect(
			Object.fromEntries(
				[...init.body].map(([k, v]) => [
					k,
					typeof v === 'string' ? v : v.name + ' ' + v.type + ' ' + v.size,
				]),
			),
		).toEqual(t.form);
	} else if (t.sent !== undefined) expect(String(init?.body)).toBe(t.sent);
	else
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			t.args.body,
		);
});
const first = wire.find((t) => t.id === 'flows.list')!;
it('does not turn malformed lists into empty accounts', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(first.id, {})).rejects.toThrow();
});
it('keeps the status and retry delay without echoing the error body', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{ error: true, status: 429, title: 'slow_down', detail: 'private' },
			{ status: 429, headers: { 'Retry-After': '90' } },
		),
	);
	const e = await call(first.id, {}).catch((err) => err);
	if (!(e instanceof ApiError)) throw new Error('Expected an ApiError');
	expect(e).toMatchObject({ status: 429, retryAfter: 90000 });
	expect(e.message).toContain('slow_down');
	expect(e.message).not.toContain('private');
});
it('does not replay or expose an ambiguous change', async () => {
	const mock = intercept();
	const t = wire.find((x) => x.risk !== 'read')!;
	mock.mockRejectedValueOnce(new Error('private'));
	await expect(call(t.id, t.args)).rejects.toThrow(
		/check the outcome before retrying/i,
	);
	expect(mock.mock.calls.filter(([url]) => String(url) === t.url)).toHaveLength(
		1,
	);
});
it('honors stored fields and permits per-field fallback only in confirmed default scope', async () => {
	const build = plugin.keyBuilder!;
	const keys = {
		get_api_key: async () => 'stored',
		get_api_secret: async () => null,
		get_account_id: async () => null,
		get_region: async () => null,
	};
	const ctx = {
		tenantId: 'default',
		hasExplicitAccount: false,
		keys,
		authType: 'api_key',
	};
	expect(JSON.parse(await build(ctx as never, 'endpoint'))).toMatchObject({
		...opts,
		key: 'stored',
	});
	for (const c of [
		{ tenantId: 'default' },
		{ tenantId: 'default', hasExplicitAccount: true },
		{ tenantId: 'other', hasExplicitAccount: false },
	]) {
		await expect(build(c as never, 'endpoint')).rejects.toThrow();
	}
	for (const key of ['', '\nprivate', 'é', 'has space']) {
		await expect(
			build(
				{ ...ctx, keys: { ...keys, get_api_key: async () => key } } as never,
				'endpoint',
			),
		).rejects.toThrow();
	}
});

it('uses the EU host, and takes a pasted API address as the region', async () => {
	for (const region of ['eu', 'EU', 'https://api.eu.appcues.com/']) {
		const mock = intercept();
		mock.mockResolvedValueOnce(Response.json([]));
		const eu = createCorsair({ plugins: [appcues({ ...opts, region })] });
		await eu.appcues.api.flows.list({});
		expect(String(mock.mock.calls.at(-1)![0])).toBe(
			'https://api.eu.appcues.com/v2/accounts/17434/flows',
		);
	}
	const mock = intercept();
	const calls = mock.mock.calls.length;
	await expect(
		createCorsair({
			plugins: [appcues({ ...opts, region: 'evil.example.org' })],
		}).appcues.api.flows.list({}),
	).rejects.toThrow('region');
	expect(mock.mock.calls).toHaveLength(calls);
});
it('sends every user and group ID as text, because Appcues matches them as text', async () => {
	const said: [Id, object, string][] = [
		[
			'users.requestGdprDeletion',
			{ body: { users: [123, 'a'] } },
			'{"users":["123","a"]}',
		],
		[
			'segments.addUsers',
			{ segment_id: 's', body: { user_ids: [123] } },
			'{"user_ids":["123"]}',
		],
		[
			'segments.removeUsers',
			{ segment_id: 's', body: { user_ids: [123] } },
			'{"user_ids":["123"]}',
		],
		[
			'groups.addUsers',
			{ group_id: 7, body: { user_ids: [123] } },
			'{"user_ids":["123"]}',
		],
		[
			'users.trackEvent',
			{
				user_id: 5,
				body: { name: 'Paid', timestamp: '2026-01-01T00:00:00Z', group_id: 7 },
			},
			'{"name":"Paid","timestamp":"2026-01-01T00:00:00Z","group_id":"7"}',
		],
		[
			'imports.profiles',
			{ rows: [{ user_id: 123, seats: 4 }] },
			'{"user_id":"123","seats":4}',
		],
		[
			'imports.groups',
			{ rows: [{ group_id: 7, seats: 4 }] },
			'{"group_id":"7","seats":4}',
		],
		[
			'imports.events',
			{
				rows: [
					{
						user_id: 1,
						group_id: 7,
						name: 'Paid',
						timestamp: '2026-01-01T00:00:00Z',
					},
				],
			},
			'{"user_id":"1","group_id":"7","name":"Paid","timestamp":"2026-01-01T00:00:00Z"}',
		],
		[
			'imports.profiles',
			{ rows: [{ user_id: 1, group_id: 7, users: 3, user_ids: [1, 2] }] },
			'{"user_id":"1","group_id":7,"users":3,"user_ids":[1,2]}',
		],
		[
			'imports.groups',
			{ rows: [{ group_id: 'g1', user_id: 5, users: 12, user_ids: [1] }] },
			'{"group_id":"g1","user_id":5,"users":12,"user_ids":[1]}',
		],
		[
			'imports.events',
			{
				rows: [
					{
						user_id: 1,
						name: 'Paid',
						timestamp: '2026-01-01T00:00:00Z',
						users: 3,
						user_ids: [1],
					},
				],
			},
			'{"user_id":"1","name":"Paid","timestamp":"2026-01-01T00:00:00Z","users":3,"user_ids":[1]}',
		],
		[
			'users.updateProfile',
			{ user_id: 5, body: { group_id: 7, users: [1] } },
			'{"group_id":7,"users":[1]}',
		],
	];
	for (const [id, args, sent] of said) {
		const mock = intercept();
		mock.mockResolvedValueOnce(
			Response.json(wire.find((t) => t.id === id)!.response),
		);
		await call(id, args);
		expect(JSON.parse(String(mock.mock.calls.at(-1)![1]?.body))).toEqual(
			JSON.parse(sent),
		);
	}
});
it('works without a region', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json([]));
	const { region: _, ...us } = opts;
	await createCorsair({ plugins: [appcues(us)] }).appcues.api.flows.list({});
	expect(String(mock.mock.calls.at(-1)![0])).toBe(
		'https://api.appcues.com/v2/accounts/17434/flows',
	);
});
it('keeps a missing permission apart from a wrong key', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{ error: { code: 403, message: 'forbidden' }, status: 'failure' },
			{ status: 403 },
		),
	);
	await expect(call('segments.list', {})).rejects.toMatchObject({
		status: 403,
	});
});
it('returns profiles with any property names as they are', async () => {
	const profile = {
		error: true,
		status: 404,
		key: 'k',
		token: 't',
		secret: 's',
	};
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json(profile));
	expect(await call('users.getProfile', { user_id: 'u1' })).toEqual(profile);
});
it('refuses events with an impossible date or nobody they belong to', async () => {
	await expect(
		call('users.trackEvent', {
			user_id: 'u1',
			body: { name: 'Paid', timestamp: '2021-02-30T00:00:00Z' },
		}),
	).rejects.toThrow('body.timestamp');
	await expect(
		call('imports.events', {
			rows: [{ name: 'Paid', timestamp: '2021-02-20T00:00:00Z' }],
		}),
	).rejects.toThrow('rows');
});
it('names no property of a profile in an error', async () => {
	for (const id of ['users.updateProfile', 'groups.updateProfile'] as const) {
		const error: Error = await call(id, {
			user_id: 'u1',
			group_id: 'g1',
			body: { 'alice@example.com': undefined },
		}).then(
			() => new Error('not refused'),
			(e) => e,
		);
		expect(error.message).toContain('Invalid Appcues');
		expect(error.message).not.toContain('alice');
	}
	const { group_id: _, ...one } = {
		group_id: 'g1',
		body: { 'alice@example.com': undefined },
	};
	await expect(
		call('users.updateProfile', { user_id: 'u1', ...one }),
	).rejects.toThrow('Invalid Appcues users.updateProfile input at body');
});
it('says that a draft without screenshots was not found', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{ error: true, status: 404, title: 'Not Found', detail: 'private' },
			{ status: 404 },
		),
	);
	await expect(call('screenshots.get', { resource_id: 'f1' })).rejects.toThrow(
		'Appcues screenshots.get resource not found 404',
	);
});

it('reports a refused key on the connection check as 401, and an empty reply as a failure', async () => {
	const check = wire.find((t) => t.id === 'flows.list')!;
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{ error: { code: 403, message: 'forbidden' }, status: 'failure' },
			{ status: 403 },
		),
	);
	await expect(call(check.id, check.args)).rejects.toMatchObject({
		status: 401,
	});
	mock.mockResolvedValueOnce(new Response('', { status: 200 }));
	await expect(call(check.id, check.args)).rejects.toThrow('unreadable');
});

it('keeps a finished change apart from a failed one, whatever the reply looks like', async () => {
	const reply = async (t: Sample, body: string) => {
		const mock = intercept();

		mock.mockResolvedValueOnce(new Response(body, { status: 200 }));
		return call(t.id, t.args).finally(() => mock.mockRestore());
	};
	const writes = wire.filter((t) => t.risk !== 'read');
	// Cut off or not JSON: the change may have gone through.
	for (const t of writes)
		for (const body of ['<html>', '{"id":'])
			await expect(reply(t, body)).rejects.toThrow(
				/ accepted .+, but its reply couldn't be read\. Check the outcome before retrying/,
			);
	// Readable, but not what the reference describes.
	for (const t of writes.filter(
		(t) =>
			!schemas[t.id].output.safeParse([[]]).success &&
			![
				'security.enableEnforcement',
				'security.disableEnforcement',
				'security.enableSecureIngest',
				'security.disableSecureIngest',
			].includes(t.id),
	))
		await expect(reply(t, '[[]]')).rejects.toThrow(
			/ accepted .+Check the outcome before retrying/,
		);
	// No documented reply: blank or any JSON is a finished change.
	for (const t of writes.filter((t) =>
		[
			'security.enableEnforcement',
			'security.disableEnforcement',
			'security.enableSecureIngest',
			'security.disableSecureIngest',
		].includes(t.id),
	))
		for (const body of ['', '{}', 'true', '{"id":"1"}'])
			expect(await reply(t, body)).toBeNull();
});

it('does not take an error in a success reply for a finished change', async () => {
	const t = wire.find((x) => x.id === 'security.enableEnforcement')!;
	for (const body of [{ error: 'private' }, { success: false }]) {
		const mock = intercept();
		mock.mockResolvedValueOnce(Response.json(body));
		await expect(call(t.id, t.args)).rejects.toThrow();
	}
});

it('refuses an ID that could reach another address, whatever way it is written', async () => {
	const mock = intercept();
	const before = mock.mock.calls.length;
	let checked = 0;
	for (const t of wire)
		for (const [, name] of routes[t.id].path.matchAll(/\{([\w-]+)\}/g)) {
			checked++;
			for (const bad of [
				'',
				'.',
				'..',
				'%2e%2e',
				'%252e%252e',
				'%2E.',
				'a/b',
				'../a',
				'a\\b',
				'a%2Fb',
				'a%252Fb',
				'a%5Cb',
				'a?b=1',
				'a#b',
				' ',
				'a\tb',
				'a\nb',
				' a',
			])
				await expect(call(t.id, { ...t.args, [name!]: bad })).rejects.toThrow(
					'Invalid ',
				);
		}
	expect(checked).toBeGreaterThan(0);
	expect(mock.mock.calls).toHaveLength(before);
});

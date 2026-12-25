import { readFileSync } from 'node:fs';
import type { ApiError } from 'corsair/http';
import type { z } from 'zod';
import {
	endpointMeta,
	endpointSchemas,
	endpoints as endpointTree,
} from './endpoints';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';
import { errorHandlers } from './error-handlers';

// Requests and replies differ by operation. Each one goes through its own schema.
type Value = z.infer<ReturnType<typeof z.json>>;
type Json = Record<string, Value>;
type Case = {
	id: string;
	method: string;
	url: string;
	args: Json;
	response: Value;
	/** Set when the plugin leaves a credential out of the reply. */
	result?: Value;
	status?: number;
	headers?: Record<string, string>;
	body?: Value;
	/** What the operation looks up before its change. */
	before?: { method: string; url: string; response: Value }[];
};
const load = (file: string) =>
	JSON.parse(readFileSync(__dirname + '/' + file, 'utf8'));
const cases: Case[] = load('wire.json');
const examples: { requests: [string, Json][]; replies: [string, Value][] } =
	load('examples.json');
const key = 'mock-access';
const reply = (body: Value, init?: ResponseInit) =>
	body === null
		? new Response(null, { status: 204, ...init })
		: Response.json(body, init);

function call(id: string, args: Json, ctx: object = { key }): Promise<Value> {
	const [group, action] = id.split('.') as [string, string];
	// The fixture names the operation, so its input type is only known at run time.
	const tree = endpointTree as unknown as Record<
		string,
		Record<string, (ctx: object, args: Json) => Promise<Value>>
	>;
	return tree[group]![action]!(ctx, args);
}
const mock = () => jest.spyOn(globalThis, 'fetch');
const byId: Record<string, Route> = routes;
const byRisk = (risk: string) =>
	cases.find((c) => byId[c.id]!.riskLevel === risk && !c.before)!;
// Lets every look-up before a change succeed, then answers the change itself.
function answer(c: Case, response: Response) {
	const spy = mock();
	for (const look of c.before ?? [])
		spy.mockResolvedValueOnce(reply(look.response));
	return spy.mockResolvedValueOnce(response);
}
// Resolves with the refusal, so its fields can be checked.
const refusal = (c: Case): Promise<ApiError> =>
	call(c.id, c.args).then(
		() => {
			throw new Error(c.id + ' was not refused');
		},
		(error: ApiError) => error,
	);

it('has a request fixture for every route', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(Object.keys(routes).sort());
	expect(Object.keys(endpointMeta).sort()).toEqual(
		Object.keys(endpointSchemas).sort(),
	);
});

it.each(cases)('$id sends $method and reads the reply', async (c) => {
	const spy = answer(
		c,
		reply(c.response, c.status ? { status: c.status } : undefined),
	);
	expect(await call(c.id, c.args)).toEqual(
		byId[c.id]!.empty ? null : (c.result ?? c.response),
	);
	expect(
		spy.mock.calls
			.slice(0, -1)
			.map(([url, init]) => [init?.method, String(url)]),
	).toEqual((c.before ?? []).map((look) => [look.method, look.url]));
	const [url, init] = spy.mock.calls.at(-1)!;
	expect(String(url)).toBe(c.url);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(headers.get('Accept')).toBe(
		byId[c.id]!.binary ? '*/*' : 'application/json',
	);
	expect(headers.get('Content-Type')).toBe(
		c.method === 'GET' || byId[c.id]!.form ? null : 'application/json',
	);
	for (const [name, value] of Object.entries(c.headers ?? {}))
		expect(headers.get(name)).toBe(value);
	const sent =
		init?.body instanceof FormData
			? Object.fromEntries(init.body)
			: init?.body && JSON.parse(String(init.body));
	expect(sent ?? undefined).toEqual(c.body);
});

it('takes the request examples in the reference', () => {
	expect(examples.requests.length).toBeGreaterThan(0);
	for (const [id, args] of examples.requests) {
		const { input } = endpointSchemas[id as keyof typeof endpointSchemas];
		expect([id, input.safeParse(args).error?.issues]).toEqual([id, undefined]);
	}
});

it('refuses a malformed token before a request and never repeats it', async () => {
	const spy = mock();
	const c = byRisk('read');
	for (const bad of ['bad key', 'bad\nkey', 'clé', '']) {
		const error = await call(c.id, c.args, { key: bad }).catch((e) => e);
		expect(error).toBeInstanceOf(Error);
		if (bad) expect(String(error)).not.toContain(bad);
	}
	expect(spy).not.toHaveBeenCalled();
});
it('keeps path values inside their segment', async () => {
	const spy = mock();
	const bad = [
		...['', '.', '..', '%2e%2e', '%252e%252e', '%2E.', 'a/b', '../a', 'a\\b'],
		...['a%2Fb', 'a%252Fb', 'a%5Cb', 'a?b=1', 'a#b', ' ', 'a\tb', 'a\nb', ' a'],
	];
	const paths: [string, Json, string][] = [
		...cases.map((c): [string, Json, string] => [
			c.id,
			c.args,
			byId[c.id]!.path,
		]),
	];
	let checked = 0;
	for (const [id, args, path] of paths)
		for (const [, field] of path.matchAll(/\{(\w+)\}/g))
			for (const value of bad) {
				checked++;
				await expect(call(id, { ...args, [field!]: value })).rejects.toThrow(
					'input at ' + field,
				);
			}
	expect(checked).toBeGreaterThan(0);
	expect(spy).not.toHaveBeenCalled();
});
it('names the place a check failed, not its message', async () => {
	mock().mockResolvedValueOnce(
		Response.json(
			{ detail: [{ loc: ['body', 'time_window'], msg: 'private' }] },
			{ status: 422 },
		),
	);
	const { message } = await refusal(byRisk('destructive'));
	expect(message).toContain('Fields: body.time_window.');
	expect(message).not.toContain('private');
});
it('leaves the keys of a channel and invitation links out', async () => {
	const channel = (config: Json) => ({
		id: '1',
		label: 'a',
		active: true,
		config,
	});
	mock()
		.mockResolvedValueOnce(
			Response.json([
				channel({ type: 'opsgenie', auth_key: 'private' }),
				channel({ type: 'pagerduty', routing_key: 'private' }),
				channel({
					type: 'webhook',
					format: 'auto',
					url: 'https://bob:private@hooks.example.org/private?key=private',
				}),
			]),
		)
		.mockResolvedValueOnce(
			Response.json([{ id: '1', invite_url: 'https://private.example.org' }]),
		);
	const channels = JSON.stringify(await call('channels.list', {}));
	expect(channels).toContain('https://hooks.example.org/***');
	expect(channels).not.toContain('private');
	expect(JSON.stringify(await call('invitations.list', {}))).not.toContain(
		'private',
	);
	const secrets = [
		channel({ type: 'opsgenie', auth_key: 'private' }),
		channel({ type: 'pagerduty', routing_key: 'private' }),
		channel({
			type: 'opsgenie',
			base_url: 'https://api.example.org/private?key=private',
		}),
		channel({
			type: 'webhook',
			format: 'auto',
			url: 'https://hooks.example.org/private',
		}),
	];
	for (const id of [
		'alerts.list',
		'alerts.get',
		'alerts.create',
		'alerts.update',
	]) {
		const { args, response } = cases.find((c) => c.id === id)!;
		const fill = (alert: Value) => ({ ...(alert as Json), channels: secrets });
		jest
			.mocked(fetch)
			.mockResolvedValueOnce(
				Response.json(
					Array.isArray(response) ? response.map(fill) : fill(response),
				),
			);
		const alerts = JSON.stringify(await call(id, args));
		expect(alerts).toContain('https://hooks.example.org/***');
		expect(alerts).not.toContain('private');
	}
});
it('says what a query needs when the connection cannot query', async () => {
	const run = cases.find((c) => c.id === 'query.run')!;
	for (const status of [401, 403]) {
		mock().mockResolvedValueOnce(
			Response.json({ detail: 'private' }, { status }),
		);
		expect((await refusal(run)).message).toContain(
			'Queries need a read token of the project',
		);
	}
});
it('says when there can be more rows than came back', async () => {
	const { args } = cases.find((c) => c.id === 'query.run')!;
	const body = args.body as Json;
	const rows = (count: number) =>
		Response.json({ data: Array.from({ length: count }, () => ({ a: 1 })) });
	mock()
		.mockResolvedValueOnce(rows(2))
		.mockResolvedValueOnce(rows(1))
		.mockResolvedValueOnce(rows(100));
	expect(
		await call('query.run', { body: { ...body, limit: 2 } }),
	).toMatchObject({ may_have_more: true });
	expect(
		await call('query.run', { body: { ...body, limit: 2 } }),
	).not.toHaveProperty('may_have_more');
	const { limit: _, ...open } = body;
	expect(await call('query.run', { body: open })).toMatchObject({
		may_have_more: true,
	});
});
it('takes a variable away from every app only when that is confirmed', async () => {
	const { args, response } = cases.find(
		(c) => c.id === 'variables.setRollout',
	)!;
	const spy = mock().mockResolvedValueOnce(reply(response));
	await call('variables.setRollout', {
		...args,
		body: { rollout: { labels: {} } },
		confirmReset: true,
	});
	expect(JSON.parse(String(spy.mock.calls[0]![1]?.body))).toEqual({
		rollout: { labels: {} },
	});
	expect(String(spy.mock.calls[0]![0])).not.toContain('confirmReset');
});
it('does not lose a new token that Logfire did not show', async () => {
	for (const id of [
		'readTokens.create',
		'writeTokens.create',
		'invitations.create',
	]) {
		const { args } = cases.find((c) => c.id === id)!;
		mock().mockResolvedValueOnce(Response.json({ id: 't1' }));
		await expect(call(id, args)).rejects.toThrow(
			'Check the outcome before retrying',
		);
	}
});
it('names an unknown field without sending it', async () => {
	const spy = mock();
	const c = byRisk('read');
	await expect(call(c.id, { ...c.args, unknownField: 1 })).rejects.toThrow(
		'Invalid Pydantic Logfire',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{ detail: 'private', code: 'too_many_requests' },
			{
				status: 429,
				headers: { 'Retry-After': '4' },
			},
		),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).toContain('too_many_requests');
	expect(error.message).not.toContain('private');
	expect(await errorHandlers.RATE_LIMIT.handler(error)).toMatchObject({
		maxRetries: 3,
		headersRetryAfterMs: 4000,
	});
});
it('keeps the status and the wait of an error whose text breaks off', async () => {
	const broken = new ReadableStream({
		start: (stream) => stream.error(new Error('private')),
	});
	mock().mockResolvedValueOnce(
		new Response(broken, { status: 429, headers: { 'Retry-After': '4' } }),
	);
	const error = await refusal(byRisk('read'));
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).not.toContain('private');
});
it('names the refused fields and keeps their messages out', async () => {
	mock().mockResolvedValueOnce(
		Response.json(
			{ error: { fields: { 'items.4.name': ['private'], 'a b': [] } } },
			{ status: 422 },
		),
	);
	const { message } = await refusal(byRisk('destructive'));
	expect(message).toContain('Fields: items.4.name.');
	expect(message).not.toContain('private');
});
it('does not take an empty answer or a refused token for a working sign-in', async () => {
	const check = cases.find((c) => c.id === 'projects.list')!;
	mock()
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(
			Response.json(
				{ detail: 'Could not validate credentials' },
				{ status: 401 },
			),
		);
	for (let i = 0; i < 2; i++)
		await expect(call(check.id, check.args)).rejects.toThrow(
			'Invalid or empty',
		);
	expect(await refusal(check)).toMatchObject({ status: 401 });
});
it('never reports a finished change as failed', async () => {
	const change = cases.find(
		(c) => byId[c.id]!.riskLevel !== 'read' && !byId[c.id]!.empty && !c.before,
	)!;
	// One reply is not what the reference shows, the others can't be read at all.
	const replies: [string, string][] = [
		['"text"', 'but its reply was unexpected'],
		['{"id":', "but its reply couldn't be read"],
		['<html>', "but its reply couldn't be read"],
	];
	for (const [body, text] of replies) {
		mock().mockResolvedValueOnce(new Response(body));
		const { message } = await refusal(change);
		expect(message).toContain('Pydantic Logfire accepted ' + change.id);
		expect(message).toContain(text);
		expect(message).toContain('Check the outcome before retrying');
	}
});
it('does not return a refusal inside a 200 as a record', async () => {
	const some = cases.filter((c) => !byId[c.id]!.accept && !byId[c.id]!.binary);
	const write = some.find(
		(c) => byId[c.id]!.riskLevel !== 'read' && !byId[c.id]!.empty && !c.before,
	)!;
	const read = some.find((c) => byId[c.id]!.riskLevel === 'read')!;
	for (const c of [write, read])
		for (const [body, status] of [
			[{ status: 422, success: false, message: 'private' }, 422],
			[{ success: false }, 400],
			[{ error: { code: 'no_stock', message: 'private' } }, 400],
		] as const) {
			mock().mockResolvedValueOnce(Response.json(body));
			const error = await refusal(c);
			expect(error).toMatchObject({ status });
			expect(error.message).toContain(c.id + ' failed with ' + status);
			expect(error.message).not.toContain('private');
		}
});
it('takes only the documented answer to a change for done', async () => {
	const changes = cases.filter((c) => byId[c.id]!.riskLevel !== 'read');
	expect(changes.length).toBeGreaterThan(0);
	for (const c of changes) {
		const { empty, mayBeEmpty } = byId[c.id]!;
		const words = [
			'{"status":"rejected"}',
			'{"message":"Not saved"}',
			'{"status":"error","message":"private"}',
		];
		if (empty) words.push('false', '0', '"Failed"', '["x"]');
		else if (!mayBeEmpty) words.push('{}');
		for (const body of words) {
			answer(c, new Response(body));
			const { message } = await refusal(c);
			expect(message).toContain(c.id);
			expect(message).toContain('Check the outcome before retrying');
			expect(message).not.toContain('private');
		}
	}
});
it('keeps a saved record whose own status is a failure', async () => {
	const saved = cases.filter(
		(c) => byId[c.id]!.tells && !Array.isArray(c.response),
	);
	expect(saved.length).toBeGreaterThan(0);
	for (const c of saved) {
		// Every reply here is an object, which the filter above can't tell TypeScript.
		const { status: _, ...record } = c.response as Json;
		answer(c, Response.json({ ...record, state: 'failed' }));
		await expect(call(c.id, c.args)).resolves.toBeTruthy();
	}
});

// Each of these publishes, shares, or replaces or removes something saved.
it.each([
	'projects.update',
	'projects.delete',
	'dashboards.update',
	'alerts.create',
	'alerts.update',
	'alerts.delete',
	'slos.create',
	'slos.update',
	'channels.create',
	'channels.update',
	'notificationWindows.update',
	'variables.create',
	'variables.setRollout',
	'writeTokens.create',
	'readTokens.create',
	'readTokens.revoke',
	'members.setRole',
	'members.remove',
	'invitations.create',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	[
		'variables.create',
		{
			project_id: 'p1',
			body: {
				name: 'a',
				description: null,
				json_schema: null,
				rollout: { labels: {}, weight: 1 },
				overrides: [],
			},
		},
		'body.rollout',
	],
	[
		'variables.create',
		{
			project_id: 'p1',
			body: {
				name: 'a',
				description: null,
				json_schema: null,
				rollout: { labels: {} },
				overrides: [{ rollout: { labels: {} } }],
			},
		},
		'body.overrides.0.conditions',
	],
	[
		'variables.setRollout',
		{ project_id: 'p1', name: 'v1', body: { rollout: { labels: {} } } },
		'confirmReset',
	],
	[
		'variables.setRollout',
		{
			project_id: 'p1',
			name: 'v1',
			body: { rollout: { labels: { production: 0 } } },
		},
		'confirmReset',
	],
	[
		'slos.update',
		{
			project_id: 'p1',
			slo_id: 's1',
			body: { bad_query: 'true); DELETE FROM records; --' },
		},
		'body.bad_query',
	],
	[
		'slos.update',
		{ project_id: 'p1', slo_id: 's1', body: { total_query: 'true) OR (true' } },
		'body.total_query',
	],
	[
		'slos.update',
		{ project_id: 'p1', slo_id: 's1', body: { total_query: 'true -- and' } },
		'body.total_query',
	],
	[
		'query.run',
		{ body: { sql: 'SELECT 1', min_timestamp: '2027-01-04T00:00:00' } },
		'body.min_timestamp',
	],
	[
		'readTokens.create',
		{ project_id: 'p1', body: { expires_at: '2027-06-30T00:00:00' } },
		'body.expires_at',
	],
	['query.run', { body: { sql: 'SELECT 1' } }, 'body.min_timestamp'],
	[
		'query.run',
		{ body: { sql: 'SELECT 1', min_timestamp: '2027-02-30T00:00:00Z' } },
		'body.min_timestamp',
	],
	[
		'query.run',
		{
			body: {
				sql: 'SELECT 1',
				min_timestamp: '2027-01-04T00:00:00Z',
				limit: 10001,
			},
		},
		'body.limit',
	],
	[
		'query.run',
		{
			body: {
				sql: 'DROP TABLE records',
				min_timestamp: '2027-01-04T00:00:00Z',
			},
		},
		'body.sql',
	],
	[
		'alerts.create',
		{
			project_id: 'p1',
			body: {
				name: 'a',
				query: 'DELETE FROM records',
				time_window: 'PT5M',
				frequency: 'PT5M',
				watermark: 'PT1M',
				active: true,
				channel_assignments: [],
				notify_when: 'has_matches',
			},
		},
		'body.query',
	],
	[
		'alerts.create',
		{
			project_id: 'p1',
			body: {
				name: 'a',
				query: 'SELECT 1',
				time_window: 'PT5M',
				frequency: 'PT5M',
				watermark: 'PT1M',
				channel_assignments: [],
				notify_when: 'has_matches',
			},
		},
		'body.active',
	],
	[
		'alerts.create',
		{
			project_id: 'p1',
			body: {
				name: 'a',
				query: 'SELECT 1',
				time_window: 'PT5M',
				frequency: 'PT5M',
				watermark: 'PT1M',
				active: true,
				notify_when: 'has_matches',
			},
		},
		'body.channel_assignments',
	],
	[
		'alerts.create',
		{
			project_id: 'p1',
			body: {
				name: 'a',
				query: 'SELECT 1',
				time_window: '5m',
				frequency: 'PT5M',
				watermark: 'PT1M',
				active: true,
				channel_assignments: [],
				notify_when: 'has_matches',
			},
		},
		'body.time_window',
	],
	['alerts.update', { project_id: 'p1', alert_id: 'a1', body: {} }, 'body'],
	[
		'projects.create',
		{ body: { project_name: 'checkout' } },
		'body.visibility',
	],
	[
		'projects.create',
		{ body: { project_name: 'Check Out', visibility: 'private' } },
		'body.project_name',
	],
	['projects.update', { project_id: 'p1', body: {} }, 'body'],
	[
		'dashboards.update',
		{ project_id: 'p1', dashboard_id: 'd1', body: { name: 'a' } },
		'body.version',
	],
	[
		'dashboards.update',
		{ project_id: 'p1', dashboard_id: 'd1', body: { version: 1 } },
		'body',
	],
	[
		'channels.update',
		{
			channel_id: 'c1',
			body: {
				config: {
					type: 'webhook',
					format: 'auto',
					url: 'https://example.org/***',
				},
			},
		},
		'body.config',
	],
	[
		'channels.create',
		{ body: { label: 'a', config: { type: 'opsgenie', auth_key: 'x' } } },
		'body.config',
	],
	['readTokens.create', { project_id: 'p1', body: {} }, 'body.expires_at'],
	[
		'invitations.create',
		{ body: { role: 'member', max_usage_count: 1 } },
		'body.expiration',
	],
	[
		'variables.setRollout',
		{
			project_id: 'p1',
			name: 'v1',
			body: { rollout: { labels: { production: 2 } } },
		},
		'body.rollout.labels.*',
	],
	[
		'slos.create',
		{
			project_id: 'p1',
			body: {
				scope_kind: 'service',
				scope_value: 'a',
				name: 'a',
				total_query: 'true',
				bad_query: 'false',
				target_percent: '100',
				rolling_window_seconds: 3600,
			},
		},
		'body.target_percent',
	],
])('%s refuses %j', async (id, args, place) => {
	const spy = mock();
	await expect(call(id, args)).rejects.toThrow('input at ' + place + '.');
	expect(spy).not.toHaveBeenCalled();
});

it('takes a blank answer where the reply says nothing', async () => {
	const change = cases.find((c) => byId[c.id]!.empty && !c.before)!;
	for (const body of ['', ' ', '{}', 'true', 'null']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect(await call(change.id, change.args)).toBeNull();
	}
	for (const body of ['false', '0', '"Failed"']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect((await refusal(change)).message).toContain(
			'in a way it does not document. Check the outcome before retrying',
		);
	}
	for (const body of ['<html>', '{"id":']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect((await refusal(change)).message).toContain(
			'accepted ' + change.id + ", but its reply couldn't be read",
		);
	}
	mock().mockResolvedValueOnce(
		Response.json({ error: { message: 'private' } }),
	);
	const { message } = await refusal(change);
	expect(message).toContain(change.id + ' failed with 400');
	expect(message).not.toContain('private');
});

it('never retries a throttled write and warns after an uncertain one', async () => {
	const c = byRisk('destructive');
	mock()
		.mockResolvedValueOnce(Response.json({}, { status: 429 }))
		.mockRejectedValueOnce(new Error('private'))
		.mockResolvedValueOnce(Response.json({}, { status: 502 }));
	const error = await refusal(c);
	expect(await errorHandlers.RATE_LIMIT.handler(error)).toEqual({
		maxRetries: 0,
	});
	for (let i = 0; i < 2; i++)
		await expect(call(c.id, c.args)).rejects.toThrow(
			'Check the outcome before retrying',
		);
});
it('renews a refused write once and gives up on the second refusal', async () => {
	const c = byRisk('destructive');
	const fresh = 'fresh';
	const refresh = jest.fn(async () => fresh);
	const spy = mock().mockImplementation(async () =>
		Response.json({}, { status: 401 }),
	);
	await expect(
		call(c.id, c.args, { key, _refreshAuth: refresh }),
	).rejects.toMatchObject({ status: 401 });
	expect(refresh).toHaveBeenCalledTimes(1);
	expect(spy).toHaveBeenCalledTimes(2);
	expect(new Headers(spy.mock.calls[1]![1]?.headers).get('Authorization')).toBe(
		'Bearer fresh',
	);
});

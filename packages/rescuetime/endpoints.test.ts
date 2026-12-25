import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { rescuetime, rescuetimeEndpointSchemas as schemas } from './index';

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
const opts = { key: 'fixture' };
const plugin = rescuetime({ ...opts, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has a distinct signature. Dynamic lookup is limited to the test harness.
const api = app.rescuetime.api as unknown as Record<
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
	if (t.id === 'alerts.update')
		mock.mockResolvedValueOnce(
			Response.json([{ id: 123, is_blocking: 0, via_email: false }]),
		);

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
	expect(headers.get('authorization')).toBe('Bearer fixture');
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
const first = wire.find((t) => t.id === 'users.me')!;
it('does not turn malformed lists into empty accounts', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(first.id, {})).rejects.toThrow();
});
it('keeps the status and retry delay without echoing the error body', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{ success: false, error: 'slow_down', message: 'private' },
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
	const keys = { get_api_key: async () => 'stored' };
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

it('reads the Analytic Data API answer to a wrong key as a failed sign-in', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{ error: '# key not found', messages: 'key not found' },
			{ status: 400 },
		),
	);
	await expect(call('data.query', {})).rejects.toMatchObject({ status: 401 });
	mock.mockResolvedValueOnce(
		Response.json(
			{ error: '# bad query', messages: 'private' },
			{ status: 400 },
		),
	);
	await expect(call('data.query', {})).rejects.toMatchObject({ status: 400 });
});
it('never deletes logged time or locks the devices from a plain write', async () => {
	const alert = { taxonomy_id: 4, taxon_id: 2, amount: 1 };
	const goal = {
		taxonomy_id: 1,
		taxon_id: 1,
		is_more: true,
		amount_seconds: 60,
	};
	const refused: [Id, object][] = [
		['alerts.create', { body: { alert: { ...alert, is_blocking: 5 } } }],
		['alerts.create', { body: { alert: { ...alert, via_email: true } } }],
		['alerts.update', { id: 1, body: { alert: { is_blocking: -1 } } }],
		[
			'goals.create',
			{
				body: {
					goal: { ...goal, alert_params: { amount: 1, is_blocking: 5 } },
				},
			},
		],
		[
			'goals.update',
			{ id: 1, body: { goal: { alert_params: { via_email: true } } } },
		],
		['alerts.createBlocking', { body: { alert } }],
		[
			'accounts.update',
			{ id: 1, body: { account: { window_titles_enabled: true } } },
		],
		[
			'accounts.update',
			{ id: 1, body: { account: { global_ignore_entity_kind_adult: false } } },
		],
		['focus.startStrictSession', { body: { duration: 28801 } }],
		['focus.startStrictSession', { body: { duration: 60, is_timer: true } }],
	];
	for (const [id, args] of refused)
		await expect(call(id, args)).rejects.toThrow('Invalid RescueTime');
	for (const id of [
		'focus.extendSession',
		'alerts.createBlocking',
		'alerts.updateBlocking',
		'accounts.startRecording',
		'timeline.removeRange',
	] as const)
		expect(endpointMeta[id].riskLevel).toBe('destructive');
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({ id: 1 }));
	mock.mockResolvedValueOnce(Response.json({ id: 1 }));
	await call('alerts.create', { body: { alert } });
	expect(
		JSON.parse(String(mock.mock.calls.at(-1)![1]?.body)).alert,
	).toMatchObject({ is_blocking: 0, via_email: false });
	await call('goals.create', {
		body: { goal: { ...goal, alert_params: { amount: 1 } } },
	});
	expect(
		JSON.parse(String(mock.mock.calls.at(-1)![1]?.body)).goal.alert_params,
	).toEqual({ amount: 1, is_blocking: 0, via_email: false });
	await expect(
		call('users.ignoreActivity', { body: { name: 'slack', delete: true } }),
	).rejects.toThrow('Invalid RescueTime');
	await expect(
		call('focus.startSession', { body: { duration: 60, strict_focus: true } }),
	).rejects.toThrow('Invalid RescueTime');
});
it('refuses a delete without a real period', async () => {
	const mock = intercept();
	const before = mock.mock.calls.length;
	for (const body of [
		{},
		{ start_time: '2026-04-15T00:00:00Z' },
		{ start_time: '2026-04-16T00:00:00Z', end_time: '2026-04-15T00:00:00Z' },
		{ start_time: '2026-02-30T00:00:00Z', end_time: '2026-04-15T00:00:00Z' },
		{ start_time: 1776236400, end_time: 1776322800000 },
		{ start_time: 1776236400, end_time: 1776322800 },
	])
		await expect(call('timeline.removeRange', { body })).rejects.toThrow(
			'Invalid RescueTime',
		);
	expect(mock.mock.calls).toHaveLength(before);
});
it('sends each kind of offline time to its own address and key', async () => {
	const mock = intercept();
	for (const [kind, key] of [
		['focus', 'focus_work'],
		['meeting', 'meeting'],
		['other', 'other_work'],
	]) {
		mock.mockResolvedValueOnce(Response.json({ id: '1,x' }));
		await call('offlineTime.add', {
			kind,
			start_time: '2026-04-15T14:00:00-07:00',
			duration: 60,
		});
		const [url, init] = mock.mock.calls.at(-1)!;
		expect(String(url)).toBe(
			'https://www.rescuetime.com/api/resource/labeled_time_offline_' +
				key +
				's/add',
		);
		expect(Object.keys(JSON.parse(String(init?.body)))).toEqual([
			'labeled_time_offline_' + key,
		]);
	}
});
it('keeps free-form details whole, whatever their keys are called', async () => {
	const extra = { token: 't', secret: 's', error: 'none' };
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json([{ id: '1,x', extra }]));
	expect(await call('extraWork.list', {})).toEqual([{ id: '1,x', extra }]);
});
it('keeps two entries with similar names apart, and sends a key encoded once', async () => {
	const mock = intercept();
	const entries =
		'https://www.rescuetime.com/api/resource/labeled_time_extra_works/';
	mock.mockResolvedValueOnce(
		Response.json({ id: '1700000000.0,QA Review', name: 'QA Review' }),
	);
	await call('extraWork.update', {
		id: '1700000000.0,QA Review',
		body: { labeled_time_extra_work: { duration: 60 } },
	});
	expect(String(mock.mock.calls.at(-1)![0])).toBe(
		entries + '1700000000.0%2CQA%20Review',
	);
	const before = mock.mock.calls.length;
	for (const id of [
		'1700000000.0,QA%20Review',
		'1700000000.0%2CQA%20Review',
		'1700000000.0%252CQA',
		'1700000000.0,QA/Review',
		'1700000000.0,x/../../projects/5',
		'1700000000.0,a?b',
		'1700000000.0,a#b',
		'%2e%2e',
		'QA Review',
	])
		for (const op of [
			'extraWork.remove',
			'offlineTime.remove',
			'projectTimes.remove',
		] as const)
			await expect(call(op, { kind: 'focus', id })).rejects.toThrow(
				'Invalid RescueTime',
			);
	for (const team_id of [
		'%2e%2e',
		'%252e%252e',
		'..',
		'12/34',
		'12%2F34',
		'abc',
	])
		await expect(
			call('organizations.listTeamMembers', { team_id }),
		).rejects.toThrow('Invalid RescueTime');
	expect(mock.mock.calls).toHaveLength(before);
});
it('gives back the key of a new entry in the form the next call takes', async () => {
	const mock = intercept();
	const body = {
		labeled_time_extra_work: {
			name: 'x',
			start_time: '2026-04-15T09:00:00Z',
			duration: 60,
		},
	};
	for (const [id, name, want] of [
		['1700000000.0%2CQA%20Review', 'QA Review', '1700000000.0,QA Review'],
		['1700000000.0%2CQA+Review', 'QA Review', '1700000000.0,QA Review'],
		['1700000000.0,QA Review', 'QA Review', '1700000000.0,QA Review'],
		['1700000000.0,QA%20Review', 'QA%20Review', '1700000000.0,QA%20Review'],
		['1700000000.0%2CQA%2520Review', 'QA%20Review', '1700000000.0,QA%20Review'],
	]) {
		mock.mockResolvedValueOnce(Response.json({ id, name }));
		expect(await call('extraWork.create', { body })).toEqual({
			id: want,
			name,
		});
	}
	await expect(
		call('extraWork.create', {
			body: {
				labeled_time_extra_work: {
					...body.labeled_time_extra_work,
					start_time: 1776236400000,
				},
			},
		}),
	).rejects.toThrow('start_time');
});
it('never makes an alert block or email sooner without approval', async () => {
	const mock = intercept();
	const lower = { id: 123, body: { alert: { amount: 0.1 } } };
	for (const now of [
		[{ id: 123, is_blocking: 30 }],
		[{ id: 123, is_blocking: -1 }],
		[{ id: 123, is_blocking: 0, via_email: true }],
		[{ id: 9, is_blocking: 0 }],
		[],
	]) {
		const before = mock.mock.calls.length;
		mock.mockResolvedValueOnce(Response.json(now));
		await expect(call('alerts.update', lower)).rejects.toThrow(
			'Nothing was changed',
		);
		expect(mock.mock.calls.length - before).toBe(1);
	}
	mock
		.mockResolvedValueOnce(Response.json([{ id: 123, is_blocking: 30 }]))
		.mockResolvedValueOnce(Response.json({ id: 123 }));
	await call('alerts.update', {
		id: 123,
		body: { alert: { amount: 0.1, is_blocking: 0 } },
	});
	mock.mockResolvedValueOnce(Response.json({ id: 123 }));
	await call('alerts.update', {
		id: 123,
		body: { alert: { message: 'Break' } },
	});
});
it('leaves push tokens of a device out of the reply', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json([
			{
				id: 77,
				device: { name: 'Phone', pushToken: 't1', push_to_start_token: 't2' },
			},
		]),
	);
	expect(await call('devices.list', {})).toEqual([
		{ id: 77, device: { name: 'Phone' } },
	]);
});
it('takes an error flag or a list of errors in a success reply as a failure', async () => {
	for (const body of [{ error: true }, { errors: ['private'] }]) {
		const mock = intercept();
		mock.mockResolvedValueOnce(Response.json(body));
		await expect(
			call(
				'projects.create',
				wire.find((t) => t.id === 'projects.create')!.args,
			),
		).rejects.toThrow('invalid request 400');
	}
});
it('accepts an empty day', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json([]));
	expect(await call('focus.getState', {})).toEqual([]);
});

it('reports a refused key on the connection check as 401, and an empty reply as a failure', async () => {
	const check = wire.find((t) => t.id === 'users.me')!;
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json({ success: false, message: '' }, { status: 401 }),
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
		if (t.id === 'alerts.update')
			mock.mockResolvedValueOnce(
				Response.json([{ id: 123, is_blocking: 0, via_email: false }]),
			);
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
				'extraWork.remove',
				'offlineTime.remove',
				'focusSessions.remove',
				'projects.remove',
				'tasks.remove',
				'clients.remove',
				'projectTimes.remove',
				'overrides.remove',
				'alerts.remove',
				'goals.remove',
				'schedules.remove',
				'notifications.remove',
				'highlights.create',
			].includes(t.id),
	))
		await expect(reply(t, '[[]]')).rejects.toThrow(
			/ accepted .+Check the outcome before retrying/,
		);
	// No documented reply: blank or any JSON is a finished change.
	for (const t of writes.filter((t) =>
		[
			'extraWork.remove',
			'offlineTime.remove',
			'focusSessions.remove',
			'projects.remove',
			'tasks.remove',
			'clients.remove',
			'projectTimes.remove',
			'overrides.remove',
			'alerts.remove',
			'goals.remove',
			'schedules.remove',
			'notifications.remove',
			'highlights.create',
		].includes(t.id),
	))
		for (const body of ['', '{}', 'true', '{"id":"1"}'])
			expect(await reply(t, body)).toBeNull();
});

it('does not take an error in a success reply for a finished change', async () => {
	const t = wire.find((x) => x.id === 'extraWork.remove')!;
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

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { publer, publerEndpointSchemas as schemas } from './index';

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
const opts = { key: 'fixture', workspaceId: 'ws1' };
const plugin = publer({ ...opts, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has a distinct signature. Dynamic lookup is limited to the test harness.
const api = app.publer.api as unknown as Record<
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
	expect(headers.get('authorization')).toBe('Bearer-API fixture');
	expect(headers.get('publer-workspace-id')).toBe(
		t.id.startsWith('users.') ||
			['workspaces.list', 'workspaces.get'].includes(t.id)
			? null
			: 'ws1',
	);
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
			{ errors: ['private'], code: 'slow_down' },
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
		get_workspace_id: async () => null,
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

it('refuses to delete posts without naming them', async () => {
	const mock = intercept();
	const before = mock.mock.calls.length;
	for (const args of [
		{},
		{ post_ids: [] },
		{ post_ids: [''] },
		{ post_ids: [' '] },
	])
		await expect(call('posts.remove', args)).rejects.toThrow('post_ids');
	expect(mock.mock.calls).toHaveLength(before);
});
it('uses the workspace of the call before the saved one, and asks for one when there is none', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json([]));
	await call('accounts.list', { workspace_id: 'ws2' });
	expect(
		new Headers(mock.mock.calls.at(-1)![1]?.headers).get('publer-workspace-id'),
	).toBe('ws2');
	const bare = createCorsair({ plugins: [publer({ key: 'fixture' })] });
	await expect(bare.publer.api.accounts.list({})).rejects.toThrow(
		'workspaces.list shows the IDs',
	);
	mock.mockResolvedValueOnce(Response.json([]));
	expect(await bare.publer.api.workspaces.list({})).toEqual([]);
});
it('reads analytics of the whole workspace when no account is named', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({ posts: [], total: 0 }));
	await call('analytics.listPostInsights', {
		from: '2025-05-01',
		to: '2025-05-31',
	});
	expect(String(mock.mock.calls.at(-1)![0])).toBe(
		'https://app.publer.com/api/v1/analytics/post_insights?from=2025-05-01&to=2025-05-31',
	);
});
it('lists all kinds of media by default', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({ media: [], total: 0 }));
	await call('media.list', {});
	expect(
		new URL(String(mock.mock.calls.at(-1)![0])).searchParams.getAll('types[]'),
	).toEqual(['photo', 'video', 'gif']);
});
it('reads every form of failure Publer documents, since a result comes only once', async () => {
	const mock = intercept();
	const entry = {
		account_id: 'a1',
		account_name: 'Test Page',
		provider: 'facebook',
		message: 'A one minute gap is required between posts',
	};
	for (const failures of [
		{},
		[entry],
		{ post_0: [entry] },
		{ error: 'Something went wrong', code: 500 },
	]) {
		mock.mockResolvedValueOnce(
			Response.json({ status: 'complete', payload: { failures } }),
		);
		expect(await call('jobs.get', { job_id: 'j1' })).toEqual({
			status: 'complete',
			payload: { failures },
		});
	}
});
it('takes back the media of a post as it was read', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({ id: 'p1' }));
	await call('posts.update', {
		id: 'p1',
		body: {
			post: {
				media: [
					{
						id: 'm1',
						type: 'photo',
						path: 'https://example.com/photo.jpg',
						caption: null,
					},
				],
			},
		},
	});
	expect(
		JSON.parse(String(mock.mock.calls.at(-1)![1]?.body)).post.media[0],
	).toEqual({
		id: 'm1',
		type: 'photo',
		path: 'https://example.com/photo.jpg',
		caption: null,
	});
});
it('never publishes at another time, on other accounts or without an end by accident', async () => {
	const post = (more: object = {}, account: object = {}) => ({
		networks: { default: { type: 'status', text: 'x' } },
		accounts: [{ id: 'a1', ...account }],
		...more,
	});
	const at = { scheduled_at: '2099-05-15T14:30:00Z' };
	const recurring = {
		start_date: '2099-06-05T13:29+02:00',
		end_date: '2099-07-21T13:29+02:00',
		repeat: 'weekly',
		repeat_rate: 1,
		days_of_week: [0],
	};
	const other = {
		networks: { default: { type: 'status', text: 'y' } },
		accounts: [{ id: 'a2' }],
	};
	const refused: [Id, object[]][] = [
		['posts.publish', [post({}, at)]],
		['posts.scheduleRecurring', [post({ recurring }, at)]],
		['posts.scheduleRecurring', [post({ recurring }), post({ recurring })]],
		[
			'posts.scheduleRecurring',
			[post({ recurring: { ...recurring, end_date: undefined } })],
		],
		['posts.publish', [post(), other]],
		['posts.schedule', [post(), other]],
		['posts.saveDrafts', [post(), other]],
		['posts.schedule', [post({ recycling: { gap: 1, gap_freq: 'Week' } })]],
		...['', 'soon', '2027-02-30', '2020-01-01'].map(
			(expire_date): [Id, object[]] => [
				'posts.schedule',
				[
					post({
						recycling: {
							gap: 1,
							gap_freq: 'Week',
							start_date: '2026-06-01',
							expire_date,
						},
					}),
				],
			],
		),
		[
			'posts.schedule',
			[post({ recycling: { gap: 0, gap_freq: 'Week', expire_count: 3 } })],
		],
		[
			'posts.schedule',
			[post({ recycling: { gap: 1, gap_freq: 'Week', expire_count: 0 } })],
		],
	];
	for (const [id, posts] of refused)
		await expect(call(id, { posts })).rejects.toThrow('Invalid Publer');
	const ok = (id: Id, posts: object[]) =>
		expect(schemas[id].input.safeParse({ posts }).success).toBe(true);
	ok('posts.schedule', [post({}, at), post()]);
	ok('posts.scheduleRecurring', [post({ recurring })]);
	for (const expire_count of [3, '3'])
		ok('posts.schedule', [
			post({ recycling: { gap: 2, gap_freq: 'Week', expire_count } }),
		]);
});
it('takes only real conditions for a post that deletes or shares itself', () => {
	const ok = (id: Id, account: object) =>
		schemas[id].input.safeParse({
			posts: [
				{
					networks: { default: { type: 'status', text: 'x' } },
					accounts: [{ id: 'a1', ...account }],
				},
			],
		}).success;
	const age = { duration: 7, unit: 'Day' };
	expect(
		ok('posts.publish', {
			delete: {
				conditions: {
					clauses: { age, engagements: { comparison: 'lt', value: 10 } },
				},
				hide: false,
			},
		}),
	).toBe(true);
	expect(
		ok('posts.publish', {
			share: {
				account_ids: ['a2'],
				text: 'Look',
				conditions: { relation: 'AND', clauses: { age } },
				delay: { duration: 0, unit: 'Minute' },
			},
			comments: [{ text: 'More', conditions: { clauses: { age } } }],
		}),
	).toBe(true);
	expect(
		ok('posts.publish', { share: { crossshare: { enabled: true } } }),
	).toBe(true);
	for (const more of [
		{ delete: {} },
		{ delete: { conditions: { clauses: {} } } },
		{ delete: { conditions: { clauses: { ago: age } } } },
		{
			delete: {
				conditions: { clauses: { age: { duration: 7, unit: 'days' } } },
			},
		},
		{ share: {} },
		{ share: { account_ids: [] } },
	])
		expect(ok('posts.publish', more)).toBe(false);
});
it('never publishes from the draft operations', async () => {
	const posts = [
		{
			networks: { facebook: { type: 'status', text: 'x' } },
			accounts: [{ id: 'a1' }],
			recycling: { gap: 1 },
		},
	];
	await expect(call('posts.saveDrafts', { posts })).rejects.toThrow(
		'Invalid Publer',
	);
	await expect(
		call('posts.saveDrafts', { state: 'scheduled', posts: [] }),
	).rejects.toThrow('Invalid Publer');
});
it('refuses an impossible time and a period with one end', async () => {
	const post = (scheduled_at: string) => ({
		posts: [
			{
				networks: { default: { type: 'status', text: 'x' } },
				accounts: [{ id: 'a1', scheduled_at }],
			},
		],
	});
	for (const at of ['2027-02-30T10:00:00Z', '2027-02-20T10:00:00', 'tomorrow'])
		await expect(call('posts.schedule', post(at))).rejects.toThrow(
			'scheduled_at',
		);
	await expect(call('posts.list', { from: '2025-05-15' })).rejects.toThrow(
		'Invalid Publer',
	);
});
it('says why Publer refused, and sees a refusal inside a success reply', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{ errors: ['Please upgrade to Business to access our API.'] },
			{ status: 403 },
		),
	);
	await expect(call('accounts.list', {})).rejects.toThrow(
		'Publer accounts.list permission denied 403 (business_plan_needed)',
	);
	mock.mockResolvedValueOnce(Response.json({ errors: ['private'] }));
	await expect(
		call('posts.publish', {
			posts: [
				{
					networks: { default: { type: 'status', text: 'x' } },
					accounts: [{ id: 'a1' }],
				},
			],
		}),
	).rejects.toMatchObject({ status: 400 });
});

it('reports a refused key on the connection check as 401, and an empty reply as a failure', async () => {
	const check = wire.find((t) => t.id === 'users.me')!;
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{ errors: ['Invalid API key or not active for this account.'] },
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
			!['media.removeFolder'].includes(t.id),
	))
		await expect(reply(t, '[[]]')).rejects.toThrow(
			/ accepted .+Check the outcome before retrying/,
		);
	// No documented reply: blank or any JSON is a finished change.
	for (const t of writes.filter((t) => ['media.removeFolder'].includes(t.id)))
		for (const body of ['', '{}', 'true', '{"id":"1"}'])
			expect(await reply(t, body)).toBeNull();
});

it('does not take an error in a success reply for a finished change', async () => {
	const t = wire.find((x) => x.id === 'media.removeFolder')!;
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

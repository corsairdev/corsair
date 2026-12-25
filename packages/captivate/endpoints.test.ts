import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { captivate, captivateEndpointSchemas as schemas } from './index';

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
const opts = { key: 'fixture', userId: 'u1' };
const plugin = captivate({ ...opts, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has a distinct signature. Dynamic lookup is limited to the test harness.
const api = app.captivate.api as unknown as Record<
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
	if (t.id === 'episodes.update')
		mock.mockResolvedValueOnce(
			Response.json({ success: true, episode: EPISODE }),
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
	expect(headers.get('authorization')).toBe('Bearer session');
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
	const keys = {
		get_api_key: async () => 'stored',
		get_user_id: async () => null,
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

const EPISODE = (
	wire.find((t) => t.id === 'episodes.get')!.response as { episode: object }
).episode;
const login = () => Response.json({ user: { id: 'u1', token: 'session' } });
// Every test shares one session, as calls of one account do.
beforeAll(async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(login())
		.mockResolvedValueOnce(Response.json(first.response));
	await call('users.me', {});
	const [url, init] = mock.mock.calls[0]!;
	expect(String(url)).toBe('https://api.captivate.fm/authenticate/token');
	expect(Object.fromEntries(init?.body as FormData)).toEqual({
		username: 'u1',
		token: 'fixture',
	});
	expect(new Headers(init?.headers).get('authorization')).toBeNull();
	mock.mockRestore();
});
it('signs in again once when the session ran out, and tells a second refusal', async () => {
	const mock = intercept();
	const before = mock.mock.calls.length;
	mock
		.mockResolvedValueOnce(
			Response.json({ error: 'Unauthorized' }, { status: 401 }),
		)
		.mockResolvedValueOnce(login())
		.mockResolvedValueOnce(Response.json({ hits: 5 }));
	expect(await call('analytics.getTotal', { show_id: 's1' })).toEqual({
		hits: 5,
	});
	expect(mock.mock.calls.length - before).toBe(3);
	const no = () => Response.json({ error: 'Unauthorized' }, { status: 401 });
	mock
		.mockResolvedValueOnce(no())
		.mockResolvedValueOnce(login())
		.mockResolvedValueOnce(no());
	await expect(
		call('analytics.getTotal', { show_id: 's1' }),
	).rejects.toMatchObject({ status: 401 });
});
it('refuses a user ID that could reach another address', async () => {
	const mock = intercept();
	const before = mock.mock.calls.length;
	for (const userId of ['..', '%2e%2e', 'a/b', 'a?b'])
		await expect(
			createCorsair({
				plugins: [captivate({ key: 'k', userId })],
			}).captivate.api.shows.list({}),
		).rejects.toThrow('user ID');
	expect(mock.mock.calls).toHaveLength(before);
});
it('shares one sign-in between calls, and reads a refused one as a wrong key', async () => {
	const other = createCorsair({
		plugins: [captivate({ key: 'other', userId: 'u2' })],
	});
	const mock = intercept();
	const before = mock.mock.calls.length;
	mock
		.mockResolvedValueOnce(login())
		.mockResolvedValueOnce(Response.json({ hits: 1 }))
		.mockResolvedValueOnce(Response.json({ hits: 1 }));
	await Promise.all(
		[1, 2].map(() => other.captivate.api.analytics.getTotal({ show_id: 's1' })),
	);
	expect(mock.mock.calls.length - before).toBe(3);
	const wrong = createCorsair({
		plugins: [captivate({ key: 'wrong', userId: 'u3' })],
	});
	mock.mockResolvedValueOnce(new Response('Unauthorized', { status: 401 }));
	await expect(wrong.captivate.api.shows.list({})).rejects.toMatchObject({
		status: 401,
	});
	mock.mockResolvedValueOnce(new Response('down', { status: 503 }));
	await expect(wrong.captivate.api.shows.list({})).rejects.toMatchObject({
		status: 503,
	});
});
it('does not blame the credentials for a sign-in reply that breaks off', async () => {
	const cut = createCorsair({
		plugins: [captivate({ key: 'cut', userId: 'u4' })],
	});
	const mock = intercept();
	mock.mockResolvedValueOnce(new Response('{"user":', { status: 200 }));
	const e = await cut.captivate.api.shows.list({}).catch((err) => err);
	expect(e).not.toBeInstanceOf(ApiError);
	expect(e.message).toBe(
		'Captivate sign-in reply could not be read. Try again.',
	);
	mock
		.mockResolvedValueOnce(login())
		.mockResolvedValueOnce(Response.json({ shows: [] }));
	expect(await cut.captivate.api.shows.list({})).toEqual({ shows: [] });
});
it('keeps the status and the clock time of an episode when they are left out', async () => {
	const mock = intercept();
	const change = { episode_id: 'e1', show_id: 's1', title: 'Fixed typo' };
	mock
		.mockResolvedValueOnce(Response.json({ success: true, episode: EPISODE }))
		.mockResolvedValueOnce(
			Response.json({ success: true, episode: [{ episodes_id: 'e1' }] }),
		);
	await call('episodes.update', change);
	expect(
		Object.fromEntries(mock.mock.calls.at(-1)![1]?.body as FormData),
	).toEqual({
		shows_id: 's1',
		title: 'Fixed typo',
		status: 'Published',
		date: '2015/11/06 17:40:22',
	});
	mock
		.mockResolvedValueOnce(
			Response.json({
				success: true,
				episode: { ...EPISODE, status: 'Draft', published_date: null },
			}),
		)
		.mockResolvedValueOnce(
			Response.json({ success: true, episode: [{ id: 'e1' }] }),
		);
	await call('episodes.update', change);
	expect(
		Object.fromEntries(mock.mock.calls.at(-1)![1]?.body as FormData),
	).toEqual({ shows_id: 's1', title: 'Fixed typo', status: 'Draft' });
});
it('never edits a members-only episode, or one it could not read', async () => {
	const mock = intercept();
	const change = {
		episode_id: 'e1',
		show_id: 's1',
		title: 'x',
		status: 'Published',
	};
	for (const more of [
		{ status: 'Exclusive' },
		{ status: 'Early Access' },
		{ status: 'Expired' },
		{ status: 'Something new' },
		{ status: null },
		{ episode_private: 1 },
		{ episode_private: '1' },
		{ exclusivity_date: '2027-01-01' },
		{ early_access_end_date: '2027-01-01' },
		{ episode_expiration_date: '2027-01-01' },
	]) {
		mock.mockResolvedValueOnce(
			Response.json({ success: true, episode: { ...EPISODE, ...more } }),
		);
		const before = mock.mock.calls.length;
		await expect(call('episodes.update', change)).rejects.toThrow(
			'Nothing was changed',
		);
		expect(mock.mock.calls.length - before).toBe(1);
	}
	for (const reply of [
		{ success: true },
		{ success: true, episode: {} },
		{ episode: [] },
	]) {
		mock.mockResolvedValueOnce(Response.json(reply));
		await expect(call('episodes.update', change)).rejects.toThrow(
			'Nothing was changed',
		);
	}
});
it('refuses a date that cannot fit, whatever the time zone', async () => {
	const at = (h: number) =>
		new Date(Date.now() + h * 3_600_000).toISOString().slice(0, 19);
	const ok = (id: Id, date: string, more = {}) =>
		schemas[id].input.safeParse({
			show_id: 's1',
			title: 'x',
			media_id: 'm1',
			date,
			...more,
		}).success;
	expect([
		ok('episodes.publish', at(13)),
		ok('episodes.publish', at(15)),
		ok('episodes.schedule', at(-13)),
		ok('episodes.schedule', at(-15)),
	]).toEqual([true, false, true, false]);
	const e = { episode_id: 'e1' };
	expect([
		ok('episodes.update', at(20), { ...e, status: 'Published' }),
		ok('episodes.update', at(-20), { ...e, status: 'Scheduled' }),
		ok('episodes.update', at(-20), e),
	]).toEqual([false, false, true]);
});
it('takes a new episode that comes back with episodes_id only', async () => {
	const mock = intercept();
	const record = { episodes_id: 'e1', title: 'x' };
	mock.mockResolvedValueOnce(Response.json({ success: true, record }));
	expect(
		await call('episodes.publish', {
			show_id: 's1',
			title: 'x',
			media_id: 'm1',
			date: '2026-12-01T09:00:00',
		}),
	).toMatchObject({ record });
});
it('gives a large upload more time than other calls', async () => {
	const mock = intercept();
	const timer = jest.spyOn(AbortSignal, 'timeout');
	mock.mockResolvedValueOnce(
		Response.json(wire.find((t) => t.id === 'media.upload')!.response),
	);
	await call('media.upload', wire.find((t) => t.id === 'media.upload')!.args);
	expect(timer).toHaveBeenLastCalledWith(500_000);
	mock.mockResolvedValueOnce(Response.json({ hits: 1 }));
	await call('analytics.getTotal', { show_id: 's1' });
	expect(timer).toHaveBeenLastCalledWith(60_000);
	timer.mockRestore();
});
it('blames the credentials only for a refusal of them', async () => {
	const said: [Response, number | undefined][] = [
		[new Response('<html>blocked</html>', { status: 403 }), 403],
		[Response.json({ error: 'x' }, { status: 403 }), 401],
		[Response.json({ error: 'x' }, { status: 400 }), 401],
		[new Response('', { status: 404 }), 401],
		[new Response('', { status: 408 }), 408],
		[Response.json({ success: false }), 401],
		[Response.json({ user: {} }), undefined],
	];
	for (const [i, [reply, status]] of said.entries()) {
		const app = createCorsair({
			plugins: [captivate({ key: 'k' + i, userId: 'x' + i })],
		});
		const mock = intercept();
		mock.mockResolvedValueOnce(reply);
		const e = await app.captivate.api.shows.list({}).catch((err) => err);
		if (status) expect(e).toMatchObject({ status });
		else expect(e.message).toContain('could not be read');
	}
});
it('never publishes a draft and takes only times of the show', async () => {
	await expect(
		call('episodes.saveDraft', {
			show_id: 's1',
			title: 'x',
			status: 'Published',
		}),
	).rejects.toThrow('Invalid Captivate');
	for (const date of [
		'2026-02-30T09:00:00',
		'2026-12-31T09:00:00Z',
		'2026-12-31',
	])
		await expect(
			call('episodes.schedule', {
				show_id: 's1',
				title: 'x',
				media_id: 'm1',
				date,
			}),
		).rejects.toThrow('date');
});
it('sees a refusal inside a success reply, and names the field', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json({
			success: false,
			errors: ['private'],
			errfor: { title: 'private' },
		}),
	);
	await expect(
		call('episodes.saveDraft', { show_id: 's1', title: 'x' }),
	).rejects.toThrow(
		'Captivate episodes.saveDraft invalid request 400 (field title)',
	);
});

it('reports a refused key on the connection check as 401, and an empty reply as a failure', async () => {
	const check = wire.find((t) => t.id === 'users.me')!;
	const mock = intercept();
	for (const reply of [
		Response.json({ error: 'Unauthorized' }, { status: 401 }),
		login(),
		Response.json({ error: 'Unauthorized' }, { status: 401 }),
	])
		mock.mockResolvedValueOnce(reply);
	await expect(call(check.id, check.args)).rejects.toMatchObject({
		status: 401,
	});
	mock.mockResolvedValueOnce(new Response('', { status: 200 }));
	await expect(call(check.id, check.args)).rejects.toThrow('unreadable');
});

it('keeps a finished change apart from a failed one, whatever the reply looks like', async () => {
	const reply = async (t: Sample, body: string) => {
		const mock = intercept();
		if (t.id === 'episodes.update')
			mock.mockResolvedValueOnce(
				Response.json({ success: true, episode: EPISODE }),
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
		(t) => !schemas[t.id].output.safeParse([[]]).success,
	))
		await expect(reply(t, '[[]]')).rejects.toThrow(
			/ accepted .+Check the outcome before retrying/,
		);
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

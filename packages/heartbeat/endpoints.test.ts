import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { heartbeat, heartbeatEndpointSchemas as schemas } from './index';

type Id = keyof typeof schemas;
// The fixtures span different operations. Each uses its own schema below.
type Sample = {
	id: Id;
	args: Record<string, unknown>;
	response: unknown;
	url: string;
	method: string;
	status: number;
	risk: string;
};
const wire: Sample[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
const opts = { key: 'fixture' };
const plugin = heartbeat({ ...opts, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has a distinct signature. Dynamic lookup is limited to the test harness.
const api = app.heartbeat.api as unknown as Record<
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
		t.response === null
			? new Response(null, { status: t.status })
			: Response.json(t.response, { status: t.status }),
	);
	const result = await call(t.id, t.args);
	expect(result).toEqual(t.response);
	expect(endpointMeta[t.id].riskLevel).toBe(t.risk);
	const [url, init] = mock.mock.calls.at(-1)!;
	expect(String(url)).toBe(t.url);
	expect(init).toMatchObject({ method: t.method, redirect: 'error' });
	const headers = new Headers(init?.headers);
	expect(headers.get('accept')).toBe('application/json');
	expect(headers.get('content-type')).toBe(
		t.args.body === undefined ? null : 'application/json',
	);
	expect(headers.get('authorization')).toBe('Bearer fixture');
	expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
		t.args.body,
	);
});
const first = wire.find((t) => t.id === 'roles.list')!;
it('does not turn malformed lists into empty accounts', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(first.id, {})).rejects.toThrow();
});
it('keeps the status and retry delay without echoing the error body', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{ error: true, message: 'private' },
			{ status: 429, headers: { 'Retry-After': '90' } },
		),
	);
	const e: unknown = await call(first.id, {}).catch((err: unknown) => err);
	if (!(e instanceof ApiError)) throw new Error('Expected an ApiError');
	expect(e).toMatchObject({ status: 429, retryAfter: 90000 });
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

it('accepts an empty community and refuses an error body in place of a list', async () => {
	const mock = intercept();
	mock
		.mockResolvedValueOnce(Response.json([]))
		.mockResolvedValueOnce(Response.json({ error: true, message: 'private' }));
	expect(await app.heartbeat.api.customFields.list({})).toEqual([]);
	await expect(app.heartbeat.api.customFields.list({})).rejects.toThrow();
});
it('leaves invitation codes out of the list, and returns one when it makes it', async () => {
	const mock = intercept();
	mock
		.mockResolvedValueOnce(Response.json([{ id: 'i1', code: 'AB12CD' }]))
		.mockResolvedValueOnce(Response.json({ id: 'i1', code: 'AB12CD' }));
	expect(await app.heartbeat.api.invitations.list({})).toEqual([{ id: 'i1' }]);
	expect(
		await call('invitations.create', { body: { roleID: 'r1', groupIDs: [] } }),
	).toMatchObject({ code: 'AB12CD' });
});
it('does not repeat a custom field key in an error', async () => {
	await expect(
		call('users.update', {
			body: { email: 'a', customFields: { 'private@example.org': {} } },
		}),
	).rejects.toThrow(/input at body\.customFields$/);
});
it('takes any body after a finished change as success, because Heartbeat documents none', async () => {
	const quiet = wire.filter((t) => t.response === null && t.risk !== 'read');
	expect(quiet).toHaveLength(28);
	for (const t of quiet)
		for (const body of ['OK', '{}', '{"id":"u1"}', '']) {
			const mock = intercept();
			mock.mockResolvedValueOnce(new Response(body, { status: 200 }));
			expect(await call(t.id, t.args)).toBeNull();
			mock.mockRestore();
		}
	const t = quiet[0]!;
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json({ error: true, message: 'private' }),
	);
	await expect(call(t.id, t.args)).rejects.toThrow(ApiError);
});
it('drafts a lesson unless lessons.create is used', async () => {
	const { publishStatus: _, ...body } = wire.find(
		(x) => x.id === 'lessons.createDraft',
	)!.args.body as Record<string, unknown>;
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({ id: 'l1' }));
	await call('lessons.createDraft', { body });
	expect(
		JSON.parse(String(mock.mock.calls.at(-1)![1]?.body)).publishStatus,
	).toEqual({ type: 'DRAFT' });
	expect(
		schemas['lessons.createDraft'].input.safeParse({
			body: { ...body, publishStatus: { type: 'PUBLISH' } },
		}).success,
	).toBe(false);
});
it('keeps access changes out of the details operations', () => {
	const refused: [Id, object][] = [
		['groups.create', { body: { name: 'x', isJoinable: true } }],
		['groups.updateDetails', { groupID: '1', body: { isJoinable: true } }],
		[
			'channels.updateDetails',
			{ channelID: '1', body: { restrictedTo: null } },
		],
		[
			'voiceChannels.updateDetails',
			{ voiceChannelID: '1', body: { restrictedTo: null } },
		],
		['events.updateDetails', { eventID: '1', body: { reminders: [] } }],
		[
			'lessons.updateContent',
			{ lessonID: '1', body: { publishStatus: { type: 'PUBLISH' } } },
		],
		['users.update', { body: { email: 'a', completedLessons: [] } }],
		['groups.create', { body: { name: 'x', members: ['1'] } }],
	];
	for (const [id, args] of refused)
		expect(schemas[id].input.safeParse(args).success).toBe(false);
});
it('returns posts and custom fields exactly as members wrote them', async () => {
	const content =
		'<p>Your verification code is 123456 https://example.com/reset-password/x?token=abc</p>';
	const mock = intercept();
	mock
		.mockResolvedValueOnce(Response.json({ id: 't1', content, comments: [] }))
		.mockResolvedValueOnce(
			Response.json({
				id: 'u1',
				customFields: { secret: 'a', token: 'b', authorization: 'c' },
			}),
		);
	expect(
		(await app.heartbeat.api.threads.get({ threadID: 't1' })).content,
	).toBe(content);
	expect(
		(await app.heartbeat.api.users.get({ userID: 'u1' })).customFields,
	).toEqual({ secret: 'a', token: 'b', authorization: 'c' });
});

it('reports a refused key on the connection check as 401, and an empty reply as a failure', async () => {
	const check = wire.find((t) => t.id === 'roles.list')!;
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json({ error: true, message: 'Invalid API Key' }, { status: 401 }),
	);
	await expect(call(check.id, check.args)).rejects.toMatchObject({
		status: 401,
	});
	mock.mockResolvedValueOnce(new Response('', { status: 200 }));
	await expect(call(check.id, check.args)).rejects.toThrow('unreadable');
});

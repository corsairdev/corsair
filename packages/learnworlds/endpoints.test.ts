import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { learnworlds, learnworldsEndpointSchemas as schemas } from './index';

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
const examples: Sample[] = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
const opts = {
	key: 'fixture',
	clientId: 'school-client',
	school: 'https://academy.learnworlds.com/admin/dashboard?tab=1#top',
};
const plugin = learnworlds({ ...opts, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has a distinct signature. Dynamic lookup is limited to the test harness.
const api = app.learnworlds.api as unknown as Record<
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
	if (!mocked) {
		mock.mockResolvedValueOnce(
			Response.json({
				success: true,
				tokenData: { access_token: 'test-access', expires_in: 3600 },
			}),
		);
		mocked = true;
	}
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
	expect(headers.get('authorization')).toBe('Bearer test-access');
	expect(headers.get('lw-client')).toBe(opts.clientId);
	expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
		t.args.body,
	);
});
it('parses the published request and response examples', () => {
	const failures: string[] = [];
	for (const t of examples) {
		const r = t.args
			? schemas[t.id].input.safeParse(t.args)
			: schemas[t.id].output.safeParse(t.response);
		if (!r.success)
			failures.push(
				t.id +
					' ' +
					(t.args ? 'input' : 'output') +
					' ' +
					r.error.issues.map((e) => e.path.join('.') + ' ' + e.code).join(','),
			);
	}
	expect(failures).toEqual([]);
});
const first = wire.find((t) => t.id === 'courses.list')!;
it('does not turn malformed lists into empty accounts', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(first.id, {})).rejects.toThrow();
});
it('keeps the status and retry delay without echoing the error body', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{ code: 'slow_down', message: 'private' },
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
		get_client_id: async () => null,
		get_school: async () => null,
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
let mocked = false;
it('shares one form exchange and renews once for an expired grant', async () => {
	const other = createCorsair({
		plugins: [learnworlds({ ...opts, school: 'training' })],
	}).learnworlds.api;
	const mock = jest.spyOn(globalThis, 'fetch');
	const reply = (value: string) =>
		Response.json({
			success: true,
			tokenData: { access_token: value, expires_in: 3600 },
		});
	mock
		.mockResolvedValueOnce(reply('first'))
		.mockResolvedValueOnce(
			Response.json(
				{ success: false, errors: [{ context: 'access_denied', code: 400 }] },
				{ status: 400 },
			),
		)
		.mockResolvedValueOnce(reply('next'))
		.mockResolvedValueOnce(Response.json(first.response));
	await other.courses.list({});
	const [url, init] = mock.mock.calls[0]!;
	expect(url).toBe(
		'https://training.learnworlds.com/admin/api/oauth2/access_token',
	);
	expect(init?.redirect).toBe('error');
	expect(new Headers(init?.headers).get('lw-client')).toBe(opts.clientId);
	expect(
		JSON.parse(new URLSearchParams(String(init?.body)).get('data')!),
	).toEqual({
		client_id: opts.clientId,
		client_secret: opts.key,
		grant_type: 'client_credentials',
	});
	expect(
		new Headers(mock.mock.calls.at(-1)![1]?.headers).get('Authorization'),
	).toBe('Bearer next');
	mock
		.mockResolvedValueOnce(new Response(null, { status: 401 }))
		.mockResolvedValueOnce(reply('last'))
		.mockResolvedValueOnce(new Response(null, { status: 401 }));
	await expect(other.courses.list({})).rejects.toMatchObject({ status: 401 });
	expect(mock).toHaveBeenCalledTimes(7);
});
it('keeps a finished change apart from a failed one, whatever the reply looks like', async () => {
	const reply = async (t: Sample, body: string) => {
		const mock = intercept();
		mock.mockResolvedValueOnce(new Response(body, { status: 200 }));
		return call(t.id, t.args).finally(() => mock.mockRestore());
	};
	const quiet = [
		'users.unenroll',
		'certificates.remove',
		'certificates.revoke',
		'seats.removeUser',
		'groups.removeUser',
		'spaces.remove',
		'notes.remove',
	];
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
			!schemas[t.id].output.safeParse([[]]).success && !quiet.includes(t.id),
	))
		await expect(reply(t, '[[]]')).rejects.toThrow(
			/ accepted .+Check the outcome before retrying/,
		);
	// No documented reply: blank or any JSON is a finished change, but an error in it isn't.
	for (const t of writes.filter((t) => quiet.includes(t.id))) {
		for (const body of ['', '{}', 'true', '{"id":"1"}'])
			expect(await reply(t, body)).toBeNull();
		for (const body of ['{"error":"private"}', '{"success":false}'])
			await expect(reply(t, body)).rejects.toThrow();
	}
});
it('connects a school on mylearnworlds.com from a pasted address', async () => {
	const other = createCorsair({
		plugins: [
			learnworlds({
				...opts,
				school: 'https://karen-r.mylearnworlds.com/courses?page=2',
			}),
		],
	}).learnworlds.api;
	const mock = jest.spyOn(globalThis, 'fetch');
	mock
		.mockResolvedValueOnce(
			Response.json({
				success: true,
				tokenData: { access_token: 'my', expires_in: 3600 },
			}),
		)
		.mockResolvedValueOnce(Response.json(first.response));
	await other.courses.list({});
	expect(mock.mock.calls.map(([url]) => String(url))).toEqual([
		'https://karen-r.mylearnworlds.com/admin/api/oauth2/access_token',
		'https://karen-r.mylearnworlds.com/admin/api/v2/courses',
	]);
});
// The answer LearnWorlds gives a client ID it doesn't know.
const unknownClient = {
	errors: [
		{
			code: 400,
			context: 'client_id',
			message: 'Missing client_id or client cannot be found.',
		},
	],
	success: false,
};
it('reports refused credentials as 401 and leaves other 400s alone', async () => {
	const school = 'refused';
	const other = createCorsair({
		plugins: [learnworlds({ ...opts, school })],
	}).learnworlds.api;
	const mock = jest.spyOn(globalThis, 'fetch');
	mock.mockResolvedValueOnce(Response.json(unknownClient, { status: 400 }));
	await expect(other.courses.list({})).rejects.toMatchObject({ status: 401 });
	const t = wire.find((x) => x.id === 'courses.list')!;
	intercept().mockResolvedValueOnce(
		Response.json(unknownClient, { status: 400 }),
	);
	await expect(call(t.id, t.args)).rejects.toMatchObject({ status: 401 });
	intercept().mockResolvedValueOnce(
		Response.json(
			{ success: false, errors: [{ code: 400, context: 'page' }] },
			{ status: 400 },
		),
	);
	await expect(call(t.id, t.args)).rejects.toMatchObject({ status: 400 });
	intercept().mockResolvedValueOnce(new Response('', { status: 200 }));
	await expect(call(t.id, t.args)).rejects.toThrow('unreadable');
});
// Sentences from LearnWorlds' published error examples.
it.each([
	[422, "Bulk actions are not applicable to your school's plan", 'plan'],
	[422, "Seats not applicable to school's plan.", 'plan'],
	[
		422,
		'Package not eligible for marking progress as complete/ reset progress',
		'plan',
	],
	[
		429,
		'The school already has 2 unfinished bulk actions. Try again when one has finished.',
		'unfinished bulk actions, 2 by default',
	],
	[
		422,
		'The expiration time is not valid. Affected users: a@example.com, b@example.com',
		'expiry date',
	],
	[
		422,
		'Unknown fields: favorite_color. This school accepts: company',
		'no custom field',
	],
])('explains a %i that holds only a sentence', async (status, error, text) => {
	const mock = intercept();
	const t = wire.find((x) => x.id === 'bulk.addTags')!;
	mock.mockResolvedValueOnce(Response.json({ error }, { status }));
	const e = await call(t.id, t.args).catch((err) => err);
	if (!(e instanceof ApiError)) throw new Error('Expected an ApiError');
	expect(e.status).toBe(status);
	expect(e.message).toContain(text);
	expect(e.message).not.toMatch(/example\.com|favorite_color/);
});
it('does not send school credentials to another host', async () => {
	for (const school of [
		'http://a.learnworlds.com',
		'https://a.learnworlds.com.example.org',
		'https://a@b.learnworlds.com',
		'evil.com',
		'https://a.mylearnworlds.com.example.org',
		'https://a.notmylearnworlds.com',
		'https://mylearnworlds.com',
		'https://foo\\.learnworlds.com',
	]) {
		await expect(
			createCorsair({
				plugins: [learnworlds({ ...opts, school })],
			}).learnworlds.api.courses.list({}),
		).rejects.toThrow();
	}
});
it('preserves custom fields when editing a profile and rejects access changes on the details operation', async () => {
	const fields = {
		secret: '123',
		token: 'https://example.com/reset-password/{{token}}?token=abc',
		authorization: 'your verification code is 123456',
		webhook_url: 'url',
		bio: null,
	};
	const mock = intercept();
	mock
		.mockResolvedValueOnce(Response.json({ id: '1', fields }))
		.mockResolvedValueOnce(Response.json({ id: '1', fields }));
	const user = await app.learnworlds.api.users.get({ id: '1' });
	await app.learnworlds.api.users.updateDetails({
		id: '1',
		body: { fields: user.fields },
	});
	expect(JSON.parse(String(mock.mock.calls.at(-1)![1]?.body))).toEqual({
		fields,
	});
	expect(
		schemas['users.updateDetails'].input.safeParse({
			id: '1',
			body: { is_admin: true },
		}).success,
	).toBe(false);
});
it('does not repeat a change whose record happens to hold the code access_denied', async () => {
	const mock = intercept();
	const t = wire.find((x) => x.id === 'promotions.createCoupon')!;
	mock.mockResolvedValueOnce(
		Response.json({ ...(t.response as object), code: 'access_denied' }),
	);
	expect(await call(t.id, t.args)).toMatchObject({ code: 'access_denied' });
	expect(mock.mock.calls.filter(([url]) => String(url) === t.url)).toHaveLength(
		1,
	);
});
it('stops an input error at the field that holds custom names', async () => {
	await expect(
		call('users.list', { customFields: { 'cf_private@example.org': 5 } }),
	).rejects.toThrow(/input at customFields$/);
});

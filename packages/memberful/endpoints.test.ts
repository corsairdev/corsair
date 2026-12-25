import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { documents, roots } from './endpoints/documents';
import { memberful, memberfulEndpointSchemas as schemas } from './index';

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
	// GraphQL variables of any operation
	variables: Record<string, unknown>;
};
const wire: Sample[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
const opts = {
	key: 'fixture',
	account: 'https://acme.memberful.com/admin/members?page=2#top',
};
const plugin = memberful({ ...opts, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has a distinct signature. Dynamic lookup is limited to the test harness.
const api = app.memberful.api as unknown as Record<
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
		Response.json({ data: { [roots[t.id]]: t.response } }),
	);
	const result = await call(t.id, t.args);
	expect(result).toEqual(t.response);
	expect(endpointMeta[t.id].riskLevel).toBe(t.risk);
	const [url, init] = mock.mock.calls.at(-1)!;
	expect(String(url)).toBe(t.url);
	expect(init).toMatchObject({ method: t.method, redirect: 'error' });
	const headers = new Headers(init?.headers);
	expect(headers.get('accept')).toBe('application/json');
	expect(headers.get('content-type')).toBe('application/json');
	expect(headers.get('authorization')).toBe('Bearer fixture');
	expect(JSON.parse(String(init?.body))).toEqual({
		query: documents[t.id],
		variables: t.variables,
	});
});
const first = wire.find((t) => t.id === 'plans.list')!;
it('does not turn malformed lists into empty accounts', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(first.id, {})).rejects.toThrow();
});
it('keeps the status and retry delay without echoing the error body', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{ errors: [{ message: 'private' }] },
			{ status: 429, headers: { 'Retry-After': '90' } },
		),
	);
	const e = await call(first.id, {}).catch((err) => err);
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
	const keys = {
		get_api_key: async () => 'stored',
		get_account: async () => null,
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

// Takes any value, because some tests send replies the schemas refuse.
const reply = (id: Id, value: unknown) =>
	Response.json({ data: { [roots[id]]: value } });
it('turns the published error replies into a status and a reason, without quoting them', async () => {
	for (const [message, status, text] of [
		['Invalid authentication token.', 401, 'authentication failed'],
		[
			"Field 'memberCreate' is missing required arguments: email, fullName",
			400,
			'invalid request',
		],
		['Email private@example.org has already been taken', 409, 'already in use'],
		["Couldn't find Member private@example.org", 404, 'not found'],
		['Something about private@example.org', 422, 'refused by Memberful'],
	] as const) {
		const mock = intercept();
		mock.mockResolvedValueOnce(Response.json({ errors: [{ message }] }));
		const e = await call('members.create', {
			email: 'a@example.org',
			fullName: 'A',
		}).catch((err) => err);
		if (!(e instanceof ApiError)) throw new Error('Expected an ApiError');
		expect(e.status).toBe(status);
		expect(e.message).toContain(text);
		expect(e.message).not.toContain('private@example.org');
		mock.mockRestore();
	}
});
it('keeps a finished change apart from a failed one, whatever the reply looks like', async () => {
	for (const t of wire.filter((t) => t.risk !== 'read'))
		for (const response of [
			new Response('<html>'),
			new Response('{"data":'),
			new Response(''),
			Response.json({ data: {} }),
			reply(t.id, []),
		]) {
			const mock = intercept();
			mock.mockResolvedValueOnce(response);
			await expect(call(t.id, t.args)).rejects.toThrow(
				/ accepted .+Check the outcome before retrying/,
			);
			mock.mockRestore();
		}
});
it('does not repeat a metadata key in an error', async () => {
	await expect(
		call('members.update', {
			id: '1',
			metadata: { 'private@example.org': 'x'.repeat(501) },
		}),
	).rejects.toThrow(/input at metadata$/);
});
it('returns null when nobody has the email and refuses a missing list', async () => {
	const mock = intercept();
	mock
		.mockResolvedValueOnce(reply('members.getByEmail', null))
		.mockResolvedValueOnce(reply('members.list', null));
	expect(
		await app.memberful.api.members.getByEmail({ email: 'x@example.org' }),
	).toBeNull();
	await expect(app.memberful.api.members.list({})).rejects.toThrow();
});
it('adds a member quietly, and leaves emails, passwords and free access to members.invite', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(reply('members.create', { member: { id: '1' } }));
	await app.memberful.api.members.create({
		email: 'a@example.org',
		fullName: 'A',
	});
	expect(
		JSON.parse(String(mock.mock.calls.at(-1)![1]?.body)).variables,
	).toEqual({
		email: 'a@example.org',
		fullName: 'A',
		sendWelcomeEmail: false,
		sendPasswordResetEmail: false,
		unrestrictedAccess: false,
	});
	for (const extra of [
		{ sendWelcomeEmail: true },
		{ password: 'x' },
		{ unrestrictedAccess: true },
	])
		expect(
			schemas['members.create'].input.safeParse({
				email: 'a',
				fullName: 'A',
				...extra,
			}).success,
		).toBe(false);
	for (const extra of [
		{ email: 'b' },
		{ password: 'x' },
		{ unrestrictedAccess: true },
	])
		expect(
			schemas['members.update'].input.safeParse({ id: '1', ...extra }).success,
		).toBe(false);
});
it('saves back the metadata it read, whatever the keys are called', async () => {
	const metadata = {
		secret: 's',
		token: 'https://example.com/reset-password/{{token}}?token=abc',
		webhook_url: 'u',
		authorization: 'your verification code is 123456',
	};
	const mock = intercept();
	mock
		.mockResolvedValueOnce(reply('members.get', { id: '1', metadata }))
		.mockResolvedValueOnce(
			reply('members.update', { member: { id: '1', metadata } }),
		);
	const m = await app.memberful.api.members.get({ id: '1' });
	await app.memberful.api.members.update({
		id: '1',
		metadata: m!.metadata as Record<string, string>,
	});
	expect(
		JSON.parse(
			JSON.parse(String(mock.mock.calls.at(-1)![1]?.body)).variables.metadata,
		),
	).toEqual(metadata);
});
it('warns when a change came back with both data and an error', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json({
			data: { subscriptionCreate: { subscription: null } },
			errors: [{ message: 'Card was declined' }],
		}),
	);
	await expect(
		app.memberful.api.subscriptions.create({
			memberId: '1',
			planId: '1',
			chargeMember: true,
		}),
	).rejects.toThrow(
		/refused by Memberful 422 .*Check the outcome before retrying/,
	);
});
it('keeps the API key away from other hosts', async () => {
	for (const account of [
		'http://acme.memberful.com',
		'https://acme.memberful.com.example.org',
		'https://a@acme.memberful.com',
		'members.example.org',
		'https://acme\\.memberful.com',
		'https://www.memberful.com',
	])
		await expect(
			createCorsair({
				plugins: [memberful({ ...opts, account })],
			}).memberful.api.plans.list({}),
		).rejects.toThrow();
});

it('reports a refused key on the connection check as 401, and an empty reply as a failure', async () => {
	const check = wire.find((t) => t.id === 'plans.list')!;
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{ errors: [{ message: 'Invalid authentication token.' }] },
			{ status: 200 },
		),
	);
	await expect(call(check.id, check.args)).rejects.toMatchObject({
		status: 401,
	});
	mock.mockResolvedValueOnce(new Response('', { status: 200 }));
	await expect(call(check.id, check.args)).rejects.toThrow('unreadable');
});

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { zeffyEndpointSchemas as schemas, zeffy } from './index';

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
const plugin = zeffy({ ...opts, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has a distinct signature. Dynamic lookup is limited to the test harness.
const api = app.zeffy.api as unknown as Record<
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
const first = wire.find((t) => t.id === 'campaigns.list')!;
it('does not turn malformed lists into empty accounts', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(first.id, {})).rejects.toThrow();
});
it('keeps the status and retry delay without echoing the error body', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{
				error: {
					type: 'rate_limit_error',
					code: 'slow_down',
					message: 'private',
					param: 'limit',
					status: 429,
				},
			},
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

it('names the refused field and what to do next', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{
				error: {
					type: 'invalid_request_error',
					code: 'organization_not_verified',
					message: 'private@example.org',
					param: 'campaign_id',
					status: 403,
				},
			},
			{ status: 403 },
		),
	);
	const t = wire.find((x) => x.id === 'payments.create')!;
	await expect(call(t.id, t.args)).rejects.toThrow(
		'Zeffy payments.create permission denied 403 (organization_not_verified, field campaign_id). Finish the Stripe verification in Zeffy',
	);
});
it('does not take an unreadable reply for a finished delete', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(new Response('unavailable', { status: 200 }));
	await expect(call('contacts.remove', { id: 'c1' })).rejects.toThrow(
		/accepted contacts\.remove, but its reply couldn't be read\. Check the outcome before retrying/,
	);
});
it('pages with the returned cursor and accepts an empty list', async () => {
	const mock = intercept();
	const next = 'pf8b7c6d-5e4f-3a2b-1c0d-9e8f7a6b5c4d';
	mock
		.mockResolvedValueOnce(
			Response.json({
				object: 'list',
				data: [],
				has_more: true,
				next_cursor: next,
			}),
		)
		.mockResolvedValueOnce(
			Response.json({
				object: 'list',
				data: [],
				has_more: false,
				next_cursor: null,
			}),
		);
	const page = await app.zeffy.api.contacts.list({});
	await app.zeffy.api.contacts.list({
		starting_after: page.next_cursor ?? undefined,
	});
	expect(String(mock.mock.calls.at(-1)![0])).toBe(
		'https://api.zeffy.com/api/v1/contacts?starting_after=' + next,
	);
});
it('saves back the contact it read, with cleared fields', async () => {
	// Each operation takes its own fields, so a fixture is read as names and values.
	const contact = wire.find((x) => x.id === 'contacts.get')!.response as Record<
		string,
		unknown
	>;
	const mock = intercept();
	mock
		.mockResolvedValueOnce(
			Response.json({ ...contact, phone_number: null, address: null }),
		)
		.mockResolvedValueOnce(Response.json(contact));
	const c = await app.zeffy.api.contacts.get({ id: 'c1' });
	const body = {
		email: c.email,
		first_name: c.first_name,
		last_name: c.last_name,
		phone_number: c.phone_number,
		address: c.address,
	};
	await app.zeffy.api.contacts.update({ id: 'c1', body } as Parameters<
		typeof app.zeffy.api.contacts.update
	>[0]);
	expect(JSON.parse(String(mock.mock.calls.at(-1)![1]?.body))).toEqual(body);
});

it('reports a refused key on the connection check as 401, and an empty reply as a failure', async () => {
	const check = wire.find((t) => t.id === 'campaigns.list')!;
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{
				error: {
					type: 'authentication_error',
					code: 'invalid_api_key',
					message:
						'Invalid or missing API key. Provide your API key as a bearer token in the Authorization header.',
					param: null,
					status: 401,
				},
			},
			{ status: 401 },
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
			!['contacts.remove'].includes(t.id),
	))
		await expect(reply(t, '[[]]')).rejects.toThrow(
			/ accepted .+Check the outcome before retrying/,
		);
	// No documented reply: blank or any JSON is a finished change.
	for (const t of writes.filter((t) => ['contacts.remove'].includes(t.id)))
		for (const body of ['', '{}', 'true', '{"id":"1"}'])
			expect(await reply(t, body)).toBeNull();
});

it('does not take an error in a success reply for a finished change', async () => {
	const t = wire.find((x) => x.id === 'contacts.remove')!;
	for (const body of [{ error: 'private' }, { success: false }]) {
		const mock = intercept();
		mock.mockResolvedValueOnce(Response.json(body));
		await expect(call(t.id, t.args)).rejects.toThrow();
	}
});

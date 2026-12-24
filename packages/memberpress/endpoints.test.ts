import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { memberpress, memberpressEndpointSchemas as schemas } from './index';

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
	siteUrl:
		'https://club.example.org/wp-admin/admin.php?page=memberpress-developer-tools#api',
};
const plugin = memberpress({ ...opts, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has a distinct signature. Dynamic lookup is limited to the test harness.
const api = app.memberpress.api as unknown as Record<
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
	expect(result).toEqual(
		Array.isArray(t.response) ? { items: t.response } : t.response,
	);
	expect(endpointMeta[t.id].riskLevel).toBe(t.risk);
	const [url, init] = mock.mock.calls.at(-1)!;
	expect(String(url)).toBe(t.url);
	expect(init).toMatchObject({ method: t.method, redirect: 'manual' });
	const headers = new Headers(init?.headers);
	expect(headers.get('accept')).toBe('application/json');
	expect(headers.get('content-type')).toBe(
		t.args.body === undefined ? null : 'application/json',
	);
	expect(headers.get('memberpress-api-key')).toBe('fixture');
	expect(headers.get('authorization')).toBeNull();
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
const first = wire.find((t) => t.id === 'memberships.list')!;
it('does not turn malformed lists into empty accounts', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(first.id, {})).rejects.toThrow();
});
it('keeps the status and retry delay without echoing the error body', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{ code: 'slow_down', message: 'private', data: { status: 429 } },
			{ status: 429, headers: { 'Retry-After': '90' } },
		),
	);
	const e: unknown = await call(first.id, {}).catch((err: unknown) => err);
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
		get_site_url: async () => null,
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

it('finds the site from any page a person pastes, and only trusts https', async () => {
	const plain = wire.find((t) => t.id === 'memberships.list')!;
	for (const [site, root] of [
		['https://club.example.org/', 'https://club.example.org'],
		['club.example.org', 'https://club.example.org'],
		[
			'https://club.example.org/shop/wp-admin/admin.php?page=x#y',
			'https://club.example.org/shop',
		],
		['https://club.example.org/wp-json/', 'https://club.example.org'],
		[
			'https://club.example.org/wp-login.php?redirect_to=x',
			'https://club.example.org',
		],
		['http://localhost:8080/site', 'http://localhost:8080/site'],
	] as const) {
		const mock = intercept();
		mock.mockResolvedValueOnce(Response.json([]));
		const c = createCorsair({
			plugins: [memberpress({ ...opts, siteUrl: site })],
		});
		await (
			c.memberpress.api.memberships.list as (a: object) => Promise<unknown>
		)({});
		expect(String(mock.mock.calls.at(-1)![0]).split('?')[0]).toBe(
			root + plain.url.split('?')[0]!.replace('https://club.example.org', ''),
		);
		mock.mockRestore();
	}
	for (const site of [
		'http://club.example.org',
		'https://a:b@club.example.org',
		'https://club.example.org\\@evil.org',
		'ftp://club.example.org',
		'https://',
	])
		await expect(
			createCorsair({
				plugins: [memberpress({ ...opts, siteUrl: site })],
			}).memberpress.api.memberships.list({}),
		).rejects.toThrow();
});
it('does not follow a redirect with the key', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		new Response(null, {
			status: 301,
			headers: { Location: 'https://www.club.example.org/' },
		}),
	);
	await expect(call(first.id, {})).rejects.toThrow('with or without www');
	expect(mock.mock.calls.at(-1)![1]?.redirect).toBe('manual');
});

it('returns the totals WordPress puts in the headers', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json([], {
			headers: { 'X-WP-Total': '31', 'X-WP-TotalPages': '4' },
		}),
	);
	expect(await app.memberpress.api.members.list({ page: 4 })).toEqual({
		items: [],
		total: 31,
		total_pages: 4,
	});
});
it('takes password hashes out of every member record and keeps custom fields', async () => {
	const member = {
		id: 1,
		email: 'a@example.org',
		password: '$P$Bhash',
		profile: { password: 'their own field', mepr_token: 't' },
	};
	const mock = intercept();
	mock
		.mockResolvedValueOnce(Response.json(member))
		.mockResolvedValueOnce(
			Response.json([
				{
					id: '7',
					member,
					parent: { id: 2, password: '$P$x' },
					membership: { id: 4, author: { id: 3, password: '$P$y' } },
				},
			]),
		)
		.mockResolvedValueOnce(
			Response.json([
				{ id: '5', event: 'login', evt_id_type: 'users', data: member },
			]),
		);
	expect(await app.memberpress.api.members.get({ id: 1 })).toEqual({
		id: 1,
		email: 'a@example.org',
		profile: { password: 'their own field', mepr_token: 't' },
	});
	expect(
		JSON.stringify(await app.memberpress.api.transactions.list({})),
	).not.toContain('$P$');
	expect(
		JSON.stringify(await app.memberpress.api.events.list({})),
	).not.toContain('$P$');
});
it('reads the errors MemberPress sends as 500 for what they are', async () => {
	for (const [code, status, text] of [
		['mp_no_records_found', 404, 'Nothing has this ID'],
		['mp_db_create_error', 422, 'refused the values'],
	] as const) {
		const mock = intercept();
		mock.mockResolvedValueOnce(
			Response.json(
				{
					code,
					message: 'private\n\n#0 /var/www/html/wp-content/x.php(12)',
					data: null,
				},
				{ status: 500 },
			),
		);
		const e: unknown = await call('subscriptions.cancel', { id: 9 }).catch(
			(err: unknown) => err,
		);
		if (!(e instanceof ApiError)) throw new Error('Expected an ApiError');
		expect(e.status).toBe(status);
		expect(e.message).toContain(text);
		expect(e.message).not.toMatch(/private|var\/www|before retrying/);
		mock.mockRestore();
	}
});
it('keeps emails, access and sign-in changes out of the plain writes', async () => {
	const refused: [Id, object][] = [
		[
			'members.create',
			{ body: { email: 'a', username: 'a', transaction: { membership: 1 } } },
		],
		[
			'members.create',
			{ body: { email: 'a', username: 'a', send_password_email: true } },
		],
		['members.update', { id: 1, body: { email: 'a' } }],
		['members.update', { id: 1, body: {}, custom: { role: 'administrator' } }],
		['memberships.updateText', { id: 1, body: { price: 0 } }],
		['groups.updateText', { id: 1, body: { is_upgrade_path: true } }],
	];
	for (const [id, args] of refused)
		expect(schemas[id].input.safeParse(args).success).toBe(false);
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({ id: 1 }));
	await app.memberpress.api.members.update({
		id: 1,
		body: { first_name: 'Sam' },
		custom: { mepr_company: 'Acme' },
	});
	expect(JSON.parse(String(mock.mock.calls.at(-1)![1]?.body))).toEqual({
		first_name: 'Sam',
		mepr_company: 'Acme',
	});
});
it('only sorts by known columns, because the add-on puts them straight into SQL', () => {
	for (const order of ['ID; DROP TABLE x', '(SELECT 1)', 'user_pass'])
		expect(schemas['members.list'].input.safeParse({ order }).success).toBe(
			false,
		);
	expect(
		schemas['members.list'].input.safeParse({ order_dir: 'ASC, 1' }).success,
	).toBe(false);
});

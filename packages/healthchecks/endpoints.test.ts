// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { executePermission } from 'corsair';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { operations } from './endpoints';
import {
	healthchecks,
	healthchecksCheckRef,
	healthchecksEndpointSchemas,
} from './index';

const key = 'test credential';
const plugin = healthchecks({ key });
const {
	healthchecks: { api },
} = createCorsair({ plugins: [plugin] });
const uuid = '803f680d-e89b-492b-82ef-2be7b774a92d';
const targetAccountId = 'default';
const checkRef = healthchecksCheckRef(uuid);
const target = { targetAccountId, checkRef };
const rid = '123e4567-e89b-12d3-a456-426614174000';
const readId = '1'.repeat(40);
const base = 'https://healthchecks.io/api/v3/';
const check = {
	uuid,
	name: 'Database Backup',
	slug: 'database-backup',
	tags: 'production db',
	desc: 'Runs pg_dump',
	grace: 1200,
	n_pings: 7,
	status: 'down',
	started: false,
	last_ping: '2020-03-23T10:19:32+00:00',
	next_ping: null,
	manual_resume: false,
	methods: '',
	start_kw: '',
	success_kw: '',
	failure_kw: '',
	filter_subject: false,
	filter_body: false,
	filter_http_body: false,
	filter_default_fail: false,
	channels: '',
	schedule: '15 5 * * *',
	tz: 'UTC',
};
const { uuid: _privateId, ...summary } = check;
const readonlyCheck = {
	...check,
	uuid: undefined,
	channels: undefined,
	unique_key: readId,
};
const flips = [{ timestamp: '2020-03-23T10:18:23+00:00', up: 1 }];
const settings = {
	name: 'Backups',
	slug: 'backup',
	schedule: '0 6 * * *',
	tz: 'UTC',
	unique: ['slug'] as ['slug'],
};
const badge = 'https://healthchecks.io/badge/test.svg';
const wire = () =>
	jest.spyOn(globalThis, 'fetch').mockImplementation(async () => {
		throw new Error('Unexpected request');
	});
afterEach(() => jest.restoreAllMocks());
type Case = {
	id: keyof typeof operations;
	call: () => Promise<unknown>;
	path: string;
	method?: 'POST' | 'DELETE';
	body?: object;
	response: unknown;
	expected?: unknown;
};
const cases: Case[] = [
	{
		id: 'checks.list',
		call: () =>
			api.checks.list({ tag: ['one', 'two & three'], slug: 'backup' }),
		path: 'checks/?slug=backup&tag=one&tag=two+%26+three',
		response: { checks: [readonlyCheck] },
	},
	{
		id: 'checks.get',
		call: () => api.checks.get({ id: readId }),
		path: 'checks/' + readId,
		response: readonlyCheck,
	},
	{
		id: 'checks.create',
		call: () => api.checks.create({ targetAccountId, ...settings }),
		method: 'POST',
		body: settings,
		path: 'checks/',
		response: check,
	},
	{
		id: 'checks.update',
		call: () =>
			api.checks.update({ ...target, manual_resume: false, channels: '' }),
		method: 'POST',
		path: 'checks/' + uuid,
		body: { manual_resume: false, channels: '' },
		response: {
			...check,
			status: 'down',
			ping_url: 'https://hc-ping.com/' + uuid,
		},
		expected: { ...summary, status: 'down' },
	},
	{
		id: 'checks.pause',
		call: () => api.checks.pause(target),
		method: 'POST',
		path: 'checks/' + uuid + '/pause',
		response: {
			...check,
			status: 'paused',
			ping_url: 'https://hc-ping.com/' + uuid,
		},
		expected: { ...summary, status: 'paused' },
	},
	{
		id: 'checks.resume',
		call: () => api.checks.resume(target),
		method: 'POST',
		path: 'checks/' + uuid + '/resume',
		response: {
			...check,
			status: 'new',
			ping_url: 'https://hc-ping.com/' + uuid,
		},
		expected: { ...summary, status: 'new' },
	},
	{
		id: 'checks.delete',
		call: () => api.checks.delete(target),
		method: 'DELETE',
		path: 'checks/' + uuid,
		response: check,
	},
	{
		id: 'pings.list',
		call: () => api.pings.list({ uuid }),
		path: 'checks/' + uuid + '/pings/',
		response: {
			pings: [
				{
					type: 'start',
					date: '2020-06-09T14:50:56.635601+00:00',
					n: 1,
					scheme: 'http',
					method: 'POST',
					rid: null,
					body_url: null,
				},
			],
		},
	},
	{
		id: 'pings.getBody',
		call: () => api.pings.getBody({ uuid, n: 7 }),
		path: 'checks/' + uuid + '/pings/7/body',
		response: '{"json":"as text"}\n',
	},
	{
		id: 'flips.list',
		call: () => api.flips.list({ id: readId, start: 0, end: 300 }),
		path: 'checks/' + readId + '/flips/?start=0&end=300',
		response: { flips },
	},
	{
		id: 'badges.list',
		call: () => api.badges.list({}),
		path: 'badges/',
		response: {
			badges: {
				'*': {
					svg: badge,
					svg3: badge,
					json: badge,
					json3: badge,
					shields: badge,
					shields3: badge,
				},
			},
		},
	},
	{
		id: 'integrations.list',
		call: () => api.integrations.list({}),
		path: 'channels/',
		response: { channels: [{ id: uuid, name: 'Test', kind: 'email' }] },
	},
	{
		id: 'service.status',
		call: () => api.service.status({}),
		path: 'status/',
		response: 'OK',
	},
];
it.each(cases)(
	'$id validates the route, request and response',
	async ({
		call,
		method = 'GET',
		body,
		path,
		response,
		expected = response,
		id,
	}) => {
		const mock = wire();
		const resolvesCheck = method !== 'GET' && id !== 'checks.create';
		if (resolvesCheck)
			mock.mockResolvedValueOnce(Response.json({ checks: [check] }));
		mock.mockResolvedValueOnce(
			typeof response === 'string'
				? new Response(response)
				: Response.json(response),
		);
		await expect(call()).resolves.toEqual(expected);
		expect(mock).toHaveBeenCalledTimes(resolvesCheck ? 2 : 1);
		const [url, init] = mock.mock.calls.at(-1)!;
		expect(String(url)).toBe(base + path);
		expect(init).toMatchObject({
			method,
			redirect: 'manual',
			credentials: 'omit',
		});
		expect(init?.body).toEqual(body ? JSON.stringify(body) : undefined);
		const headers = new Headers(init?.headers);
		expect(headers.get('X-Api-Key')).toBe(id === 'service.status' ? null : key);
		expect(headers.has('Content-Type')).toBe(!!body);
		expect(operations[id].riskLevel).toBe(
			method === 'GET'
				? 'read'
				: method === 'DELETE' || id === 'checks.create'
					? 'destructive'
					: 'write',
		);
	},
);
const signals = [
	['start', '/start'],
	['failure', '/fail'],
	['success', ''],
	['exit', '/255'],
	['log', '/log'],
] as const;
it.each(signals)(
	'confirms ownership before reporting %s, keeping the project key off the ping host',
	async (name, suffix) => {
		const mock = wire()
			.mockResolvedValueOnce(Response.json({ checks: [check] }))
			.mockResolvedValueOnce(new Response('OK'));
		const args = { ...target, rid, body: 'status' };
		await expect(
			name === 'exit'
				? api.pings.exit({ ...args, exitStatus: 255 })
				: api.pings[name](args),
		).resolves.toEqual({ status: 'OK' });
		expect(mock).toHaveBeenCalledTimes(2);
		expect(String(mock.mock.calls[0]![0])).toBe(base + 'checks/');
		expect(new Headers(mock.mock.calls[0]![1]?.headers).get('X-Api-Key')).toBe(
			key,
		);
		expect(String(mock.mock.calls[1]![0])).toBe(
			'https://hc-ping.com/' + uuid + suffix + '?rid=' + rid,
		);
		expect(mock.mock.calls[1]![1]).toMatchObject({
			method: 'POST',
			body: 'status',
			headers: { 'Content-Type': 'text/plain; charset=utf-8' },
			redirect: 'manual',
		});
		expect(JSON.stringify(mock.mock.calls[1])).not.toContain(key);
		expect(operations[`pings.${name}`].riskLevel).toBe('destructive');
	},
);
it('covers every advertised operation', () => {
	expect(
		[...cases.map((c) => c.id), ...signals.map(([s]) => 'pings.' + s)].sort(),
	).toEqual(Object.keys(healthchecksEndpointSchemas).sort());
});
it('accepts the documented unwrapped status history too', async () => {
	wire().mockResolvedValueOnce(Response.json(flips));
	await expect(api.flips.list({ id: uuid })).resolves.toEqual({ flips });
});
it.each(['OK (not found)', 'OK (rate limited)', ''])(
	'rejects an ignored ping even with HTTP 200',
	async (text) => {
		const mock = wire()
			.mockResolvedValueOnce(Response.json({ checks: [check] }))
			.mockResolvedValueOnce(new Response(text));
		await expect(api.pings.failure(target)).rejects.toThrow('did not confirm');
		expect(mock).toHaveBeenCalledTimes(2);
	},
);
it.each([readonlyCheck, { ...check, uuid: rid }])(
	'refuses to report a ping outside the writable project',
	async (result) => {
		const mock = wire().mockResolvedValueOnce(
			Response.json({ checks: [result] }),
		);
		await expect(api.pings.log(target)).rejects.toThrow('read-write key');
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it.each([401, 403, 409, 429, 500, 307])(
	'does not replay a write after %i or expose provider errors',
	async (status) => {
		const mock = wire().mockResolvedValueOnce(
			new Response(key, { status, headers: { 'Retry-After': '2' } }),
		);
		const failure: unknown = await api.checks
			.create({ targetAccountId, name: 'private name' })
			.catch((e: unknown) => e);
		expect(failure).toBeInstanceOf(ApiError);
		expect(failure).toMatchObject({ status, retryAfter: 2000 });
		expect(JSON.stringify(failure)).not.toMatch(/private name|test credential/);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('rejects malformed responses without echoing delivery content', async () => {
	wire()
		.mockResolvedValueOnce(Response.json({ error: key }))
		.mockResolvedValueOnce(new Response('not json'));
	await expect(api.checks.list({})).rejects.toThrow(
		'Unexpected Healthchecks response',
	);
	await expect(api.checks.create({ targetAccountId })).rejects.toThrow(
		'Expected JSON',
	);
});
it('validates IDs, intervals, slugs and exit status before sending', async () => {
	const mock = wire();
	await expect(
		api.checks.delete({ targetAccountId, checkRef: '../' }),
	).rejects.toThrow();
	await expect(
		api.checks.create({ targetAccountId, timeout: 59 }),
	).rejects.toThrow();
	await expect(
		api.checks.create({ targetAccountId, slug: 'not/a/slug' }),
	).rejects.toThrow();
	await expect(
		api.pings.exit({ ...target, exitStatus: 256 }),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
const build = plugin.keyBuilder!;
function resolveKey(
	tenantId: string,
	hasExplicitAccount?: boolean,
	saved?: string,
) {
	// The builder only reads these getters. Other key-manager methods require
	// a configured database and would make this isolation test depend on storage.
	return build(
		{
			authType: 'api_key',
			meteredOperationId: 'checks.list',
			options: plugin.options,
			tenantId,
			hasExplicitAccount,
			keys: { get_api_key: async () => saved },
		} as Parameters<typeof build>[0],
		'endpoint',
	);
}
it('isolates credentials across tenants, selected accounts and older SDKs', async () => {
	await expect(resolveKey('default', false)).resolves.toBe(key);
	await expect(resolveKey('default', false, 'stored')).resolves.toBe('stored');
	await expect(resolveKey('other', false)).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	await expect(resolveKey('default', true)).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	await expect(resolveKey('default')).rejects.toBeInstanceOf(AuthMissingError);
});

it('withholds ping credentials from reads even when the project key permits changes', async () => {
	const upstream = { ...check, ping_url: 'https://hc-ping.com/' + uuid };
	wire()
		.mockResolvedValueOnce(Response.json({ checks: [upstream] }))
		.mockResolvedValueOnce(Response.json(upstream));
	const listing = await api.checks.list({});
	const detail = await api.checks.get({ id: uuid });
	expect(detail.slug).toBe(check.slug);
	expect(listing.checks[0]).toEqual(detail);
	expect(JSON.stringify([listing, detail])).not.toContain(uuid);
});

it.each(['unchanged', 'replacement'])(
	'keeps the ping UUID out of approvals and checks the %s account',
	async (change) => {
		const { db, cleanup } = createTestDatabase();
		try {
			await db.schema
				.createTable('corsair_permissions')
				.ifNotExists()
				.addColumn('id', 'text', (c) => c.primaryKey())
				.addColumn('created_at', 'integer', (c) => c.notNull())
				.addColumn('updated_at', 'integer', (c) => c.notNull())
				.addColumn('token', 'text', (c) => c.notNull())
				.addColumn('plugin', 'text', (c) => c.notNull())
				.addColumn('endpoint', 'text', (c) => c.notNull())
				.addColumn('args', 'text', (c) => c.notNull())
				.addColumn('tenant_id', 'text', (c) => c.notNull())
				.addColumn('status', 'text', (c) => c.notNull())
				.addColumn('expires_at', 'text', (c) => c.notNull())
				.addColumn('error', 'text')
				.execute();
			const tenantId = 'team';
			const accountId = 'healthchecks-account';
			await createIntegrationAndAccount(db, 'healthchecks', tenantId);
			const app = createCorsair({
				plugins: [healthchecks({ permissions: { mode: 'cautious' } })],
				database: db,
				kek: randomBytes(32).toString('base64'),
				multiTenancy: true,
				multiAccount: true,
			});
			const selected = app.withTenant(tenantId, {
				accounts: { healthchecks: accountId },
			}).healthchecks;
			await selected.keys.issue_new_dek();
			await selected.keys.set_api_key(key);
			jest.spyOn(console, 'log').mockImplementation(() => {});
			const mock = wire();
			const args = { checkRef, targetAccountId: accountId, rid };
			await expect(selected.api.pings.success(args)).rejects.toMatchObject({
				reason: 'pending',
			});
			const row = await db
				.selectFrom('corsair_permissions')
				.select(['args', 'id', 'token'])
				.executeTakeFirstOrThrow();
			expect(row.args.includes(uuid)).toBe(false);
			expect(JSON.parse(row.args)).toEqual(args);
			expect(mock).not.toHaveBeenCalled();
			if (change === 'replacement')
				await db
					.updateTable('corsair_accounts')
					.set({ id: 'new-account' })
					.where('id', '=', accountId)
					.execute();
			await db
				.updateTable('corsair_permissions')
				.set({ status: 'approved' })
				.where('id', '=', row.id)
				.execute();
			mock
				.mockResolvedValueOnce(Response.json({ checks: [check] }))
				.mockResolvedValueOnce(new Response('OK'));
			const replay = await executePermission(app, row.token);
			if (change === 'replacement') {
				expect(replay.error).toMatch(/account/);
				expect(mock).not.toHaveBeenCalled();
			} else {
				expect(replay.result).toEqual({ status: 'OK' });
				expect(mock).toHaveBeenCalledTimes(2);
				expect(String(mock.mock.calls[1]?.[0])).toBe(
					'https://hc-ping.com/' + uuid + '?rid=' + rid,
				);
			}
		} finally {
			cleanup();
		}
	},
);
it('does not present a public status response to Hub as proof of a revoked key', async () => {
	const mock = wire().mockImplementation(async (url) =>
		String(url).endsWith('/status/')
			? new Response('OK')
			: new Response(null, { status: 401 }),
	);
	const app = createCorsair({
		plugins: [plugin],
		hub: {
			projectApiKey: 'ck_prod_' + randomBytes(24).toString('hex'),
			signingSecret: randomBytes(32).toString('hex'),
		},
	});
	await expect(app.healthchecks.api.service.status({})).rejects.toMatchObject({
		status: 401,
	});
	expect(String(mock.mock.calls[0]?.[0])).toBe(base + 'checks/');
});

it('does not dispatch a change without a single matching check on the selected project', async () => {
	const mock = wire()
		.mockResolvedValueOnce(Response.json({ checks: [] }))
		.mockResolvedValueOnce(Response.json({ checks: [check, check] }))
		.mockResolvedValueOnce(Response.json({ checks: [readonlyCheck] }));
	for (let i = 0; i < 3; i++)
		await expect(api.checks.delete(target)).rejects.toThrow('read-write key');
	expect(mock.mock.calls.map(([, init]) => init?.method)).toEqual([
		'GET',
		'GET',
		'GET',
	]);
	expect(healthchecksCheckRef(uuid.toUpperCase())).toBe(checkRef);
	expect(
		healthchecksEndpointSchemas['checks.update'].input.safeParse(target)
			.success,
	).toBe(false);
});

it('refuses target changes before a create or an existing check lookup', async () => {
	const mock = wire();
	await expect(
		api.checks.create({ ...settings, targetAccountId: 'other' }),
	).rejects.toThrow(/account/);
	await expect(
		api.checks.update({
			...target,
			targetAccountId: 'other',
			name: 'Some check',
		}),
	).rejects.toThrow(/account/);
	expect(mock).not.toHaveBeenCalled();
});

it('verifies the project for Hub and keeps its key off the public status request', async () => {
	const mock = wire()
		.mockResolvedValueOnce(Response.json({ checks: [] }))
		.mockResolvedValueOnce(new Response('OK'));
	const app = createCorsair({
		plugins: [plugin],
		hub: {
			projectApiKey: 'ck_prod_' + randomBytes(24).toString('hex'),
			signingSecret: randomBytes(32).toString('hex'),
		},
	});
	await expect(app.healthchecks.api.service.status({})).resolves.toBe('OK');
	expect(
		mock.mock.calls
			.slice(0, 2)
			.map(([url, init]) => [
				String(url),
				new Headers(init?.headers).get('X-Api-Key'),
			]),
	).toEqual([
		[base + 'checks/', key],
		[base + 'status/', null],
	]);
});

it('uses the current project on a reused client after reconnect', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'healthchecks', 'default');
		const { healthchecks: account } = createCorsair({
			plugins: [healthchecks()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		const first = 'healthchecks-account';
		const next = 'new-project';
		const create = (targetAccountId: string) =>
			account.api.checks.create({ targetAccountId, ...settings });
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		const mock = wire().mockImplementation(async () => Response.json(check));
		await expect(create(first)).resolves.toMatchObject({ uuid });
		await db
			.updateTable('corsair_accounts')
			.set({ id: next, dek: null, config: {} })
			.where('id', '=', first)
			.execute();
		const replacement = randomBytes(24).toString('hex');
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(replacement);
		await expect(create(first)).rejects.toThrow(/account/);
		expect(mock).toHaveBeenCalledTimes(1);
		await expect(create(next)).resolves.toMatchObject({ uuid });
		expect(mock).toHaveBeenCalledTimes(2);
		expect(
			new Headers(mock.mock.calls[1]?.[1]?.headers).get('X-Api-Key') ===
				replacement,
		).toBe(true);
	} finally {
		cleanup();
	}
});

it.each(['uninitialized', 'empty'])(
	'rejects local fallback for writes with an %s stored account',
	async (state) => {
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'healthchecks', 'default');
			const { healthchecks: account } = createCorsair({
				plugins: [healthchecks({ key })],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			if (state === 'empty') await account.keys.issue_new_dek();
			const mock = wire().mockResolvedValueOnce(Response.json(check));
			await expect(
				account.api.checks.create({
					targetAccountId: 'healthchecks-account',
					...settings,
				}),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(mock).not.toHaveBeenCalled();
		} finally {
			cleanup();
		}
	},
);

it('stops before a project lookup if a hook changes the stored key', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'healthchecks', 'default');
		const { healthchecks: account } = createCorsair({
			plugins: [
				healthchecks({
					hooks: {
						checks: {
							pause: {
								before: async (ctx, args) => {
									await ctx.keys.set_api_key(randomBytes(24).toString('hex'));
									return { ctx, args };
								},
							},
						},
					},
				}),
			],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		const mock = wire()
			.mockResolvedValueOnce(Response.json({ checks: [check] }))
			.mockResolvedValueOnce(Response.json(check));
		await expect(
			account.api.checks.pause({
				targetAccountId: 'healthchecks-account',
				checkRef,
			}),
		).rejects.toThrow(/account/);
		expect(mock).not.toHaveBeenCalled();
	} finally {
		cleanup();
	}
});

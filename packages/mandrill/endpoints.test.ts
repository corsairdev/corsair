import { randomBytes } from 'node:crypto';
import { executePermission } from 'corsair';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { endpointMeta, endpointSchemas } from './endpoints';
import type { routes } from './endpoints/routes';
import { mandrill } from './index';

type Fixture = {
	op: keyof typeof routes;
	path: string;
	args: { targetAccountId?: string; body?: object };
	method: string;
	status: number;
	risk: string;
	query: Record<string, string | number | string[]>;
	// One table covers unrelated responses. Each endpoint parses its own fixture.
	reply: unknown;
};
const cases: Fixture[] = require('./wire.json');
const targetAccountId = 'default';
const key = randomBytes(24).toString('hex');
const plugin = mandrill({ key, permissions: { mode: 'open' } });
const api = createCorsair({ plugins: [plugin] }).mandrill.api;
const wire = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterEach(() => wire.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => wire.mockRestore());
// The operation name comes from JSON, so its result cannot be typed
// until the matching endpoint validates the provider response.
async function invoke(id: string, args: object): Promise<unknown> {
	const [group, action] = id.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing group');
	// A dynamic group lookup may return a non-object.
	const tree: unknown = Reflect.get(api, group);
	if (!tree || typeof tree !== 'object')
		throw new Error('Expected operation group');
	// A fixture-supplied name is not guaranteed to select a callable member.
	const method: unknown = Reflect.get(tree, action);
	if (typeof method !== 'function') throw new Error('Missing operation');
	return method(args);
}
it('checks every endpoint and uses a read for connection verification', () => {
	expect(Object.keys(endpointSchemas).sort()).toEqual(
		cases.map((t) => t.op).sort(),
	);
	expect(endpointMeta['users.ping'].riskLevel).toBe('read');
	expect(endpointSchemas['users.ping'].input.safeParse({}).success).toBe(true);
});
it.each(cases)(
	'$op sends $method to $path and validates the result',
	async (test) => {
		const { op, method, path, args, status, reply, risk } = test;
		expect(endpointMeta[op].riskLevel).toBe(risk);
		expect(
			endpointSchemas[op].input.safeParse({ ...args, apiKey: key }).success,
		).toBe(false);
		expect(endpointSchemas[op].output.safeParse(null).success).toBe(false);
		wire.mockResolvedValueOnce(
			status === 204
				? new Response(null, { status })
				: Response.json(reply, { status }),
		);
		const result = await invoke(op, args);
		expect(result).toEqual(reply);
		expect(wire).toHaveBeenCalledTimes(1);
		const [location, init] = wire.mock.calls[0]!;
		const url = new URL(String(location));
		expect(url.origin + url.pathname).toBe(
			'https://mandrillapp.com/api/1.4' + path,
		);
		expect(url.toString()).not.toContain(key);
		expect(url.searchParams.has('targetAccountId')).toBe(false);
		if (risk !== 'read')
			expect(
				endpointSchemas[op].input.safeParse({ body: args.body }).success,
			).toBe(false);
		for (const [field, value] of Object.entries(test.query))
			expect(url.searchParams.getAll(field)).toEqual(
				Array.isArray(value) ? value.map(String) : [String(value)],
			);
		expect(init).toMatchObject({
			method,
			redirect: 'manual',
			credentials: 'omit',
		});
		const headers = new Headers(init?.headers);
		expect(headers.has('Authorization')).toBe(false);
		expect(JSON.parse(String(init?.body)).key).toBe(key);
		const { key: ignored, ...data } = JSON.parse(String(init?.body));
		expect(ignored).toBe(key);
		expect(data).toEqual(args.body ?? {});
	},
);
it('keeps provider failures and credentials out of errors and never retries an uncertain write', async () => {
	const item = cases.find((x) => x.risk !== 'read')!;
	wire.mockResolvedValueOnce(new Response(key, { status: 503 }));
	try {
		await invoke(item.op, item.args);
		throw new Error('Expected a provider error');
	} catch (err) {
		expect(err).toBeInstanceOf(ApiError);
		expect(err).toMatchObject({ status: 503 });
		expect(JSON.stringify(err) + String(err)).not.toContain(key);
	}
	expect(wire).toHaveBeenCalledTimes(1);
});
it('fails closed on malformed success and surfaces long rate limits', async () => {
	wire
		.mockResolvedValueOnce(Response.json(null))
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'Retry-After': '80' } }),
		);
	await expect(api.users.ping({})).rejects.toThrow();
	await expect(api.users.ping({})).rejects.toMatchObject({
		status: 429,
		retryAfter: 80000,
	});
	expect(wire).toHaveBeenCalledTimes(2);
});
it('retries a short read throttle once', async () => {
	const t = cases.find((x) => x.op === 'users.ping')!;
	wire
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'retry-after': '0' } }),
		)
		.mockResolvedValueOnce(Response.json(t.reply));
	await expect(api.users.ping({})).resolves.toEqual(t.reply);
	expect(wire).toHaveBeenCalledTimes(2);
});
it('does not fall back to factory credentials for explicit accounts or tenants', async () => {
	const build = plugin.keyBuilder!;
	// This fixture supplies just the tenant selection used by the key builder.
	const resolve = (context: object) =>
		build(context as Parameters<typeof build>[0], 'endpoint');
	for (const scope of [
		{ tenantId: 'default', hasExplicitAccount: true },
		{ tenantId: 'other', hasExplicitAccount: false },
	])
		await expect(resolve(scope)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});

it('rejects service errors returned with HTTP 200 and protects the injected API key', async () => {
	wire.mockResolvedValueOnce(
		Response.json({ status: 'error', name: 'Invalid_Key', message: key }),
	);
	await expect(api.users.ping({})).rejects.toThrow('Invalid');
	expect(
		endpointSchemas['messages.send'].input.safeParse({
			targetAccountId,
			body: { key, message: {} },
		}).success,
	).toBe(false);
	expect(endpointMeta['messages.send'].riskLevel).toBe('destructive');
});

it('accepts a delivered message with no rejection or queue reason', async () => {
	const reply = [
		{
			email: 'recipient@example.org',
			status: 'sent',
			reject_reason: null,
			queued_reason: null,
			_id: 'delivery-1',
		},
	];
	wire.mockResolvedValueOnce(Response.json(reply));
	await expect(
		api.messages.send({
			targetAccountId,
			body: {
				message: {
					from_email: 'sender@example.org',
					to: [{ email: 'recipient@example.org' }],
					subject: 'Receipt',
					text: 'Order received',
				},
			},
		}),
	).resolves.toEqual(reply);
	expect(wire).toHaveBeenCalledTimes(1);
});

it('accepts generic message metadata and preserves recipient values', () => {
	const message = {
		from_email: 'sender@example.org',
		to: [{ email: 'recipient@example.org' }],
		metadata: { order_id: 'order-1', quantity: 2 },
		recipient_metadata: [
			{ rcpt: 'recipient@example.org', values: { region: 'west' } },
		],
	};
	expect(
		endpointSchemas['messages.send'].input.parse({
			targetAccountId,
			body: { message },
		}),
	).toEqual({ targetAccountId, body: { message } });
	expect(
		endpointSchemas['messages.sendSms'].input.safeParse({
			targetAccountId,
			body: { message: {} },
		}).success,
	).toBe(false);
});
it('allows email prefixes for listing only and parses custom DNS and webhook results', () => {
	const args = { body: { email: 'name' } };
	expect(endpointSchemas['allowlists.list'].input.safeParse(args).success).toBe(
		true,
	);
	expect(
		endpointSchemas['allowlists.add'].input.safeParse({
			targetAccountId,
			...args,
		}).success,
	).toBe(false);
	expect(
		endpointSchemas['ips.checkCustomDns'].output.parse({
			valid: false,
			error: null,
		}),
	).toEqual({ valid: false, error: null });
	expect(
		endpointSchemas['ips.checkCustomDns'].output.safeParse({ error: null })
			.success,
	).toBe(false);
	const hook = {
		id: 3,
		events: ['blacklist', 'whitelist'],
		last_error: null,
		last_sent_at: null,
	};
	expect(endpointSchemas['webhooks.update'].output.parse(hook)).toEqual(hook);
});

it.each([
	'messages.send',
	'messages.sendTemplate',
	'messages.sendMcTemplate',
] as const)(
	'%s accepts scalar metadata only, including on individual recipients',
	async (op) => {
		const to = 'recipient@example.org';
		const fields = {
			order_id: 'A3',
			amount: 18.5,
			is_trial: false,
			coupon: null,
		};
		const extra =
			op === 'messages.sendTemplate'
				? { template_name: 'receipt', template_content: [] }
				: op === 'messages.sendMcTemplate'
					? { mc_template_id: 7 }
					: {};
		const sendArgs = (metadata: object, values: object) => ({
			targetAccountId,
			body: {
				...extra,
				message: {
					from_email: 'sender@example.org',
					to: [{ email: to }],
					subject: 'Order',
					text: 'Receipt',
					metadata,
					recipient_metadata: [{ rcpt: to, values }],
				},
			},
		});
		const valid = sendArgs(fields, fields);
		expect(endpointSchemas[op].input.parse(valid)).toEqual(valid);
		for (const nested of [{ order: { id: 'A3' } }, { order: ['A3'] }]) {
			await expect(invoke(op, sendArgs(nested, fields))).rejects.toThrow(
				'Invalid',
			);
			await expect(invoke(op, sendArgs(fields, nested))).rejects.toThrow(
				'Invalid',
			);
		}
		expect(wire).not.toHaveBeenCalled();
	},
);

it('accepts delivered and deferral events without returning a webhook signing key', async () => {
	const item: Parameters<typeof api.webhooks.update>[0]['body'] = {
		id: 7,
		url: 'https://example.org/notice',
		events: ['send', 'delivered', 'deferral', 'blacklist', 'whitelist'],
		description: null,
	};
	const reply = { ...item, auth_key: randomBytes(16).toString('hex') };
	wire
		.mockResolvedValueOnce(Response.json([reply]))
		.mockResolvedValueOnce(Response.json(reply))
		.mockResolvedValueOnce(Response.json(reply))
		.mockResolvedValueOnce(Response.json(reply));
	await expect(api.webhooks.list({})).resolves.toEqual([item]);
	await expect(api.webhooks.info({ body: { id: item.id } })).resolves.toEqual(
		item,
	);
	await expect(
		api.webhooks.update({ targetAccountId, body: item }),
	).resolves.toEqual(item);
	await expect(
		api.webhooks.delete({ targetAccountId, body: { id: item.id } }),
	).resolves.toEqual(item);
	expect(JSON.parse(String(wire.mock.calls[2]?.[1]?.body)).events).toEqual(
		item.events,
	);
});

it.each(['original', 'replacement', 'other connected'])(
	'checks the %s Mandrill account before dispatching an approved send',
	async (change) => {
		const { db, cleanup } = createTestDatabase();
		const log = jest.spyOn(console, 'log').mockImplementation(() => {});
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
			const tenantId = 'tenant';
			const accountId = 'mandrill-account';
			await createIntegrationAndAccount(db, 'mandrill', tenantId);
			const app = createCorsair({
				plugins: [mandrill({ permissions: { mode: 'cautious' } })],
				database: db,
				multiTenancy: true,
				multiAccount: true,
				kek: randomBytes(32).toString('base64'),
			});
			const selected = app.withTenant(tenantId, {
				accounts: { mandrill: accountId },
			}).mandrill;
			await selected.keys.issue_new_dek();
			await selected.keys.set_api_key(key);

			const args = {
				targetAccountId: accountId,
				body: {
					message: {
						from_email: 'sender@example.org',
						to: [{ email: 'recipient@example.org' }],
						subject: 'Receipt',
						text: 'Fixture',
					},
				},
			};
			await expect(selected.api.messages.send(args)).rejects.toMatchObject({
				reason: 'pending',
			});
			const pending = await db
				.selectFrom('corsair_permissions')
				.select(['args', 'id', 'token'])
				.executeTakeFirstOrThrow();
			expect(JSON.parse(pending.args)).toEqual(args);
			expect(wire).not.toHaveBeenCalled();
			if (change === 'replacement') {
				await db
					.updateTable('corsair_accounts')
					.set({ id: 'new-login' })
					.where('id', '=', accountId)
					.execute();
				await app
					.withTenant(tenantId, { accounts: { mandrill: 'new-login' } })
					.mandrill.keys.set_api_key(randomBytes(24).toString('hex'));
			}
			await db
				.updateTable('corsair_permissions')
				.set({ status: 'approved' })
				.where('id', '=', pending.id)
				.execute();
			const reply = [{ status: 'sent', _id: 'mock-delivery' }];
			wire.mockResolvedValueOnce(Response.json(reply));
			if (change === 'other connected') {
				const current = await db
					.selectFrom('corsair_accounts')
					.selectAll()
					.where('id', '=', accountId)
					.executeTakeFirstOrThrow();
				await db
					.insertInto('corsair_accounts')
					.values({ ...current, id: 'other-login' })
					.execute();
				const other = app.withTenant(tenantId, {
					accounts: { mandrill: 'other-login' },
				}).mandrill;
				await other.keys.set_api_key(randomBytes(24).toString('hex'));
				await expect(other.api.messages.send(args)).rejects.toMatchObject({
					message: expect.stringContaining('write target'),
					status: 409,
				});
				expect(wire).not.toHaveBeenCalled();
				await expect(selected.api.messages.send(args)).resolves.toEqual(reply);
				expect(wire).toHaveBeenCalledTimes(1);
				return;
			}
			const outcome = await executePermission(app, pending.token);
			if (change === 'replacement') {
				expect(wire.mock.calls.length).toBe(0);
				expect(outcome.error).toMatch(/account/);
			} else {
				expect(outcome.result).toEqual(reply);
				expect(wire.mock.calls.length).toBe(1);
				const sent = JSON.parse(String(wire.mock.calls[0]?.[1]?.body));
				expect(sent.key === key).toBe(true);
				expect(sent).not.toHaveProperty('targetAccountId');
			}
		} finally {
			log.mockRestore();
			cleanup();
		}
	},
);

const email = {
	body: {
		message: {
			from_email: 'sender@example.org',
			to: [{ email: 'recipient@example.org' }],
			subject: 'Order',
			text: 'Fixture',
		},
	},
};

it('checks the current account on a reused unscoped client after reconnect', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'mandrill', 'default');
		const { mandrill: account } = createCorsair({
			plugins: [mandrill()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		const first = 'mandrill-account',
			next = 'new-login';
		const replacement = randomBytes(24).toString('hex');
		const send = (targetAccountId: string) =>
			account.api.messages.send({ ...email, targetAccountId });
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		wire.mockImplementation(async () =>
			Response.json([{ status: 'sent', _id: 'fixture' }]),
		);
		await send(first);
		const row = await db
			.selectFrom('corsair_accounts')
			.selectAll()
			.where('id', '=', first)
			.executeTakeFirstOrThrow();
		await db.deleteFrom('corsair_accounts').where('id', '=', first).execute();
		await db
			.insertInto('corsair_accounts')
			.values({ ...row, id: next, dek: null, config: {} })
			.execute();
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(replacement);
		const accepted = await send(first).then(
			() => true,
			() => false,
		);
		expect(accepted).toBe(false);
		expect(wire.mock.calls.length).toBe(1);
		await send(next);
		expect(wire.mock.calls.length).toBe(2);
		expect(
			JSON.parse(String(wire.mock.calls[1]?.[1]?.body)).key === replacement,
		).toBe(true);
	} finally {
		cleanup();
	}
});

it.each(['uninitialized', 'empty'])(
	'refuses the local key for a write to an %s stored account',
	async (state) => {
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'mandrill', 'default');
			const { mandrill: account } = createCorsair({
				plugins: [mandrill({ key })],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			if (state === 'empty') await account.keys.issue_new_dek();
			wire.mockImplementation(async () =>
				Response.json([{ status: 'sent', _id: 'fixture' }]),
			);
			const accepted = await account.api.messages
				.send({ ...email, targetAccountId: 'mandrill-account' })
				.then(
					() => true,
					() => false,
				);
			expect(accepted).toBe(false);
			expect(wire.mock.calls.length).toBe(0);
		} finally {
			cleanup();
		}
	},
);
it('refuses a credential change between key resolution and dispatch', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'mandrill', 'default');
		const replacement = randomBytes(24).toString('hex');
		const { mandrill: account } = createCorsair({
			plugins: [
				mandrill({
					hooks: {
						messages: {
							send: {
								before: async (ctx, args) => {
									await ctx.keys.set_api_key(replacement);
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
		await expect(
			account.api.messages.send({
				...email,
				targetAccountId: 'mandrill-account',
			}),
		).rejects.toThrow(/write target/);
		expect(wire.mock.calls.length).toBe(0);
		expect((await account.keys.get_api_key()) === replacement).toBe(true);
	} finally {
		cleanup();
	}
});

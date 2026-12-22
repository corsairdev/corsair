import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { flagsmith } from './index';
import { events, webhookSchemas, webhooks } from './webhooks';

const secret = randomBytes(32).toString('hex');
const plugin = flagsmith({ webhookSecret: secret });
const client = createCorsair({ plugins: [plugin] });
const contract = plugin.webhookContract!;
function delivery(event: string, eventType?: string) {
	const data =
		event === 'EVALUATED'
			? {
					identity: 'private@example.org',
					traits: [{ trait_key: 'email', trait_value: 'private@example.org' }],
					segments: [],
					flags: [{ enabled: false, environment: 2, feature: { id: 1 } }],
				}
			: {
					created_date: '2020-02-23T17:30:57.006318Z',
					author: { id: 3, email: 'private@example.org' },
					log: 'private@example.org',
					project: { id: 6, name: 'Project name', organisation: 1 },
					environment: null,
					related_object_id: 6,
					related_object_uuid: null,
					related_object_type: event,
				};
	const rawBody = JSON.stringify(
		eventType ? { event_type: eventType, data } : data,
	);
	const headers = {
		['x-flagsmith-signature']:
			'' + createHmac('sha256', secret).update(rawBody).digest('hex'),
	};
	return { rawBody, headers, query: {}, url: 'https://example.org/callback' };
}
it.each(Object.entries(events))(
	'accepts a signed %s and routes it to %s',
	async (event, action) => {
		const req = delivery(event);
		expect(await contract.verify(req, secret)).toBe(true);
		expect(contract.eventName(req)).toBe(action);
		const result = await processWebhook(client, req.headers, req.rawBody);
		expect(result).toMatchObject({
			plugin: 'flagsmith',
			action,
			response: { success: true },
		});
		expect(JSON.stringify(result.response)).not.toContain(
			'private@example.org',
		);
	},
);
it('rejects forgeries, malformed JSON, duplicate and missing signature headers', async () => {
	const req = delivery('FEATURE');
	expect(
		await contract.verify({ ...req, rawBody: req.rawBody + ' ' }, secret),
	).toBe(false);
	expect(await contract.verify(req, secret + 'x')).toBe(false);
	expect(await contract.verify(req, '')).toBe(false);
	expect(await contract.verify({ ...req, headers: {} }, secret)).toBe(false);
	expect(
		await contract.verify(
			{ ...req, headers: { ...req.headers, 'X-FLAGSMITH-SIGNATURE': 'other' } },
			secret,
		),
	).toBe(false);
	expect(contract.eventName({ ...req, rawBody: '{}' })).toBeNull();
	expect(await contract.verify({ ...req, rawBody: '{' }, secret)).toBe(false);
});
it('accepts an authenticated Hub retry and refuses unsigned direct delivery', async () => {
	const req = delivery('FEATURE');
	const handler = webhooks.audit.feature.handler;
	const payload = JSON.parse(req.rawBody);
	const attempt = { ...req, headers: {}, payload };
	expect(await handler({ key: secret } as never, attempt)).toMatchObject({
		success: false,
	});
	expect(
		await handler({ key: '' } as never, { ...attempt, hubVerified: true }),
	).toMatchObject({ success: true });
});
it('does not invoke caller hooks with forged requests', async () => {
	const req = delivery('FEATURE');
	const before = jest.fn(async () => ({ continue: false as const }));
	const hooked = createCorsair({
		plugins: [
			flagsmith({
				webhookSecret: secret,
				webhookHooks: { audit: { feature: { before } } } as never,
			}),
		],
	});
	await processWebhook(hooked, req.headers, req.rawBody + ' ');
	expect(before).not.toHaveBeenCalled();
});
it('reconciles a signed organisation audit receiver without exposing its secret', async () => {
	const ctx = { key: randomBytes(24).toString('hex') };
	const target = 'https://example.org/audit';
	const request = { target, secret, resource: '' };
	const item = { id: 7, url: target, enabled: true, secret };
	const org = { count: 1, results: [{ id: 5 }] };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('unexpected'));
	try {
		fetch
			.mockResolvedValueOnce(Response.json(org))
			.mockResolvedValueOnce(Response.json({ results: [], next: null }))
			.mockResolvedValueOnce(Response.json(item, { status: 201 }));
		const created = await contract.subscribe!(ctx, request);
		expect(created).toEqual({ vendorId: '5:7' });
		expect(JSON.parse(String(fetch.mock.calls[2]?.[1]?.body))).toEqual({
			enabled: true,
			url: target,
			secret,
		});
		const rotated = {
			...request,
			current: created,
			target: 'https://example.org/new',
			secret: randomBytes(24).toString('hex'),
		};
		fetch
			.mockResolvedValueOnce(Response.json(org))
			.mockResolvedValueOnce(
				Response.json({ ...item, url: rotated.target, secret: rotated.secret }),
			);
		await expect(contract.subscribe!(ctx, rotated)).resolves.toEqual(created);
		expect(fetch).toHaveBeenCalledTimes(5);
		const [url, init] = fetch.mock.calls[4]!;
		expect(url).toBe(
			'https://api.flagsmith.com/api/v1/organisations/5/webhooks/7/',
		);
		expect(init?.method).toBe('PATCH');
		expect(JSON.parse(String(init?.body))).toEqual({
			url: rotated.target,
			enabled: true,
			secret: rotated.secret,
		});
		fetch
			.mockResolvedValueOnce(Response.json(org))
			.mockResolvedValueOnce(new Response(null, { status: 404 }));
		await contract.unsubscribe!(ctx, { ...created, resource: '' });
		fetch.mockResolvedValueOnce(
			Response.json({ count: 2, results: [{ id: 5 }, { id: 8 }] }),
		);
		await expect(contract.subscribe!(ctx, request)).rejects.toThrow(
			'exactly one',
		);
		expect(fetch).toHaveBeenCalledTimes(8);
	} finally {
		fetch.mockRestore();
	}
});
it('refuses to adopt a matching URL on a later page without the receiver ID', async () => {
	const ctx = { key: 'mock-key' };
	const target = 'https://example.org/audit';
	const item = { id: 8, url: target };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('unexpected'))
		.mockResolvedValueOnce(Response.json({ count: 1, results: [{ id: 5 }] }))
		.mockResolvedValueOnce(Response.json({ results: [], next: 'more' }))
		.mockResolvedValueOnce(Response.json({ results: [item], next: null }));
	try {
		await expect(
			contract.subscribe!(ctx, { target, secret, resource: '' }),
		).rejects.toThrow(/existing Flagsmith receiver/);
		expect(fetch.mock.calls.map(([, init]) => init?.method)).toEqual([
			'GET',
			'GET',
			'GET',
		]);
		expect(fetch.mock.calls[2]?.[0]).toContain('page=2');
	} finally {
		fetch.mockRestore();
	}
});
it('never creates a replacement for a mismatched organisation or failed renewal', async () => {
	const ctx = { key: 'mock-key' };
	const target = 'https://example.org/audit';
	const request = {
		target,
		secret,
		resource: '',
		current: { vendorId: '5:7' },
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('unexpected'))
		.mockResolvedValueOnce(Response.json({ count: 1, results: [{ id: 6 }] }))
		.mockResolvedValueOnce(Response.json({ count: 1, results: [{ id: 5 }] }))
		.mockResolvedValueOnce(new Response('private', { status: 404 }));
	try {
		await expect(contract.subscribe!(ctx, request)).rejects.toThrow(
			'organisation changed',
		);
		expect(fetch).toHaveBeenCalledTimes(1);
		await expect(contract.subscribe!(ctx, request)).rejects.toMatchObject({
			status: 404,
		});
		expect(fetch.mock.calls.map(([, init]) => init?.method)).toEqual([
			'GET',
			'GET',
			'PATCH',
		]);
	} finally {
		fetch.mockRestore();
	}
});

it.each([
	['FEATURE', 'audit.feature'],
	['EVALUATED', 'identities.evaluated'],
])(
	'publishes the redacted %s shape that application hooks receive',
	async (kind, action) => {
		const req = delivery(
			kind,
			kind === 'FEATURE' ? 'AUDIT_LOG_CREATED' : undefined,
		);
		const before = jest.fn((ctx, args) => ({ ctx, args }));
		const after = jest.fn();
		const app = createCorsair({
			plugins: [
				flagsmith({
					webhookSecret: secret,
					webhookHooks: {
						audit: { feature: { before, after } },
						identities: { evaluated: { before, after } },
					},
				}),
			],
		});
		expect(await contract.verify(req, secret)).toBe(true);
		expect(contract.eventName(req)).toBe(action);
		expect(await processWebhook(app, req.headers, req.rawBody)).toMatchObject({
			action,
			response: { success: true },
		});
		const expected =
			kind === 'FEATURE'
				? {
						kind,
						created_date: '2020-02-23T17:30:57.006318Z',
						project: { id: 6 },
						related_object_id: 6,
						related_object_uuid: null,
					}
				: { kind, flagCount: 1, enabledCount: 0 };
		const schema = webhookSchemas[action!]!;
		expect(before.mock.calls[0]?.[1].payload).toEqual(expected);
		expect(before.mock.calls[0]?.[1].rawBody).toBeUndefined();
		expect(after.mock.calls[0]?.[1].data).toEqual(expected);
		expect(schema.payload.parse(expected)).toEqual(expected);
		expect(schema.response.parse(expected)).toEqual(expected);
		expect(schema.payload.safeParse(JSON.parse(req.rawBody)).success).toBe(
			false,
		);
	},
);
it('rejects an unknown envelope even if it carries a valid audit row', async () => {
	const req = delivery('FEATURE', 'FLAG_UPDATED');
	expect(contract.eventName(req)).toBeNull();
	expect(await contract.verify(req, secret)).toBe(false);
});

it('accepts a verified audit envelope directly and returns only the normalized event', async () => {
	const result = await webhooks.audit.feature.handler({} as never, {
		headers: {},
		hubVerified: true,
		payload: {
			event_type: 'AUDIT_LOG_CREATED',
			data: { related_object_type: 'FEATURE', created_date: '2026-01-01' },
		},
	});
	expect(result.data).toEqual({ kind: 'FEATURE', created_date: '2026-01-01' });
});

it('refuses a signed audit delivery routed to a tenant with a different secret', async () => {
	const { createIntegrationAndAccount, createTestDatabase } = await import(
		'corsair/tests'
	);
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'flagsmith', 'north');
		const row = await db
			.selectFrom('corsair_accounts')
			.selectAll()
			.executeTakeFirstOrThrow();
		await db
			.insertInto('corsair_accounts')
			.values({ ...row, id: 'other-account', tenant_id: 'south' })
			.execute();
		const after = jest.fn();
		const app = createCorsair({
			plugins: [flagsmith({ webhookHooks: { audit: { feature: { after } } } })],
			multiTenancy: true,
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		for (const tenant of ['north', 'south']) {
			const keys = app.withTenant(tenant).flagsmith.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_signature(
				tenant === 'north' ? secret : randomBytes(32).toString('hex'),
			);
		}
		const req = delivery('FEATURE', 'AUDIT_LOG_CREATED');
		const receive = (tenantId: string) =>
			processWebhook(
				app,
				req.headers,
				req.rawBody,
				{ tenantId },
				{ plugin: 'flagsmith' },
			);
		expect((await receive('south')).response).toMatchObject({
			success: false,
			statusCode: 401,
		});
		expect(after).not.toHaveBeenCalled();
		expect((await receive('north')).response).toMatchObject({ success: true });
		expect(after).toHaveBeenCalledTimes(1);
	} finally {
		cleanup();
	}
});

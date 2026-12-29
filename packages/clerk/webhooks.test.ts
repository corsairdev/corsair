import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { clerk } from './index';
import { clerkWebhookSchemas, matchWebhook, webhookContract } from './webhooks';

function fixture(type: string) {
	const data = type.startsWith('organizationMembership.')
		? {
				id: 'orgmem_1',
				role: 'org:admin',
				public_user_data: { user_id: 'user_1' },
				organization: { id: 'org_1' },
			}
		: type === 'organization.deleted'
			? { id: 'org_1', deleted: true }
			: { id: 'org_1' };
	const expected = {
		type,
		object: 'event',
		timestamp: 1728500705000,
		instance_id: 'ins_1',
		data,
	};
	return {
		expected,
		payload: {
			...expected,
			event_attributes: { http_request: { client_ip: 'private' } },
			data: { ...data, private_metadata: { key: 'hidden' }, name: 'private' },
		},
	};
}
const bytes = Buffer.alloc(32, 9);
const secret = 'whsec_' + bytes.toString('base64');
const wrongSecret = 'whsec_' + Buffer.alloc(32, 7).toString('base64');
function signed(rawBody: string, now = Math.floor(Date.now() / 1000)) {
	const id = 'msg_mock';
	const digest = createHmac('sha256', bytes)
		.update(`${id}.${now}.${rawBody}`)
		.digest('base64');
	return {
		rawBody,
		headers: {
			'svix-id': id,
			'svix-timestamp': String(now),
			'svix-signature': 'v1,' + digest,
		},
		query: {},
		url: 'https://example.test',
	};
}

const routes = [
	['organization.created', 'organization.created'],
	['organization.updated', 'organization.updated'],
	['organization.deleted', 'organization.deleted'],
	['organizationMembership.created', 'organizationMembership.created'],
	['organizationMembership.updated', 'organizationMembership.updated'],
	['organizationMembership.deleted', 'organizationMembership.deleted'],
] as const;

it.each(routes)(
	'authenticates %s and dispatches %s through Hub',
	async (type, action) => {
		const { payload, expected } = fixture(type);
		const req = signed(JSON.stringify(payload, null, 2));
		expect(matchWebhook({ ...req, body: req.rawBody })).toBe(true);
		expect(webhookContract.verify(req, secret)).toBe(true);
		expect(webhookContract.eventName(req)).toBe(action);
		expect(clerkWebhookSchemas[action].payload.parse(payload)).toEqual(
			expected,
		);
		const app = createCorsair({ plugins: [clerk()] });
		expect(
			await processWebhook(app, {}, req.rawBody, undefined, {
				plugin: 'clerk',
				hubVerified: true,
			}),
		).toMatchObject({ plugin: 'clerk', action, response: { success: true } });
	},
);

const { payload } = fixture('organization.created');
it('rejects altered bytes, missing or ambiguous headers and wrong secrets', () => {
	const req = signed(JSON.stringify(payload, null, 2));
	expect(
		webhookContract.verify(
			{ ...req, rawBody: JSON.stringify(payload) },
			secret,
		),
	).toBe(false);
	expect(webhookContract.verify({ ...req, headers: {} }, secret)).toBe(false);
	expect(webhookContract.verify(req, '')).toBe(false);
	expect(webhookContract.verify(req, wrongSecret)).toBe(false);
	const duplicate = {
		...req.headers,
		'SVIX-SIGNATURE': req.headers['svix-signature'],
	};
	expect(webhookContract.verify({ ...req, headers: duplicate }, secret)).toBe(
		false,
	);
	expect(
		matchWebhook({ headers: { 'svix-signature': ['x', 'y'] }, body: payload }),
	).toBe(false);
	for (const body of ['{', null, { type: 'constructor' }]) {
		expect(matchWebhook({ headers: req.headers, body })).toBe(false);
	}
});

it('uses the account signing secret and never trusts a flag inside a delivery', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'clerk');
		const app = createCorsair({
			plugins: [clerk()],
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await app.clerk.keys.issue_new_dek();
		await app.clerk.keys.set_webhook_signature(secret);
		const req = signed(
			JSON.stringify({ ...payload, hubVerified: true }, null, 2),
		);
		expect(await processWebhook(app, req.headers, req.rawBody)).toMatchObject({
			plugin: 'clerk',
			action: 'organization.created',
			response: { success: true },
		});
		expect(
			(await processWebhook(app, req.headers, req.rawBody + ' ')).response,
		).toMatchObject({ success: false, statusCode: 401 });
		expect(
			(
				await processWebhook(app, {}, req.rawBody, undefined, {
					plugin: 'clerk',
				})
			).response,
		).toMatchObject({ success: false, statusCode: 401 });
		const invalid = signed(JSON.stringify({ type: 'organization.created' }));
		expect(
			(await processWebhook(app, invalid.headers, invalid.rawBody)).response,
		).toMatchObject({ success: false, statusCode: 400 });
		expect(
			(
				await processWebhook(app, {}, invalid.rawBody, undefined, {
					plugin: 'clerk',
					hubVerified: true,
				})
			).response,
		).toMatchObject({ success: false, statusCode: 400 });
	} finally {
		cleanup();
	}
});

it('verifies the signed message ID, version, timestamp and rotated signatures', () => {
	const body = JSON.stringify(payload);
	const now = Math.floor(Date.now() / 1000);
	const req = signed(body, now);
	for (const time of [now - 301, now + 301])
		expect(webhookContract.verify(signed(body, time), secret)).toBe(false);
	expect(
		webhookContract.verify(
			{ ...req, headers: { ...req.headers, 'svix-id': 'other' } },
			secret,
		),
	).toBe(false);
	const signature = req.headers['svix-signature'];
	expect(
		webhookContract.verify(
			{
				...req,
				headers: {
					...req.headers,
					'svix-signature': signature.replace('v1,', 'v2,'),
				},
			},
			secret,
		),
	).toBe(false);
	expect(
		webhookContract.verify(
			{
				...req,
				headers: {
					...req.headers,
					'svix-signature':
						'v1,' + Buffer.alloc(32).toString('base64') + ' ' + signature,
				},
			},
			secret,
		),
	).toBe(true);
	expect(webhookContract.verify(req, secret.slice(6))).toBe(false);
});

it('only runs caller hooks for authenticated, validated deliveries', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'clerk');
		const calls: string[] = [];
		const app = createCorsair({
			plugins: [
				clerk({
					webhookHooks: {
						organization: {
							created: {
								before(context, args) {
									calls.push('before');
									// Hook work may outlast the provider signature window.
									jest.spyOn(Date, 'now').mockReturnValue(Date.now() + 301000);
									return { ctx: context, args, passToAfter: 'verified' };
								},
								after(_context, response, marker) {
									expect(response.success).toBe(true);
									calls.push('after-' + marker);
								},
							},
						},
					},
				}),
			],
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await app.clerk.keys.issue_new_dek();
		await app.clerk.keys.set_webhook_signature(secret);
		const req = signed(JSON.stringify(payload));
		const forged = Object.fromEntries(
			Object.keys(req.headers).map((name) => [name, 'invalid']),
		);
		const hint = { plugin: 'clerk' } as const;
		expect(
			(await processWebhook(app, forged, req.rawBody, undefined, hint))
				.response,
		).toMatchObject({ success: false, statusCode: 401 });
		expect(
			(await processWebhook(app, {}, req.rawBody, undefined, hint)).response,
		).toMatchObject({ success: false, statusCode: 401 });
		expect(calls).toEqual([]);
		expect(
			(await processWebhook(app, req.headers, req.rawBody)).response,
		).toMatchObject({ success: true });
		expect(calls).toEqual(['before', 'after-verified']);
		// A separate replay must not inherit the original verification.
		expect(
			(await processWebhook(app, req.headers, req.rawBody)).response,
		).toMatchObject({ success: false, statusCode: 401 });
		expect(calls).toEqual(['before', 'after-verified']);
		calls.length = 0;
		expect(
			(
				await processWebhook(app, {}, req.rawBody, undefined, {
					...hint,
					hubVerified: true,
				})
			).response,
		).toMatchObject({ success: true });
		expect(calls).toEqual(['before', 'after-verified']);
	} finally {
		jest.restoreAllMocks();
		cleanup();
	}
});

it('validates Hub payload edits when the hook replaces the context key', async () => {
	let edit = 'edited';
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			clerk({
				webhookHooks: {
					organization: {
						created: {
							before(ctx, args) {
								args.payload.instance_id = edit;
								return { ctx: { ...ctx, key: 'hook-key' }, args };
							},
							after,
						},
					},
				},
			}),
		],
	});
	const deliver = () =>
		processWebhook(app, {}, JSON.stringify(payload), undefined, {
			plugin: 'clerk',
			hubVerified: true,
		});
	expect((await deliver()).response).toMatchObject({ success: true });
	expect(after.mock.calls[0]?.[1]).toMatchObject({
		success: true,
		data: { instance_id: edit },
	});
	expect(after).toHaveBeenCalledTimes(1);
	edit = '';
	expect((await deliver()).response).toMatchObject({
		success: false,
		statusCode: 400,
	});
	expect(after).toHaveBeenCalledTimes(1);
});

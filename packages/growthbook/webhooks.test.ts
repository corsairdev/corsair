import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { growthbook } from './index';
import {
	growthbookWebhookSchemas,
	matchWebhook,
	webhookContract,
} from './webhooks';

function fixture(event: string) {
	const object = event.startsWith('feature.') ? 'feature' : 'experiment';
	const data = {
		object: { id: object === 'feature' ? 'checkout|variant' : 'exp_123' },
	};
	const expected = {
		event,
		object,
		api_version: '2022-08-04',
		created: 1700000100,
		data,
	};
	const payload = {
		...expected,
		user: { email: 'private' },
		data: {
			previous_attributes: { description: 'private' },
			object: {
				...data.object,
				owner: 'private',
				rules: [{ value: 'private' }],
			},
		},
	};
	return { expected, payload };
}
const secret = Buffer.alloc(32, 3).toString('hex');
const wrongSecret = Buffer.alloc(32, 8).toString('hex');
function signed(rawBody: string) {
	const hash = createHmac('sha256', secret).update(rawBody).digest('hex');
	return {
		rawBody,
		headers: { 'x-growthbook-signature': hash },
		query: {},
		url: 'https://example.test',
	};
}

const routes = [
	['feature.created', 'feature.created'],
	['feature.updated', 'feature.updated'],
	['feature.deleted', 'feature.deleted'],
	['experiment.created', 'experiment.created'],
	['experiment.updated', 'experiment.updated'],
	['experiment.deleted', 'experiment.deleted'],
] as const;

it.each(routes)(
	'authenticates %s and dispatches %s through Hub',
	async (type, action) => {
		const { payload, expected } = fixture(type);
		const req = signed(JSON.stringify(payload, null, 2));
		expect(matchWebhook({ ...req, body: req.rawBody })).toBe(true);
		expect(webhookContract.verify(req, secret)).toBe(true);
		expect(webhookContract.eventName(req)).toBe(action);
		expect(growthbookWebhookSchemas[action].payload.parse(payload)).toEqual(
			expected,
		);
		const app = createCorsair({ plugins: [growthbook()] });
		expect(
			await processWebhook(app, {}, req.rawBody, undefined, {
				plugin: 'growthbook',
				hubVerified: true,
			}),
		).toMatchObject({
			plugin: 'growthbook',
			action,
			response: { success: true },
		});
	},
);

const { payload } = fixture('feature.created');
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
		'X-GROWTHBOOK-SIGNATURE': req.headers['x-growthbook-signature'],
	};
	expect(webhookContract.verify({ ...req, headers: duplicate }, secret)).toBe(
		false,
	);
	expect(
		matchWebhook({
			headers: { 'x-growthbook-signature': ['x', 'y'] },
			body: payload,
		}),
	).toBe(false);
	for (const body of ['{', null, { event: 'constructor' }]) {
		expect(matchWebhook({ headers: req.headers, body })).toBe(false);
	}
});

it('uses the account signing secret and never trusts a flag inside a delivery', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'growthbook');
		const app = createCorsair({
			plugins: [growthbook()],
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await app.growthbook.keys.issue_new_dek();
		await app.growthbook.keys.set_webhook_signature(secret);
		const req = signed(
			JSON.stringify({ ...payload, hubVerified: true }, null, 2),
		);
		expect(await processWebhook(app, req.headers, req.rawBody)).toMatchObject({
			plugin: 'growthbook',
			action: 'feature.created',
			response: { success: true },
		});
		expect(
			(await processWebhook(app, req.headers, req.rawBody + ' ')).response,
		).toMatchObject({ success: false, statusCode: 401 });
		expect(
			(
				await processWebhook(app, {}, req.rawBody, undefined, {
					plugin: 'growthbook',
				})
			).response,
		).toMatchObject({ success: false, statusCode: 401 });
		const invalid = signed(JSON.stringify({ event: 'feature.created' }));
		expect(
			(await processWebhook(app, invalid.headers, invalid.rawBody)).response,
		).toMatchObject({ success: false, statusCode: 400 });
		expect(
			(
				await processWebhook(app, {}, invalid.rawBody, undefined, {
					plugin: 'growthbook',
					hubVerified: true,
				})
			).response,
		).toMatchObject({ success: false, statusCode: 400 });
	} finally {
		cleanup();
	}
});

it('rejects malformed digests and accepts mixed-case header names', () => {
	const req = signed(JSON.stringify(payload));
	const digest = req.headers['x-growthbook-signature'];
	const verify = (value: string) =>
		webhookContract.verify(
			{ ...req, headers: { 'X-GROWTHBOOK-SIGNATURE': value } },
			secret,
		);
	expect(verify(digest)).toBe(true);
	expect(verify(digest + '00')).toBe(false);
	expect(verify(digest + '%')).toBe(false);
	expect(verify('q'.repeat(64))).toBe(false);
});

it('only runs caller hooks for authenticated, validated deliveries', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'growthbook');
		const calls: string[] = [];
		const app = createCorsair({
			plugins: [
				growthbook({
					webhookHooks: {
						feature: {
							created: {
								before(context, args) {
									calls.push('before');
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
		await app.growthbook.keys.issue_new_dek();
		await app.growthbook.keys.set_webhook_signature(secret);
		const req = signed(JSON.stringify(payload));
		const forged = Object.fromEntries(
			Object.keys(req.headers).map((name) => [name, 'invalid']),
		);
		const hint = { plugin: 'growthbook' } as const;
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
		cleanup();
	}
});

it('validates Hub payload edits when the hook replaces the context key', async () => {
	let edit = 456;
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			growthbook({
				webhookHooks: {
					feature: {
						created: {
							before(ctx, args) {
								args.payload.created = edit;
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
			plugin: 'growthbook',
			hubVerified: true,
		});
	expect((await deliver()).response).toMatchObject({ success: true });
	expect(after.mock.calls[0]?.[1]).toMatchObject({
		success: true,
		data: { created: edit },
	});
	expect(after).toHaveBeenCalledTimes(1);
	edit = -1;
	expect((await deliver()).response).toMatchObject({
		success: false,
		statusCode: 400,
	});
	expect(after).toHaveBeenCalledTimes(1);
});

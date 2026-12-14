import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { hireflix } from './index';
import {
	hireflixWebhookSchemas,
	matchWebhook,
	webhookContract,
} from './webhooks';

function fixture(event: string) {
	const data = {
		id: 'interview_1',
		position: { id: 'position_1' },
		stage: 'pending',
	};
	const expected = { event, data };
	return {
		expected,
		payload: {
			event,
			data: {
				...data,
				candidate: { email: 'private' },
				hash: 'private',
				position: { ...data.position, name: 'private' },
			},
		},
	};
}
const secret = Buffer.alloc(32, 3).toString('hex');
const wrongSecret = Buffer.alloc(32, 8).toString('hex');
function signed(rawBody: string) {
	return {
		rawBody,
		headers: {
			'x-hireflix-signature': createHmac('sha256', secret)
				.update(rawBody)
				.digest('base64'),
		},
		query: {},
		url: 'https://example.test',
	};
}
const routes = [
	['interview.create', 'interview.created'],
	['interview.finish', 'interview.finished'],
	['interview.status-change', 'interview.statusChanged'],
	['interview.delete', 'interview.deleted'],
	['interview.score-updated', 'interview.scoreUpdated'],
	['interview.resubmitted', 'interview.resubmitted'],
] as const;
it.each(routes)(
	'authenticates %s and dispatches %s through Hub',
	async (type, action) => {
		const { payload, expected } = fixture(type);
		const req = signed(JSON.stringify(payload, null, 2));
		expect(matchWebhook({ ...req, body: req.rawBody })).toBe(true);
		expect(webhookContract.verify(req, secret)).toBe(true);
		expect(webhookContract.eventName(req)).toBe(action);
		expect(hireflixWebhookSchemas[action].payload.parse(payload)).toEqual(
			expected,
		);
		const app = createCorsair({ plugins: [hireflix()] });
		expect(
			await processWebhook(app, {}, req.rawBody, undefined, {
				plugin: 'hireflix',
				hubVerified: true,
			}),
		).toMatchObject({
			plugin: 'hireflix',
			action,
			response: { success: true },
		});
	},
);

const { payload } = fixture('interview.create');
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
		'X-HIREFLIX-SIGNATURE': req.headers['x-hireflix-signature'],
	};
	expect(webhookContract.verify({ ...req, headers: duplicate }, secret)).toBe(
		false,
	);
	expect(
		matchWebhook({
			headers: { 'x-hireflix-signature': ['x', 'y'] },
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
		await createIntegrationAndAccount(db, 'hireflix');
		const app = createCorsair({
			plugins: [hireflix()],
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await app.hireflix.keys.issue_new_dek();
		await app.hireflix.keys.set_webhook_signature(secret);
		const req = signed(
			JSON.stringify({ ...payload, hubVerified: true }, null, 2),
		);
		expect(await processWebhook(app, req.headers, req.rawBody)).toMatchObject({
			plugin: 'hireflix',
			action: 'interview.created',
			response: { success: true },
		});
		expect(
			(await processWebhook(app, req.headers, req.rawBody + ' ')).response,
		).toMatchObject({ success: false, statusCode: 401 });
		expect(
			(
				await processWebhook(app, {}, req.rawBody, undefined, {
					plugin: 'hireflix',
				})
			).response,
		).toMatchObject({ success: false, statusCode: 401 });
		const invalid = signed(JSON.stringify({ event: 'interview.create' }));
		expect(
			(await processWebhook(app, invalid.headers, invalid.rawBody)).response,
		).toMatchObject({ success: false, statusCode: 400 });
		expect(
			(
				await processWebhook(app, {}, invalid.rawBody, undefined, {
					plugin: 'hireflix',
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
	const digest = req.headers['x-hireflix-signature'];
	const verify = (value: string) =>
		webhookContract.verify(
			{ ...req, headers: { 'X-HIREFLIX-SIGNATURE': value } },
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
		await createIntegrationAndAccount(db, 'hireflix');
		const calls: string[] = [];
		const app = createCorsair({
			plugins: [
				hireflix({
					webhookHooks: {
						interview: {
							created: {
								before(context, args) {
									calls.push('before');
									return {
										ctx: { ...context, key: 'hook-working-key' },
										args,
										passToAfter: 'verified',
									};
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
		await app.hireflix.keys.issue_new_dek();
		await app.hireflix.keys.set_webhook_signature(secret);
		const req = signed(JSON.stringify(payload));
		const forged = Object.fromEntries(
			Object.keys(req.headers).map((name) => [name, 'invalid']),
		);
		const hint = { plugin: 'hireflix' } as const;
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
	let edit = 'changed';
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			hireflix({
				webhookHooks: {
					interview: {
						created: {
							before(ctx, args) {
								args.payload.data.id = edit;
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
			plugin: 'hireflix',
			hubVerified: true,
		});
	expect((await deliver()).response).toMatchObject({ success: true });
	expect(after.mock.calls[0]?.[1]).toMatchObject({
		success: true,
		data: { data: { id: edit } },
	});
	expect(after).toHaveBeenCalledTimes(1);
	edit = '';
	expect((await deliver()).response).toMatchObject({
		success: false,
		statusCode: 400,
	});
	expect(after).toHaveBeenCalledTimes(1);
});

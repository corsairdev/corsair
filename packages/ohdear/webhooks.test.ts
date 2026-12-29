import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { ohdear } from './index';
import {
	matchWebhook,
	ohdearWebhookSchemas,
	webhookContract,
} from './webhooks';

function fixture(type: string) {
	const monitor = { id: 3, team_id: 1 };
	const run = {
		id: 12,
		check_id: 4,
		result: type.endsWith('RecoveredNotification') ? 'warning' : 'failed',
	};
	const expected = {
		type,
		uuid: 'afc6c81e-35ac-4952-a48a-9ba8bf145ba1',
		date_time: '20260414093004',
		monitor,
		...(type === 'monitorAddedNotification' ? {} : { run }),
	};
	const payload = {
		...expected,
		monitor: { ...monitor, url: 'private', label: 'private' },
		result_url: 'private',
		...(type === 'monitorAddedNotification'
			? {}
			: {
					run: {
						...run,
						result_payload: { requestHeaders: { Authorization: 'private' } },
					},
				}),
	};
	return { expected, payload };
}
const secret = Buffer.alloc(32, 3).toString('hex');
const wrongSecret = Buffer.alloc(32, 8).toString('hex');
function signed(rawBody: string) {
	const hash = createHmac('sha256', secret).update(rawBody).digest('hex');
	return {
		rawBody,
		headers: { 'ohdear-signature': hash },
		query: {},
		url: 'https://example.test',
	};
}

const routes = [
	['monitorAddedNotification', 'monitor.added'],
	['httpUptimeCheckFailedNotification', 'uptime.failed'],
	['pingUptimeCheckFailedNotification', 'uptime.failed'],
	['tcpUptimeCheckFailedNotification', 'uptime.failed'],
	['httpUptimeCheckRecoveredNotification', 'uptime.recovered'],
	['pingUptimeCheckRecoveredNotification', 'uptime.recovered'],
	['tcpUptimeCheckRecoveredNotification', 'uptime.recovered'],
	['performanceThresholdExceededNotification', 'performance.exceeded'],
	['performanceThresholdRecoveredNotification', 'performance.recovered'],
	['performanceDeltaExceededNotification', 'performance.changed'],
	['certificateUnhealthyNotification', 'certificate.unhealthy'],
	['certificateFixedNotification', 'certificate.fixed'],
	['certificateExpiresSoonNotification', 'certificate.expiring'],
	['applicationHealthProblemDetectedNotification', 'application.problem'],
	['applicationHealthProblemFixedNotification', 'application.fixed'],
	['applicationHealthClientErrorNotification', 'application.clientError'],
	['domainIssuesFoundNotification', 'domain.issue'],
	['aiCheckFailedNotification', 'ai.failed'],
	['aiCheckSucceededNotification', 'ai.succeeded'],
] as const;

it.each(routes)(
	'authenticates %s and dispatches %s through Hub',
	async (type, action) => {
		const { payload, expected } = fixture(type);
		const req = signed(JSON.stringify(payload, null, 2));
		expect(matchWebhook({ ...req, body: req.rawBody })).toBe(true);
		expect(webhookContract.verify(req, secret)).toBe(true);
		expect(webhookContract.eventName(req)).toBe(action);
		expect(ohdearWebhookSchemas[action].payload.parse(payload)).toEqual(
			expected,
		);
		const app = createCorsair({ plugins: [ohdear()] });
		expect(
			await processWebhook(app, {}, req.rawBody, undefined, {
				plugin: 'ohdear',
				hubVerified: true,
			}),
		).toMatchObject({ plugin: 'ohdear', action, response: { success: true } });
	},
);

const { payload } = fixture('monitorAddedNotification');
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
		'OHDEAR-SIGNATURE': req.headers['ohdear-signature'],
	};
	expect(webhookContract.verify({ ...req, headers: duplicate }, secret)).toBe(
		false,
	);
	expect(
		matchWebhook({
			headers: { 'ohdear-signature': ['x', 'y'] },
			body: payload,
		}),
	).toBe(false);
	for (const body of ['{', null, { type: 'constructor' }]) {
		expect(matchWebhook({ headers: req.headers, body })).toBe(false);
	}
});

it('uses the account signing secret and never trusts a flag inside a delivery', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'ohdear');
		const app = createCorsair({
			plugins: [ohdear()],
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await app.ohdear.keys.issue_new_dek();
		await app.ohdear.keys.set_webhook_signature(secret);
		const req = signed(
			JSON.stringify({ ...payload, hubVerified: true }, null, 2),
		);
		expect(await processWebhook(app, req.headers, req.rawBody)).toMatchObject({
			plugin: 'ohdear',
			action: 'monitor.added',
			response: { success: true },
		});
		expect(
			(await processWebhook(app, req.headers, req.rawBody + ' ')).response,
		).toMatchObject({ success: false, statusCode: 401 });
		expect(
			(
				await processWebhook(app, {}, req.rawBody, undefined, {
					plugin: 'ohdear',
				})
			).response,
		).toMatchObject({ success: false, statusCode: 401 });
		const invalid = signed(
			JSON.stringify({ type: 'monitorAddedNotification' }),
		);
		expect(
			(await processWebhook(app, invalid.headers, invalid.rawBody)).response,
		).toMatchObject({ success: false, statusCode: 400 });
		expect(
			(
				await processWebhook(app, {}, invalid.rawBody, undefined, {
					plugin: 'ohdear',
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
	const digest = req.headers['ohdear-signature'];
	const verify = (value: string) =>
		webhookContract.verify(
			{ ...req, headers: { 'OHDEAR-SIGNATURE': value } },
			secret,
		);
	expect(verify(digest)).toBe(true);
	expect(verify(digest + '00')).toBe(false);
	expect(verify(digest + '%')).toBe(false);
	expect(verify('q'.repeat(64))).toBe(false);
});
it('accepts check-only events and strips confidential request data', () => {
	const schema = ohdearWebhookSchemas['performance.exceeded'].payload;
	const example = {
		type: 'performanceThresholdExceededNotification',
		date_time: '20260414093004',
		run: { id: 23, check: { id: 4, monitor_id: 3 } },
	};
	expect(
		schema.parse({
			...example,
			run: { ...example.run, parameters: { token: 'private' } },
		}),
	).toEqual(example);
	expect(
		schema.safeParse({ type: example.type, date_time: example.date_time })
			.success,
	).toBe(false);
});

it('only runs caller hooks for authenticated, validated deliveries', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'ohdear');
		const calls: string[] = [];
		const app = createCorsair({
			plugins: [
				ohdear({
					webhookHooks: {
						monitor: {
							added: {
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
		await app.ohdear.keys.issue_new_dek();
		await app.ohdear.keys.set_webhook_signature(secret);
		const req = signed(JSON.stringify(payload));
		const forged = Object.fromEntries(
			Object.keys(req.headers).map((name) => [name, 'invalid']),
		);
		const hint = { plugin: 'ohdear' } as const;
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
			ohdear({
				webhookHooks: {
					monitor: {
						added: {
							before(ctx, args) {
								args.payload.monitor.id = edit;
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
			plugin: 'ohdear',
			hubVerified: true,
		});
	expect((await deliver()).response).toMatchObject({ success: true });
	expect(after.mock.calls[0]?.[1]).toMatchObject({
		success: true,
		data: { monitor: { id: edit } },
	});
	expect(after).toHaveBeenCalledTimes(1);
	edit = -1;
	expect((await deliver()).response).toMatchObject({
		success: false,
		statusCode: 400,
	});
	expect(after).toHaveBeenCalledTimes(1);
});

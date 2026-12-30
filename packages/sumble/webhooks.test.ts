import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { sumble } from './index';
import fixtures from './webhook-fixtures.json';
import {
	matchSumbleTenantWebhook,
	sumbleSignatureMac,
	verifySumbleSignature,
} from './webhooks';

const secret = `whsec_${Buffer.from('mock-sumble-secret').toString('base64')}`;
const otherSecret = `whsec_${Buffer.from('mock-other-secret').toString('base64')}`;

function sign(
	raw: string,
	key = secret,
	timestamp = Math.floor(Date.now() / 1000),
) {
	const { id } = JSON.parse(raw);
	const mac = createHmac('sha256', Buffer.from(key.slice(6), 'base64'))
		.update(`${id}.${timestamp}.${raw}`)
		.digest('base64');
	return {
		'webhook-id': id,
		'webhook-timestamp': String(timestamp),
		'webhook-signature': `v1,${mac}`,
	};
}

it.each(fixtures)(
	'dispatches the published $type event and accepts a verified Hub retry',
	async (event) => {
		const corsair = createCorsair({
			plugins: [sumble({ webhookSecret: secret })],
		});
		const raw = JSON.stringify(event, null, 2);
		const action =
			event.type === 'signal.raw.created'
				? 'signals.rawCreated'
				: 'signals.priorityCreated';
		await expect(
			processWebhook(corsair, sign(raw), raw),
		).resolves.toMatchObject({
			action,
			response: { success: true },
			body: event,
		});
		await expect(
			processWebhook(corsair, {}, raw, undefined, {
				plugin: 'sumble',
				hubVerified: true,
			}),
		).resolves.toMatchObject({ action, response: { success: true } });
	},
);

it('accepts either rotated signature but rejects stale timestamps, body changes, and a false header ID', () => {
	const payload = fixtures[0]!;
	const raw = JSON.stringify(payload, null, 2);
	const now = Math.floor(Date.now() / 1000);
	const headers = sign(raw, secret, now);
	const first = sign(raw, otherSecret, now)['webhook-signature'];
	const rotated = {
		...headers,
		'webhook-signature': `${first} ${headers['webhook-signature']}`,
	};
	expect(
		verifySumbleSignature(
			{ payload, rawBody: raw, headers: rotated },
			secret,
			now * 1000,
		),
	).toBe(true);
	expect(
		verifySumbleSignature(
			{ payload, rawBody: raw, headers: sign(raw, secret, now - 301) },
			secret,
			now * 1000,
		),
	).toBe(false);
	expect(
		verifySumbleSignature(
			{ payload, rawBody: JSON.stringify(payload), headers },
			secret,
			now * 1000,
		),
	).toBe(false);
	expect(
		verifySumbleSignature(
			{ payload, rawBody: raw, headers: { ...headers, 'webhook-id': 'wrong' } },
			secret,
			now * 1000,
		),
	).toBe(false);
});

it('routes by the webhook configuration ID and refuses another tenant’s signing secret', async () => {
	const testDb = createTestDatabase();
	try {
		await createIntegrationAndAccount(testDb.db, 'sumble', 'eu');
		const now = new Date();
		await testDb.db
			.insertInto('corsair_accounts')
			.values({
				id: 'sumble-account-us',
				created_at: now,
				updated_at: now,
				tenant_id: 'us',
				integration_id: 'sumble-integration',
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [sumble()],
			database: testDb.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		for (const [tenantId, id, signature] of [
			['eu', '42', secret],
			['us', '43', otherSecret],
		] as const) {
			const { keys } = corsair.withTenant(tenantId).sumble;
			await keys.issue_new_dek();
			await keys.set_webhook_signature(signature);
			await keys.set_webhook_routing_id(id);
		}
		const raw = JSON.stringify(fixtures[0]);
		const otherRaw = JSON.stringify({ ...fixtures[0], webhook_config_id: 43 });
		expect(
			matchSumbleTenantWebhook({ headers: {}, body: fixtures[0] }),
		).toEqual({
			linkType: 'webhook_routing_id',
			externalId: '42',
		});
		await expect(
			processWebhook(corsair, sign(raw), raw),
		).resolves.toMatchObject({ response: { success: true } });
		await expect(
			processWebhook(corsair, sign(otherRaw), otherRaw),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
		await expect(
			processWebhook(corsair, sign(otherRaw, otherSecret), otherRaw),
		).resolves.toMatchObject({ response: { success: true } });
	} finally {
		testDb.cleanup();
	}
});

it('rejects the signature before running any application webhook hooks', async () => {
	const before = jest.fn((ctx, args) => ({
		ctx,
		args,
		continue: true as const,
	}));
	const after = jest.fn();
	const corsair = createCorsair({
		plugins: [
			sumble({
				webhookSecret: secret,
				webhookHooks: { signals: { rawCreated: { before, after } } },
			}),
		],
	});
	const raw = JSON.stringify(
		fixtures.find((event) => event.type === 'signal.raw.created'),
	);
	await expect(
		processWebhook(corsair, sign(raw, otherSecret), raw),
	).resolves.toMatchObject({ response: { statusCode: 401 } });
	expect(before).not.toHaveBeenCalled();
	expect(after).not.toHaveBeenCalled();
	await expect(processWebhook(corsair, sign(raw), raw)).resolves.toMatchObject({
		response: { success: true },
	});
	expect(before).toHaveBeenCalledTimes(1);
	expect(after).toHaveBeenCalledTimes(1);
});

it('matches the published Standard Webhooks HMAC test vector', () => {
	const key = Buffer.from('MfKQ9r8GKYqrTwjUPD8ILPZIo2LaLaSw', 'base64');
	expect(
		sumbleSignatureMac(
			key,
			'msg_p5jXN8AQM9LWM0D4loKWxJek',
			'1614265330',
			'{"test": 2432232314}',
		).toString('base64'),
	).toBe('g0hM9SsE+OTPJTGt/tmIKtSyZlE3uFJELVlNIOLJ1OE=');
});

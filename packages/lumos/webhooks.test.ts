import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { lumos } from './index';
import { validLumosSignature } from './webhooks';

const payload = {
	event: {
		event_hash:
			'f9d5af2986701a4a9866b3bc4d5008eaae6602cf519664b28b4cc10ceef1763f99a9',
		event_type: 'ADMIN_UPDATED_APP_ADMINS',
		outcome: 'SUCCEEDED',
		actor: {
			actor_type: 'ActivityActorType.LUMOS_USER',
			actor_data: { email: 'wile.e.coyote@acme.com' },
		},
		targets: [
			{
				target_type: 'ActivityTargetType.ACCOUNT',
				target_data: {
					username: 'wile.coyote',
					identifier: 'mock-user-id',
					name: 'Wile Coyote',
				},
			},
		],
	},
};

function headers(id: string, secret: string) {
	const timestamp = Date.now();
	const hash = createHmac('sha256', secret)
		.update(`${timestamp}:${JSON.stringify(payload)}`)
		.digest('hex');
	return {
		'X-Lumos-Siem-Id': id,
		'X-Lumos-Webhook-Signature': `ts=${timestamp},sig:v1=${hash}`,
	};
}

test('verifies the published Lumos signature vector on compact JSON and rejects stale or tampered input', () => {
	const body = {
		application: { app_id: 'okta.com', instance_id: 'example-instance-id' },
		permissions: [
			{
				label: 'ExamplePermission',
				source: 'OKTA',
				type: 'GROUP',
				value: 'example-permission',
			},
		],
		user: {
			email: 'john.doe@example.com',
			family_name: 'Doe',
			given_name: 'John',
		},
	};
	const sign =
		'ts=1694184183813,sig:v1=180fd37372087b41e47b7ca2c2ceb04900ed1be602835350383691e85c07e5e2';
	const secret = 'webhook-signing-secret';
	expect(
		validLumosSignature(
			JSON.stringify(body, null, 2),
			sign,
			secret,
			1694184183813,
		),
	).toBe(true);
	expect(validLumosSignature(body, sign, secret, 1694184483814)).toBe(false);
	expect(
		validLumosSignature(
			{ ...body, permissions: [] },
			sign,
			secret,
			1694184183813,
		),
	).toBe(false);
});

test('routes signed SIEM logs through two stored tenant keyrings', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'lumos', 'north');
		const date = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'lumos-account-south',
				created_at: date,
				updated_at: date,
				tenant_id: 'south',
				integration_id: 'lumos-integration',
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const after = jest.fn();
		const corsair = createCorsair({
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
			plugins: [lumos({ webhookHooks: { siem: { activity: { after } } } })],
		});
		for (const id of ['north', 'south']) {
			const keys = corsair.withTenant(id).lumos.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_routing_id(id);
			await keys.set_webhook_secret(`mock-${id}-signing`);
			await expect(
				processWebhook(
					corsair,
					headers(id, `mock-${id}-signing`),
					JSON.stringify(payload, null, 2),
				),
			).resolves.toMatchObject({
				plugin: 'lumos',
				action: 'siem.activity',
				response: { success: true },
			});
		}
		await expect(
			processWebhook(corsair, headers('north', 'mock-south-signing'), payload),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
		expect(
			after.mock.calls
				.filter(([, response]) => response.success)
				.map(([ctx]) => ctx.tenantId),
		).toEqual(['north', 'south']);
		expect(after.mock.calls[0]?.[1]?.data).toEqual({
			event: {
				event_hash: payload.event.event_hash,
				event_type: payload.event.event_type,
				outcome: payload.event.outcome,
				actor: { actor_type: payload.event.actor.actor_type },
				targets: [{ target_type: 'ActivityTargetType.ACCOUNT' }],
			},
		});
	} finally {
		db.cleanup();
	}
});

test('accepts a Hub-verified replay with stripped signature headers', async () => {
	const corsair = createCorsair({ plugins: [lumos()] });
	await expect(
		processWebhook(corsair, {}, payload, undefined, {
			plugin: 'lumos',
			hubVerified: true,
		}),
	).resolves.toMatchObject({
		action: 'siem.activity',
		response: { success: true },
	});
});

import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { zeplin } from '../index';

const kek = '0123456789abcdef0123456789abcdef';
const alphaId = '5ed06014edbbf246dd7dbe0e';
const betaId = '5dbad85a76ea51c1f35b6f69';
const alphaSecret = 'mock-zeplin-alpha';
const betaSecret = 'mock-zeplin-beta';

// From https://docs.zeplin.dev/docs/receiving-webhook-events.
const versionCreated = {
	event: 'project.screen.version',
	action: 'created',
	timestamp: 1590624000,
	resource: {
		id: '5ed0610239707fea3f06903f',
		type: 'VersionSummary',
	},
};
const ping = {
	event: 'ping',
	action: 'ping',
	timestamp: 1590624000,
	resource: {},
	context: {},
};

function delivery(
	id: string,
	secret: string,
	event: unknown = versionCreated,
	age = 0,
) {
	const body = JSON.stringify(event, null, 2);
	const timestamp = String(Math.floor(Date.now() / 1000) - age);
	return {
		body,
		headers: {
			'content-type': 'application/json',
			'zeplin-webhook-id': id,
			'zeplin-delivery-timestamp': timestamp,
			'zeplin-signature': createHmac('sha256', secret)
				.update(`${timestamp}.${body}`)
				.digest('hex'),
		},
	};
}

it('routes deliveries by webhook ID and verifies the matching account secret', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'zeplin', 'alpha');
		const now = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'zeplin-account-beta',
				tenant_id: 'beta',
				integration_id: 'zeplin-integration',
				created_at: now,
				updated_at: now,
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [zeplin({ webhookSecret: 'mock-default-secret' })],
			database: db.db,
			multiTenancy: true,
			kek,
		});
		const alpha = corsair.withTenant('alpha').zeplin.keys;
		const beta = corsair.withTenant('beta').zeplin.keys;
		await alpha.issue_new_dek();
		await beta.issue_new_dek();
		await alpha.set_webhook_id(alphaId);
		await beta.set_webhook_id(betaId);
		await alpha.set_webhook_signature(alphaSecret);
		await beta.set_webhook_signature(betaSecret);
		for (const [id, secret] of [
			[alphaId, alphaSecret],
			[betaId, betaSecret],
		] as const) {
			const sent = delivery(id, secret);
			await expect(
				processWebhook(corsair, sent.headers, sent.body),
			).resolves.toMatchObject({
				action: 'events.projectScreenVersion',
				response: { success: true },
			});
		}
		const wrong = delivery(alphaId, betaSecret);
		await expect(
			processWebhook(corsair, wrong.headers, wrong.body),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
		const extraId = '5ed05ecf3356a7967b21f12b';
		const extraSecret = 'mock-zeplin-extra';
		await alpha.set_webhook_signatures(
			JSON.stringify({ [extraId]: extraSecret }),
		);
		const extra = delivery(extraId, extraSecret);
		await expect(
			processWebhook(corsair, extra.headers, extra.body, { tenantId: 'alpha' }),
		).resolves.toMatchObject({
			action: 'events.projectScreenVersion',
			response: { success: true },
		});
		const mismatched = delivery(extraId, alphaSecret);
		await expect(
			processWebhook(corsair, mismatched.headers, mismatched.body, {
				tenantId: 'alpha',
			}),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
	} finally {
		db.cleanup();
	}
});

it.each(['api_key', 'oauth_2', 'managed'] as const)(
	'%s acknowledges signed pings and refuses unsigned, modified and expired pings',
	async (authType) => {
		const corsair = createCorsair({
			plugins: [zeplin({ authType, webhookSecret: alphaSecret })],
		});
		const sent = delivery(alphaId, alphaSecret, ping);
		await expect(
			corsair.zeplin.webhooks.events.ping.handler({
				payload: ping,
				rawBody: sent.body,
				headers: {},
			}),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
		await expect(
			processWebhook(corsair, sent.headers, sent.body),
		).resolves.toMatchObject({
			action: 'events.ping',
			response: { success: true },
		});
		await expect(
			processWebhook(corsair, sent.headers, sent.body + '\n'),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
		const late = delivery(alphaId, alphaSecret, ping, 301);
		await expect(
			processWebhook(corsair, late.headers, late.body),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
	},
);

it('matches a verified Hub retry by its body without the signature header', async () => {
	const corsair = createCorsair({ plugins: [zeplin()] });
	await expect(
		processWebhook(
			corsair,
			{ 'content-type': 'application/json' },
			JSON.stringify(versionCreated),
			undefined,
			{ plugin: 'zeplin', hubVerified: true },
		),
	).resolves.toMatchObject({
		action: 'events.projectScreenVersion',
		response: { success: true },
	});
});

import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { pleo } from './index';

const companyA = 'b5fdaec1-1b43-4b62-996a-b0471c3bb336';
const companyB = '00000000-0000-0000-0000-000000000000';
const secretA = `whsec_${Buffer.from('test export subscription signing secret').toString('base64')}`;
const secretB = `whsec_${Buffer.from('test vendor subscription signing secret').toString('base64')}`;

const exportJob = JSON.stringify({
	data: {
		companyId: companyA,
		createdAt: '2025-05-23T15:21:32Z',
		createdBy: 'e3118b03-691c-4bd4-944e-1a9c1f1031b7',
		expiresIn: 3600,
		id: 'b4c4d068-ebbe-45b7-b562-2f16f0deb8b9',
		numberOfItems: 1,
		status: 'pending',
	},
	eventId: 'a257a31e-e8a6-4c36-a98d-451250e5b5c4',
	eventType: 'v1.export-job.created',
});

const vendor = JSON.stringify({
	data: {
		id: 'c27ed4d6-3d3d-458e-8f3f-735fdf32a3bc',
		companyId: companyB,
		name: 'Pleo Technologies GmbH',
		country: 'DE',
		registrationNumber: '',
		taxRegistrationNumber: 'DE36538686',
		code: null,
		state: 'DRAFT',
		defaultCurrency: 'EUR',
		createdBy: '22aff90a-a53d-4f0c-851f-dd4cc85ac947',
		createdAt: '2025-02-21T10:05:43.530450712Z',
		updatedAt: '2025-02-21T10:05:43.530450712Z',
		deletedAt: null,
	},
	eventType: 'v1.vendor.created',
	eventId: '13d8550d-dd22-46e9-ae18-c171846ba373',
});

function sign(
	raw: string,
	secret: string,
	timestamp = Math.floor(Date.now() / 1000),
) {
	const id = 'msg_p5jXN8AQM9LWM0D4loKWxJek';
	const digest = createHmac('sha256', Buffer.from(secret.slice(6), 'base64'))
		.update(`${id}.${timestamp}.${raw}`)
		.digest('base64');
	return {
		'webhook-id': id,
		'webhook-timestamp': String(timestamp),
		'webhook-signature': `v1,${digest}`,
	};
}

it('routes both documented Pleo event bodies through the real tenant key builder', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'pleo', 'books-a');
		const now = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'pleo-account-b',
				tenant_id: 'books-b',
				integration_id: 'pleo-integration',
				config: {},
				created_at: now,
				updated_at: now,
			})
			.execute();
		const corsair = createCorsair({
			plugins: [pleo()],
			database: db.db,
			multiTenancy: true,
			kek: '0123456789abcdef0123456789abcdef',
		});
		for (const [tenant, company, secret, body, action] of [
			['books-a', companyA, secretA, exportJob, 'exportJobs.created'],
			['books-b', companyB, secretB, vendor, 'vendors.created'],
		] as const) {
			const { keys } = corsair.withTenant(tenant).pleo;
			await keys.issue_new_dek();
			await keys.set_webhook_company_id(company);
			await keys.set_webhook_signature(secret);
			await expect(
				processWebhook(corsair, sign(body, secret), body),
			).resolves.toMatchObject({ action, response: { success: true } });
		}
		await expect(
			processWebhook(corsair, sign(vendor, secretA), vendor),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
	} finally {
		db.cleanup();
	}
});

it('validates a default webhook without a database and rejects stale signatures', async () => {
	const corsair = createCorsair({
		plugins: [pleo({ webhookSecret: secretA })],
	});
	await expect(
		processWebhook(corsair, sign(exportJob, secretA), exportJob),
	).resolves.toMatchObject({
		action: 'exportJobs.created',
		response: { success: true },
	});
	await expect(
		processWebhook(corsair, sign(exportJob, secretA, 1614265330), exportJob),
	).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
});

it('matches a Hub replay after webhook-signature has been stripped', async () => {
	const corsair = createCorsair({ plugins: [pleo()] });
	await expect(
		processWebhook(corsair, {}, vendor, undefined, {
			plugin: 'pleo',
			hubVerified: true,
		}),
	).resolves.toMatchObject({
		action: 'vendors.created',
		response: { success: true },
	});
});

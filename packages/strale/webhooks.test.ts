import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { strale } from './index';

const id = 'bba7ce65-0542-45cd-a057-ed6199422028';
const completed = {
	event: 'job.completed',
	transaction_id: id,
	status: 'completed',
	capability_slug: 'iban-validate',
	completed_at: '2026-01-30T12:00:00Z',
	poll_url: `/v1/transactions/${id}`,
};
const failed = {
	event: 'job.failed',
	transaction_id: 'd0219142-4540-49c5-b2e9-dd34c6b73b2c',
	status: 'failed',
	capability_slug: 'vat-validate',
	completed_at: null,
	poll_url: '/v1/transactions/d0219142-4540-49c5-b2e9-dd34c6b73b2c',
};

function signed(
	secret: string,
	raw: string,
	time = Math.floor(Date.now() / 1000),
) {
	const checksum = createHmac('sha256', secret)
		.update(`${time}.${raw}`)
		.digest('hex');
	return {
		'Strale-Signature': `t=${time},v1=${checksum}`,
		'Strale-Event-Id': id,
	};
}

it('accepts signed completions and rejects stale signatures', async () => {
	const corsair = createCorsair({
		plugins: [strale({ webhookSecret: 'mock-verify' })],
	});
	const raw = JSON.stringify(completed);
	await expect(
		processWebhook(corsair, signed('mock-verify', raw), raw),
	).resolves.toMatchObject({
		action: 'jobs.completed',
		response: { success: true },
	});
	await expect(
		processWebhook(corsair, signed('mock-verify', raw, 1), raw),
	).resolves.toMatchObject({
		response: { statusCode: 401 },
	});
});

it('routes each callback via its tenant URL and validates the stored secret', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'strale', 'finance-a');
		const now = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'strale-finance-b',
				integration_id: 'strale-integration',
				tenant_id: 'finance-b',
				config: {},
				created_at: now,
				updated_at: now,
			})
			.execute();
		const corsair = createCorsair({
			plugins: [strale({ webhookSecret: 'mock-default' })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		for (const tenantId of ['finance-a', 'finance-b']) {
			const { keys } = corsair.withTenant(tenantId).strale;
			await keys.issue_new_dek();
			await keys.set_webhook_secret(`mock-${tenantId}`);
			const raw = JSON.stringify(failed);
			await expect(
				processWebhook(corsair, signed(`mock-${tenantId}`, raw), raw, {
					tenantId,
				}),
			).resolves.toMatchObject({
				action: 'jobs.failed',
				response: { success: true },
			});
			await expect(
				processWebhook(corsair, signed('mock-default', raw), raw, { tenantId }),
			).resolves.toMatchObject({ response: { statusCode: 401 } });
		}
	} finally {
		db.cleanup();
	}
});

it('matches a Hub replay without the signature header', async () => {
	const corsair = createCorsair({ plugins: [strale()] });
	await expect(
		processWebhook(corsair, {}, completed, undefined, {
			plugin: 'strale',
			hubVerified: true,
		}),
	).resolves.toMatchObject({
		action: 'jobs.completed',
		response: { success: true },
	});
});

it('validates the Strale signature before a caller hook', async () => {
	const before = jest.fn().mockImplementation((ctx, args) => ({ ctx, args }));
	const corsair = createCorsair({
		plugins: [
			strale({
				webhookSecret: 'mock-verify',
				webhookHooks: { jobs: { completed: { before } } },
			}),
		],
	});
	const raw = JSON.stringify(completed);
	await expect(
		processWebhook(corsair, signed('wrong-secret', raw), raw),
	).resolves.toMatchObject({ response: { statusCode: 401 } });
	expect(before).not.toHaveBeenCalled();
	await expect(
		processWebhook(corsair, signed('mock-verify', raw), raw),
	).resolves.toMatchObject({ response: { success: true } });
	expect(before).toHaveBeenCalledTimes(1);
});

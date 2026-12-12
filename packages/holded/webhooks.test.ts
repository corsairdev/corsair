import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { holded } from './index';

const secret = 'mock-holded-whole signing secret';
const account = 'mock-holded-account';
const data = {
	id: 'mock-contact',
	contactName: 'Example Contact',
	code: 'test-private',
};
const raw = JSON.stringify(data, null, 2);
function headers(key = secret) {
	return {
		'X-Holded-Webhook-Event': 'contact.create',
		'X-Holded-Webhook-Account-Id': account,
		'X-Holded-Webhook-Version': 'v1',
		'X-Holded-Webhook-Signature':
			'sha256=' + createHmac('sha256', key).update(raw).digest('hex'),
	};
}
it('matches by the Holded headers and verifies exactly the raw payload', async () => {
	const plugin = holded({ webhookAccountId: account, webhookSecret: secret });
	expect(
		plugin.pluginTenantWebhookMatcher?.({ headers: headers(), body: data }),
	).toEqual({ linkType: 'webhook_account_id', externalId: account });
	const c = createCorsair({ plugins: [plugin] });
	await expect(processWebhook(c, headers(), raw)).resolves.toMatchObject({
		action: 'contacts.created',
		response: { success: true },
	});
	await expect(
		processWebhook(c, headers(), JSON.stringify(data)),
	).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
	await expect(
		processWebhook(
			c,
			{ ...headers(), 'X-Holded-Webhook-Account-Id': 'another-account' },
			raw,
		),
	).resolves.toMatchObject({ response: { success: false, statusCode: 403 } });
});

it('uses the stored signing secret and account before the default options', async () => {
	const database = createTestDatabase();
	try {
		await createIntegrationAndAccount(database.db, 'holded');
		const storedSecret = 'different mock signing secret';
		const c = createCorsair({
			plugins: [
				holded({ webhookSecret: secret, webhookAccountId: 'factory-id' }),
			],
			database: database.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await c.holded.keys.issue_new_dek();
		await c.holded.keys.set_webhook_signature(storedSecret);
		await c.holded.keys.set_webhook_account_id(account);
		const accepted = await processWebhook(c, headers(storedSecret), raw);
		expect(accepted.response?.success).toBe(true);
		await expect(processWebhook(c, headers(), raw)).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
	} finally {
		database.cleanup();
	}
});

import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { exactonline } from './index';

const secret = 'mock-exact-app-signing';
function envelope(division: number, key = secret) {
	const content = `{ "Topic": "Accounts", "Action": "Update", "Key": "5b3debef-9b1c-4bcd-b7ae-003e8d4139df", "Division": ${division}, "ClientId": "mock-app" }`;
	const signature = createHmac('sha256', key)
		.update(content)
		.digest('hex')
		.toUpperCase();
	return `{"Content":${content},"HashCode":"${signature}"}`;
}

it('verifies the raw Content node and routes it to the division matching a stored account', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'exactonline', 'ledger-a');
		const now = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'exactonline-account-b',
				tenant_id: 'ledger-b',
				integration_id: 'exactonline-integration',
				created_at: now,
				updated_at: now,
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [exactonline({ webhookSecret: 'mock-default-fallback' })],
			database: db.db,
			multiTenancy: true,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await corsair.keys.exactonline.issue_new_dek();
		await corsair.keys.exactonline.set_webhook_secret(secret);
		for (const [tenant, division] of [
			['ledger-a', 123456],
			['ledger-b', 123457],
		] as const) {
			const { keys } = corsair.withTenant(tenant).exactonline;
			await keys.issue_new_dek();
			await keys.set_webhook_division(String(division));
			await expect(
				processWebhook(corsair, {}, envelope(division)),
			).resolves.toMatchObject({
				action: 'accounts.changed',
				response: { success: true },
			});
		}
		await expect(
			processWebhook(corsair, {}, envelope(123457, 'other-app')),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
		await expect(
			processWebhook(corsair, {}, envelope(123456).replace('123456', '123457')),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
	} finally {
		db.cleanup();
	}
});

it('matches a Hub-verified event by its Content topic', async () => {
	const corsair = createCorsair({ plugins: [exactonline()] });
	await expect(
		processWebhook(corsair, {}, envelope(123456), undefined, {
			plugin: 'exactonline',
			hubVerified: true,
		}),
	).resolves.toMatchObject({
		action: 'accounts.changed',
		response: { success: true },
	});
});

it('uses the configured webhook secret for the default tenant when storage is empty', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'exactonline');
		const corsair = createCorsair({
			plugins: [exactonline({ webhookSecret: secret })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await corsair.exactonline.keys.issue_new_dek();
		await corsair.exactonline.keys.set_webhook_division('123456');
		await expect(
			processWebhook(corsair, {}, envelope(123456)),
		).resolves.toMatchObject({
			action: 'accounts.changed',
			response: { success: true },
		});
	} finally {
		db.cleanup();
	}
});

it.each([
	'without a database',
	'before creating a DEK',
	'with an empty stored link',
] as const)(
	'delivers a signed event for the default tenant %s',
	async (state) => {
		const db =
			state === 'without a database' ? undefined : createTestDatabase();
		try {
			if (db) await createIntegrationAndAccount(db.db, 'exactonline');
			const corsair = createCorsair({
				plugins: [exactonline({ webhookSecret: secret })],
				...(db
					? { database: db.db, kek: '0123456789abcdef0123456789abcdef' }
					: {}),
			});
			if (state === 'with an empty stored link')
				await corsair.exactonline.keys.issue_new_dek();

			const body = envelope(123456);
			await expect(
				corsair.exactonline.webhooks.accounts.changed.handler({
					payload: JSON.parse(body),
					rawBody: body,
					headers: {},
				}),
			).resolves.toMatchObject({ success: true, data: { Division: 123456 } });
		} finally {
			db?.cleanup();
		}
	},
);

it('refuses a signed event when a stored webhook link differs', async () => {
	const db = createTestDatabase();
	const after = jest.fn();
	try {
		await createIntegrationAndAccount(db.db, 'exactonline');
		const corsair = createCorsair({
			plugins: [
				exactonline({
					webhookSecret: secret,
					webhookHooks: { accounts: { changed: { after } } },
				}),
			],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await corsair.exactonline.keys.issue_new_dek();
		await corsair.exactonline.keys.set_webhook_division('123457');

		const body = envelope(123456);
		await expect(
			corsair.exactonline.webhooks.accounts.changed.handler({
				payload: JSON.parse(body),
				rawBody: body,
				headers: {},
			}),
		).resolves.toMatchObject({ success: false, statusCode: 403 });
		expect(after).not.toHaveBeenCalled();
	} finally {
		db.cleanup();
	}
});

import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { mailslurp } from './index';

const event = {
	eventName: 'NEW_EMAIL',
	messageId: 'delivery-123',
	webhookId: '95857a25-e17a-4002-85c9-e874616df310',
	emailId: '804ac929-7c46-404f-a166-72c6b3cea049',
	inboxId: '5e6665b0-c276-494f-abfc-01e7b1151461',
};
const body = JSON.stringify({
	...event,
	subject: 'private',
	from: 'user@example.org',
});
const headers = {
	'X-Message-Id': event.messageId,
	'X-Signature': 'example-signature',
	'X-Corsair-Mailslurp-Secret': 'mock-west',
};
it('authenticates the account before verifying the delivery and forwards only IDs', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'mailslurp', 'west');
		const row = await db
			.selectFrom('corsair_accounts')
			.selectAll()
			.executeTakeFirstOrThrow();
		await db
			.insertInto('corsair_accounts')
			.values({ ...row, id: 'second-account' })
			.execute();
		const after = jest.fn();
		const app = createCorsair({
			plugins: [
				mailslurp({
					key: 'configured',
					webhookHooks: { emails: { receive: { after } } },
				}),
			],
			database: db,
			kek: Buffer.alloc(32, 8).toString('base64'),
			multiTenancy: true,
			multiAccount: true,
		});
		const scope = { tenantId: 'west' };
		const options = {
			plugin: 'mailslurp',
			accountId: row.id,
			accountRequired: true,
		};
		for (const id of [row.id, 'second-account']) {
			const keys = app.withTenant('west', { accounts: { mailslurp: id } })
				.mailslurp.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_signing_secret(
				id === row.id ? 'mock-west' : 'mock-other',
			);
			await keys.set_api_key(id === row.id ? 'mock-stored' : 'other');
		}
		const wire = jest.spyOn(globalThis, 'fetch');
		await expect(
			processWebhook(app, headers, body, scope, {
				...options,
				accountId: 'second-account',
			}),
		).resolves.toMatchObject({ response: { success: false } });
		for (const changes of [
			{ 'X-Message-Id': 'unrelated' },
			{ 'X-Signature': 'duplicate,value' },
			{ 'X-Corsair-Mailslurp-Secret': '' },
			{ 'X-Corsair-Mailslurp-Secret': 'mock-east' },
		]) {
			const result = await processWebhook(
				app,
				{ ...headers, ...changes },
				body,
				scope,
				options,
			);
			expect(result.response?.success).not.toBe(true);
		}
		expect(wire).not.toHaveBeenCalled();
		for (const result of [{ isValid: false }, { isValid: 'true' }, {}]) {
			wire.mockResolvedValueOnce(Response.json(result));
			await expect(
				processWebhook(app, headers, body, scope, options),
			).resolves.toMatchObject({ response: { statusCode: 401 } });
		}
		wire.mockRejectedValueOnce(new Error('private'));
		await expect(
			processWebhook(app, headers, body, scope, options),
		).resolves.toMatchObject({ response: { statusCode: 503 } });
		expect(after).not.toHaveBeenCalled();
		wire.mockClear().mockResolvedValueOnce(Response.json({ isValid: true }));
		await expect(
			processWebhook(app, headers, body, scope, options),
		).resolves.toMatchObject({
			plugin: 'mailslurp',
			action: 'emails.receive',
			response: { success: true },
		});
		expect(wire).toHaveBeenCalledTimes(1);
		const [url, init] = wire.mock.calls[0]!;
		expect(String(url)).toBe('https://api.mailslurp.com/webhooks/verify');
		expect(init).toMatchObject({ method: 'POST', redirect: 'manual' });
		expect(new Headers(init?.headers).get('x-api-key')).toBe('mock-stored');
		expect(JSON.parse(String(init?.body))).toEqual({
			messageId: event.messageId,
			signature: 'example-signature',
		});
		expect(after).toHaveBeenCalledTimes(1);
		expect(after.mock.calls[0][1].data).toEqual(event);
		await expect(
			processWebhook(app, {}, event, scope, { ...options, hubVerified: true }),
		).resolves.toMatchObject({ response: { success: true } });
		expect(after).toHaveBeenCalledTimes(2);
		expect(wire).toHaveBeenCalledTimes(1);
	} finally {
		cleanup();
	}
});

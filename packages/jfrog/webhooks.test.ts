import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { jfrog } from './index';
import { match, webhookContract } from './webhooks';

const expected = { domain: 'artifact', event_type: 'deployed' };
const rawBody = JSON.stringify(
	Array.isArray(expected)
		? expected.map((e) => ({ ...e, details: 'private' }))
		: { ...expected, data: [{ private: 'content' }] },
	null,
	2,
);
const secret = randomBytes(32).toString('hex');
const headers = {
	'x-jfrog-event-auth': createHmac('sha256', secret)
		.update(rawBody)
		.digest('hex'),
};
const signature = 'x-jfrog-event-auth';
it('verifies original bytes and rejects missing, duplicate or tampered signatures', async () => {
	expect(match({ headers, body: rawBody })).toBe(true);
	expect(webhookContract.eventName({ headers, rawBody })).toBe(
		'events.receive',
	);
	expect(await webhookContract.verify({ headers, rawBody }, secret)).toBe(true);
	expect(
		await webhookContract.verify({ headers, rawBody: rawBody + ' ' }, secret),
	).toBe(false);
	expect(await webhookContract.verify({ headers, rawBody }, 'wrong')).toBe(
		false,
	);
	expect(await webhookContract.verify({ headers: {}, rawBody }, secret)).toBe(
		false,
	);
	expect(
		await webhookContract.verify(
			{
				headers: { ...headers, [signature.toUpperCase()]: 'duplicate' },
				rawBody,
			},
			secret,
		),
	).toBe(false);
});
it('routes authenticated metadata only to the owning account', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'jfrog');
		const after = jest.fn();
		const before = jest.fn((ctx, args) => ({ ctx, args }));
		const app = createCorsair({
			plugins: [
				jfrog({ webhookHooks: { events: { receive: { before, after } } } }),
			],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.jfrog.keys.issue_new_dek();
		await app.jfrog.keys.set_webhook_signature(secret);
		await processWebhook(app, headers, rawBody + ' ');
		expect(before).not.toHaveBeenCalled();
		const result = await processWebhook(app, headers, rawBody);
		expect(result.response).toMatchObject({ success: true });
		expect(after.mock.calls.at(-1)?.[1]).toMatchObject({
			success: true,
			data: expected,
		});
		expect(before).toHaveBeenCalledTimes(1);
		expect(before.mock.calls[0]?.[1].payload).toEqual(expected);
		expect(JSON.stringify(result.response)).not.toContain('private');
	} finally {
		cleanup();
	}
});
it('rejects plaintext token mode', () =>
	expect(
		webhookContract.verify(
			{ headers: { 'x-jfrog-event-auth': secret }, rawBody },
			secret,
		),
	).toBe(false));

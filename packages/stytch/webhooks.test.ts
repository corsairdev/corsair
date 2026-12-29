import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { stytch } from './index';
import { match, webhookContract } from './webhooks';

const expected = {
	id: 'member-test-12',
	event_id: 'event-test-12',
	object_type: 'member',
	action: 'UPDATE' as const,
	source: 'DIRECT',
	timestamp: '2026-12-10T20:03:14.123456789Z',
};
const rawBody = JSON.stringify(
	Array.isArray(expected)
		? expected.map((e) => ({ ...e, details: 'private' }))
		: { ...expected, data: [{ private: 'content' }] },
	null,
	2,
);
const key = randomBytes(32),
	secret = 'whsec_' + key.toString('base64');
function signed(ts: string) {
	const signature = createHmac('sha256', key)
		.update('msg_test.' + ts + '.' + rawBody)
		.digest('base64');
	return {
		'svix-signature':
			'v1,' + Buffer.alloc(32).toString('base64') + ' v1,' + signature,
		'svix-id': 'msg_test',
		'svix-timestamp': ts,
	};
}
const headers = signed(String(Math.floor(Date.now() / 1000)));
const signature = 'svix-signature';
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
		await createIntegrationAndAccount(db, 'stytch');
		const after = jest.fn();
		const before = jest.fn((ctx, args) => ({ ctx, args }));
		const app = createCorsair({
			plugins: [
				stytch({ webhookHooks: { events: { receive: { before, after } } } }),
			],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.stytch.keys.issue_new_dek();
		await app.stytch.keys.set_webhook_signature(secret);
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
it.each([-301, 301])(
	'rejects a valid signature outside the window by %s seconds',
	(seconds) => {
		expect(
			webhookContract.verify(
				{
					headers: signed(String(Math.floor(Date.now() / 1000) + seconds)),
					rawBody,
				},
				secret,
			),
		).toBe(false);
	},
);

it('keeps a refused preflight when the signature enters the time window', async () => {
	const { db, cleanup } = createTestDatabase();
	const before = jest.fn((ctx, args) => ({ ctx, args })),
		after = jest.fn();
	try {
		await createIntegrationAndAccount(db, 'stytch');
		const app = createCorsair({
			plugins: [
				stytch({ webhookHooks: { events: { receive: { before, after } } } }),
			],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.stytch.keys.issue_new_dek();
		await app.stytch.keys.set_webhook_signature(secret);
		const ts = Math.floor(Date.now() / 1000) + 301;
		const sig = signed(String(ts));
		const now = jest
			.spyOn(Date, 'now')
			.mockReturnValueOnce(ts * 1000 - 300001)
			.mockReturnValue(ts * 1000 - 300000);
		const result = await app.stytch.webhooks.events.receive.handler({
			rawBody,
			headers: sig,
			payload: expected,
		});
		now.mockRestore();
		expect(result).toMatchObject({ success: false, statusCode: 401 });
		expect(before).not.toHaveBeenCalled();
		expect(after).not.toHaveBeenCalled();
	} finally {
		jest.restoreAllMocks();
		cleanup();
	}
});

import { randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { ideogram } from './index';
import { match, webhookContract } from './webhooks';

const expected = {
	generation_id: 'sample_job',
	created: '2026-12-10T20:03:14Z',
};
const rawBody = JSON.stringify(
	Array.isArray(expected)
		? expected.map((e) => ({ ...e, details: 'private' }))
		: { ...(expected as object), data: [{ private: 'content' }] },
	null,
	2,
);

import { createHash, generateKeyPairSync, sign } from 'node:crypto';

const pair = generateKeyPairSync('ed25519');
const secret = 'expected_user';
const keys = [pair.publicKey.export({ format: 'jwk' })];
function signed(ts: string) {
	const message = [
		expected.generation_id,
		secret,
		ts,
		createHash('sha256').update(rawBody).digest('hex'),
	].join('\n');
	return {
		'x-ideogram-webhook-user-id': secret,
		'x-ideogram-webhook-generation-id': expected.generation_id,
		'x-ideogram-webhook-timestamp': ts,
		'x-ideogram-webhook-key-id': 'hint',
		'x-ideogram-webhook-signature': sign(
			null,
			Buffer.from(message),
			pair.privateKey,
		).toString('hex'),
	};
}
const headers = signed(String(Math.floor(Date.now() / 1000)));
beforeEach(() => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({ keys }));
});
const signature = 'x-ideogram-webhook-signature';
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
		await createIntegrationAndAccount(db, 'ideogram');
		const after = jest.fn();
		const before = jest.fn((ctx, args) => ({ ctx, args }));
		const app = createCorsair({
			plugins: [
				ideogram({ webhookHooks: { events: { receive: { before, after } } } }),
			],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.ideogram.keys.issue_new_dek();
		await app.ideogram.keys.set_webhook_signature(secret);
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
it('refreshes the public key set on rotation and refuses stale timestamps', async () => {
	expect(await webhookContract.verify({ headers, rawBody }, secret)).toBe(true);
	const rotated = generateKeyPairSync('ed25519');
	const ts = headers['x-ideogram-webhook-timestamp'];
	const message = [
		expected.generation_id,
		secret,
		ts,
		createHash('sha256').update(rawBody).digest('hex'),
	].join('\n');
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ keys: [rotated.publicKey.export({ format: 'jwk' })] }),
		);
	const next = {
		...headers,
		[signature]: sign(null, Buffer.from(message), rotated.privateKey).toString(
			'hex',
		),
	};
	expect(await webhookContract.verify({ headers: next, rawBody }, secret)).toBe(
		true,
	);
	expect(fetcher).toHaveBeenCalledWith(
		'https://api.ideogram.ai/v1/.well-known/jwks.json',
		{ redirect: 'error', credentials: 'omit', signal: expect.anything() },
	);
	expect(
		await webhookContract.verify(
			{ headers: signed(String(Math.floor(Date.now() / 1000) - 301)), rawBody },
			secret,
		),
	).toBe(false);
});

it('returns a retryable error for a key outage without running hooks or refetching', async () => {
	const { db, cleanup } = createTestDatabase();
	const before = jest.fn((ctx, args) => ({ ctx, args })),
		after = jest.fn();
	try {
		await createIntegrationAndAccount(db, 'ideogram');
		const app = createCorsair({
			plugins: [
				ideogram({ webhookHooks: { events: { receive: { before, after } } } }),
			],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.ideogram.keys.issue_new_dek();
		await app.ideogram.keys.set_webhook_signature(secret);
		const next = generateKeyPairSync('ed25519');
		const message = [
			expected.generation_id,
			secret,
			headers['x-ideogram-webhook-timestamp'],
			createHash('sha256').update(rawBody).digest('hex'),
		].join('\n');
		const sig = {
			...headers,
			[signature]: sign(null, Buffer.from(message), next.privateKey).toString(
				'hex',
			),
		};
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response('private', { status: 503 }));
		const result = await app.ideogram.webhooks.events.receive.handler({
			headers: sig,
			rawBody,
			payload: expected,
		});
		expect(result).toEqual({
			success: false,
			statusCode: 503,
			error: 'Ideogram verification keys unavailable',
		});
		expect(fetcher).toHaveBeenCalledTimes(1);
		expect(before).not.toHaveBeenCalled();
		expect(after).not.toHaveBeenCalled();
	} finally {
		cleanup();
	}
});

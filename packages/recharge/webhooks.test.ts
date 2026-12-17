import { createHash } from 'node:crypto';
import type { RechargeContext } from './index';
import { match, webhooks } from './webhooks';

const raw = JSON.stringify(
	{ charge: { id: 42, email: 'private', address: 'private' } },
	null,
	2,
);
const key = 'test-only';
const sign = (text: string) =>
	createHash('sha256')
		.update(key + text)
		.digest('hex');
const run = (rawBody: string, signature = sign(raw), secret = key) =>
	webhooks.events.receive.handler({ key: secret } as RechargeContext, {
		headers: { 'X-Recharge-Hmac-Sha256': signature },
		rawBody,
		payload: { charge: { id: 7 } },
	});
it('verifies original bytes and returns only resource and ID', async () => {
	expect(
		match({ headers: { 'X-Recharge-Hmac-Sha256': sign(raw) }, body: {} }),
	).toBe(true);
	await expect(run(raw)).resolves.toEqual({
		success: true,
		data: { resource: 'charge', id: 42 },
	});
});
it.each([
	[raw + ' ', sign(raw), key],
	[raw, 'broken', key],
	[raw, sign(raw), 'other'],
	[raw, sign(raw), ''],
	['{', sign('{'), key],
	['{}', sign('{}'), key],
])('rejects unverified or malformed deliveries', async (body, sig, secret) => {
	await expect(run(body, sig, secret)).resolves.toMatchObject({
		success: false,
	});
});

it('accepts a signed store update and returns only its ID', async () => {
	const delivery = JSON.stringify({ store: { id: 42, email: 'private' } });
	await expect(run(delivery, sign(delivery))).resolves.toEqual({
		success: true,
		data: { resource: 'store', id: 42 },
	});
});

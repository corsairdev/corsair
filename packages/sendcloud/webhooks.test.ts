import { createHmac } from 'node:crypto';
import type { SendcloudContext } from './index';
import { match, webhooks } from './webhooks';

const raw = JSON.stringify(
	{
		action: 'return_created',
		timestamp: 42,
		charge: { id: 42, email: 'private', address: 'private' },
	},
	null,
	2,
);
const key = 'test-only';
const sign = (text: string) =>
	createHmac('sha256', key).update(text).digest('hex');
const run = (rawBody: string, signature = sign(raw), secret = key) =>
	webhooks.events.receive.handler({ key: secret } as SendcloudContext, {
		headers: { 'Sendcloud-Signature': signature },
		rawBody,
		payload: { charge: { id: 7 } },
	});
it('verifies original bytes and returns only action and timestamp', async () => {
	expect(
		match({ headers: { 'Sendcloud-Signature': sign(raw) }, body: {} }),
	).toBe(true);
	await expect(run(raw)).resolves.toEqual({
		success: true,
		data: { action: 'return_created', timestamp: 42 },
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

it('authenticates setup tests without requiring an event timestamp', async () => {
	const test = JSON.stringify({ action: 'test_webhook' });
	await expect(run(test, sign(test))).resolves.toEqual({
		success: true,
		data: { action: 'test_webhook' },
	});
	await expect(run(test, sign(raw))).resolves.toMatchObject({ success: false });
});

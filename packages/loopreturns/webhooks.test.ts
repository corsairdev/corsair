import { createHmac } from 'node:crypto';
import type { LoopReturnsContext } from './index';
import { match, webhooks } from './webhooks';

const raw = JSON.stringify(
	{
		topic: 'return',
		trigger: 'return.created',
		charge: { id: 42, email: 'private', address: 'private' },
	},
	null,
	2,
);
const key = 'test-only';
const sign = (text: string) =>
	createHmac('sha256', key).update(text).digest('base64');
const run = (rawBody: string, signature = sign(raw), secret = key) =>
	webhooks.events.receive.handler({ key: secret } as LoopReturnsContext, {
		headers: { 'X-Loop-Signature': signature },
		rawBody,
		payload: { charge: { id: 7 } },
	});
it('verifies original bytes and returns only topic and trigger', async () => {
	expect(match({ headers: { 'X-Loop-Signature': sign(raw) }, body: {} })).toBe(
		true,
	);
	await expect(run(raw)).resolves.toEqual({
		success: true,
		data: { topic: 'return', trigger: 'return.created' },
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

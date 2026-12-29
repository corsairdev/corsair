import { createHmac } from 'node:crypto';
import type { EasyPostContext } from './index';
import { match, webhooks } from './webhooks';

const raw = JSON.stringify(
	{
		id: 'evt_sample',
		description: 'tracker.updated',
		mode: 'test',
		charge: { id: 42, email: 'private', address: 'private' },
	},
	null,
	2,
);
const key = 'téster';
const sign = (text: string) =>
	'hmac-sha256-hex=' +
	createHmac('sha256', key.normalize('NFKD')).update(text).digest('hex');
const run = (rawBody: string, signature = sign(raw), secret = key) =>
	webhooks.events.receive.handler({ key: secret } as EasyPostContext, {
		headers: { 'X-Hmac-Signature': signature },
		rawBody,
		payload: { charge: { id: 7 } },
	});
it('verifies original bytes and returns only event metadata', async () => {
	expect(match({ headers: { 'X-Hmac-Signature': sign(raw) }, body: {} })).toBe(
		true,
	);
	await expect(run(raw)).resolves.toEqual({
		success: true,
		data: { id: 'evt_sample', description: 'tracker.updated', mode: 'test' },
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

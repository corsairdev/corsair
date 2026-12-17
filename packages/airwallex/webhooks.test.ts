import { createHmac, randomBytes } from 'node:crypto';
import { webhooks } from './webhooks';

const key = randomBytes(32).toString('hex');
const raw = JSON.stringify({
	...{
		id: 'evt_sample',
		name: 'payment_attempt.authorized',
		created_at: '2026-01-01T00:00:00+0000',
		data: { value: 'untrusted' },
	},
	private: 'untrusted',
});
function sign(body: string, secret: string, time = Date.now()) {
	const ts = String(time);
	return {
		'x-timestamp': ts,
		'x-signature': createHmac('sha256', secret)
			.update(ts + body)
			.digest('hex'),
	};
}
const run = (headers: Record<string, string>, rawBody = raw) =>
	webhooks.events.receive.handler(
		{ key } as never,
		{ headers, rawBody, payload: {} } as never,
	);
it('verifies raw deliveries, strips content and rejects substitution', async () => {
	const headers = sign(raw, key);
	const result = await run(headers);
	expect(result).toMatchObject({ success: true });
	expect(JSON.stringify(result)).not.toContain('untrusted');
	expect(await run({})).toMatchObject({ success: false });
	expect(await run(sign(raw, 'different'))).toMatchObject({ success: false });
	expect(await run(headers, raw + ' ')).toMatchObject({ success: false });
	expect(await run(sign(raw, key, Date.now() - 86400000))).toMatchObject({
		success: false,
	});
	expect(await run(sign('{}', key), '{}')).toMatchObject({ success: false });
});

import { randomBytes } from 'node:crypto';
import { webhooks } from './webhooks';

const key = randomBytes(32).toString('hex');
const raw = JSON.stringify({
	...{
		event: 'payment.capture',
		created: '2026-04-01T00:00:00Z',
		data: { payment_id: 'py-sample', private: 'untrusted' },
	},
	private: 'untrusted',
});
function sign(_body: string, secret: string) {
	return { 'x-callback-token': secret };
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
	expect(await run(headers, 'invalid')).toMatchObject({ success: false });

	expect(await run(sign('{}', key), '{}')).toMatchObject({ success: false });
});

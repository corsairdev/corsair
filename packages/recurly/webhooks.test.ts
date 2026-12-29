import { createHmac, randomBytes } from 'node:crypto';
import { webhooks } from './webhooks';

const key = randomBytes(32).toString('hex');
const raw = JSON.stringify({
	...{
		object_type: 'account',
		event_type: 'created',
		event_time: '2026-01-01T00:00:00Z',
	},
	private: 'untrusted',
});
function sign(body: string, secret: string, time = Date.now()) {
	const ts = time;
	return {
		'Recurly-Signature':
			ts +
			',' +
			createHmac('sha256', secret)
				.update(ts + '.' + body)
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

it('uses the signed 13-digit millisecond timestamp and a five-minute window', async () => {
	const now = 1797510000123;
	const clock = jest.spyOn(Date, 'now').mockReturnValue(now);
	try {
		const headers = sign(raw, key, now);
		expect(headers['Recurly-Signature']).toMatch(/^1797510000123,/);
		expect(await run(headers)).toMatchObject({ success: true });
		for (const offset of [-300000, 300000])
			expect(await run(sign(raw, key, now + offset))).toMatchObject({
				success: true,
			});
		for (const ts of [Math.floor(now / 1000), now - 300001, now + 300001])
			expect(await run(sign(raw, key, ts))).toMatchObject({ success: false });
	} finally {
		clock.mockRestore();
	}
});

import { createHmac, randomBytes } from 'node:crypto';
import { match, webhooks } from './webhooks';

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

it('trusts only the Hub verification flag and still requires a valid raw event', async () => {
	const deliver = (
		hubVerified: boolean,
		rawBody: string,
		timestamp = String(Date.now()),
	) =>
		webhooks.events.receive.handler({} as never, {
			headers: { hubVerified: 'true', 'x-timestamp': timestamp },
			hubVerified,
			rawBody,
			payload: {},
		});
	await expect(deliver(true, raw)).resolves.toMatchObject({ success: true });
	await expect(
		deliver(true, raw, String(Date.now() - 86400000)),
	).resolves.toMatchObject({ success: false });
	await expect(deliver(true, raw, '')).resolves.toMatchObject({
		success: false,
	});
	await expect(deliver(false, raw)).resolves.toMatchObject({ success: false });
	await expect(deliver(true, '{}')).resolves.toMatchObject({ success: false });
	await expect(deliver(true, '')).resolves.toMatchObject({ success: false });
});

it('does not claim an unrelated signature header', () => {
	expect(match({ headers: { 'x-signature': 'other' }, body: {} })).toBe(false);
	expect(match({ headers: sign(raw, key), body: JSON.parse(raw) })).toBe(true);
});

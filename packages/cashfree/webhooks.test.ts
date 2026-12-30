import { createHmac, randomBytes } from 'node:crypto';
import { match, webhooks } from './webhooks';

const key = randomBytes(32).toString('hex');
const raw = JSON.stringify({
	...{
		type: 'PAYMENT_SUCCESS_WEBHOOK',
		event_time: '2026-01-01T00:00:00Z',
		data: { details: 'untrusted' },
	},
	private: 'untrusted',
});
function sign(body: string, secret: string, time = Date.now()) {
	const ts = String(time);
	return {
		'x-webhook-timestamp': ts,
		'x-webhook-signature': createHmac('sha256', secret)
			.update(ts + body)
			.digest('base64'),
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
			headers: { hubVerified: 'true', 'x-webhook-timestamp': timestamp },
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

it('leaves Daily events with shared headers for the next matcher', () => {
	const headers = sign(raw, key);
	expect(match({ headers, body: raw })).toBe(true);
	expect(match({ headers, body: JSON.parse(raw) })).toBe(true);
	expect(match({ headers, body: '{' })).toBe(false);
	const other = { type: 'meeting.started', event_ts: 1708526033, payload: {} };
	expect(match({ headers, body: other })).toBe(false);
	expect(match({ headers, body: JSON.stringify(other) })).toBe(false);
});

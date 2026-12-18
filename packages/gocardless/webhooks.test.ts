import { createHmac, randomBytes } from 'node:crypto';
import { match, webhooks } from './webhooks';

const key = randomBytes(32).toString('hex');
const raw = JSON.stringify({
	...{
		events: [
			{
				id: 'EV1',
				links: { payment: 'PM1', mandate: 'MD1', other: 'untrusted' },
				resource_type: 'payments',
				action: 'confirmed',
				details: { content: 'untrusted' },
			},
		],
	},
	private: 'untrusted',
});
function sign(body: string, secret: string) {
	return {
		'Webhook-Signature': createHmac('sha256', secret)
			.update(body)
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
	expect(result).toMatchObject({
		success: true,
		data: { events: [{ links: { payment: 'PM1', mandate: 'MD1' } }] },
	});
	expect(JSON.stringify(result)).not.toContain('untrusted');
	expect(await run({})).toMatchObject({ success: false });
	expect(await run(sign(raw, 'different'))).toMatchObject({ success: false });
	expect(await run(headers, raw + ' ')).toMatchObject({ success: false });

	expect(await run(sign('{}', key), '{}')).toMatchObject({ success: false });
});

it('trusts only the Hub verification flag and still requires a valid raw event', async () => {
	const deliver = (hubVerified: boolean, rawBody: string) =>
		webhooks.events.receive.handler({} as never, {
			headers: { hubVerified: 'true' },
			hubVerified,
			rawBody,
			payload: {},
		});
	await expect(deliver(true, raw)).resolves.toMatchObject({ success: true });
	await expect(deliver(false, raw)).resolves.toMatchObject({ success: false });
	await expect(deliver(true, '{}')).resolves.toMatchObject({ success: false });
	await expect(deliver(true, '')).resolves.toMatchObject({ success: false });
});

it('leaves Loops events with shared headers for the next matcher', () => {
	const headers = sign(raw, key);
	expect(match({ headers, body: raw })).toBe(true);
	expect(match({ headers, body: JSON.parse(raw) })).toBe(true);
	expect(match({ headers, body: '{' })).toBe(false);
	const other = { eventName: 'contact.created', data: {} };
	expect(match({ headers, body: other })).toBe(false);
	expect(match({ headers, body: JSON.stringify(other) })).toBe(false);
});

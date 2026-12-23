import { createHmac, randomBytes } from 'node:crypto';
import { webhooks } from './webhooks';

const key = randomBytes(32).toString('hex');
const raw = JSON.stringify({
	...{
		id: 'sample',
		type: 'invoice.issued',
		created_at: '2026-01-01T00:00:00Z',
	},
	private: 'untrusted',
});
function sign(body: string, secret: string, time = Date.now()) {
	const ts = new Date(time).toISOString();
	return {
		'X-Orb-Timestamp': ts,
		'X-Orb-Signature':
			'v1=' +
			createHmac('sha256', secret)
				.update('v1:' + ts + ':' + body)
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

it('accepts either signing key during an Orb secret rotation', async () => {
	const time = Date.now();
	const headers = sign(raw, key, time);
	const valid = headers['X-Orb-Signature'];
	const other = sign(raw, 'other', time)['X-Orb-Signature'];
	for (const pair of [
		[valid, other],
		[other, valid],
	]) {
		expect(
			await run({ ...headers, 'X-Orb-Signature': pair.join(' ') }),
		).toMatchObject({ success: true });
	}
	expect(
		await run({
			...headers,
			'X-Orb-Signature': other + ' ' + valid.replace('v1=', 'v2='),
		}),
	).toMatchObject({ success: false });
});

it('trusts only authenticated Hub deliveries and still validates their raw events', async () => {
	const deliver = (rawBody: string, hubVerified: boolean) =>
		webhooks.events.receive.handler(
			{ key: '' } as never,
			{
				headers: { hubVerified: 'true' },
				rawBody,
				payload: {},
				hubVerified,
			} as never,
		);
	expect(await deliver(raw, false)).toMatchObject({ success: false });
	expect(await deliver(raw, true)).toMatchObject({ success: true });
	expect(await deliver('{}', true)).toMatchObject({ success: false });
	expect(await deliver('', true)).toMatchObject({ success: false });
});

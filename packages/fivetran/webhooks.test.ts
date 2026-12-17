import { createHmac } from 'node:crypto';
import { webhooks } from './webhooks';

const receive = webhooks.events.receive;
const event = { event: 'sync_end', created: '2026-01-01T00:00:00Z' };
const raw = JSON.stringify(
	{ ...event, connector_name: 'private', data: { value: 'private' } },
	null,
	2,
);
const key = 'fixture';
const signature = createHmac('sha256', key).update(raw).digest('hex');
const header = 'X-Fivetran-Signature-256';
function verify(
	rawBody: string,
	headers: Record<string, string>,
	secret = key,
) {
	return receive.handler(
		{ key: secret } as Parameters<typeof receive.handler>[0],
		{ headers, rawBody, payload: { ...event, event: 'forged' } } as Parameters<
			typeof receive.handler
		>[1],
	);
}
it('uses only signed bytes and exposes event metadata', async () => {
	await expect(
		verify(raw, { [header]: signature.toUpperCase() }),
	).resolves.toEqual({ success: true, data: event });
});
it('rejects modified or ambiguous deliveries', async () => {
	for (const result of [
		verify(raw + ' ', { [header]: signature }),
		verify(raw, {}),
		verify(raw, { [header]: signature }, 'wrong'),
		verify(raw, { [header]: signature, [header.toLowerCase()]: signature }),
	])
		await expect(result).resolves.toMatchObject({ success: false });
});

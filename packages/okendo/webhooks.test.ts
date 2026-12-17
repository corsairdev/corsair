import { createHmac } from 'node:crypto';
import type { OkendoContext } from './index';
import { webhooks } from './webhooks';

const raw = JSON.stringify({
	resourceType: 'review',
	topic: 'create',
	sequenceNumber: '42',
	resource: { subscriberId: 'merchant', email: 'private' },
});
const secret = Buffer.alloc(24, 4);
const now = String(Math.floor(Date.now() / 1000));
function run(body = raw, owner = 'merchant', time = now, signedBody = raw) {
	const sig = createHmac('sha256', secret)
		.update('msg_id.' + time + '.' + signedBody)
		.digest('base64');
	return webhooks.events.receive.handler(
		{ key: owner + '\nwhsec_' + secret.toString('base64') } as OkendoContext,
		{
			headers: {
				'svix-id': 'msg_id',
				'svix-signature': 'v1,' + sig,
				'svix-timestamp': time,
			},
			rawBody: body,
			payload: {},
		},
	);
}
it('authenticates raw events and strips customer data', async () => {
	await expect(run()).resolves.toEqual({
		success: true,
		data: {
			resourceType: 'review',
			topic: 'create',
			sequenceNumber: '42',
			messageId: 'msg_id',
		},
	});
});
it.each([
	[raw + ' ', 'merchant', now],
	[raw, 'other', now],
	[raw, 'merchant', '1000000000'],
])('rejects invalid deliveries', async (body, owner, time) => {
	await expect(run(body, owner, time)).resolves.toMatchObject({
		success: false,
	});
});

it.each(['create', 'update', 'delete'])(
	'accepts a signed loyalty_customer %s without subscriberId',
	async (topic) => {
		const event = {
			resourceType: 'loyalty_customer',
			topic,
			sequenceNumber: '43',
		};
		const body = JSON.stringify({
			...event,
			resource: { loyaltyCustomerId: 'private' },
		});
		await expect(run(body, 'merchant', now, body)).resolves.toEqual({
			success: true,
			data: { ...event, messageId: 'msg_id' },
		});
	},
);

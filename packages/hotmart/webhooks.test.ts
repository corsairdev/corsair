import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { hotmart } from './index';
import { webhookContract, webhookSchemas } from './webhooks';

// Every version 2.0.0 example in Hotmart's webhook reference.
const examples: { event: string }[] = JSON.parse(
	readFileSync(join(__dirname, 'webhooks', 'examples.json'), 'utf8'),
);
const hottok = 'a1b2c3d4e5f6-hottok';
const request = (body: object, token: string | undefined = hottok) => ({
	headers: token ? { 'X-HOTMART-HOTTOK': token } : {},
	rawBody: JSON.stringify(body),
	url: 'https://example.org/hook',
	query: {},
});

it.each(examples.map((body) => [body.event, body] as const))(
	'accepts and names %s',
	async (_, body) => {
		expect(await webhookContract.verify(request(body), hottok)).toBe(true);
		const name = webhookContract.eventName(request(body));
		expect(name).toBeTruthy();
		expect(Object.keys(webhookSchemas)).toContain(name);
	},
);

it('refuses a wrong, missing or empty hottok', async () => {
	const body = examples[0]!;
	expect(await webhookContract.verify(request(body, 'wrong'), hottok)).toBe(
		false,
	);
	expect(await webhookContract.verify(request(body, ''), hottok)).toBe(false);
	expect(await webhookContract.verify(request(body), '')).toBe(false);
});

it('gives hooks codes and IDs, not buyer details, and only after checking the hottok', async () => {
	const before = jest.fn((ctx, args) => ({ ctx, args, continue: true }));
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			hotmart({
				webhookSecret: hottok,
				webhookHooks: { purchase: { approved: { before, after } } },
			}),
		],
	});
	const body = examples.find((e) => e.event === 'PURCHASE_APPROVED')!;
	const forged = request(body, 'wrong');
	await processWebhook(app, forged.headers, forged.rawBody);
	expect(before).not.toHaveBeenCalled();

	const real = request(body);
	const { response } = await processWebhook(app, real.headers, real.rawBody);
	expect(response).toMatchObject({ success: true });
	expect(after.mock.calls[0]?.[1]).toMatchObject({
		data: {
			event: 'PURCHASE_APPROVED',
			eventId: '1234567890123456789',
			transaction: 'HP02316330308193',
			productId: 213344,
			offerCode: 'n82b9jqz',
			subscriberCode: '12133421',
			planId: 711459,
		},
	});
	expect(after).toHaveBeenCalledTimes(1);
	expect(JSON.stringify(after.mock.calls[0]?.[1])).not.toContain(
		'buyer@email.com',
	);
	expect(before).toHaveBeenCalledTimes(1);
	const seen = before.mock.calls[0]?.[1] as { headers: object };
	expect(Object.keys(seen.headers)).not.toContain('X-HOTMART-HOTTOK');
	expect(JSON.stringify(seen)).not.toMatch(/hottok/i);
});

it('names events by their place in the webhook tree', () => {
	const named = (event: string) =>
		webhookContract.eventName(request({ id: '1', event, data: {} }));
	expect(named('PURCHASE_APPROVED')).toBe('purchase.approved');
	expect(named('SUBSCRIPTION_CANCELLATION')).toBe('subscription.canceled');
	expect(named('CLUB_MODULE_COMPLETED')).toBe('club.moduleCompleted');
});

it('leaves an event it does not know unnamed', () => {
	expect(
		webhookContract.eventName(
			request({ id: '1', event: 'SOMETHING_NEW', data: {} }),
		),
	).toBeNull();
});

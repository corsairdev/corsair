import type { YouCanBookMeContext } from './index';
import { youcanbookme } from './index';

const plugin = youcanbookme();
const accountId = 'testing-account';
const secret = 'mock-shared-secret-with-minimum-length';
const ctx = {
	key: JSON.stringify({ accountId, secret }),
} as YouCanBookMeContext;
const payload = {
	type: 'booking.created',
	bookingId: 'booking-reference',
	email: 'sample@example.com',
};
const headers = {
	'X-YouCanBookMe-Account-Id': accountId,
	'X-YouCanBookMe-Webhook-Secret': secret,
};
const handler = plugin.webhooks!.bookings.created.handler;

it('routes a configured authenticated request and masks booking details', async () => {
	const request = { headers, body: JSON.stringify(payload) };
	expect(plugin.pluginWebhookMatcher?.(request)).toBe(true);
	expect(plugin.pluginTenantWebhookMatcher?.(request)).toEqual({
		linkType: 'account_id',
		externalId: accountId,
	});
	await expect(handler(ctx, { headers, payload })).resolves.toEqual({
		success: true,
		data: { type: 'booking.created', bookingId: 'booking-reference' },
	});
});

it('refuses another account, another secret, and missing headers', async () => {
	for (const invalid of [
		{ ...headers, 'X-YouCanBookMe-Account-Id': 'different-account' },
		{
			...headers,
			'X-YouCanBookMe-Webhook-Secret':
				'another-mock-secret-with-minimum-length',
		},
		{},
	])
		await expect(
			handler(ctx, { headers: invalid, payload }),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
});

it('accepts a valid event from an authenticated Hub delivery', async () => {
	await expect(
		handler({ ...ctx, key: '' }, { payload, headers: {}, hubVerified: true }),
	).resolves.toMatchObject({ success: true });
});

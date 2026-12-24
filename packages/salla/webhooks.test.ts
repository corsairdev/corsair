import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { salla } from './index';
import { webhookContract, webhookSchemas } from './webhooks';

// Salla's published customer.login example. The signature was made outside this package
// with Python's hmac module, in the format of Salla's Node and PHP samples.
const secret = 'a-long-random-value';
const rawBody = `{"event":"customer.login","merchant":1305146709,"created_at":"Tue Jan 25 2022 12:36:49 GMT+0300","data":{"id":225167971,"first_name":"User","last_name":"Mohammed","mobile":555555555,"mobile_code":"+966","email":"test@gmail.com","urls":{"customer":"https://salla.sa/dev-wofftr4xsra5xtlv/profile","admin":"https://s.salla.sa/customers/l7mYBdgXA9xJwWZRZK8WD42GNkZbjvRO"},"avatar":"https://i.ibb.co/jyqRQfQ/avatar-male.webp","gender":"female","birthday":{"date":"1997-06-03 00:00:00.000000","timezone_type":3,"timezone":"Asia/Riyadh"},"city":"الرياض","country":"السعودية","country_code":"SA","currency":"AED","location":"14","updated_at":{"date":"2022-01-24 14:26:55.000000","timezone_type":3,"timezone":"Asia/Riyadh"},"groups":[],"source":{"device":"desktop","user-agent":"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36","ip":"127.0.0.1"},"is_notifications_enabled":true}}`;
const signature =
	'77744c52173edc8ce37c3104f229a616e78e747ba875f3c679608740e79827c4';
const request = (value: string | undefined = signature, body = rawBody) => ({
	url: 'https://example.org/hook',
	query: {},
	rawBody: body,
	headers: {
		'x-salla-signature': value,
		'x-salla-security-strategy': 'Signature',
	},
});

it('accepts a signed event and names it', () => {
	expect(webhookContract.verify(request(), secret)).toBe(true);
	expect(webhookContract.verify(request(signature.toUpperCase()), secret)).toBe(
		true,
	);
	expect(webhookContract.eventName(request())).toBe('customers.login');
});
it('refuses changed bodies, other secrets and other signatures', () => {
	expect(
		webhookContract.verify(request(signature, rawBody + ' '), secret),
	).toBe(false);
	expect(webhookContract.verify(request(), 'other')).toBe(false);
	expect(webhookContract.verify(request(), '')).toBe(false);
	for (const bad of ['', 'abc', secret, '0'.repeat(64)])
		expect(webhookContract.verify(request(bad), secret)).toBe(false);
});
it('does not know the event that carries a login code', () => {
	const body = '{"event":"customer.otp.request","merchant":1,"data":{}}';
	expect(webhookContract.eventName(request(signature, body))).toBeNull();
});
it('gives a hook IDs and no customer details', async () => {
	const before = jest.fn(async (ctx, args) => ({ ctx, args, continue: true }));
	const after = jest.fn();
	const client = createCorsair({
		plugins: [
			salla({
				webhookSecret: secret,
				webhookHooks: { customers: { login: { before, after } } },
			}),
		],
	});
	const { headers } = request();
	const { response } = await processWebhook(client, headers, rawBody);
	expect(response?.success).toBe(true);
	expect(after.mock.calls[0][1].data).toEqual({
		event: 'customer.login',
		merchantId: 1305146709,
		createdAt: 'Tue Jan 25 2022 12:36:49 GMT+0300',
		resourceId: 225167971,
	});
	const { payload } = before.mock.calls[0]![1];
	expect(payload).toEqual(JSON.parse(rawBody));
	expect(webhookSchemas['customers.login'].payload.parse(payload)).toEqual(
		payload,
	);
	await processWebhook(client, headers, rawBody + ' ');
	expect(before).toHaveBeenCalledTimes(1);
	expect(after).toHaveBeenCalledTimes(1);
});

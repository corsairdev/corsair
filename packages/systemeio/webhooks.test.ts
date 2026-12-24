import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { systemeio } from './index';
import { webhookContract as contract } from './webhooks';

const secret = randomBytes(24).toString('hex');
it('checks the raw message HMAC and gives hooks only IDs', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			systemeio({
				webhookSecret: secret,
				webhookHooks: { contact: { created: { after } } },
			}),
		],
	});
	const rawBody =
		'{ "contact": { "id": 12345, "email": "email@example.com" } }';
	// https://developer.systeme.io/docs/webhooks specifies lowercase hex over the exact bytes.
	const headers = {
		'X-Webhook-Event': 'CONTACT_CREATED',
		'X-Webhook-Message-Id': '01HV1F3DSF72G1RJWRFBSKY550',
		'X-Webhook-Signature': createHmac('sha256', secret)
			.update(Buffer.from(rawBody))
			.digest('hex'),
	};
	const req = { headers, rawBody, url: 'https://example.org/hook', query: {} };
	expect(await contract.verify(req, secret)).toBe(true);
	expect(
		await contract.verify({ ...req, rawBody: rawBody + ' ' }, secret),
	).toBe(false);
	expect(contract.eventName(req)).toBe('contact.created');
	const result = await processWebhook(app, headers, rawBody);
	expect(result.response).toMatchObject({ success: true });
	expect(after.mock.calls[0]?.[1]).toMatchObject({
		data: { contactId: 12345, messageId: headers['X-Webhook-Message-Id'] },
	});
	expect(JSON.stringify(result.response)).not.toContain('email');
	expect(after).toHaveBeenCalledTimes(1);
});
it('reuses a healthy receiver and never removes another integration', async () => {
	const target = 'https://example.org/inbox';
	const ctx = { key: JSON.stringify({ key: secret }) };
	const req = { target, secret, resource: '' };
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('unexpected call'));
	try {
		const other = { name: 'Other', id: 'other', url: target };
		mock
			.mockResolvedValueOnce(Response.json({ items: [other] }))
			.mockResolvedValueOnce(Response.json({ id: 'ours' }));
		const current = await contract.subscribe!(ctx, req);
		expect(current.vendorId).toBe('ours');
		const body = JSON.parse(String(mock.mock.calls[1]?.[1]?.body));
		expect(body.subscriptions).toHaveLength(8);
		const items = [other, { ...body, id: 'ours' }];
		mock.mockResolvedValueOnce(Response.json({ items }));
		expect(await contract.subscribe!(ctx, { ...req, current })).toEqual(
			current,
		);
		mock.mockResolvedValueOnce(Response.json({ items }));
		await contract.unsubscribe!(ctx, { vendorId: 'other', resource: '' });
		expect(mock).toHaveBeenCalledTimes(4);
		mock
			.mockResolvedValueOnce(Response.json({ items }))
			.mockResolvedValueOnce(new Response(null, { status: 204 }));
		await contract.unsubscribe!(ctx, { ...current, resource: '' });
		expect(mock.mock.calls.at(-1)?.[1]?.method).toBe('DELETE');
	} finally {
		mock.mockRestore();
	}
});

import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { plane } from './index';
import { webhookContract as contract } from './webhooks';

const secret = randomBytes(24).toString('hex');
it('routes signed v2 events by the original bytes', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			plane({
				webhookSecret: secret,
				webhookHooks: { workItem: { created: { after } } },
			}),
		],
	});
	const rawBody = JSON.stringify({
		event: 'workitem.created',
		version: 'v2',
		entity_id: 'abc',
		event_id: 'delivery',
		data: { name: 'private title' },
	});
	// https://developers.plane.so/dev-tools/intro-webhooks
	const headers = {
		'x-plane-signature': createHmac('sha256', secret)
			.update(Buffer.from(rawBody))
			.digest('hex'),
	};
	const req = {
		headers,
		rawBody,
		query: {},
		url: 'https://example.org/receiver',
	};
	expect(await contract.verify(req, secret)).toBe(true);
	expect(
		await contract.verify({ ...req, rawBody: rawBody + ' ' }, secret),
	).toBe(false);
	expect(contract.eventName(req)).toBe('workItem.created');
	await processWebhook(app, headers, rawBody);
	expect(after.mock.calls[0]?.[1].data).toEqual({
		kind: 'workitem.created',
		entityId: 'abc',
		eventId: 'delivery',
	});
});
it('creates and reuses a v2 hook and removes only its own registration', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('unexpected request'));
	const key = JSON.stringify({ key: secret, baseUrl: 'https://app.plane.so' });
	const req = {
		target: 'https://example.org/hook',
		secret,
		resource: 'engineering',
	};
	try {
		mock
			.mockResolvedValueOnce(Response.json({ data: [], next: null }))
			.mockResolvedValueOnce(Response.json({ id: 'hook', secret_key: secret }));
		const current = await contract.subscribe!({ key }, req);
		expect(current.secret).toBe(secret);
		const hook = {
			id: 'hook',
			...JSON.parse(String(mock.mock.calls[1]![1]?.body)),
		};
		expect(hook.scopes).toContain('workitem.created');
		mock.mockResolvedValueOnce(Response.json({ data: [hook] }));
		expect(await contract.subscribe!({ key }, { ...req, current })).toEqual({
			vendorId: 'hook',
		});
		mock.mockResolvedValueOnce(
			Response.json({ data: [{ ...hook, name: 'other' }] }),
		);
		await contract.unsubscribe!(
			{ key },
			{ vendorId: 'hook', resource: 'engineering' },
		);
		expect(mock).toHaveBeenCalledTimes(4);
	} finally {
		mock.mockRestore();
	}
});

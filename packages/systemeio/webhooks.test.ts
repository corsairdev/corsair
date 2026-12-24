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
it('keeps one webhook per address, repairs it, and leaves others alone', async () => {
	const target = 'https://example.org/inbox';
	const ctx = { key: JSON.stringify({ key: secret }) };
	const req = { target, secret: 'first', resource: '' };
	type Hook = { id: string; name: string; url: string; secret?: string };
	// A small stand-in for the vendor's webhooks.
	let hooks: Hook[] = [{ id: 'other', name: 'Other', url: target }];
	let next = 1;
	let stuck = '';
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async (input, init) => {
			const id = new URL(String(input)).pathname.split('/')[3];
			const body = init?.body ? JSON.parse(String(init.body)) : {};
			if (init?.method === 'GET') return Response.json({ items: hooks });
			if (init?.method === 'POST') {
				hooks.push({ id: `h${next++}`, ...body });
				return Response.json({ id: hooks.at(-1)?.id });
			}
			const known = hooks.find((h) => h.id === id);
			if (!known) return new Response('', { status: 404 });
			if (init?.method === 'DELETE') {
				hooks = hooks.filter((h) => h.id !== id);
				return new Response(null, { status: 204 });
			}
			Object.assign(known, body);
			return Response.json({
				...known,
				subscriptions: [{ disabledAt: id === stuck ? '2026-11-04' : null }],
			});
		});
	try {
		const current = await contract.subscribe!(ctx, req);
		expect(current.vendorId).toBe('h1');
		expect(hooks[1]).toMatchObject({ url: target, secret: 'first' });
		// A new secret is applied, even when nothing else looks different.
		hooks[1]!.name = 'Renamed';
		expect(
			await contract.subscribe!(ctx, { ...req, secret: 'second', current }),
		).toEqual(current);
		expect(hooks).toHaveLength(2);
		expect(hooks[1]?.secret).toBe('second');
		const moved = await contract.subscribe!(ctx, {
			...req,
			target: target + '/new',
			current,
		});
		expect(hooks.map((h) => h.id)).toEqual(['other', moved.vendorId]);
		// An event that stays switched off after a save calls for a new webhook.
		stuck = moved.vendorId;
		const fresh = await contract.subscribe!(ctx, {
			...req,
			target: target + '/new',
			current: moved,
		});
		expect(fresh.vendorId).not.toBe(moved.vendorId);
		expect(hooks.map((h) => h.id)).toEqual(['other', fresh.vendorId]);
		hooks[1]!.name = 'Renamed';
		await contract.unsubscribe!(ctx, { ...fresh, resource: '' });
		await contract.unsubscribe!(ctx, { ...fresh, resource: '' });
		expect(hooks.map((h) => h.id)).toEqual(['other']);
	} finally {
		mock.mockRestore();
	}
});

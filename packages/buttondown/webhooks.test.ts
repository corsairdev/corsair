import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { buttondown } from './index';
import { events, webhooks } from './webhooks';

const secret = randomBytes(32).toString('hex');
const plugin = buttondown({ webhookSecret: secret });
const client = createCorsair({ plugins: [plugin] });
const contract = plugin.webhookContract!;
function delivery(event: string) {
	const rawBody = JSON.stringify({
		event_type: event,
		data: {
			newsletter: '13121cd6-0dfc-424c-bb12-988b0a32fcb3',
			subscriber: 'ac79483b-cd28-49c1-982e-8a88e846d7e7',
			email_address: 'private@example.org',
		},
	});
	const headers = {
		['x-buttondown-signature']:
			'sha256=' + createHmac('sha256', secret).update(rawBody).digest('hex'),
	};
	return { rawBody, headers, query: {}, url: 'https://example.org/callback' };
}
it.each(Object.entries(events))(
	'accepts a signed %s and routes it to %s',
	async (event, action) => {
		const req = delivery(event);
		expect(await contract.verify(req, secret)).toBe(true);
		expect(contract.eventName(req)).toBe(action);
		const result = await processWebhook(client, req.headers, req.rawBody);
		expect(result).toMatchObject({
			plugin: 'buttondown',
			action,
			response: { success: true },
		});
		expect(JSON.stringify(result.response)).not.toContain(
			'private@example.org',
		);
	},
);
it('rejects forgeries, malformed JSON, duplicate and missing signature headers', async () => {
	const req = delivery('advertising_slot.inquiry');
	expect(
		await contract.verify({ ...req, rawBody: req.rawBody + ' ' }, secret),
	).toBe(false);
	expect(await contract.verify(req, secret + 'x')).toBe(false);
	expect(await contract.verify(req, '')).toBe(false);
	expect(await contract.verify({ ...req, headers: {} }, secret)).toBe(false);
	expect(
		await contract.verify(
			{
				...req,
				headers: { ...req.headers, 'X-BUTTONDOWN-SIGNATURE': 'other' },
			},
			secret,
		),
	).toBe(false);
	expect(contract.eventName({ ...req, rawBody: '{}' })).toBeNull();
	expect(await contract.verify({ ...req, rawBody: '{' }, secret)).toBe(false);
});
it('accepts an authenticated Hub retry and refuses unsigned direct delivery', async () => {
	const req = delivery('advertising_slot.inquiry');
	const handler = webhooks.advertisingSlot.inquiry.handler;
	const payload = JSON.parse(req.rawBody);
	const attempt = { ...req, headers: {}, payload };
	expect(await handler({ key: secret } as never, attempt)).toMatchObject({
		success: false,
	});
	expect(
		await handler({ key: '' } as never, { ...attempt, hubVerified: true }),
	).toMatchObject({ success: true });
});
it('does not invoke caller hooks with forged requests', async () => {
	const req = delivery('advertising_slot.inquiry');
	const before = jest.fn(async () => ({ continue: false as const }));
	const hooked = createCorsair({
		plugins: [
			buttondown({
				webhookSecret: secret,
				webhookHooks: { advertisingSlot: { inquiry: { before } } } as never,
			}),
		],
	});
	await processWebhook(hooked, req.headers, req.rawBody + ' ');
	expect(before).not.toHaveBeenCalled();
});
it('creates a signed receiver once, repairs it, hides secrets and tolerates removal twice', async () => {
	const target = 'https://example.org/buttondown';
	const receiver = {
		id: 'web_1',
		url: target,
		signing_key: secret,
		status: 'enabled',
		event_types: ['email.created'],
		creation_date: '2026-01-01T00:00:00Z',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('unexpected'));
	const ctx = { key: randomBytes(24).toString('hex') };
	const request = { target, secret, resource: '' };
	try {
		fetch
			.mockResolvedValueOnce(Response.json({ results: [], next: null }))
			.mockResolvedValueOnce(Response.json(receiver, { status: 201 }));
		expect(await contract.subscribe!(ctx, request)).toEqual({
			vendorId: receiver.id,
		});
		expect(JSON.parse(String(fetch.mock.calls[1]?.[1]?.body))).toMatchObject({
			url: target,
			signing_key: secret,
			event_types: Object.keys(events),
		});
		fetch
			.mockResolvedValueOnce(Response.json(receiver))
			.mockResolvedValueOnce(Response.json(receiver));
		await contract.subscribe!(ctx, {
			...request,
			current: { vendorId: receiver.id },
		});
		expect(fetch.mock.calls[3]?.[1]?.method).toBe('PATCH');
		fetch.mockResolvedValueOnce(Response.json(receiver));
		const api = createCorsair({ plugins: [buttondown(ctx)] }).buttondown.api;
		expect(await api.webhooks.get({ id: receiver.id })).not.toHaveProperty(
			'signing_key',
		);
		fetch
			.mockResolvedValueOnce(new Response(null, { status: 204 }))
			.mockResolvedValueOnce(new Response(null, { status: 404 }));
		for (let i = 0; i < 2; i++)
			await contract.unsubscribe!(ctx, { vendorId: receiver.id, resource: '' });
		expect(fetch).toHaveBeenCalledTimes(7);
	} finally {
		fetch.mockRestore();
	}
});

it('does not rotate an independently managed receiver with the same URL', async () => {
	const target = 'https://example.org/buttondown';
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ results: [{ id: 'existing', url: target }], next: null }),
		);
	try {
		await expect(
			contract.subscribe!({ key: 'fixture' }, { target, secret, resource: '' }),
		).rejects.toThrow(/existing Buttondown receiver/);
		expect(wire.mock.calls.map(([, init]) => init?.method)).toEqual(['GET']);
	} finally {
		wire.mockRestore();
	}
});

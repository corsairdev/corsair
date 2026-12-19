import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { flagsmith } from './index';
import { events, webhooks } from './webhooks';

const secret = randomBytes(32).toString('hex');
const plugin = flagsmith({ webhookSecret: secret });
const client = createCorsair({ plugins: [plugin] });
const contract = plugin.webhookContract!;
function delivery(event: string) {
	const rawBody = JSON.stringify(
		event === 'EVALUATED'
			? {
					identity: 'private@example.org',
					traits: [{ trait_key: 'email', trait_value: 'private@example.org' }],
					segments: [],
					flags: [{ enabled: false, environment: 2, feature: { id: 1 } }],
				}
			: {
					created_date: '2020-02-23T17:30:57.006318Z',
					author: { id: 3, email: 'private@example.org' },
					log: 'private@example.org',
					project: { id: 6, name: 'Project name', organisation: 1 },
					environment: null,
					related_object_id: 6,
					related_object_uuid: null,
					related_object_type: event,
				},
	);
	const headers = {
		['x-flagsmith-signature']:
			'' + createHmac('sha256', secret).update(rawBody).digest('hex'),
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
			plugin: 'flagsmith',
			action,
			response: { success: true },
		});
		expect(JSON.stringify(result.response)).not.toContain(
			'private@example.org',
		);
	},
);
it('rejects forgeries, malformed JSON, duplicate and missing signature headers', async () => {
	const req = delivery('FEATURE');
	expect(
		await contract.verify({ ...req, rawBody: req.rawBody + ' ' }, secret),
	).toBe(false);
	expect(await contract.verify(req, secret + 'x')).toBe(false);
	expect(await contract.verify(req, '')).toBe(false);
	expect(await contract.verify({ ...req, headers: {} }, secret)).toBe(false);
	expect(
		await contract.verify(
			{ ...req, headers: { ...req.headers, 'X-FLAGSMITH-SIGNATURE': 'other' } },
			secret,
		),
	).toBe(false);
	expect(contract.eventName({ ...req, rawBody: '{}' })).toBeNull();
	expect(await contract.verify({ ...req, rawBody: '{' }, secret)).toBe(false);
});
it('accepts an authenticated Hub retry and refuses unsigned direct delivery', async () => {
	const req = delivery('FEATURE');
	const handler = webhooks.audit.feature.handler;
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
	const req = delivery('FEATURE');
	const before = jest.fn(async () => ({ continue: false as const }));
	const hooked = createCorsair({
		plugins: [
			flagsmith({
				webhookSecret: secret,
				webhookHooks: { audit: { feature: { before } } } as never,
			}),
		],
	});
	await processWebhook(hooked, req.headers, req.rawBody + ' ');
	expect(before).not.toHaveBeenCalled();
});
it('reconciles a signed organisation audit receiver without exposing its secret', async () => {
	const ctx = { key: randomBytes(24).toString('hex') };
	const target = 'https://example.org/audit';
	const request = { target, secret, resource: '' };
	const item = { id: 7, url: target, enabled: true, secret };
	const org = { count: 1, results: [{ id: 5 }] };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('unexpected'));
	try {
		fetch
			.mockResolvedValueOnce(Response.json(org))
			.mockResolvedValueOnce(Response.json({ results: [], next: null }))
			.mockResolvedValueOnce(Response.json(item, { status: 201 }));
		const created = await contract.subscribe!(ctx, request);
		expect(created).toEqual({ vendorId: '5:7' });
		expect(JSON.parse(String(fetch.mock.calls[2]?.[1]?.body))).toEqual({
			enabled: true,
			url: target,
			secret,
		});
		fetch
			.mockResolvedValueOnce(Response.json(org))
			.mockResolvedValueOnce(Response.json({ results: [item], next: null }))
			.mockResolvedValueOnce(Response.json(item));
		await contract.subscribe!(ctx, { ...request, current: created });
		expect(fetch.mock.calls[5]?.[1]?.method).toBe('PATCH');
		fetch
			.mockResolvedValueOnce(Response.json(org))
			.mockResolvedValueOnce(new Response(null, { status: 404 }));
		await contract.unsubscribe!(ctx, { ...created, resource: '' });
		fetch.mockResolvedValueOnce(
			Response.json({ count: 2, results: [{ id: 5 }, { id: 8 }] }),
		);
		await expect(contract.subscribe!(ctx, request)).rejects.toThrow(
			'exactly one',
		);
		expect(fetch).toHaveBeenCalledTimes(9);
	} finally {
		fetch.mockRestore();
	}
});

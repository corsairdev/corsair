import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair, getWebhookSubscription } from 'corsair/core';
import { patreon } from './index';
import type { Trigger } from './webhooks/events';
import { paths, triggers } from './webhooks/events';

const secret = randomBytes(24).toString('hex');
const contract = patreon().webhookContract!;
const target = 'https://example.org/webhooks/patreon';
function signed(trigger: Trigger) {
	const type = trigger.startsWith('posts:') ? 'post' : 'member';
	const data = {
		type,
		id: 'd485d5ac-6c82-42c6-9c08-c50cf01b73d7',
		relationships: { campaign: { data: { id: '123456', type: 'campaign' } } },
	};
	const rawBody = JSON.stringify(
		{
			data: {
				...data,
				attributes: {
					full_name: 'Private',
					email: 'private',
					content: 'private',
				},
				relationships: {
					...data.relationships,
					user: { data: { type: 'user', id: '987654321' } },
				},
			},
			included: [{ type: 'user', id: '987654321' }],
		},
		null,
		2,
	);
	const signature = createHmac('md5', secret).update(rawBody).digest('hex');
	const headers = {
		'x-patreon-event': trigger,
		'x-patreon-signature': signature,
	};
	return { headers, rawBody, url: target, query: {}, expected: { data } };
}

it.each(triggers)(
	'verifies and routes %s with identifiers only',
	async (name) => {
		const request = signed(name);
		expect(await contract.verify(request, secret)).toBe(true);
		expect(contract.eventName(request)).toBe(paths[name]);
		const after = jest.fn();
		const [group, action] = paths[name].split('.');
		if (!group || !action) throw new Error('Unexpected test event');
		const webhookHooks = { [group]: { [action]: { after } } };
		const app = createCorsair({
			plugins: [patreon({ webhookSecret: secret, webhookHooks })],
		});
		const result = await processWebhook(
			app,
			{
				'X-Patreon-Event': name,
				'X-Patreon-Signature': request.headers['x-patreon-signature'],
			},
			request.rawBody,
		);
		expect(result).toMatchObject({
			plugin: 'patreon',
			action: paths[name],
			response: { success: true },
		});
		expect(after.mock.calls[0]?.[1].data).toEqual(request.expected);
		const forwarded = await processWebhook(
			createCorsair({ plugins: [patreon({ webhookHooks })] }),
			{ 'x-patreon-event': name },
			request.rawBody,
			undefined,
			{ plugin: 'patreon', hubVerified: true },
		);
		expect(forwarded.response?.success).toBe(true);
		expect(after.mock.calls[1]?.[1].data).toEqual(request.expected);
	},
);

it('refuses tampering, unknown actions, ambiguous headers, cross-resource swaps and empty secrets', async () => {
	const request = signed('members:pledge:update');
	for (const invalid of [
		{ ...request, rawBody: request.rawBody + ' ' },
		{ ...request, rawBody: '{' },
		{ ...request, rawBody: '' },
		{
			...request,
			headers: { ...request.headers, 'x-patreon-event': 'posts:delete' },
		},
		{
			...request,
			headers: { ...request.headers, 'x-patreon-event': 'toString' },
		},
		{
			...request,
			headers: { ...request.headers, 'X-Patreon-Event': 'members:create' },
		},
		{
			...request,
			headers: { ...request.headers, 'x-patreon-signature': 'f'.repeat(31) },
		},
		{
			...request,
			headers: { ...request.headers, 'X-Patreon-Signature': 'f'.repeat(32) },
		},
	])
		expect(await contract.verify(invalid, secret)).toBe(false);
	expect(await contract.verify(request, '')).toBe(false);
	expect(await contract.verify(request, 'wrong')).toBe(false);
	expect(contract.eventName({ ...request, headers: {} })).toBeNull();
});

it('checks the signature before hooks and ignores a forged Hub header', async () => {
	const request = signed('members:create');
	const before = jest.fn((ctx, args) => ({ ctx, args }));
	const after = jest.fn();
	const plugin = patreon({
		webhookSecret: secret,
		webhookHooks: { members: { created: { before, after } } },
	});
	const app = createCorsair({ plugins: [plugin] });
	const invalid = await processWebhook(
		app,
		{ ...request.headers, 'x-corsair-signature': 'forged' },
		request.rawBody + ' ',
	);
	expect(invalid.response).toMatchObject({ success: false, statusCode: 401 });
	expect(before).not.toHaveBeenCalled();
	expect(after).not.toHaveBeenCalled();
	const valid = await processWebhook(app, request.headers, request.rawBody);
	expect(valid.response?.success).toBe(true);
	expect(before.mock.calls[0]?.[1].payload).toEqual(request.expected);
	expect(after).toHaveBeenCalledTimes(1);
});

const subscription = { target, secret: '', resource: '*' };
const endpoint = {
	type: 'webhook',
	id: '42',
	attributes: { uri: target, triggers, paused: false, secret },
};
const ctx = { key: 'stored' };
const active = { vendorId: '42', secret };
const account = { type: 'campaign', id: '12345' };
it('creates all triggers on one campaign using only the Hub-private handle, and removes it on disconnect', async () => {
	const app = createCorsair({ plugins: [patreon({ key: ctx.key })] });
	const handle = getWebhookSubscription(app.patreon);
	expect(handle?.subscribe).toBeDefined();
	expect(app.patreon).not.toHaveProperty('subscribe');
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: [] }))
		.mockResolvedValueOnce(Response.json({ data: [account] }))
		.mockResolvedValueOnce(Response.json({ data: endpoint }))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(handle?.subscribe?.(subscription)).resolves.toEqual(active);
	const [url, init] = wire.mock.calls[2]!;
	expect(url).toBe('https://www.patreon.com/api/oauth2/v2/webhooks');
	expect(init?.method).toBe('POST');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer stored');
	expect(JSON.parse(String(init?.body))).toEqual({
		data: {
			type: 'webhook',
			attributes: { uri: target, triggers },
			relationships: { campaign: { data: account } },
		},
	});
	await expect(
		handle?.unsubscribe?.({ vendorId: '42', resource: '*' }),
	).resolves.toBeUndefined();
	expect(wire.mock.calls[3]?.[0]).toBe(
		'https://www.patreon.com/api/oauth2/v2/webhooks/42',
	);
	expect(wire.mock.calls[3]?.[1]?.method).toBe('DELETE');
});
it('reuses the same URL on a later page and recovers its current signing secret', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				data: [
					{
						...endpoint,
						id: '43',
						attributes: { ...endpoint.attributes, uri: target + '/another' },
					},
				],
				meta: { pagination: { cursors: { next: 'cursor' } } },
			}),
		)
		.mockResolvedValueOnce(Response.json({ data: [endpoint] }));
	await expect(contract.subscribe?.(ctx, subscription)).resolves.toEqual(
		active,
	);
	expect(wire).toHaveBeenCalledTimes(2);
	expect(
		new URL(String(wire.mock.calls[1]?.[0])).searchParams.get('page[cursor]'),
	).toBe('cursor');
});
it('repairs paused delivery and verifies the effective configuration', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				data: [
					{
						...endpoint,
						attributes: {
							...endpoint.attributes,
							uri: target + '/old',
							paused: true,
							triggers: [],
						},
					},
				],
			}),
		)
		.mockResolvedValueOnce(Response.json({ data: endpoint }))
		.mockResolvedValueOnce(Response.json({ data: [endpoint] }));
	await expect(
		contract.subscribe?.(ctx, { ...subscription, current: { vendorId: '42' } }),
	).resolves.toEqual(active);
	expect(wire.mock.calls[1]?.[1]?.method).toBe('PATCH');
	expect(JSON.parse(String(wire.mock.calls[1]?.[1]?.body))).toEqual({
		data: {
			id: '42',
			type: 'webhook',
			attributes: { uri: target, triggers, paused: false },
		},
	});
	expect(wire).toHaveBeenCalledTimes(3);
});
it('never picks a campaign arbitrarily or follows incomplete pagination', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: [] }))
		.mockResolvedValueOnce(
			Response.json({ data: [account], meta: { pagination: { total: 2 } } }),
		);
	await expect(contract.subscribe?.(ctx, subscription)).rejects.toMatchObject({
		code: 'not_supported',
	});
	expect(wire).toHaveBeenCalledTimes(2);
});
it('reports missing permissions, tolerates a missing subscription and preserves other failures', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}, { status: 403 }))
		.mockResolvedValueOnce(Response.json({}, { status: 404 }))
		.mockResolvedValueOnce(Response.json({}, { status: 503 }));
	await expect(contract.subscribe?.(ctx, subscription)).rejects.toMatchObject({
		code: 'missing_scope',
		scope: 'w:campaigns.webhook',
	});
	await expect(
		contract.unsubscribe?.(ctx, { vendorId: '42', resource: '*' }),
	).resolves.toBeUndefined();
	await expect(
		contract.unsubscribe?.(ctx, { vendorId: '42', resource: '*' }),
	).rejects.toMatchObject({ status: 503 });
	expect(wire).toHaveBeenCalledTimes(3);
});

it('rejects a receiver owned by another webhook on a later page during renewal', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				data: [
					{
						...endpoint,
						attributes: { ...endpoint.attributes, uri: target + '/old' },
					},
				],
				meta: { pagination: { cursors: { next: 'cursor' } } },
			}),
		)
		.mockResolvedValueOnce(
			Response.json({ data: [{ ...endpoint, id: '43' }] }),
		);
	await expect(
		contract.subscribe?.(ctx, { ...subscription, current: { vendorId: '42' } }),
	).rejects.toThrow(/different Patreon webhook/);
	expect(wire.mock.calls.map(([, init]) => init?.method)).toEqual([
		'GET',
		'GET',
	]);
});
it('does not create a replacement during renewal of a missing webhook', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: [] }));
	await expect(
		contract.subscribe?.(ctx, { ...subscription, current: { vendorId: '42' } }),
	).rejects.toThrow(/not found/);
	expect(wire).toHaveBeenCalledTimes(1);
});

it('skips unrelated secretless records and retains a known receiver secret on renewal', async () => {
	const listed = {
		...endpoint,
		attributes: { ...endpoint.attributes, secret: undefined },
	};
	const other = {
		...listed,
		id: '84',
		attributes: { ...listed.attributes, uri: 'https://example.org/other' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: [other, listed] }))
		.mockResolvedValueOnce(Response.json({ data: [listed] }));
	await expect(
		contract.subscribe?.(ctx, {
			...subscription,
			current: { vendorId: listed.id },
		}),
	).resolves.toEqual({ vendorId: listed.id });
	await expect(contract.subscribe?.(ctx, subscription)).rejects.toThrow(
		/creator portal/,
	);
	expect(wire.mock.calls.map(([, init]) => init?.method)).toEqual([
		'GET',
		'GET',
	]);
});

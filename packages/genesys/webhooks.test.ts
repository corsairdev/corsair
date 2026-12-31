import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { genesys } from './index';
import samples from './messages.json';
import { webhookContract as contract } from './webhooks';

// Redacted Genesys Community Open Messaging sample, independently signed
// with Python hmac.digest and base64.b64encode, including the exact raw bytes.
// https://community.genesys.com/discussion/get-empty-response-on-webhook-endpoint-1
const rawBody =
	'{"id":"eec279fb1fc844b8c8bf0fc6e71ea5ef","channel":{"id":"6c28b519-a4bc-42b0-85a0-0ee2acd6d4e4","platform":"Open","type":"Private","to":{"id":"-","idType":"Phone"},"from":{"nickname":"-","id":"-","idType":"Opaque"},"time":"2024-11-20T13:53:00.702Z","messageId":"eec279fb1fc844b8c8bf0fc6e71ea5ef"},"type":"Text","text":"..."}';
const secret = 'test-signature-fixture';
const headers = {
	'X-Hub-Signature-256': 'sha256=W1pF9VxYjkCfNq7f/SU7KvaL/9Y+CVszh7256v6jcak=',
};
const req = { headers, rawBody, query: {}, url: 'https://example.org/webhook' };
const ctx = { key: JSON.stringify({ region: 'us_east_1', token: 'demo' }) };
const input = { target: req.url, resource: 'messages', secret };
afterEach(() => jest.restoreAllMocks());
it('verifies raw bytes and routes signed notifications', async () => {
	expect(contract.verify(req, secret)).toBe(true);
	expect(contract.verify({ ...req, rawBody: rawBody + ' ' }, secret)).toBe(
		false,
	);
	expect(contract.verify(req, 'wrong')).toBe(false);
	expect(contract.eventName(req)).toBe('messages.outbound');
	const after = jest.fn();
	const client = createCorsair({
		plugins: [
			genesys({
				webhookSecret: secret,
				webhookHooks: { messages: { outbound: { after } } },
			}),
		],
	});
	expect(
		(await processWebhook(client, headers, rawBody)).response?.success,
	).toBe(true);
	await processWebhook(client, headers, rawBody + ' ');
	expect(after).toHaveBeenCalledTimes(1);
	expect(after.mock.calls[0][1].data).toHaveProperty('text', '...');
});
it('pages, reuses its own integration, replaces failed setup and leaves other registrations alone', async () => {
	const spy = jest.spyOn(globalThis, 'fetch');
	const foreign = {
		id: 'foreign',
		name: 'Other app',
		outboundNotificationWebhookUrl: input.target,
	};
	const first = { entities: [foreign], pageCount: 2 };
	spy
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json({ entities: [], pageCount: 2 }))
		.mockResolvedValueOnce(
			Response.json({ id: 'own', createStatus: 'Completed' }),
		);
	const current = await contract.subscribe(ctx, input);
	const own = {
		id: 'own',
		createStatus: 'Completed',
		...JSON.parse(String(spy.mock.calls[2]![1]?.body)),
	};
	expect(own.outboundNotificationWebhookSignatureSecretToken).toBe(secret);
	expect(String(spy.mock.calls[1]![0])).toContain('pageNumber=2');
	spy
		.mockResolvedValueOnce(Response.json(own))
		.mockResolvedValueOnce(Response.json(own));
	await expect(contract.subscribe(ctx, { ...input, current })).resolves.toEqual(
		current,
	);
	spy.mockResolvedValueOnce(Response.json(foreign));
	await expect(
		contract.unsubscribe(ctx, { vendorId: 'foreign', resource: 'messages' }),
	).rejects.toThrow('unrelated');
	spy
		.mockResolvedValueOnce(
			Response.json({ entities: [{ ...own, createStatus: 'Error' }] }),
		)
		.mockResolvedValueOnce(
			Response.json({ id: 'new', createStatus: 'Completed' }),
		)
		.mockResolvedValueOnce(Response.json(own))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(contract.subscribe(ctx, input)).resolves.toEqual({
		vendorId: 'new',
	});
	expect(
		spy.mock.calls
			.filter(([, options]) => options?.method === 'DELETE')
			.map(([url]) => String(url)),
	).toEqual([
		'https://api.mypurecloud.com/api/v2/conversations/messaging/integrations/open/own',
	]);
});
it('distinguishes 404 from missing permissions and malformed lists', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 404 }))
		.mockResolvedValueOnce(new Response(null, { status: 403 }))
		.mockResolvedValueOnce(Response.json({}));
	await expect(
		contract.unsubscribe(ctx, { vendorId: 'gone', resource: 'messages' }),
	).resolves.toBeUndefined();
	await expect(contract.subscribe(ctx, input)).rejects.toMatchObject({
		code: 'missing_scope',
		scope: undefined,
		message: 'Messaging integration view permission required',
	});
	await expect(contract.subscribe(ctx, input)).rejects.toThrow();
});

it.each(['Completed', 'Error'])(
	'checks asynchronous Open Messaging creation and cleans up failures (%s)',
	async (createStatus) => {
		const spy = jest.spyOn(globalThis, 'fetch');
		function current() {
			return Response.json({
				id: 'our-id',
				...JSON.parse(String(spy.mock.calls[1]![1]?.body)),
				createStatus,
			});
		}
		spy
			.mockResolvedValueOnce(Response.json({ entities: [] }))
			.mockResolvedValueOnce(
				Response.json(
					{ id: 'our-id', createStatus: 'Initiated' },
					{ status: 202 },
				),
			)
			.mockImplementationOnce(async () => current())
			.mockImplementationOnce(async () => current())
			.mockResolvedValueOnce(new Response(null, { status: 204 }));
		const pending = contract.subscribe(ctx, input);
		if (createStatus === 'Completed')
			await expect(pending).resolves.toEqual({ vendorId: 'our-id' });
		else await expect(pending).rejects.toThrow('failed integration creation');
		expect(spy.mock.calls.map(([, init]) => init?.method)).toEqual(
			createStatus === 'Completed'
				? ['GET', 'POST', 'GET']
				: ['GET', 'POST', 'GET', 'GET', 'DELETE'],
		);
	},
);

// Genesys outboundMessages and OpenOutboundNormalizedMessage examples.
// Normalize the missing comma and trailing commas in the published JSON.
it.each(samples)(
	'delivers the signed $type example with its full recipient and message',
	async (sample) => {
		const rawBody = JSON.stringify(sample);
		const headers = {
			'X-Hub-Signature-256':
				'sha256=' +
				createHmac('sha256', secret).update(rawBody).digest('base64'),
		};
		expect(contract.verify({ ...req, headers, rawBody }, secret)).toBe(true);
		expect(contract.eventName({ ...req, headers, rawBody })).toBe(
			'messages.outbound',
		);
		const after = jest.fn();
		const client = createCorsair({
			plugins: [
				genesys({
					webhookSecret: secret,
					webhookHooks: { messages: { outbound: { after } } },
				}),
			],
		});
		expect(
			(await processWebhook(client, headers, rawBody)).response?.success,
		).toBe(true);
		const channel = sample.channel;
		const channelId =
			'id' in channel
				? channel.id
				: sample.type === 'Receipt'
					? channel.to.id
					: channel.from.id;
		expect(after.mock.calls[0][1].data).toMatchObject({ ...sample, channelId });
	},
);
it('keeps the renewed key for the rest of provisioning', async () => {
	const _refreshAuth = jest
		.fn()
		.mockResolvedValue(JSON.stringify({ region: 'us_east_1', token: 'next' }));
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 401 }))
		.mockResolvedValueOnce(Response.json({ entities: [] }))
		.mockResolvedValueOnce(
			Response.json({ id: 'own', createStatus: 'Completed' }),
		);
	await expect(
		contract.subscribe({ ...ctx, ...{ _refreshAuth } }, input),
	).resolves.toEqual({ vendorId: 'own' });
	expect(_refreshAuth).toHaveBeenCalledTimes(1);
	expect(new Headers(spy.mock.calls[2]![1]?.headers).get('authorization')).toBe(
		'Bearer next',
	);
});

it.each([true, false])(
	'reapplies signing and preserves the routed integration with saved ID %s',
	async (useCurrent) => {
		const spy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ entities: [] }))
			.mockResolvedValueOnce(
				Response.json({ id: 'routed', createStatus: 'Completed' }),
			);
		const current = await contract.subscribe(ctx, input);
		const original = JSON.parse(String(spy.mock.calls[1]![1]?.body));
		const live = {
			...original,
			id: 'routed',
			createStatus: 'Completed',
			outboundNotificationWebhookSignatureSecretToken: 'external-change',
		};
		spy
			.mockClear()
			.mockResolvedValueOnce(
				Response.json(useCurrent ? live : { entities: [live] }),
			)
			.mockImplementationOnce(async (_, init) =>
				Response.json({ ...live, ...JSON.parse(String(init?.body)) }),
			);
		const secret = useCurrent ? 'replacement-secret-for-signing' : input.secret;
		await expect(
			contract.subscribe(ctx, {
				...input,
				secret,
				current: useCurrent ? current : undefined,
			}),
		).resolves.toEqual(current);
		expect(spy.mock.calls.map(([, init]) => init?.method)).toEqual([
			'GET',
			'PATCH',
		]);
		expect(String(spy.mock.calls[1]![0])).toMatch(
			/integrations\/open\/routed$/,
		);
		expect(JSON.parse(String(spy.mock.calls[1]![1]?.body))).toMatchObject({
			outboundNotificationWebhookUrl: input.target,
			outboundNotificationWebhookSignatureSecretToken: secret,
		});
		// A rejected update must never delete or recreate a routed integration.
		spy
			.mockClear()
			.mockResolvedValueOnce(Response.json(live))
			.mockResolvedValueOnce(
				Response.json({ code: 'forbidden' }, { status: 403 }),
			);
		await expect(
			contract.subscribe(ctx, { ...input, current }),
		).rejects.toMatchObject({ code: 'missing_scope' });
		expect(spy.mock.calls.map(([, init]) => init?.method)).toEqual([
			'GET',
			'PATCH',
		]);
	},
);
it('rejects an unowned current ID before changing signing settings', async () => {
	const spy = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			id: 'other',
			name: 'Somebody else',
			outboundNotificationWebhookUrl: input.target,
		}),
	);
	await expect(
		contract.subscribe(ctx, { ...input, current: { vendorId: 'other' } }),
	).rejects.toThrow('unrelated');
	expect(spy).toHaveBeenCalledTimes(1);
});

it('runs a before hook only for a delivery Genesys signed', async () => {
	const before = jest.fn((ctx, args) => ({ ctx, args, continue: true }));
	const client = createCorsair({
		plugins: [
			genesys({
				webhookSecret: secret,
				webhookHooks: { messages: { outbound: { before } } },
			}),
		],
	});
	const forged = await processWebhook(client, headers, rawBody + ' ');
	expect(before).not.toHaveBeenCalled();
	expect(forged.response).toMatchObject({ success: false, statusCode: 401 });
	const signed = await processWebhook(client, headers, rawBody);
	expect(before).toHaveBeenCalledTimes(1);
	expect(signed.response?.success).toBe(true);
});

import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { cronitor } from './index';
import { events, webhooks } from './webhooks';

const secret = 'whsec_' + randomBytes(32).toString('base64');
const plugin = cronitor({ webhookSecret: secret });
const client = createCorsair({ plugins: [plugin] });
const contract = plugin.webhookContract!;
function delivery(event: string) {
	const rawBody = JSON.stringify({
		id: 'nightly-backup',
		type: event,
		severity: event === 'Alert' ? 'critical' : 'info',
		ping_message: 'private@example.org',
	});
	const timestamp = String(Math.floor(Date.now() / 1000));
	const messageId = 'msg_unique1';
	const mac = createHmac('sha256', Buffer.from(secret.slice(6), 'base64'))
		.update(messageId + '.' + timestamp + '.' + rawBody)
		.digest('base64');
	const headers = {
		'webhook-signature': 'v1,' + mac,
		'webhook-id': messageId,
		'webhook-timestamp': timestamp,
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
			plugin: 'cronitor',
			action,
			response: { success: true },
		});
		expect(JSON.stringify(result.response)).not.toContain(
			'private@example.org',
		);
	},
);
it('rejects forgeries, malformed JSON, duplicate and missing signature headers', async () => {
	const req = delivery('Alert');
	expect(
		await contract.verify({ ...req, rawBody: req.rawBody + ' ' }, secret),
	).toBe(false);
	expect(await contract.verify(req, secret + 'x')).toBe(false);
	expect(await contract.verify(req, '')).toBe(false);
	expect(await contract.verify({ ...req, headers: {} }, secret)).toBe(false);
	expect(
		await contract.verify(
			{ ...req, headers: { ...req.headers, 'WEBHOOK-SIGNATURE': 'other' } },
			secret,
		),
	).toBe(false);
	expect(contract.eventName({ ...req, rawBody: '{}' })).toBeNull();
	expect(await contract.verify({ ...req, rawBody: '{' }, secret)).toBe(false);
});
it('accepts an authenticated Hub retry and refuses unsigned direct delivery', async () => {
	const req = delivery('Alert');
	const handler = webhooks.monitors.alert.handler;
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
	const req = delivery('Alert');
	const before = jest.fn(async () => ({ continue: false as const }));
	const hooked = createCorsair({
		plugins: [
			cronitor({
				webhookSecret: secret,
				webhookHooks: { monitors: { alert: { before } } } as never,
			}),
		],
	});
	await processWebhook(hooked, req.headers, req.rawBody + ' ');
	expect(before).not.toHaveBeenCalled();
});
it('rejects old signed deliveries and supports a space-delimited signature list', async () => {
	const req = delivery('Alert');
	const timestamp = String(Math.floor(Date.now() / 1000) - 420);
	const old = createHmac('sha256', Buffer.from(secret.slice(6), 'base64'))
		.update('msg_unique1.' + timestamp + '.' + req.rawBody)
		.digest('base64');
	expect(
		await contract.verify(
			{
				...req,
				headers: {
					...req.headers,
					'webhook-timestamp': timestamp,
					'webhook-signature': 'v1,' + old,
				},
			},
			secret,
		),
	).toBe(false);
	expect(
		await contract.verify(
			{
				...req,
				headers: {
					...req.headers,
					'webhook-signature':
						'v1,' + old + ' ' + req.headers['webhook-signature'],
				},
			},
			secret,
		),
	).toBe(true);
});
it('propagates the one-time signing secret only to Hub, keeps existing destinations and never force-deletes', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('unexpected'));
	const ctx = { key: randomBytes(24).toString('hex') };
	const target = 'https://example.org/notifications';
	const req = { target, secret: randomBytes(24).toString('hex'), resource: '' };
	try {
		fetch
			.mockResolvedValueOnce(Response.json({ integrations: [] }))
			.mockImplementationOnce(async (_url, init) => {
				const body = JSON.parse(String(init?.body));
				expect(body).toMatchObject({
					service: 'webhook',
					fields: { key: target },
					signing: true,
				});
				return Response.json(
					{
						service: 'webhook',
						label: body.name,
						signing_enabled: true,
						signing_secret: secret,
					},
					{ status: 201 },
				);
			});
		const created = await contract.subscribe!(ctx, req);
		expect(created.secret).toBe(secret);
		const vendorId = created.vendorId;
		const item = {
			service: 'webhook',
			label: vendorId,
			signing_enabled: true,
			signing_secret: secret,
		};
		const listing = {
			integrations: [item],
			total_integration_count: 1,
			page: 1,
			page_size: 50,
		};
		fetch
			.mockResolvedValueOnce(Response.json(listing))
			.mockResolvedValueOnce(Response.json(listing));
		expect(
			await contract.subscribe!(ctx, { ...req, current: { vendorId } }),
		).toEqual({ vendorId });
		await expect(contract.subscribe!(ctx, req)).rejects.toThrow('existing');
		fetch.mockResolvedValueOnce(Response.json(listing));
		const api = createCorsair({ plugins: [cronitor(ctx)] }).cronitor.api;
		expect(JSON.stringify(await api.integrations.list({}))).not.toContain(
			secret,
		);
		fetch
			.mockResolvedValueOnce(Response.json({ deleted: true }))
			.mockResolvedValueOnce(new Response(null, { status: 404 }));
		for (let i = 0; i < 2; i++)
			await contract.unsubscribe!(ctx, { vendorId, resource: '' });
		expect(
			new URL(String(fetch.mock.calls[5]?.[0])).searchParams.has('force'),
		).toBe(false);
		expect(fetch).toHaveBeenCalledTimes(7);
	} finally {
		fetch.mockRestore();
	}
});

it('applies verified before-hook edits and ignores unverified payload edits', async () => {
	const after = jest.fn();
	const guarded = createCorsair({
		plugins: [
			cronitor({
				webhookSecret: secret,
				webhookHooks: {
					monitors: {
						alert: {
							before(ctx, args) {
								expect(args.rawBody).toBeUndefined();
								expect(args.payload).not.toHaveProperty('ping_message');
								return {
									ctx,
									args: {
										...args,
										payload: { ...args.payload, severity: 'warning' },
									},
								};
							},
							after,
						},
					},
				},
			}),
		],
	});
	const req = delivery('Alert');
	const result = await processWebhook(guarded, req.headers, req.rawBody);
	expect(result.response?.success).toBe(true);
	expect(after.mock.calls[0]?.[1].data.type).toBe('Alert');
	expect(after.mock.calls[0]?.[1].data.severity).toBe('warning');
	const spoofed = await webhooks.monitors.alert.handler(
		{ key: secret } as never,
		{ ...req, payload: { id: 'spoofed', type: 'Alert' } },
	);
	expect(spoofed.data?.id).toBe('nightly-backup');
});

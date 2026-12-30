import { generateKeyPairSync, sign } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { base44 } from './index';
import { webhookContract as contract, webhookSchemas } from './webhooks';

// The key pair is made here. The signed text and headers follow Base44's own Node example.
const makeKey = () => {
	const { publicKey, privateKey } = generateKeyPairSync('ed25519');
	return {
		privateKey,
		whpk:
			'whpk_' +
			publicKey
				.export({ format: 'der', type: 'spki' })
				.subarray(-32)
				.toString('base64'),
	};
};
const pair = makeKey();
const secret = pair.whpk;
const signWith = (
	rawBody: string,
	key = pair.privateKey,
	time = Math.floor(Date.now() / 1000),
) => ({
	'webhook-id': 'evt_1',
	'webhook-timestamp': String(time),
	'webhook-signature':
		'v1a,' +
		sign(null, Buffer.from('evt_1.' + time + '.' + rawBody), key).toString(
			'base64',
		),
});
it('checks the documented signature before running hooks', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			base44({
				webhookSecret: secret,
				webhookHooks: { app: { created: { after } } },
			}),
		],
	});

	const rawBody = JSON.stringify({
		specversion: '1.0',
		id: 'evt_6a65dbeeb723cfb1a697f349',
		source: 'https://base44.com/workspaces/68a1b2c3d4e5f6a7b8c9d0e1',
		type: 'app.created.v1',
		time: '2026-09-01T10:15:30.123Z',
		data: {
			app_id: '68b0c1d2e3f4a5b6c7d8e9f0',
			workspace_id: '68a1b2c3d4e5f6a7b8c9d0e1',
			owner_id: '1',
			app_type: 'user_app',
			note: 'private@example.org',
		},
	});
	const headers = signWith(rawBody);
	const expected = {
		kind: 'app.created',
		id: 'evt_6a65dbeeb723cfb1a697f349',
		time: '2026-09-01T10:15:30.123Z',
		appId: '68b0c1d2e3f4a5b6c7d8e9f0',
		appType: 'user_app',
	};

	const req = { headers, rawBody, query: {}, url: 'https://example.org/hook' };
	expect(await contract.verify(req, secret)).toBe(true);
	expect(await contract.verify(req, 'wrong')).toBe(false);
	expect(contract.eventName(req)).toBe('app.created');
	const result = await processWebhook(app, headers, rawBody);
	expect(result.response).toMatchObject({ success: true });
	expect(after).toHaveBeenCalledTimes(1);
	expect(after.mock.calls[0]![1]).toMatchObject({ data: expected });
	expect(JSON.stringify(after.mock.calls[0]![1].data)).not.toContain(
		'private@example.org',
	);
});
const request = (body: object, headers?: Record<string, string>) => {
	const rawBody = JSON.stringify(body);
	return {
		headers: headers ?? signWith(rawBody),
		rawBody,
		query: {},
		url: 'https://example.org',
	};
};
const created = (more = {}) => ({
	specversion: '1.0',
	id: 'evt_1',
	source: 'https://base44.com/workspaces/1',
	type: 'app.created.v1',
	data: { app_id: 'a' },
	...more,
});
it('refuses old, altered and foreign signatures, and takes either key during a change', async () => {
	const req = request(created()),
		next = makeKey();
	expect(await contract.verify(req, next.whpk + ' ' + secret)).toBe(true);
	expect(await contract.verify(req, next.whpk)).toBe(false);
	expect(
		await contract.verify({ ...req, rawBody: req.rawBody + ' ' }, secret),
	).toBe(false);
	expect(
		await contract.verify(
			{
				...req,
				headers: signWith(
					req.rawBody,
					pair.privateKey,
					Math.floor(Date.now() / 1000) - 301,
				),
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
						'v1,' + req.headers['webhook-signature']!.slice(4),
				},
			},
			secret,
		),
	).toBe(false);
	for (const bad of ['', 'whpk_', 'whpk_AAAA'])
		expect(await contract.verify(req, bad)).toBe(false);
});
it('answers the test that turns an address on, once the signature is right', () => {
	for (const type of ['webhook.test.v1', 'webhook.test.v2']) {
		const req = request(
			created({ type, data: { endpoint_id: 'e', challenge: '8f14e45f' } }),
		);
		expect(contract.handshake!(req, secret)).toEqual({
			status: 200,
			body: { challenge: '8f14e45f' },
		});
		expect(contract.handshake!(req, makeKey().whpk)).toMatchObject({
			status: 401,
		});
	}
	expect(contract.handshake!(request(created()), secret)).toBeNull();
});
it('keeps reading an event in a later version and leaves other senders alone', () => {
	expect(contract.eventName(request(created({ type: 'app.created.v2' })))).toBe(
		'app.created',
	);
	expect(
		contract.eventName(request(created({ source: 'https://example.org' }))),
	).toBeNull();
	expect(
		contract.eventName(request(created({ type: 'toString.v1' }))),
	).toBeNull();
});
it('answers the same test on a server of your own', async () => {
	const app = createCorsair({
		plugins: [base44({ key: 'fixture', webhookSecret: secret })],
	});
	const body = JSON.stringify(
		created({
			type: 'webhook.test.v1',
			data: { endpoint_id: 'e', challenge: '8f14e45f' },
		}),
	);
	expect(
		(await processWebhook(app, signWith(body), body)).response,
	).toMatchObject({ success: true, challenge: '8f14e45f' });
	const forged = await processWebhook(
		app,
		signWith(body, makeKey().privateKey),
		body,
	);
	expect(forged.response).toMatchObject({ success: false });
	expect(JSON.stringify(forged.response)).not.toContain('8f14e45f');
});
it('lets a hook run on the signed test, but only on a signed one', async () => {
	const before = jest.fn(async (ctx, args) => ({ ctx, args })),
		after = jest.fn();
	const app = createCorsair({
		plugins: [
			base44({
				key: 'fixture',
				webhookSecret: secret,
				webhookHooks: { setup: { test: { before, after } } },
			}),
		],
	});
	const body = JSON.stringify(
		created({
			type: 'webhook.test.v1',
			data: { endpoint_id: 'e', challenge: '8f14e45f' },
		}),
	);
	expect(
		(await processWebhook(app, signWith(body), body)).response,
	).toMatchObject({ success: true, challenge: '8f14e45f' });
	expect([before.mock.calls.length, after.mock.calls.length]).toEqual([1, 1]);
	await processWebhook(app, signWith(body, makeKey().privateKey), body);
	expect(before).toHaveBeenCalledTimes(1);
});

it('publishes the record a before hook receives, for every event', async () => {
	const bodies = [
		{
			specversion: '1.0',
			id: 'evt_1',
			source: 'https://base44.com/workspaces/1',
			type: 'app.created.v1',
			data: { app_id: 'a', workspace_id: 'w' },
		},
		{
			specversion: '1.0',
			id: 'evt_1',
			source: 'https://base44.com/workspaces/1',
			type: 'app.published.v1',
			data: { app_id: 'a', workspace_id: 'w' },
		},
		{
			specversion: '1.0',
			id: 'evt_1',
			source: 'https://base44.com/workspaces/1',
			type: 'app.unpublished.v1',
			data: { app_id: 'a', workspace_id: 'w' },
		},
		{
			specversion: '1.0',
			id: 'evt_1',
			source: 'https://base44.com/workspaces/1',
			type: 'app.deleted.v1',
			data: { app_id: 'a', workspace_id: 'w' },
		},
		{
			specversion: '1.0',
			id: 'evt_1',
			source: 'https://base44.com/workspaces/1',
			type: 'app.restored.v1',
			data: { app_id: 'a', workspace_id: 'w' },
		},
		{
			specversion: '1.0',
			id: 'evt_1',
			source: 'https://base44.com/workspaces/1',
			type: 'chat.turn_started.v1',
			data: { app_id: 'a', workspace_id: 'w' },
		},
		{
			specversion: '1.0',
			id: 'evt_1',
			source: 'https://base44.com/workspaces/1',
			type: 'chat.turn_ended.v1',
			data: { app_id: 'a', workspace_id: 'w' },
		},
		{
			specversion: '1.0',
			id: 'evt_1',
			source: 'https://base44.com/workspaces/1',
			type: 'credits.threshold_reached.v1',
			data: { app_id: 'a', workspace_id: 'w' },
		},
	];
	const seen = new Set<string>();
	for (const body of bodies) {
		const rawBody = JSON.stringify(body);
		const path = contract.eventName({
			headers: {},
			rawBody,
			query: {},
			url: 'https://example.org',
		})!;
		const [group, action] = path.split('.');
		const before = jest.fn(async (ctx, args) => ({ ctx, args }));
		const app = createCorsair({
			plugins: [
				base44({
					webhookSecret: secret,
					webhookHooks: { [group!]: { [action!]: { before } } },
				}),
			],
		});
		const { response } = await processWebhook(app, signWith(rawBody), rawBody);
		expect(response).toMatchObject({ success: true });
		const { payload } = before.mock.calls[0]![1];
		expect(webhookSchemas[path]!.payload.parse(payload)).toEqual(payload);
		seen.add(path);
	}
	expect([...seen].sort()).toEqual(Object.keys(webhookSchemas).sort());
});

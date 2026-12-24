import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { chatwoot } from './index';
import { webhookContract as contract } from './webhooks';

const secret = randomBytes(24).toString('hex');
it('verifies the documented timestamp dot body format before running hooks', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			chatwoot({
				webhookSecret: secret,
				webhookHooks: { message: { created: { after } } },
			}),
		],
	});
	const rawBody = JSON.stringify({
		event: 'message_created',
		id: 37,
		content: 'Hello',
		private: true,
		conversation: { id: 2 },
		sender: { id: 7, email: 'private@example.org' },
	});
	const time = String(Math.floor(Date.now() / 1000));
	// https://www.chatwoot.com/hc/user-guide/articles/1677693021-how-to-use-webhooks
	const headers = {
		'x-chatwoot-timestamp': time,
		'x-chatwoot-delivery': 'd1',
		'x-chatwoot-signature':
			'sha256=' +
			createHmac('sha256', secret)
				.update([time, rawBody].join('.'))
				.digest('hex'),
	};
	const req = { headers, rawBody, query: {}, url: 'https://example.org/hook' };
	expect(await contract.verify(req, secret)).toBe(true);
	expect(
		await contract.verify({ ...req, rawBody: rawBody + ' ' }, secret),
	).toBe(false);
	expect(contract.eventName(req)).toBe('message.created');
	const result = await processWebhook(app, headers, rawBody);
	expect(result.response).toMatchObject({ success: true });
	expect(after.mock.calls[0]?.[1]).toMatchObject({
		data: {
			id: 37,
			conversationId: 2,
			content: 'Hello',
			private: true,
			senderId: 7,
			deliveryId: 'd1',
		},
	});
	expect(JSON.stringify(result.response)).not.toContain('private@example.org');
	expect(after).toHaveBeenCalledTimes(1);
});
it('registers the account receiver, recovers its signing secret and ignores other receivers', async () => {
	const key = JSON.stringify({
		baseUrl: 'https://app.chatwoot.com',
		key: secret,
	});
	const target = 'https://example.org/receiver';
	const req = { secret, target, resource: '' };
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('unexpected request'));
	const profile = () =>
		mock.mockResolvedValueOnce(Response.json({ accounts: [{ id: 21 }] }));
	try {
		profile();
		mock
			.mockResolvedValueOnce(Response.json({ payload: { webhooks: [] } }))
			.mockImplementationOnce(async (_, init) =>
				Response.json({
					payload: {
						webhook: {
							...JSON.parse(String(init?.body)).webhook,
							id: 9,
							secret,
						},
					},
				}),
			);
		expect(await contract.subscribe!({ key }, req)).toEqual({
			vendorId: '21:9',
			secret,
		});
		const hook = JSON.parse(String(mock.mock.calls[2]![1]?.body)).webhook;
		expect(hook.subscriptions).toContain('message_created');
		profile();
		mock.mockResolvedValueOnce(
			Response.json({ payload: { webhooks: [{ ...hook, id: 9, secret }] } }),
		);
		expect(await contract.subscribe!({ key }, req)).toEqual({
			vendorId: '21:9',
			secret,
		});
		mock.mockResolvedValueOnce(
			Response.json({
				payload: { webhooks: [{ ...hook, name: 'other', id: 9 }] },
			}),
		);
		await contract.unsubscribe!({ key }, { vendorId: '21:9', resource: '' });
		expect(mock).toHaveBeenCalledTimes(6);
		profile();
		mock.mockResolvedValueOnce(new Response(null, { status: 403 }));
		await expect(contract.subscribe!({ key }, req)).rejects.toThrow();
	} finally {
		mock.mockRestore();
	}
});

it('retries a legacy subscription without article events before deleting the old receiver', async () => {
	const key = JSON.stringify({
		baseUrl: 'https://app.chatwoot.com',
		key: secret,
	});
	const target = 'https://example.org/new';
	const old = 'https://example.org/old';
	const oldName =
		'Corsair ' +
		(await import('node:crypto'))
			.createHash('sha256')
			.update(old)
			.digest('hex')
			.slice(0, 24);
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('unexpected'));
	try {
		mock
			.mockResolvedValueOnce(Response.json({ accounts: [{ id: 1 }] }))
			.mockResolvedValueOnce(
				Response.json({
					payload: {
						webhooks: [
							{ id: 1, name: oldName, url: old, subscriptions: [], secret },
						],
					},
				}),
			)
			.mockResolvedValueOnce(new Response(null, { status: 422 }))
			.mockImplementationOnce(async (_, init) =>
				Response.json({
					payload: {
						webhook: {
							...JSON.parse(String(init?.body)).webhook,
							secret,
							id: 2,
						},
					},
				}),
			)
			.mockResolvedValueOnce(new Response(null, { status: 204 }));
		await contract.subscribe!(
			{ key },
			{ target, resource: '', secret, current: { vendorId: '1:1' } },
		);
		expect(mock.mock.calls.map((c) => c[1]?.method)).toEqual([
			'GET',
			'GET',
			'POST',
			'POST',
			'DELETE',
		]);
		expect(String(mock.mock.calls[3]![1]?.body)).not.toContain('article_');
		mock
			.mockResolvedValueOnce(Response.json({ accounts: [{ id: 1 }] }))
			.mockResolvedValueOnce(new Response(null, { status: 401 }));
		await expect(
			contract.subscribe!({ key }, { target, resource: '', secret }),
		).rejects.toMatchObject({ code: 'needs_admin' });
	} finally {
		mock.mockRestore();
	}
});

it('keeps a receiver without a secret until its replacement succeeds', async () => {
	const target = 'https://example.org/receive?team=42';
	const key = JSON.stringify({
		baseUrl: 'https://app.chatwoot.com',
		key: secret,
	});
	const name =
		'Corsair ' +
		(await import('node:crypto'))
			.createHash('sha256')
			.update(target)
			.digest('hex')
			.slice(0, 24);
	const stale = { url: target, name, id: 2, subscriptions: [] };
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('offline'));
	const initial = () =>
		mock
			.mockResolvedValueOnce(Response.json({ accounts: [{ id: 1 }] }))
			.mockResolvedValueOnce(Response.json({ payload: { webhooks: [stale] } }));
	const req = { target, secret, resource: '', current: { vendorId: '1:2' } };
	try {
		initial().mockResolvedValueOnce(new Response(null, { status: 500 }));
		await expect(contract.subscribe!({ key }, req)).rejects.toThrow();
		expect(mock.mock.calls.map((c) => c[1]?.method)).toEqual([
			'GET',
			'GET',
			'POST',
		]);
		initial()
			.mockImplementationOnce(async (_, init) =>
				Response.json({
					payload: {
						webhook: {
							...JSON.parse(String(init?.body)).webhook,
							id: 3,
							secret,
						},
					},
				}),
			)
			.mockResolvedValueOnce(new Response(null, { status: 404 }));
		const made = await contract.subscribe!({ key }, req);
		expect(made.vendorId).toBe('1:3');
		const created = JSON.parse(String(mock.mock.calls[5]![1]?.body)).webhook;
		expect(created.url).toBe(target + '&corsair_receiver=1');
		expect(mock.mock.calls[6]![1]?.method).toBe('DELETE');
		mock
			.mockResolvedValueOnce(Response.json({ accounts: [{ id: 1 }] }))
			.mockResolvedValueOnce(
				Response.json({
					payload: { webhooks: [{ ...created, id: 3, secret }] },
				}),
			);
		expect(
			await contract.subscribe!({ key }, { ...req, current: made }),
		).toEqual(made);
		expect(mock).toHaveBeenCalledTimes(9);
	} finally {
		mock.mockRestore();
	}
});

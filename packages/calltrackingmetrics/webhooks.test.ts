import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { calltrackingmetrics } from './index';
import { webhookContract as contract, webhookSchemas } from './webhooks';

const secret = randomBytes(24).toString('hex');
it('checks the documented signature before running hooks', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			calltrackingmetrics({
				webhookSecret: secret,
				webhookHooks: { call: { inbound: { after } } },
			}),
		],
	});

	const rawBody = JSON.stringify({
		id: 629,
		sid: 'CA0123',
		account_id: 12345,
		name: 'private@example.org',
		direction: 'inbound',
		status: 'answered',
		unix_time: 1586811174,
		duration: 45,
		talk_time: 38,
		tracking_number_id: 5,
		tracking_number_sid: 'TPN0123',
		agent_id: 'USR0123',
		source_id: 1,
	});
	const headers = {
		'X-CTM-Time': '2026-12-01 10:00:00 -0500',
		'X-CTM-Signature': createHmac('sha1', secret)
			.update('2026-12-01 10:00:00 -0500' + rawBody)
			.digest('base64'),
	};
	const expected = {
		kind: 'inbound',
		id: '629',
		sid: 'CA0123',
		status: 'answered',
		trackingNumberId: 'TPN0123',
		agentId: 'USR0123',
	};

	const req = { headers, rawBody, query: {}, url: 'https://example.org/hook' };
	expect(await contract.verify(req, secret)).toBe(true);
	expect(await contract.verify(req, 'wrong')).toBe(false);
	expect(contract.eventName(req)).toBe('call.inbound');
	const result = await processWebhook(app, headers, rawBody);
	expect(result.response).toMatchObject({ success: true });
	expect(after).toHaveBeenCalledTimes(1);
	expect(after.mock.calls[0]![1]).toMatchObject({ data: expected });
	expect(JSON.stringify(after.mock.calls[0]![1].data)).not.toContain(
		'private@example.org',
	);
});
const deliver = (
	body: object,
	key = secret,
	time = '2026-12-01 10:00:00 -0500',
) => {
	const rawBody = JSON.stringify(body);
	return {
		headers: {
			'x-ctm-time': time,
			'x-ctm-signature': createHmac('sha1', key)
				.update(time + rawBody)
				.digest('base64'),
		},
		rawBody,
		query: {},
		url: 'https://example.org',
	};
};
it('refuses a changed time, body or key', async () => {
	const req = deliver({ id: 1, direction: 'form' });
	expect(await contract.verify(req, secret)).toBe(true);
	expect(
		await contract.verify({ ...req, rawBody: req.rawBody + ' ' }, secret),
	).toBe(false);
	expect(
		await contract.verify(
			{
				...req,
				headers: { ...req.headers, 'x-ctm-time': '2026-12-02 10:00:00 -0500' },
			},
			secret,
		),
	).toBe(false);
	expect(
		await contract.verify(
			{
				...req,
				headers: { 'x-ctm-signature': req.headers['x-ctm-signature'] },
			},
			secret,
		),
	).toBe(false);
	expect(await contract.verify(deliver({ id: 1 }, 'other'), secret)).toBe(
		false,
	);
	expect(await contract.verify(deliver({ id: 1 }, ''), '')).toBe(false);
});
it('names an event by its kind and ignores the rest', () => {
	const name = (body: object) => contract.eventName(deliver(body));
	expect(name({ id: 1, direction: 'msg_inbound' })).toBe('text.inbound');
	expect(name({ id: 1, direction: 'form' })).toBe('form.submitted');
	// A chat, a link to a record, and a name every object has
	for (const body of [
		{ id: 1, direction: 'chat' },
		{ resource_url: 'https://example.org' },
		{ id: 1, direction: 'constructor' },
	])
		expect(name(body)).toBeNull();
});
describe('webhook setup', () => {
	const key = JSON.stringify({
			key: 'fixture',
			secretKey: 'fixture-secret',
			accountId: '12345',
		}),
		target = 'https://hub.example.org/hook?c=1';
	const req = { target, secret: 'unused', resource: '' };
	const vendor = (
		create: (position: string, n: number) => Response,
		address = target,
		moments = ['end', 'inbound_text', 'outbound_text'],
		removal = 200,
	) => {
		let n = 0;
		return jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (_url, init) => {
				if (init?.method === 'POST')
					return create(JSON.parse(String(init.body)).position, ++n);
				if (init?.method === 'GET')
					return Response.json({
						webhook: {
							id: 1,
							weburl: address,
							position: moments[Number(String(_url).split('/').at(-1)) - 7],
						},
					});
				// 7, 8 and 9 are the old ones
				return Response.json(
					{ status: 'success' },
					{ status: /\/[789]$/.test(String(_url)) ? removal : 200 },
				);
			});
	};
	const ok = (position: string, n: number) =>
		Response.json({
			status: 'true',
			webhook: { id: n, position, weburl: target, password: null },
		});
	const calls = (mock: ReturnType<typeof vendor>, method: string) =>
		mock.mock.calls.filter(([, init]) => init?.method === method);
	afterEach(() => {
		jest.restoreAllMocks();
	});
	it('makes one webhook for each moment and signs with the secret key', async () => {
		const mock = vendor(ok);
		expect(await contract.subscribe!({ key }, req)).toEqual({
			vendorId: '1,2,3',
			secret: 'fixture-secret',
		});
		expect(
			calls(mock, 'POST').map(([, init]) => JSON.parse(String(init?.body))),
		).toEqual(
			['end', 'inbound_text', 'outbound_text'].map((position) => ({
				name: 'Corsair ' + position,
				weburl: target,
				position,
				hooktype: 'call',
			})),
		);
		expect(String(mock.mock.calls[0]![0])).toBe(
			'https://api.calltrackingmetrics.com/api/v1/accounts/12345/webhooks',
		);
	});
	it('keeps working webhooks and replaces ones for an old address', async () => {
		const current = { vendorId: '7,8,9' };
		let mock = vendor(ok);
		expect(await contract.subscribe!({ key }, { ...req, current })).toEqual({
			vendorId: '7,8,9',
			secret: 'fixture-secret',
		});
		expect(calls(mock, 'POST')).toHaveLength(0);
		mock.mockRestore();
		mock = vendor(ok, 'https://old.example.org/');
		expect(
			await contract.subscribe!({ key }, { ...req, current }),
		).toMatchObject({ vendorId: '1,2,3' });
		expect(
			calls(mock, 'DELETE').map(([url]) => String(url).split('/').at(-1)),
		).toEqual(['7', '8', '9']);
	});
	it('makes new ones when the address only starts the same or the moment was changed', async () => {
		const current = { vendorId: '7,8,9' };
		for (const mock of [
			() => vendor(ok, target + '0'),
			() => vendor(ok, target, ['end', 'end', 'outbound_text']),
		]) {
			const spy = mock();
			expect(
				await contract.subscribe!({ key }, { ...req, current }),
			).toMatchObject({ vendorId: '1,2,3' });
			spy.mockRestore();
		}
	});
	it('takes the new ones down when an old one can not be removed', async () => {
		const mock = vendor(ok, 'https://old.example.org/', undefined, 500);
		await expect(
			contract.subscribe!({ key }, { ...req, current: { vendorId: '7,8,9' } }),
		).rejects.toMatchObject({ status: 500 });
		expect(
			calls(mock, 'DELETE').map(([url]) => String(url).split('/').at(-1)),
		).toEqual(['7', '1', '2', '3']);
	});
	it('leaves nothing behind when one of them fails', async () => {
		const mock = vendor((position, n) =>
			n === 3
				? Response.json({ status: 'error', reason: 'private' }, { status: 406 })
				: ok(position, n),
		);
		await expect(contract.subscribe!({ key }, req)).rejects.toMatchObject({
			status: 406,
		});
		expect(
			calls(mock, 'DELETE').map(([url]) => String(url).split('/').at(-1)),
		).toEqual(['1', '2']);
		mock.mockRestore();
		const other = vendor((_position, n) => ok('end', n));
		await expect(contract.subscribe!({ key }, req)).rejects.toThrow(
			'another moment',
		);
		expect(calls(other, 'DELETE')).toHaveLength(2);
	});
	it('counts webhooks that are gone as removed', async () => {
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () =>
				Response.json({ error: 'not found' }, { status: 404 }),
			);
		await contract.unsubscribe!({ key }, { vendorId: '1,2,3', resource: '' });
		expect(mock).toHaveBeenCalledTimes(3);
		mock.mockImplementation(async () => Response.json({}, { status: 500 }));
		await expect(
			contract.unsubscribe!({ key }, { vendorId: '1', resource: '' }),
		).rejects.toThrow();
	});
});

it('publishes the record a before hook receives, for every event', async () => {
	const bodies = [
		{ id: 1, direction: 'inbound', account_id: 12345, unix_time: 1586811174 },
		{ id: 1, direction: 'outbound', account_id: 12345, unix_time: 1586811174 },
		{
			id: 1,
			direction: 'msg_inbound',
			account_id: 12345,
			unix_time: 1586811174,
		},
		{
			id: 1,
			direction: 'msg_outbound',
			account_id: 12345,
			unix_time: 1586811174,
		},
		{ id: 1, direction: 'form', account_id: 12345, unix_time: 1586811174 },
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
				calltrackingmetrics({
					webhookSecret: secret,
					webhookHooks: { [group!]: { [action!]: { before } } },
				}),
			],
		});
		const { response } = await processWebhook(
			app,
			{
				'X-CTM-Time': '2026-12-01 10:00:00 -0500',
				'X-CTM-Signature': createHmac('sha1', secret)
					.update('2026-12-01 10:00:00 -0500' + rawBody)
					.digest('base64'),
			},
			rawBody,
		);
		expect(response).toMatchObject({ success: true });
		const { payload } = before.mock.calls[0]![1];
		expect(webhookSchemas[path]!.payload.parse(payload)).toEqual(payload);
		seen.add(path);
	}
	expect([...seen].sort()).toEqual(Object.keys(webhookSchemas).sort());
});

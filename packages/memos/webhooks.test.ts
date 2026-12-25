import { createHmac } from 'node:crypto';
import { createCorsair, processWebhook } from 'corsair';
import { memos } from './index';

const plugin = memos();
const contract = plugin.webhookContract!;
const secret = `whsec_${Buffer.from('a made up key of some length').toString('base64')}`;
const now = () => String(Math.floor(Date.now() / 1000));
const delivery = (value: object, by = secret, time = now()) => {
	const rawBody = JSON.stringify(value);
	const key = by.startsWith('whsec_') ? Buffer.from(by.slice(6), 'base64') : by;
	const signature = createHmac('sha256', key)
		.update(`msg_1.${time}.${rawBody}`)
		.digest('base64');
	return {
		rawBody,
		query: {},
		url: 'https://hooks.example.org/a',
		headers: {
			'content-type': 'application/json',
			'webhook-id': 'msg_1',
			'webhook-timestamp': time,
			'webhook-signature': `v1,${signature}`,
		} as Record<string, string>,
	};
};
// What Memos 26.11.3 sent for a comment.
const sample = {
	url: 'https://hooks.example.org/a',
	activityType: 'memos.memo.comment.created',
	creator: 'users/sam',
	memo: {
		name: 'memos/E8fbpuysCdAWrWguvPYCVV',
		creator: 'users/sam',
		content: 'Shall we start in May?',
		visibility: 2,
		state: 1,
		parent: 'memos/5QtBQkGNKS8pJfnFgcns5F',
		property: {},
		snippet: 'Shall we start in May?',
		create_time: { seconds: 1798181962 },
		update_time: { seconds: 1798181962 },
	},
};
const handle = (value: object, by = secret) =>
	plugin.webhooks!.comment.created.handler(
		{ key: secret } as never,
		{ ...delivery(value, by), payload: value } as never,
	);

it('accepts a signed delivery and hands over names', async () => {
	const request = delivery(sample);
	expect(await contract.verify(request, secret)).toBe(true);
	expect(contract.eventName(request)).toBe('comment.created');
	const reply = await handle(sample);
	expect(reply).toEqual({
		success: true,
		data: {
			event: 'memos.memo.comment.created',
			memo: 'memos/E8fbpuysCdAWrWguvPYCVV',
			parent: 'memos/5QtBQkGNKS8pJfnFgcns5F',
			creator: 'users/sam',
			visibility: 'PROTECTED',
			state: 'NORMAL',
			createTime: '2026-12-25T06:59:22.000Z',
			updateTime: '2026-12-25T06:59:22.000Z',
		},
	});
	expect(JSON.stringify(reply)).not.toContain('May');
	const { payload } = plugin.webhookSchemas!['comment.created']!;
	expect(payload!.safeParse(Object(reply).data).success).toBe(true);
});

it.each(['created', 'updated', 'deleted'])('reads memo.%s', (action) => {
	const value = { ...sample, activityType: `memos.memo.${action}` };
	expect(contract.eventName(delivery(value))).toBe(`memo.${action}`);
});

it('keeps an event with an odd field', async () => {
	const memo = {
		...sample.memo,
		visibility: 'x',
		state: 99,
		create_time: 'x',
		update_time: { seconds: 1e20 },
	};
	await expect(handle({ ...sample, memo })).resolves.toMatchObject({
		success: true,
		data: {
			memo: sample.memo.name,
			visibility: undefined,
			state: undefined,
			createTime: undefined,
			updateTime: undefined,
		},
	});
});

it('takes a secret of your own as it is', async () => {
	expect(
		await contract.verify(delivery(sample, 'my-secret'), 'my-secret'),
	).toBe(true);
});

it('refuses a changed body, another secret, an old delivery, and a missing or doubled header', async () => {
	const good = delivery(sample);
	const old = String(Number(now()) - 3600);
	for (const [request, by] of [
		[{ ...good, rawBody: `${good.rawBody} ` }, secret],
		[good, 'another'],
		[good, ''],
		[delivery(sample, secret, old), secret],
		[{ ...good, headers: { ...good.headers, 'webhook-id': 'msg_2' } }, secret],
		[{ ...good, headers: {} }, secret],
		[
			{
				...good,
				headers: {
					...good.headers,
					'Webhook-Signature': good.headers['webhook-signature']!,
				},
			},
			secret,
		],
		[
			{ ...good, headers: { ...good.headers, 'webhook-signature': 'v1,' } },
			secret,
		],
	] as const)
		expect(await contract.verify(request, by)).toBe(false);
	await expect(handle(sample, 'another')).resolves.toMatchObject({
		success: false,
		statusCode: 401,
	});
});

it('leaves alone what is not one of its events', () => {
	for (const other of [
		{ ...sample, activityType: 'memos.user.created' },
		{ activityType: 'memos.memo.created' },
		{ hello: 'world' },
	])
		expect(contract.eventName(delivery(other))).toBeNull();
	const matches = (headers: object, body: object) =>
		plugin.pluginWebhookMatcher!({ headers, body } as never);
	const { headers } = delivery(sample);
	expect(matches(headers, sample)).toBe(true);
	expect(matches({}, sample)).toBe(false);
	expect(matches(headers, { hello: 'world' })).toBe(false);
});

describe('hooks of your own', () => {
	type Hooks = NonNullable<
		NonNullable<
			NonNullable<Parameters<typeof memos>[0]>['webhookHooks']
		>['comment']
	>['created'];
	const receive = (created: Hooks, by = secret) => {
		const corsair = createCorsair({
			plugins: [
				memos({
					webhookSecret: secret,
					webhookHooks: { comment: { created } },
				}),
			],
		});
		const { headers, rawBody } = delivery(sample, by);
		return processWebhook(corsair, headers, rawBody);
	};
	const named = {
		event: 'memos.memo.comment.created',
		memo: sample.memo.name,
		parent: sample.memo.parent,
		creator: 'users/sam',
	};

	it('get the named fields, and hand on what they change', async () => {
		const seen = jest.fn();
		const after = jest.fn();
		const result = await receive({
			before: (ctx, args) => {
				seen(args.payload);
				const payload = { ...args.payload, creator: 'users/robin' };
				return {
					ctx,
					args: { ...args, payload },
					continue: true,
					passToAfter: 'note',
				};
			},
			after: (_ctx, response, note) => after(response.data, note),
		});
		expect(seen).toHaveBeenCalledTimes(1);
		expect(seen.mock.calls[0][0]).toMatchObject(named);
		// The text of a memo is for memos.get, not for a hook.
		expect(JSON.stringify(seen.mock.calls)).not.toContain('May');
		const changed = { ...named, creator: 'users/robin' };
		expect(after).toHaveBeenCalledTimes(1);
		expect(after).toHaveBeenCalledWith(
			expect.objectContaining(changed),
			'note',
		);
		expect(result).toMatchObject({
			plugin: 'memos',
			action: 'comment.created',
			response: { success: true },
		});
	});

	it('can skip a delivery', async () => {
		const after = jest.fn();
		const result = await receive({
			before: (ctx, args) => ({ ctx, args, continue: false }),
			after,
		});
		expect(result.response).toEqual({ success: true });
		expect(after).not.toHaveBeenCalled();
	});

	it('never see a delivery with a wrong signature', async () => {
		const before = jest.fn();
		const after = jest.fn();
		const result = await receive({ before, after }, 'another');
		expect(result.response).toMatchObject({ success: false, statusCode: 401 });
		expect(before).not.toHaveBeenCalled();
		expect(after).not.toHaveBeenCalled();
	});
});

describe('setting up a webhook', () => {
	const ctx = {
		key: JSON.stringify({
			baseUrl: 'https://memos.example.org',
			key: 'fixture',
		}),
	};
	const target = 'https://hooks.example.org/ours';
	const hook = (id: string, url = target) => ({
		name: `users/robin/webhooks/${id}`,
		url,
		signingSecretSet: true,
	});
	let there: ReturnType<typeof hook>[];
	/** What another setup saves at the same moment. */
	let late: ReturnType<typeof hook>[];
	let calls: string[];
	beforeEach(() => {
		calls = [];
		late = [];
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
			const path = new URL(String(url)).pathname.replace('/api/', '');
			calls.push(`${init?.method} ${path}`);
			const answer = (body: object) => new Response(JSON.stringify(body));
			if (path === 'auth/me') return answer({ user: { name: 'users/robin' } });
			if (path.endsWith(':getSigningSecret'))
				return answer({ signingSecret: secret });
			if (init?.method === 'POST') {
				expect(JSON.parse(String(init.body))).toEqual({
					url: target,
					displayName: 'Corsair',
				});
				there = [...there, hook('new'), ...late];
				return answer(hook('new'));
			}
			if (init?.method === 'DELETE') {
				there = there.filter(({ name }) => name !== path);
				return answer({});
			}
			return answer({ webhooks: there });
		});
	});
	afterEach(() => jest.restoreAllMocks());
	const subscribe = (current?: { vendorId: string }) =>
		contract.subscribe!(ctx, { target, secret: 'hub', resource: '', current });
	const saved = (id: string) => `users/robin/webhooks/${id} ${target}`;

	const names = () => there.map(({ name }) => name.split('/').pop());

	it('makes one', async () => {
		there = [hook('mine', 'https://example.org/mine')];
		await expect(subscribe()).resolves.toEqual({
			vendorId: saved('new'),
			secret,
		});
		expect(names()).toEqual(['mine', 'new']);
	});

	it('takes the one that is there, and removes a second one', async () => {
		there = [hook('first'), hook('second')];
		await expect(subscribe()).resolves.toEqual({
			vendorId: saved('first'),
			secret,
		});
		expect(names()).toEqual(['first']);
		expect(calls.some((call) => call.startsWith('POST'))).toBe(false);
	});

	it('agrees with another setup at the same moment', async () => {
		there = [];
		late = [hook('a-later-one')];
		await expect(subscribe()).resolves.toEqual({
			vendorId: saved('new'),
			secret,
		});
		expect(names()).toEqual(['new']);
	});

	it('keeps the one it has', async () => {
		there = [hook('ours')];
		await expect(subscribe({ vendorId: saved('ours') })).resolves.toEqual({
			vendorId: saved('ours'),
			secret,
		});
		expect(calls.some((call) => /^(POST|DELETE)/.test(call))).toBe(false);
	});

	it('removes only its own', async () => {
		there = [hook('ours')];
		await contract.unsubscribe!(ctx, { vendorId: saved('ours'), resource: '' });
		expect(calls.at(-1)).toBe('DELETE users/robin/webhooks/ours');
		there = [hook('ours', 'https://example.org/mine')];
		calls = [];
		await contract.unsubscribe!(ctx, { vendorId: saved('ours'), resource: '' });
		expect(calls.some((call) => call.startsWith('DELETE'))).toBe(false);
	});
});

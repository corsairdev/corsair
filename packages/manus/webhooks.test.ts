import { createHash, createSign, generateKeyPairSync } from 'node:crypto';
import { WebhookSubscribeError } from 'corsair/core';
import { send } from './client';
import { manus } from './index';
import { webhookSchemas } from './webhooks';

const pair = () =>
	generateKeyPairSync('rsa', {
		modulusLength: 2048,
		publicKeyEncoding: { type: 'spki', format: 'pem' },
		privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
	});
const { publicKey, privateKey } = pair();
const url = 'https://hooks.example.org/manus?connection=1';
const plugin = manus({ key: 'fixture', webhookUrl: url });
const contract = plugin.webhookContract!;
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});

function delivery(value: object, at = Math.floor(Date.now() / 1000), to = url) {
	const rawBody = JSON.stringify(value);
	const digest = createHash('sha256').update(rawBody).digest('hex');
	return {
		rawBody,
		query: {},
		url,
		headers: {
			'content-type': 'application/json',
			'x-webhook-timestamp': String(at),
			'x-webhook-signature': createSign('RSA-SHA256')
				.update(`${at}.${to}.${digest}`)
				.sign(privateKey, 'base64'),
		},
	};
}
const task = {
	task_id: 'task_abc123',
	task_title: 'Generate quarterly sales report',
	task_url: 'https://manus.im/app/task_abc123',
};
// The payloads of https://open.manus.ai/docs/v2/webhooks-overview
const created = {
	event_id: 'task_created_task_abc123',
	event_type: 'task_created',
	task_detail: task,
};
const asked = {
	event_id: 'task_stopped_task_abc123',
	event_type: 'task_stopped',
	task_detail: {
		...task,
		message: 'Which option would you prefer?',
		attachments: [],
		stop_reason: 'ask',
		question_expectation: {
			event_id: 'ask_abc123',
			options: ['Bistro Milano', 'Garden Terrace'],
			selection_mode: 'single',
			response_method: 'send_message',
		},
	},
};
const finished = {
	...asked,
	task_detail: {
		...task,
		message: 'The report is ready.',
		attachments: [
			{
				file_name: 'q4-sales-report.pdf',
				url: 'https://s3.amazonaws.com/manus-files/reports/q4-sales-report.pdf',
				size_bytes: 2048576,
			},
		],
		stop_reason: 'finish',
		structured_output: { success: true, value: { total: 3 }, error: null },
	},
};
const deleted = {
	event_id: 'task_deleted_task_abc123_1760256000',
	event_type: 'task_deleted',
	task_detail: task,
};

it.each([
	[created, 'task.created'],
	[asked, 'task.stopped'],
	[finished, 'task.stopped'],
	[deleted, 'task.deleted'],
])('accepts a signed delivery: %#', async (value, name) => {
	const request = delivery(value);
	expect(await contract.verify(request, publicKey)).toBe(true);
	expect(contract.eventName(request)).toBe(name);
	expect(
		plugin.pluginWebhookMatcher!({
			headers: request.headers,
			body: value,
		} as never),
	).toBe(true);
});

it('accepts a signed event it does not know, and gives it no name', async () => {
	const request = delivery({ event_type: 'test' });
	expect(await contract.verify(request, publicKey)).toBe(true);
	expect(contract.eventName(request)).toBeNull();
});

it('reads a key whose line breaks were saved as text', async () => {
	const saved = publicKey.replaceAll('\n', '\\n');
	expect(await contract.verify(delivery(created), saved)).toBe(true);
});

it('refuses what Manus did not sign', async () => {
	const good = delivery(created);
	const now = Math.floor(Date.now() / 1000);
	const signature = good.headers['x-webhook-signature'];
	for (const [request, key] of [
		[{ ...good, rawBody: `${good.rawBody} ` }, publicKey],
		[{ ...good, url: 'https://hooks.example.org/manus' }, publicKey],
		[delivery(created, now, 'https://other.example.org/'), publicKey],
		[delivery(created, now - 301), publicKey],
		[delivery(created, now + 301), publicKey],
		[good, pair().publicKey],
		[good, 'not a key'],
		[good, ''],
		[
			{
				...good,
				headers: { ...good.headers, 'x-webhook-signature': undefined },
			},
			publicKey,
		],
		[
			{
				...good,
				headers: { ...good.headers, 'X-Webhook-Signature': signature },
			},
			publicKey,
		],
	] as const)
		expect(await contract.verify(request, key)).toBe(false);
});

const handle = (
	value: object,
	name: string,
	by = plugin,
	request = delivery(value),
) =>
	// The tree is read by name here.
	Reflect.get(by.webhooks!.task, name).handler(
		{ key: publicKey, options: by.options, tenantId: 'default' },
		{ ...request, payload: value },
	);

it('hands over the answer, the files and the question', async () => {
	expect(await handle(finished, 'stopped')).toEqual({
		success: true,
		data: {
			event: 'task_stopped',
			eventId: 'task_stopped_task_abc123',
			taskId: 'task_abc123',
			title: 'Generate quarterly sales report',
			url: 'https://manus.im/app/task_abc123',
			message: 'The report is ready.',
			stopReason: 'finish',
			attachments: [
				{
					name: 'q4-sales-report.pdf',
					url: 'https://s3.amazonaws.com/manus-files/reports/q4-sales-report.pdf',
					bytes: 2048576,
				},
			],
			structuredOutput: { success: true, value: { total: 3 }, error: null },
		},
	});
	expect((await handle(asked, 'stopped')).data).toMatchObject({
		stopReason: 'ask',
		question: {
			options: ['Bistro Milano', 'Garden Terrace'],
			selectionMode: 'single',
		},
	});
	expect(await handle(created, 'stopped')).toMatchObject({
		success: false,
		statusCode: 400,
	});
});

it('checks the address from the settings, not from the request', async () => {
	const refused = { success: false, statusCode: 401 };
	expect(
		await handle(
			created,
			'created',
			manus({ key: 'fixture' }) as typeof plugin,
		),
	).toMatchObject(refused);
	// Only the options differ, so it can stand in for the plugin above.
	const perTenant = manus({
		key: 'fixture',
		webhookUrl: (tenant) => `https://hooks.example.org/${tenant}`,
	}) as unknown as typeof plugin;
	const at = Math.floor(Date.now() / 1000);
	expect(
		await handle(
			created,
			'created',
			perTenant,
			delivery(created, at, 'https://hooks.example.org/default'),
		),
	).toMatchObject({ success: true });
	expect(await handle(created, 'created', perTenant)).toMatchObject(refused);
});

it('runs a before hook only on a signed delivery', async () => {
	const seen: object[] = [];
	const guarded = manus({
		webhookUrl: url,
		webhookHooks: {
			task: {
				created: {
					before: (ctx, args) => {
						seen.push(args.payload);
						return { ctx, args, continue: true };
					},
				},
			},
		},
	});
	const before = guarded.webhookHooks!.task!.created!.before!;
	const args = { ...delivery(created), payload: created };
	const ctx = { options: guarded.options, tenantId: 'default' };
	await before({ ...ctx, key: publicKey } as never, args as never);
	expect(seen).toEqual([expect.objectContaining({ taskId: 'task_abc123' })]);
	// The documented payload is what the hook got, not what Manus sent.
	const documented = webhookSchemas['task.created']!.payload;
	expect(documented.parse(seen[0])).toEqual(seen[0]);
	expect(documented.safeParse(created).success).toBe(false);
	await before({ ...ctx, key: pair().publicKey } as never, args as never);
	expect(seen).toHaveLength(1);
});

describe('registering the webhook', () => {
	const ctx = { key: JSON.stringify({ key: 'fixture' }) };
	const request = { target: url, secret: 'unused', resource: '' };
	const hook = (id: string, to = url, status = 'active') => ({
		id,
		url: to,
		status,
		created_at: 1764547200,
	});
	const answer = (value: object) =>
		mock.mockResolvedValueOnce(
			Response.json({ ok: true, request_id: 'req_abc123', ...value }),
		);
	const keyed = () =>
		answer({ public_key: publicKey, algorithm: 'RSA-SHA256' });
	const calls = () =>
		mock.mock.calls.map(([to, init]) => [
			new URL(String(to)).pathname,
			init?.body ? JSON.parse(String(init.body)) : undefined,
		]);

	it('makes one and removes only its own old ones', async () => {
		keyed();
		answer({
			data: [
				hook('other', 'https://a.example.org/'),
				hook('idle', url, 'inactive'),
			],
		});
		answer({ webhook: hook('new') });
		answer({});
		answer({});
		expect(
			await contract.subscribe!(ctx, {
				...request,
				current: { vendorId: 'before' },
			}),
		).toEqual({ vendorId: 'new', secret: publicKey });
		expect(calls().slice(2)).toEqual([
			['/v2/webhook.create', { url }],
			['/v2/webhook.delete', { webhook_id: 'idle' }],
			['/v2/webhook.delete', { webhook_id: 'before' }],
		]);
	});

	it('keeps an active one', async () => {
		keyed();
		answer({ data: [hook('kept')] });
		expect(
			await contract.subscribe!(ctx, {
				...request,
				current: { vendorId: 'kept' },
			}),
		).toEqual({ vendorId: 'kept', secret: publicKey });
		expect(mock).toHaveBeenCalledTimes(2);
	});

	it('tells addresses apart by their query, and shows none of its values', async () => {
		const open = 'https://hooks.example.org/manus?connection=';
		const target = `${open}a`;
		const other = hook('other', `${open}b`);
		keyed();
		answer({ data: [other, hook('ours', target)] });
		expect(await contract.subscribe!(ctx, { ...request, target })).toEqual({
			vendorId: 'ours',
			secret: publicKey,
		});
		expect(mock).toHaveBeenCalledTimes(2);
		answer({ data: [other] });
		expect(await send(ctx.key, 'webhooks.list', {})).toMatchObject({
			data: [{ url: `${open}[set]` }],
		});
	});

	it('says when a sign-in cannot set up webhooks', async () => {
		mock.mockResolvedValueOnce(
			Response.json(
				{ ok: false, error: { code: 'permission_denied', message: 'no' } },
				{ status: 403 },
			),
		);
		const error = await contract.subscribe!(ctx, request).catch((e) => e);
		expect(error).toBeInstanceOf(WebhookSubscribeError);
		expect(error.code).toBe('not_supported');
	});

	it('takes a webhook that is gone as removed', async () => {
		mock.mockResolvedValueOnce(new Response('{}', { status: 404 }));
		await contract.unsubscribe!(ctx, { vendorId: 'gone', resource: '' });
		mock.mockResolvedValueOnce(new Response('{}', { status: 500 }));
		await expect(
			contract.unsubscribe!(ctx, { vendorId: 'gone', resource: '' }),
		).rejects.toThrow('500');
	});
});

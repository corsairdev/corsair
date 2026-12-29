import { createHmac } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { guesty } from './index';
import { credential } from './test-credential';
import { webhookContract, webhookSchemas } from './webhooks';

// One delivery for each event, from Guesty's webhook guides.
type Body = { event: string; [field: string]: object | string };
const cases: [string, Body][] = JSON.parse(
	readFileSync(__dirname + '/webhooks.json', 'utf8'),
);
const secret = 'whsec_MfKQ9r8GKYqrTwjUPD8ILPZIo2LaLaSw';
const url = 'https://example.org/hook';
// Svix's published example: this secret, ID, time and body give this signature.
const example = {
	url,
	query: {},
	rawBody: '{"test": 2432232314}',
	headers: {
		'svix-id': 'msg_p5jXN8AQM9LWM0D4loKWxJek',
		'svix-timestamp': '1614265330',
		'svix-signature': 'v1,g0hM9SsE+OTPJTGt/tmIKtSyZlE3uFJELVlNIOLJ1OE=',
	},
};
function delivery(body: object, time = Math.floor(Date.now() / 1000)) {
	const rawBody = JSON.stringify(body);
	const sign = createHmac('sha256', Buffer.from(secret.slice(6), 'base64'))
		.update(`msg_1.${time}.${rawBody}`)
		.digest('base64');
	return {
		url,
		query: {},
		rawBody,
		headers: {
			'svix-id': 'msg_1',
			'svix-timestamp': String(time),
			'svix-signature': 'v1,b3RoZXI= v1,' + sign,
		},
	};
}

it("accepts Svix's own example at its time and refuses it later", () => {
	const clock = jest.spyOn(Date, 'now').mockReturnValue(1614265330_000);
	expect(webhookContract.verify(example, secret)).toBe(true);
	expect(
		webhookContract.verify({ ...example, rawBody: '{"test": 1}' }, secret),
	).toBe(false);
	clock.mockReturnValue(1614265330_000 + 301_000);
	expect(webhookContract.verify(example, secret)).toBe(false);
});
it('refuses a wrong, empty or missing secret and signature', () => {
	const request = delivery(cases[0]![1]);
	expect(webhookContract.verify(request, secret)).toBe(true);
	for (const bad of ['', 'whsec_', 'whsec_b3RoZXI='])
		expect(webhookContract.verify(request, bad)).toBe(false);
	for (const name of ['svix-id', 'svix-timestamp', 'svix-signature'])
		expect(
			webhookContract.verify(
				{ ...request, headers: { ...request.headers, [name]: undefined } },
				secret,
			),
		).toBe(false);
});
it('has a delivery for every event', () => {
	expect(cases.map(([name]) => name).sort()).toEqual(
		Object.keys(webhookSchemas).sort(),
	);
});
it.each(cases)(
	'reads %s, before and after hooks included',
	async (name, body) => {
		const [group, action] = name.split('.') as [string, string];
		const before = jest.fn(async (ctx, args) => ({ ctx, args }));
		const after = jest.fn();
		const app = createCorsair({
			plugins: [
				guesty({
					webhookSecret: secret,
					webhookHooks: { [group]: { [action]: { before, after } } },
				}),
			],
		});
		const { headers, rawBody } = delivery(body);
		const { response } = await processWebhook(app, headers, rawBody);
		expect(response).toMatchObject({ success: true });
		expect(webhookContract.eventName(delivery(body))).toBe(name);
		const { payload } = before.mock.calls[0]![1];
		expect(
			webhookSchemas[name as keyof typeof webhookSchemas].payload.parse(
				payload,
			),
		).toEqual(payload);
		expect(after.mock.calls[0]![1].data).toMatchObject({
			event: body.event,
			deliveryId: 'msg_1',
		});
		expect(JSON.stringify(after.mock.calls[0]![1].data)).toMatch(
			/"(reservation|listing|guest|task)Id":"/,
		);
	},
);
it('gives the text of a message, so someone can answer it', async () => {
	const [, body] = cases.find(([name]) => name === 'messages.received')!;
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			guesty({
				webhookSecret: secret,
				webhookHooks: { messages: { received: { after } } },
			}),
		],
	});
	const { headers, rawBody } = delivery(body);
	await processWebhook(app, headers, rawBody);
	expect(after.mock.calls[0]![1].data).toMatchObject({
		conversationId: '630f63c09dcce60032d93a7f',
		message: { module: 'email', from: 'name@guesty.com' },
	});
});

// Setup reads the key alone from the bound context.
const ctx = { key: credential() } as never;
const wanted = cases.map(([, body]) => body.event);
const target = 'https://hub.example.org/in/1';
const request = { target, secret: 'unused', resource: '' };
// Guesty's webhook routes, with what is stored and what was asked.
function vendor(hooks: { _id: string; url: string; events: string[] }[]) {
	const asked: string[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (address, init) => {
		const { pathname, searchParams } = new URL(String(address));
		const route = (init?.method ?? 'GET') + ' ' + pathname.replace('/v1', '');
		asked.push(route);
		if (route === 'GET /webhooks') return Response.json(hooks);
		if (route === 'GET /webhooks-v2/secret') {
			expect(searchParams.get('url')).toBe(target);
			return Response.json({ key: secret });
		}
		const body = init?.body ? JSON.parse(String(init.body)) : undefined;
		if (route === 'POST /webhooks')
			return Response.json({ _id: 'new', ...body }, { status: 201 });
		if (body) expect(body).toEqual({ url: target, events: wanted });
		return new Response(null, { status: 204 });
	});
	return asked;
}
it('makes a webhook with its secret, and leaves the others alone', async () => {
	const asked = vendor([
		{ _id: 'theirs', url: 'https://other.example', events: [] },
	]);
	expect(await webhookContract.subscribe(ctx, request)).toEqual({
		vendorId: 'new',
		secret,
	});
	expect(asked).toEqual([
		'GET /webhooks',
		'POST /webhooks',
		'GET /webhooks-v2/secret',
	]);
});
it('keeps a webhook that is right and repairs one that misses events', async () => {
	let asked = vendor([{ _id: 'ours', url: target, events: wanted }]);
	expect(await webhookContract.subscribe(ctx, request)).toEqual({
		vendorId: 'ours',
		secret,
	});
	expect(asked).toEqual(['GET /webhooks', 'GET /webhooks-v2/secret']);
	jest.restoreAllMocks();
	asked = vendor([{ _id: 'ours', url: target, events: ['task.created'] }]);
	await webhookContract.subscribe(ctx, request);
	expect(asked).toContain('PUT /webhooks/ours');
	expect(asked.join()).not.toMatch(/POST|DELETE/);
});
it('says when the application may not manage webhooks', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({}, { status: 403 }));
	await expect(webhookContract.subscribe(ctx, request)).rejects.toMatchObject({
		code: 'missing_scope',
	});
});
it('takes a webhook that is already gone for removed, and nothing else', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async () => Response.json({}, { status: 404 }))
		.mockImplementationOnce(async () => Response.json({}, { status: 500 }));
	const gone = { vendorId: 'x', resource: '' };
	await webhookContract.unsubscribe(ctx, gone);
	await expect(webhookContract.unsubscribe(ctx, gone)).rejects.toThrow('500');
	expect(spy).toHaveBeenCalledTimes(2);
});
it('removes its own webhook', async () => {
	const asked = vendor([]);
	await webhookContract.unsubscribe(ctx, { vendorId: 'ours', resource: '' });
	expect(asked).toEqual(['DELETE /webhooks/ours']);
});

import { createHmac } from 'node:crypto';
import { smallestai } from './index';

const plugin = smallestai();
const contract = plugin.webhookContract!;
const secret = 'whsec_fixture';
const now = () => Math.floor(Date.now() / 1000);
const hmac = (text: string, by = secret) =>
	createHmac('sha256', by).update(text).digest('hex');
const agentId = '69fc7dd072a0c1d28d948ace';
const sample = (eventType: string) => ({
	id: 'evt_1',
	url: 'https://hooks.example.org/a',
	description: '',
	event: `${agentId}.${eventType}`,
	metadata: {
		agentId,
		eventType,
		conversationType: 'telephonyOutbound',
		callId: 'CALL-1758124225863-80752e',
		toPhone: '+14155550101',
		transcript: [{ role: 'user', content: 'private' }],
	},
});
const delivery = (value: object, headers?: Record<string, string>) => {
	const rawBody = JSON.stringify(value);
	const time = now();
	return {
		rawBody,
		query: {},
		url: 'https://hooks.example.org/a',
		headers:
			headers ??
			({
				'webhook-id': 'evt_1',
				'webhook-timestamp': String(time),
				'webhook-signature': `t=${time},v1=${hmac(`${time}.${rawBody}`)}`,
				'x-signature': hmac(rawBody),
			} as Record<string, string>),
	};
};
const handle = (
	action: 'started' | 'ended' | 'analyzed',
	value: object,
	key = secret,
) =>
	plugin.webhooks!.call[action].handler(
		{ key } as never,
		{ ...delivery(value), payload: value } as never,
	);

it.each([
	['pre-conversation', 'started'],
	['post-conversation', 'ended'],
	['analytics-completed', 'analyzed'],
] as const)(
	'accepts a signed %s and hands over ids only',
	async (event, action) => {
		const value = sample(event);
		const request = delivery(value);
		expect(await contract.verify(request, secret)).toBe(true);
		expect(contract.eventName(request)).toBe(`call.${action}`);
		const reply = await handle(action, value);
		expect(reply).toEqual({
			success: true,
			data: {
				event,
				id: 'evt_1',
				callId: 'CALL-1758124225863-80752e',
				agentId,
				conversationType: 'telephonyOutbound',
			},
		});
		const { payload } = plugin.webhookSchemas![`call.${action}`]!;
		expect(payload!.safeParse(Object(reply).data).success).toBe(true);
	},
);

it('accepts one of two signatures while the secret changes, and the older signature alone', async () => {
	const value = sample('post-conversation');
	const body = JSON.stringify(value);
	const time = now();
	const two = `t=${time}, v1=${hmac(`${time}.${body}`, 'old')}, v1=${hmac(`${time}.${body}`)}`;
	expect(
		await contract.verify(
			delivery(value, { 'Webhook-Signature': two }),
			secret,
		),
	).toBe(true);
	expect(
		await contract.verify(
			delivery(value, { 'X-Signature': hmac(body) }),
			secret,
		),
	).toBe(true);
});

it('refuses a changed body, another secret, an old delivery and odd signatures', async () => {
	const value = sample('post-conversation');
	const good = delivery(value);
	const old = now() - 301;
	const soon = now() + 301;
	const signature = good.headers['webhook-signature']!;
	const withHeaders = (headers: Record<string, string>) => ({
		...good,
		headers,
	});
	for (const [request, by] of [
		[{ ...good, rawBody: `${good.rawBody} ` }, secret],
		[good, 'another'],
		[good, ''],
		[withHeaders({}), secret],
		[
			withHeaders({
				'webhook-signature': `t=${old},v1=${hmac(`${old}.${good.rawBody}`)}`,
			}),
			secret,
		],
		[
			withHeaders({
				'webhook-signature': `t=${soon},v1=${hmac(`${soon}.${good.rawBody}`)}`,
			}),
			secret,
		],
		[
			withHeaders({ 'webhook-signature': signature.replace(/^t=\d+,/, '') }),
			secret,
		],
		[
			withHeaders({ 'webhook-signature': signature.replace('v1=', 'v0=') }),
			secret,
		],
		[withHeaders({ 'webhook-signature': signature.slice(0, -2) }), secret],
		[
			withHeaders({
				'webhook-signature': signature,
				'Webhook-Signature': signature,
			}),
			secret,
		],
		// A bad new signature is not saved by a good old one.
		[
			withHeaders({
				'webhook-signature': `t=${old},v1=00`,
				'x-signature': hmac(good.rawBody),
			}),
			secret,
		],
		[withHeaders({ 'x-signature': hmac(`${good.rawBody} `) }), secret],
	] as const)
		expect(await contract.verify(request, by)).toBe(false);
	await expect(handle('ended', value, 'another')).resolves.toMatchObject({
		success: false,
		statusCode: 401,
	});
});

it('keeps an event with an odd field and leaves alone what is not one of its events', async () => {
	const { metadata, ...rest } = sample('post-conversation');
	await expect(
		handle('ended', {
			...rest,
			id: 5,
			metadata: { ...metadata, conversationType: {} },
		}),
	).resolves.toMatchObject({
		success: true,
		data: { callId: metadata.callId },
	});
	for (const other of [
		sample('something-new'),
		{ ...rest, metadata: { ...metadata, callId: undefined } },
		{ hello: 'world' },
	]) {
		const request = delivery(other);
		expect(contract.eventName(request)).toBeNull();
		expect(
			plugin.webhooks!.call.ended.match({ ...request, body: other } as never),
		).toBe(false);
	}
});

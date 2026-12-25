import { createHmac } from 'node:crypto';
import { webinargeek } from './index';

const plugin = webinargeek({ key: 'fixture' });
const secret = "It's a secret";
const contract = plugin.webhookContract!;
const sign = (body: string, by = secret) =>
	`sha256=${createHmac('sha256', by).update(body).digest('hex')}`;
const delivery = (value: object, by = secret) => {
	const rawBody = JSON.stringify(value);
	return {
		rawBody,
		query: {},
		url: 'https://hooks.example.org/a',
		headers: {
			'content-type': 'application/json',
			'user-agent': 'WebinarGeek',
			id: '11111111',
			signature: sign(rawBody, by),
		},
	};
};
const registration = {
	id: '2222222',
	event: 'webinar_subscribed',
	timestamp: 1238716248712,
	entity_type: 'Subscription',
	entity: {
		id: 9,
		email: 'sam@example.org',
		episode: { id: 7, webinar_id: 5 },
		broadcast: { id: 8 },
	},
};
const question = {
	...registration,
	event: 'webinar_question_request',
	entity_type: 'QuestionRequest',
	entity: {
		id: 3,
		webinar_id: 5,
		episode_id: 7,
		broadcast_id: 8,
		subscription_id: 9,
		question: 'Is there a replay?',
		kind: 'live',
	},
};

it('makes the signature WebinarGeek publishes', () => {
	expect(sign('"Hello World!"')).toBe(
		'sha256=a6353e505082e0614d4f1760c1d25e523ee34141bd2d2e5ef1e4648fc1ed128b',
	);
});

it.each([
	[registration, 'registration.created'],
	[question, 'questionRequest.created'],
	[{ ...registration, event: 'webinar_ended_soon' }, 'activity.received'],
	[{ ...registration, event: 'activity' }, 'activity.received'],
])('accepts a signed delivery: %#', async (value, name) => {
	const request = delivery(value);
	expect(await contract.verify(request, secret)).toBe(true);
	expect(contract.eventName(request)).toBe(name);
	expect(
		plugin.pluginWebhookMatcher!({
			headers: request.headers,
			body: value,
		} as never),
	).toBe(true);
});

it('accepts signed words it cannot read, and gives them no name', async () => {
	const rawBody = '"Hello World!"';
	const request = { ...delivery({}), rawBody };
	request.headers.signature = sign(rawBody);
	expect(await contract.verify(request, secret)).toBe(true);
	expect(contract.eventName(request)).toBeNull();
});

it('refuses a changed body, another secret, a missing or doubled signature', async () => {
	const good = delivery(registration);
	for (const [request, by] of [
		[{ ...good, rawBody: `${good.rawBody} ` }, secret],
		[good, 'another'],
		[good, ''],
		[{ ...good, headers: { ...good.headers, signature: undefined } }, secret],
		[
			{
				...good,
				headers: { ...good.headers, Signature: good.headers.signature },
			},
			secret,
		],
	] as const)
		expect(await contract.verify(request, by)).toBe(false);
});

it('hands over ids, not the person or the question', async () => {
	const handle = async (value: object, group: string, name: string) => {
		const request = delivery(value);
		// The tree is read by name here.
		const hook = Reflect.get(Reflect.get(plugin.webhooks!, group), name);
		return hook.handler({ key: secret }, { ...request, payload: value });
	};
	expect(await handle(registration, 'registration', 'created')).toEqual({
		success: true,
		data: {
			event: 'webinar_subscribed',
			eventName: 'webinar_subscribed',
			deliveryId: '2222222',
			timestamp: 1238716248712,
			entityType: 'Subscription',
			entityId: 9,
			webinarId: 5,
			episodeId: 7,
			broadcastId: 8,
			subscriptionId: 9,
		},
	});
	const asked = (await handle(question, 'questionRequest', 'created')).data;
	expect(asked).toMatchObject({ entityId: 3, subscriptionId: 9 });
	expect(JSON.stringify(asked)).not.toMatch(/replay|sam@/);
	expect(await handle(question, 'registration', 'created')).toMatchObject({
		success: false,
		statusCode: 400,
	});
});

it('ignores a delivery without the WebinarGeek mark', () => {
	for (const headers of [
		{ 'user-agent': 'WebinarGeek' },
		{ signature: 'sha256=00' },
	])
		expect(
			plugin.pluginWebhookMatcher!({ headers, body: registration } as never),
		).toBe(false);
});

it('runs a before hook only on a signed delivery', async () => {
	const seen: object[] = [];
	const guarded = webinargeek({
		webhookHooks: {
			registration: {
				created: {
					before: (ctx, args) => {
						seen.push(args.payload);
						return { ctx, args, continue: true };
					},
				},
			},
		},
	});
	const before = guarded.webhookHooks!.registration!.created!.before!;
	const request = delivery(registration);
	const args = { ...request, payload: registration };
	await before({ key: secret } as never, args as never);
	expect(seen).toHaveLength(1);
	expect(seen[0]).not.toHaveProperty('entity');
	await before({ key: 'another' } as never, args as never);
	expect(seen).toHaveLength(1);
});

import { createHmac } from 'node:crypto';
import type { ElasticEmailContext } from './index';
import {
	elasticemailWebhooksNested,
	matchElasticEmailTenant,
	verifyElasticEmailSignature,
} from './webhooks';

const id = '8a0f3a52-4b8e-4c8e-9a53-1f7c2a3b4c5d';
const secret = 'whsec_test';
const target = '/hooks/elastic?v=2';
const context = {
	key: secret,
	tenantId: 'default',
	options: { webhookRequestTarget: target },
} as ElasticEmailContext;

it.each([
	[
		'POST',
		'/hook?x=1',
		'{"transaction":"t1"}',
		'3eddf396ecc5cc3256d20d0f31ec0b3ac351078e0214db59a4089a805e156da3',
	],
	[
		'GET',
		'/hook?transaction=t1&to=a%40b.com',
		'',
		'675c068436a0b4b249a89bef940c764c71d0331050b48ad7bc8425106d14e33c',
	],
] as const)(
	'verifies Elastic Email’s published %s signature',
	(method, path, body, digest) => {
		const headers = {
			'x-elasticemail-timestamp': '1700000000',
			'x-elasticemail-signature': `v2=ignored, v1=${digest}`,
		};
		expect(
			verifyElasticEmailSignature(
				headers,
				method,
				path,
				body,
				secret,
				1700000000000,
			),
		).toBe(true);
		expect(
			verifyElasticEmailSignature(
				headers,
				method,
				path,
				body,
				secret,
				1700000301000,
			),
		).toBe(false);
		expect(
			verifyElasticEmailSignature(
				headers,
				method,
				'/wrong-target',
				body,
				secret,
				1700000000000,
			),
		).toBe(false);
	},
);

function delivery(body: Record<string, unknown>) {
	const rawBody = JSON.stringify(body);
	const timestamp = Math.floor(Date.now() / 1000);
	const digest = createHmac('sha256', secret)
		.update(`${timestamp}\nPOST\n${target}\n${rawBody}`)
		.digest('hex');
	return {
		body,
		payload: body,
		rawBody,
		headers: {
			'x-elasticemail-webhook-id': id,
			'x-elasticemail-timestamp': String(timestamp),
			'x-elasticemail-signature': `v1=${digest}`,
		},
	};
}

it.each([
	['sent', 'Sent'],
	['opened', 'Opened'],
	['clicked', 'Clicked'],
	['bounced', 'Error'],
	['abuseReported', 'AbuseReport'],
	['unsubscribed', 'Unsubscribed'],
] as const)('verifies %s and excludes recipient data', async (name, status) => {
	const body = {
		transaction: 'd4f5',
		to: 'jane@example.com',
		from: 'news@example.com',
		date: '9/29/2026 1:02:03 PM',
		status,
		channel: 'September newsletter',
		category: 'Unknown',
		subject: null,
		messageid: 'fixture-message',
		custom: 'preserved',
	};
	const request = delivery(body);
	expect(matchElasticEmailTenant(request)).toEqual({
		linkType: 'webhook_id',
		externalId: id,
	});
	const handler = elasticemailWebhooksNested.events[name];
	expect(handler.match(request)).toBe(true);
	await expect(handler.handler(context, request)).resolves.toEqual({
		success: true,
		statusCode: 200,
		data: {
			transaction: body.transaction,
			date: body.date,
			status,
			channel: body.channel,
			category: body.category,
			messageid: body.messageid,
		},
	});
	await expect(
		handler.handler(context, { ...request, rawBody: '{}' }),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
});

it('authenticates the setup probe and acknowledges it without delivering an event', async () => {
	const request = delivery({
		transaction: 'fixture',
		status: 'opened',
		to: 'test@test.com',
		from: 'fromTest@test.com',
		account: 'account@test.com',
		channel: 'testchannel',
		category: 'sent',
		subject: 'test',
		messageid: 'abc1234',
	});
	const handler = elasticemailWebhooksNested.registration.testDelivery;
	expect(handler.match(request)).toBe(true);
	await expect(handler.handler(context, request)).resolves.toEqual({
		success: true,
		statusCode: 200,
	});
	await expect(
		handler.handler({ key: undefined } as unknown as ElasticEmailContext, {
			...request,
			rawBody: undefined,
			headers: {},
			hubVerified: true,
		}),
	).resolves.toEqual({ success: true, statusCode: 200 });
	const namedTenant = {
		...context,
		tenantId: 'campaigns',
		keys: {
			get_webhook_request_target: async () => target,
		},
	} as ElasticEmailContext;
	await expect(handler.handler(namedTenant, request)).resolves.toEqual({
		success: true,
		statusCode: 200,
	});
	await expect(
		handler.handler({ ...context, key: 'fixture-wrong-secret' }, request),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
});

it('accepts a Hub-verified delivery without a local signing secret or target', async () => {
	const request = delivery({
		status: 'Sent',
		messageid: 'fixture-delivered-message',
	});
	const hubContext = { key: '', options: {} } as ElasticEmailContext;
	await expect(
		elasticemailWebhooksNested.events.sent.handler(hubContext, {
			...request,
			headers: {},
			hubVerified: true,
		}),
	).resolves.toMatchObject({ success: true, data: request.payload });
});

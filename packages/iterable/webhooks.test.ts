import { processWebhook } from 'corsair';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { iterable } from './index';
import {
	iterableWebhookSchemas,
	matchWebhook,
	webhookContract,
} from './webhooks';

const secret = 'fixture-' + 'webhook-credential';
function delivery(payload: object, key = secret) {
	const rawBody = JSON.stringify(payload, null, 2);
	const value = 'Bearer ' + key;
	return {
		headers: { Authorization: value },
		rawBody,
		body: rawBody,
		url: 'https://example.test/events',
		query: {},
	};
}
const dataFields = {
	createdAt: '2026-01-04 06:00:00 +00:00',
	campaignId: 123,
	templateId: 24,
	workflowId: null,
	email: 'private@example.test',
	transactionalData: { name: 'private' },
};
const samples = {
	'email.sent': {
		eventName: 'emailSend',
		dataFields,
		email: 'private@example.test',
		userId: 'private',
	},
	'email.skipped': { eventName: 'emailSendSkip', dataFields },
	'email.opened': { eventName: 'emailOpen', dataFields },
	'email.clicked': { eventName: 'emailClick', dataFields },
	'email.bounced': { eventName: 'emailBounce', dataFields },
	'email.complaint': { eventName: 'emailComplaint', dataFields },
	'subscription.subscribed': {
		eventName: 'emailSubscribe',
		dataFields: { createdAt: dataFields.createdAt, emailListIds: [5] },
	},
	'subscription.unsubscribed': {
		eventName: 'emailUnSubscribe',
		dataFields: { createdAt: dataFields.createdAt, userListIds: [] },
	},
};

it('keeps the tested event names in sync with the registry', () => {
	expect(Object.keys(iterableWebhookSchemas).sort()).toEqual(
		Object.keys(samples).sort(),
	);
});
for (const [action, fixture] of Object.entries(samples)) {
	it(
		'validates and routes ' + action + ' through the contract and Hub',
		async () => {
			const request = delivery(fixture);
			const app = createCorsair({ plugins: [iterable()] });
			expect(matchWebhook(request)).toBe(true);
			expect(webhookContract.eventName(request)).toBe(action);
			expect(webhookContract.verify(request, secret)).toBe(true);
			const result = await processWebhook(app, {}, request.rawBody, undefined, {
				plugin: 'iterable',
				hubVerified: true,
			});
			expect(result).toMatchObject({
				plugin: 'iterable',
				action,
				response: { success: true },
			});
		},
	);
}

const sample = samples['email.sent'];
const event = iterableWebhookSchemas['email.sent'].payload.parse(sample);
it('authenticates the account credential, validates the original body and omits private data', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'iterable');
		const app = createCorsair({
			plugins: [iterable()],
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await app.iterable.keys.issue_new_dek();
		await app.iterable.keys.set_webhook_signature(secret);
		const request = delivery(sample);
		const hook = app.iterable.webhooks.email.sent;
		const result = await hook.handler({ ...request, payload: event });
		expect(result).toEqual({ success: true, data: event });
		expect(JSON.stringify(result)).not.toContain('private');
		expect(
			await processWebhook(app, request.headers, request.rawBody),
		).toMatchObject({
			plugin: 'iterable',
			action: 'email.sent',
			response: { success: true },
		});
		const forged = { ...event, hubVerified: true };
		const token = request.headers['Authorization'];
		for (const candidate of [
			delivery(sample, secret + '-rotated'),
			{ ...request, rawBody: undefined },
			{ ...request, headers: {} },
			{ ...request, headers: { Authorization: [token, token] } },
			{ ...request, headers: { ...request.headers, authorization: token } },
			{ ...request, headers: { Authorization: 'malformed' } },
		]) {
			expect(
				await hook.handler({ ...candidate, payload: forged }),
			).toMatchObject({ success: false, statusCode: 401 });
		}
		expect(
			await hook.handler({ ...delivery({}), payload: event }),
		).toMatchObject({ success: false, statusCode: 400 });
		expect(
			await hook.handler({
				headers: {},
				hubVerified: true,
				payload: event,
				rawBody: '{',
			}),
		).toMatchObject({ success: false, statusCode: 400 });
	} finally {
		cleanup();
	}
});
it('does not substitute the API key for a missing webhook credential', async () => {
	const app = createCorsair({ plugins: [iterable({ key: secret })] });
	await expect(
		app.iterable.webhooks.email.sent.handler({
			...delivery(sample),
			payload: event,
		}),
	).rejects.toBeInstanceOf(AuthMissingError);
});
it('rejects unknown and malformed notifications and missing credentials', () => {
	const request = delivery(sample);
	expect(webhookContract.verify(request, '')).toBe(false);
	expect(webhookContract.verify(request, secret + '-wrong')).toBe(false);
	expect(matchWebhook({ headers: {}, body: sample })).toBe(false);
	expect(webhookContract.eventName(delivery({}))).toBeNull();
	expect(webhookContract.eventName({ ...request, rawBody: '{' })).toBeNull();
	expect(
		webhookContract.eventName(
			delivery({ ...sample, eventName: 'constructor' }),
		),
	).toBeNull();
	expect(
		webhookContract.eventName(
			delivery({ ...sample, dataFields: { createdAt: 'private' } }),
		),
	).toBeNull();
	expect(
		webhookContract.eventName(
			delivery({
				...sample,
				dataFields: { ...dataFields, campaignId: 'private' },
			}),
		),
	).toBeNull();
});
it('requires a single static bearer credential', () => {
	const source = delivery(sample);
	for (const authorization of [
		'Basic ' + secret,
		secret,
		'Bearer ' + secret + ', Bearer ' + secret,
		'Bearer ' + secret + ' ',
	]) {
		expect(
			webhookContract.verify({ ...source, headers: { authorization } }, secret),
		).toBe(false);
	}
	expect(
		webhookContract.eventName(
			delivery({ ...sample, eventName: 'emailUnsubscribe' }),
		),
	).toBe('subscription.unsubscribed');
	expect(event).toEqual({
		eventName: 'emailSend',
		dataFields: {
			createdAt: dataFields.createdAt,
			campaignId: 123,
			templateId: 24,
			workflowId: null,
		},
	});
});

it('only runs caller hooks for authenticated, validated deliveries', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'iterable');
		const calls: string[] = [];
		let replacement = 456;
		const app = createCorsair({
			plugins: [
				iterable({
					webhookHooks: {
						email: {
							sent: {
								before(context, args) {
									calls.push('before');
									args.payload.dataFields.campaignId = replacement;
									return { ctx: context, args, passToAfter: 'verified' };
								},
								after(_context, response, marker) {
									expect(response.success).toBe(true);
									expect(response.data?.dataFields.campaignId).toBe(456);
									calls.push('after-' + marker);
								},
							},
						},
					},
				}),
			],
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await app.iterable.keys.issue_new_dek();
		await app.iterable.keys.set_webhook_signature(secret);
		const req = delivery(sample);
		const forged = delivery(sample, secret + '-wrong').headers;
		const hint = { plugin: 'iterable' } as const;
		expect(
			(await processWebhook(app, forged, req.rawBody, undefined, hint))
				.response,
		).toMatchObject({ success: false, statusCode: 401 });
		expect(
			(await processWebhook(app, {}, req.rawBody, undefined, hint)).response,
		).toMatchObject({ success: false, statusCode: 401 });
		expect(calls).toEqual([]);
		expect(
			(await processWebhook(app, req.headers, req.rawBody)).response,
		).toMatchObject({ success: true });
		expect(calls).toEqual(['before', 'after-verified']);
		calls.length = 0;
		expect(
			(
				await processWebhook(app, {}, req.rawBody, undefined, {
					...hint,
					hubVerified: true,
				})
			).response,
		).toMatchObject({ success: true });
		expect(calls).toEqual(['before', 'after-verified']);
		replacement = -1;
		expect(
			(await processWebhook(app, req.headers, req.rawBody)).response,
		).toMatchObject({ success: false, statusCode: 400 });
		expect(calls).toEqual(['before', 'after-verified', 'before']);
	} finally {
		cleanup();
	}
});

it('validates Hub payload edits when the hook replaces the context key', async () => {
	let edit = 456;
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			iterable({
				webhookHooks: {
					email: {
						sent: {
							before(ctx, args) {
								args.payload.dataFields.campaignId = edit;
								return { ctx: { ...ctx, key: 'hook-key' }, args };
							},
							after,
						},
					},
				},
			}),
		],
	});
	const deliver = () =>
		processWebhook(app, {}, JSON.stringify(sample), undefined, {
			plugin: 'iterable',
			hubVerified: true,
		});
	expect((await deliver()).response).toMatchObject({ success: true });
	expect(after.mock.calls[0]?.[1]).toMatchObject({
		success: true,
		data: { dataFields: { campaignId: edit } },
	});
	expect(after).toHaveBeenCalledTimes(1);
	edit = -1;
	expect((await deliver()).response).toMatchObject({
		success: false,
		statusCode: 400,
	});
	expect(after).toHaveBeenCalledTimes(1);
});

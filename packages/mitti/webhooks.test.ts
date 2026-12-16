import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { mitti } from './index';
import { matchWebhook, mittiWebhookSchemas, webhookContract } from './webhooks';

const secret = 'fixture-' + 'webhook-credential';
function delivery(payload: object, key = secret) {
	const rawBody = JSON.stringify(payload, null, 2);
	const value = createHmac('sha256', key).update(rawBody).digest('hex');
	return {
		headers: { 'X-Safetyculture-Signature': value },
		rawBody,
		body: rawBody,
		url: 'https://example.test/events',
		query: {},
	};
}
const inspection = {
	webhook_id: '5378baaa-a470-48cc-8f11-ae2893551234',
	version: '3.0.0',
	resource: { id: 'audit_123', type: 'INSPECTION' },
	data: { details: { title: 'private' } },
};
function details(trigger: string, category = 'TRIGGER_EVENT_INSPECTION') {
	return {
		date_triggered: '2026-01-04T06:00:00Z',
		event_types: [category, trigger],
		triggered_by: { user: 'private' },
	};
}
const samples = {
	'inspection.assetUpdated': {
		...inspection,
		event: details('TRIGGER_EVENT_INSPECTION_ITEM_ASSET'),
	},
	'inspection.started': {
		...inspection,
		event: details('TRIGGER_EVENT_INSPECTION_HAS_STARTED'),
	},
	'inspection.completionChanged': {
		...inspection,
		event: details('TRIGGER_EVENT_INSPECTION_COMPLETED_STATUS'),
	},
	'action.assetUpdated': {
		...inspection,
		event: details(
			'TRIGGER_EVENT_ACTION_ASSET_UPDATED',
			'TRIGGER_EVENT_ACTION_UPDATED',
		),
		resource: { id: 'action_123', type: 'ACTION' },
	},
};

it('keeps the tested event names in sync with the registry', () => {
	expect(Object.keys(mittiWebhookSchemas).sort()).toEqual(
		Object.keys(samples).sort(),
	);
});
for (const [action, fixture] of Object.entries(samples)) {
	it(
		'validates and routes ' + action + ' through the contract and Hub',
		async () => {
			const request = delivery(fixture);
			const app = createCorsair({ plugins: [mitti()] });
			expect(matchWebhook(request)).toBe(true);
			expect(webhookContract.eventName(request)).toBe(action);
			expect(webhookContract.verify(request, secret)).toBe(true);
			const result = await processWebhook(app, {}, request.rawBody, undefined, {
				plugin: 'mitti',
				hubVerified: true,
			});
			expect(result).toMatchObject({
				plugin: 'mitti',
				action,
				response: { success: true },
			});
		},
	);
}

const sample = samples['inspection.assetUpdated'];
const event =
	mittiWebhookSchemas['inspection.assetUpdated'].payload.parse(sample);
it('authenticates the account credential, validates the original body and omits private data', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'mitti');
		const app = createCorsair({
			plugins: [mitti()],
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await app.mitti.keys.issue_new_dek();
		await app.mitti.keys.set_webhook_signature(secret);
		const request = delivery(sample);
		const hook = app.mitti.webhooks.inspection.assetUpdated;
		const result = await hook.handler({ ...request, payload: event });
		expect(result).toEqual({ success: true, data: event });
		expect(JSON.stringify(result)).not.toContain('private');
		expect(
			await processWebhook(app, request.headers, request.rawBody),
		).toMatchObject({
			plugin: 'mitti',
			action: 'inspection.assetUpdated',
			response: { success: true },
		});
		const forged = { ...event, hubVerified: true };
		const token = request.headers['X-Safetyculture-Signature'];
		for (const candidate of [
			delivery(sample, secret + '-rotated'),
			{ ...request, rawBody: undefined },
			{ ...request, headers: {} },
			{ ...request, headers: { 'X-Safetyculture-Signature': [token, token] } },
			{
				...request,
				headers: { ...request.headers, 'x-safetyculture-signature': token },
			},
			{ ...request, headers: { 'X-Safetyculture-Signature': 'malformed' } },
			{ ...request, rawBody: JSON.stringify(sample) },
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
	const app = createCorsair({ plugins: [mitti({ key: secret })] });
	await expect(
		app.mitti.webhooks.inspection.assetUpdated.handler({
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
			delivery({
				...sample,
				event: details('TRIGGER_EVENT_INSPECTION_ITEM_NOTE'),
			}),
		),
	).toBeNull();
	expect(
		webhookContract.eventName(
			delivery({ ...sample, resource: { id: 'wrong', type: 'ACTION' } }),
		),
	).toBeNull();
	expect(
		webhookContract.eventName(
			delivery({
				...sample,
				event: { ...sample.event, date_triggered: 'invalid' },
			}),
		),
	).toBeNull();
});
it('recognizes the specific trigger regardless of category ordering', () => {
	const body = {
		...sample,
		event: {
			...sample.event,
			event_types: [
				'TRIGGER_EVENT_INSPECTION_ITEM_ASSET',
				'TRIGGER_EVENT_INSPECTION_ITEM_UPDATED',
				'TRIGGER_EVENT_INSPECTION',
			],
		},
	};
	expect(webhookContract.eventName(delivery(body))).toBe(
		'inspection.assetUpdated',
	);
	expect(event.resource.id).toBe(inspection.resource.id);
	expect(event.event).not.toHaveProperty('triggered_by');
});

it('only runs caller hooks for authenticated, validated deliveries', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'mitti');
		const calls: string[] = [];
		const app = createCorsair({
			plugins: [
				mitti({
					webhookHooks: {
						inspection: {
							assetUpdated: {
								before(context, args) {
									calls.push('before');
									return { ctx: context, args, passToAfter: 'verified' };
								},
								after(_context, response, marker) {
									expect(response.success).toBe(true);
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
		await app.mitti.keys.issue_new_dek();
		await app.mitti.keys.set_webhook_signature(secret);
		const req = delivery(sample);
		const forged = delivery(sample, secret + '-wrong').headers;
		const hint = { plugin: 'mitti' } as const;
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
	} finally {
		cleanup();
	}
});

it('validates Hub payload edits when the hook replaces the context key', async () => {
	let edit = 'edited';
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			mitti({
				webhookHooks: {
					inspection: {
						assetUpdated: {
							before(ctx, args) {
								args.payload.webhook_id = edit;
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
			plugin: 'mitti',
			hubVerified: true,
		});
	expect((await deliver()).response).toMatchObject({ success: true });
	expect(after.mock.calls[0]?.[1]).toMatchObject({
		success: true,
		data: { webhook_id: edit },
	});
	expect(after).toHaveBeenCalledTimes(1);
	edit = '';
	expect((await deliver()).response).toMatchObject({
		success: false,
		statusCode: 400,
	});
	expect(after).toHaveBeenCalledTimes(1);
});

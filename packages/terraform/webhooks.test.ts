import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { terraform } from './index';
import {
	matchWebhook,
	terraformWebhookSchemas,
	webhookContract,
} from './webhooks';

const secret = 'fixture-' + 'webhook-credential';
function delivery(payload: object, key = secret) {
	const rawBody = JSON.stringify(payload, null, 2);
	const value = createHmac('sha512', key).update(rawBody).digest('hex');
	return {
		headers: { 'X-TFE-Notification-Signature': value },
		rawBody,
		body: rawBody,
		url: 'https://example.test/events',
		query: {},
	};
}
const configuration = { notification_configuration_id: 'nc-123' };
const date = '2026-01-04T06:00:00Z';
const samples = {
	'run.changed': {
		...configuration,
		payload_version: 1,
		run_id: 'run-123',
		workspace_id: 'ws-123',
		run_message: 'private',
		run_created_by: 'private',
		notifications: [
			{ trigger: 'run:planning', run_status: 'planning', run_updated_at: date },
			{
				trigger: 'run:errored',
				trigger_type: 'run:run_canceled',
				run_status: 'canceled',
				message: 'private',
				run_updated_by: 'private',
			},
		],
	},
	'notification.verification': {
		...configuration,
		payload_version: 1,
		notifications: [{ trigger: 'verification' }],
		run_id: null,
	},
	'workspace.assessment': {
		...configuration,
		payload_version: 2,
		trigger_scope: 'assessment',
		trigger: 'assessment:drifted',
		details: {
			workspace_id: 'ws-123',
			new_assessment_result: {
				id: 'asmt-123',
				drifted: true,
				resources_drifted: 1,
			},
		},
	},
	'workspace.destroyReminder': {
		...configuration,
		payload_version: '2',
		trigger_scope: 'workspace',
		trigger: 'workspace:auto_destroy_reminder',
		details: { trigger_type: 'reminder', auto_destroy_at: date },
	},
	'workspace.destroyResults': {
		...configuration,
		payload_version: '2',
		trigger_scope: 'workspace',
		trigger: 'workspace:auto_destroy_results',
		details: {
			trigger_type: 'results',
			run_status: null,
			run_created_at: null,
			run_external_id: null,
			run_create_error_message: 'private',
		},
	},
};

it('keeps the tested event names in sync with the registry', () => {
	expect(Object.keys(terraformWebhookSchemas).sort()).toEqual(
		Object.keys(samples).sort(),
	);
});
for (const [action, fixture] of Object.entries(samples)) {
	it(
		'validates and routes ' + action + ' through the contract and Hub',
		async () => {
			const request = delivery(fixture);
			const app = createCorsair({ plugins: [terraform()] });
			expect(matchWebhook(request)).toBe(true);
			expect(webhookContract.eventName(request)).toBe(action);
			expect(webhookContract.verify(request, secret)).toBe(true);
			const result = await processWebhook(app, {}, request.rawBody, undefined, {
				plugin: 'terraform',
				hubVerified: true,
			});
			expect(result).toMatchObject({
				plugin: 'terraform',
				action,
				response: { success: true },
			});
		},
	);
}

const sample = samples['run.changed'];
const event = terraformWebhookSchemas['run.changed'].payload.parse(sample);
it('authenticates the account credential, validates the original body and omits private data', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'terraform');
		const app = createCorsair({
			plugins: [terraform()],
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await app.terraform.keys.issue_new_dek();
		await app.terraform.keys.set_webhook_signature(secret);
		const request = delivery(sample);
		const hook = app.terraform.webhooks.run.changed;
		const result = await hook.handler({ ...request, payload: event });
		expect(result).toEqual({ success: true, data: event });
		expect(JSON.stringify(result)).not.toContain('private');
		expect(
			await processWebhook(app, request.headers, request.rawBody),
		).toMatchObject({
			plugin: 'terraform',
			action: 'run.changed',
			response: { success: true },
		});
		const forged = { ...event, hubVerified: true };
		const token = request.headers['X-TFE-Notification-Signature'];
		for (const candidate of [
			delivery(sample, secret + '-rotated'),
			{ ...request, rawBody: undefined },
			{ ...request, headers: {} },
			{
				...request,
				headers: { 'X-TFE-Notification-Signature': [token, token] },
			},
			{
				...request,
				headers: { ...request.headers, 'x-tfe-notification-signature': token },
			},
			{ ...request, headers: { 'X-TFE-Notification-Signature': 'malformed' } },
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
	const app = createCorsair({ plugins: [terraform({ key: secret })] });
	await expect(
		app.terraform.webhooks.run.changed.handler({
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
		webhookContract.eventName(delivery({ ...sample, notifications: [] })),
	).toBeNull();
	expect(
		webhookContract.eventName(
			delivery({
				...sample,
				notifications: [{ trigger: 'run:unknown', run_status: 'planning' }],
			}),
		),
	).toBeNull();
});
it('acknowledges only authenticated verification requests and preserves run batches', () => {
	const check = delivery(samples['notification.verification']);
	expect(webhookContract.handshake(check, secret)).toEqual({ status: 200 });
	expect(webhookContract.handshake(check, 'wrong')).toEqual({ status: 401 });
	expect(webhookContract.handshake(delivery(sample), secret)).toBeNull();
	expect(event.notifications).toHaveLength(2);
	expect(event.notifications[1]?.trigger_type).toBe('run:run_canceled');
});

it('only runs caller hooks for authenticated, validated deliveries', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'terraform');
		const calls: string[] = [];
		const app = createCorsair({
			plugins: [
				terraform({
					webhookHooks: {
						run: {
							changed: {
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
		await app.terraform.keys.issue_new_dek();
		await app.terraform.keys.set_webhook_signature(secret);
		const req = delivery(sample);
		const forged = delivery(sample, secret + '-wrong').headers;
		const hint = { plugin: 'terraform' } as const;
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
	let edit = 'run-edited';
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			terraform({
				webhookHooks: {
					run: {
						changed: {
							before(ctx, args) {
								args.payload.run_id = edit;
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
			plugin: 'terraform',
			hubVerified: true,
		});
	expect((await deliver()).response).toMatchObject({ success: true });
	expect(after.mock.calls[0]?.[1]).toMatchObject({
		success: true,
		data: { run_id: edit },
	});
	expect(after).toHaveBeenCalledTimes(1);
	edit = '';
	expect((await deliver()).response).toMatchObject({
		success: false,
		statusCode: 400,
	});
	expect(after).toHaveBeenCalledTimes(1);
});

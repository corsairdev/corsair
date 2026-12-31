import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair, getWebhookSubscription } from 'corsair/core';
import type { AikidoPluginOptions } from './index';
import { aikido } from './index';
import { webhookContract as contract } from './webhooks';
import { events } from './webhooks/events';
import { subscribe, unsubscribe } from './webhooks/subscribe';

const secret = 'aikido-test';
const time = 1703243502;
const target = 'https://example.org/receiver';
const request = { target, resource: 'issues.openCreated', secret: 'hub' };
const ctx = {
	key: 'token',
	options: { authType: 'api_key', webhookSecret: secret },
};
const row = { id: 1, event_type: 'issue.open.created', target_url: target };
function delivery(event_type: string, dispatched_at = time) {
	const rawBody = JSON.stringify({
		event_type,
		created_at: time,
		dispatched_at,
		workspace_id: 123,
		payload: {
			issue_id: 1,
			type: 'open_source',
			severity_score: 90,
			severity: 'critical',
			status: 'open',
		},
	});
	const headers = {
		'X-Aikido-Webhook-Signature': createHmac('sha256', secret)
			.update(rawBody)
			.digest('hex'),
	};
	return { rawBody, headers, url: target, query: {} };
}
beforeEach(() => {
	jest.spyOn(Date, 'now').mockReturnValue(time * 1000);
	jest.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('offline'));
});
afterEach(() => jest.restoreAllMocks());
it.each(Object.entries(events))(
	'routes signed %s to %s',
	async (event, action) => {
		const req = delivery(event);
		expect(await contract.verify(req, secret)).toBe(true);
		expect(contract.eventName(req)).toBe(action);
		const client = createCorsair({
			plugins: [aikido({ webhookSecret: secret })],
		});
		const result = await processWebhook(client, req.headers, req.rawBody);
		expect(result).toMatchObject({
			action,
			response: { success: true },
			body: { payload: { issue_id: 1 }, workspace_id: 123 },
		});
	},
);
it('checks the published payload against an independent digest and rejects tampered or stale deliveries', async () => {
	const req = delivery(row.event_type);
	// Python hmac over the minified JSON from the vendor webhook guide.
	const headers = {
		'x-aikido-webhook-signature':
			'3eb5951104798d4c3d600c76d7d128802011866992a72a1db8c460d3338ccf6d',
	};
	expect(await contract.verify({ ...req, headers }, secret)).toBe(true);
	for (const bad of [
		{ ...req, rawBody: req.rawBody.replace('critical', 'low') },
		{ ...req, headers: {} },
		{ ...req, headers: { ...req.headers, ...headers } },
		delivery('unknown'),
		delivery(row.event_type, time - 31),
		delivery(row.event_type, time + 31),
	])
		expect(await contract.verify(bad, secret)).toBe(false);
	expect(await contract.verify(req, 'wrong')).toBe(false);
});
it('keeps forged deliveries out of before hooks', async () => {
	const before = jest.fn();
	const client = createCorsair({
		plugins: [
			aikido({
				webhookSecret: secret,
				webhookHooks: {
					issues: {
						openCreated: {
							before(ctx, args) {
								before(args.payload);
								return { ctx, args, continue: true };
							},
						},
					},
				},
			}),
		],
	});
	const req = delivery(row.event_type);
	await processWebhook(
		client,
		req.headers,
		req.rawBody.replace('critical', 'low'),
	);
	expect(before).not.toHaveBeenCalled();
	await processWebhook(client, req.headers, req.rawBody);
	expect(before).toHaveBeenCalledTimes(1);
	expect(before).toHaveBeenCalledWith(
		expect.objectContaining({ resourceId: 1, workspace_id: 123 }),
	);
});
it('creates the first subscription through the bound account and recovers an interrupted registration', async () => {
	const app = createCorsair({
		plugins: [
			aikido({ clientId: 'sample', key: 'fixture', webhookSecret: secret }),
		],
	});
	const handle = getWebhookSubscription(app.aikido);
	const wire = jest
		.mocked(fetch)
		.mockResolvedValueOnce(
			Response.json({ access_token: 'test', expires_in: 3600 }),
		)
		.mockResolvedValueOnce(Response.json([]))
		.mockResolvedValueOnce(Response.json({ webhook_id: 1 }))
		.mockResolvedValueOnce(Response.json([row]));
	const saved = await handle!.subscribe!(request);
	expect(saved.secret).toBe(secret);
	expect(JSON.parse(String(wire.mock.calls[2]?.[1]?.body))).toEqual({
		target_url: target,
		event_type: row.event_type,
	});
	expect(await handle!.subscribe!(request)).toEqual(saved);
	expect(wire).toHaveBeenCalledTimes(4);
});
it('creates the replacement before removal and leaves reused IDs alone', async () => {
	const wire = jest
		.mocked(fetch)
		.mockResolvedValueOnce(Response.json([row]))
		.mockResolvedValueOnce(Response.json([row]))
		.mockResolvedValueOnce(Response.json({ webhook_id: 2 }))
		.mockResolvedValueOnce(new Response(null, { status: 204 }))
		.mockResolvedValueOnce(
			Response.json([{ ...row, target_url: target + '/other' }]),
		);
	const current = await subscribe(ctx, request);
	await subscribe(ctx, { ...request, current, target: target + '/new' });
	await unsubscribe(ctx, current);
	expect(wire.mock.calls.map(([, init]) => init?.method)).toEqual([
		'GET',
		'GET',
		'POST',
		'DELETE',
		'GET',
	]);
});
it('preserves the existing callback when creation fails', async () => {
	const wire = jest
		.mocked(fetch)
		.mockResolvedValueOnce(Response.json([row]))
		.mockResolvedValueOnce(Response.json([row]))
		.mockResolvedValueOnce(Response.json({}, { status: 403 }));
	const current = await subscribe(ctx, request);
	await expect(
		subscribe(ctx, { ...request, current, target: target + '/new' }),
	).rejects.toMatchObject({ code: 'missing_scope', scope: 'webhooks:write' });
	expect(wire).toHaveBeenCalledTimes(3);
});
it('requires a workspace secret, supported event and list permission', async () => {
	await expect(
		subscribe({ ...ctx, tenantId: 'other' }, request),
	).rejects.toMatchObject({
		code: 'needs_admin',
		scope: undefined,
		message: 'Save the workspace HMAC secret as webhook_signature.',
	});
	await expect(
		subscribe(ctx, { ...request, resource: 'unknown' }),
	).rejects.toMatchObject({
		code: 'not_supported',
		scope: undefined,
		message: 'Choose one supported Aikido event.',
	});
	expect(fetch).not.toHaveBeenCalled();
	jest.mocked(fetch).mockResolvedValueOnce(Response.json({}, { status: 403 }));
	await expect(subscribe(ctx, request)).rejects.toMatchObject({
		code: 'missing_scope',
		scope: 'webhooks:read',
	});
});
it('accepts the signed parsed representation when spacing changes', async () => {
	const req = delivery(row.event_type);
	expect(
		await contract.verify(
			{ ...req, rawBody: JSON.stringify(JSON.parse(req.rawBody), null, 2) },
			secret,
		),
	).toBe(true);
});
it('preserves both issue and group ids on delivery', async () => {
	const req = delivery(row.event_type);
	const rawBody = req.rawBody.replace(
		'"issue_id":1',
		'"issue_id":1,"issue_group_id":2',
	);
	const headers = {
		'X-Aikido-Webhook-Signature': createHmac('sha256', secret)
			.update(rawBody)
			.digest('hex'),
	};
	const after = jest.fn();
	const client = createCorsair({
		plugins: [
			aikido({
				webhookSecret: secret,
				webhookHooks: {
					issues: {
						openCreated: {
							after(_ctx, response) {
								after(response.data);
							},
						},
					},
				},
			}),
		],
	});
	expect(await processWebhook(client, headers, rawBody)).toMatchObject({
		response: { success: true },
	});
	expect(after).toHaveBeenCalledWith(
		expect.objectContaining({ issue_id: 1, issue_group_id: 2, resourceId: 1 }),
	);
});
it('flags an unreadable internal delete reply for reconciliation', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(Response.json([row]))
		.mockResolvedValueOnce(Response.json([row]))
		.mockResolvedValueOnce(new Response('invalid'));
	const current = await subscribe(ctx, request);
	await expect(unsubscribe(ctx, current)).rejects.toThrow(/check the outcome/i);
});
it('checks freshness at receipt even when a verified hook takes over 30 seconds', async () => {
	const client = createCorsair({
		plugins: [
			aikido({
				webhookSecret: secret,
				webhookHooks: {
					issues: {
						openCreated: {
							async before(ctx, args) {
								jest.mocked(Date.now).mockReturnValue((time + 31) * 1000);
								return { ctx, args, continue: true };
							},
						},
					},
				},
			}),
		],
	});
	const req = delivery(row.event_type);
	expect(await processWebhook(client, req.headers, req.rawBody)).toMatchObject({
		response: { success: true },
	});
	expect(await contract.verify(req, secret)).toBe(false);
});
it.each([
	['scan.image.finished', { scan_id: 11 }, { scan_id: 11, resourceId: 11 }],
	[
		'zen.attack',
		{ eventId: 12, service: { id: 21 }, instance: { id: 22 } },
		{ event_id: 12, app_id: 21, resourceId: 21 },
	],
	[
		'task_tracking.creation.failed',
		{ task_id: 13 },
		{ task_id: 13, resourceId: 13 },
	],
	[
		'pentest.finished',
		{ assessment_id: 14 },
		{ assessment_id: 14, resourceId: 14 },
	],
] as const)(
	'preserves safe references for %s across both hooks',
	async (event_type, payload, expected) => {
		const rawBody = JSON.stringify({
			event_type,
			workspace_id: 123,
			created_at: time,
			dispatched_at: time,
			payload: { ...payload, private_text: 'omitted' },
		});
		const headers = {
			'X-Aikido-Webhook-Signature': createHmac('sha256', secret)
				.update(rawBody)
				.digest('hex'),
		};
		const seen = jest.fn();
		type Hook = NonNullable<
			NonNullable<AikidoPluginOptions['webhookHooks']>['zen']
		>;
		const hook: NonNullable<Hook['attack']> = {
			before(ctx, args) {
				seen(args.payload);
				return { ctx, args, continue: true };
			},
			after(_ctx, result) {
				seen(result.data);
			},
		};
		const client = createCorsair({
			plugins: [
				aikido({
					webhookSecret: secret,
					webhookHooks: {
						scans: { imageFinished: hook },
						tasks: { trackingCreationFailed: hook },
						zen: { attack: hook },
						pentest: { finished: hook },
					},
				}),
			],
		});
		expect(await processWebhook(client, headers, rawBody)).toMatchObject({
			response: { success: true },
		});
		expect(seen).toHaveBeenCalledTimes(2);
		for (const [refs] of seen.mock.calls) {
			expect(refs).toMatchObject(expected);
			expect(refs).not.toHaveProperty('private_text');
			expect(refs).not.toHaveProperty('instance');
		}
	},
);

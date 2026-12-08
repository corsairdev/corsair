import { createHmac } from 'node:crypto';
import type { TriggerDevContext } from './index';
import {
	matchTriggerDevTenant,
	triggerdevEvents,
	triggerdevWebhooksNested,
} from './webhooks';

const key = 'fixture-alert-secret';
const ctx = { key, options: {} } as TriggerDevContext;
it.each(
	Object.entries(triggerdevEvents) as [keyof typeof triggerdevEvents, string][],
)('verifies the official signed alert envelope for %s', async (name, type) => {
	const body = {
		id: 'alert_fixture',
		type,
		created: '2026-12-01T09:30:00Z',
		webhookVersion: 'v1',
		object: {
			project: {
				id: 'project_fixture',
				ref: 'proj_1234',
				name: 'Test project',
			},
			environment: { id: 'env_fixture', type: 'PRODUCTION' },
			custom: true,
		},
	};
	const rawBody = JSON.stringify(body);
	const request = {
		body,
		payload: body,
		rawBody,
		headers: {
			'x-trigger-signature-hmacsha256': createHmac('sha256', key)
				.update(rawBody)
				.digest('hex'),
		},
	};
	const handler = triggerdevWebhooksNested.alerts[name];
	expect(handler.match(request)).toBe(true);
	expect(matchTriggerDevTenant(request)).toEqual({
		linkType: 'project_ref',
		externalId: 'proj_1234',
	});
	await expect(handler.handler(ctx, request)).resolves.toEqual({
		success: true,
		statusCode: 200,
		data: body,
	});
	await expect(
		handler.handler({ options: {} } as TriggerDevContext, {
			...request,
			headers: {},
			rawBody: undefined,
			hubVerified: true,
		}),
	).resolves.toMatchObject({ success: true, statusCode: 200 });
	await expect(
		handler.handler(ctx, { ...request, rawBody: '{}' }),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
});

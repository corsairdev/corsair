import { createHmac } from 'node:crypto';
import type { ZohoMeetingContext } from './index';
import { zohomeeting } from './index';
import { workflowEvent } from './webhooks';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const key = 'fixture-webinar-secret';
const ctx = { key } as ZohoMeetingContext;
const payload = { webinarId: '10001', event: 'registration' };

function headers(raw: string, contentType = 'application/json') {
	return {
		'content-type': contentType,
		'x-webinar-signature': createHmac('sha256', key).update(raw).digest('hex'),
	};
}

it.each([
	[JSON.stringify(payload), 'application/json'],
	['webinarId=10001&event=registration', 'application/x-www-form-urlencoded'],
])('accepts a signed Zoho Webinar delivery', async (rawBody, mediaType) => {
	const requestHeaders = headers(rawBody, mediaType);
	expect(
		zohomeeting().pluginWebhookMatcher?.({
			headers: requestHeaders,
			body: rawBody,
		}),
	).toBe(true);
	await expect(
		workflowEvent.handler(ctx, {
			rawBody,
			headers: requestHeaders,
			payload: {},
		}),
	).resolves.toEqual({ success: true, data: payload });
	await expect(
		workflowEvent.handler({} as typeof ctx, {
			payload,
			rawBody,
			headers: { 'content-type': mediaType },
			hubVerified: true,
		}),
	).resolves.toEqual({ success: true, data: payload });
});

it('rejects a webhook whose body changed after signing', async () => {
	await expect(
		workflowEvent.handler(ctx, {
			rawBody: JSON.stringify(payload),
			headers: headers('{}'),
			payload,
		}),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
});

it('rejects a signed JSON array', async () => {
	await expect(
		workflowEvent.handler(ctx, {
			rawBody: '[]',
			headers: headers('[]'),
			payload: {},
		}),
	).resolves.toMatchObject({ success: false, statusCode: 400 });
});

it('routes the documented registration payload to the owner of its webinar', async () => {
	const rawBody =
		'{"webinarId":"12345","event":"registration","email":"user@example.com"}';
	const requestHeaders = {
		'content-type': 'application/json',
		'x-webinar-signature':
			'c50d941375855d5c439c55df5a0fe1c0d1caec14dec05eb6a95aabb03d71f94c',
	};
	expect(
		zohomeeting().pluginTenantWebhookMatcher?.({
			headers: requestHeaders,
			body: rawBody,
		}),
	).toEqual({ linkType: 'webinar_id', externalId: '12345' });
	await expect(
		workflowEvent.handler(ctx, {
			rawBody,
			headers: requestHeaders,
			payload: {},
		}),
	).resolves.toEqual({
		success: true,
		data: {
			webinarId: '12345',
			event: 'registration',
			email: 'user@example.com',
		},
	});
});

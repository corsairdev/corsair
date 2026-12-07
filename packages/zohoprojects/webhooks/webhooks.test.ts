import { createHmac } from 'node:crypto';
import type { CorsairWebhook } from 'corsair/core';
import type { ZohoProjectsContext } from '../index';
import { verifyZohoProjectsSignature, zohoprojectsWebhooks } from './index';

const fakeSecret = 'mock-projects-webhook-secret';

function signed(rawBody: string) {
	return {
		headers: {
			'x-zp-webhook-signature': createHmac('sha256', fakeSecret)
				.update(rawBody)
				.digest('base64'),
		},
		rawBody,
	};
}

type Event<Resource> = { resource: Resource; id: string };

function testEvent<const Resource extends 'project' | 'task' | 'issue'>(
	resource: Resource,
	webhook: CorsairWebhook<
		ZohoProjectsContext,
		Event<Resource>,
		Event<Resource>
	>,
) {
	it(`verifies and parses the signed ${resource} webhook`, async () => {
		const event = { resource, id: '123456789' };
		const request = signed(
			JSON.stringify({ ...event, nonEventField: 'ignore' }),
		);
		const ctx = { key: fakeSecret } as ZohoProjectsContext;
		expect(
			webhook.match({ headers: request.headers, body: request.rawBody }),
		).toBe(true);
		expect(verifyZohoProjectsSignature(request, fakeSecret)).toBe(true);
		await expect(
			webhook.handler(ctx, { ...request, payload: event }),
		).resolves.toEqual({ success: true, data: event });
		const tampered = { ...request, rawBody: request.rawBody + ' ' };
		expect(verifyZohoProjectsSignature(tampered, fakeSecret)).toBe(false);
		await expect(
			webhook.handler(ctx, { ...tampered, payload: event }),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
		const badBody = signed(JSON.stringify({ resource, id: 123 }));
		expect(
			webhook.match({ headers: badBody.headers, body: badBody.rawBody }),
		).toBe(false);
		await expect(
			webhook.handler(ctx, { ...badBody, payload: event }),
		).resolves.toMatchObject({ success: false, statusCode: 400 });
	});
}

testEvent('project', zohoprojectsWebhooks.projects.changed);
testEvent('task', zohoprojectsWebhooks.tasks.changed);
testEvent('issue', zohoprojectsWebhooks.issues.changed);

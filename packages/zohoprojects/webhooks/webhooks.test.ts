import { createHmac } from 'node:crypto';
import type { CorsairWebhook } from 'corsair/core';
import type { ZohoProjectsContext } from '../index';
import {
	matchZohoProjectsTenantWebhook,
	verifyZohoProjectsSignature,
	zohoprojectsWebhooks,
} from './index';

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

type Event<Resource> = { resource: Resource; id: string; portal_id: string };

function testEvent<const Resource extends 'project' | 'task' | 'issue'>(
	resource: Resource,
	webhook: CorsairWebhook<
		ZohoProjectsContext,
		Event<Resource>,
		Event<Resource>
	>,
) {
	it(`verifies and parses the signed ${resource} webhook`, async () => {
		const event = {
			resource,
			id: '123456789',
			portal_id: '26828068',
			title: 'Quarterly plan',
		};
		const request = signed(JSON.stringify(event));
		const ctx = { key: fakeSecret } as ZohoProjectsContext;
		expect(
			webhook.match({ headers: request.headers, body: request.rawBody }),
		).toBe(true);
		expect(verifyZohoProjectsSignature(request, fakeSecret)).toBe(true);
		expect(
			matchZohoProjectsTenantWebhook({ headers: request.headers, body: event }),
		).toEqual({ linkType: 'portal_id', externalId: '26828068' });
		expect(
			matchZohoProjectsTenantWebhook({
				headers: request.headers,
				body: { ...event, portal_id: '26828069' },
			}),
		).toEqual({ linkType: 'portal_id', externalId: '26828069' });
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

it('matches the HMAC published in Zoho Projects webhook security docs', () => {
	// Test vector is opaque text, including the extra opening brace in Zoho's sample.
	const rawBody =
		'{{"requests":{"request_name":"Test Name"},"notifications":{"operation_type":"RequestSigningSuccess"}}';
	const headers = {
		'X-ZP-WEBHOOK-SIGNATURE': 'drbSrM4H816RYKpZiRBLddUa0yHaTrwjtY04sIZFZus=',
	};
	expect(
		verifyZohoProjectsSignature(
			{ headers, rawBody },
			'thisisthesamplekeyfortestingpurposes',
		),
	).toBe(true);
});

it('routes JSON text and accepts the payload of a Hub-verified webhook', async () => {
	const event = {
		resource: 'task' as const,
		id: '123456789',
		portal_id: '26828068',
	};
	const request = signed(JSON.stringify(event));
	expect(
		matchZohoProjectsTenantWebhook({
			headers: request.headers,
			body: request.rawBody,
		}),
	).toEqual({ linkType: 'portal_id', externalId: '26828068' });
	const ctx = {} as ZohoProjectsContext;
	await expect(
		zohoprojectsWebhooks.tasks.changed.handler(ctx, {
			headers: {},
			payload: event,
			hubVerified: true,
		}),
	).resolves.toEqual({ success: true, data: event });
});

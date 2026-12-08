import { createHmac } from 'node:crypto';
import type { AvomaContext } from './index';
import { avomaEvents, avomaWebhooksNested, matchAvomaTenant } from './webhooks';

const key = 'fixture-webhook-signing-secret';
const ctx = { key, options: {} } as AvomaContext;

it.each(Object.entries(avomaEvents) as [keyof typeof avomaEvents, string][])(
	'verifies the %s event and drops recording data',
	async (name, event_type) => {
		const expected = {
			event_type,
			uuid: '8a0f3a52-4b8e-4c8e-9a53-1f7c2a3b4c5d',
			meeting_uuid: '7a0f3a52-4b8e-4c8e-9a53-1f7c2a3b4c5d',
		};
		const body = {
			...expected,
			audio_url: 'https://example.com/audio',
			video_url: 'https://example.com/video',
			transcription_vtt_url: 'https://example.com/transcript',
			organizer_email: 'owner@northwind.test',
			attendees: [{ email: 'guest@northwind.test' }],
			nested: { transcription_text: 'private speech' },
		};
		const rawBody = JSON.stringify(body);
		const headers = {
			'x-avoma-organization-id': 'org-fixture',
			'x-avoma-signature': createHmac('sha256', key)
				.update(rawBody)
				.digest('hex'),
		};
		const request = { body, payload: body, rawBody, headers };
		const webhook = avomaWebhooksNested.events[name];
		expect(webhook.match(request)).toBe(true);
		expect(matchAvomaTenant(request)).toEqual({
			linkType: 'organization_id',
			externalId: 'org-fixture',
		});
		await expect(webhook.handler(ctx, request)).resolves.toEqual({
			success: true,
			statusCode: 200,
			data: expected,
		});
		await expect(
			webhook.handler(ctx, { ...request, rawBody: '{}' }),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
		await expect(
			webhook.handler(
				{ ...ctx, key: '' },
				{ ...request, headers: {}, hubVerified: true },
			),
		).resolves.toMatchObject({ success: true });
	},
);

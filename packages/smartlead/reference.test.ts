import { createHmac } from 'node:crypto';
import type { RawWebhookRequest, WebhookRequest } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createSmartleadOperation } from './endpoints';
import { smartleadEndpointMeta } from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import type { SmartleadContext } from './index';
import {
	matchSmartleadTenant,
	smartleadEvents,
	smartleadWebhooksNested,
} from './webhooks';

const ctx = {
	$getAccountId: async () => 'fixture-account',
	key: 'fixture-key',
	options: { key: 'unused-option' },
} as SmartleadContext;
const campaign = {
	id: 12345,
	user_id: 1001,
	created_at: '2025-11-25T10:43:46.826Z',
	updated_at: '2025-11-25T14:02:21.776Z',
	status: 'ACTIVE',
	name: 'Cold Outreach Q1 2024',
	track_settings: ['DONT_EMAIL_OPEN', 'DONT_LINK_CLICK'],
	scheduler_cron_value: {
		tz: 'America/New_York',
		days: [1, 2, 3, 4, 5],
		endHour: '19:00',
		startHour: '09:00',
	},
	min_time_btwn_emails: 24,
	max_leads_per_day: 100,
	stop_lead_settings: 'REPLY_TO_AN_EMAIL',
	schedule_start_time: null,
	enable_ai_esp_matching: true,
	send_as_plain_text: false,
	follow_up_percentage: 20,
	unsubscribe_text: '',
	parent_campaign_id: null,
	client_id: null,
	tags: [{ tag_id: 1, tag_name: 'Q1', tag_color: '#FF5733' }],
};

function respond(status: number, data: unknown) {
	return new Response(JSON.stringify(data), {
		status,
		headers: { 'content-type': 'application/json' },
	});
}

function expectRequest(
	mock: jest.SpyInstance,
	index: number,
	method: string,
	url: string,
	body?: unknown,
) {
	const call = mock.mock.calls[index];
	expect(String(call?.[0])).toBe(url);
	expect(call?.[1]?.method).toBe(method);
	expect(new Headers(call?.[1]?.headers).get('x-api-key')).toBe('fixture-key');
	expect(call?.[1]?.body).toBe(
		body === undefined ? undefined : JSON.stringify(body),
	);
}

afterEach(() => jest.restoreAllMocks());

it('follows Smartlead campaign offset pagination', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(respond(200, [campaign]))
		.mockResolvedValueOnce(respond(200, []));
	const list = createSmartleadOperation('campaigns.list');
	const page = await list(ctx, { include_tags: true, limit: 1, offset: 0 });
	expect(page).toEqual([campaign]);
	await expect(
		list(ctx, { include_tags: true, limit: 1, offset: page.length }),
	).resolves.toEqual([]);
	expectRequest(
		fetch,
		0,
		'GET',
		'https://server.smartlead.ai/api/v1/campaigns?include_tags=true&limit=1&offset=0',
	);
	expectRequest(
		fetch,
		1,
		'GET',
		'https://server.smartlead.ai/api/v1/campaigns?include_tags=true&limit=1&offset=1',
	);
});

it('uses the key resolved by Corsair to check Smartlead account details', async () => {
	const account = {
		success: true,
		message: 'User data retrieved successfully',
		data: {
			id: 1001,
			name: 'Jane Doe',
			email: 'jane@example.com',
			uuid: '0b3f6c1e-7a2d-4e8b-9c5f-1d2e3f4a5b6c',
			provider: 'app',
			access_info: {},
			plan_details: {
				id: 2001,
				plan_type: 'TRIAL_PLAN',
				trial_start_date: '2026-11-01T00:00:00.000Z',
				trial_end_date: '2026-11-15T00:00:00.000Z',
				new_feature_access: {},
			},
		},
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(respond(200, account));
	await expect(
		createSmartleadOperation('account.get')(ctx, {}),
	).resolves.toEqual(account);
	expectRequest(
		fetch,
		0,
		'GET',
		'https://server.smartlead.ai/api/v1/users/get-by-api-key',
	);
});

it('preserves the documented invalid key reason and maps the status', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(respond(401, { message: 'Invalid API Key' }));
	const error = await createSmartleadOperation('account.get')(ctx, {}).catch(
		(err: unknown) => err,
	);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 401,
		message: 'Smartlead 401: Invalid API Key',
	});
	if (!(error instanceof ApiError)) throw error;
	expect(errorHandlers.AUTH_ERROR.match(error)).toBe(true);
	expectRequest(
		fetch,
		0,
		'GET',
		'https://server.smartlead.ai/api/v1/users/get-by-api-key',
	);
});

it('creates a draft campaign with the documented request body', async () => {
	const input = { name: 'Q1 2024 Cold Outreach' };
	const result = {
		ok: true,
		id: 125,
		...input,
		created_at: '2024-01-25T10:30:00Z',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(respond(200, result));
	await expect(
		createSmartleadOperation('campaigns.create')(ctx, input),
	).resolves.toEqual(result);
	expectRequest(
		fetch,
		0,
		'POST',
		'https://server.smartlead.ai/api/v1/campaigns/create',
		input,
	);
});

it('deletes a campaign using its ID in the path and returns the acknowledgement', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(respond(200, { ok: true }));
	await expect(
		createSmartleadOperation('campaigns.delete')(ctx, { campaign_id: 123 }),
	).resolves.toEqual({ ok: true });
	expectRequest(
		fetch,
		0,
		'DELETE',
		'https://server.smartlead.ai/api/v1/campaigns/123',
	);
});

const signedSample = {
	event_type: 'EMAIL_SENT',
	from_email: 'sender@yourcompany.com',
	to_email: 'lead@example.com',
	to_name: 'John Doe',
	time_sent: '2025-01-15T09:00:00Z',
	campaign_name: 'Q1 Outreach',
	campaign_id: 123,
	sequence_number: 1,
	webhook_id: 111,
	custom_subject: 'Quick question about Acme Corp',
	custom_email_message: '<html>Email body content...</html>',
	message_id: 'abc123def456',
};
const {
	from_email: _from,
	to_email: _to,
	to_name: _name,
	custom_subject: _subject,
	custom_email_message: _message,
	...publicSample
} = signedSample;
const webhookKey = Buffer.alloc(32, 17);
const webhookSecret = `whsec_${webhookKey.toString('base64')}`;

function delivery(
	body: Record<string, unknown>,
	timestamp = Math.floor(Date.now() / 1000),
) {
	const rawBody = JSON.stringify(body);
	const id = 'msg_fixture';
	const signature = createHmac('sha256', webhookKey)
		.update(`${id}.${timestamp}.${rawBody}`)
		.digest('base64');
	const headers = {
		'webhook-id': id,
		'webhook-timestamp': String(timestamp),
		'webhook-signature': `v1,${signature}`,
	};
	return { body, headers, rawBody, payload: body };
}

it.each(
	Object.entries(smartleadEvents) as [keyof typeof smartleadEvents, string][],
)(
	'verifies %s and returns the documented event payload',
	async (name, eventType) => {
		const body = { ...signedSample, event_type: eventType };
		const request = delivery({
			...body,
			secret_key: 'retired-signature-field',
			sl_lead_email: 'lead@northwind.test',
			reply_message: { text: 'Reply text', html: '<p>Reply text</p>' },
			sent_message: { text: 'Sent text', html: '<p>Sent text</p>' },
		});
		const webhook = smartleadWebhooksNested.events[name];
		expect(webhook.match(request as RawWebhookRequest)).toBe(true);
		expect(matchSmartleadTenant(request as RawWebhookRequest)).toEqual({
			linkType: 'webhook_id',
			externalId: '111',
		});
		const context = { ...ctx, key: webhookSecret };
		await expect(
			webhook.handler(context, request as WebhookRequest),
		).resolves.toEqual({
			success: true,
			statusCode: 200,
			data: { ...publicSample, event_type: eventType },
		});
		await expect(
			webhook.handler(context, { ...request, rawBody: '{}' } as WebhookRequest),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	},
);

it('rejects stale signed webhook deliveries', async () => {
	const request = delivery(signedSample, Math.floor(Date.now() / 1000) - 301);
	await expect(
		smartleadWebhooksNested.events.emailSent.handler(
			{ ...ctx, key: webhookSecret },
			request as WebhookRequest,
		),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
});

it('returns the documented text acknowledgement for a queued campaign reply', async () => {
	const text = 'Email added to the queue, will be sent out soon!';
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(text, {
			status: 200,
			headers: { 'Content-Type': 'text/html; charset=utf-8' },
		}),
	);
	const input = {
		campaign_id: 123,
		email_stats_id: 'abc-123',
		email_body: 'Happy to help!',
	};
	await expect(
		createSmartleadOperation('campaigns.replyEmailThread')(ctx, input),
	).resolves.toEqual({
		text,
		contentType: 'text/html; charset=utf-8',
	});
	expectRequest(
		fetch,
		0,
		'POST',
		'https://server.smartlead.ai/api/v1/campaigns/123/reply-email-thread',
		{
			email_stats_id: 'abc-123',
			email_body: 'Happy to help!',
		},
	);
});

it('keeps rejecting login pages on the campaign reply route', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response('<html>Sign in</html>', {
			status: 200,
			headers: { 'Content-Type': 'text/html' },
		}),
	);
	await expect(
		createSmartleadOperation('campaigns.replyEmailThread')(ctx, {
			campaign_id: 123,
			email_stats_id: 'abc-123',
			email_body: 'Happy to help!',
		}),
	).rejects.toThrow('not text');
});

it('accepts verified Hub deliveries without the provider secret', async () => {
	const request = delivery(signedSample);
	await expect(
		smartleadWebhooksNested.events.emailSent.handler({ ...ctx, key: '' }, {
			...request,
			headers: {},
			hubVerified: true,
		} as WebhookRequest),
	).resolves.toMatchObject({ success: true, data: publicSample });
});

it.each([
	'campaigns.replyEmailThread',
	'emailAccounts.update',
	'inbox.pushToSubsequence',
	'leadLists.pushToCampaign',
] as const)('requires destructive permission for %s', (id) => {
	expect(smartleadEndpointMeta[id].riskLevel).toBe('destructive');
});

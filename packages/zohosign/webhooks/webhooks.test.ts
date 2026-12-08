import { createHmac } from 'node:crypto';
import type { ZohoSignContext } from '../index';
import {
	matchZohoSignTenantWebhook,
	verifyZohoSignSignature,
	zohosignWebhookSchemas,
	zohosignWebhooks,
} from './index';

const secret = 'testing-sign-webhook-secret';
const ctx = { key: secret } as ZohoSignContext;

function signed(rawBody: string) {
	return {
		headers: {
			'x-zs-webhook-signature': createHmac('sha256', secret)
				.update(rawBody)
				.digest('base64'),
		},
		rawBody,
	};
}

const eventSpecs = [
	['submitted', 'RequestSubmitted'],
	['viewed', 'RequestViewed'],
	['signed', 'RequestSigningSuccess'],
	['completed', 'RequestCompleted'],
	['rejected', 'RequestRejected'],
	['recalled', 'RequestRecalled'],
	['forwarded', 'RequestForwarded'],
	['expired', 'RequestExpired'],
] as const;

it.each(eventSpecs)(
	'accepts signed %s deliveries and rejects tampering',
	async (name, kind) => {
		const schema =
			zohosignWebhookSchemas[
				('documents.' + name) as keyof typeof zohosignWebhookSchemas
			].payload;
		const safeEvent = {
			notifications: { operation_type: kind, performed_at: 1555062604837 },
			requests: {
				request_id: '1234567890123456',
				request_status: 'completed',
				org_id: '9876543210',
			},
		};
		const body = {
			notifications: {
				...safeEvent.notifications,
				performed_by_email: 'signer@example.com',
			},
			requests: { ...safeEvent.requests, request_name: 'Example agreement' },
		};
		const request = signed(JSON.stringify(body));
		const webhook = zohosignWebhooks.documents[name];
		expect(webhook.match({ headers: request.headers, body })).toBe(true);
		expect(schema.parse(body)).toEqual(body);
		expect(
			matchZohoSignTenantWebhook({ headers: request.headers, body }),
		).toEqual({ linkType: 'org_id', externalId: '9876543210' });
		expect(verifyZohoSignSignature(request, secret)).toBe(true);
		// The webhook key selects a specific event. The handler reparses the raw
		// bytes and checks that key, so the dispatcher payload need not be trusted.
		const handle = webhook.handler as (
			context: ZohoSignContext,
			delivery: typeof request & { payload: typeof safeEvent },
		) => Promise<unknown>;
		await expect(
			handle(ctx, { ...request, payload: safeEvent }),
		).resolves.toEqual({ success: true, data: body });
		await expect(
			handle(ctx, {
				...request,
				rawBody: request.rawBody + ' ',
				payload: safeEvent,
			}),
		).resolves.toMatchObject({ statusCode: 401 });
		const malformed = signed(JSON.stringify({ requests: body.requests }));
		expect(
			webhook.match({ headers: malformed.headers, body: malformed.rawBody }),
		).toBe(false);
		await expect(
			handle(ctx, { ...malformed, payload: safeEvent }),
		).resolves.toMatchObject({ statusCode: 400 });
	},
);

it('matches the HMAC published in Zoho Sign webhook security docs', () => {
	const rawBody =
		'{{"requests":{"request_name":"Test Name"},"notifications":{"operation_type":"RequestSigningSuccess"}}';
	const headers = {
		'X-ZS-WEBHOOK-SIGNATURE': 'drbSrM4H816RYKpZiRBLddUa0yHaTrwjtY04sIZFZus=',
	};
	expect(
		verifyZohoSignSignature(
			{ headers, rawBody },
			'thisisthesamplekeyfortestingpurposes',
		),
	).toBe(true);
	expect(
		verifyZohoSignSignature(
			{
				headers: { ...headers, 'X-ZS-WEBHOOK-TIMESTAMP': '1730000000' },
				rawBody,
			},
			'thisisthesamplekeyfortestingpurposes',
		),
	).toBe(false);
});

it('accepts a Hub-verified Sign payload without retrieving a provider secret', async () => {
	const payload = {
		notifications: { operation_type: 'RequestSigningSuccess' as const },
		requests: { request_id: '1000000000000', org_id: '9876543210' },
	};
	await expect(
		zohosignWebhooks.documents.signed.handler({} as ZohoSignContext, {
			headers: {},
			payload,
			hubVerified: true,
		}),
	).resolves.toEqual({ success: true, data: payload });
});

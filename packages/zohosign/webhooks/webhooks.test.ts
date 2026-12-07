import { createHmac } from 'node:crypto';
import type { ZohoSignContext } from '../index';
import {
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
			requests: { request_id: '1234567890123456', request_status: 'completed' },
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
		expect(schema.parse(body)).toEqual(safeEvent);
		expect(verifyZohoSignSignature(request, secret)).toBe(true);
		// The webhook key selects a specific event. The handler reparses the raw
		// bytes and checks that key, so the dispatcher payload need not be trusted.
		const handle = webhook.handler as (
			context: ZohoSignContext,
			delivery: typeof request & { payload: typeof safeEvent },
		) => Promise<unknown>;
		await expect(
			handle(ctx, { ...request, payload: safeEvent }),
		).resolves.toEqual({ success: true, data: safeEvent });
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

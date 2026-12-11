import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { getHeader, logEventFromContext } from 'corsair/core';
import { z } from 'zod';
import type { ZohoWorkDriveContext } from '../index';

const eventSchema = z.looseObject({
	webhook_id: z.string().min(1),
	event_type: z.string(),
});
export const workflowPayloadSchema = z.looseObject({
	data: z.array(eventSchema).min(1),
});
type Payload = z.infer<typeof workflowPayloadSchema>;
const signatureHeader = 'x-zwdwebhook-signature';
const base64 = /^[A-Za-z0-9+/_-]+={0,2}$/;
const protectedHeader = z.looseObject({
	alg: z.literal('HS256'),
	typ: z.literal('JWT'),
});

function parseBody(body: unknown): z.ZodSafeParseResult<Payload> {
	try {
		return workflowPayloadSchema.safeParse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
	} catch {
		return workflowPayloadSchema.safeParse(undefined);
	}
}

function tenantOf(payload: Payload): string | undefined {
	const first = payload.data[0]?.webhook_id;
	return payload.data.every((event) => event.webhook_id === first)
		? first
		: undefined;
}

export function matchWebhook(request: RawWebhookRequest): boolean {
	return Boolean(getHeader(request.headers, signatureHeader));
}

export function matchWebhookTenant(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const result = parseBody(request.body);
	const id = result.success ? tenantOf(result.data) : undefined;
	return id ? { linkType: 'webhook_id', externalId: id } : null;
}

function authentic(secret: string, raw: string, value: string): boolean {
	const segments = value.split('.');
	if (segments.length !== 3 || segments.some((part) => !base64.test(part)))
		return false;
	const [header, body, signature] = segments as [string, string, string];
	const payload = Buffer.from(body, 'base64');
	if (!payload.equals(Buffer.from(raw))) return false;
	try {
		const decoded = JSON.parse(Buffer.from(header, 'base64').toString('utf8'));
		if (!protectedHeader.safeParse(decoded).success) return false;
		const hash = createHmac('sha256', secret)
			.update(`${header}.${body}`)
			.digest();
		const received = Buffer.from(signature, 'base64');
		return hash.length === received.length && timingSafeEqual(hash, received);
	} catch {
		return false;
	}
}

export const workflowEvent: CorsairWebhook<
	ZohoWorkDriveContext,
	Payload,
	Payload
> = {
	match: matchWebhook,
	handler: async (ctx, request) => {
		const { rawBody } = request;
		const signature = getHeader(request.headers, signatureHeader);
		if (
			!rawBody ||
			(request.hubVerified !== true &&
				(!ctx.key || !signature || !authentic(ctx.key, rawBody, signature)))
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid WorkDrive webhook signature',
			};
		}
		const parsed = parseBody(rawBody);
		if (!parsed.success || !tenantOf(parsed.data)) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid WorkDrive notification',
			};
		}
		await logEventFromContext(
			ctx,
			'zohoworkdrive.webhook.workflows.event',
			{},
			'completed',
		);
		return { success: true, data: parsed.data };
	},
};

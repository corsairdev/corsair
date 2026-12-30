import { createPublicKey, verify } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { getHeader, logEventFromContext } from 'corsair/core';
import { z } from 'zod';
import type { ZohoSalesIQContext } from '../index';

export const workflowPayloadSchema = z.looseObject({
	org_id: z.string(),
	event: z.string(),
});
type WorkflowPayload = z.infer<typeof workflowPayloadSchema>;

function parseBody(body: unknown): z.ZodSafeParseResult<WorkflowPayload> {
	try {
		return workflowPayloadSchema.safeParse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
	} catch {
		return workflowPayloadSchema.safeParse(undefined);
	}
}

export function matchWebhook(request: RawWebhookRequest): boolean {
	return Boolean(getHeader(request.headers, 'x-siqsignature'));
}

export function matchWebhookTenant(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const parsed = parseBody(request.body);
	const id = parsed.data?.org_id;
	return id && /^\d+$/.test(id) ? { linkType: 'org_id', externalId: id } : null;
}

function verifySignature(
	publicKey: string,
	body: string,
	signature: string,
): boolean {
	if (!/^[A-Za-z0-9+/]+={0,2}$/.test(signature)) return false;
	try {
		const key = publicKey.startsWith('-----BEGIN')
			? createPublicKey(publicKey)
			: createPublicKey({
					key: Buffer.from(publicKey, 'base64'),
					format: 'der',
					type: 'spki',
				});
		return (
			key.asymmetricKeyType === 'rsa' &&
			verify(
				'RSA-SHA256',
				Buffer.from(body, 'utf8'),
				key,
				Buffer.from(signature, 'base64'),
			)
		);
	} catch {
		return false;
	}
}

export const workflowEvent: CorsairWebhook<
	ZohoSalesIQContext,
	WorkflowPayload,
	WorkflowPayload
> = {
	match: matchWebhook,
	handler: async (ctx, request) => {
		const signature = getHeader(request.headers, 'x-siqsignature')?.trim();
		const body = request.rawBody;
		if (
			!body ||
			(request.hubVerified !== true &&
				(!ctx.key || !signature || !verifySignature(ctx.key, body, signature)))
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid SalesIQ webhook signature',
			};
		}
		const parsed = parseBody(body);
		if (!parsed.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid SalesIQ event',
			};
		await logEventFromContext(
			ctx,
			'zohosalesiq.webhook.workflows.event',
			{},
			'completed',
		);
		return { success: true, data: parsed.data };
	},
};

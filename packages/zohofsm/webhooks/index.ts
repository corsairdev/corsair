import { createHash, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { getHeader, logEventFromContext } from 'corsair/core';
import { z } from 'zod';
import type { ZohoFSMContext } from '../index';

export const workflowPayloadSchema = z.record(z.string(), z.json());
type Payload = z.infer<typeof workflowPayloadSchema>;
const credentialHeader = 'x-corsair-zoho-fsm-credential';

export function matchWebhook(request: RawWebhookRequest): boolean {
	return Boolean(getHeader(request.headers, credentialHeader));
}

export function matchWebhookTenant(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const id = getHeader(request.headers, 'x-corsair-zoho-fsm-org');
	return id && /^\d+$/.test(id)
		? { linkType: 'organization_id', externalId: id }
		: null;
}

function hash(text: string): Buffer {
	return createHash('sha256').update(text).digest();
}

export const workflowEvent: CorsairWebhook<ZohoFSMContext, Payload, Payload> = {
	match: matchWebhook,
	handler: async (ctx, request) => {
		const key = getHeader(request.headers, credentialHeader);
		if (
			request.hubVerified !== true &&
			(!key || !ctx.key || !timingSafeEqual(hash(key), hash(ctx.key)))
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Zoho FSM webhook credential',
			};
		}
		const result = workflowPayloadSchema.safeParse(request.payload);
		if (!result.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Zoho FSM webhook JSON',
			};
		await logEventFromContext(
			ctx,
			'zohofsm.webhook.workflows.event',
			{},
			'completed',
		);
		return { success: true, data: result.data };
	},
};

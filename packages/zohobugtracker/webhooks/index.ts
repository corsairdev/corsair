import { createHash, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { z } from 'zod';
import type { ZohoBugTrackerContext } from '../index';

export const workflowPayloadSchema = z.record(z.string(), z.json());
type Payload = z.infer<typeof workflowPayloadSchema>;

export function matchWebhookTenant(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const id = request.query?.corsair_bugtracker_portal;
	return typeof id === 'string' && /^\d+$/.test(id)
		? { linkType: 'portal_id', externalId: id }
		: null;
}

export function matchWebhook(request: RawWebhookRequest): boolean {
	return (
		Boolean(matchWebhookTenant(request)) &&
		typeof request.query?.corsair_bugtracker_credential === 'string'
	);
}

function hash(value: string): Buffer {
	return createHash('sha256').update(value).digest();
}

export const workflowEvent: CorsairWebhook<
	ZohoBugTrackerContext,
	Payload,
	Payload
> = {
	match: matchWebhook,
	handler: async (ctx, request) => {
		const key = request.query?.corsair_bugtracker_credential;
		if (
			request.hubVerified !== true &&
			(typeof key !== 'string' ||
				!key ||
				!ctx.key ||
				!timingSafeEqual(hash(key), hash(ctx.key)))
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid BugTracker webhook credential',
			};
		}
		const parsed = workflowPayloadSchema.safeParse(request.payload);
		if (!parsed.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid BugTracker webhook JSON',
			};
		await logEventFromContext(
			ctx,
			'zohobugtracker.webhook.workflows.event',
			{},
			'completed',
		);
		return { success: true, data: parsed.data };
	},
};

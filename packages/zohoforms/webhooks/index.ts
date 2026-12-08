import { createHash, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { getHeader, logEventFromContext } from 'corsair/core';
import { z } from 'zod';
import type { ZohoFormsContext } from '../index';

const secretHeader = 'x-corsair-zoho-forms-secret';
// Zoho Forms maps the selected fields to user-defined keys in the request body.
export const submissionSchema = z.record(z.string(), z.json());
type Submission = z.infer<typeof submissionSchema>;

export function matchesFormsSubmission(request: RawWebhookRequest): boolean {
	return Boolean(getHeader(request.headers, secretHeader));
}

export function matchFormsTenant(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const id = getHeader(request.headers, 'x-corsair-zoho-forms-id');
	return id && /^\d+$/.test(id)
		? { linkType: 'form_id', externalId: id }
		: null;
}

function digest(text: string): Buffer {
	return createHash('sha256').update(text).digest();
}

export const submitted: CorsairWebhook<
	ZohoFormsContext,
	Submission,
	Submission
> = {
	match: matchesFormsSubmission,
	handler: async (ctx, request) => {
		const header = getHeader(request.headers, secretHeader);
		if (
			request.hubVerified !== true &&
			(!ctx.key || !header || !timingSafeEqual(digest(ctx.key), digest(header)))
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Zoho Forms webhook credential',
			};
		}
		const mediaType = getHeader(request.headers, 'content-type')
			?.split(';')[0]
			?.trim()
			.toLowerCase();
		if (mediaType !== 'application/json') {
			return {
				success: false,
				statusCode: 415,
				error: 'Use JSON for the Zoho Forms webhook',
			};
		}
		const parsed = submissionSchema.safeParse(request.payload);
		if (!parsed.success) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Zoho Forms submission payload',
			};
		}
		await logEventFromContext(
			ctx,
			'zohoforms.webhook.records.submitted',
			{},
			'completed',
		);
		return { success: true, data: parsed.data };
	},
};

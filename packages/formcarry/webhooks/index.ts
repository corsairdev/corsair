import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { getHeader, logEventFromContext } from 'corsair/core';
import { z } from 'zod';
import type { FormcarryContext } from '../context';

const header = 'x-formcarry-signature';
const maxSkewSeconds = 300;
const payloadSchema = z.object({}).passthrough();
const responseSchema = z.object({ received: z.literal(true) });

export function isFormcarryWebhook(request: RawWebhookRequest): boolean {
	return Boolean(getHeader(request.headers, header));
}

function validSignature(
	request: WebhookRequest<unknown>,
	secret: string | undefined,
) {
	const signature = getHeader(request.headers, header);
	if (!secret || !signature || request.rawBody === undefined) return false;

	const parts = signature.split(',').map((part) => part.trim());
	const timestamps = parts.filter((part) => /^t=\d{1,12}$/.test(part));
	if (timestamps.length !== 1) return false;
	const timestamp = timestamps[0]?.slice(2);
	if (
		!timestamp ||
		Math.abs(Date.now() / 1000 - Number(timestamp)) > maxSkewSeconds
	)
		return false;

	// Each Formcarry webhook has its own secret. Several forms' secrets can be stored as one value, one per line.
	const rawBody = request.rawBody;
	const expected = secret
		.split('\n')
		.map((value) => value.trim())
		.filter(Boolean)
		.map((value) =>
			createHmac('sha256', value)
				.update(`${timestamp}.`)
				.update(rawBody)
				.digest(),
		);
	return parts.some(
		(part) =>
			/^v1=[a-f\d]{64}$/i.test(part) &&
			expected.some((digest) =>
				timingSafeEqual(digest, Buffer.from(part.slice(3), 'hex')),
			),
	);
}

const created: CorsairWebhook<
	FormcarryContext,
	z.infer<typeof payloadSchema>,
	z.infer<typeof responseSchema>
> = {
	match: isFormcarryWebhook,
	handler: async (ctx, request) => {
		if (request.hubVerified !== true && !validSignature(request, ctx.key)) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Formcarry webhook signature',
			};
		}
		if (!payloadSchema.safeParse(request.payload).success) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Formcarry submission webhook',
			};
		}
		await logEventFromContext(
			ctx,
			'formcarry.webhook.submission.created',
			{},
			'completed',
		);
		return { success: true, data: { received: true } };
	},
};

export const formcarryWebhooks = { submission: { created } } as const;

export const formcarryWebhookSchemas = {
	'submission.created': {
		description: 'A form received a submission',
		payload: payloadSchema,
		response: responseSchema,
	},
} as const;

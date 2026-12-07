import { timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import type { DeepgramContext } from '../index';

export const deepgramCallbackSchema = z
	.looseObject({
		metadata: z.looseObject({ request_id: z.string() }).nullish(),
		request_id: z.string().nullish(),
		results: z.looseObject({}).nullish(),
		err_code: z.string().nullish(),
		err_msg: z.string().nullish(),
	})
	.refine((body) => Boolean(body.metadata?.request_id || body.request_id));

type Callback = z.infer<typeof deepgramCallbackSchema>;
type Headers = RawWebhookRequest['headers'];

function basicCredentials(headers: Headers): string | undefined {
	const entries = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === 'authorization',
	);
	const value = entries.length === 1 ? entries[0]?.[1] : undefined;
	return typeof value === 'string' &&
		/^Basic [A-Za-z0-9+/]+={0,2}$/i.test(value)
		? value.slice(6)
		: undefined;
}

export function matchesDeepgramWebhook(request: RawWebhookRequest): boolean {
	return (
		Boolean(basicCredentials(request.headers)) &&
		deepgramCallbackSchema.safeParse(readBodyRecord(request)).success
	);
}

export function matchDeepgramTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	if (!basicCredentials(request.headers)) return null;
	const callback = deepgramCallbackSchema.safeParse(readBodyRecord(request));
	if (!callback.success) return null;
	const id = callback.data.metadata?.request_id ?? callback.data.request_id;
	return id ? { linkType: 'request_id', externalId: id } : null;
}

export const deepgramCallback: CorsairWebhook<
	DeepgramContext,
	unknown,
	Callback
> = {
	match: matchesDeepgramWebhook,
	handler: async (ctx, request) => {
		const credentials = basicCredentials(request.headers);
		const expected = Buffer.from(ctx.key, 'utf8').toString('base64');
		if (
			!ctx.key ||
			!credentials ||
			credentials.length !== expected.length ||
			!timingSafeEqual(Buffer.from(credentials), Buffer.from(expected))
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Deepgram callback credentials',
			};
		}
		const parsed = deepgramCallbackSchema.safeParse(request.payload);
		if (!parsed.success) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Deepgram transcription callback',
			};
		}
		return { success: true, data: parsed.data };
	},
};

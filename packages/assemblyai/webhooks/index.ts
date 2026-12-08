import { timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import type { AssemblyAIContext } from '../index';

export const prerecordedSchema = z.looseObject({
	transcript_id: z.string().min(1),
	status: z.enum(['completed', 'error']),
});
export const streamingSchema = z.looseObject({
	session_id: z.string().min(1),
	messages: z.array(
		z.looseObject({
			turn_order: z.number().int().nullish(),
			transcript: z.string().nullish(),
			words: z.array(z.looseObject({})).nullish(),
		}),
	),
});

type Headers = RawWebhookRequest['headers'];

function headerValue(headers: Headers, field: string): string | undefined {
	const entries = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === field,
	);
	const value = entries.length === 1 ? entries[0]?.[1] : undefined;
	return typeof value === 'string' ? value : undefined;
}

export function assemblyaiWebhookConfiguration(header: string) {
	const field = header.toLowerCase();
	function handlerFor<T>(
		schema: z.ZodType<T>,
	): CorsairWebhook<AssemblyAIContext, unknown, T> {
		return {
			match: (request) =>
				Boolean(headerValue(request.headers, field)) &&
				schema.safeParse(readBodyRecord(request)).success,
			handler: async (ctx, request) => {
				if (request.hubVerified !== true) {
					const value = headerValue(request.headers, field);
					const actual = value ? Buffer.from(value) : undefined;
					const expected = ctx.key ? Buffer.from(ctx.key) : undefined;
					if (
						!expected ||
						!actual ||
						actual.length !== expected.length ||
						!timingSafeEqual(actual, expected)
					) {
						return {
							success: false,
							statusCode: 401,
							error: 'Invalid AssemblyAI webhook credentials',
						};
					}
				}
				const parsed = schema.safeParse(request.payload);
				if (!parsed.success) {
					return {
						success: false,
						statusCode: 400,
						error: 'Invalid AssemblyAI webhook payload',
					};
				}
				return { success: true, data: parsed.data };
			},
		};
	}

	const prerecorded = handlerFor(prerecordedSchema);
	const streaming = handlerFor(streamingSchema);
	return {
		webhooks: { events: { prerecorded, streaming } },
		match(request: RawWebhookRequest): boolean {
			return prerecorded.match(request) || streaming.match(request);
		},
		matchTenant(request: RawWebhookRequest): WebhookTenantMatch | null {
			if (!headerValue(request.headers, field)) return null;
			const body = readBodyRecord(request);
			const recording = prerecordedSchema.safeParse(body);
			if (recording.success)
				return {
					linkType: 'transcript_id',
					externalId: recording.data.transcript_id,
				};
			const session = streamingSchema.safeParse(body);
			return session.success
				? { linkType: 'session_id', externalId: session.data.session_id }
				: null;
		},
	};
}

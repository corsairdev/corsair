import type { CorsairWebhook, CorsairWebhookMatcher } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import type { ShipdayContext } from '../index';
import { verifyShipdayWebhookToken } from './types';

export function createShipdayWebhookHandler<
	TSchema extends z.ZodType,
>(options: {
	operation: string;
	match: CorsairWebhookMatcher;
	schema: TSchema;
	secret?: string;
	metadata: (payload: z.output<TSchema>) => Record<string, unknown>;
}): CorsairWebhook<ShipdayContext, z.output<TSchema>, z.output<TSchema>> {
	const { operation, match, schema, secret, metadata } = options;

	return {
		match,
		handler: async (ctx, request) => {
			const effectiveSecret = secret?.trim() ? secret : ctx.key;
			const verification = verifyShipdayWebhookToken(request, effectiveSecret);
			if (!verification.valid) {
				return {
					success: false,
					statusCode: 401,
					error: verification.error ?? 'Webhook token verification failed',
				};
			}

			const parsed = schema.safeParse(request.payload);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: `[shipday] input validation failed for ${operation}`,
				};
			}

			await logEventFromContext(
				ctx,
				operation,
				{
					...metadata(parsed.data),
					tokenVerified: verification.verified,
				},
				'completed',
			);

			return {
				success: true,
				data: parsed.data,
			};
		},
	};
}

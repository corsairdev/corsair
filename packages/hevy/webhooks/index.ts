import { timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { HevyContext } from '../index';

const workout = z.object({ workoutId: z.uuid() });

export function matchHevyWebhook(request: RawWebhookRequest): boolean {
	return Boolean(
		request.query?.tenantId &&
			request.headers.authorization &&
			workout.safeParse(request.body).success,
	);
}

const created: CorsairWebhook<
	HevyContext,
	unknown,
	z.output<typeof workout>
> = {
	match: (request) => workout.safeParse(request.body).success,
	handler: async (ctx, request) => {
		const parsed = workout.safeParse(request.payload);
		if (!parsed.success) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Hevy workout event',
			};
		}
		if (!request.hubVerified) {
			const authorization = request.headers.authorization;
			const actual = Buffer.from(
				typeof authorization === 'string' ? authorization : '',
			);
			const expected = Buffer.from(ctx.key ?? '');
			if (
				!request.query?.tenantId ||
				!expected.length ||
				actual.length !== expected.length ||
				!timingSafeEqual(actual, expected)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Hevy webhook authorization',
				};
			}
		}
		return { success: true, statusCode: 200, data: parsed.data };
	},
};

export const hevyWebhooks = { workouts: { created } };
export const hevyWebhookSchemas = {
	'workouts.created': {
		payload: workout,
		description: 'A personal Hevy workout was saved.',
	},
};

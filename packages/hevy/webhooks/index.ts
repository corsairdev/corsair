import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import type { HevyContext } from '../index';

/**
 * Hevy has two webhooks for a saved workout
 * (https://developers.hevy.com/authentication):
 * - the personal one, `{ workoutId }`, which carries the Authorization value
 *   its owner chose;
 * - the OAuth app's, `{ type, workoutId, userId }`, signed with the client
 *   secret: `Hevy-Signature` = `sha256=` + hex(HMAC-SHA256(raw body)).
 */
const workout = z.object({
	workoutId: z.uuid().describe('The saved workout; read it with workouts.get.'),
	type: z
		.literal('workout.created')
		.optional()
		.describe('Sent by an OAuth app webhook.'),
	userId: z
		.string()
		.min(1)
		.optional()
		.describe('The Hevy user who saved it, sent by an OAuth app webhook.'),
});

/** An OAuth app's event names the user it is about. */
const appWorkout = workout.required();

function safeEqual(a: string, b: string): boolean {
	const left = Buffer.from(a);
	const right = Buffer.from(b);
	return left.length === right.length && timingSafeEqual(left, right);
}

/** Checks an app webhook's `Hevy-Signature` against the OAuth client secret. */
export function verifyHevySignature(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	clientSecret: string | undefined,
): boolean {
	const signature = request.headers['hevy-signature'];
	if (
		!clientSecret ||
		typeof signature !== 'string' ||
		request.rawBody === undefined
	) {
		return false;
	}
	const expected = createHmac('sha256', clientSecret)
		.update(request.rawBody)
		.digest('hex');
	return safeEqual(signature, `sha256=${expected}`);
}

export function matchHevyWebhook(request: RawWebhookRequest): boolean {
	if (appWorkout.safeParse(request.body).success) return true;
	return Boolean(
		request.query?.tenantId &&
			request.headers.authorization &&
			workout.safeParse(request.body).success,
	);
}

/** The tenant whose account stored this Hevy user id at sign-in. */
export function matchHevyTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const event = appWorkout.safeParse(request.body);
	return event.success
		? { linkType: 'hevy_user_id', externalId: event.data.userId }
		: null;
}

/** Whether an app event is about this tenant's own Hevy account. */
async function isOwnUser(ctx: HevyContext, userId: string): Promise<boolean> {
	const stored = await tryGetStoredKey(() => ctx.keys?.get_hevy_user_id());
	return stored === userId;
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
		const { authType } = ctx.options;
		if (authType === 'oauth_2' || authType === 'managed') {
			if (!request.hubVerified && !verifyHevySignature(request, ctx.key)) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Hevy webhook signature',
				};
			}
			const { userId } = parsed.data;
			if (!userId || !(await isOwnUser(ctx, userId))) {
				// Answered 200, since Hevy's retries can't link the user, and drops
				// the app's webhook URL after the last one fails.
				return {
					success: false,
					statusCode: 200,
					error: 'This Hevy user is not connected to this tenant',
				};
			}
			return { success: true, statusCode: 200, data: parsed.data };
		}
		if (!request.hubVerified) {
			const authorization = request.headers.authorization;
			if (
				!request.query?.tenantId ||
				!ctx.key ||
				typeof authorization !== 'string' ||
				!safeEqual(authorization, ctx.key)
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
		description: 'A Hevy workout was saved.',
	},
};

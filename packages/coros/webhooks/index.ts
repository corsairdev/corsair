import { createHash, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { storedKey } from '../client';
import type { CorosContext } from '../index';

const member = z.string().min(1);
const id = z.union([z.string().min(1), z.number().int()]);
const workout = z.object({
	sportDataList: z
		.array(
			z.object({
				openId: member,
				labelId: id,
				mode: z.number().int().optional(),
				subMode: z.number().int().optional(),
			}),
		)
		.min(1),
});
const daily = z.object({
	batchDailyList: z
		.array(
			z.object({
				openId: member,
				dailyList: z.array(z.object({ happenDay: z.number().int() })),
			}),
		)
		.min(1),
});

function parse(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

function header(headers: RawWebhookRequest['headers'], name: string) {
	const matches = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = matches.length === 1 ? matches[0]?.[1] : undefined;
	return typeof value === 'string'
		? value
		: value?.length === 1
			? value[0]
			: undefined;
}

function equal(given: string | undefined, expected: string) {
	if (!given || !expected || given.length > 2048 || expected.length > 2048)
		return false;
	const first = Buffer.from(given);
	const second = Buffer.from(expected);
	return first.length === second.length && timingSafeEqual(first, second);
}

export function verifyCorosSignature(
	query: RawWebhookRequest['query'],
	signingToken: string,
) {
	const { signature, timestamp, nonce } = query ?? {};
	if (
		!/^[A-Za-z0-9]{16,32}$/.test(signingToken) ||
		typeof signature !== 'string' ||
		!/^[a-fA-F0-9]{40}$/.test(signature) ||
		typeof timestamp !== 'string' ||
		!timestamp ||
		timestamp.length > 40 ||
		typeof nonce !== 'string' ||
		!nonce ||
		nonce.length > 256
	)
		return false;
	const digest = createHash('sha1')
		.update([signingToken, timestamp, nonce].sort().join(''))
		.digest('hex');
	return equal(signature.toLowerCase(), digest);
}

export function matchCorosTenant(request: RawWebhookRequest) {
	const client = header(request.headers, 'client');
	if (!client || client.length > 128) return null;
	const body = parse(request.body);
	const isWorkout = workout.safeParse(body).success;
	const isDaily = daily.safeParse(body).success;
	// A callback is a batch for the partner app, not for one member.
	if (isWorkout === isDaily) return null;
	return {
		linkType: isWorkout
			? 'workout_webhook_client_id'
			: 'daily_webhook_client_id',
		externalId: client,
	};
}

export function matchCorosWebhook(request: RawWebhookRequest) {
	return Boolean(
		matchCorosTenant(request) &&
			header(request.headers, 'secret') &&
			request.query?.signature,
	);
}

function makeWebhook<S extends typeof workout | typeof daily>(
	schema: S,
	kind: 'workout' | 'daily',
): CorsairWebhook<CorosContext, unknown, z.output<S>> {
	return {
		match: ({ body }) => schema.safeParse(parse(body)).success,
		handler: async (ctx, request) => {
			const isWorkout = kind === 'workout';
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? ctx.options : undefined;
			const client = isWorkout
				? ((await storedKey(() => ctx.keys?.get_workout_webhook_client_id())) ??
					local?.workoutWebhookClientId)
				: ((await storedKey(() => ctx.keys?.get_daily_webhook_client_id())) ??
					local?.dailyWebhookClientId);
			const found = schema.safeParse(parse(request.rawBody ?? request.payload));
			if (!found.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid COROS callback payload',
				};
			if (!client || !equal(header(request.headers, 'client'), client))
				return {
					success: false,
					statusCode: 401,
					error: 'COROS callback client is not linked',
				};
			if (request.hubVerified !== true) {
				const [workoutSecret, dailySecret, signing] = JSON.parse(ctx.key) as [
					string,
					string,
					string,
				];
				if (
					!equal(
						header(request.headers, 'secret'),
						isWorkout ? workoutSecret : dailySecret,
					) ||
					!verifyCorosSignature(request.query, signing)
				)
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid COROS callback authentication',
					};
			}
			return {
				success: true,
				data: found.data as z.output<S>,
				returnToSender: { result: '0000', message: 'OK' },
			};
		},
	};
}

export const corosWebhooks = {
	workouts: { received: makeWebhook(workout, 'workout') },
	daily: { received: makeWebhook(daily, 'daily') },
};
export const corosWebhookSchemas = {
	'workouts.received': {
		payload: workout,
		description:
			'Receive a verified application batch of COROS workout identifiers.',
	},
	'daily.received': {
		payload: daily,
		description: 'Receive a verified application batch of COROS user dates.',
	},
};

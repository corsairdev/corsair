import { createHmac, timingSafeEqual } from 'node:crypto';
import type { PluginWebhookContract, WebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { ExtApiV2DataType, WebhookOperation } from '../endpoints/models';

export const names = {
	daily_activity: 'dailyActivity',
	daily_readiness: 'dailyReadiness',
	daily_sleep: 'dailySleep',
	daily_spo2: 'dailySpO2',
	daily_cardiovascular_age: 'dailyCardiovascularAge',
	daily_resilience: 'dailyResilience',
	daily_stress: 'dailyStress',
	sleep: 'sleep',
	sleep_time: 'sleepTime',
	rest_mode_period: 'restModePeriod',
	ring_configuration: 'ringConfiguration',
	tag: 'tag',
	enhanced_tag: 'enhancedTag',
	session: 'session',
	workout: 'workout',
	vo2_max: 'vo2Max',
} as const satisfies Record<z.infer<typeof ExtApiV2DataType>, string>;

export const payloadSchema = z.object({
	event_type: WebhookOperation,
	data_type: ExtApiV2DataType,
	object_id: z.string().min(1),
	user_id: z.string().min(1),
	event_time: z.string().optional(),
	timestamp: z.string().optional(),
});
export type OuraWebhookPayload = z.infer<typeof payloadSchema>;
export type OuraEventType = OuraWebhookPayload['event_type'];
export type OuraDataType = OuraWebhookPayload['data_type'];
export type OuraWebhookOutputs = {
	[K in OuraDataType as (typeof names)[K]]: OuraWebhookPayload & {
		data_type: K;
	};
};
export type DailyActivityWebhookEvent = OuraWebhookOutputs['dailyActivity'];
export type DailyReadinessWebhookEvent = OuraWebhookOutputs['dailyReadiness'];
export type DailySleepWebhookEvent = OuraWebhookOutputs['dailySleep'];

// Webhook bodies may arrive as raw text or unvalidated JSON.
export function parseEvent(body: unknown) {
	try {
		return payloadSchema.safeParse(
			typeof body === 'string' ? JSON.parse(body) : body,
		).data;
	} catch {
		return undefined;
	}
}

function same(left: string, right: string) {
	const a = Buffer.from(left);
	const b = Buffer.from(right);
	return a.length === b.length && timingSafeEqual(a, b);
}

export function verifyOuraWebhookSignature(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string,
) {
	const signature = request.headers['x-oura-signature'];
	const timestamp = request.headers['x-oura-timestamp'];
	if (
		!secret ||
		!request.rawBody ||
		typeof signature !== 'string' ||
		typeof timestamp !== 'string' ||
		!timestamp ||
		!/^[a-fA-F0-9]{64}$/.test(signature)
	)
		return false;
	const expected = createHmac('sha256', secret)
		.update(timestamp)
		.update(request.rawBody)
		.digest('hex')
		.toUpperCase();
	return same(signature.toUpperCase(), expected);
}

export function webhookContract(
	verificationToken?: string,
): PluginWebhookContract {
	return {
		verify: verifyOuraWebhookSignature,
		eventName(request) {
			const event = parseEvent(request.rawBody);
			return event ? 'summary.' + names[event.data_type] : null;
		},
		handshake({ query }) {
			const { challenge, verification_token } = query;
			if (challenge === undefined && verification_token === undefined)
				return null;
			// The challenge token is distinct from the OAuth client secret.
			if (
				!verificationToken ||
				typeof challenge !== 'string' ||
				!challenge ||
				typeof verification_token !== 'string' ||
				!same(verification_token, verificationToken)
			)
				return { status: 401 };
			return { status: 200, body: { challenge } };
		},
	};
}

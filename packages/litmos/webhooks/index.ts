import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import type { LitmosContext } from '../index';

const topics = {
	'achievements.earned': ['achievement.earned'],
	'sessions.changed': ['session.created', 'session.updated'],
	'sessions.registrationChanged': [
		'session.registration',
		'session.registrationupdate',
	],
	'eLearning.processed': ['elearningcourse.processed'],
	'learners.overdue': ['learner.overdue'],
	'learners.notCompliant': ['learner.notcompliant'],
} as const;

const event = z.object({
	id: z.union([z.string().min(1), z.number()]),
	created: z.string().min(1),
	type: z.string().min(1),
	object: z.literal('event'),
	data: z.object({
		userId: z.string().nullish(),
		courseId: z.string().nullish(),
		learningPathId: z.string().nullish(),
		moduleId: z.string().nullish(),
		sessionId: z.string().nullish(),
		sessiondayId: z.string().nullish(),
		certificateId: z.string().nullish(),
		achievementId: z.number().nullish(),
		achievementDate: z.string().nullish(),
		result: z.string().nullish(),
		status: z.string().nullish(),
		userRegistrationStatus: z.string().nullish(),
		data: z.object({ userID: z.string().nullish() }).nullish(),
		type: z.string().nullish(),
	}),
});
type Event = z.output<typeof event>;
type Topic = keyof typeof topics;

function bodyType(body: unknown) {
	return body &&
		typeof body === 'object' &&
		'type' in body &&
		typeof body.type === 'string'
		? body.type.toLowerCase()
		: undefined;
}

function validTopic(body: unknown, topic: Topic) {
	const value = bodyType(body);
	return (
		value !== undefined && (topics[topic] as readonly string[]).includes(value)
	);
}

function signature(headers: RawWebhookRequest['headers']) {
	const values = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === 'litmos-signature',
	);
	const raw = values[0]?.[1];
	if (values.length !== 1 || typeof raw !== 'string' || raw.length > 130)
		return;
	const found = /^t=(\d{1,16}),\s*s=([\da-f]{64})$/i.exec(raw);
	if (found?.[1] && found[2]) return { timestamp: found[1], hex: found[2] };
}

export function litmosWebhookMatcher(request: RawWebhookRequest) {
	return (
		Boolean(signature(request.headers)) &&
		(Object.keys(topics) as Topic[]).some((topic) =>
			validTopic(request.body, topic),
		)
	);
}

export function litmosTenantMatcher(request: RawWebhookRequest) {
	const clientId = request.query?.clientId;
	return typeof clientId === 'string' && clientId
		? { linkType: 'webhook_client_id', externalId: clientId }
		: null;
}

// Litmos retries for up to 7h36m. Allow those deliveries plus clock skew.
const MAX_SIGNATURE_AGE_SECONDS = 8 * 60 * 60;
const MAX_SIGNATURE_FUTURE_SECONDS = 5 * 60;

export async function authorizeLitmosWebhook(
	ctx: LitmosContext,
	request: WebhookRequest,
) {
	if (request.hubVerified) return true;
	const signed = signature(request.headers);
	if (!signed || typeof request.rawBody !== 'string') return false;
	const age = Math.floor(Date.now() / 1000) - Number(signed.timestamp);
	if (age > MAX_SIGNATURE_AGE_SECONDS || age < -MAX_SIGNATURE_FUTURE_SECONDS)
		return false;
	const local = ctx.tenantId === 'default';
	const [storedSecret, storedId] = await Promise.all([
		tryGetStoredKey(() => ctx.keys?.get_webhook_secret?.()),
		tryGetStoredKey(() => ctx.keys?.get_webhook_client_id?.()),
	]);
	const expectedId =
		storedId ?? (local ? ctx.options.webhookClientId : undefined);
	if (
		expectedId
			? request.query?.clientId !== expectedId
			: !local || request.query?.clientId !== undefined
	) {
		return false;
	}
	const secret =
		storedSecret ?? (local ? ctx.options.webhookSecret : undefined);
	if (!secret) return false;
	const expected = createHmac('sha256', secret)
		.update(`${signed.timestamp}.`)
		.update(request.rawBody)
		.digest();
	return timingSafeEqual(Buffer.from(signed.hex, 'hex'), expected);
}

export function cleanLitmosEvent(request: WebhookRequest, topic: Topic) {
	const payload = request.payload;
	if (!payload || typeof payload !== 'object' || !validTopic(payload, topic))
		return;
	const parsed = event.safeParse(payload);
	if (!parsed.success) return;
	for (const field of Object.keys(payload)) {
		if (!Object.hasOwn(parsed.data, field))
			Reflect.deleteProperty(payload, field);
	}
	Object.assign(payload, parsed.data);
	return parsed.data;
}

function handlerFor(topic: Topic): CorsairWebhook<LitmosContext, Event, Event> {
	return {
		match: ({ body }) => validTopic(body, topic),
		handler: async (ctx, request) => {
			if (!(await authorizeLitmosWebhook(ctx, request))) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Litmos webhook signature or client ID.',
				};
			}
			const data = cleanLitmosEvent(request, topic);
			if (!data)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Litmos webhook event.',
				};
			return { success: true, data };
		},
	};
}

export const litmosWebhooks = {
	achievements: { earned: handlerFor('achievements.earned') },
	sessions: {
		changed: handlerFor('sessions.changed'),
		registrationChanged: handlerFor('sessions.registrationChanged'),
	},
	eLearning: { processed: handlerFor('eLearning.processed') },
	learners: {
		overdue: handlerFor('learners.overdue'),
		notCompliant: handlerFor('learners.notCompliant'),
	},
};

const descriptions: Record<Topic, string> = {
	'achievements.earned': 'Receive course and learning path achievements.',
	'sessions.changed':
		'Receive instructor-led session creation and update events.',
	'sessions.registrationChanged':
		'Receive instructor-led session registration changes.',
	'eLearning.processed': 'Receive eLearning upload processing events.',
	'learners.overdue': 'Receive overdue learner course alerts.',
	'learners.notCompliant': 'Receive learner course compliance alerts.',
};
export const litmosWebhookSchemas = Object.fromEntries(
	(Object.keys(topics) as Topic[]).map((topic) => {
		const schema = event.refine((value) => validTopic(value, topic));
		return [
			topic,
			{ description: descriptions[topic], payload: schema, response: schema },
		];
	}),
);

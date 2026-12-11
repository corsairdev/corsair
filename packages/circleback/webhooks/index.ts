import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { CirclebackContext } from '../index';

const payload = z.looseObject({
	id: z.string().min(1),
	name: z.string(),
	createdAt: z.string(),
	duration: z.number(),
	url: z.string().nullable(),
	recordingUrl: z.string().nullable(),
	tags: z.array(z.string()),
	icalUid: z.string().nullable(),
	attendees: z.array(
		z.object({ name: z.string().nullable(), email: z.string().nullable() }),
	),
	notes: z.string().optional(),
	actionItems: z
		.array(
			z.looseObject({
				id: z.number(),
				title: z.string(),
				description: z.string(),
				assignee: z
					.looseObject({
						name: z.string().nullable(),
						email: z.string().nullable(),
					})
					.nullable()
					.optional(),
				status: z.enum(['PENDING', 'DONE']),
			}),
		)
		.optional(),
	transcript: z
		.array(
			z.looseObject({
				speaker: z.string(),
				text: z.string(),
				timestamp: z.number(),
			}),
		)
		.optional(),
	insights: z
		.record(
			z.string(),
			z.array(
				z.looseObject({
					insight: z.union([z.string(), z.looseObject({})]),
					speaker: z.string().nullable().optional(),
					timestamp: z.number().nullable().optional(),
				}),
			),
		)
		.optional(),
});

function parse(body: unknown): unknown {
	try {
		return typeof body === 'string' ? JSON.parse(body) : body;
	} catch {
		return undefined;
	}
}

function signature(headers: RawWebhookRequest['headers']): string | undefined {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === 'x-signature',
	);
	const value = entries.length === 1 ? entries[0]?.[1] : undefined;
	return typeof value === 'string'
		? value
		: value?.length === 1
			? value[0]
			: undefined;
}

export function matchesCircleback(request: RawWebhookRequest) {
	return Boolean(
		signature(request.headers) &&
			payload.safeParse(parse(request.body)).success,
	);
}

export function circlebackSignatureError(
	key: string,
	request: WebhookRequest,
): string | undefined {
	if (request.hubVerified === true) return undefined;
	const signed = signature(request.headers);
	if (
		!key ||
		request.rawBody === undefined ||
		!signed ||
		!/^[a-f0-9]{64}$/i.test(signed)
	) {
		return 'Missing Circleback signature data';
	}
	const digest = createHmac('sha256', key).update(request.rawBody).digest();
	if (!timingSafeEqual(digest, Buffer.from(signed, 'hex'))) {
		return 'Invalid Circleback signature';
	}
}

const meeting: CorsairWebhook<
	CirclebackContext,
	unknown,
	z.output<typeof payload>
> = {
	match: (request) => payload.safeParse(parse(request.body)).success,
	handler: async (ctx, request) => {
		const error = circlebackSignatureError(ctx.key, request);
		if (error) return { success: false, statusCode: 401, error };
		const checked = payload.safeParse(
			parse(request.rawBody ?? request.payload),
		);
		if (!checked.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Circleback meeting payload',
			};
		return { success: true, data: checked.data };
	},
};

export const circlebackWebhooks = { events: { meeting } };
export const circlebackWebhookSchemas = {
	'events.meeting': {
		payload,
		description: 'Receives meeting data from a Circleback webhook automation.',
	},
};

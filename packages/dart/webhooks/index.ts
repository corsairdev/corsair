import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { stripDartSecrets } from '../endpoints/operations';
import type { DartContext } from '../index';

const model = z.looseObject({ id: z.string().regex(/^[a-zA-Z0-9]{12}$/) });

function signature(headers: RawWebhookRequest['headers']) {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === 'dart-signature',
	);
	const value = entries.length === 1 ? entries[0]?.[1] : undefined;
	return typeof value === 'string'
		? value
		: value?.length === 1
			? value[0]
			: undefined;
}

function parse(body: unknown): unknown {
	try {
		return typeof body === 'string' ? JSON.parse(body) : body;
	} catch {
		return undefined;
	}
}

function event<const Kind extends string, Shape extends z.ZodRawShape>(
	type: Kind,
	fields: Shape,
	description: string,
) {
	const payload = z.looseObject({
		type: z.literal(type),
		data: z.looseObject({ model, ...fields }),
	});
	const webhook: CorsairWebhook<
		DartContext,
		unknown,
		z.output<typeof payload>
	> = {
		match: (request) => payload.safeParse(parse(request.body)).success,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true) {
				const signed = signature(request.headers);
				if (
					!ctx.key ||
					request.rawBody === undefined ||
					!signed ||
					!/^[a-f0-9]{64}$/i.test(signed)
				) {
					return {
						success: false,
						statusCode: 401,
						error: 'Missing Dart signature data',
					};
				}
				const digest = createHmac('sha256', ctx.key)
					.update(request.rawBody)
					.digest();
				if (!timingSafeEqual(digest, Buffer.from(signed, 'hex'))) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Dart signature',
					};
				}
			}
			const parsed = payload.safeParse(
				stripDartSecrets(parse(request.rawBody ?? request.payload)),
			);
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Dart event payload',
				};
			return { success: true, data: parsed.data };
		},
	};
	return { webhook, payload, description };
}

const events = {
	taskCreated: event('task.created', {}, 'A task was created.'),
	taskUpdated: event(
		'task.updated',
		{ oldModel: model },
		'A task was updated.',
	),
	taskStatusUpdated: event(
		'task.status_updated',
		{
			oldStatus: z.string().nullable(),
			newStatus: z.string().nullable(),
		},
		'A task changed status.',
	),
	taskAssigneesUpdated: event(
		'task.assignees_updated',
		{
			oldAssignees: z.array(z.unknown()),
			newAssignees: z.array(z.unknown()),
		},
		'A task’s assignees changed.',
	),
	taskDeleted: event('task.deleted', {}, 'A task was deleted.'),
	docCreated: event('doc.created', {}, 'A doc was created.'),
	docUpdated: event('doc.updated', { oldModel: model }, 'A doc was updated.'),
	docDeleted: event('doc.deleted', {}, 'A doc was deleted.'),
	commentCreated: event('comment.created', {}, 'A comment was created.'),
};

export const dartWebhooks = {
	events: Object.fromEntries(
		Object.entries(events).map(([name, entry]) => [name, entry.webhook]),
	) as {
		[Name in keyof typeof events]: (typeof events)[Name]['webhook'];
	},
};

export const dartWebhookSchemas = Object.fromEntries(
	Object.entries(events).map(([name, { payload, description }]) => [
		`events.${name}`,
		{ payload, description },
	]),
);

export function matchDartWebhook(request: RawWebhookRequest) {
	return Boolean(
		signature(request.headers) &&
			Object.values(events).some(
				({ payload }) => payload.safeParse(parse(request.body)).success,
			),
	);
}

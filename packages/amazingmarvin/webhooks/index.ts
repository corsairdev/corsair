import { createHash, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { AmazingMarvinContext } from '../index';

const item = z.looseObject({
	_id: z.string().min(1),
	db: z.enum(['Tasks', 'Categories']),
	title: z.string().optional(),
});
const timer = z.looseObject({
	timerId: z.union([z.string(), z.number()]),
});
const habit = z.looseObject({
	_id: z.string().min(1),
	db: z.literal('Habits').optional(),
	title: z.string().optional(),
});

function secretHeader(headers: RawWebhookRequest['headers']) {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === 'x-marvin-webhook-secret',
	);
	const value = entries.length === 1 ? entries[0]?.[1] : undefined;
	return typeof value === 'string'
		? value
		: value?.length === 1
			? value[0]
			: undefined;
}

function equalSecret(provided: string, expected: string) {
	const digest = (secret: string) =>
		createHash('sha256').update(secret).digest();
	return timingSafeEqual(digest(provided), digest(expected));
}

function event<T extends z.ZodType>(
	name: string,
	schema: T,
	description: string,
) {
	const webhook: CorsairWebhook<AmazingMarvinContext, unknown, z.output<T>> = {
		match: (request) =>
			request.query?.marvinEvent === name &&
			schema.safeParse(request.body).success,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true) {
				const supplied = secretHeader(request.headers);
				if (!ctx.key || !supplied || !equalSecret(supplied, ctx.key)) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Amazing Marvin webhook secret',
					};
				}
			}
			const parsed = schema.safeParse(request.payload);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Amazing Marvin event payload',
				};
			}
			return { success: true, data: parsed.data };
		},
	};
	return { webhook, payload: schema, description };
}

const task = item.extend({ db: z.literal('Tasks') });
const project = item.extend({ db: z.literal('Categories') });
const setter = { setter: z.record(z.string(), z.unknown()) };
const events = {
	add: event('add', item, 'A task or project was added.'),
	addTask: event('addTask', task, 'A task was added.'),
	addProject: event('addProject', project, 'A project was added.'),
	edit: event('edit', item.extend(setter), 'A task or project was edited.'),
	editTask: event('editTask', task.extend(setter), 'A task was edited.'),
	editProject: event(
		'editProject',
		project.extend(setter),
		'A project was edited.',
	),
	markDone: event('markDone', item, 'A task or project was completed.'),
	markDoneTask: event('markDoneTask', task, 'A task was completed.'),
	markDoneProject: event(
		'markDoneProject',
		project,
		'A project was completed.',
	),
	delete: event('delete', item, 'A task or project was deleted.'),
	deleteTask: event('deleteTask', task, 'A task was deleted.'),
	deleteProject: event('deleteProject', project, 'A project was deleted.'),
	startTracking: event('startTracking', task, 'Task time tracking started.'),
	stopTracking: event('stopTracking', task, 'Task time tracking stopped.'),
	addTimer: event('addTimer', timer, 'A timer was started.'),
	pauseTimer: event('pauseTimer', timer, 'A timer was paused.'),
	resumeTimer: event('resumeTimer', timer, 'A timer was resumed.'),
	deleteTimer: event('deleteTimer', timer, 'A timer was deleted.'),
	timerDone: event('timerDone', timer, 'A timer or focus interval finished.'),
	addHabit: event('addHabit', habit, 'A habit was added.'),
	editHabit: event('editHabit', habit.extend(setter), 'A habit was edited.'),
	recordHabit: event(
		'recordHabit',
		habit.extend({
			record: z.object({ time: z.number(), value: z.number() }),
		}),
		'A habit value was recorded.',
	),
	deleteHabit: event(
		'deleteHabit',
		habit.extend({ _deleted: z.literal(true) }),
		'A habit was deleted.',
	),
};

export const amazingmarvinWebhooks = {
	events: Object.fromEntries(
		Object.entries(events).map(([name, entry]) => [name, entry.webhook]),
	) as { [Name in keyof typeof events]: (typeof events)[Name]['webhook'] },
};

export const amazingmarvinWebhookSchemas = Object.fromEntries(
	Object.entries(events).map(([name, { payload, description }]) => [
		`events.${name}`,
		{ payload, description },
	]),
);

export function matchesAmazingMarvinWebhook(request: RawWebhookRequest) {
	const name = request.query?.marvinEvent;
	if (typeof name !== 'string' || !Object.hasOwn(events, name)) return false;
	return events[name as keyof typeof events].payload.safeParse(request.body)
		.success;
}

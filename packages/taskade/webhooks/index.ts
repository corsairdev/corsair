import type {
	CorsairWebhook,
	RawWebhookRequest,
	RequiredPluginWebhookSchemas,
} from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import type { TaskadeContext } from '../index';
import type { TaskadeWebhookEvent } from './types';
import {
	CommentCreatedEventSchema,
	detectTaskadeEvent,
	ProjectAssignedEventSchema,
	ProjectCreatedEventSchema,
	ProjectJoinedEventSchema,
	parseBody,
	readHeader,
	TaskAssignedEventSchema,
	TaskDueEventSchema,
	verifyTaskadeWebhookSignature,
} from './types';

function definition<S extends z.ZodType>(
	event: TaskadeWebhookEvent,
	name: string,
	schema: S,
	description: string,
) {
	const webhook: CorsairWebhook<TaskadeContext, z.infer<S>, z.infer<S>> = {
		match: (request) => {
			const body = parseBody(request.body);
			return body !== null && detectTaskadeEvent(body) === event;
		},
		handler: async (ctx, request) => {
			if (!request.hubVerified) {
				const verification = verifyTaskadeWebhookSignature(request, ctx.key);
				if (!verification.valid) {
					return { success: false, statusCode: 401, error: verification.error };
				}
			}
			const body = parseBody(request.rawBody ?? request.payload);
			const parsed = body ? schema.safeParse(body) : null;
			if (!body || !parsed?.success || detectTaskadeEvent(body) !== event) {
				return {
					success: false,
					statusCode: 400,
					error: `Unexpected Taskade ${name} payload`,
				};
			}
			// Ids only: task text, comments and names stay out of the event log.
			await logEventFromContext(
				ctx,
				`taskade.webhook.${name}`,
				{ projectId: readString(body, 'projectId') },
				'completed',
			);
			return { success: true, data: parsed.data };
		},
	};
	return {
		webhook,
		metadata: { description, payload: schema, response: schema },
	};
}

function readString(body: Record<string, unknown>, key: string) {
	const value = body[key];
	return typeof value === 'string' ? value : undefined;
}

const taskDue = definition(
	'taskDue',
	'task.due',
	TaskDueEventSchema,
	"A task's due date arrives",
);
const taskAssigned = definition(
	'taskAssigned',
	'task.assigned',
	TaskAssignedEventSchema,
	'A task is assigned to someone',
);
const commentCreated = definition(
	'commentCreated',
	'comment.created',
	CommentCreatedEventSchema,
	'A comment is added to a task',
);
const projectCreated = definition(
	'projectCreated',
	'project.created',
	ProjectCreatedEventSchema,
	'A project is created',
);
const projectAssigned = definition(
	'projectAssigned',
	'project.assigned',
	ProjectAssignedEventSchema,
	'A project is assigned to someone',
);
const projectJoined = definition(
	'projectJoined',
	'project.joined',
	ProjectJoinedEventSchema,
	'Someone joins a project',
);

export const taskadeWebhooksNested = {
	tasks: {
		due: taskDue.webhook,
		assigned: taskAssigned.webhook,
	},
	comments: {
		created: commentCreated.webhook,
	},
	projects: {
		created: projectCreated.webhook,
		assigned: projectAssigned.webhook,
		joined: projectJoined.webhook,
	},
} as const;

export const taskadeWebhookSchemas = {
	'tasks.due': taskDue.metadata,
	'tasks.assigned': taskAssigned.metadata,
	'comments.created': commentCreated.metadata,
	'projects.created': projectCreated.metadata,
	'projects.assigned': projectAssigned.metadata,
	'projects.joined': projectJoined.metadata,
} satisfies RequiredPluginWebhookSchemas<typeof taskadeWebhooksNested>;

/** Every signed Taskade delivery carries `X-Taskade-Signature-V2`. */
export function matchTaskadeWebhook(request: RawWebhookRequest): boolean {
	return readHeader(request.headers, 'x-taskade-signature-v2') !== undefined;
}

export * from './types';

import { createHmac, timingSafeEqual } from 'node:crypto';
import type { RawWebhookRequest, WebhookRequest } from 'corsair/core';
import { z } from 'zod';

// Delivery bodies from https://www.taskade.com/docs/guides/webhooks
// ("Delivery payload"). A delivery is the event's own object with no event
// name, so each event is matched on a field that only that event carries.

const str = (description: string) => z.string().nullish().describe(description);

const SpaceFields = {
	spaceName: str('The workspace name.'),
	spaceId: str('The workspace ID.'),
};

const ProjectFields = {
	projectName: str('The project name.'),
	projectId: str('The project ID.'),
};

const Assignees = z
	.array(z.unknown())
	.nullish()
	.describe('The assignees of the task.');

const AssignedNodeSchema = z
	.object({
		nodeId: z.string().nullish(),
		nodeText: z.string().nullish(),
		isCompleted: z.boolean().nullish(),
		assignees: z.array(z.unknown()).nullish(),
	})
	.loose();

export const TaskDueEventSchema = z
	.object({
		...SpaceFields,
		...ProjectFields,
		id: str('The task ID.'),
		text: z.string().describe('The task text.'),
		isCompleted: z.boolean().describe('True when the task is complete.'),
		assignees: Assignees,
		taskStartDate: str('The start date of the task.'),
		taskStartTime: str('The start time of the task.'),
		taskStartTimezone: str('The time zone of the start time.'),
		taskEndDate: str('The end date of the task.'),
		taskEndTime: str('The end time of the task.'),
		taskEndTimezone: str('The time zone of the end time.'),
	})
	.loose();
export type TaskDueEvent = z.infer<typeof TaskDueEventSchema>;

export const TaskAssignedEventSchema = z
	.object({
		...ProjectFields,
		assignerName: str('The name of the person who assigned the task.'),
		assignedNodes: z
			.array(AssignedNodeSchema)
			.describe(
				'The assigned tasks, each with `nodeId`, `nodeText`, `isCompleted` and `assignees`.',
			),
		nodes: z
			.array(AssignedNodeSchema)
			.nullish()
			.describe('A copy of `assignedNodes`.'),
	})
	.loose();
export type TaskAssignedEvent = z.infer<typeof TaskAssignedEventSchema>;

export const CommentCreatedEventSchema = z
	.object({
		...ProjectFields,
		nodeId: str('The ID of the task that got the comment.'),
		nodeText: str('The text of the task that got the comment.'),
		commenterDisplayName: str('The display name of the commenter.'),
		commenterHandle: str('The handle of the commenter.'),
		commentBody: z.string().describe('The comment.'),
		commentBodyType: str('The format of `commentBody`.'),
		assignees: Assignees,
		mentionedHandles: z
			.array(z.unknown())
			.nullish()
			.describe('The handles that the comment mentions.'),
	})
	.loose();
export type CommentCreatedEvent = z.infer<typeof CommentCreatedEventSchema>;

export const ProjectCreatedEventSchema = z
	.object({
		...SpaceFields,
		...ProjectFields,
		creatorName: z
			.string()
			.describe('The name of the person who created the project.'),
	})
	.loose();
export type ProjectCreatedEvent = z.infer<typeof ProjectCreatedEventSchema>;

export const ProjectAssignedEventSchema = z
	.object({
		...SpaceFields,
		...ProjectFields,
		assignerName: str('The name of the person who assigned the project.'),
		assigneeName: str('The name of the assignee.'),
		assigneeId: z.string().describe('The user ID of the assignee.'),
	})
	.loose();
export type ProjectAssignedEvent = z.infer<typeof ProjectAssignedEventSchema>;

export const ProjectJoinedEventSchema = z
	.object({
		spaceId: SpaceFields.spaceId,
		...ProjectFields,
		joinerName: str('The name of the person who joined.'),
		joinerUserId: z.string().describe('The user ID of the person who joined.'),
	})
	.loose();
export type ProjectJoinedEvent = z.infer<typeof ProjectJoinedEventSchema>;

export type TaskadeWebhookOutputs = {
	taskDue: TaskDueEvent;
	taskAssigned: TaskAssignedEvent;
	commentCreated: CommentCreatedEvent;
	projectCreated: ProjectCreatedEvent;
	projectAssigned: ProjectAssignedEvent;
	projectJoined: ProjectJoinedEvent;
};

// ── matching ─────────────────────────────────────────────────────────────────

export function readHeader(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	if (Array.isArray(value)) return value[0];
	return value;
}

// unknown: the body is a JSON string or an object that the HTTP adapter parsed.
export function parseBody(body: unknown): Record<string, unknown> | null {
	let value = body;
	if (typeof value === 'string') {
		try {
			value = JSON.parse(value);
		} catch {
			return null;
		}
	}
	return value !== null && typeof value === 'object' && !Array.isArray(value)
		? Object.fromEntries(Object.entries(value))
		: null;
}

export type TaskadeWebhookEvent = keyof TaskadeWebhookOutputs;

/** For each event, the field that only that event carries, as the Taskade docs advise. */
const EVENT_KEYS: ReadonlyArray<readonly [TaskadeWebhookEvent, string]> = [
	['taskAssigned', 'assignedNodes'],
	['commentCreated', 'commentBody'],
	['projectCreated', 'creatorName'],
	['projectAssigned', 'assigneeId'],
	['projectJoined', 'joinerUserId'],
];

/** Which event a delivery body is, or null when it fits none. */
export function detectTaskadeEvent(
	body: Record<string, unknown>,
): TaskadeWebhookEvent | null {
	for (const [event, key] of EVENT_KEYS) {
		if (key in body) return event;
	}
	// task.due is the one event with top-level `text` and `isCompleted`.
	if ('text' in body && 'isCompleted' in body) return 'taskDue';
	return null;
}

// ── signatures ───────────────────────────────────────────────────────────────

/** Taskade signs a delivery for this long; an older timestamp is refused. */
export const TASKADE_SIGNATURE_TOLERANCE_SECONDS = 5 * 60;

export type TaskadeSignatureResult =
	| { valid: true }
	| { valid: false; error: string };

/**
 * Checks `X-Taskade-Signature-V2`: `sha256=` and the hex HMAC-SHA256 of
 * `<X-Taskade-Timestamp>.<raw body>`, keyed with the registration secret. A
 * timestamp more than 5 minutes from now fails.
 */
export function verifyTaskadeWebhookSignature(
	request: Pick<WebhookRequest, 'rawBody' | 'headers'>,
	secret: string,
	nowMs: number = Date.now(),
): TaskadeSignatureResult {
	if (!secret) return { valid: false, error: 'No Taskade webhook secret' };
	if (request.rawBody === undefined) {
		return {
			valid: false,
			error: 'The raw body is needed to check the signature',
		};
	}
	const timestamp = readHeader(request.headers, 'x-taskade-timestamp') ?? '';
	const signature = readHeader(request.headers, 'x-taskade-signature-v2') ?? '';
	if (!/^\d+$/.test(timestamp)) {
		return { valid: false, error: 'Missing or malformed X-Taskade-Timestamp' };
	}
	if (!/^sha256=[0-9a-f]{64}$/.test(signature)) {
		return {
			valid: false,
			error: 'Missing or malformed X-Taskade-Signature-V2',
		};
	}
	const expected = createHmac('sha256', secret)
		.update(`${timestamp}.`)
		.update(request.rawBody, 'utf8')
		.digest();
	const received = Buffer.from(signature.slice('sha256='.length), 'hex');
	if (!timingSafeEqual(expected, received)) {
		return { valid: false, error: 'Invalid Taskade signature' };
	}
	const ageSeconds = Math.abs(nowMs / 1000 - Number(timestamp));
	if (ageSeconds > TASKADE_SIGNATURE_TOLERANCE_SECONDS) {
		return { valid: false, error: 'Taskade signature timestamp is too old' };
	}
	return { valid: true };
}

// Shapes follow the Taskade public API v2 OpenAPI document. Ids are made up.

import { createHmac } from 'node:crypto';
import type { TaskadeContext, TaskadeKeyBuilderContext } from './index';

function testKeys(apiKey: string | null, webhookSecret: string | null) {
	return {
		get_dek: () => Promise.resolve('dek'),
		issue_new_dek: () => Promise.resolve('dek'),
		get_api_key: () => Promise.resolve(apiKey),
		set_api_key: () => Promise.resolve(),
		get_webhook_signature: () => Promise.resolve(webhookSecret),
		set_webhook_signature: () => Promise.resolve(),
	};
}

/** An endpoint or webhook context whose resolved key is `key`. */
export function taskadeTestContext(key: string): TaskadeContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('acct'),
		key,
		options: {},
		keys: testKeys(key, null),
		db: {},
	};
}

/** A key-builder context with the stored api_key and webhook secret given. */
export function taskadeKeyBuilderContext(
	apiKey: string | null,
	webhookSecret: string | null = null,
): TaskadeKeyBuilderContext {
	return {
		authType: 'api_key',
		options: {},
		tenantId: 'tenant',
		keys: testKeys(apiKey, webhookSecret),
	};
}

/** Headers that sign `rawBody` the way Taskade does (X-Taskade-Signature-V2). */
export function signDelivery(
	rawBody: string,
	secret: string,
	timestamp: number = Math.floor(Date.now() / 1000),
): Record<string, string> {
	const signature = createHmac('sha256', secret)
		.update(`${timestamp}.${rawBody}`)
		.digest('hex');
	return {
		'content-type': 'application/json',
		'x-taskade-timestamp': String(timestamp),
		'x-taskade-signature-v2': `sha256=${signature}`,
	};
}

export const spacesResponse = {
	ok: true,
	items: [{ id: 'space1', name: 'Team' }],
};

export const projectsResponse = {
	ok: true,
	items: [
		{
			id: 'proj1',
			name: 'Launch plan',
			icon: null,
			completed: false,
			archived: false,
			color: null,
			tags: [],
		},
	],
};

export const tasksResponse = {
	ok: true,
	items: [
		{ id: 'task1', text: 'Write the brief', completed: false },
		{ id: 'task2', text: 'Review', parentId: 'task1', completed: true },
	],
};

export const tasksFilteredResponse = {
	ok: true,
	items: [
		{
			id: 'task3',
			text: 'Acme',
			completed: false,
			fields: { Value: 9500 },
		},
	],
	fieldIds: { Value: 'field1' },
	hasNextPage: true,
	nextCursor: 'task3',
};

export const agentsResponse = {
	ok: true,
	items: [
		{
			id: 'agent1',
			name: 'Support Agent',
			description: 'Answers questions about tickets',
			tools: {},
		},
	],
};

export const webhookRegistration = {
	id: 'https://hooks.example.com/taskade',
	url: 'https://hooks.example.com/taskade',
	events: ['task.due'],
	spaceIds: [],
	createdAt: '2026-12-01T00:00:00.000Z',
};

export const taskDueDelivery = {
	spaceName: 'Team',
	spaceId: 'space1',
	projectName: 'Launch plan',
	projectId: 'proj1',
	id: 'task1',
	text: 'Write the brief',
	isCompleted: false,
	assignees: [],
	taskStartDate: '2026-12-08',
	taskStartTime: null,
	taskStartTimezone: null,
	taskEndDate: null,
	taskEndTime: null,
	taskEndTimezone: null,
};

export const taskAssignedDelivery = {
	projectName: 'Launch plan',
	projectId: 'proj1',
	assignerName: 'Sam',
	assignedNodes: [
		{
			nodeId: 'task1',
			nodeText: 'Write the brief',
			isCompleted: false,
			assignees: [],
		},
	],
	nodes: [],
};

export const commentCreatedDelivery = {
	projectName: 'Launch plan',
	projectId: 'proj1',
	nodeId: 'task1',
	nodeText: 'Write the brief',
	commenterDisplayName: 'Sam',
	commenterHandle: 'sam',
	commentBody: 'Looks good',
	commentBodyType: 'text',
	assignees: [],
	mentionedHandles: [],
};

export const projectCreatedDelivery = {
	spaceName: 'Team',
	spaceId: 'space1',
	projectName: 'Launch plan',
	projectId: 'proj1',
	creatorName: 'Sam',
};

export const projectAssignedDelivery = {
	spaceName: 'Team',
	spaceId: 'space1',
	projectName: 'Launch plan',
	projectId: 'proj1',
	assignerName: 'Sam',
	assigneeName: 'Alex',
	assigneeId: 'user2',
};

export const projectJoinedDelivery = {
	spaceId: 'space1',
	projectName: 'Launch plan',
	projectId: 'proj1',
	joinerName: 'Alex',
	joinerUserId: 'user2',
};

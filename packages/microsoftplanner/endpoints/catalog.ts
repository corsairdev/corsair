// Generated with endpoints/operation-types.ts from MicrosoftPlanner's OpenAPI spec:
// one entry per operation in microsoftplanner-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { microsoftplannerSchemaEntry } from './openapi-schema';
import { createMicrosoftPlannerOperation as op } from './operations';

export const microsoftplannerEndpointsNested = {
	assignedToTaskBoardFormat: {
		get: op('assignedToTaskBoardFormat.get'),
		update: op('assignedToTaskBoardFormat.update'),
	},
	bucketTaskBoardFormat: {
		get: op('bucketTaskBoardFormat.get'),
		update: op('bucketTaskBoardFormat.update'),
	},
	buckets: {
		create: op('buckets.create'),
		delete: op('buckets.delete'),
		get: op('buckets.get'),
		list: op('buckets.list'),
		listForPlan: op('buckets.listForPlan'),
		update: op('buckets.update'),
	},
	planDetails: {
		get: op('planDetails.get'),
		update: op('planDetails.update'),
	},
	plans: {
		create: op('plans.create'),
		delete: op('plans.delete'),
		get: op('plans.get'),
		list: op('plans.list'),
		listForGroup: op('plans.listForGroup'),
		listForUser: op('plans.listForUser'),
		listMine: op('plans.listMine'),
		update: op('plans.update'),
	},
	progressTaskBoardFormat: {
		get: op('progressTaskBoardFormat.get'),
		update: op('progressTaskBoardFormat.update'),
	},
	taskDetails: {
		get: op('taskDetails.get'),
		update: op('taskDetails.update'),
	},
	tasks: {
		create: op('tasks.create'),
		delete: op('tasks.delete'),
		get: op('tasks.get'),
		list: op('tasks.list'),
		listForBucket: op('tasks.listForBucket'),
		listForPlan: op('tasks.listForPlan'),
		listForUser: op('tasks.listForUser'),
		listMine: op('tasks.listMine'),
		update: op('tasks.update'),
	},
} as const;

export const microsoftplannerEndpointSchemas = {
	'assignedToTaskBoardFormat.get': microsoftplannerSchemaEntry(
		'assignedToTaskBoardFormat.get',
	),
	'assignedToTaskBoardFormat.update': microsoftplannerSchemaEntry(
		'assignedToTaskBoardFormat.update',
	),
	'bucketTaskBoardFormat.get': microsoftplannerSchemaEntry(
		'bucketTaskBoardFormat.get',
	),
	'bucketTaskBoardFormat.update': microsoftplannerSchemaEntry(
		'bucketTaskBoardFormat.update',
	),
	'buckets.create': microsoftplannerSchemaEntry('buckets.create'),
	'buckets.delete': microsoftplannerSchemaEntry('buckets.delete'),
	'buckets.get': microsoftplannerSchemaEntry('buckets.get'),
	'buckets.list': microsoftplannerSchemaEntry('buckets.list'),
	'buckets.listForPlan': microsoftplannerSchemaEntry('buckets.listForPlan'),
	'buckets.update': microsoftplannerSchemaEntry('buckets.update'),
	'planDetails.get': microsoftplannerSchemaEntry('planDetails.get'),
	'planDetails.update': microsoftplannerSchemaEntry('planDetails.update'),
	'plans.create': microsoftplannerSchemaEntry('plans.create'),
	'plans.delete': microsoftplannerSchemaEntry('plans.delete'),
	'plans.get': microsoftplannerSchemaEntry('plans.get'),
	'plans.list': microsoftplannerSchemaEntry('plans.list'),
	'plans.listForGroup': microsoftplannerSchemaEntry('plans.listForGroup'),
	'plans.listForUser': microsoftplannerSchemaEntry('plans.listForUser'),
	'plans.listMine': microsoftplannerSchemaEntry('plans.listMine'),
	'plans.update': microsoftplannerSchemaEntry('plans.update'),
	'progressTaskBoardFormat.get': microsoftplannerSchemaEntry(
		'progressTaskBoardFormat.get',
	),
	'progressTaskBoardFormat.update': microsoftplannerSchemaEntry(
		'progressTaskBoardFormat.update',
	),
	'taskDetails.get': microsoftplannerSchemaEntry('taskDetails.get'),
	'taskDetails.update': microsoftplannerSchemaEntry('taskDetails.update'),
	'tasks.create': microsoftplannerSchemaEntry('tasks.create'),
	'tasks.delete': microsoftplannerSchemaEntry('tasks.delete'),
	'tasks.get': microsoftplannerSchemaEntry('tasks.get'),
	'tasks.list': microsoftplannerSchemaEntry('tasks.list'),
	'tasks.listForBucket': microsoftplannerSchemaEntry('tasks.listForBucket'),
	'tasks.listForPlan': microsoftplannerSchemaEntry('tasks.listForPlan'),
	'tasks.listForUser': microsoftplannerSchemaEntry('tasks.listForUser'),
	'tasks.listMine': microsoftplannerSchemaEntry('tasks.listMine'),
	'tasks.update': microsoftplannerSchemaEntry('tasks.update'),
} satisfies RequiredPluginEndpointSchemas<
	typeof microsoftplannerEndpointsNested
>;

export const microsoftplannerEndpointMeta = {
	'assignedToTaskBoardFormat.get': {
		riskLevel: 'read',
		description: 'Get a Planner assigned-to board format by ID.',
	},
	'assignedToTaskBoardFormat.update': {
		riskLevel: 'write',
		description: 'Update a Planner assigned-to board format by ID.',
	},
	'bucketTaskBoardFormat.get': {
		riskLevel: 'read',
		description: 'Get a Planner bucket board format by ID.',
	},
	'bucketTaskBoardFormat.update': {
		riskLevel: 'write',
		description: 'Update a Planner bucket board format by ID.',
	},
	'buckets.create': {
		riskLevel: 'write',
		description: 'Create a Planner bucket.',
	},
	'buckets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Planner bucket by ID.',
	},
	'buckets.get': {
		riskLevel: 'read',
		description: 'Get a Planner bucket by ID.',
	},
	'buckets.list': {
		riskLevel: 'read',
		description: 'List Planner buckets available to the caller.',
	},
	'buckets.listForPlan': {
		riskLevel: 'read',
		description: 'List Planner buckets in a plan.',
	},
	'buckets.update': {
		riskLevel: 'write',
		description: 'Update a Planner bucket by ID.',
	},
	'planDetails.get': {
		riskLevel: 'read',
		description: 'Get a Planner plan details by ID.',
	},
	'planDetails.update': {
		riskLevel: 'write',
		description: 'Update a Planner plan details by ID.',
	},
	'plans.create': {
		riskLevel: 'write',
		description: 'Create a Planner plan.',
	},
	'plans.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Planner plan by ID.',
	},
	'plans.get': {
		riskLevel: 'read',
		description: 'Get a Planner plan by ID.',
	},
	'plans.list': {
		riskLevel: 'read',
		description: 'List Planner plans available to the caller.',
	},
	'plans.listForGroup': {
		riskLevel: 'read',
		description: 'List Planner plans owned by a Microsoft 365 group.',
	},
	'plans.listForUser': {
		riskLevel: 'read',
		description: 'List Planner plans for a user.',
	},
	'plans.listMine': {
		riskLevel: 'read',
		description: 'List Planner plans for the signed-in user.',
	},
	'plans.update': {
		riskLevel: 'write',
		description: 'Update a Planner plan by ID.',
	},
	'progressTaskBoardFormat.get': {
		riskLevel: 'read',
		description: 'Get a Planner progress board format by ID.',
	},
	'progressTaskBoardFormat.update': {
		riskLevel: 'write',
		description: 'Update a Planner progress board format by ID.',
	},
	'taskDetails.get': {
		riskLevel: 'read',
		description: 'Get a Planner task details by ID.',
	},
	'taskDetails.update': {
		riskLevel: 'write',
		description: 'Update a Planner task details by ID.',
	},
	'tasks.create': {
		riskLevel: 'write',
		description: 'Create a Planner task.',
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Planner task by ID.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description: 'Get a Planner task by ID.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description: 'List Planner tasks available to the caller.',
	},
	'tasks.listForBucket': {
		riskLevel: 'read',
		description: 'List Planner tasks in a bucket.',
	},
	'tasks.listForPlan': {
		riskLevel: 'read',
		description: 'List Planner tasks in a plan.',
	},
	'tasks.listForUser': {
		riskLevel: 'read',
		description: 'List Planner tasks for a user.',
	},
	'tasks.listMine': {
		riskLevel: 'read',
		description: 'List Planner tasks for the signed-in user.',
	},
	'tasks.update': {
		riskLevel: 'write',
		description: 'Update a Planner task by ID.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof microsoftplannerEndpointsNested
>;

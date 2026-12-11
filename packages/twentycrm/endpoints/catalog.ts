// Generated with endpoints/operation-types.ts from the Twenty REST API source and reference:
// one entry per operation in twentycrm-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { twentycrmSchemaEntry } from './openapi-schema';
import { createTwentyCrmOperation as op } from './operations';

export const twentycrmEndpointsNested = {
	companies: {
		create: op('companies.create'),
		delete: op('companies.delete'),
		get: op('companies.get'),
		list: op('companies.list'),
		restore: op('companies.restore'),
		update: op('companies.update'),
	},
	fields: {
		get: op('fields.get'),
		list: op('fields.list'),
	},
	notes: {
		create: op('notes.create'),
		delete: op('notes.delete'),
		get: op('notes.get'),
		list: op('notes.list'),
		restore: op('notes.restore'),
		update: op('notes.update'),
	},
	objects: {
		get: op('objects.get'),
		list: op('objects.list'),
	},
	opportunities: {
		create: op('opportunities.create'),
		delete: op('opportunities.delete'),
		get: op('opportunities.get'),
		list: op('opportunities.list'),
		restore: op('opportunities.restore'),
		update: op('opportunities.update'),
	},
	people: {
		create: op('people.create'),
		delete: op('people.delete'),
		get: op('people.get'),
		list: op('people.list'),
		restore: op('people.restore'),
		update: op('people.update'),
	},
	tasks: {
		create: op('tasks.create'),
		delete: op('tasks.delete'),
		get: op('tasks.get'),
		list: op('tasks.list'),
		restore: op('tasks.restore'),
		update: op('tasks.update'),
	},
} as const;

export const twentycrmEndpointSchemas = {
	'companies.create': twentycrmSchemaEntry('companies.create'),
	'companies.delete': twentycrmSchemaEntry('companies.delete'),
	'companies.get': twentycrmSchemaEntry('companies.get'),
	'companies.list': twentycrmSchemaEntry('companies.list'),
	'companies.restore': twentycrmSchemaEntry('companies.restore'),
	'companies.update': twentycrmSchemaEntry('companies.update'),
	'fields.get': twentycrmSchemaEntry('fields.get'),
	'fields.list': twentycrmSchemaEntry('fields.list'),
	'notes.create': twentycrmSchemaEntry('notes.create'),
	'notes.delete': twentycrmSchemaEntry('notes.delete'),
	'notes.get': twentycrmSchemaEntry('notes.get'),
	'notes.list': twentycrmSchemaEntry('notes.list'),
	'notes.restore': twentycrmSchemaEntry('notes.restore'),
	'notes.update': twentycrmSchemaEntry('notes.update'),
	'objects.get': twentycrmSchemaEntry('objects.get'),
	'objects.list': twentycrmSchemaEntry('objects.list'),
	'opportunities.create': twentycrmSchemaEntry('opportunities.create'),
	'opportunities.delete': twentycrmSchemaEntry('opportunities.delete'),
	'opportunities.get': twentycrmSchemaEntry('opportunities.get'),
	'opportunities.list': twentycrmSchemaEntry('opportunities.list'),
	'opportunities.restore': twentycrmSchemaEntry('opportunities.restore'),
	'opportunities.update': twentycrmSchemaEntry('opportunities.update'),
	'people.create': twentycrmSchemaEntry('people.create'),
	'people.delete': twentycrmSchemaEntry('people.delete'),
	'people.get': twentycrmSchemaEntry('people.get'),
	'people.list': twentycrmSchemaEntry('people.list'),
	'people.restore': twentycrmSchemaEntry('people.restore'),
	'people.update': twentycrmSchemaEntry('people.update'),
	'tasks.create': twentycrmSchemaEntry('tasks.create'),
	'tasks.delete': twentycrmSchemaEntry('tasks.delete'),
	'tasks.get': twentycrmSchemaEntry('tasks.get'),
	'tasks.list': twentycrmSchemaEntry('tasks.list'),
	'tasks.restore': twentycrmSchemaEntry('tasks.restore'),
	'tasks.update': twentycrmSchemaEntry('tasks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof twentycrmEndpointsNested>;

export const twentycrmEndpointMeta = {
	'companies.create': {
		riskLevel: 'write',
		description: 'Create a company using standard Twenty fields.',
	},
	'companies.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a company by UUID. This removes the record from active results.',
	},
	'companies.get': {
		riskLevel: 'read',
		description: 'Read a company by its Twenty record UUID.',
	},
	'companies.list': {
		riskLevel: 'read',
		description:
			'List companies in the workspace. Pass pageInfo.endCursor as starting_after to fetch another page.',
	},
	'companies.restore': {
		riskLevel: 'write',
		description: 'Restore a company that was soft-deleted in Twenty.',
	},
	'companies.update': {
		riskLevel: 'write',
		description: 'Update a company using standard Twenty fields.',
	},
	'fields.get': {
		riskLevel: 'read',
		description: 'Read a workspace field definition by UUID.',
	},
	'fields.list': {
		riskLevel: 'read',
		description: 'List workspace field definitions with cursor pagination.',
	},
	'notes.create': {
		riskLevel: 'write',
		description: 'Create a note using standard Twenty fields.',
	},
	'notes.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a note by UUID. This removes the record from active results.',
	},
	'notes.get': {
		riskLevel: 'read',
		description: 'Read a note by its Twenty record UUID.',
	},
	'notes.list': {
		riskLevel: 'read',
		description:
			'List notes in the workspace. Pass pageInfo.endCursor as starting_after to fetch another page.',
	},
	'notes.restore': {
		riskLevel: 'write',
		description: 'Restore a note that was soft-deleted in Twenty.',
	},
	'notes.update': {
		riskLevel: 'write',
		description: 'Update a note using standard Twenty fields.',
	},
	'objects.get': {
		riskLevel: 'read',
		description: 'Read a workspace object definition by UUID.',
	},
	'objects.list': {
		riskLevel: 'read',
		description: 'List workspace object definitions with cursor pagination.',
	},
	'opportunities.create': {
		riskLevel: 'write',
		description: 'Create an opportunity using standard Twenty fields.',
	},
	'opportunities.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an opportunity by UUID. This removes the record from active results.',
	},
	'opportunities.get': {
		riskLevel: 'read',
		description: 'Read an opportunity by its Twenty record UUID.',
	},
	'opportunities.list': {
		riskLevel: 'read',
		description:
			'List opportunities in the workspace. Pass pageInfo.endCursor as starting_after to fetch another page.',
	},
	'opportunities.restore': {
		riskLevel: 'write',
		description: 'Restore an opportunity that was soft-deleted in Twenty.',
	},
	'opportunities.update': {
		riskLevel: 'write',
		description: 'Update an opportunity using standard Twenty fields.',
	},
	'people.create': {
		riskLevel: 'write',
		description: 'Create a person using standard Twenty fields.',
	},
	'people.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a person by UUID. This removes the record from active results.',
	},
	'people.get': {
		riskLevel: 'read',
		description: 'Read a person by its Twenty record UUID.',
	},
	'people.list': {
		riskLevel: 'read',
		description:
			'List people in the workspace. Pass pageInfo.endCursor as starting_after to fetch another page.',
	},
	'people.restore': {
		riskLevel: 'write',
		description: 'Restore a person that was soft-deleted in Twenty.',
	},
	'people.update': {
		riskLevel: 'write',
		description: 'Update a person using standard Twenty fields.',
	},
	'tasks.create': {
		riskLevel: 'write',
		description: 'Create a task using standard Twenty fields.',
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a task by UUID. This removes the record from active results.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description: 'Read a task by its Twenty record UUID.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description:
			'List tasks in the workspace. Pass pageInfo.endCursor as starting_after to fetch another page.',
	},
	'tasks.restore': {
		riskLevel: 'write',
		description: 'Restore a task that was soft-deleted in Twenty.',
	},
	'tasks.update': {
		riskLevel: 'write',
		description: 'Update a task using standard Twenty fields.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof twentycrmEndpointsNested
>;

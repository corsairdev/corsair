// Generated with endpoints/operation-types.ts from Datascope's OpenAPI spec:
// one entry per operation in datascope-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { datascopeSchemaEntry } from './openapi-schema';
import { createDatascopeOperation as op } from './operations';

export const datascopeEndpointsNested = {
	answers: {
		changeStatus: op('answers.changeStatus'),
		list: op('answers.list'),
		listFlat: op('answers.listFlat'),
		listStatuses: op('answers.listStatuses'),
		listWithMetadata: op('answers.listWithMetadata'),
		updateQuestion: op('answers.updateQuestion'),
	},
	assets: {
		create: op('assets.create'),
		get: op('assets.get'),
		list: op('assets.list'),
		update: op('assets.update'),
	},
	forms: {
		getResponseSchema: op('forms.getResponseSchema'),
		list: op('forms.list'),
	},
	listItems: {
		create: op('listItems.create'),
		get: op('listItems.get'),
		list: op('listItems.list'),
		update: op('listItems.update'),
	},
	lists: {
		create: op('lists.create'),
		replaceItems: op('lists.replaceItems'),
		update: op('lists.update'),
	},
	locations: {
		create: op('locations.create'),
		list: op('locations.list'),
		update: op('locations.update'),
	},
	measurements: {
		create: op('measurements.create'),
		list: op('measurements.list'),
	},
	signatures: {
		list: op('signatures.list'),
	},
	tasks: {
		assign: op('tasks.assign'),
		get: op('tasks.get'),
		list: op('tasks.list'),
	},
	tickets: {
		create: op('tickets.create'),
		get: op('tickets.get'),
		list: op('tickets.list'),
		listTypes: op('tickets.listTypes'),
	},
	users: {
		list: op('users.list'),
	},
} as const;

export const datascopeEndpointSchemas = {
	'answers.changeStatus': datascopeSchemaEntry('answers.changeStatus'),
	'answers.list': datascopeSchemaEntry('answers.list'),
	'answers.listFlat': datascopeSchemaEntry('answers.listFlat'),
	'answers.listStatuses': datascopeSchemaEntry('answers.listStatuses'),
	'answers.listWithMetadata': datascopeSchemaEntry('answers.listWithMetadata'),
	'answers.updateQuestion': datascopeSchemaEntry('answers.updateQuestion'),
	'assets.create': datascopeSchemaEntry('assets.create'),
	'assets.get': datascopeSchemaEntry('assets.get'),
	'assets.list': datascopeSchemaEntry('assets.list'),
	'assets.update': datascopeSchemaEntry('assets.update'),
	'forms.getResponseSchema': datascopeSchemaEntry('forms.getResponseSchema'),
	'forms.list': datascopeSchemaEntry('forms.list'),
	'listItems.create': datascopeSchemaEntry('listItems.create'),
	'listItems.get': datascopeSchemaEntry('listItems.get'),
	'listItems.list': datascopeSchemaEntry('listItems.list'),
	'listItems.update': datascopeSchemaEntry('listItems.update'),
	'lists.create': datascopeSchemaEntry('lists.create'),
	'lists.replaceItems': datascopeSchemaEntry('lists.replaceItems'),
	'lists.update': datascopeSchemaEntry('lists.update'),
	'locations.create': datascopeSchemaEntry('locations.create'),
	'locations.list': datascopeSchemaEntry('locations.list'),
	'locations.update': datascopeSchemaEntry('locations.update'),
	'measurements.create': datascopeSchemaEntry('measurements.create'),
	'measurements.list': datascopeSchemaEntry('measurements.list'),
	'signatures.list': datascopeSchemaEntry('signatures.list'),
	'tasks.assign': datascopeSchemaEntry('tasks.assign'),
	'tasks.get': datascopeSchemaEntry('tasks.get'),
	'tasks.list': datascopeSchemaEntry('tasks.list'),
	'tickets.create': datascopeSchemaEntry('tickets.create'),
	'tickets.get': datascopeSchemaEntry('tickets.get'),
	'tickets.list': datascopeSchemaEntry('tickets.list'),
	'tickets.listTypes': datascopeSchemaEntry('tickets.listTypes'),
	'users.list': datascopeSchemaEntry('users.list'),
} satisfies RequiredPluginEndpointSchemas<typeof datascopeEndpointsNested>;

export const datascopeEndpointMeta = {
	'answers.changeStatus': {
		riskLevel: 'destructive',
		description:
			'Set the status of a form answer by form name and answer code.',
	},
	'answers.list': {
		riskLevel: 'read',
		description: 'Page through form answers with optional custom fields.',
	},
	'answers.listFlat': {
		riskLevel: 'read',
		description: 'List form answers with question names as result fields.',
	},
	'answers.listStatuses': {
		riskLevel: 'read',
		description: 'List account-defined answers statuses.',
	},
	'answers.listWithMetadata': {
		riskLevel: 'read',
		description: 'List form answers and nested question metadata.',
	},
	'answers.updateQuestion': {
		riskLevel: 'write',
		description: 'Change an answer to a named form question.',
	},
	'assets.create': {
		riskLevel: 'write',
		description: 'Create an asset.',
	},
	'assets.get': {
		riskLevel: 'read',
		description: 'Get an asset.',
	},
	'assets.list': {
		riskLevel: 'read',
		description: 'List assets.',
	},
	'assets.update': {
		riskLevel: 'destructive',
		description: 'Update an asset.',
	},
	'forms.getResponseSchema': {
		riskLevel: 'read',
		description: 'Get the response schema for a form.',
	},
	'forms.list': {
		riskLevel: 'read',
		description: 'List forms available to this connection.',
	},
	'listItems.create': {
		riskLevel: 'write',
		description: 'Create a list element.',
	},
	'listItems.get': {
		riskLevel: 'read',
		description: 'Get one element of a named list.',
	},
	'listItems.list': {
		riskLevel: 'read',
		description: 'List elements in a named list.',
	},
	'listItems.update': {
		riskLevel: 'write',
		description: 'Update a list element.',
	},
	'lists.create': {
		riskLevel: 'write',
		description: 'Create a reference list.',
	},
	'lists.replaceItems': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Replace list elements and deactivate omitted entries.',
	},
	'lists.update': {
		riskLevel: 'write',
		description: 'Update a reference list.',
	},
	'locations.create': {
		riskLevel: 'write',
		description: 'Create a location.',
	},
	'locations.list': {
		riskLevel: 'read',
		description: 'List locations visible to the connection.',
	},
	'locations.update': {
		riskLevel: 'write',
		description: 'Update a location.',
	},
	'measurements.create': {
		riskLevel: 'write',
		description: 'Register a measurement.',
	},
	'measurements.list': {
		riskLevel: 'read',
		description: 'List the measurements of an asset.',
	},
	'signatures.list': {
		riskLevel: 'read',
		description: 'Page through signature request status and signer progress.',
	},
	'tasks.assign': {
		riskLevel: 'destructive',
		description: 'Schedule a form task for a user.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description: 'Get a task assignment by its internal ID.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description: 'List task assignments by date and status.',
	},
	'tickets.create': {
		riskLevel: 'destructive',
		description: 'Create a ticket and assign users.',
	},
	'tickets.get': {
		riskLevel: 'read',
		description: 'Get a ticket by its document ID.',
	},
	'tickets.list': {
		riskLevel: 'read',
		description: 'List tickets by date or associated asset.',
	},
	'tickets.listTypes': {
		riskLevel: 'read',
		description: 'List available ticket types.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'List users visible to the connection.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof datascopeEndpointsNested
>;

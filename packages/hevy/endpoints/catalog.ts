// Generated with endpoints/operation-types.ts from Hevy's OpenAPI spec:
// one entry per operation in hevy-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { hevySchemaEntry } from './openapi-schema';
import { createHevyOperation as op } from './operations';

export const hevyEndpointsNested = {
	bodyMeasurements: {
		create: op('bodyMeasurements.create'),
		get: op('bodyMeasurements.get'),
		list: op('bodyMeasurements.list'),
		replaceImage: op('bodyMeasurements.replaceImage'),
		update: op('bodyMeasurements.update'),
	},
	exerciseHistory: {
		list: op('exerciseHistory.list'),
	},
	exerciseTemplates: {
		create: op('exerciseTemplates.create'),
		get: op('exerciseTemplates.get'),
		list: op('exerciseTemplates.list'),
	},
	pinnedNotes: {
		create: op('pinnedNotes.create'),
		delete: op('pinnedNotes.delete'),
		list: op('pinnedNotes.list'),
		update: op('pinnedNotes.update'),
	},
	routineFolders: {
		create: op('routineFolders.create'),
		get: op('routineFolders.get'),
		list: op('routineFolders.list'),
	},
	routines: {
		create: op('routines.create'),
		get: op('routines.get'),
		list: op('routines.list'),
		update: op('routines.update'),
	},
	user: {
		get: op('user.get'),
	},
	workouts: {
		count: op('workouts.count'),
		create: op('workouts.create'),
		get: op('workouts.get'),
		list: op('workouts.list'),
		listEvents: op('workouts.listEvents'),
		update: op('workouts.update'),
		uploadImage: op('workouts.uploadImage'),
	},
} as const;

export const hevyEndpointSchemas = {
	'bodyMeasurements.create': hevySchemaEntry('bodyMeasurements.create'),
	'bodyMeasurements.get': hevySchemaEntry('bodyMeasurements.get'),
	'bodyMeasurements.list': hevySchemaEntry('bodyMeasurements.list'),
	'bodyMeasurements.replaceImage': hevySchemaEntry(
		'bodyMeasurements.replaceImage',
	),
	'bodyMeasurements.update': hevySchemaEntry('bodyMeasurements.update'),
	'exerciseHistory.list': hevySchemaEntry('exerciseHistory.list'),
	'exerciseTemplates.create': hevySchemaEntry('exerciseTemplates.create'),
	'exerciseTemplates.get': hevySchemaEntry('exerciseTemplates.get'),
	'exerciseTemplates.list': hevySchemaEntry('exerciseTemplates.list'),
	'pinnedNotes.create': hevySchemaEntry('pinnedNotes.create'),
	'pinnedNotes.delete': hevySchemaEntry('pinnedNotes.delete'),
	'pinnedNotes.list': hevySchemaEntry('pinnedNotes.list'),
	'pinnedNotes.update': hevySchemaEntry('pinnedNotes.update'),
	'routineFolders.create': hevySchemaEntry('routineFolders.create'),
	'routineFolders.get': hevySchemaEntry('routineFolders.get'),
	'routineFolders.list': hevySchemaEntry('routineFolders.list'),
	'routines.create': hevySchemaEntry('routines.create'),
	'routines.get': hevySchemaEntry('routines.get'),
	'routines.list': hevySchemaEntry('routines.list'),
	'routines.update': hevySchemaEntry('routines.update'),
	'user.get': hevySchemaEntry('user.get'),
	'workouts.count': hevySchemaEntry('workouts.count'),
	'workouts.create': hevySchemaEntry('workouts.create'),
	'workouts.get': hevySchemaEntry('workouts.get'),
	'workouts.list': hevySchemaEntry('workouts.list'),
	'workouts.listEvents': hevySchemaEntry('workouts.listEvents'),
	'workouts.update': hevySchemaEntry('workouts.update'),
	'workouts.uploadImage': hevySchemaEntry('workouts.uploadImage'),
} satisfies RequiredPluginEndpointSchemas<typeof hevyEndpointsNested>;

export const hevyEndpointMeta = {
	'bodyMeasurements.create': {
		riskLevel: 'write',
		description:
			'Create a body measurement entry for a given date. Returns 409 if an entry already exists for that date.',
	},
	'bodyMeasurements.get': {
		riskLevel: 'read',
		description: 'Get a single body measurement by date.',
	},
	'bodyMeasurements.list': {
		riskLevel: 'read',
		description:
			'Get a paginated list of body measurements for the authenticated user.',
	},
	'bodyMeasurements.replaceImage': {
		riskLevel: 'destructive',
		description:
			'Replace the progress picture on an existing measurement with a JPEG, PNG, or WebP image up to 10 MB and 50 megapixels.',
	},
	'bodyMeasurements.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing body measurement entry for a given date. All fields are overwritten; omitted fields are set to null.',
	},
	'exerciseHistory.list': {
		riskLevel: 'read',
		description: 'Get exercise history for a specific exercise template.',
	},
	'exerciseTemplates.create': {
		riskLevel: 'write',
		description: 'Create a new custom exercise template.',
	},
	'exerciseTemplates.get': {
		riskLevel: 'read',
		description: 'Get a single exercise template by id.',
	},
	'exerciseTemplates.list': {
		riskLevel: 'read',
		description:
			'Get a paginated list of exercise templates available on the account.',
	},
	'pinnedNotes.create': {
		riskLevel: 'write',
		description:
			'Pin a note to an exercise template for the account authenticated by the personal API key.',
	},
	'pinnedNotes.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a pinned note for the account authenticated by the personal API key.',
	},
	'pinnedNotes.list': {
		riskLevel: 'read',
		description:
			'Get a paginated list of the notes the user pinned to exercise templates, oldest first. Notes on workout and routine exercises are returned with their workout or routine.',
	},
	'pinnedNotes.update': {
		riskLevel: 'write',
		description: 'Update the content of a pinned note.',
	},
	'routineFolders.create': {
		riskLevel: 'write',
		description:
			'Create a new routine folder. The folder will be created at index 0, and all other folders will have their indexes incremented.',
	},
	'routineFolders.get': {
		riskLevel: 'read',
		description:
			'Get a single routine folder by id for the account authenticated by the personal API key.',
	},
	'routineFolders.list': {
		riskLevel: 'read',
		description:
			'Get a paginated list of routine folders available on the account.',
	},
	'routines.create': {
		riskLevel: 'write',
		description:
			'Create a new routine for the account authenticated by the personal API key.',
	},
	'routines.get': {
		riskLevel: 'read',
		description:
			'Get a routine by its Id for the account authenticated by the personal API key.',
	},
	'routines.list': {
		riskLevel: 'read',
		description:
			'Get a paginated list of routines for the account authenticated by the personal API key.',
	},
	'routines.update': {
		riskLevel: 'write',
		description:
			'Update an existing routine for the account authenticated by the personal API key.',
	},
	'user.get': {
		riskLevel: 'read',
		description:
			'Get user info for the account authenticated by the personal API key.',
	},
	'workouts.count': {
		riskLevel: 'read',
		description: 'Get the total number of workouts on the account.',
	},
	'workouts.create': {
		riskLevel: 'destructive',
		description:
			'Create a new workout for the account authenticated by the personal API key.',
	},
	'workouts.get': {
		riskLevel: 'read',
		description: 'Get a single workout’s complete details by the workoutId.',
	},
	'workouts.list': {
		riskLevel: 'read',
		description:
			'Get a paginated list of workouts for the account authenticated by the personal API key.',
	},
	'workouts.listEvents': {
		riskLevel: 'read',
		description:
			'Returns a paginated array of workout events, indicating updates or deletions.',
	},
	'workouts.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing workout for the account authenticated by the personal API key.',
	},
	'workouts.uploadImage': {
		riskLevel: 'destructive',
		description:
			'Append a JPEG, PNG, or WebP image up to 10 MB and 50 megapixels. A workout can have up to three images and videos in total.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof hevyEndpointsNested>;

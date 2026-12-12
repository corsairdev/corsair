// Generated with endpoints/operation-types.ts from Coros's OpenAPI spec:
// one entry per operation in coros-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { corosSchemaEntry } from './openapi-schema';
import { createCorosOperation as op } from './operations';

export const corosEndpointsNested = {
	account: {
		getBinding: op('account.getBinding'),
		getProfile: op('account.getProfile'),
	},
	daily: {
		list: op('daily.list'),
	},
	routes: {
		upload: op('routes.upload'),
	},
	training: {
		deleteScheduleWorkouts: op('training.deleteScheduleWorkouts'),
		pushSchedule: op('training.pushSchedule'),
		pushWorkout: op('training.pushWorkout'),
	},
	workouts: {
		getUpload: op('workouts.getUpload'),
		list: op('workouts.list'),
		startUpload: op('workouts.startUpload'),
		upload: op('workouts.upload'),
	},
} as const;

export const corosEndpointSchemas = {
	'account.getBinding': corosSchemaEntry('account.getBinding'),
	'account.getProfile': corosSchemaEntry('account.getProfile'),
	'daily.list': corosSchemaEntry('daily.list'),
	'routes.upload': corosSchemaEntry('routes.upload'),
	'training.deleteScheduleWorkouts': corosSchemaEntry(
		'training.deleteScheduleWorkouts',
	),
	'training.pushSchedule': corosSchemaEntry('training.pushSchedule'),
	'training.pushWorkout': corosSchemaEntry('training.pushWorkout'),
	'workouts.getUpload': corosSchemaEntry('workouts.getUpload'),
	'workouts.list': corosSchemaEntry('workouts.list'),
	'workouts.startUpload': corosSchemaEntry('workouts.startUpload'),
	'workouts.upload': corosSchemaEntry('workouts.upload'),
} satisfies RequiredPluginEndpointSchemas<typeof corosEndpointsNested>;

export const corosEndpointMeta = {
	'account.getBinding': {
		riskLevel: 'read',
		description: 'Read the binding status for the linked COROS user.',
	},
	'account.getProfile': {
		riskLevel: 'read',
		description: 'Read the user profile and total running statistics.',
	},
	'daily.list': {
		riskLevel: 'read',
		description:
			'List daily measurements by date. Sleep detail availability depends on COROS permissions.',
	},
	'routes.upload': {
		riskLevel: 'destructive',
		description: 'Upload a GPX or KML route of up to 50 MB.',
	},
	'training.deleteScheduleWorkouts': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete unexecuted workouts in today’s or a future schedule.',
	},
	'training.pushSchedule': {
		riskLevel: 'destructive',
		description:
			'Sync a schedule of up to 30 workouts over one year. The provider can delete workouts removed from the schedule.',
	},
	'training.pushWorkout': {
		riskLevel: 'destructive',
		description: 'Push one structured workout to the athlete’s COROS account.',
	},
	'workouts.getUpload': {
		riskLevel: 'read',
		description: 'Read the processing status of a queued FIT upload.',
	},
	'workouts.list': {
		riskLevel: 'read',
		description:
			'List workout summaries within one date range. Query at most 30 days from the last three months.',
	},
	'workouts.startUpload': {
		riskLevel: 'destructive',
		description: 'Queue one FIT upload and return an upload ID.',
	},
	'workouts.upload': {
		riskLevel: 'destructive',
		description: 'Upload one FIT activity and return its COROS workout ID.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof corosEndpointsNested>;

// One entry per operation in whoop-manifest.json (WHOOP's OpenAPI spec). Risk levels
// follow .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { whoopSchemaEntry } from './openapi-schema';
import { createWhoopOperation as op } from './operations';

export const whoopEndpointsNested = {
	access: {
		revoke: op('access.revoke'),
	},
	activityIds: {
		getV2: op('activityIds.getV2'),
	},
	bodyMeasurements: {
		get: op('bodyMeasurements.get'),
	},
	cycles: {
		get: op('cycles.get'),
		getSleep: op('cycles.getSleep'),
		list: op('cycles.list'),
	},
	profile: {
		get: op('profile.get'),
	},
	recoveries: {
		getForCycle: op('recoveries.getForCycle'),
		list: op('recoveries.list'),
	},
	sleeps: {
		get: op('sleeps.get'),
		list: op('sleeps.list'),
	},
	workouts: {
		get: op('workouts.get'),
		list: op('workouts.list'),
	},
} as const;

export const whoopEndpointSchemas = {
	'access.revoke': whoopSchemaEntry('access.revoke'),
	'activityIds.getV2': whoopSchemaEntry('activityIds.getV2'),
	'bodyMeasurements.get': whoopSchemaEntry('bodyMeasurements.get'),
	'cycles.get': whoopSchemaEntry('cycles.get'),
	'cycles.getSleep': whoopSchemaEntry('cycles.getSleep'),
	'cycles.list': whoopSchemaEntry('cycles.list'),
	'profile.get': whoopSchemaEntry('profile.get'),
	'recoveries.getForCycle': whoopSchemaEntry('recoveries.getForCycle'),
	'recoveries.list': whoopSchemaEntry('recoveries.list'),
	'sleeps.get': whoopSchemaEntry('sleeps.get'),
	'sleeps.list': whoopSchemaEntry('sleeps.list'),
	'workouts.get': whoopSchemaEntry('workouts.get'),
	'workouts.list': whoopSchemaEntry('workouts.list'),
} satisfies RequiredPluginEndpointSchemas<typeof whoopEndpointsNested>;

export const whoopEndpointMeta = {
	'access.revoke': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Revokes the app's access token for this member: it stops working, WHOOP stops sending their webhooks, and only the member connecting again restores it. A 401 (the token was just refreshed elsewhere) gets one refresh and one replay.",
	},
	'activityIds.getV2': {
		riskLevel: 'read',
		description:
			'Looks up the v2 UUID of an activity (a sleep or workout) from its v1 integer id, for data stored from the retired v1 API.',
	},
	'bodyMeasurements.get': {
		riskLevel: 'read',
		description:
			'Retrieves the body measurements (height, weight, max heart rate) for the authenticated user.',
	},
	'cycles.get': {
		riskLevel: 'read',
		description: 'Get the cycle for the specified ID.',
	},
	'cycles.getSleep': {
		riskLevel: 'read',
		description: 'Get the sleep for the specified cycle ID.',
	},
	'cycles.list': {
		riskLevel: 'read',
		description:
			'Get all physiological cycles for a user, paginated. Results are sorted by start time in descending order. Pages with `limit` (up to 25, 10 by default) and `nextToken` from the previous page.',
	},
	'profile.get': {
		riskLevel: 'read',
		description:
			'Retrieves the basic profile information (name, email) for the authenticated user. `user_id` is the WHOOP user id webhook events name; the plugin stores it when the member signs in.',
	},
	'recoveries.getForCycle': {
		riskLevel: 'read',
		description: 'Get the recovery for a cycle.',
	},
	'recoveries.list': {
		riskLevel: 'read',
		description:
			'Get all recoveries for a user, paginated. Results are sorted by start time of the related sleep in descending order. Pages with `limit` (up to 25, 10 by default) and `nextToken` from the previous page.',
	},
	'sleeps.get': {
		riskLevel: 'read',
		description: 'Get the sleep for the specified ID.',
	},
	'sleeps.list': {
		riskLevel: 'read',
		description:
			'Get all sleeps for a user, paginated. Results are sorted by start time in descending order. Pages with `limit` (up to 25, 10 by default) and `nextToken` from the previous page.',
	},
	'workouts.get': {
		riskLevel: 'read',
		description: 'Get the workout for the specified ID.',
	},
	'workouts.list': {
		riskLevel: 'read',
		description:
			'Get all workouts for a user, paginated. Results are sorted by start time in descending order. Pages with `limit` (up to 25, 10 by default) and `nextToken` from the previous page.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof whoopEndpointsNested>;

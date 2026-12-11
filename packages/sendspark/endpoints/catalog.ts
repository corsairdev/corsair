// Generated with endpoints/operation-types.ts from Sendspark's OpenAPI spec:
// one entry per operation in sendspark-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { sendsparkSchemaEntry } from './openapi-schema';
import { createSendsparkOperation as op } from './operations';

export const sendsparkEndpointsNested = {
	campaigns: {
		create: op('campaigns.create'),
		get: op('campaigns.get'),
		getSettings: op('campaigns.getSettings'),
		list: op('campaigns.list'),
		updateSettings: op('campaigns.updateSettings'),
	},
	health: {
		get: op('health.get'),
	},
	prospects: {
		add: op('prospects.add'),
		addBulk: op('prospects.addBulk'),
		generate: op('prospects.generate'),
		generateByCampaign: op('prospects.generateByCampaign'),
		getByEmail: op('prospects.getByEmail'),
		updateBackgroundUrls: op('prospects.updateBackgroundUrls'),
	},
	transcripts: {
		get: op('transcripts.get'),
		getStatus: op('transcripts.getStatus'),
	},
	videoMinutes: {
		addMinutes: op('videoMinutes.addMinutes'),
		cancelBundle: op('videoMinutes.cancelBundle'),
		listBundles: op('videoMinutes.listBundles'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		update: op('webhooks.update'),
	},
	workspaces: {
		getIdentifier: op('workspaces.getIdentifier'),
		list: op('workspaces.list'),
	},
} as const;

export const sendsparkEndpointSchemas = {
	'campaigns.create': sendsparkSchemaEntry('campaigns.create'),
	'campaigns.get': sendsparkSchemaEntry('campaigns.get'),
	'campaigns.getSettings': sendsparkSchemaEntry('campaigns.getSettings'),
	'campaigns.list': sendsparkSchemaEntry('campaigns.list'),
	'campaigns.updateSettings': sendsparkSchemaEntry('campaigns.updateSettings'),
	'health.get': sendsparkSchemaEntry('health.get'),
	'prospects.add': sendsparkSchemaEntry('prospects.add'),
	'prospects.addBulk': sendsparkSchemaEntry('prospects.addBulk'),
	'prospects.generate': sendsparkSchemaEntry('prospects.generate'),
	'prospects.generateByCampaign': sendsparkSchemaEntry(
		'prospects.generateByCampaign',
	),
	'prospects.getByEmail': sendsparkSchemaEntry('prospects.getByEmail'),
	'prospects.updateBackgroundUrls': sendsparkSchemaEntry(
		'prospects.updateBackgroundUrls',
	),
	'transcripts.get': sendsparkSchemaEntry('transcripts.get'),
	'transcripts.getStatus': sendsparkSchemaEntry('transcripts.getStatus'),
	'videoMinutes.addMinutes': sendsparkSchemaEntry('videoMinutes.addMinutes'),
	'videoMinutes.cancelBundle': sendsparkSchemaEntry(
		'videoMinutes.cancelBundle',
	),
	'videoMinutes.listBundles': sendsparkSchemaEntry('videoMinutes.listBundles'),
	'webhooks.create': sendsparkSchemaEntry('webhooks.create'),
	'webhooks.delete': sendsparkSchemaEntry('webhooks.delete'),
	'webhooks.update': sendsparkSchemaEntry('webhooks.update'),
	'workspaces.getIdentifier': sendsparkSchemaEntry('workspaces.getIdentifier'),
	'workspaces.list': sendsparkSchemaEntry('workspaces.list'),
} satisfies RequiredPluginEndpointSchemas<typeof sendsparkEndpointsNested>;

export const sendsparkEndpointMeta = {
	'campaigns.create': {
		riskLevel: 'write',
		description:
			'Create a dynamic video campaign in the workspace, optionally selecting its folder.',
	},
	'campaigns.get': {
		riskLevel: 'read',
		description:
			'Fetch the settings and details for one workspace dynamic video campaign.',
	},
	'campaigns.getSettings': {
		riskLevel: 'read',
		description:
			'Read the workspace defaults used for dynamic video campaigns.',
	},
	'campaigns.list': {
		riskLevel: 'read',
		description:
			'List dynamic video campaigns in a workspace. Use offset and limit to page through the results.',
	},
	'campaigns.updateSettings': {
		riskLevel: 'write',
		description: 'Change the settings for an existing dynamic video campaign.',
	},
	'health.get': {
		riskLevel: 'read',
		description: 'Check the availability of the Sendspark API gateway.',
	},
	'prospects.add': {
		riskLevel: 'destructive',
		description:
			'Add a prospect and generate a personalized video. Explicitly authorize charges above the plan limit.',
	},
	'prospects.addBulk': {
		riskLevel: 'destructive',
		description:
			'Add a prospect list and generate videos. Explicitly authorize charges above the plan limit. This endpoint allows one request per minute.',
	},
	'prospects.generate': {
		riskLevel: 'destructive',
		description:
			'Start generation for the existing dynamic campaign prospect list. Generation can consume paid minutes.',
	},
	'prospects.generateByCampaign': {
		riskLevel: 'destructive',
		description:
			'Start generation for the existing prospect list on the dynamic video engine route. Generation can consume paid minutes.',
	},
	'prospects.getByEmail': {
		riskLevel: 'read',
		description:
			'Find a prospect and their generated video URLs by email within a dynamic campaign.',
	},
	'prospects.updateBackgroundUrls': {
		riskLevel: 'destructive',
		description:
			'Replace prospect background URLs in bulk using their email domains.',
	},
	'transcripts.get': {
		riskLevel: 'read',
		description:
			'Read an existing transcript. Request JSON, WebVTT or SubRip with the format query parameter.',
	},
	'transcripts.getStatus': {
		riskLevel: 'read',
		description:
			'Check whether a campaign video transcript is ready. This does not start transcription.',
	},
	'videoMinutes.addMinutes': {
		riskLevel: 'destructive',
		description:
			'Increase the size of an active video minute bundle. The workspace can incur an additional charge.',
	},
	'videoMinutes.cancelBundle': {
		riskLevel: 'destructive',
		description:
			'Schedule an active video minute bundle to stop renewing at the end of the current billing period.',
	},
	'videoMinutes.listBundles': {
		riskLevel: 'read',
		description:
			'Read the workspace minute balance and supported minute bundle packages.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description:
			'Register an endpoint for Sendspark events and optionally limit it to campaigns and event types.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description: 'Remove a webhook subscription from the workspace.',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description:
			'Change a subscription destination, campaign scope or set of subscribed events.',
	},
	'workspaces.getIdentifier': {
		riskLevel: 'read',
		description:
			'Find the workspace associated with the API key used for the connection.',
	},
	'workspaces.list': {
		riskLevel: 'read',
		description: 'List the workspaces available to the current Sendspark user.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof sendsparkEndpointsNested
>;

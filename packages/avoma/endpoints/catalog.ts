// Generated with endpoints/operation-types.ts from Avoma's OpenAPI spec:
// one entry per operation in avoma-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { avomaSchemaEntry } from './openapi-schema';
import { createAvomaOperation as op } from './operations';

export const avomaEndpointsNested = {
	calls: {
		create: op('calls.create'),
		get: op('calls.get'),
		list: op('calls.list'),
		update: op('calls.update'),
	},
	customCategories: {
		get: op('customCategories.get'),
		list: op('customCategories.list'),
	},
	engagement: {
		get: op('engagement.get'),
		getSummary: op('engagement.getSummary'),
		getUserSummary: op('engagement.getUserSummary'),
		list: op('engagement.list'),
	},
	meetingOutcomes: {
		create: op('meetingOutcomes.create'),
		delete: op('meetingOutcomes.delete'),
		get: op('meetingOutcomes.get'),
		list: op('meetingOutcomes.list'),
		update: op('meetingOutcomes.update'),
	},
	meetingSegments: {
		list: op('meetingSegments.list'),
	},
	meetingSentiments: {
		list: op('meetingSentiments.list'),
	},
	meetingTypes: {
		create: op('meetingTypes.create'),
		delete: op('meetingTypes.delete'),
		get: op('meetingTypes.get'),
		list: op('meetingTypes.list'),
		update: op('meetingTypes.update'),
	},
	meetings: {
		drop: op('meetings.drop'),
		get: op('meetings.get'),
		getInsights: op('meetings.getInsights'),
		list: op('meetings.list'),
	},
	notes: {
		list: op('notes.list'),
	},
	recordings: {
		get: op('recordings.get'),
		list: op('recordings.list'),
	},
	revenueIntel: {
		getTimeline: op('revenueIntel.getTimeline'),
		listTimelineDetails: op('revenueIntel.listTimelineDetails'),
	},
	scorecardEvaluations: {
		list: op('scorecardEvaluations.list'),
	},
	scorecards: {
		get: op('scorecards.get'),
		list: op('scorecards.list'),
	},
	smartCategories: {
		create: op('smartCategories.create'),
		get: op('smartCategories.get'),
		list: op('smartCategories.list'),
		update: op('smartCategories.update'),
	},
	snippets: {
		list: op('snippets.list'),
	},
	templates: {
		create: op('templates.create'),
		get: op('templates.get'),
		list: op('templates.list'),
		update: op('templates.update'),
	},
	transcriptions: {
		get: op('transcriptions.get'),
		list: op('transcriptions.list'),
	},
	users: {
		get: op('users.get'),
		list: op('users.list'),
	},
	webhooks: {
		clearSigningSecret: op('webhooks.clearSigningSecret'),
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		getSigningSecret: op('webhooks.getSigningSecret'),
		list: op('webhooks.list'),
		rotateSigningSecret: op('webhooks.rotateSigningSecret'),
		setSigningSecret: op('webhooks.setSigningSecret'),
	},
} as const;

export const avomaEndpointSchemas = {
	'calls.create': avomaSchemaEntry('calls.create'),
	'calls.get': avomaSchemaEntry('calls.get'),
	'calls.list': avomaSchemaEntry('calls.list'),
	'calls.update': avomaSchemaEntry('calls.update'),
	'customCategories.get': avomaSchemaEntry('customCategories.get'),
	'customCategories.list': avomaSchemaEntry('customCategories.list'),
	'engagement.get': avomaSchemaEntry('engagement.get'),
	'engagement.getSummary': avomaSchemaEntry('engagement.getSummary'),
	'engagement.getUserSummary': avomaSchemaEntry('engagement.getUserSummary'),
	'engagement.list': avomaSchemaEntry('engagement.list'),
	'meetingOutcomes.create': avomaSchemaEntry('meetingOutcomes.create'),
	'meetingOutcomes.delete': avomaSchemaEntry('meetingOutcomes.delete'),
	'meetingOutcomes.get': avomaSchemaEntry('meetingOutcomes.get'),
	'meetingOutcomes.list': avomaSchemaEntry('meetingOutcomes.list'),
	'meetingOutcomes.update': avomaSchemaEntry('meetingOutcomes.update'),
	'meetingSegments.list': avomaSchemaEntry('meetingSegments.list'),
	'meetingSentiments.list': avomaSchemaEntry('meetingSentiments.list'),
	'meetingTypes.create': avomaSchemaEntry('meetingTypes.create'),
	'meetingTypes.delete': avomaSchemaEntry('meetingTypes.delete'),
	'meetingTypes.get': avomaSchemaEntry('meetingTypes.get'),
	'meetingTypes.list': avomaSchemaEntry('meetingTypes.list'),
	'meetingTypes.update': avomaSchemaEntry('meetingTypes.update'),
	'meetings.drop': avomaSchemaEntry('meetings.drop'),
	'meetings.get': avomaSchemaEntry('meetings.get'),
	'meetings.getInsights': avomaSchemaEntry('meetings.getInsights'),
	'meetings.list': avomaSchemaEntry('meetings.list'),
	'notes.list': avomaSchemaEntry('notes.list'),
	'recordings.get': avomaSchemaEntry('recordings.get'),
	'recordings.list': avomaSchemaEntry('recordings.list'),
	'revenueIntel.getTimeline': avomaSchemaEntry('revenueIntel.getTimeline'),
	'revenueIntel.listTimelineDetails': avomaSchemaEntry(
		'revenueIntel.listTimelineDetails',
	),
	'scorecardEvaluations.list': avomaSchemaEntry('scorecardEvaluations.list'),
	'scorecards.get': avomaSchemaEntry('scorecards.get'),
	'scorecards.list': avomaSchemaEntry('scorecards.list'),
	'smartCategories.create': avomaSchemaEntry('smartCategories.create'),
	'smartCategories.get': avomaSchemaEntry('smartCategories.get'),
	'smartCategories.list': avomaSchemaEntry('smartCategories.list'),
	'smartCategories.update': avomaSchemaEntry('smartCategories.update'),
	'snippets.list': avomaSchemaEntry('snippets.list'),
	'templates.create': avomaSchemaEntry('templates.create'),
	'templates.get': avomaSchemaEntry('templates.get'),
	'templates.list': avomaSchemaEntry('templates.list'),
	'templates.update': avomaSchemaEntry('templates.update'),
	'transcriptions.get': avomaSchemaEntry('transcriptions.get'),
	'transcriptions.list': avomaSchemaEntry('transcriptions.list'),
	'users.get': avomaSchemaEntry('users.get'),
	'users.list': avomaSchemaEntry('users.list'),
	'webhooks.clearSigningSecret': avomaSchemaEntry(
		'webhooks.clearSigningSecret',
	),
	'webhooks.create': avomaSchemaEntry('webhooks.create'),
	'webhooks.delete': avomaSchemaEntry('webhooks.delete'),
	'webhooks.getSigningSecret': avomaSchemaEntry('webhooks.getSigningSecret'),
	'webhooks.list': avomaSchemaEntry('webhooks.list'),
	'webhooks.rotateSigningSecret': avomaSchemaEntry(
		'webhooks.rotateSigningSecret',
	),
	'webhooks.setSigningSecret': avomaSchemaEntry('webhooks.setSigningSecret'),
} satisfies RequiredPluginEndpointSchemas<typeof avomaEndpointsNested>;

export const avomaEndpointMeta = {
	'calls.create': {
		riskLevel: 'destructive',
		description:
			'Register an external call with Avoma for recording and analysis.',
	},
	'calls.get': {
		riskLevel: 'read',
		description:
			'Retrieve the Avoma call registered with this external identifier.',
	},
	'calls.list': {
		riskLevel: 'read',
		description: 'List calls using the Avoma API.',
	},
	'calls.update': {
		riskLevel: 'destructive',
		description: 'Update an external call already registered in Avoma.',
	},
	'customCategories.get': {
		riskLevel: 'read',
		description: 'Get Custom Category using the Avoma API.',
	},
	'customCategories.list': {
		riskLevel: 'read',
		description: 'List Custom Categories.',
	},
	'engagement.get': {
		riskLevel: 'read',
		description: 'Get Engagement Metrics for Specific User.',
	},
	'engagement.getSummary': {
		riskLevel: 'read',
		description: 'Get Overall Engagement Summary for All Users.',
	},
	'engagement.getUserSummary': {
		riskLevel: 'read',
		description: "Get Engagement Summary for Specific User's Participants.",
	},
	'engagement.list': {
		riskLevel: 'read',
		description: 'List Engagement Metrics for All Users.',
	},
	'meetingOutcomes.create': {
		riskLevel: 'write',
		description: 'Create Meeting Outcome.',
	},
	'meetingOutcomes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Meeting Outcome.',
	},
	'meetingOutcomes.get': {
		riskLevel: 'read',
		description: 'Get Meeting Outcome using the Avoma API.',
	},
	'meetingOutcomes.list': {
		riskLevel: 'read',
		description: 'List Meeting Outcomes.',
	},
	'meetingOutcomes.update': {
		riskLevel: 'write',
		description: 'Update Meeting Outcome.',
	},
	'meetingSegments.list': {
		riskLevel: 'read',
		description: 'Get Meeting segments.',
	},
	'meetingSentiments.list': {
		riskLevel: 'read',
		description: 'Get Meeting Sentiments.',
	},
	'meetingTypes.create': {
		riskLevel: 'write',
		description: 'Create Meeting Type using the Avoma API.',
	},
	'meetingTypes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Meeting Type using the Avoma API.',
	},
	'meetingTypes.get': {
		riskLevel: 'read',
		description: 'Get Meeting Type using the Avoma API.',
	},
	'meetingTypes.list': {
		riskLevel: 'read',
		description: 'List Meeting Types using the Avoma API.',
	},
	'meetingTypes.update': {
		riskLevel: 'write',
		description: 'Update Meeting Type using the Avoma API.',
	},
	'meetings.drop': {
		riskLevel: 'destructive',
		description: 'Stop the Avoma meeting assistant for the selected meeting.',
	},
	'meetings.get': {
		riskLevel: 'read',
		description: 'Retrieve the Avoma meeting by its UUID.',
	},
	'meetings.getInsights': {
		riskLevel: 'read',
		description: 'Get Meeting Insights.',
	},
	'meetings.list': {
		riskLevel: 'read',
		description: 'List meetings using the Avoma API.',
	},
	'notes.list': {
		riskLevel: 'read',
		description: 'List Notes using the Avoma API.',
	},
	'recordings.get': {
		riskLevel: 'read',
		description: 'Get Recording using recording uuid.',
	},
	'recordings.list': {
		riskLevel: 'read',
		description: 'Get Recording using the Avoma API.',
	},
	'revenueIntel.getTimeline': {
		riskLevel: 'read',
		description: 'Get aggregated timeline engagement metrics.',
	},
	'revenueIntel.listTimelineDetails': {
		riskLevel: 'read',
		description: 'Get detailed engagement records with pagination.',
	},
	'scorecardEvaluations.list': {
		riskLevel: 'read',
		description: 'List Scorecard Evaluations.',
	},
	'scorecards.get': {
		riskLevel: 'read',
		description: 'Retrieve a Specific Scorecard Template.',
	},
	'scorecards.list': {
		riskLevel: 'read',
		description: 'List Scorecard Templates.',
	},
	'smartCategories.create': {
		riskLevel: 'write',
		description: 'Create the smart category settings.',
	},
	'smartCategories.get': {
		riskLevel: 'read',
		description: 'Get Smart Categories.',
	},
	'smartCategories.list': {
		riskLevel: 'read',
		description: 'List Smart Categories.',
	},
	'smartCategories.update': {
		riskLevel: 'write',
		description: 'Update the smart category settings.',
	},
	'snippets.list': {
		riskLevel: 'read',
		description: 'List Meeting Snippets.',
	},
	'templates.create': {
		riskLevel: 'write',
		description: 'Create Template using the Avoma API.',
	},
	'templates.get': {
		riskLevel: 'read',
		description: 'Get Templates using the Avoma API.',
	},
	'templates.list': {
		riskLevel: 'read',
		description: 'List Templates using the Avoma API.',
	},
	'templates.update': {
		riskLevel: 'write',
		description: 'Update Template using the Avoma API.',
	},
	'transcriptions.get': {
		riskLevel: 'read',
		description: 'Get Transcription using the Avoma API.',
	},
	'transcriptions.list': {
		riskLevel: 'read',
		description: 'List Transcriptions using the Avoma API.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Retrieve the Avoma user by their UUID.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'List users using the Avoma API.',
	},
	'webhooks.clearSigningSecret': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Clear Webhook Signing Secret.',
	},
	'webhooks.create': {
		riskLevel: 'write',
		description: 'Create Webhook Subscription.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete (Deactivate) Webhook Subscription.',
	},
	'webhooks.getSigningSecret': {
		riskLevel: 'destructive',
		description: 'Get Webhook Signing Secret.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description: 'List Webhook Subscriptions.',
	},
	'webhooks.rotateSigningSecret': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Rotate Webhook Signing Secret. Immediately update the receiving account webhook signature. Replace or remove an explicit webhookSecret option only when rotating the default tenant secret.',
	},
	'webhooks.setSigningSecret': {
		riskLevel: 'destructive',
		description:
			'Set Webhook Signing Secret. Immediately update the receiving account webhook signature. Replace or remove an explicit webhookSecret option only when rotating the default tenant secret.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof avomaEndpointsNested>;

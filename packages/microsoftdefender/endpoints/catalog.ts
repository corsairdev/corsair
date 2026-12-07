// Generated with endpoints/operation-types.ts from MicrosoftDefender's OpenAPI spec:
// one entry per operation in microsoftdefender-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { microsoftdefenderSchemaEntry } from './openapi-schema';
import { createMicrosoftDefenderOperation as op } from './operations';

export const microsoftdefenderEndpointsNested = {
	alerts: {
		addComment: op('alerts.addComment'),
		get: op('alerts.get'),
		list: op('alerts.list'),
		update: op('alerts.update'),
	},
	articles: {
		get: op('articles.get'),
		list: op('articles.list'),
	},
	healthIssues: {
		get: op('healthIssues.get'),
		list: op('healthIssues.list'),
		update: op('healthIssues.update'),
	},
	hunting: {
		run: op('hunting.run'),
	},
	incidents: {
		addComment: op('incidents.addComment'),
		get: op('incidents.get'),
		list: op('incidents.list'),
		update: op('incidents.update'),
	},
	intelProfiles: {
		get: op('intelProfiles.get'),
		list: op('intelProfiles.list'),
	},
	passiveDnsRecords: {
		get: op('passiveDnsRecords.get'),
	},
	secureScoreControlProfiles: {
		get: op('secureScoreControlProfiles.get'),
		list: op('secureScoreControlProfiles.list'),
		update: op('secureScoreControlProfiles.update'),
	},
	secureScores: {
		get: op('secureScores.get'),
		list: op('secureScores.list'),
	},
	sensors: {
		get: op('sensors.get'),
		list: op('sensors.list'),
		update: op('sensors.update'),
	},
	vulnerabilities: {
		get: op('vulnerabilities.get'),
	},
} as const;

export const microsoftdefenderEndpointSchemas = {
	'alerts.addComment': microsoftdefenderSchemaEntry('alerts.addComment'),
	'alerts.get': microsoftdefenderSchemaEntry('alerts.get'),
	'alerts.list': microsoftdefenderSchemaEntry('alerts.list'),
	'alerts.update': microsoftdefenderSchemaEntry('alerts.update'),
	'articles.get': microsoftdefenderSchemaEntry('articles.get'),
	'articles.list': microsoftdefenderSchemaEntry('articles.list'),
	'healthIssues.get': microsoftdefenderSchemaEntry('healthIssues.get'),
	'healthIssues.list': microsoftdefenderSchemaEntry('healthIssues.list'),
	'healthIssues.update': microsoftdefenderSchemaEntry('healthIssues.update'),
	'hunting.run': microsoftdefenderSchemaEntry('hunting.run'),
	'incidents.addComment': microsoftdefenderSchemaEntry('incidents.addComment'),
	'incidents.get': microsoftdefenderSchemaEntry('incidents.get'),
	'incidents.list': microsoftdefenderSchemaEntry('incidents.list'),
	'incidents.update': microsoftdefenderSchemaEntry('incidents.update'),
	'intelProfiles.get': microsoftdefenderSchemaEntry('intelProfiles.get'),
	'intelProfiles.list': microsoftdefenderSchemaEntry('intelProfiles.list'),
	'passiveDnsRecords.get': microsoftdefenderSchemaEntry(
		'passiveDnsRecords.get',
	),
	'secureScoreControlProfiles.get': microsoftdefenderSchemaEntry(
		'secureScoreControlProfiles.get',
	),
	'secureScoreControlProfiles.list': microsoftdefenderSchemaEntry(
		'secureScoreControlProfiles.list',
	),
	'secureScoreControlProfiles.update': microsoftdefenderSchemaEntry(
		'secureScoreControlProfiles.update',
	),
	'secureScores.get': microsoftdefenderSchemaEntry('secureScores.get'),
	'secureScores.list': microsoftdefenderSchemaEntry('secureScores.list'),
	'sensors.get': microsoftdefenderSchemaEntry('sensors.get'),
	'sensors.list': microsoftdefenderSchemaEntry('sensors.list'),
	'sensors.update': microsoftdefenderSchemaEntry('sensors.update'),
	'vulnerabilities.get': microsoftdefenderSchemaEntry('vulnerabilities.get'),
} satisfies RequiredPluginEndpointSchemas<
	typeof microsoftdefenderEndpointsNested
>;

export const microsoftdefenderEndpointMeta = {
	'alerts.addComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create comment for alert.',
	},
	'alerts.get': {
		riskLevel: 'read',
		description: 'Get alert in Microsoft Defender using the documented API.',
	},
	'alerts.list': {
		riskLevel: 'read',
		description:
			'List alerts_v2 in Microsoft Defender using the documented API.',
	},
	'alerts.update': {
		riskLevel: 'write',
		description: 'Update alert in Microsoft Defender using the documented API.',
	},
	'articles.get': {
		riskLevel: 'read',
		description: 'Get article in Microsoft Defender using the documented API.',
	},
	'articles.list': {
		riskLevel: 'read',
		description:
			'List articles in Microsoft Defender using the documented API.',
	},
	'healthIssues.get': {
		riskLevel: 'read',
		description:
			'Get healthIssue in Microsoft Defender using the documented API.',
	},
	'healthIssues.list': {
		riskLevel: 'read',
		description:
			'List healthIssues in Microsoft Defender using the documented API.',
	},
	'healthIssues.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Update healthIssue in Microsoft Defender using the documented API.',
	},
	'hunting.run': {
		riskLevel: 'read',
		description: 'Invoke action runHuntingQuery.',
	},
	'incidents.addComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create a comment on an existing incident.',
	},
	'incidents.get': {
		riskLevel: 'read',
		description: 'Get incident in Microsoft Defender using the documented API.',
	},
	'incidents.list': {
		riskLevel: 'read',
		description:
			'List incidents in Microsoft Defender using the documented API.',
	},
	'incidents.update': {
		riskLevel: 'write',
		description:
			'Update incident in Microsoft Defender using the documented API.',
	},
	'intelProfiles.get': {
		riskLevel: 'read',
		description: 'Get intelligenceProfile.',
	},
	'intelProfiles.list': {
		riskLevel: 'read',
		description:
			'List intelProfiles in Microsoft Defender using the documented API.',
	},
	'passiveDnsRecords.get': {
		riskLevel: 'read',
		description: 'Get passiveDnsRecord.',
	},
	'secureScoreControlProfiles.get': {
		riskLevel: 'read',
		description: 'Get secureScoreControlProfile.',
	},
	'secureScoreControlProfiles.list': {
		riskLevel: 'read',
		description: 'List secureScoreControlProfiles.',
	},
	'secureScoreControlProfiles.update': {
		riskLevel: 'write',
		description: 'Update secureScoreControlProfile.',
	},
	'secureScores.get': {
		riskLevel: 'read',
		description:
			'Get secureScore in Microsoft Defender using the documented API.',
	},
	'secureScores.list': {
		riskLevel: 'read',
		description:
			'List secureScores in Microsoft Defender using the documented API.',
	},
	'sensors.get': {
		riskLevel: 'read',
		description: 'Get sensor in Microsoft Defender using the documented API.',
	},
	'sensors.list': {
		riskLevel: 'read',
		description: 'List sensors in Microsoft Defender using the documented API.',
	},
	'sensors.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Update sensor in Microsoft Defender using the documented API.',
	},
	'vulnerabilities.get': {
		riskLevel: 'read',
		description:
			'Get vulnerability in Microsoft Defender using the documented API.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof microsoftdefenderEndpointsNested
>;

// Generated with endpoints/operation-types.ts from MicrosoftPurview's OpenAPI spec:
// one entry per operation in microsoftpurview-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { microsoftpurviewSchemaEntry } from './openapi-schema';
import { createMicrosoftPurviewOperation as op } from './operations';

export const microsoftpurviewEndpointsNested = {
	auditQueries: {
		create: op('auditQueries.create'),
		get: op('auditQueries.get'),
		list: op('auditQueries.list'),
	},
	auditRecords: {
		list: op('auditRecords.list'),
	},
	retentionLabels: {
		create: op('retentionLabels.create'),
		delete: op('retentionLabels.delete'),
		get: op('retentionLabels.get'),
		list: op('retentionLabels.list'),
		update: op('retentionLabels.update'),
	},
} as const;

export const microsoftpurviewEndpointSchemas = {
	'auditQueries.create': microsoftpurviewSchemaEntry('auditQueries.create'),
	'auditQueries.get': microsoftpurviewSchemaEntry('auditQueries.get'),
	'auditQueries.list': microsoftpurviewSchemaEntry('auditQueries.list'),
	'auditRecords.list': microsoftpurviewSchemaEntry('auditRecords.list'),
	'retentionLabels.create': microsoftpurviewSchemaEntry(
		'retentionLabels.create',
	),
	'retentionLabels.delete': microsoftpurviewSchemaEntry(
		'retentionLabels.delete',
	),
	'retentionLabels.get': microsoftpurviewSchemaEntry('retentionLabels.get'),
	'retentionLabels.list': microsoftpurviewSchemaEntry('retentionLabels.list'),
	'retentionLabels.update': microsoftpurviewSchemaEntry(
		'retentionLabels.update',
	),
} satisfies RequiredPluginEndpointSchemas<
	typeof microsoftpurviewEndpointsNested
>;

export const microsoftpurviewEndpointMeta = {
	'auditQueries.create': {
		riskLevel: 'destructive',
		description:
			'Submit an asynchronous Audit Search query for specified dates and optional workload filters. The submission consumes tenant audit-query quota.',
	},
	'auditQueries.get': {
		riskLevel: 'read',
		description:
			'Read a submitted Audit Search query by its ID, including its status before retrieving records.',
	},
	'auditQueries.list': {
		riskLevel: 'read',
		description:
			'List recorded Microsoft Purview Audit Search queries and their status. Continue with nextLink from the previous result.',
	},
	'auditRecords.list': {
		riskLevel: 'read',
		description:
			'Read the records of one audit query. After the query succeeds, continue through its result pages with nextLink.',
	},
	'retentionLabels.create': {
		riskLevel: 'destructive',
		description:
			'Create a label that controls how Microsoft 365 content is retained and what happens when retention ends.',
	},
	'retentionLabels.delete': {
		riskLevel: 'destructive',
		description:
			'Remove the specified records-management retention label from the organization.',
	},
	'retentionLabels.get': {
		riskLevel: 'read',
		description:
			'Read a retention label and optionally expand its defined file plan descriptors or event type.',
	},
	'retentionLabels.list': {
		riskLevel: 'read',
		description:
			'Read records-management retention labels for the Microsoft 365 organization. Continue through nextLink if present.',
	},
	'retentionLabels.update': {
		riskLevel: 'destructive',
		description:
			'Change a Microsoft 365 retention label. Reduced retention duration or deletion actions can affect existing labeled items.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof microsoftpurviewEndpointsNested
>;

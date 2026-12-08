// Generated with endpoints/operation-types.ts from IPLocate's OpenAPI spec:
// one entry per operation in iplocate-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { iplocateSchemaEntry } from './openapi-schema';
import { createIPLocateOperation as op } from './operations';

export const iplocateEndpointsNested = {
	ip: {
		filter: op('ip.filter'),
		filterSelf: op('ip.filterSelf'),
		lookup: op('ip.lookup'),
		lookupBatch: op('ip.lookupBatch'),
		lookupSelf: op('ip.lookupSelf'),
	},
} as const;

export const iplocateEndpointSchemas = {
	'ip.filter': iplocateSchemaEntry('ip.filter'),
	'ip.filterSelf': iplocateSchemaEntry('ip.filterSelf'),
	'ip.lookup': iplocateSchemaEntry('ip.lookup'),
	'ip.lookupBatch': iplocateSchemaEntry('ip.lookupBatch'),
	'ip.lookupSelf': iplocateSchemaEntry('ip.lookupSelf'),
} satisfies RequiredPluginEndpointSchemas<typeof iplocateEndpointsNested>;

export const iplocateEndpointMeta = {
	'ip.filter': {
		riskLevel: 'read',
		description: 'Returns filtered information about the provided IP.',
	},
	'ip.filterSelf': {
		riskLevel: 'read',
		description: 'Returns filtered information about the current IP.',
	},
	'ip.lookup': {
		riskLevel: 'read',
		description: 'Returns information about the provided IP.',
	},
	'ip.lookupBatch': {
		riskLevel: 'read',
		description: 'Performs bulk IP address lookups.',
	},
	'ip.lookupSelf': {
		riskLevel: 'read',
		description: 'Returns IP inforomation about the current IP.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof iplocateEndpointsNested>;

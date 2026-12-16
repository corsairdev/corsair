// Generated with endpoints/operation-types.ts from Piapi's OpenAPI spec:
// one entry per operation in piapi-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { piapiSchemaEntry } from './openapi-schema';
import { createPiapiOperation as op } from './operations';

export const piapiEndpointsNested = {
	account: {
		get: op('account.get'),
	},
	tasks: {
		create: op('tasks.create'),
		get: op('tasks.get'),
		listActive: op('tasks.listActive'),
	},
} as const;

export const piapiEndpointSchemas = {
	'account.get': piapiSchemaEntry('account.get'),
	'tasks.create': piapiSchemaEntry('tasks.create'),
	'tasks.get': piapiSchemaEntry('tasks.get'),
	'tasks.listActive': piapiSchemaEntry('tasks.listActive'),
} satisfies RequiredPluginEndpointSchemas<typeof piapiEndpointsNested>;

export const piapiEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description:
			'Read the account name, identifier and remaining credits for the API key.',
	},
	'tasks.create': {
		riskLevel: 'destructive',
		description:
			'Submit a billed image, audio, video or other generation task with PiAPI. Select the model and task type, and send that model’s input fields. Poll tasks.get for the result.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description:
			'Read the current status and output of a Unified API task. Completed outputs can expire under the model’s retention policy.',
	},
	'tasks.listActive': {
		riskLevel: 'read',
		description:
			'List running jobs for the PiAPI account associated with the key.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof piapiEndpointsNested>;

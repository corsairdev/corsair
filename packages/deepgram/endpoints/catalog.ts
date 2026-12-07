// Generated with endpoints/operation-types.ts from Deepgram's OpenAPI spec:
// one entry per operation in deepgram-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { deepgramSchemaEntry } from './openapi-schema';
import { createDeepgramOperation as op } from './operations';

export const deepgramEndpointsNested = {
	audio: {
		generate: op('audio.generate'),
		generateLegacy: op('audio.generateLegacy'),
	},
	balances: {
		get: op('balances.get'),
		list: op('balances.list'),
	},
	billing: {
		listBreakdowns: op('billing.listBreakdowns'),
	},
	configurations: {
		create: op('configurations.create'),
		delete: op('configurations.delete'),
		get: op('configurations.get'),
		list: op('configurations.list'),
		update: op('configurations.update'),
	},
	fields: {
		listForBilling: op('fields.listForBilling'),
		listForUsage: op('fields.listForUsage'),
	},
	invites: {
		create: op('invites.create'),
		delete: op('invites.delete'),
		list: op('invites.list'),
	},
	keys: {
		create: op('keys.create'),
		delete: op('keys.delete'),
		get: op('keys.get'),
		list: op('keys.list'),
	},
	media: {
		transcribe: op('media.transcribe'),
	},
	members: {
		delete: op('members.delete'),
		list: op('members.list'),
	},
	models: {
		get: op('models.get'),
		getForProject: op('models.getForProject'),
		list: op('models.list'),
		listForAgents: op('models.listForAgents'),
		listForProject: op('models.listForProject'),
	},
	projects: {
		delete: op('projects.delete'),
		get: op('projects.get'),
		leave: op('projects.leave'),
		list: op('projects.list'),
		update: op('projects.update'),
	},
	purchases: {
		list: op('purchases.list'),
	},
	requests: {
		get: op('requests.get'),
		list: op('requests.list'),
	},
	scopes: {
		list: op('scopes.list'),
		update: op('scopes.update'),
	},
	text: {
		analyze: op('text.analyze'),
	},
	tokens: {
		grant: op('tokens.grant'),
	},
	usage: {
		getBreakdown: op('usage.getBreakdown'),
	},
	variables: {
		create: op('variables.create'),
		delete: op('variables.delete'),
		get: op('variables.get'),
		list: op('variables.list'),
		update: op('variables.update'),
	},
} as const;

export const deepgramEndpointSchemas = {
	'audio.generate': deepgramSchemaEntry('audio.generate'),
	'audio.generateLegacy': deepgramSchemaEntry('audio.generateLegacy'),
	'balances.get': deepgramSchemaEntry('balances.get'),
	'balances.list': deepgramSchemaEntry('balances.list'),
	'billing.listBreakdowns': deepgramSchemaEntry('billing.listBreakdowns'),
	'configurations.create': deepgramSchemaEntry('configurations.create'),
	'configurations.delete': deepgramSchemaEntry('configurations.delete'),
	'configurations.get': deepgramSchemaEntry('configurations.get'),
	'configurations.list': deepgramSchemaEntry('configurations.list'),
	'configurations.update': deepgramSchemaEntry('configurations.update'),
	'fields.listForBilling': deepgramSchemaEntry('fields.listForBilling'),
	'fields.listForUsage': deepgramSchemaEntry('fields.listForUsage'),
	'invites.create': deepgramSchemaEntry('invites.create'),
	'invites.delete': deepgramSchemaEntry('invites.delete'),
	'invites.list': deepgramSchemaEntry('invites.list'),
	'keys.create': deepgramSchemaEntry('keys.create'),
	'keys.delete': deepgramSchemaEntry('keys.delete'),
	'keys.get': deepgramSchemaEntry('keys.get'),
	'keys.list': deepgramSchemaEntry('keys.list'),
	'media.transcribe': deepgramSchemaEntry('media.transcribe'),
	'members.delete': deepgramSchemaEntry('members.delete'),
	'members.list': deepgramSchemaEntry('members.list'),
	'models.get': deepgramSchemaEntry('models.get'),
	'models.getForProject': deepgramSchemaEntry('models.getForProject'),
	'models.list': deepgramSchemaEntry('models.list'),
	'models.listForAgents': deepgramSchemaEntry('models.listForAgents'),
	'models.listForProject': deepgramSchemaEntry('models.listForProject'),
	'projects.delete': deepgramSchemaEntry('projects.delete'),
	'projects.get': deepgramSchemaEntry('projects.get'),
	'projects.leave': deepgramSchemaEntry('projects.leave'),
	'projects.list': deepgramSchemaEntry('projects.list'),
	'projects.update': deepgramSchemaEntry('projects.update'),
	'purchases.list': deepgramSchemaEntry('purchases.list'),
	'requests.get': deepgramSchemaEntry('requests.get'),
	'requests.list': deepgramSchemaEntry('requests.list'),
	'scopes.list': deepgramSchemaEntry('scopes.list'),
	'scopes.update': deepgramSchemaEntry('scopes.update'),
	'text.analyze': deepgramSchemaEntry('text.analyze'),
	'tokens.grant': deepgramSchemaEntry('tokens.grant'),
	'usage.getBreakdown': deepgramSchemaEntry('usage.getBreakdown'),
	'variables.create': deepgramSchemaEntry('variables.create'),
	'variables.delete': deepgramSchemaEntry('variables.delete'),
	'variables.get': deepgramSchemaEntry('variables.get'),
	'variables.list': deepgramSchemaEntry('variables.list'),
	'variables.update': deepgramSchemaEntry('variables.update'),
} satisfies RequiredPluginEndpointSchemas<typeof deepgramEndpointsNested>;

export const deepgramEndpointMeta = {
	'audio.generate': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Flux Text to Speech (batch).',
	},
	'audio.generateLegacy': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Text to Speech transformation.',
	},
	'balances.get': {
		riskLevel: 'read',
		description: 'Get a Project Balance.',
	},
	'balances.list': {
		riskLevel: 'read',
		description: 'Get Project Balances.',
	},
	'billing.listBreakdowns': {
		riskLevel: 'read',
		description: 'Get Project Billing Breakdown.',
	},
	'configurations.create': {
		riskLevel: 'write',
		description: 'Create an Agent Configuration.',
	},
	'configurations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Agent Configuration.',
	},
	'configurations.get': {
		riskLevel: 'read',
		description: 'Get an Agent Configuration.',
	},
	'configurations.list': {
		riskLevel: 'read',
		description: 'List Agent Configurations.',
	},
	'configurations.update': {
		riskLevel: 'write',
		description: 'Update Agent Metadata.',
	},
	'fields.listForBilling': {
		riskLevel: 'read',
		description: 'List Project Billing Fields.',
	},
	'fields.listForUsage': {
		riskLevel: 'read',
		description: 'List Project Usage Fields.',
	},
	'invites.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create a Project Invite.',
	},
	'invites.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Project Invite.',
	},
	'invites.list': {
		riskLevel: 'read',
		description: 'List Project Invites.',
	},
	'keys.create': {
		riskLevel: 'write',
		description: 'Create a Project Key.',
	},
	'keys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Project Key.',
	},
	'keys.get': {
		riskLevel: 'read',
		description: 'Retrieves information about a specified API key.',
	},
	'keys.list': {
		riskLevel: 'read',
		description:
			'Retrieves all API keys associated with the specified project.',
	},
	'media.transcribe': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Transcribe and analyze pre-recorded audio and video.',
	},
	'members.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Project Member.',
	},
	'members.list': {
		riskLevel: 'read',
		description: 'List Project Members.',
	},
	'models.get': {
		riskLevel: 'read',
		description: 'Get a specific Model.',
	},
	'models.getForProject': {
		riskLevel: 'read',
		description: 'Returns metadata for a specific model.',
	},
	'models.list': {
		riskLevel: 'read',
		description: 'Returns metadata on all the latest public models.',
	},
	'models.listForAgents': {
		riskLevel: 'read',
		description: 'List Agent Think Models.',
	},
	'models.listForProject': {
		riskLevel: 'read',
		description:
			'Returns metadata on all the latest models that a specific project has access to, including non-public models.',
	},
	'projects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified project.',
	},
	'projects.get': {
		riskLevel: 'read',
		description: 'Retrieves information about the specified project.',
	},
	'projects.leave': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Removes the authenticated account from the specific project.',
	},
	'projects.list': {
		riskLevel: 'read',
		description:
			'Retrieves basic information about the projects associated with the API key.',
	},
	'projects.update': {
		riskLevel: 'write',
		description: 'Updates the name or other properties of an existing project.',
	},
	'purchases.list': {
		riskLevel: 'read',
		description: 'List Project Purchases.',
	},
	'requests.get': {
		riskLevel: 'read',
		description: 'Get a Project Request.',
	},
	'requests.list': {
		riskLevel: 'read',
		description: 'List Project Requests.',
	},
	'scopes.list': {
		riskLevel: 'read',
		description: 'List Project Member Scopes.',
	},
	'scopes.update': {
		riskLevel: 'write',
		description: 'Update Project Member Scopes.',
	},
	'text.analyze': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Analyze text content.',
	},
	'tokens.grant': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Token-based Authentication.',
	},
	'usage.getBreakdown': {
		riskLevel: 'read',
		description: 'Get Project Usage Breakdown.',
	},
	'variables.create': {
		riskLevel: 'write',
		description: 'Create an Agent Variable.',
	},
	'variables.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Agent Variable.',
	},
	'variables.get': {
		riskLevel: 'read',
		description: 'Get an Agent Variable.',
	},
	'variables.list': {
		riskLevel: 'read',
		description: 'List Agent Variables.',
	},
	'variables.update': {
		riskLevel: 'write',
		description: 'Update an Agent Variable.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof deepgramEndpointsNested>;

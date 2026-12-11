// Generated with endpoints/operation-types.ts from KoboToolbox's OpenAPI spec:
// one entry per operation in kobotoolbox-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { kobotoolboxSchemaEntry } from './openapi-schema';
import { createKoboToolboxOperation as op } from './operations';

export const kobotoolboxEndpointsNested = {
	assets: {
		create: op('assets.create'),
		delete: op('assets.delete'),
		get: op('assets.get'),
		getContent: op('assets.getContent'),
		getCounts: op('assets.getCounts'),
		list: op('assets.list'),
		listMinimal: op('assets.listMinimal'),
		update: op('assets.update'),
	},
	deployments: {
		create: op('deployments.create'),
		get: op('deployments.get'),
		update: op('deployments.update'),
	},
	exportSettings: {
		delete: op('exportSettings.delete'),
		get: op('exportSettings.get'),
		list: op('exportSettings.list'),
	},
	exports: {
		delete: op('exports.delete'),
		get: op('exports.get'),
		list: op('exports.list'),
	},
	organizations: {
		get: op('organizations.get'),
		list: op('organizations.list'),
		listAssets: op('organizations.listAssets'),
	},
	restServices: {
		delete: op('restServices.delete'),
		get: op('restServices.get'),
		list: op('restServices.list'),
		setActive: op('restServices.setActive'),
	},
	submissions: {
		delete: op('submissions.delete'),
		duplicate: op('submissions.duplicate'),
		get: op('submissions.get'),
		list: op('submissions.list'),
	},
	validation: {
		clear: op('validation.clear'),
		get: op('validation.get'),
		update: op('validation.update'),
	},
	versions: {
		get: op('versions.get'),
		list: op('versions.list'),
	},
} as const;

export const kobotoolboxEndpointSchemas = {
	'assets.create': kobotoolboxSchemaEntry('assets.create'),
	'assets.delete': kobotoolboxSchemaEntry('assets.delete'),
	'assets.get': kobotoolboxSchemaEntry('assets.get'),
	'assets.getContent': kobotoolboxSchemaEntry('assets.getContent'),
	'assets.getCounts': kobotoolboxSchemaEntry('assets.getCounts'),
	'assets.list': kobotoolboxSchemaEntry('assets.list'),
	'assets.listMinimal': kobotoolboxSchemaEntry('assets.listMinimal'),
	'assets.update': kobotoolboxSchemaEntry('assets.update'),
	'deployments.create': kobotoolboxSchemaEntry('deployments.create'),
	'deployments.get': kobotoolboxSchemaEntry('deployments.get'),
	'deployments.update': kobotoolboxSchemaEntry('deployments.update'),
	'exportSettings.delete': kobotoolboxSchemaEntry('exportSettings.delete'),
	'exportSettings.get': kobotoolboxSchemaEntry('exportSettings.get'),
	'exportSettings.list': kobotoolboxSchemaEntry('exportSettings.list'),
	'exports.delete': kobotoolboxSchemaEntry('exports.delete'),
	'exports.get': kobotoolboxSchemaEntry('exports.get'),
	'exports.list': kobotoolboxSchemaEntry('exports.list'),
	'organizations.get': kobotoolboxSchemaEntry('organizations.get'),
	'organizations.list': kobotoolboxSchemaEntry('organizations.list'),
	'organizations.listAssets': kobotoolboxSchemaEntry(
		'organizations.listAssets',
	),
	'restServices.delete': kobotoolboxSchemaEntry('restServices.delete'),
	'restServices.get': kobotoolboxSchemaEntry('restServices.get'),
	'restServices.list': kobotoolboxSchemaEntry('restServices.list'),
	'restServices.setActive': kobotoolboxSchemaEntry('restServices.setActive'),
	'submissions.delete': kobotoolboxSchemaEntry('submissions.delete'),
	'submissions.duplicate': kobotoolboxSchemaEntry('submissions.duplicate'),
	'submissions.get': kobotoolboxSchemaEntry('submissions.get'),
	'submissions.list': kobotoolboxSchemaEntry('submissions.list'),
	'validation.clear': kobotoolboxSchemaEntry('validation.clear'),
	'validation.get': kobotoolboxSchemaEntry('validation.get'),
	'validation.update': kobotoolboxSchemaEntry('validation.update'),
	'versions.get': kobotoolboxSchemaEntry('versions.get'),
	'versions.list': kobotoolboxSchemaEntry('versions.list'),
} satisfies RequiredPluginEndpointSchemas<typeof kobotoolboxEndpointsNested>;

export const kobotoolboxEndpointMeta = {
	'assets.create': {
		riskLevel: 'destructive',
		description:
			'Create a KoboToolbox asset from settings or clone an existing asset by UID.',
	},
	'assets.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently delete the specified asset and its associated project data.',
	},
	'assets.get': {
		riskLevel: 'read',
		description:
			'Read project metadata, deployment information, and available asset links.',
	},
	'assets.getContent': {
		riskLevel: 'read',
		description: 'Read the form content of one asset by UID.',
	},
	'assets.getCounts': {
		riskLevel: 'read',
		description:
			'Get counts of projects and other asset types accessible to the current account.',
	},
	'assets.list': {
		riskLevel: 'read',
		description:
			'List projects and other accessible assets. Use the documented q filter and start/limit for pagination.',
	},
	'assets.listMinimal': {
		riskLevel: 'read',
		description:
			'List only the basic asset identifiers and display fields using start/limit pagination.',
	},
	'assets.update': {
		riskLevel: 'destructive',
		description:
			'Update an asset name or form content. Content changes can affect future deployments.',
	},
	'deployments.create': {
		riskLevel: 'destructive',
		description: 'Deploy the asset and set its active status for collection.',
	},
	'deployments.get': {
		riskLevel: 'read',
		description:
			'Read the currently deployed asset version and whether collection is active.',
	},
	'deployments.update': {
		riskLevel: 'destructive',
		description:
			'Change the deployed version or activate or archive the deployment.',
	},
	'exportSettings.delete': {
		riskLevel: 'destructive',
		description:
			'Remove a saved export configuration. Existing integrations using its synchronous export URL can stop working.',
	},
	'exportSettings.get': {
		riskLevel: 'read',
		description: 'Read a saved export configuration by UID.',
	},
	'exportSettings.list': {
		riskLevel: 'read',
		description: 'List saved export settings for one asset.',
	},
	'exports.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an export job record and remove access to its generated file.',
	},
	'exports.get': {
		riskLevel: 'read',
		description:
			'Read the status and metadata of a specific asynchronous export.',
	},
	'exports.list': {
		riskLevel: 'read',
		description:
			'List asynchronous export jobs for the asset and their metadata.',
	},
	'organizations.get': {
		riskLevel: 'read',
		description: 'Read organization metadata by its UID.',
	},
	'organizations.list': {
		riskLevel: 'read',
		description:
			'List organizations accessible to the authenticated KoboToolbox account.',
	},
	'organizations.listAssets': {
		riskLevel: 'read',
		description:
			'List the assets visible to the account within the specified organization.',
	},
	'restServices.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently remove a REST Service and stop its future submission delivery.',
	},
	'restServices.get': {
		riskLevel: 'read',
		description:
			'Read the status of a submission forwarding service without its credentials, headers or destination.',
	},
	'restServices.list': {
		riskLevel: 'read',
		description:
			'List configured submission forwarding services. Stored credentials, headers and destinations are omitted.',
	},
	'restServices.setActive': {
		riskLevel: 'destructive',
		description:
			'Enable or disable a configured service. When enabled, new submissions can be delivered to its configured destination.',
	},
	'submissions.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently remove the specified submission from the asset. Use its numeric submission ID.',
	},
	'submissions.duplicate': {
		riskLevel: 'destructive',
		description:
			'Create a new submission from an existing one. The copy can count against submission limits and trigger REST Services. Use its numeric submission ID.',
	},
	'submissions.get': {
		riskLevel: 'read',
		description:
			'Read an individual submission by numeric ID or documented UUID.',
	},
	'submissions.list': {
		riskLevel: 'read',
		description:
			'Read a page of submissions. Use JSON-encoded query, sort, and fields parameters with start and limit; custom form fields are returned with their question names.',
	},
	'validation.clear': {
		riskLevel: 'destructive',
		description: 'Clear the validation status attached to a single submission.',
	},
	'validation.get': {
		riskLevel: 'read',
		description: 'Read the current validation status for a submission.',
	},
	'validation.update': {
		riskLevel: 'destructive',
		description:
			'Set an individual submission to approved, not approved, or on hold.',
	},
	'versions.get': {
		riskLevel: 'read',
		description: 'Read one version of the asset using its version UID.',
	},
	'versions.list': {
		riskLevel: 'read',
		description: 'List the versions of an asset using start/limit pagination.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof kobotoolboxEndpointsNested
>;

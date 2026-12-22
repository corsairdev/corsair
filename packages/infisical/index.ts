import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { infisicalOrigin } from './client';
import { endpoints } from './endpoints';
import { expandedContracts } from './endpoints/generated';
import { infisicalEndpointSchemas } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { InfisicalSchema } from './schema';

export type InfisicalPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	key?: string;
	/** Infisical Cloud or self-hosted origin, including its scheme. Defaults to US Cloud. */
	siteUrl?: string;
	hooks?: InternalInfisicalPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export const infisicalAuthConfig = {
	api_key: {},
	oauth_2: {},
} as const satisfies PluginAuthConfig;
export type InfisicalBoundEndpoints = BindEndpoints<typeof endpoints>;
export type ExternalInfisicalPlugin<T extends InfisicalPluginOptions> =
	CorsairPlugin<
		'infisical',
		typeof InfisicalSchema,
		typeof endpoints,
		{},
		T,
		'api_key',
		typeof infisicalAuthConfig
	>;
export type InternalInfisicalPlugin =
	ExternalInfisicalPlugin<InfisicalPluginOptions>;

const expandedDescriptions = {
	'environments.create': 'Create a project environment.',
	'environments.delete':
		'Delete an environment. Set hardDelete to permanently erase it.',
	'environments.get': 'Get a project environment by ID.',
	'environments.getBySlug': 'Get a project environment by slug.',
	'environments.restore': 'Restore a soft-deleted environment.',
	'environments.update':
		'Change the name, slug or position of a project environment.',
	'folders.move': 'Move a folder to another path or environment.',
	'folders.updateMany': 'Update multiple folders in one request.',
	'imports.getSecrets':
		'Read secret values supplied by imports at a folder path.',
	'rotations.checkCredentials':
		'Check whether a rotation’s generated credentials still work.',
	'rotations.create':
		'Configure credential rotation for an existing app connection.',
	'rotations.delete':
		'Delete a rotation and optionally revoke its generated credentials.',
	'rotations.get': 'Get a rotation by ID and type.',
	'rotations.getByName':
		'Find a rotation by name within a project, environment and path.',
	'rotations.getGeneratedCredentials':
		'Retrieve the credential sets and active index for a rotation.',
	'rotations.list': 'List credential rotations across all types in a project.',
	'rotations.listByProvider': 'List a project’s rotations of one type.',
	'rotations.listOptions':
		'List supported rotation types and their configuration options.',
	'rotations.move': 'Move a rotation to another environment or secret path.',
	'rotations.reconcile':
		'Reconcile a supported rotation with its external account.',
	'rotations.rotate': 'Rotate credentials on the connected service.',
	'rotations.update':
		'Update a rotation’s schedule, configuration or secret mapping.',
	'secrets.createMany':
		'Create multiple secrets in one folder or submit the batch for approval.',
	'secrets.deleteMany':
		'Delete multiple secrets or submit the batch for approval.',
	'secrets.duplicate':
		'Copy selected secrets to another folder or environment.',
	'secrets.getReferenceDependencies':
		'Find secrets that depend on a named secret.',
	'secrets.getReferenceTree': 'Read a secret’s references and expanded value.',
	'secrets.move': 'Move selected secrets to a destination path or environment.',
	'secrets.updateMany':
		'Update multiple secrets or submit the batch for approval.',
	'syncs.create': 'Create a secret sync for an existing app connection.',
	'syncs.delete':
		'Delete a sync. Set removeSecrets to clean up destination secrets when listOptions reports canRemoveSecretsOnDeletion.',
	'syncs.get': 'Get a sync by destination and ID.',
	'syncs.getByName': 'Find a named sync for a destination in a project.',
	'syncs.importSecrets':
		'Import secrets from a destination that reports canImportSecrets in syncs.listOptions.',
	'syncs.list': 'List secret syncs across destinations in a project.',
	'syncs.listByProvider': 'List a project’s syncs for one destination.',
	'syncs.listOptions':
		'List supported secret sync destinations and their options.',
	'syncs.removeSecrets':
		'Remove synced secrets from the connected destination.',
	'syncs.sync': 'Send secrets to the connected destination.',
	'syncs.update':
		'Update the destination settings or options for a secret sync.',
	'tags.create': 'Create a project secret tag.',
	'tags.delete': 'Delete a project secret tag.',
	'tags.get': 'Get a secret tag by ID.',
	'tags.getBySlug': 'Get a secret tag by slug.',
	'tags.list': 'List secret tags in a project.',
	'tags.update': 'Change a secret tag’s slug or color.',
} satisfies Record<keyof typeof expandedContracts, string>;

function expandedMeta() {
	const entries = Object.entries(expandedContracts).map(([name, contract]) => [
		name,
		{
			riskLevel: contract.riskLevel,
			description: expandedDescriptions[name as keyof typeof expandedContracts],
		},
	]);
	return Object.fromEntries(entries) as Record<
		keyof typeof expandedContracts,
		{ riskLevel: 'read' | 'write' | 'destructive'; description: string }
	>;
}

const endpointMeta = {
	...expandedMeta(),
	'secrets.list': {
		riskLevel: 'read',
		description:
			'List secrets in an environment and folder. Set viewSecretValue to retrieve plaintext values.',
	},
	'secrets.get': {
		riskLevel: 'read',
		description: 'Retrieve a named secret and optionally a specific version.',
	},
	'secrets.getById': {
		riskLevel: 'read',
		description: 'Retrieve a secret by ID.',
	},
	'secrets.create': {
		riskLevel: 'write',
		description: 'Create a secret or submit it for approval.',
	},
	'secrets.update': {
		riskLevel: 'write',
		description: 'Change a secret or submit the change for approval.',
	},
	'secrets.delete': {
		riskLevel: 'destructive',
		description: 'Delete a named secret or request approval for deletion.',
	},
	'folders.list': {
		riskLevel: 'read',
		description: 'List folders below a path in a project environment.',
	},
	'folders.get': {
		riskLevel: 'read',
		description: 'Get a folder by ID.',
	},
	'folders.create': {
		riskLevel: 'write',
		description: 'Create a folder in an environment.',
	},
	'folders.update': {
		riskLevel: 'write',
		description: 'Rename a folder or update its description.',
	},
	'folders.delete': {
		riskLevel: 'destructive',
		description: 'Delete a folder. Force deletion can remove its contents.',
	},
	'imports.list': {
		riskLevel: 'read',
		description: 'List secret imports attached to a folder.',
	},
	'imports.get': {
		riskLevel: 'read',
		description: 'Get a secret import by ID.',
	},
	'imports.create': {
		riskLevel: 'write',
		description:
			'Import secrets from a source folder into a destination folder.',
	},
	'imports.update': {
		riskLevel: 'write',
		description: 'Change the source or position of a secret import.',
	},
	'imports.delete': {
		riskLevel: 'destructive',
		description: 'Remove a secret import from its destination folder.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof endpoints>;

export function infisical<const T extends InfisicalPluginOptions>(
	incomingOptions: InfisicalPluginOptions & T = {} as InfisicalPluginOptions &
		T,
): ExternalInfisicalPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? ('api_key' as const),
	};
	const origin = infisicalOrigin(options.siteUrl);
	const supportsOAuth = origin.startsWith('https://');
	if (options.authType === 'oauth_2' && !supportsOAuth) {
		throw new Error('Infisical OAuth requires an HTTPS siteUrl.');
	}
	const tokenUrl = origin + '/api/v1/oauth/token';
	const { DEFAULT, ...specificHandlers } = errorHandlers;
	const { DEFAULT: customDefault, ...customHandlers } =
		options.errorHandlers ?? {};
	return {
		id: 'infisical',
		options,
		hooks: options.hooks,
		schema: InfisicalSchema,
		authConfig: infisicalAuthConfig,
		oauthConfig: supportsOAuth
			? {
					providerName: 'Infisical',
					authUrl: origin + '/api/v1/oauth/authorize',
					tokenUrl,
					scopes: ['secrets:read'],
					pkce: true,
					requiresRegisteredRedirect: true,
				}
			: undefined,
		endpoints,
		endpointSchemas:
			infisicalEndpointSchemas satisfies RequiredPluginEndpointSchemas<
				typeof endpoints
			>,
		endpointMeta,
		webhooks: {},
		pluginWebhookMatcher: () => false,
		errorHandlers: {
			...specificHandlers,
			...customHandlers,
			DEFAULT: customDefault ?? DEFAULT,
		},
		keyBuilder: async (
			ctx: KeyBuilderContext<
				InfisicalPluginOptions,
				typeof infisicalAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (options.key) return options.key;
			if (ctx.authType === 'oauth_2')
				return getOAuthAccessToken(ctx, { plugin: 'infisical', tokenUrl });
			const token = await ctx.keys.get_api_key();
			if (!token) throw new AuthMissingError('infisical', 'api_key');
			return token;
		},
	} satisfies InternalInfisicalPlugin;
}

export { infisicalEndpointSchemas };
export type {
	InfisicalEndpointInputs,
	InfisicalEndpointOutputs,
} from './endpoints/types';
export {
	InfisicalEndpointInputSchemas,
	InfisicalEndpointOutputSchemas,
} from './endpoints/types';

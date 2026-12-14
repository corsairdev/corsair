import type {
	BindEndpoints,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError, getHeader, getOAuthAccessToken } from 'corsair/core';
import type { JobberAuthOptions } from './auth';
import { jobberAccountFields } from './auth';
import { tryGetStoredKey } from './client';
import {
	jobberEndpointMeta as generatedEndpointMeta,
	jobberEndpointSchemas,
	jobberEndpointsNested,
} from './endpoints/catalog';
import type {
	JobberEndpointInputs,
	JobberEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { JobberSchema } from './schema';
import {
	jobberWebhookSchemas,
	jobberWebhooks,
	matchJobberTenant,
} from './webhooks';

const tokenUrl = 'https://api.getjobber.com/api/oauth/token';

export type JobberPluginOptions = JobberAuthOptions & {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	webhookHooks?: InternalJobberPlugin['webhookHooks'];
	/** Jobber OAuth access token for testing. */
	key?: string;
	hooks?: InternalJobberPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof jobberEndpointsNested>;
};

/**
 * One API key per connected account. Use the versioned Jobber GraphQL endpoint so the account stores it
 * beside the key (auth.ts reads it).
 */
export const jobberAuthConfig = {
	api_key: { account: jobberAccountFields },
	oauth_2: { account: jobberAccountFields },
} as const satisfies PluginAuthConfig;

export type JobberContext = CorsairPluginContext<
	typeof JobberSchema,
	JobberPluginOptions,
	undefined,
	typeof jobberAuthConfig
>;

export type JobberKeyBuilderContext = KeyBuilderContext<
	JobberPluginOptions,
	typeof jobberAuthConfig
>;

export type JobberBoundEndpoints = BindEndpoints<typeof jobberEndpointsNested>;

export type JobberEndpoints = {
	[Id in keyof JobberEndpointOutputs]: CorsairEndpoint<
		JobberContext,
		JobberEndpointInputs[Id],
		JobberEndpointOutputs[Id]
	>;
};

export { jobberEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const jobberEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof jobberEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseJobberPlugin<T extends JobberPluginOptions> = CorsairPlugin<
	'jobber',
	typeof JobberSchema,
	typeof jobberEndpointsNested,
	typeof jobberWebhooks,
	T,
	typeof defaultAuthType,
	typeof jobberAuthConfig
>;

export type InternalJobberPlugin = BaseJobberPlugin<JobberPluginOptions>;

export type ExternalJobberPlugin<T extends JobberPluginOptions> =
	BaseJobberPlugin<T>;

export function jobber<const T extends JobberPluginOptions>(
	// Safe: every JobberPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: JobberPluginOptions & T = {} as JobberPluginOptions & T,
): ExternalJobberPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'jobber',
		schema: JobberSchema,
		options: options,
		hooks: options.hooks,
		endpoints: jobberEndpointsNested,
		webhooks: jobberWebhooks,
		webhookHooks: options.webhookHooks,
		webhookSchemas: jobberWebhookSchemas,
		oauthConfig: {
			providerName: 'Jobber',
			authUrl: 'https://api.getjobber.com/api/oauth/authorize',
			tokenUrl,
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
			pkce: true,
			// Jobber selects permissions from the app's Developer Center settings.
			scopes: [],
		},
		authConfig: jobberAuthConfig,
		endpointMeta: jobberEndpointMeta,
		endpointSchemas: jobberEndpointSchemas,
		pluginWebhookMatcher: (request) =>
			Boolean(getHeader(request.headers, 'x-jobber-hmac-sha256')) &&
			matchJobberTenant(request) !== null,
		pluginTenantWebhookMatcher: matchJobberTenant,
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error, and
			// DEFAULT matches everything, so DEFAULT always goes last; otherwise
			// it would shadow a handler a caller adds through options.
			const { DEFAULT: builtInDefault, ...specificDefaults } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers || {};
			return {
				...specificDefaults,
				...callerHandlers,
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: JobberKeyBuilderContext, source) => {
			if (source === 'webhook') {
				if (ctx.authType !== 'oauth_2') return '';
				return (
					(await ctx.keys?.get_integration_credentials())?.client_secret ?? ''
				);
			}
			if (ctx.tenantId === 'default' && options.key) return options.key;
			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'jobber',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			const key = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!key) throw new AuthMissingError('jobber', 'api_key');
			return key;
		},
	} satisfies InternalJobberPlugin;
}

export {
	createJobberOperation,
	getJobberInputSchema,
	getJobberOutputSchema,
	JOBBER_OPERATION_IDS,
} from './endpoints';
export type {
	JobberEndpointInputs,
	JobberEndpointOutputs,
	JobberJsonValue,
	JobberOperationId,
} from './endpoints/types';
export {
	JobberEndpointInputSchemas,
	JobberEndpointOutputSchemas,
} from './endpoints/types';

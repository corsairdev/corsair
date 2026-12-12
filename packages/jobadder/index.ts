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
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { tryGetStoredKey } from './client';
import {
	jobadderEndpointMeta as generatedEndpointMeta,
	jobadderEndpointSchemas,
	jobadderEndpointsNested,
} from './endpoints/catalog';
import type {
	JobAdderEndpointInputs,
	JobAdderEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { JobAdderSchema } from './schema';
import {
	jobadderWebhookSchemas,
	jobadderWebhooks,
	matchJobAdderTenant,
	matchJobAdderWebhook,
	webhookSettings,
} from './webhooks';

type AfterWebhookHooks<T> = {
	[K in keyof T]?: 'after' extends keyof NonNullable<T[K]>
		? Pick<NonNullable<T[K]>, 'after'>
		: AfterWebhookHooks<NonNullable<T[K]>>;
};

export type JobAdderPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** A short-lived OAuth bearer token for an externally managed connection. */
	key?: string;
	/**
	 * Override the JobAdder API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	/** Complete Authorization header value JobAdder sends back with deliveries. */
	webhookAuthorization?: string;
	webhookId?: string;
	webhookHooks?: AfterWebhookHooks<
		NonNullable<InternalJobAdderPlugin['webhookHooks']>
	>;
	hooks?: InternalJobAdderPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof jobadderEndpointsNested>;
};

/** OAuth and externally managed access tokens are sent as Bearer credentials. */
export const jobadderAuthConfig = {
	api_key: {
		account: ['api_base_url', 'webhook_id', 'webhook_authorization'] as const,
	},
	oauth_2: {
		account: ['api_base_url', 'webhook_id', 'webhook_authorization'] as const,
	},
} as const satisfies PluginAuthConfig;

export type JobAdderContext = CorsairPluginContext<
	typeof JobAdderSchema,
	JobAdderPluginOptions,
	undefined,
	typeof jobadderAuthConfig
>;

export type JobAdderKeyBuilderContext = KeyBuilderContext<
	JobAdderPluginOptions,
	typeof jobadderAuthConfig
>;

export type JobAdderBoundEndpoints = BindEndpoints<
	typeof jobadderEndpointsNested
>;

export type JobAdderEndpoints = {
	[Id in keyof JobAdderEndpointOutputs]: CorsairEndpoint<
		JobAdderContext,
		JobAdderEndpointInputs[Id],
		JobAdderEndpointOutputs[Id]
	>;
};

export { jobadderEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const jobadderEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof jobadderEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;
const tokenUrl = 'https://id.jobadder.com/connect/token';

export type BaseJobAdderPlugin<T extends JobAdderPluginOptions> = CorsairPlugin<
	'jobadder',
	typeof JobAdderSchema,
	typeof jobadderEndpointsNested,
	typeof jobadderWebhooks,
	T,
	typeof defaultAuthType,
	typeof jobadderAuthConfig
>;

export type InternalJobAdderPlugin = BaseJobAdderPlugin<JobAdderPluginOptions>;

export type ExternalJobAdderPlugin<T extends JobAdderPluginOptions> =
	BaseJobAdderPlugin<T>;

export function jobadder<const T extends JobAdderPluginOptions>(
	// Safe: every JobAdderPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: JobAdderPluginOptions & T = {} as JobAdderPluginOptions & T,
): ExternalJobAdderPlugin<T> {
	const options = {
		...incomingOptions,
		authType:
			incomingOptions.authType ??
			(incomingOptions.key ? 'api_key' : defaultAuthType),
	};
	return {
		id: 'jobadder',
		schema: JobAdderSchema,
		options: options,
		hooks: options.hooks,
		endpoints: jobadderEndpointsNested,
		webhooks: jobadderWebhooks,
		webhookHooks: options.webhookHooks,
		webhookSchemas: jobadderWebhookSchemas,
		oauthConfig: {
			providerName: 'JobAdder',
			authUrl: 'https://id.jobadder.com/connect/authorize',
			tokenUrl,
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
			scopes: [
				'read',
				'write',
				'offline_access',
				'manage_job_custom',
				'manage_candidate_custom',
				'manage_jobapplication_custom',
				'manage_placement_custom',
				'manage_company_custom',
				'manage_contact_custom',
			],
		},
		authConfig: jobadderAuthConfig,
		endpointMeta: jobadderEndpointMeta,
		endpointSchemas: jobadderEndpointSchemas,
		pluginWebhookMatcher: matchJobAdderWebhook,
		pluginTenantWebhookMatcher: matchJobAdderTenant,
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error, and
			// DEFAULT matches everything, so DEFAULT always goes last; otherwise
			// it would shadow a handler a caller adds through options.
			const { DEFAULT: builtInDefault, ...specificDefaults } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers || {};
			return {
				...callerHandlers,
				...Object.fromEntries(
					Object.entries(specificDefaults).filter(
						([name]) => !Object.hasOwn(callerHandlers, name),
					),
				),
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: JobAdderKeyBuilderContext, source) => {
			if (source === 'webhook')
				return JSON.stringify(await webhookSettings({ ...ctx, options }));
			if (ctx.authType === 'oauth_2') {
				if (!ctx.keys) throw new AuthMissingError('jobadder', 'oauth_2');
				return getOAuthAccessToken(ctx, { plugin: 'jobadder', tokenUrl });
			}
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const key =
				storedKey || (ctx.tenantId === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('jobadder', 'api_key');
			return key;
		},
	} satisfies InternalJobAdderPlugin;
}

export {
	createJobAdderOperation,
	getJobAdderInputSchema,
	getJobAdderOutputSchema,
	JOBADDER_OPERATION_IDS,
} from './endpoints';
export type {
	JobAdderEndpointInputs,
	JobAdderEndpointOutputs,
	JobAdderJsonValue,
	JobAdderOperationId,
} from './endpoints/types';
export {
	JobAdderEndpointInputSchemas,
	JobAdderEndpointOutputSchemas,
} from './endpoints/types';

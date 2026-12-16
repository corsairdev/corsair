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
import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';
import {
	jobdivaEndpointMeta as generatedEndpointMeta,
	jobdivaEndpointSchemas,
	jobdivaEndpointsNested,
} from './endpoints/catalog';
import type {
	JobDivaEndpointInputs,
	JobDivaEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { JobDivaSchema } from './schema';

export type JobDivaPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Password for the dedicated JobDiva API user. */
	key?: string;
	/**
	 * API client ID issued by JobDiva.
	 */
	clientId?: number;
	/** Dedicated JobDiva API username. */
	userName?: string;
	hooks?: InternalJobDivaPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof jobdivaEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const jobdivaAuthConfig = {
	api_key: { account: ['client_id', 'user_name'] },
} as const satisfies PluginAuthConfig;

export type JobDivaContext = CorsairPluginContext<
	typeof JobDivaSchema,
	JobDivaPluginOptions,
	undefined,
	typeof jobdivaAuthConfig
>;

export type JobDivaKeyBuilderContext = KeyBuilderContext<
	JobDivaPluginOptions,
	typeof jobdivaAuthConfig
>;

export type JobDivaBoundEndpoints = BindEndpoints<
	typeof jobdivaEndpointsNested
>;

export type JobDivaEndpoints = {
	[Id in keyof JobDivaEndpointOutputs]: CorsairEndpoint<
		JobDivaContext,
		JobDivaEndpointInputs[Id],
		JobDivaEndpointOutputs[Id]
	>;
};

export { jobdivaEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const jobdivaEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof jobdivaEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseJobDivaPlugin<T extends JobDivaPluginOptions> = CorsairPlugin<
	'jobdiva',
	typeof JobDivaSchema,
	typeof jobdivaEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof jobdivaAuthConfig
>;

export type InternalJobDivaPlugin = BaseJobDivaPlugin<JobDivaPluginOptions>;

export type ExternalJobDivaPlugin<T extends JobDivaPluginOptions> =
	BaseJobDivaPlugin<T>;

export function jobdiva<const T extends JobDivaPluginOptions>(
	// Safe: every JobDivaPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: JobDivaPluginOptions & T = {} as JobDivaPluginOptions & T,
): ExternalJobDivaPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'jobdiva',
		schema: JobDivaSchema,
		options: options,
		hooks: options.hooks,
		endpoints: jobdivaEndpointsNested,
		webhooks: {},
		authConfig: jobdivaAuthConfig,
		endpointMeta: jobdivaEndpointMeta,
		endpointSchemas: jobdivaEndpointSchemas,
		pluginWebhookMatcher: () => false,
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
		keyBuilder: async (ctx: JobDivaKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const key =
				stored ?? (ctx.tenantId === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('jobdiva', 'api_key');
			return key;
		},
	} satisfies InternalJobDivaPlugin;
}

export {
	createJobDivaOperation,
	getJobDivaInputSchema,
	getJobDivaOutputSchema,
	JOBDIVA_OPERATION_IDS,
} from './endpoints';
export type {
	JobDivaEndpointInputs,
	JobDivaEndpointOutputs,
	JobDivaJsonValue,
	JobDivaOperationId,
} from './endpoints/types';
export {
	JobDivaEndpointInputSchemas,
	JobDivaEndpointOutputSchemas,
} from './endpoints/types';

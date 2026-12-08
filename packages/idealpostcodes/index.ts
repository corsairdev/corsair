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
	idealpostcodesEndpointMeta as generatedEndpointMeta,
	idealpostcodesEndpointSchemas,
	idealpostcodesEndpointsNested,
} from './endpoints/catalog';
import type {
	IdealPostcodesEndpointInputs,
	IdealPostcodesEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { IdealPostcodesSchema } from './schema';

export type IdealPostcodesPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Create an API key in your Ideal Postcodes account dashboard. */
	key?: string;
	/** Management key for key details, usage, logs, and configuration writes. */
	managementKey?: string;
	/**
	 * Override the Ideal Postcodes API base URL, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalIdealPostcodesPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof idealpostcodesEndpointsNested>;
};

/** One API key per connected account, sent in the `api_key` query parameter. */
export const idealpostcodesAuthConfig = {
	api_key: { account: ['management_key'] },
} as const satisfies PluginAuthConfig;

export type IdealPostcodesContext = CorsairPluginContext<
	typeof IdealPostcodesSchema,
	IdealPostcodesPluginOptions,
	undefined,
	typeof idealpostcodesAuthConfig
>;

export type IdealPostcodesKeyBuilderContext = KeyBuilderContext<
	IdealPostcodesPluginOptions,
	typeof idealpostcodesAuthConfig
>;

export type IdealPostcodesBoundEndpoints = BindEndpoints<
	typeof idealpostcodesEndpointsNested
>;

export type IdealPostcodesEndpoints = {
	[Id in keyof IdealPostcodesEndpointOutputs]: CorsairEndpoint<
		IdealPostcodesContext,
		IdealPostcodesEndpointInputs[Id],
		IdealPostcodesEndpointOutputs[Id]
	>;
};

export { idealpostcodesEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const idealpostcodesEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof idealpostcodesEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseIdealPostcodesPlugin<T extends IdealPostcodesPluginOptions> =
	CorsairPlugin<
		'idealpostcodes',
		typeof IdealPostcodesSchema,
		typeof idealpostcodesEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof idealpostcodesAuthConfig
	>;

export type InternalIdealPostcodesPlugin =
	BaseIdealPostcodesPlugin<IdealPostcodesPluginOptions>;

export type ExternalIdealPostcodesPlugin<
	T extends IdealPostcodesPluginOptions,
> = BaseIdealPostcodesPlugin<T>;

export function idealpostcodes<const T extends IdealPostcodesPluginOptions>(
	// Safe: every IdealPostcodesPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: IdealPostcodesPluginOptions &
		T = {} as IdealPostcodesPluginOptions & T,
): ExternalIdealPostcodesPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'idealpostcodes',
		schema: IdealPostcodesSchema,
		options: options,
		hooks: options.hooks,
		endpoints: idealpostcodesEndpointsNested,
		webhooks: {},
		authConfig: idealpostcodesAuthConfig,
		endpointMeta: idealpostcodesEndpointMeta,
		endpointSchemas: idealpostcodesEndpointSchemas,
		pluginWebhookMatcher: () => false,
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
		keyBuilder: async (ctx: IdealPostcodesKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const apiKey =
				(ctx.tenantId === 'default' ? options.key : undefined) ??
				(await tryGetStoredKey(() => ctx.keys?.get_api_key()));
			if (!apiKey) throw new AuthMissingError('idealpostcodes', 'api_key');
			if (
				ctx.tenantId === 'default' &&
				(options.key || options.managementKey)
			) {
				return JSON.stringify({ apiKey, managementKey: options.managementKey });
			}
			const managementKey = await tryGetStoredKey(() =>
				ctx.keys?.get_management_key?.(),
			);
			return JSON.stringify({ apiKey, managementKey });
		},
	} satisfies InternalIdealPostcodesPlugin;
}

export {
	createIdealPostcodesOperation,
	getIdealPostcodesInputSchema,
	getIdealPostcodesOutputSchema,
	IDEALPOSTCODES_OPERATION_IDS,
} from './endpoints';
export type {
	IdealPostcodesEndpointInputs,
	IdealPostcodesEndpointOutputs,
	IdealPostcodesJsonValue,
	IdealPostcodesOperationId,
} from './endpoints/types';
export {
	IdealPostcodesEndpointInputSchemas,
	IdealPostcodesEndpointOutputSchemas,
} from './endpoints/types';

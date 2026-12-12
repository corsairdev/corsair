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
	trestleiqEndpointMeta as generatedEndpointMeta,
	trestleiqEndpointSchemas,
	trestleiqEndpointsNested,
} from './endpoints/catalog';
import type {
	TrestleiqEndpointInputs,
	TrestleiqEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { TrestleiqSchema } from './schema';

export type TrestleiqPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Create a key in the Trestle Developer Portal with access to the products you need. */
	key?: string;
	hooks?: InternalTrestleiqPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof trestleiqEndpointsNested>;
};

/** One API key per connected account, sent in the `x-api-key` header. */
export const trestleiqAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type TrestleiqContext = CorsairPluginContext<
	typeof TrestleiqSchema,
	TrestleiqPluginOptions,
	undefined,
	typeof trestleiqAuthConfig
>;

export type TrestleiqKeyBuilderContext = KeyBuilderContext<
	TrestleiqPluginOptions,
	typeof trestleiqAuthConfig
>;

export type TrestleiqBoundEndpoints = BindEndpoints<
	typeof trestleiqEndpointsNested
>;

export type TrestleiqEndpoints = {
	[Id in keyof TrestleiqEndpointOutputs]: CorsairEndpoint<
		TrestleiqContext,
		TrestleiqEndpointInputs[Id],
		TrestleiqEndpointOutputs[Id]
	>;
};

export { trestleiqEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const trestleiqEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof trestleiqEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseTrestleiqPlugin<T extends TrestleiqPluginOptions> =
	CorsairPlugin<
		'trestleiq',
		typeof TrestleiqSchema,
		typeof trestleiqEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof trestleiqAuthConfig
	>;

export type InternalTrestleiqPlugin =
	BaseTrestleiqPlugin<TrestleiqPluginOptions>;

export type ExternalTrestleiqPlugin<T extends TrestleiqPluginOptions> =
	BaseTrestleiqPlugin<T>;

export function trestleiq<const T extends TrestleiqPluginOptions>(
	// Safe: every TrestleiqPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: TrestleiqPluginOptions & T = {} as TrestleiqPluginOptions &
		T,
): ExternalTrestleiqPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'trestleiq',
		schema: TrestleiqSchema,
		options: options,
		hooks: options.hooks,
		endpoints: trestleiqEndpointsNested,
		webhooks: {},
		authConfig: trestleiqAuthConfig,
		endpointMeta: trestleiqEndpointMeta,
		endpointSchemas: trestleiqEndpointSchemas,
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
		keyBuilder: async (ctx: TrestleiqKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// Older SDKs cannot distinguish an unscoped client from a selected account.
			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined;
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const key = stored || fallback;
			if (!key?.trim()) throw new AuthMissingError('trestleiq', 'api_key');
			return key;
		},
	} satisfies InternalTrestleiqPlugin;
}

export {
	createTrestleiqOperation,
	getTrestleiqInputSchema,
	getTrestleiqOutputSchema,
	TRESTLEIQ_OPERATION_IDS,
} from './endpoints';
export type {
	TrestleiqEndpointInputs,
	TrestleiqEndpointOutputs,
	TrestleiqJsonValue,
	TrestleiqOperationId,
} from './endpoints/types';
export {
	TrestleiqEndpointInputSchemas,
	TrestleiqEndpointOutputSchemas,
} from './endpoints/types';

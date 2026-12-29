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
	millionphonesEndpointMeta as generatedEndpointMeta,
	millionphonesEndpointSchemas,
	millionphonesEndpointsNested,
} from './endpoints/catalog';
import type {
	MillionphonesEndpointInputs,
	MillionphonesEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MillionphonesSchema } from './schema';

export type MillionphonesPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Create an API key at https://millionphones.com/api-keys. */
	key?: string;
	hooks?: InternalMillionphonesPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof millionphonesEndpointsNested>;
};

/** One API key per connected account, sent in the `x-api-key` header. */
export const millionphonesAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type MillionphonesContext = CorsairPluginContext<
	typeof MillionphonesSchema,
	MillionphonesPluginOptions,
	undefined,
	typeof millionphonesAuthConfig
>;

export type MillionphonesKeyBuilderContext = KeyBuilderContext<
	MillionphonesPluginOptions,
	typeof millionphonesAuthConfig
>;

export type MillionphonesBoundEndpoints = BindEndpoints<
	typeof millionphonesEndpointsNested
>;

export type MillionphonesEndpoints = {
	[Id in keyof MillionphonesEndpointOutputs]: CorsairEndpoint<
		MillionphonesContext,
		MillionphonesEndpointInputs[Id],
		MillionphonesEndpointOutputs[Id]
	>;
};

export { millionphonesEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const millionphonesEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof millionphonesEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseMillionphonesPlugin<T extends MillionphonesPluginOptions> =
	CorsairPlugin<
		'millionphones',
		typeof MillionphonesSchema,
		typeof millionphonesEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof millionphonesAuthConfig
	>;

export type InternalMillionphonesPlugin =
	BaseMillionphonesPlugin<MillionphonesPluginOptions>;

export type ExternalMillionphonesPlugin<T extends MillionphonesPluginOptions> =
	BaseMillionphonesPlugin<T>;

export function millionphones<const T extends MillionphonesPluginOptions>(
	// Safe: every MillionphonesPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: MillionphonesPluginOptions &
		T = {} as MillionphonesPluginOptions & T,
): ExternalMillionphonesPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'millionphones',
		schema: MillionphonesSchema,
		options: options,
		hooks: options.hooks,
		endpoints: millionphonesEndpointsNested,
		webhooks: {},
		authConfig: millionphonesAuthConfig,
		endpointMeta: millionphonesEndpointMeta,
		endpointSchemas: millionphonesEndpointSchemas,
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
		keyBuilder: async (ctx: MillionphonesKeyBuilderContext, source) => {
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
			if (!key?.trim()) throw new AuthMissingError('millionphones', 'api_key');
			return key;
		},
	} satisfies InternalMillionphonesPlugin;
}

export {
	createMillionphonesOperation,
	getMillionphonesInputSchema,
	getMillionphonesOutputSchema,
	MILLIONPHONES_OPERATION_IDS,
} from './endpoints';
export type {
	MillionphonesEndpointInputs,
	MillionphonesEndpointOutputs,
	MillionphonesJsonValue,
	MillionphonesOperationId,
} from './endpoints/types';
export {
	MillionphonesEndpointInputSchemas,
	MillionphonesEndpointOutputSchemas,
} from './endpoints/types';

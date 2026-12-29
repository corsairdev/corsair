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
import { tryGetStoredKey } from './client';
import {
	surecontactEndpointMeta as generatedEndpointMeta,
	surecontactEndpointSchemas,
	surecontactEndpointsNested,
} from './endpoints/catalog';
import type {
	SurecontactEndpointInputs,
	SurecontactEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SurecontactSchema } from './schema';

export type SurecontactPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Create a workspace API key under Profile, API Keys. */
	key?: string;
	hooks?: InternalSurecontactPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof surecontactEndpointsNested>;
};

/** One API key per connected account, sent in the `X-API-Key` header. */
export const surecontactAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type SurecontactContext = CorsairPluginContext<
	typeof SurecontactSchema,
	SurecontactPluginOptions,
	undefined,
	typeof surecontactAuthConfig
>;

export type SurecontactKeyBuilderContext = KeyBuilderContext<
	SurecontactPluginOptions,
	typeof surecontactAuthConfig
>;

export type SurecontactBoundEndpoints = BindEndpoints<
	typeof surecontactEndpointsNested
>;

export type SurecontactEndpoints = {
	[Id in keyof SurecontactEndpointOutputs]: CorsairEndpoint<
		SurecontactContext,
		SurecontactEndpointInputs[Id],
		SurecontactEndpointOutputs[Id]
	>;
};

export { surecontactEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const surecontactEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof surecontactEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseSurecontactPlugin<T extends SurecontactPluginOptions> =
	CorsairPlugin<
		'surecontact',
		typeof SurecontactSchema,
		typeof surecontactEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof surecontactAuthConfig
	>;

export type InternalSurecontactPlugin =
	BaseSurecontactPlugin<SurecontactPluginOptions>;

export type ExternalSurecontactPlugin<T extends SurecontactPluginOptions> =
	BaseSurecontactPlugin<T>;

export function surecontact<const T extends SurecontactPluginOptions>(
	// Safe: every SurecontactPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: SurecontactPluginOptions &
		T = {} as SurecontactPluginOptions & T,
): ExternalSurecontactPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'surecontact',
		schema: SurecontactSchema,
		options: options,
		hooks: options.hooks,
		endpoints: surecontactEndpointsNested,
		webhooks: {},
		authConfig: surecontactAuthConfig,
		endpointMeta: surecontactEndpointMeta,
		endpointSchemas: surecontactEndpointSchemas,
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
		keyBuilder: async (ctx: SurecontactKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			return (
				storedKey ??
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined) ??
				''
			);
		},
	} satisfies InternalSurecontactPlugin;
}

export {
	createSurecontactOperation,
	getSurecontactInputSchema,
	getSurecontactOutputSchema,
	SURECONTACT_OPERATION_IDS,
} from './endpoints';
export type {
	SurecontactEndpointInputs,
	SurecontactEndpointOutputs,
	SurecontactJsonValue,
	SurecontactOperationId,
} from './endpoints/types';
export {
	SurecontactEndpointInputSchemas,
	SurecontactEndpointOutputSchemas,
} from './endpoints/types';

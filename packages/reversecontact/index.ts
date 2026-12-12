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
	reversecontactEndpointMeta as generatedEndpointMeta,
	reversecontactEndpointSchemas,
	reversecontactEndpointsNested,
} from './endpoints/catalog';
import type {
	ReversecontactEndpointInputs,
	ReversecontactEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ReversecontactSchema } from './schema';

export type ReversecontactPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Create an API key in Workspace > API Keys. */
	key?: string;
	hooks?: InternalReversecontactPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof reversecontactEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const reversecontactAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type ReversecontactContext = CorsairPluginContext<
	typeof ReversecontactSchema,
	ReversecontactPluginOptions,
	undefined,
	typeof reversecontactAuthConfig
>;

export type ReversecontactKeyBuilderContext = KeyBuilderContext<
	ReversecontactPluginOptions,
	typeof reversecontactAuthConfig
>;

export type ReversecontactBoundEndpoints = BindEndpoints<
	typeof reversecontactEndpointsNested
>;

export type ReversecontactEndpoints = {
	[Id in keyof ReversecontactEndpointOutputs]: CorsairEndpoint<
		ReversecontactContext,
		ReversecontactEndpointInputs[Id],
		ReversecontactEndpointOutputs[Id]
	>;
};

export { reversecontactEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const reversecontactEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof reversecontactEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseReversecontactPlugin<T extends ReversecontactPluginOptions> =
	CorsairPlugin<
		'reversecontact',
		typeof ReversecontactSchema,
		typeof reversecontactEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof reversecontactAuthConfig
	>;

export type InternalReversecontactPlugin =
	BaseReversecontactPlugin<ReversecontactPluginOptions>;

export type ExternalReversecontactPlugin<
	T extends ReversecontactPluginOptions,
> = BaseReversecontactPlugin<T>;

export function reversecontact<const T extends ReversecontactPluginOptions>(
	// Safe: every ReversecontactPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ReversecontactPluginOptions &
		T = {} as ReversecontactPluginOptions & T,
): ExternalReversecontactPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'reversecontact',
		schema: ReversecontactSchema,
		options: options,
		hooks: options.hooks,
		endpoints: reversecontactEndpointsNested,
		webhooks: {},
		authConfig: reversecontactAuthConfig,
		endpointMeta: reversecontactEndpointMeta,
		endpointSchemas: reversecontactEndpointSchemas,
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
		keyBuilder: async (ctx: ReversecontactKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			// Older SDKs cannot identify an explicit account selection. Only
			// standalone clients can safely use the configured key in that case.
			const unscoped =
				'hasExplicitAccount' in ctx
					? ctx.hasExplicitAccount === false
					: !ctx.keys && !('database' in ctx && ctx.database);
			const fallback =
				unscoped && (ctx.tenantId ?? 'default') === 'default'
					? options.key
					: undefined;
			const key = stored || fallback;
			if (!key?.trim()) throw new AuthMissingError('reversecontact', 'api_key');
			return key;
		},
	} satisfies InternalReversecontactPlugin;
}

export {
	createReversecontactOperation,
	getReversecontactInputSchema,
	getReversecontactOutputSchema,
	REVERSECONTACT_OPERATION_IDS,
} from './endpoints';
export type {
	ReversecontactEndpointInputs,
	ReversecontactEndpointOutputs,
	ReversecontactJsonValue,
	ReversecontactOperationId,
} from './endpoints/types';
export {
	ReversecontactEndpointInputSchemas,
	ReversecontactEndpointOutputSchemas,
} from './endpoints/types';

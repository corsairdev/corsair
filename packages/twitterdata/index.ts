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
import { storedKey } from './client';
import {
	twitterdataEndpointMeta as generatedEndpointMeta,
	twitterdataEndpointSchemas,
	twitterdataEndpointsNested,
} from './endpoints/catalog';
import type {
	TwitterdataEndpointInputs,
	TwitterdataEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { TwitterdataSchema } from './schema';
export type TwitterdataPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** TwitterData API credential for the default tenant. */
	key?: string;

	hooks?: InternalTwitterdataPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof twitterdataEndpointsNested>;
};

export const twitterdataAuthConfig = {
	api_key: {
		account: [] as const,
	},
} as const satisfies PluginAuthConfig;

export type TwitterdataContext = CorsairPluginContext<
	typeof TwitterdataSchema,
	TwitterdataPluginOptions,
	undefined,
	typeof twitterdataAuthConfig
>;

export type TwitterdataKeyBuilderContext = KeyBuilderContext<
	TwitterdataPluginOptions,
	typeof twitterdataAuthConfig
>;

export type TwitterdataBoundEndpoints = BindEndpoints<
	typeof twitterdataEndpointsNested
>;

export type TwitterdataEndpoints = {
	[Id in keyof TwitterdataEndpointOutputs]: CorsairEndpoint<
		TwitterdataContext,
		TwitterdataEndpointInputs[Id],
		TwitterdataEndpointOutputs[Id]
	>;
};

export { twitterdataEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const twitterdataEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof twitterdataEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseTwitterdataPlugin<T extends TwitterdataPluginOptions> =
	CorsairPlugin<
		'twitterdata',
		typeof TwitterdataSchema,
		typeof twitterdataEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof twitterdataAuthConfig
	>;

export type InternalTwitterdataPlugin =
	BaseTwitterdataPlugin<TwitterdataPluginOptions>;

export type ExternalTwitterdataPlugin<T extends TwitterdataPluginOptions> =
	BaseTwitterdataPlugin<T>;

export function twitterdata<const T extends TwitterdataPluginOptions>(
	// Safe: every TwitterdataPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: TwitterdataPluginOptions &
		T = {} as TwitterdataPluginOptions & T,
): ExternalTwitterdataPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
		permissions: incomingOptions.permissions ?? { mode: 'cautious' as const },
	};
	return {
		id: 'twitterdata',
		schema: TwitterdataSchema,
		options: options,
		hooks: options.hooks,
		endpoints: twitterdataEndpointsNested,
		webhooks: {},
		authConfig: twitterdataAuthConfig,
		endpointMeta: twitterdataEndpointMeta,
		endpointSchemas: twitterdataEndpointSchemas,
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
		keyBuilder: async (ctx: TwitterdataKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			const token =
				(await storedKey(() => ctx.keys?.get_api_key())) ?? local?.key;
			if (!token?.trim()) throw new AuthMissingError('twitterdata', 'api_key');
			return token.trim();
		},
	} satisfies InternalTwitterdataPlugin;
}

export {
	createTwitterdataOperation,
	getTwitterdataInputSchema,
	getTwitterdataOutputSchema,
	TWITTERDATA_OPERATION_IDS,
} from './endpoints';
export type {
	TwitterdataEndpointInputs,
	TwitterdataEndpointOutputs,
	TwitterdataJsonValue,
	TwitterdataOperationId,
} from './endpoints/types';
export {
	TwitterdataEndpointInputSchemas,
	TwitterdataEndpointOutputSchemas,
} from './endpoints/types';

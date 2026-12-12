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
import type { PushpayChmsEnvironment } from './auth';
import { buildPushpayChmsKey } from './auth';
import {
	pushpaychmsEndpointMeta as generatedEndpointMeta,
	pushpaychmsEndpointSchemas,
	pushpaychmsEndpointsNested,
} from './endpoints/catalog';
import type {
	PushpayChmsEndpointInputs,
	PushpayChmsEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PushpayChmsSchema } from './schema';
export type PushpayChmsPluginOptions = {
	authType?: PickAuth<'oauth_2'>;
	/** Previously issued OAuth access token for the default tenant. */
	key?: string;
	/** Sandbox or production for the default tenant. */
	environment?: PushpayChmsEnvironment;
	clientId?: string;
	clientSecret?: string;
	hooks?: InternalPushpayChmsPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof pushpaychmsEndpointsNested>;
};

export const pushpaychmsAuthConfig = {
	oauth_2: {
		account: ['environment'] as const,
	},
} as const satisfies PluginAuthConfig;

export type PushpayChmsContext = CorsairPluginContext<
	typeof PushpayChmsSchema,
	PushpayChmsPluginOptions,
	undefined,
	typeof pushpaychmsAuthConfig
>;

export type PushpayChmsKeyBuilderContext = KeyBuilderContext<
	PushpayChmsPluginOptions,
	typeof pushpaychmsAuthConfig
>;

export type PushpayChmsBoundEndpoints = BindEndpoints<
	typeof pushpaychmsEndpointsNested
>;

export type PushpayChmsEndpoints = {
	[Id in keyof PushpayChmsEndpointOutputs]: CorsairEndpoint<
		PushpayChmsContext,
		PushpayChmsEndpointInputs[Id],
		PushpayChmsEndpointOutputs[Id]
	>;
};

export { pushpaychmsEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const pushpaychmsEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof pushpaychmsEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BasePushpayChmsPlugin<T extends PushpayChmsPluginOptions> =
	CorsairPlugin<
		'pushpaychms',
		typeof PushpayChmsSchema,
		typeof pushpaychmsEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof pushpaychmsAuthConfig
	>;

export type InternalPushpayChmsPlugin =
	BasePushpayChmsPlugin<PushpayChmsPluginOptions>;

export type ExternalPushpayChmsPlugin<T extends PushpayChmsPluginOptions> =
	BasePushpayChmsPlugin<T>;

export function pushpaychms<const T extends PushpayChmsPluginOptions>(
	// Safe: every PushpayChmsPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: PushpayChmsPluginOptions &
		T = {} as PushpayChmsPluginOptions & T,
): ExternalPushpayChmsPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'pushpaychms',
		schema: PushpayChmsSchema,
		options: options,
		hooks: options.hooks,
		endpoints: pushpaychmsEndpointsNested,
		webhooks: {},
		authConfig: pushpaychmsAuthConfig,
		endpointMeta: pushpaychmsEndpointMeta,
		endpointSchemas: pushpaychmsEndpointSchemas,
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
		keyBuilder: (ctx: PushpayChmsKeyBuilderContext) =>
			buildPushpayChmsKey(ctx, options),
	} satisfies InternalPushpayChmsPlugin;
}

export type { PushpayChmsEnvironment } from './auth';
export { exchangePushpayChmsCode, pushpayChmsAuthorizeUrl } from './auth';
export {
	createPushpayChmsOperation,
	getPushpayChmsInputSchema,
	getPushpayChmsOutputSchema,
	PUSHPAYCHMS_OPERATION_IDS,
} from './endpoints';
export type {
	PushpayChmsEndpointInputs,
	PushpayChmsEndpointOutputs,
	PushpayChmsJsonValue,
	PushpayChmsOperationId,
} from './endpoints/types';
export {
	PushpayChmsEndpointInputSchemas,
	PushpayChmsEndpointOutputSchemas,
} from './endpoints/types';

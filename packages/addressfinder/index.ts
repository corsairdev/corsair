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
import { createTokenResolver } from './auth';
import { tryGetStoredKey } from './client';
import {
	addressfinderEndpointSchemas,
	addressfinderEndpointsNested,
	addressfinderEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	AddressfinderEndpointInputs,
	AddressfinderEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AddressfinderSchema } from './schema';

export type AddressfinderPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Copy the project API key and secret from the Addressfinder portal. */
	key?: string;
	apiSecret?: string;
	clientId?: string;
	clientSecret?: string;
	/**
	 * Override the Addressfinder API base URL, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalAddressfinderPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof addressfinderEndpointsNested>;
};

/** Each project uses its key and secret or its OAuth client credentials. */
export const addressfinderAuthConfig = {
	api_key: { account: ['api_secret', 'client_id', 'client_secret'] },
} as const satisfies PluginAuthConfig;

export type AddressfinderContext = CorsairPluginContext<
	typeof AddressfinderSchema,
	AddressfinderPluginOptions,
	undefined,
	typeof addressfinderAuthConfig
>;

export type AddressfinderKeyBuilderContext = KeyBuilderContext<
	AddressfinderPluginOptions,
	typeof addressfinderAuthConfig
>;

export type AddressfinderBoundEndpoints = BindEndpoints<
	typeof addressfinderEndpointsNested
>;

export type AddressfinderEndpoints = {
	[Id in keyof AddressfinderEndpointOutputs]: CorsairEndpoint<
		AddressfinderContext,
		AddressfinderEndpointInputs[Id],
		AddressfinderEndpointOutputs[Id]
	>;
};

export { addressfinderEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const addressfinderEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof addressfinderEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAddressfinderPlugin<T extends AddressfinderPluginOptions> =
	CorsairPlugin<
		'addressfinder',
		typeof AddressfinderSchema,
		typeof addressfinderEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof addressfinderAuthConfig
	>;

export type InternalAddressfinderPlugin =
	BaseAddressfinderPlugin<AddressfinderPluginOptions>;

export type ExternalAddressfinderPlugin<T extends AddressfinderPluginOptions> =
	BaseAddressfinderPlugin<T>;

export function addressfinder<const T extends AddressfinderPluginOptions>(
	// Safe: every AddressfinderPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AddressfinderPluginOptions &
		T = {} as AddressfinderPluginOptions & T,
): ExternalAddressfinderPlugin<T> {
	const resolveToken = createTokenResolver();
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'addressfinder',
		schema: AddressfinderSchema,
		options: options,
		hooks: options.hooks,
		endpoints: addressfinderEndpointsNested,
		webhooks: {},
		authConfig: addressfinderAuthConfig,
		endpointMeta: addressfinderEndpointMeta,
		endpointSchemas: addressfinderEndpointSchemas,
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
		keyBuilder: async (ctx: AddressfinderKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.tenantId === 'default' && (options.key || options.apiSecret)) {
				if (!options.key || !options.apiSecret)
					throw new AuthMissingError('addressfinder', 'api_key');
				return JSON.stringify({
					key: options.key,
					authorization: options.apiSecret,
				});
			}
			let clientId = ctx.tenantId === 'default' ? options.clientId : undefined;
			let clientSecret =
				ctx.tenantId === 'default' ? options.clientSecret : undefined;
			if (!clientId && !clientSecret) {
				const [key, secret] = await Promise.all([
					tryGetStoredKey(() => ctx.keys?.get_api_key()),
					tryGetStoredKey(() => ctx.keys?.get_api_secret?.()),
				]);
				if (key && secret)
					return JSON.stringify({ key, authorization: secret });
				[clientId, clientSecret] = await Promise.all([
					tryGetStoredKey(() => ctx.keys?.get_client_id?.()),
					tryGetStoredKey(() => ctx.keys?.get_client_secret?.()),
				]);
			}
			if (!clientId || !clientSecret)
				throw new AuthMissingError('addressfinder', 'api_key');
			const refreshContext = ctx as AddressfinderKeyBuilderContext & {
				_refreshAuth?: () => Promise<string>;
			};
			refreshContext._refreshAuth = () =>
				resolveToken(clientId, clientSecret, true);
			return resolveToken(clientId, clientSecret);
		},
	} satisfies InternalAddressfinderPlugin;
}

export {
	ADDRESSFINDER_OPERATION_IDS,
	createAddressfinderOperation,
	getAddressfinderInputSchema,
	getAddressfinderOutputSchema,
} from './endpoints';
export type {
	AddressfinderEndpointInputs,
	AddressfinderEndpointOutputs,
	AddressfinderJsonValue,
	AddressfinderOperationId,
} from './endpoints/types';
export {
	AddressfinderEndpointInputSchemas,
	AddressfinderEndpointOutputSchemas,
} from './endpoints/types';

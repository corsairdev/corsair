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
	sendsparkEndpointMeta as generatedEndpointMeta,
	sendsparkEndpointSchemas,
	sendsparkEndpointsNested,
} from './endpoints/catalog';
import type {
	SendsparkEndpointInputs,
	SendsparkEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SendsparkSchema } from './schema';

export type SendsparkPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Generate the workspace key and your user secret in Settings, API Credentials. */
	key?: string;
	/** User API Secret paired with the workspace key. */
	apiSecret?: string;
	hooks?: InternalSendsparkPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof sendsparkEndpointsNested>;
};

/** One API key per connected account, sent in the `x-api-key` header. */
export const sendsparkAuthConfig = {
	api_key: { account: ['api_secret'] as const },
} as const satisfies PluginAuthConfig;

export type SendsparkContext = CorsairPluginContext<
	typeof SendsparkSchema,
	SendsparkPluginOptions,
	undefined,
	typeof sendsparkAuthConfig
>;

export type SendsparkKeyBuilderContext = KeyBuilderContext<
	SendsparkPluginOptions,
	typeof sendsparkAuthConfig
>;

export type SendsparkBoundEndpoints = BindEndpoints<
	typeof sendsparkEndpointsNested
>;

export type SendsparkEndpoints = {
	[Id in keyof SendsparkEndpointOutputs]: CorsairEndpoint<
		SendsparkContext,
		SendsparkEndpointInputs[Id],
		SendsparkEndpointOutputs[Id]
	>;
};

export { sendsparkEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const sendsparkEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof sendsparkEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseSendsparkPlugin<T extends SendsparkPluginOptions> =
	CorsairPlugin<
		'sendspark',
		typeof SendsparkSchema,
		typeof sendsparkEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof sendsparkAuthConfig
	>;

export type InternalSendsparkPlugin =
	BaseSendsparkPlugin<SendsparkPluginOptions>;

export type ExternalSendsparkPlugin<T extends SendsparkPluginOptions> =
	BaseSendsparkPlugin<T>;

export function sendspark<const T extends SendsparkPluginOptions>(
	// Safe: every SendsparkPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: SendsparkPluginOptions & T = {} as SendsparkPluginOptions &
		T,
): ExternalSendsparkPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'sendspark',
		schema: SendsparkSchema,
		options: options,
		hooks: options.hooks,
		endpoints: sendsparkEndpointsNested,
		webhooks: {},
		authConfig: sendsparkAuthConfig,
		endpointMeta: sendsparkEndpointMeta,
		endpointSchemas: sendsparkEndpointSchemas,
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
		keyBuilder: async (ctx: SendsparkKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const fallback =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			const [storedKey, storedSecret] = await Promise.all([
				tryGetStoredKey(() => ctx.keys?.get_api_key?.()),
				tryGetStoredKey(() => ctx.keys?.get_api_secret?.()),
			]);
			const key = storedKey || fallback?.key;
			const secret = storedSecret || fallback?.apiSecret;
			if (!key || !secret) throw new AuthMissingError('sendspark', 'api_key');
			return JSON.stringify({ key, secret });
		},
	} satisfies InternalSendsparkPlugin;
}

export {
	createSendsparkOperation,
	getSendsparkInputSchema,
	getSendsparkOutputSchema,
	SENDSPARK_OPERATION_IDS,
} from './endpoints';
export type {
	SendsparkEndpointInputs,
	SendsparkEndpointOutputs,
	SendsparkJsonValue,
	SendsparkOperationId,
} from './endpoints/types';
export {
	SendsparkEndpointInputSchemas,
	SendsparkEndpointOutputSchemas,
} from './endpoints/types';

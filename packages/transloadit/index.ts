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
import type { TransloaditAuthOptions } from './auth';
import { transloaditAccountFields } from './auth';
import { tryGetStoredKey } from './client';
import {
	transloaditEndpointMeta as generatedEndpointMeta,
	transloaditEndpointSchemas,
	transloaditEndpointsNested,
} from './endpoints/catalog';
import type {
	TransloaditEndpointInputs,
	TransloaditEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { TransloaditSchema } from './schema';
import {
	matchTransloaditWebhook,
	transloaditWebhookSchemas,
	transloaditWebhooksNested,
} from './webhooks';

export type TransloaditPluginOptions = TransloaditAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** The Transloadit Workspace Auth Key. */
	key?: string;
	hooks?: InternalTransloaditPlugin['hooks'];
	webhookHooks?: InternalTransloaditPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof transloaditEndpointsNested>;
};

export const transloaditAuthConfig = {
	api_key: {
		account: transloaditAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type TransloaditContext = CorsairPluginContext<
	typeof TransloaditSchema,
	TransloaditPluginOptions,
	undefined,
	typeof transloaditAuthConfig
>;

export type TransloaditKeyBuilderContext = KeyBuilderContext<
	TransloaditPluginOptions,
	typeof transloaditAuthConfig
>;

export type TransloaditBoundEndpoints = BindEndpoints<
	typeof transloaditEndpointsNested
>;

export type TransloaditEndpoints = {
	[Id in keyof TransloaditEndpointOutputs]: CorsairEndpoint<
		TransloaditContext,
		TransloaditEndpointInputs[Id],
		TransloaditEndpointOutputs[Id]
	>;
};

export { transloaditEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const transloaditEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof transloaditEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseTransloaditPlugin<T extends TransloaditPluginOptions> =
	CorsairPlugin<
		'transloadit',
		typeof TransloaditSchema,
		typeof transloaditEndpointsNested,
		typeof transloaditWebhooksNested,
		T,
		typeof defaultAuthType,
		typeof transloaditAuthConfig
	>;

export type InternalTransloaditPlugin =
	BaseTransloaditPlugin<TransloaditPluginOptions>;

export type ExternalTransloaditPlugin<T extends TransloaditPluginOptions> =
	BaseTransloaditPlugin<T>;

export function transloadit<const T extends TransloaditPluginOptions>(
	// Safe: every TransloaditPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: TransloaditPluginOptions &
		T = {} as TransloaditPluginOptions & T,
): ExternalTransloaditPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'transloadit',
		schema: TransloaditSchema,
		options: options,
		hooks: options.hooks,
		endpoints: transloaditEndpointsNested,
		webhooks: transloaditWebhooksNested,
		webhookSchemas: transloaditWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: transloaditAuthConfig,
		endpointMeta: transloaditEndpointMeta,
		endpointSchemas: transloaditEndpointSchemas,
		pluginWebhookMatcher: matchTransloaditWebhook,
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
		keyBuilder: async (ctx: TransloaditKeyBuilderContext, source) => {
			const authSecret =
				options.authSecret ??
				(await tryGetStoredKey(() => ctx.keys.get_auth_secret()));
			if (source === 'webhook') {
				const configured =
					options.webhookSecret ??
					(await tryGetStoredKey(() => ctx.keys.get_webhook_signature())) ??
					authSecret;
				return JSON.stringify(
					options.webhookSecrets ?? (configured ? [configured] : []),
				);
			}
			const authKey =
				options.key ?? (await tryGetStoredKey(() => ctx.keys.get_api_key()));
			if (!authKey || !authSecret)
				throw new AuthMissingError('transloadit', 'api_key');
			return JSON.stringify({ authKey, authSecret });
		},
	} satisfies InternalTransloaditPlugin;
}

export {
	createTransloaditOperation,
	getTransloaditInputSchema,
	getTransloaditOutputSchema,
	TRANSLOADIT_OPERATION_IDS,
} from './endpoints';
export type {
	TransloaditEndpointInputs,
	TransloaditEndpointOutputs,
	TransloaditJsonValue,
	TransloaditOperationId,
} from './endpoints/types';
export {
	TransloaditEndpointInputSchemas,
	TransloaditEndpointOutputSchemas,
} from './endpoints/types';

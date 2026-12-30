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
	straleEndpointMeta as generatedEndpointMeta,
	straleEndpointSchemas,
	straleEndpointsNested,
} from './endpoints/catalog';
import type {
	StraleEndpointInputs,
	StraleEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { StraleSchema } from './schema';
import {
	straleWebhookMatcher,
	straleWebhookSchemas,
	straleWebhooks,
} from './webhooks';
import { guardStraleHooks } from './webhooks/guard-hooks';

export type StralePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Strale account API key. */
	key?: string;
	/** Signing secret for the default tenant's completion callbacks. */
	webhookSecret?: string;
	webhookHooks?: InternalStralePlugin['webhookHooks'];
	hooks?: InternalStralePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof straleEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const straleAuthConfig = {
	api_key: { account: ['webhook_secret'] },
} as const satisfies PluginAuthConfig;

export type StraleContext = CorsairPluginContext<
	typeof StraleSchema,
	StralePluginOptions,
	undefined,
	typeof straleAuthConfig
>;

export type StraleKeyBuilderContext = KeyBuilderContext<
	StralePluginOptions,
	typeof straleAuthConfig
>;

export type StraleBoundEndpoints = BindEndpoints<typeof straleEndpointsNested>;

export type StraleEndpoints = {
	[Id in keyof StraleEndpointOutputs]: CorsairEndpoint<
		StraleContext,
		StraleEndpointInputs[Id],
		StraleEndpointOutputs[Id]
	>;
};

export { straleEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const straleEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof straleEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseStralePlugin<T extends StralePluginOptions> = CorsairPlugin<
	'strale',
	typeof StraleSchema,
	typeof straleEndpointsNested,
	typeof straleWebhooks,
	T,
	typeof defaultAuthType,
	typeof straleAuthConfig
>;

export type InternalStralePlugin = BaseStralePlugin<StralePluginOptions>;

export type ExternalStralePlugin<T extends StralePluginOptions> =
	BaseStralePlugin<T>;

export function strale<const T extends StralePluginOptions>(
	// Safe: every StralePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: StralePluginOptions & T = {} as StralePluginOptions & T,
): ExternalStralePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'strale',
		schema: StraleSchema,
		options: options,
		hooks: options.hooks,
		endpoints: straleEndpointsNested,
		webhooks: straleWebhooks,
		webhookSchemas: straleWebhookSchemas,
		webhookHooks: guardStraleHooks(options.webhookHooks),
		authConfig: straleAuthConfig,
		endpointMeta: straleEndpointMeta,
		endpointSchemas: straleEndpointSchemas,
		pluginWebhookMatcher: straleWebhookMatcher,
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
		keyBuilder: async (ctx: StraleKeyBuilderContext, source) => {
			const isDefault = ctx.tenantId === 'default';
			if (source === 'webhook') {
				return (
					(await tryGetStoredKey(() => ctx.keys?.get_webhook_secret?.())) ??
					(isDefault ? options.webhookSecret : undefined) ??
					''
				);
			}
			const key =
				(await tryGetStoredKey(() => ctx.keys?.get_api_key?.())) ??
				(isDefault ? options.key : undefined);
			if (!key) throw new AuthMissingError('strale', 'api_key');
			return key;
		},
	} satisfies InternalStralePlugin;
}

export {
	createStraleOperation,
	getStraleInputSchema,
	getStraleOutputSchema,
	STRALE_OPERATION_IDS,
} from './endpoints';
export type {
	StraleEndpointInputs,
	StraleEndpointOutputs,
	StraleJsonValue,
	StraleOperationId,
} from './endpoints/types';
export {
	StraleEndpointInputSchemas,
	StraleEndpointOutputSchemas,
} from './endpoints/types';

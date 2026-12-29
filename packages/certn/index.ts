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
import type { CertnRegion } from './client';
import { regionSchema, storedKey } from './client';
import {
	certnEndpointSchemas,
	certnEndpointsNested,
	certnEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	CertnEndpointInputs,
	CertnEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CertnSchema } from './schema';
import {
	certnWebhookSchemas,
	certnWebhooks,
	matchCertnWebhook,
} from './webhooks';
export type CertnPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** API key for the default tenant. */
	key?: string;
	/** Certn data region for the default tenant. */
	region?: CertnRegion;
	/** Webhook signing key for the default tenant. */
	webhookSecret?: string;
	webhookHooks?: InternalCertnPlugin['webhookHooks'];
	hooks?: InternalCertnPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof certnEndpointsNested>;
};

export const certnAuthConfig = {
	api_key: { account: ['region'] as const },
} as const satisfies PluginAuthConfig;

export type CertnContext = CorsairPluginContext<
	typeof CertnSchema,
	CertnPluginOptions,
	undefined,
	typeof certnAuthConfig
>;

export type CertnKeyBuilderContext = KeyBuilderContext<
	CertnPluginOptions,
	typeof certnAuthConfig
>;

export type CertnBoundEndpoints = BindEndpoints<typeof certnEndpointsNested>;

export type CertnEndpoints = {
	[Id in keyof CertnEndpointOutputs]: CorsairEndpoint<
		CertnContext,
		CertnEndpointInputs[Id],
		CertnEndpointOutputs[Id]
	>;
};

export { certnEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const certnEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof certnEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseCertnPlugin<T extends CertnPluginOptions> = CorsairPlugin<
	'certn',
	typeof CertnSchema,
	typeof certnEndpointsNested,
	typeof certnWebhooks,
	T,
	typeof defaultAuthType,
	typeof certnAuthConfig
>;

export type InternalCertnPlugin = BaseCertnPlugin<CertnPluginOptions>;

export type ExternalCertnPlugin<T extends CertnPluginOptions> =
	BaseCertnPlugin<T>;

export function certn<const T extends CertnPluginOptions>(
	// Safe: every CertnPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: CertnPluginOptions & T = {} as CertnPluginOptions & T,
): ExternalCertnPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'certn',
		schema: CertnSchema,
		options: options,
		hooks: options.hooks,
		endpoints: certnEndpointsNested,
		webhooks: certnWebhooks,
		webhookSchemas: certnWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: certnAuthConfig,
		endpointMeta: certnEndpointMeta,
		endpointSchemas: certnEndpointSchemas,
		pluginWebhookMatcher: matchCertnWebhook,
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
		keyBuilder: async (ctx: CertnKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source === 'webhook') {
				return (
					(await storedKey(() => ctx.keys?.get_webhook_signature())) ??
					local?.webhookSecret ??
					''
				);
			}
			const token =
				(await storedKey(() => ctx.keys?.get_api_key())) ?? local?.key;
			if (!token?.trim()) throw new AuthMissingError('certn', 'api_key');
			const region = regionSchema.safeParse(
				(await storedKey(() => ctx.keys?.get_region())) ?? local?.region,
			);
			if (!region.success)
				throw new Error('Set a Certn region on this connection');
			return JSON.stringify([region.data, token.trim()]);
		},
	} satisfies InternalCertnPlugin;
}

export type { CertnRegion } from './client';
export {
	CERTN_OPERATION_IDS,
	createCertnOperation,
	getCertnInputSchema,
	getCertnOutputSchema,
} from './endpoints';
export type {
	CertnEndpointInputs,
	CertnEndpointOutputs,
	CertnJsonValue,
	CertnOperationId,
} from './endpoints/types';
export {
	CertnEndpointInputSchemas,
	CertnEndpointOutputSchemas,
} from './endpoints/types';
export { certnWebhookChallenge } from './webhooks';

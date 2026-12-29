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
import type { PendoBoundKeySnapshot } from './client';
import { pendoBoundKeyMatches, tryGetStoredKey } from './client';
import {
	pendoEndpointMeta as generatedEndpointMeta,
	pendoEndpointSchemas,
	pendoEndpointsNested,
} from './endpoints/catalog';
import type {
	PendoEndpointInputs,
	PendoEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PendoSchema } from './schema';
import {
	matchPendoTenant,
	matchPendoWebhook,
	pendoWebhookSchemas,
	pendoWebhooks,
} from './webhooks';

export type PendoPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Pendo Engage integration key with read or read/write access. */
	key?: string;
	/** Track Event Shared Secret for the default connection. */
	trackEventSecret?: string;
	/** Pendo API origin for the default connection. Defaults to the US deployment. */
	apiOrigin?: string;

	hooks?: InternalPendoPlugin['hooks'];
	webhookHooks?: InternalPendoPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof pendoEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const pendoAuthConfig = {
	api_key: {
		account: ['subscription_id', 'api_origin', 'track_event_secret'] as const,
	},
} as const satisfies PluginAuthConfig;

export type PendoContext = CorsairPluginContext<
	typeof PendoSchema,
	PendoPluginOptions,
	undefined,
	typeof pendoAuthConfig
> &
	PendoBoundKeySnapshot;

export type PendoKeyBuilderContext = KeyBuilderContext<
	PendoPluginOptions,
	typeof pendoAuthConfig
>;

export type PendoBoundEndpoints = BindEndpoints<typeof pendoEndpointsNested>;

export type PendoEndpoints = {
	[Id in keyof PendoEndpointOutputs]: CorsairEndpoint<
		PendoContext,
		PendoEndpointInputs[Id],
		PendoEndpointOutputs[Id]
	>;
};

export { pendoEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const pendoEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof pendoEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BasePendoPlugin<T extends PendoPluginOptions> = CorsairPlugin<
	'pendo',
	typeof PendoSchema,
	typeof pendoEndpointsNested,
	typeof pendoWebhooks,
	T,
	typeof defaultAuthType,
	typeof pendoAuthConfig
>;

export type InternalPendoPlugin = BasePendoPlugin<PendoPluginOptions>;

export type ExternalPendoPlugin<T extends PendoPluginOptions> =
	BasePendoPlugin<T>;

export function pendo<const T extends PendoPluginOptions>(
	// Safe: every PendoPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: PendoPluginOptions & T = {} as PendoPluginOptions & T,
): ExternalPendoPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'pendo',
		schema: PendoSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: pendoEndpointsNested,
		webhooks: pendoWebhooks,
		webhookSchemas: pendoWebhookSchemas,
		authConfig: pendoAuthConfig,
		endpointMeta: pendoEndpointMeta,
		endpointSchemas: pendoEndpointSchemas,
		pluginWebhookMatcher: matchPendoWebhook,
		pluginTenantWebhookMatcher: matchPendoTenant,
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
		keyBuilder: async (ctx: PendoKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const [subscriptionId, secret] = await Promise.all([
					tryGetStoredKey(() => ctx.keys?.get_subscription_id?.()),
					tryGetStoredKey(() => ctx.keys?.get_webhook_signature?.()),
				]);
				return subscriptionId && secret
					? JSON.stringify({ subscriptionId, secret })
					: '';
			}
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const selectedKey =
				storedKey ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!selectedKey) throw new AuthMissingError('pendo', 'api_key');
			Object.assign(ctx, {
				[pendoBoundKeyMatches]: (current: string | undefined) =>
					current === selectedKey,
			});
			return selectedKey;
		},
	} satisfies InternalPendoPlugin;
}

export {
	createPendoOperation,
	getPendoInputSchema,
	getPendoOutputSchema,
	PENDO_OPERATION_IDS,
} from './endpoints';
export type {
	PendoEndpointInputs,
	PendoEndpointOutputs,
	PendoJsonValue,
	PendoOperationId,
} from './endpoints/types';
export {
	PendoEndpointInputSchemas,
	PendoEndpointOutputSchemas,
} from './endpoints/types';

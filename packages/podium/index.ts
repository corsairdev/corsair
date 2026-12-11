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
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { tryGetStoredKey } from './client';
import {
	podiumEndpointMeta as generatedEndpointMeta,
	podiumEndpointSchemas,
	podiumEndpointsNested,
} from './endpoints/catalog';
import type {
	PodiumEndpointInputs,
	PodiumEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PodiumSchema } from './schema';
import {
	matchPodium,
	matchPodiumTenant,
	podiumWebhookSchemas,
	podiumWebhooks,
} from './webhooks';

type AfterHooks<T> = {
	[K in keyof T]?: 'after' extends keyof NonNullable<T[K]>
		? Pick<NonNullable<T[K]>, 'after'>
		: AfterHooks<NonNullable<T[K]>>;
};

export type PodiumPluginOptions = {
	authType?: PickAuth<'oauth_2'>;
	/** Use an OAuth 2 access token authorized by a Podium user. */
	key?: string;
	/**
	 * Override the Podium API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	/** Default-tenant signing secret. Named tenants read their own stored secret. */
	webhookSecret?: string;
	/** Podium location or organization UID used by the supported event family. */
	webhookScopeUid?: string;
	webhookHooks?: AfterHooks<NonNullable<InternalPodiumPlugin['webhookHooks']>>;
	hooks?: InternalPodiumPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof podiumEndpointsNested>;
};

/** OAuth tokens and webhook settings are stored on each account. */
export const podiumAuthConfig = {
	oauth_2: { account: ['webhook_scope_uid', 'webhook_secret'] as const },
} as const satisfies PluginAuthConfig;

export type PodiumContext = CorsairPluginContext<
	typeof PodiumSchema,
	PodiumPluginOptions,
	undefined,
	typeof podiumAuthConfig
>;

export type PodiumKeyBuilderContext = KeyBuilderContext<
	PodiumPluginOptions,
	typeof podiumAuthConfig
>;

export type PodiumBoundEndpoints = BindEndpoints<typeof podiumEndpointsNested>;

export type PodiumEndpoints = {
	[Id in keyof PodiumEndpointOutputs]: CorsairEndpoint<
		PodiumContext,
		PodiumEndpointInputs[Id],
		PodiumEndpointOutputs[Id]
	>;
};

export { podiumEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const podiumEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof podiumEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BasePodiumPlugin<T extends PodiumPluginOptions> = CorsairPlugin<
	'podium',
	typeof PodiumSchema,
	typeof podiumEndpointsNested,
	typeof podiumWebhooks,
	T,
	typeof defaultAuthType,
	typeof podiumAuthConfig
>;

export type InternalPodiumPlugin = BasePodiumPlugin<PodiumPluginOptions>;

export type ExternalPodiumPlugin<T extends PodiumPluginOptions> =
	BasePodiumPlugin<T>;

export function podium<const T extends PodiumPluginOptions>(
	// Safe: every PodiumPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: PodiumPluginOptions & T = {} as PodiumPluginOptions & T,
): ExternalPodiumPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'podium',
		schema: PodiumSchema,
		options: options,
		hooks: options.hooks,
		endpoints: podiumEndpointsNested,
		webhooks: podiumWebhooks,
		// Caller hooks receive an event only after the handler authenticates it.
		webhookHooks: {
			contacts: {
				changed: { after: options.webhookHooks?.contacts?.changed?.after },
			},
			messages: {
				delivery: { after: options.webhookHooks?.messages?.delivery?.after },
			},
			invoices: {
				changed: { after: options.webhookHooks?.invoices?.changed?.after },
			},
			reviews: {
				changed: { after: options.webhookHooks?.reviews?.changed?.after },
			},
			calls: {
				changed: { after: options.webhookHooks?.calls?.changed?.after },
			},
		},
		webhookSchemas: podiumWebhookSchemas,
		authConfig: podiumAuthConfig,
		endpointMeta: podiumEndpointMeta,
		endpointSchemas: podiumEndpointSchemas,
		pluginWebhookMatcher: matchPodium,
		pluginTenantWebhookMatcher: matchPodiumTenant,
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
		keyBuilder: async (ctx: PodiumKeyBuilderContext, source) => {
			const isDefault = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				const scope = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_scope_uid(),
				);
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_secret(),
				);
				const defaultScope = isDefault ? options.webhookScopeUid : undefined;
				const defaultSecret =
					isDefault && (!scope || !defaultScope || scope === defaultScope)
						? options.webhookSecret
						: undefined;
				return JSON.stringify({
					scope: scope || defaultScope,
					secret: secret || defaultSecret,
				});
			}
			if (isDefault && options.key) {
				const [access, refresh] = await Promise.all([
					tryGetStoredKey(() => ctx.keys?.get_access_token()),
					tryGetStoredKey(() => ctx.keys?.get_refresh_token()),
				]);
				if (!access && !refresh) return options.key;
			}
			if (!ctx.keys) throw new AuthMissingError('podium', 'oauth_2');
			return getOAuthAccessToken(ctx, {
				plugin: 'podium',
				tokenUrl: 'https://api.podium.com/oauth/token',
				bodyFormat: 'json',
			});
		},
	} satisfies InternalPodiumPlugin;
}

export {
	createPodiumOperation,
	getPodiumInputSchema,
	getPodiumOutputSchema,
	PODIUM_OPERATION_IDS,
} from './endpoints';
export type {
	PodiumEndpointInputs,
	PodiumEndpointOutputs,
	PodiumJsonValue,
	PodiumOperationId,
} from './endpoints/types';
export {
	PodiumEndpointInputSchemas,
	PodiumEndpointOutputSchemas,
} from './endpoints/types';

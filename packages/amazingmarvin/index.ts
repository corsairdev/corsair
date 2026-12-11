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
	amazingmarvinEndpointSchemas,
	amazingmarvinEndpointsNested,
	amazingmarvinEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	AmazingMarvinEndpointInputs,
	AmazingMarvinEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AmazingMarvinSchema } from './schema';
import {
	amazingmarvinWebhookSchemas,
	amazingmarvinWebhooks,
	matchesAmazingMarvinWebhook,
} from './webhooks';

type AmazingMarvinEventHooks = NonNullable<
	NonNullable<InternalAmazingMarvinPlugin['webhookHooks']>['events']
>;

export type AmazingMarvinPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A limited API token from Amazing Marvin’s API settings. */
	key?: string;
	/** Required only for operations that use Marvin's full-access token. */
	fullAccessToken?: string;
	/** Shared secret for the webhook header on the default tenant. */
	webhookSecret?: string;
	/**
	 * Override the Amazing Marvin API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalAmazingMarvinPlugin['hooks'];
	/** Runs after the provider callback is authenticated. */
	webhookHooks?: {
		events?: {
			[Name in keyof AmazingMarvinEventHooks]?: Pick<
				NonNullable<AmazingMarvinEventHooks[Name]>,
				'after'
			>;
		};
	};
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof amazingmarvinEndpointsNested>;
};

/** Limited and full-access credentials use separate account fields and request headers. */
export const amazingmarvinAuthConfig = {
	api_key: { account: ['full_access_token'] as const },
} as const satisfies PluginAuthConfig;

export type AmazingMarvinContext = CorsairPluginContext<
	typeof AmazingMarvinSchema,
	AmazingMarvinPluginOptions,
	undefined,
	typeof amazingmarvinAuthConfig
>;

export type AmazingMarvinKeyBuilderContext = KeyBuilderContext<
	AmazingMarvinPluginOptions,
	typeof amazingmarvinAuthConfig
>;

export type AmazingMarvinBoundEndpoints = BindEndpoints<
	typeof amazingmarvinEndpointsNested
>;

export type AmazingMarvinEndpoints = {
	[Id in keyof AmazingMarvinEndpointOutputs]: CorsairEndpoint<
		AmazingMarvinContext,
		AmazingMarvinEndpointInputs[Id],
		AmazingMarvinEndpointOutputs[Id]
	>;
};

export { amazingmarvinEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const amazingmarvinEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof amazingmarvinEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAmazingMarvinPlugin<T extends AmazingMarvinPluginOptions> =
	CorsairPlugin<
		'amazingmarvin',
		typeof AmazingMarvinSchema,
		typeof amazingmarvinEndpointsNested,
		typeof amazingmarvinWebhooks,
		T,
		typeof defaultAuthType,
		typeof amazingmarvinAuthConfig
	>;

export type InternalAmazingMarvinPlugin =
	BaseAmazingMarvinPlugin<AmazingMarvinPluginOptions>;

export type ExternalAmazingMarvinPlugin<T extends AmazingMarvinPluginOptions> =
	BaseAmazingMarvinPlugin<T>;

export function amazingmarvin<const T extends AmazingMarvinPluginOptions>(
	// Safe: every AmazingMarvinPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AmazingMarvinPluginOptions &
		T = {} as AmazingMarvinPluginOptions & T,
): ExternalAmazingMarvinPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'amazingmarvin',
		schema: AmazingMarvinSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: {
			events: Object.fromEntries(
				Object.entries(options.webhookHooks?.events ?? {}).map(
					([name, hooks]) => [name, { after: hooks?.after }],
				),
			),
		},
		endpoints: amazingmarvinEndpointsNested,
		webhooks: amazingmarvinWebhooks,
		webhookSchemas: amazingmarvinWebhookSchemas,
		authConfig: amazingmarvinAuthConfig,
		endpointMeta: amazingmarvinEndpointMeta,
		endpointSchemas: amazingmarvinEndpointSchemas,
		pluginWebhookMatcher: matchesAmazingMarvinWebhook,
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
		keyBuilder: async (ctx: AmazingMarvinKeyBuilderContext, source) => {
			const defaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				const stored = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				return (
					stored?.trim() ||
					(defaultTenant ? options.webhookSecret?.trim() : undefined) ||
					''
				);
			}
			const [storedLimited, storedFull] = await Promise.all([
				tryGetStoredKey(() => ctx.keys?.get_api_key()),
				tryGetStoredKey(() => ctx.keys?.get_full_access_token()),
			]);
			const limited =
				storedLimited?.trim() ||
				(defaultTenant ? options.key?.trim() : undefined);
			const full =
				storedFull?.trim() ||
				(defaultTenant ? options.fullAccessToken?.trim() : undefined);
			if (!limited && !full)
				throw new AuthMissingError('amazingmarvin', 'api_key');
			return JSON.stringify({ limited, full });
		},
	} satisfies InternalAmazingMarvinPlugin;
}

export {
	AMAZINGMARVIN_OPERATION_IDS,
	createAmazingMarvinOperation,
	getAmazingMarvinInputSchema,
	getAmazingMarvinOutputSchema,
} from './endpoints';
export type {
	AmazingMarvinEndpointInputs,
	AmazingMarvinEndpointOutputs,
	AmazingMarvinJsonValue,
	AmazingMarvinOperationId,
} from './endpoints/types';
export {
	AmazingMarvinEndpointInputSchemas,
	AmazingMarvinEndpointOutputSchemas,
} from './endpoints/types';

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
	hailEndpointMeta as generatedEndpointMeta,
	hailEndpointSchemas,
	hailEndpointsNested,
} from './endpoints/catalog';
import type {
	HailEndpointInputs,
	HailEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { HailSchema } from './schema';
import {
	hailWebhookSchemas,
	hailWebhooks,
	matchHailTenant,
	matchHailWebhook,
} from './webhooks';
export type HailPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Hail API key for the default tenant. */
	key?: string;
	/** Subscription ID for a single default-tenant webhook. */
	webhookSubscriptionId?: string;
	/** Hail organization ID used to route default-tenant deliveries. */
	webhookOrganizationId?: string;
	/** Signing secret for that default-tenant subscription. */
	webhookSecret?: string;
	webhookHooks?: InternalHailPlugin['webhookHooks'];
	hooks?: InternalHailPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof hailEndpointsNested>;
};

export const hailAuthConfig = {
	api_key: {
		account: ['webhook_subscription_id', 'webhook_organization_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type HailContext = CorsairPluginContext<
	typeof HailSchema,
	HailPluginOptions,
	undefined,
	typeof hailAuthConfig
>;

export type HailKeyBuilderContext = KeyBuilderContext<
	HailPluginOptions,
	typeof hailAuthConfig
>;

export type HailBoundEndpoints = BindEndpoints<typeof hailEndpointsNested>;

export type HailEndpoints = {
	[Id in keyof HailEndpointOutputs]: CorsairEndpoint<
		HailContext,
		HailEndpointInputs[Id],
		HailEndpointOutputs[Id]
	>;
};

export { hailEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const hailEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof hailEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseHailPlugin<T extends HailPluginOptions> = CorsairPlugin<
	'hail',
	typeof HailSchema,
	typeof hailEndpointsNested,
	typeof hailWebhooks,
	T,
	typeof defaultAuthType,
	typeof hailAuthConfig
>;

export type InternalHailPlugin = BaseHailPlugin<HailPluginOptions>;

export type ExternalHailPlugin<T extends HailPluginOptions> = BaseHailPlugin<T>;

export function hail<const T extends HailPluginOptions>(
	// Safe: every HailPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: HailPluginOptions & T = {} as HailPluginOptions & T,
): ExternalHailPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'hail',
		schema: HailSchema,
		options: options,
		hooks: options.hooks,
		endpoints: hailEndpointsNested,
		webhooks: hailWebhooks,
		webhookSchemas: hailWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: hailAuthConfig,
		endpointMeta: hailEndpointMeta,
		endpointSchemas: hailEndpointSchemas,
		pluginWebhookMatcher: matchHailWebhook,
		pluginTenantWebhookMatcher: matchHailTenant,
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
		keyBuilder: async (ctx: HailKeyBuilderContext, source) => {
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
			if (!token?.trim()) throw new AuthMissingError('hail', 'api_key');
			return token.trim();
		},
	} satisfies InternalHailPlugin;
}

export {
	createHailOperation,
	getHailInputSchema,
	getHailOutputSchema,
	HAIL_OPERATION_IDS,
} from './endpoints';
export type {
	HailEndpointInputs,
	HailEndpointOutputs,
	HailJsonValue,
	HailOperationId,
} from './endpoints/types';
export {
	HailEndpointInputSchemas,
	HailEndpointOutputSchemas,
} from './endpoints/types';

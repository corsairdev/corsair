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
	lumosEndpointMeta as generatedEndpointMeta,
	lumosEndpointSchemas,
	lumosEndpointsNested,
} from './endpoints/catalog';
import type {
	LumosEndpointInputs,
	LumosEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { LumosSchema } from './schema';
import {
	lumosWebhookSchemas,
	lumosWebhooks,
	matchLumosTenant,
	matchLumosWebhook,
} from './webhooks';

type LumosPluginHooks = InternalLumosPlugin['webhookHooks'];

export type LumosPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** API token created in Lumos settings. */
	key?: string;
	/**
	 * Override the Lumos API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	/** The SIEM webhook routing identifier configured as X-Lumos-Siem-Id. */
	webhookRoutingId?: string;
	/** The Lumos signing secret for the SIEM webhook. */
	webhookSecret?: string;
	webhookHooks?: {
		siem?: {
			activity?: Pick<
				NonNullable<
					NonNullable<NonNullable<LumosPluginHooks>['siem']>['activity']
				>,
				'after'
			>;
		};
	};
	hooks?: InternalLumosPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof lumosEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const lumosAuthConfig = {
	api_key: { account: ['webhook_routing_id', 'webhook_secret'] as const },
} as const satisfies PluginAuthConfig;

export type LumosContext = CorsairPluginContext<
	typeof LumosSchema,
	LumosPluginOptions,
	undefined,
	typeof lumosAuthConfig
>;

export type LumosKeyBuilderContext = KeyBuilderContext<
	LumosPluginOptions,
	typeof lumosAuthConfig
>;

export type LumosBoundEndpoints = BindEndpoints<typeof lumosEndpointsNested>;

export type LumosEndpoints = {
	[Id in keyof LumosEndpointOutputs]: CorsairEndpoint<
		LumosContext,
		LumosEndpointInputs[Id],
		LumosEndpointOutputs[Id]
	>;
};

export { lumosEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const lumosEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof lumosEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseLumosPlugin<T extends LumosPluginOptions> = CorsairPlugin<
	'lumos',
	typeof LumosSchema,
	typeof lumosEndpointsNested,
	typeof lumosWebhooks,
	T,
	typeof defaultAuthType,
	typeof lumosAuthConfig
>;

export type InternalLumosPlugin = BaseLumosPlugin<LumosPluginOptions>;

export type ExternalLumosPlugin<T extends LumosPluginOptions> =
	BaseLumosPlugin<T>;

export function lumos<const T extends LumosPluginOptions>(
	// Safe: every LumosPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: LumosPluginOptions & T = {} as LumosPluginOptions & T,
): ExternalLumosPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'lumos',
		schema: LumosSchema,
		options: options,
		hooks: options.hooks,
		endpoints: lumosEndpointsNested,
		webhooks: lumosWebhooks,
		webhookSchemas: lumosWebhookSchemas,
		webhookHooks: options.webhookHooks?.siem && {
			siem: { activity: { after: options.webhookHooks.siem.activity?.after } },
		},
		authConfig: lumosAuthConfig,
		endpointMeta: lumosEndpointMeta,
		endpointSchemas: lumosEndpointSchemas,
		pluginWebhookMatcher: matchLumosWebhook,
		pluginTenantWebhookMatcher: matchLumosTenant,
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
		keyBuilder: async (ctx: LumosKeyBuilderContext, source) => {
			const local = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				const stored = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_secret?.(),
				);
				return stored || (local ? options.webhookSecret : undefined) || '';
			}
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const key = stored || (local ? options.key : undefined);
			if (!key) throw new AuthMissingError('lumos', 'api_key');
			return key;
		},
	} satisfies InternalLumosPlugin;
}

export {
	createLumosOperation,
	getLumosInputSchema,
	getLumosOutputSchema,
	LUMOS_OPERATION_IDS,
} from './endpoints';
export type {
	LumosEndpointInputs,
	LumosEndpointOutputs,
	LumosJsonValue,
	LumosOperationId,
} from './endpoints/types';
export {
	LumosEndpointInputSchemas,
	LumosEndpointOutputSchemas,
} from './endpoints/types';

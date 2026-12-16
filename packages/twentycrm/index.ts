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
	twentycrmEndpointMeta as generatedEndpointMeta,
	twentycrmEndpointSchemas,
	twentycrmEndpointsNested,
} from './endpoints/catalog';
import type {
	TwentyCrmEndpointInputs,
	TwentyCrmEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { TwentyCrmSchema } from './schema';
import {
	matchTwentyCrm,
	matchTwentyCrmTenant,
	twentyCrmWebhookSchemas,
	twentyCrmWebhooks,
} from './webhooks';

type AfterHooks<T> = {
	[K in keyof T]?: 'after' extends keyof NonNullable<T[K]>
		? Pick<NonNullable<T[K]>, 'after'>
		: AfterHooks<NonNullable<T[K]>>;
};

export type TwentyCrmPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Use an API key created under Settings → Developers → API. */
	key?: string;
	webhookHooks?: AfterHooks<
		NonNullable<InternalTwentyCrmPlugin['webhookHooks']>
	>;
	/**
	 * Override the Twenty CRM API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalTwentyCrmPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof twentycrmEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const twentycrmAuthConfig = {
	api_key: {
		account: ['base_url', 'workspace_id', 'webhook_secrets'] as const,
	},
} as const satisfies PluginAuthConfig;

export type TwentyCrmContext = CorsairPluginContext<
	typeof TwentyCrmSchema,
	TwentyCrmPluginOptions,
	undefined,
	typeof twentycrmAuthConfig
>;

export type TwentyCrmKeyBuilderContext = KeyBuilderContext<
	TwentyCrmPluginOptions,
	typeof twentycrmAuthConfig
>;

export type TwentyCrmBoundEndpoints = BindEndpoints<
	typeof twentycrmEndpointsNested
>;

export type TwentyCrmEndpoints = {
	[Id in keyof TwentyCrmEndpointOutputs]: CorsairEndpoint<
		TwentyCrmContext,
		TwentyCrmEndpointInputs[Id],
		TwentyCrmEndpointOutputs[Id]
	>;
};

export { twentycrmEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const twentycrmEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof twentycrmEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseTwentyCrmPlugin<T extends TwentyCrmPluginOptions> =
	CorsairPlugin<
		'twentycrm',
		typeof TwentyCrmSchema,
		typeof twentycrmEndpointsNested,
		typeof twentyCrmWebhooks,
		T,
		typeof defaultAuthType,
		typeof twentycrmAuthConfig
	>;

export type InternalTwentyCrmPlugin =
	BaseTwentyCrmPlugin<TwentyCrmPluginOptions>;

export type ExternalTwentyCrmPlugin<T extends TwentyCrmPluginOptions> =
	BaseTwentyCrmPlugin<T>;

export function twentycrm<const T extends TwentyCrmPluginOptions>(
	// Safe: every TwentyCrmPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: TwentyCrmPluginOptions & T = {} as TwentyCrmPluginOptions &
		T,
): ExternalTwentyCrmPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'twentycrm',
		schema: TwentyCrmSchema,
		options: options,
		hooks: options.hooks,
		endpoints: twentycrmEndpointsNested,
		webhooks: twentyCrmWebhooks,
		// Invoke caller hooks only after the handler authenticates a delivery.
		webhookHooks: {
			records: {
				created: { after: options.webhookHooks?.records?.created?.after },
				updated: { after: options.webhookHooks?.records?.updated?.after },
				deleted: { after: options.webhookHooks?.records?.deleted?.after },
			},
		},
		webhookSchemas: twentyCrmWebhookSchemas,
		authConfig: twentycrmAuthConfig,
		endpointMeta: twentycrmEndpointMeta,
		endpointSchemas: twentycrmEndpointSchemas,
		pluginWebhookMatcher: matchTwentyCrm,
		pluginTenantWebhookMatcher: matchTwentyCrmTenant,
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
		keyBuilder: async (ctx: TwentyCrmKeyBuilderContext, source) => {
			const isDefault = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				const [workspace, secrets] = await Promise.all([
					tryGetStoredKey(() => ctx.keys?.get_workspace_id()),
					tryGetStoredKey(() => ctx.keys?.get_webhook_secrets()),
				]);
				return JSON.stringify({ workspace, secrets });
			}
			if (source !== 'endpoint') return '';
			const [storedBase, storedKey] = await Promise.all([
				tryGetStoredKey(() => ctx.keys?.get_base_url()),
				tryGetStoredKey(() => ctx.keys?.get_api_key()),
			]);
			const token = storedKey || (isDefault ? options.key : undefined);
			if (!token) throw new AuthMissingError('twentycrm', 'api_key');
			return JSON.stringify({
				token,
				baseUrl: storedBase ?? (isDefault ? options.baseUrl : undefined),
			});
		},
	} satisfies InternalTwentyCrmPlugin;
}

export {
	createTwentyCrmOperation,
	getTwentyCrmInputSchema,
	getTwentyCrmOutputSchema,
	TWENTYCRM_OPERATION_IDS,
} from './endpoints';
export type {
	TwentyCrmEndpointInputs,
	TwentyCrmEndpointOutputs,
	TwentyCrmJsonValue,
	TwentyCrmOperationId,
} from './endpoints/types';
export {
	TwentyCrmEndpointInputSchemas,
	TwentyCrmEndpointOutputSchemas,
} from './endpoints/types';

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
	filtratEndpointSchemas,
	filtratEndpointsNested,
	filtratEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	FiltratEndpointInputs,
	FiltratEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { FiltratSchema } from './schema';
import {
	filtratWebhookSchemas,
	filtratWebhooks,
	matchFiltratTenant,
	matchFiltratWebhook,
} from './webhooks';

type FiltratEventHooks = NonNullable<
	NonNullable<InternalFiltratPlugin['webhookHooks']>['events']
>;

export type FiltratPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Create your key in API → API keys in Filtrat. */
	key?: string;
	/** Filtrat workspace ID for a self-hosted webhook. */
	webhookWorkspaceId?: string;
	/** Signing secret copied from the workspace's Filtrat webhook settings. */
	webhookSecret?: string;
	/** Callbacks run after the handler verifies the webhook. */
	webhookHooks?: {
		events?: {
			[Event in keyof FiltratEventHooks]?: Pick<
				NonNullable<FiltratEventHooks[Event]>,
				'after'
			> & { before?: never };
		};
	};
	hooks?: InternalFiltratPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof filtratEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const filtratAuthConfig = {
	api_key: {
		account: ['webhook_workspace_id', 'webhook_signing_secret'] as const,
	},
} as const satisfies PluginAuthConfig;

export type FiltratContext = CorsairPluginContext<
	typeof FiltratSchema,
	FiltratPluginOptions,
	undefined,
	typeof filtratAuthConfig
>;

export type FiltratKeyBuilderContext = KeyBuilderContext<
	FiltratPluginOptions,
	typeof filtratAuthConfig
>;

export type FiltratBoundEndpoints = BindEndpoints<
	typeof filtratEndpointsNested
>;

export type FiltratEndpoints = {
	[Id in keyof FiltratEndpointOutputs]: CorsairEndpoint<
		FiltratContext,
		FiltratEndpointInputs[Id],
		FiltratEndpointOutputs[Id]
	>;
};

export { filtratEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const filtratEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof filtratEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseFiltratPlugin<T extends FiltratPluginOptions> = CorsairPlugin<
	'filtrat',
	typeof FiltratSchema,
	typeof filtratEndpointsNested,
	typeof filtratWebhooks,
	T,
	typeof defaultAuthType,
	typeof filtratAuthConfig
>;

export type InternalFiltratPlugin = BaseFiltratPlugin<FiltratPluginOptions>;

export type ExternalFiltratPlugin<T extends FiltratPluginOptions> =
	BaseFiltratPlugin<T>;

export function filtrat<const T extends FiltratPluginOptions>(
	// Safe: every FiltratPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: FiltratPluginOptions & T = {} as FiltratPluginOptions & T,
): ExternalFiltratPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const webhookEvents = Object.entries(options.webhookHooks?.events ?? {});
	if (webhookEvents.some(([, hooks]) => hooks?.before !== undefined)) {
		throw new Error('Filtrat webhook hooks support only after callbacks');
	}
	return {
		id: 'filtrat',
		schema: FiltratSchema,
		options: options,
		hooks: options.hooks,
		endpoints: filtratEndpointsNested,
		webhooks: filtratWebhooks,
		webhookSchemas: filtratWebhookSchemas,
		webhookHooks: options.webhookHooks
			? {
					events: Object.fromEntries(
						webhookEvents.map(([event, hooks]) => [
							event,
							{ after: hooks?.after },
						]),
					),
				}
			: undefined,
		authConfig: filtratAuthConfig,
		endpointMeta: filtratEndpointMeta,
		endpointSchemas: filtratEndpointSchemas,
		pluginWebhookMatcher: matchFiltratWebhook,
		pluginTenantWebhookMatcher: matchFiltratTenant,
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
		keyBuilder: async (ctx: FiltratKeyBuilderContext, source) => {
			// A selected account can belong to the default tenant, even without a DB.
			// Older SDKs cannot confirm that the caller left the account unselected.
			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options
					: undefined;
			if (source === 'webhook') {
				const [workspaceId, secret] = await Promise.all([
					tryGetStoredKey(() => ctx.keys?.get_webhook_workspace_id?.()),
					tryGetStoredKey(() => ctx.keys?.get_webhook_signing_secret?.()),
				]);
				// Never pair a stored workspace with another workspace's signing secret.
				if (workspaceId !== undefined || secret !== undefined) {
					return workspaceId && secret
						? JSON.stringify({ workspaceId, secret })
						: '{}';
				}
				return fallback?.webhookWorkspaceId && fallback.webhookSecret
					? JSON.stringify({
							workspaceId: fallback.webhookWorkspaceId,
							secret: fallback.webhookSecret,
						})
					: '{}';
			}
			const key =
				(await tryGetStoredKey(() => ctx.keys?.get_api_key?.())) ||
				fallback?.key;
			if (!key?.trim()) throw new AuthMissingError('filtrat', 'api_key');
			return key;
		},
	} satisfies InternalFiltratPlugin;
}

export {
	createFiltratOperation,
	FILTRAT_OPERATION_IDS,
	getFiltratInputSchema,
	getFiltratOutputSchema,
} from './endpoints';
export type {
	FiltratEndpointInputs,
	FiltratEndpointOutputs,
	FiltratJsonValue,
	FiltratOperationId,
} from './endpoints/types';
export {
	FiltratEndpointInputSchemas,
	FiltratEndpointOutputSchemas,
} from './endpoints/types';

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
	chilipiperEndpointSchemas,
	chilipiperEndpointsNested,
	chilipiperEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	ChiliPiperEndpointInputs,
	ChiliPiperEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ChiliPiperSchema } from './schema';
import {
	chilipiperWebhookSchemas,
	chilipiperWebhooks,
	matchChiliPiper,
	matchChiliPiperTenant,
	webhookSettings,
} from './webhooks';

type ChiliPiperMeetingHooks = NonNullable<
	NonNullable<InternalChiliPiperPlugin['webhookHooks']>['meetings']
>;

export type ChiliPiperPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Create an API Access Token in Command Center, Integrations, Credentials. */
	key?: string;
	/** Workspace ID shown in the webhook body. */
	webhookWorkspaceId?: string;
	webhookSecret?: string;
	hooks?: InternalChiliPiperPlugin['hooks'];
	webhookHooks?: {
		meetings?: {
			[Event in keyof ChiliPiperMeetingHooks]?: Pick<
				NonNullable<ChiliPiperMeetingHooks[Event]>,
				'after'
			>;
		};
	};
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof chilipiperEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const chilipiperAuthConfig = {
	api_key: { account: ['workspace_id', 'webhook_secret'] as const },
} as const satisfies PluginAuthConfig;

export type ChiliPiperContext = CorsairPluginContext<
	typeof ChiliPiperSchema,
	ChiliPiperPluginOptions,
	undefined,
	typeof chilipiperAuthConfig
>;

export type ChiliPiperKeyBuilderContext = KeyBuilderContext<
	ChiliPiperPluginOptions,
	typeof chilipiperAuthConfig
>;

export type ChiliPiperBoundEndpoints = BindEndpoints<
	typeof chilipiperEndpointsNested
>;

export type ChiliPiperEndpoints = {
	[Id in keyof ChiliPiperEndpointOutputs]: CorsairEndpoint<
		ChiliPiperContext,
		ChiliPiperEndpointInputs[Id],
		ChiliPiperEndpointOutputs[Id]
	>;
};

export { chilipiperEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const chilipiperEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof chilipiperEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseChiliPiperPlugin<T extends ChiliPiperPluginOptions> =
	CorsairPlugin<
		'chilipiper',
		typeof ChiliPiperSchema,
		typeof chilipiperEndpointsNested,
		typeof chilipiperWebhooks,
		T,
		typeof defaultAuthType,
		typeof chilipiperAuthConfig
	>;

export type InternalChiliPiperPlugin =
	BaseChiliPiperPlugin<ChiliPiperPluginOptions>;

export type ExternalChiliPiperPlugin<T extends ChiliPiperPluginOptions> =
	BaseChiliPiperPlugin<T>;

export function chilipiper<const T extends ChiliPiperPluginOptions>(
	// Safe: every ChiliPiperPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ChiliPiperPluginOptions & T = {} as ChiliPiperPluginOptions &
		T,
): ExternalChiliPiperPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'chilipiper',
		schema: ChiliPiperSchema,
		options: options,
		hooks: options.hooks,
		endpoints: chilipiperEndpointsNested,
		webhooks: chilipiperWebhooks,
		webhookSchemas: chilipiperWebhookSchemas,
		webhookHooks: {
			meetings: {
				created: { after: options.webhookHooks?.meetings?.created?.after },
				updated: { after: options.webhookHooks?.meetings?.updated?.after },
				deleted: { after: options.webhookHooks?.meetings?.deleted?.after },
			},
		},
		authConfig: chilipiperAuthConfig,
		endpointMeta: chilipiperEndpointMeta,
		endpointSchemas: chilipiperEndpointSchemas,
		pluginWebhookMatcher: matchChiliPiper,
		pluginTenantWebhookMatcher: matchChiliPiperTenant,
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
		keyBuilder: async (ctx: ChiliPiperKeyBuilderContext, source) => {
			if (source === 'webhook')
				return JSON.stringify(await webhookSettings(ctx, options));
			const key =
				(await tryGetStoredKey(() => ctx.keys?.get_api_key?.())) ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('chilipiper', 'api_key');
			return key;
		},
	} satisfies InternalChiliPiperPlugin;
}

export {
	CHILIPIPER_OPERATION_IDS,
	createChiliPiperOperation,
	getChiliPiperInputSchema,
	getChiliPiperOutputSchema,
} from './endpoints';
export type {
	ChiliPiperEndpointInputs,
	ChiliPiperEndpointOutputs,
	ChiliPiperJsonValue,
	ChiliPiperOperationId,
} from './endpoints/types';
export {
	ChiliPiperEndpointInputSchemas,
	ChiliPiperEndpointOutputSchemas,
} from './endpoints/types';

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
	mattermostEndpointMeta as generatedEndpointMeta,
	mattermostEndpointSchemas,
	mattermostEndpointsNested,
} from './endpoints/catalog';
import type {
	MattermostEndpointInputs,
	MattermostEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MattermostSchema } from './schema';
import { mattermostServerUrl } from './server';
import {
	matchMattermostTenant,
	matchMattermostWebhook,
	mattermostWebhookSchemas,
	mattermostWebhooks,
} from './webhooks';
export type MattermostPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Personal access token for the default tenant. */
	key?: string;
	/** HTTPS server URL for the default tenant. */
	serverUrl?: string;
	/** Team ID for default-tenant outgoing webhooks. */
	webhookTeamId?: string;
	/** Outgoing webhook token for the default tenant. */
	webhookSecret?: string;
	webhookHooks?: InternalMattermostPlugin['webhookHooks'];
	hooks?: InternalMattermostPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof mattermostEndpointsNested>;
};

export const mattermostAuthConfig = {
	api_key: {
		account: ['server_url', 'webhook_team_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type MattermostContext = CorsairPluginContext<
	typeof MattermostSchema,
	MattermostPluginOptions,
	undefined,
	typeof mattermostAuthConfig
>;

export type MattermostKeyBuilderContext = KeyBuilderContext<
	MattermostPluginOptions,
	typeof mattermostAuthConfig
>;

export type MattermostBoundEndpoints = BindEndpoints<
	typeof mattermostEndpointsNested
>;

export type MattermostEndpoints = {
	[Id in keyof MattermostEndpointOutputs]: CorsairEndpoint<
		MattermostContext,
		MattermostEndpointInputs[Id],
		MattermostEndpointOutputs[Id]
	>;
};

export { mattermostEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const mattermostEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof mattermostEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseMattermostPlugin<T extends MattermostPluginOptions> =
	CorsairPlugin<
		'mattermost',
		typeof MattermostSchema,
		typeof mattermostEndpointsNested,
		typeof mattermostWebhooks,
		T,
		typeof defaultAuthType,
		typeof mattermostAuthConfig
	>;

export type InternalMattermostPlugin =
	BaseMattermostPlugin<MattermostPluginOptions>;

export type ExternalMattermostPlugin<T extends MattermostPluginOptions> =
	BaseMattermostPlugin<T>;

export function mattermost<const T extends MattermostPluginOptions>(
	// Safe: every MattermostPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: MattermostPluginOptions & T = {} as MattermostPluginOptions &
		T,
): ExternalMattermostPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'mattermost',
		schema: MattermostSchema,
		options: options,
		hooks: options.hooks,
		endpoints: mattermostEndpointsNested,
		webhooks: mattermostWebhooks,
		webhookSchemas: mattermostWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: mattermostAuthConfig,
		endpointMeta: mattermostEndpointMeta,
		endpointSchemas: mattermostEndpointSchemas,
		pluginWebhookMatcher: matchMattermostWebhook,
		pluginTenantWebhookMatcher: matchMattermostTenant,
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
		keyBuilder: async (ctx: MattermostKeyBuilderContext, source) => {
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
			if (!token?.trim()) throw new AuthMissingError('mattermost', 'api_key');
			const url = mattermostServerUrl(
				(await storedKey(() => ctx.keys?.get_server_url())) ?? local?.serverUrl,
			);
			return JSON.stringify([url, token.trim()]);
		},
	} satisfies InternalMattermostPlugin;
}

export {
	createMattermostOperation,
	getMattermostInputSchema,
	getMattermostOutputSchema,
	MATTERMOST_OPERATION_IDS,
} from './endpoints';
export { MattermostMembershipError } from './endpoints/operations';
export type {
	MattermostEndpointInputs,
	MattermostEndpointOutputs,
	MattermostJsonValue,
	MattermostOperationId,
} from './endpoints/types';
export {
	MattermostEndpointInputSchemas,
	MattermostEndpointOutputSchemas,
} from './endpoints/types';

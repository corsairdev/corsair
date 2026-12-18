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
import { resolveManagedAccessToken } from 'corsair/hub';
import { tryGetStoredKey } from './client';
import {
	zeplinEndpointMeta as generatedEndpointMeta,
	zeplinEndpointSchemas,
	zeplinEndpointsNested,
} from './endpoints/catalog';
import type {
	ZeplinEndpointInputs,
	ZeplinEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ZeplinSchema } from './schema';
import {
	matchZeplinTenant,
	matchZeplinWebhook,
	webhookCredential,
	zeplinWebhookSchemas,
	zeplinWebhooks,
} from './webhooks';

type ZeplinEventHooks = NonNullable<
	NonNullable<InternalZeplinPlugin['webhookHooks']>['events']
>;

export type ZeplinPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** A Zeplin personal access token. */
	key?: string;
	/** Signing secret for the default Zeplin connection. */
	webhookSecret?: string;
	/** Runs after the provider callback is authenticated. */
	webhookHooks?: {
		events?: {
			[Name in keyof ZeplinEventHooks]?: Pick<
				NonNullable<ZeplinEventHooks[Name]>,
				'after'
			>;
		};
	};
	hooks?: InternalZeplinPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof zeplinEndpointsNested>;
};

/** Webhook verification is independent of the account's bearer token. */
export const zeplinAuthConfig = {
	api_key: { account: ['webhook_id', 'webhook_signatures'] as const },
	managed: { account: ['webhook_id', 'webhook_signatures'] as const },
	oauth_2: { account: ['webhook_id', 'webhook_signatures'] as const },
} as const satisfies PluginAuthConfig;

export type ZeplinContext = CorsairPluginContext<
	typeof ZeplinSchema,
	ZeplinPluginOptions,
	undefined,
	typeof zeplinAuthConfig
>;

export type ZeplinKeyBuilderContext = KeyBuilderContext<
	ZeplinPluginOptions,
	typeof zeplinAuthConfig
>;

export type ZeplinBoundEndpoints = BindEndpoints<typeof zeplinEndpointsNested>;

export type ZeplinEndpoints = {
	[Id in keyof ZeplinEndpointOutputs]: CorsairEndpoint<
		ZeplinContext,
		ZeplinEndpointInputs[Id],
		ZeplinEndpointOutputs[Id]
	>;
};

export { zeplinEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const zeplinEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof zeplinEndpointsNested
	>;

const TOKEN_URL = 'https://api.zeplin.dev/v1/oauth/token';
const defaultAuthType = 'api_key' as const;

export type BaseZeplinPlugin<T extends ZeplinPluginOptions> = CorsairPlugin<
	'zeplin',
	typeof ZeplinSchema,
	typeof zeplinEndpointsNested,
	typeof zeplinWebhooks,
	T,
	typeof defaultAuthType,
	typeof zeplinAuthConfig
>;

export type InternalZeplinPlugin = BaseZeplinPlugin<ZeplinPluginOptions>;

export type ExternalZeplinPlugin<T extends ZeplinPluginOptions> =
	BaseZeplinPlugin<T>;

export function zeplin<const T extends ZeplinPluginOptions>(
	// Safe: every ZeplinPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ZeplinPluginOptions & T = {} as ZeplinPluginOptions & T,
): ExternalZeplinPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'zeplin',
		schema: ZeplinSchema,
		options: options,
		hooks: options.hooks,
		endpoints: zeplinEndpointsNested,
		webhooks: zeplinWebhooks,
		webhookSchemas: zeplinWebhookSchemas,
		webhookHooks: {
			events: Object.fromEntries(
				Object.entries(options.webhookHooks?.events ?? {}).map(
					([name, hooks]) => [name, { after: hooks?.after }],
				),
			),
		},
		authConfig: zeplinAuthConfig,
		oauthConfig: {
			providerName: 'Zeplin',
			authUrl: 'https://api.zeplin.dev/v1/oauth/authorize',
			tokenUrl: TOKEN_URL,
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
			scopes: [],
		},
		endpointMeta: zeplinEndpointMeta,
		endpointSchemas: zeplinEndpointSchemas,
		pluginWebhookMatcher: matchZeplinWebhook,
		pluginTenantWebhookMatcher: matchZeplinTenant,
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
		keyBuilder: async (ctx: ZeplinKeyBuilderContext, source) => {
			if (source === 'webhook') return webhookCredential(ctx);
			const mode = ctx.authType ?? options.authType;
			if (
				mode !== 'api_key' &&
				[
					'organizationMembers.invite',
					'organizationMembers.update',
					'organizationMembers.delete',
				].includes(ctx.meteredOperationId ?? '')
			)
				throw new Error(
					'Zeplin requires an organization admin’s personal access token to invite, update or remove members.',
				);
			// Core may omit the auth type without storage. Managed always needs Hub.
			if (
				ctx.authType === 'managed' ||
				(ctx.authType === undefined && options.authType === 'managed')
			) {
				if (!ctx.keys) throw new AuthMissingError('zeplin', 'managed');
				return resolveManagedAccessToken(ctx, 'zeplin');
			}
			if (
				ctx.authType === 'oauth_2' ||
				(ctx.authType === undefined && options.authType === 'oauth_2')
			) {
				// Retain the default tenant's inline key only when no grant is stored.
				const inline =
					(ctx.tenantId ?? 'default') === 'default' ? options.key : undefined;
				if (
					inline &&
					!(await tryGetStoredKey(() => ctx.keys?.get_access_token())) &&
					!(await tryGetStoredKey(() => ctx.keys?.get_refresh_token()))
				)
					return inline;
				if (!ctx.keys) throw new AuthMissingError('zeplin', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'zeplin',
					tokenUrl: TOKEN_URL,
					tokenAuthMethod: 'body',
				});
			}
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			const key =
				stored ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('zeplin', 'api_key');
			return key;
		},
	} satisfies InternalZeplinPlugin;
}

export {
	createZeplinOperation,
	getZeplinInputSchema,
	getZeplinOutputSchema,
	ZEPLIN_OPERATION_IDS,
} from './endpoints';
export type {
	ZeplinEndpointInputs,
	ZeplinEndpointOutputs,
	ZeplinJsonValue,
	ZeplinOperationId,
} from './endpoints/types';
export {
	ZeplinEndpointInputSchemas,
	ZeplinEndpointOutputSchemas,
} from './endpoints/types';

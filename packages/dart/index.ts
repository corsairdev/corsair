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
	dartEndpointSchemas,
	dartEndpointsNested,
	dartEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	DartEndpointInputs,
	DartEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { DartSchema } from './schema';
import { dartWebhookSchemas, dartWebhooks, matchDartWebhook } from './webhooks';

type DartEventHooks = NonNullable<
	NonNullable<InternalDartPlugin['webhookHooks']>['events']
>;

export type DartPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** A Dart API token from your Dart profile. */
	key?: string;
	/** Secret for Dart webhook verification for the default tenant. */
	webhookSecret?: string;
	/** Runs after the provider callback is authenticated. */
	webhookHooks?: {
		events?: {
			[Name in keyof DartEventHooks]?: Pick<
				NonNullable<DartEventHooks[Name]>,
				'after'
			>;
		};
	};
	/**
	 * Override the Dart API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalDartPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof dartEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const dartAuthConfig = {
	api_key: {},
	oauth_2: {},
} as const satisfies PluginAuthConfig;

export type DartContext = CorsairPluginContext<
	typeof DartSchema,
	DartPluginOptions,
	undefined,
	typeof dartAuthConfig
>;

export type DartKeyBuilderContext = KeyBuilderContext<
	DartPluginOptions,
	typeof dartAuthConfig
>;

export type DartBoundEndpoints = BindEndpoints<typeof dartEndpointsNested>;

export type DartEndpoints = {
	[Id in keyof DartEndpointOutputs]: CorsairEndpoint<
		DartContext,
		DartEndpointInputs[Id],
		DartEndpointOutputs[Id]
	>;
};

export { dartEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const dartEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof dartEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseDartPlugin<T extends DartPluginOptions> = CorsairPlugin<
	'dart',
	typeof DartSchema,
	typeof dartEndpointsNested,
	typeof dartWebhooks,
	T,
	typeof defaultAuthType,
	typeof dartAuthConfig
>;

export type InternalDartPlugin = BaseDartPlugin<DartPluginOptions>;

export type ExternalDartPlugin<T extends DartPluginOptions> = BaseDartPlugin<T>;

export function dart<const T extends DartPluginOptions>(
	// Safe: every DartPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: DartPluginOptions & T = {} as DartPluginOptions & T,
): ExternalDartPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'dart',
		schema: DartSchema,
		options: options,
		hooks: options.hooks,
		endpoints: dartEndpointsNested,
		webhooks: dartWebhooks,
		webhookSchemas: dartWebhookSchemas,
		webhookHooks: {
			events: Object.fromEntries(
				Object.entries(options.webhookHooks?.events ?? {}).map(
					([name, hooks]) => [name, { after: hooks?.after }],
				),
			),
		},
		oauthConfig: {
			providerName: 'Dart',
			authUrl: 'https://app.dartai.com/api/oauth/authorize/',
			tokenUrl: 'https://app.dartai.com/api/oauth/token/',
			scopes: ['read', 'write'],
			requiresRegisteredRedirect: true,
		},
		refreshOnUnauthorized: true,
		authConfig: dartAuthConfig,
		endpointMeta: dartEndpointMeta,
		endpointSchemas: dartEndpointSchemas,
		pluginWebhookMatcher: matchDartWebhook,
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
		keyBuilder: async (ctx: DartKeyBuilderContext, source) => {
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
			if (ctx.authType === 'oauth_2') {
				if (!ctx.keys) throw new AuthMissingError('dart', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'dart',
					tokenUrl: 'https://app.dartai.com/api/oauth/token/',
				});
			}
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			const key =
				stored?.trim() || (defaultTenant ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('dart', 'api_key');
			return key;
		},
	} satisfies InternalDartPlugin;
}

export {
	createDartOperation,
	DART_OPERATION_IDS,
	getDartInputSchema,
	getDartOutputSchema,
} from './endpoints';
export type {
	DartEndpointInputs,
	DartEndpointOutputs,
	DartJsonValue,
	DartOperationId,
} from './endpoints/types';
export {
	DartEndpointInputSchemas,
	DartEndpointOutputSchemas,
} from './endpoints/types';

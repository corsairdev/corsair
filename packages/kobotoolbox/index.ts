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
	kobotoolboxEndpointMeta as generatedEndpointMeta,
	kobotoolboxEndpointSchemas,
	kobotoolboxEndpointsNested,
} from './endpoints/catalog';
import type {
	KoboToolboxEndpointInputs,
	KoboToolboxEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { KoboToolboxSchema } from './schema';

import {
	kobotoolboxWebhookSchemas,
	kobotoolboxWebhooks,
	matchKoboToolboxTenant,
	matchKoboToolboxWebhook,
	verifyKoboToolboxWebhook,
} from './webhooks';

export type KoboToolboxPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A personal KoboToolbox API key from Account Settings. */
	key?: string;
	/** KoboToolbox Global and EU are accepted. Private origins must be allowed explicitly. */
	apiOrigin?: string;
	allowedPrivateOrigins?: readonly string[];
	webhookHooks?: InternalKoboToolboxPlugin['webhookHooks'];
	hooks?: InternalKoboToolboxPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof kobotoolboxEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const kobotoolboxAuthConfig = {
	api_key: {
		account: ['api_origin', 'webhook_asset', 'webhook_secret'] as const,
	},
} as const satisfies PluginAuthConfig;

export type KoboToolboxContext = CorsairPluginContext<
	typeof KoboToolboxSchema,
	KoboToolboxPluginOptions,
	undefined,
	typeof kobotoolboxAuthConfig
>;

export type KoboToolboxKeyBuilderContext = KeyBuilderContext<
	KoboToolboxPluginOptions,
	typeof kobotoolboxAuthConfig
>;

export type KoboToolboxBoundEndpoints = BindEndpoints<
	typeof kobotoolboxEndpointsNested
>;

export type KoboToolboxEndpoints = {
	[Id in keyof KoboToolboxEndpointOutputs]: CorsairEndpoint<
		KoboToolboxContext,
		KoboToolboxEndpointInputs[Id],
		KoboToolboxEndpointOutputs[Id]
	>;
};

export { kobotoolboxEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const kobotoolboxEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof kobotoolboxEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseKoboToolboxPlugin<T extends KoboToolboxPluginOptions> =
	CorsairPlugin<
		'kobotoolbox',
		typeof KoboToolboxSchema,
		typeof kobotoolboxEndpointsNested,
		typeof kobotoolboxWebhooks,
		T,
		typeof defaultAuthType,
		typeof kobotoolboxAuthConfig
	>;

export type InternalKoboToolboxPlugin =
	BaseKoboToolboxPlugin<KoboToolboxPluginOptions>;

export type ExternalKoboToolboxPlugin<T extends KoboToolboxPluginOptions> =
	BaseKoboToolboxPlugin<T>;

type SubmissionHooks = NonNullable<
	NonNullable<
		NonNullable<InternalKoboToolboxPlugin['webhookHooks']>['submissions']
	>['created']
>;

function verifiedHooks(hooks?: SubmissionHooks): SubmissionHooks {
	return {
		after: hooks?.after,
		before: hooks?.before
			? async (ctx, request) => {
					if (await verifyKoboToolboxWebhook(ctx, request))
						return (
							hooks.before?.(ctx, request) ?? {
								continue: true,
								ctx,
								args: request,
							}
						);
					return { continue: true, ctx, args: request };
				}
			: undefined,
	};
}

export function kobotoolbox<const T extends KoboToolboxPluginOptions>(
	// Safe: every KoboToolboxPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: KoboToolboxPluginOptions &
		T = {} as KoboToolboxPluginOptions & T,
): ExternalKoboToolboxPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'kobotoolbox',
		schema: KoboToolboxSchema,
		options: options,
		hooks: options.hooks,
		endpoints: kobotoolboxEndpointsNested,
		webhooks: kobotoolboxWebhooks,
		webhookSchemas: kobotoolboxWebhookSchemas,
		webhookHooks: options.webhookHooks && {
			submissions: {
				created: verifiedHooks(options.webhookHooks.submissions?.created),
			},
		},
		pluginTenantWebhookMatcher: matchKoboToolboxTenant,
		authConfig: kobotoolboxAuthConfig,
		endpointMeta: kobotoolboxEndpointMeta,
		endpointSchemas: kobotoolboxEndpointSchemas,
		pluginWebhookMatcher: matchKoboToolboxWebhook,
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
		keyBuilder: async (ctx: KoboToolboxKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_secret?.(),
				);
				return secret ?? '';
			}
			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const storedKey =
				stored ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!storedKey) throw new AuthMissingError('kobotoolbox', 'api_key');
			return storedKey;
		},
	} satisfies InternalKoboToolboxPlugin;
}

export {
	createKoboToolboxOperation,
	getKoboToolboxInputSchema,
	getKoboToolboxOutputSchema,
	KOBOTOOLBOX_OPERATION_IDS,
} from './endpoints';
export type {
	KoboToolboxEndpointInputs,
	KoboToolboxEndpointOutputs,
	KoboToolboxJsonValue,
	KoboToolboxOperationId,
} from './endpoints/types';
export {
	KoboToolboxEndpointInputSchemas,
	KoboToolboxEndpointOutputSchemas,
} from './endpoints/types';

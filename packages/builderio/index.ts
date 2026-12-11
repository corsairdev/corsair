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
	builderioEndpointSchemas,
	builderioEndpointsNested,
	builderioEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	BuilderioEndpointInputs,
	BuilderioEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { BuilderioSchema } from './schema';
import {
	builderioWebhookSchemas,
	builderioWebhooks,
	matchBuilderioTenant,
	matchBuilderioWebhook,
	verifyBuilderioWebhook,
} from './webhooks';

export type BuilderioPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** The Builder Content Space private key. */
	key?: string;
	/** The Space public key, used for Content API reads. */
	publicKey?: string;
	hooks?: InternalBuilderioPlugin['hooks'];
	webhookHooks?: InternalBuilderioPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof builderioEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const builderioAuthConfig = {
	api_key: { account: ['public_key', 'webhook_space', 'webhook_secret'] },
} as const satisfies PluginAuthConfig;

export type BuilderioContext = CorsairPluginContext<
	typeof BuilderioSchema,
	BuilderioPluginOptions,
	undefined,
	typeof builderioAuthConfig
>;

export type BuilderioKeyBuilderContext = KeyBuilderContext<
	BuilderioPluginOptions,
	typeof builderioAuthConfig
>;

export type BuilderioBoundEndpoints = BindEndpoints<
	typeof builderioEndpointsNested
>;

export type BuilderioEndpoints = {
	[Id in keyof BuilderioEndpointOutputs]: CorsairEndpoint<
		BuilderioContext,
		BuilderioEndpointInputs[Id],
		BuilderioEndpointOutputs[Id]
	>;
};

export { builderioEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const builderioEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof builderioEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseBuilderioPlugin<T extends BuilderioPluginOptions> =
	CorsairPlugin<
		'builderio',
		typeof BuilderioSchema,
		typeof builderioEndpointsNested,
		typeof builderioWebhooks,
		T,
		typeof defaultAuthType,
		typeof builderioAuthConfig
	>;

export type InternalBuilderioPlugin =
	BaseBuilderioPlugin<BuilderioPluginOptions>;

export type ExternalBuilderioPlugin<T extends BuilderioPluginOptions> =
	BaseBuilderioPlugin<T>;

type EventHooks = NonNullable<
	NonNullable<
		NonNullable<InternalBuilderioPlugin['webhookHooks']>['entries']
	>['published']
>;

function verifiedHooks(hooks?: EventHooks): EventHooks {
	return {
		after: hooks?.after,
		before: hooks?.before
			? async (ctx, request) => {
					if (await verifyBuilderioWebhook(ctx, request))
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

export function builderio<const T extends BuilderioPluginOptions>(
	// Safe: every BuilderioPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: BuilderioPluginOptions & T = {} as BuilderioPluginOptions &
		T,
): ExternalBuilderioPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'builderio',
		schema: BuilderioSchema,
		options: options,
		hooks: options.hooks,
		endpoints: builderioEndpointsNested,
		webhooks: builderioWebhooks,
		webhookSchemas: builderioWebhookSchemas,
		webhookHooks: options.webhookHooks && {
			entries: {
				published: verifiedHooks(options.webhookHooks.entries?.published),
				archived: verifiedHooks(options.webhookHooks.entries?.archived),
				deleted: verifiedHooks(options.webhookHooks.entries?.deleted),
				unpublished: verifiedHooks(options.webhookHooks.entries?.unpublished),
				scheduleStarted: verifiedHooks(
					options.webhookHooks.entries?.scheduleStarted,
				),
				scheduleEnded: verifiedHooks(
					options.webhookHooks.entries?.scheduleEnded,
				),
			},
		},
		authConfig: builderioAuthConfig,
		endpointMeta: builderioEndpointMeta,
		endpointSchemas: builderioEndpointSchemas,
		pluginWebhookMatcher: matchBuilderioWebhook,
		pluginTenantWebhookMatcher: matchBuilderioTenant,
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
		keyBuilder: async (ctx: BuilderioKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_secret?.(),
				);
				if (!secret) throw new AuthMissingError('builderio', 'webhook_secret');
				return secret;
			}
			const [storedPrivate, storedPublic] = await Promise.all([
				tryGetStoredKey(() => ctx.keys?.get_api_key?.()),
				tryGetStoredKey(() => ctx.keys?.get_public_key?.()),
			]);
			const useOptions = (ctx.tenantId ?? 'default') === 'default';
			const privateKey =
				storedPrivate || (useOptions ? options.key : undefined);
			const publicKey =
				storedPublic || (useOptions ? options.publicKey : undefined);
			if (!privateKey && !publicKey)
				throw new AuthMissingError('builderio', 'api_key');
			return JSON.stringify({ privateKey, publicKey });
		},
	} satisfies InternalBuilderioPlugin;
}

export {
	BUILDERIO_OPERATION_IDS,
	createBuilderioOperation,
	getBuilderioInputSchema,
	getBuilderioOutputSchema,
} from './endpoints';
export type {
	BuilderioEndpointInputs,
	BuilderioEndpointOutputs,
	BuilderioJsonValue,
	BuilderioOperationId,
} from './endpoints/types';
export {
	BuilderioEndpointInputSchemas,
	BuilderioEndpointOutputSchemas,
} from './endpoints/types';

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
import type { FellowAuthOptions } from './auth';
import { fellowAccountFields, requestSubdomain, subdomainFor } from './auth';
import { tryGetStoredKey } from './client';
import {
	fellowEndpointSchemas,
	fellowEndpointsNested,
	fellowEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	FellowEndpointInputs,
	FellowEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { FellowSchema } from './schema';
import {
	fellowWebhookSchemas,
	fellowWebhooksNested,
	matchFellowWebhook,
} from './webhooks';

export type FellowPluginOptions = FellowAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/**
	 * A Fellow API key, from User Settings > Developer tools (shown once when
	 * created), for the default tenant. Other tenants use their stored key.
	 */
	key?: string;
	/**
	 * The secrets (`whsec_...`, returned once by webhooks.create) of the default
	 * tenant's Fellow webhooks: a list, or one string with the secrets separated
	 * by commas or spaces. Other tenants store theirs as their account's
	 * `webhook_signature`, in the same form.
	 */
	webhookSecret?: string | readonly string[];
	hooks?: InternalFellowPlugin['hooks'];
	webhookHooks?: InternalFellowPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof fellowEndpointsNested>;
};

/**
 * One API key per connected account, sent in the `X-API-KEY` header, plus the
 * account's workspace subdomain. Declaring `account: ['subdomain']` generates
 * `ctx.keys.get_subdomain()`.
 */
export const fellowAuthConfig = {
	api_key: { account: fellowAccountFields },
} as const satisfies PluginAuthConfig;

export type FellowContext = CorsairPluginContext<
	typeof FellowSchema,
	FellowPluginOptions,
	undefined,
	typeof fellowAuthConfig
>;

export type FellowKeyBuilderContext = KeyBuilderContext<
	FellowPluginOptions,
	typeof fellowAuthConfig
>;

export type FellowBoundEndpoints = BindEndpoints<typeof fellowEndpointsNested>;

export type FellowEndpoints = {
	[Id in keyof FellowEndpointOutputs]: CorsairEndpoint<
		FellowContext,
		FellowEndpointInputs[Id],
		FellowEndpointOutputs[Id]
	>;
};

export { fellowEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const fellowEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof fellowEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseFellowPlugin<T extends FellowPluginOptions> = CorsairPlugin<
	'fellow',
	typeof FellowSchema,
	typeof fellowEndpointsNested,
	typeof fellowWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof fellowAuthConfig
>;

export type InternalFellowPlugin = BaseFellowPlugin<FellowPluginOptions>;

export type ExternalFellowPlugin<T extends FellowPluginOptions> =
	BaseFellowPlugin<T>;

export function fellow<const T extends FellowPluginOptions>(
	// Safe: every FellowPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: FellowPluginOptions & T = {} as FellowPluginOptions & T,
): ExternalFellowPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'fellow',
		schema: FellowSchema,
		options: options,
		hooks: options.hooks,
		endpoints: fellowEndpointsNested,
		webhooks: fellowWebhooksNested,
		webhookSchemas: fellowWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: fellowAuthConfig,
		endpointMeta: fellowEndpointMeta,
		endpointSchemas: fellowEndpointSchemas,
		pluginWebhookMatcher: matchFellowWebhook,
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
		keyBuilder: async (ctx: FellowKeyBuilderContext, source) => {
			// The key, subdomain and webhookSecret options are the default tenant's;
			// another tenant uses what its own connection stored.
			const local = ctx.tenantId === 'default' ? options : undefined;
			if (source === 'webhook') {
				const secrets = local?.webhookSecret;
				if (secrets !== undefined) {
					return typeof secrets === 'string' ? secrets : secrets.join(',');
				}
				return (
					(await tryGetStoredKey(() =>
						ctx.keys?.get_webhook_signature
							? ctx.keys.get_webhook_signature()
							: Promise.resolve(undefined),
					)) ?? ''
				);
			}
			if (source !== 'endpoint') return '';
			// An empty key option means none: the stored key is used.
			const optionKey = local?.key || undefined;
			const [subdomain, storedKey] = await Promise.all([
				subdomainFor(ctx),
				optionKey ? undefined : tryGetStoredKey(() => ctx.keys?.get_api_key()),
			]);
			const key = optionKey ?? storedKey;
			// No key or subdomain: AuthMissingError makes core ask the tenant to connect.
			if (!key || !subdomain) throw new AuthMissingError('fellow', 'api_key');
			// Core copies this per-call context into the endpoint and any retry.
			Object.assign(ctx, { [requestSubdomain]: subdomain });
			return key;
		},
	} satisfies InternalFellowPlugin;
}

export { fellowOrigin } from './auth';
export {
	createFellowOperation,
	FELLOW_OPERATION_IDS,
	getFellowInputSchema,
	getFellowOutputSchema,
} from './endpoints';
export type {
	FellowEndpointInputs,
	FellowEndpointOutputs,
	FellowJsonValue,
	FellowOperationId,
} from './endpoints/types';
export {
	FellowEndpointInputSchemas,
	FellowEndpointOutputSchemas,
} from './endpoints/types';
export {
	FellowActionItemAssignedSchema,
	FellowActionItemCompletedSchema,
	FellowAiNoteGeneratedSchema,
	FellowAiNoteSharedToChannelSchema,
	FellowChallengeResponseSchema,
	FellowUrlVerificationSchema,
	fellowWebhookEvents,
	fellowWebhookSchemas,
	fellowWebhooksNested,
	matchFellowWebhook,
	secretsOf,
	verifyFellowSignature,
} from './webhooks';

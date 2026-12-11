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
import type { SharefileBoundKeySnapshot } from './client';
import { sharefileBoundKeyMatches, tryGetStoredKey } from './client';
import {
	sharefileEndpointMeta as generatedEndpointMeta,
	sharefileEndpointSchemas,
	sharefileEndpointsNested,
} from './endpoints/catalog';
import type {
	SharefileEndpointInputs,
	SharefileEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SharefileSchema } from './schema';
import {
	guardSharefileHooks,
	matchSharefileTenant,
	matchSharefileWebhook,
	sharefileWebhookSchemas,
	sharefileWebhooks,
} from './webhooks';

export type SharefilePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A ShareFile OAuth access token obtained for the connected ShareFile account. */
	key?: string;
	/** HTTPS API origin of the default ShareFile account. */
	apiOrigin?: string;
	hooks?: InternalSharefilePlugin['hooks'];
	webhookHooks?: InternalSharefilePlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof sharefileEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const sharefileAuthConfig = {
	api_key: {
		account: [
			'api_origin',
			'subscription_id',
			'account_id',
			'secondary_webhook_signature',
		] as const,
	},
} as const satisfies PluginAuthConfig;

export type SharefileContext = CorsairPluginContext<
	typeof SharefileSchema,
	SharefilePluginOptions,
	undefined,
	typeof sharefileAuthConfig
> &
	SharefileBoundKeySnapshot;

export type SharefileKeyBuilderContext = KeyBuilderContext<
	SharefilePluginOptions,
	typeof sharefileAuthConfig
>;

export type SharefileBoundEndpoints = BindEndpoints<
	typeof sharefileEndpointsNested
>;

export type SharefileEndpoints = {
	[Id in keyof SharefileEndpointOutputs]: CorsairEndpoint<
		SharefileContext,
		SharefileEndpointInputs[Id],
		SharefileEndpointOutputs[Id]
	>;
};

export { sharefileEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const sharefileEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof sharefileEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseSharefilePlugin<T extends SharefilePluginOptions> =
	CorsairPlugin<
		'sharefile',
		typeof SharefileSchema,
		typeof sharefileEndpointsNested,
		typeof sharefileWebhooks,
		T,
		typeof defaultAuthType,
		typeof sharefileAuthConfig
	>;

export type InternalSharefilePlugin =
	BaseSharefilePlugin<SharefilePluginOptions>;

export type ExternalSharefilePlugin<T extends SharefilePluginOptions> =
	BaseSharefilePlugin<T>;

export function sharefile<const T extends SharefilePluginOptions>(
	// Safe: every SharefilePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: SharefilePluginOptions & T = {} as SharefilePluginOptions &
		T,
): ExternalSharefilePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'sharefile',
		schema: SharefileSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks
			? guardSharefileHooks(options.webhookHooks)
			: undefined,
		endpoints: sharefileEndpointsNested,
		webhooks: sharefileWebhooks,
		webhookSchemas: sharefileWebhookSchemas,
		authConfig: sharefileAuthConfig,
		endpointMeta: sharefileEndpointMeta,
		endpointSchemas: sharefileEndpointSchemas,
		pluginWebhookMatcher: matchSharefileWebhook,
		pluginTenantWebhookMatcher: matchSharefileTenant,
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
		keyBuilder: async (ctx: SharefileKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const [subscriptionId, accountId, primary, secondary] =
					await Promise.all([
						tryGetStoredKey(() => ctx.keys?.get_subscription_id?.()),
						tryGetStoredKey(() => ctx.keys?.get_account_id?.()),
						tryGetStoredKey(() => ctx.keys?.get_webhook_signature?.()),
						tryGetStoredKey(() =>
							ctx.keys?.get_secondary_webhook_signature?.(),
						),
					]);
				return subscriptionId && accountId && (primary || secondary)
					? JSON.stringify({ subscriptionId, accountId, primary, secondary })
					: '';
			}
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const selectedKey =
				storedKey ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!selectedKey) throw new AuthMissingError('sharefile', 'api_key');
			Object.assign(ctx, {
				[sharefileBoundKeyMatches]: (current: string | undefined) =>
					current === selectedKey,
			});
			return selectedKey;
		},
	} satisfies InternalSharefilePlugin;
}

export {
	createSharefileOperation,
	getSharefileInputSchema,
	getSharefileOutputSchema,
	SHAREFILE_OPERATION_IDS,
} from './endpoints';
export type {
	SharefileEndpointInputs,
	SharefileEndpointOutputs,
	SharefileJsonValue,
	SharefileOperationId,
} from './endpoints/types';
export {
	SharefileEndpointInputSchemas,
	SharefileEndpointOutputSchemas,
} from './endpoints/types';

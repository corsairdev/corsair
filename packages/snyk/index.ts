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
import { SNYK_DEFAULT_REGION, snykRegion, tryGetStoredKey } from './client';
import {
	snykEndpointMeta as generatedEndpointMeta,
	snykEndpointSchemas,
	snykEndpointsNested,
} from './endpoints/catalog';
import type {
	SnykEndpointInputs,
	SnykEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SnykSchema } from './schema';
import {
	matchSnykTenantWebhook,
	matchSnykWebhook,
	snykWebhookSchemas,
	snykWebhooks,
} from './webhooks';

export type SnykPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/**
	 * A Snyk API token: a personal token (Account settings > API token) or a
	 * service account's token. Sent as `Authorization: token <key>`. Default
	 * tenant only; every other tenant uses its stored `api_key`.
	 */
	key?: string;
	/**
	 * The Snyk region of the `key` option: `SNYK-US-01` (api.snyk.io, the
	 * default), `SNYK-US-02`, `SNYK-EU-01` or `SNYK-AU-01`. Default tenant only.
	 * A stored api_key goes with the stored `region` instead, so a token is
	 * never sent to another region's host.
	 */
	region?: string;
	/**
	 * The secret the Snyk webhooks were created with (webhooks.create
	 * `secret`); several, one per webhook, separated by whitespace. Left out,
	 * the plugin reads the account's stored webhook_signature. Default tenant
	 * only.
	 */
	webhookSecret?: string;
	hooks?: InternalSnykPlugin['hooks'];
	webhookHooks?: InternalSnykPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof snykEndpointsNested>;
};

/**
 * One Snyk API token per connected account, plus the account's `region`
 * (SNYK-US-01 when none is stored), the `org_id` of the organization whose
 * webhooks it receives (snapshot deliveries name their organization) and the
 * secret its webhooks were created with (`webhook_signature`).
 */
export const snykAuthConfig = {
	api_key: {
		account: ['webhook_signature', 'region', 'org_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type SnykContext = CorsairPluginContext<
	typeof SnykSchema,
	SnykPluginOptions,
	undefined,
	typeof snykAuthConfig
>;

export type SnykKeyBuilderContext = KeyBuilderContext<
	SnykPluginOptions,
	typeof snykAuthConfig
>;

export type SnykBoundEndpoints = BindEndpoints<typeof snykEndpointsNested>;

export type SnykEndpoints = {
	[Id in keyof SnykEndpointOutputs]: CorsairEndpoint<
		SnykContext,
		SnykEndpointInputs[Id],
		SnykEndpointOutputs[Id]
	>;
};

export { snykEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const snykEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof snykEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseSnykPlugin<T extends SnykPluginOptions> = CorsairPlugin<
	'snyk',
	typeof SnykSchema,
	typeof snykEndpointsNested,
	typeof snykWebhooks,
	T,
	typeof defaultAuthType,
	typeof snykAuthConfig
>;

export type InternalSnykPlugin = BaseSnykPlugin<SnykPluginOptions>;

export type ExternalSnykPlugin<T extends SnykPluginOptions> = BaseSnykPlugin<T>;

export function snyk<const T extends SnykPluginOptions>(
	// Safe: every SnykPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: SnykPluginOptions & T = {} as SnykPluginOptions & T,
): ExternalSnykPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'snyk',
		schema: SnykSchema,
		options: options,
		hooks: options.hooks,
		endpoints: snykEndpointsNested,
		webhooks: snykWebhooks,
		webhookSchemas: snykWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: snykAuthConfig,
		endpointMeta: snykEndpointMeta,
		endpointSchemas: snykEndpointSchemas,
		pluginWebhookMatcher: matchSnykWebhook,
		pluginTenantWebhookMatcher: matchSnykTenantWebhook,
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
		keyBuilder: async (ctx: SnykKeyBuilderContext, source) => {
			// Plugin options belong to the default tenant; every other tenant uses
			// its own stored values.
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source === 'webhook') {
				if (local?.webhookSecret) return local.webhookSecret;
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				if (!secret?.trim()) {
					throw new AuthMissingError('snyk', 'webhook_signature');
				}
				return secret;
			}
			if (source !== 'endpoint') return '';
			// The token and its region travel together as one value, so the
			// transport never resolves them separately. Both come from the same
			// place: the `key` option with the `region` option, a stored key with
			// the stored region. A token sent to another region's host is refused.
			const bind = (key: string, region: string | null | undefined) =>
				JSON.stringify({
					key,
					region: region ? snykRegion(region) : SNYK_DEFAULT_REGION,
				});
			if (local?.key) return bind(local.key, local.region);
			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('snyk', 'api_key');
			return bind(
				storedKey,
				await tryGetStoredKey(() => ctx.keys?.get_region?.()),
			);
		},
	} satisfies InternalSnykPlugin;
}

export type { SnykRegion } from './client';
export { SNYK_REGION_HOSTS, snykRegion } from './client';
export {
	createSnykOperation,
	getSnykInputSchema,
	getSnykOutputSchema,
	SNYK_OPERATION_IDS,
} from './endpoints';
export type {
	SnykEndpointInputs,
	SnykEndpointOutputs,
	SnykJsonValue,
	SnykOperationId,
} from './endpoints/types';
export {
	SnykEndpointInputSchemas,
	SnykEndpointOutputSchemas,
} from './endpoints/types';
export type {
	SnykPingPayload,
	SnykProjectSnapshotPayload,
} from './webhooks';
export {
	snykEventOf,
	snykWebhookSchemas,
	snykWebhooks,
	verifySnykSignature,
} from './webhooks';

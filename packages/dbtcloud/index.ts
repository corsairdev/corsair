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
import {
	DBTCLOUD_API_BASE,
	dbtcloudAccessUrl,
	tryGetStoredKey,
} from './client';
import {
	dbtcloudEndpointSchemas,
	dbtcloudEndpointsNested,
	dbtcloudEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	DbtcloudEndpointInputs,
	DbtcloudEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { DbtcloudSchema } from './schema';
import {
	dbtcloudWebhookSchemas,
	dbtcloudWebhooks,
	matchDbtcloudTenantWebhook,
	matchDbtcloudWebhook,
} from './webhooks';

export type DbtcloudPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/**
	 * A dbt Cloud service account token or personal access token, sent as
	 * `Authorization: Bearer <key>`. Default tenant only; every other tenant
	 * uses its stored `api_key`.
	 */
	key?: string;
	/**
	 * The account's access URL (Account settings > Access URLs): cloud.getdbt.com,
	 * emea.dbt.com, au.dbt.com, a cell host such as https://ab123.us1.dbt.com, or
	 * a single-tenant vanity host under getdbt.com. Default tenant only, and only
	 * with `key`; a stored key uses its stored `access_url` (or
	 * cloud.getdbt.com), never this one.
	 */
	accessUrl?: string;
	/**
	 * The `hmac_secret` dbt Cloud returned when the webhook was created
	 * (webhooks.create), used whole. Left out, the plugin reads the account's
	 * stored webhook_signature. Default tenant only.
	 */
	webhookSecret?: string;
	hooks?: InternalDbtcloudPlugin['hooks'];
	webhookHooks?: InternalDbtcloudPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof dbtcloudEndpointsNested>;
};

/**
 * One dbt Cloud token per connected account, plus the account's
 * `access_url` (cloud.getdbt.com when none is stored), its numeric
 * `account_id` (webhook deliveries name it, which routes them to this
 * account) and the `hmac_secret` its webhook was created with
 * (`webhook_signature`).
 */
export const dbtcloudAuthConfig = {
	api_key: {
		account: ['access_url', 'account_id', 'webhook_signature'] as const,
	},
} as const satisfies PluginAuthConfig;

export type DbtcloudContext = CorsairPluginContext<
	typeof DbtcloudSchema,
	DbtcloudPluginOptions,
	undefined,
	typeof dbtcloudAuthConfig
>;

export type DbtcloudKeyBuilderContext = KeyBuilderContext<
	DbtcloudPluginOptions,
	typeof dbtcloudAuthConfig
>;

export type DbtcloudBoundEndpoints = BindEndpoints<
	typeof dbtcloudEndpointsNested
>;

export type DbtcloudEndpoints = {
	[Id in keyof DbtcloudEndpointOutputs]: CorsairEndpoint<
		DbtcloudContext,
		DbtcloudEndpointInputs[Id],
		DbtcloudEndpointOutputs[Id]
	>;
};

export { dbtcloudEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const dbtcloudEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof dbtcloudEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseDbtcloudPlugin<T extends DbtcloudPluginOptions> = CorsairPlugin<
	'dbtcloud',
	typeof DbtcloudSchema,
	typeof dbtcloudEndpointsNested,
	typeof dbtcloudWebhooks,
	T,
	typeof defaultAuthType,
	typeof dbtcloudAuthConfig
>;

export type InternalDbtcloudPlugin = BaseDbtcloudPlugin<DbtcloudPluginOptions>;

export type ExternalDbtcloudPlugin<T extends DbtcloudPluginOptions> =
	BaseDbtcloudPlugin<T>;

export function dbtcloud<const T extends DbtcloudPluginOptions>(
	// Safe: every DbtcloudPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: DbtcloudPluginOptions & T = {} as DbtcloudPluginOptions & T,
): ExternalDbtcloudPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'dbtcloud',
		schema: DbtcloudSchema,
		options: options,
		hooks: options.hooks,
		endpoints: dbtcloudEndpointsNested,
		webhooks: dbtcloudWebhooks,
		webhookSchemas: dbtcloudWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: dbtcloudAuthConfig,
		endpointMeta: dbtcloudEndpointMeta,
		endpointSchemas: dbtcloudEndpointSchemas,
		pluginWebhookMatcher: matchDbtcloudWebhook,
		pluginTenantWebhookMatcher: matchDbtcloudTenantWebhook,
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
		keyBuilder: async (ctx: DbtcloudKeyBuilderContext, source) => {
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
					throw new AuthMissingError('dbtcloud', 'webhook_signature');
				}
				return secret;
			}
			if (source !== 'endpoint') return '';
			// The token and its access URL travel together as one value, so the
			// transport never resolves them separately. An option key goes with
			// the option access URL only; a stored key with the stored one.
			const bind = (key: string, accessUrl: string | undefined) =>
				accessUrl
					? JSON.stringify({ key, accessUrl: dbtcloudAccessUrl(accessUrl) })
					: key;
			if (local?.key) return bind(local.key, local.accessUrl);
			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('dbtcloud', 'api_key');
			const storedUrl = await tryGetStoredKey(() =>
				ctx.keys?.get_access_url?.(),
			);
			// A stored key goes with its stored URL, else cloud.getdbt.com: never
			// the option's host.
			return bind(storedKey, storedUrl || DBTCLOUD_API_BASE);
		},
	} satisfies InternalDbtcloudPlugin;
}

export { dbtcloudAccessUrl } from './client';
export {
	createDbtcloudOperation,
	DBTCLOUD_OPERATION_IDS,
	getDbtcloudInputSchema,
	getDbtcloudOutputSchema,
} from './endpoints';
export type {
	DbtcloudEndpointInputs,
	DbtcloudEndpointOutputs,
	DbtcloudJsonValue,
	DbtcloudOperationId,
} from './endpoints/types';
export {
	DbtcloudEndpointInputSchemas,
	DbtcloudEndpointOutputSchemas,
} from './endpoints/types';
export { dbtcloudSecretFieldsOf } from './secrets';
export type {
	DbtcloudJobRunCompletedPayload,
	DbtcloudJobRunErroredPayload,
	DbtcloudJobRunStartedPayload,
} from './webhooks';
export {
	dbtcloudEventOf,
	dbtcloudWebhookSchemas,
	dbtcloudWebhooks,
	verifyDbtcloudSignature,
} from './webhooks';

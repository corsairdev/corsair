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
	espocrmEndpointSchemas,
	espocrmEndpointsNested,
	espocrmEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	EspoCrmEndpointInputs,
	EspoCrmEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { EspoCrmSchema } from './schema';
import {
	espoCrmWebhookSchemas,
	espoCrmWebhooks,
	matchEspoCrm,
	matchEspoCrmTenant,
} from './webhooks';

type AfterHooks<T> = {
	[K in keyof T]?: 'after' extends keyof NonNullable<T[K]>
		? Pick<NonNullable<T[K]>, 'after'>
		: AfterHooks<NonNullable<T[K]>>;
};

export type EspoCrmPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Create an API User and use its API key. An HMAC API User also requires its stored secret. */
	key?: string;
	webhookHooks?: AfterHooks<NonNullable<InternalEspoCrmPlugin['webhookHooks']>>;
	/**
	 * Override the EspoCRM API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalEspoCrmPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof espocrmEndpointsNested>;
};

/** One API key per connected account, sent in the `X-Api-Key` header. */
export const espocrmAuthConfig = {
	api_key: {
		account: [
			'base_url',
			'hmac_secret',
			'webhook_route',
			'webhook_secrets',
		] as const,
	},
} as const satisfies PluginAuthConfig;

export type EspoCrmContext = CorsairPluginContext<
	typeof EspoCrmSchema,
	EspoCrmPluginOptions,
	undefined,
	typeof espocrmAuthConfig
>;

export type EspoCrmKeyBuilderContext = KeyBuilderContext<
	EspoCrmPluginOptions,
	typeof espocrmAuthConfig
>;

export type EspoCrmBoundEndpoints = BindEndpoints<
	typeof espocrmEndpointsNested
>;

export type EspoCrmEndpoints = {
	[Id in keyof EspoCrmEndpointOutputs]: CorsairEndpoint<
		EspoCrmContext,
		EspoCrmEndpointInputs[Id],
		EspoCrmEndpointOutputs[Id]
	>;
};

export { espocrmEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const espocrmEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof espocrmEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseEspoCrmPlugin<T extends EspoCrmPluginOptions> = CorsairPlugin<
	'espocrm',
	typeof EspoCrmSchema,
	typeof espocrmEndpointsNested,
	typeof espoCrmWebhooks,
	T,
	typeof defaultAuthType,
	typeof espocrmAuthConfig
>;

export type InternalEspoCrmPlugin = BaseEspoCrmPlugin<EspoCrmPluginOptions>;

export type ExternalEspoCrmPlugin<T extends EspoCrmPluginOptions> =
	BaseEspoCrmPlugin<T>;

export function espocrm<const T extends EspoCrmPluginOptions>(
	// Safe: every EspoCrmPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: EspoCrmPluginOptions & T = {} as EspoCrmPluginOptions & T,
): ExternalEspoCrmPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'espocrm',
		schema: EspoCrmSchema,
		options: options,
		hooks: options.hooks,
		endpoints: espocrmEndpointsNested,
		webhooks: espoCrmWebhooks,
		// Invoke caller hooks only after the handler authenticates a delivery.
		webhookHooks: {
			records: {
				changed: { after: options.webhookHooks?.records?.changed?.after },
			},
		},
		webhookSchemas: espoCrmWebhookSchemas,
		authConfig: espocrmAuthConfig,
		endpointMeta: espocrmEndpointMeta,
		endpointSchemas: espocrmEndpointSchemas,
		pluginWebhookMatcher: matchEspoCrm,
		pluginTenantWebhookMatcher: matchEspoCrmTenant,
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
		keyBuilder: async (ctx: EspoCrmKeyBuilderContext, source) => {
			const isDefault = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				const [route, secrets] = await Promise.all([
					tryGetStoredKey(() => ctx.keys?.get_webhook_route()),
					tryGetStoredKey(() => ctx.keys?.get_webhook_secrets()),
				]);
				return JSON.stringify({ route, secrets });
			}
			if (source !== 'endpoint') return '';
			const [storedBase, storedKey, secret] = await Promise.all([
				tryGetStoredKey(() => ctx.keys?.get_base_url()),
				tryGetStoredKey(() => ctx.keys?.get_api_key()),
				tryGetStoredKey(() => ctx.keys?.get_hmac_secret()),
			]);
			if (storedKey && storedBase) {
				return JSON.stringify({
					token: storedKey,
					baseUrl: storedBase,
					secret,
				});
			}
			if (
				!storedKey &&
				!storedBase &&
				!secret &&
				isDefault &&
				options.key &&
				options.baseUrl
			) {
				return JSON.stringify({ token: options.key, baseUrl: options.baseUrl });
			}
			throw new AuthMissingError('espocrm', 'api_key');
		},
	} satisfies InternalEspoCrmPlugin;
}

export {
	createEspoCrmOperation,
	ESPOCRM_OPERATION_IDS,
	getEspoCrmInputSchema,
	getEspoCrmOutputSchema,
} from './endpoints';
export type {
	EspoCrmEndpointInputs,
	EspoCrmEndpointOutputs,
	EspoCrmJsonValue,
	EspoCrmOperationId,
} from './endpoints/types';
export {
	EspoCrmEndpointInputSchemas,
	EspoCrmEndpointOutputSchemas,
} from './endpoints/types';

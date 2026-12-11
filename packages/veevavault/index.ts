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
import { tryGetStoredKey, vaultOrigin } from './client';
import {
	veevavaultEndpointMeta as generatedEndpointMeta,
	veevavaultEndpointSchemas,
	veevavaultEndpointsNested,
} from './endpoints/catalog';
import type {
	VeevaVaultEndpointInputs,
	VeevaVaultEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { VeevaVaultSchema } from './schema';
import {
	matchSpark,
	veevavaultWebhookSchemas,
	veevavaultWebhooks,
} from './webhooks';

type VeevaVaultEventHooks = NonNullable<
	NonNullable<InternalVeevaVaultPlugin['webhookHooks']>['events']
>;

export type VeevaVaultPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Veeva Vault API access token issued for the connected Vault. */
	key?: string;
	/** The DNS name of the connected Vault. */
	domain?: string;
	/** The full HTTPS Spark callback URL registered with Vault. */
	callbackUrl?: string;
	/** Runs after the provider callback is authenticated. */
	webhookHooks?: {
		events?: {
			[Name in keyof VeevaVaultEventHooks]?: Pick<
				NonNullable<VeevaVaultEventHooks[Name]>,
				'after'
			>;
		};
	};
	hooks?: InternalVeevaVaultPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof veevavaultEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const veevavaultAuthConfig = {
	api_key: { account: ['vault_domain', 'spark_callback_url'] as const },
} as const satisfies PluginAuthConfig;

export type VeevaVaultContext = CorsairPluginContext<
	typeof VeevaVaultSchema,
	VeevaVaultPluginOptions,
	undefined,
	typeof veevavaultAuthConfig
>;

export type VeevaVaultKeyBuilderContext = KeyBuilderContext<
	VeevaVaultPluginOptions,
	typeof veevavaultAuthConfig
>;

export type VeevaVaultBoundEndpoints = BindEndpoints<
	typeof veevavaultEndpointsNested
>;

export type VeevaVaultEndpoints = {
	[Id in keyof VeevaVaultEndpointOutputs]: CorsairEndpoint<
		VeevaVaultContext,
		VeevaVaultEndpointInputs[Id],
		VeevaVaultEndpointOutputs[Id]
	>;
};

export { veevavaultEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const veevavaultEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof veevavaultEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseVeevaVaultPlugin<T extends VeevaVaultPluginOptions> =
	CorsairPlugin<
		'veevavault',
		typeof VeevaVaultSchema,
		typeof veevavaultEndpointsNested,
		typeof veevavaultWebhooks,
		T,
		typeof defaultAuthType,
		typeof veevavaultAuthConfig
	>;

export type InternalVeevaVaultPlugin =
	BaseVeevaVaultPlugin<VeevaVaultPluginOptions>;

export type ExternalVeevaVaultPlugin<T extends VeevaVaultPluginOptions> =
	BaseVeevaVaultPlugin<T>;

export function veevavault<const T extends VeevaVaultPluginOptions>(
	// Safe: every VeevaVaultPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: VeevaVaultPluginOptions & T = {} as VeevaVaultPluginOptions &
		T,
): ExternalVeevaVaultPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'veevavault',
		schema: VeevaVaultSchema,
		options: options,
		hooks: options.hooks,
		endpoints: veevavaultEndpointsNested,
		webhooks: veevavaultWebhooks,
		webhookSchemas: veevavaultWebhookSchemas,
		webhookHooks: {
			events: Object.fromEntries(
				Object.entries(options.webhookHooks?.events ?? {}).map(
					([name, hooks]) => [name, { after: hooks?.after }],
				),
			),
		},
		authConfig: veevavaultAuthConfig,
		endpointMeta: veevavaultEndpointMeta,
		endpointSchemas: veevavaultEndpointSchemas,
		pluginWebhookMatcher: matchSpark,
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
		keyBuilder: async (ctx: VeevaVaultKeyBuilderContext, source) => {
			const defaultTenant = (ctx.tenantId ?? 'default') === 'default';
			const storedDomain = await tryGetStoredKey(() =>
				ctx.keys?.get_vault_domain(),
			);
			const defaultDomain = defaultTenant ? options.domain?.trim() : undefined;
			if (source === 'webhook') {
				const domainValue = storedDomain || defaultDomain;
				const stored = await tryGetStoredKey(() =>
					ctx.keys?.get_spark_callback_url(),
				);
				const callbackUrl =
					stored || (defaultTenant ? options.callbackUrl?.trim() : undefined);
				if (!domainValue || !callbackUrl || !callbackUrl.startsWith('https://'))
					return '';
				const domain = new URL(vaultOrigin(domainValue)).hostname;
				return JSON.stringify({ domain, callbackUrl });
			}
			const storedToken = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			// A pre-issued bearer token is valid for one Vault. Keep its hostname
			// in the same credential source so a partial update cannot send it elsewhere.
			const hasStoredCredentials = Boolean(storedToken || storedDomain);
			const domain = hasStoredCredentials ? storedDomain : defaultDomain;
			const token = (
				hasStoredCredentials
					? storedToken
					: defaultTenant
						? options.key?.trim()
						: undefined
			)
				?.replace(/^Bearer\s+/i, '')
				.trim();
			if (!domain || !token)
				throw new AuthMissingError('veevavault', 'api_key');
			return JSON.stringify({
				token,
				domain: new URL(vaultOrigin(domain)).hostname,
			});
		},
	} satisfies InternalVeevaVaultPlugin;
}

export {
	createVeevaVaultOperation,
	getVeevaVaultInputSchema,
	getVeevaVaultOutputSchema,
	VEEVAVAULT_OPERATION_IDS,
} from './endpoints';
export type {
	VeevaVaultEndpointInputs,
	VeevaVaultEndpointOutputs,
	VeevaVaultJsonValue,
	VeevaVaultOperationId,
} from './endpoints/types';
export {
	VeevaVaultEndpointInputSchemas,
	VeevaVaultEndpointOutputSchemas,
} from './endpoints/types';

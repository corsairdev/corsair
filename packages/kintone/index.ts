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
import type { KintoneAuthOptions } from './auth';
import { domainFor, kintoneAccountFields, requestDomain } from './auth';
import { tryGetStoredKey } from './client';
import {
	kintoneEndpointMeta as generatedEndpointMeta,
	kintoneEndpointSchemas,
	kintoneEndpointsNested,
} from './endpoints/catalog';
import type {
	KintoneEndpointInputs,
	KintoneEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { KintoneSchema } from './schema';

export type KintonePluginOptions = KintoneAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/**
	 * A Kintone API token (several comma-separated for a call that reads other
	 * apps), or `login:password` for password authentication. Default tenant only.
	 */
	key?: string;
	hooks?: InternalKintonePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof kintoneEndpointsNested>;
};

/**
 * One key per connected account, sent in `X-Cybozu-API-Token` (an API token)
 * or `X-Cybozu-Authorization` (`login:password`), plus the account's Kintone
 * domain. Declaring `account: ['domain']` generates `ctx.keys.get_domain()`.
 */
export const kintoneAuthConfig = {
	api_key: { account: kintoneAccountFields },
} as const satisfies PluginAuthConfig;

export type KintoneContext = CorsairPluginContext<
	typeof KintoneSchema,
	KintonePluginOptions,
	undefined,
	typeof kintoneAuthConfig
>;

export type KintoneKeyBuilderContext = KeyBuilderContext<
	KintonePluginOptions,
	typeof kintoneAuthConfig
>;

export type KintoneBoundEndpoints = BindEndpoints<
	typeof kintoneEndpointsNested
>;

export type KintoneEndpoints = {
	[Id in keyof KintoneEndpointOutputs]: CorsairEndpoint<
		KintoneContext,
		KintoneEndpointInputs[Id],
		KintoneEndpointOutputs[Id]
	>;
};

export { kintoneEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const kintoneEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof kintoneEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseKintonePlugin<T extends KintonePluginOptions> = CorsairPlugin<
	'kintone',
	typeof KintoneSchema,
	typeof kintoneEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof kintoneAuthConfig
>;

export type InternalKintonePlugin = BaseKintonePlugin<KintonePluginOptions>;

export type ExternalKintonePlugin<T extends KintonePluginOptions> =
	BaseKintonePlugin<T>;

export function kintone<const T extends KintonePluginOptions>(
	// Safe: every KintonePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: KintonePluginOptions & T = {} as KintonePluginOptions & T,
): ExternalKintonePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'kintone',
		schema: KintoneSchema,
		options: options,
		hooks: options.hooks,
		endpoints: kintoneEndpointsNested,
		webhooks: {},
		authConfig: kintoneAuthConfig,
		endpointMeta: kintoneEndpointMeta,
		endpointSchemas: kintoneEndpointSchemas,
		pluginWebhookMatcher: () => false,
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
		keyBuilder: async (ctx: KintoneKeyBuilderContext, source) => {
			// Kintone webhooks carry no signature or secret, so the plugin has none.
			if (source !== 'endpoint') return '';
			const optionKey = ctx.tenantId === 'default' ? options.key : undefined;
			const [domain, storedKey] = await Promise.all([
				domainFor(ctx),
				optionKey ? undefined : tryGetStoredKey(() => ctx.keys?.get_api_key()),
			]);
			const key = optionKey ?? storedKey;
			// No key or domain: AuthMissingError makes core ask the tenant to connect.
			if (!key || !domain) throw new AuthMissingError('kintone', 'api_key');
			// Core copies this per-call context into the endpoint and any retry.
			Object.assign(ctx, { [requestDomain]: domain });
			return key;
		},
	} satisfies InternalKintonePlugin;
}

export {
	createKintoneOperation,
	getKintoneInputSchema,
	getKintoneOutputSchema,
	KINTONE_OPERATION_IDS,
} from './endpoints';
export type {
	KintoneEndpointInputs,
	KintoneEndpointOutputs,
	KintoneJsonValue,
	KintoneOperationId,
} from './endpoints/types';
export {
	KintoneEndpointInputSchemas,
	KintoneEndpointOutputSchemas,
} from './endpoints/types';

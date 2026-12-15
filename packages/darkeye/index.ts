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
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';
import { Breachhouse, HaveIBeenRansom } from './endpoints';
import type {
	DarkEyeEndpointInputs,
	DarkEyeEndpointOutputs,
} from './endpoints/types';
import {
	DarkEyeEndpointInputSchemas,
	DarkEyeEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers, mergeErrorHandlers } from './error-handlers';
import { DarkEyeSchema } from './schema';

/**
 * DarkEye is one vendor with two products that have a public API, and each
 * product issues its own bearer token. HaveIBeenRansom is the primary
 * product, so its token is the base `api_key` credential — the field core
 * reads to report a connection as configured. Breach House is an extra
 * account field on the same auth type. Either key may be left out: an
 * operation whose product has no key fails with `AuthMissingError`, and the
 * other product keeps working.
 */
export const darkeyeAuthConfig = {
	api_key: {
		account: ['breachhouse_api_key'],
	},
} as const satisfies PluginAuthConfig;

export type DarkEyePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/**
	 * HaveIBeenRansom API token, sent as `Authorization: Bearer …` to
	 * `haveibeenransom.com`. Used only when no stored `api_key` exists for
	 * the tenant (see the keyBuilder below), and only for the default
	 * tenant — a named tenant must store its own key.
	 */
	key?: string;
	/**
	 * Breach House API token, sent as `Authorization: Bearer …` to
	 * `breach.house`. Independent of the HaveIBeenRansom token above, and
	 * likewise default-tenant only: stored credentials take precedence.
	 */
	breachhouseKey?: string;
	hooks?: InternalDarkEyePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof darkeyeEndpointsNested>;
};

export type DarkEyeContext = CorsairPluginContext<
	typeof DarkEyeSchema,
	DarkEyePluginOptions,
	undefined,
	typeof darkeyeAuthConfig
>;

export type DarkEyeKeyBuilderContext = KeyBuilderContext<
	DarkEyePluginOptions,
	typeof darkeyeAuthConfig
>;

export type DarkEyeBoundEndpoints = BindEndpoints<
	typeof darkeyeEndpointsNested
>;

type DarkEyeEndpoint<K extends keyof DarkEyeEndpointOutputs> = CorsairEndpoint<
	DarkEyeContext,
	DarkEyeEndpointInputs[K],
	DarkEyeEndpointOutputs[K]
>;

export type DarkEyeEndpoints = {
	haveibeenransomDomainLookup: DarkEyeEndpoint<'haveibeenransomDomainLookup'>;
	breachhouseSearch: DarkEyeEndpoint<'breachhouseSearch'>;
};

const darkeyeEndpointsNested = {
	haveibeenransom: {
		domainLookup: HaveIBeenRansom.domainLookup,
	},
	breachhouse: {
		search: Breachhouse.search,
	},
} as const;

export const darkeyeEndpointSchemas = {
	'haveibeenransom.domainLookup': {
		input: DarkEyeEndpointInputSchemas.haveibeenransomDomainLookup,
		output: DarkEyeEndpointOutputSchemas.haveibeenransomDomainLookup,
	},
	'breachhouse.search': {
		input: DarkEyeEndpointInputSchemas.breachhouseSearch,
		output: DarkEyeEndpointOutputSchemas.breachhouseSearch,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof darkeyeEndpointsNested
>;

const defaultAuthType = 'api_key' as const;

const darkeyeEndpointMeta = {
	'haveibeenransom.domainLookup': {
		riskLevel: 'read',
		description:
			'HaveIBeenRansom: list the ransomware leaks and data breaches that cite a domain, one page (20 sources) at a time, optionally limited to one dataset',
	},
	'breachhouse.search': {
		riskLevel: 'read',
		description:
			'Breach House: free-text search across ransomware victims, breaches, leads and stealer logs, answered per source with a total and results',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof darkeyeEndpointsNested>;

export type BaseDarkEyePlugin<T extends DarkEyePluginOptions> = CorsairPlugin<
	'darkeye',
	typeof DarkEyeSchema,
	typeof darkeyeEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof darkeyeAuthConfig
>;

export type InternalDarkEyePlugin = BaseDarkEyePlugin<DarkEyePluginOptions>;

export type ExternalDarkEyePlugin<T extends DarkEyePluginOptions> =
	BaseDarkEyePlugin<T>;

export function darkeye<const T extends DarkEyePluginOptions>(
	incomingOptions: DarkEyePluginOptions & T = {} as DarkEyePluginOptions & T,
): ExternalDarkEyePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'darkeye',
		authConfig: darkeyeAuthConfig,
		schema: DarkEyeSchema,
		options: options,
		hooks: options.hooks,
		endpoints: darkeyeEndpointsNested,
		webhooks: {},
		endpointMeta: darkeyeEndpointMeta,
		endpointSchemas: darkeyeEndpointSchemas,
		// Neither API sends webhooks, so there is nothing to match.
		pluginWebhookMatcher: () => false,
		errorHandlers: mergeErrorHandlers(errorHandlers, options.errorHandlers),
		keyBuilder: async (ctx: DarkEyeKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';

			// The binder puts the operation being called on the context, and
			// the operation's group is the product: `haveibeenransom.*` spends
			// the HaveIBeenRansom token, `breachhouse.*` the Breach House one.
			// An unknown group falls back to the primary product.
			const group = ctx.meteredOperationId?.split('.')[0] ?? 'haveibeenransom';
			const isBreachHouse = group === 'breachhouse';

			const storedKey = await tryGetStoredKey(async () =>
				isBreachHouse
					? (ctx.keys?.get_breachhouse_api_key?.() ?? null)
					: (ctx.keys?.get_api_key?.() ?? null),
			);
			const configuredKey = isBreachHouse
				? options.breachhouseKey
				: options.key;
			// A key handed to the plugin constructor is the default tenant's:
			// never lend it to an explicitly named tenant, which has to
			// resolve its own stored key.
			const key =
				storedKey || (ctx.tenantId === 'default' ? configuredKey : undefined);

			if (!key?.trim() || /[\r\n\x00]/.test(key)) {
				throw new AuthMissingError('darkeye', 'api_key');
			}
			return key;
		},
	} satisfies InternalDarkEyePlugin;
}

export {
	BREACHHOUSE_API_BASE,
	HAVEIBEENRANSOM_API_BASE,
	makeDarkEyeRequest,
	segment,
	tryGetStoredKey,
} from './client';

export type {
	BreachHouseRecord,
	BreachHouseSearchSection,
	DarkEyeEndpointInputs,
	DarkEyeEndpointOutputs,
	DomainLookupInput,
	DomainLookupResponse,
	HaveIBeenRansomMetadataRecord,
	SearchInput,
	SearchResponse,
} from './endpoints/types';

import type {
	AuthTypes,
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import type { NetapiContext } from './context';
import {
	checkCompromised,
	getDomainRank,
	lookupDomain,
	lookupIp,
} from './endpoints';
import {
	CompromisedCheckInputSchema,
	CompromisedCheckResponseSchema,
	DomainLookupInputSchema,
	DomainLookupResponseSchema,
	DomainRankInputSchema,
	DomainRankResponseSchema,
	IpLookupInputSchema,
	IpLookupResponseSchema,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { NetapiSchema } from './schema';

export type { NetapiContext };

export type NetapiPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalNetapiPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof netapiEndpointsNested>;
};

export type NetapiKeyBuilderContext = KeyBuilderContext<NetapiPluginOptions>;

const netapiEndpointsNested = {
	compromised: { check: checkCompromised },
	domains: { rank: getDomainRank, lookup: lookupDomain },
	ips: { lookup: lookupIp },
} as const;

export type NetapiBoundEndpoints = BindEndpoints<typeof netapiEndpointsNested>;

const netapiWebhooksNested = {} as const;

export const netapiEndpointSchemas = {
	'compromised.check': {
		input: CompromisedCheckInputSchema,
		output: CompromisedCheckResponseSchema,
	},
	'domains.rank': {
		input: DomainRankInputSchema,
		output: DomainRankResponseSchema,
	},
	'domains.lookup': {
		input: DomainLookupInputSchema,
		output: DomainLookupResponseSchema,
	},
	'ips.lookup': {
		input: IpLookupInputSchema,
		output: IpLookupResponseSchema,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof netapiEndpointsNested
>;

const netapiEndpointMeta = {
	'compromised.check': {
		riskLevel: 'read',
		description:
			'Check a domain, host, URL or IPv4 address against the NetAPI compromised domain and IP feeds. No key needed.',
	},
	'domains.rank': {
		riskLevel: 'read',
		description:
			"Read a domain's position in the NetAPI Top 1M and in its TLD. No key needed.",
	},
	'domains.lookup': {
		riskLevel: 'read',
		description:
			'Look up DNS, hosting IP and network, registrar, registration and expiry dates, Top 1M rank and compromised status of a domain. Needs a NetAPI token (a free account gives 50 lookups a day).',
	},
	'ips.lookup': {
		riskLevel: 'read',
		description:
			'List the domains hosted on an IPv4 address (reverse IP) with registrar, dates, rank and compromised status, plus the network and /24. Needs a NetAPI token.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof netapiEndpointsNested>;

// Core's messages for a tenant with no NetAPI account yet (plain Errors, no class to match).
const NO_ACCOUNT = /^(Account not found|No DEK found for account)/;

const defaultAuthType = 'api_key' as const satisfies AuthTypes;

export const netapiAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type BaseNetapiPlugin<T extends NetapiPluginOptions> = CorsairPlugin<
	'netapi',
	typeof NetapiSchema,
	typeof netapiEndpointsNested,
	typeof netapiWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalNetapiPlugin = BaseNetapiPlugin<NetapiPluginOptions>;
export type ExternalNetapiPlugin<T extends NetapiPluginOptions> =
	BaseNetapiPlugin<T>;

export function netapi<const T extends NetapiPluginOptions>(
	incomingOptions: NetapiPluginOptions & T = {} as NetapiPluginOptions & T,
): ExternalNetapiPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'netapi',
		authConfig: netapiAuthConfig,
		schema: NetapiSchema,
		options,
		hooks: options.hooks,
		endpoints: netapiEndpointsNested,
		webhooks: netapiWebhooksNested,
		endpointMeta: netapiEndpointMeta,
		endpointSchemas: netapiEndpointSchemas,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (ctx: NetapiKeyBuilderContext, source) => {
			// The configured key belongs to the default login. Another tenant, or an
			// account named in the call, never borrows it.
			if (
				source === 'endpoint' &&
				options.key &&
				ctx.tenantId === 'default' &&
				!ctx.hasExplicitAccount
			)
				return options.key;
			if (source === 'endpoint' && ctx.authType === 'api_key') {
				// The key is optional: compromised.check and domains.rank answer
				// without one. No stored account or key means "call without a
				// token" (the lookups then raise AuthMissingError); any other
				// failure (database, decryption) is passed on.
				try {
					return (await ctx.keys.get_api_key()) ?? '';
				} catch (error) {
					if (error instanceof Error && NO_ACCOUNT.test(error.message)) {
						return '';
					}
					throw error;
				}
			}
			return '';
		},
	} satisfies InternalNetapiPlugin;
}

export type {
	CompromisedCheckInput,
	CompromisedCheckResponse,
	DomainLookupInput,
	DomainLookupResponse,
	DomainRankInput,
	DomainRankResponse,
	IpLookupInput,
	IpLookupResponse,
} from './endpoints/types';
export {
	NetapiEndpointInputSchemas,
	NetapiEndpointOutputSchemas,
} from './endpoints/types';

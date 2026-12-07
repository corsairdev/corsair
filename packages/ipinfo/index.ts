import type {
	BindEndpoints,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { Account, Asn, Domains, Ip } from './endpoints';
import type {
	IpinfoEndpointInputs,
	IpinfoEndpointOutputs,
} from './endpoints/types';
import {
	IpinfoEndpointInputSchemas,
	IpinfoEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers, mergeErrorHandlers } from './error-handlers';
import { IpinfoSchema } from './schema';

export type IpinfoPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalIpinfoPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof ipinfoEndpointsNested>;
};

export type IpinfoContext = CorsairPluginContext<
	typeof IpinfoSchema,
	IpinfoPluginOptions
>;

export type IpinfoKeyBuilderContext = KeyBuilderContext<IpinfoPluginOptions>;

export type IpinfoBoundEndpoints = BindEndpoints<typeof ipinfoEndpointsNested>;

type IpinfoEndpoint<K extends keyof IpinfoEndpointOutputs> = CorsairEndpoint<
	IpinfoContext,
	IpinfoEndpointInputs[K],
	IpinfoEndpointOutputs[K]
>;

export type IpinfoEndpoints = {
	ipLookup: IpinfoEndpoint<'ipLookup'>;
	ipLookupLite: IpinfoEndpoint<'ipLookupLite'>;
	ipLookupCore: IpinfoEndpoint<'ipLookupCore'>;
	ipBatch: IpinfoEndpoint<'ipBatch'>;
	ipGetResidentialProxy: IpinfoEndpoint<'ipGetResidentialProxy'>;
	asnGet: IpinfoEndpoint<'asnGet'>;
	domainsListHosted: IpinfoEndpoint<'domainsListHosted'>;
	domainsGetRanges: IpinfoEndpoint<'domainsGetRanges'>;
	accountGetQuota: IpinfoEndpoint<'accountGetQuota'>;
};

const ipinfoEndpointsNested = {
	ip: {
		lookup: Ip.lookup,
		lookupLite: Ip.lookupLite,
		lookupCore: Ip.lookupCore,
		batch: Ip.batch,
		getResidentialProxy: Ip.getResidentialProxy,
	},
	asn: {
		get: Asn.get,
	},
	domains: {
		listHosted: Domains.listHosted,
		getRanges: Domains.getRanges,
	},
	account: {
		getQuota: Account.getQuota,
	},
} as const;

export const ipinfoEndpointSchemas = {
	'ip.lookup': {
		input: IpinfoEndpointInputSchemas.ipLookup,
		output: IpinfoEndpointOutputSchemas.ipLookup,
	},
	'ip.lookupLite': {
		input: IpinfoEndpointInputSchemas.ipLookupLite,
		output: IpinfoEndpointOutputSchemas.ipLookupLite,
	},
	'ip.lookupCore': {
		input: IpinfoEndpointInputSchemas.ipLookupCore,
		output: IpinfoEndpointOutputSchemas.ipLookupCore,
	},
	'ip.batch': {
		input: IpinfoEndpointInputSchemas.ipBatch,
		output: IpinfoEndpointOutputSchemas.ipBatch,
	},
	'ip.getResidentialProxy': {
		input: IpinfoEndpointInputSchemas.ipGetResidentialProxy,
		output: IpinfoEndpointOutputSchemas.ipGetResidentialProxy,
	},
	'asn.get': {
		input: IpinfoEndpointInputSchemas.asnGet,
		output: IpinfoEndpointOutputSchemas.asnGet,
	},
	'domains.listHosted': {
		input: IpinfoEndpointInputSchemas.domainsListHosted,
		output: IpinfoEndpointOutputSchemas.domainsListHosted,
	},
	'domains.getRanges': {
		input: IpinfoEndpointInputSchemas.domainsGetRanges,
		output: IpinfoEndpointOutputSchemas.domainsGetRanges,
	},
	'account.getQuota': {
		input: IpinfoEndpointInputSchemas.accountGetQuota,
		output: IpinfoEndpointOutputSchemas.accountGetQuota,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof ipinfoEndpointsNested
>;

const defaultAuthType = 'api_key' as const;

const ipinfoEndpointMeta = {
	'ip.lookup': {
		riskLevel: 'read',
		description:
			'Look up geolocation, hostname, ASN, and plan-enabled metadata for an IPv4/IPv6 address or the caller IP on ipinfo.io',
	},
	'ip.lookupLite': {
		riskLevel: 'read',
		description:
			'Look up country, continent, and ASN data for an IP address or the caller IP using the free unlimited IPinfo Lite API',
	},
	'ip.lookupCore': {
		riskLevel: 'read',
		description:
			'Look up enriched geolocation, ASN, mobile carrier, anonymity, and place data on api.ipinfo.io (Core, Plus, or Max plans)',
	},
	'ip.batch': {
		riskLevel: 'read',
		description:
			'Enrich between 1 and 1,000 IP addresses or IPinfo URL patterns in a single batch request across lookup, lite, or legacy tiers',
	},
	'ip.getResidentialProxy': {
		riskLevel: 'read',
		description:
			'Check whether an IP address is part of a residential, mobile, or datacenter proxy pool with service name and 7-day activity percentage',
	},
	'asn.get': {
		riskLevel: 'read',
		description:
			'Retrieve Autonomous System details including organization, RIR registry, IPv4 and IPv6 prefixes, peers, upstreams, and downstreams',
	},
	'domains.listHosted': {
		riskLevel: 'read',
		description:
			'List domain names hosted on an IP address (reverse IP lookup) with zero-based pagination',
	},
	'domains.getRanges': {
		riskLevel: 'read',
		description:
			'List all IPv4 and IPv6 CIDR ranges assigned to or operated by a company domain',
	},
	'account.getQuota': {
		riskLevel: 'read',
		description:
			'Check daily and monthly API request counts, quota limits, remaining requests, and enabled plan features for the configured token',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof ipinfoEndpointsNested>;

export type BaseIpinfoPlugin<T extends IpinfoPluginOptions> = CorsairPlugin<
	'ipinfo',
	typeof IpinfoSchema,
	typeof ipinfoEndpointsNested,
	{},
	T,
	typeof defaultAuthType
>;

export type InternalIpinfoPlugin = BaseIpinfoPlugin<IpinfoPluginOptions>;

export type ExternalIpinfoPlugin<T extends IpinfoPluginOptions> =
	BaseIpinfoPlugin<T>;

export function ipinfo<const T extends IpinfoPluginOptions>(
	// `{}` satisfies every option, all optional; the cast only adds the caller's
	// literal type T, which TypeScript can't infer for a default value.
	incomingOptions: IpinfoPluginOptions & T = {} as IpinfoPluginOptions & T,
): ExternalIpinfoPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'ipinfo',
		schema: IpinfoSchema,
		options: options,
		hooks: options.hooks,
		endpoints: ipinfoEndpointsNested,
		webhooks: {},
		endpointMeta: ipinfoEndpointMeta,
		endpointSchemas: ipinfoEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: mergeErrorHandlers(errorHandlers, options.errorHandlers),
		keyBuilder: async (ctx: IpinfoKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) {
				return options.key;
			}

			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const res = await ctx.keys.get_api_key();
				if (res) return res;
			}

			throw new AuthMissingError('ipinfo', ctx.authType ?? 'api_key');
		},
	} satisfies InternalIpinfoPlugin;
}

export type { IpinfoHost } from './client';
export { IPINFO_HOSTS, IpinfoAPIError, IpinfoNetworkError } from './client';

export type {
	AccountGetQuotaInput,
	AccountGetQuotaResponse,
	AsnGetInput,
	AsnGetResponse,
	DomainsGetRangesInput,
	DomainsGetRangesResponse,
	DomainsListHostedInput,
	DomainsListHostedResponse,
	IpBatchInput,
	IpBatchResponse,
	IpGetResidentialProxyInput,
	IpGetResidentialProxyResponse,
	IpinfoEndpointInputs,
	IpinfoEndpointOutputs,
	IpinfoPrefix,
	IpLookupCoreInput,
	IpLookupCoreResponse,
	IpLookupInput,
	IpLookupLiteInput,
	IpLookupLiteResponse,
	IpLookupResponse,
} from './endpoints/types';

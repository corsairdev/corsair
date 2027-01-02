import type {
	AuthTypes,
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
import { Account, Domain } from './endpoints';
import type {
	OtiLabsEndpointInputs,
	OtiLabsEndpointOutputs,
} from './endpoints/types';
import {
	OtiLabsEndpointInputSchemas,
	OtiLabsEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { OtiLabsSchema } from './schema';

export type OtiLabsPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** For the default login only. Other tenants and named accounts use their stored key. */
	key?: string;
	hooks?: InternalOtiLabsPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof otiLabsEndpointsNested>;
};

export type OtiLabsContext = CorsairPluginContext<
	typeof OtiLabsSchema,
	OtiLabsPluginOptions
>;

export type OtiLabsKeyBuilderContext = KeyBuilderContext<OtiLabsPluginOptions>;

export type OtiLabsBoundEndpoints = BindEndpoints<
	typeof otiLabsEndpointsNested
>;

type OtiLabsEndpoint<K extends keyof OtiLabsEndpointOutputs> = CorsairEndpoint<
	OtiLabsContext,
	OtiLabsEndpointInputs[K],
	OtiLabsEndpointOutputs[K]
>;

export type OtiLabsEndpoints = {
	domainLookup: OtiLabsEndpoint<'domainLookup'>;
	domainWhois: OtiLabsEndpoint<'domainWhois'>;
	domainDns: OtiLabsEndpoint<'domainDns'>;
	domainSsl: OtiLabsEndpoint<'domainSsl'>;
	domainSubdomains: OtiLabsEndpoint<'domainSubdomains'>;
	domainEmailSecurity: OtiLabsEndpoint<'domainEmailSecurity'>;
	accountUsage: OtiLabsEndpoint<'accountUsage'>;
};

const otiLabsEndpointsNested = {
	domain: {
		lookup: Domain.lookup,
		whois: Domain.whois,
		dns: Domain.dns,
		ssl: Domain.ssl,
		subdomains: Domain.subdomains,
		emailSecurity: Domain.emailSecurity,
	},
	account: {
		usage: Account.usage,
	},
} as const;

/** The API sends no webhooks. */
const otiLabsWebhooksNested = {} as const;

export const otiLabsEndpointSchemas = {
	'domain.lookup': {
		input: OtiLabsEndpointInputSchemas.domainLookup,
		output: OtiLabsEndpointOutputSchemas.domainLookup,
	},
	'domain.whois': {
		input: OtiLabsEndpointInputSchemas.domainWhois,
		output: OtiLabsEndpointOutputSchemas.domainWhois,
	},
	'domain.dns': {
		input: OtiLabsEndpointInputSchemas.domainDns,
		output: OtiLabsEndpointOutputSchemas.domainDns,
	},
	'domain.ssl': {
		input: OtiLabsEndpointInputSchemas.domainSsl,
		output: OtiLabsEndpointOutputSchemas.domainSsl,
	},
	'domain.subdomains': {
		input: OtiLabsEndpointInputSchemas.domainSubdomains,
		output: OtiLabsEndpointOutputSchemas.domainSubdomains,
	},
	'domain.emailSecurity': {
		input: OtiLabsEndpointInputSchemas.domainEmailSecurity,
		output: OtiLabsEndpointOutputSchemas.domainEmailSecurity,
	},
	'account.usage': {
		input: OtiLabsEndpointInputSchemas.accountUsage,
		output: OtiLabsEndpointOutputSchemas.accountUsage,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof otiLabsEndpointsNested
>;

const defaultAuthType = 'api_key' as const satisfies AuthTypes;

// Every domain.* call is a metered read: it uses one lookup on the key, unless
// it fails or the answer holds nothing but an error.
const otiLabsEndpointMeta = {
	'domain.lookup': {
		riskLevel: 'read',
		description:
			"Get a domain's WHOIS registration, DNS records, SSL certificate, subdomains and email security (SPF, DMARC, DKIM) in one call. Uses one lookup.",
	},
	'domain.whois': {
		riskLevel: 'read',
		description:
			"Get a domain's registration from RDAP or WHOIS: registrar, created, updated and expiry dates, nameservers, status, DNSSEC and the registrar's abuse contact. Uses one lookup.",
	},
	'domain.dns': {
		riskLevel: 'read',
		description:
			"Get a domain's A, AAAA, MX, TXT, NS, CAA and SOA records, with the network that announces each address. Uses one lookup.",
	},
	'domain.ssl': {
		riskLevel: 'read',
		description:
			'Read the SSL/TLS certificate a domain serves on port 443: issuer, subject, validity dates, days until expiry and alternative names. Uses one lookup.',
	},
	'domain.subdomains': {
		riskLevel: 'read',
		description:
			"Find a domain's subdomains and which of them resolve now, with their IP address and network. Uses one lookup.",
	},
	'domain.emailSecurity': {
		riskLevel: 'read',
		description:
			"Get a domain's SPF and DMARC records, the DMARC policy that applies, and DKIM keys found on common selectors. Uses one lookup.",
	},
	'account.usage': {
		riskLevel: 'read',
		description:
			'Get the lookups left on the OTI Labs key and its daily usage. Uses no lookup.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof otiLabsEndpointsNested>;

export const otiLabsAuthConfig = {
	api_key: {
		account: [] as const,
	},
} as const satisfies PluginAuthConfig;

export type BaseOtiLabsPlugin<T extends OtiLabsPluginOptions> = CorsairPlugin<
	'otilabs',
	typeof OtiLabsSchema,
	typeof otiLabsEndpointsNested,
	typeof otiLabsWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalOtiLabsPlugin = BaseOtiLabsPlugin<OtiLabsPluginOptions>;

export type ExternalOtiLabsPlugin<T extends OtiLabsPluginOptions> =
	BaseOtiLabsPlugin<T>;

export function otilabs<const T extends OtiLabsPluginOptions>(
	incomingOptions: OtiLabsPluginOptions & T = {} as OtiLabsPluginOptions & T,
): ExternalOtiLabsPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'otilabs',
		authConfig: otiLabsAuthConfig,
		schema: OtiLabsSchema,
		options,
		hooks: options.hooks,
		endpoints: otiLabsEndpointsNested,
		webhooks: otiLabsWebhooksNested,
		endpointMeta: otiLabsEndpointMeta,
		endpointSchemas: otiLabsEndpointSchemas,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: OtiLabsKeyBuilderContext, source) => {
			// The configured key belongs to the default login. Another tenant, or an
			// account named in the call, uses its own stored key or none: its calls
			// must never spend someone else's lookups.
			const isDefaultLogin =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'endpoint') {
				// Without a database there is no key manager.
				const key =
					(isDefaultLogin && options.key) || (await ctx.keys?.get_api_key());
				if (key) return key;
			}
			// Stop here rather than send a call without a key.
			throw new AuthMissingError('otilabs', 'api_key');
		},
	} satisfies InternalOtiLabsPlugin;
}

export type {
	AccountUsageInput,
	AccountUsageResponse,
	DomainDnsInput,
	DomainDnsResponse,
	DomainEmailSecurityInput,
	DomainEmailSecurityResponse,
	DomainLookupInput,
	DomainLookupResponse,
	DomainSslInput,
	DomainSslResponse,
	DomainSubdomainsInput,
	DomainSubdomainsResponse,
	DomainWhoisInput,
	DomainWhoisResponse,
	OtiLabsEndpointInputs,
	OtiLabsEndpointOutputs,
} from './endpoints/types';

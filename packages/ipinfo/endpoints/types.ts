import { isIP } from 'node:net';
import { z } from 'zod';

// Field definitions cross-checked against live probes and IPinfo's official
// OpenAPI specification (https://ipinfo.io/developers/openapi.yaml).

const IpAddressSchema = z.string().refine((value) => isIP(value) !== 0, {
	message: 'Must be a valid IPv4 or IPv6 address',
});

const AsnInputValueSchema = z.union([
	z.number().int().positive(),
	z
		.string()
		.trim()
		.regex(/^(?:AS)?[1-9]\d*$/i, 'Must be an ASN like AS15169 or 15169'),
]);

const DomainInputValueSchema = z
	.string()
	.trim()
	.regex(
		/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i,
		'Must be a valid domain name such as nytimes.com',
	);

export const IPINFO_BATCH_TIERS = ['lookup', 'lite', 'legacy'] as const;
export const IPINFO_DOMAINS_DEFAULT_LIMIT = 100;
export const IPINFO_DOMAINS_MAX_LIMIT = 1000;
/**
 * IPinfo returns at most 1,000 domains per IP across all pages, whatever
 * `total` says (https://ipinfo.io/developers/hosted-domains).
 */
export const IPINFO_DOMAINS_RETRIEVABLE_CAP = 1000;
export const IPINFO_BATCH_MAX_QUERIES = 1000;

// ── Shared sub-schemas ────────────────────────────────────────────────────

export const IpinfoPrefixSchema = z
	.object({
		netblock: z.string(),
		id: z.string().nullish(),
		name: z.string().nullish(),
		country: z.string().nullish(),
		size: z.string().nullish(),
		status: z.string().nullish(),
		domain: z.string().nullish(),
		rpki_status: z.string().nullish(),
	})
	.loose();

export type IpinfoPrefix = z.infer<typeof IpinfoPrefixSchema>;

const IpinfoInlineAsnSchema = z
	.object({
		asn: z.string().nullish(),
		name: z.string().nullish(),
		domain: z.string().nullish(),
		route: z.string().nullish(),
		type: z.string().nullish(),
	})
	.loose();

const IpinfoCompanySchema = z
	.object({
		name: z.string().nullish(),
		domain: z.string().nullish(),
		type: z.string().nullish(),
	})
	.loose();

const IpinfoCarrierSchema = z
	.object({
		name: z.string().nullish(),
		mcc: z.string().nullish(),
		mnc: z.string().nullish(),
	})
	.loose();

const IpinfoPrivacySchema = z
	.object({
		vpn: z.boolean().nullish(),
		proxy: z.boolean().nullish(),
		tor: z.boolean().nullish(),
		relay: z.boolean().nullish(),
		hosting: z.boolean().nullish(),
		service: z.string().nullish(),
		confidence: z.number().nullish(),
		coverage: z.number().nullish(),
		census: z.boolean().nullish(),
		census_ports: z.string().nullish(),
		device_activity: z.boolean().nullish(),
		inferred: z.boolean().nullish(),
		vpn_config: z.boolean().nullish(),
		whois: z.boolean().nullish(),
		first_seen: z.string().nullish(),
		last_seen: z.string().nullish(),
	})
	.loose();

const IpinfoAbuseSchema = z
	.object({
		address: z.string().nullish(),
		country: z.string().nullish(),
		email: z.string().nullish(),
		name: z.string().nullish(),
		network: z.string().nullish(),
		phone: z.string().nullish(),
	})
	.loose();

const IpinfoEmbeddedDomainsSchema = z
	.object({
		ip: z.string().nullish(),
		page: z.number().int().nullish(),
		total: z.number().int().nullish(),
		domains: z.array(z.string()).nullish(),
	})
	.loose();

const IpinfoEmbeddedResproxySchema = z
	.object({
		ip: z.string().nullish(),
		last_seen: z.string().nullish(),
		percent_days_seen: z.number().nullish(),
		service: z.string().nullish(),
	})
	.loose();

// ── ip.lookup (https://ipinfo.io/{ip} or /) ───────────────────────────────

const IpLookupInputSchema = z.object({
	ip: IpAddressSchema.optional().describe(
		"IPv4 or IPv6 address to look up. Omit to look up the caller's own IP address.",
	),
});

export type IpLookupInput = z.input<typeof IpLookupInputSchema>;

const IpLookupResponseSchema = z
	.object({
		ip: z.string(),
		bogon: z.boolean().nullish(),
		anycast: z.boolean().nullish(),
		hostname: z.string().nullish(),
		city: z.string().nullish(),
		region: z.string().nullish(),
		country: z.string().nullish(),
		loc: z.string().nullish(),
		org: z.string().nullish(),
		postal: z.string().nullish(),
		timezone: z.string().nullish(),
		asn: IpinfoInlineAsnSchema.nullish(),
		company: IpinfoCompanySchema.nullish(),
		carrier: IpinfoCarrierSchema.nullish(),
		privacy: IpinfoPrivacySchema.nullish(),
		abuse: IpinfoAbuseSchema.nullish(),
		domains: IpinfoEmbeddedDomainsSchema.nullish(),
		resproxy: IpinfoEmbeddedResproxySchema.nullish(),
		is_anycast: z.boolean().nullish(),
		is_mobile: z.boolean().nullish(),
		is_anonymous: z.boolean().nullish(),
		is_satellite: z.boolean().nullish(),
		is_hosting: z.boolean().nullish(),
	})
	.loose();

export type IpLookupResponse = z.infer<typeof IpLookupResponseSchema>;

// ── ip.lookupLite (https://api.ipinfo.io/lite/{ip} or /lite/me) ───────────

const IpLookupLiteInputSchema = z.object({
	ip: IpAddressSchema.optional().describe(
		"IPv4 or IPv6 address to look up on IPinfo Lite. Omit to look up the caller's own IP.",
	),
});

export type IpLookupLiteInput = z.input<typeof IpLookupLiteInputSchema>;

const IpLookupLiteResponseSchema = z
	.object({
		ip: z.string(),
		bogon: z.boolean().nullish(),
		asn: z.string().nullish(),
		as_name: z.string().nullish(),
		as_domain: z.string().nullish(),
		country_code: z.string().nullish(),
		country: z.string().nullish(),
		continent_code: z.string().nullish(),
		continent: z.string().nullish(),
	})
	.loose();

export type IpLookupLiteResponse = z.infer<typeof IpLookupLiteResponseSchema>;

// ── ip.lookupCore (https://api.ipinfo.io/lookup/{ip} or /lookup/me) ───────

const IpLookupCoreInputSchema = z.object({
	ip: IpAddressSchema.optional().describe(
		"IPv4 or IPv6 address to look up on IPinfo Core, Plus, or Max. Omit to look up the caller's own IP.",
	),
});

export type IpLookupCoreInput = z.input<typeof IpLookupCoreInputSchema>;

const IpinfoCoreGeoSchema = z
	.object({
		city: z.string().nullish(),
		region: z.string().nullish(),
		region_code: z.string().nullish(),
		country: z.string().nullish(),
		country_code: z.string().nullish(),
		continent: z.string().nullish(),
		continent_code: z.string().nullish(),
		latitude: z.number().nullish(),
		longitude: z.number().nullish(),
		timezone: z.string().nullish(),
		postal_code: z.string().nullish(),
		dma_code: z.string().nullish(),
		// Docs show integer in one schema and string in live examples/OpenAPI.
		geoname_id: z.union([z.string(), z.number()]).nullish(),
		radius: z.number().nullish(),
		last_changed: z.string().nullish(),
	})
	.loose();

const IpinfoCoreAsSchema = z
	.object({
		asn: z.string().nullish(),
		name: z.string().nullish(),
		domain: z.string().nullish(),
		type: z.string().nullish(),
		last_changed: z.string().nullish(),
	})
	.loose();

const IpinfoCoreAnonymousSchema = z
	.object({
		name: z.string().nullish(),
		last_seen: z.string().nullish(),
		percent_days_seen: z.number().nullish(),
		is_proxy: z.boolean().nullish(),
		is_relay: z.boolean().nullish(),
		is_tor: z.boolean().nullish(),
		is_vpn: z.boolean().nullish(),
		is_res_proxy: z.boolean().nullish(),
	})
	.loose();

const IpinfoCorePlaceSchema = z
	.object({
		name: z.string().nullish(),
		category: z.string().nullish(),
		ssid: z.string().nullish(),
		latitude: z.number().nullish(),
		longitude: z.number().nullish(),
	})
	.loose();

const IpLookupCoreResponseSchema = z
	.object({
		ip: z.string(),
		bogon: z.boolean().nullish(),
		hostname: z.string().nullish(),
		geo: IpinfoCoreGeoSchema.nullish(),
		as: IpinfoCoreAsSchema.nullish(),
		mobile: IpinfoCarrierSchema.nullish(),
		anonymous: IpinfoCoreAnonymousSchema.nullish(),
		place: IpinfoCorePlaceSchema.nullish(),
		is_place: z.boolean().nullish(),
		is_anonymous: z.boolean().nullish(),
		is_anycast: z.boolean().nullish(),
		is_hosting: z.boolean().nullish(),
		is_mobile: z.boolean().nullish(),
		is_satellite: z.boolean().nullish(),
	})
	.loose();

export type IpLookupCoreResponse = z.infer<typeof IpLookupCoreResponseSchema>;

// ── ip.batch (POST /batch, /batch/lite, or legacy /batch) ─────────────────

const IpBatchInputSchema = z.object({
	queries: z
		.array(z.string().trim().min(1))
		.min(1)
		.max(IPINFO_BATCH_MAX_QUERIES)
		.describe(
			'Between 1 and 1,000 IP addresses or IPinfo URL patterns (for example, "8.8.8.8", "lite/1.1.1.1/country", "AS15169").',
		),
	tier: z
		.enum(IPINFO_BATCH_TIERS)
		.optional()
		.describe(
			'Batch endpoint tier. Defaults to "lookup" (api.ipinfo.io/batch, paid Core/Plus/Max). Use "lite" for free-tier tokens (api.ipinfo.io/batch/lite) or "legacy" for ipinfo.io/batch.',
		),
});

export type IpBatchInput = z.input<typeof IpBatchInputSchema>;

const IpBatchResponseSchema = z.object({
	results: z
		// unknown: batch results are keyed by query and mix lookup, lite and field-only answers.
		.record(z.string(), z.unknown())
		.describe('Map from each submitted query string to its lookup result.'),
	count: z
		.number()
		.int()
		.min(0)
		.describe('Number of entries returned in `results`.'),
});

export type IpBatchResponse = z.infer<typeof IpBatchResponseSchema>;

// ── ip.getResidentialProxy (https://ipinfo.io/resproxy/{ip}) ──────────────

const IpGetResidentialProxyInputSchema = z.object({
	ip: IpAddressSchema.describe(
		'IPv4 or IPv6 address to check for residential proxy activity.',
	),
});

export type IpGetResidentialProxyInput = z.input<
	typeof IpGetResidentialProxyInputSchema
>;

const IpGetResidentialProxyResponseSchema = z
	.object({
		ip: z.string().nullish(),
		last_seen: z.string().nullish(),
		percent_days_seen: z.number().nullish(),
		service: z.string().nullish(),
	})
	.loose();

export type IpGetResidentialProxyResponse = z.infer<
	typeof IpGetResidentialProxyResponseSchema
>;

// ── asn.get (https://ipinfo.io/AS{asn}) ───────────────────────────────────

const AsnGetInputSchema = z.object({
	asn: AsnInputValueSchema.describe(
		'Autonomous System Number, with or without the AS prefix (for example, "AS15169" or 15169).',
	),
});

export type AsnGetInput = z.input<typeof AsnGetInputSchema>;

const AsnGetResponseSchema = z
	.object({
		asn: z.string(),
		name: z.string().nullish(),
		country: z.string().nullish(),
		allocated: z.string().nullish(),
		registry: z.string().nullish(),
		domain: z.string().nullish(),
		num_ips: z.number().int().nullish(),
		route: z.string().nullish(),
		type: z.string().nullish(),
		prefixes: z.array(IpinfoPrefixSchema).nullish(),
		prefixes6: z.array(IpinfoPrefixSchema).nullish(),
		peers: z.array(z.string()).nullish(),
		upstreams: z.array(z.string()).nullish(),
		downstreams: z.array(z.string()).nullish(),
	})
	.loose();

export type AsnGetResponse = z.infer<typeof AsnGetResponseSchema>;

// ── domains.listHosted (https://ipinfo.io/domains/{ip}) ───────────────────

const DomainsListHostedInputSchema = z.object({
	ip: IpAddressSchema.describe(
		'IPv4 or IPv6 address whose hosted domains should be listed.',
	),
	page: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Zero-based page index. Defaults to 0.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(IPINFO_DOMAINS_MAX_LIMIT)
		.optional()
		.describe(
			`Number of domains per page (1 to ${IPINFO_DOMAINS_MAX_LIMIT}). Defaults to ${IPINFO_DOMAINS_DEFAULT_LIMIT}.`,
		),
});

export type DomainsListHostedInput = z.input<
	typeof DomainsListHostedInputSchema
>;

const DomainsListHostedResponseSchema = z
	.object({
		ip: z.string().nullish(),
		page: z.number().int().nullish(),
		total: z.number().int(),
		domains: z.array(z.string()),
		next_page: z
			.number()
			.int()
			.nullable()
			.describe(
				'Next 0-based page index when more hosted domains can be retrieved, or null on the last page. IPinfo returns at most 1,000 domains per IP, so `total` can be larger than what paging reaches.',
			),
	})
	.loose();

export type DomainsListHostedResponse = z.infer<
	typeof DomainsListHostedResponseSchema
>;

// ── domains.getRanges (https://ipinfo.io/ranges/{domain}) ─────────────────

const DomainsGetRangesInputSchema = z.object({
	domain: DomainInputValueSchema.describe(
		'Company domain name whose assigned IP CIDR ranges should be listed (for example, "nytimes.com").',
	),
});

export type DomainsGetRangesInput = z.input<typeof DomainsGetRangesInputSchema>;

const DomainsGetRangesResponseSchema = z
	.object({
		domain: z.string(),
		redirects_to: z.string().nullish(),
		// Docs show an integer while the OpenAPI spec declares a string.
		num_ranges: z.union([z.number().int(), z.string()]).nullish(),
		ranges: z.array(z.string()),
	})
	.loose();

export type DomainsGetRangesResponse = z.infer<
	typeof DomainsGetRangesResponseSchema
>;

// ── account.getQuota (https://ipinfo.io/me) ───────────────────────────────

const AccountGetQuotaInputSchema = z.object({});

export type AccountGetQuotaInput = z.input<typeof AccountGetQuotaInputSchema>;

const AccountRequestsSchema = z
	.object({
		day: z.number().int().nullish(),
		month: z.number().int().nullish(),
		limit: z.number().int().nullish(),
		remaining: z.number().int().nullish(),
	})
	.loose();

const AccountGetQuotaResponseSchema = z
	.object({
		requests: AccountRequestsSchema,
		// unknown: IPinfo adds plan features over time, each with its own shape.
		features: z.record(z.string(), z.unknown()).nullish(),
	})
	.loose();

export type AccountGetQuotaResponse = z.infer<
	typeof AccountGetQuotaResponseSchema
>;

// ── Registry ──────────────────────────────────────────────────────────────

export type IpinfoEndpointInputs = {
	ipLookup: IpLookupInput;
	ipLookupLite: IpLookupLiteInput;
	ipLookupCore: IpLookupCoreInput;
	ipBatch: IpBatchInput;
	ipGetResidentialProxy: IpGetResidentialProxyInput;
	asnGet: AsnGetInput;
	domainsListHosted: DomainsListHostedInput;
	domainsGetRanges: DomainsGetRangesInput;
	accountGetQuota: AccountGetQuotaInput;
};

export type IpinfoEndpointOutputs = {
	ipLookup: IpLookupResponse;
	ipLookupLite: IpLookupLiteResponse;
	ipLookupCore: IpLookupCoreResponse;
	ipBatch: IpBatchResponse;
	ipGetResidentialProxy: IpGetResidentialProxyResponse;
	asnGet: AsnGetResponse;
	domainsListHosted: DomainsListHostedResponse;
	domainsGetRanges: DomainsGetRangesResponse;
	accountGetQuota: AccountGetQuotaResponse;
};

export const IpinfoEndpointInputSchemas = {
	ipLookup: IpLookupInputSchema,
	ipLookupLite: IpLookupLiteInputSchema,
	ipLookupCore: IpLookupCoreInputSchema,
	ipBatch: IpBatchInputSchema,
	ipGetResidentialProxy: IpGetResidentialProxyInputSchema,
	asnGet: AsnGetInputSchema,
	domainsListHosted: DomainsListHostedInputSchema,
	domainsGetRanges: DomainsGetRangesInputSchema,
	accountGetQuota: AccountGetQuotaInputSchema,
} as const;

export const IpinfoEndpointOutputSchemas = {
	ipLookup: IpLookupResponseSchema,
	ipLookupLite: IpLookupLiteResponseSchema,
	ipLookupCore: IpLookupCoreResponseSchema,
	ipBatch: IpBatchResponseSchema,
	ipGetResidentialProxy: IpGetResidentialProxyResponseSchema,
	asnGet: AsnGetResponseSchema,
	domainsListHosted: DomainsListHostedResponseSchema,
	domainsGetRanges: DomainsGetRangesResponseSchema,
	accountGetQuota: AccountGetQuotaResponseSchema,
} as const;

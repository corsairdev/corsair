import { z } from 'zod';

// Field names follow the NetAPI JSON API (https://netapi.com/help/api/).
// Fields the API documents as null when unknown are nullish here.

const RegistrarSchema = z.object({
	id: z.number(),
	name: z.string(),
	brand_name: z.string().nullish(),
	page: z.string().nullish(),
});

const NetworkSchema = z.object({
	asn: z.number(),
	name: z.string().nullish(),
});

export const CompromisedCheckInputSchema = z.object({
	value: z
		.string()
		.trim()
		.min(1)
		.max(2048)
		.describe(
			'A domain, host name, URL or IPv4 address. Parent domains of a host are tried too',
		),
});

export const CompromisedCheckResponseSchema = z.object({
	value: z.string(),
	/** `domain` or `ip`. */
	type: z.string(),
	/** A domain: in the current list. An IP: seen by the honeypot sensors in the last 48 hours. */
	listed_now: z.boolean(),
	/** A domain: in the current or the historical list. An IP: within the last 30 days. */
	listed_ever: z.boolean(),
	/** The parent domain that matched when a host name was checked. */
	matched_value: z.string().nullish(),
	first_seen: z.string().nullish(),
	last_seen: z.string().nullish(),
	block_reason: z.string().nullish(),
	/** How a domain got into the list: `cert-polska`, `sinkhole-ns` or `related-phishing`. Null for an IP. */
	threat_type: z.string().nullish(),
	registrar: RegistrarSchema.nullish(),
	note: z.string().nullish(),
	lists: z
		.object({
			page: z.string(),
			current: z.string(),
			all_time: z.string(),
		})
		.nullish(),
	source: z.string().nullish(),
});

export const DomainRankInputSchema = z.object({
	domain: z
		.string()
		.trim()
		.min(1)
		.max(253)
		.describe(
			'A registered domain such as example.com. A leading www. is dropped, any other subdomain is looked up as it is and is usually not in the list',
		),
});

export const DomainRankResponseSchema = z.object({
	domain: z.string(),
	in_top_1m: z.boolean(),
	/** Position in the NetAPI Top 1M, 1 = most popular. Null outside the list. */
	rank: z.number().nullish(),
	snapshot_date: z.string().nullish(),
	tld: z.string().nullish(),
	rank_in_tld: z.number().nullish(),
	tld_sites_in_top_1m: z.number().nullish(),
	note: z.string().nullish(),
	links: z
		.object({
			top_1m: z.string(),
			csv: z.string(),
		})
		.nullish(),
});

export const DomainLookupInputSchema = z.object({
	domain: z
		.string()
		.trim()
		.min(1)
		.max(199)
		.describe(
			'A registered domain such as example.com, without scheme, path or subdomain',
		),
});

/** With `found: false` only domain, tld, note and zone_page come back. */
export const DomainLookupResponseSchema = z.object({
	domain: z.string(),
	tld: z.string(),
	found: z.boolean(),
	dns: z.array(z.string()).nullish(),
	dns_provider: z
		.object({
			name: z.string(),
			page: z.string().nullish(),
			domains: z.number().nullish(),
		})
		.nullish(),
	hostname: z.string().nullish(),
	ip: z.string().nullish(),
	ip_country: z.string().nullish(),
	network: NetworkSchema.nullish(),
	/** Number of domains on the same IP. */
	ip_domains: z.number().nullish(),
	registered_on: z.string().nullish(),
	expires_on: z.string().nullish(),
	registrar: RegistrarSchema.nullish(),
	whois_checked_on: z.string().nullish(),
	/** The day the domain was last seen in its zone. */
	last_seen: z.string().nullish(),
	/** Listed in the NetAPI compromised domain feed right now. */
	in_compromised_feed: z.boolean().nullish(),
	top1m_rank: z.number().nullish(),
	/** `strict` or `extended` when the domain is on the NetAPI adult website lists, else null. */
	adult_list: z.string().nullish(),
	note: z.string().nullish(),
	zone_page: z.string().nullish(),
});

export const IpLookupInputSchema = z.object({
	ip: z.ipv4().describe('An IPv4 address'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe('Domains per page, 1 to 1000. Default 100'),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Page of `limit` domains, from 1. Pages reach the first 1,000 domains of the address, or the first 100 on a free account, also when `total` is higher',
		),
});

export const IpLookupDomainSchema = z.object({
	domain: z.string(),
	hostname: z.string().nullish(),
	dns: z.array(z.string()).nullish(),
	registrar: z.string().nullish(),
	registered_on: z.string().nullish(),
	expires_on: z.string().nullish(),
	top1m_rank: z.number().nullish(),
	in_compromised_feed: z.boolean().nullish(),
	last_checked_on: z.string().nullish(),
});

export const IpLookupResponseSchema = z.object({
	ip: z.string(),
	found: z.boolean(),
	/** All domains NetAPI knows on the address. */
	total: z.number(),
	limit: z.number(),
	page: z.number(),
	pages: z.number(),
	/** `popularity` (Top 1M rank first) or `zone`. */
	order: z.string().nullish(),
	network: NetworkSchema.nullish(),
	country: z.string().nullish(),
	subnet: z
		.object({
			network: z.string(),
			domains: z.number().nullish(),
			domains_capped: z.boolean().nullish(),
			addresses: z.number().nullish(),
		})
		.nullish(),
	domains: z.array(IpLookupDomainSchema),
	note: z.string().nullish(),
});

export type CompromisedCheckInput = z.input<typeof CompromisedCheckInputSchema>;
export type CompromisedCheckResponse = z.infer<
	typeof CompromisedCheckResponseSchema
>;
export type DomainRankInput = z.input<typeof DomainRankInputSchema>;
export type DomainRankResponse = z.infer<typeof DomainRankResponseSchema>;
export type DomainLookupInput = z.input<typeof DomainLookupInputSchema>;
export type DomainLookupResponse = z.infer<typeof DomainLookupResponseSchema>;
export type IpLookupInput = z.input<typeof IpLookupInputSchema>;
export type IpLookupResponse = z.infer<typeof IpLookupResponseSchema>;

export const NetapiEndpointInputSchemas = {
	'compromised.check': CompromisedCheckInputSchema,
	'domains.rank': DomainRankInputSchema,
	'domains.lookup': DomainLookupInputSchema,
	'ips.lookup': IpLookupInputSchema,
};

export const NetapiEndpointOutputSchemas = {
	'compromised.check': CompromisedCheckResponseSchema,
	'domains.rank': DomainRankResponseSchema,
	'domains.lookup': DomainLookupResponseSchema,
	'ips.lookup': IpLookupResponseSchema,
};

import { z } from 'zod';

// The field names are the complete list documented by IPdata.co's field-filter reference.
export const IPDATA_FIELDS = [
	'ip',
	'is_eu',
	'city',
	'region',
	'region_code',
	'country_name',
	'country_code',
	'continent_name',
	'continent_code',
	'latitude',
	'longitude',
	'asn',
	'company',
	'postal',
	'calling_code',
	'flag',
	'emoji_flag',
	'emoji_unicode',
	'carrier',
	'languages',
	'currency',
	'time_zone',
	'threat',
	'count',
	'is_anycast',
	'is_satellite',
	'is_leased',
] as const;

const IPDATA_FIELD_SET = new Set<string>(IPDATA_FIELDS);

const FieldsQuerySchema = z
	.string()
	.min(1, 'At least one field is required')
	.refine(
		(value) => value.split(',').every((field) => IPDATA_FIELD_SET.has(field)),
		'Fields must be documented IPdata.co response field names separated by commas',
	);

export const IpLookupInputSchema = z
	.object({
		ip: z.string().min(1, 'IP address is required'),
		fields: FieldsQuerySchema.optional(),
		region: z.enum(['global', 'eu']).optional(),
	})
	.strict();

export type IpLookupInput = z.infer<typeof IpLookupInputSchema>;

const UsageTypeSchema = z.string();

const BasicAsnSchema = z
	.object({
		asn: z.string(),
		name: z.string(),
		domain: z.string(),
		route: z.string(),
		type: UsageTypeSchema,
	})
	.strict();

const CompanySchema = z
	.object({
		name: z.string(),
		domain: z.string(),
		network: z.string(),
		type: UsageTypeSchema,
	})
	.strict();

const CarrierSchema = z
	.object({
		name: z.string(),
		mcc: z.string(),
		mnc: z.string(),
	})
	.strict();

const LanguageSchema = z
	.object({
		name: z.string(),
		native: z.string(),
		code: z.string().optional(),
	})
	.strict();

const CurrencySchema = z
	.object({
		name: z.string(),
		code: z.string(),
		symbol: z.string(),
		native: z.string(),
		plural: z.string(),
	})
	.strict();

const TimeZoneSchema = z
	.object({
		name: z.string(),
		abbr: z.string(),
		offset: z.string(),
		is_dst: z.boolean(),
		current_time: z.string(),
	})
	.strict();

const BlocklistSchema = z
	.object({
		name: z.string(),
		site: z.string(),
		type: z.string(),
		first_seen: z.string().optional(),
		last_seen: z.string().optional(),
		days_seen: z.number().optional(),
	})
	.strict();

const ReputationScoresSchema = z
	.object({
		vpn_score: z.number().min(0).max(100).optional(),
		proxy_score: z.number().min(0).max(100).optional(),
		threat_score: z.number().min(0).max(100).optional(),
		trust_score: z.number().min(0).max(100).optional(),
	})
	.strict();

const ThreatSchema = z
	.object({
		is_tor: z.boolean().optional(),
		is_vpn: z.boolean().optional(),
		is_icloud_relay: z.boolean().optional(),
		is_proxy: z.boolean().optional(),
		is_datacenter: z.boolean().optional(),
		is_anonymous: z.boolean().optional(),
		is_known_attacker: z.boolean().optional(),
		is_known_abuser: z.boolean().optional(),
		is_threat: z.boolean().optional(),
		is_bogon: z.boolean().optional(),
		blocklists: z.array(BlocklistSchema).optional(),
		scores: ReputationScoresSchema.optional(),
	})
	.strict();

const IpResponseFieldsSchema = z
	.object({
		ip: z.string().optional(),
		is_eu: z.boolean().optional(),
		is_anycast: z.boolean().optional(),
		is_satellite: z.boolean().optional(),
		is_leased: z.boolean().optional(),
		count: z.union([z.number(), z.string()]).optional(),
		city: z.string().nullable().optional(),
		region: z.string().nullable().optional(),
		region_code: z.string().nullable().optional(),
		region_type: z.string().optional(),
		country_name: z.string().optional(),
		country_code: z.string().optional(),
		continent_name: z.string().optional(),
		continent_code: z.string().optional(),
		latitude: z.number().optional(),
		longitude: z.number().optional(),
		postal: z.string().nullable().optional(),
		calling_code: z.string().optional(),
		flag: z.string().optional(),
		emoji_flag: z.string().optional(),
		emoji_unicode: z.string().optional(),
		asn: BasicAsnSchema.optional(),
		company: CompanySchema.optional(),
		carrier: CarrierSchema.nullable().optional(),
		languages: z.array(LanguageSchema).optional(),
		currency: CurrencySchema.optional(),
		time_zone: TimeZoneSchema.optional(),
		threat: ThreatSchema.optional(),
	})
	.strict();

export const IpLookupResponseSchema = IpResponseFieldsSchema.refine(
	(response) => Object.keys(response).length > 0,
	'IPdata.co returned an empty IP lookup response',
);

export type IpLookupResponse = z.infer<typeof IpLookupResponseSchema>;

export const AsnLookupInputSchema = z
	.object({
		asn: z
			.string()
			.regex(/^AS\d+$/, 'ASN must use the documented AS<number> form'),
		region: z.enum(['global', 'eu']).optional(),
	})
	.strict();

export type AsnLookupInput = z.infer<typeof AsnLookupInputSchema>;

export const AsnLookupResponseSchema = z
	.object({
		domain: z.string().optional(),
		usage: UsageTypeSchema.optional(),
		name: z.string().optional(),
		ipv4_prefixes: z.array(z.string()).optional(),
		ipv6_prefixes: z.array(z.string()).optional(),
		num_ips: z.union([z.string(), z.number()]).optional(),
		registry: z.string().optional(),
		country: z.string().optional(),
		date: z.string().optional(),
		status: z.string().optional(),
		upstream: z.array(z.number()).optional(),
		downstream: z.array(z.number()).optional(),
		peers: z.array(z.number()).optional(),
	})
	.strict()
	.refine(
		(response) => Object.keys(response).length > 0,
		'IPdata.co returned an empty ASN lookup response',
	);

export type AsnLookupResponse = z.infer<typeof AsnLookupResponseSchema>;

// ipdata.free is a separate, keyless product with a smaller and different
// response contract than the authenticated API. Its location fields are
// omitted when unknown and after the documented daily city-level allowance.
export const FreeIpLookupInputSchema = z
	.object({ ip: z.string().min(1).optional() })
	.strict();

export type FreeIpLookupInput = z.infer<typeof FreeIpLookupInputSchema>;

export const FreeIpLookupResponseSchema = z
	.object({
		ip: z.string(),
		country: z.string(),
		asn: z.string(),
		org: z.string(),
		city: z.string().optional(),
		region: z.string().optional(),
		latitude: z.number().optional(),
		longitude: z.number().optional(),
		postal: z.string().optional(),
		timezone: z.string().optional(),
	})
	.strict();

export type FreeIpLookupResponse = z.infer<typeof FreeIpLookupResponseSchema>;

export type IpdataCoEndpointInputs = {
	ipLookup: IpLookupInput;
	asnLookup: AsnLookupInput;
	freeLookup: FreeIpLookupInput;
};

export type IpdataCoEndpointOutputs = {
	ipLookup: IpLookupResponse;
	asnLookup: AsnLookupResponse;
	freeLookup: FreeIpLookupResponse;
};

export const IpdataCoEndpointInputSchemas = {
	ipLookup: IpLookupInputSchema,
	asnLookup: AsnLookupInputSchema,
	freeLookup: FreeIpLookupInputSchema,
} as const;

export const IpdataCoEndpointOutputSchemas = {
	ipLookup: IpLookupResponseSchema,
	asnLookup: AsnLookupResponseSchema,
	freeLookup: FreeIpLookupResponseSchema,
} as const;

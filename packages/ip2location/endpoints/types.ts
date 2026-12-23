import { z } from 'zod';

/** Languages the `lang` parameter accepts. Plus and Security plans only. */
export const Ip2locationLanguages = [
	'ar',
	'cs',
	'da',
	'de',
	'en',
	'es',
	'et',
	'fi',
	'fr',
	'ga',
	'it',
	'ja',
	'ko',
	'ms',
	'nl',
	'pt',
	'ru',
	'sv',
	'tr',
	'vi',
	'zh-cn',
	'zh-tw',
] as const;

export const LookupInputSchema = z.object({
	ip: z
		.string()
		.min(1)
		.optional()
		.describe(
			'IPv4 or IPv6 address. Leave it out to look up the address the request comes from.',
		),
	lang: z
		.enum(Ip2locationLanguages)
		.optional()
		.describe(
			'Language for the continent, country, region and city names (ISO 639-1). Plus and Security plans only; other plans get error 10004.',
		),
});

// Everything below is the documented response of the IP2Location.io API. The
// plan decides which fields come back, so the shared building blocks are all
// optional. The lookup response then requires the 11 fields every plan, and
// keyless use, returns.

/** Names come back translated when `lang` is set; both parts are null when there is no translation. */
const TranslationSchema = z
	.object({
		lang: z.string().nullable().optional(),
		value: z.string().nullable().optional(),
	})
	.passthrough();

/** AS details. Security plan. */
const AsInfoSchema = z
	.object({
		as_number: z.string().optional().describe('Autonomous system number.'),
		as_name: z.string().optional().describe('Autonomous system name.'),
		as_domain: z.string().optional().describe('Domain of the AS registrant.'),
		as_usage_type: z
			.string()
			.optional()
			.describe(
				'Usage type of the AS registrant: COM, ORG, GOV, MIL, EDU, LIB, CDN, ISP, MOB, DCH, SES, AIC, RSV or ISP/MOB.',
			),
		as_cidr: z.string().optional().describe('CIDR range of the whole AS.'),
	})
	.passthrough();

/** Plus and Security plans. */
const ContinentSchema = z
	.object({
		name: z.string().optional(),
		code: z.string().optional().describe('Two-character continent code.'),
		hemisphere: z
			.array(z.string())
			.optional()
			.describe(
				'First item is north or south, second is east or west, for example ["north","west"].',
			),
		translation: TranslationSchema.optional(),
	})
	.passthrough();

/** Plus and Security plans. */
const CountrySchema = z
	.object({
		name: z.string().optional(),
		alpha3_code: z.string().optional(),
		// An integer from the single lookup, a numeric string from the bulk one.
		numeric_code: z.union([z.number(), z.string()]).optional(),
		demonym: z.string().optional(),
		flag: z.string().optional().describe('URL of the flag image.'),
		capital: z.string().optional(),
		total_area: z.number().optional().describe('Total area in km2.'),
		population: z.number().optional(),
		currency: z
			.object({
				code: z.string().optional(),
				name: z.string().optional(),
				symbol: z.string().optional(),
			})
			.passthrough()
			.optional(),
		language: z
			.object({
				code: z.string().optional(),
				name: z.string().optional(),
			})
			.passthrough()
			.optional(),
		tld: z.string().optional().describe('Country-code top-level domain.'),
		translation: TranslationSchema.optional(),
	})
	.passthrough();

/** Plus and Security plans. */
const RegionSchema = z
	.object({
		name: z.string().optional(),
		code: z.string().optional().describe('ISO 3166-2 code.'),
		translation: TranslationSchema.optional(),
	})
	.passthrough();

/** Plus and Security plans. */
const CitySchema = z
	.object({
		name: z.string().optional(),
		translation: TranslationSchema.optional(),
	})
	.passthrough();

/** Plus and Security plans. */
const TimeZoneInfoSchema = z
	.object({
		olson: z
			.string()
			.optional()
			.describe('Time zone name, e.g. America/Los_Angeles.'),
		current_time: z.string().optional().describe('Current time, ISO 8601.'),
		gmt_offset: z.number().optional().describe('Offset from GMT in seconds.'),
		is_dst: z.boolean().optional(),
		abbreviation: z.string().optional(),
		dst_start_date: z.string().nullable().optional(),
		dst_end_date: z.string().nullable().optional(),
		sunrise: z.string().optional().describe('Local time, hh:mm.'),
		sunset: z.string().optional().describe('Local time, hh:mm.'),
	})
	.passthrough();

/** Plus and Security plans. */
const GeotargetingSchema = z
	.object({
		metro: z
			.string()
			.nullable()
			.optional()
			.describe('Metro code from the ZIP or postal code.'),
	})
	.passthrough();

/** The full proxy object. Security plan. */
const ProxySchema = z
	.object({
		last_seen: z
			.number()
			.optional()
			.describe('Days since the proxy was last seen.'),
		proxy_type: z
			.string()
			.optional()
			.describe('VPN, TOR, DCH, PUB, WEB, SES, AIC, RES, CPN or EPN.'),
		threat: z
			.string()
			.optional()
			.describe('SPAM, SCANNER, BOTNET or BOGON, or "-" when none.'),
		provider: z.string().optional().describe('VPN provider name, or "-".'),
		is_vpn: z.boolean().optional(),
		is_tor: z.boolean().optional(),
		is_data_center: z.boolean().optional(),
		is_public_proxy: z.boolean().optional(),
		is_web_proxy: z.boolean().optional(),
		is_web_crawler: z.boolean().optional(),
		is_ai_crawler: z.boolean().optional(),
		is_residential_proxy: z.boolean().optional(),
		is_consumer_privacy_network: z.boolean().optional(),
		is_enterprise_private_network: z.boolean().optional(),
		is_spammer: z.boolean().optional(),
		is_scanner: z.boolean().optional(),
		is_botnet: z.boolean().optional(),
		is_bogon: z.boolean().optional(),
	})
	.passthrough();

/** Every field of a geolocation record, all optional. */
const GeolocationFields = {
	message: z
		.string()
		.optional()
		.describe(
			'Sent on keyless calls: the daily limit and how to get a key. Not part of the lookup data.',
		),
	// Free plan, keyless. Reserved, private and loopback addresses (for
	// example 127.0.0.1, 10.0.0.1, ::1) still return HTTP 200, with these
	// ten fields set to null. `ip` and `is_proxy` stay set.
	country_code: z
		.string()
		.nullable()
		.optional()
		.describe('Two-character ISO 3166 country code.'),
	country_name: z.string().nullable().optional(),
	region_name: z.string().nullable().optional(),
	city_name: z.string().nullable().optional(),
	latitude: z.number().nullable().optional(),
	longitude: z.number().nullable().optional(),
	zip_code: z.string().nullable().optional(),
	time_zone: z
		.string()
		.nullable()
		.optional()
		.describe('UTC offset, e.g. -07:00.'),
	asn: z.string().nullable().optional().describe('Autonomous system number.'),
	as: z.string().nullable().optional().describe('Autonomous system name.'),
	is_proxy: z
		.boolean()
		.optional()
		.describe(
			'Whether the address is a known proxy. On the Free plan this covers open proxies only; VPN, Tor and other types start at Plus.',
		),
	// Starter plan and above
	isp: z.string().optional(),
	domain: z.string().optional(),
	net_speed: z.string().optional().describe('DIAL, DSL, COMP, T1 or SAT.'),
	idd_code: z.string().optional(),
	area_code: z.string().optional(),
	weather_station_code: z.string().optional(),
	weather_station_name: z.string().optional(),
	elevation: z
		.number()
		.optional()
		.describe('Average height above sea level in meters.'),
	usage_type: z
		.string()
		.optional()
		.describe(
			'COM, ORG, GOV, MIL, EDU, LIB, CDN, ISP, MOB, DCH, SES, AIC, RSV or ISP/MOB.',
		),
	// Plus plan and above
	mcc: z
		.string()
		.nullable()
		.optional()
		.describe('Mobile country code, or "-".'),
	mnc: z
		.string()
		.nullable()
		.optional()
		.describe('Mobile network code, or "-".'),
	mobile_brand: z
		.string()
		.nullable()
		.optional()
		.describe('Mobile carrier brand, or "-".'),
	address_type: z
		.string()
		.optional()
		.describe('Anycast, Unicast, Multicast or Broadcast.'),
	continent: ContinentSchema.optional(),
	country: CountrySchema.optional(),
	region: RegionSchema.optional(),
	city: CitySchema.optional(),
	time_zone_info: TimeZoneInfoSchema.optional(),
	geotargeting: GeotargetingSchema.optional(),
	// Security plan
	district: z.string().optional().describe('District or county name.'),
	as_info: AsInfoSchema.optional(),
	ads_category: z
		.string()
		.optional()
		.describe('IAB Tech Lab Content Taxonomy v3.1 category code.'),
	ads_category_name: z
		.string()
		.optional()
		.describe('IAB category name, or "-" when unclassified.'),
	fraud_score: z
		.number()
		.int()
		.min(0)
		.max(99)
		.optional()
		.describe('IP2Proxy fraud score, 0 to 99. Higher means more likely fraud.'),
	proxy: ProxySchema.optional(),
};

export const LookupResponseSchema = z
	.object({
		ip: z.string().describe('The address that was looked up.'),
		...GeolocationFields,
		country_code: z.string().nullable(),
		country_name: z.string().nullable(),
		region_name: z.string().nullable(),
		city_name: z.string().nullable(),
		latitude: z.number().nullable(),
		longitude: z.number().nullable(),
		zip_code: z.string().nullable(),
		time_zone: z.string().nullable(),
		asn: z.string().nullable(),
		as: z.string().nullable(),
		is_proxy: z.boolean(),
	})
	.passthrough();

export const BulkLookupInputSchema = z.object({
	ips: z
		.array(z.string().min(1))
		.min(1)
		.max(1000)
		.describe('IPv4 or IPv6 addresses, 1 to 1,000 per call.'),
});

/** One record per submitted address. It has no `ip` field: the map key is the address. */
export const BulkLookupRecordSchema = z.object(GeolocationFields).passthrough();

/** Keyed by submitted address. Invalid addresses are left out by the API. */
export const BulkLookupResponseSchema = z.record(
	z.string(),
	BulkLookupRecordSchema,
);

/** An empty request body comes back as an empty array; the endpoint turns that into `{}`. */
export const BulkLookupRawResponseSchema = z.union([
	BulkLookupResponseSchema,
	z.array(z.unknown()).max(0),
]);

export type LookupInput = z.infer<typeof LookupInputSchema>;
export type LookupResponse = z.infer<typeof LookupResponseSchema>;
export type BulkLookupInput = z.infer<typeof BulkLookupInputSchema>;
export type BulkLookupRecord = z.infer<typeof BulkLookupRecordSchema>;
export type BulkLookupResponse = z.infer<typeof BulkLookupResponseSchema>;

export const Ip2locationEndpointInputSchemas = {
	ipLookup: LookupInputSchema,
	ipLookupBulk: BulkLookupInputSchema,
} as const;

export const Ip2locationEndpointOutputSchemas = {
	ipLookup: LookupResponseSchema,
	ipLookupBulk: BulkLookupResponseSchema,
} as const;

export type Ip2locationEndpointInputs = {
	[K in keyof typeof Ip2locationEndpointInputSchemas]: z.infer<
		(typeof Ip2locationEndpointInputSchemas)[K]
	>;
};

export type Ip2locationEndpointOutputs = {
	[K in keyof typeof Ip2locationEndpointOutputSchemas]: z.infer<
		(typeof Ip2locationEndpointOutputSchemas)[K]
	>;
};

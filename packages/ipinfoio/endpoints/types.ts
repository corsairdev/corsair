import { isIP } from 'node:net';
import { z } from 'zod';

const IpAddressSchema = z.string().refine((value) => isIP(value) !== 0, {
	message: 'Provide a valid IPv4 or IPv6 address',
});

export const IpOrMeSchema = z.union([z.literal('me'), IpAddressSchema]);

export const IpLookupInputSchema = z
	.object({
		ip: IpOrMeSchema.optional(),
	})
	.strict();

export const LiteFieldSchema = z.enum([
	'ip',
	'asn',
	'as_name',
	'as_domain',
	'country_code',
	'country',
	'continent_code',
	'continent',
]);

export const LiteFieldInputSchema = z
	.object({
		ip: IpOrMeSchema.optional(),
		field: LiteFieldSchema,
	})
	.strict();

export const LiteBatchInputSchema = z
	.object({
		ips: z.array(IpAddressSchema).min(1).max(1000),
	})
	.strict();

const DateOnlySchema = z.iso.date();

// Lite responses may be the normal country/ASN record or the documented
// bogon form. Its optional anycast flag is documented in IPinfo's IP type data.
export const LiteLookupResponseSchema = z
	.object({
		ip: z.string(),
		asn: z.string().optional(),
		as_name: z.string().optional(),
		as_domain: z.string().optional(),
		country_code: z.string().optional(),
		country: z.string().optional(),
		continent_code: z.string().optional(),
		continent: z.string().optional(),
		bogon: z.boolean().optional(),
		anycast: z.boolean().optional(),
	})
	.strict();

const CoreGeoSchema = z
	.object({
		city: z.string().optional(),
		region: z.string().optional(),
		region_code: z.string().optional(),
		country: z.string().optional(),
		country_code: z.string().optional(),
		continent: z.string().optional(),
		continent_code: z.string().optional(),
		latitude: z.number().optional(),
		longitude: z.number().optional(),
		timezone: z.string().optional(),
		postal_code: z.string().optional(),
	})
	.strict();

const CoreAsSchema = z
	.object({
		asn: z.string().optional(),
		name: z.string().optional(),
		domain: z.string().optional(),
		type: z
			.enum(['hosting', 'isp', 'education', 'government', 'business'])
			.optional(),
	})
	.strict();

const CoreLookupBaseShape = {
	ip: z.string(),
	hostname: z.string().optional(),
	geo: CoreGeoSchema.optional(),
	as: CoreAsSchema.optional(),
	is_place: z.boolean().optional(),
	is_anonymous: z.boolean().optional(),
	is_anycast: z.boolean().optional(),
	is_hosting: z.boolean().optional(),
	is_mobile: z.boolean().optional(),
	is_satellite: z.boolean().optional(),
};

const BogonLookupResponseSchema = z
	.object({
		ip: z.string(),
		bogon: z.literal(true),
	})
	.strict();

// Core is intentionally a separate schema: it does not advertise Plus/Max
// carrier, place-detail, or anonymity sub-objects.
export const CoreLookupResponseSchema = z.union([
	z.object(CoreLookupBaseShape).strict(),
	BogonLookupResponseSchema,
]);

const PlusGeoSchema = CoreGeoSchema.extend({
	dma_code: z.string().optional(),
	geoname_id: z.string().optional(),
	radius: z.number().int().optional(),
	last_changed: DateOnlySchema.optional(),
}).strict();

const PlusAsSchema = CoreAsSchema.extend({
	last_changed: DateOnlySchema.optional(),
}).strict();

const PlusPlaceSchema = z
	.object({
		name: z.string().optional(),
		category: z.string().optional(),
	})
	.strict();

const MobileSchema = z
	.object({
		name: z.string().optional(),
		mcc: z.string().optional(),
		mnc: z.string().optional(),
	})
	.strict();

const PlusAnonymousSchema = z
	.object({
		name: z.string().optional(),
		is_proxy: z.boolean().optional(),
		is_relay: z.boolean().optional(),
		is_tor: z.boolean().optional(),
		is_vpn: z.boolean().optional(),
	})
	.strict();

const PlusLookupBaseShape = {
	ip: z.string(),
	hostname: z.string().optional(),
	geo: PlusGeoSchema.optional(),
	place: PlusPlaceSchema.optional(),
	as: PlusAsSchema.optional(),
	mobile: MobileSchema.optional(),
	anonymous: PlusAnonymousSchema.optional(),
	is_place: z.boolean().optional(),
	is_anonymous: z.boolean().optional(),
	is_anycast: z.boolean().optional(),
	is_hosting: z.boolean().optional(),
	is_mobile: z.boolean().optional(),
	is_satellite: z.boolean().optional(),
};

// Plus is separate from Core and Max because its geography, carrier, place,
// and anonymous payloads have their own documented tier contract.
export const PlusLookupResponseSchema = z.union([
	z.object(PlusLookupBaseShape).strict(),
	BogonLookupResponseSchema,
]);

const MaxPlaceSchema = PlusPlaceSchema.extend({
	ssid: z.string().optional(),
	latitude: z.number().optional(),
	longitude: z.number().optional(),
}).strict();

const MaxAnonymousSchema = PlusAnonymousSchema.extend({
	last_seen: DateOnlySchema.optional(),
	percent_days_seen: z.number().int().min(0).max(100).optional(),
	is_res_proxy: z.boolean().optional(),
}).strict();

const MaxLookupBaseShape = {
	ip: z.string(),
	hostname: z.string().optional(),
	geo: PlusGeoSchema,
	place: MaxPlaceSchema.optional(),
	as: PlusAsSchema,
	mobile: MobileSchema.optional(),
	anonymous: MaxAnonymousSchema,
	is_place: z.boolean().optional(),
	is_anonymous: z.boolean().optional(),
	is_anycast: z.boolean().optional(),
	is_hosting: z.boolean().optional(),
	is_mobile: z.boolean().optional(),
	is_satellite: z.boolean().optional(),
};

// Max adds residential-proxy activity fields and building-level place data;
// callers with Plus tokens should use PlusLookupResponseSchema instead.
export const MaxLookupResponseSchema = z.union([
	z.object(MaxLookupBaseShape).strict(),
	BogonLookupResponseSchema,
]);

export const LiteBatchResponseSchema = z.record(
	z.string(),
	LiteLookupResponseSchema,
);

export type IpLookupInput = z.infer<typeof IpLookupInputSchema>;
export type LiteFieldInput = z.infer<typeof LiteFieldInputSchema>;
export type LiteBatchInput = z.infer<typeof LiteBatchInputSchema>;
export type LiteLookupResponse = z.infer<typeof LiteLookupResponseSchema>;
export type LiteBatchResponse = z.infer<typeof LiteBatchResponseSchema>;
export type CoreLookupResponse = z.infer<typeof CoreLookupResponseSchema>;
export type PlusLookupResponse = z.infer<typeof PlusLookupResponseSchema>;
export type MaxLookupResponse = z.infer<typeof MaxLookupResponseSchema>;

export type IpinfoIoEndpointInputs = {
	liteLookup: IpLookupInput;
	liteField: LiteFieldInput;
	liteBatch: LiteBatchInput;
	coreLookup: IpLookupInput;
	plusLookup: IpLookupInput;
	maxLookup: IpLookupInput;
};

export type IpinfoIoEndpointOutputs = {
	liteLookup: LiteLookupResponse;
	liteField: string;
	liteBatch: LiteBatchResponse;
	coreLookup: CoreLookupResponse;
	plusLookup: PlusLookupResponse;
	maxLookup: MaxLookupResponse;
};

export const IpinfoIoEndpointInputSchemas = {
	liteLookup: IpLookupInputSchema,
	liteField: LiteFieldInputSchema,
	liteBatch: LiteBatchInputSchema,
	coreLookup: IpLookupInputSchema,
	plusLookup: IpLookupInputSchema,
	maxLookup: IpLookupInputSchema,
} as const;

export const IpinfoIoEndpointOutputSchemas = {
	liteLookup: LiteLookupResponseSchema,
	liteField: z.string(),
	liteBatch: LiteBatchResponseSchema,
	coreLookup: CoreLookupResponseSchema,
	plusLookup: PlusLookupResponseSchema,
	maxLookup: MaxLookupResponseSchema,
} as const;

import { z } from 'zod';

const billing = z.looseObject({
	currency: z.string().nullish(),
	price_usd: z.string().nullish(),
	unit: z.string().nullish(),
});

export const CatalogInputSchema = z.object({});
export const CatalogOutputSchema = z.looseObject({
	version: z.string().nullish(),
	contract: z.string().nullish(),
	us_envelope: z.record(z.string(), z.number()),
	fields: z.array(
		z.looseObject({
			name: z.string().nullish(),
			layer: z.string().nullish(),
			type: z.string().nullish(),
			unit: z.string().nullish(),
			description: z.string().nullish(),
			interpretation_hints: z.string().nullish(),
			null_meaning: z.string().nullish(),
			nullable: z.boolean().nullish(),
			source: z.string().nullish(),
			source_url: z.string().nullish(),
			ttl_seconds: z.number().int().nullish(),
			presets: z.array(z.string()),
			billing,
			derivation: z.record(z.string(), z.json()).nullish(),
			label: z.string().nullish(),
			priority: z.number().int().nullish(),
			source_short_name: z.string().nullish(),
		}),
	),
	presets: z.record(z.string(), z.array(z.string())),
	billing,
});

const address = z.string().trim().min(1).max(256);
const latitude = z.number().min(-90).max(90);
const longitude = z.number().min(-180).max(180);
const point = z.object({ lat: latitude, lng: longitude });
const geocodeDetails = z.looseObject({
	accuracy: z.number().nullish(),
	accuracy_type: z.string().nullish(),
	match_type: z.string().nullish(),
	normalized_address: z.string().nullish(),
	provider: z.string().nullish(),
	source: z.string().nullish(),
	parcel_grade: z.boolean().optional(),
	precision_note: z.string().nullish(),
});

export const GeocodeInputSchema = z.object({ address });
export const GeocodeOutputSchema = geocodeDetails.extend(point.shape);

export const FetchInputSchema = z
	.object({
		address: address.nullish(),
		lat: latitude.nullish(),
		lng: longitude.nullish(),
		fields: z
			.array(z.string().min(1))
			.nullish()
			.describe('Field names from fields.list. Mireye enforces its own limit.'),
		preset: z
			.string()
			.min(1)
			.nullish()
			.describe('Get preset names from fields.list.'),
	})
	.refine(
		({ address, lat, lng }) =>
			address != null ? lat == null && lng == null : lat != null && lng != null,
		{ message: 'Supply one address or both lat and lng.' },
	)
	.refine(({ fields, preset }) => Boolean(fields?.length || preset), {
		message: 'Supply one or more field names or a preset.',
	});

export const FetchOutputSchema = z.looseObject({
	...point.shape,
	fields: z.record(
		z.string(),
		z.looseObject({
			value: z.json(),
			source: z.string().nullish(),
			source_url: z.string().nullish(),
			fetched_at: z.string().nullish(),
			status: z.string().optional(),
		}),
	),
	partial_failures: z.array(z.json()),
	geocode: geocodeDetails.nullish(),
	resolved_location: point
		.extend({
			source: z.enum(['address', 'coordinate']),
		})
		.nullish(),
});

export const MireyeEndpointInputSchemas = {
	listFields: CatalogInputSchema,
	geocode: GeocodeInputSchema,
	fetch: FetchInputSchema,
} as const;

export const MireyeEndpointOutputSchemas = {
	listFields: CatalogOutputSchema,
	geocode: GeocodeOutputSchema,
	fetch: FetchOutputSchema,
} as const;

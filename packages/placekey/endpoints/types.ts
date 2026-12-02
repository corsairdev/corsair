import { z } from 'zod';

// Responses

const GeocodeSchema = z
	.object({
		location: z
			.object({ lat: z.number().nullish(), lng: z.number().nullish() })
			.passthrough()
			.nullish(),
		/** ROOFTOP, PARCEL, APPROXIMATE or RANGE_INTERPOLATED. */
		location_type: z.string().nullish(),
	})
	.passthrough();

const NormalizedAddressSchema = z
	.object({
		primary_number: z.string().nullish(),
		street_name: z.string().nullish(),
		street_suffix: z.string().nullish(),
		formatted_street: z.string().nullish(),
		city: z.string().nullish(),
		region: z.string().nullish(),
		postal_code: z.string().nullish(),
		iso_country_code: z.string().nullish(),
	})
	.passthrough();

/**
 * One answer. A match has `placekey`; a query Placekey could not match has
 * `error` instead ("Invalid address", "Not enough fields provided"), still
 * with HTTP 200. The other fields appear only when asked for in `fields`.
 */
export const PlacekeyResultSchema = z
	.object({
		query_id: z.union([z.string(), z.number()]).nullish(),
		placekey: z.string().nullish(),
		error: z.string().nullish(),
		address_placekey: z.string().nullish(),
		building_placekey: z.string().nullish(),
		/** HIGH, MEDIUM or LOW. */
		confidence_score: z.string().nullish(),
		normalized_address: NormalizedAddressSchema.nullish(),
		geocode: GeocodeSchema.nullish(),
		upi: z.string().nullish(),
		parcel: z.string().nullish(),
		geoid: z.string().nullish(),
		gers: z.string().nullish(),
	})
	.passthrough();
export type PlacekeyResult = z.infer<typeof PlacekeyResultSchema>;

export const PlacekeyResultListSchema = z.array(PlacekeyResultSchema);

// Inputs

export const RESPONSE_FIELDS = [
	'address_placekey',
	'building_placekey',
	'confidence_score',
	'normalized_address',
	'geocode',
	'upi',
	'parcel',
	'geoid',
	'gers',
] as const;

const FieldsSchema = z
	.array(z.enum(RESPONSE_FIELDS))
	.optional()
	.describe(
		'Extra fields to return. geocode counts as a second lookup per query.',
	);

const PlaceMetadataSchema = z
	.object({
		phoneNumber: z.string().min(1).optional(),
		naicsCode: z.string().min(1).optional().describe('4 or 6 digit NAICS'),
		website: z.string().min(1).optional(),
		mccCode: z.string().min(1).optional().describe('4 digit merchant code'),
		storeId: z.string().min(1).optional(),
	})
	.optional()
	.describe('Business details that help match a point of interest.');

const addressFields = {
	locationName: z.string().min(1).optional().describe('Name of the place'),
	streetAddress: z.string().min(1).optional(),
	city: z.string().min(1).optional(),
	region: z.string().min(1).optional().describe('State or province, e.g. CA'),
	postalCode: z.string().min(1).optional(),
	isoCountryCode: z
		.string()
		.length(2)
		.optional()
		.describe('Two-letter country code, e.g. US'),
};

const queryFields = {
	queryId: z
		.string()
		.min(1)
		.optional()
		.describe('Echoed back as query_id in the answer'),
	...addressFields,
	latitude: z.number().min(-90).max(90).optional(),
	longitude: z.number().min(-180).max(180).optional(),
	placeMetadata: PlaceMetadataSchema,
};

export const PlacekeyQuerySchema = z.object(queryFields);
export type PlacekeyQuery = z.infer<typeof PlacekeyQuerySchema>;

function hasMinimumInput(query: PlacekeyQuery) {
	const coordinates =
		query.latitude !== undefined && query.longitude !== undefined;
	return coordinates || query.streetAddress !== undefined;
}
const MINIMUM =
	'Give a street address (with region and country, plus city or postal code) or both latitude and longitude';

export const PlacekeyGetInputSchema = z
	.object({ ...queryFields, fields: FieldsSchema })
	.refine(hasMinimumInput, { message: MINIMUM });

export const PlacekeyFromAddressInputSchema = z.object({
	queryId: queryFields.queryId,
	...addressFields,
	streetAddress: z.string().min(1),
	latitude: queryFields.latitude,
	longitude: queryFields.longitude,
	placeMetadata: PlaceMetadataSchema,
	fields: FieldsSchema,
});

export const PlacekeyFromCoordinatesInputSchema = z.object({
	queryId: queryFields.queryId,
	latitude: z.number().min(-90).max(90),
	longitude: z.number().min(-180).max(180),
	fields: FieldsSchema,
});

export const GeocodeFromAddressInputSchema = PlacekeyFromAddressInputSchema;

export const PlacekeysBulkInputSchema = z.object({
	queries: z
		.array(PlacekeyQuerySchema)
		.min(1)
		.max(100)
		.describe(
			'Up to 100 queries, all with the same isoCountryCode (queries without one are fine).',
		)
		.superRefine((queries, issue) => {
			// The bulk route takes one country per batch.
			const countries = new Set(
				queries
					.map((query) => query.isoCountryCode?.toUpperCase())
					.filter((code): code is string => code !== undefined),
			);
			if (countries.size > 1) {
				issue.addIssue({
					code: z.ZodIssueCode.custom,
					message: `Placekey takes one isoCountryCode per bulk call; split these queries by country (${[...countries].join(', ')}).`,
				});
			}
		}),
	fields: FieldsSchema,
});

export const EndpointInputSchemas = {
	'placekey.get': PlacekeyGetInputSchema,
	'placekey.fromAddress': PlacekeyFromAddressInputSchema,
	'placekey.fromCoordinates': PlacekeyFromCoordinatesInputSchema,
	'placekeys.bulk': PlacekeysBulkInputSchema,
	'geocode.fromAddress': GeocodeFromAddressInputSchema,
} as const;

export const EndpointOutputSchemas = {
	'placekey.get': PlacekeyResultSchema,
	'placekey.fromAddress': PlacekeyResultSchema,
	'placekey.fromCoordinates': PlacekeyResultSchema,
	'placekeys.bulk': PlacekeyResultListSchema,
	'geocode.fromAddress': PlacekeyResultSchema,
} as const;

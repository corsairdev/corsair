import { z } from 'zod';

export const PlaceRecordSchema = z.object({
	id: z.string().min(1),
	latitude: z.number().optional(),
	longitude: z.number().optional(),
});

export const PlaceResultSchema = z.object({
	places: z.array(PlaceRecordSchema),
});
export type PlaceResult = z.infer<typeof PlaceResultSchema>;

const addressFields = {
	streetAddress: z.string().min(1).optional(),
	city: z.string().min(1).optional(),
	region: z.string().min(1).optional(),
	postalCode: z.string().min(1).optional(),
	isoCountryCode: z.string().min(1).optional(),
	locationName: z.string().min(1).optional(),
};

export const PlacekeyGetInputSchema = z
	.object({
		...addressFields,
		latitude: z.number().optional(),
		longitude: z.number().optional(),
	})
	.refine(
		(value) =>
			value.streetAddress !== undefined ||
			value.locationName !== undefined ||
			value.latitude !== undefined,
		{ message: 'A street address, location name, or latitude is required' },
	);

export const PlacekeyFromAddressInputSchema = z.object({
	streetAddress: z.string().min(1),
	city: z.string().min(1).optional(),
	region: z.string().min(1).optional(),
	postalCode: z.string().min(1).optional(),
	isoCountryCode: z.string().min(1).optional(),
	locationName: z.string().min(1).optional(),
});

export const PlacekeyFromCoordinatesInputSchema = z.object({
	latitude: z.number(),
	longitude: z.number(),
});

export const PlacekeysBulkInputSchema = z.object({
	queries: z
		.array(
			z.object({
				queryId: z.string().min(1).optional(),
				...addressFields,
				latitude: z.number().optional(),
				longitude: z.number().optional(),
			}),
		)
		.min(1)
		.max(100),
});

export const GeocodeFromAddressInputSchema = PlacekeyFromAddressInputSchema;

export const EndpointInputSchemas = {
	'placekey.get': PlacekeyGetInputSchema,
	'placekey.fromAddress': PlacekeyFromAddressInputSchema,
	'placekey.fromCoordinates': PlacekeyFromCoordinatesInputSchema,
	'placekeys.bulk': PlacekeysBulkInputSchema,
	'geocode.fromAddress': GeocodeFromAddressInputSchema,
} as const;

export const EndpointOutputSchemas = {
	'placekey.get': PlaceResultSchema,
	'placekey.fromAddress': PlaceResultSchema,
	'placekey.fromCoordinates': PlaceResultSchema,
	'placekeys.bulk': PlaceResultSchema,
	'geocode.fromAddress': PlaceResultSchema,
} as const;

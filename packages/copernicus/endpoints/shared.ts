import { z } from 'zod';

export const id = z.string().trim().min(1);
export const uuid = z.uuid();
export const none = z.strictObject({});
export const record = z.looseObject({});

export const position = z.array(z.number()).min(2);
export const polygon = z.object({
	type: z.literal('Polygon'),
	coordinates: z.array(z.array(position)),
});
export const area = z.discriminatedUnion('type', [
	polygon,
	z.object({
		type: z.literal('MultiPolygon'),
		coordinates: z.array(z.array(z.array(position))),
	}),
]);
export const geometry = z.discriminatedUnion('type', [
	z.object({ type: z.literal('Point'), coordinates: position }),
	z.object({
		type: z.literal('LineString'),
		coordinates: z.array(position),
	}),
	...area.options,
]);
export const bbox = z
	.array(z.number())
	.length(4)
	.describe('[west, south, east, north] in degrees, longitude first.');

export const timeRange = z.strictObject({
	from: z.iso.datetime({ offset: true }),
	to: z.iso.datetime({ offset: true }),
});

export const storage = z
	.strictObject({
		s3: z.strictObject({
			url: z
				.string()
				.startsWith('s3://')
				.describe('Bucket and path, for example s3://my-bucket/output.'),
			accessKey: z.string().optional(),
			secretAccessKey: z.string().optional(),
			region: z.string().optional(),
		}),
	})
	.describe('An S3 bucket of yours that Copernicus can read or write.');

/** Sentinel Hub lists take a count and the nextToken of the page before. */
export const page = {
	count: z.number().int().min(1).max(100).optional(),
	viewtoken: z
		.string()
		.optional()
		.describe('links.nextToken from the previous page.'),
};
export const links = z.looseObject({
	currentToken: z.string().nullish(),
	nextToken: z.string().nullish(),
	previousToken: z.string().nullish(),
});

export const stacLink = z.looseObject({ href: z.string(), rel: z.string() });
export const stacCollection = z.looseObject({
	id: z.string(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	license: z.string().nullish(),
	extent: record.nullish(),
	links: z.array(stacLink).nullish(),
});
export const stacItem = z.looseObject({
	id: z.string(),
	collection: z.string().nullish(),
	bbox: z.array(z.number()).nullish(),
	geometry: record.nullish(),
	properties: record.nullish(),
	assets: z.record(z.string(), record).nullish(),
	links: z.array(stacLink).nullish(),
});
export const queryables = z.looseObject({
	title: z.string().nullish(),
	// Each value is a JSON Schema of any draft, passed on as it is.
	properties: z.record(z.string(), z.unknown()).nullish(),
});
export const stacWhere = {
	datetime: z
		.string()
		.min(1)
		.describe(
			'An RFC 3339 time or range, for example 2026-06-01T00:00:00Z/2026-06-10T00:00:00Z. Use .. for an open end.',
		),
	bbox: bbox.optional(),
	intersects: geometry
		.optional()
		.describe('GeoJSON geometry. Use this or bbox.'),
	ids: z.array(id).min(1).optional(),
	filter: record
		.optional()
		.describe(
			'CQL2 JSON, for example {"op":"<=","args":[{"property":"eo:cloud_cover"},20]}.',
		),
	fields: z
		.strictObject({
			include: z.array(z.string()).optional(),
			exclude: z.array(z.string()).optional(),
		})
		.optional(),
};
export const oneArea = (args: { bbox?: number[]; intersects?: object }) =>
	!(args.bbox && args.intersects);
export const oneAreaMessage = 'Use bbox or intersects, not both.';
export const cql = (filter: object | undefined) =>
	filter ? { filter, 'filter-lang': 'cql2-json' } : {};

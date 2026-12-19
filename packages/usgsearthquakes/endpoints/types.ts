import { z } from 'zod';

const time = z.union([
	z.iso.date(),
	z.iso.datetime({ offset: true, local: true }),
]);
const code = z.string().trim().min(1).max(128);
const latitude = z.number().min(-90).max(90);
const longitude = z.number().min(-360).max(360);
const depth = z.number().min(-100).max(1000);
const alert = z.enum(['green', 'yellow', 'orange', 'red']);
const intensity = z.number().min(0).max(12);
const gap = z.number().min(0).max(360);
const filters = {
	starttime: time.optional(),
	endtime: time.optional(),
	updatedafter: time.optional(),
	minlatitude: latitude.optional(),
	maxlatitude: latitude.optional(),
	minlongitude: longitude.optional(),
	maxlongitude: longitude.optional(),
	latitude: latitude.optional(),
	longitude: z.number().min(-180).max(180).optional(),
	maxradius: z.number().min(0).max(180).optional(),
	maxradiuskm: z.number().min(0).max(20001.6).optional(),
	minmagnitude: z.number().optional(),
	maxmagnitude: z.number().optional(),
	mindepth: depth.optional(),
	maxdepth: depth.optional(),
	eventtype: code.optional(),
	catalog: code.optional(),
	contributor: code.optional(),
	producttype: code.optional(),
	productcode: code.optional(),
	alertlevel: alert.optional(),
	minalertlevel: alert.optional(),
	maxalertlevel: alert.optional(),
	mincdi: intensity.optional(),
	maxcdi: intensity.optional(),
	minmmi: intensity.optional(),
	maxmmi: intensity.optional(),
	minfelt: z.int().positive().optional(),
	mingap: gap.optional(),
	maxgap: gap.optional(),
	minsig: z.int().optional(),
	maxsig: z.int().optional(),
	includedeleted: z.union([z.boolean(), z.literal('only')]).optional(),
};
const filterSchema = z.strictObject(filters);
function utc(text: string) {
	return Date.parse(
		text.includes('T') && !/(Z|[+-]\d{2}:?\d{2})$/.test(text)
			? text + 'Z'
			: text,
	);
}
function validFilters(a: z.input<typeof filterSchema>) {
	const circle = [a.latitude, a.longitude, a.maxradius ?? a.maxradiuskm].filter(
		(x) => x !== undefined,
	);
	if (circle.length !== 0 && circle.length !== 3) return false;
	if (a.maxradius !== undefined && a.maxradiuskm !== undefined) return false;
	if (a.starttime && a.endtime && utc(a.starttime) > utc(a.endtime))
		return false;
	if (
		a.minlatitude !== undefined &&
		a.maxlatitude !== undefined &&
		a.minlatitude >= a.maxlatitude
	)
		return false;
	if (
		a.minlongitude !== undefined &&
		a.maxlongitude !== undefined &&
		a.minlongitude >= a.maxlongitude
	)
		return false;
	return [
		[a.minmagnitude, a.maxmagnitude],
		[a.mindepth, a.maxdepth],
		[a.mingap, a.maxgap],
		[a.mincdi, a.maxcdi],
		[a.minmmi, a.maxmmi],
		[a.minsig, a.maxsig],
	].every(([min, max]) => min === undefined || max === undefined || min <= max);
}
const text = z.string(),
	num = z.number();
const properties = z.looseObject({
	mag: num.nullable(),
	place: text.nullable(),
	time: num,
	updated: num,
	tz: num.nullish(),
	url: text.nullish(),
	detail: text.nullish(),
	felt: num.nullish(),
	cdi: num.nullish(),
	mmi: num.nullish(),
	alert: text.nullish(),
	status: text,
	tsunami: num.nullish(),
	sig: num.nullish(),
	net: text.nullish(),
	code: text.nullish(),
	ids: text.nullish(),
	sources: text.nullish(),
	types: text.nullish(),
	nst: num.nullish(),
	dmin: num.nullish(),
	rms: num.nullish(),
	gap: num.nullish(),
	magType: text.nullish(),
	type: text,
	title: text.nullish(),
});
const feature = z.looseObject({
	type: z.literal('Feature'),
	id: text,
	properties,
	geometry: z
		.looseObject({
			type: z.literal('Point'),
			coordinates: z.tuple([num, num, num.nullable()]),
		})
		.nullable(),
});
const collection = z.looseObject({
	type: z.literal('FeatureCollection'),
	metadata: z.looseObject({
		generated: num,
		url: text,
		title: text,
		status: z.literal(200),
		api: text.optional(),
		limit: num.optional(),
		offset: num.optional(),
		count: num.optional(),
	}),
	features: z.array(feature),
	bbox: z.array(num).nullish(),
});
const content = z.looseObject({
	contentType: text.nullish(),
	lastModified: num.nullish(),
	length: num.nullish(),
	url: text.nullish(),
	sha256: text.nullish(),
});
const products = z.record(
	text,
	z.array(
		z.looseObject({
			id: text,
			type: text,
			code: text,
			source: text,
			updateTime: num,
			status: text,
			preferredWeight: num.optional(),
			// Product properties vary with the contributing agency and seismic product type.
			properties: z.record(text, z.unknown()).optional(),
			contents: z.union([z.record(text, content), z.tuple([])]).optional(),
		}),
	),
);

export const USGSEarthquakesEndpointInputSchemas = {
	'events.search': z
		.strictObject({
			...filters,
			limit: z.int().min(1).max(20000).optional(),
			offset: z.int().positive().optional(),
			orderby: z
				.enum(['time', 'time-asc', 'magnitude', 'magnitude-asc'])
				.optional(),
		})
		.refine(validFilters),
	'events.count': z.strictObject(filters).refine(validFilters),
	'events.get': z
		.strictObject({
			eventid: code,
			includesuperseded: z.boolean().optional(),
			includedeleted: z.boolean().optional(),
		})
		.refine(
			(a) =>
				!(a.includesuperseded !== undefined && a.includedeleted !== undefined),
		),
	'feeds.summary': z.strictObject({
		period: z.enum(['hour', 'day', 'week', 'month']),
		threshold: z.enum(['all', '1.0', '2.5', '4.5', 'significant']),
	}),
	'catalogs.list': z.strictObject({}),
	'contributors.list': z.strictObject({}),
	'service.version': z.strictObject({}),
} as const;
export const USGSEarthquakesEndpointOutputSchemas = {
	'events.search': collection,
	'events.count': z.looseObject({
		count: z.int().nonnegative(),
		maxAllowed: z.int().positive(),
	}),
	'events.get': feature.extend({ properties: properties.extend({ products }) }),
	'feeds.summary': collection,
	'catalogs.list': z.object({ catalogs: z.array(z.string().min(1)) }),
	'contributors.list': z.object({ contributors: z.array(z.string().min(1)) }),
	'service.version': z.object({
		version: z.string().regex(/^\d+\.\d+\.\d+(?:[-+][\w.-]+)?$/),
	}),
} as const satisfies Record<
	keyof typeof USGSEarthquakesEndpointInputSchemas,
	z.ZodType
>;
export type USGSEarthquakesOperation =
	keyof typeof USGSEarthquakesEndpointInputSchemas;
export type USGSEarthquakesEndpointInputs = {
	[K in USGSEarthquakesOperation]: z.input<
		(typeof USGSEarthquakesEndpointInputSchemas)[K]
	>;
};
export type USGSEarthquakesEndpointOutputs = {
	[K in USGSEarthquakesOperation]: z.output<
		(typeof USGSEarthquakesEndpointOutputSchemas)[K]
	>;
};

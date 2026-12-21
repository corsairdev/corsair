import { z } from 'zod';

const positive = z.int().positive();
const paging = {
	page: positive.optional(),
	per_page: positive.max(5000).optional(),
	language: z
		.string()
		.regex(/^[a-z]{2,3}$/)
		.optional(),
};
const countryCode = z.string().regex(/^[a-zA-Z0-9]{2,3}$/);
const groupCode = z
	.string()
	.regex(/^[a-zA-Z0-9]{2,3}(?:;[a-zA-Z0-9]{2,3})*$/)
	.max(255);
const sourceId = z.union([positive, z.string().regex(/^\d{1,8}$/)]);
const conceptId = z.string().regex(/^[A-Za-z0-9_-]{1,100}$/);
const indicatorCode = z
	.string()
	.trim()
	.min(1)
	.max(256)
	.regex(/^[^/\\?#%;\u0000-\u001f]+$/)
	.refine((v) => v !== '.' && v !== '..');
const observations = z
	.strictObject({
		...paging,
		countries: z.array(countryCode).min(1).max(60).optional(),
		indicators: z.array(indicatorCode).min(1).max(60),
		source: sourceId.optional(),
		date: z
			.string()
			.regex(
				/^(?:YTD:\d{4}|\d{4}(?:Q[1-4]|M(?:0?[1-9]|1[0-2]))?(?::\d{4}(?:Q[1-4]|M(?:0?[1-9]|1[0-2]))?)?)$/,
			)
			.optional(),
		mrv: positive.optional(),
		mrnev: positive.optional(),
		frequency: z.enum(['Y', 'Q', 'M']).optional(),
		footnote: z.boolean().optional(),
		gapfill: z.boolean().optional(),
	})
	.refine((a) => a.indicators.length === 1 || a.source !== undefined)
	.refine(
		(a) => a.mrv !== undefined || (!a.frequency && a.gapfill === undefined),
	)
	.refine(
		(a) => [a.date, a.mrv, a.mrnev].filter((v) => v !== undefined).length <= 1,
	);
const text = z.string();
const count = z.union([z.int().nonnegative(), z.string().regex(/^\d+$/)]);
const pagination = z.looseObject({
	page: count,
	pages: count,
	per_page: count,
	total: count,
	sourceid: text.nullish(),
	lastupdated: text.nullish(),
});
const page = <T extends z.ZodType>(schema: T) =>
	z.object({ pagination, items: z.array(schema) });
const named = z.looseObject({ id: text, value: text });
const classification = named.extend({ iso2code: text.optional() });
const region = z.looseObject({
	id: text,
	code: text,
	iso2code: text,
	name: text,
});
const topic = named.extend({ sourceNote: text.nullish() });
const country = z.looseObject({
	id: text,
	iso2Code: text,
	name: text,
	region: classification,
	adminregion: classification.nullish(),
	incomeLevel: classification,
	lendingType: classification,
	capitalCity: text.nullish(),
	longitude: text.nullish(),
	latitude: text.nullish(),
});
const source = z.looseObject({
	id: text,
	name: text,
	code: text,
	lastupdated: text.nullish(),
	description: text.nullish(),
	url: text.nullish(),
	dataavailability: text.nullish(),
	metadataavailability: text.nullish(),
	concepts: count.nullish(),
});
const indicator = z.looseObject({
	id: text,
	name: text,
	unit: text.nullish(),
	source: named,
	sourceNote: text.nullish(),
	sourceOrganization: text.nullish(),
	topics: z.array(named).nullish(),
});
const observation = z.looseObject({
	indicator: named,
	country: named,
	countryiso3code: text.nullish(),
	date: text,
	value: z.union([text, z.number()]).nullable(),
	unit: text.nullish(),
	obs_status: text.nullish(),
	decimal: count.nullish(),
	footnote: text.nullish(),
});
const sourcePage = <T extends z.ZodType>(schema: T) =>
	pagination.extend({
		source: z.array(
			z.looseObject({
				id: text,
				name: text.nullish(),
				concept: z.array(schema),
			}),
		),
	});
const concept = named;
const typeGroup = z.looseObject({
	id: text,
	metatype: z.array(named.extend({ description: text.nullish() })),
});
const metadata = z.looseObject({
	id: text,
	variable: z.array(
		z.looseObject({
			id: text,
			name: text.nullish(),
			metatype: z.array(z.looseObject({ id: text, value: text.nullable() })),
		}),
	),
});

export const WorldBankEndpointInputSchemas = {
	'observations.list': observations,
	'countries.list': z.strictObject({
		...paging,
		region: groupCode.optional(),
		incomelevel: groupCode.optional(),
		lendingtype: groupCode.optional(),
	}),
	'countries.get': z.strictObject({ ...paging, code: countryCode }),
	'regions.list': z.strictObject({ ...paging }),
	'incomeLevels.list': z.strictObject({ ...paging }),
	'lendingTypes.list': z.strictObject({ ...paging }),
	'topics.list': z.strictObject({ ...paging }),
	'indicators.list': z.strictObject({
		...paging,
		source: sourceId.optional(),
		topic: sourceId.optional(),
	}),
	'indicators.get': z.strictObject({
		...paging,
		indicator: indicatorCode,
		source: sourceId.optional(),
	}),
	'sources.list': z.strictObject({ ...paging }),
	'sources.get': z.strictObject({ ...paging, source: sourceId }),
	'sources.concepts': z.strictObject({ ...paging, source: sourceId }),
	'metadata.types': z.strictObject({
		...paging,
		source: sourceId,
		concept: conceptId.optional(),
	}),
	'metadata.get': z.strictObject({
		...paging,
		source: sourceId,
		concept: conceptId,
		variables: z.array(indicatorCode).min(1).max(50),
		metatype: conceptId.optional(),
	}),
	'metadata.search': z.strictObject({
		...paging,
		source: sourceId,
		query: z
			.string()
			.trim()
			.min(1)
			.max(120)
			.regex(/^[^\\/?#%]+$/)
			.refine((v) => v !== '.' && v !== '..'),
		concept: conceptId.optional(),
	}),
} as const;
export const WorldBankEndpointOutputSchemas = {
	'observations.list': page(observation),
	'countries.list': page(country),
	'countries.get': page(country),
	'regions.list': page(region),
	'incomeLevels.list': page(classification),
	'lendingTypes.list': page(classification),
	'topics.list': page(topic),
	'indicators.list': page(indicator),
	'indicators.get': page(indicator),
	'sources.list': page(source),
	'sources.get': page(source),
	'sources.concepts': sourcePage(concept),
	'metadata.types': sourcePage(typeGroup),
	'metadata.get': sourcePage(metadata),
	'metadata.search': sourcePage(metadata),
} as const satisfies Record<
	keyof typeof WorldBankEndpointInputSchemas,
	z.ZodType
>;
export type WorldBankOperation = keyof typeof WorldBankEndpointInputSchemas;
export type WorldBankEndpointInputs = {
	[K in WorldBankOperation]: z.input<(typeof WorldBankEndpointInputSchemas)[K]>;
};
export type WorldBankEndpointOutputs = {
	[K in WorldBankOperation]: z.output<
		(typeof WorldBankEndpointOutputSchemas)[K]
	>;
};

import { z } from 'zod';

const rorId = z
	.string()
	.regex(/^(?:https:\/\/ror\.org\/)?0[0-9a-hjkmnp-tv-z]{6}\d{2}$/)
	.describe('Bare ROR ID or canonical https://ror.org/ URL.');
const term = z.string().trim().min(1).max(1500);
const paging = {
	page: z
		.number()
		.int()
		.min(1)
		.max(500)
		.optional()
		.describe('One-based page. ROR returns up to 20 records per page.'),
	allStatus: z
		.boolean()
		.optional()
		.describe(
			'Include inactive and withdrawn records in addition to active records.',
		),
};
const filters = {
	...paging,
	status: z.enum(['active', 'inactive', 'withdrawn']).optional(),
	type: z
		.enum([
			'education',
			'healthcare',
			'company',
			'archive',
			'nonprofit',
			'government',
			'facility',
			'other',
			'funder',
		])
		.optional(),
	countryCode: z
		.string()
		.regex(/^[A-Za-z]{2}$/)
		.optional()
		.describe('Two-letter ISO country code.'),
	continentCode: z.enum(['AF', 'AN', 'AS', 'EU', 'NA', 'OC', 'SA']).optional(),
};
const changes = z
	.strictObject({
		...filters,
		from: z.iso.date(),
		until: z.iso.date(),
		field: z
			.enum(['created', 'last_modified'])
			.optional()
			.describe('Defaults to last_modified.'),
	})
	.refine(
		(a) => a.from <= a.until,
		'Use an inclusive date range in chronological order.',
	);
const text = z.string().min(1);
const str = z.string().nullish();
const number = z.union([z.number(), z.string().regex(/^-?\d+(?:\.\d+)?$/)]);
const count = z.union([
	z.number().int().nonnegative(),
	z.string().regex(/^\d+$/),
]);
const identifiers = z.array(
	z.looseObject({ all: z.array(text), preferred: str, type: text }),
);
const location = z.looseObject({
	geonames_id: count.nullish(),
	geonames_details: z
		.looseObject({
			name: str,
			country_code: str,
			country_name: str,
			continent_code: str,
			continent_name: str,
			country_subdivision_name: str,
			lat: number.nullish(),
			lng: number.nullish(),
		})
		.nullish(),
});
const stamp = z.looseObject({ date: text, schema_version: str });
const organization = z.looseObject({
	id: rorId,
	status: text,
	names: z.array(
		z.looseObject({ value: text, types: z.array(text), lang: str }),
	),
	types: z.array(text),
	established: number.nullish(),
	domains: z.array(text).nullish(),
	external_ids: identifiers.nullish(),
	links: z.array(z.looseObject({ type: text, value: text })).nullish(),
	locations: z.array(location).nullish(),
	relationships: z
		.array(z.looseObject({ id: rorId, type: text, label: str }))
		.nullish(),
	admin: z
		.looseObject({ created: stamp.nullish(), last_modified: stamp.nullish() })
		.nullish(),
});
const bucket = z.looseObject({ id: str, title: str, count });
const directory = z.looseObject({
	number_of_results: count,
	items: z.array(organization),
	time_taken: number.nullish(),
	meta: z
		.looseObject({
			types: z.array(bucket).nullish(),
			countries: z.array(bucket).nullish(),
			continents: z.array(bucket).nullish(),
			statuses: z.array(bucket).nullish(),
		})
		.nullish(),
});
const matches = z.looseObject({
	number_of_results: count,
	items: z.array(
		z.looseObject({
			organization,
			chosen: z.boolean(),
			matching_type: text,
			score: number.nullish(),
			substring: str,
		}),
	),
});

export const ROREndpointInputSchemas = {
	'organizations.get': z.strictObject({ rorId }),
	'organizations.list': z.strictObject(paging),
	'organizations.search': z.strictObject({ ...filters, query: term }),
	'organizations.advanced': z.strictObject({
		...filters,
		expression: term.describe(
			'ROR query.advanced expression, including field names and any required escaping.',
		),
	}),
	'organizations.related': z.strictObject({ ...filters, rorId }),
	'organizations.changes': changes,
	'affiliations.match': z.strictObject({ affiliation: term }),
} as const;
export const ROREndpointOutputSchemas = {
	'organizations.get': organization,
	'organizations.list': directory,
	'organizations.search': directory,
	'organizations.advanced': directory,
	'organizations.related': directory,
	'organizations.changes': directory,
	'affiliations.match': matches,
} as const satisfies Record<keyof typeof ROREndpointInputSchemas, z.ZodType>;
export type ROROperation = keyof typeof ROREndpointInputSchemas;
export type ROREndpointInputs = {
	[K in ROROperation]: z.input<(typeof ROREndpointInputSchemas)[K]>;
};
export type ROREndpointOutputs = {
	[K in ROROperation]: z.output<(typeof ROREndpointOutputSchemas)[K]>;
};

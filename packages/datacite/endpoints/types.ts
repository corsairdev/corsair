import { z } from 'zod';

const doi = z
	.string()
	.max(1024)
	.regex(/^10\.\d{4,9}\/[^\s\\]+$/)
	.refine((s) => !s.split('/').some((v) => v === '.' || v === '..'))
	.describe('Bare DataCite DOI including the registered prefix.');
const term = z.string().trim().min(1).max(1500);
const id = z
	.string()
	.max(128)
	.regex(/^[a-z0-9][a-z0-9_-]*(?:\.[a-z0-9_-]+)*$/i);
const prefix = z.string().regex(/^10\.\d{4,9}$/);
const page = {
	page: z
		.number()
		.int()
		.min(1)
		.max(10000)
		.optional()
		.describe(
			'One-based page number. The first 10,000 records are available by page number.',
		),
	size: z
		.number()
		.int()
		.min(0)
		.max(1000)
		.optional()
		.describe('Records per page, normally 25. Set to zero for totals.'),
};
const year = z.number().int().min(1000).max(9999).optional();
const directory = {
	...page,
	query: term.optional(),
	year,
	sort: z
		.enum(['relevance', 'name', '-name', 'created', '-created'])
		.optional(),
};
const expand = {
	publisher: z
		.boolean()
		.optional()
		.describe('Return structured publisher metadata when available.'),
	affiliation: z
		.boolean()
		.optional()
		.describe('Include affiliation identifiers.'),
	enriched: z.boolean().optional(),
};
const minimum = z.number().int().nonnegative().optional();
const search = z
	.strictObject({
		...page,
		...expand,
		query: term
			.optional()
			.describe(
				'Free text or a DataCite field expression, such as titles.title:climate.',
			),
		cursor: z
			.string()
			.min(1)
			.max(4096)
			.optional()
			.describe(
				'Use 1 to begin cursor paging. Read page[cursor] from links.next for later pages.',
			),
		sort: z
			.enum([
				'relevance',
				'name',
				'-name',
				'created',
				'-created',
				'updated',
				'-updated',
				'published',
				'-published',
				'view-count',
				'-view-count',
				'download-count',
				'-download-count',
				'citation-count',
				'-citation-count',
			])
			.optional(),
		providerId: id.optional(),
		clientId: id.optional(),
		prefix: prefix.optional(),
		published: year,
		created: year,
		resourceTypeId: term
			.optional()
			.describe('General resource type such as dataset or software.'),
		resourceType: term.optional(),
		subject: term.optional(),
		funderId: term.optional(),
		affiliationId: term.optional(),
		userId: term.optional().describe('ORCID iD of a creator.'),
		minCitations: minimum,
		minReferences: minimum,
		minViews: minimum,
		minDownloads: minimum,
	})
	.refine(
		(a) =>
			a.cursor === undefined ||
			(a.page === undefined && a.sort === undefined && a.size !== 0),
		'Cursor paging uses creation order and positive page sizes.',
	);
const text = z.string().min(1);
const str = z.string().nullish();
const count = z.union([
	z.number().int().nonnegative(),
	z.string().regex(/^\d+$/),
]);
const identifier = z.looseObject({
	nameIdentifier: str,
	nameIdentifierScheme: str,
	schemeUri: str,
});
const author = z.looseObject({
	name: str,
	givenName: str,
	familyName: str,
	nameType: str,
	nameIdentifiers: z.array(identifier).nullish(),
	affiliation: z
		.array(
			z.union([
				z.string(),
				z.looseObject({ name: str, affiliationIdentifier: str }),
			]),
		)
		.nullish(),
});
const attributes = z.looseObject({
	doi: text,
	prefix: str,
	suffix: str,
	url: str,
	publicationYear: count.nullish(),
	state: str,
	publisher: z
		.union([z.string(), z.looseObject({ name: str, publisherIdentifier: str })])
		.nullish(),
	creators: z.array(author).nullish(),
	contributors: z.array(author).nullish(),
	titles: z
		.array(z.looseObject({ title: z.string(), lang: str, titleType: str }))
		.nullish(),
	subjects: z
		.array(z.looseObject({ subject: str, subjectScheme: str }))
		.nullish(),
	descriptions: z
		.array(z.looseObject({ description: str, descriptionType: str }))
		.nullish(),
	types: z
		.looseObject({
			resourceTypeGeneral: str,
			resourceType: str,
			bibtex: str,
			citeproc: str,
		})
		.nullish(),
	rightsList: z.array(z.looseObject({ rights: str, rightsUri: str })).nullish(),
	relatedIdentifiers: z
		.array(
			z.looseObject({
				relatedIdentifier: str,
				relatedIdentifierType: str,
				relationType: str,
			}),
		)
		.nullish(),
	dates: z.array(z.looseObject({ date: str, dateType: str })).nullish(),
	created: str,
	updated: str,
	registered: str,
	published: str,
	version: str,
	language: str,
	citationCount: count.nullish(),
	viewCount: count.nullish(),
	downloadCount: count.nullish(),
	referenceCount: count.nullish(),
});
const resourceId = z.looseObject({ id: text, type: text });
const link = z.looseObject({
	data: z.union([resourceId, z.array(resourceId)]).nullish(),
});
function resource<K extends string, S extends z.ZodType>(type: K, shape: S) {
	return z.looseObject({
		id: text,
		type: z.literal(type),
		attributes: shape,
		relationships: z.record(z.string(), link).nullish(),
	});
}
const record = resource('dois', attributes);
const common = {
	name: text,
	symbol: str,
	created: str,
	updated: str,
	website: str,
	rorId: str,
};
const client = resource(
	'clients',
	z.looseObject({
		...common,
		description: str,
		software: str,
		clientType: str,
	}),
);
const provider = resource(
	'providers',
	z.looseObject({ ...common, region: str, country: str, memberType: str }),
);
const prefixRecord = resource(
	'prefixes',
	z.looseObject({ prefix: str, created: str, updated: str }),
);
const assignment = z.looseObject({ created: str, updated: str });
const clientPrefix = resource('client-prefixes', assignment);
const providerPrefix = resource('provider-prefixes', assignment);
const links = z.looseObject({ self: str, next: str, related: str }).nullish();
function single<T extends z.ZodType>(item: T) {
	return z.looseObject({ data: item, links });
}
function collection<T extends z.ZodType>(item: T) {
	return z.looseObject({
		data: z.array(item),
		meta: z.looseObject({
			total: count,
			totalPages: count.nullish(),
			page: count.nullish(),
		}),
		links,
	});
}

export const DataCiteEndpointInputSchemas = {
	'dois.get': z.strictObject({ doi, ...expand }),
	'dois.search': search,
	'clients.get': z.strictObject({ clientId: id }),
	'clients.search': z.strictObject({
		...directory,
		providerId: id.optional(),
		software: term.optional(),
	}),
	'prefixes.clients': z.strictObject({
		...page,
		prefix: prefix.optional(),
		clientId: id.optional(),
	}),
	'providers.get': z.strictObject({ providerId: id }),
	'providers.search': z.strictObject({
		...directory,
		consortiumId: id.optional(),
	}),
	'prefixes.providers': z.strictObject({
		...page,
		prefix: prefix.optional(),
		providerId: id.optional(),
	}),
	'prefixes.get': z.strictObject({ prefix: prefix }),
	'prefixes.list': z.strictObject({
		...page,
		year,
		state: z
			.enum(['with-repository', 'without-repository', 'unassigned'])
			.optional(),
	}),
} as const;
export const DataCiteEndpointOutputSchemas = {
	'dois.get': single(record),
	'dois.search': collection(record),
	'clients.get': single(client),
	'clients.search': collection(client),
	'prefixes.clients': collection(clientPrefix),
	'providers.get': single(provider),
	'providers.search': collection(provider),
	'prefixes.providers': collection(providerPrefix),
	'prefixes.get': single(prefixRecord),
	'prefixes.list': collection(prefixRecord),
} as const satisfies Record<
	keyof typeof DataCiteEndpointInputSchemas,
	z.ZodType
>;
export type DataCiteOperation = keyof typeof DataCiteEndpointInputSchemas;
export type DataCiteEndpointInputs = {
	[K in DataCiteOperation]: z.input<(typeof DataCiteEndpointInputSchemas)[K]>;
};
export type DataCiteEndpointOutputs = {
	[K in DataCiteOperation]: z.output<(typeof DataCiteEndpointOutputSchemas)[K]>;
};

import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import { segment } from '../client';
import { operation } from './operation';
import {
	Collection,
	Country,
	Counts,
	Dataset,
	DatasetSummary,
	Download,
	Institution,
	NameMatch,
	Network,
	Node,
	OccDatasetOccurrenceDownloadUsage,
	Occurrence,
	Organization,
	Paper,
	ParsedName,
	Places,
	pageOf,
	Region,
	Related,
	TaxChecklist,
	TaxChecklistMetrics,
	TaxNameUsageSearchResult,
	TaxNameUsageSuggestResult,
	Taxon,
	TaxonInfo,
	TaxTaxonBreakdown,
	TreeTaxon,
	VerbatimOccurrence,
} from './schemas';

const words = z.string().trim().min(1);
const uuid = z
	.string()
	.trim()
	.toLowerCase()
	.regex(
		/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/,
		'use a key such as 7ddf754f-d193-4cc9-b351-99906754a03b',
	);
const taxonKey = z
	.string()
	.trim()
	.regex(/^[A-Za-z0-9:._-]{1,64}$/, 'use a taxon key such as 4QHKG');
const country = z
	.string()
	.trim()
	.toUpperCase()
	.regex(/^[A-Z]{2}$/, 'use a two-letter country code such as DK');
/** The Catalogue of Life, the list of names that gbif.org shows. */
const catalogueOfLife = '7ddf754f-d193-4cc9-b351-99906754a03b';
// GBIF ignores capitals in names and joins both values, so COUNTRY next to country would find more, not less.
const ownInputs = new Set([
	'q',
	'scientificname',
	'taxonkey',
	'checklistkey',
	'country',
	'continent',
	'gadmgid',
	'geodistance',
	'geometry',
	'year',
	'month',
	'eventdate',
	'basisofrecord',
	'mediatype',
	'license',
	'iucnredlistcategory',
	'hascoordinate',
	'hasgeospatialissue',
	'occurrencestatus',
	'datasetkey',
	'publishingorg',
	'institutioncode',
	'collectioncode',
	'catalognumber',
	'recordedby',
	'limit',
	'offset',
	'facet',
	'facetlimit',
]);
// The parameters in GBIF's own specification, each tried against the API. It ignores any other name and returns everything.
const moreFilters = new Set([
	'acceptedTaxonKey',
	'associatedSequences',
	'bed',
	'biostratigraphy',
	'classKey',
	'collectionKey',
	'coordinateUncertaintyInMeters',
	'crawlId',
	'datasetCategory',
	'datasetId',
	'datasetName',
	'day',
	'decimalLatitude',
	'decimalLongitude',
	'degreeOfEstablishment',
	'depth',
	'distanceFromCentroidInMeters',
	'dwcaExtension',
	'earliestAgeOrLowestStage',
	'earliestEonOrLowestEonothem',
	'earliestEpochOrLowestSeries',
	'earliestEraOrLowestErathem',
	'earliestPeriodOrLowestSystem',
	'elevation',
	'endDayOfYear',
	'environments',
	'establishmentMeans',
	'eventId',
	'familyKey',
	'fieldNumber',
	'formation',
	'gadmLevel0Gid',
	'gadmLevel1Gid',
	'gadmLevel2Gid',
	'gadmLevel3Gid',
	'gbifId',
	'gbifRegion',
	'genusKey',
	'geologicalTime',
	'georeferencedBy',
	'group',
	'higherGeography',
	'highestBiostratigraphicZone',
	'hostingOrganizationKey',
	'identifiedBy',
	'identifiedByID',
	'installationKey',
	'institutionKey',
	'isInCluster',
	'island',
	'islandGroup',
	'isSequenced',
	'issue',
	'kingdomKey',
	'lastInterpreted',
	'latestAgeOrHighestStage',
	'latestEonOrHighestEonothem',
	'latestEpochOrHighestSeries',
	'latestEraOrHighestErathem',
	'latestPeriodOrHighestSystem',
	'lifeStage',
	'lithostratigraphy',
	'locality',
	'lowestBiostratigraphicZone',
	'measurementType',
	'measurementTypeID',
	'member',
	'modified',
	'networkKey',
	'nucleotideSequence.endsTrimmed',
	'nucleotideSequence.gapsOrWhitespaceRemoved',
	'nucleotideSequence.gcContent',
	'nucleotideSequence.invalid',
	'nucleotideSequence.naturalLanguageDetected',
	'nucleotideSequence.nFraction',
	'nucleotideSequence.nonACGTNFraction',
	'nucleotideSequence.nonIupacFraction',
	'nucleotideSequence.nRunsCapped',
	'nucleotideSequence.nucleotideSequenceID',
	'nucleotideSequence.sequence',
	'nucleotideSequence.sequenceLength',
	'nucleotideSequence.targetGene',
	'occurrenceId',
	'orderKey',
	'organismId',
	'organismQuantity',
	'organismQuantityType',
	'otherCatalogNumbers',
	'parentEventId',
	'pathway',
	'phylumKey',
	'preparations',
	'previousIdentifications',
	'programme',
	'projectId',
	'protocol',
	'publishedByGbifRegion',
	'publishingCountry',
	'recordedByID',
	'recordNumber',
	'relativeOrganismQuantity',
	'repatriated',
	'sampleSizeUnit',
	'sampleSizeValue',
	'samplingProtocol',
	'sex',
	'speciesKey',
	'startDayOfYear',
	'stateProvince',
	'taxonConceptId',
	'taxonId',
	'taxonomicIssue',
	'taxonomicStatus',
	'typeStatus',
	'verbatimScientificName',
	'waterBody',
]);
const hint = (text: string) => (reply: { count?: number | null }) =>
	reply.count === 0 ? text : undefined;
const noRecords = hint(
	'GBIF found no records. It gives the same answer to a mistake, so check before you say that there are none. A taxon_key must come from the list in checklist_key, and a synonym has almost no records under its own key: use acceptedUsage.key of taxa.match. GBIF does not check the spelling of scientific_name, region_id, codes and names. Records that say a species was looked for and not found are only returned with status ABSENT or ANY.',
);
const noMatch = hint(
	'GBIF found nothing. It gives the same answer to a misspelled word, a key that does not exist and filters that rule each other out. Try other words or fewer filters before you say that there is none. Common names of species are only searched with VERNACULAR in search_in of taxa.search.',
);
const occurrenceFilters = {
	text: words.optional().describe('Words to look for anywhere in the record.'),
	scientific_name: words
		.array()
		.min(1)
		.optional()
		.describe(
			'Exact scientific names. A misspelled one finds nothing. Records of the taxa below them are included. taxon_key is safer.',
		),
	taxon_key: taxonKey
		.array()
		.min(1)
		.optional()
		.describe(
			'Keys from taxa.match, and for a synonym its acceptedUsage.key. Records of the taxa below them are included. A number such as 2435099 is from the older GBIF backbone: match the name again, or give d7dddbf4-2cf0-4f39-9b2a-bb099caae36c as checklist_key.',
		),
	checklist_key: uuid
		.default(catalogueOfLife)
		.describe(
			'The list of names to use. The default is the Catalogue of Life. checklists.list shows the others.',
		),
	country: country
		.array()
		.min(1)
		.optional()
		.describe('Two-letter codes of the countries where it was recorded.'),
	continent: z
		.enum([
			'AFRICA',
			'ANTARCTICA',
			'ASIA',
			'OCEANIA',
			'EUROPE',
			'NORTH_AMERICA',
			'SOUTH_AMERICA',
		])
		.array()
		.min(1)
		.optional()
		.describe('Continents where it was recorded.'),
	region_id: words
		.array()
		.min(1)
		.optional()
		.describe(
			'Regions by GADM ID, such as FRA.8_1. regions.search finds them.',
		),
	near: z
		.strictObject({
			latitude: z.number().min(-90).max(90),
			longitude: z.number().min(-180).max(180),
			km: z.number().positive(),
		})
		.optional()
		.describe('Only records within this many kilometres of a point.'),
	polygon: words
		.optional()
		.describe(
			'Only records inside an area in WKT, such as POLYGON((30 10, 40 40, 20 40, 30 10)). Longitude comes first, and the points run counter-clockwise.',
		),
	year: z
		.string()
		.regex(/^(?:\d{1,4}|\*)(?:,(?:\d{1,4}|\*))?$/, 'use 2024 or 2000,2024')
		.optional()
		.describe('One value, or a range such as 2000,2024.'),
	month: z
		.string()
		.regex(/^\d{1,2}(?:,\d{1,2})?$/, 'use 5 or 5,7')
		.optional()
		.describe('One value, or a range such as 5,7.'),
	date: z
		.string()
		.regex(/^[\d*-]+(?:,[\d*-]+)?$/, 'use 2024-05-01 or 2024-05-01,2024-05-31')
		.optional()
		.describe('One value, or a range such as 2024-05-01,2024-05-31.'),
	basis: z
		.enum([
			'PRESERVED_SPECIMEN',
			'FOSSIL_SPECIMEN',
			'LIVING_SPECIMEN',
			'OBSERVATION',
			'HUMAN_OBSERVATION',
			'MACHINE_OBSERVATION',
			'MATERIAL_SAMPLE',
			'LITERATURE',
			'MATERIAL_CITATION',
			'OCCURRENCE',
			'UNKNOWN',
		])
		.array()
		.min(1)
		.optional()
		.describe(
			'How it was recorded, such as HUMAN_OBSERVATION or PRESERVED_SPECIMEN.',
		),
	media: z
		.enum(['StillImage', 'MovingImage', 'Sound'])
		.array()
		.min(1)
		.optional()
		.describe('Only records with a picture, video or sound.'),
	license: z
		.enum([
			'CC0_1_0',
			'CC_BY_4_0',
			'CC_BY_NC_4_0',
			'UNSPECIFIED',
			'UNSUPPORTED',
		])
		.array()
		.min(1)
		.optional()
		.describe('Only records under these licences.'),
	red_list_category: z
		.enum(['EX', 'EW', 'RE', 'CR', 'EN', 'VU', 'NT', 'LC', 'DD', 'NA', 'NE'])
		.array()
		.min(1)
		.optional()
		.describe('IUCN Red List categories, such as EN for endangered.'),
	has_coordinate: z
		.boolean()
		.optional()
		.describe('Only records with coordinates, or only those without.'),
	has_geospatial_issue: z
		.boolean()
		.optional()
		.describe('false leaves out records whose place looks wrong.'),
	status: z
		.enum(['PRESENT', 'ABSENT', 'ANY'])
		.default('PRESENT')
		.describe(
			'PRESENT, the default, leaves out records that say a species was looked for and not found. ABSENT returns only those, ANY both. In the records the two are called DETECTED and NOT_DETECTED.',
		),
	dataset_key: uuid.array().min(1).optional().describe('Only these datasets.'),
	publisher_key: uuid
		.array()
		.min(1)
		.optional()
		.describe('Only these publishers.'),
	institution_code: words
		.array()
		.min(1)
		.optional()
		.describe(
			'Codes of the institutions that hold the specimen, such as NHMUK.',
		),
	collection_code: words
		.array()
		.min(1)
		.optional()
		.describe('Codes of the collections.'),
	catalog_number: words
		.array()
		.min(1)
		.optional()
		.describe('Numbers of the specimens in their collection.'),
	recorded_by: words
		.array()
		.min(1)
		.optional()
		.describe('Names of the people who recorded it, as written in the record.'),
	more: z
		.record(z.string(), z.string().array().min(1))
		.refine(
			(more) =>
				!Object.keys(more).some((name) => ownInputs.has(name.toLowerCase())),
			'one of these filters has an input of its own',
		)
		.refine(
			(more) => Object.keys(more).every((name) => moreFilters.has(name)),
			'one of these is not a filter of the GBIF occurrence search. Names are written like lifeStage',
		)
		.optional()
		.describe(
			'Any other filter of the GBIF occurrence search, by its exact name there, such as {"lifeStage": ["Juvenile"]}. Others are sex, stateProvince, locality, typeStatus, establishmentMeans, publishingCountry, issue, and elevation and depth in metres, which take ranges such as 100,200. An unknown name is refused, because GBIF would ignore it.',
		),
};
// Built here and not in the inputs, because some adapters read the inputs twice.
function filters(a: z.output<z.ZodObject<typeof occurrenceFilters>>) {
	return {
		...a.more,
		...{
			q: a.text,
			scientificName: a.scientific_name,
			taxonKey: a.taxon_key,
			checklistKey: a.checklist_key,
			country: a.country,
			continent: a.continent,
			gadmGid: a.region_id,
			geoDistance:
				a.near && `${a.near.latitude},${a.near.longitude},${a.near.km}km`,
			geometry: a.polygon,
			year: a.year,
			month: a.month,
			eventDate: a.date,
			basisOfRecord: a.basis,
			mediaType: a.media,
			license: a.license,
			iucnRedListCategory: a.red_list_category,
			hasCoordinate: a.has_coordinate,
			hasGeospatialIssue: a.has_geospatial_issue,
			occurrenceStatus: a.status === 'ANY' ? undefined : a.status,
			datasetKey: a.dataset_key,
			publishingOrg: a.publisher_key,
			institutionCode: a.institution_code,
			collectionCode: a.collection_code,
			catalogNumber: a.catalog_number,
			recordedBy: a.recorded_by,
		},
	};
}

const operations = {
	'taxa.match': operation(
		'Find the taxon for a scientific name, also when the spelling is a little off. Read diagnostics.matchType first: HIGHERRANK means that the key is only that of a wider group, such as the genus, because the name is not known or fits more than one taxon. Giving genus or family can settle it. NONE means no key. When synonym is true, use acceptedUsage.key, because the key of a synonym finds almost no records. diagnostics.confidence is in percent.',
		z.strictObject({
			scientific_name: words.describe(
				'Scientific name, with or without its author, such as Puma concolor. Common names do not work here, use taxa.search.',
			),
			rank: words.optional().describe('Rank, such as SPECIES or GENUS.'),
			kingdom: words
				.optional()
				.describe(
					'Kingdom it belongs to, to tell apart names that are used twice.',
				),
			phylum: words
				.optional()
				.describe(
					'Phylum it belongs to, to tell apart names that are used twice.',
				),
			class: words
				.optional()
				.describe(
					'Class it belongs to, to tell apart names that are used twice.',
				),
			order: words
				.optional()
				.describe(
					'Order it belongs to, to tell apart names that are used twice.',
				),
			family: words
				.optional()
				.describe(
					'Family it belongs to, to tell apart names that are used twice.',
				),
			genus: words
				.optional()
				.describe(
					'Genus it belongs to, to tell apart names that are used twice.',
				),
			strict: z
				.boolean()
				.optional()
				.describe('Match only the name itself, never a higher rank.'),
			verbose: z
				.boolean()
				.optional()
				.describe('Also return the other candidates.'),
			checklist_key: uuid
				.default(catalogueOfLife)
				.describe(
					'The list of names to use. The default is the Catalogue of Life. checklists.list shows the others.',
				),
		}),
		NameMatch,
		(a) => ({
			path: '/v2/species/match',
			query: {
				scientificName: a.scientific_name,
				taxonRank: a.rank,
				kingdom: a.kingdom,
				phylum: a.phylum,
				class: a.class,
				order: a.order,
				family: a.family,
				genus: a.genus,
				strict: a.strict,
				verbose: a.verbose,
				checklistKey: a.checklist_key,
			},
		}),
	),
	'taxa.search': operation(
		'Search taxa by scientific name, common name or author.',
		z.strictObject({
			text: words.optional().describe('Words to look for.'),
			search_in: z
				.enum(['SCIENTIFIC', 'AUTHORSHIP', 'VERNACULAR'])
				.array()
				.min(1)
				.optional()
				.describe(
					'Which names to look at. Add VERNACULAR for common names. The default is SCIENTIFIC.',
				),
			rank: words
				.toUpperCase()
				.array()
				.min(1)
				.optional()
				.describe('Only these ranks, such as SPECIES or FAMILY.'),
			status: z
				.enum([
					'ACCEPTED',
					'PROVISIONALLY_ACCEPTED',
					'SYNONYM',
					'AMBIGUOUS_SYNONYM',
					'MISAPPLIED',
					'BARE_NAME',
				])
				.array()
				.min(1)
				.optional()
				.describe('Only accepted names, synonyms and so on.'),
			within: taxonKey
				.optional()
				.describe('Only taxa inside this one, given by its key.'),
			extinct: z
				.boolean()
				.optional()
				.describe('Only extinct taxa, or only living ones.'),
			environment: z
				.enum(['BRACKISH', 'FRESHWATER', 'MARINE', 'TERRESTRIAL'])
				.array()
				.min(1)
				.optional()
				.describe('Where it lives.'),
			checklist_key: uuid
				.default(catalogueOfLife)
				.describe(
					'The list of names to use. The default is the Catalogue of Life. checklists.list shows the others.',
				),
			limit: z
				.number()
				.int()
				.min(0)
				.max(100)
				.optional()
				.describe('How many results to return, up to 100. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many results to skip, for the next page.'),
		}),
		pageOf(TaxNameUsageSearchResult),
		(a) => ({
			path: `/v2/taxon/search/${segment(a.checklist_key)}`,
			query: {
				q: a.text,
				searchContent: a.search_in,
				taxonRank: a.rank,
				taxonomicStatus: a.status,
				taxonID: a.within,
				extinct: a.extinct,
				environment: a.environment,
				limit: a.limit,
				offset: a.offset,
			},
		}),
		noMatch,
	),
	'taxa.suggest': operation(
		'Complete the start of a scientific name.',
		z.strictObject({
			text: words.describe('The first letters of the name.'),
			rank: words
				.toUpperCase()
				.array()
				.min(1)
				.optional()
				.describe('Only these ranks, such as SPECIES or FAMILY.'),
			status: z
				.enum([
					'ACCEPTED',
					'PROVISIONALLY_ACCEPTED',
					'SYNONYM',
					'AMBIGUOUS_SYNONYM',
					'MISAPPLIED',
					'BARE_NAME',
				])
				.array()
				.min(1)
				.optional()
				.describe('Only accepted names, synonyms and so on.'),
			checklist_key: uuid
				.default(catalogueOfLife)
				.describe(
					'The list of names to use. The default is the Catalogue of Life. checklists.list shows the others.',
				),
			limit: z
				.number()
				.int()
				.min(0)
				.max(100)
				.optional()
				.describe('How many results to return, up to 100. The default is 20.'),
		}),
		TaxNameUsageSuggestResult.array(),
		(a) => ({
			path: `/v2/taxon/suggest/${segment(a.checklist_key)}`,
			query: {
				q: a.text,
				taxonRank: a.rank,
				taxonomicStatus: a.status,
				limit: a.limit,
			},
		}),
	),
	'taxa.get': operation(
		'Read one taxon: name, author, rank, status and parent. For a synonym, acceptedNameUsageID is the key of the accepted taxon.',
		z.strictObject({
			taxon_key: taxonKey.describe(
				'Key of the taxon in that list, such as 4QHKG. taxa.match finds it by name. A number such as 2435099 is from the older GBIF backbone: match the name again, or give d7dddbf4-2cf0-4f39-9b2a-bb099caae36c as checklist_key.',
			),
			checklist_key: uuid
				.default(catalogueOfLife)
				.describe(
					'The list of names to use. The default is the Catalogue of Life. checklists.list shows the others.',
				),
		}),
		Taxon,
		({ checklist_key, taxon_key }) => ({
			path: `/v2/taxon/${segment(checklist_key)}/${segment(taxon_key)}`,
		}),
	),
	'taxa.getInfo': operation(
		'Read everything about one taxon: synonyms, common names, places, pictures, references, threat status and measurements.',
		z.strictObject({
			taxon_key: taxonKey.describe(
				'Key of the taxon in that list, such as 4QHKG. taxa.match finds it by name. A number such as 2435099 is from the older GBIF backbone: match the name again, or give d7dddbf4-2cf0-4f39-9b2a-bb099caae36c as checklist_key.',
			),
			checklist_key: uuid
				.default(catalogueOfLife)
				.describe(
					'The list of names to use. The default is the Catalogue of Life. checklists.list shows the others.',
				),
		}),
		TaxonInfo,
		({ checklist_key, taxon_key }) => ({
			path: `/v2/taxon/${segment(checklist_key)}/${segment(taxon_key)}/info`,
		}),
	),
	'taxa.getClassification': operation(
		'List the taxa above one, from the top down.',
		z.strictObject({
			taxon_key: taxonKey.describe(
				'Key of the taxon in that list, such as 4QHKG. taxa.match finds it by name. A number such as 2435099 is from the older GBIF backbone: match the name again, or give d7dddbf4-2cf0-4f39-9b2a-bb099caae36c as checklist_key.',
			),
			checklist_key: uuid
				.default(catalogueOfLife)
				.describe(
					'The list of names to use. The default is the Catalogue of Life. checklists.list shows the others.',
				),
		}),
		TreeTaxon.array(),
		({ checklist_key, taxon_key }) => ({
			path: `/v2/taxon/tree/${segment(checklist_key)}/${segment(taxon_key)}`,
		}),
	),
	'taxa.listChildren': operation(
		'List the taxa right below one.',
		z.strictObject({
			taxon_key: taxonKey.describe(
				'Key of the taxon in that list, such as 4QHKG. taxa.match finds it by name. A number such as 2435099 is from the older GBIF backbone: match the name again, or give d7dddbf4-2cf0-4f39-9b2a-bb099caae36c as checklist_key.',
			),
			checklist_key: uuid
				.default(catalogueOfLife)
				.describe(
					'The list of names to use. The default is the Catalogue of Life. checklists.list shows the others.',
				),
			limit: z
				.number()
				.int()
				.min(0)
				.max(1000)
				.optional()
				.describe('How many results to return, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many results to skip, for the next page.'),
		}),
		pageOf(TreeTaxon),
		({ checklist_key, taxon_key, ...query }) => ({
			path: `/v2/taxon/tree/${segment(checklist_key)}/${segment(taxon_key)}/children`,
			query,
		}),
		noMatch,
	),
	'taxa.countSpecies': operation(
		'Count the species below a family or a higher taxon, by the next major rank.',
		z.strictObject({
			taxon_key: taxonKey.describe(
				'Key of the taxon in that list, such as 4QHKG. taxa.match finds it by name. A number such as 2435099 is from the older GBIF backbone: match the name again, or give d7dddbf4-2cf0-4f39-9b2a-bb099caae36c as checklist_key.',
			),
			checklist_key: uuid
				.default(catalogueOfLife)
				.describe(
					'The list of names to use. The default is the Catalogue of Life. checklists.list shows the others.',
				),
		}),
		TaxTaxonBreakdown,
		({ checklist_key, taxon_key }) => ({
			path: `/v2/taxon/${segment(checklist_key)}/${segment(taxon_key)}/breakdown`,
		}),
	),
	'taxa.listRelated': operation(
		'List the same taxon in other lists of names.',
		z.strictObject({
			taxon_key: taxonKey.describe(
				'Key of the taxon in that list, such as 4QHKG. taxa.match finds it by name. A number such as 2435099 is from the older GBIF backbone: match the name again, or give d7dddbf4-2cf0-4f39-9b2a-bb099caae36c as checklist_key.',
			),
			checklist_key: uuid
				.default(catalogueOfLife)
				.describe(
					'The list of names to use. The default is the Catalogue of Life. checklists.list shows the others.',
				),
		}),
		Taxon.array(),
		({ checklist_key, taxon_key }) => ({
			path: `/v2/taxon/${segment(checklist_key)}/${segment(taxon_key)}/related`,
		}),
	),
	'taxa.listRoots': operation(
		'List the taxa at the top of a list of names.',
		z.strictObject({
			checklist_key: uuid
				.default(catalogueOfLife)
				.describe(
					'The list of names to use. The default is the Catalogue of Life. checklists.list shows the others.',
				),
			limit: z
				.number()
				.int()
				.min(0)
				.max(1000)
				.optional()
				.describe('How many results to return, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many results to skip, for the next page.'),
		}),
		pageOf(TreeTaxon),
		({ checklist_key, ...query }) => ({
			path: `/v2/taxon/tree/${segment(checklist_key)}`,
			query,
		}),
		noMatch,
	),
	'taxa.parseName': operation(
		'Split a scientific name into genus, species, author and year.',
		z.strictObject({
			names: words.array().min(1).max(100).describe('Scientific names.'),
		}),
		ParsedName.array(),
		({ names }) => ({ path: '/v1/parser/name', body: names }),
	),
	'checklists.list': operation(
		'List the lists of names that the taxa operations can use.',
		z.strictObject({}),
		TaxChecklist.array(),
		() => ({ path: '/v2/taxon/checklist' }),
	),
	'checklists.get': operation(
		'Read one list of names: edition, date, DOI and size.',
		z.strictObject({
			checklist_key: uuid
				.default(catalogueOfLife)
				.describe(
					'The list of names to use. The default is the Catalogue of Life. checklists.list shows the others.',
				),
		}),
		TaxChecklist,
		({ checklist_key }) => ({
			path: `/v2/taxon/checklist/${segment(checklist_key)}`,
		}),
	),
	'checklists.getMetrics': operation(
		'Count the names in a list by rank, status and kind.',
		z.strictObject({
			checklist_key: uuid
				.default(catalogueOfLife)
				.describe(
					'The list of names to use. The default is the Catalogue of Life. checklists.list shows the others.',
				),
		}),
		TaxChecklistMetrics,
		({ checklist_key }) => ({
			path: `/v2/taxon/checklist/${segment(checklist_key)}/metrics`,
		}),
	),
	'occurrences.search': operation(
		'Search records of where and when plants, animals and fungi were seen or collected. Every filter has to match, and values in one list are alternatives. Goes up to 100,000 records. elevation and depth are in metres, coordinateUncertaintyInMeters says how exact the place is.',
		z.strictObject({
			...occurrenceFilters,
			limit: z
				.number()
				.int()
				.min(0)
				.max(300)
				.optional()
				.describe('How many results to return, up to 300. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many results to skip, for the next page.'),
		}),
		pageOf(Occurrence),
		(a) => ({
			path: '/v1/occurrence/search',
			query: { ...filters(a), limit: a.limit, offset: a.offset },
		}),
		noRecords,
	),
	'occurrences.countBy': operation(
		'Count records by one field, such as year, country or species. Takes the same filters as occurrences.search and returns the most frequent values first. As there, records that say a species was not found are left out unless status asks for them.',
		z.strictObject({
			by: z
				.enum([
					'datasetKey',
					'speciesKey',
					'genusKey',
					'familyKey',
					'country',
					'continent',
					'year',
					'month',
					'basisOfRecord',
					'publishingCountry',
					'publishingOrg',
					'gadmGid',
					'license',
					'mediaType',
					'iucnRedListCategory',
					'institutionCode',
					'collectionCode',
					'recordedBy',
					'occurrenceStatus',
				])
				.describe('The field to count by.'),
			top: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.default(20)
				.describe(
					'How many values to return. The default is 20. When you get as many as you asked for, there can be more, so raise it before adding them up. count is the total of all records.',
				),
			...occurrenceFilters,
		}),
		Counts,
		(a) => ({
			path: '/v1/occurrence/search',
			query: { ...filters(a), facet: a.by, facetLimit: a.top, limit: 0 },
		}),
		noRecords,
	),
	'occurrences.get': operation(
		'Read one record: species, place, date, who recorded it, pictures, licence and quality issues.',
		z.strictObject({
			occurrence_key: z
				.number()
				.int()
				.positive()
				.describe('Number of the record, from key in occurrences.search.'),
		}),
		Occurrence,
		({ occurrence_key }) => ({
			path: `/v1/occurrence/${segment(occurrence_key)}`,
		}),
	),
	'occurrences.getVerbatim': operation(
		'Read a record as the publisher wrote it, before GBIF interpreted it.',
		z.strictObject({
			occurrence_key: z
				.number()
				.int()
				.positive()
				.describe('Number of the record, from key in occurrences.search.'),
		}),
		VerbatimOccurrence,
		({ occurrence_key }) => ({
			path: `/v1/occurrence/${segment(occurrence_key)}/verbatim`,
		}),
	),
	'occurrences.listRelated': operation(
		'List records that may be of the same specimen or sighting, such as duplicates in other collections. GBIF calls this experimental. An empty list only means that GBIF found no likely match.',
		z.strictObject({
			occurrence_key: z
				.number()
				.int()
				.positive()
				.describe('Number of the record, from key in occurrences.search.'),
		}),
		Related,
		({ occurrence_key }) => ({
			path: `/v1/occurrence/${segment(occurrence_key)}/experimental/related`,
		}),
	),
	'occurrences.suggestValues': operation(
		'Complete the start of a value that is used in records, such as the name of a collector or an institution code.',
		z.strictObject({
			field: z
				.enum([
					'catalogNumber',
					'collectionCode',
					'datasetName',
					'eventId',
					'identifiedBy',
					'institutionCode',
					'locality',
					'occurrenceId',
					'organismId',
					'otherCatalogNumbers',
					'parentEventId',
					'recordNumber',
					'recordedBy',
					'samplingProtocol',
					'stateProvince',
					'waterBody',
				])
				.describe('Which field.'),
			text: words.describe('The first letters.'),
			limit: z
				.number()
				.int()
				.min(0)
				.max(100)
				.optional()
				.describe('How many results to return, up to 100. The default is 20.'),
		}),
		z.string().array(),
		(a) => ({
			path: `/v1/occurrence/search/${segment(a.field)}`,
			query: { q: a.text, limit: a.limit },
		}),
	),
	'datasets.search': operation(
		'Search datasets by words, kind, country, publisher or licence.',
		z.strictObject({
			text: words.optional().describe('Words to look for.'),
			type: z
				.enum(['OCCURRENCE', 'CHECKLIST', 'METADATA', 'SAMPLING_EVENT'])
				.optional()
				.describe(
					'Kind of dataset. CHECKLIST holds names, OCCURRENCE holds records.',
				),
			publishing_country: country
				.optional()
				.describe('Two-letter code of the country of the publisher.'),
			publisher_key: uuid.optional().describe('Only this publisher.'),
			network_key: uuid.optional().describe('Only this network.'),
			license: z
				.enum([
					'CC0_1_0',
					'CC_BY_4_0',
					'CC_BY_NC_4_0',
					'UNSPECIFIED',
					'UNSUPPORTED',
				])
				.optional()
				.describe('Only this licence.'),
			keyword: words.optional().describe('Only datasets with this keyword.'),
			limit: z
				.number()
				.int()
				.min(0)
				.max(1000)
				.optional()
				.describe('How many results to return, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many results to skip, for the next page.'),
		}),
		pageOf(DatasetSummary),
		(a) => ({
			path: '/v1/dataset/search',
			query: {
				q: a.text,
				type: a.type,
				publishingCountry: a.publishing_country,
				publishingOrg: a.publisher_key,
				networkKey: a.network_key,
				license: a.license,
				keyword: a.keyword,
				limit: a.limit,
				offset: a.offset,
			},
		}),
		noMatch,
	),
	'datasets.get': operation(
		'Read one dataset: title, description, citation, licence, contacts and what it covers. Cite this when you use its records. deleted means that it is gone from GBIF, and duplicateOfDatasetKey names the dataset that replaced it.',
		z.strictObject({
			dataset_key: uuid.describe(
				'Key of the dataset, such as 50c9509d-22c7-4a22-a47d-8c48425ef4a7.',
			),
		}),
		Dataset,
		({ dataset_key }) => ({ path: `/v1/dataset/${segment(dataset_key)}` }),
	),
	'datasets.findByDoi': operation(
		'Find the datasets that have a DOI.',
		z.strictObject({
			doi: z
				.string()
				.trim()
				.regex(/^10\.\d+\/[^\s/?#]+$/, 'use a DOI such as 10.15468/ab3s5x')
				.describe('DOI, such as 10.15468/ab3s5x.'),
		}),
		pageOf(Dataset),
		({ doi }) => ({
			path: `/v1/dataset/doi/${doi.split('/').map(segment).join('/')}`,
		}),
		noMatch,
	),
	'datasets.getMetadataFile': operation(
		'Download the full description of a dataset as an EML (XML) file.',
		z.strictObject({
			dataset_key: uuid.describe(
				'Key of the dataset, such as 50c9509d-22c7-4a22-a47d-8c48425ef4a7.',
			),
		}),
		FileOutputSchema,
		({ dataset_key }) => ({
			path: `/v1/dataset/${dataset_key}/document`,
			file: `${dataset_key}.xml`,
		}),
	),
	'datasets.listDownloads': operation(
		'List the downloads that held records of a dataset.',
		z.strictObject({
			dataset_key: uuid.describe(
				'Key of the dataset, such as 50c9509d-22c7-4a22-a47d-8c48425ef4a7.',
			),
			limit: z
				.number()
				.int()
				.min(0)
				.max(100)
				.optional()
				.describe('How many results to return, up to 100. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many results to skip, for the next page.'),
		}),
		pageOf(OccDatasetOccurrenceDownloadUsage),
		({ dataset_key, ...query }) => ({
			path: `/v1/occurrence/download/dataset/${segment(dataset_key)}`,
			query,
		}),
		noMatch,
	),
	'downloads.get': operation(
		'Read a download that someone made on gbif.org: its filters, status, size in bytes, licence, DOI to cite and link to the file. The file may be deleted after eraseAfter.',
		z.strictObject({
			download_key: z
				.string()
				.regex(
					/^\d{7}-\d{15}$/,
					'use a download key such as 0016564-261214114630708',
				)
				.describe(
					'Key of the download, from its page on gbif.org or from datasets.listDownloads.',
				),
		}),
		Download,
		({ download_key }) => ({
			path: `/v1/occurrence/download/${segment(download_key)}`,
		}),
	),
	'downloads.listDatasets': operation(
		'List the datasets in a download, with the number of records from each.',
		z.strictObject({
			download_key: z
				.string()
				.regex(
					/^\d{7}-\d{15}$/,
					'use a download key such as 0016564-261214114630708',
				)
				.describe(
					'Key of the download, from its page on gbif.org or from datasets.listDownloads.',
				),
			limit: z
				.number()
				.int()
				.min(0)
				.max(1000)
				.optional()
				.describe('How many results to return, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many results to skip, for the next page.'),
		}),
		pageOf(OccDatasetOccurrenceDownloadUsage),
		({ download_key, ...query }) => ({
			path: `/v1/occurrence/download/${segment(download_key)}/datasets`,
			query,
		}),
		noMatch,
	),
	'publishers.search': operation(
		'Search the museums, universities and other organizations that publish data.',
		z.strictObject({
			text: words.optional().describe('Words to look for in the publisher.'),
			limit: z
				.number()
				.int()
				.min(0)
				.max(1000)
				.optional()
				.describe('How many results to return, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many results to skip, for the next page.'),
		}),
		pageOf(Organization),
		(a) => ({
			path: '/v1/organization',
			query: { q: a.text, limit: a.limit, offset: a.offset },
		}),
		noMatch,
	),
	'publishers.get': operation(
		'Read one publisher. deleted means that it is gone from GBIF.',
		z.strictObject({
			publisher_key: uuid.describe(
				'Key of the publisher, such as 28eb1a3f-1c15-4a95-931a-4af90ecb574d.',
			),
		}),
		Organization,
		({ publisher_key }) => ({
			path: `/v1/organization/${segment(publisher_key)}`,
		}),
	),
	'publishers.listDatasets': operation(
		'List the datasets of a publisher.',
		z.strictObject({
			publisher_key: uuid.describe(
				'Key of the publisher, such as 28eb1a3f-1c15-4a95-931a-4af90ecb574d.',
			),
			limit: z
				.number()
				.int()
				.min(0)
				.max(1000)
				.optional()
				.describe('How many results to return, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many results to skip, for the next page.'),
		}),
		pageOf(Dataset),
		({ publisher_key, ...query }) => ({
			path: `/v1/organization/${segment(publisher_key)}/publishedDataset`,
			query,
		}),
		noMatch,
	),
	'networks.search': operation(
		'Search the networks that group datasets by theme, such as ocean life.',
		z.strictObject({
			text: words.optional().describe('Words to look for in the network.'),
			limit: z
				.number()
				.int()
				.min(0)
				.max(1000)
				.optional()
				.describe('How many results to return, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many results to skip, for the next page.'),
		}),
		pageOf(Network),
		(a) => ({
			path: '/v1/network',
			query: { q: a.text, limit: a.limit, offset: a.offset },
		}),
		noMatch,
	),
	'networks.get': operation(
		'Read one network. deleted means that it is gone from GBIF.',
		z.strictObject({
			network_key: uuid.describe(
				'Key of the network, such as 2b7c7b4f-4d4f-40d3-94de-c28b6fa054a6.',
			),
		}),
		Network,
		({ network_key }) => ({ path: `/v1/network/${segment(network_key)}` }),
	),
	'networks.listDatasets': operation(
		'List the datasets in a network.',
		z.strictObject({
			network_key: uuid.describe(
				'Key of the network, such as 2b7c7b4f-4d4f-40d3-94de-c28b6fa054a6.',
			),
			limit: z
				.number()
				.int()
				.min(0)
				.max(1000)
				.optional()
				.describe('How many results to return, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many results to skip, for the next page.'),
		}),
		pageOf(Dataset),
		({ network_key, ...query }) => ({
			path: `/v1/network/${segment(network_key)}/constituents`,
			query,
		}),
		noMatch,
	),
	'nodes.search': operation(
		'Search the national and thematic GBIF offices.',
		z.strictObject({
			text: words.optional().describe('Words to look for in the office.'),
			limit: z
				.number()
				.int()
				.min(0)
				.max(1000)
				.optional()
				.describe('How many results to return, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many results to skip, for the next page.'),
		}),
		pageOf(Node),
		(a) => ({
			path: '/v1/node',
			query: { q: a.text, limit: a.limit, offset: a.offset },
		}),
		noMatch,
	),
	'nodes.getByCountry': operation(
		'Read the GBIF office of a country.',
		z.strictObject({
			country: country.describe('Two-letter code of the country.'),
		}),
		Node,
		({ country }) => ({ path: `/v1/node/country/${segment(country)}` }),
	),
	'institutions.search': operation(
		'Search museums, herbaria and other institutions that keep specimens.',
		z.strictObject({
			text: words.optional().describe('Words to look for in the institution.'),
			country: country.optional().describe('Two-letter code of the country.'),
			city: words.optional().describe('City.'),
			code: words.optional().describe('Its code, such as NHMUK.'),
			limit: z
				.number()
				.int()
				.min(0)
				.max(1000)
				.optional()
				.describe('How many results to return, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many results to skip, for the next page.'),
		}),
		pageOf(Institution),
		(a) => ({
			path: '/v1/grscicoll/institution',
			query: {
				q: a.text,
				country: a.country,
				city: a.city,
				code: a.code,
				limit: a.limit,
				offset: a.offset,
			},
		}),
		noMatch,
	),
	'institutions.get': operation(
		'Read one institution. deleted means that it is gone, replacedBy names the one that took its place, and convertedToCollection the collection it became.',
		z.strictObject({
			institution_key: uuid.describe(
				'Key of the institution, such as f829b21c-976f-4e62-bad6-46d05af311f6.',
			),
		}),
		Institution,
		({ institution_key }) => ({
			path: `/v1/grscicoll/institution/${segment(institution_key)}`,
		}),
	),
	'collections.search': operation(
		'Search collections of specimens, such as a herbarium.',
		z.strictObject({
			text: words.optional().describe('Words to look for in the collection.'),
			country: country.optional().describe('Two-letter code of the country.'),
			city: words.optional().describe('City.'),
			code: words.optional().describe('Its code, such as NHMUK.'),
			institution_key: uuid
				.optional()
				.describe('Only collections of this institution.'),
			limit: z
				.number()
				.int()
				.min(0)
				.max(1000)
				.optional()
				.describe('How many results to return, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many results to skip, for the next page.'),
		}),
		pageOf(Collection),
		(a) => ({
			path: '/v1/grscicoll/collection',
			query: {
				q: a.text,
				country: a.country,
				city: a.city,
				code: a.code,
				institutionKey: a.institution_key,
				limit: a.limit,
				offset: a.offset,
			},
		}),
		noMatch,
	),
	'collections.get': operation(
		'Read one collection. deleted means that it is gone, and replacedBy names the one that took its place.',
		z.strictObject({
			collection_key: uuid.describe(
				'Key of the collection, such as 592e39fd-7217-445d-b8ed-f6f6ac690ba1.',
			),
		}),
		Collection,
		({ collection_key }) => ({
			path: `/v1/grscicoll/collection/${segment(collection_key)}`,
		}),
	),
	'literature.search': operation(
		'Search scientific papers that use or mention GBIF data.',
		z.strictObject({
			text: words.optional().describe('Words to look for.'),
			relevance: z
				.enum([
					'GBIF_USED',
					'GBIF_CITED',
					'GBIF_DISCUSSED',
					'GBIF_PRIMARY',
					'GBIF_ACKNOWLEDGED',
					'GBIF_PUBLISHED',
					'GBIF_AUTHOR',
					'GBIF_MENTIONED',
					'GBIF_FUNDED',
				])
				.optional()
				.describe('How the paper relates to GBIF.'),
			year: z
				.string()
				.regex(/^\d{4}(?:,\d{4})?$/, 'use 2024 or 2020,2024')
				.optional()
				.describe('One value, or a range such as 2020,2024.'),
			dataset_key: uuid
				.optional()
				.describe('Only papers that used this dataset.'),
			limit: z
				.number()
				.int()
				.min(0)
				.max(1000)
				.optional()
				.describe('How many results to return, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many results to skip, for the next page.'),
		}),
		pageOf(Paper),
		(a) => ({
			path: '/v1/literature/search',
			query: {
				q: a.text,
				relevance: a.relevance,
				year: a.year,
				gbifDatasetKey: a.dataset_key,
				limit: a.limit,
				offset: a.offset,
			},
		}),
		noMatch,
	),
	'regions.search': operation(
		'Search countries, provinces and districts by name, for their region ID (GADM).',
		z.strictObject({
			text: words.optional().describe('Name of the region.'),
			level: z
				.enum(['0', '1', '2', '3'])
				.optional()
				.describe('0 is a country, 1 its first level, and so on.'),
			inside: words
				.optional()
				.describe('Only regions inside this one, given by its ID.'),
			limit: z
				.number()
				.int()
				.min(0)
				.max(1000)
				.optional()
				.describe('How many results to return, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many results to skip, for the next page.'),
		}),
		pageOf(Region),
		(a) => ({
			path: '/v1/geocode/gadm/search',
			query: {
				q: a.text,
				gadmLevel: a.level,
				gadmGid: a.inside,
				limit: a.limit,
				offset: a.offset,
			},
		}),
		noMatch,
	),
	'regions.get': operation(
		'Read one region and the ones it lies in.',
		z.strictObject({
			region_id: z
				.string()
				.regex(
					/^[A-Z]{3}(?:\.\d+)*(?:_\d+)?$/,
					'use a region ID such as FRA.8_1',
				)
				.describe('Region ID, such as FRA or FRA.8_1.'),
		}),
		Region,
		({ region_id }) => ({ path: `/v1/geocode/gadm/${segment(region_id)}` }),
	),
	'regions.listInside': operation(
		'List the regions inside one.',
		z.strictObject({
			region_id: z
				.string()
				.regex(
					/^[A-Z]{3}(?:\.\d+)*(?:_\d+)?$/,
					'use a region ID such as FRA.8_1',
				)
				.describe('Region ID, such as FRA or FRA.8_1.'),
		}),
		Region.array(),
		({ region_id }) => ({
			path: `/v1/geocode/gadm/${segment(region_id)}/subdivisions`,
		}),
	),
	'regions.findByPoint': operation(
		'Find the country, region and sea at a point. distance is in degrees: 0 means that the point lies inside, more means only close by.',
		z.strictObject({
			latitude: z.number().min(-90).max(90).describe('Latitude in degrees.'),
			longitude: z
				.number()
				.min(-180)
				.max(180)
				.describe('Longitude in degrees.'),
		}),
		Places,
		(a) => ({
			path: '/v1/geocode/reverse',
			query: { lat: a.latitude, lng: a.longitude },
		}),
	),
	'reference.listNames': operation(
		'List the names of the fixed lists that GBIF uses, such as BasisOfRecord or Continent.',
		z.strictObject({}),
		z.string().array(),
		() => ({ path: '/v1/enumeration/basic' }),
	),
	'reference.listValues': operation(
		'List the values in one fixed list.',
		z.strictObject({
			name: z
				.string()
				.regex(/^\w+$/, 'use a name from reference.listNames')
				.describe('Name from reference.listNames.'),
		}),
		z.string().array(),
		({ name }) => ({ path: `/v1/enumeration/basic/${segment(name)}` }),
	),
	'reference.listCountries': operation(
		'List the countries with their codes and GBIF region.',
		z.strictObject({}),
		Country.array(),
		() => ({ path: '/v1/enumeration/country' }),
	),
};

export const gbifEndpoints = {
	taxa: {
		match: operations['taxa.match'].endpoint,
		search: operations['taxa.search'].endpoint,
		suggest: operations['taxa.suggest'].endpoint,
		get: operations['taxa.get'].endpoint,
		getInfo: operations['taxa.getInfo'].endpoint,
		getClassification: operations['taxa.getClassification'].endpoint,
		listChildren: operations['taxa.listChildren'].endpoint,
		countSpecies: operations['taxa.countSpecies'].endpoint,
		listRelated: operations['taxa.listRelated'].endpoint,
		listRoots: operations['taxa.listRoots'].endpoint,
		parseName: operations['taxa.parseName'].endpoint,
	},
	checklists: {
		list: operations['checklists.list'].endpoint,
		get: operations['checklists.get'].endpoint,
		getMetrics: operations['checklists.getMetrics'].endpoint,
	},
	occurrences: {
		search: operations['occurrences.search'].endpoint,
		countBy: operations['occurrences.countBy'].endpoint,
		get: operations['occurrences.get'].endpoint,
		getVerbatim: operations['occurrences.getVerbatim'].endpoint,
		listRelated: operations['occurrences.listRelated'].endpoint,
		suggestValues: operations['occurrences.suggestValues'].endpoint,
	},
	datasets: {
		search: operations['datasets.search'].endpoint,
		get: operations['datasets.get'].endpoint,
		findByDoi: operations['datasets.findByDoi'].endpoint,
		getMetadataFile: operations['datasets.getMetadataFile'].endpoint,
		listDownloads: operations['datasets.listDownloads'].endpoint,
	},
	downloads: {
		get: operations['downloads.get'].endpoint,
		listDatasets: operations['downloads.listDatasets'].endpoint,
	},
	publishers: {
		search: operations['publishers.search'].endpoint,
		get: operations['publishers.get'].endpoint,
		listDatasets: operations['publishers.listDatasets'].endpoint,
	},
	networks: {
		search: operations['networks.search'].endpoint,
		get: operations['networks.get'].endpoint,
		listDatasets: operations['networks.listDatasets'].endpoint,
	},
	nodes: {
		search: operations['nodes.search'].endpoint,
		getByCountry: operations['nodes.getByCountry'].endpoint,
	},
	institutions: {
		search: operations['institutions.search'].endpoint,
		get: operations['institutions.get'].endpoint,
	},
	collections: {
		search: operations['collections.search'].endpoint,
		get: operations['collections.get'].endpoint,
	},
	literature: {
		search: operations['literature.search'].endpoint,
	},
	regions: {
		search: operations['regions.search'].endpoint,
		get: operations['regions.get'].endpoint,
		listInside: operations['regions.listInside'].endpoint,
		findByPoint: operations['regions.findByPoint'].endpoint,
	},
	reference: {
		listNames: operations['reference.listNames'].endpoint,
		listValues: operations['reference.listValues'].endpoint,
		listCountries: operations['reference.listCountries'].endpoint,
	},
};

type Operations = typeof operations;
type OperationId = keyof Operations;
export type GbifEndpointInputs = {
	[Id in OperationId]: z.input<Operations[Id]['input']>;
};
export type GbifEndpointOutputs = {
	[Id in OperationId]: z.output<Operations[Id]['output']>;
};

// Object.fromEntries loses which ID belongs to which schema. Each entry below keeps its own ID, so the types still hold.
export const gbifEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { input, output }]) => [
		id,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const gbifEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([id, { description }]) => [
		id,
		{ riskLevel: 'read', description },
	]),
) as { [Id in OperationId]: { riskLevel: 'read'; description: string } };
export const gbifEndpointInputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { input }]) => [id, input]),
) as { [Id in OperationId]: Operations[Id]['input'] };
export const gbifEndpointOutputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { output }]) => [id, output]),
) as { [Id in OperationId]: Operations[Id]['output'] };

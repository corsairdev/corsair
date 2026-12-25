import { z } from 'zod';
import { segment } from '../client';
import { operation } from './operation';
import {
	BooleanStats,
	DateStats,
	EnumInfo,
	EnumStats,
	exported,
	FhirBundle,
	FieldNode,
	GzipStats,
	IntegerStats,
	ListSizes,
	PagedStudies,
	SearchDocument,
	StringStats,
	Study,
	Version,
} from './schemas';

const words = z.string().trim().min(1);
/** The API does not read numbers such as 1e-7. */
const decimal = (value: number) =>
	value.toLocaleString('en-US', {
		useGrouping: false,
		maximumFractionDigits: 20,
	});
const distance = (n: { latitude: number; longitude: number; miles: number }) =>
	`distance(${decimal(n.latitude)},${decimal(n.longitude)},${decimal(n.miles)}mi)`;
const nctId = z
	.string()
	.trim()
	.toUpperCase()
	.regex(/^NCT\d{8}$/, 'use an NCT number such as NCT04512547');
const pieces = z
	.string()
	.regex(/^@?[\w.]+$/, 'use a field name such as BriefTitle')
	.array();
const status = z.enum([
	'ACTIVE_NOT_RECRUITING',
	'COMPLETED',
	'ENROLLING_BY_INVITATION',
	'NOT_YET_RECRUITING',
	'RECRUITING',
	'SUSPENDED',
	'TERMINATED',
	'WITHDRAWN',
	'AVAILABLE',
	'NO_LONGER_AVAILABLE',
	'TEMPORARILY_NOT_AVAILABLE',
	'APPROVED_FOR_MARKETING',
	'WITHHELD',
	'UNKNOWN',
]);
/** The registry answers a slip in the words in the same way as a search without studies. The page after a full last one is empty too. */
const nothingFound = (
	reply: { studies: object[]; totalCount?: number | null },
	{ page_token }: { page_token?: string },
) =>
	reply.studies.length || reply.totalCount || page_token
		? undefined
		: 'No study matches every input. That can be a slip in the request: small and, or and not are read as words, so write them in capitals. A misspelled word, an NCT number that does not exist and an unknown value in agg_filters find nothing either. Try fewer inputs before you say that there are no studies.';

const operations = {
	'studies.search': operation(
		'Search clinical studies by condition, treatment, sponsor, place, status or ID. Without inputs it pages through every study. An empty reply has a note with what to check.',
		z.strictObject({
			condition: words
				.optional()
				.describe(
					'Condition or disease. Plain words work, and AND, OR, NOT in capitals, brackets and "exact phrases" too. Small ones are read as words: in December 2026 diabetes or asthma found 9 studies, and diabetes OR asthma 30,045.',
				),
			intervention: words
				.optional()
				.describe(
					'Drug, device, procedure or other treatment. Plain words work, and AND, OR, NOT in capitals, brackets and "exact phrases" too. Small ones are read as words, such as diabetes or asthma.',
				),
			term: words
				.optional()
				.describe(
					'Any other words, searched in most fields. AREA[Field]value searches one field, such as AREA[LocationCity]Boston. For studies with an open site in a city: SEARCH[Location](AREA[LocationCity]Boston AND AREA[LocationStatus]RECRUITING).',
				),
			location: words
				.optional()
				.describe(
					'City, state, country or name of a site. The status is the one of the study. A site near by can be closed or not open yet: ask for LocationCity, LocationStatus and LocationContactName in fields, and check the site.',
				),
			title: words.optional().describe('Words in the title or acronym.'),
			outcome: words.optional().describe('What the study measures.'),
			sponsor: words.optional().describe('Lead sponsor or collaborator.'),
			lead_sponsor: words.optional().describe('Lead sponsor only.'),
			study_id: words
				.optional()
				.describe('NCT number, or an ID the sponsor or a funder gave it.'),
			patient: words
				.optional()
				.describe(
					'Words that describe a patient, matched with the fields a patient would look at.',
				),
			status: status
				.array()
				.min(1)
				.optional()
				.describe(
					'Only studies with one of these recruitment statuses. This is the status of the whole study, not of each site.',
				),
			near: z
				.strictObject({
					latitude: z.number().min(-90).max(90),
					longitude: z.number().min(-180).max(180),
					miles: z.number().positive(),
				})
				.optional()
				.describe(
					'Only studies with a site within this many miles of a point. The status is the one of the study. A site near by can be closed or not open yet: ask for LocationCity, LocationStatus and LocationContactName in fields, and check the site.',
				),
			nct_ids: nctId
				.array()
				.min(1)
				.max(1000)
				.optional()
				.describe(
					'Only these studies. A number that does not exist is left out of the reply, and the old number of a merged study returns the study under its new number.',
				),
			advanced: words
				.optional()
				.describe(
					"A filter in the site's own search language, such as AREA[StartDate]RANGE[2024-01-01,MAX] or AREA[Phase]PHASE3.",
				),
			agg_filters: words
				.optional()
				.describe(
					'The filters of the website, such as phase:3,results:with or sex:f,ages:child. A value that does not exist, such as phase:9, finds nothing.',
				),
			fields: pieces
				.min(1)
				.optional()
				.describe(
					'Return only these parts, such as NCTId, BriefTitle, OverallStatus or a whole module such as EligibilityModule. Name NCTId as well, or you cannot tell which study it is. A full study is about 17 KB on average. model.fields lists them all.',
				),
			sort: z
				.string()
				.regex(/^@?\w+(?::(?:asc|desc))?$/, 'write Field:asc or Field:desc')
				.array()
				.min(1)
				.max(2)
				.optional()
				.describe(
					'Order by date or number fields, such as LastUpdatePostDate:desc, or @relevance.',
				),
			count_total: z
				.boolean()
				.optional()
				.describe('Also return totalCount. It comes with the first page only.'),
			page_size: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('How many studies to return, up to 1000. The default is 10.'),
			page_token: words
				.optional()
				.describe(
					'The nextPageToken of the last reply. Keep every other input the same.',
				),
		}),
		PagedStudies,
		(a) => ({
			path: '/studies',
			query: {
				'query.cond': a.condition,
				'query.intr': a.intervention,
				'query.term': a.term,
				'query.locn': a.location,
				'query.titles': a.title,
				'query.outc': a.outcome,
				'query.spons': a.sponsor,
				'query.lead': a.lead_sponsor,
				'query.id': a.study_id,
				'query.patient': a.patient,
				'filter.overallStatus': a.status?.join(','),
				'filter.geo': a.near && distance(a.near),
				'filter.ids': a.nct_ids?.join(','),
				'filter.advanced': a.advanced,
				aggFilters: a.agg_filters,
				fields: a.fields?.join(','),
				sort: a.sort?.join(','),
				countTotal: a.count_total,
				pageSize: a.page_size,
				pageToken: a.page_token,
			},
		}),
		nothingFound,
	),
	'studies.get': operation(
		'Read one study: design, arms, eligibility, sites, contacts, outcomes and, when posted, results and side effects.',
		z.strictObject({
			nct_id: nctId.describe(
				'NCT number, such as NCT04512547. An old number of a merged study works too: the study comes back under its new number, so ask for NCTId and compare.',
			),
			fields: pieces
				.min(1)
				.optional()
				.describe(
					'Return only these parts, such as EligibilityModule or ContactsLocationsModule. Studies with results can be large.',
				),
		}),
		Study,
		(a) => ({
			path: `/studies/${segment(a.nct_id)}`,
			query: { fields: a.fields?.join(',') },
		}),
	),
	'studies.exportCitation': operation(
		'Get a study as a citation in RIS format, for tools such as Zotero, EndNote or Mendeley.',
		z.strictObject({
			nct_id: nctId.describe(
				'NCT number, such as NCT04512547. An old number of a merged study works too: the study comes back under its new number, so compare it with studies.get and the field NCTId.',
			),
		}),
		exported,
		({ nct_id }) => ({
			path: `/studies/${nct_id}`,
			query: { format: 'ris' },
			accept: 'application/x-research-info-systems',
		}),
	),
	'studies.exportCsv': operation(
		'Get a study as a CSV table with a header row and one row.',
		z.strictObject({
			nct_id: nctId.describe(
				'NCT number, such as NCT04512547. An old number of a merged study works too: the study comes back under its new number, so compare it with studies.get and the field NCTId.',
			),
		}),
		exported,
		({ nct_id }) => ({
			path: `/studies/${nct_id}`,
			query: { format: 'csv' },
			accept: 'text/csv',
		}),
	),
	'studies.getFhir': operation(
		'Get a study as a FHIR bundle, for health record systems.',
		z.strictObject({
			nct_id: nctId.describe(
				'NCT number, such as NCT04512547. An old number of a merged study works too: the study comes back under its new number, so compare it with studies.get and the field NCTId.',
			),
		}),
		FhirBundle,
		({ nct_id }) => ({
			path: `/studies/${nct_id}`,
			query: { format: 'fhir.json' },
		}),
	),
	'model.fields': operation(
		'List every field a study can have, as a tree with name, piece name, type and description. The reply is large, so filter it in the script.',
		z.strictObject({
			include_indexed_only: z
				.boolean()
				.optional()
				.describe(
					'Also list fields that can be searched but are not returned.',
				),
			include_historic_only: z
				.boolean()
				.optional()
				.describe('Also list fields that only old records have.'),
		}),
		FieldNode.array(),
		(a) => ({
			path: '/studies/metadata',
			query: {
				includeIndexedOnly: a.include_indexed_only,
				includeHistoricOnly: a.include_historic_only,
			},
		}),
	),
	'model.searchAreas': operation(
		'List the search areas and the fields each one looks in, with their weights.',
		z.strictObject({}),
		SearchDocument.array(),
		() => ({ path: '/studies/search-areas' }),
	),
	'model.enums': operation(
		'List the fixed values of fields such as status, phase and study type.',
		z.strictObject({}),
		EnumInfo.array(),
		() => ({ path: '/studies/enums' }),
	),
	'stats.sizes': operation(
		'Read how many studies there are, their average size and the largest ones, in bytes.',
		z.strictObject({}),
		GzipStats,
		() => ({ path: '/stats/size' }),
	),
	'stats.fieldValues': operation(
		'Count studies by the values of a field, such as Phase, OverallStatus or LocationCountry. The counts cover all studies, not a search.',
		z.strictObject({
			fields: pieces
				.min(1)
				.describe('Field names, such as Phase or OverallStatus.'),
			types: z
				.enum(['ENUM', 'STRING', 'DATE', 'INTEGER', 'NUMBER', 'BOOLEAN'])
				.array()
				.min(1)
				.optional()
				.describe('Only fields of these types.'),
		}),
		z
			.discriminatedUnion('type', [
				EnumStats,
				StringStats,
				DateStats,
				IntegerStats,
				BooleanStats,
			])
			.array(),
		(a) => ({
			path: '/stats/field/values',
			query: { fields: a.fields.join(','), types: a.types?.join(',') },
		}),
	),
	'stats.fieldSizes': operation(
		'Count how many entries studies have in a list field, such as Condition or LocationCity.',
		z.strictObject({
			fields: pieces
				.min(1)
				.describe('Names of list fields, such as Phase or Condition.'),
		}),
		ListSizes.array(),
		(a) => ({
			path: '/stats/field/sizes',
			query: { fields: a.fields.join(',') },
		}),
	),
	'version.get': operation(
		'Read the API version and when the data was last updated.',
		z.strictObject({}),
		Version,
		() => ({ path: '/version' }),
	),
};

export const clinicaltrialsEndpoints = {
	studies: {
		search: operations['studies.search'].endpoint,
		get: operations['studies.get'].endpoint,
		exportCitation: operations['studies.exportCitation'].endpoint,
		exportCsv: operations['studies.exportCsv'].endpoint,
		getFhir: operations['studies.getFhir'].endpoint,
	},
	model: {
		fields: operations['model.fields'].endpoint,
		searchAreas: operations['model.searchAreas'].endpoint,
		enums: operations['model.enums'].endpoint,
	},
	stats: {
		sizes: operations['stats.sizes'].endpoint,
		fieldValues: operations['stats.fieldValues'].endpoint,
		fieldSizes: operations['stats.fieldSizes'].endpoint,
	},
	version: {
		get: operations['version.get'].endpoint,
	},
};

type Operations = typeof operations;
type OperationId = keyof Operations;
export type ClinicalTrialsEndpointInputs = {
	[Id in OperationId]: z.input<Operations[Id]['input']>;
};
export type ClinicalTrialsEndpointOutputs = {
	[Id in OperationId]: z.output<Operations[Id]['output']>;
};

// Object.fromEntries loses which ID belongs to which schema. Each entry below keeps its own ID, so the types still hold.
export const clinicaltrialsEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { input, output }]) => [
		id,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const clinicaltrialsEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([id, { description }]) => [
		id,
		{ riskLevel: 'read', description },
	]),
) as { [Id in OperationId]: { riskLevel: 'read'; description: string } };
export const clinicaltrialsEndpointInputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { input }]) => [id, input]),
) as { [Id in OperationId]: Operations[Id]['input'] };
export const clinicaltrialsEndpointOutputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { output }]) => [id, output]),
) as { [Id in OperationId]: Operations[Id]['output'] };

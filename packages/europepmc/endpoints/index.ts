import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import { segment } from '../client';
import { operation } from './operation';
import {
	Annotated,
	AnnotationPage,
	ArticlePage,
	Citations,
	CountPage,
	DataLinkPage,
	ExternalLinkPage,
	FieldPage,
	GrantPage,
	OneArticle,
	References,
	ReviewList,
	StatusPage,
} from './schemas';

const words = z.string().trim().min(1);
const source = z.enum([
	'AGR',
	'CBA',
	'CTX',
	'ETH',
	'HIR',
	'MED',
	'PAT',
	'PMC',
	'PPR',
]);
const id = z
	.string()
	.trim()
	.regex(/^[\w.:-]{1,100}$/, 'use an ID such as 33301246');
/** A calendar date. Europe PMC wants it as DD-MM-YYYY. */
const day = z.iso
	.date()
	.transform((date) => date.split('-').reverse().join('-'));
const annotationType = z.enum([
	'Accession Numbers',
	'Cell',
	'Cell Line',
	'Chemicals',
	'Clinical Drug',
	'Diseases',
	'Experimental Methods',
	'Gene Disease OpenTargets',
	'Gene Function',
	'Gene Mutations',
	'Gene Ontology',
	'Gene_Proteins',
	'Molecular Process',
	'Organ Tissue',
	'Organisms',
	'Protein Interaction',
	'Resources',
	'Sample-Material',
	'Transcription factor - Target gene',
]);

const operations = {
	'articles.search': operation(
		'Search papers, preprints, patents and theses. Returns the first page and a cursor for the next.',
		z.strictObject({
			query: words
				.max(1500)
				.describe(
					'Words, a "phrase in quotes", or fields such as AUTH:"Kariko K", TITLE:malaria, DOI:"10.1056/nejmoa2034577", SRC:PPR, OPEN_ACCESS:Y, FIRST_PDATE:[2024-01-01 TO 2024-12-31]. Join them with AND, OR and NOT. reference.listFields names all fields.',
				),
			detail: z
				.enum(['idlist', 'lite', 'core'])
				.default('lite')
				.describe(
					'How much of each record to return: IDs only, main facts, or everything with abstract, authors, grants and MeSH terms.',
				),
			synonyms: z
				.boolean()
				.optional()
				.describe(
					'Also look for MeSH synonyms, such as acetylsalicylic acid for aspirin. The default is false.',
				),
			sort: z
				.string()
				.trim()
				.regex(
					/^[A-Za-z_]+ (?:asc|desc)$/,
					'use a field and a direction, such as CITED desc',
				)
				.optional()
				.describe(
					'Order, such as CITED desc, P_PDATE_D desc (date of publication), FIRST_IDATE_D desc (date added) or AUTH_FIRST asc. The default is relevance.',
				),
			cursor: words
				.optional()
				.describe(
					'nextCursorMark of the page before. Leave it out for the first page.',
				),
			page_size: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Results a page, up to 1000. The default is 25.'),
		}),
		ArticlePage,
		({ query, detail, synonyms, sort, cursor, page_size }) => ({
			path: '/webservices/rest/search',
			query: {
				query,
				resultType: detail,
				synonym: synonyms,
				sort,
				cursorMark: cursor,
				pageSize: page_size,
				format: 'json',
			},
		}),
	),
	'articles.get': operation(
		'Read one record in full: abstract, authors with affiliations, journal, grants, MeSH terms, licence, and links to the full text.',
		z.strictObject({
			source: source.describe(
				'Where the record comes from, as `source` in articles.search: MED is PubMed, PMC is PubMed Central, PPR preprints, PAT patents, AGR Agricola, CBA Chinese abstracts, CTX CiteXplore, ETH theses, HIR NHS guidelines.',
			),
			id: id.describe(
				'ID of the record in that source, as `id` in articles.search, such as 33301246.',
			),
		}),
		OneArticle,
		({ source, id }) => ({
			path: `/webservices/rest/article/${source}/${segment(id)}`,
			query: { resultType: 'core', format: 'json' },
			must: ['result', 'id'],
		}),
	),
	'articles.listReferences': operation(
		'List the works that a paper cites. `match` says whether each is in Europe PMC.',
		z.strictObject({
			source: source.describe(
				'Where the record comes from, as `source` in articles.search: MED is PubMed, PMC is PubMed Central, PPR preprints, PAT patents, AGR Agricola, CBA Chinese abstracts, CTX CiteXplore, ETH theses, HIR NHS guidelines.',
			),
			id: id.describe(
				'ID of the record in that source, as `id` in articles.search, such as 33301246.',
			),
			page: z.number().int().min(1).optional().describe('Page number, from 1.'),
			page_size: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Results a page, up to 1000. The default is 25.'),
		}),
		References,
		(a) => ({
			path: `/webservices/rest/${a.source}/${segment(a.id)}/references`,
			query: { page: a.page, pageSize: a.page_size, format: 'json' },
		}),
	),
	'articles.listCitations': operation(
		'List the papers that cite one.',
		z.strictObject({
			source: source.describe(
				'Where the record comes from, as `source` in articles.search: MED is PubMed, PMC is PubMed Central, PPR preprints, PAT patents, AGR Agricola, CBA Chinese abstracts, CTX CiteXplore, ETH theses, HIR NHS guidelines.',
			),
			id: id.describe(
				'ID of the record in that source, as `id` in articles.search, such as 33301246.',
			),
			page: z.number().int().min(1).optional().describe('Page number, from 1.'),
			page_size: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Results a page, up to 1000. The default is 25.'),
		}),
		Citations,
		(a) => ({
			path: `/webservices/rest/${a.source}/${segment(a.id)}/citations`,
			query: { page: a.page, pageSize: a.page_size, format: 'json' },
		}),
	),
	'articles.listDataLinks': operation(
		'List data and records linked to a paper: clinical trials, protein structures, sequences, press releases and more. Without a category it returns every category that has links.',
		z.strictObject({
			source: source.describe(
				'Where the record comes from, as `source` in articles.search: MED is PubMed, PMC is PubMed Central, PPR preprints, PAT patents, AGR Agricola, CBA Chinese abstracts, CTX CiteXplore, ETH theses, HIR NHS guidelines.',
			),
			id: id.describe(
				'ID of the record in that source, as `id` in articles.search, such as 33301246.',
			),
			category: words
				.optional()
				.describe(
					'Only this category, by the name in the reply, such as Clinical Trials.',
				),
			obtained_by: z
				.enum(['tm_accession', 'tm_term', 'ext_links', 'submission'])
				.optional()
				.describe(
					'How the link was found: accession numbers or terms in the text, links from outside providers, or database submissions.',
				),
			from_date: day
				.optional()
				.describe('Only links updated on or after this date, as YYYY-MM-DD.'),
			tags: z
				.enum([
					'related_data',
					'supporting_data',
					'plain_english',
					'fulltext',
					'other',
				])
				.array()
				.min(1)
				.optional()
				.describe(
					'Only these kinds of link. plain_english holds press releases and lay summaries.',
				),
			section_limit: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'How many links to return for each section. A section is one way a link was found within a category.',
				),
		}),
		DataLinkPage,
		(a) => ({
			path: `/webservices/rest/${a.source}/${segment(a.id)}/datalinks`,
			query: {
				category: a.category,
				obtainedBy: a.obtained_by,
				fromDate: a.from_date,
				tags: a.tags?.join(','),
				sectionLimit: a.section_limit,
				format: 'json',
			},
		}),
	),
	'articles.listExternalLinks': operation(
		'List links that outside providers added to a paper, such as Altmetric or a university repository. The reply counts them by provider.',
		z.strictObject({
			source: source.describe(
				'Where the record comes from, as `source` in articles.search: MED is PubMed, PMC is PubMed Central, PPR preprints, PAT patents, AGR Agricola, CBA Chinese abstracts, CTX CiteXplore, ETH theses, HIR NHS guidelines.',
			),
			id: id.describe(
				'ID of the record in that source, as `id` in articles.search, such as 33301246.',
			),
			provider_ids: z
				.number()
				.int()
				.positive()
				.array()
				.min(1)
				.optional()
				.describe('Only these providers, by `id` in the reply.'),
			page: z.number().int().min(1).optional().describe('Page number, from 1.'),
			page_size: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Results a page, up to 1000. The default is 25.'),
		}),
		ExternalLinkPage,
		(a) => ({
			path: `/webservices/rest/${a.source}/${segment(a.id)}/labsLinks`,
			query: {
				providerIds: a.provider_ids?.join(','),
				page: a.page,
				pageSize: a.page_size,
				format: 'json',
			},
		}),
	),
	'articles.listReviews': operation(
		'List peer reviews and other evaluations of a preprint. Find reviewed preprints with HAS_VERSION_EVALUATIONS:Y in articles.search.',
		z.strictObject({
			source: source.describe(
				'Where the record comes from, as `source` in articles.search: MED is PubMed, PMC is PubMed Central, PPR preprints, PAT patents, AGR Agricola, CBA Chinese abstracts, CTX CiteXplore, ETH theses, HIR NHS guidelines.',
			),
			id: id.describe(
				'ID of the record in that source, as `id` in articles.search, such as 33301246.',
			),
		}),
		ReviewList,
		({ source, id }) => ({
			path: `/webservices/rest/evaluations/${source}/${segment(id)}`,
			query: { format: 'json' },
		}),
	),
	'articles.count': operation(
		'Count the records that match a search, by source, publication type and subset.',
		z.strictObject({
			query: words
				.max(1500)
				.describe(
					'Words, a "phrase in quotes", or fields such as AUTH:"Kariko K", TITLE:malaria, DOI:"10.1056/nejmoa2034577", SRC:PPR, OPEN_ACCESS:Y, FIRST_PDATE:[2024-01-01 TO 2024-12-31]. Join them with AND, OR and NOT. reference.listFields names all fields.',
				),
			by: z
				.enum(['source', 'pub_type', 'all'])
				.default('all')
				.describe('What to count by.'),
			synonyms: z
				.boolean()
				.optional()
				.describe(
					'Also look for MeSH synonyms, such as acetylsalicylic acid for aspirin. The default is false.',
				),
		}),
		CountPage,
		({ query, by, synonyms }) => ({
			path: '/webservices/rest/profile',
			query: { query, profiletype: by, synonym: synonyms, format: 'json' },
		}),
	),
	'articles.checkStatus': operation(
		'Check up to 1000 records for changes after publication: retractions, newer versions, and preprints that were published in a journal.',
		z.strictObject({
			articles: z
				.strictObject({ source, id })
				.array()
				.min(1)
				.max(1000)
				.describe('The records to check, by source and ID.'),
		}),
		StatusPage,
		({ articles }) => ({
			path: '/webservices/rest/status-update-search',
			query: { format: 'json' },
			body: {
				ids: articles.map(({ source, id }) => ({ src: source, extId: id })),
			},
		}),
	),
	'articles.getFullText': operation(
		'Download the full text of an open access paper as a JATS XML file. Papers with isOpenAccess Y in articles.search have one.',
		z.strictObject({
			pmcid: z
				.string()
				.trim()
				.toUpperCase()
				.regex(/^(?:PMC|PPR)\d+$/, 'use an ID such as PMC7745181')
				.describe(
					'`pmcid` of the paper, such as PMC2231364. An open access preprint takes its PPR ID.',
				),
		}),
		FileOutputSchema,
		({ pmcid }) => ({
			path: `/webservices/rest/${pmcid}/fullTextXML`,
			file: `${pmcid}.xml`,
		}),
	),
	'articles.getBook': operation(
		'Download an open access book chapter or report as an XML file.',
		z.strictObject({
			book_id: z
				.string()
				.trim()
				.toUpperCase()
				.regex(/^(?:NBK)?\d+$/, 'use an ID such as NBK32884')
				.describe(
					'`bookid` from articles.get, such as NBK32884, or its PubMed ID. HAS_BOOK:Y in articles.search finds them.',
				),
		}),
		FileOutputSchema,
		({ book_id }) => ({
			path: `/webservices/rest/${book_id}/bookXML`,
			file: `${book_id}.xml`,
		}),
	),
	'reference.listFields': operation(
		'List every field that a search query can use, such as AUTH, TITLE or FIRST_PDATE.',
		z.strictObject({}),
		FieldPage,
		() => ({ path: '/webservices/rest/fields', query: { format: 'json' } }),
	),
	'annotations.list': operation(
		'List the genes, diseases, chemicals, organisms and other things that text mining found in up to 8 papers, each with the words around it.',
		z.strictObject({
			articles: z
				.strictObject({ source, id })
				.array()
				.min(1)
				.max(8)
				.describe('The papers, by source and ID.'),
			type: annotationType.optional().describe('Only this kind of thing.'),
			section: words
				.optional()
				.describe(
					'Only this part of the paper, such as Abstract, Results or Methods.',
				),
			provider: words
				.optional()
				.describe('Only what this group found, such as Europe PMC.'),
		}),
		Annotated.array(),
		({ articles, ...query }) => ({
			path: '/annotations_api/annotationsByArticleIds',
			query: {
				articleIds: articles
					.map(({ source, id }) => `${source}:${id}`)
					.join(','),
				...query,
				format: 'JSON',
			},
		}),
	),
	'annotations.findByEntity': operation(
		'Find papers that mention a gene, disease, chemical or other thing, with the words around each mention. A common name can take half a minute.',
		z.strictObject({
			entity: words.describe('Its name, such as p53.'),
			only_matching: z
				.boolean()
				.optional()
				.describe(
					'true returns only the matching mentions of each paper. The default is false, which returns every mention in it.',
				),
			cursor: z
				.number()
				.int()
				.optional()
				.describe(
					'nextCursorMark of the page before. A page is the last one when it comes back as -1.',
				),
			page_size: z
				.number()
				.int()
				.min(1)
				.max(8)
				.optional()
				.describe('Papers a page, up to 8. The default is 4.'),
		}),
		AnnotationPage,
		(a) => ({
			path: '/annotations_api/annotationsByEntity',
			query: {
				entity: a.entity,
				filter:
					a.only_matching === undefined
						? undefined
						: a.only_matching
							? '1'
							: '0',
				cursorMark: a.cursor,
				pageSize: a.page_size,
				format: 'JSON',
			},
		}),
	),
	'annotations.findByRelationship': operation(
		'Find papers that state a relationship between two things, such as a gene and a disease.',
		z.strictObject({
			first: words.describe('The first of the two, such as p53.'),
			second: words.describe('The second, such as cancer.'),
			only_matching: z
				.boolean()
				.optional()
				.describe(
					'true returns only the matching mentions of each paper. The default is false, which returns every mention in it.',
				),
			cursor: z
				.number()
				.int()
				.optional()
				.describe(
					'nextCursorMark of the page before. A page is the last one when it comes back as -1.',
				),
			page_size: z
				.number()
				.int()
				.min(1)
				.max(8)
				.optional()
				.describe('Papers a page, up to 8. The default is 4.'),
		}),
		AnnotationPage,
		(a) => ({
			path: '/annotations_api/annotationsByRelationship',
			query: {
				firstEntity: a.first,
				secondEntity: a.second,
				filter:
					a.only_matching === undefined
						? undefined
						: a.only_matching
							? '1'
							: '0',
				cursorMark: a.cursor,
				pageSize: a.page_size,
				format: 'JSON',
			},
		}),
	),
	'grants.search': operation(
		'Search grants of the funders behind Europe PMC, such as Wellcome, the ERC and the UK research councils: title, abstract, investigator, institution, amount and dates.',
		z.strictObject({
			query: words
				.max(1500)
				.refine((text) => !text.includes('&'), 'leave out the & sign')
				.describe(
					'Words, or fields such as pi:"Smith" (investigator), ga:"Wellcome Trust" (funder), gid:203141 (grant ID), title:malaria, aff:Oxford, active_date:2024. Separate them with spaces.',
				),
			page: z
				.number()
				.int()
				.min(1)
				.default(1)
				.describe('Page number, from 1. A page holds 25 grants.'),
		}),
		GrantPage,
		({ query, page }) => ({
			path: `/GristAPI/rest/get/query=${encodeURIComponent(query)}&resultType=core&format=json&page=${page}`,
		}),
	),
};

export const europePmcEndpoints = {
	articles: {
		search: operations['articles.search'].endpoint,
		get: operations['articles.get'].endpoint,
		listReferences: operations['articles.listReferences'].endpoint,
		listCitations: operations['articles.listCitations'].endpoint,
		listDataLinks: operations['articles.listDataLinks'].endpoint,
		listExternalLinks: operations['articles.listExternalLinks'].endpoint,
		listReviews: operations['articles.listReviews'].endpoint,
		count: operations['articles.count'].endpoint,
		checkStatus: operations['articles.checkStatus'].endpoint,
		getFullText: operations['articles.getFullText'].endpoint,
		getBook: operations['articles.getBook'].endpoint,
	},
	reference: {
		listFields: operations['reference.listFields'].endpoint,
	},
	annotations: {
		list: operations['annotations.list'].endpoint,
		findByEntity: operations['annotations.findByEntity'].endpoint,
		findByRelationship: operations['annotations.findByRelationship'].endpoint,
	},
	grants: {
		search: operations['grants.search'].endpoint,
	},
};

type Operations = typeof operations;
type OperationId = keyof Operations;
export type EuropePmcEndpointInputs = {
	[Id in OperationId]: z.input<Operations[Id]['input']>;
};
export type EuropePmcEndpointOutputs = {
	[Id in OperationId]: z.output<Operations[Id]['output']>;
};

// Object.fromEntries loses which ID belongs to which schema. Each entry below keeps its own ID, so the types still hold.
export const europePmcEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { input, output }]) => [
		id,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const europePmcEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([id, { description }]) => [
		id,
		{ riskLevel: 'read', description },
	]),
) as { [Id in OperationId]: { riskLevel: 'read'; description: string } };
export const europePmcEndpointInputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { input }]) => [id, input]),
) as { [Id in OperationId]: Operations[Id]['input'] };
export const europePmcEndpointOutputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { output }]) => [id, output]),
) as { [Id in OperationId]: Operations[Id]['output'] };

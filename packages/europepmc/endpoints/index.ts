import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import { segment } from '../client';
import { operation } from './operation';
import { articleProblem, grantProblem, queryWith } from './queries';
import {
	AnnotatedArticles,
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
	'Disease Drug Relationship',
	'Diseases',
	'Experimental Methods',
	'Gene Disease OpenTargets',
	'Gene Drug Relationship',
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
type Status = z.output<typeof StatusPage>;
/** The links come as "nullMED/123". This gives the record's source and ID, as the other operations take them. */
const withLinkedIds = (reply: Status): Status => ({
	...reply,
	articlesWithStatusUpdate: reply.articlesWithStatusUpdate?.map((article) => ({
		...article,
		links: article.links?.map(({ href, ...link }) => {
			const [, source, id] = /^null([A-Z]+)\/(.+)$/.exec(href ?? '') ?? [];
			return source && id ? { ...link, source, id } : { ...link, href };
		}),
	})),
});

const operations = {
	'articles.search': operation(
		'Search papers, preprints, patents and theses. `hitCount` is the total, and a page without nextCursorMark is the last.',
		z.strictObject({
			query: queryWith(articleProblem).describe(
				'Words, a "phrase in quotes", or fields such as AUTH:"Kariko K", TITLE:malaria, DOI:"10.1056/nejmoa2034577", SRC:PPR, OPEN_ACCESS:Y, FIRST_PDATE:[2024-01-01 TO 2024-12-31]. Write AND, OR, NOT and the TO of a range in capitals. Dates are 2024, 2024-05 or 2024-05-31. Flags take Y or N. reference.listFields names all fields.',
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
					'Order, such as CITED desc, P_PDATE_D desc (date of publication), FIRST_IDATE_D desc (date added) or AUTH_FIRST asc. The names that end in _D only sort: in a query, use P_PDATE and FIRST_IDATE. The default is relevance.',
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
		(reply) =>
			reply.hitCount === 0
				? {
						...reply,
						note: 'Nothing matched. Check the spelling, and try fewer words or synonyms: true.',
					}
				: reply,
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
		(reply) =>
			reply.hitCount === 0
				? {
						...reply,
						note: 'Nothing is listed. Europe PMC says the same for an ID that does not exist: check it with articles.get.',
					}
				: reply,
	),
	'articles.listCitations': operation(
		'List the papers that cite one, as far as Europe PMC knows them. `hitCount` is the total.',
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
		(reply) =>
			reply.hitCount === 0
				? {
						...reply,
						note: 'Nothing is listed. Europe PMC says the same for an ID that does not exist: check it with articles.get.',
					}
				: reply,
	),
	'articles.listDataLinks': operation(
		'List data and records linked to a paper: clinical trials, protein structures, sequences, press releases and more. Without a category it returns every category that has links. Dates in the reply are written DD-MM-YYYY.',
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
					'Only this category, by the name in the reply, such as Clinical Trials. Capitals count.',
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
		(reply) =>
			reply.hitCount === 0
				? {
						...reply,
						note: 'Nothing is listed. A category has to be written as in the reply without one, capitals included. Europe PMC also says this for an ID that does not exist: check it with articles.get.',
					}
				: reply,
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
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Page number, from 1. A page holds 10 providers.'),
		}),
		ExternalLinkPage,
		(a) => ({
			path: `/webservices/rest/${a.source}/${segment(a.id)}/labsLinks`,
			query: {
				providerIds: a.provider_ids?.join(','),
				page: a.page,
				format: 'json',
			},
		}),
		(reply) =>
			reply.hitCount === 0
				? {
						...reply,
						note: 'Nothing is listed. Europe PMC says the same for an ID that does not exist: check it with articles.get.',
					}
				: reply,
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
		(reply) =>
			reply.evaluationList.evaluation.length === 0
				? {
						...reply,
						note: 'Nothing is listed. Europe PMC says the same for an ID that does not exist: check it with articles.get.',
					}
				: reply,
	),
	'articles.count': operation(
		'Count the records that match a search, by source, publication type and subset.',
		z.strictObject({
			query: queryWith(articleProblem).describe(
				'Words, a "phrase in quotes", or fields such as AUTH:"Kariko K", TITLE:malaria, DOI:"10.1056/nejmoa2034577", SRC:PPR, OPEN_ACCESS:Y, FIRST_PDATE:[2024-01-01 TO 2024-12-31]. Write AND, OR, NOT and the TO of a range in capitals. Dates are 2024, 2024-05 or 2024-05-31. Flags take Y or N. reference.listFields names all fields.',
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
		(reply) =>
			[
				reply.profileList.source,
				reply.profileList.pubType,
				reply.profileList.subset,
			]
				.flat()
				.every((group) => !group?.count)
				? {
						...reply,
						note: 'Nothing matched. Check the spelling, and try fewer words or synonyms: true.',
					}
				: reply,
	),
	'articles.checkStatus': operation(
		'Check up to 1000 records for changes after publication: retractions, newer versions, and preprints that were published in a journal. `articlesNotFound` holds the records that do not exist. A retracted paper has the status RETRACTED. The notice about it is a record of its own without a status.',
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
		withLinkedIds,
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
		'List the genes, diseases, chemicals, organisms and other things that text mining found in up to 8 papers, each with the words around it. `missing` names the papers without any: they do not exist, or text mining did not cover them.',
		z.strictObject({
			articles: z
				.strictObject({ source, id })
				.array()
				.min(1)
				.max(8)
				.describe('The papers, by source and ID.'),
			type: annotationType
				.optional()
				.describe(
					'Only this kind of thing. Leave it out to also get Gene Disease Relationship, which Europe PMC does not find by type.',
				),
			section: words
				.optional()
				.describe(
					'Only this part of the paper, such as Abstract, Results or Methods.',
				),
			provider: words
				.optional()
				.describe('Only what this group found, such as Europe PMC.'),
		}),
		AnnotatedArticles,
		({ articles, ...query }) => ({
			path: '/annotations_api/annotationsByArticleIds',
			query: {
				articleIds: articles
					.map(({ source, id }) => `${source}:${id}`)
					.join(','),
				...query,
				format: 'JSON',
			},
			wrap: 'articles',
		}),
		(reply, { articles }) => ({
			...reply,
			missing: articles.filter(
				({ source, id }) =>
					!reply.articles.some(
						(found) =>
							(found.source === source && found.extId === id) ||
							(source === 'PMC' &&
								found.pmcid?.replace(/^PMC/i, '') === id.replace(/^PMC/i, '')),
					),
			),
		}),
	),
	'annotations.findByEntity': operation(
		'Find papers that mention a gene, disease, chemical or other thing, with the words around each mention. A common name can take half a minute.',
		z.strictObject({
			entity: words.describe('Its name, such as p53.'),
			only_matching: z
				.boolean()
				.default(true)
				.describe(
					'false returns everything that text mining found in each paper, not only the matching mentions.',
				),
			cursor: z
				.number()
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
				filter: a.only_matching ? '1' : '0',
				cursorMark: a.cursor,
				pageSize: a.page_size,
				format: 'JSON',
			},
		}),
		(reply, a) =>
			reply.articles.length === 0 && !a.cursor
				? {
						...reply,
						note: 'No paper was found. Try the full name or another spelling, or use articles.search, which also reads the whole text.',
					}
				: reply,
	),
	'annotations.findByRelationship': operation(
		'Find papers that state a relationship between two things, such as a gene and a disease.',
		z.strictObject({
			first: words.describe('The first of the two, such as p53.'),
			second: words.describe('The second, such as cancer.'),
			only_matching: z
				.boolean()
				.default(true)
				.describe(
					'false returns everything that text mining found in each paper, not only the matching mentions.',
				),
			cursor: z
				.number()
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
				filter: a.only_matching ? '1' : '0',
				cursorMark: a.cursor,
				pageSize: a.page_size,
				format: 'JSON',
			},
		}),
		(reply, a) =>
			reply.articles.length === 0 && !a.cursor
				? {
						...reply,
						note: 'No paper was found. Try the full name or another spelling, or use articles.search, which also reads the whole text.',
					}
				: reply,
	),
	'grants.search': operation(
		'Search grants of the funders behind Europe PMC, such as Wellcome, the ERC and the UK research councils: title, abstract, investigator, institution, amount and dates. `HitCount` is the total.',
		z.strictObject({
			query: queryWith(grantProblem).describe(
				'Words, or fields such as pi:"Smith" (investigator), ga:"Wellcome Trust" (funder), gid:203141 (grant ID), title:malaria, aff:Oxford, active_date:2024 or 2024-05-31, kw:cancer, abstract:vaccine, rorid:029chgv08 (the ROR ID of the institution), doi:10.35802/203141. All words have to match. OR in capitals works, NOT does not. The fields cat, doid, pi_id and author_id are refused: Europe PMC documents them, but they found nothing when tried. A funder needs its full name, or a short one it uses, such as ERC.',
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
		(reply) =>
			reply.HitCount === '0'
				? {
						...reply,
						note: 'Nothing matched. All words have to match, and a funder needs its full name, such as ga:"Wellcome Trust".',
					}
				: reply,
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

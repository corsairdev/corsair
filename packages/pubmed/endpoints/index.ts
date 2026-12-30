import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { request } from '../client';
import type { PubMedContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	input: I,
	output: O,
	description: string,
	route: (args: z.output<I>) => Request,
	riskLevel: 'read' | 'write' | 'destructive' = 'read',
) {
	const endpoint: CorsairEndpoint<
		PubMedContext,
		z.input<I>,
		z.output<O>
	> = async (_ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success)
			throw new Error(
				'Invalid PubMed input at ' +
					(parsed.error.issues[0]?.path.join('.') || 'request'),
			);
		const changing = riskLevel !== 'read';
		const value = await request(route(parsed.data), changing);
		const result = output.safeParse(value);
		if (!result.success)
			throw new Error(
				'Invalid PubMed response.' +
					(changing ? ' Check the outcome before retrying.' : ''),
			);
		return result.data;
	};
	return { input, output, description, riskLevel, endpoint };
}

const pmid = z.union([z.string().regex(/^[1-9]\d*$/), z.int().positive()]);
const count = z.union([z.string().regex(/^\d+$/), z.int().nonnegative()]);
const text = z.string(),
	nonempty = text.min(1);
const ids = pmid.array().min(1).max(200);
const page = {
	retstart: count.optional(),
	retmax: z.int().min(1).max(200).optional(),
};
const source = z
	.strictObject({
		ids: ids.optional(),
		WebEnv: nonempty.optional(),
		query_key: count.optional(),
		...page,
	})
	.refine(
		(q) =>
			q.ids
				? !q.WebEnv && q.query_key === undefined
				: !!q.WebEnv && q.query_key !== undefined,
		{ path: ['ids'] },
	);
const dates = {
	datetype: nonempty.optional(),
	reldate: z.int().positive().optional(),
	mindate: nonempty.optional(),
	maxdate: nonempty.optional(),
};
const search = z
	.strictObject({
		term: nonempty,
		...page,
		...dates,
		sort: nonempty.optional(),
		field: nonempty.optional(),
		usehistory: z.enum(['y', 'n']).optional(),
		WebEnv: nonempty.optional(),
		query_key: count.optional(),
	})
	.refine((q) => Number(q.retstart ?? 0) + (q.retmax ?? 20) <= 10000, {
		path: ['retstart'],
	});
// NCBI may return an error in place of a citation for one requested PMID.
const summary = z
	.looseObject({
		uid: pmid.optional(),
		error: text.optional(),
		title: text.nullish(),
		pubdate: text.nullish(),
		source: text.nullish(),
		authors: z.looseObject({ name: text.optional() }).array().nullish(),
		articleids: z.looseObject({ idtype: text, value: text }).array().nullish(),
	})
	.refine((entry) => entry.uid !== undefined || entry.error !== undefined);
const citationField = text.regex(/^[^|\r\n]*$/);
const citation = z.strictObject({
	journal: citationField,
	year: citationField,
	volume: citationField,
	firstPage: citationField,
	author: citationField,
	key: citationField,
});
const linkset = z.looseObject({
	dbfrom: text,
	ids: pmid.array().optional(),
	linksetdbs: z
		.looseObject({
			dbto: text,
			linkname: text,
			links: z
				.union([pmid, z.looseObject({ id: pmid, score: z.number() })])
				.array(),
		})
		.array()
		.optional(),
});
function select({ ids, ...other }: z.output<typeof source>) {
	return { ...other, id: ids?.join(',') };
}

function linkParams({
	ids,
	db = 'pubmed',
	...rest
}: {
	ids: (string | number)[];
	db?: string;
}) {
	return {
		dbfrom: 'pubmed',
		db,
		id: ids.map(String),
		...rest,
		retmode: 'json',
	};
}

const operations = {
	'articles.search': operation(
		search,
		z.looseObject({
			esearchresult: z.looseObject({
				count,
				retmax: count,
				retstart: count,
				idlist: pmid.array(),
				querytranslation: text.optional(),
				webenv: text.optional(),
				querykey: count.optional(),
			}),
		}),
		'Search PubMed by term and filters. Use zero-based retstart within the first 10,000 results. With usehistory=y the server retains a temporary result set.',
		(a) => ({
			tool: 'esearch',
			format: 'json',
			params: { ...a, retmode: 'json' },
		}),
		'read',
	),
	'articles.summarize': operation(
		source,
		z.looseObject({
			result: z
				.object({ uids: pmid.array() })
				.catchall(summary)
				.refine((r) => r.uids.every((uid) => Object.hasOwn(r, String(uid)))),
		}),
		'Read bibliographic summaries by PMID or WebEnv and query_key. For each uid in result.uids, read result[String(uid)] for title, authors, publication date and identifiers or a per-record error.',
		(a) => ({
			tool: 'esummary',
			format: 'json',
			params: { ...select(a), retmode: 'json' },
		}),
		'read',
	),
	'articles.fetch': operation(
		source,
		text,
		'Retrieve complete PubMed citation XML with author information and available abstracts. Journal full text is excluded. Fetch smaller batches if the XML would exceed the 1,000,000-byte Corsair Cloud result limit.',
		(a) => ({
			tool: 'efetch',
			format: 'xml',
			params: { ...select(a), retmode: 'xml' },
		}),
		'read',
	),
	'articles.exportText': operation(
		z.strictObject({ ids, rettype: z.enum(['abstract', 'medline', 'uilist']) }),
		text,
		'Read plain-text abstracts, MEDLINE records or a list of identifiers for up to 200 PMIDs.',
		(a) => ({
			tool: 'efetch',
			format: 'text',
			params: { id: a.ids.join(','), retmode: 'text', rettype: a.rettype },
		}),
		'read',
	),
	'articles.links': operation(
		z.strictObject({
			ids,
			db: nonempty.optional(),
			cmd: z
				.enum([
					'neighbor',
					'neighbor_score',
					'acheck',
					'ncheck',
					'lcheck',
					'llinks',
					'llinkslib',
					'prlinks',
				])
				.optional(),
			linkname: text.optional(),
			term: text.optional(),
			...dates,
		}),
		z.looseObject({ linksets: linkset.array() }),
		'Find related records, citations and links. Each PMID is sent separately to preserve source associations.',
		(a) => ({ tool: 'elink', format: 'json', params: linkParams(a) }),
		'read',
	),
	'database.info': operation(
		z.strictObject({}),
		z.looseObject({
			einforesult: z.looseObject({
				dbinfo: z
					.looseObject({
						dbname: text,
						count,
						fieldlist: z.looseObject({ name: text, fullname: text }).array(),
						linklist: z.looseObject({ name: text }).array(),
					})
					.array(),
			}),
		}),
		'List PubMed search fields, available link names and the database record count.',
		(a) => ({
			tool: 'einfo',
			format: 'json',
			params: { version: '2.0', retmode: 'json' },
		}),
		'read',
	),
	'articles.spell': operation(
		z.strictObject({ term: nonempty }),
		z.object({ Query: text, CorrectedQuery: text }),
		'Suggest a spelling correction for a PubMed query. An empty correction means no change was suggested.',
		(a) => ({ tool: 'espell', format: 'spell', params: { term: a.term } }),
		'read',
	),
	'articles.match': operation(
		z.strictObject({ citations: citation.array().min(1).max(100) }),
		z.object({ key: text, match: text }).array(),
		'Match journal citations to PMIDs. Supply an empty string for an unknown field. Results can indicate ambiguous or missing matches.',
		(a) => ({
			tool: 'ecitmatch',
			format: 'match',
			params: {
				retmode: 'xml',
				bdata: a.citations
					.map((c) =>
						[
							c.journal,
							c.year,
							c.volume,
							c.firstPage,
							c.author,
							c.key,
							'',
						].join('|'),
					)
					.join('\n'),
			},
		}),
		'read',
	),
	'history.post': operation(
		z.strictObject({ ids, WebEnv: nonempty.optional() }),
		z.looseObject({ QueryKey: count, WebEnv: nonempty }),
		'Save PMIDs in a temporary NCBI History set. Use QueryKey as query_key alongside WebEnv to fetch the records.',
		(a) => ({
			tool: 'epost',
			format: 'post',
			params: { id: a.ids.join(','), WebEnv: a.WebEnv },
		}),
		'write',
	),
};
export const pubmedEndpoints = {
	articles: {
		search: operations['articles.search'].endpoint,
		summarize: operations['articles.summarize'].endpoint,
		fetch: operations['articles.fetch'].endpoint,
		exportText: operations['articles.exportText'].endpoint,
		links: operations['articles.links'].endpoint,
		spell: operations['articles.spell'].endpoint,
		match: operations['articles.match'].endpoint,
	},
	database: { info: operations['database.info'].endpoint },
	history: { post: operations['history.post'].endpoint },
};

type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
export const pubmedEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const pubmedEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const pubmedEndpointInputSchemas = project('input');
export const pubmedEndpointOutputSchemas = project('output');

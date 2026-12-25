import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import { segment } from '../client';
import { operation } from './operation';
import {
	Company,
	Concept,
	ConceptList,
	Facts,
	FilingList,
	Folder,
	Found,
	Frame,
	SearchPage,
	text,
} from './schemas';
import {
	findCompanies,
	folder,
	listConcepts,
	listFilings,
	profile,
	searchText,
} from './shape';

const words = z.string().trim().min(1);
const noCompany = (reply: { total: number }) =>
	reply.total
		? undefined
		: 'No company with a ticker today matches. That does not mean that it has no filings: filings.search finds companies without a ticker, funds and people by name, and its results give the CIK.';
const noFilings = (reply: {
	hits: { hits: object[]; total: { value: number } };
}) => {
	if (reply.hits.hits.length) return undefined;
	return reply.hits.total.value
		? 'This offset is after the last document. hits.total says how many match.'
		: 'No document matches every input. All words have to be in one document, a form or CIK that does not exist gives the same answer, and the search starts in 2001. Try fewer inputs before you say that there is none.';
};
const noConcept = (reply: { concepts: object[] }) =>
	reply.concepts.length
		? undefined
		: 'No name or label contains this text. Try one shorter word, such as revenue, or leave text out to see all of them.';
// companies.find gives the CIK as a number, the SEC's own pages as text with zeros in front.
const cik = z
	.union([
		z
			.string()
			.trim()
			.regex(/^(?:CIK)?\d{1,10}$/i, 'use a CIK such as 320193'),
		z.number().int().min(1).max(9_999_999_999),
	])
	.transform((id) => String(id).replace(/^CIK/i, '').padStart(10, '0'));

const operations = {
	'companies.find': operation(
		'Find a listed company by its ticker or by words in its name, and get its CIK, which the other operations need. It covers only companies with a ticker today: companies that left the exchange, private companies, most funds and people are missing. filings.search finds those by name, and its results give the CIK.',
		z.strictObject({
			text: words.describe(
				'Ticker such as AAPL or BRK.B, or part of the name.',
			),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.default(10)
				.describe('How many companies to return, up to 100. 10 without it.'),
		}),
		Found,
		({ text, limit }) => ({
			path: 'https://www.sec.gov/files/company_tickers.json',
			shape: findCompanies(text, limit),
		}),
		noCompany,
	),
	'companies.get': operation(
		'Read what the SEC knows about a company or person: names, tickers, exchange, industry, address and fiscal year. fiscalYearEnd is month and day, such as 0926. formerNames has earlier names. When a new parent company took over, such as Alphabet for Google, the older filings stay under the old CIK. Filings are in filings.list.',
		z.strictObject({
			cik: cik.describe(
				'Central Index Key of the company or person, such as 320193 for Apple. companies.find gives it for listed companies, filings.search for others.',
			),
		}),
		Company,
		({ cik }) => ({ path: `/submissions/CIK${cik}.json`, shape: profile }),
	),
	'filings.list': operation(
		'List the filings of one company, newest first, with links to their main documents. Covers at least a year or the last 1,000 filings. Older ones are in the files named in older_files, and total counts all filings that match in the file that was read, also those on later pages. size is in bytes.',
		z
			.strictObject({
				cik: cik.describe(
					'Central Index Key of the company or person, such as 320193 for Apple. companies.find gives it for listed companies, filings.search for others.',
				),
				forms: z
					.string()
					.trim()
					.min(1)
					.toUpperCase()
					.array()
					.min(1)
					.max(50)
					.optional()
					.describe(
						'Only these forms, such as 10-K, 10-Q, 8-K or 4. An amendment is its own form, such as 10-K/A.',
					),
				filed_from: z.iso
					.date('use a date such as 2024-01-31')
					.optional()
					.describe(
						'Only filings from this day on. When it is before the oldest filing here, read the older_files too.',
					),
				filed_to: z.iso
					.date('use a date such as 2024-01-31')
					.optional()
					.describe('Only filings up to this day.'),
				limit: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.default(50)
					.describe(
						'How many filings to return, up to 1000. 50 without it. total says how many match in this file.',
					),
				offset: z
					.number()
					.int()
					.min(0)
					.default(0)
					.describe(
						'How many matching filings to skip, for the next page: add limit to it until you have total. Keep the other inputs the same.',
					),
				older_file: z
					.string()
					.regex(
						/^CIK\d{10}-submissions-\d{3}\.json$/,
						'use a name from older_files',
					)
					.optional()
					.describe(
						'Read one of the older_files of an earlier reply instead of the recent filings.',
					),
			})
			.refine(
				(a) => !a.filed_from || !a.filed_to || a.filed_from <= a.filed_to,
				{ message: 'filed_to is before filed_from', path: ['filed_to'] },
			)
			.refine((a) => !a.older_file || a.older_file.startsWith(`CIK${a.cik}-`), {
				message: 'this file belongs to another cik',
				path: ['older_file'],
			}),
		FilingList,
		listFilings,
	),
	'filings.search': operation(
		'Search the full text of filings and their exhibits since 2001. Returns 100 documents a page, and counts by company, form, industry and state. A total with value 10000 and relation gte means 10,000 or more. An empty reply has a note with what to check.',
		z
			.strictObject({
				text: words
					.optional()
					.describe(
						'Words to look for. Every word has to be in the document. Put a phrase in double quotes. OR in capitals and a leading minus work too.',
					),
				forms: z
					.string()
					.trim()
					.regex(/^[^,]+$/, 'give each form on its own')
					.toUpperCase()
					.array()
					.min(1)
					.max(50)
					.optional()
					.describe('Only these forms, such as 10-K. Amendments are included.'),
				items: z
					.string()
					.regex(/^\d\.\d{2}$/, 'use an item such as 1.05')
					.array()
					.min(1)
					.max(30)
					.optional()
					.describe(
						'Only 8-K reports with these items, such as 1.05 for a cybersecurity incident.',
					),
				ciks: cik
					.array()
					.min(1)
					.max(50)
					.optional()
					.describe('Only filings of these companies or people, by CIK.'),
				filed_from: z.iso
					.date('use a date such as 2024-01-31')
					.refine(
						(day) => day >= '2001-01-01',
						'the full-text search starts in 2001, so use filings.list for older filings',
					)
					.optional()
					.describe('Only filings from this day on, 2001 or later.'),
				filed_to: z.iso
					.date('use a date such as 2024-01-31')
					.refine(
						(day) => day >= '2001-01-01',
						'the full-text search starts in 2001, so use filings.list for older filings',
					)
					.optional()
					.describe('Only filings up to this day.'),
				offset: z
					.number()
					.int()
					.min(0)
					.max(9900)
					.optional()
					.describe(
						'How many documents to skip, for the next page: 100, 200 and so on up to 9900.',
					),
			})
			.refine(
				(a) => !a.filed_from || !a.filed_to || a.filed_from <= a.filed_to,
				{ message: 'filed_to is before filed_from', path: ['filed_to'] },
			)
			.refine((a) => a.text || a.items || a.ciks, {
				message: 'give text, items or ciks',
				path: ['text'],
			}),
		SearchPage,
		searchText,
		noFilings,
	),
	'filings.listDocuments': operation(
		'List the files of one filing: the main document, exhibits, data files and pictures. size is in bytes, and empty for some files.',
		z.strictObject({
			cik: cik.describe(
				'Central Index Key of the company or person, such as 320193 for Apple. companies.find gives it for listed companies, filings.search for others.',
			),
			accession_number: z
				.string()
				.trim()
				.regex(
					/^\d{10}-\d{2}-\d{6}$/,
					'use an accession number such as 0001213900-24-004875',
				)
				.describe('Number of the filing, such as 0001213900-24-004875.'),
		}),
		Folder,
		(a) => ({ path: `${folder(a)}/index.json` }),
	),
	'filings.getDocument': operation(
		'Download one file of a filing, such as the main document or an exhibit.',
		z.strictObject({
			cik: cik.describe(
				'Central Index Key of the company or person, such as 320193 for Apple. companies.find gives it for listed companies, filings.search for others.',
			),
			accession_number: z
				.string()
				.trim()
				.regex(
					/^\d{10}-\d{2}-\d{6}$/,
					'use an accession number such as 0001213900-24-004875',
				)
				.describe('Number of the filing, such as 0001213900-24-004875.'),
			document: z
				.string()
				.regex(
					/^(?:[\w-]+\/)?[\w-][\w.-]*$/,
					'use a file name from filings.listDocuments',
				)
				.describe(
					'File name from filings.listDocuments, filings.search or primaryDocument in filings.list. The accession number with .txt is the whole filing in one file.',
				),
		}),
		FileOutputSchema,
		(a) => ({
			path: `${folder(a)}/${a.document
				.split('/')
				.map((part) => segment(part))
				.join('/')}`,
			file: a.document.split('/').at(-1),
		}),
	),
	'facts.listConcepts': operation(
		'List the figures a company has reported, with their labels and units but without values. A concept can have ended years ago, when the company or the rules moved to another one: look at the last end in facts.getConcept.',
		z.strictObject({
			cik: cik.describe(
				'Central Index Key of the company or person, such as 320193 for Apple. companies.find gives it for listed companies, filings.search for others.',
			),
			text: words
				.optional()
				.describe(
					'Only concepts with this text in their name or label, such as revenue.',
				),
		}),
		ConceptList,
		({ cik, text }) => ({
			path: `/api/xbrl/companyfacts/CIK${cik}.json`,
			shape: listConcepts(text),
		}),
		noConcept,
	),
	'facts.getConcept': operation(
		'Read every value a company has reported for one figure, such as net income by quarter and year. Take the period from start and end, not from fy and fp: those are of the report the value was printed in, which also repeats earlier years. A balance has only an end. The same period can come back in several reports: among rows with the same start and end, take the one filed last. Check start, because a quarterly report also gives the year so far. frame is missing on some periods, so do not filter by it. Values are in full, not in thousands, in the unit that is the name of the list, such as USD, shares or USD/shares.',
		z.strictObject({
			cik: cik.describe(
				'Central Index Key of the company or person, such as 320193 for Apple. companies.find gives it for listed companies, filings.search for others.',
			),
			concept: z
				.string()
				.regex(/^[A-Za-z0-9]+$/, 'use a concept such as AccountsPayableCurrent')
				.describe(
					'Name of the figure, such as Assets, NetIncomeLoss or AccountsPayableCurrent. facts.listConcepts shows which ones a company reports. Companies use different ones for the same thing: sales can be Revenues or RevenueFromContractWithCustomerExcludingAssessedTax.',
				),
			taxonomy: z
				.enum(['us-gaap', 'ifrs-full', 'dei', 'srt', 'invest', 'ffd'])
				.default('us-gaap')
				.describe(
					'Set of concepts: us-gaap for most US companies, ifrs-full for many foreign ones, dei for facts about the company such as its number of shares. us-gaap without it.',
				),
		}),
		Concept,
		({ cik, taxonomy, concept }) => ({
			path: `/api/xbrl/companyconcept/CIK${cik}/${taxonomy}/${concept}.json`,
		}),
	),
	'facts.getAll': operation(
		'Read all figures a company has ever reported. This is several megabytes for a large company, so prefer facts.getConcept. Take the period from start and end, not from fy and fp: those are of the report the value was printed in, which also repeats earlier years. A balance has only an end. The same period can come back in several reports: among rows with the same start and end, take the one filed last. Check start, because a quarterly report also gives the year so far. frame is missing on some periods, so do not filter by it. Values are in full, in the unit that is the name of the list.',
		z.strictObject({
			cik: cik.describe(
				'Central Index Key of the company or person, such as 320193 for Apple. companies.find gives it for listed companies, filings.search for others.',
			),
		}),
		Facts,
		({ cik }) => ({ path: `/api/xbrl/companyfacts/CIK${cik}.json` }),
	),
	'facts.compare': operation(
		'Read one figure for every company that reported it for about the same period. Companies that report it under another concept or in another unit are missing, so this is not a full list or a ranking of all. val is in full, in the unit uom. start and end are those of each company.',
		z.strictObject({
			concept: z
				.string()
				.regex(/^[A-Za-z0-9]+$/, 'use a concept such as AccountsPayableCurrent')
				.describe(
					'Name of the figure, such as Assets, NetIncomeLoss or AccountsPayableCurrent. facts.listConcepts shows which ones a company reports. Companies use different ones for the same thing: sales can be Revenues or RevenueFromContractWithCustomerExcludingAssessedTax.',
				),
			period: z
				.string()
				.regex(/^CY\d{4}(?:Q[1-4]I?)?$/, 'use CY2023, CY2023Q1 or CY2023Q1I')
				.describe(
					'Calendar period: CY2023 for a year, CY2023Q1 for a quarter, CY2023Q1I for a balance at the end of a quarter, such as Assets.',
				),
			unit: z
				.string()
				.regex(/^[A-Za-z0-9-]+$/, 'use a unit such as USD')
				.default('USD')
				.describe(
					'Unit, such as USD, shares, pure or USD-per-shares. USD without it.',
				),
			taxonomy: z
				.enum(['us-gaap', 'ifrs-full', 'dei', 'srt', 'invest', 'ffd'])
				.default('us-gaap')
				.describe(
					'Set of concepts: us-gaap for most US companies, ifrs-full for many foreign ones, dei for facts about the company such as its number of shares. us-gaap without it.',
				),
		}),
		Frame,
		({ taxonomy, concept, unit, period }) => ({
			path: `/api/xbrl/frames/${taxonomy}/${concept}/${unit}/${period}.json`,
		}),
	),
};

export const secedgarEndpoints = {
	companies: {
		find: operations['companies.find'].endpoint,
		get: operations['companies.get'].endpoint,
	},
	filings: {
		list: operations['filings.list'].endpoint,
		search: operations['filings.search'].endpoint,
		listDocuments: operations['filings.listDocuments'].endpoint,
		getDocument: operations['filings.getDocument'].endpoint,
	},
	facts: {
		listConcepts: operations['facts.listConcepts'].endpoint,
		getConcept: operations['facts.getConcept'].endpoint,
		getAll: operations['facts.getAll'].endpoint,
		compare: operations['facts.compare'].endpoint,
	},
};

type Operations = typeof operations;
type OperationId = keyof Operations;
export type SecEdgarEndpointInputs = {
	[Id in OperationId]: z.input<Operations[Id]['input']>;
};
export type SecEdgarEndpointOutputs = {
	[Id in OperationId]: z.output<Operations[Id]['output']>;
};

// Object.fromEntries loses which ID belongs to which schema. Each entry below keeps its own ID, so the types still hold.
export const secedgarEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { input, output }]) => [
		id,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const secedgarEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([id, { description }]) => [
		id,
		{ riskLevel: 'read', description },
	]),
) as { [Id in OperationId]: { riskLevel: 'read'; description: string } };
export const secedgarEndpointInputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { input }]) => [id, input]),
) as { [Id in OperationId]: Operations[Id]['input'] };
export const secedgarEndpointOutputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { output }]) => [id, output]),
) as { [Id in OperationId]: Operations[Id]['output'] };

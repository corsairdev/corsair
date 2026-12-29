import { z } from 'zod';
import type { Request } from '../client';
import { Columns, Facts, Submissions, Tickers } from './schemas';

/** A reply of another form becomes undefined, which the output schema then refuses. */
function shaped<S extends z.ZodType>(
	schema: S,
	change: (reply: z.output<S>) => object,
) {
	return (reply: unknown) => {
		const parsed = schema.safeParse(reply);
		return parsed.success ? change(parsed.data) : undefined;
	};
}

const archive = 'https://www.sec.gov/Archives/edgar/data';
/** The folder of a filing. Here the SEC writes both numbers in another way. */
export const folder = (a: { cik: string; accession_number: string }) =>
	`${archive}/${Number(a.cik)}/${a.accession_number.replaceAll('-', '')}`;

/** An exact ticker comes first. */
export const findCompanies = (text: string, limit: number) =>
	shaped(Tickers, (reply) => {
		const wanted = text.toLowerCase();
		// The SEC writes BRK-B where others write BRK.B or BRK/B.
		const ticker = wanted.replace(/[./\s]/g, '-');
		const all = Object.values(reply).map((c) => ({
			cik: c.cik_str,
			ticker: c.ticker,
			title: c.title,
		}));
		const exact = all.filter((c) => c.ticker.toLowerCase() === ticker);
		const named = all.filter(
			(c) => !exact.includes(c) && c.title.toLowerCase().includes(wanted),
		);
		const found = [...exact, ...named];
		return { total: found.length, companies: found.slice(0, limit) };
	});

/** The filings come with it, up to a thousand of them, and have their own operation. */
export const profile = shaped(
	z.looseObject({ cik: z.string() }),
	({ filings: _, ...company }) => company,
);

type ListInput = {
	cik: string;
	forms?: string[];
	filed_from?: string;
	filed_to?: string;
	limit: number;
	offset: number;
	older_file?: string;
};
/** One file holds only a part of the filings, which a short or empty list doesn't show. */
function listNote(a: ListInput, found: number, days: string[]) {
	const oldest = days.reduce((x, y) => (y < x ? y : x), days[0] ?? '');
	const where = a.older_file
		? 'The other older_files of the first reply, and the recent filings, are not in it.'
		: 'Older ones can be in older_files: read each with older_file.';
	if (a.filed_from && oldest && a.filed_from < oldest)
		return {
			note: `This file goes back to ${oldest}, and filed_from is earlier. ${where}`,
		};
	if (found && a.offset >= found)
		return {
			note: 'This offset is after the last filing. total says how many match.',
		};
	return found
		? {}
		: {
				note: `No filing in this file matches. ${where} Forms have to be written as the SEC does, such as 10-K, DEF 14A or SCHEDULE 13G/A (SC 13G/A on filings before late 2024).`,
			};
}
export function listFilings(a: ListInput): Request {
	const select = (columns: z.output<typeof Columns>) => {
		const filings = columns.form
			.map((_, row) => {
				const filing = Object.fromEntries(
					Object.entries(columns).map(([name, column]) => [name, column[row]]),
				);
				const accession_number = String(filing.accessionNumber);
				return {
					...filing,
					url: `${folder({ cik: a.cik, accession_number })}/${filing.primaryDocument}`,
				};
			})
			.filter((_, row) => {
				const day = columns.filingDate[row] ?? '';
				return (
					(!a.forms ||
						a.forms.includes(columns.form[row]?.toUpperCase() ?? '')) &&
					(!a.filed_from || day >= a.filed_from) &&
					(!a.filed_to || day <= a.filed_to)
				);
			});
		return {
			...listNote(a, filings.length, columns.filingDate),
			total: filings.length,
			filings: filings.slice(a.offset, a.offset + a.limit),
		};
	};
	return a.older_file
		? {
				path: `/submissions/${a.older_file}`,
				shape: shaped(Columns, select),
			}
		: {
				path: `/submissions/CIK${a.cik}.json`,
				shape: shaped(Submissions, ({ filings }) => ({
					...select(filings.recent),
					older_files: filings.files,
				})),
			};
}

type SearchInput = {
	text?: string;
	forms?: string[];
	items?: string[];
	ciks?: string[];
	filed_from?: string;
	filed_to?: string;
	offset?: number;
};
/** The SEC ignores a range with one end, so an open end is closed here. */
export function searchText(a: SearchInput): Request {
	const range = a.filed_from || a.filed_to;
	return {
		path: 'https://efts.sec.gov/LATEST/search-index',
		query: {
			q: a.text ?? '',
			forms: a.forms?.join(','),
			items: a.items?.join(','),
			ciks: a.ciks?.join(','),
			dateRange: range ? 'custom' : undefined,
			startdt: range ? (a.filed_from ?? '2001-01-01') : undefined,
			enddt: range
				? (a.filed_to ?? new Date().toISOString().slice(0, 10))
				: undefined,
			from: a.offset || undefined,
		},
	};
}

export const listConcepts = (text?: string) =>
	shaped(Facts, ({ cik, entityName, facts }) => ({
		cik,
		entityName,
		concepts: Object.entries(facts)
			.flatMap(([taxonomy, concepts]) =>
				Object.entries(concepts).map(([concept, { label, units }]) => ({
					taxonomy,
					concept,
					label,
					units: Object.keys(units),
				})),
			)
			.filter(
				({ concept, label }) =>
					!text ||
					`${concept} ${label ?? ''}`
						.toLowerCase()
						.includes(text.toLowerCase()),
			),
	}));

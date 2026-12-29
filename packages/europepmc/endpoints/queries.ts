import { z } from 'zod';

/** The fields that reference.listFields names. Left out are INDEX_DATE and the names that end in _D, which only sort. */
const fields = new Set(
	`
ABBR ABSTRACT ACCESSION_ID ACCESSION_TYPE ACK_FUND AFF ALL_FIELDS
ANNOTATION_PROVIDER ANNOTATION_TYPE APPENDIX ARXPR_PUBS AUTH AUTHORID
AUTHORID_TYPE AUTHOR_ROLES AUTH_COLLECTIVE_LIST AUTH_CON AUTH_FIRST AUTH_LAST
AUTH_MAN AUTH_MAN_ID BACK BACK_NOREF BODY BOOK_ID CASE CHEBITERM CHEBITERM_ID
CHEBI_PUBS CHEM CHEMBL_PUBS CITED CITES COMP_INT CONCL CREATION_DATE
DATA_AVAILABILITY DISCUSS DISEASE DISEASE_ID DOI ED EMBARGO_DATE EMBL_PUBS
EMBL_ROR_ID EPMC_AUTH_MAN ESSN EXPERIMENTAL_METHOD EXPERIMENTAL_METHOD_ID
EXT_ID E_PDATE FIG FIRST_IDATE FIRST_PDATE FT_CDATE FT_ID FUNDER_INITIATIVE
GENE_PROTEIN GOTERM GOTERM_ID GRANT_AGENCY GRANT_AGENCY_ID GRANT_ID
HAS_ABSTRACT HAS_ARXPR HAS_BOOK HAS_CHEBI HAS_CHEMBL HAS_DATA HAS_DOI HAS_EMBL
HAS_FREE_FULLTEXT HAS_FT HAS_FULLTEXT HAS_FULLTEXTDATA HAS_INTACT HAS_INTERPRO
HAS_LABSLINKS HAS_OMIM HAS_PDB HAS_PDF HAS_PREPRINT HAS_PRIDE
HAS_PUBLISHED_VERSION HAS_REFLIST HAS_SUPPL HAS_TM HAS_UNIPROT
HAS_VERSION_EVALUATIONS HAS_XREFS INTACT_PUBS INTERPRO_PUBS INTRO INVESTIGATOR
IN_EPMC IN_PMC ISBN ISSN ISSUE JOURNAL KEYWORD KW LABS_PUBS LANG LICENSE
METHODS NIH_AUTH_MAN OMIM_PUBS OPEN_ACCESS ORGANISM ORGANISM_ID ORG_ID OTHER
PARENT_TITLE PDB_PUBS PMCID PRIDE_PUBS PUBLISHER PUB_TYPE PUB_YEAR P_PDATE QN1
QN2 REF REFFED_BY RESOURCE_NAME RESULTS SERIES_NAME SHARD SRC SUPPL TABLE
TITLE TITLE_ABS UNIPROT_PUBS UPDATE_DATE VOLUME
`
		.trim()
		.split(/\s+/),
);
const dates = new Set(
	'CREATION_DATE EMBARGO_DATE E_PDATE FIRST_IDATE FIRST_PDATE FT_CDATE P_PDATE UPDATE_DATE'.split(
		' ',
	),
);
const flags =
	/^(?:HAS_\w+|OPEN_ACCESS|IN_EPMC|IN_PMC|(?:NIH_|EPMC_)?AUTH_MAN)$/;
const sources = /^(?:AGR|CBA|CTX|ETH|HIR|MED|PAT|PMC|PPR)$/i;
/** Left out are cat, doid, pi_id and author_id: they are documented but find nothing, even with values from real grants. */
const grantFields = new Set(
	'abs abstract active_date aff date doi epmc_funders ga gid gr grant_agency grant_id kw pi rorid ti title'.split(
		' ',
	),
);

const isDate = (text: string) =>
	/^\d{4}(?:-(?:0[1-9]|1[0-2]))?$/.test(text) ||
	z.iso.date().safeParse(text).success;

/** Checks a value or a range such as [1 TO 5]. Europe PMC ignores the ones it can't read, so everything would match. */
function fits(value: string, one: (text: string) => boolean) {
	const range = /^[[{]\s*(\S+) TO (\S+)\s*[\]}]$/.exec(value);
	if (!range) return one(value.replace(/^"(.*)"$/, '$1'));
	const [, from = '', to = ''] = range;
	if (![from, to].every((end) => end === '*' || one(end))) return false;
	if (from === '*' || to === '*') return true;
	const length = Math.min(from.length, to.length);
	return /^\d+$/.test(from) && /^\d+$/.test(to)
		? Number(from) <= Number(to)
		: from.slice(0, length) <= to.slice(0, length);
}

type Term = { minus: boolean } & (
	| { word: string }
	| { field: string; value: string }
);
/** Splits a query into its words and its fields with their values. Quoted text stays whole, and each value in FIELD:(a OR b) comes with its field. */
function terms(query: string): Term[] {
	const parts =
		query.match(/"[^"]*"|\[[^\]]*\]|\{[^}]*\}|[()]|[^\s()"[\]{}]+/g) ?? [];
	const found: Term[] = [];
	// The field of each open bracket, or nothing for a plain one.
	const groups: (string | undefined)[] = [];
	for (let i = 0; i < parts.length; i++) {
		let word = parts[i] ?? '';
		if (word === '(') groups.push(groups.at(-1));
		else if (word === ')') groups.pop();
		if (word === '(' || word === ')') continue;
		// "TITLE :malaria" is read as a field too.
		if (
			!word.startsWith('"') &&
			!word.includes(':') &&
			parts[i + 1]?.startsWith(':')
		)
			word += parts[++i];
		const minus = /^-./.test(word);
		const text = word.replace(/^[-+!](?=.)/, '');
		const at = /^["[{]/.test(text) ? -1 : text.indexOf(':');
		const group = groups.at(-1);
		if (at >= 0) {
			const field = text.slice(0, at);
			const value = text.slice(at + 1) || (parts[++i] ?? '');
			if (value === '(') groups.push(field);
			found.push({ minus, field, value });
		} else if (group && !/^(?:and|or|not)$/i.test(word))
			found.push({ minus, field: group, value: text });
		else found.push({ minus, word });
	}
	return found;
}

const isSmallOperator = (word: string) =>
	/^(?:and|or|not)$/i.test(word) && word !== word.toUpperCase();
const openQuote = (query: string) => query.split('"').length % 2 === 0;

/** Finds what Europe PMC would ignore or read as something else. The reasons never repeat the query. */
export function articleProblem(query: string) {
	if (openQuote(query)) return 'a quote is not closed';
	for (const term of terms(query)) {
		if ('word' in term) {
			if (isSmallOperator(term.word))
				return 'write AND, OR and NOT in capitals, because a small not finds the papers that have both. Or put the phrase in quotes';
			if (/^[[{]/.test(term.word))
				return 'square brackets are only for ranges after a field, such as PUB_YEAR:[2020 TO 2024]. Search a title with TITLE:word';
			continue;
		}
		const field = term.field.toUpperCase();
		const { value } = term;
		if (!fields.has(field))
			return 'a field name before a colon does not exist, and Europe PMC would find nothing. reference.listFields has the names, EXT_ID is the PubMed ID, and names that end in _D only sort. Put other text with a colon in quotes';
		if (value === '(') continue;
		if (dates.has(field) && !fits(value, isDate))
			return 'write dates as 2024, 2024-05, 2024-05-31 or [2024-01-01 TO 2024-12-31], with TO in capitals and the earlier date first. Europe PMC ignores other forms';
		if (field === 'PUB_YEAR' && !fits(value, (text) => /^\d{4}$/.test(text)))
			return 'write PUB_YEAR as 2024 or [2020 TO 2024], with TO in capitals';
		if (
			/^[<>]/.test(value) ||
			(field === 'CITED' && !fits(value, (text) => /^\d+$/.test(text)))
		)
			return 'write numbers as 100 or as a range such as CITED:[100 TO *], with TO in capitals. Europe PMC ignores < and >';
		if (/^[[{]/.test(value) && !/^[[{]\s*\S+ TO \S+\s*[\]}]$/.test(value))
			return 'write a range as [2020 TO 2024], with TO in capitals';
		if (flags.test(field) && !/^"?[yn]"?$/i.test(value))
			return 'fields such as OPEN_ACCESS and HAS_DATA take Y or N';
		if (field === 'SRC' && !sources.test(value.replaceAll('"', '')))
			return 'SRC takes AGR, CBA, CTX, ETH, HIR, MED, PAT, PMC or PPR';
	}
	return undefined;
}

export function grantProblem(query: string) {
	if (query.includes('&')) return 'leave out the & sign';
	if (openQuote(query)) return 'a quote is not closed';
	for (const term of terms(query)) {
		if (term.minus || ('word' in term && term.word === 'NOT'))
			return 'grants cannot be searched with NOT or a minus sign. Search without it and leave out results yourself';
		if ('word' in term) {
			if (isSmallOperator(term.word))
				return 'write AND and OR in capitals, because in small letters they count as words to find';
			if (/^[[{]/.test(term.word))
				return 'grants cannot be searched by a range';
			continue;
		}
		if (!grantFields.has(term.field.toLowerCase()))
			return `the fields are ${[...grantFields].join(', ')}. Put other text with a colon in quotes`;
		if (/^[[{]/.test(term.value)) return 'grants cannot be searched by a range';
		if (
			/^(?:active_)?date$/i.test(term.field) &&
			term.value !== '(' &&
			!isDate(term.value.replace(/^"(.*)"$/, '$1'))
		)
			return 'write active_date as 2024, 2024-05 or 2024-05-31. A range finds nothing';
	}
	return undefined;
}

/** A search text that is refused when Europe PMC would read it differently. */
export const queryWith = (problem: (query: string) => string | undefined) =>
	z
		.string()
		.trim()
		.min(1)
		.max(1500)
		.superRefine((query, ctx) => {
			const message = problem(query);
			if (message) ctx.addIssue({ code: 'custom', message });
		});

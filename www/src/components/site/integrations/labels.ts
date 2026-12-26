// Plain-language names for catalog operations. The catalog has a shortPath
// ("messages.post", "pullRequests.listFiles") and a description. Many
// descriptions open with a short title sentence ("Create a refund. When you
// …"): that title is the best label there is, so it wins. Otherwise the path is
// read as verb + resource: "List channels", "Get channel history".

const VERBS = new Set(
	'accept add analyze append approve archive assign attach batch block cancel capture change check clear clone close complete confirm connect copy count create decline delete describe disable dismiss download duplicate edit enable end execute export fetch finalize find follow fork generate get import invite join kick leave link list lock mark merge move open pause pay pin ping post preview publish query read register reject release remove rename render reopen replace request rerun reset resolve restore resume retrieve reverse revoke rotate run save schedule search send set share sign star start stop submit suspend sync test transfer trigger unarchive unblock unfollow unlink unlock unpin unstar unsubscribe update upload upsert validate verify void'.split(
		' ',
	),
);
const MANY = new Set(['list', 'search', 'query', 'batch', 'count', 'export']);
const PREPOSITIONS = new Set([
	'for',
	'by',
	'from',
	'in',
	'on',
	'to',
	'with',
	'as',
	'of',
]);
// Resource names that are product names or uncountable, not plural records.
const KEEP = new Set([
	'actions',
	'analytics',
	'billing',
	'codespaces',
	'copilot',
	'dependabot',
	'dnd',
	'metadata',
	'news',
	'radar',
	'settings',
	'status',
	'tax',
	'terminal',
	'treasury',
	'issuing',
]);
const ACRONYMS: Record<string, string> = {
	url: 'URL',
	urls: 'URLs',
	id: 'ID',
	ids: 'IDs',
	api: 'API',
	pdf: 'PDF',
	csv: 'CSV',
	ssh: 'SSH',
	gpg: 'GPG',
	sso: 'SSO',
	oidc: 'OIDC',
	dm: 'DM',
	dnd: 'Do Not Disturb',
	sbom: 'SBOM',
};

/** "pullRequests" -> ["pull", "requests"]; "revokePublicURL" -> ["revoke", "public", "url"]. */
export function camelWords(s: string): string[] {
	return s
		.replace(/([a-z0-9])([A-Z])/g, '$1 $2')
		.replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
		.split(/[\s_-]+/)
		.filter(Boolean)
		.map((w) => w.toLowerCase());
}

const IRREGULAR: Record<string, string> = {
	aliases: 'alias',
	canvases: 'canvas',
	statuses: 'status',
	addresses: 'address',
	businesses: 'business',
};

function singular(word: string): string {
	if (KEEP.has(word)) return word;
	if (IRREGULAR[word]) return IRREGULAR[word];
	if (/ies$/.test(word)) return `${word.slice(0, -3)}y`;
	if (/(ch|sh|x|ss)es$/.test(word)) return word.slice(0, -2);
	if (/(ss|us|is)$/.test(word) || !/s$/.test(word)) return word;
	return word.slice(0, -1);
}

function nounPhrase(resource: string[], many: boolean): string {
	const words = resource.flatMap(camelWords);
	if (!many && words.length) {
		words[words.length - 1] = singular(words[words.length - 1]);
	}
	return words.join(' ');
}

function sentence(words: string[]): string {
	const out = words
		.filter(Boolean)
		.map((w) => ACRONYMS[w] ?? w)
		.join(' ')
		.replace(/\s+/g, ' ')
		.trim();
	return out.charAt(0).toUpperCase() + out.slice(1);
}

/** A resource as a heading: "pullRequests" -> "Pull requests". */
export function resourceLabel(resource: string): string {
	return sentence(camelWords(resource));
}

const INLINE = /<\/?(?:a|b|code|em|i|span|strong)(?:\s[^>]*)?>/gi;
const BLOCK =
	/<\/?(?:br|div|h[1-6]|hr|img|li|ol|p|pre|table|tbody|td|th|thead|tr|ul)(?:\s[^>]*)?\/?>/gi;

/** The text up to a table and without the table's own heading. */
function beforeTable(text: string): string {
	if (!/\|\s?:?---/.test(text)) return text;
	return text.slice(0, text.indexOf('|')).replace(/#{2,6}[^#]*$/, '');
}

/** Markdown, markup and API boilerplate out of a catalog description. */
export function cleanDescription(text: string): string {
	return beforeTable(text)
		.replace(/>\s*\[!(NOTE|WARNING|TIP|IMPORTANT)\]\s*>?/gi, '')
		.replace(INLINE, '')
		.replace(BLOCK, ' ')
		.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
		.replace(/\*\*([^*]+)\*\*/g, '$1')
		.replace(/(^|\s)#{2,6}(?=\s)/g, '$1')
		.replace(/`{3}/g, '`')
		.replace(/GitHub App permission[s]?:[^.]*\.?/gi, '')
		.replace(/\s+/g, ' ')
		.trim();
}

// Text that reads as code (paths, params, markup) never becomes a name.
const CODEY = /[`_{}()<>=]|(^|\s)\/|:\/\//;

// "e.g." and "i.e." end no sentence.
const END = /(?<!\b(?:e\.g|i\.e))[.!?](?=\s|$)/;

function firstSentence(text: string): { head: string; rest: string } {
	const m = text.match(new RegExp(`^(.+?${END.source})(\\s+|$)`));
	if (!m) return { head: text, rest: '' };
	return { head: m[1], rest: text.slice(m[0].length).trim() };
}

/** Clip at a word boundary. */
export function clip(text: string, max: number): string {
	if (text.length <= max) return text;
	const cut = text.slice(0, max);
	return `${cut.slice(0, Math.max(cut.lastIndexOf(' '), max - 12)).replace(/[,;:.\s]+$/, '')}…`;
}

/** Whole sentences, up to a length. */
function sentences(text: string, max: number): string {
	if (text.length <= max) return text;
	const ends = [...text.slice(0, max).matchAll(new RegExp(END, 'g'))];
	const last = ends.findLast(({ index }) => index < max - 1);
	return last ? text.slice(0, last.index + 1) : clip(text, max);
}

/** "Gets the team" -> "Get the team", "Searches files" -> "Search files". */
function imperative(title: string): string {
	const [first = '', ...rest] = title.split(' ');
	const w = first.toLowerCase();
	const base = [
		w.replace(/ies$/, 'y'),
		w.replace(/es$/, ''),
		w.replace(/s$/, ''),
	].find((b) => b !== w && VERBS.has(b));
	if (!base) return title;
	return [base.charAt(0).toUpperCase() + base.slice(1), ...rest].join(' ');
}

function pathWords(shortPath: string): string {
	return sentence(shortPath.split('.').flatMap(camelWords));
}

function labelFromPath(
	shortPath: string,
): { label: string; weak: boolean } | null {
	const parts = shortPath.split('.');
	const verbPart = parts.at(-1) ?? '';
	const resource = parts.slice(0, -1);
	const words = camelWords(verbPart);
	const vi = words.findIndex((w) => VERBS.has(w));
	if (vi < 0) return null;
	const verb = words[vi];
	const before = words.slice(0, vi);
	const rest = words.slice(vi + 1);
	const many = MANY.has(verb);
	// "team.externalTeamsList": the words before the verb already name it.
	const resWords = resource.flatMap(camelWords).map(singular);
	if (before.length && before.map(singular).some((w) => resWords.includes(w))) {
		return { label: sentence([verb, ...before, ...rest]), weak: false };
	}
	// Words before the verb ("accessSet", "conversationsGetTeams") rarely read
	// well spelled out, so a short description is preferred when there is one.
	const weak = before.length > 0;
	const res = nounPhrase(resource, false);
	const label =
		rest.length === 0
			? sentence([verb, ...before, nounPhrase(resource, many)])
			: PREPOSITIONS.has(rest[0])
				? sentence([verb, ...before, nounPhrase(resource, many), ...rest])
				: // "invoices.sendInvoice": the rest only repeats the resource.
					rest.join(' ') === res || singular(rest.join(' ')) === res
					? sentence([verb, ...before, nounPhrase(resource, many)])
					: sentence([verb, ...before, res, ...rest]);
	return { label, weak };
}

/**
 * The operation's name, one line about it and the whole text. A short opening
 * title sentence in the description becomes the name and the rest the text.
 */
export function operationText(
	shortPath: string,
	description: string | undefined,
): { label: string; line: string; text: string } {
	const text = cleanDescription(description ?? '');
	const { head, rest } = firstSentence(text);
	// The longest descriptions are whole manuals. A few hundred words say it.
	const named = (label: string, about: string, line = about) => ({
		label,
		line: clip(line, 150),
		text: sentences(about, 1000),
	});
	const title = head.replace(/\s*[.!?]$/, '');
	// Code and questions ("What does it do?") are no names.
	const nameable = !CODEY.test(title) && !head.endsWith('?');
	const words = title.split(/\s+/).length;
	const titleLike =
		title.length > 0 &&
		title.length <= 52 &&
		words <= 8 &&
		nameable &&
		/^[A-Z]/.test(title);
	if (titleLike)
		return named(imperative(title), rest, firstSentence(rest).head);
	// A description that opens with a short instruction ("Add custom labels to
	// a self-hosted runner for an organization.") was written by a person and
	// beats the path spelled out.
	const opener = imperative(title);
	if (
		title.length <= 72 &&
		nameable &&
		VERBS.has(opener.split(' ')[0].toLowerCase())
	)
		return named(opener, rest);
	const fromPath = labelFromPath(shortPath);
	// No verb in the path ("discoverableContactsLookup"), or words before it:
	// a short description reads better than the path spelled out.
	if (
		(fromPath === null || fromPath.weak) &&
		title.length <= 72 &&
		/^[A-Z]/.test(title) &&
		nameable
	)
		return named(imperative(title), rest);
	return named(fromPath?.label ?? pathWords(shortPath), text, head);
}

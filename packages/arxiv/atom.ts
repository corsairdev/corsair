import { SaxesParser } from 'saxes';

const atom = 'http://www.w3.org/2005/Atom';
const arxiv = 'http://arxiv.org/schemas/atom';
const dublinCore = 'http://purl.org/dc/elements/1.1/';
const openSearch = 'http://a9.com/-/spec/opensearch/1.1/';
type Field = { uri: string; local: string; value: string };
type Person = { name?: string; affiliations: string[] };
type Entry = {
	id?: string;
	title?: string;
	summary?: string;
	published?: string;
	updated?: string;
	authors: Person[];
	categories: string[];
	links: { href: string; rel?: string; title?: string; type?: string }[];
	primaryCategory?: string;
	comment?: string;
	journalRef?: string;
	doi?: string;
	announceType?: string;
};
type Feed = {
	id?: string;
	updated?: string;
	title?: string;
	totalResults?: number;
	startIndex?: number;
	itemsPerPage?: number;
	entries: Entry[];
};

// Parse only the documented Atom, Dublin Core, OpenSearch and arXiv elements. Treat article
// text and external links as inert data. Prefixes can vary by feed.
export function parseFeed(data: string): Feed {
	const feed: Feed = { entries: [] };
	const stack: Field[] = [];
	const parser = new SaxesParser({ xmlns: true });
	let entry: Entry | undefined;
	let author: Person | undefined;
	const append = (part: string) => {
		const field = stack.at(-1);
		if (field) field.value += part;
	};
	try {
		parser.on('doctype', () => {
			throw new Error();
		});
		parser.on('opentag', (tag) => {
			const { uri, local, attributes } = tag;
			stack.push({ uri, local, value: '' });
			if (stack.length > 16) throw new Error();
			if (stack.length === 1 && (uri !== atom || local !== 'feed'))
				throw new Error();
			if (stack.length === 2 && uri === atom && local === 'entry')
				entry = { authors: [], categories: [], links: [] };
			if (!entry || stack.length !== 3) return;
			if (uri === arxiv && local === 'primary_category')
				entry.primaryCategory = attributes.term?.value;
			if (uri !== atom) return;
			if (local === 'author') author = { affiliations: [] };
			if (local === 'category' && attributes.term)
				entry.categories.push(attributes.term.value);
			if (local === 'link' && attributes.href)
				entry.links.push({
					href: attributes.href.value,
					rel: attributes.rel?.value,
					title: attributes.title?.value,
					type: attributes.type?.value,
				});
		});
		parser.on('text', append);
		parser.on('cdata', append);
		parser.on('closetag', () => {
			const { uri, local, value } = stack.pop()!;
			const text = value.trim();
			if (stack.length === 1) {
				if (uri === atom) {
					if (local === 'id' || local === 'title' || local === 'updated')
						feed[local] = text;
					if (local === 'entry' && entry) {
						if (entry.id?.includes('/api/errors')) throw new Error();
						feed.entries.push(entry);
						entry = undefined;
					}
				}
				if (
					uri === openSearch &&
					(local === 'totalResults' ||
						local === 'startIndex' ||
						local === 'itemsPerPage')
				) {
					if (!/^\d+$/.test(text)) throw new Error();
					feed[local] = Number(text);
				}
			}
			if (!entry) return;
			if (stack.length === 3 && author) {
				if (uri === atom && local === 'name') author.name = text;
				if (uri === arxiv && local === 'affiliation')
					author.affiliations.push(text);
			}
			if (stack.length !== 2) return;
			if (uri === atom) {
				if (local === 'author' && author) {
					entry.authors.push(author);
					author = undefined;
				}
				if (
					local === 'id' ||
					local === 'title' ||
					local === 'published' ||
					local === 'summary' ||
					local === 'updated'
				)
					entry[local] = text;
			}
			// Announcement feeds list creators in a comma-separated Dublin Core field.
			if (uri === dublinCore && local === 'creator') {
				for (const name of text.split(',').map((part) => part.trim())) {
					if (name) entry.authors.push({ name, affiliations: [] });
				}
			}
			if (uri === arxiv) {
				if (local === 'comment') entry.comment = text;
				if (local === 'journal_ref' || local === 'journal_reference')
					entry.journalRef = text;
				if (local === 'doi' || local === 'DOI') entry.doi = text;
				if (local === 'announce_type') entry.announceType = text;
			}
		});
		parser.write(data).close();
		return feed;
	} catch {
		throw new Error('Invalid Atom response from arXiv');
	}
}

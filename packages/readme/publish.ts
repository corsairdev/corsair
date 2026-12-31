import type { Unchecked } from './client';

type Fields = Record<string, Unchecked>;
/** Runs one of the plugin's own reads. */
type Look = (
	id: 'pages.get' | 'categories.listPages',
	args: Fields,
) => Promise<Unchecked>;

const record = (value: Unchecked): Fields =>
	value && typeof value === 'object' ? { ...value } : {};
const uriOf = (value: Unchecked) => {
	const { uri } = record(value);
	return typeof uri === 'string' ? uri : undefined;
};
// A title stands in the uri as it is written in an address.
function decoded(title: string) {
	try {
		return decodeURIComponent(title);
	} catch {
		return title;
	}
}

/** How many pages are below one, at any depth. Undefined when the list doesn't show it. */
function countBelow(top: string, reply: Unchecked) {
	const { data, total } = record(reply);
	if (!Array.isArray(data) || data.length !== total) return;
	const parents = new Map<string, string | undefined>();
	for (const page of data) {
		const uri = uriOf(page);
		const { parent } = record(page);
		// null is a page at the top. Without a word about its parent, a page could be
		// below this one, so nothing is counted then.
		if (
			!uri ||
			parent === undefined ||
			(parent && record(parent).uri === undefined)
		)
			return;
		parents.set(uri, uriOf(parent));
	}
	if (!parents.has(top)) return;
	return [...parents.keys()].filter((page) => {
		let above = parents.get(page);
		// Never more steps than there are pages, whatever the list says.
		for (let step = 0; above && step < parents.size; step++) {
			if (above === top) return true;
			above = parents.get(above);
		}
		return false;
	}).length;
}

/**
 * Making a page public or hiding it can do the same to all pages below it. The caller
 * has to say how many those are, so nobody publishes pages they didn't know about.
 */
export async function checkPagesBelow(args: Fields, look: Look) {
	const { branch, section, slug, pages_below: expected } = args;
	const { privacy, should_cascade_visibility: cascade } = record(args.body);
	if (!cascade || record(privacy).view === undefined) return;
	const page = record(await look('pages.get', { branch, section, slug })).data;
	const top = uriOf(page);
	const category = /\/categories\/([^/]+)\/(.+)$/.exec(
		uriOf(record(page).category) ?? '',
	);
	const below =
		top && category
			? countBelow(
					top,
					await look('categories.listPages', {
						branch,
						section: category[1],
						title: decoded(category[2]!),
					}),
				)
			: undefined;
	if (below === undefined)
		throw new Error(
			'The pages below this one could not be counted. Nothing was changed. Set should_cascade_visibility to false and change them one by one.',
		);
	if (below !== expected)
		throw new Error(
			`${below} pages below this one would change too. Nothing was changed. Give pages_below: ${below} to go on, or should_cascade_visibility: false to leave them as they are.`,
		);
}

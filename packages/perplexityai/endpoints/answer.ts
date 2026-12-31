import type {
	PerplexityAiOperationInputs,
	PerplexityAiOperationOutputs,
} from './generated/operation-types';

type AgentRun = PerplexityAiOperationOutputs['agent.get'];
export type AgentAnswer = PerplexityAiOperationOutputs['agent.getAnswer'];

type Page = {
	id?: number | null;
	title?: string | null;
	url?: string | null;
	date?: string | null;
};
type Hit = Page & {
	/** An image's page. */
	origin_url?: string | null;
	/** Where a finance figure comes from. */
	sources?: string[] | null;
};
/** The parts of a run's output read here. */
type Item = {
	type?: string | null;
	content?: { text?: string | null; annotations?: Page[] | null }[] | null;
	results?: Hit[] | null;
	contents?: Page[] | null;
};
type Found = { id?: string; title?: string; url: string; date?: string };

/** What a run stops for: the caller has to answer these before it goes on. */
const CALLS = new Set(['function_call', 'mcp_approval_request']);

/**
 * What an answer calls the results of a search: `[web:3]` and `[people:3]`, or
 * `[3]` with effort fast. A named model links them instead.
 */
const KINDS = new Map([
	['search_results', 'web'],
	['people_search_results', 'people'],
]);
const CITED = /\b(?:web|people):\d+/g;
/** Not `[3](https://…)`, a link that happens to be labelled with a number. */
const CITED_FAST = /\[(\d+)\](?!\()/g;

/** The most pages listed for an answer that cites none. */
const MAX_UNCITED = 50;

/**
 * A run in short: its text and the pages it cites. The run itself carries every
 * search hit whole, up to 250,000 characters in front of a report of 5,000.
 */
export function agentAnswer(run: AgentRun): AgentAnswer {
	const items = (run.output ?? []) as Item[];
	const running = run.status === 'queued' || run.status === 'in_progress';
	const parts = running
		? []
		: items
				.filter(({ type }) => type === 'message')
				.flatMap(({ content }) => content ?? []);
	const text = parts.map((part) => part.text ?? '').join('');
	const noted = new Set(
		parts.flatMap(({ annotations }) => annotations ?? []).map(({ url }) => url),
	);
	const found = items.flatMap(foundBy);
	const pages = oncePerAddress(found);
	const ids = new Set([
		...(text.match(CITED) ?? []),
		...[...text.matchAll(CITED_FAST)].map(([, id]) => `web:${id}`),
	]);
	// Ids are unique in a run. A page cited under two of them is listed under both.
	const cited = found.filter(({ id }) => id && ids.has(id));
	const linked = pages.filter(
		({ url }) => noted.has(url) || text.includes(`](${url})`),
	);
	const last = items.findLastIndex(({ type }) => type === 'message');
	const calls = running
		? []
		: (run.output ?? [])
				.slice(last + 1)
				.filter(({ type }) => CALLS.has(String(type)));
	const named = [...new Set([...cited, ...linked])];
	const sources = named.length ? named : pages.slice(0, MAX_UNCITED);
	return {
		// Perplexity gives every run both; a missing one shows up in the output check.
		id: run.id as string,
		status: run.status as AgentAnswer['status'],
		answer: text || null,
		sources: running ? [] : sources,
		sources_found: pages.length,
		...(calls.length ? { calls } : {}),
		...(run.model ? { model: run.model } : {}),
		...(run.usage ? { usage: run.usage } : {}),
		...(run.error ? { error: run.error } : {}),
		...(run.incomplete_details
			? { incomplete_details: run.incomplete_details }
			: {}),
	};
}

/** The pages behind one step of a run. */
function foundBy({ type, results, contents }: Item): Found[] {
	const kind = KINDS.get(type ?? '');
	const hits: Hit[] = [...(results ?? []), ...(contents ?? [])];
	return hits.flatMap(({ id, title, url, date, origin_url, sources }) => {
		const page = {
			...(kind && typeof id === 'number' ? { id: `${kind}:${id}` } : {}),
			...(title ? { title } : {}),
			...(date ? { date } : {}),
		};
		return [url, origin_url, ...(sources ?? [])]
			.filter((address) => typeof address === 'string' && address !== '')
			.map((address) => ({ ...page, url: address as string }));
	});
}

function oncePerAddress(pages: Found[]): Found[] {
	const seen = new Map<string, Found>();
	for (const page of pages) if (!seen.has(page.url)) seen.set(page.url, page);
	return [...seen.values()];
}

/** The web and its pages, for a named model: it has no tools of its own. */
const READING_TOOLS: PerplexityAiOperationInputs['agent.research']['tools'] = [
	{ type: 'web_search' },
	{ type: 'fetch_url' },
];

/**
 * What a long run is sent with beyond what the caller gave. The values are
 * `unknown` because every operation's input comes through here: inputSchema(id)
 * has checked them, and this only looks at which ones are there.
 */
export function withDefaults(
	id: string,
	input: Record<string, unknown>,
): Record<string, unknown> {
	if (id !== 'agent.create' && id !== 'agent.research') return input;
	// A field set to undefined is one the caller left out.
	const given = Object.fromEntries(
		Object.entries(input).filter(([, value]) => value !== undefined),
	);
	// An answer that isn't stored can't be read later, so its caller waits for it.
	if (id === 'agent.create')
		return { background: given.store !== false, ...given };
	return {
		max_steps: 30,
		...(given.model ? { tools: READING_TOOLS } : { effort: 'medium' }),
		...given,
		background: true,
		store: true,
	};
}

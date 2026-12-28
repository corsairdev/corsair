import type {
	PerplexityAiOperationInputs,
	PerplexityAiOperationOutputs,
} from './generated/operation-types';

type AgentRun = PerplexityAiOperationOutputs['agent.get'];
export type AgentAnswer = PerplexityAiOperationOutputs['agent.getAnswer'];
type Source = NonNullable<AgentAnswer['sources']>[number];

type Page = {
	id?: number | null;
	title?: string | null;
	url?: string | null;
	date?: string | null;
};
/** The parts of a run's output read here. */
type Item = {
	type?: string | null;
	content?: { text?: string | null }[] | null;
	results?: Page[] | null;
	contents?: Page[] | null;
};

/** What a run stops for: the caller has to answer these before it goes on. */
const CALLS = new Set(['function_call', 'mcp_approval_request']);

/** How an effort's answer names its sources: `[web:3]`. A named model links them instead. */
const CITED = /\bweb:(\d+)/g;

/** The most pages listed for an answer that cites none. */
const MAX_UNCITED = 50;

/**
 * A run in short: its text and the pages it cites. The run itself carries every
 * search hit whole, up to 250,000 characters in front of a report of 5,000.
 */
export function agentAnswer(run: AgentRun): AgentAnswer {
	const items = (run.output ?? []) as Item[];
	const running = run.status === 'queued' || run.status === 'in_progress';
	const text = running
		? ''
		: items
				.filter(({ type }) => type === 'message')
				.flatMap(({ content }) => content ?? [])
				.map((part) => part.text ?? '')
				.join('');
	const hits = items.flatMap(({ type, results }) =>
		type === 'search_results' ? (results ?? []) : [],
	);
	const pages = oncePerAddress([
		...hits,
		...items.flatMap(({ type, contents }) =>
			type === 'fetch_url_results' ? (contents ?? []) : [],
		),
	]);
	const ids = new Set([...text.matchAll(CITED)].map(([, id]) => Number(id)));
	const cited = hits.filter(({ id }) => typeof id === 'number' && ids.has(id));
	const linked = pages.filter(({ url }) => text.includes(`](${url})`));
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
		sources: running ? [] : sources.map(asSource),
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

function oncePerAddress(pages: Page[]): Page[] {
	const seen = new Map<string, Page>();
	for (const page of pages)
		if (page.url && !seen.has(page.url)) seen.set(page.url, page);
	return [...seen.values()];
}

function asSource({ id, title, url, date }: Page): Source {
	return {
		...(typeof id === 'number' ? { id } : {}),
		...(title ? { title } : {}),
		url: url ?? '',
		...(date ? { date } : {}),
	};
}

/** The web and its pages, for a named model: it has no tools of its own. */
const READING_TOOLS: PerplexityAiOperationInputs['agent.research']['tools'] = [
	{ type: 'web_search' },
	{ type: 'fetch_url' },
];

/** What a long run is sent with beyond what the caller gave. */
export function withDefaults(
	id: string,
	input: Record<string, unknown>,
): Record<string, unknown> {
	// An answer that isn't stored can't be read later, so its caller waits for it.
	if (id === 'agent.create')
		return { background: input.store !== false, ...input };
	if (id !== 'agent.research') return input;
	return {
		max_steps: 30,
		...(input.model ? { tools: READING_TOOLS } : { effort: 'medium' }),
		...input,
		background: true,
		store: true,
	};
}

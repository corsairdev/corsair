import { ENGINES_JSON } from './engines-data';

export type EngineParam = {
	name: string;
	required?: true;
	type: string;
	about: string;
	default?: string | number | boolean;
	/** The allowed values. Left out when there are more than 25 (country lists and the like). */
	values?: (string | number | boolean)[];
};

export type Engine = {
	id: string;
	title: string;
	summary: string;
	params: EngineParam[];
};

let parsed: Engine[] | undefined;

/** Parsed on first use: most calls never look an engine up. */
export function allEngines(): Engine[] {
	// JSON.parse returns any; scripts/generate-engines.mjs writes this shape and engines.test.ts checks it.
	parsed ??= JSON.parse(ENGINES_JSON) as Engine[];
	return parsed;
}

export function findEngine(id: string): Engine | undefined {
	return allEngines().find((engine) => engine.id === id);
}

/** SearchAPI's own OpenAPI file for an engine, with every parameter in full and the response fields. */
export function engineSpecUrl(id: string): string {
	return `https://www.searchapi.io/openapi/${id}.yaml`;
}

const words = (text: string) =>
	text
		.toLowerCase()
		.split(/[^a-z0-9]+/)
		.filter(Boolean);

/** Engines that match every word of the search, best first: a word in the id or title counts more than in the summary. */
export function searchEngines(search: string | undefined): Engine[] {
	const wanted = words(search ?? '');
	if (wanted.length === 0) return allEngines();
	const scored = allEngines().flatMap((engine) => {
		const name = words(`${engine.id} ${engine.title}`);
		const about = words(engine.summary);
		let score = 0;
		for (const word of wanted) {
			if (name.includes(word)) score += 4;
			else if (name.some((w) => w.startsWith(word))) score += 3;
			else if (about.some((w) => w.startsWith(word))) score += 1;
			else return [];
		}
		return [{ engine, score, extra: name.length }];
	});
	return scored
		.sort((a, b) => b.score - a.score || a.extra - b.extra)
		.map((hit) => hit.engine);
}

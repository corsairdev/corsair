// Writes ../engines-data.ts, the engine list behind engines.list and engines.get, from SearchAPI's own OpenAPI files
// (https://www.searchapi.io/openapi/<engine>.yaml, linked from each page of https://www.searchapi.io/docs).
//
//   node packages/searchapi/scripts/generate-engines.mjs            # download the specs
//   node packages/searchapi/scripts/generate-engines.mjs ./specs    # read a folder of already downloaded ones
// Then format the output: node_modules/.bin/biome check --write packages/searchapi
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

const SITE = 'https://www.searchapi.io';
const OUT = fileURLToPath(new URL('../engines-data.ts', import.meta.url));
// Not searches: these take a POST body (links.resolve covers the two resolvers; the Scrape API is on request only).
const SKIP_TITLES = new Set([
	'Google Resolve API',
	'Brave Resolve API',
	'Scrape API',
]);
// Set by the plugin, or only for enterprise accounts.
const SKIP_PARAMS = new Set(['engine', 'api_key', 'zero_retention']);
const MAX_VALUES = 25;

async function get(url) {
	for (let attempt = 0; ; attempt++) {
		const res = await fetch(url).catch(() => undefined);
		if (res?.ok) return res.text();
		if (attempt === 2) throw new Error(`${url}: HTTP ${res?.status}`);
		await new Promise((done) => setTimeout(done, 1000 * (attempt + 1)));
	}
}

async function mapPool(items, size, run) {
	const out = new Array(items.length);
	let next = 0;
	await Promise.all(
		Array.from({ length: size }, async () => {
			while (next < items.length) {
				const i = next++;
				out[i] = await run(items[i]);
			}
		}),
	);
	return out;
}

async function downloadSpecs() {
	const docs = await get(`${SITE}/docs/google`);
	const pages = [...new Set(docs.match(/\/docs\/[a-z0-9-]+/g))];
	const found = await mapPool(pages, 8, async (page) => {
		const html = await get(SITE + page);
		const file = html.match(/\/openapi\/[a-z0-9_]+\.yaml/)?.[0];
		return file && { page, text: await get(SITE + file) };
	});
	return found.filter(Boolean);
}

async function readSpecs(dir) {
	const files = (await readdir(dir)).filter((f) => f.endsWith('.yaml'));
	return Promise.all(
		files.map(async (f) => ({
			text: await readFile(path.join(dir, f), 'utf8'),
		})),
	);
}

function firstSentence(text, max) {
	const line = String(text ?? '')
		.trim()
		.split(/\n\s*\n/)[0]
		.replace(/\s+/g, ' ');
	const sentence = line.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? line;
	return sentence.length > max
		? `${sentence.slice(0, max).replace(/\s+\S*$/, '')}...`
		: sentence;
}

// The start of a description, plus any later sentence that says when the parameter is needed ("Required unless url is
// provided"): without it an agent can't tell what the engine takes.
const NEEDED =
	/\brequired\b|\beither\b|\bat least one\b|\bmust be (used|set|provided) (with|together)\b|\bcannot be (used|combined)\b/i;

function about(text, max) {
	const line = String(text ?? '')
		.replace(/\s+/g, ' ')
		.trim();
	if (line.length <= max) return line;
	const start = line.slice(0, max).replace(/\s+\S*$/, '');
	let at = 0;
	const rest = [];
	for (const sentence of line.split(/(?<=[.!?])\s+/)) {
		const end = at + sentence.length;
		if (end > start.length && NEEDED.test(sentence)) rest.push(sentence);
		at = end + 1;
	}
	return [`${start}...`, ...rest].join(' ');
}

function toEngine({ text }) {
	const spec = parse(text);
	// Some specs keep their parameters and schemas under components.
	const deref = (node) => {
		if (!node?.$ref) return node;
		return deref(
			node.$ref
				.slice(2)
				.split('/')
				.reduce((at, key) => at?.[key], spec),
		);
	};
	const operation = spec.paths?.['/search']?.get;
	const parameters = (operation?.parameters ?? []).map((p) => {
		const param = deref(p);
		return { ...param, schema: deref(param.schema) };
	});
	const engineParam = parameters.find((p) => p.name === 'engine');
	const id = engineParam?.schema?.enum?.[0] ?? engineParam?.schema?.default;
	if (!id) {
		if (SKIP_TITLES.has(spec.info.title)) return undefined;
		throw new Error(`No engine found in the spec "${spec.info.title}"`);
	}
	return {
		id,
		title: spec.info.title.replace(/ API$/, ''),
		summary: firstSentence(spec.info.description, 200),
		params: parameters
			.filter((p) => !SKIP_PARAMS.has(p.name) && !p.deprecated)
			.map((p) => {
				const values = p.schema?.enum;
				return {
					name: p.name,
					...(p.required ? { required: true } : {}),
					type: p.schema?.type ?? 'string',
					about: about(p.description, 160),
					...(p.schema?.default === undefined
						? {}
						: { default: p.schema.default }),
					...(values && values.length <= MAX_VALUES ? { values } : {}),
				};
			}),
	};
}

const specs = process.argv[2]
	? await readSpecs(process.argv[2])
	: await downloadSpecs();
const engines = [
	...new Map(
		specs
			.map(toEngine)
			.filter(Boolean)
			.map((e) => [e.id, e]),
	).values(),
].sort((a, b) => (a.id < b.id ? -1 : 1));
if (engines.length < 300)
	throw new Error(`Only ${engines.length} engines found`);

// One JSON string, so TypeScript doesn't infer a type for thousands of literals.
const json = JSON.stringify(engines);
await writeFile(
	OUT,
	`// Generated by scripts/generate-engines.mjs from SearchAPI's OpenAPI files. Do not edit.\nexport const ENGINES_JSON =\n\t${JSON.stringify(json)};\n`,
);
console.log(`${engines.length} engines, ${(json.length / 1024).toFixed(0)} KB`);

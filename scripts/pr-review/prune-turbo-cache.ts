// Keeps a .turbo cache from growing without limit by deleting every entry
// whose task hash isn't listed in the given turbo JSON files.
//
// pr-checks.yml uses it twice on pushes to main:
// - each build/test shard keeps only the tasks it used (its --summarize
//   output in .turbo/runs) before uploading its entries;
// - the cache job keeps only the restored entries that are still current
//   (`turbo run --dry=json` over every package) before adding the shards'
//   entries and saving one cache that every shard restores.
//
// Usage: node --experimental-strip-types scripts/pr-review/prune-turbo-cache.ts <.turbo> [turbo.json ...]
// With no JSON files it reads, then deletes, <.turbo>/runs/*.json.
import fs from 'node:fs';
import path from 'node:path';

// `summary` is parsed JSON written by turbo (a --summarize run summary or
// --dry=json output); turbo publishes no types for either, so it is narrowed
// field by field here rather than asserted to a shape it might not have.
export function hashesFromSummary(summary: unknown): string[] {
	if (
		typeof summary !== 'object' ||
		summary === null ||
		!('tasks' in summary) ||
		!Array.isArray(summary.tasks)
	) {
		return [];
	}
	// Array.isArray narrows to any[]; unknown[] makes each task be checked
	// below before its hash is read.
	const tasks: unknown[] = summary.tasks;
	return tasks.flatMap((task) =>
		typeof task === 'object' &&
		task !== null &&
		'hash' in task &&
		typeof task.hash === 'string'
			? [task.hash]
			: [],
	);
}

/** Parses turbo's JSON output, which may follow a version banner. */
export function parseTurboJson(text: string): string[] {
	const start = text.indexOf('{');
	if (start === -1) throw new Error('no JSON in turbo output');
	// JSON.parse returns any; unknown keeps the result unchecked until
	// hashesFromSummary narrows it.
	const parsed: unknown = JSON.parse(text.slice(start));
	return hashesFromSummary(parsed);
}

/** Cache entries are `<hash>.tar.zst` and `<hash>-meta.json`. */
export function hashOfCacheFile(file: string): string | null {
	const match = /^([0-9a-f]+)(?:\.tar\.zst|-meta\.json)$/.exec(file);
	return match?.[1] ?? null;
}

/** Deletes cache entries whose hash isn't in `keep`. */
export function pruneCacheDir(
	cacheDir: string,
	keep: Set<string>,
): { kept: number; removed: number } {
	let kept = 0;
	let removed = 0;
	if (!fs.existsSync(cacheDir)) return { kept, removed };
	for (const file of fs.readdirSync(cacheDir)) {
		const hash = hashOfCacheFile(file);
		if (hash !== null && keep.has(hash)) {
			kept++;
		} else {
			fs.rmSync(path.join(cacheDir, file), { force: true, recursive: true });
			removed++;
		}
	}
	return { kept, removed };
}

/**
 * Keeps the entries of tasks in `jsonFiles`, or with none given, of the run
 * summaries in <turboDir>/runs, which are then deleted. With no JSON to go
 * on nothing is deleted, rather than saving an empty cache.
 */
export function pruneTurboCache(
	turboDir: string,
	jsonFiles: string[] = [],
): { kept: number; removed: number } {
	const runsDir = path.join(turboDir, 'runs');
	const files =
		jsonFiles.length > 0
			? jsonFiles
			: fs.existsSync(runsDir)
				? fs
						.readdirSync(runsDir)
						.filter((file) => file.endsWith('.json'))
						.map((file) => path.join(runsDir, file))
				: [];
	if (files.length === 0) return { kept: 0, removed: 0 };
	const keep = new Set<string>();
	for (const file of files) {
		for (const hash of parseTurboJson(fs.readFileSync(file, 'utf8'))) {
			keep.add(hash);
		}
	}
	const result = pruneCacheDir(path.join(turboDir, 'cache'), keep);
	if (jsonFiles.length === 0) {
		fs.rmSync(runsDir, { force: true, recursive: true });
	}
	return result;
}

if (import.meta.url === `file://${process.argv[1]}`) {
	const [turboDir = '.turbo', ...jsonFiles] = process.argv.slice(2);
	const { kept, removed } = pruneTurboCache(turboDir, jsonFiles);
	console.log(`turbo cache: kept ${kept} files, removed ${removed}`);
}

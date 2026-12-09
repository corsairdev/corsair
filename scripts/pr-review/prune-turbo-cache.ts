// CI restores the newest .turbo cache from main and saves it again after the
// run. Saved as-is it would carry every entry it ever restored and grow without
// limit, so before saving keep only the entries for tasks this run used: the
// tasks it ran plus the dependency builds it got from the cache.
//
// Usage: node --experimental-strip-types scripts/pr-review/prune-turbo-cache.ts [.turbo]
// Reads the run summaries turbo wrote with --summarize, then deletes them.
import fs from 'node:fs';
import path from 'node:path';

export function hashesFromSummary(summary: unknown): string[] {
	if (
		typeof summary !== 'object' ||
		summary === null ||
		!('tasks' in summary) ||
		!Array.isArray(summary.tasks)
	) {
		return [];
	}
	return (summary.tasks as unknown[]).flatMap((task) =>
		typeof task === 'object' &&
		task !== null &&
		'hash' in task &&
		typeof task.hash === 'string'
			? [task.hash]
			: [],
	);
}

/** Cache entries are `<hash>.tar.zst` and `<hash>-meta.json`. */
export function hashOfCacheFile(file: string): string | null {
	const match = /^([0-9a-f]+)(?:\.tar\.zst|-meta\.json)$/.exec(file);
	return match?.[1] ?? null;
}

export function pruneTurboCache(turboDir: string): {
	kept: number;
	removed: number;
} {
	const runsDir = path.join(turboDir, 'runs');
	const cacheDir = path.join(turboDir, 'cache');
	const keep = new Set<string>();
	const summaries = fs.existsSync(runsDir)
		? fs.readdirSync(runsDir).filter((file) => file.endsWith('.json'))
		: [];
	// No summary means turbo never ran (or crashed first): keep everything
	// rather than save an empty cache.
	if (summaries.length === 0 || !fs.existsSync(cacheDir)) {
		return { kept: 0, removed: 0 };
	}
	for (const file of summaries) {
		const summary: unknown = JSON.parse(
			fs.readFileSync(path.join(runsDir, file), 'utf8'),
		);
		for (const hash of hashesFromSummary(summary)) keep.add(hash);
	}
	let kept = 0;
	let removed = 0;
	for (const file of fs.readdirSync(cacheDir)) {
		const hash = hashOfCacheFile(file);
		if (hash !== null && keep.has(hash)) {
			kept++;
		} else {
			fs.rmSync(path.join(cacheDir, file), { force: true, recursive: true });
			removed++;
		}
	}
	fs.rmSync(runsDir, { force: true, recursive: true });
	return { kept, removed };
}

if (import.meta.url === `file://${process.argv[1]}`) {
	const turboDir = process.argv[2] ?? '.turbo';
	const { kept, removed } = pruneTurboCache(turboDir);
	console.log(`turbo cache: kept ${kept} files, removed ${removed}`);
}

// The full lane builds and tests only the packages a change can affect: the
// packages whose files or resolved dependencies changed since a base commit,
// and everything that depends on them. Turbo works that out from git and the
// lockfile, so a dependency bump marks only the packages that resolve it.
import { execFileSync } from 'node:child_process';
import type { ShardPackage, Task } from './package-shards.ts';
import { assignShards, shardPackages } from './package-shards.ts';

// A cold shard of 200 packages takes about 15 minutes (build or test,
// 2026-12). More shards run in parallel; past the cap they just get bigger.
export const PACKAGES_PER_SHARD = 200;
export const MAX_SHARDS = 16;

export type ShardMatrixEntry = { shard: string; filters: string };

/**
 * Changes that must run against every package regardless of what turbo says:
 * CI itself, the scripts that decide what CI runs, and .npmrc, which every
 * install reads. Turbo sees these as root files outside any package, which
 * would select nothing.
 */
export function needsEveryPackage(changedFiles: string[]): boolean {
	return changedFiles.some(
		(file) =>
			file.startsWith('.github/') ||
			file === 'turbo.json' ||
			file === '.npmrc' ||
			file.startsWith('scripts/pr-review/'),
	);
}

/** Workspace package names turbo selects for `...[base]`. Throws if turbo fails. */
export function affectedPackageNames(
	base: string,
	turboBin: string,
	cwd = process.cwd(),
): Set<string> {
	// The scope job has a GitHub token in its environment; turbo needs none.
	const { GH_TOKEN, GITHUB_TOKEN, ...env } = process.env;
	const out = execFileSync(
		turboBin,
		['ls', `--filter=...[${base}]`, '--output=json'],
		{ cwd, env, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 },
	);
	return parseTurboLs(out);
}

export function parseTurboLs(output: string): Set<string> {
	// turbo prints its version banner before the JSON.
	const start = output.indexOf('{');
	if (start === -1) throw new Error('turbo ls printed no JSON');
	// `turbo ls --output=json` has no published types and its shape could
	// change between turbo versions, so the parsed value stays unknown and is
	// narrowed field by field below instead of asserted to a guessed type.
	const parsed: unknown = JSON.parse(output.slice(start));
	if (
		typeof parsed !== 'object' ||
		parsed === null ||
		!('packages' in parsed) ||
		typeof parsed.packages !== 'object' ||
		parsed.packages === null ||
		!('items' in parsed.packages) ||
		!Array.isArray(parsed.packages.items)
	) {
		throw new Error('turbo ls JSON has no packages.items');
	}
	// Array.isArray narrows to any[]; unknown[] makes each item be checked
	// before its name is read.
	const items: unknown[] = parsed.packages.items;
	const names = new Set<string>();
	for (const item of items) {
		if (
			typeof item === 'object' &&
			item !== null &&
			'name' in item &&
			typeof item.name === 'string'
		) {
			names.add(item.name);
		}
	}
	return names;
}

export function shardCount(packageCount: number): number {
	if (packageCount === 0) return 0;
	return Math.min(MAX_SHARDS, Math.ceil(packageCount / PACKAGES_PER_SHARD));
}

/**
 * One matrix entry per shard, each with its turbo `--filter` flags. `only`
 * limits the split to those package names; null means every package.
 */
export function shardMatrix(
	packages: ShardPackage[],
	only: Set<string> | null,
): ShardMatrixEntry[] {
	const selected = only
		? packages.filter((pkg) => only.has(pkg.name))
		: packages;
	const total = shardCount(selected.length);
	if (total === 0) return [];
	return assignShards(selected, total)
		.filter((names) => names.length > 0)
		.map((names, index) => ({
			shard: String(index + 1),
			filters: names.map((name) => `--filter=${name}`).join(' '),
		}));
}

export function fullLaneMatrix(
	task: Task,
	only: Set<string> | null,
	rootDir = process.cwd(),
): ShardMatrixEntry[] {
	return shardMatrix(shardPackages(rootDir, task), only);
}

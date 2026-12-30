import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { changesConnect } from '../plugin-connect.ts';
import type { ShardMatrixEntry } from './affected.ts';
import {
	affectedPackageNames,
	fullLaneMatrix,
	needsEveryPackage,
} from './affected.ts';
import type { PrScope, PushChangeSet } from './pr-scope.ts';
import {
	changeSetForPush,
	classifyPrScope,
	classifyPushChangeSet,
	filtersForScope,
	pushRangeFromGithubEvent,
} from './pr-scope.ts';

function gh(args: string[]): string {
	return execFileSync('gh', args, {
		encoding: 'utf8',
		maxBuffer: 64 * 1024 * 1024,
	});
}

function githubEvent(): unknown {
	return JSON.parse(
		fs.readFileSync(process.env.GITHUB_EVENT_PATH ?? '', 'utf8'),
	);
}

function pullRequestNumber(event: unknown): string {
	if (
		typeof event !== 'object' ||
		event === null ||
		!('pull_request' in event) ||
		typeof event.pull_request !== 'object' ||
		event.pull_request === null ||
		!('number' in event.pull_request) ||
		typeof event.pull_request.number !== 'number'
	) {
		throw new Error('Pull request event has no PR number');
	}
	return String(event.pull_request.number);
}

// A rename counts as both paths, so moving a file out of a package into a
// docs-only folder still classifies by where it came from.
function changedFilesForPullRequest(repo: string, pr: string): string[] {
	return gh([
		'api',
		`repos/${repo}/pulls/${pr}/files`,
		'--paginate',
		'--jq',
		// One JSON string per line, so a path keeps its exact bytes: no trim,
		// and a newline inside a filename cannot split it.
		'.[] | .filename, (.previous_filename // empty) | @json',
	])
		.split('\n')
		.filter(Boolean)
		.map((line) => JSON.parse(line) as string);
}

function gitDiffNameOnly(before: string, after: string): string[] {
	// -z: NUL-separated and unquoted, so a path with non-ASCII characters
	// comes back as itself instead of a quoted, octal-escaped string.
	const diff = (): string[] =>
		execFileSync(
			'git',
			['diff', '--name-only', '--no-renames', '-z', before, after],
			{
				encoding: 'utf8',
				maxBuffer: 64 * 1024 * 1024,
			},
		)
			.split('\0')
			.filter(Boolean);
	try {
		return diff();
	} catch {
		execFileSync('git', ['fetch', '--depth=1', 'origin', before], {
			encoding: 'utf8',
			maxBuffer: 64 * 1024 * 1024,
		});
		return diff();
	}
}

function writeOutput(name: string, value: string): void {
	const output = process.env.GITHUB_OUTPUT;
	if (!output) throw new Error('GITHUB_OUTPUT is not set');
	fs.appendFileSync(output, `${name}=${value}\n`);
}

function unknownPush(reason: string): PushChangeSet {
	console.warn(`CI lane fallback: full with www (${reason})`);
	return { kind: 'unknown', reason };
}

type EventScope = {
	scope: PrScope;
	/** Files the change touches; null when they couldn't be listed. */
	changedFiles: string[] | null;
	/** Commit to diff against for the affected packages; null means all. */
	base: string | null;
};

function git(args: string[]): string {
	return execFileSync('git', args, {
		encoding: 'utf8',
		maxBuffer: 64 * 1024 * 1024,
	}).trim();
}

// Turbo needs the base commit's objects but none of the history between it
// and HEAD, so a depth-1 fetch is enough.
function ensureCommit(sha: string): boolean {
	try {
		git(['cat-file', '-e', `${sha}^{commit}`]);
		return true;
	} catch {
		try {
			git(['fetch', '--depth=1', 'origin', sha]);
			return true;
		} catch {
			return false;
		}
	}
}

// actions/checkout checks a PR out as GitHub's merge commit, whose first
// parent is the base branch it merges into.
function pullRequestBase(): string | null {
	try {
		git(['rev-parse', '--verify', 'HEAD^2']);
		return git(['rev-parse', '--verify', 'HEAD^1']);
	} catch {
		console.warn('HEAD is not a merge commit; building every package');
		return null;
	}
}

function connectChanged(changedFiles: string[], base: string | null): boolean {
	const manifests = changedFiles.filter((file) =>
		/^packages\/[^/]+\/plugin-docs\.yaml$/.test(file),
	);
	if (base === null) return manifests.length > 0;
	const at = (commit: string, file: string): string => {
		try {
			return git(['show', `${commit}:${file}`]);
		} catch {
			return '';
		}
	};
	return manifests.some((file) =>
		changesConnect(at(base, file), at('HEAD', file)),
	);
}

function scopeForCurrentEvent(): EventScope {
	const eventName = process.env.GITHUB_EVENT_NAME;
	const event = githubEvent();
	if (eventName === 'pull_request') {
		const repo = process.env.GITHUB_REPOSITORY;
		if (!repo) throw new Error('GITHUB_REPOSITORY is not set');
		const changedFiles = changedFilesForPullRequest(
			repo,
			pullRequestNumber(event),
		);
		const base = pullRequestBase();
		return {
			scope: classifyPrScope(changedFiles, {
				connectChanged: connectChanged(changedFiles, base),
			}),
			changedFiles,
			base,
		};
	}
	if (eventName === 'push') {
		const range = pushRangeFromGithubEvent(event);
		if (range === null) {
			return {
				scope: classifyPushChangeSet(
					unknownPush('push event has no before/after'),
				),
				changedFiles: null,
				base: null,
			};
		}
		try {
			const changeSet = changeSetForPush({
				before: range.before,
				after: range.after,
				diff: gitDiffNameOnly,
			});
			if (changeSet.kind === 'unknown') {
				console.warn(`CI lane fallback: full with www (${changeSet.reason})`);
				return {
					scope: classifyPushChangeSet(changeSet),
					changedFiles: null,
					base: null,
				};
			}
			const base = ensureCommit(range.before) ? range.before : null;
			return {
				scope: classifyPushChangeSet(changeSet, {
					connectChanged: connectChanged(changeSet.files, base),
				}),
				changedFiles: changeSet.files,
				base,
			};
		} catch {
			return {
				scope: classifyPushChangeSet(
					unknownPush(`git diff failed for ${range.before}..${range.after}`),
				),
				changedFiles: null,
				base: null,
			};
		}
	}
	return {
		scope: classifyPushChangeSet(
			unknownPush(`unsupported event ${eventName ?? ''}`),
		),
		changedFiles: null,
		base: null,
	};
}

/**
 * The full lane's affected packages, or null for every package: no base to
 * diff against, a change to CI itself, or turbo failing.
 */
function affectedPackages(event: EventScope): Set<string> | null {
	if (event.base === null || event.changedFiles === null) return null;
	if (needsEveryPackage(event.changedFiles)) {
		console.log('CI or its scripts changed: every package');
		return null;
	}
	const turboBin = process.env.TURBO_BIN;
	if (!turboBin) throw new Error('TURBO_BIN is not set');
	try {
		return affectedPackageNames(event.base, turboBin);
	} catch (error) {
		console.warn(
			`turbo could not list affected packages since ${event.base}; every package`,
			error,
		);
		return null;
	}
}

function matricesFor(
	event: EventScope,
	turboFilter: string,
): { build: ShardMatrixEntry[]; test: ShardMatrixEntry[] } {
	switch (event.scope.lane) {
		case 'skip-heavy':
			return { build: [], test: [] };
		case 'plugin':
		case 'www': {
			const one = [{ shard: '1', filters: `--filter=${turboFilter}` }];
			return { build: one, test: one };
		}
		case 'full': {
			const only = affectedPackages(event);
			console.log(
				only === null
					? 'Affected: every package'
					: `Affected since ${event.base}: ${only.size} workspace packages`,
			);
			const build = fullLaneMatrix('build', only);
			let test = fullLaneMatrix('test', only);
			// www's tests run in test shard 1 (pr-checks.yml), so keep one
			// shard, with no package filters, when nothing else needs testing.
			if (test.length === 0 && event.scope.includeWww) {
				test = [{ shard: '1', filters: '' }];
			}
			return { build, test };
		}
		default: {
			const _exhaustive: never = event.scope;
			return _exhaustive;
		}
	}
}

const event = scopeForCurrentEvent();
const scope = event.scope;
const filters = filtersForScope(scope);
const matrices = matricesFor(event, filters.turboFilter);
writeOutput('lane', filters.lane);
writeOutput('turbo_filter', filters.turboFilter);
writeOutput('adapters_filter', filters.adaptersFilter);
writeOutput('skip_heavy', String(filters.skipHeavy));
writeOutput('include_www', String(filters.includeWww));
writeOutput('www_install_filter', filters.wwwInstallFilter);
writeOutput('www_test_filter', filters.wwwTestFilter);
// The plugin's folder under packages/, for steps that take a path.
writeOutput('plugin', scope.lane === 'plugin' ? scope.plugin : '');
// One entry per shard: { shard, filters }. [] skips the job.
writeOutput('build_matrix', JSON.stringify(matrices.build));
writeOutput('test_matrix', JSON.stringify(matrices.test));
console.log(
	scope.lane === 'plugin'
		? `CI lane: plugin (${scope.plugin}, filter ${filters.turboFilter})`
		: scope.lane === 'full'
			? `CI lane: full (www=${scope.includeWww})`
			: `CI lane: ${scope.lane}`,
);
console.log(
	`Build shards: ${matrices.build.length}, test shards: ${matrices.test.length}`,
);

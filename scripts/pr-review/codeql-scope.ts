import { execFileSync } from 'node:child_process';
import { appendFileSync } from 'node:fs';
import { pluginOf } from './gate.ts';
import { classifyPrScope } from './pr-scope.ts';

const REGISTRY = 'packages/corsair/core/constants.ts';

// The plugin gate permits this entire file. Narrow the security scan only
// for literal additions to the provider list, display names and type union.
function onlyRegisters(plugin: string, before: string, after: string): boolean {
	const original = before.split('\n');
	let next = 0;
	for (const line of after.split('\n')) {
		if (line === original[next]) {
			next++;
			continue;
		}
		const entry = line.trim();
		if (entry === `'${plugin}',` || entry === `| '${plugin}'`) continue;
		const display = entry.match(/^('?)([a-z0-9_-]+)\1: '[^'\\]+',$/);
		if (display?.[2] !== plugin) return false;
	}
	return next === original.length && before !== after;
}

export function codeqlExclusions(
	files: string[],
	manifests: string[],
	readPackage: (plugin: string) => string,
	registry?: { before: string; after: string },
): string[] {
	const scope = classifyPrScope(files);
	if (scope.lane !== 'plugin') return [];
	const { plugin } = scope;
	if (!/^[a-z0-9][a-z0-9_-]*$/.test(plugin)) return [];
	if (!manifests.includes(`packages/${plugin}/plugin-docs.yaml`)) return [];
	if (
		files.includes(REGISTRY) &&
		(!registry || !onlyRegisters(plugin, registry.before, registry.after))
	) {
		return [];
	}

	// Plugins currently depend on the shared SDK. If one starts consuming
	// another workspace package, keep the whole dependency graph in scope.
	const pkg = JSON.parse(readPackage(plugin));
	if (pkg.name !== `@corsair-dev/${plugin}`) return [];
	for (const field of [
		'dependencies',
		'devDependencies',
		'peerDependencies',
		'optionalDependencies',
	]) {
		for (const [name, version] of Object.entries(pkg[field] ?? {})) {
			if (
				name.startsWith('@corsair-dev/') ||
				typeof version !== 'string' ||
				/^(file:|link:|npm:@corsair-dev\/)/.test(version) ||
				(version.startsWith('workspace:') &&
					!(name === 'corsair' && version === 'workspace:*'))
			) {
				return [];
			}
		}
	}

	// Ignore only known sibling plugins. Shared code and any new directories
	// stay in scope. Never turn a filename containing glob syntax into a filter.
	const ignored: string[] = [];
	for (const file of manifests) {
		const name = pluginOf(file);
		if (
			name &&
			name !== plugin &&
			/^packages\/[a-z0-9_-]+\/plugin-docs\.yaml$/.test(file)
		) {
			ignored.push(`packages/${name}`);
		}
	}
	return ignored;
}

function git(...args: string[]): string {
	return execFileSync('git', args, {
		encoding: 'utf8',
		maxBuffer: 64 * 1024 * 1024,
	});
}

if (import.meta.main) {
	const { BASE_SHA, GITHUB_OUTPUT } = process.env;
	if (!BASE_SHA || !GITHUB_OUTPUT) {
		throw new Error('Missing PR base or output file');
	}
	// Compare the checked-out merge tree to its base. Include both sides of
	// renames and keep filenames intact even if they contain newlines.
	const files = git(
		'diff',
		'--name-only',
		'--no-renames',
		'-z',
		BASE_SHA,
		'HEAD',
		'--',
	)
		.split('\0')
		.filter(Boolean);
	const manifests = git(
		'ls-files',
		'-z',
		'--',
		'packages/*/plugin-docs.yaml',
	).split('\0');
	const registry = files.includes(REGISTRY)
		? {
				before: git('show', `${BASE_SHA}:${REGISTRY}`),
				after: git('show', `HEAD:${REGISTRY}`),
			}
		: undefined;
	const ignored = codeqlExclusions(
		files,
		manifests,
		(plugin) => git('show', `HEAD:packages/${plugin}/package.json`),
		registry,
	);
	if (ignored.length) {
		console.log(
			`CodeQL: excluding ${ignored.length} unchanged plugin directories`,
		);
		appendFileSync(
			GITHUB_OUTPUT,
			`config=${JSON.stringify({ 'paths-ignore': ignored })}\n`,
		);
	} else {
		console.log('CodeQL: scanning the entire repository');
	}
}

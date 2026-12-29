// Marks plugin packages deprecated on npm when their plugin-docs.yaml says
// `deprecated: true`. The deploy job runs it after each publish. A package is
// left alone when every published version already carries the same message,
// so reruns cost one registry read per deprecated plugin.
//
// Usage: node scripts/deprecate-packages.mjs [--dry-run]
// Auth: NODE_AUTH_TOKEN (the job's .npmrc from setup-node reads it).
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parse as parseYaml } from 'yaml';
import { readShutDownOn } from './shut-down-date.mjs';

const PACKAGE_NAME_RE = /^@corsair-dev\/[a-z0-9][a-z0-9._-]*$/;

/**
 * What npm should say for one plugin package, or null when it isn't
 * deprecated. `replacementPackage` is the npm name of `replacedBy`, if any.
 * `shutDownOn` (YYYY-MM-DD) means the vendor's service is gone, so the message
 * can't say connections keep working. Throws when that date isn't valid.
 */
export function deprecationMessage(docs, replacementPackage) {
	const shutDownOn = readShutDownOn(docs);
	if (docs?.deprecated !== true) return null;
	const instead = replacementPackage
		? `Deprecated: use ${replacementPackage} instead.`
		: 'Deprecated.';
	if (shutDownOn) {
		return `${instead} The service behind this package shut down on ${shutDownOn}, so its calls fail.`;
	}
	return `${instead} This package stays published so existing connections keep working.`;
}

/**
 * The packages with a published version whose npm deprecation message is
 * missing or different. `versionMessages(name)` gives one message (or null)
 * per published version; a package with no published versions is skipped,
 * since npm can't deprecate it.
 */
export function pendingDeprecations(packages, versionMessages) {
	return packages.filter((p) => {
		const messages = versionMessages(p.name);
		return messages.length > 0 && messages.some((m) => m !== p.message);
	});
}

function readPackages(root) {
	const packagesDir = join(root, 'packages');
	const byId = new Map();
	for (const d of readdirSync(packagesDir, { withFileTypes: true })) {
		if (!d.isDirectory()) continue;
		const pkgPath = join(packagesDir, d.name, 'package.json');
		if (!existsSync(pkgPath)) continue;
		const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
		if (pkg.private || !PACKAGE_NAME_RE.test(pkg.name ?? '')) continue;
		const docsPath = join(packagesDir, d.name, 'plugin-docs.yaml');
		let docs = null;
		if (existsSync(docsPath)) {
			try {
				docs = parseYaml(readFileSync(docsPath, 'utf8'));
			} catch {
				docs = null;
			}
		}
		byId.set(d.name, { name: pkg.name, docs });
	}
	const packages = [];
	const problems = [];
	for (const { name, docs } of byId.values()) {
		// Trimmed the way scripts/build-explorer-catalog.ts reads it.
		const replacement =
			typeof docs?.replacedBy === 'string'
				? byId.get(docs.replacedBy.trim())?.name
				: undefined;
		try {
			const message = deprecationMessage(docs, replacement);
			if (message) packages.push({ name, message });
		} catch (err) {
			problems.push(`${name}: ${err.message}`);
		}
	}
	return { packages, problems };
}

// Every published version's deprecation message, read from the registry's
// package document (`npm view` only reads `latest`, and its output changes
// shape with the number of versions). A package npm doesn't have (404) has no
// versions; any other failure throws, so the run reports it instead of
// passing as if every version were already marked.
async function registryMessages(name) {
	const res = await fetch(
		`https://registry.npmjs.org/${encodeURIComponent(name)}`,
		{ headers: { accept: 'application/json' } },
	);
	if (res.status === 404) return [];
	if (!res.ok) throw new Error(`registry answered ${res.status}`);
	const doc = await res.json();
	return Object.values(doc.versions ?? {}).map((v) => v.deprecated ?? null);
}

async function main() {
	const dryRun = process.argv.includes('--dry-run');
	const { packages, problems } = readPackages(process.cwd());
	const messages = new Map();
	// A bad entry fails the run, but the other packages still get their notice.
	let failed = problems.length;
	for (const problem of problems) {
		console.error(`FAILED to read plugin-docs.yaml of ${problem}`);
	}
	for (const { name } of packages) {
		try {
			messages.set(name, await registryMessages(name));
		} catch (err) {
			console.error(`FAILED to read ${name} from npm: ${err.message}`);
			failed++;
		}
	}
	const pending = pendingDeprecations(
		packages.filter((p) => messages.has(p.name)),
		(name) => messages.get(name),
	);
	if (pending.length === 0 && failed === 0) {
		console.log(
			`Deprecations: ${packages.length} deprecated package(s), all already marked on npm.`,
		);
		return;
	}
	for (const { name, message } of pending) {
		if (dryRun) {
			console.log(`WOULD deprecate ${name}: ${message}`);
			continue;
		}
		try {
			execFileSync('npm', ['deprecate', name, message], { stdio: 'inherit' });
			console.log(`Deprecated ${name} on npm.`);
		} catch {
			console.error(`FAILED to deprecate ${name}`);
			failed++;
		}
	}
	if (failed > 0) process.exit(1);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
	await main();
}

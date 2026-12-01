// Marks plugin packages deprecated on npm when their plugin-docs.yaml says
// `deprecated: true`. The deploy job runs it after each publish; a package npm
// already shows the same message for is left alone, so reruns cost one
// `npm view` per deprecated plugin.
//
// Usage: node scripts/deprecate-packages.mjs [--dry-run]
// Auth: NODE_AUTH_TOKEN (the job's .npmrc from setup-node reads it).
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parse as parseYaml } from 'yaml';

const PACKAGE_NAME_RE = /^@corsair-dev\/[a-z0-9][a-z0-9._-]*$/;

/**
 * What npm should say for one plugin package, or null when it isn't
 * deprecated. `replacementPackage` is the npm name of `replacedBy`, if any.
 */
export function deprecationMessage(docs, replacementPackage) {
	if (docs?.deprecated !== true) return null;
	const instead = replacementPackage
		? `Deprecated: use ${replacementPackage} instead.`
		: 'Deprecated.';
	return `${instead} This package stays published so existing connections keep working.`;
}

/** The packages whose npm deprecation message is missing or different. */
export function pendingDeprecations(packages, currentMessage) {
	return packages.filter((p) => currentMessage(p.name) !== p.message);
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
	const out = [];
	for (const { name, docs } of byId.values()) {
		const replacement =
			typeof docs?.replacedBy === 'string'
				? byId.get(docs.replacedBy)?.name
				: undefined;
		const message = deprecationMessage(docs, replacement);
		if (message) out.push({ name, message });
	}
	return out;
}

function npmDeprecatedMessage(name) {
	try {
		return (
			execFileSync('npm', ['view', name, 'deprecated'], {
				encoding: 'utf8',
				stdio: ['ignore', 'pipe', 'ignore'],
			}).trim() || null
		);
	} catch {
		return null;
	}
}

function main() {
	const dryRun = process.argv.includes('--dry-run');
	const packages = readPackages(process.cwd());
	const pending = pendingDeprecations(packages, npmDeprecatedMessage);
	if (pending.length === 0) {
		console.log(
			`Deprecations: ${packages.length} deprecated package(s), all already marked on npm.`,
		);
		return;
	}
	let failed = 0;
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

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) main();

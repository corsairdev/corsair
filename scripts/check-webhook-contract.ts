/**
 * Fails a plugin whose webhooks Hub can't check:
 *   - it gets webhooks with this change, or had a `webhookContract`, and exports none;
 *   - the contract accepts a delivery no vendor sent, or throws on one;
 *   - no test of the plugin names the contract, so nothing shows that it accepts a real delivery.
 *
 * No request leaves the process.
 *
 * Usage: tsx --conditions=dev-source scripts/check-webhook-contract.ts [--changed <git ref>] [plugin...]
 * With neither, every plugin that has a contract is checked, and the ones without are counted.
 */
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import type { PluginWebhookContract } from '../packages/corsair/core/index.ts';
import { listPluginDirs } from './plugin-docs-requirements.ts';
import type { Before } from './webhook-contract.ts';
import { contractProblems, owesContract } from './webhook-contract.ts';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PACKAGES = join(ROOT, 'packages');

globalThis.fetch = async () => {
	throw new TypeError('check-webhook-contract: not sent');
};

type Loaded = {
	webhooks?: Record<string, unknown>;
	webhookContract?: PluginWebhookContract;
};

async function load(id: string): Promise<Loaded | null> {
	const module = await import(
		pathToFileURL(join(PACKAGES, id, 'index.ts')).href
	);
	const plain = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, '');
	const make = Object.entries(module).find(
		([name, value]) => typeof value === 'function' && plain(name) === plain(id),
	)?.[1] as ((options: object) => Loaded) | undefined;
	return make ? make({}) : null;
}

function git(args: string[]): string | null {
	try {
		return execFileSync('git', args, {
			cwd: ROOT,
			encoding: 'utf8',
			maxBuffer: 64 * 1024 * 1024,
			stdio: ['ignore', 'pipe', 'ignore'],
		});
	} catch {
		return null;
	}
}

/**
 * The plugin at `ref`. The catalog knows which plugins have webhooks: some keep them outside a webhooks/ folder, and the
 * scaffold leaves a folder with none in it. A plugin the catalog hasn't caught up with yet goes by the folder.
 */
function beforeOf(id: string, ref: string): Before {
	if (git(['cat-file', '-e', `${ref}:packages/${id}/index.ts`]) === null)
		return null;
	const entry = git(['show', `${ref}:explorer/data/plugins/${id}.json`]);
	return {
		hadWebhooks: entry
			? ((JSON.parse(entry) as { webhooks?: unknown[] }).webhooks ?? [])
					.length > 0
			: Boolean(git(['ls-tree', ref, `packages/${id}/webhooks/`])),
		hadContract:
			git([
				'grep',
				'-qF',
				'webhookContract',
				ref,
				'--',
				`packages/${id}/*.ts`,
			]) !== null,
	};
}

function changedFiles(ref: string): string {
	const files = git(['diff', '--name-only', ref, '--', 'packages']);
	if (files === null) throw new Error(`git diff ${ref} failed`);
	return files;
}

/** Every .ts test of the plugin, its own node_modules left out. */
function testsOf(dir: string): string[] {
	return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
		if (entry.name === 'node_modules' || entry.name === 'dist') return [];
		const path = join(dir, entry.name);
		if (entry.isDirectory()) return testsOf(path);
		return entry.name.endsWith('.test.ts') ? [path] : [];
	});
}

async function problemsWith(id: string, ref: string | null) {
	const plugin = await load(id);
	if (!plugin || Object.keys(plugin.webhooks ?? {}).length === 0)
		return { problems: [], lacks: false };
	const { webhookContract } = plugin;
	if (!webhookContract) {
		const owes = ref !== null && owesContract(beforeOf(id, ref));
		return {
			lacks: true,
			problems: owes
				? [
						'has webhooks and no webhookContract, so Hub refuses every one of its deliveries: export verify and eventName (see packages/polar/webhooks/index.ts)',
					]
				: [],
		};
	}
	const problems = await contractProblems(webhookContract);
	// The factory's `webhookContract`, or a contract exported under its own name (polarWebhookContract).
	if (
		!testsOf(join(PACKAGES, id)).some((file) =>
			/webhookContract/i.test(readFileSync(file, 'utf8')),
		)
	)
		problems.push(
			'no test names its webhookContract: add one that signs a delivery the way the vendor does and expects verify to accept it, and to refuse it with the body changed',
		);
	return { problems, lacks: false };
}

/** An imported plugin stays in memory, so a long list is shared out between processes of this many. */
const BATCH = 60;

async function main() {
	const args = process.argv.slice(2);
	const ref = args[0] === '--changed' ? (args[1] ?? 'HEAD^1') : null;
	// Read as "nothing changed" or "a new plugin", a ref that isn't there would pass or fail every plugin.
	if (ref && git(['rev-parse', '--verify', `${ref}^{commit}`]) === null) {
		console.error(`[ERROR] no commit "${ref}" to compare with`);
		process.exit(1);
	}
	const named = ref ? args.slice(2) : args;
	let ids = named;
	if (ids.length === 0) {
		const all = listPluginDirs(PACKAGES).filter((id) =>
			existsSync(join(PACKAGES, id, 'index.ts')),
		);
		const changed = ref
			? new Set(
					changedFiles(ref)
						.split('\n')
						.map((file) => file.split('/')[1]),
				)
			: null;
		ids = changed ? all.filter((id) => changed.has(id)) : all;
	}
	if (ids.length > BATCH) {
		let ok = true;
		for (let i = 0; i < ids.length; i += BATCH) {
			const { status } = spawnSync(
				process.execPath,
				[
					...process.execArgv,
					fileURLToPath(import.meta.url),
					...(ref ? ['--changed', ref] : []),
					...ids.slice(i, i + BATCH),
				],
				{ stdio: 'inherit' },
			);
			ok = status === 0 && ok;
		}
		process.exit(ok ? 0 : 1);
	}

	const { log, error } = console;
	console.log = console.warn = console.error = () => {};
	let failed = 0;
	let without = 0;
	for (const id of ids) {
		let found: { problems: string[]; lacks: boolean };
		try {
			found = await problemsWith(id, ref);
		} catch (err) {
			found = {
				lacks: false,
				problems: [
					`couldn't be checked: ${err instanceof Error ? err.message : err}`,
				],
			};
		}
		for (const problem of found.problems) error(`[ERROR] [${id}] ${problem}`);
		if (found.problems.length > 0) failed++;
		if (found.lacks) without++;
	}
	log(
		`webhook contracts: ${ids.length} plugin(s) checked, ${failed} with problems, ${without} with webhooks and no contract.`,
	);
	process.exit(failed > 0 ? 1 : 0);
}

await main();

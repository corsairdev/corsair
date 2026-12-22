/**
 * Fails a plugin whose webhooks Hub can't check:
 *   - it gets webhooks with this change, or had a `webhookContract`, and exports none;
 *   - the contract accepts a delivery no vendor sent, or throws on one;
 *   - no test of the plugin expects the contract's verify to accept a delivery: one that refuses them all looks safe here;
 *   - no test expects its eventName to name an event: Hub drops a delivery without a name.
 *
 * Nothing here needs the network, so fetch and sockets are off while the plugins load.
 *
 * Usage: tsx --conditions=dev-source scripts/check-webhook-contract.ts [--changed <git ref>] [plugin...]
 * With neither, every plugin that has a contract is checked, and the ones without are counted.
 */
import { execFileSync, spawnSync } from 'node:child_process';
import {
	existsSync,
	mkdtempSync,
	readdirSync,
	readFileSync,
	rmSync,
} from 'node:fs';
import net from 'node:net';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import type { PluginWebhookContract } from '../packages/corsair/core/index.ts';
import { listPluginDirs } from './plugin-docs-requirements.ts';
import type { Before } from './webhook-contract.ts';
import {
	contractProblems,
	expectsAcceptance,
	expectsEventName,
	owesContract,
} from './webhook-contract.ts';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PACKAGES = join(ROOT, 'packages');

const offline = () => new TypeError('check-webhook-contract: not sent');
globalThis.fetch = async () => {
	throw offline();
};
net.Socket.prototype.connect = function connect(this: net.Socket) {
	process.nextTick(() => this.destroy(offline()));
	return this;
};

type Loaded = {
	webhooks?: Record<string, unknown>;
	webhookContract?: PluginWebhookContract;
};

async function load(
	id: string,
	dir = join(PACKAGES, id),
): Promise<Loaded | null> {
	const module = await import(pathToFileURL(join(dir, 'index.ts')).href);
	const plain = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, '');
	const make = Object.entries(module).find(
		([name, value]) => typeof value === 'function' && plain(name) === plain(id),
	)?.[1] as ((options: object) => Loaded) | undefined;
	return make ? make({}) : null;
}

const hasWebhooks = (plugin: Loaded) =>
	Object.keys(plugin.webhooks ?? {}).length > 0;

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
 * The plugin at `ref`, from running it. Its files alone don't say: the scaffold leaves a webhooks/ folder with no event
 * in it, some plugins keep their events elsewhere, and the catalog lags and misses a few (Workday).
 */
async function beforeOf(id: string, ref: string): Promise<Before> {
	if (git(['cat-file', '-e', `${ref}:packages/${id}/index.ts`]) === null)
		return null;
	// Inside the plugin's node_modules: its imports resolve from there, and git ignores it.
	const dir = mkdtempSync(join(PACKAGES, id, 'node_modules', '.before-'));
	try {
		const files = execFileSync('git', ['archive', ref, `packages/${id}`], {
			cwd: ROOT,
			maxBuffer: 256 * 1024 * 1024,
		});
		execFileSync('tar', ['x', '-C', dir, '--strip-components=2'], {
			input: files,
		});
		const plugin = await load(id, dir);
		if (plugin)
			return {
				hadWebhooks: hasWebhooks(plugin),
				hadContract: plugin.webhookContract !== undefined,
			};
	} catch {
		// It no longer runs with what is installed now, so its source has to say, below.
	} finally {
		rmSync(dir, { recursive: true, force: true });
	}
	// A contract it names is one to keep. Its webhooks stay a guess, and an old plugin isn't held to a rule on one.
	const named = ['grep', '-qF', 'webhookContract', ref, '--'];
	return {
		hadWebhooks: true,
		hadContract: git([...named, `packages/${id}/*.ts`]) !== null,
	};
}

/** Both ends of a move: the plugin a test left may have lost its only one. */
function changedFiles(ref: string): string {
	const files = git([
		'diff',
		'--name-only',
		'--no-renames',
		ref,
		'--',
		'packages',
	]);
	if (files === null) throw new Error(`git diff ${ref} failed`);
	return files;
}

/** The tests that need a vendor's account: pr-checks.yml leaves them out, so nothing shows that they pass. */
const NOT_RUN_IN_CI = /api\.test\.ts$|^integration\.test\.ts$/;

/** Every .ts test of the plugin that CI runs, its own node_modules left out. */
function testsOf(dir: string): string[] {
	return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
		if (entry.name === 'node_modules' || entry.name === 'dist') return [];
		const path = join(dir, entry.name);
		if (entry.isDirectory()) return testsOf(path);
		return entry.name.endsWith('.test.ts') && !NOT_RUN_IN_CI.test(entry.name)
			? [path]
			: [];
	});
}

async function problemsWith(id: string, ref: string | null) {
	const plugin = await load(id);
	if (!plugin || !hasWebhooks(plugin)) return { problems: [], lacks: false };
	const { webhookContract } = plugin;
	if (!webhookContract) {
		const owes = ref !== null && owesContract(await beforeOf(id, ref));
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
	const tests = testsOf(join(PACKAGES, id)).map((file) =>
		readFileSync(file, 'utf8'),
	);
	if (!tests.some(expectsEventName))
		problems.push(
			"no test expects webhookContract.eventName to name an event: add one that expects the event's path in the plugin's webhooks, as Hub drops a delivery without a name",
		);
	if (!tests.some(expectsAcceptance))
		problems.push(
			'no test expects webhookContract.verify to accept a delivery: add one that signs it the way the vendor does, and that expects a refusal with the body changed',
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

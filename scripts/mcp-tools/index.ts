/**
 * Keeps a plugin's MCP tools in step with the vendor's server.
 *
 *   pnpm mcp-tools fetch <plugin> --url <mcp url> [--name <App name>] [--out <file>]
 *       Reads tools/list with the token in MCP_TOKEN and saves packages/<plugin>/mcp/tools.json.
 *       The token goes to the --url you type, never to an address read from a file.
 *   pnpm mcp-tools generate <plugin>
 *       Writes mcp/tools.ts from tools.json and decisions.json. Stops, and lists
 *       what is open, until a person has settled every doubtful tool.
 *   pnpm mcp-tools check <plugin> --url <mcp url> | --fresh <file>
 *       Compares tools.json with a fresh list (read with MCP_TOKEN, or a saved
 *       file). Exits 1 when a call that works today may stop working, or when a
 *       tool's risk has to be settled again.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { compareTools } from './compare.ts';
import { emitTools } from './emit.ts';
import { fetchTools } from './fetch.ts';
import type { Decisions, SavedList } from './plan.ts';
import { planTools } from './plan.ts';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const [command, plugin, ...rest] = process.argv.slice(2);
const option = (name: string): string | undefined => {
	const at = rest.indexOf(`--${name}`);
	return at < 0 ? undefined : rest[at + 1];
};
const fail = (message: string): never => {
	console.error(message);
	process.exit(1);
};
if (!command || !plugin || !/^[a-z0-9]+$/.test(plugin)) {
	fail('Usage: pnpm mcp-tools <fetch|generate|check> <plugin>');
}
const dir = join(root, 'packages', plugin!, 'mcp');
const listFile = join(dir, 'tools.json');
const decisionsFile = join(dir, 'decisions.json');
const read = <T>(file: string): T =>
	JSON.parse(readFileSync(file, 'utf8')) as T;
const format = (file: string) =>
	spawnSync(
		join(root, 'node_modules/.bin/biome'),
		['format', '--write', file],
		{
			cwd: root,
			stdio: ['ignore', 'ignore', 'inherit'],
		},
	);

const freshList = async (saved?: SavedList): Promise<SavedList> => {
	const url = option('url');
	const appName = option('name') ?? saved?.appName;
	const token = process.env.MCP_TOKEN;
	if (!url || !appName) {
		return fail(
			saved
				? `Name the server with --url. The saved list came from ${saved.url}: check that it is the vendor's before a token goes there.`
				: 'Name the server: --url and --name',
		);
	}
	if (!token) return fail('Set MCP_TOKEN to a key or token the server takes');
	return {
		plugin: plugin!,
		appName,
		url,
		fetched: new Date().toISOString().slice(0, 10),
		tools: await fetchTools(url, token),
	};
};

if (command === 'fetch') {
	const saved = existsSync(listFile) ? read<SavedList>(listFile) : undefined;
	const list = await freshList(saved);
	const file = option('out') ?? listFile;
	mkdirSync(dirname(resolve(file)), { recursive: true });
	writeFileSync(file, `${JSON.stringify(list, null, '\t')}\n`);
	console.log(`${list.tools.length} tools saved to ${file}`);
} else if (command === 'generate') {
	const list = read<SavedList>(listFile);
	const decisions = existsSync(decisionsFile)
		? read<Decisions>(decisionsFile)
		: {};
	const plan = planTools(list, decisions);
	for (const { tool, why } of plan.leftOut)
		console.log(`left out  ${tool}: ${why}`);
	if (plan.open.length || plan.stale.length) {
		for (const { tool, why } of plan.open)
			console.error(`OPEN  ${tool}: ${why}`);
		for (const what of plan.stale) console.error(`STALE  ${what}`);
		fail(
			`\nNothing written. Settle these in ${decisionsFile} (leftOut, keep, risk or names), each with a reason.`,
		);
	}
	const { code, notes } = emitTools(list, plan, decisions);
	const file = join(dir, 'tools.ts');
	writeFileSync(file, code);
	format(file);
	for (const note of notes) console.log(`note  ${note}`);
	const count = (level: string) =>
		plan.tools.filter((t) => t.riskLevel === level).length;
	console.log(
		`${plan.tools.length} operations: ${count('read')} read, ${count('write')} write, ${count('destructive')} destructive`,
	);
} else if (command === 'check') {
	const saved = read<SavedList>(listFile);
	const file = option('fresh');
	const fresh = file ? read<SavedList>(file) : await freshList(saved);
	if (!fresh.tools.length) fail('The fresh list has no tools');
	const found = compareTools(saved, fresh);
	for (const { tool, weight, what } of found)
		console.log(
			`${weight === 'breaking' ? 'BREAKING' : 'minor   '}  ${tool}: ${what}`,
		);
	console.log(
		found.length
			? `${found.length} changes since ${saved.fetched}`
			: `No change since ${saved.fetched} (${saved.tools.length} tools)`,
	);
	if (found.some((d) => d.weight === 'breaking')) process.exit(1);
} else {
	fail(`Unknown command ${command}`);
}

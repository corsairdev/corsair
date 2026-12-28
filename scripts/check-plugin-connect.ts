/**
 * Runs each plugin that takes a key and fails when its `connect:` block (plugin-docs.yaml, see plugin-connect.ts)
 * leaves a person with a connection that can't work:
 *   - the plugin refuses a call with a field empty, and the field isn't `required`;
 *   - the plugin refuses its own address for a field that is the first part of one, and the field has no `host_of`;
 *   - an app's ID and secret sign in with the key left empty, and nothing says whether a person has a key at all;
 *   - nothing says how a pasted key is tried, or why it can't be;
 *   - the check says nothing about the key: it sends no request, or the same one whatever the key is;
 *   - it says it runs with nothing stored (`without_key`), and too few reads do, or `needs_key` isn't exactly the
 *     operations that don't.
 *
 * The plugin runs against an in-memory database with made-up values, and no request leaves: the first one it tries to
 * send ends the call and shows that it got past its own checks.
 *
 * Usage: tsx --conditions=dev-source scripts/check-plugin-connect.ts [--changed <git ref>] [plugin...]
 * With neither, every plugin is run.
 */
import { AsyncLocalStorage } from 'node:async_hooks';
import { execFileSync, spawn } from 'node:child_process';
import { generateKeyPairSync } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import net from 'node:net';
import { availableParallelism } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parse as parseYaml } from 'yaml';
import type { AuthTypes } from '../packages/corsair/core/index.ts';
import {
	BASE_AUTH_FIELDS,
	createCorsair,
} from '../packages/corsair/core/index.ts';
import type { CorsairPlugin } from '../packages/corsair/core/plugins/index.ts';
import {
	createIntegrationAndAccount,
	createTestDatabase,
} from '../packages/corsair/tests/index.ts';
import type { ConnectField, PluginConnect } from './plugin-connect.ts';
import {
	connectProblems,
	needsKey,
	offeredAuthTypes,
	offersSignIn,
	readRecommendedAuth,
} from './plugin-connect.ts';
import { listPluginDirs } from './plugin-docs-requirements.ts';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const KEY_TYPES = ['api_key', 'bot_token'] as const;
const CALL_MS = 15_000;
/** Enough to find a first read that runs; after that, every read gets a say in what is needed. */
const FIRST_OPS = 12;
/** A field that proves who is asking, beside the key itself. */
const SECRET = /secret|token|password|private_key|client_id|key/i;
/** The plugin template declares these, and forms leave them out unless the block names them. */
const LEFTOVERS = ['one', 'tenant_external_id'];
/** Fields only an incoming webhook uses. No call is refused for them. */
const WEBHOOK_FIELD = /webhook|signing/;

// ── Nothing leaves this process ─────────────────────────────────────────────
const SOCKET = 'socket';
/**
 * The first request of one call. Kept per call: a connection an earlier call left behind can still open during the next
 * one, and must not count as its request. `text` is all the request says, to tell whether it changes with the key.
 */
type First = { url: string | null; text: string };
const current = new AsyncLocalStorage<First>();
const stopped = () => new TypeError('check-plugin-connect: not sent');
globalThis.fetch = async (input, init) => {
	const first = current.getStore();
	if (first && first.url === null) {
		const asked = input instanceof Request ? input : new Request(input, init);
		first.url = asked.url;
		first.text = [
			asked.method,
			asked.url,
			...[...asked.headers].map((header) => header.join(': ')),
			await asked.clone().text(),
		].join('\n');
	}
	throw stopped();
};
// A plugin that waits before it retries the request would hold up every read, so a short wait is over at once. A long
// one is a request's own time limit, and stays.
const realTimeout = globalThis.setTimeout;
globalThis.setTimeout = ((run: () => void, ms = 0, ...args: []) =>
	realTimeout(run, ms < 10_000 ? 0 : ms, ...args)) as typeof setTimeout;
net.Socket.prototype.connect = function connect(this: net.Socket) {
	const first = current.getStore();
	if (first) first.url ??= SOCKET;
	process.nextTick(() => this.destroy(stopped()));
	return this;
};

type Docs = {
	domain?: string;
	connect?: PluginConnect;
	apiExamples?: Record<string, { args?: unknown }>;
};
type Runnable = CorsairPlugin & {
	authConfig?: Record<string, { account?: readonly string[] } | undefined>;
	endpointMeta?: Record<string, { riskLevel?: string }>;
	endpointSchemas?: Record<
		string,
		{ input?: { safeParse(value: unknown): { success: boolean } } } | undefined
	>;
};

/**
 * Errors past a plugin's own checks that made-up values can't get around: the test database is SQLite and Tableau takes a
 * Postgres lock to sign in; 1Password's library reads what its token holds.
 */
const OUT_OF_REACH =
	/^unrecognized token|^no such function|^invalid service account token/;

let pem: string | undefined;
function privateKey(): string {
	pem ??= generateKeyPairSync('rsa', { modulusLength: 2048 })
		.privateKey.export({ type: 'pkcs8', format: 'pem' })
		.toString();
	return pem;
}

/** Values worth trying for a field with no `example`, likeliest first. */
function guesses(field: string, domain: string): string[] {
	if (/private_key|^pem$/i.test(field)) return [privateKey(), 'acme'];
	if (/region|zone|center|^dc$|env|pod|tier/i.test(field))
		return ['us', 'eu', 'us1', 'us-east-1', 'production', 'sandbox', 'test'];
	if (/url|origin|endpoint|api_base/i.test(field))
		return [`https://acme.${domain}`, 'https://acme.example.com'];
	if (/host|domain|site|instance/i.test(field))
		return ['acme', `acme.${domain}`, `https://acme.${domain}`, '123456'];
	if (/email|username|^user$/i.test(field)) return ['ada@example.com'];
	return [
		'acme',
		'123456',
		'12345678-1234-4234-8234-123456789012',
		`acme.${domain}`,
	];
}

/** Another key of the same shape: its last letter or digit changed. */
function otherKey(key: string): string {
	return key.replace(/[A-Za-z0-9](?=[^A-Za-z0-9]*$)/, (last) =>
		last === 'x' ? 'y' : 'x',
	);
}

function hostOf(url: string): string | null {
	try {
		return new URL(url).host;
	} catch {
		return null;
	}
}

const within = <T>(work: Promise<T>) =>
	Promise.race([
		work,
		new Promise<never>((_, reject) =>
			realTimeout(() => reject(new Error('took too long')), CALL_MS).unref(),
		),
	]);

async function call(
	make: (options: object) => Runnable,
	id: string,
	authType: string,
	values: Record<string, string>,
	op: string,
	args: unknown,
): Promise<{
	reached: boolean;
	said: string;
	url: string | null;
	request: string;
}> {
	const test = createTestDatabase();
	const first: First = { url: null, text: '' };
	try {
		await createIntegrationAndAccount(test.db, id, 'check');
		const corsair = createCorsair({
			plugins: [make({ authType })],
			database: test.db,
			multiTenancy: true,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		// `any`: the client's shape depends on a plugin only known at run time.
		const app = (corsair.withTenant('check') as any)[id];
		await app.keys.issue_new_dek();
		for (const [field, value] of Object.entries(values))
			await app.keys[`set_${field}`]?.(value);
		const run = op
			.split('.')
			.reduce((node: any, part: string) => node?.[part], app.api);
		await within(current.run(first, async () => run(args ?? {})));
		return { reached: true, said: '', url: first.url, request: first.text };
	} catch (err) {
		const said =
			err instanceof Error ? err.message.split('\n')[0]! : String(err);
		if (first.url === null && OUT_OF_REACH.test(said)) first.url = SOCKET;
		return {
			reached: first.url !== null,
			url: first.url,
			request: first.text,
			said,
		};
	} finally {
		test.cleanup();
	}
}

export type Run = {
	authType: string;
	connect: PluginConnect | undefined;
	/** The key form's fields, the key itself and webhook-only ones left out. */
	fields: string[];
	/** Reads that got as far as sending a request with every field filled in. */
	reached: string[];
	/** Fields no read gets past an empty value of, with what the plugin said. */
	needed: Record<string, string>;
	/** Fields that sign in by themselves, with the key left empty. */
	insteadOfKey: string[];
	/** The plugin's own words when no read got that far. */
	said: string;
	/** Fields whose value starts the host, where the whole address isn't taken: the host it was tried with. */
	refusesAddress: Record<string, string>;
	/** Fields whose `host_of` doesn't list the host the plugin sends to: the value tried, and that host. */
	wrongHost: Record<string, { value: string; host: string }>;
	/** What the block itself gets wrong (connectProblems). */
	blockProblems: string[];
	/** Why the declared check can't run, if it can't. */
	checkProblem?: string;
	/**
	 * With nothing stored: the operations that sent a request, what the plugin said for those that didn't, those with no
	 * example to try them with, and which are reads. A request sent is as far as this goes: whether the app answers it
	 * without a key is for whoever writes `needs_key` to try.
	 */
	bare?: {
		runs: string[];
		refused: Record<string, string>;
		untried: string[];
		reads: string[];
	};
};

/** What a plugin that takes a key can't run without, or null when it takes none. */
export async function runPlugin(id: string): Promise<Run | null> {
	const dir = join(ROOT, 'packages', id);
	const docs = (parseYaml(
		readFileSync(join(dir, 'plugin-docs.yaml'), 'utf8'),
	) ?? {}) as Docs;
	const connect = docs.connect;
	const module = await import(pathToFileURL(join(dir, 'index.ts')).href);
	const plain = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, '');
	const make = Object.entries(module).find(
		([name, value]) => typeof value === 'function' && plain(name) === plain(id),
	)?.[1] as ((options: object) => Runnable) | undefined;
	if (!make) return null;
	const plugin = make({});
	const offered = offeredAuthTypes(readFileSync(join(dir, 'index.ts'), 'utf8'));
	const authType =
		KEY_TYPES.find((type) => plugin.authConfig?.[type]) ??
		KEY_TYPES.find((type) => type === plugin.options?.authType) ??
		// Spotify offers a key beside its sign-in, and stores nothing more with it.
		KEY_TYPES.find((type) => offered.flat().includes(type));
	if (!authType) return null;
	// Box's code can hold a key, and its options never offer one: the catalog lists what `PickAuth` names.
	if (offered.length > 0 && !offered.some((types) => types.includes(authType)))
		return null;

	const declared: Record<string, ConnectField> = connect?.fields ?? {};
	const fields = [...(plugin.authConfig?.[authType]?.account ?? [])].filter(
		(field) => field !== authType && !WEBHOOK_FIELD.test(field),
	);
	const run: Run = {
		authType,
		connect,
		fields,
		reached: [],
		needed: {},
		insteadOfKey: [],
		said: '',
		refusesAddress: {},
		wrongHost: {},
		blockProblems: [],
	};
	run.blockProblems = connectProblems(connect, {
		auth: [...new Set([...offered.flat(), authType])].map((type) => ({
			authType: type,
			// As the catalog lists them: what every account of the type stores, then the plugin's own.
			accountFields: [
				...(BASE_AUTH_FIELDS[type as AuthTypes]?.account ?? [type]),
				...(plugin.authConfig?.[type]?.account ?? []),
			],
		})),
		api: Object.entries(plugin.endpointMeta ?? {}).map(([op, meta]) => ({
			shortPath: op,
			riskLevel: meta.riskLevel,
		})),
		signIn: offersSignIn(readFileSync(join(dir, 'index.ts'), 'utf8'), [
			authType,
		]),
	});
	const named = connect?.check && 'op' in connect.check ? connect.check : null;
	// Never run one connectProblems refuses: it may write, and it can't be the check anyway.
	const check =
		named && plugin.endpointMeta?.[named.op]?.riskLevel === 'read'
			? named
			: null;
	if (check) {
		const meta = plugin.endpointMeta?.[check.op];
		const input = plugin.endpointSchemas?.[check.op]?.input;
		if (meta && input && !input.safeParse(check.args ?? {}).success)
			run.checkProblem = `${check.op} needs input that connect.check.args doesn't give`;
	}

	const examples = docs.apiExamples ?? {};
	const argsOf = (op: string) =>
		op === check?.op ? check.args : examples[op]?.args;
	const reads = Object.entries(plugin.endpointMeta ?? {})
		.filter(([, meta]) => meta.riskLevel === 'read')
		.map(([op]) => op)
		.filter(
			(op) =>
				op !== check?.op &&
				(examples[op] ||
					(plugin.endpointSchemas?.[op]?.input?.safeParse({}).success ?? true)),
		);
	// Spread over the whole API: neighbours often share one group's special needs.
	const step = Math.max(1, Math.floor(reads.length / FIRST_OPS));
	const ops = [
		...(check ? [check.op] : []),
		...reads.filter((_, i) => i % step === 0),
		...reads.filter((_, i) => i % step !== 0),
	];

	const options = fields.map((field) => {
		const example = declared[field]?.example;
		return example ? [example] : guesses(field, docs.domain ?? `${id}.com`);
	});
	const key = declared[authType]?.example ?? 'corsair-check-abcdefghijklmnop';
	const rounds = Math.max(1, ...options.map((values) => values.length));
	const filled = (round: number) => {
		const values: Record<string, string> = { [authType]: key };
		fields.forEach((field, i) => {
			values[field] = options[i]![Math.min(round, options[i]!.length - 1)]!;
		});
		return values;
	};

	// The check has to work for a person who fills in what the form asks for and no more, and to say something about it.
	if (check && !run.checkProblem) {
		const asked = [authType, ...fields].filter((f) =>
			f === authType
				? !declared[f]?.optional
				: declared[f]?.required ||
					(declared[authType]?.optional &&
						connect?.instead_of_key?.includes(f)),
		);
		const tryWith = (values: Record<string, string>) =>
			call(make, id, authType, values, check.op, check.args);
		for (let i = 0; i < rounds; i++) {
			const all = filled(i);
			const values = Object.fromEntries(asked.map((f) => [f, all[f]!]));
			const tried = await tryWith(values);
			if (!tried.reached) {
				const full = await tryWith(all);
				if (!full.reached) {
					run.checkProblem = `${check.op} sends no request with made-up values ("${full.said.slice(0, 140)}"): give the fields an example of the right shape`;
					continue;
				}
				run.checkProblem = `${check.op} needs more than the form asks for ("${tried.said.slice(0, 100)}")`;
				break;
			}
			if (!tried.url) {
				run.checkProblem = `${check.op} sends nothing, so it passes any key`;
				break;
			}
			run.checkProblem = undefined;
			// What goes over a socket, or is out of reach, can't be read here.
			if (tried.url === SOCKET) break;
			// The key, or where a plugin signs in with a client id and secret instead, one of those.
			let matters = false;
			for (const field of asked) {
				const changed = { ...values, [field]: otherKey(values[field]!) };
				const again = await tryWith(changed);
				matters = !again.url || again.request !== tried.request;
				if (matters && (field === authType || SECRET.test(field))) break;
				matters = false;
			}
			if (!matters)
				run.checkProblem = `${check.op} sends the same request whatever the key is`;
			break;
		}
	}
	// A list that isn't one is connectProblems' to refuse.
	if (connect?.without_key && Array.isArray(connect.needs_key ?? [])) {
		run.bare = { runs: [], refused: {}, untried: [], reads: [] };
		for (const [op, meta] of Object.entries(plugin.endpointMeta ?? {})) {
			if (meta.riskLevel === 'read') run.bare.reads.push(op);
			const args = argsOf(op) ?? {};
			// Refused for its input, an operation says nothing about the key.
			const input = plugin.endpointSchemas?.[op]?.input;
			if (input && !input.safeParse(args).success) {
				run.bare.untried.push(op);
				continue;
			}
			const tried = await call(make, id, authType, {}, op, args);
			if (tried.reached) run.bare.runs.push(op);
			else run.bare.refused[op] = tried.said;
		}
	}
	if (fields.length === 0) return run;

	// A field is needed only when no read runs without it: some serve one part of the API (Brave Search's admin key).
	const open = new Set(fields.filter((field) => !declared[field]?.required));
	let round: number | null = null;
	for (const [i, op] of ops.entries()) {
		if (round === null && i >= FIRST_OPS * 2) break;
		if (round !== null && open.size === 0) break;
		const tries: number[] =
			round === null ? Array.from({ length: rounds }, (_, i) => i) : [round];
		for (const attempt of tries) {
			const values = filled(attempt);
			const full = await call(make, id, authType, values, op, argsOf(op));
			run.said ||= full.said;
			if (!full.reached) continue;
			const first = round === null;
			round = attempt;
			// People paste the address they see. Tried once, on the first read that runs.
			const host = first && full.url ? hostOf(full.url) : null;
			if (host)
				for (const field of fields) {
					const value = values[field]!;
					const suffixes = declared[field]?.host_of;
					// A made-up "us" can start a host too, and nobody pastes an address for a region. A `host_of` says they do.
					if (value !== 'acme' && !suffixes) continue;
					// A URL's host is always lower case.
					if (!host.startsWith(`${value.toLowerCase()}.`)) continue;
					// Only the field the host follows: another can hold the same made-up value.
					const moved = { ...values, [field]: 'zeta' };
					const other = await call(make, id, authType, moved, op, argsOf(op));
					if (!other.url || !hostOf(other.url)?.startsWith('zeta.')) continue;
					if (suffixes) {
						if (!suffixes.includes(host.slice(value.length)))
							run.wrongHost[field] = { value, host };
						continue;
					}
					const pasted = { ...values, [field]: `https://${host}/` };
					const whole = await call(make, id, authType, pasted, op, argsOf(op));
					if (!whole.url || hostOf(whole.url) !== host)
						run.refusesAddress[field] = host;
				}
			run.reached.push(op);
			// An app's ID and secret can sign in alone (Help Scout). The read needs them, so it isn't one anyone can make.
			const secrets = fields.filter((f) => SECRET.test(f));
			if (first && secrets.length > 0) {
				const { [authType]: _, ...keyless } = values;
				const bare = Object.fromEntries(
					Object.entries(keyless).filter(([f]) => !secrets.includes(f)),
				);
				if (
					(await call(make, id, authType, keyless, op, argsOf(op))).reached &&
					!(await call(make, id, authType, bare, op, argsOf(op))).reached
				)
					run.insteadOfKey = secrets;
			}
			for (const field of [...open]) {
				const { [field]: _, ...rest } = values;
				const without = await call(make, id, authType, rest, op, argsOf(op));
				if (without.reached) {
					open.delete(field);
					delete run.needed[field];
				} else run.needed[field] = without.said.slice(0, 160);
			}
			break;
		}
	}
	return run;
}

export async function problemsWith(id: string): Promise<string[]> {
	const dir = join(ROOT, 'packages', id);
	const run = await runPlugin(id);
	const docs = parseYaml(
		readFileSync(join(dir, 'plugin-docs.yaml'), 'utf8'),
	) as Pick<Docs, 'connect'> & {
		recommendedAuth?: string;
		credentialFree?: boolean;
	};
	const source = readFileSync(join(dir, 'index.ts'), 'utf8');
	const { problem } = readRecommendedAuth(
		docs.recommendedAuth,
		source,
		run ? [run.authType] : ['oauth_2'],
	);
	const problems = problem ? [problem] : [];
	if (!run) {
		// The catalog build checks a block whatever the sign-in, so one that can't apply would stop it after the merge.
		const { sign_in_note, ...form } = docs.connect ?? {};
		if (
			docs.connect !== undefined &&
			(Object.keys(form).length > 0 || !sign_in_note)
		)
			problems.push(
				'has a connect block that describes a key form, and takes no key: keep only sign_in_note, or remove it',
			);
		else if (sign_in_note)
			problems.push(
				...connectProblems(docs.connect, {
					auth: [],
					api: [],
					// No key and no `PickAuth`: a fixed OAuth sign-in (Bluebeam), unless the app is public data (arXiv).
					signIn: offersSignIn(source, docs.credentialFree ? [] : ['oauth_2']),
				}),
			);
		return problems;
	}
	const declared = run.connect?.fields ?? {};
	problems.push(...run.blockProblems);
	if (!run.connect?.check)
		problems.push(
			'takes a key, and connect.check is missing: name a free read that needs the key (op), the cheapest one with paid: true if none is free, or say why it has neither (none)',
		);
	if (run.checkProblem) problems.push(`connect.check: ${run.checkProblem}`);
	for (const [field, words] of Object.entries(run.needed))
		if (!declared[field]?.required && !declared[field]?.needed_for)
			problems.push(
				`no read runs with ${field} empty ("${words}"): mark connect.fields.${field} as required, or say what it is needed_for`,
			);
	if (run.bare) {
		for (const op of run.bare.runs)
			if (needsKey(run.connect, op))
				problems.push(
					`connect.needs_key: ${op} sends its request with nothing stored: leave it out`,
				);
		for (const [op, words] of Object.entries(run.bare.refused))
			if (!needsKey(run.connect, op))
				problems.push(
					`${op} sends nothing without a key ("${words.slice(0, 100)}"): add it to connect.needs_key`,
				);
		for (const op of run.bare.untried)
			problems.push(
				`${op} can't be tried without a key: give it an example under apiExamples`,
			);
		const { reads, runs } = run.bare;
		const open = reads.filter((op) => runs.includes(op)).length;
		// Half for an app added with no form, and a quarter where the form still asks for the key.
		const share = run.connect?.without_key === 'ready' ? 2 : 4;
		if (open === 0 || open * share < reads.length)
			problems.push(
				`connect.without_key: only ${open} of ${reads.length} reads run with nothing stored`,
			);
	}
	const key = declared[run.authType];
	if (
		run.insteadOfKey.length > 0 &&
		!run.connect?.instead_of_key &&
		!(key?.required || key?.optional || key?.needed_for)
	)
		problems.push(
			`signs in with ${run.insteadOfKey.join(', ')} and no ${run.authType}: mark connect.fields.${run.authType} as optional if people have none or required if they do, or name the fields that replace it in connect.instead_of_key`,
		);
	for (const [field, { value, host }] of Object.entries(run.wrongHost))
		problems.push(
			`sends ${field} "${value}" to ${host}, which connect.fields.${field}.host_of doesn't list: add ${host.slice(value.length)}`,
		);
	for (const [field, host] of Object.entries(run.refusesAddress))
		problems.push(
			`takes "acme" for ${field} and not https://${host}/, which people paste: add host_of: [${host.slice('acme'.length)}] to connect.fields.${field}`,
		);
	const unknown = run.fields.filter(
		(field) => !declared[field] && !LEFTOVERS.includes(field),
	);
	if (run.reached.length === 0 && unknown.length > 0)
		problems.push(
			`couldn't be run with made-up values ("${run.said.slice(0, 140)}"): list ${unknown.join(', ')} under connect.fields, each with required, optional or an example of the right shape`,
		);
	return problems;
}

function changedPlugins(ref: string): string[] {
	const files = execFileSync(
		'git',
		// Both ends of a move: the plugin a file left changed too.
		['diff', '--name-only', '--no-renames', ref, '--', 'packages'],
		{
			cwd: ROOT,
			encoding: 'utf8',
			maxBuffer: 64 * 1024 * 1024,
		},
	);
	const changed = new Set(files.split('\n').map((file) => file.split('/')[1]));
	return listPluginDirs(join(ROOT, 'packages')).filter(
		(id) =>
			changed.has(id) &&
			existsSync(join(ROOT, 'packages', id, 'plugin-docs.yaml')),
	);
}

/** An imported plugin stays in memory, so a long list is shared out between processes of this many. */
const BATCH = 40;

async function inBatches(ids: string[]): Promise<boolean> {
	const queue: string[][] = [];
	for (let i = 0; i < ids.length; i += BATCH)
		queue.push(ids.slice(i, i + BATCH));
	let ok = true;
	const worker = async () => {
		for (let batch = queue.shift(); batch; batch = queue.shift())
			ok =
				(await new Promise<boolean>((done) =>
					spawn(
						process.execPath,
						[...process.execArgv, fileURLToPath(import.meta.url), ...batch!],
						{ stdio: ['ignore', 'ignore', 'inherit'] },
					).on('close', (code) => done(code === 0)),
				)) && ok;
	};
	const workers = Math.max(1, Math.min(4, availableParallelism() - 1));
	await Promise.all(Array.from({ length: workers }, worker));
	return ok;
}

async function main() {
	const args = process.argv.slice(2);
	const ids =
		args[0] === '--changed'
			? changedPlugins(args[1] ?? 'HEAD^1')
			: args.length > 0
				? args
				: listPluginDirs(join(ROOT, 'packages'));
	if (ids.length > BATCH) {
		const ok = await inBatches(ids);
		if (ok) console.log(`connect blocks OK for ${ids.length} plugin(s).`);
		process.exit(ok ? 0 : 1);
	}
	// A plugin's own logs, and a request it left running, say nothing about the check.
	const { log, error } = console;
	console.log = console.warn = console.error = () => {};
	process.on('unhandledRejection', () => {});
	let failed = 0;
	for (const id of ids) {
		let problems: string[];
		try {
			problems = await problemsWith(id);
		} catch (err) {
			problems = [
				`couldn't be checked: ${err instanceof Error ? err.message : err}`,
			];
		}
		for (const problem of problems) error(`[ERROR] [${id}] ${problem}`);
		if (problems.length > 0) failed++;
	}
	if (failed > 0) {
		error(
			`${failed} of ${ids.length} plugin(s) need a connect block. See scripts/plugin-connect.ts for what goes in it.`,
		);
		process.exit(1);
	}
	log(`connect blocks OK for ${ids.length} plugin(s).`);
	process.exit(0);
}

if (
	process.argv[1] &&
	resolve(process.argv[1]) === fileURLToPath(import.meta.url)
)
	await main();

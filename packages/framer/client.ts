import { createHash } from 'node:crypto';
import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { FramerTool } from './tools';

const FRAMER_MCP_BASE = 'https://mcp.framer.com';
const FRAMER_MCP_PATH = '/mcp';
const PROTOCOL = '2025-06-18';
const RPC_ID = 1;

const TIMEOUT_MS = 20_000;
/** Framer publishes and uploads inside a program, which can take a while. */
const PROGRAM_TIMEOUT_MS = 60_000;

// unknown in this file: JSON from Framer's server. Each operation checks the part
// it needs before it returns the reply.

/** For a call that changes something: where its outcome can be seen. */
export type Change = {
	lookAt: string;
	/** Set when the change isn't one Framer counts, such as an invite or a publish. */
	uncounted?: boolean;
};

export type Project = { projectId: string; branch?: string };
export type Branch = { id: string; title?: string; url?: string };
export type Run = {
	// unknown: whatever the program returned.
	result: unknown;
	log?: string;
	changed: number;
	/** What Framer did not apply, in its own words, with the ids it is about. */
	problems: string[];
	/** What Framer applied in another form, or finds odd. */
	notes: string[];
	/** The ids Framer gave, by the ones the program used. */
	ids: Record<string, string>;
	/** Set when Framer moved the edit to a branch of its own. */
	branch?: Branch;
};

const RECONNECT =
	'The Framer sign-in has ended. Connect Framer again, then repeat the call.';
const SESSION_ENDED = /session (?:is not open|has expired|is unknown)/i;

/**
 * Nothing was changed: Framer or this plugin turned the call down before it ran.
 * Core gives a used approval back after a 4xx, so only such a case may use one.
 */
export function refused(
	status: number,
	message: string,
	waits?: Pick<ApiError, 'retryAfter'> & Partial<ApiError>,
): ApiError {
	return new ApiError(
		{ method: 'POST', url: FRAMER_MCP_PATH },
		{
			url: FRAMER_MCP_BASE + FRAMER_MCP_PATH,
			ok: false,
			status,
			statusText: message,
			body: { error: { message } },
		},
		message,
		waits && {
			retryAfter: waits.retryAfter,
			rateLimitReset: waits.rateLimitReset,
			rateLimitRemaining: waits.rateLimitRemaining,
			rateLimitLimit: waits.rateLimitLimit,
		},
	);
}

/**
 * The change was sent, and it is in place in part or Framer did not confirm it. It
 * has no status, so nobody takes it for a fault that passes when it is sent again.
 */
export class FramerUnconfirmedError extends Error {
	override readonly name = 'FramerUnconfirmedError';
	/** Core never runs such a call again, whatever an app's own error handler asks for. */
	readonly outcomeUnknown = true;
	readonly body: { error: { message: string } };
	constructor({ lookAt }: Change, said?: string, changed = 0) {
		const what =
			changed > 0
				? `Framer stopped after it had made a part of the changes (${changed} places).`
				: 'Framer did not confirm this.';
		const message = [
			what,
			said && `It said: ${said}`,
			`Check ${lookAt} before you try again.`,
		]
			.filter(Boolean)
			.join(' ');
		super(message);
		this.body = { error: { message } };
	}
}

export function isObject(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parse(text: unknown): unknown {
	if (typeof text !== 'string') return undefined;
	try {
		return JSON.parse(text);
	} catch {
		return undefined;
	}
}

/** Addresses without what stands after the "?", where a signed link has its key. */
const withoutQueries = (text: string) =>
	text.replace(/(https?:\/\/[^\s"'`?#]+)[?#][^\s"'`]*/g, '$1');

/** What Framer tells programs to do next, in the names of its own API. */
const ADVICE =
	/^(?:Ask|Call|List|Pass|Re-read|Retry|Run it|Tell)\b|\binstead of retrying\b/;

/** Framer's own words, without the code position and the call they come from. */
export function words(text: string): string {
	const line = withoutQueries(text)
		.replace(/^(?:[\w ]*Error: )?Agent script line \d+, column \d+: /, '')
		.replace(/^(?:[\w ]*Error: )+/, '')
		.replace(/^api\.[\w.]+ failed with \{.*?\}: /s, '')
		.replace(/ \(ref \w+\)$/, '')
		.replace(/\s+/g, ' ')
		.trim();
	const [first = '', ...rest] = line.split(/(?<=[.!?]) (?=[A-Z])/);
	const said = [
		first,
		...rest.filter((part) => !ADVICE.test(part) && !/\bapi\.\w/.test(part)),
	].join(' ');
	const short = said.length > 600 ? `${said.slice(0, 597)}...` : said;
	return /[.!?)]$/.test(short) ? short : `${short}.`;
}

/** The status behind a refusal, which Framer gives in words only. */
function statusOf(text: string): number {
	if (/\bplan\b|permission|scopes|have access|a member of/i.test(text))
		return 403;
	if (/does not exist|not found|no branch has|has no \w+ "/i.test(text))
		return 404;
	return 400;
}

/** The JSON-RPC message that answers our call, out of a JSON or an event-stream body. */
function rpcReply(body: unknown): Record<string, unknown> | undefined {
	const ours = (value: unknown) =>
		isObject(value) && value.id === RPC_ID ? value : undefined;
	if (typeof body !== 'string') return ours(body);
	for (const event of body.split(/\r?\n\r?\n/)) {
		const data = event
			.split(/\r?\n/)
			.filter((line) => line.startsWith('data:'))
			.map((line) => line.slice(5))
			.join('\n');
		const reply = ours(parse(data || event));
		if (reply) return reply;
	}
	return undefined;
}

function httpFailure(error: unknown, change?: Change): Error {
	const status = error instanceof ApiError ? error.status : undefined;
	if (status === 401) return refused(401, RECONNECT);
	if (status === 429)
		return refused(
			429,
			'Framer is taking no more requests for now. Nothing was done. Wait a minute.',
			error as ApiError,
		);
	if (status !== undefined && status >= 400 && status < 500 && status !== 408)
		return refused(
			status,
			`Framer did not accept the request (${status}). Nothing was done.`,
		);
	return change
		? new FramerUnconfirmedError(change)
		: refused(503, 'Framer did not answer. Try again in a moment.');
}

function send(
	accessToken: string,
	tool: FramerTool,
	args: Record<string, unknown>,
	timeout: number,
) {
	const config: OpenAPIConfig = {
		BASE: FRAMER_MCP_BASE,
		VERSION: PROTOCOL,
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: accessToken,
		TIMEOUT: timeout,
		HEADERS: {
			Accept: 'application/json, text/event-stream',
			'MCP-Protocol-Version': PROTOCOL,
		},
	};
	// The server keeps no connection, so one POST is the whole call.
	const options: ApiRequestOptions = {
		method: 'POST',
		url: FRAMER_MCP_PATH,
		mediaType: 'application/json',
		body: {
			jsonrpc: '2.0',
			id: RPC_ID,
			method: 'tools/call',
			params: { name: tool, arguments: args },
		},
	};
	return request<unknown>(config, options);
}

type Answer = {
	data?: Record<string, unknown>;
	text: string;
	meta: Record<string, unknown>;
};

/** Framer no longer knows the session, so the program in the call never ran. */
class SessionEnded extends Error {}

/** One call of one tool of Framer's MCP server. */
export async function callFramer(
	accessToken: string,
	tool: FramerTool,
	args: Record<string, unknown>,
	change?: Change,
	timeout = TIMEOUT_MS,
): Promise<Answer> {
	if (!accessToken) throw new AuthMissingError('framer', 'oauth_2');
	let body: unknown;
	try {
		body = await send(accessToken, tool, args, timeout);
	} catch (error) {
		throw httpFailure(error, change);
	}
	const unreadable = () =>
		change
			? new FramerUnconfirmedError(change)
			: refused(503, 'Framer sent an answer that could not be read.');
	const message = rpcReply(body);
	if (!message) throw unreadable();
	if (isObject(message.error)) {
		const { code } = message.error;
		// The codes for a call that the server could not start.
		if (code === -32600 || code === -32601 || code === -32602)
			throw refused(
				400,
				`Framer's server did not accept the call (${code}). Nothing was done.`,
			);
		throw unreadable();
	}
	const { result } = message;
	if (!isObject(result)) throw unreadable();
	const text = (Array.isArray(result.content) ? result.content : [])
		.filter(isObject)
		.map((block) => (typeof block.text === 'string' ? block.text : ''))
		.join('\n');
	if (result.isError === true) {
		// A few refusals come as the JSON that a program's error comes in.
		const inner = parse(text);
		const output = isObject(inner) ? inner.output : undefined;
		// A program that stopped. runProgram reads how far it came.
		if (isObject(inner) && isObject(output) && 'program' in args) {
			if (typeof output.error !== 'string') throw unreadable();
			return { data: inner, text, meta: {} };
		}
		if (SESSION_ENDED.test(text)) throw new SessionEnded();
		const error = isObject(output) ? output.error : undefined;
		const said = words(
			(typeof error === 'string' ? error : text) || 'Framer could not do this.',
		);
		throw refused(
			statusOf(said),
			/access to this project/.test(said)
				? `${said} projects.list has the ones the user can open.`
				: /^No branch has/.test(said)
					? `${said} branches.list has them.`
					: said,
		);
	}
	const structured = isObject(result.structuredContent)
		? result.structuredContent
		: parse(text);
	return {
		data: isObject(structured) ? structured : undefined,
		text,
		meta: isObject(result._meta) ? result._meta : {},
	};
}

// Opening a project takes Framer about five seconds, and the session it gives
// serves every later call. It is kept for the sign-in that opened it alone.
const SESSION_MS = 10 * 60_000;
const SESSIONS_KEPT = 200;
type Opened = { session: string; projectId: string };

/**
 * A session and the calls in it. Framer can move a session to another branch during
 * a change. So a change waits for the calls before it, and the calls after it wait
 * for the change. Calls that only read run side by side.
 */
class Session {
	readonly until = Date.now() + SESSION_MS;
	private lastChange: Promise<void> = Promise.resolve();
	private readonly reads = new Set<Promise<void>>();
	constructor(
		readonly opened: Promise<Opened>,
		/** What the session is open for now, or nothing when nobody knows. */
		public key: string | undefined,
	) {}

	inTurn<T>(changes: boolean, call: () => Promise<T>): Promise<T> {
		const before = changes
			? Promise.all([this.lastChange, ...this.reads])
			: this.lastChange;
		const done = before.then(call);
		const settled = done.then(
			() => {},
			() => {},
		);
		if (changes) this.lastChange = settled;
		else {
			this.reads.add(settled);
			settled.then(() => this.reads.delete(settled));
		}
		return done;
	}
}
const sessions = new Map<string, Session>();

const keyOf = (accessToken: string, { projectId, branch }: Project) =>
	createHash('sha256')
		.update(JSON.stringify([accessToken, projectId, branch ?? null]))
		.digest('hex');

function keep(key: string, session: Session) {
	const now = Date.now();
	for (const [old, { until }] of sessions)
		if (until < now || sessions.size >= SESSIONS_KEPT) sessions.delete(old);
	sessions.set(key, session);
}

/** Takes a session out of use. The calls that wait for it open another. */
function leave(key: string, session: Session) {
	session.key = undefined;
	// A newer session can have its place already.
	if (sessions.get(key) === session) sessions.delete(key);
}

async function open(accessToken: string, project: Project): Promise<Opened> {
	const { meta } = await callFramer(accessToken, 'open_project', {
		projectId: project.projectId,
		...(project.branch ? { branch: project.branch } : {}),
	});
	const opened = meta['com.framer/openedProject'];
	if (
		!isObject(opened) ||
		typeof opened.session !== 'string' ||
		typeof opened.projectId !== 'string'
	)
		throw refused(503, 'Framer did not open the project. Try again.');
	return { session: opened.session, projectId: opened.projectId };
}

function sessionOf(key: string, accessToken: string, project: Project) {
	const known = sessions.get(key);
	if (known && known.until > Date.now()) return known;
	const session = new Session(open(accessToken, project), key);
	keep(key, session);
	session.opened.catch(() => leave(key, session));
	return session;
}

export const openProject = (
	accessToken: string,
	project: Project,
): Promise<Opened> =>
	sessionOf(keyOf(accessToken, project), accessToken, project).opened;

/** The session went to another branch while a call waited for its turn. */
const MOVED = Symbol('moved');
type InSession<T> = (
	opened: Opened,
	/** To be called when Framer says that the session is on another branch now. */
	moveTo: (branch: string) => void,
) => Promise<T>;

/** Runs a call that needs a session, and again in a new one when the session had ended. */
export async function inProject<T>(
	accessToken: string,
	project: Project,
	call: InSession<T>,
	changes = false,
): Promise<T> {
	const key = keyOf(accessToken, project);
	let ended = false;
	for (;;) {
		const session = sessionOf(key, accessToken, project);
		try {
			const opened = await session.opened;
			const answer = await session.inTurn(changes, async () => {
				if (session.key !== key) return MOVED;
				return call(opened, (branch) => {
					leave(key, session);
					session.key = keyOf(accessToken, { ...project, branch });
					keep(session.key, session);
				});
			});
			if (answer !== MOVED) return answer;
		} catch (error) {
			// Without an answer, nobody knows which branch the session is on.
			if (error instanceof FramerUnconfirmedError)
				leave(session.key ?? key, session);
			if (!(error instanceof SessionEnded)) throw error;
			leave(key, session);
			if (ended)
				throw refused(
					503,
					'Framer closed the project while it was being opened. Nothing was done. Try again.',
				);
			ended = true;
		}
	}
}

/** `{ "what is wrong": ["id", ...] }`, as sentences with the ids that Framer gave. */
function sentences(value: unknown, given: Record<string, string>): string[] {
	if (!isObject(value)) return [];
	return Object.entries(value).map(([what, about]) => {
		const ids = (Array.isArray(about) ? about : [])
			.map((entry) => (isObject(entry) ? entry.id : entry))
			.filter((id) => typeof id === 'string')
			.map((id) => given[id] ?? id);
		return ids.length > 0 ? `${words(what)} (${ids.join(', ')})` : words(what);
	});
}

function branchOf(value: unknown): Branch | undefined {
	const active = isObject(value) ? value.activeBranch : undefined;
	if (!isObject(active) || typeof active.id !== 'string') return undefined;
	return {
		id: active.id,
		...(typeof active.title === 'string' ? { title: active.title } : {}),
		...(typeof active.url === 'string' ? { url: active.url } : {}),
	};
}

/**
 * Runs a program inside a project. Without `change` Framer runs it read-only, and
 * refuses a program that would change something.
 */
export async function runProgram(
	accessToken: string,
	project: Project,
	program: string,
	options: {
		change?: Change;
		branchName?: string;
		/** Framer counts a few of its reads as changes, and runs them only here. */
		asChange?: boolean;
		/** The caller wrote the program, so an error keeps the line it is about. */
		written?: boolean;
	} = {},
): Promise<Run> {
	const { change, branchName } = options;
	const { output, tree, changed, branch } = await inProject(
		accessToken,
		project,
		async ({ session }, moveTo) => {
			const { data } = await callFramer(
				accessToken,
				change || options.asChange ? 'exec' : 'read_only_exec',
				{
					session,
					program,
					...(branchName ? { autoBranchName: branchName } : {}),
				},
				change,
				PROGRAM_TIMEOUT_MS,
			);
			const output = isObject(data?.output) ? data.output : undefined;
			if (!output)
				throw change
					? new FramerUnconfirmedError(change)
					: refused(503, 'Framer sent an answer that could not be read.');
			const tree = isObject(output.tree) ? output.tree : {};
			const branch =
				branchOf(data?.branchChange) ??
				branchOf(output.branchChange) ??
				branchOf(tree.branchChange);
			// A later call without a branch means main.
			if (branch) moveTo(branch.id);
			const changed =
				typeof tree.changedNodeCount === 'number'
					? tree.changedNodeCount
					: undefined;
			if (typeof output.error === 'string')
				throw programFailure(output, changed, options);
			return { output, tree, changed, branch };
		},
		Boolean(change || options.asChange),
	);
	const ids = Object.fromEntries(
		Object.entries(isObject(tree.renamedIds) ? tree.renamedIds : {}).map(
			([from, to]) => [from, String(to)],
		),
	);
	const linter = isObject(tree.linter) ? tree.linter : {};
	return {
		result: output.result,
		...(typeof output.output === 'string' ? { log: output.output } : {}),
		changed: changed ?? 0,
		problems: sentences(tree.errors, ids),
		notes: [tree.warnings, linter.warnings, linter.errors].flatMap((said) =>
			sentences(said, ids),
		),
		ids,
		...(branch ? { branch } : {}),
	};
}

function programFailure(
	{ error, errorType: kind }: Record<string, unknown>,
	/** Nothing when Framer didn't say, and then nobody knows. */
	changed: number | undefined,
	{ change, written }: { change?: Change; written?: boolean },
): Error {
	const text = String(error).replace(
		/ ?Updates may have partially applied\.?/g,
		'',
	);
	const said = written
		? withoutQueries(text).trim().replace(/\.?$/, '.')
		: words(text);
	const status = statusOf(said);
	if (change) {
		// Framer counts what a program changed in the project. What it doesn't count,
		// such as an invite, is only known not to have happened when Framer says that
		// it can't be done, and why.
		const nothingDone =
			changed === 0 &&
			kind === 'script_error' &&
			(!change.uncounted ||
				(!written && (status === 403 || /^Cannot .+ because /.test(said))));
		if (!nothingDone) return new FramerUnconfirmedError(change, said, changed);
	}
	if (kind === 'timeout')
		return refused(
			408,
			'This took Framer too long. Ask for less at a time, such as one page.',
		);
	return refused(status, said);
}

const UPLOADS = `${FRAMER_MCP_BASE}/mcp/uploads/`;
const UPLOAD_MS = 120_000;

/** Sends the user's file to the address Framer gave for it, and nowhere else. */
export async function sendFile(
	url: unknown,
	bytes: Uint8Array<ArrayBuffer>,
): Promise<string> {
	const failed = (why: string) =>
		refused(424, `The file did not reach Framer (${why}). Nothing was added.`);
	if (typeof url !== 'string' || !url.startsWith(UPLOADS))
		throw failed('it gave no address for it');
	let response: Response;
	// The file may be there. Nothing in the project uses it, so sending it again is safe.
	const unclear = refused(
		503,
		'Framer did not confirm the file. Nothing in the project uses it yet, so it can be sent again.',
	);
	try {
		response = await fetch(url, {
			method: 'PUT',
			body: bytes,
			redirect: 'error',
			signal: AbortSignal.timeout(UPLOAD_MS),
		});
	} catch {
		throw unclear;
	}
	const stored = parse(await response.text().catch(() => ''));
	if (response.status === 408 || response.status >= 500) throw unclear;
	if (!response.ok) throw failed(String(response.status));
	if (!isObject(stored) || typeof stored.url !== 'string') throw unclear;
	return stored.url;
}

import { ApiError } from '../async-core/ApiError';
import {
	calculateRetryDelay,
	DEFAULT_RATE_LIMIT_CONFIG,
	extractRateLimitInfo,
	sleep,
} from '../async-core/rate-limit';
import { requestRetriesAllowed } from '../async-core/request';
import { failure, McpToolAPIError, toolFailure } from './errors';
import type { McpToolOutput } from './reply';
import { hiddenFailure, readReply, textOf } from './reply';

/** A vendor's MCP server, spoken to over Streamable HTTP. */
export type McpServer = {
	/** The app's name in error messages, for example `Slite`. */
	appName: string;
	/** The server's address: https, since every request carries the token. */
	url: string;
	/** For one call, its reply included. 60 seconds by default. */
	timeoutMs?: number;
	/**
	 * Send `initialize` before the call and keep the session id it returns. Most
	 * servers are stateless and answer `tools/call` alone, which is one request
	 * instead of three, so this is off by default.
	 */
	handshake?: boolean;
	/** The protocol revision to name. */
	protocolVersion?: string;
};

export type McpToolCall = {
	tool: string;
	// unknown: each tool has its own arguments, which its schema has checked.
	args: Record<string, unknown>;
	token: string;
	/** True when the tool only reads, so that it can safely be sent again. */
	readOnly: boolean;
	/** The tool's argument names, which an error may mention. Default: those sent. */
	argumentNames?: readonly string[];
	/** Mints a new token after a 401. Called at most once. */
	renew?: () => Promise<string>;
};

const DEFAULT_TIMEOUT_MS = 60_000;
const DEFAULT_PROTOCOL_VERSION = '2025-06-18';
/** Revisions whose requests are the ones this client sends. */
const SPOKEN_VERSIONS = ['2025-03-26', '2025-06-18', '2025-11-25'];
const MAX_REPLY_BYTES = 20_000_000;
// A longer wait than this is the caller's to plan: the 429 is passed on.
const MAX_RATE_LIMIT_WAIT_MS = 20_000;
const CALL_ID = 1;
/** JSON-RPC's codes for a request refused before anything ran. */
const NOT_RUN = new Set<unknown>([-32700, -32600, -32601, -32602]);

type RpcReply = {
	// unknown: the server's JSON, checked field by field where it is read.
	id?: unknown;
	result?: unknown;
	error?: { code?: unknown; message?: unknown };
};

// unknown below: the same JSON, before a check says what it is.
const isRecord = (value: unknown): value is Record<string, unknown> =>
	typeof value === 'object' && value !== null && !Array.isArray(value);

/** The message with this id: replies can share a body with notifications. */
function replyIn(body: unknown, id: number): RpcReply | undefined {
	return (Array.isArray(body) ? body : [body]).find(
		(message): message is RpcReply =>
			isRecord(message) &&
			message.id === id &&
			('result' in message || 'error' in message),
	);
}

function parse(source: string): unknown {
	try {
		return JSON.parse(source);
	} catch {
		return undefined;
	}
}

/** What ends an event in a stream. */
const BLANK_LINE = /\r?\n\r?\n/;

/**
 * The reply in a response body, JSON or an event stream. A stream is read only
 * as far as the reply: a server may leave it open afterwards.
 */
async function readRpc(
	response: Response,
	id: number,
): Promise<RpcReply | undefined> {
	if (!response.body) return undefined;
	const stream = /^\s*text\/event-stream/i.test(
		response.headers.get('content-type') ?? '',
	);
	const reader = response.body.getReader();
	const decoder = new TextDecoder();
	// The unfinished event (or the whole JSON body), in the pieces it came in:
	// joined only when its end arrives, so a large reply is not read again and
	// again. `tail` is its last characters, where a split blank line can start.
	let pieces: string[] = [];
	let tail = '';
	let bytes = 0;
	try {
		for (;;) {
			const { done, value } = await reader.read();
			bytes += value?.byteLength ?? 0;
			if (bytes > MAX_REPLY_BYTES) return undefined;
			const piece = decoder.decode(value, { stream: !done });
			pieces.push(piece);
			tail += piece;
			if (stream && (done || BLANK_LINE.test(tail))) {
				const events = pieces.join('').split(BLANK_LINE);
				const unfinished = done ? '' : (events.pop() ?? '');
				pieces = [unfinished];
				tail = unfinished;
				for (const event of events) {
					const data = event
						.split(/\r?\n/)
						.filter((line) => line.startsWith('data:'))
						.map((line) => line.slice(5).replace(/^ /, ''))
						.join('\n');
					const reply = data ? replyIn(parse(data), id) : undefined;
					if (reply) return reply;
				}
			}
			tail = tail.slice(-3);
			if (done) return stream ? undefined : replyIn(parse(pieces.join('')), id);
		}
	} finally {
		// Ends the request when the stream is still open. Nothing waits for it.
		reader.cancel().catch(() => {});
	}
}

/** One refused request, with whether the server's sign-in layer refused it. */
class Refused extends Error {
	constructor(
		readonly error: ApiError,
		readonly beforeTheTool: boolean,
	) {
		super(error.message);
	}
}

type Session = {
	token: string;
	id?: string;
	/** The protocol revision both sides speak. */
	version: string;
	signal: AbortSignal;
	/** When `signal` ends the call, in milliseconds since 1970. */
	deadline: number;
};

/** One POST. A 429 was refused before anything ran, so it is sent again. */
async function post(
	server: McpServer,
	session: Session,
	tool: string,
	// unknown: a JSON-RPC request, whose params differ by method.
	message: Record<string, unknown>,
): Promise<Response> {
	const config = DEFAULT_RATE_LIMIT_CONFIG;
	const attempts = requestRetriesAllowed() ? config.maxRetries + 1 : 1;
	for (let attempt = 1; ; attempt++) {
		const response = await fetch(server.url, {
			method: 'POST',
			// A redirect would carry the token to wherever it points.
			redirect: 'manual',
			signal: session.signal,
			headers: {
				Accept: 'application/json, text/event-stream',
				'Content-Type': 'application/json',
				Authorization: `Bearer ${session.token}`,
				...(message.method === 'initialize'
					? {}
					: { 'MCP-Protocol-Version': session.version }),
				...(session.id ? { 'Mcp-Session-Id': session.id } : {}),
			},
			body: JSON.stringify({ jsonrpc: '2.0', ...message }),
		});
		if (response.ok) return response;
		// The body is not read: a vendor's error can quote what it was sent.
		response.body?.cancel().catch(() => {});
		if (
			response.type === 'opaqueredirect' ||
			(response.status >= 300 && response.status < 400)
		) {
			throw failure(server.appName, tool, 'redirected');
		}
		const limits =
			response.status === 429 ? extractRateLimitInfo(response, config) : {};
		if (response.status === 429 && attempt < attempts) {
			const wait = calculateRetryDelay(attempt, limits, config);
			// A wait past the call's own deadline would hide the 429 behind a timeout.
			if (
				wait <= MAX_RATE_LIMIT_WAIT_MS &&
				Date.now() + wait < session.deadline
			) {
				await sleep(wait);
				continue;
			}
		}
		throw new Refused(
			new ApiError(
				{ method: 'POST', url: server.url },
				{
					url: server.url,
					ok: false,
					status: response.status,
					statusText: response.statusText,
					body: undefined,
				},
				`${server.appName} answered ${response.status} (${tool})`,
				limits,
			),
			message.method === 'initialize' ||
				/^\s*bearer\b/i.test(response.headers.get('www-authenticate') ?? ''),
		);
	}
}

async function attempt(
	server: McpServer,
	call: McpToolCall,
	token: string,
	deadline: number,
	/** Every token of this call: none may show in what it returns. */
	secrets: readonly string[],
): Promise<McpToolOutput> {
	const session: Session = {
		token,
		version: server.protocolVersion ?? DEFAULT_PROTOCOL_VERSION,
		signal: AbortSignal.timeout(Math.max(0, deadline - Date.now())),
		deadline,
	};
	if (server.handshake) {
		const response = await post(server, session, call.tool, {
			id: 0,
			method: 'initialize',
			params: {
				protocolVersion: session.version,
				capabilities: {},
				clientInfo: { name: 'Corsair', version: '1.0.0' },
			},
		});
		session.id = response.headers.get('mcp-session-id') ?? undefined;
		const hello = await readRpc(response, 0);
		if (!hello || hello.error) {
			throw failure(server.appName, call.tool, 'bad_reply');
		}
		// The server may pick another revision than the one asked for, and refuses
		// later requests that don't name it.
		const picked = isRecord(hello.result)
			? hello.result.protocolVersion
			: undefined;
		if (typeof picked === 'string' && picked !== session.version) {
			if (!SPOKEN_VERSIONS.includes(picked)) {
				throw failure(server.appName, call.tool, 'bad_reply');
			}
			session.version = picked;
		}
		const ready = await post(server, session, call.tool, {
			method: 'notifications/initialized',
		});
		ready.body?.cancel().catch(() => {});
	}

	let reply: RpcReply | undefined;
	try {
		const response = await post(server, session, call.tool, {
			id: CALL_ID,
			method: 'tools/call',
			params: { name: call.tool, arguments: call.args },
		});
		reply = await readRpc(response, CALL_ID);
	} catch (error) {
		// From here on the tool may have run. A change that got no answer, or a
		// server fault, must not read as "try again".
		const refusal = error instanceof Refused;
		if (
			call.readOnly ||
			error instanceof McpToolAPIError ||
			(refusal && error.error.status < 500)
		) {
			throw error;
		}
		throw failure(server.appName, call.tool, 'may_have_run');
	}

	const argumentNames = call.argumentNames ?? Object.keys(call.args);
	if (!reply) {
		throw failure(
			server.appName,
			call.tool,
			call.readOnly ? 'bad_reply' : 'may_have_run',
		);
	}
	if (reply.error) {
		const { code, message } = reply.error;
		// Any other code can come from inside the tool, after part of the change.
		const unsure = !call.readOnly && !NOT_RUN.has(code);
		const failed = toolFailure({
			appName: server.appName,
			tool: call.tool,
			said: typeof message === 'string' ? message : undefined,
			code: typeof code === 'number' ? code : undefined,
			argumentNames,
			midway: unsure,
		});
		if (unsure && failed.kind === 'refused') {
			throw failure(server.appName, call.tool, 'may_have_run', {
				code: typeof code === 'number' ? code : undefined,
			});
		}
		throw failed;
	}
	const result = reply.result;
	if (!isRecord(result)) {
		throw failure(
			server.appName,
			call.tool,
			call.readOnly ? 'bad_reply' : 'may_have_run',
		);
	}
	if (result.isError === true) {
		const content = Array.isArray(result.content)
			? result.content.filter(isRecord)
			: [];
		throw toolFailure({
			appName: server.appName,
			tool: call.tool,
			said: textOf(content),
			argumentNames,
			midway: !call.readOnly,
		});
	}
	let output: McpToolOutput;
	try {
		output = readReply(result, secrets);
	} catch (error) {
		if (call.readOnly) throw error;
		// The tool is done. A file of its answer the host couldn't keep must not
		// make core run the change again. A new error, since the host may throw
		// the same one for another call.
		throw Object.assign(
			new Error(
				error instanceof Error ? error.message : 'The reply was not kept',
				{ cause: error },
			),
			{ outcomeUnknown: true },
		);
	}
	const said = hiddenFailure(output, call.readOnly);
	if (said !== undefined) {
		throw toolFailure({
			appName: server.appName,
			tool: call.tool,
			said,
			argumentNames,
			midway: !call.readOnly,
		});
	}
	return output;
}

/**
 * The error a refused request is passed on as. On a change, a 401 that isn't the
 * sign-in layer's can come from inside the tool, and a 408 says the server gave
 * up waiting: part of the change may have been made.
 */
function refusalOf(call: McpToolCall, refused: Refused): ApiError {
	const { error, beforeTheTool } = refused;
	const unsure =
		!beforeTheTool && (error.status === 401 || error.status === 408);
	return unsure && !call.readOnly
		? Object.assign(error, { outcomeUnknown: true })
		: error;
}

/** The result of `work`, or a TimeoutError once the deadline has passed. */
async function within<T>(work: Promise<T>, deadline: number): Promise<T> {
	let timer: ReturnType<typeof setTimeout> | undefined;
	const late = new Promise<never>((_, reject) => {
		timer = setTimeout(
			() => reject(new DOMException('The call timed out', 'TimeoutError')),
			Math.max(0, deadline - Date.now()),
		);
	});
	try {
		return await Promise.race([work, late]);
	} finally {
		clearTimeout(timer);
	}
}

/**
 * Runs one tool with `tools/call`.
 *
 * After a 401 the token is renewed once and the call sent again: always for a
 * read, and for a change only when the server's sign-in layer refused it (the
 * 401 carries a Bearer challenge, or it answered `initialize`), which happens
 * before any tool runs. No other failure of a change is sent again.
 */
export async function callMcpTool(
	server: McpServer,
	call: McpToolCall,
): Promise<McpToolOutput> {
	const { protocol, hostname } = new URL(server.url);
	const here = ['localhost', '127.0.0.1', '[::1]'].includes(hostname);
	if (protocol !== 'https:' && !(protocol === 'http:' && here)) {
		throw new Error(
			`${server.appName}: the MCP server's address must be https`,
		);
	}
	// One for the whole call: both attempts, and the renewal between them.
	const deadline = Date.now() + (server.timeoutMs ?? DEFAULT_TIMEOUT_MS);
	try {
		return await attempt(server, call, call.token, deadline, [call.token]);
	} catch (error) {
		if (!(error instanceof Refused)) throw error;
		if (
			error.error.status !== 401 ||
			!call.renew ||
			!(call.readOnly || error.beforeTheTool)
		) {
			throw refusalOf(call, error);
		}
	}
	const fresh = await within(call.renew(), deadline);
	try {
		return await attempt(server, call, fresh, deadline, [fresh, call.token]);
	} catch (error) {
		throw error instanceof Refused ? refusalOf(call, error) : error;
	}
}

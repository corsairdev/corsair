import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { SunoTool } from './tools';
import { withOurNames } from './tools';

const SUNO_MCP_BASE = 'https://api.suno.com';
const SUNO_MCP_PATH = '/mcp';
const PROTOCOL = '2025-06-18';

const TIMEOUT_MS = 20_000;
/**
 * Suno's waiting tools hold a request for up to 50 seconds. Agents' scripts often
 * have less than that, so a wait ends here and the caller looks again.
 */
export const WAIT_MS = 15_000;
const RPC_ID = 1;

// unknown in this file: JSON from Suno's server. Each operation checks the part
// it needs before it returns the reply.
export type SunoReply = Record<string, unknown>;
export type SunoImage = { data: string; mimeType: string };
export type SunoResult = { reply: SunoReply; images: SunoImage[] };

/**
 * For a call that changes something: how to find out whether it went through.
 * `done` is set when a part of it did.
 */
export type Change = { lookAt: string; done?: string } | { key: string };

const RECONNECT =
	'The Suno sign-in has ended. Connect Suno again, then repeat the call.';

/**
 * Nothing was changed: Suno or this plugin turned the call down before it ran.
 * Core gives a used approval back after a 4xx, so only such a case may use one.
 */
export function refused(
	status: number,
	message: string,
	waits?: Pick<ApiError, 'retryAfter'> & Partial<ApiError>,
): ApiError {
	return new ApiError(
		{ method: 'POST', url: SUNO_MCP_PATH },
		{
			url: SUNO_MCP_BASE + SUNO_MCP_PATH,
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
 * The change was sent and Suno did not confirm it. It has no status, so nobody
 * takes it for a fault that passes when the call is simply sent again.
 */
export class SunoUnconfirmedError extends Error {
	override readonly name = 'SunoUnconfirmedError';
	/** Core never runs such a call again, whatever an app's own error handler asks for. */
	readonly outcomeUnknown = true;
	readonly body: { error: { message: string } };
	constructor(change: Change, said?: string) {
		const next =
			'key' in change
				? `Repeat the same call with idempotency_key "${change.key}": Suno then returns what it already made and charges nothing twice.`
				: `Check ${change.lookAt} before you try again.`;
		const done = 'done' in change && change.done ? `${change.done} ` : '';
		// Our own sentences about a refusal start with its name already.
		const why = said?.startsWith('Suno ')
			? said
			: said
				? `Suno said: ${said}`
				: 'Suno did not confirm this.';
		const message = `${done}${why} ${next}`;
		super(message);
		this.body = { error: { message } };
	}
}

/** One line of Suno's own words, without addresses, short enough to be shown whole. */
function words(text: string): string {
	const line = withOurNames(text)
		.replace(/\b(?:https?|wss?):\/\/\S+/gi, '')
		.replace(/\s+/g, ' ')
		.trim();
	const short = line.length > 240 ? `${line.slice(0, 237)}...` : line;
	const sentence = short.charAt(0).toUpperCase() + short.slice(1);
	return /[.!?]$/.test(sentence) ? sentence : `${sentence}.`;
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
			'Suno is taking no more requests for now. Nothing was done. Wait a minute.',
			error as ApiError,
		);
	if (status !== undefined && status >= 400 && status < 500 && status !== 408)
		return refused(
			status,
			`Suno did not accept the request (${status}). Nothing was done.`,
		);
	return change
		? new SunoUnconfirmedError(change)
		: refused(503, 'Suno did not answer. Try again in a moment.');
}

/** The HTTP status behind each `code` of Suno's errors. */
const STATUS: Record<string, number> = {
	invalid_request: 400,
	unauthorized: 401,
	insufficient_credits: 402,
	forbidden: 403,
	feature_not_on_plan: 403,
	user_principal_required: 403,
	not_found: 404,
	conflict: 409,
	idempotency_key_reused: 409,
	not_ready: 409,
	rate_limited: 429,
	quota_exceeded: 429,
	concurrency_limit_exceeded: 429,
};
const SERVER_FAULT = /internal|unavailable|timeout|upstream|unknown|server/i;

const VISUALS =
	/^(?:image|video|visuals|sequence|characters)-(?!assemble|export)/;

/** What to do next, where Suno's own words don't say it or name its website's buttons. */
function advice(tool: SunoTool, code: string, reason: string): string {
	if (reason === 'upload_consent_required')
		return "Suno wants the account owner to accept its notice about uploads first, once: they upload any image or video on suno.com and press Accept. An agent can't do that for them.";
	if (reason === 'clip_not_unlocked')
		return "The video's song isn't unlocked for download. songs.unlockDownload with its song_id does that for one download credit. Ask the user first.";
	if (code === 'rate_limited') return 'Wait a few seconds and try again.';
	if (code !== 'insufficient_credits') return '';
	if (VISUALS.test(tool))
		return 'Visuals credits are separate from song credits. The user can buy them at suno.com/pricing/visuals.';
	return tool === 'audio-download'
		? ''
		: 'account.upgrade gives the page where the user gets more song credits.';
}

function toolFailure(tool: SunoTool, said: unknown, change?: Change): Error {
	const detail = isObject(said) ? said : {};
	const text = typeof detail.error === 'string' ? detail.error : said;
	const plain = typeof text === 'string' && text ? words(text) : '';
	const code = typeof detail.code === 'string' ? detail.code : '';
	const reason = typeof detail.reason === 'string' ? detail.reason : '';
	// Without a code it is the server's check of the arguments, made before the tool runs.
	const known = code
		? STATUS[code]
		: /argument|required|must|invalid|missing/i.test(plain)
			? 400
			: undefined;
	if (known === 401) return refused(401, RECONNECT);
	if (known === undefined && (!code || SERVER_FAULT.test(code)))
		return change
			? new SunoUnconfirmedError(change, plain)
			: refused(502, plain || 'Suno could not do this just now.');
	const next = advice(tool, code, reason);
	const wait = Number(detail.retry_after_seconds);
	return refused(
		known ?? 400,
		// Suno's sentence is left out where the advice says the same for our operations.
		reason === 'upload_consent_required' || reason === 'clip_not_unlocked'
			? next
			: [plain || 'Suno turned this down.', next].filter(Boolean).join(' '),
		wait > 0 ? { retryAfter: wait * 1000 } : undefined,
	);
}

/** An answer that is a refusal although it isn't marked as one, such as Suno's upload notice. */
const isRefusal = (reply: SunoReply): boolean =>
	typeof reply.error === 'string' &&
	typeof reply.code === 'string' &&
	!('id' in reply);

/** Core can't be stopped while it pauses after a 429, so a call with a time limit takes the 429. */
const NO_RETRY: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1_000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'retry-after' },
};

function send(
	accessToken: string,
	tool: SunoTool,
	args: Record<string, unknown>,
	rateLimitConfig?: RateLimitConfig,
) {
	const config: OpenAPIConfig = {
		BASE: SUNO_MCP_BASE,
		VERSION: PROTOCOL,
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: accessToken,
		TIMEOUT: TIMEOUT_MS,
		HEADERS: {
			Accept: 'application/json, text/event-stream',
			'MCP-Protocol-Version': PROTOCOL,
		},
	};
	// The server keeps no session, so one POST is the whole call.
	const options: ApiRequestOptions = {
		method: 'POST',
		url: SUNO_MCP_PATH,
		mediaType: 'application/json',
		body: {
			jsonrpc: '2.0',
			id: RPC_ID,
			method: 'tools/call',
			params: { name: tool, arguments: args },
		},
	};
	return request<unknown>(config, options, { rateLimitConfig });
}

function read(tool: SunoTool, body: unknown, change?: Change): SunoResult {
	const unreadable = () =>
		change
			? new SunoUnconfirmedError(change)
			: refused(502, 'Suno sent an answer that could not be read.');
	const message = rpcReply(body);
	if (!message) throw unreadable();
	if (isObject(message.error)) {
		const { code } = message.error;
		// The codes for a call that the server could not start.
		if (code === -32600 || code === -32601 || code === -32602)
			throw refused(
				400,
				`Suno's server did not accept the call (${code}). Nothing was done.`,
			);
		throw unreadable();
	}
	const { result } = message;
	if (!isObject(result)) throw unreadable();
	const blocks = Array.isArray(result.content)
		? result.content.filter(isObject)
		: [];
	// The answer is the first text. The ones after it are advice about Suno's own tools.
	const first = blocks.find((block) => block.type === 'text')?.text;
	const answer = isObject(result.structuredContent)
		? result.structuredContent
		: parse(first);
	if (result.isError === true) throw toolFailure(tool, answer ?? first, change);
	if (!isObject(answer)) throw unreadable();
	if (isRefusal(answer)) throw toolFailure(tool, answer, change);
	return {
		reply: answer,
		images: blocks.flatMap(({ type, data, mimeType }) =>
			type === 'image' && typeof data === 'string'
				? [{ data, mimeType: typeof mimeType === 'string' ? mimeType : '' }]
				: [],
		),
	};
}

/** A pause that ends early, and leaves no timer behind, when `until` does. */
const sleep = (ms: number, until?: AbortSignal) =>
	new Promise<void>((done) => {
		const timer = setTimeout(done, ms);
		until?.addEventListener(
			'abort',
			() => {
				clearTimeout(timer);
				done();
			},
			{ once: true },
		);
	});
// Suno refuses more than about 20 calls a second and says how long to wait, as a
// rule one second. It answers with a 200, so core's own retry doesn't see it.
const MAX_PAUSE_MS = 5_000;
const ATTEMPTS = 3;

/**
 * One call, sent again only when Suno refused it for coming too fast. `until` ends
 * the request or the pause it is in.
 */
async function run(
	accessToken: string,
	tool: SunoTool,
	args: Record<string, unknown>,
	change?: Change,
	until?: AbortSignal,
): Promise<SunoResult> {
	if (!accessToken) throw new AuthMissingError('suno', 'oauth_2');
	for (let attempt = 1; ; attempt++) {
		until?.throwIfAborted();
		const sending = send(accessToken, tool, args, until && NO_RETRY);
		const stop = () => sending.cancel();
		until?.addEventListener('abort', stop, { once: true });
		let body: unknown;
		try {
			body = await sending;
		} catch (error) {
			throw httpFailure(error, change);
		} finally {
			until?.removeEventListener('abort', stop);
		}
		try {
			return read(tool, body, change);
		} catch (error) {
			const pause = error instanceof ApiError ? error.retryAfter : undefined;
			if (!pause || pause > MAX_PAUSE_MS || attempt === ATTEMPTS) throw error;
			await sleep(pause, until);
		}
	}
}

/**
 * Runs one tool of Suno's MCP server. A change is sent once: when its outcome is
 * not clear, the error says how to find out.
 */
export const callSuno = (
	accessToken: string,
	tool: SunoTool,
	args: Record<string, unknown>,
	change?: Change,
): Promise<SunoResult> => run(accessToken, tool, args, change);

/** Runs a tool that waits for something to finish. Nothing when it hasn't in WAIT_MS. */
export async function waitForSuno(
	accessToken: string,
	tool: SunoTool,
	args: Record<string, unknown>,
): Promise<SunoReply | undefined> {
	const end = new AbortController();
	let timer: ReturnType<typeof setTimeout> | undefined;
	const late = new Promise<undefined>((done) => {
		timer = setTimeout(() => {
			done(undefined);
			end.abort();
		}, WAIT_MS);
	});
	try {
		return await Promise.race([
			run(accessToken, tool, args, undefined, end.signal).then(
				({ reply }) => reply,
			),
			late,
		]);
	} finally {
		clearTimeout(timer);
	}
}

const STORAGE = /^(?:[a-z0-9-]+\.)*(?:suno\.com|suno\.ai|amazonaws\.com)$/;
// A large file on a slow line. The user's script can end before this.
const UPLOAD_MS = 120_000;

function addressOf(url: unknown): URL | undefined {
	try {
		return new URL(String(url));
	} catch {
		return undefined;
	}
}

/** Sends the user's file to the address Suno gave for it, and nowhere else. */
export async function sendFile(url: unknown, init: RequestInit): Promise<void> {
	const failed = (why: string) =>
		refused(424, `The file did not reach Suno (${why}). Nothing was added.`);
	const target = addressOf(url);
	if (target?.protocol !== 'https:' || !STORAGE.test(target.hostname))
		throw failed('it gave no address for it');
	let response: Response;
	try {
		response = await fetch(target, {
			...init,
			redirect: 'error',
			signal: AbortSignal.timeout(UPLOAD_MS),
		});
	} catch {
		throw failed('no answer');
	}
	response.body?.cancel().catch(() => {});
	if (!response.ok) throw failed(String(response.status));
}

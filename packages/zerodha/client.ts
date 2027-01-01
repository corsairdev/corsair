import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

const KITE_MCP_BASE = 'https://mcp.kite.trade';
const KITE_MCP_PATH = '/mcp';

// From this revision on a call is one POST: no handshake and no session to keep.
const PROTOCOL = '2026-07-28';

const TIMEOUT_MS = 30_000;
const RPC_ID = 1;

export type KiteTool =
	| 'portfolio'
	| 'orders'
	| 'gtt'
	| 'alerts'
	| 'market'
	| 'mutual_funds'
	| 'session';

// unknown in this file: JSON from Kite's server. Each operation checks the part
// it needs before it returns the reply.
export type KiteReply = Record<string, unknown>;

/** For a call that changes something: where to see whether it went through. */
export type Change = { lookAt: string };

const RECONNECT =
	'The Kite sign-in has ended, as it does every morning around 6:00 IST. Connect Zerodha again, then repeat the call.';

/**
 * Nothing was changed: Kite or this plugin turned the call down before it ran.
 * Core gives a used approval back after a 4xx, so only such a case may use one.
 */
export function refused(
	status: number,
	message: string,
	waits?: ApiError,
): ApiError {
	return new ApiError(
		{ method: 'POST', url: KITE_MCP_PATH },
		{
			url: KITE_MCP_BASE + KITE_MCP_PATH,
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
 * The change was sent and Kite did not confirm it. It has no status, so nobody
 * takes it for a fault that passes when the call is sent again.
 */
export class ZerodhaUnconfirmedError extends Error {
	override readonly name = 'ZerodhaUnconfirmedError';
	readonly body: { error: { message: string } };
	constructor({ lookAt }: Change, said?: string) {
		const message = `${said ? `Kite said: ${said} ` : 'Kite did not confirm the change. '}Check ${lookAt} before you try again.`;
		super(message);
		this.body = { error: { message } };
	}
}

/** One line of Kite's own words, without addresses, short enough to be shown whole. */
function words(text: string): string {
	const line = text
		.replace(/\b(?:https?|wss?):\/\/\S+/gi, '')
		.replace(/\s+/g, ' ')
		.trim();
	const short = line.length > 120 ? `${line.slice(0, 117)}...` : line;
	return /[.!?]$/.test(short) ? short : `${short}.`;
}

function isObject(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parse(text: string): unknown {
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
			'Kite is taking no more requests for now. Nothing was done. Wait a minute.',
			error as ApiError,
		);
	if (status !== undefined && status >= 400 && status < 500 && status !== 408)
		return refused(
			status,
			`Kite did not accept the request (${status}). Nothing was done.`,
		);
	return change
		? new ZerodhaUnconfirmedError(change)
		: refused(503, 'Kite did not answer. Try again in a moment.');
}

// What Kite's server says before it sends anything on, so nothing was done.
const SIGNED_OUT =
	/re-authenticate|not logged into kite|^sign in |determine current session|invalid session id/i;
const NOT_SENT =
	/^(?:parameter '|trade approval failed|trigger_|uuids must|exactly one uuid|at least one uuid|uuid is required|browser approvals? (?:is|are) unavailable|order approval not found|too many order approvals|kite api failed to load order)/i;
const BAD_READ =
	/^(?:failed to parse|from_date must|query must|invalid query|invalid mode|instrument not found|no market data|option[_ ]chain|expiry must|underlying must|snapshot must|instrument catalog changed|unknown option)/i;

function toolFailure(
	text: string,
	structured: unknown,
	change?: Change,
): Error {
	if (SIGNED_OUT.test(text)) return refused(401, RECONNECT);
	if (/unable to refresh kite access/i.test(text))
		return refused(
			503,
			'Kite could not renew this sign-in just now. Nothing was done. Try again in a few minutes.',
		);
	if (
		NOT_SENT.test(text) ||
		(isObject(structured) && 'approval_error_code' in structured)
	)
		return refused(
			400,
			words(text.replace(/^trade approval failed \[[^\]]*\]: /i, '')),
		);
	if (change) return new ZerodhaUnconfirmedError(change, words(text));
	return refused(BAD_READ.test(text) ? 400 : 502, words(text));
}

/**
 * Runs one tool of Kite's MCP server and returns its structured answer. A change
 * is sent once: when its outcome is not clear, the error says where to look.
 */
export async function callKite(
	accessToken: string,
	tool: KiteTool,
	args: Record<string, unknown>,
	change?: Change,
): Promise<KiteReply> {
	if (!accessToken) throw new AuthMissingError('zerodha', 'oauth_2');
	const config: OpenAPIConfig = {
		BASE: KITE_MCP_BASE,
		VERSION: PROTOCOL,
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: accessToken,
		TIMEOUT: TIMEOUT_MS,
		HEADERS: {
			Accept: 'application/json, text/event-stream',
			'MCP-Protocol-Version': PROTOCOL,
			'Mcp-Method': 'tools/call',
			'Mcp-Name': tool,
		},
	};
	const options: ApiRequestOptions = {
		method: 'POST',
		url: KITE_MCP_PATH,
		mediaType: 'application/json',
		body: {
			jsonrpc: '2.0',
			id: RPC_ID,
			method: 'tools/call',
			params: {
				name: tool,
				arguments: args,
				_meta: {
					'io.modelcontextprotocol/protocolVersion': PROTOCOL,
					'io.modelcontextprotocol/clientInfo': {
						name: 'Corsair',
						version: '1.0.0',
					},
					// No forms here, so Kite sends the owner to its own approval page.
					'io.modelcontextprotocol/clientCapabilities': {},
				},
			},
		},
	};

	let body: unknown;
	try {
		body = await request<unknown>(config, options);
	} catch (error) {
		throw httpFailure(error, change);
	}
	const unreadable = () =>
		change
			? new ZerodhaUnconfirmedError(change)
			: refused(502, 'Kite sent an answer that could not be read.');

	const reply = rpcReply(body);
	if (!reply) throw unreadable();
	if (isObject(reply.error)) {
		const { code } = reply.error;
		// The codes for a call that the server could not start.
		if (code === -32600 || code === -32601 || code === -32602)
			throw refused(
				400,
				`Kite's server did not accept the call (${code}). Nothing was done.`,
			);
		throw unreadable();
	}
	const result = reply.result;
	if (!isObject(result)) throw unreadable();
	const text = Array.isArray(result.content)
		? result.content
				.filter(isObject)
				.map((part) => (typeof part.text === 'string' ? part.text : ''))
				.join(' ')
		: '';
	if (result.isError === true) {
		// Some failures come as an object that holds the sentence.
		const said = parse(text);
		throw toolFailure(
			isObject(said) && typeof said.error === 'string' ? said.error : text,
			result.structuredContent,
			change,
		);
	}
	const answer = isObject(result.structuredContent)
		? result.structuredContent
		: parse(text);
	if (Array.isArray(answer)) return { data: answer };
	if (!isObject(answer)) throw unreadable();
	return answer;
}

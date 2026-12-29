import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * A failed Magic Patterns tool call: a JSON-RPC error or a tool result with
 * `isError: true`. Magic Patterns puts a short sentence in the text ("Project
 * not found.", "MCP error -32602: Tool x not found"), which the error handlers
 * match on.
 */
export class MagicpatternsAPIError extends Error {
	constructor(
		message: string,
		public readonly code?: string,
	) {
		super(message);
		this.name = 'MagicpatternsAPIError';
	}
}

// Matches only corsair's "no DEK on this account" error
// (packages/corsair/core/auth/key-manager.ts: `No DEK found for account
// (tenant: "...", integration: "...")`). No dedicated error class exists for
// this state, so message matching is the only handle available; kept narrow on
// purpose so it can't accidentally swallow an unrelated failure.
const NO_DEK_ERROR_PATTERN = /no dek found/i;

/**
 * Safely reads the stored API key from the account key manager.
 *
 * `ctx.keys.get_api_key()` throws (rather than returning null) when the
 * account has no DEK at all, a valid state for accounts that only pass the key
 * through plugin options. That resolves to "no stored key"; anything else
 * thrown (decryption failure, database error) propagates.
 */
export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined>,
): Promise<string | undefined> {
	try {
		const value = await getter();
		return value ?? undefined;
	} catch (error) {
		if (error instanceof Error && NO_DEK_ERROR_PATTERN.test(error.message)) {
			return undefined;
		}
		throw error;
	}
}

/**
 * Magic Patterns' API is its hosted MCP server (Streamable HTTP), authorised
 * with `Authorization: Bearer mp_...`
 * (https://www.magicpatterns.com/docs/documentation/features/mcp-server/overview).
 * The server keeps sessions: a call without an `mcp-session-id` from
 * `initialize` is refused with "Server not initialized". Replies come as an
 * SSE stream that carries one JSON-RPC frame and then closes.
 */
export const MAGICPATTERNS_API_BASE = 'https://mcp.magicpatterns.com';

// No trailing slash: core would turn `/mcp/` into a different route.
export const MAGICPATTERNS_MCP_PATH = '/mcp';

const MCP_PROTOCOL_VERSION = '2025-06-18';

const CLIENT_INFO = { name: 'corsair-magicpatterns', version: '0.1.0' };

// Magic Patterns shows this name on the canvas as the agent that made a change.
const AGENT_NAME = 'corsair';

// Previews, type checks, image generation and shell commands take seconds to
// tens of seconds; core's 20 s default would abort calls still running.
const TOOL_TIMEOUT_MS = 120_000;
const HANDSHAKE_TIMEOUT_MS = 30_000;

// Provider error text is what tells an agent what to change ("Project not
// found.", "Missing osId. ..."), so it is kept, capped in length.
const MAX_ERROR_TEXT = 500;

// Magic Patterns keys are `mp_` plus letters and digits; any visible ASCII is
// allowed here so a format change on their side doesn't lock keys out.
const API_KEY_PATTERN = /^[\x21-\x7e]+$/;

// A session id is an opaque visible-ASCII token (MCP spec, Streamable HTTP).
const SESSION_ID_PATTERN = /^[\x21-\x7e]{1,256}$/;

type ContentBlock = {
	type?: string;
	text?: string;
	data?: string;
	mimeType?: string;
	uri?: string;
};

type JsonRpcReply = {
	jsonrpc?: string;
	id?: number | string | null;
	result?: {
		content?: ContentBlock[];
		// `unknown` is necessary because each structured tool returns its own result; the operation's output schema parses it.
		structuredContent?: unknown;
		isError?: boolean;
	};
	error?: {
		code?: number;
		message?: string;
	};
};

/** What a tool without a published output schema returns through Corsair. */
export type MagicpatternsTextResult = {
	text: string;
	images: Array<{ mimeType: string; byteLength: number }>;
};

// Magic Patterns' error text can repeat what the caller sent: a file path, a
// URL, an address ("No such file: <path>"). Two passes remove it, and the
// sentence around it stays, so the error handlers still match the text:
// - every string argument of the call that appears in the text is replaced,
//   which catches values with no recognisable shape (a path, a name);
// - patterns catch what has a shape: the rules of core's redactText, which
//   plugins can't import, plus `mp_` keys.
// Text is cut into chunks at whitespace, quotes and angle brackets, and each
// chunk is read once: links and addresses can't span those characters, and no
// pattern is retried over the rest of the text, so redaction stays linear.
const CHUNK = /[^\s"'<>]+/g;
const URL_START = /https?:\/\//i;

/** `https://x.com/a?sig=1` -> `https://x.com/a?[redacted]`; the whole query goes. */
function redactUrlQuery(chunk: string): string {
	const start = chunk.search(URL_START);
	if (start === -1) return chunk;
	const query = chunk.slice(start).search(/[?#]/);
	if (query === -1) return chunk;
	return `${chunk.slice(0, start + query)}?[redacted]`;
}

// Each part is bounded (RFC 5321 limits: 64-character local part, 63-character
// labels), so a long chunk with an `@` costs at most 64 steps per position.
const EMAIL =
	/[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9-]{1,63}(?:\.[A-Za-z0-9-]{1,63}){0,8}\.[A-Za-z]{2,63}/g;
// A value in quotes, also in JSON inside a text, where backslashes stand before its quotes.
// It ends at a quote with as many of them as the first one, not at a quote inside it,
// or where the text is cut off. A backslash at its end is there more than once.
const QUOTED = String.raw`(?<b>\\*)(?<q>["'])[^]*?(?:(?<!\\)(?:(?:\k<b>){2}\\\\)*\k<b>\k<q>|(?<!\\)(?!\k<b>)(?=\\*\k<q>)|$)`;
const NAMED_SECRET = new RegExp(
	String.raw`(?<![A-Za-z])(token|key|secret|password|passwd|authorization)(?:\\*["'])?\s*[=:]\s*(?:${QUOTED}\S*|(?:(?:bearer|basic)\s+)?\S+)|(?<![A-Za-z])(bearer|basic)\s+\S+`,
	'gi',
);
/** Each name the patterns look for, by itself. */
const NAMES = [
	'token',
	'key',
	'secret',
	'password',
	'passwd',
	'authorization',
	'bearer',
	'basic',
];
/** Replaced first, such a secret would break a name, and the patterns would miss the value behind it. */
const inName = (secret: string) =>
	NAMES.some((name) => name.includes(secret.toLowerCase()));
/** A secret as it stands in a text, also in JSON inside JSON. */
const forms = (secret: string) => {
	const all = [secret];
	while (all.length < 4) {
		all.push(JSON.stringify(all.at(-1)).slice(1, -1));
	}
	return all;
};
/**
 * Replaces all of the secrets in one pass. Where they overlap, one marker stands for all of them.
 * The marker counts as one too, so nothing is replaced inside it.
 * Not a RegExp: a long secret makes it too large, and the error then shows the secret.
 */
function withoutSecrets(text: string, secrets: readonly string[]): string {
	if (secrets.length === 0) return text;
	// For each place, where the longest one that begins there ends.
	const ends = new Uint32Array(text.length);
	for (const form of new Set(['[redacted]', ...secrets.flatMap(forms)])) {
		let at = form ? text.indexOf(form) : -1;
		while (at !== -1) {
			ends[at] = Math.max(ends[at] ?? 0, at + form.length);
			at = text.indexOf(form, at + form.length);
		}
	}
	let shown = '';
	let end = 0;
	for (const [at, last] of ends.entries()) {
		if (last === 0) continue;
		if (at >= end) shown += text.slice(end, at) + '[redacted]';
		end = Math.max(end, last);
	}
	return shown + text.slice(end);
}
const MP_KEY = /(?<![A-Za-z0-9])mp_[A-Za-z0-9_-]{6,}/g;
// A run of 32+ key characters with a letter and a digit in it; a long
// snake_case word such as an error code has no digit and is kept.
const LONG_RUN = /[A-Za-z0-9_-]{32,}/g;

// Shorter values (`web`, `app`, enum members) carry no customer data, and
// replacing them would blank out ordinary words in the sentence.
const MIN_ECHO_LENGTH = 4;
const MAX_ECHO_VALUES = 200;

/** The call's string arguments. */
// `unknown` is necessary because tool arguments are any JSON value.
function stringValues(value: unknown, found: Set<string>): Set<string> {
	if (found.size >= MAX_ECHO_VALUES) return found;
	if (typeof value === 'string') {
		if (value.length >= MIN_ECHO_LENGTH) found.add(value);
	} else if (Array.isArray(value)) {
		for (const item of value) stringValues(item, found);
	} else if (typeof value === 'object' && value !== null) {
		for (const item of Object.values(value)) stringValues(item, found);
	}
	return found;
}

/**
 * Replaces the call's own argument values, then addresses, URL query strings
 * and key-like values, in provider text.
 */
export function redactProviderText(
	text: string,
	// `unknown` is necessary because tool arguments are any JSON value.
	args?: Record<string, unknown>,
): string {
	const values = [...stringValues(args, new Set())];
	const redacted = withoutSecrets(
		text,
		values.filter((value) => !inName(value)),
	)
		.replace(CHUNK, (chunk) => {
			const linkless = redactUrlQuery(chunk);
			// Only a chunk with an `@` can hold an address.
			return linkless.includes('@')
				? linkless.replace(EMAIL, '[email]')
				: linkless;
		})
		.replace(
			NAMED_SECRET,
			(_match, name?: string, _b?: string, _q?: string, scheme?: string) =>
				`${name ?? scheme} [redacted]`,
		)
		.replace(MP_KEY, '[redacted]')
		.replace(LONG_RUN, (run) =>
			/\d/.test(run) && /[A-Za-z]/.test(run) ? '[redacted]' : run,
		);
	return withoutSecrets(redacted, values.filter(inName));
}

/** Provider error text, redacted, on one line and capped in length. */
function describe(
	text: string | undefined,
	fallback: string,
	// `unknown` is necessary because tool arguments are any JSON value.
	args?: Record<string, unknown>,
): string {
	const detail = redactProviderText(text ?? '', args)
		.replace(/\s+/g, ' ')
		.trim()
		.slice(0, MAX_ERROR_TEXT);
	return detail || fallback;
}

/**
 * The Streamable HTTP transport may answer with one JSON document or with an
 * SSE stream that carries the same JSON-RPC frames as `data:` events. Magic
 * Patterns sends SSE; plain JSON is read too so a server change can't break calls.
 */
// `unknown` is necessary because the body is whatever the transport returned (parsed JSON or SSE text).
function readReply(body: unknown, id: number): JsonRpcReply {
	if (typeof body === 'string') {
		for (const frame of body.split(/\r?\n\r?\n/)) {
			const data = frame
				.split(/\r?\n/)
				.filter((line) => line.startsWith('data:'))
				.map((line) => line.slice(5).trim())
				.join('\n');
			if (!data) continue;
			try {
				const parsed = JSON.parse(data) as JsonRpcReply;
				// A frame with a matching id, or the server's own error reply
				// (which carries id null when it couldn't read the request).
				if (parsed.id === id || (parsed.id === null && parsed.error)) {
					return parsed;
				}
			} catch {
				// Not a JSON-RPC frame (a comment or keep-alive); keep reading.
			}
		}
		throw new MagicpatternsAPIError(
			'Magic Patterns returned an unreadable MCP response',
		);
	}
	if (typeof body !== 'object' || body === null || Array.isArray(body)) {
		throw new MagicpatternsAPIError(
			'Magic Patterns returned an unreadable MCP response',
		);
	}
	return body as JsonRpcReply;
}

function rpcError(
	reply: JsonRpcReply,
	// `unknown` is necessary because tool arguments are any JSON value.
	args?: Record<string, unknown>,
): MagicpatternsAPIError | undefined {
	if (!reply.error) return undefined;
	return new MagicpatternsAPIError(
		describe(reply.error.message, 'Magic Patterns MCP request failed', args),
		typeof reply.error.code === 'number' ? String(reply.error.code) : undefined,
	);
}

/**
 * `session` is set on every request after `initialize`: it carries the
 * negotiated protocol version always, and the session id when the server gave
 * one (a stateless server gives none).
 */
function config(
	apiKey: string,
	timeout: number,
	session?: { id?: string },
): OpenAPIConfig {
	return {
		BASE: MAGICPATTERNS_API_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TIMEOUT: timeout,
		HEADERS: {
			// Streamable HTTP clients must accept both forms of reply.
			Accept: 'application/json, text/event-stream',
			Authorization: `Bearer ${apiKey}`,
			'x-mp-agent-name': AGENT_NAME,
			...(session ? { 'mcp-protocol-version': MCP_PROTOCOL_VERSION } : {}),
			...(session?.id ? { 'mcp-session-id': session.id } : {}),
		},
	};
}

// `unknown` is necessary because the JSON-RPC body differs per method.
function rpc(body: Record<string, unknown>): ApiRequestOptions {
	return {
		method: 'POST',
		url: MAGICPATTERNS_MCP_PATH,
		body: { jsonrpc: '2.0', ...body },
		mediaType: 'application/json',
	};
}

let nextRequestId = 1;

/**
 * Opens an MCP session: `initialize`, whose reply names the session in the
 * `mcp-session-id` header, then the `notifications/initialized`
 * acknowledgement. Returns undefined if the server answers without a session
 * (a stateless server), which the tool call then works without.
 */
async function openSession(apiKey: string): Promise<string | undefined> {
	const id = nextRequestId++;
	// With `responseHeader`, core returns the header's value when present and
	// the reply body otherwise.
	const answer = await request<unknown>(config(apiKey, HANDSHAKE_TIMEOUT_MS), {
		...rpc({
			id,
			method: 'initialize',
			params: {
				protocolVersion: MCP_PROTOCOL_VERSION,
				capabilities: {},
				clientInfo: CLIENT_INFO,
			},
		}),
		responseHeader: 'mcp-session-id',
	});
	let sessionId: string | undefined;
	if (typeof answer === 'string' && SESSION_ID_PATTERN.test(answer)) {
		sessionId = answer;
	} else {
		// No session header: the body is the initialize reply.
		const error = rpcError(readReply(answer, id));
		if (error) throw error;
	}
	await request<unknown>(
		config(apiKey, HANDSHAKE_TIMEOUT_MS, { id: sessionId }),
		rpc({ method: 'notifications/initialized' }),
	);
	return sessionId;
}

/**
 * Turns MCP content blocks into the text result: text blocks (and the URIs of
 * linked resources) joined in order, and each attached picture's type and
 * size. The picture bytes are left out: Magic Patterns gives every picture's
 * CDN URL in the text, and base64 PNGs of ~100 KB would fill an agent's context.
 */
export function toTextResult(
	content: ContentBlock[] | undefined,
): MagicpatternsTextResult {
	const parts: string[] = [];
	const images: MagicpatternsTextResult['images'] = [];
	for (const block of content ?? []) {
		if (block.type === 'text') {
			// A text block without a string is malformed; skipping it would turn
			// a broken reply into an empty success.
			if (typeof block.text !== 'string') {
				throw new MagicpatternsAPIError(
					'Magic Patterns returned a text block without text',
				);
			}
			parts.push(block.text);
		} else if (block.type === 'image') {
			if (typeof block.data !== 'string') {
				throw new MagicpatternsAPIError(
					'Magic Patterns returned an image block without data',
				);
			}
			images.push({
				mimeType: typeof block.mimeType === 'string' ? block.mimeType : '',
				// base64: 4 characters carry 3 bytes, less the padding.
				byteLength:
					Math.floor((block.data.length * 3) / 4) -
					(block.data.match(/=+$/)?.[0].length ?? 0),
			});
		} else if (
			block.type === 'resource_link' &&
			typeof block.uri === 'string'
		) {
			parts.push(block.uri);
		}
	}
	return { text: parts.join('\n\n'), images };
}

/**
 * Calls one Magic Patterns MCP tool. Returns the tool's `structuredContent`
 * when `structured` (tools that publish an output schema), otherwise the text
 * result. A JSON-RPC error or an `isError` result throws MagicpatternsAPIError
 * with Magic Patterns' text; an HTTP failure (401 bad key, 429 rate limit)
 * throws core's ApiError, with the tool arguments removed from it.
 */
export async function callMagicpatternsTool(
	tool: string,
	// `unknown` is necessary because arguments differ per tool; each was validated by its input schema.
	args: Record<string, unknown>,
	apiKey: string,
	structured: boolean,
): Promise<unknown> {
	// Defense in depth: keyBuilder already throws AuthMissingError before an
	// empty key reaches the client.
	if (apiKey.length === 0) {
		throw new AuthMissingError('magicpatterns', 'api_key');
	}
	// A key with a space, newline or other character a header can't carry
	// would make fetch throw an error that quotes the header value, key included.
	if (!API_KEY_PATTERN.test(apiKey)) {
		throw new MagicpatternsAPIError(
			'The Magic Patterns API key contains characters an API key cannot have',
			'invalid_api_key',
		);
	}

	// `unknown` is necessary because the body is untrusted until readReply narrows it.
	let body: unknown;
	const id = nextRequestId++;
	try {
		const sessionId = await openSession(apiKey);
		body = await request<unknown>(
			config(apiKey, TOOL_TIMEOUT_MS, { id: sessionId }),
			rpc({
				id,
				method: 'tools/call',
				params: { name: tool, arguments: args },
			}),
		);
	} catch (error) {
		if (error instanceof ApiError) throw withoutRequestData(error);
		throw error;
	}

	const reply = readReply(body, id);
	const error = rpcError(reply, args);
	if (error) throw error;
	const result = reply.result;
	if (!result) {
		throw new MagicpatternsAPIError('Magic Patterns returned no tool result');
	}
	if (result.isError) {
		const text = toTextResult(result.content).text;
		const message = describe(text, 'Magic Patterns tool call failed', args);
		// "MCP error -32602: Tool x not found" keeps its JSON-RPC code.
		const code = message.match(/^MCP error (-?\d+):/)?.[1];
		throw new MagicpatternsAPIError(message, code);
	}
	if (!structured) {
		// A text tool always answers with a content array (possibly empty); a
		// reply without one is malformed, not an empty result.
		if (!Array.isArray(result.content)) {
			throw new MagicpatternsAPIError(
				'Magic Patterns returned no tool content',
			);
		}
		return toTextResult(result.content);
	}
	if (result.structuredContent === undefined) {
		// The tool publishes an output schema, so a success carries
		// structuredContent; a reply without it is malformed.
		throw new MagicpatternsAPIError(
			'Magic Patterns returned no structured result',
		);
	}
	return result.structuredContent;
}

const REDACTED = '[REDACTED]';

/**
 * Core keeps the sent body on `ApiError.request`. Here that body holds the
 * tool arguments (file contents, prompts, shell commands), so the error is
 * rebuilt without it, keeping the status, message and rate-limit fields the
 * error handlers and core's retries read.
 */
function withoutRequestData(error: ApiError): ApiError {
	return new ApiError(
		{
			...error.request,
			body: error.request.body === undefined ? undefined : REDACTED,
		},
		{
			url: error.url,
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: error.body,
		},
		error.message,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

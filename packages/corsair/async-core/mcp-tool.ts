import { createHash } from 'node:crypto';
import { PermissionRequiredError } from '../core/permissions/errors/permission-required';
import type {
	ProviderApprovalAnswer,
	ProviderApprovalChoice,
	ProviderApprovalRequest,
} from '../core/permissions/errors/provider-approval';
import { ProviderApprovalRequiredError } from '../core/permissions/errors/provider-approval';
import { ApiError } from './ApiError';

/**
 * Tool calls to a remote MCP server that keeps no session (protocol
 * 2026-07-28, "Streamable HTTP"): one POST per call, everything about the client
 * in the request, and an answer as JSON or as one event stream. When the server
 * wants the person's approval it answers `input_required` and runs nothing; see
 * ProviderApprovalRequiredError.
 */
const PROTOCOL_VERSION = '2026-07-28';
const DEFAULT_TIMEOUT_MS = 60_000;
const MAX_ERROR_TEXT = 500;

export type McpToolCall = {
	url: string;
	token: string;
	tool: string;
	// unknown: each tool has its own arguments; the caller builds them.
	args: Record<string, unknown>;
	/** The name the server shows the person when it asks for approval. */
	clientName?: string;
	/** The person's answers so far, oldest first; those to another call are left out. */
	answers?: ProviderApprovalAnswer[];
	timeoutMs?: number;
};

type Block = { type?: string; text?: string };
type ErrorInfo = {
	code?: number;
	status?: string;
	message?: string;
	details?: { reason?: string }[];
};
type ToolResult = {
	resultType?: string;
	isError?: boolean;
	content?: Block[];
	// unknown: the tool's own answer; the caller knows its shape.
	structuredContent?: unknown;
	inputRequests?: Record<
		string,
		{
			method?: string;
			params?: {
				mode?: string;
				message?: string;
				requestedSchema?: { properties?: Record<string, ChoiceField> };
			};
		}
	>;
	requestState?: string;
	_meta?: Record<string, unknown>;
};
type ChoiceField = {
	title?: string;
	enum?: string[];
	enumNames?: string[];
	oneOf?: { const?: string; title?: string }[];
};
type Reply = {
	id?: number | string | null;
	result?: ToolResult;
	error?: { code?: number; message?: string };
};

const REQUEST_ID = 1;

/** The server binds an approval to the exact arguments, so an answer goes only to the call it is for. */
const argsHash = (args: Record<string, unknown>) =>
	createHash('sha256').update(JSON.stringify(args)).digest('hex');

export async function callMcpTool<T>(call: McpToolCall): Promise<T> {
	const hash = argsHash(call.args);
	const answers = (call.answers ?? []).filter(
		({ resume }) => resume.tool === call.tool && resume.args === hash,
	);
	const result = await postWithAnswers(call, answers);

	if (result.resultType === 'input_required') {
		throw new ProviderApprovalRequiredError(approvalRequest(call, result));
	}
	if (result.isError) throw toolError(call, result);
	return answerOf<T>(result);
}

/** A refusal that is about the person's answer, not about the call. */
const ANSWER_REFUSED =
	/inputResponses|requestState|elicitation|confirmation|approval/i;
const refusesAnswer = (error: unknown) =>
	error instanceof ApiError &&
	error.status === 400 &&
	ANSWER_REFUSED.test(error.message);

/**
 * A server refuses an answer it no longer takes, such as an expired one, as a
 * wrong request, and nothing has run. The call then goes without it, so the
 * server can ask again. Once only: asking the person a third time wouldn't help.
 */
async function postWithAnswers(
	call: McpToolCall,
	answers: ProviderApprovalAnswer[],
): Promise<ToolResult> {
	if (answers.length !== 1) return post(call, answers);
	try {
		const result = await post(call, answers);
		if (!result.isError || !refusesAnswer(toolError(call, result)))
			return result;
	} catch (error) {
		if (!refusesAnswer(error)) throw error;
	}
	return post(call, []);
}

/** What a call needs of the context core hands an endpoint. */
export type McpCaller = {
	key: string;
	_refreshAuth?: () => Promise<string>;
	approvalAnswers?: ProviderApprovalAnswer[];
};

/**
 * callMcpTool with an endpoint's own token and approval. A token the server
 * refuses is refreshed once: a 401 comes before the tool runs, so a write is
 * not repeated.
 */
export async function callMcpToolAs<T>(
	caller: McpCaller,
	call: Omit<McpToolCall, 'token' | 'answers'>,
): Promise<T> {
	const run = (token: string) =>
		callMcpTool<T>({ ...call, token, answers: caller.approvalAnswers });
	try {
		return await run(caller.key);
	} catch (error) {
		const refused = error instanceof ApiError && error.status === 401;
		if (!refused || !caller._refreshAuth) throw error;
		return run(await caller._refreshAuth());
	}
}

async function post(
	call: McpToolCall,
	answers: ProviderApprovalAnswer[],
): Promise<ToolResult> {
	const last = answers.at(-1);
	const body = JSON.stringify({
		jsonrpc: '2.0',
		id: REQUEST_ID,
		method: 'tools/call',
		params: {
			name: call.tool,
			arguments: call.args,
			// The state of the last question, with the answers to every one so far.
			...(last
				? {
						requestState: last.resume.state,
						inputResponses: Object.fromEntries(
							answers.map(({ resume, choice }) => [
								resume.key,
								{
									action: 'accept',
									content: { [resume.field as string]: choice },
								},
							]),
						),
					}
				: {}),
			_meta: {
				'io.modelcontextprotocol/protocolVersion': PROTOCOL_VERSION,
				'io.modelcontextprotocol/clientInfo': {
					name: call.clientName ?? 'Corsair',
					version: '1.0.0',
				},
				'io.modelcontextprotocol/clientCapabilities': {
					elicitation: { form: {} },
				},
			},
		},
	});

	let response: Response;
	let text: string;
	try {
		response = await fetch(call.url, {
			method: 'POST',
			headers: {
				Authorization: `Bearer ${call.token}`,
				'Content-Type': 'application/json',
				Accept: 'application/json, text/event-stream',
				'MCP-Protocol-Version': PROTOCOL_VERSION,
			},
			body,
			signal: AbortSignal.timeout(call.timeoutMs ?? DEFAULT_TIMEOUT_MS),
		});
		if (isEventStream(response))
			return unwrap(call, await readEvents(response));
		text = await response.text();
	} catch (error) {
		if (error instanceof ApiError) throw error;
		// It may have run: no answer came back to say.
		const timedOut = error instanceof Error && error.name === 'TimeoutError';
		throw failure(
			call,
			timedOut ? 504 : 502,
			timedOut
				? `${call.tool} did not answer in time.`
				: `Could not reach the server for ${call.tool}.`,
		);
	}

	const reply = parse(text);
	if (!response.ok) {
		throw failure(
			call,
			response.status,
			reply?.error?.message ?? `${call.tool} failed: HTTP ${response.status}`,
			response.headers.get('retry-after'),
		);
	}
	if (!reply) {
		throw failure(
			call,
			502,
			`${call.tool} answered with something unreadable.`,
		);
	}
	return unwrap(call, reply);
}

const isEventStream = (response: Response) =>
	response.ok &&
	(response.headers.get('content-type') ?? '').includes('text/event-stream');

function parse(text: string): Reply | undefined {
	try {
		const value: unknown = JSON.parse(text);
		// Google answers an HTTP error with a list of one error.
		const reply = Array.isArray(value) ? value[0] : value;
		return reply && typeof reply === 'object' ? (reply as Reply) : undefined;
	} catch {
		return undefined;
	}
}

const FRAME_END = /\r?\n\r?\n/;

function readFrame(frame: string): Reply | undefined {
	const data = frame
		.split(/\r?\n/)
		.filter((line) => line.startsWith('data:'))
		.map((line) => line.slice(5).trimStart())
		.join('\n');
	const reply = data ? parse(data) : undefined;
	return reply && (reply.result || reply.error) ? reply : undefined;
}

/** The frame that answers the call. The server may keep the stream open after it, so it isn't read to its end. */
async function readEvents(response: Response): Promise<Reply | undefined> {
	const reader = response.body?.getReader();
	if (!reader) return undefined;
	const decoder = new TextDecoder();
	// Joined only when a frame ends: a large answer comes in hundreds of chunks.
	let pieces: string[] = [];
	try {
		for (;;) {
			const { done, value } = await reader.read();
			const chunk = decoder.decode(value, { stream: !done });
			// A frame's end can fall between two chunks.
			const tail = pieces.at(-1)?.slice(-3) ?? '';
			pieces.push(chunk);
			if (!done && !FRAME_END.test(tail + chunk)) continue;
			const frames = pieces.join('').split(FRAME_END);
			pieces = done ? [] : [frames.pop() ?? ''];
			for (const frame of frames) {
				const reply = readFrame(frame);
				if (reply) return reply;
			}
			if (done) return undefined;
		}
	} finally {
		reader.cancel().catch(() => undefined);
	}
}

function unwrap(call: McpToolCall, reply: Reply | undefined): ToolResult {
	if (reply?.error) {
		const { code, message } = reply.error;
		// -32603 is the server's own fault; the rest say the request was wrong.
		throw failure(
			call,
			code === -32603 ? 500 : 400,
			message ?? `${call.tool} was refused.`,
		);
	}
	if (!reply?.result) {
		throw failure(call, 502, `${call.tool} sent no answer.`);
	}
	return reply.result;
}

function answerOf<T>(result: ToolResult): T {
	if (result.structuredContent !== undefined)
		return result.structuredContent as T;
	const text = result.content?.find((b) => b.type === 'text')?.text;
	if (!text) return {} as T;
	try {
		return JSON.parse(text) as T;
	} catch {
		return { text } as T;
	}
}

function approvalRequest(
	call: McpToolCall,
	result: ToolResult,
): ProviderApprovalRequest {
	const entry = Object.entries(result.inputRequests ?? {}).find(
		([, r]) => r?.method === 'elicitation/create' && r.params?.mode === 'form',
	);
	const params = entry?.[1].params;
	const [field, schema] =
		Object.entries(params?.requestedSchema?.properties ?? {})[0] ?? [];
	const choices: ProviderApprovalChoice[] = schema?.enum
		? schema.enum.map((value, i) => ({
				value,
				label: schema.enumNames?.[i] ?? value,
			}))
		: (schema?.oneOf ?? []).flatMap((o) =>
				o.const ? [{ value: o.const, label: o.title ?? o.const }] : [],
			);
	if (!entry || !field || choices.length === 0) {
		throw failure(
			call,
			400,
			`${call.tool} asks for something other than an approval, which can't be answered here.`,
		);
	}
	return {
		message: params?.message ?? '',
		question: schema?.title ?? 'Allow this action?',
		choices,
		resume: {
			tool: call.tool,
			args: argsHash(call.args),
			key: entry[0],
			field,
			state: result.requestState ?? '',
		},
	};
}

const DECLINED = /declined the confirmation request/i;
const SERVER_FAULT =
	/\b(internal error|unavailable|deadline exceeded|timed? ?out)\b/i;
const OVER_LIMIT =
	/\b(quota|rate limit|too many requests|resource_exhausted)\b/i;
const NOT_THERE = /\bnot found\b/i;

function toolError(call: McpToolCall, result: ToolResult): Error {
	const text = (result.content ?? [])
		.flatMap((b) => (b.type === 'text' && b.text ? [b.text] : []))
		.join(' ');
	// Google adds the structured error only for some services and accounts.
	const info = result._meta?.['google.com/error'] as ErrorInfo | undefined;
	const message = text || info?.message || `${call.tool} failed.`;
	const reason = info?.details?.find((d) => d.reason)?.reason;
	if (reason === 'UserDeniedAction' || DECLINED.test(message)) {
		return new PermissionRequiredError(message, 'denied');
	}
	const status = info?.code
		? info.code
		: OVER_LIMIT.test(message)
			? 429
			: SERVER_FAULT.test(message)
				? 500
				: NOT_THERE.test(message)
					? 404
					: 400;
	return failure(call, status, message);
}

function failure(
	call: McpToolCall,
	status: number,
	message: string,
	retryAfter?: string | null,
): ApiError {
	const shown = message.replace(/\s+/g, ' ').trim().slice(0, MAX_ERROR_TEXT);
	const seconds = Number(retryAfter);
	return new ApiError(
		{ method: 'POST', url: call.url },
		{
			url: call.url,
			ok: false,
			status,
			statusText: '',
			body: { error: { message: shown } },
		},
		shown,
		retryAfter && Number.isFinite(seconds)
			? { retryAfter: seconds * 1000 }
			: undefined,
	);
}

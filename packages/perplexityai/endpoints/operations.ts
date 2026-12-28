import type { CorsairEndpoint } from 'corsair/core';
import { asRecord, logEventFromContext } from 'corsair/core';
import type {
	ApiRequestOptions,
	BinaryResponse,
	FileInput,
} from 'corsair/http';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import {
	DEFAULT_TIMEOUT_MS,
	isSpentQuota,
	LONG_TIMEOUT_MS,
	sendPerplexityAiRequest,
} from '../client';
import type { PerplexityAiContext } from '../index';
import { agentAnswer, withDefaults } from './answer';
import type {
	PerplexityAiOperationId,
	PerplexityAiOperationInputs,
	PerplexityAiOperationOutputs,
} from './generated/operation-types';
import type { PerplexityAiOperation } from './manifest';
import { perplexityAiOperation } from './manifest';
import { inputSchema, outputSchema } from './openapi-schema';

export type PerplexityAiOperationEndpoint<Id extends PerplexityAiOperationId> =
	CorsairEndpoint<
		PerplexityAiContext,
		PerplexityAiOperationInputs[Id],
		PerplexityAiOperationOutputs[Id]
	>;

type AgentRun = PerplexityAiOperationOutputs['agent.get'];

/** Perplexity takes batch files up to 200 MB; skill bundles are smaller. */
const MAX_UPLOAD_BYTES = 200 * 1024 * 1024;

/**
 * The largest file returned whole. A host that keeps files (Hub) sets its own,
 * smaller limit and hands out a file id above it.
 */
const MAX_DOWNLOAD_BYTES = 25 * 1024 * 1024;

/**
 * Operations on what an organization keeps at Perplexity (answers, monitors,
 * skills, files). On Corsair's shared key those would be everybody's, so
 * managed pricing never runs them, whatever Hub has a price for.
 */
const STORED = /^(?:agent|monitors|skills|batches|files)\./;

/**
 * Operations Perplexity runs for an API key only. With a sign-in it answers
 * "add credits", whatever the balance is (tested on every route, 2026-12-28).
 */
const KEY_ONLY = /^(?:monitors|skills|files|batches|models|orchestrator)\./;

/** What really stops a sign-in there. The call is still made, so it works on the day Perplexity allows it. */
function keyOnlyRefusal(
	id: string,
	authType: string | undefined,
	error: unknown,
) {
	if (authType !== 'managed' || !KEY_ONLY.test(id)) return undefined;
	if (!(error instanceof Error) || !isSpentQuota(error)) return undefined;
	return new Error(
		`perplexityai: Perplexity runs ${id} only with an API key, not with a sign-in. To use it, connect Perplexity with a key from https://console.perplexity.ai/project/keys. Adding credits doesn't help.`,
	);
}

/** Answers and files can take minutes. Cut off early, an answer is lost and still billed. */
const LONG_CALL = new Set([
	'agent.ask',
	'agent.create',
	'orchestrator.createChatCompletion',
	'agent.downloadFile',
	'files.upload',
	'files.download',
	'skills.create',
	'skills.update',
]);

/** How long to wait for an operation. context.fetch takes its own limit, so the call outlasts it. */
export function timeoutFor(id: string, input: Record<string, unknown>): number {
	if (LONG_CALL.has(id)) return LONG_TIMEOUT_MS;
	const own = id === 'context.fetch' ? Number(input.timeout_ms ?? 0) : 0;
	return Math.max(DEFAULT_TIMEOUT_MS, own + 10_000);
}

/** Each path value fills exactly one path segment, so `../monitors` can't reach another route. */
export function encodePerplexityAiPathValue(
	name: string,
	raw: unknown,
): string {
	const value = String(raw);
	if (value === '' || value === '.' || value === '..') {
		throw new Error(`Invalid Perplexity path value: ${name}`);
	}
	return encodeURIComponent(value);
}

// The values here are `unknown` on purpose: they come from input that
// inputSchema(id) has already validated, and their types differ per operation
// (generated/operation-types.ts holds them). This builder only places each
// value where Perplexity reads it; it never inspects one.
async function requestOptions(
	operation: PerplexityAiOperation,
	input: Record<string, unknown>,
): Promise<ApiRequestOptions> {
	const query: Record<string, unknown> = {};
	const body: Record<string, unknown> = {};
	const formData: Record<string, unknown> = {};
	const headers: Record<string, string> = {};
	let url = operation.path;
	for (const [field, location, wire] of operation.fields) {
		const value = input[field];
		if (value === undefined) continue;
		switch (location) {
			case 'path':
				url = url.replace(`{${wire}}`, () =>
					encodePerplexityAiPathValue(wire, value),
				);
				break;
			case 'query':
				query[wire] = value;
				break;
			case 'header':
				headers[wire] = String(value);
				break;
			case 'body':
				body[wire] = value;
				break;
			case 'form':
				formData[wire] =
					wire === 'file'
						? (
								await resolveFileInput(value as FileInput, {
									maxBytes: MAX_UPLOAD_BYTES,
								})
							).file
						: String(value);
				break;
		}
	}
	return {
		method: operation.method,
		url,
		query,
		...(Object.keys(headers).length ? { headers } : {}),
		...(operation.response === 'file' ? { responseType: 'binary' } : {}),
		...(operation.request === 'json'
			? { body, mediaType: 'application/json; charset=utf-8' }
			: {}),
		// No Content-Type here: fetch writes the multipart boundary.
		...(operation.request === 'multipart' ? { formData } : {}),
	};
}

const SECRET_FIELD = /^(?:authorization|headers|secret)$/;

/** Credentials a call carries for others (an MCP server's, a webhook's secret), so no error repeats them. */
// `unknown` because it walks validated input of any operation's shape.
export function carriedSecrets(value: unknown, secret = false): string[] {
	if (typeof value === 'string') return secret && value ? [value] : [];
	if (typeof value !== 'object' || value === null) return [];
	return Object.entries(value).flatMap(([key, inner]) =>
		carriedSecrets(inner, secret || SECRET_FIELD.test(key)),
	);
}

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
	keys?: readonly string[];
	errors?: readonly (readonly Issue[])[];
};

/** For a value that fits no variant, the issues of the variant it came closest to. */
function closestIssues(issue: Issue): Issue[] {
	const [closest] = [...(issue.errors ?? [])].sort(
		(a, b) => a.length - b.length,
	);
	if (issue.code !== 'invalid_union' || !closest?.length) return [issue];
	return closest
		.flatMap(closestIssues)
		.map((inner) => ({ ...inner, path: [...issue.path, ...inner.path] }));
}

/** A field name or list index; anything else is a caller's own key. */
const NAMED_SEGMENT = /^(?:\d+|[a-z][a-z0-9_]*)$/;

/** Maps whose keys are the caller's own: in what is sent, then in what comes back. */
const MAPS = new Set([
	'metadata',
	'headers',
	'questions',
	'criteria',
	'instructions',
	'parameters',
	'filters',
	'state',
	'schema',
	'input_schema',
	'output_schema',
	'tool_choice',
	'answers',
	'probabilities',
	'attributes',
	'legend',
]);

/** Where an issue is. A path stops at a map or at the first key that isn't a field name: those are the caller's words. */
export function issueLocation(path: readonly PropertyKey[]): string {
	const kept: string[] = [];
	for (const segment of path) {
		const text = String(segment);
		if (!NAMED_SEGMENT.test(text)) break;
		kept.push(text);
		if (MAPS.has(text)) break;
	}
	return kept.join('.') || 'input';
}

/** The fields that failed, without quoting what was sent. */
export function describeIssues(id: string, issues: readonly Issue[]): string {
	return issues
		.flatMap(closestIssues)
		.slice(0, 5)
		.map((issue) => {
			const where = issueLocation(issue.path);
			if (issue.code !== 'unrecognized_keys')
				return `${where}: ${issue.message}`;
			const count = issue.keys?.length ?? 1;
			const unknown = `${count} unknown field${count === 1 ? '' : 's'}`;
			if (issue.path.length) return `${where}: ${unknown}`;
			const accepted = Object.keys(
				perplexityAiOperation(id).input.properties ?? {},
			);
			return `${unknown}; ${id} takes ${accepted.join(', ') || 'no fields'}`;
		})
		.join('; ');
}

/** The operations that only search and read, whatever they are given. */
const READING = new Set(['agent.ask', 'agent.research']);

/** What they leave out, and where it is: said by name, since the schema alone only says "invalid". */
export function readingRefusal(
	id: string,
	input: Record<string, unknown>,
): string | undefined {
	if (!READING.has(id)) return undefined;
	const { effort, tools, input: said } = input;
	const level = typeof effort === 'string' ? effort.split('@')[0] : undefined;
	if (id === 'agent.ask' && level === 'medium')
		return 'perplexityai: agent.ask answers in seconds, and effort medium can take minutes. Use agent.research for that: it comes back at once and agent.getAnswer reads the report.';
	const acting = ['skills', 'profile', 'multi_agent'].filter(
		(field) => input[field] !== undefined,
	);
	for (const item of Array.isArray(said) ? said : []) {
		if (asRecord(item)?.type === 'mcp_approval_response')
			acting.push('an MCP approval');
	}
	if (level && /^(?:high|xhigh|ultra)$/.test(level))
		acting.push(`effort ${level}`);
	for (const tool of Array.isArray(tools) ? tools : []) {
		const type = asRecord(tool)?.type;
		if (
			type === 'browser' ||
			type === 'sandbox' ||
			type === 'connector' ||
			type === 'mcp' ||
			type === 'programmatic_tool_calling'
		)
			acting.push(`the ${type} tool`);
		const namespaces = asRecord(tool)?.namespaces;
		if (
			Array.isArray(namespaces) &&
			namespaces.some((n) => asRecord(n)?.permission === 'read_write')
		)
			acting.push('file_search with read_write');
	}
	if (acting.length === 0) return undefined;
	return `perplexityai: ${id} only searches and reads the web, so it doesn't take ${acting.join(', ')}. Use agent.create for that: it can act on websites and connected services.`;
}

/** A background run that isn't stored is billed, and reading it answers 404. */
export function unreadableRun(
	id: string,
	{ background, store }: Record<string, unknown>,
): string | undefined {
	if (id !== 'agent.create' || background !== true || store !== false)
		return undefined;
	return "perplexityai: agent.create can't run in the background with store false: Perplexity would bill the run and never show its answer. Leave out background to wait for the answer, or leave out store.";
}

export function createPerplexityAiOperation<Id extends PerplexityAiOperationId>(
	id: Id,
): PerplexityAiOperationEndpoint<Id> {
	return async (ctx, input) => {
		if (ctx.options?.authType === 'managed_pricing' && STORED.test(id)) {
			throw new Error(
				`perplexityai: ${id} isn't available on authType 'managed_pricing'. Use authType 'api_key' with your own Perplexity key.`,
			);
		}
		const asked = asRecord(input) ?? {};
		const refusal = readingRefusal(id, asked) ?? unreadableRun(id, asked);
		if (refusal) throw new Error(refusal);
		const validated = inputSchema(id).safeParse(input ?? {});
		if (!validated.success) {
			throw new Error(
				`Invalid Perplexity request for ${id}: ${describeIssues(id, validated.error.issues)}`,
			);
		}
		const fields = withDefaults(id, asRecord(validated.data) ?? {});
		const operation = perplexityAiOperation(id);
		const options = await requestOptions(operation, fields);
		// `unknown` until outputSchema(id) has checked it, just below.
		const sent = await sendPerplexityAiRequest<unknown>(ctx, options, {
			secrets: carriedSecrets(fields),
			timeoutMs: timeoutFor(id, fields),
		}).catch((error: unknown) => {
			throw keyOnlyRefusal(id, ctx.options?.authType, error) ?? error;
		});
		const result = answerOf(operation, sent, fields);
		const parsed = outputSchema(id).safeParse(result);
		if (!parsed.success) {
			// Perplexity's description and its answers drift, and a call has already
			// been billed: return what Perplexity sent and say what differed.
			console.warn(
				`Unexpected Perplexity response for ${id}: ${describeIssues(id, parsed.error.issues)}`,
			);
		}
		// Questions, pages and answers are the caller's: log the route's ids only.
		await logEventFromContext(
			ctx,
			`perplexityai.${id}`,
			Object.fromEntries(
				operation.fields
					.filter(([, location]) => location === 'path')
					.map(([field]) => [field, fields[field]]),
			),
			'completed',
		);
		return result as PerplexityAiOperationOutputs[Id];
	};
}

// `unknown`: the answer's type differs per operation (outputSchema(id) checks it).
function answerOf(
	operation: PerplexityAiOperation,
	sent: unknown,
	fields: Record<string, unknown>,
): unknown {
	if (operation.response === 'empty') return { deleted: true };
	if (operation.response === 'answer') {
		// Anything but a run is returned as it came.
		const run = asRecord(sent);
		return typeof run?.id === 'string' && typeof run.status === 'string'
			? agentAnswer(run as AgentRun)
			: sent;
	}
	if (operation.response !== 'file') return sent;
	const file = sent as BinaryResponse;
	// Batch files are JSON Lines sent as application/octet-stream: the name is
	// what makes them come back as text.
	return toFileOutput(file.bytes, file.contentType, {
		maxBytes: MAX_DOWNLOAD_BYTES,
		...(operation.id === 'files.download'
			? { filename: `${fields.file_id}.jsonl` }
			: {}),
	});
}

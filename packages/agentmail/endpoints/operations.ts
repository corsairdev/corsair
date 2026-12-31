import type { CorsairEndpoint } from 'corsair/core';
import { asRecord, logEventFromContext } from 'corsair/core';
import type { ApiRequestOptions } from 'corsair/http';
import { notSent, sendAgentMailRequest } from '../client';
import type { AgentMailContext } from '../index';
import { keepLocal } from '../local';
import type {
	AgentMailOperationId,
	AgentMailOperationInputs,
	AgentMailOperationOutputs,
} from './generated/operation-types';
import type { AgentMailOperation } from './manifest';
import { agentMailOperation } from './manifest';
import { inputSchema, outputSchema } from './openapi-schema';

export type AgentMailOperationEndpoint<Id extends AgentMailOperationId> =
	CorsairEndpoint<
		AgentMailContext,
		AgentMailOperationInputs[Id],
		AgentMailOperationOutputs[Id]
	>;

/**
 * The route for what was asked: one inbox, one pod, or everything the key
 * reaches. Both at once has no route, and picking one would act on more, or
 * other, mail than the caller meant.
 */
function routeFor(
	operation: AgentMailOperation,
	input: Record<string, unknown>,
): string {
	const asked = Object.entries(operation.scopes ?? {}).filter(
		([field]) => input[field] !== undefined,
	);
	if (asked.length > 1)
		throw notSent(operation.id, 'Give inbox_id or pod_id, not both.');
	return asked[0]?.[1] ?? operation.path;
}

/**
 * Each path value fills exactly one path segment, so `../api-keys` can't reach
 * a route other than the one whose permission was checked.
 */
function segment(operation: string, field: string, raw: unknown): string {
	const value = String(raw);
	if (!value.trim() || value === '.' || value === '..')
		throw notSent(operation, `${field} is empty or not a valid id.`);
	return encodeURIComponent(value);
}

// The values here are `unknown` on purpose: they come from input that
// inputSchema(id) has already validated, and their types differ per operation
// (generated/operation-types.ts holds them). This only places each value where
// AgentMail reads it.
function requestOptions(
	operation: AgentMailOperation,
	input: Record<string, unknown>,
): ApiRequestOptions {
	const query: Record<string, unknown> = {};
	const body: Record<string, unknown> = {};
	const headers: Record<string, string> = {};
	let url = routeFor(operation, input).replace(/^\/v0/, '');
	for (const [field, location, wire] of operation.fields) {
		const value = input[field];
		if (value === undefined) continue;
		if (location === 'path')
			url = url.replace(`{${wire}}`, segment(operation.id, field, value));
		else if (location === 'query') query[wire] = value;
		else if (location === 'header') headers[wire] = String(value);
		else body[wire] = value;
	}
	return {
		method: operation.method,
		url,
		query,
		...(Object.keys(headers).length ? { headers } : {}),
		...(operation.request === 'json'
			? { body, mediaType: 'application/json' }
			: {}),
	};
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

/** Maps whose keys are the caller's own. */
const MAPS = new Set(['headers', 'metadata', 'arguments']);

function issueLocation(path: readonly PropertyKey[]): string {
	const kept: string[] = [];
	for (const part of path) {
		const name = String(part);
		if (!NAMED_SEGMENT.test(name)) break;
		kept.push(name);
		if (MAPS.has(name)) break;
	}
	return kept.join('.') || 'input';
}

/** The fields that failed, without quoting what was sent. */
export function describeIssues(id: string, issues: readonly Issue[]): string {
	return issues
		.flatMap(closestIssues)
		.slice(0, 3)
		.map((issue) => {
			const where = issueLocation(issue.path);
			if (issue.code !== 'unrecognized_keys')
				return `${where}: ${issue.message}`;
			// A field name the caller made up can't be personal in the shape of one.
			const names = (issue.keys ?? []).filter((key) => NAMED_SEGMENT.test(key));
			const unknown = `unknown field ${names.slice(0, 3).join(', ') || 'name'}`;
			if (issue.path.length) return `${where}: ${unknown}`;
			const accepted = agentMailOperation(id).fields.map(([field]) => field);
			return `${unknown}; ${id} takes ${accepted.join(', ') || 'no fields'}`;
		})
		.join('; ');
}

/** The route's ids for the log. An address is personal, so it stays out. */
function loggedIds(
	operation: AgentMailOperation,
	input: Record<string, unknown>,
): Record<string, unknown> {
	return Object.fromEntries(
		operation.fields
			.filter(([, location]) => location === 'path')
			.map(([field]) => [field, input[field]])
			.filter(
				([, value]) => value !== undefined && !String(value).includes('@'),
			),
	);
}

/**
 * An inbox can be deleted by any address it has, while saved messages carry the
 * id it was created with. The id can only be read before the delete. A key that
 * may not read inboxes gets no id.
 */
// `unknown`: a validated input field, passed through as it is.
async function inboxId(
	key: string,
	address: unknown,
): Promise<string | undefined> {
	try {
		const inbox = await sendAgentMailRequest<{ inbox_id?: string }>(key, {
			method: 'GET',
			url: `/inboxes/${segment('inboxes.delete', 'inbox_id', address)}`,
		});
		return inbox.inbox_id;
	} catch {
		return undefined;
	}
}

export function createAgentMailOperation<Id extends AgentMailOperationId>(
	id: Id,
): AgentMailOperationEndpoint<Id> {
	return async (ctx, input) => {
		const validated = inputSchema(id).safeParse(input ?? {});
		if (!validated.success)
			throw notSent(id, describeIssues(id, validated.error.issues));
		const fields = asRecord(validated.data) ?? {};
		const operation = agentMailOperation(id);
		const options = requestOptions(operation, fields);
		const cleansInbox = id === 'inboxes.delete' && Boolean(ctx.db?.messages);
		const inbox = cleansInbox
			? await inboxId(ctx.key, fields.inbox_id)
			: undefined;
		// `unknown` until outputSchema(id) has checked it, just below.
		const result = await sendAgentMailRequest<unknown>(ctx.key, options);
		const answer =
			operation.response === 'empty'
				? { ok: true }
				: operation.response === 'text'
					? { text: String(result ?? '') }
					: result;
		const parsed = outputSchema(id).safeParse(answer);
		if (!parsed.success) {
			// The call has worked, a write included: return what AgentMail sent and
			// say what differed from its description.
			console.warn(
				`Unexpected AgentMail response for ${id}: ${describeIssues(id, parsed.error.issues)}`,
			);
		}
		const response = parsed.success ? parsed.data : answer;
		await keepLocal(
			ctx,
			id,
			inbox ? { ...fields, inbox_id: inbox } : fields,
			response,
		);
		if (cleansInbox && !inbox)
			console.warn(
				'AgentMail deleted the inbox, but its id could not be read first: messages saved under another address of it may remain.',
			);
		await logEventFromContext(
			ctx,
			`agentmail.${id}`,
			loggedIds(operation, fields),
			'completed',
		);
		return response as AgentMailOperationOutputs[Id];
	};
}

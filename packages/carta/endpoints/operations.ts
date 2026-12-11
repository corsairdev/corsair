import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import type { CartaAnswer, CartaRequest } from '../client';
import { makeCartaRequest, redactCartaOutput } from '../client';
import type { CartaContext } from '../index';
import type { CartaOperationDefinition } from './manifest';
import { cartaDefinitions } from './manifest';
import {
	cartaInputFields,
	cartaOperationFor,
	getCartaInputSchema,
	getCartaOutputSchema,
	maskedIssuePath,
	withoutReadOnly,
} from './openapi-schema';
import type {
	CartaOperationId,
	CartaOperationInputs,
	CartaOperationOutputs,
} from './operation-types';

export type CartaOperationEndpoint<Id extends CartaOperationId> =
	CorsairEndpoint<
		CartaContext,
		CartaOperationInputs[Id],
		CartaOperationOutputs[Id]
	>;

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
	keys?: readonly string[];
	/** zod 4 puts the reason a map key was refused here (`invalid_key`). */
	issues?: readonly { message?: string }[];
	/** zod 4 puts each branch's issues of a failed union here (`invalid_union`). */
	errors?: readonly (readonly Issue[])[];
};

/**
 * The branch of a failed union the caller meant: the one whose tag (`kind`,
 * `type`) matched, so its issues are about the fields, else the one with the
 * fewest issues.
 */
function chosenBranch(
	branches: readonly (readonly Issue[])[],
): readonly Issue[] {
	const tagged = branches.filter(
		(branch) =>
			!branch.some(
				(issue) => issue.code === 'invalid_value' && issue.path.length === 1,
			),
	);
	const pool = tagged.length > 0 ? tagged : branches;
	return pool.reduce((best, branch) =>
		branch.length < best.length ? branch : best,
	);
}

/**
 * zod reports a failed union as one `invalid_union` issue ("Invalid input");
 * its chosen branch's issues, with their full paths, say what is wrong (Y47).
 */
function openUnions(issues: readonly Issue[], depth = 0): Issue[] {
	const found: Issue[] = [];
	for (const issue of issues) {
		if (
			issue.code === 'invalid_union' &&
			issue.errors &&
			issue.errors.length > 0 &&
			depth < 8
		) {
			const branch = chosenBranch(issue.errors).map((inner) => ({
				...inner,
				path: [...issue.path, ...inner.path],
			}));
			found.push(...openUnions(branch, depth + 1));
		} else {
			found.push(issue);
		}
	}
	return found;
}

/**
 * Issue paths and zod's messages, which name what was expected rather than the
 * value sent (zod 4 never quotes the received value). Map keys (metadata keys) are masked, and so is every unknown key
 * the caller sent; the message lists the fields the operation takes instead.
 */
export function describeIssues(
	id: string,
	issues: readonly Issue[],
	mode: 'input' | 'output',
	limit: number,
): string {
	return openUnions(issues)
		.slice(0, limit)
		.map((issue) => {
			const where =
				maskedIssuePath(id, issue.path, mode) ||
				(mode === 'input' ? 'input' : 'response');
			const unknown = issue.keys?.length ?? 0;
			const message =
				issue.code === 'unrecognized_keys'
					? `${unknown} unknown field${unknown === 1 ? '' : 's'}${
							issue.path.length === 0 && mode === 'input'
								? `; this operation takes ${
										cartaInputFields(id)
											.map((field) => field.name)
											.join(', ') || 'no fields'
									}`
								: ''
						}`
					: issue.code === 'invalid_key' && issue.issues?.[0]?.message
						? `key ${issue.issues[0].message}`
						: issue.message ||
							(issue.code ?? 'invalid value').replaceAll('_', ' ');
			return `${where}: ${message}`;
		})
		.join('; ');
}

// `unknown` because the value came from core's binary transport.
function isBinaryResponse(value: unknown): value is BinaryResponse {
	return (
		typeof value === 'object' &&
		value !== null &&
		'bytes' in value &&
		value.bytes instanceof Uint8Array
	);
}

const documentedValueCache = new Map<string, ReadonlySet<string>>();

/**
 * The values an operation's input only takes from a documented list (its
 * enums and constants: `Admin`, `Lakehouse`, `Succeeded`). They are not user
 * data, so an error that quotes one back keeps it (Carta's reason names
 * the value it refused); everything else the call sent is scrubbed.
 */
export function cartaDocumentedValues(id: string): ReadonlySet<string> {
	const cached = documentedValueCache.get(id);
	if (cached) return cached;
	const found = new Set<string>();
	const seen = new Set<string>();
	// `unknown` because the manifest's JSON Schema nodes are free-form.
	const visit = (node: unknown, depth: number) => {
		if (depth > 64 || !node || typeof node !== 'object') return;
		if (Array.isArray(node)) {
			for (const item of node) visit(item, depth + 1);
			return;
		}
		const record = node as Record<string, unknown>;
		if (typeof record.$ref === 'string') {
			if (seen.has(record.$ref)) return;
			seen.add(record.$ref);
			visit(cartaDefinitions[record.$ref], depth + 1);
		}
		if (Array.isArray(record.enum)) {
			for (const value of record.enum) {
				if (typeof value === 'string') found.add(value);
			}
		}
		if (typeof record.const === 'string') found.add(record.const);
		for (const [key, value] of Object.entries(record)) {
			if (key !== 'enum' && key !== 'example' && key !== 'default') {
				visit(value, depth + 1);
			}
		}
	};
	visit(cartaOperationFor(id).input, 0);
	documentedValueCache.set(id, found);
	return found;
}

/** True when a binary answer came back with no body (a 202 or 204). */
// `unknown` because the value came from core's binary transport.
function isEmptyAnswer(value: unknown): boolean {
	if (value === undefined || value === null || value === '') return true;
	if (!isBinaryResponse(value)) return false;
	return new TextDecoder().decode(value.bytes).trim().length === 0;
}

/** JSON text read as bytes; a body that isn't JSON is an error, never a made-up success. */
function jsonOf(id: string, bytes: Uint8Array): unknown {
	try {
		return JSON.parse(new TextDecoder().decode(bytes));
	} catch {
		throw new Error(`Carta ${id} answered with a body that is not JSON`);
	}
}

/** What a hand-written step (endpoints/hand.ts) can see of a call it runs. */
export type CartaRunHooks = {
	/** The JSON answer before redaction: a step that needs a signed link reads it here. */
	onJson?: (value: unknown) => void;
};

/** Operations Carta sends as POST that only read: never treated as a landed write. */
const CARTA_POST_READS: ReadonlySet<string> = new Set([
	'issuers.getStockSplitAssetChanges',
]);

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string, a header or the body as
 * the spec says.
 */
export function createCartaOperation<Id extends CartaOperationId>(
	id: Id,
): CartaOperationEndpoint<Id> {
	if (cartaOperationFor(id).hand) {
		// Its own endpoint does more than this call (an upload, a download).
		throw new Error(
			`carta ${id} runs a hand-written step: use the plugin's endpoint for it`,
		);
	}
	return (ctx, input) => runCartaOperation(id, ctx, input);
}

/**
 * The input checked against the operation's schema, or the error a call with
 * it raises. Paths and messages only: zod's messages name what was expected,
 * not the value sent.
 */
// `unknown` is necessary because the fields differ per operation; each is validated here.
export function parseCartaInput(
	id: CartaOperationId,
	input: unknown,
): Record<string, unknown> {
	const parsedInput = getCartaInputSchema(id).safeParse(input ?? {});
	if (!parsedInput.success) {
		throw new Error(
			`Invalid input for carta ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
		);
	}
	return { ...parsedInput.data };
}

/** Runs one manifest operation: checks the input, sends it, parses the answer. */
export async function runCartaOperation<Id extends CartaOperationId>(
	id: Id,
	ctx: Parameters<CartaOperationEndpoint<Id>>[0],
	input: Parameters<CartaOperationEndpoint<Id>>[1],
	hooks: CartaRunHooks = {},
): Promise<CartaOperationOutputs[Id]> {
	const operation = cartaOperationFor(id);
	// Send what was validated, not the caller's object.
	const valid = parseCartaInput(id, input);
	const pathParameters: Record<string, string> = {};
	// `unknown` because query values are validated scalars or lists.
	const query: Record<string, unknown> = { ...(operation.fixedQuery ?? {}) };
	// `unknown` because each body field keeps its validated type.
	let body: unknown;
	// `unknown` because each body field keeps its validated type.
	const jsonBody: Record<string, unknown> = {};
	for (const field of cartaInputFields(id)) {
		let value = valid[field.name];
		if (value === undefined || value === null) continue;
		// `unknown` because the manifest's JSON Schema nodes are free-form.
		let property: unknown = (
			operation.input.properties as Record<string, unknown> | undefined
		)?.[field.name];
		// A server-set field carried back from a read is not sent.
		if (isRecordValue(property) && property.readOnly === true) continue;
		if (field.in === 'body' || field.in === 'wholeBody') {
			value = withoutReadOnly(value, property);
		}
		const wire = field.wire ?? field.name;
		switch (field.in) {
			case 'path':
				pathParameters[wire] = String(value);
				break;
			case 'query':
				query[wire] = value;
				break;
			case 'wholeBody':
				body = value;
				break;
			default:
				jsonBody[wire] = value;
		}
	}
	if (operation.request === 'json' && body === undefined) body = jsonBody;

	const request: CartaRequest = {
		method: operation.method,
		path: operation.path,
		pathParameters,
		query,
		...(body === undefined ? {} : { body }),
		documented: cartaDocumentedValues(id),
	};

	const answer = await makeCartaRequest(ctx, request);
	// A read sent as POST (stock-split reconciliation) is still a read: an
	// answer it can't use is an error, never a landed write.
	const write = operation.method !== 'GET' && !CARTA_POST_READS.has(id);

	// `unknown` because the response is untrusted until the output schema parses it.
	let response: unknown;
	{
		try {
			response = answerOf(id, operation, answer, hooks);
		} catch (error) {
			// A write that returned 2xx landed: report it, never invite a retry (Y90).
			if (!write) throw error;
			response = landed(answer, error);
		}
	}

	// The output schema is built from the documented response; a read whose
	// body doesn't match it is an error, never replaced with a default. A
	// write that landed is reported as done with its answer (Y90).
	let parsedOutput = getCartaOutputSchema(id).safeParse(response);
	if (!parsedOutput.success && write) {
		parsedOutput = getCartaOutputSchema(id).safeParse({
			success: true,
			status: answer.status,
			note: `the answer did not match the documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			body: response,
		});
	}
	if (!parsedOutput.success) {
		throw new Error(
			`Carta ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
		);
	}

	// Inputs and results can hold the account's data: log only which operation ran.
	await logEventFromContext(
		ctx,
		'carta.operation',
		{ operationId: id },
		'completed',
	);
	return parsedOutput.data as CartaOperationOutputs[Id];
}

// `unknown` because the manifest's JSON Schema nodes are free-form.
function isRecordValue(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** The body of a 2xx answer as the route documents it, or an error saying how it differs. */
// `unknown` because the answer is untrusted until the output schema parses it.
function answerOf(
	id: string,
	operation: CartaOperationDefinition,
	answer: CartaAnswer,
	hooks: CartaRunHooks,
): unknown {
	const binary = answer.body;
	const type = (binary.contentType ?? '').toLowerCase();
	if (operation.response === 'empty') {
		if (!isEmptyAnswer(binary)) {
			throw new Error(
				`Carta ${id} answered with a body; the route is documented without one`,
			);
		}
		return { success: true };
	}
	// An empty 2xx is success, on a read too: nothing to parse, nothing failed (Y105).
	if (isEmptyAnswer(binary)) return { success: true, status: answer.status };
	if (type.includes('html')) {
		throw new Error(`Carta ${id} answered with an HTML page, not JSON`);
	}
	const json = jsonOf(id, binary.bytes);
	hooks.onJson?.(json);
	// A 202 whose body is the answer (a job or report reference) also says when to poll.
	if (
		answer.status === 202 &&
		answer.retryAfterSeconds !== undefined &&
		isRecordValue(json)
	) {
		json.retryAfterSeconds ??= answer.retryAfterSeconds;
	}
	// Credentials and signed links never reach the caller (Y27, Y20, Y84).
	return redactCartaOutput(json, operation.output);
}

/** A write's 2xx answer that is not the documented shape: done, with the raw answer (Y90). */
function landed(answer: CartaAnswer, error: unknown) {
	const text = new TextDecoder().decode(answer.body.bytes).trim();
	// `unknown` because the answer is whatever Carta sent.
	let body: unknown;
	try {
		body = text.length > 0 ? redactCartaOutput(JSON.parse(text)) : undefined;
	} catch {
		// Text or HTML can't go through the redactor, so it is not handed back.
		body = `[a ${answer.body.contentType ?? 'non-JSON'} answer of ${answer.body.bytes.byteLength} bytes, left out]`;
	}
	return {
		success: true,
		status: answer.status,
		note: error instanceof Error ? error.message : 'unexpected answer',
		...(body === undefined ? {} : { body }),
	};
}

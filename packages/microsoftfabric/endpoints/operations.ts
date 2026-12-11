import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse, FileInput } from 'corsair/http';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import type { MicrosoftFabricAnswer, MicrosoftFabricRequest } from '../client';
import {
	makeMicrosoftFabricRequest,
	redactMicrosoftFabricOutput,
} from '../client';
import type { MicrosoftFabricContext } from '../index';
import type { MicrosoftFabricOperationDefinition } from './manifest';
import { microsoftfabricDefinitions } from './manifest';
import {
	getMicrosoftFabricInputSchema,
	getMicrosoftFabricOutputSchema,
	maskedIssuePath,
	microsoftfabricInputFields,
	microsoftfabricOperationFor,
	microsoftfabricVariantFields,
	withoutReadOnly,
} from './openapi-schema';
import type {
	MicrosoftFabricOperationId,
	MicrosoftFabricOperationInputs,
	MicrosoftFabricOperationOutputs,
} from './operation-types';

export type MicrosoftFabricOperationEndpoint<
	Id extends MicrosoftFabricOperationId,
> = CorsairEndpoint<
	MicrosoftFabricContext,
	MicrosoftFabricOperationInputs[Id],
	MicrosoftFabricOperationOutputs[Id]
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
										microsoftfabricInputFields(id)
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

/** File extensions for the content types downloads come back as. */
const EXTENSIONS: Record<string, string> = {
	'application/pdf': 'pdf',
	'application/zip': 'zip',
	'application/json': 'json',
	'text/csv': 'csv',
	'text/plain': 'txt',
	'image/png': 'png',
	'text/markdown': 'md',
	'application/vnd.apache.arrow.stream': 'arrows',
	'image/jpeg': 'jpg',
	'image/webp': 'webp',
	'video/mp4': 'mp4',
};

/**
 * What to call a downloaded file, from the operation and the content type:
 * `microsoftfabric-callRecordings-download.zip`.
 */
export function fileNameFor(id: string, contentType?: string | null): string {
	const what = id
		.replace(/\./g, '-')
		.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const extension = EXTENSIONS[type];
	return `microsoftfabric-${what}${extension ? `.${extension}` : ''}`;
}

/**
 * A download's body is usable when it isn't empty or an HTML page (a login
 * page, a proxy error), unless the route documents HTML.
 */
export function isUsableFile(
	operation: MicrosoftFabricOperationDefinition,
	bytes: Uint8Array,
	contentType: string | null | undefined,
): boolean {
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	if ((operation.fileTypes ?? []).some((t) => t.includes('html'))) return true;
	if (type.includes('html')) return false;
	// An empty file is a file when it comes back with a type the route
	// documents; an empty body without one is a proxy or a dropped answer.
	if (bytes.byteLength === 0) {
		return (operation.fileTypes ?? []).some(
			(t) => t.toLowerCase() === type && type !== '',
		);
	}
	const head = new TextDecoder()
		.decode(bytes.subarray(0, 1024))
		.replace(/^[\s﻿]+/, '');
	return !/^<(!doctype html|html)/i.test(head);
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

/**
 * Query values: lists repeat the key (or go out as one joined value where
 * the spec says `explode: false`), maps go out as `name[key]=value`.
 */
// `unknown` because query values are validated scalars, lists or maps.
export function queryValue(value: unknown, join?: string): unknown {
	if (Array.isArray(value) && join !== undefined) {
		return value.map(String).join(join);
	}
	if (Array.isArray(value)) {
		return value.map((item) =>
			typeof item === 'object' && item !== null ? JSON.stringify(item) : item,
		);
	}
	// A map goes through as is: core writes it as `name[key]=value` (deepObject).
	return value;
}

const documentedValueCache = new Map<string, ReadonlySet<string>>();

/**
 * The values an operation's input only takes from a documented list (its
 * enums and constants: `Admin`, `Lakehouse`, `Succeeded`). They are not user
 * data, so an error that quotes one back keeps it (Fabric's reason names
 * the value it refused); everything else the call sent is scrubbed.
 */
export function microsoftfabricDocumentedValues(
	id: string,
): ReadonlySet<string> {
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
			visit(microsoftfabricDefinitions[record.$ref], depth + 1);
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
	visit(microsoftfabricOperationFor(id).input, 0);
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
		throw new Error(`Fabric ${id} answered with a body that is not JSON`);
	}
}

/** The last path segment of a `Location` URL (a job instance id). */
function lastSegment(location: string): string | undefined {
	try {
		const parts = new URL(location).pathname.split('/').filter(Boolean);
		return parts[parts.length - 1];
	} catch {
		return undefined;
	}
}

/** What a hand-written step (endpoints/hand.ts) can see of a call it runs. */
export type MicrosoftFabricRunHooks = {
	/** The JSON answer before redaction: a step that needs a signed link reads it here. */
	onJson?: (value: unknown) => void;
};

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string, a header or the body as
 * the spec says.
 */
export function createMicrosoftFabricOperation<
	Id extends MicrosoftFabricOperationId,
>(id: Id): MicrosoftFabricOperationEndpoint<Id> {
	return (ctx, input) => runMicrosoftFabricOperation(id, ctx, input);
}

/**
 * The input checked against the operation's schema, or the error a call with
 * it raises. Paths and messages only: zod's messages name what was expected,
 * not the value sent.
 */
// `unknown` is necessary because the fields differ per operation; each is validated here.
export function parseMicrosoftFabricInput(
	id: MicrosoftFabricOperationId,
	input: unknown,
): Record<string, unknown> {
	const parsedInput = getMicrosoftFabricInputSchema(id).safeParse(input ?? {});
	if (!parsedInput.success) {
		throw new Error(
			`Invalid input for microsoftfabric ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
		);
	}
	return { ...parsedInput.data };
}

/** Runs one manifest operation: checks the input, sends it, parses the answer. */
export async function runMicrosoftFabricOperation<
	Id extends MicrosoftFabricOperationId,
>(
	id: Id,
	ctx: Parameters<MicrosoftFabricOperationEndpoint<Id>>[0],
	input: Parameters<MicrosoftFabricOperationEndpoint<Id>>[1],
	hooks: MicrosoftFabricRunHooks = {},
): Promise<MicrosoftFabricOperationOutputs[Id]> {
	const operation = microsoftfabricOperationFor(id);
	// Send what was validated, not the caller's object.
	const valid = parseMicrosoftFabricInput(id, input);
	const pathParameters: Record<string, string> = {};
	const segmentParameters = new Set<string>();
	// `unknown` because query values are validated scalars or lists.
	const query: Record<string, unknown> = { ...(operation.fixedQuery ?? {}) };
	const headers: Record<string, string> = { ...(operation.fixedHeaders ?? {}) };
	// `unknown` because each body field keeps its validated type.
	let body: unknown;
	let mediaType: string | undefined;
	// `unknown` because each body field keeps its validated type.
	const jsonBody: Record<string, unknown> = {};
	// The kind the body names: its own fields say which are server-set (Y102).
	const variantFields = microsoftfabricVariantFields(operation, valid);
	for (const field of microsoftfabricInputFields(id)) {
		let value = valid[field.name];
		if (value === undefined || value === null) continue;
		// `unknown` because the manifest's JSON Schema nodes are free-form.
		let property: unknown = (
			operation.input.properties as Record<string, unknown> | undefined
		)?.[field.name];
		if (variantFields && field.name in variantFields)
			property = variantFields[field.name];
		// A server-set field carried back from a read is not sent.
		if (isRecordValue(property) && property.readOnly === true) continue;
		if (field.in === 'body' || field.in === 'wholeBody') {
			value = withoutReadOnly(value, property);
		}
		const wire = field.wire ?? field.name;
		switch (field.in) {
			case 'path':
				pathParameters[wire] = String(value);
				if (field.segments) segmentParameters.add(wire);
				break;
			case 'query':
				query[wire] = queryValue(value, field.join);
				break;
			case 'header':
				headers[wire] = String(value);
				break;
			case 'wholeBody':
				body = value;
				break;
			case 'rawBody': {
				mediaType = field.media;
				if (typeof value === 'string' && !field.media?.includes('octet')) {
					body = value;
				} else {
					// Core's own size cap (25 MiB) and failure reasons apply (Y55).
					const resolved = await resolveFileInput(value as FileInput, {
						fallbackName: 'file',
					});
					body = resolved.file;
				}
				break;
			}
			default:
				jsonBody[wire] = value;
		}
	}
	if (operation.request === 'json' && body === undefined) body = jsonBody;

	const request: MicrosoftFabricRequest = {
		method: operation.method,
		path: operation.path,
		pathParameters,
		segmentParameters,
		query,
		headers,
		...(body === undefined ? {} : { body }),
		...(mediaType ? { mediaType } : {}),
		documented: microsoftfabricDocumentedValues(id),
	};

	const answer = await makeMicrosoftFabricRequest(ctx, request);

	// `unknown` because the response is untrusted until the output schema parses it.
	let response: unknown;
	if (operation.accepted && answer.status === 202) {
		// Only a 202 runs in the background: a 200 or 201 from the same route
		// carries the finished result (Y58).
		const job =
			operation.accepted === 'location' && answer.location
				? lastSegment(answer.location)
				: undefined;
		response = {
			status: 'Running',
			...(answer.operationId ? { operationId: answer.operationId } : {}),
			...(answer.location ? { location: answer.location } : {}),
			...(job ? { jobInstanceId: job } : {}),
			...(answer.retryAfterSeconds !== undefined
				? { retryAfterSeconds: answer.retryAfterSeconds }
				: {}),
		};
	} else {
		try {
			response = answerOf(id, operation, answer, hooks);
		} catch (error) {
			// A write that returned 2xx landed: report it, never invite a retry (Y90).
			if (operation.method === 'GET') throw error;
			response = landed(answer, error);
		}
	}

	// The output schema is built from the documented response; a read whose
	// body doesn't match it is an error, never replaced with a default. A
	// write that landed is reported as done with its answer (Y90).
	let parsedOutput = getMicrosoftFabricOutputSchema(id).safeParse(response);
	if (!parsedOutput.success && operation.method !== 'GET') {
		parsedOutput = getMicrosoftFabricOutputSchema(id).safeParse({
			success: true,
			status: answer.status,
			note: `the answer did not match the documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			body: response,
		});
	}
	if (!parsedOutput.success) {
		throw new Error(
			`Fabric ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
		);
	}

	// Inputs and results can hold the account's data: log only which operation ran.
	await logEventFromContext(
		ctx,
		'microsoftfabric.operation',
		{ operationId: id },
		'completed',
	);
	return parsedOutput.data as MicrosoftFabricOperationOutputs[Id];
}

// `unknown` because the manifest's JSON Schema nodes are free-form.
function isRecordValue(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** The body of a 2xx answer as the route documents it, or an error saying how it differs. */
// `unknown` because the answer is untrusted until the output schema parses it.
function answerOf(
	id: string,
	operation: MicrosoftFabricOperationDefinition,
	answer: MicrosoftFabricAnswer,
	hooks: MicrosoftFabricRunHooks,
): unknown {
	const binary = answer.body;
	const type = (binary.contentType ?? '').toLowerCase();
	if (operation.response === 'empty') {
		if (!isEmptyAnswer(binary)) {
			throw new Error(
				`Fabric ${id} answered with a body; the route is documented without one`,
			);
		}
		return {
			success: true,
			...(operation.etag && answer.etag ? { etag: answer.etag } : {}),
		};
	}
	// An empty 2xx is success, on a read too: nothing to parse, nothing failed (Y105).
	if (isEmptyAnswer(binary)) return { success: true, status: answer.status };
	if (
		operation.response === 'file' ||
		(operation.response === 'auto' && !type.includes('json'))
	) {
		if (!isUsableFile(operation, binary.bytes, binary.contentType)) {
			throw new Error(`Fabric ${id} answered without a file`);
		}
		return toFileOutput(binary.bytes, binary.contentType, {
			filename: fileNameFor(id, binary.contentType),
		});
	}
	if (type.includes('html')) {
		throw new Error(`Fabric ${id} answered with an HTML page, not JSON`);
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
	const redacted = redactMicrosoftFabricOutput(json, operation.output);
	if (
		operation.etag &&
		answer.etag &&
		isRecordValue(redacted) &&
		!('etag' in redacted)
	) {
		return { ...redacted, etag: answer.etag };
	}
	return redacted;
}

/** A write's 2xx answer that is not the documented shape: done, with the raw answer (Y90). */
function landed(answer: MicrosoftFabricAnswer, error: unknown) {
	const text = new TextDecoder().decode(answer.body.bytes).trim();
	// `unknown` because the answer is whatever Fabric sent.
	let body: unknown;
	try {
		body =
			text.length > 0
				? redactMicrosoftFabricOutput(JSON.parse(text))
				: undefined;
	} catch {
		// Text or HTML: kept as text, cut to 2,000 characters.
		body = text.length > 2000 ? `${text.slice(0, 2000)}...` : text;
	}
	return {
		success: true,
		status: answer.status,
		note: error instanceof Error ? error.message : 'unexpected answer',
		...(body === undefined ? {} : { body }),
	};
}

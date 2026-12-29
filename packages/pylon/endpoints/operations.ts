import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import type { PylonRequest } from '../client';
import { makePylonRequest, PYLON_UPLOAD_MAX_BYTES } from '../client';
import type { PylonContext } from '../index';
import type { PylonOperationDefinition } from './manifest';
import {
	customerMapKeys,
	getPylonInputSchema,
	getPylonOutputSchema,
	maskedIssuePath,
	PYLON_FILTER_MAX_DEPTH,
	pylonFilterDepth,
	pylonInputFields,
	pylonOperationFor,
} from './openapi-schema';
import type {
	PylonOperationId,
	PylonOperationInputs,
	PylonOperationOutputs,
} from './operation-types';

export type PylonOperationEndpoint<Id extends PylonOperationId> =
	CorsairEndpoint<
		PylonContext,
		PylonOperationInputs[Id],
		PylonOperationOutputs[Id]
	>;

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
	keys?: readonly string[];
};

/**
 * Issue paths and zod's messages, which name what was expected rather than the
 * value sent. Map keys (metadata keys) are masked, and so is every unknown key
 * the caller sent; the message lists the fields the operation takes instead.
 */
export function describeIssues(
	id: string,
	issues: readonly Issue[],
	mode: 'input' | 'output',
	limit: number,
): string {
	return issues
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
										pylonInputFields(id)
											.map((field) => field.name)
											.join(', ') || 'no fields'
									}`
								: ''
						}`
					: (issue.code ?? 'invalid value').replaceAll('_', ' ');
			return `${where}: ${message}`;
		})
		.join('; ');
}

// `unknown` because a form value is a validated scalar, file, list or object.
function isFileValue(value: unknown): value is FileInput | Blob {
	if (typeof Blob !== 'undefined' && value instanceof Blob) return true;
	if (typeof value === 'string') return false;
	return (
		typeof value === 'object' &&
		value !== null &&
		!Array.isArray(value) &&
		('base64' in value || 'url' in value)
	);
}

/** Top-level input fields that hold a file. */
export function fileFields(operation: PylonOperationDefinition): Set<string> {
	const names = new Set<string>();
	const properties = operation.input.properties;
	if (typeof properties !== 'object' || properties === null) return names;
	for (const [name, schema] of Object.entries(properties)) {
		if (typeof schema !== 'object' || schema === null) continue;
		// `unknown` because a property schema is raw provider JSON Schema.
		const record = schema as Record<string, unknown>;
		const items = record.items as Record<string, unknown> | undefined;
		if (record.format === 'binary' || items?.format === 'binary') {
			names.add(name);
		}
	}
	return names;
}

// `unknown` because the value is a validated file input of any accepted form.
async function bytesOf(value: unknown, maxBytes = PYLON_UPLOAD_MAX_BYTES) {
	return resolveFileInput(value as FileInput, {
		maxBytes,
		fallbackName: 'file',
	});
}

/** Pylon's total for the files of one training upload: 100 MB. */
const TOTAL_UPLOAD_BYTES: Partial<Record<string, number>> = {
	'trainingData.uploadFiles': 100 * 1024 * 1024,
};

const DAY_MS = 86_400_000;

/** A filter tree deeper than Pylon allows, checked before zod walks it. */
// `unknown` because the input is the caller's object, not yet validated.
function filterTooDeep(input: unknown): string | undefined {
	const filter =
		typeof input === 'object' && input !== null && !Array.isArray(input)
			? (input as Record<string, unknown>).filter
			: undefined;
	if (filter === undefined) return undefined;
	return pylonFilterDepth(filter) > PYLON_FILTER_MAX_DEPTH
		? `filter: a filter tree can be at most ${PYLON_FILTER_MAX_DEPTH} levels deep, counting the top-level filter`
		: undefined;
}

/**
 * Rules Pylon states in prose, checked on the validated input before
 * anything is sent: the issues.list window is at most 365 days, and a
 * training upload's external_ids and file_names have one entry per file.
 */
// `unknown` because the fields differ per operation; each was just validated.
function ruleBroken(
	id: string,
	input: Record<string, unknown>,
): string | undefined {
	if (id === 'issues.list') {
		const start = Date.parse(String(input.start_time));
		const end = Date.parse(String(input.end_time));
		if (Number.isNaN(start) || Number.isNaN(end)) {
			return 'start_time, end_time: use RFC 3339 times, such as 2026-12-01T00:00:00Z';
		}
		if (end - start > 365 * DAY_MS) {
			return 'start_time, end_time: the window can be at most 365 days';
		}
	}
	if (id === 'trainingData.uploadFiles' && Array.isArray(input.files)) {
		for (const name of ['external_ids', 'file_names']) {
			const list = input[name];
			if (Array.isArray(list) && list.length !== input.files.length) {
				return `${name}: give one entry per file (${input.files.length})`;
			}
		}
	}
	return undefined;
}

/**
 * The multipart form for an upload route. Each file field is turned into bytes
 * with core's `resolveFileInput` (a public URL is downloaded, base64 is
 * decoded) before the form is built; a bare string in a file field is a URL.
 * Other values go as text (objects and lists as JSON).
 */
async function buildForm(
	operation: PylonOperationDefinition,
	// `unknown` because the body fields are validated per operation.
	body: Record<string, unknown>,
	wire: (name: string) => string,
): Promise<FormData> {
	const files = fileFields(operation);
	const form = new FormData();
	const total = TOTAL_UPLOAD_BYTES[operation.id];
	// What is left of the route's total, applied as each file is read, so an
	// oversized batch stops at the file that crosses it.
	let left = total ?? Number.POSITIVE_INFINITY;
	for (const [name, value] of Object.entries(body)) {
		if (value === undefined || value === null) continue;
		const key = wire(name);
		if (files.has(name)) {
			const list = Array.isArray(value) ? value : [value];
			for (const item of list) {
				if (isFileValue(item) || typeof item === 'string') {
					const perFile = operation.maxUploadBytes ?? PYLON_UPLOAD_MAX_BYTES;
					const overTotal = () =>
						new Error(
							`The files are larger than the ${Math.round((total ?? 0) / (1024 * 1024))} MB total for one upload.`,
						);
					if (left <= 0) throw overTotal();
					const resolved = await bytesOf(item, Math.min(perFile, left)).catch(
						(error: unknown) => {
							const cappedByTotal =
								left < perFile &&
								error instanceof Error &&
								error.message.startsWith('The file is larger than');
							throw cappedByTotal ? overTotal() : error;
						},
					);
					left -= resolved.bytes.byteLength;
					form.append(key, resolved.file, resolved.filename);
				}
			}
		} else if (Array.isArray(value)) {
			for (const item of value) {
				form.append(
					key,
					typeof item === 'object' ? JSON.stringify(item) : String(item),
				);
			}
		} else {
			form.append(
				key,
				typeof value === 'object' ? JSON.stringify(value) : String(value),
			);
		}
	}
	return form;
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

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createPylonOperation<Id extends PylonOperationId>(
	id: Id,
): PylonOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = pylonOperationFor(id);
		const deep = filterTooDeep(input);
		if (deep) throw new Error(`Invalid input for pylon ${id}: ${deep}`);
		const parsedInput = getPylonInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for pylon ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		const broken = ruleBroken(id, parsedInput.data);
		if (broken) throw new Error(`Invalid input for pylon ${id}: ${broken}`);
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = pylonInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
		for (const field of fields) {
			if (field.in === 'body') continue;
			const value = valid[field.name];
			delete valid[field.name];
			if (value === undefined) continue;
			if (value === null) continue;
			switch (field.in) {
				case 'path':
					pathParameters[field.wire] = String(value);
					break;
				case 'header':
					headers[field.header ?? field.wire] = String(value);
					break;
				case 'query':
					query[field.wire] = queryValue(value, field.join);
					break;
			}
		}

		const request: PylonRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
			sensitive: customerMapKeys(operation.input, parsedInput.data),
		};
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		if (operation.request === 'json') {
			request.body = body;
		} else if (operation.request === 'multipart') {
			request.body = await buildForm(operation, valid, wire);
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		const result = await makePylonRequest(ctx, request);
		// Core hands back a non-JSON body as a string; an HTML page there is a
		// proxy or login page, never a Pylon answer.
		if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
			throw new Error(`Pylon ${id} answered with an HTML page, not JSON`);
		}
		if (result === undefined) {
			throw new Error(`Pylon ${id} answered without a valid JSON body`);
		}
		response = result;

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getPylonOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`Pylon ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold customer issues, messages, contacts, accounts and call transcripts: log only which operation ran.
		await logEventFromContext(
			ctx,
			'pylon.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as PylonOperationOutputs[Id];
	};
}

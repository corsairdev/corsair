import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import { toFileOutput } from 'corsair/http';
import type { DbtcloudRequest } from '../client';
import { makeDbtcloudRequest } from '../client';
import { downloadDbtcloudExport, queryDbtcloudDiscovery } from '../direct';
import type { DbtcloudContext } from '../index';
import { withoutDbtcloudSecrets } from '../secrets';
import type { DbtcloudOperationDefinition } from './manifest';
import {
	customerMapKeys,
	dbtcloudInputFields,
	dbtcloudOperationFor,
	getDbtcloudInputSchema,
	getDbtcloudOutputSchema,
	listedValuesSent,
	maskedIssuePath,
} from './openapi-schema';
import type {
	DbtcloudOperationId,
	DbtcloudOperationInputs,
	DbtcloudOperationOutputs,
} from './operation-types';

export type DbtcloudOperationEndpoint<Id extends DbtcloudOperationId> =
	CorsairEndpoint<
		DbtcloudContext,
		DbtcloudOperationInputs[Id],
		DbtcloudOperationOutputs[Id]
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
										dbtcloudInputFields(id)
											.map((field) => field.name)
											.join(', ') || 'no fields'
									}`
								: ''
						}`
					: issue.message;
			return `${where}: ${message}`;
		})
		.join('; ');
}

/** File extensions for the content types downloads come back as. */
const EXTENSIONS: Record<string, string> = {
	'application/pdf': 'pdf',
	'application/zip': 'zip',
	'application/gzip': 'gz',
	'application/x-parquet': 'parquet',
	'application/vnd.apache.parquet': 'parquet',
	'application/json': 'json',
	'text/csv': 'csv',
	'text/plain': 'txt',
	'image/png': 'png',
	'image/jpeg': 'jpg',
	'image/webp': 'webp',
	'video/mp4': 'mp4',
};

/**
 * What to call a downloaded file, from the operation and the content type:
 * `dbtcloud-auditLogs-downloadCsv.zip`.
 */
export function fileNameFor(id: string, contentType?: string | null): string {
	const what = id
		.replace(/\./g, '-')
		.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const extension = EXTENSIONS[type];
	return `dbtcloud-${what}${extension ? `.${extension}` : ''}`;
}

/** Marks a 2xx that came back without a body. */
const EMPTY = Symbol('empty');

/**
 * The body of a route the spec documents as JSON or no body at all, read as
 * bytes: nothing (or whitespace) is a bodiless success, anything else must
 * be JSON. A body that isn't is an error, never a made-up success.
 */
// `unknown` because the value came from core's binary transport and is parsed by the output schema next.
export function decodeMaybeEmpty(id: string, value: unknown): unknown {
	if (!isBinaryResponse(value)) return value;
	const text = new TextDecoder().decode(value.bytes);
	if (text.trim().length === 0) return EMPTY;
	try {
		return JSON.parse(text);
	} catch {
		// The body itself stays out of the message: it can hold user data.
		throw new Error(`dbt Cloud ${id} answered with a body that is not JSON`);
	}
}

/**
 * A download's body is usable when it isn't empty or an HTML page (a login
 * page, a proxy error), unless the route documents HTML.
 */
export function isUsableFile(
	operation: DbtcloudOperationDefinition,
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

/**
 * A path value that may hold slashes (`downloads/report.pdf`): each segment is
 * encoded on its own, so the slashes stay and nothing else can change the
 * route. Empty, `.` and `..` segments are refused.
 */
export function encodeSlashPath(value: string): string {
	const segments = value.replace(/^\/+/, '').split('/');
	if (segments.some((part) => part === '' || part === '.' || part === '..')) {
		throw new Error('Invalid dbt Cloud file path');
	}
	return segments.map(encodeURIComponent).join('/');
}

/** What a 2xx answer held, read from its bytes. */
type Answer =
	| { kind: 'empty' }
	| { kind: 'json'; value: unknown }
	| { kind: 'other'; why: string; value: string };

/**
 * A 2xx answer: nothing (or whitespace) is an empty answer, JSON is parsed,
 * and anything else is kept as text (cut to 2,000 characters) with what it
 * was. Core turns an empty body and JSON it can't read both into
 * `undefined`, so JSON routes are read as bytes to tell them apart.
 */
// `unknown` because the value is core's binary answer, a parsed body or text.
export function readAnswer(raw: unknown): Answer {
	if (raw === undefined || raw === null) return { kind: 'empty' };
	const text = isBinaryResponse(raw)
		? new TextDecoder().decode(raw.bytes)
		: typeof raw === 'string'
			? raw
			: undefined;
	if (text === undefined) return { kind: 'json', value: raw };
	if (text.trim().length === 0) return { kind: 'empty' };
	try {
		return { kind: 'json', value: JSON.parse(text) };
	} catch {
		return {
			kind: 'other',
			why: /^\s*<(!doctype|html)/i.test(text)
				? 'an HTML page, not JSON'
				: 'a body that is not JSON',
			value: text.slice(0, 2000),
		};
	}
}

/**
 * Y90: a write dbt Cloud answered with a 2xx has landed. When its answer is not
 * the documented shape (a body where none is documented, an HTML page, text,
 * other fields), it comes back as it came, masked like any answer (Y110),
 * with a note: never as an error, which would invite the agent to send the
 * write again. Core hands back a success without its exact code, so the
 * status is `2xx`.
 */
export function landedWrite(
	id: string,
	why: string,
	// `unknown` because the answer is whatever dbt Cloud sent.
	answer: unknown,
): { landed: true; status: '2xx'; note: string; answer: unknown } {
	return {
		landed: true,
		status: '2xx',
		note: `dbt Cloud answered ${id} with a 2xx, so the write is done, but the answer was ${why}. Don't send it again: read the record to check it.`,
		answer: answer ?? null,
	};
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createDbtcloudOperation<Id extends DbtcloudOperationId>(
	id: Id,
): DbtcloudOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = dbtcloudOperationFor(id);
		const parsedInput = getDbtcloudInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for dbtcloud ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = dbtcloudInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		// `unknown` because a raw body is a validated JSON value or a file.
		let rawBody: unknown;
		for (const field of fields) {
			if (field.in === 'body') continue;
			const value = valid[field.name];
			delete valid[field.name];
			if (value === undefined) continue;
			if (field.in === 'rawBody') {
				rawBody = value;
				continue;
			}
			if (value === null) continue;
			switch (field.in) {
				case 'path':
					pathParameters[field.wire] = String(value);
					break;
				case 'query':
					// dbt reads a list filter (`pk__in`, `created_at__range`) only as one
					// JSON array literal (`pk__in=[1,2,3]`), never as repeated keys.
					query[field.wire] =
						Array.isArray(value) && /__(?:in|range)$/.test(field.wire)
							? JSON.stringify(value)
							: queryValue(value, field.join);
					break;
			}
		}

		// Slash-keeping values are encoded here, segment by segment, and sent
		// as they are; the route keeps its placeholder for error URLs.
		const rawPathValues = new Set<string>();
		for (const field of fields) {
			const value = pathParameters[field.wire];
			if (!field.slashes || value === undefined) continue;
			pathParameters[field.wire] = encodeSlashPath(value);
			rawPathValues.add(pathParameters[field.wire] as string);
		}

		const request: DbtcloudRequest = {
			method: operation.method,
			path: operation.path,
			...(rawPathValues.size > 0 ? { rawPathValues } : {}),
			pathParameters,
			query,
			// A route that may answer with no body is read as bytes: core turns
			// both an empty body and JSON it can't decode into `undefined`, and
			// only the second is an error.
			...(operation.response === 'empty'
				? { responseType: 'binary' as const }
				: {}),
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
			...(operation.singleAttempt ? { singleAttempt: true } : {}),
			sensitive: customerMapKeys(operation.input, parsedInput.data),
			kept: listedValuesSent(operation.input, parsedInput.data),
		};
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		// The spec declares these path fields in the body too (`account_id`): the
		// body carries the same value (Y99).
		for (const name of operation.pathInBody ?? []) {
			const value = (parsedInput.data as Record<string, unknown>)[name];
			if (value !== undefined && body[wire(name)] === undefined) {
				body[wire(name)] = value;
			}
		}
		if (operation.request === 'json') {
			request.body = operation.bodyField ? rawBody : body;
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		// Y90: a write answered with a 2xx has landed (landedWrite);
		// Y105: an empty 2xx is a success on every route.
		const write = operation.method !== 'GET';
		let unexpected: string | undefined;
		let emptyAnswer = false;
		if (id === 'discovery.query') {
			// The Discovery API lives on the account's metadata host (direct.ts).
			response = await queryDbtcloudDiscovery(
				ctx,
				body as { query: string; variables?: Record<string, unknown> },
				request.sensitive,
			);
		} else if (id === 'auditLogs.getExportDownload') {
			// dbt answers with a signed link; it is fetched here and never
			// returned, since it works without a token (Y50).
			response = await downloadDbtcloudExport(ctx, request, (type) =>
				fileNameFor(id, type),
			);
		} else if (operation.response === 'file') {
			request.responseType = 'binary';
			const binary = await makeDbtcloudRequest(ctx, request);
			if (!isBinaryResponse(binary))
				throw new Error('dbt Cloud returned no file');
			if (!isUsableFile(operation, binary.bytes, binary.contentType)) {
				throw new Error(`dbt Cloud ${id} answered without a file`);
			}
			response = toFileOutput(binary.bytes, binary.contentType, {
				filename: fileNameFor(id, binary.contentType),
			});
		} else if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer. A body
			// is still read: any body there (JSON or not) means the route did
			// something other than documented, so it throws instead of counting
			// as a success.
			const answer = readAnswer(await makeDbtcloudRequest(ctx, request));
			if (answer.kind === 'empty') {
				emptyAnswer = true;
				response = { success: true };
			} else if (write) {
				unexpected =
					answer.kind === 'json'
						? 'a body, where the route is documented without one'
						: answer.why;
				response = answer.value;
			} else {
				throw new Error(
					`dbt Cloud ${id} answered with a body; the route is documented without one`,
				);
			}
		} else {
			// Read as bytes, so an empty 2xx is told from a body that isn't JSON (Y105).
			request.responseType = 'binary';
			const result = await makeDbtcloudRequest(ctx, request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a dbt Cloud answer.
			const answer = readAnswer(result);
			if (answer.kind === 'empty') {
				emptyAnswer = true;
				response = { success: true };
			} else if (answer.kind === 'json') {
				response = answer.value;
			} else if (write) {
				unexpected = answer.why;
				response = answer.value;
			} else {
				throw new Error(`dbt Cloud ${id} answered with ${answer.why}`);
			}
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = emptyAnswer
			? ({ success: true, data: response } as const)
			: getDbtcloudOutputSchema(id).safeParse(response);
		if (write && (unexpected !== undefined || !parsedOutput.success)) {
			await logEventFromContext(
				ctx,
				'dbtcloud.operation',
				{ operationId: id, unexpectedAnswer: true },
				'completed',
			);
			// The write landed: its answer comes back masked, as it came (Y90, Y110).
			return landedWrite(
				id,
				unexpected ??
					(parsedOutput.success
						? 'not the documented shape'
						: `not the documented shape (${describeIssues(id, parsedOutput.error.issues, 'output', 3)})`),
				withoutDbtcloudSecrets(id, response),
			) as unknown as DbtcloudOperationOutputs[Id];
		}
		if (!parsedOutput.success) {
			throw new Error(
				`dbt Cloud ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold user emails, connection details and run artifacts: log only which operation ran.
		await logEventFromContext(
			ctx,
			'dbtcloud.operation',
			{ operationId: id },
			'completed',
		);
		// Stored credentials never leave in an answer (secrets.ts).
		return withoutDbtcloudSecrets(
			id,
			parsedOutput.data,
		) as DbtcloudOperationOutputs[Id];
	};
}

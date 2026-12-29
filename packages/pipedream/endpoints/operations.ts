import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import { toFileOutput } from 'corsair/http';
import type { PipedreamRequest } from '../client';
import { makePipedreamRequest } from '../client';
import type { PipedreamContext } from '../index';
import {
	PIPEDREAM_PROXY_OPERATIONS,
	pipedreamProxyAnswer,
	pipedreamProxyHeaders,
	pipedreamProxySensitive,
	pipedreamProxyUrl64,
} from '../proxy';
import { withoutPipedreamSecrets } from '../secrets';
import type { PipedreamOperationDefinition } from './manifest';
import {
	customerMapKeys,
	getPipedreamInputSchema,
	getPipedreamOutputSchema,
	listedValuesSent,
	maskedIssuePath,
	pipedreamInputFields,
	pipedreamOperationFor,
} from './openapi-schema';
import type {
	PipedreamOperationId,
	PipedreamOperationInputs,
	PipedreamOperationOutputs,
} from './operation-types';

export type PipedreamOperationEndpoint<Id extends PipedreamOperationId> =
	CorsairEndpoint<
		PipedreamContext,
		PipedreamOperationInputs[Id],
		PipedreamOperationOutputs[Id]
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
										pipedreamInputFields(id)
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
 * `pipedream-fileStash-downloadFile.zip`.
 */
export function fileNameFor(id: string, contentType?: string | null): string {
	const what = id
		.replace(/\./g, '-')
		.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const extension = EXTENSIONS[type];
	return `pipedream-${what}${extension ? `.${extension}` : ''}`;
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
		throw new Error(`Pipedream ${id} answered with a body that is not JSON`);
	}
}

/**
 * A download's body is usable when it isn't empty or an HTML page (a login
 * page, a proxy error), unless the route documents HTML.
 */
export function isUsableFile(
	operation: PipedreamOperationDefinition,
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
 * Query values: lists repeat the key, maps go out as `name[key]=value`.
 */
// `unknown` because query values are validated scalars, lists or maps.
export function queryValue(value: unknown): unknown {
	if (Array.isArray(value)) {
		return value.map((item) =>
			typeof item === 'object' && item !== null ? JSON.stringify(item) : item,
		);
	}
	// A map goes through as is: core writes it as `name[key]=value` (deepObject).
	return value;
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
 * Y90: a write Pipedream answered with a 2xx has landed. When its answer is not
 * the documented shape (a body where none is documented, an HTML page, text,
 * other fields), it comes back as it came, masked like any answer (Y110),
 * with a note: never as an error, which would invite the agent to send the
 * write again. Core hands back a success without its exact code, so the
 * status is `2xx`.
 */
export function landedWrite(
	id: string,
	why: string,
	// `unknown` because the answer is whatever Pipedream sent.
	answer: unknown,
): { landed: true; status: '2xx'; note: string; answer: unknown } {
	return {
		landed: true,
		status: '2xx',
		note: `Pipedream answered ${id} with a 2xx, so the write is done, but the answer was ${why}. Don't send it again: read the record to check it.`,
		answer: answer ?? null,
	};
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createPipedreamOperation<Id extends PipedreamOperationId>(
	id: Id,
): PipedreamOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = pipedreamOperationFor(id);
		const parsedInput = getPipedreamInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for pipedream ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = pipedreamInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		// `unknown` because a raw body is a validated JSON value or a file.
		let rawBody: unknown;
		// `unknown` because proxy fields are a validated URL string and string maps.
		const proxy: Record<string, unknown> = {};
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
					query[field.wire] = queryValue(value);
					break;
				case 'proxy':
					proxy[field.name] = value;
					break;
			}
		}

		// Proxy routes: the target URL with its query goes base64-encoded in the
		// path, and each header with the `x-pd-proxy-` prefix (Pipedream's SDK,
		// ProxyClient). Both are checked before anything is sent.
		const isProxy = PIPEDREAM_PROXY_OPERATIONS.has(id);
		const proxyUrl = String(proxy.url ?? '');
		const proxyParams = proxy.params as Record<string, string> | undefined;
		const proxyHeaders = proxy.headers as Record<string, string> | undefined;
		if (isProxy) {
			pathParameters.url_64 = pipedreamProxyUrl64(proxyUrl, proxyParams);
		}

		const request: PipedreamRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			...(isProxy ? { headers: pipedreamProxyHeaders(proxyHeaders) } : {}),
			// A route that may answer with no body is read as bytes: core turns
			// both an empty body and JSON it can't decode into `undefined`, and
			// only the second is an error.
			...(operation.emptyOk || operation.response === 'empty'
				? { responseType: 'binary' as const }
				: {}),
			sensitive: customerMapKeys(operation.input, parsedInput.data),
			kept: listedValuesSent(operation.input, parsedInput.data),
		};
		if (isProxy) {
			request.sensitive = [
				...(request.sensitive ?? []),
				...pipedreamProxySensitive(proxyUrl, proxyParams, proxyHeaders),
			];
		}
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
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
		if (isProxy) {
			// The app's own answer, read as bytes: JSON, text or a file comes back
			// as it came, and an empty body as a success. A 2xx is never an error
			// here (Y90); Pipedream's and the app's errors still throw.
			request.responseType = 'binary';
			const binary = await makePipedreamRequest(ctx, request);
			if (!isBinaryResponse(binary)) {
				throw new Error(`Pipedream ${id} returned no answer`);
			}
			const answer = pipedreamProxyAnswer(id, binary);
			await logEventFromContext(
				ctx,
				'pipedream.operation',
				{ operationId: id },
				'completed',
			);
			return answer as PipedreamOperationOutputs[Id];
		}
		if (operation.response === 'file') {
			request.responseType = 'binary';
			const binary = await makePipedreamRequest(ctx, request);
			if (!isBinaryResponse(binary))
				throw new Error('Pipedream returned no file');
			if (!isUsableFile(operation, binary.bytes, binary.contentType)) {
				throw new Error(`Pipedream ${id} answered without a file`);
			}
			response = toFileOutput(binary.bytes, binary.contentType, {
				filename: fileNameFor(id, binary.contentType),
			});
		} else if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer. A body
			// is still read: any body there (JSON or not) means the route did
			// something other than documented, so it throws instead of counting
			// as a success.
			const answer = readAnswer(await makePipedreamRequest(ctx, request));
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
					`Pipedream ${id} answered with a body; the route is documented without one`,
				);
			}
		} else {
			// Read as bytes, so an empty 2xx is told from a body that isn't JSON (Y105).
			request.responseType = 'binary';
			const result = await makePipedreamRequest(ctx, request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a Pipedream answer.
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
				throw new Error(`Pipedream ${id} answered with ${answer.why}`);
			}
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = emptyAnswer
			? ({ success: true, data: response } as const)
			: getPipedreamOutputSchema(id).safeParse(response);
		if (write && (unexpected !== undefined || !parsedOutput.success)) {
			await logEventFromContext(
				ctx,
				'pipedream.operation',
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
				withoutPipedreamSecrets(id, response),
			) as unknown as PipedreamOperationOutputs[Id];
		}
		if (!parsedOutput.success) {
			throw new Error(
				`Pipedream ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold end-user accounts, app data and trigger events: log only which operation ran.
		await logEventFromContext(
			ctx,
			'pipedream.operation',
			{ operationId: id },
			'completed',
		);
		// Credentials and signing keys never leave in an answer (secrets.ts).
		return withoutPipedreamSecrets(
			id,
			parsedOutput.data,
		) as PipedreamOperationOutputs[Id];
	};
}

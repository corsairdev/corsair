import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { FellowRequest } from '../client';
import { makeFellowRequest } from '../client';
import type { FellowContext } from '../index';
import {
	customerMapKeys,
	fellowInputFields,
	fellowOperationFor,
	getFellowInputSchema,
	getFellowOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	FellowOperationId,
	FellowOperationInputs,
	FellowOperationOutputs,
} from './operation-types';

export type FellowOperationEndpoint<Id extends FellowOperationId> =
	CorsairEndpoint<
		FellowContext,
		FellowOperationInputs[Id],
		FellowOperationOutputs[Id]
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
					? `${unknown} unknown field${unknown === 1 ? '' : 's'} (${Array(
							unknown,
						)
							.fill(MASKED_KEY)
							.join(', ')})${
							issue.path.length === 0 && mode === 'input'
								? `; this operation takes ${
										fellowInputFields(id)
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

/**
 * A recording's `media_url` is a pre-signed link to its media file: anyone
 * holding it can download the recording until it expires. The plugin never
 * asks for it (`media_url` is not an input) and drops it from an answer that
 * carries one anyway.
 */
// `unknown` because the response is untrusted until the output schema parses it.
export function withoutMediaUrls(id: string, response: unknown): unknown {
	// `unknown` because each recording is untrusted provider JSON.
	const strip = (recording: unknown): unknown => {
		// Only a recording object loses `media_url`; an array or any other
		// value is left as sent, so the output schema refuses it.
		if (
			typeof recording !== 'object' ||
			recording === null ||
			Array.isArray(recording)
		) {
			return recording;
		}
		const { media_url: _dropped, ...rest } = recording as Record<
			string,
			unknown
		>;
		return rest;
	};
	if (typeof response !== 'object' || response === null) return response;
	// `unknown` because the answer's fields are narrowed one by one.
	const body = response as Record<string, unknown>;
	if (id === 'recordings.get' && 'recording' in body) {
		return { ...body, recording: strip(body.recording) };
	}
	const page = body.recordings as Record<string, unknown> | undefined;
	if (id === 'recordings.list' && page && Array.isArray(page.data)) {
		return { ...body, recordings: { ...page, data: page.data.map(strip) } };
	}
	return response;
}

/** Input keys refused anywhere in an input (X6, X36): `media_url` asks Fellow for a pre-signed media link. */
const REFUSED_KEYS = new Set(['media_url']);

/** The first refused key in an input, at any depth (filters and `include` too). */
// `unknown` because the input is any validated JSON value.
export function refusedKeyIn(value: unknown, depth = 0): string | undefined {
	if (depth > 16 || typeof value !== 'object' || value === null)
		return undefined;
	for (const [key, inner] of Object.entries(value)) {
		if (REFUSED_KEYS.has(key)) return key;
		const found = refusedKeyIn(inner, depth + 1);
		if (found) return found;
	}
	return undefined;
}

/** The key each POST list's page sits under in Fellow's reference. */
const LIST_WRAPPERS: Readonly<Record<string, string>> = {
	'notes.list': 'notes',
	'recordings.list': 'recordings',
	'uploads.list': 'uploads',
	'actionItems.list': 'action_items',
};

/**
 * Fellow's reference wraps a list page (`{ notes: { page_info, data } }`);
 * its pagination and notes guides show the page bare (`{ page_info, data }`).
 * Both are accepted, and the answer is always the wrapped form.
 */
// `unknown` because the response is untrusted until the output schema parses it.
export function wrappedPage(id: string, response: unknown): unknown {
	const key = LIST_WRAPPERS[id];
	if (
		!key ||
		typeof response !== 'object' ||
		response === null ||
		Array.isArray(response) ||
		key in response
	) {
		return response;
	}
	return 'page_info' in response && 'data' in response
		? { [key]: response }
		: response;
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createFellowOperation<Id extends FellowOperationId>(
	id: Id,
): FellowOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = fellowOperationFor(id);
		const parsedInput = getFellowInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for fellow ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		const refused = refusedKeyIn(parsedInput.data);
		if (refused) {
			throw new Error(
				`Invalid input for fellow ${id}: ${refused} is not available through this plugin (a pre-signed link to the recording file)`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = fellowInputFields(id);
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
			if (value === undefined || value === null) continue;
			switch (field.in) {
				case 'path':
					pathParameters[field.wire] = String(value);
					break;
				case 'header':
					headers[field.header ?? field.wire] = String(value);
					break;
				case 'query':
					query[field.wire] = value;
					break;
			}
		}

		const request: FellowRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
			sensitive: customerMapKeys(operation.input, parsedInput.data),
		};
		// Fields the vendor sets itself never go back, even when the caller passes an object it read.
		for (const name of operation.serverSetFields ?? []) delete valid[name];
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		if (operation.request === 'json') request.body = body;

		let response = await makeFellowRequest(ctx, request);
		// Core hands back a non-JSON body as a string; an HTML page there is a
		// proxy or login page, never a Fellow answer.
		if (
			typeof response === 'string' &&
			/^\s*<(!doctype|html)/i.test(response)
		) {
			throw new Error(`Fellow ${id} answered with an HTML page, not JSON`);
		}
		if (response === undefined) {
			throw new Error(`Fellow ${id} answered without a valid JSON body`);
		}
		response = withoutMediaUrls(id, wrappedPage(id, response));

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getFellowOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`Fellow ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold meeting content, transcripts, attendee names and emails: log only which operation ran.
		await logEventFromContext(
			ctx,
			'fellow.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as FellowOperationOutputs[Id];
	};
}

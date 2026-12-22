import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { ReadaiRequest } from '../client';
import { makeReadaiRequest } from '../client';
import type { ReadaiContext } from '../index';
import {
	customerMapKeys,
	getReadaiInputSchema,
	getReadaiOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	readaiInputFields,
	readaiOperationFor,
} from './openapi-schema';
import type {
	ReadaiOperationId,
	ReadaiOperationInputs,
	ReadaiOperationOutputs,
} from './operation-types';

export type ReadaiOperationEndpoint<Id extends ReadaiOperationId> =
	CorsairEndpoint<
		ReadaiContext,
		ReadaiOperationInputs[Id],
		ReadaiOperationOutputs[Id]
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
										readaiInputFields(id)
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
 * `recording_download` is a pre-signed link to the recording file (an S3 URL
 * that carries its own AWS security token). The plugin never asks for it, and
 * removes it from any meeting that carries it anyway, on a single meeting or
 * on every meeting of a page.
 */
// `unknown` because the response is untrusted until the output schema parses it.
export function withoutRecordingLinks(response: unknown): unknown {
	// `unknown` because a meeting is any JSON object until it is parsed.
	const strip = (meeting: unknown): unknown => {
		if (
			typeof meeting !== 'object' ||
			meeting === null ||
			Array.isArray(meeting)
		) {
			return meeting;
		}
		const { recording_download: _link, ...rest } = meeting as Record<
			string,
			unknown
		>;
		return rest;
	};
	const top = strip(response);
	if (typeof top !== 'object' || top === null || Array.isArray(top)) return top;
	// `unknown` because the page's fields are narrowed one by one.
	const page = top as Record<string, unknown>;
	return Array.isArray(page.data)
		? { ...page, data: page.data.map(strip) }
		: page;
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each field goes to the path or the query string as the manifest says (every
 * Read AI route is a GET without a body).
 */
export function createReadaiOperation<Id extends ReadaiOperationId>(
	id: Id,
): ReadaiOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = readaiOperationFor(id);
		const parsedInput = getReadaiInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for readai ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		for (const field of readaiInputFields(id)) {
			const value = (parsedInput.data as Record<string, unknown>)[field.name];
			if (value === undefined || value === null) continue;
			if (field.in === 'path') pathParameters[field.wire] = String(value);
			else if (field.in === 'query') {
				// A list repeats the key: `expand[]=summary&expand[]=metrics`.
				query[field.wire] = value;
			}
		}

		const request: ReadaiRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
			sensitive: customerMapKeys(operation.input, parsedInput.data),
		};
		const result = await makeReadaiRequest(ctx, request);
		// Core hands back a non-JSON body as a string; an HTML page there is a
		// proxy or login page, never a Read AI answer.
		if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
			throw new Error(`Read AI ${id} answered with an HTML page, not JSON`);
		}
		if (result === undefined || typeof result !== 'object') {
			throw new Error(`Read AI ${id} answered without a valid JSON body`);
		}
		const response = withoutRecordingLinks(result);

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getReadaiOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`Read AI ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold meeting transcripts, summaries, participant names and emails: log only which operation ran.
		await logEventFromContext(
			ctx,
			'readai.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as ReadaiOperationOutputs[Id];
	};
}

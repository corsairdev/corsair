import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { ZyteRequest } from '../client';
import { makeZyteRequest } from '../client';
import type { ZyteContext } from '../index';
import {
	customerMapKeys,
	getZyteInputSchema,
	getZyteOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	zyteInputFields,
	zyteOperationFor,
} from './openapi-schema';
import type {
	ZyteOperationId,
	ZyteOperationInputs,
	ZyteOperationOutputs,
} from './operation-types';

export type ZyteOperationEndpoint<Id extends ZyteOperationId> = CorsairEndpoint<
	ZyteContext,
	ZyteOperationInputs[Id],
	ZyteOperationOutputs[Id]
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
										zyteInputFields(id)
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

/** Marks a 2xx that came back without a body. */
const EMPTY = Symbol('empty');

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createZyteOperation<Id extends ZyteOperationId>(
	id: Id,
): ZyteOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = zyteOperationFor(id);
		const parsedInput = getZyteInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for zyte ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = zyteInputFields(id);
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
			}
		}

		const request: ZyteRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
			sensitive: customerMapKeys(operation.input, parsedInput.data),
		};
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		// A preset switches its output on; its input schema has no such field.
		if (operation.presetBody) Object.assign(body, operation.presetBody);
		request.body = body;

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		let result = await makeZyteRequest(ctx, request);
		// Core hands back a non-JSON body as a string; an HTML page there is a
		// proxy or login page, never a Zyte answer.
		if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
			throw new Error(`Zyte ${id} answered with an HTML page, not JSON`);
		}
		if (result === undefined) {
			throw new Error(`Zyte ${id} answered without a valid JSON body`);
		}
		response = result === EMPTY ? { success: true } : result;

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getZyteOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`Zyte ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold web pages and extracted data: log only which operation ran.
		await logEventFromContext(
			ctx,
			'zyte.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as ZyteOperationOutputs[Id];
	};
}

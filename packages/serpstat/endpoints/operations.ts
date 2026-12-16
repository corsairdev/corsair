import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { SerpstatRequest } from '../client';
import { makeSerpstatRequest } from '../client';
import type { SerpstatContext } from '../index';
import {
	customerMapKeys,
	getSerpstatInputSchema,
	getSerpstatOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	serpstatInputFields,
	serpstatOperationFor,
} from './openapi-schema';
import type {
	SerpstatOperationId,
	SerpstatOperationInputs,
	SerpstatOperationOutputs,
} from './operation-types';

export type SerpstatOperationEndpoint<Id extends SerpstatOperationId> =
	CorsairEndpoint<
		SerpstatContext,
		SerpstatOperationInputs[Id],
		SerpstatOperationOutputs[Id]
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
										serpstatInputFields(id)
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
 * One endpoint per manifest operation. The caller passes one flat object,
 * sent as the JSON-RPC call's `params`; the endpoint returns its `result`.
 */
export function createSerpstatOperation<Id extends SerpstatOperationId>(
	id: Id,
): SerpstatOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = serpstatOperationFor(id);
		const parsedInput = getSerpstatInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for serpstat ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = serpstatInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const request: SerpstatRequest = {
			rpcMethod: operation.rpcMethod,
			params: {},
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
			sensitive: customerMapKeys(operation.input, parsedInput.data),
		};
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		request.params = body;

		// `unknown` because the response is untrusted until the output schema parses it.
		const result: unknown = await makeSerpstatRequest(ctx, request);
		// Core hands back a non-JSON body as a string; an HTML page there is a
		// proxy or login page, never a Serpstat answer. A JSON answer with
		// neither `result` nor `error` comes back undefined.
		if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
			throw new Error(`Serpstat ${id} answered with an HTML page, not JSON`);
		}
		if (result === undefined) {
			throw new Error(`Serpstat ${id} answered without a valid JSON body`);
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getSerpstatOutputSchema(id).safeParse(result);
		if (!parsedOutput.success) {
			throw new Error(
				`Serpstat ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold SEO data: domains, keywords, backlinks, URLs and AI Overview mentions: log only which operation ran.
		await logEventFromContext(
			ctx,
			'serpstat.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as SerpstatOperationOutputs[Id];
	};
}

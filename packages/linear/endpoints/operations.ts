import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import {
	LinearGraphQLError,
	linearSentStrings,
	makeLinearGraphQLRequest,
	scrubLinearMessage,
} from '../graphql-client';
import type { LinearContext } from '../index';
import type {
	LinearOperationId,
	LinearOperationInputs,
	LinearOperationOutputs,
} from './generated/operation-types';
import {
	getLinearInputSchema,
	getLinearOutputSchema,
	linearInputFieldNames,
	linearOperationFor,
} from './graphql-schema';

export type LinearOperationEndpoint<Id extends LinearOperationId> =
	CorsairEndpoint<
		LinearContext,
		LinearOperationInputs[Id],
		LinearOperationOutputs[Id]
	>;

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
};

/**
 * Issue paths and zod's messages, which name what was expected rather than
 * the value sent. For unknown arguments the message lists the ones the
 * operation takes instead of echoing the caller's keys.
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
				issue.path.map(String).join('.') ||
				(mode === 'input' ? 'input' : 'response');
			const message =
				issue.code === 'unrecognized_keys'
					? issue.path.length === 0 && mode === 'input'
						? `unknown field; this operation takes ${linearInputFieldNames(id).join(', ') || 'no fields'}`
						: 'unknown field'
					: issue.message;
			return `${where}: ${message}`;
		})
		.join('; ');
}

/**
 * A mutation payload that didn't report `success: true`. Linear reports most
 * failures as GraphQL errors; a payload that comes back unsuccessful (or
 * without `success`) didn't do the change either, and a write is never
 * reported done without Linear saying so. Some payloads explain why in
 * `error` (a GitLab connection test): that text is kept, scrubbed of every
 * value sent.
 */
function payloadFailure(
	field: string,
	// `unknown` because the payload is unparsed provider JSON.
	result: unknown,
	// `unknown` because the variables differ per operation.
	variables: Record<string, unknown>,
	key: string,
): LinearGraphQLError {
	const record =
		typeof result === 'object' && result !== null
			? // `unknown` because the payload is provider JSON until the output schema parses it.
				(result as { success?: unknown; error?: unknown })
			: {};
	if (record.success !== false) {
		return new LinearGraphQLError(
			502,
			[`${field} answered without success: true`],
			[],
		);
	}
	const reason =
		typeof record.error === 'string' && record.error.length > 0
			? `: ${scrubLinearMessage(record.error, linearSentStrings(variables, key)).slice(0, 300)}`
			: '';
	return new LinearGraphQLError(
		409,
		[`${field} reported success: false${reason}`],
		[],
	);
}

/**
 * One endpoint per generated operation. The validated input is the GraphQL
 * variables; the document is fixed per operation, so a caller can't add
 * fields or other operations to it.
 */
export function createLinearOperation<Id extends LinearOperationId>(
	id: Id,
): LinearOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = linearOperationFor(id);
		const parsedInput = getLinearInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			throw new Error(
				`Invalid input for linear ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// `unknown` because the variables differ per operation; each was just validated.
		const variables: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(parsedInput.data)) {
			if (value !== undefined) variables[name] = value;
		}
		const data = await makeLinearGraphQLRequest(ctx.key, {
			query: operation.document,
			field: operation.field,
			variables,
		});
		const result = data[operation.field];
		if (operation.payload) {
			const success =
				typeof result === 'object' && result !== null
					? // `unknown` because the payload is provider JSON until the output schema parses it.
						(result as { success?: unknown }).success
					: undefined;
			if (success !== true) {
				throw payloadFailure(operation.field, result, variables, ctx.key);
			}
		}
		// The output schema is built from the selected fields; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getLinearOutputSchema(id).safeParse(result);
		if (!parsedOutput.success) {
			throw new Error(
				`Linear ${id} response did not match its schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}
		// Inputs and results hold titles, comments and emails: log only which operation ran.
		await logEventFromContext(
			ctx,
			'linear.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as LinearOperationOutputs[Id];
	};
}

import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { makeBraintreeRequest } from '../client';
import type { BraintreeContext } from '../index';
import {
	braintreeInputFieldNames,
	braintreeOperationFor,
	getBraintreeInputSchema,
	getBraintreeOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	BraintreeOperationId,
	BraintreeOperationInputs,
	BraintreeOperationOutputs,
} from './operation-types';

export type BraintreeOperationEndpoint<Id extends BraintreeOperationId> =
	CorsairEndpoint<
		BraintreeContext,
		BraintreeOperationInputs[Id],
		BraintreeOperationOutputs[Id]
	>;

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
	keys?: readonly string[];
};

/**
 * Issue paths and zod's messages, which name what was expected rather than the
 * value sent. Map keys are masked, and so is every unknown key the caller
 * sent; the message lists the fields the operation takes instead.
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
										braintreeInputFieldNames(id).join(', ') || 'no fields'
									}`
								: ''
						}`
					: issue.message;
			return `${where}: ${message}`;
		})
		.join('; ');
}

// `unknown` because a connection is untrusted JSON until the output schema parses it.
function asRecord(value: unknown): Record<string, unknown> | undefined {
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: undefined;
}

/**
 * A Relay connection (`{ edges: [{ node }], pageInfo }`) as
 * `{ items, pageInfo }`. A null connection (where the schema allows one)
 * is passed on; anything without an `edges` list is an error.
 */
// `unknown` because the connection is untrusted until the output schema parses it.
export function flattenConnection(value: unknown): unknown {
	if (value === null || value === undefined) return value;
	const connection = asRecord(value);
	if (!connection || !Array.isArray(connection.edges)) {
		// Not a connection at all: refused, never passed on as an empty page.
		throw new Error('Braintree answered a list without its edges');
	}
	const items = [];
	for (const edge of connection.edges) {
		if (edge === null) continue;
		const record = asRecord(edge);
		if (!record || !Object.hasOwn(record, 'node')) {
			throw new Error('Braintree answered a list with an invalid edge');
		}
		if (record.node !== null) items.push(record.node);
	}
	return { items, pageInfo: connection.pageInfo };
}

/**
 * One endpoint per root field. The validated input is the GraphQL variables;
 * the document is fixed per operation (built from the schema), so a caller
 * can't add fields or other operations to it.
 */
export function createBraintreeOperation<Id extends BraintreeOperationId>(
	id: Id,
): BraintreeOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = braintreeOperationFor(id);
		const parsedInput = getBraintreeInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for braintree ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// `unknown` because the variables differ per operation; each was just validated.
		const variables: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(parsedInput.data)) {
			if (value !== undefined) variables[name] = value;
		}
		const data = await makeBraintreeRequest(ctx, {
			query: operation.document,
			field: operation.field,
			variables,
		});
		const raw = data[operation.field];
		const response = operation.connection ? flattenConnection(raw) : raw;

		// The output schema is built from the selected fields; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getBraintreeOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`Braintree ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold variable values, secrets, logs and emails:
		// log only which operation ran.
		await logEventFromContext(
			ctx,
			'braintree.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as BraintreeOperationOutputs[Id];
	};
}

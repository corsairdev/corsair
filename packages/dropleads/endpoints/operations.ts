import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { DropleadsRequest } from '../client';
import { makeDropleadsRequest } from '../client';
import type { DropleadsContext } from '../index';
import {
	dropleadsInputFields,
	dropleadsOperationFor,
	getDropleadsInputSchema,
	getDropleadsOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	DropleadsOperationId,
	DropleadsOperationInputs,
	DropleadsOperationOutputs,
} from './operation-types';

export type DropleadsOperationEndpoint<Id extends DropleadsOperationId> =
	CorsairEndpoint<
		DropleadsContext,
		DropleadsOperationInputs[Id],
		DropleadsOperationOutputs[Id]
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
										dropleadsInputFields(id)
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

export function createDropleadsOperation<Id extends DropleadsOperationId>(
	id: Id,
): DropleadsOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = dropleadsOperationFor(id);
		const parsedInput = getDropleadsInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for dropleads ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		const request: DropleadsRequest = {
			method: operation.method,
			path: operation.path,
			body: operation.request === 'json' ? parsedInput.data : undefined,
		};
		const { output } = await makeDropleadsRequest(ctx.key, id, request);
		const parsedOutput = getDropleadsOutputSchema(id).safeParse(output);
		if (!parsedOutput.success) {
			throw new Error(
				`DropLeads ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold B2B contact, email verification and company records: log only which operation ran.
		if (ctx.database)
			await logEventFromContext(
				ctx,
				'dropleads.operation',
				{ operationId: id },
				'completed',
			);
		return parsedOutput.data as DropleadsOperationOutputs[Id];
	};
}

import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { ScrubbyRequest } from '../client';
import { makeScrubbyRequest } from '../client';
import type { ScrubbyContext } from '../index';
import {
	getScrubbyInputSchema,
	getScrubbyOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	scrubbyInputFields,
	scrubbyOperationFor,
} from './openapi-schema';
import type {
	ScrubbyOperationId,
	ScrubbyOperationInputs,
	ScrubbyOperationOutputs,
} from './operation-types';

export type ScrubbyOperationEndpoint<Id extends ScrubbyOperationId> =
	CorsairEndpoint<
		ScrubbyContext,
		ScrubbyOperationInputs[Id],
		ScrubbyOperationOutputs[Id]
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
										scrubbyInputFields(id)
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

export function createScrubbyOperation<Id extends ScrubbyOperationId>(
	id: Id,
): ScrubbyOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = scrubbyOperationFor(id);
		const parsedInput = getScrubbyInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for scrubby ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		const request: ScrubbyRequest = {
			method: operation.method,
			path: operation.path,
			body: parsedInput.data,
		};
		const { output } = await makeScrubbyRequest(ctx.key, id, request);
		const parsedOutput = getScrubbyOutputSchema(id).safeParse(output);
		if (!parsedOutput.success) {
			throw new Error(
				`Scrubby ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold B2B contact, email verification and company records: log only which operation ran.
		if (ctx.database)
			await logEventFromContext(
				ctx,
				'scrubby.operation',
				{ operationId: id },
				'completed',
			);
		return parsedOutput.data as ScrubbyOperationOutputs[Id];
	};
}

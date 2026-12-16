import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { QuickenrichRequest } from '../client';
import { makeQuickenrichRequest } from '../client';
import type { QuickenrichContext } from '../index';
import {
	getQuickenrichInputSchema,
	getQuickenrichOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	quickenrichInputFields,
	quickenrichOperationFor,
} from './openapi-schema';
import type {
	QuickenrichOperationId,
	QuickenrichOperationInputs,
	QuickenrichOperationOutputs,
} from './operation-types';

export type QuickenrichOperationEndpoint<Id extends QuickenrichOperationId> =
	CorsairEndpoint<
		QuickenrichContext,
		QuickenrichOperationInputs[Id],
		QuickenrichOperationOutputs[Id]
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
										quickenrichInputFields(id)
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

export function createQuickenrichOperation<Id extends QuickenrichOperationId>(
	id: Id,
): QuickenrichOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = quickenrichOperationFor(id);
		const parsedInput = getQuickenrichInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for quickenrich ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		const query: Record<string, string> = {};
		const pathValues: Record<string, string> = {};
		const body: Record<string, unknown> = {};
		for (const field of quickenrichInputFields(id)) {
			const value = parsedInput.data[field.name];
			if (value === undefined) continue;
			if (field.in === 'query' && value !== null)
				query[field.wire] = String(value);
			if (field.in === 'path') pathValues[field.wire] = String(value);
			if (field.in === 'body') body[field.wire] = value;
		}
		const request: QuickenrichRequest = {
			method: operation.method,
			path: operation.path,
			pathValues,
			query,
			body: operation.request === 'json' ? body : undefined,
		};
		const { output } = await makeQuickenrichRequest(ctx.key, id, request);
		const parsedOutput = getQuickenrichOutputSchema(id).safeParse(output);
		if (!parsedOutput.success) {
			throw new Error(
				`QuickEnrich ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold B2B contact, email verification and company records: log only which operation ran.
		if (ctx.database)
			await logEventFromContext(
				ctx,
				'quickenrich.operation',
				{ operationId: id },
				'completed',
			);
		return parsedOutput.data as QuickenrichOperationOutputs[Id];
	};
}

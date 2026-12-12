import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { LivestormRequest } from '../client';
import { makeLivestormRequest } from '../client';
import type { LivestormContext } from '../index';
import { objectOf } from '../privacy';
import {
	getLivestormInputSchema,
	getLivestormOutputSchema,
	livestormInputFields,
	livestormOperationFor,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	LivestormOperationId,
	LivestormOperationInputs,
	LivestormOperationOutputs,
} from './operation-types';

export type LivestormOperationEndpoint<Id extends LivestormOperationId> =
	CorsairEndpoint<
		LivestormContext,
		LivestormOperationInputs[Id],
		LivestormOperationOutputs[Id]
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
										livestormInputFields(id)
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

export function createLivestormOperation<Id extends LivestormOperationId>(
	id: Id,
): LivestormOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = livestormOperationFor(id);
		const parsedInput = getLivestormInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for livestorm ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		const query: Record<string, string> = {};
		const pathValues: Record<string, string> = {};
		const body: Record<string, unknown> = {};
		for (const field of livestormInputFields(id)) {
			const value = parsedInput.data[field.name];
			if (value === undefined) continue;
			if (field.in === 'query' && value !== null)
				query[field.wire] = Array.isArray(value)
					? value.join(',')
					: String(value);
			if (field.in === 'path') pathValues[field.wire] = String(value);
			if (field.in === 'body') body[field.wire] = value;
		}
		const request: LivestormRequest = {
			method: operation.method,
			path: operation.path,
			pathValues,
			query,
			body: operation.request === 'json' ? body : undefined,
		};
		const { output } = await makeLivestormRequest(ctx.key, id, request);
		const pingBody = id === 'identity.ping' ? objectOf(output) : undefined;
		const confirmedEmpty =
			output === undefined || (pingBody && Object.keys(pingBody).length === 0);
		if (operation.response === 'empty' && !confirmedEmpty)
			throw new Error(`Livestorm ${id} returned an unexpected response body`);
		const candidate =
			operation.response === 'empty' ? { success: true } : output;
		const parsedOutput = getLivestormOutputSchema(id).safeParse(candidate);
		if (!parsedOutput.success) {
			throw new Error(
				`Livestorm ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold B2B contact, email verification and company records: log only which operation ran.
		if (ctx.database)
			await logEventFromContext(
				ctx,
				'livestorm.operation',
				{ operationId: id },
				'completed',
			);
		return parsedOutput.data as LivestormOperationOutputs[Id];
	};
}

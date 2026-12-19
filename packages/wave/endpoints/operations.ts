import type { CorsairEndpoint } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { makeWaveRequest } from '../client';
import documents from '../graphql-operations.json';
import type { WaveContext } from '../index';
import {
	getWaveInputSchema,
	getWaveOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	waveInputFields,
} from './openapi-schema';
import type {
	WaveOperationId,
	WaveOperationInputs,
	WaveOperationOutputs,
} from './operation-types';

export type WaveOperationEndpoint<Id extends WaveOperationId> = CorsairEndpoint<
	WaveContext,
	WaveOperationInputs[Id],
	WaveOperationOutputs[Id] | { ok: true; status: number; body?: unknown }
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
										waveInputFields(id)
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

/** Validates the variables and runs the operation's fixed GraphQL document. */
export function createWaveOperation<Id extends WaveOperationId>(
	id: Id,
): WaveOperationEndpoint<Id> {
	return async (ctx, input) => {
		const parsed = getWaveInputSchema(id).safeParse(input ?? {});
		if (!parsed.success) {
			throw new Error(
				`Invalid Wave input for ${id}: ${describeIssues(id, parsed.error.issues, 'input', 5)}`,
			);
		}
		const received = await makeWaveRequest(ctx.key, id, parsed.data).catch(
			async (error) => {
				// Every refresh ends the previous access token, so one that looks
				// fresh may be dead. Core retries reads; a mutation Wave refused
				// with 401 never ran, so it is sent once more with a new token.
				const refresh = (
					ctx as WaveContext & { _refreshAuth?: () => Promise<string> }
				)._refreshAuth;
				if (
					!documents[id].mutation ||
					!(error instanceof ApiError) ||
					error.status !== 401 ||
					!refresh
				)
					throw error;
				return makeWaveRequest(await refresh(), id, parsed.data);
			},
		);
		const result = getWaveOutputSchema(id).safeParse(received.body);
		if (result.success) return result.data as WaveOperationOutputs[Id];
		if (documents[id].mutation && received.body !== undefined) {
			return { ok: true, status: received.status, body: received.body };
		}
		throw new Error(
			`Invalid Wave response for ${id}: ${describeIssues(id, result.error.issues, 'output', 4)}`,
		);
	};
}

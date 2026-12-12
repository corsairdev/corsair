import type { CorsairEndpoint } from 'corsair/core';
import type { JazzhrRequest } from '../client';
import { makeJazzhrRequest } from '../client';
import type { JazzhrContext } from '../index';
import { safeOutput } from '../privacy';
import {
	getJazzhrInputSchema,
	getJazzhrOutputSchema,
	jazzhrInputFields,
	jazzhrOperationFor,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	JazzhrOperationId,
	JazzhrOperationInputs,
	JazzhrOperationOutputs,
} from './operation-types';

export type JazzhrOperationEndpoint<Id extends JazzhrOperationId> =
	CorsairEndpoint<
		JazzhrContext,
		JazzhrOperationInputs[Id],
		JazzhrOperationOutputs[Id]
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
										jazzhrInputFields(id)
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

export function createJazzhrOperation<Id extends JazzhrOperationId>(
	id: Id,
): JazzhrOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = jazzhrOperationFor(id);
		const parsedInput = getJazzhrInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			throw new Error(
				`Invalid JazzHR input for ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		const method = operation.method;
		if (method !== 'GET' && method !== 'POST')
			throw new Error('Unsupported JazzHR method.');
		const request: JazzhrRequest = {
			method,
			path: operation.path,
			pathParameters: {},
			filters: {},
		};
		if (method === 'POST') request.body = {};
		for (const field of jazzhrInputFields(id)) {
			const value = parsedInput.data[field.name];
			if (value === undefined) continue;
			switch (field.in) {
				case 'path':
					request.pathParameters[field.wire] = String(value);
					break;
				case 'query':
					request.filters[field.wire] = String(value);
					break;
				case 'body':
					if (request.body) request.body[field.wire] = value;
					break;
				default:
					throw new Error('Unsupported JazzHR request field.');
			}
		}

		const reply = await makeJazzhrRequest(ctx.key, id, request);
		const result = safeOutput(reply.body, ctx.key);
		const writeHint =
			method === 'POST' ? ' The write may already have applied.' : '';
		if (result === undefined) {
			// Accepted and No Content explicitly acknowledge the operation without a result.
			if (method === 'POST' && (reply.status === 202 || reply.status === 204))
				return { ok: true, status: reply.status } as JazzhrOperationOutputs[Id];
			throw new Error(
				`JazzHR ${id} returned an empty response (HTTP ${reply.status}).${writeHint}`,
			);
		}
		const parsed = getJazzhrOutputSchema(id).safeParse(result);
		if (!parsed.success)
			throw new Error(
				`JazzHR ${id} response did not match its documented shape (HTTP ${reply.status}).${writeHint}`,
			);
		return parsed.data as JazzhrOperationOutputs[Id];
	};
}

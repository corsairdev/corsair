import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { AutoboundRequest } from '../client.js';
import { makeAutoboundRequest } from '../client.js';
import type { AutoboundContext } from '../index.js';
import { autoboundEndpointMeta } from './catalog.js';
import {
	autoboundInputFields,
	autoboundOperationFor,
	getAutoboundInputSchema,
	getAutoboundOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema.js';
import type {
	AutoboundOperationId,
	AutoboundOperationInputs,
	AutoboundOperationOutputs,
} from './operation-types.js';

export type AutoboundOperationEndpoint<Id extends AutoboundOperationId> =
	CorsairEndpoint<
		AutoboundContext,
		AutoboundOperationInputs[Id],
		AutoboundOperationOutputs[Id]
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
										autoboundInputFields(id)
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

export function createAutoboundOperation<Id extends AutoboundOperationId>(
	id: Id,
): AutoboundOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = autoboundOperationFor(id);
		const parsedInput = getAutoboundInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for autobound ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		const request: AutoboundRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters: {},
			query: {},
			headers: {},
			body: operation.request === 'json' ? {} : undefined,
		};
		for (const field of autoboundInputFields(id)) {
			const value = parsedInput.data[field.name];
			if (value === undefined) continue;
			switch (field.in) {
				case 'path':
					request.pathParameters[field.wire] = String(value);
					break;
				case 'header':
					request.headers[field.header ?? field.wire] = String(value);
					break;
				case 'query':
					if (value !== null)
						request.query[field.wire] =
							field.join && Array.isArray(value)
								? value.join(field.join)
								: value;
					break;
				case 'body':
					if (request.body) request.body[field.wire] = value;
					break;
			}
		}
		const result = await makeAutoboundRequest(ctx.key, id, request);
		const ack = {
			ok: true as const,
			status: result.status,
			responseHeaders: result.metadata,
		};
		const candidate = result.output ?? ack;
		const parsedOutput = getAutoboundOutputSchema(id).safeParse(candidate);
		const acceptedWrite = autoboundEndpointMeta[id].riskLevel !== 'read';
		if (!parsedOutput.success && !acceptedWrite) {
			throw new Error(
				`Autobound ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold signal, contact and alert data: log only which operation ran.
		if (ctx.database) {
			await logEventFromContext(
				ctx,
				'autobound.operation',
				{ operationId: id },
				'completed',
			);
		}
		// A successful write can land before the server finishes serializing its body.
		const output: unknown = parsedOutput.success
			? parsedOutput.data
			: { ...ack, response: result.output };
		return output as AutoboundOperationOutputs[Id];
	};
}

import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { sendFiberAi } from '../client';
import type { FiberAiContext } from '../index';
import { fiberaiEndpointMeta } from './catalog';
import {
	fiberaiInputFields,
	fiberaiOperationFor,
	getFiberAiInputSchema,
	getFiberAiOutputSchema,
	maskedIssuePath,
} from './openapi-schema';
import type {
	FiberAiOperationId,
	FiberAiOperationInputs,
	FiberAiOperationOutputs,
} from './operation-types';

export function createFiberAiOperation<Id extends FiberAiOperationId>(
	id: Id,
): CorsairEndpoint<
	FiberAiContext,
	FiberAiOperationInputs[Id],
	FiberAiOperationOutputs[Id]
> {
	return async (ctx, args) => {
		const operation = fiberaiOperationFor(id);
		const parsed = getFiberAiInputSchema(id).safeParse(args ?? {});
		if (!parsed.success) {
			const field = maskedIssuePath(
				id,
				parsed.error.issues[0]?.path ?? [],
				'input',
			);
			throw new Error(
				`Invalid FiberAi input for ${id}${field ? ` at ${field}` : ''}`,
			);
		}
		const values = parsed.data;
		let path = operation.path;
		const query = new URLSearchParams();
		const body: Record<string, unknown> = {};
		for (const field of fiberaiInputFields(id)) {
			const value = values[field.name];
			if (value === undefined) continue;
			if (field.in === 'path')
				path = path.replace(
					`{${field.wire}}`,
					encodeURIComponent(String(value)),
				);
			if (field.in === 'query' && value !== null) {
				for (const item of Array.isArray(value) ? value : [value])
					query.append(field.wire, String(item));
			}
			if (field.in === 'body') body[field.wire] = value;
		}
		const output = await sendFiberAi(
			ctx.key,
			operation.method,
			operation.path,
			path,
			query,
			operation.request === 'json' ? body : undefined,
			values,
			fiberaiEndpointMeta[id].riskLevel === 'read',
		);
		const result = getFiberAiOutputSchema(id).safeParse(output);
		if (!result.success) {
			const field = maskedIssuePath(
				id,
				result.error.issues[0]?.path ?? [],
				'output',
			);
			throw new Error(
				`Invalid FiberAi response for ${id}${field ? ` at ${field}` : ''}`,
			);
		}
		await logEventFromContext(
			ctx,
			'fiberai.operation',
			{ operationId: id },
			'completed',
		);
		return result.data as FiberAiOperationOutputs[Id];
	};
}

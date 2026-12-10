import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { sendLeadsforge } from '../client';
import type { LeadsforgeContext } from '../index';
import {
	getLeadsforgeInputSchema,
	getLeadsforgeOutputSchema,
	leadsforgeInputFields,
	leadsforgeOperationFor,
	maskedIssuePath,
} from './openapi-schema';
import type {
	LeadsforgeOperationId,
	LeadsforgeOperationInputs,
	LeadsforgeOperationOutputs,
} from './operation-types';

export function createLeadsforgeOperation<Id extends LeadsforgeOperationId>(
	id: Id,
): CorsairEndpoint<
	LeadsforgeContext,
	LeadsforgeOperationInputs[Id],
	LeadsforgeOperationOutputs[Id]
> {
	return async (ctx, args) => {
		const operation = leadsforgeOperationFor(id);
		const parsed = getLeadsforgeInputSchema(id).safeParse(args ?? {});
		if (!parsed.success) {
			const field = maskedIssuePath(
				id,
				parsed.error.issues[0]?.path ?? [],
				'input',
			);
			throw new Error(
				`Invalid Leadsforge input for ${id}${field ? ` at ${field}` : ''}`,
			);
		}
		const values = parsed.data;
		let path = operation.path;
		let idempotencyKey: string | undefined;
		const query = new URLSearchParams();
		const body: Record<string, unknown> = {};
		for (const field of leadsforgeInputFields(id)) {
			const value = values[field.name];
			if (value === undefined) continue;
			if (field.in === 'path') {
				path = path.replace(
					`{${field.wire}}`,
					encodeURIComponent(String(value)),
				);
			}
			if (field.in === 'header') idempotencyKey = String(value);
			if (field.in === 'query' && value !== null) {
				for (const item of Array.isArray(value) ? value : [value])
					query.append(field.wire, String(item));
			}
			if (field.in === 'body') body[field.wire] = value;
		}
		const output = await sendLeadsforge(ctx.key, {
			method: operation.method as 'GET' | 'POST',
			route: operation.path,
			path,
			query,
			idempotencyKey,
			body:
				operation.request === 'json' && !query.has('cursor') ? body : undefined,
			input: values,
		});
		const result = getLeadsforgeOutputSchema(id).safeParse(output);
		if (!result.success) {
			const field = maskedIssuePath(
				id,
				result.error.issues[0]?.path ?? [],
				'output',
			);
			throw new Error(
				`Invalid Leadsforge response for ${id}${field ? ` at ${field}` : ''}`,
			);
		}
		if (ctx.database)
			await logEventFromContext(
				ctx,
				'leadsforge.operation',
				{ operationId: id },
				'completed',
			);
		return result.data as LeadsforgeOperationOutputs[Id];
	};
}

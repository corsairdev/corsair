import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { sendBlitzApi } from '../client';
import type { BlitzApiContext } from '../index';
import { blitzapiEndpointMeta } from './catalog';
import {
	blitzapiInputFields,
	blitzapiOperationFor,
	getBlitzApiInputSchema,
	getBlitzApiOutputSchema,
	maskedIssuePath,
} from './openapi-schema';
import type {
	BlitzApiOperationId,
	BlitzApiOperationInputs,
	BlitzApiOperationOutputs,
} from './operation-types';

export function createBlitzApiOperation<Id extends BlitzApiOperationId>(
	id: Id,
): CorsairEndpoint<
	BlitzApiContext,
	BlitzApiOperationInputs[Id],
	BlitzApiOperationOutputs[Id]
> {
	return async (ctx, args) => {
		const operation = blitzapiOperationFor(id);
		const parsed = getBlitzApiInputSchema(id).safeParse(args ?? {});
		if (!parsed.success) {
			const field = maskedIssuePath(
				id,
				parsed.error.issues[0]?.path ?? [],
				'input',
			);
			throw new Error(
				`Invalid BlitzApi input for ${id}${field ? ` at ${field}` : ''}`,
			);
		}
		const values = parsed.data;
		const query = new URLSearchParams();
		const body: Record<string, unknown> = {};
		for (const field of blitzapiInputFields(id)) {
			const value = values[field.name];
			if (value === undefined) continue;
			if (field.in === 'query' && value !== null) {
				for (const item of Array.isArray(value) ? value : [value])
					query.append(field.wire, String(item));
			}
			if (field.in === 'body') body[field.wire] = value;
		}
		const output = await sendBlitzApi(
			ctx.key,
			operation.method,
			operation.path,
			query,
			operation.request === 'json' ? body : undefined,
			values,
			blitzapiEndpointMeta[id].riskLevel === 'read',
		);
		if (id === 'feedback.send') {
			const acknowledgement =
				typeof output === 'object' && output !== null && 'success' in output
					? output.success
					: undefined;
			if (acknowledgement === false)
				throw new Error('BlitzAPI declined the feedback');
			if (acknowledgement !== true)
				throw new Error(
					'BlitzAPI returned an invalid feedback acknowledgement',
				);
		}
		const result = getBlitzApiOutputSchema(id).safeParse(output);
		if (!result.success) {
			const field = maskedIssuePath(
				id,
				result.error.issues[0]?.path ?? [],
				'output',
			);
			throw new Error(
				`Invalid BlitzApi response for ${id}${field ? ` at ${field}` : ''}`,
			);
		}
		if (ctx.database)
			await logEventFromContext(
				ctx,
				'blitzapi.operation',
				{ operationId: id },
				'completed',
			);
		return result.data as BlitzApiOperationOutputs[Id];
	};
}

import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { sendBlitzApi } from '../client';
import type { BlitzApiContext } from '../index';
import { blitzapiEndpointMeta } from './catalog';
import { errorEchoInput } from './error-echo-input';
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

type InputIssue = {
	code: string;
	path: readonly PropertyKey[];
	message: string;
	keys?: readonly string[];
};

function describeInputIssues(
	id: string,
	issues: readonly InputIssue[],
): string {
	return issues
		.slice(0, 3)
		.map((issue) => {
			const where = maskedIssuePath(id, issue.path, 'input') || 'input';
			const unknown = issue.keys?.length ?? 0;
			const message =
				issue.code === 'unrecognized_keys'
					? `${unknown} unknown field${unknown === 1 ? '' : 's'}${
							issue.path.length === 0
								? `; this operation takes ${
										blitzapiInputFields(id)
											.map((field) => field.name)
											.join(', ') || 'no fields'
									}`
								: ''
						}`
					: issue.message.length > 400
						? `${issue.message.slice(0, 400)}… (see the input schema for details)`
						: issue.message;
			return `${where}: ${message}`;
		})
		.join('; ');
}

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
			throw new Error(
				`Invalid BlitzApi input for ${id}: ${describeInputIssues(id, parsed.error.issues)}`,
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
			errorEchoInput(values, operation.input),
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

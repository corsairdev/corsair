import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { sendFiberAi } from '../client';
import type { FiberAiContext } from '../index';
import { fiberaiEndpointMeta } from './catalog';
import { errorEchoInput } from './error-echo-input';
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
										fiberaiInputFields(id)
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
			throw new Error(
				`Invalid FiberAi input for ${id}: ${describeInputIssues(id, parsed.error.issues)}`,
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
			errorEchoInput(values, operation.input),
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

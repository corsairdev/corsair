import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { getDatagma } from '../client';
import type { DatagmaContext } from '../index';
import { errorEchoInput } from './error-echo-input';
import {
	datagmaInputFields,
	datagmaOperationFor,
	getDatagmaInputSchema,
	getDatagmaOutputSchema,
	maskedIssuePath,
} from './openapi-schema';
import type {
	DatagmaOperationId,
	DatagmaOperationInputs,
	DatagmaOperationOutputs,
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
										datagmaInputFields(id)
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

export function createDatagmaOperation<Id extends DatagmaOperationId>(
	id: Id,
): CorsairEndpoint<
	DatagmaContext,
	DatagmaOperationInputs[Id],
	DatagmaOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = datagmaOperationFor(id);
		const result = getDatagmaInputSchema(id).safeParse(input ?? {});
		if (!result.success) {
			throw new Error(
				`Invalid Datagma input for ${id}: ${describeInputIssues(id, result.error.issues)}`,
			);
		}
		const values = result.data;

		const query = new URLSearchParams();
		for (const field of datagmaInputFields(id)) {
			const value = values[field.name];
			if (value === undefined || value === null) continue;
			query.append(field.wire, String(value));
		}
		const output = await getDatagma(
			ctx.key,
			operation.path,
			query,
			errorEchoInput(values, operation.input),
		);
		const parsed = getDatagmaOutputSchema(id).safeParse(output);
		if (!parsed.success) {
			throw new Error(
				`Invalid response for Datagma ${id}: ${parsed.error.issues.map((issue) => maskedIssuePath(id, issue.path, 'output') || 'response body').join(', ')}`,
			);
		}
		await logEventFromContext(
			ctx,
			'datagma.operation',
			{ operationId: id },
			'completed',
		);
		return parsed.data as DatagmaOperationOutputs[Id];
	};
}

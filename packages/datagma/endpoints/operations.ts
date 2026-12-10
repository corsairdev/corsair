import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { getDatagma } from '../client';
import type { DatagmaContext } from '../index';
import { errorEchoInput, inputFieldsAt } from './error-echo-input';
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
	errors?: readonly (readonly InputIssue[])[];
};

function mostSpecificIssues(issues: readonly InputIssue[]): InputIssue[] {
	return issues.flatMap((issue) => {
		if (issue.code !== 'invalid_union' || !issue.errors?.length) return [issue];
		const ranked = issue.errors.map(mostSpecificIssues).sort((a, b) => {
			const score = (branch: InputIssue[]) =>
				branch.reduce(
					(sum, child) =>
						sum +
						(child.message.includes('received undefined')
							? -10
							: child.path.length + 1),
					0,
				);
			return score(b) - score(a);
		});
		return (ranked[0] ?? [issue]).map((child) => ({
			...child,
			path: [...issue.path, ...child.path],
		}));
	});
}

function describeInputIssues(
	id: string,
	issues: readonly InputIssue[],
): string {
	const schema = datagmaOperationFor(id).input;
	return mostSpecificIssues(issues)
		.slice(0, 3)
		.map((issue) => {
			const where = maskedIssuePath(id, issue.path, 'input') || 'input';
			const unknown = issue.keys?.length ?? 0;
			if (issue.code === 'unrecognized_keys') {
				const accepted = inputFieldsAt(schema, issue.path);
				const fields = accepted.length
					? '; ' +
						(issue.path.length ? `${where} takes ` : 'this operation takes ') +
						accepted.join(', ')
					: '';
				return `${where}: ${unknown} unknown field${unknown === 1 ? '' : 's'}${fields}`;
			}
			const message =
				issue.message.length > 400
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
		if (id === 'profiles.enrich') {
			if (typeof values.data === 'string' && !values.data.trim())
				throw new Error(
					'Invalid Datagma input for profiles.enrich: data: Provide a non-blank lookup value.',
				);
			if (values.firstName && !values.lastName)
				throw new Error(
					'Invalid Datagma input for profiles.enrich: lastName: Required when firstName is provided.',
				);
		}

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

import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { getEnrichLayer } from '../client';
import type { EnrichLayerContext } from '../index';
import { errorEchoInput, inputFieldsAt } from './error-echo-input';
import {
	enrichlayerInputFields,
	enrichlayerOperationFor,
	getEnrichLayerInputSchema,
	getEnrichLayerOutputSchema,
	maskedIssuePath,
} from './openapi-schema';
import type {
	EnrichLayerOperationId,
	EnrichLayerOperationInputs,
	EnrichLayerOperationOutputs,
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
			const mismatches = (branch: readonly InputIssue[]) =>
				branch.filter(
					(child) =>
						child.code === 'invalid_value' &&
						child.path.length === 1 &&
						['type', 'kind', 'mode', 'identifier', 'inputType'].includes(
							String(child.path[0]),
						),
				).length;
			const tagDifference = mismatches(a) - mismatches(b);
			const missing = (branch: readonly InputIssue[]) =>
				branch.filter((child) => child.message.includes('received undefined'))
					.length;
			return tagDifference || a.length - b.length || missing(a) - missing(b);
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
	const schema = enrichlayerOperationFor(id).input;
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

export function createEnrichLayerOperation<Id extends EnrichLayerOperationId>(
	id: Id,
): CorsairEndpoint<
	EnrichLayerContext,
	EnrichLayerOperationInputs[Id],
	EnrichLayerOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = enrichlayerOperationFor(id);
		const result = getEnrichLayerInputSchema(id).safeParse(input ?? {});
		if (!result.success) {
			throw new Error(
				`Invalid Enrich Layer input for ${id}: ${describeInputIssues(id, result.error.issues)}`,
			);
		}
		const values = result.data;
		const query = new URLSearchParams();
		for (const field of enrichlayerInputFields(id)) {
			const value = values[field.name];
			if (value === undefined || value === null || value === '') continue;
			query.append(field.wire, String(value));
		}
		const output = await getEnrichLayer(
			ctx.key,
			operation.path,
			query,
			errorEchoInput(input, operation.input),
		);
		const parsed = getEnrichLayerOutputSchema(id).safeParse(output);
		if (!parsed.success) {
			throw new Error(
				`Invalid response for Enrich Layer ${id}: ${parsed.error.issues.map((issue) => maskedIssuePath(id, issue.path, 'output') || 'response body').join(', ')}`,
			);
		}
		await logEventFromContext(
			ctx,
			'enrichlayer.operation',
			{ operationId: id },
			'completed',
		);
		return parsed.data as EnrichLayerOperationOutputs[Id];
	};
}

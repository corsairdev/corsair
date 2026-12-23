import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { requestCensusData } from '../client';
import type { CensusbureauContext } from '../index';
import {
	censusbureauInputFields,
	censusbureauOperationFor,
	getCensusbureauInputSchema,
	getCensusbureauOutputSchema,
	maskedIssuePath,
} from './openapi-schema';
import type {
	CensusbureauOperationId,
	CensusbureauOperationInputs,
	CensusbureauOperationOutputs,
} from './operation-types';

export type CensusbureauOperationEndpoint<Id extends CensusbureauOperationId> =
	CorsairEndpoint<
		CensusbureauContext,
		CensusbureauOperationInputs[Id],
		CensusbureauOperationOutputs[Id]
	>;

const RESERVED_PREDICATES = new Set([
	'callback',
	'key',
	'get',
	'for',
	'in',
	'time',
	'ucgid',
	'predicates',
]);

function append(query: URLSearchParams, key: string, values: unknown) {
	for (const item of Array.isArray(values) ? values : [values]) {
		query.append(key, String(item));
	}
}

export function createCensusbureauOperation<Id extends CensusbureauOperationId>(
	id: Id,
): CensusbureauOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = censusbureauOperationFor(id);
		const parsed = getCensusbureauInputSchema(id).safeParse(input ?? {});
		if (!parsed.success) {
			const fields = parsed.error.issues.map(
				(issue) =>
					`${maskedIssuePath(id, issue.path, 'input') || 'input'} (${issue.code})`,
			);
			throw new Error(`Invalid input for ${id}: ${fields.join(', ')}`);
		}

		let path = operation.path;
		const query = new URLSearchParams();
		for (const field of censusbureauInputFields(id)) {
			const value = parsed.data[field.name];
			if (value === undefined || value === null) continue;
			if (field.in === 'path') {
				const wireValue =
					field.name === 'dataset'
						? String(value).split('/').map(encodeURIComponent).join('/')
						: encodeURIComponent(String(value));
				path = path.replace(`{${field.wire}}`, wireValue);
			} else if (field.name !== 'predicates') {
				append(query, field.wire, value);
			} else {
				for (const [name, predicate] of Object.entries(
					value as Record<string, unknown>,
				)) {
					if (
						!/^[A-Za-z0-9_-]+$/.test(name) ||
						RESERVED_PREDICATES.has(name.toLowerCase())
					) {
						throw new Error('Invalid Census predicate name');
					}
					append(query, name, predicate);
				}
			}
		}

		const output = getCensusbureauOutputSchema(id).safeParse(
			await requestCensusData(
				path,
				operation.path,
				query,
				id === 'datasets.query' ? ctx.key : undefined,
			),
		);
		if (!output.success) {
			const fields = output.error.issues.map(
				(issue) => maskedIssuePath(id, issue.path, 'output') || 'response',
			);
			throw new Error(
				`Invalid Census response for ${id}: ${fields.join(', ')}`,
			);
		}
		await logEventFromContext(
			ctx,
			'censusbureau.operation',
			{ operationId: id },
			'completed',
		);
		return output.data as CensusbureauOperationOutputs[Id];
	};
}

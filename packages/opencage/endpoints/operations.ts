import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { requestOpenCage } from '../client';
import type { OpenCageContext } from '../index';
import {
	getOpenCageInputSchema,
	getOpenCageOutputSchema,
	maskedIssuePath,
	opencageInputFields,
	opencageOperationFor,
} from './openapi-schema';
import type {
	OpenCageOperationId,
	OpenCageOperationInputs,
	OpenCageOperationOutputs,
} from './operation-types';

export type OpenCageOperationEndpoint<Id extends OpenCageOperationId> =
	CorsairEndpoint<
		OpenCageContext,
		OpenCageOperationInputs[Id],
		OpenCageOperationOutputs[Id]
	>;

export function createOpenCageOperation<Id extends OpenCageOperationId>(
	id: Id,
): OpenCageOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = opencageOperationFor(id);
		const validation = getOpenCageInputSchema(id).safeParse(input ?? {});
		if (!validation.success) {
			const issues = validation.error.issues.map(
				(issue) =>
					`${maskedIssuePath(id, issue.path, 'input') || 'input'} (${issue.code})`,
			);
			throw new Error(`Invalid input for ${id}: ${issues.join(', ')}`);
		}

		const query = new URLSearchParams();
		const headers = new Headers();
		for (const field of opencageInputFields(id)) {
			const value = validation.data[field.name];
			if (value === undefined || value === null) continue;
			if (field.in === 'header')
				headers.set(field.header ?? field.wire, String(value));
			if (field.in === 'query') query.set(field.wire, String(value));
		}
		const response = await requestOpenCage(
			ctx.key,
			operation.path,
			query,
			headers,
			operation.response === 'text' ? 'text' : 'json',
			ctx.tenantId === 'default' ? ctx.options.baseUrl : undefined,
		);
		const output = getOpenCageOutputSchema(id).safeParse(response);
		if (!output.success) {
			const fields = output.error.issues.map(
				(issue) => maskedIssuePath(id, issue.path, 'output') || 'response',
			);
			throw new Error(
				`Invalid OpenCage response for ${id}: ${fields.join(', ')}`,
			);
		}
		await logEventFromContext(
			ctx,
			'opencage.operation',
			{ operationId: id },
			'completed',
		);
		return output.data as OpenCageOperationOutputs[Id];
	};
}

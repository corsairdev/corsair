import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { getDatagma } from '../client';
import type { DatagmaContext } from '../index';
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

function validateIdentifiers(
	id: DatagmaOperationId,
	values: Record<string, unknown>,
) {
	const hasName = values.fullName || (values.firstName && values.lastName);
	if (
		id === 'emails.findWork' &&
		(!hasName || (!values.company && !values.linkedInSlug))
	) {
		throw new Error(
			'Provide a person’s name and either company or linkedInSlug',
		);
	}
	if (id === 'people.checkJobChange' && !hasName) {
		throw new Error('Provide fullName or both firstName and lastName');
	}
	if (
		id === 'people.search' &&
		!(values.linkedinId || values.domain || values.currentCompanies)
	) {
		throw new Error('Provide a company identifier for Datagma people search');
	}
	if (id === 'companies.findSiren' && !Object.values(values).some(Boolean)) {
		throw new Error('Provide a domain, company name, or LinkedIn identifier');
	}
	if (id === 'phones.find' && !(values.email || values.username)) {
		throw new Error('Provide email or username for Datagma phone lookup');
	}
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
				`Invalid input for Datagma ${id}: ${result.error.issues.map((issue) => maskedIssuePath(id, issue.path, 'input') || 'request input').join(', ')}`,
			);
		}
		const values = result.data;
		validateIdentifiers(id, values);

		const query = new URLSearchParams();
		for (const field of datagmaInputFields(id)) {
			const value = values[field.name];
			if (value === undefined || value === null) continue;
			query.append(field.wire, String(value));
		}
		const output = await getDatagma(ctx.key, operation.path, query, values);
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

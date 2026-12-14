import type { CorsairEndpoint } from 'corsair/core';
import { makeAutodeskRequest } from '../client';
import type { AutodeskContext } from '../index';
import {
	autodeskInputFields,
	autodeskOperationFor,
	getAutodeskInputSchema,
	getAutodeskProviderSchema,
	maskedIssuePath,
} from './openapi-schema';
import type {
	AutodeskOperationId,
	AutodeskOperationInputs,
	AutodeskOperationOutputs,
} from './operation-types';

export type AutodeskOperationEndpoint<Id extends AutodeskOperationId> =
	CorsairEndpoint<
		AutodeskContext,
		AutodeskOperationInputs[Id],
		AutodeskOperationOutputs[Id]
	>;

type Issue = { path: readonly PropertyKey[]; message: string; code?: string };

function describeIssues(
	id: string,
	issues: readonly Issue[],
	mode: 'input' | 'output',
): string {
	return issues
		.slice(0, 5)
		.map((issue) => {
			const where = maskedIssuePath(id, issue.path, mode) || mode;
			const fields = autodeskInputFields(id)
				.map((field) => field.name)
				.join(', ');
			const message =
				issue.code === 'unrecognized_keys'
					? `Unknown field. Accepted fields: ${fields || 'none'}`
					: issue.message;
			return `${where}: ${message}`;
		})
		.join(' | ');
}

export function createAutodeskOperation<Id extends AutodeskOperationId>(
	id: Id,
): AutodeskOperationEndpoint<Id> {
	const operation = autodeskOperationFor(id);
	const fields = autodeskInputFields(id);
	const endpoint = async (
		ctx: AutodeskContext,
		input: AutodeskOperationInputs[Id],
	): Promise<unknown> => {
		const parsed = getAutodeskInputSchema(id).safeParse(input ?? {});
		if (!parsed.success)
			throw new Error(
				`Invalid input for Autodesk ${id}: ${describeIssues(id, parsed.error.issues, 'input')}`,
			);
		const pathParameters: Record<string, string> = {};
		const query: Record<string, unknown> = {};
		const body: Record<string, unknown> = {};
		for (const field of fields) {
			const value = parsed.data[field.name];
			if (value === undefined) continue;
			switch (field.in) {
				case 'path':
					pathParameters[field.wire] = String(value);
					break;
				case 'query':
					query[field.wire] =
						field.join && Array.isArray(value)
							? value.map(String).join(field.join)
							: value;
					break;
				case 'body':
					body[field.wire] = value;
					break;
			}
		}
		if (
			operation.method === 'PATCH' &&
			body.data &&
			typeof body.data === 'object' &&
			'id' in body.data &&
			body.data.id !== (pathParameters.folder_id ?? pathParameters.item_id)
		)
			throw new Error(
				'The JSON:API resource ID must match the requested path ID',
			);
		const result = await makeAutodeskRequest(ctx.key, {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			body: operation.request === 'json' ? body : undefined,
		});
		if (result.body === undefined || operation.response === 'empty')
			return { ok: true, status: result.status };
		const output = getAutodeskProviderSchema(operation).safeParse(result.body);
		if (output.success) return output.data;
		if (operation.method !== 'GET') return { ok: true, status: result.status };
		throw new Error(
			`Autodesk ${id} response did not match its documented schema: ${describeIssues(id, output.error.issues, 'output')}`,
		);
	};
	return endpoint as AutodeskOperationEndpoint<Id>;
}

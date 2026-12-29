import type { CorsairEndpoint } from 'corsair/core';
import { makeAppVeyorRequest } from '../client';
import type { AppVeyorContext } from '../index';
import {
	appveyorInputFields,
	appveyorOperationFor,
	getAppVeyorInputSchema,
	getAppVeyorProviderSchema,
	maskedIssuePath,
} from './openapi-schema';
import type {
	AppVeyorOperationId,
	AppVeyorOperationInputs,
	AppVeyorOperationOutputs,
} from './operation-types';

export type AppVeyorOperationEndpoint<Id extends AppVeyorOperationId> =
	CorsairEndpoint<
		AppVeyorContext,
		AppVeyorOperationInputs[Id],
		AppVeyorOperationOutputs[Id]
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
			const fields = appveyorInputFields(id)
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

export function createAppVeyorOperation<Id extends AppVeyorOperationId>(
	id: Id,
): AppVeyorOperationEndpoint<Id> {
	const operation = appveyorOperationFor(id);
	const fields = appveyorInputFields(id);
	const endpoint = async (
		ctx: AppVeyorContext,
		input: AppVeyorOperationInputs[Id],
	): Promise<unknown> => {
		const parsed = getAppVeyorInputSchema(id).safeParse(input ?? {});
		if (!parsed.success)
			throw new Error(
				`Invalid input for AppVeyor ${id}: ${describeIssues(id, parsed.error.issues, 'input')}`,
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
		const result = await makeAppVeyorRequest(ctx.key, {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			body: operation.request === 'json' ? body : undefined,
		});
		if (result.body === undefined || operation.response === 'empty')
			return { ok: true, status: result.status };
		const output = getAppVeyorProviderSchema(operation).safeParse(result.body);
		if (output.success) return output.data;
		if (operation.method !== 'GET') return { ok: true, status: result.status };
		throw new Error(
			`AppVeyor ${id} response did not match its documented schema: ${describeIssues(id, output.error.issues, 'output')}`,
		);
	};
	return endpoint as AppVeyorOperationEndpoint<Id>;
}

import type { CorsairEndpoint } from 'corsair/core';
import { makeDattoRmmRequest } from '../client';
import type { DattoRmmContext } from '../index';
import {
	dattormmInputFields,
	dattormmOperationFor,
	getDattoRmmInputSchema,
	getDattoRmmProviderSchema,
	maskedIssuePath,
} from './openapi-schema';
import type {
	DattoRmmOperationId,
	DattoRmmOperationInputs,
	DattoRmmOperationOutputs,
} from './operation-types';

export type DattoRmmOperationEndpoint<Id extends DattoRmmOperationId> =
	CorsairEndpoint<
		DattoRmmContext,
		DattoRmmOperationInputs[Id],
		DattoRmmOperationOutputs[Id]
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
			const fields = dattormmInputFields(id)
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

export function createDattoRmmOperation<Id extends DattoRmmOperationId>(
	id: Id,
): DattoRmmOperationEndpoint<Id> {
	const operation = dattormmOperationFor(id);
	const fields = dattormmInputFields(id);
	const endpoint = async (
		ctx: DattoRmmContext,
		input: DattoRmmOperationInputs[Id],
	): Promise<unknown> => {
		const parsed = getDattoRmmInputSchema(id).safeParse(input ?? {});
		if (!parsed.success)
			throw new Error(
				`Invalid input for DattoRmm ${id}: ${describeIssues(id, parsed.error.issues, 'input')}`,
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
		const { invalidateDattoRmmToken } = ctx as DattoRmmContext & {
			invalidateDattoRmmToken?: (token: string) => Promise<void>;
		};
		const result = await makeDattoRmmRequest(
			ctx.key,
			{
				method: operation.method,
				path: operation.path,
				pathParameters,
				query,
				body: operation.request === 'json' ? body : undefined,
			},
			invalidateDattoRmmToken,
		);
		if (result.body === undefined || operation.response === 'empty')
			return { ok: true, status: result.status };
		const output = getDattoRmmProviderSchema(operation).safeParse(result.body);
		if (output.success) return output.data;
		if (operation.method !== 'GET') return { ok: true, status: result.status };
		throw new Error(
			`DattoRmm ${id} response did not match its documented schema: ${describeIssues(id, output.error.issues, 'output')}`,
		);
	};
	return endpoint as DattoRmmOperationEndpoint<Id>;
}

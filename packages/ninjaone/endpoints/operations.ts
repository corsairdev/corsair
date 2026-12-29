import type { CorsairEndpoint } from 'corsair/core';
import { makeNinjaOneRequest } from '../client';
import type { NinjaOneContext } from '../index';
import {
	getNinjaOneInputSchema,
	getNinjaOneProviderSchema,
	maskedIssuePath,
	ninjaoneInputFields,
	ninjaoneOperationFor,
} from './openapi-schema';
import type {
	NinjaOneOperationId,
	NinjaOneOperationInputs,
	NinjaOneOperationOutputs,
} from './operation-types';

export type NinjaOneOperationEndpoint<Id extends NinjaOneOperationId> =
	CorsairEndpoint<
		NinjaOneContext,
		NinjaOneOperationInputs[Id],
		NinjaOneOperationOutputs[Id]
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
			const fields = ninjaoneInputFields(id)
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

export function createNinjaOneOperation<Id extends NinjaOneOperationId>(
	id: Id,
): NinjaOneOperationEndpoint<Id> {
	const operation = ninjaoneOperationFor(id);
	const fields = ninjaoneInputFields(id);
	const endpoint = async (
		ctx: NinjaOneContext,
		input: NinjaOneOperationInputs[Id],
	): Promise<unknown> => {
		const parsed = getNinjaOneInputSchema(id).safeParse(input ?? {});
		if (!parsed.success)
			throw new Error(
				`Invalid input for NinjaOne ${id}: ${describeIssues(id, parsed.error.issues, 'input')}`,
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
		const { invalidateNinjaOneToken } = ctx as NinjaOneContext & {
			invalidateNinjaOneToken?: (token: string) => Promise<void>;
		};
		const result = await makeNinjaOneRequest(
			ctx.key,
			{
				method: operation.method,
				path: operation.path,
				pathParameters,
				query,
				body: operation.request === 'json' ? body : undefined,
			},
			invalidateNinjaOneToken,
		);
		if (result.body === undefined || operation.response === 'empty')
			return { ok: true, status: result.status };
		const output = getNinjaOneProviderSchema(operation).safeParse(result.body);
		if (output.success) return output.data;
		if (operation.method !== 'GET') return { ok: true, status: result.status };
		throw new Error(
			`NinjaOne ${id} response did not match its documented schema: ${describeIssues(id, output.error.issues, 'output')}`,
		);
	};
	return endpoint as NinjaOneOperationEndpoint<Id>;
}

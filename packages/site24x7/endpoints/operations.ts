import type { CorsairEndpoint } from 'corsair/core';
import { site24x7Region } from '../auth';
import { makeSite24x7Request } from '../client';
import type { Site24x7Context } from '../index';
import {
	getSite24x7InputSchema,
	getSite24x7ProviderSchema,
	maskedIssuePath,
	site24x7InputFields,
	site24x7OperationFor,
} from './openapi-schema';
import type {
	Site24x7OperationId,
	Site24x7OperationInputs,
	Site24x7OperationOutputs,
} from './operation-types';

export type Site24x7OperationEndpoint<Id extends Site24x7OperationId> =
	CorsairEndpoint<
		Site24x7Context,
		Site24x7OperationInputs[Id],
		Site24x7OperationOutputs[Id]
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
			const fields = site24x7InputFields(id)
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

export function createSite24x7Operation<Id extends Site24x7OperationId>(
	id: Id,
): Site24x7OperationEndpoint<Id> {
	const operation = site24x7OperationFor(id);
	const fields = site24x7InputFields(id);
	const endpoint = async (
		ctx: Site24x7Context,
		input: Site24x7OperationInputs[Id],
	): Promise<unknown> => {
		const parsed = getSite24x7InputSchema(id).safeParse(input ?? {});
		if (!parsed.success)
			throw new Error(
				`Invalid input for Site24x7 ${id}: ${describeIssues(id, parsed.error.issues, 'input')}`,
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
		const result = await makeSite24x7Request(
			site24x7Region(ctx.options.region).api,
			ctx.key,
			{
				method: operation.method,
				path: operation.path,
				pathParameters,
				query,
				body: operation.request === 'json' ? body : undefined,
			},
		);
		if (result.body === undefined || operation.response === 'empty')
			return { ok: true, status: result.status };
		const output = getSite24x7ProviderSchema(operation).safeParse(result.body);
		if (output.success) return output.data;
		if (operation.method !== 'GET') return { ok: true, status: result.status };
		throw new Error(
			`Site24x7 ${id} response did not match its documented schema: ${describeIssues(id, output.error.issues, 'output')}`,
		);
	};
	return endpoint as Site24x7OperationEndpoint<Id>;
}

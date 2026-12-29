import type { CorsairEndpoint } from 'corsair/core';
import { makeJamfRequest } from '../client';
import type { JamfContext } from '../index';
import {
	getJamfInputSchema,
	getJamfProviderSchema,
	jamfInputFields,
	jamfOperationFor,
	maskedIssuePath,
} from './openapi-schema';
import type {
	JamfOperationId,
	JamfOperationInputs,
	JamfOperationOutputs,
} from './operation-types';

export type JamfOperationEndpoint<Id extends JamfOperationId> = CorsairEndpoint<
	JamfContext,
	JamfOperationInputs[Id],
	JamfOperationOutputs[Id]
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
			const fields = jamfInputFields(id)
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

export function createJamfOperation<Id extends JamfOperationId>(
	id: Id,
): JamfOperationEndpoint<Id> {
	const operation = jamfOperationFor(id);
	const fields = jamfInputFields(id);
	return async (ctx, input) => {
		const parsed = getJamfInputSchema(id).safeParse(input ?? {});
		if (!parsed.success)
			throw new Error(
				`Invalid input for Jamf ${id}: ${describeIssues(id, parsed.error.issues, 'input')}`,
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
		const { invalidateJamfToken } = ctx as JamfContext & {
			invalidateJamfToken?: (token: string) => Promise<void>;
		};
		const result = await makeJamfRequest(
			ctx.key,
			{
				method: operation.method,
				path: operation.path,
				pathParameters,
				query,
				body: operation.request === 'json' ? body : undefined,
			},
			invalidateJamfToken,
		);
		if (result.body === undefined || operation.response === 'empty')
			return { ok: true, status: result.status };
		const output = getJamfProviderSchema(operation).safeParse(result.body);
		if (output.success) return output.data as JamfOperationOutputs[Id];
		if (operation.method !== 'GET') return { ok: true, status: result.status };
		throw new Error(
			`Jamf ${id} response did not match its documented schema: ${describeIssues(id, output.error.issues, 'output')}`,
		);
	};
}

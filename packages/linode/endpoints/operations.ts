import type { CorsairEndpoint } from 'corsair/core';
import { makeLinodeRequest } from '../client';
import type { LinodeContext } from '../index';
import {
	getLinodeInputSchema,
	getLinodeProviderSchema,
	linodeInputFields,
	linodeOperationFor,
	maskedIssuePath,
} from './openapi-schema';
import type {
	LinodeOperationId,
	LinodeOperationInputs,
	LinodeOperationOutputs,
} from './operation-types';

export type LinodeOperationEndpoint<Id extends LinodeOperationId> =
	CorsairEndpoint<
		LinodeContext,
		LinodeOperationInputs[Id],
		LinodeOperationOutputs[Id]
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
			const fields = linodeInputFields(id)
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

export function createLinodeOperation<Id extends LinodeOperationId>(
	id: Id,
): LinodeOperationEndpoint<Id> {
	const operation = linodeOperationFor(id);
	const fields = linodeInputFields(id);
	const endpoint = async (
		ctx: LinodeContext,
		input: LinodeOperationInputs[Id],
	): Promise<unknown> => {
		const parsed = getLinodeInputSchema(id).safeParse(input ?? {});
		if (!parsed.success)
			throw new Error(
				`Invalid input for Linode ${id}: ${describeIssues(id, parsed.error.issues, 'input')}`,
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
			id === 'volumes.attach' &&
			body.persist_across_boots === false &&
			body.config_id !== undefined
		)
			throw new Error('A temporary volume attachment cannot specify config_id');
		const result = await makeLinodeRequest(ctx.key, {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			body: operation.request === 'json' ? body : undefined,
		});
		if (result.body === undefined || operation.response === 'empty')
			return { ok: true, status: result.status };
		const output = getLinodeProviderSchema(operation).safeParse(result.body);
		if (output.success) return output.data;
		if (operation.method !== 'GET') return { ok: true, status: result.status };
		throw new Error(
			`Linode ${id} response did not match its documented schema: ${describeIssues(id, output.error.issues, 'output')}`,
		);
	};
	return endpoint as LinodeOperationEndpoint<Id>;
}

import type { CorsairEndpoint } from 'corsair/core';
import { makeSophosCentralRequest } from '../client';
import type { SophosCentralContext } from '../index';
import {
	getSophosCentralInputSchema,
	getSophosCentralProviderSchema,
	maskedIssuePath,
	sophoscentralInputFields,
	sophoscentralOperationFor,
} from './openapi-schema';
import type {
	SophosCentralOperationId,
	SophosCentralOperationInputs,
	SophosCentralOperationOutputs,
} from './operation-types';

export type SophosCentralOperationEndpoint<
	Id extends SophosCentralOperationId,
> = CorsairEndpoint<
	SophosCentralContext,
	SophosCentralOperationInputs[Id],
	SophosCentralOperationOutputs[Id]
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
			const fields = sophoscentralInputFields(id)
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

export function createSophosCentralOperation<
	Id extends SophosCentralOperationId,
>(id: Id): SophosCentralOperationEndpoint<Id> {
	const operation = sophoscentralOperationFor(id);
	const fields = sophoscentralInputFields(id);
	const endpoint = async (
		ctx: SophosCentralContext,
		input: SophosCentralOperationInputs[Id],
	): Promise<unknown> => {
		const parsed = getSophosCentralInputSchema(id).safeParse(input ?? {});
		if (!parsed.success)
			throw new Error(
				`Invalid input for SophosCentral ${id}: ${describeIssues(id, parsed.error.issues, 'input')}`,
			);
		const pathParameters: Record<string, string> = {};
		const query: Record<string, unknown> = {};
		const body: Record<string, unknown> = {};
		// `unknown` because the whole-body field is a provider map (policy settings by setting key) whose
		// value types vary per key; the input schema has already validated it.
		let wholeBody: unknown;
		for (const field of fields) {
			const value = parsed.data[field.name];
			if (value === undefined) continue;
			if (field.name === operation.bodyField) {
				// The field is the whole request body, such as a settings map.
				wholeBody = value;
				continue;
			}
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
		if (id === 'endpointGroups.update' && Object.keys(body).length === 0)
			throw new Error('Set a new endpoint group name or description');
		const sent = operation.bodyField ? wholeBody : body;
		if (
			operation.method === 'PATCH' &&
			(sent === undefined ||
				(typeof sent === 'object' &&
					sent !== null &&
					Object.keys(sent).length === 0))
		)
			throw new Error(
				`Set at least one field to change for SophosCentral ${id}`,
			);
		const { invalidateSophosCentralToken } = ctx as SophosCentralContext & {
			invalidateSophosCentralToken?: (token: string) => Promise<void>;
		};
		const result = await makeSophosCentralRequest(
			ctx.key,
			{
				method: operation.method,
				path: operation.path,
				pathParameters,
				query,
				body: operation.request === 'json' ? sent : undefined,
			},
			invalidateSophosCentralToken,
		);
		const output =
			result.body === undefined
				? undefined
				: getSophosCentralProviderSchema(operation).safeParse(result.body);
		const outcomesMissing =
			id === 'endpoints.updateIsolationMany' &&
			output?.success === true &&
			!Array.isArray((output.data as { items?: unknown }).items) &&
			!Array.isArray((output.data as { errors?: unknown }).errors);
		if (output?.success && !outcomesMissing) return output.data;
		if (id === 'endpoints.updateIsolation')
			throw new Error(
				`Sophos Central accepted the isolation change (HTTP ${result.status}) but its reply did not include the requested state. Check the endpoint with endpoints.getIsolation before sending it again.`,
			);
		if (id === 'endpoints.updateIsolationMany')
			// The per-endpoint results are the only record of which endpoints Sophos
			// rejected, so a bare `{ ok: true }` would hide them.
			throw new Error(
				`Sophos Central accepted the isolation request (HTTP ${result.status}) but its per-endpoint results could not be read. Check each endpoint with endpoints.getIsolation before sending it again.`,
			);
		if (result.body === undefined || operation.response === 'empty')
			return { ok: true, status: result.status };
		if (operation.method !== 'GET') return { ok: true, status: result.status };
		throw new Error(
			`SophosCentral ${id} response did not match its documented schema: ${output?.error ? describeIssues(id, output.error.issues, 'output') : 'no body'}`,
		);
	};
	return endpoint as SophosCentralOperationEndpoint<Id>;
}

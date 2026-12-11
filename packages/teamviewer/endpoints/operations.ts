import type { CorsairEndpoint } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { makeTeamViewerRequest } from '../client';
import type { TeamViewerContext } from '../index';
import {
	getTeamViewerInputSchema,
	getTeamViewerProviderSchema,
	maskedIssuePath,
	teamviewerInputFields,
	teamviewerOperationFor,
} from './openapi-schema';
import type {
	TeamViewerOperationId,
	TeamViewerOperationInputs,
	TeamViewerOperationOutputs,
} from './operation-types';

export type TeamViewerOperationEndpoint<Id extends TeamViewerOperationId> =
	CorsairEndpoint<
		TeamViewerContext,
		TeamViewerOperationInputs[Id],
		TeamViewerOperationOutputs[Id]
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
			const fields = teamviewerInputFields(id)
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

export function createTeamViewerOperation<Id extends TeamViewerOperationId>(
	id: Id,
): TeamViewerOperationEndpoint<Id> {
	const operation = teamviewerOperationFor(id);
	const fields = teamviewerInputFields(id);
	const endpoint = async (
		ctx: TeamViewerContext,
		input: TeamViewerOperationInputs[Id],
	): Promise<unknown> => {
		const parsed = getTeamViewerInputSchema(id).safeParse(input ?? {});
		if (!parsed.success)
			throw new Error(
				`Invalid input for TeamViewer ${id}: ${describeIssues(id, parsed.error.issues, 'input')}`,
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
		const result = await makeTeamViewerRequest(ctx.key, {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			body: operation.request === 'json' ? body : undefined,
		}).catch(async (error: unknown) => {
			const { _refreshAuth } = ctx as TeamViewerContext & {
				_refreshAuth?: () => Promise<string>;
			};
			if (
				operation.method !== 'GET' &&
				error instanceof ApiError &&
				error.status === 401
			) {
				// Refresh the cached OAuth grant for the next call. The caller receives
				// the original rejection and retains control over retrying this write.
				await _refreshAuth?.().catch(() => undefined);
			}
			throw error;
		});
		if (result.body === undefined || operation.response === 'empty')
			return { ok: true, status: result.status };
		const output = getTeamViewerProviderSchema(operation).safeParse(
			result.body,
		);
		if (output.success) return output.data;
		if (operation.method !== 'GET') return { ok: true, status: result.status };
		throw new Error(
			`TeamViewer ${id} response did not match its documented schema: ${describeIssues(id, output.error.issues, 'output')}`,
		);
	};
	return endpoint as TeamViewerOperationEndpoint<Id>;
}

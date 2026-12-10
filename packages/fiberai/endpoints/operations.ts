import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { sendFiberAi } from '../client';
import { asErrorRecord } from '../error-detail';
import type { FiberAiContext } from '../index';
import { errorEchoInput, inputFieldsAt } from './error-echo-input';
import {
	fiberaiInputFields,
	fiberaiOperationFor,
	getFiberAiInputSchema,
	getFiberAiOutputSchema,
	maskedIssuePath,
} from './openapi-schema';
import type {
	FiberAiOperationId,
	FiberAiOperationInputs,
	FiberAiOperationOutputs,
} from './operation-types';

type InputIssue = {
	code: string;
	path: readonly PropertyKey[];
	message: string;
	keys?: readonly string[];
	errors?: readonly (readonly InputIssue[])[];
};

function mostSpecificIssues(issues: readonly InputIssue[]): InputIssue[] {
	return issues.flatMap((issue) => {
		if (issue.code !== 'invalid_union' || !issue.errors?.length) return [issue];
		const ranked = issue.errors.map(mostSpecificIssues).sort((a, b) => {
			const mismatches = (branch: readonly InputIssue[]) =>
				branch.filter(
					(child) =>
						child.code === 'invalid_value' &&
						child.path.length === 1 &&
						['type', 'kind', 'mode', 'identifier', 'inputType'].includes(
							String(child.path[0]),
						),
				).length;
			const tagDifference = mismatches(a) - mismatches(b);
			const missing = (branch: readonly InputIssue[]) =>
				branch.filter((child) => child.message.includes('received undefined'))
					.length;
			return tagDifference || a.length - b.length || missing(a) - missing(b);
		});
		return (ranked[0] ?? [issue]).map((child) => ({
			...child,
			path: [...issue.path, ...child.path],
		}));
	});
}

function describeInputIssues(
	id: string,
	issues: readonly InputIssue[],
): string {
	const schema = fiberaiOperationFor(id).input;
	return mostSpecificIssues(issues)
		.slice(0, 3)
		.map((issue) => {
			const where = maskedIssuePath(id, issue.path, 'input') || 'input';
			const unknown = issue.keys?.length ?? 0;
			if (issue.code === 'unrecognized_keys') {
				const accepted = inputFieldsAt(schema, issue.path);
				const fields = accepted.length
					? '; ' +
						(issue.path.length ? `${where} takes ` : 'this operation takes ') +
						accepted.join(', ')
					: '';
				return `${where}: ${unknown} unknown field${unknown === 1 ? '' : 's'}${fields}`;
			}
			const message =
				issue.message.length > 400
					? `${issue.message.slice(0, 400)}… (see the input schema for details)`
					: issue.message;
			return `${where}: ${message}`;
		})
		.join('; ');
}

export function createFiberAiOperation<Id extends FiberAiOperationId>(
	id: Id,
): CorsairEndpoint<
	FiberAiContext,
	FiberAiOperationInputs[Id],
	FiberAiOperationOutputs[Id]
> {
	return async (ctx, args) => {
		const operation = fiberaiOperationFor(id);
		const parsed = getFiberAiInputSchema(id).safeParse(args ?? {});
		if (!parsed.success) {
			throw new Error(
				`Invalid FiberAi input for ${id}: ${describeInputIssues(id, parsed.error.issues)}`,
			);
		}
		const values = parsed.data;
		let path = operation.path;
		const query = new URLSearchParams();
		const body: Record<string, unknown> = {};
		for (const field of fiberaiInputFields(id)) {
			const value = values[field.name];
			if (value === undefined) continue;
			if (field.in === 'path')
				path = path.replace(
					`{${field.wire}}`,
					encodeURIComponent(String(value)),
				);
			if (field.in === 'query' && value !== null) {
				for (const item of Array.isArray(value) ? value : [value])
					query.append(field.wire, String(item));
			}
			if (field.in === 'body') body[field.wire] = value;
		}
		if (
			(id === 'tracker.createTrackerCompanyList' &&
				body.companySearchParams != null) ||
			(id === 'tracker.createTrackerPersonList' &&
				body.prospectSearchParams != null)
		) {
			body.maxDynamicMembers ??= 100;
		}
		if (id === 'repairData.startMosaic') {
			const source =
				typeof body.sourceUrl === 'string' ? URL.parse(body.sourceUrl) : null;
			if (
				!source ||
				source.protocol !== 'https:' ||
				source.username ||
				source.password
			)
				throw new Error(
					'Mosaic requires a public HTTPS source URL without embedded credentials.',
				);
			body.options = {
				...asErrorRecord(body.options),
				maxRows: asErrorRecord(body.options).maxRows ?? 25,
			};
		}
		const mosaicFile =
			id === 'repairData.downloadMosaic' ? body.file : undefined;
		if (mosaicFile !== undefined) body.file = undefined;
		const output = await sendFiberAi(
			ctx.key,
			operation.method,
			operation.path,
			path,
			query,
			operation.request === 'json' ? body : undefined,
			values,
			errorEchoInput(args, operation.input),
			operation.retryOnServerError ?? false,
			operation.recommendedTimeoutSeconds,
			mosaicFile === 'csv' || mosaicFile === 'report' ? mosaicFile : undefined,
		);
		const result = getFiberAiOutputSchema(id).safeParse(output);
		if (!result.success) {
			const field = maskedIssuePath(
				id,
				result.error.issues[0]?.path ?? [],
				'output',
			);
			throw new Error(
				`Invalid FiberAi response for ${id}${field ? ` at ${field}` : ''}`,
			);
		}
		await logEventFromContext(
			ctx,
			'fiberai.operation',
			{ operationId: id },
			'completed',
		);
		return result.data as FiberAiOperationOutputs[Id];
	};
}

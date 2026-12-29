import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { sendFiberAi } from '../client';
import { asErrorRecord } from '../error-detail';
import type { FiberAiContext } from '../index';
import { fiberaiEndpointMeta } from './catalog';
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
	values?: readonly unknown[];
	errors?: readonly (readonly InputIssue[])[];
};

const TAGS = ['type', 'kind', 'mode', 'identifier', 'inputType'];

function isTagMismatch(issue: InputIssue): boolean {
	return (
		issue.code === 'invalid_value' &&
		issue.path.length === 1 &&
		TAGS.includes(String(issue.path[0]))
	);
}

/** When no branch takes the tag, name every allowed value, not one branch's (Y47). */
function everyTagValue(issue: InputIssue): InputIssue | undefined {
	const tags = (issue.errors ?? []).map((branch) => branch.find(isTagMismatch));
	if (!tags.length || tags.some((tag) => !tag)) return;
	const field = String(tags[0]?.path[0]);
	if (tags.some((tag) => String(tag?.path[0]) !== field)) return;
	const values = [
		...new Set(
			tags.flatMap((tag) => tag?.values ?? []).map((v) => JSON.stringify(v)),
		),
	];
	const list =
		values.length > 1
			? `${values.slice(0, -1).join(', ')} or ${values.at(-1)}`
			: values.join('');
	return {
		code: 'invalid_value',
		path: [...issue.path, field],
		message: `Invalid input: expected ${list}`,
	};
}

function mostSpecificIssues(issues: readonly InputIssue[]): InputIssue[] {
	return issues.flatMap((issue) => {
		if (issue.code !== 'invalid_union' || !issue.errors?.length) return [issue];
		const tag = everyTagValue(issue);
		if (tag) return [tag];
		const ranked = issue.errors.map(mostSpecificIssues).sort((a, b) => {
			const mismatches = (branch: readonly InputIssue[]) =>
				branch.filter(isTagMismatch).length;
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

/**
 * True when a filter object sets at least one value (not null, `[]` or `{}`).
 * Output options (`getDetailed*`, `*Options`, which have defaults) narrow nothing.
 */
function setsFilter(value: unknown): boolean {
	if (value === null || value === undefined) return false;
	if (Array.isArray(value)) return value.some(setsFilter);
	if (typeof value === 'object')
		return Object.entries(value).some(
			([field, child]) =>
				!/^getDetailed|Options$/.test(field) && setsFilter(child),
		);
	return true;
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
		// An audience with no filter builds from the whole database, billed per
		// company and profile it saves.
		if (
			id === 'audiences.updateAudienceSearchParams' &&
			!setsFilter(body.companySearchParams) &&
			!setsFilter(body.prospectSearchParams)
		)
			throw new Error(
				'Set at least one company or prospect filter: an audience with empty filters builds from the whole Fiber AI database.',
			);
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
		// Read at call time: catalog.ts imports this module.
		const write = fiberaiEndpointMeta[id].riskLevel !== 'read';
		const answer = await sendFiberAi(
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
			write,
		);
		const result = answer.landed
			? undefined
			: getFiberAiOutputSchema(id).safeParse(answer.data);
		// A write that returned 2xx happened, so it never throws on an answer of
		// another shape: the caller gets the status and the masked answer instead
		// of a reason to retry a billed start (Y90).
		if (!result?.success && !write) {
			const field = maskedIssuePath(
				id,
				result?.error.issues[0]?.path ?? [],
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
		// The landed shape is outside the documented outputs.
		return (
			result?.success
				? result.data
				: { status: answer.status, raw: answer.data }
		) as FiberAiOperationOutputs[Id];
	};
}

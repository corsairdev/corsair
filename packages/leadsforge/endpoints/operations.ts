import { randomUUID } from 'node:crypto';
import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { sendLeadsforge } from '../client';
import type { LeadsforgeContext } from '../index';
import { errorEchoInput, inputFieldsAt } from './error-echo-input';
import {
	getLeadsforgeInputSchema,
	getLeadsforgeOutputSchema,
	leadsforgeInputFields,
	leadsforgeOperationFor,
	maskedIssuePath,
} from './openapi-schema';
import type {
	LeadsforgeOperationId,
	LeadsforgeOperationInputs,
	LeadsforgeOperationOutputs,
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
	const schema = leadsforgeOperationFor(id).input;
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

export function createLeadsforgeOperation<Id extends LeadsforgeOperationId>(
	id: Id,
): CorsairEndpoint<
	LeadsforgeContext,
	LeadsforgeOperationInputs[Id],
	LeadsforgeOperationOutputs[Id]
> {
	return async (ctx, args) => {
		const operation = leadsforgeOperationFor(id);
		const parsed = getLeadsforgeInputSchema(id).safeParse(args ?? {});
		if (!parsed.success) {
			throw new Error(
				`Invalid Leadsforge input for ${id}: ${describeInputIssues(id, parsed.error.issues)}`,
			);
		}
		const values = parsed.data;
		if (
			id === 'maps.startOwnerEnrichment' &&
			values.wantEmail !== true &&
			values.wantPhone !== true
		)
			throw new Error(
				'Select wantEmail or wantPhone to start owner enrichment',
			);
		const fields = leadsforgeInputFields(id);
		let path = operation.path;
		let idempotencyKey: string | undefined;
		const query = new URLSearchParams();
		const body: Record<string, unknown> = {};
		for (const field of fields) {
			const value = values[field.name];
			if (value === undefined) continue;
			if (field.in === 'path') {
				path = path.replace(
					`{${field.wire}}`,
					encodeURIComponent(String(value)),
				);
			}
			if (field.in === 'header') idempotencyKey = String(value);
			if (field.in === 'query' && value !== null) {
				for (const item of Array.isArray(value) ? value : [value])
					query.append(field.wire, String(item));
			}
			if (field.in === 'body') body[field.wire] = value;
		}
		const generatedKey =
			!idempotencyKey && fields.some((field) => field.in === 'header');
		if (generatedKey) idempotencyKey = randomUUID();
		const idempotencyRecovery = idempotencyKey
			? generatedKey
				? `Reuse the idempotency key by sending idempotencyKey ${idempotencyKey} when retrying.`
				: 'Retry with the same idempotencyKey you sent.'
			: undefined;
		const answer = await sendLeadsforge(ctx.key, {
			method: operation.method as 'GET' | 'POST',
			route: operation.path,
			path,
			query,
			idempotencyKey,
			idempotencyRecovery,
			generatedKey,
			body:
				operation.request === 'json' && !query.has('cursor') ? body : undefined,
			input: errorEchoInput(args, operation.input),
		});
		// A start Leadsforge answered with a 2xx has landed: an answer of another
		// shape comes back as `{ status, raw }` (credentials already dropped),
		// with the generated idempotency key, instead of an error that invites a
		// second start (Y90/Y110/Y70).
		// Cast through `unknown`: the landed shape is outside the documented outputs.
		const asLanded = () =>
			({
				status: answer.status,
				raw: answer.data,
				...(generatedKey && idempotencyKey ? { idempotencyKey } : {}),
			}) as unknown as LeadsforgeOperationOutputs[Id];
		if (answer.landed) return asLanded();
		const output = answer.data;
		const result = getLeadsforgeOutputSchema(id).safeParse(output);
		if (!result.success) {
			if (operation.method !== 'GET') return asLanded();
			const field = maskedIssuePath(
				id,
				result.error.issues[0]?.path ?? [],
				'output',
			);
			throw new Error(
				`Invalid Leadsforge response for ${id}${field ? ` at ${field}` : ''}${idempotencyRecovery ? `. ${idempotencyRecovery}` : ''}`,
			);
		}
		if (ctx.database)
			await logEventFromContext(
				ctx,
				'leadsforge.operation',
				{ operationId: id },
				'completed',
			);
		return (
			generatedKey && idempotencyKey
				? { ...(result.data as Record<string, unknown>), idempotencyKey }
				: result.data
		) as LeadsforgeOperationOutputs[Id];
	};
}

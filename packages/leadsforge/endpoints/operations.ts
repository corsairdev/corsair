import { randomUUID } from 'node:crypto';
import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { sendLeadsforge } from '../client';
import type { LeadsforgeContext } from '../index';
import { errorEchoInput } from './error-echo-input';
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
};

function describeInputIssues(
	id: string,
	issues: readonly InputIssue[],
): string {
	return issues
		.slice(0, 3)
		.map((issue) => {
			const where = maskedIssuePath(id, issue.path, 'input') || 'input';
			const unknown = issue.keys?.length ?? 0;
			const message =
				issue.code === 'unrecognized_keys'
					? `${unknown} unknown field${unknown === 1 ? '' : 's'}${
							issue.path.length === 0
								? `; this operation takes ${
										leadsforgeInputFields(id)
											.map((field) => field.name)
											.join(', ') || 'no fields'
									}`
								: ''
						}`
					: issue.message.length > 400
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
		if (!idempotencyKey && fields.some((field) => field.in === 'header'))
			idempotencyKey = randomUUID();
		const output = await sendLeadsforge(ctx.key, {
			method: operation.method as 'GET' | 'POST',
			route: operation.path,
			path,
			query,
			idempotencyKey,
			body:
				operation.request === 'json' && !query.has('cursor') ? body : undefined,
			input: errorEchoInput(values, operation.input),
		});
		const result = getLeadsforgeOutputSchema(id).safeParse(output);
		if (!result.success) {
			const field = maskedIssuePath(
				id,
				result.error.issues[0]?.path ?? [],
				'output',
			);
			throw new Error(
				`Invalid Leadsforge response for ${id}${field ? ` at ${field}` : ''}`,
			);
		}
		if (ctx.database)
			await logEventFromContext(
				ctx,
				'leadsforge.operation',
				{ operationId: id },
				'completed',
			);
		return result.data as LeadsforgeOperationOutputs[Id];
	};
}

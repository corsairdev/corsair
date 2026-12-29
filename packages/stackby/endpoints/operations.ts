import type { CorsairEndpoint } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import type { StackbyRequest } from '../client';
import { makeStackbyRequest } from '../client';
import type { StackbyContext } from '../index';
import {
	getStackbyInputSchema,
	getStackbyOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	stackbyInputFields,
	stackbyOperationFor,
} from './openapi-schema';
import type {
	StackbyOperationId,
	StackbyOperationInputs,
	StackbyOperationOutputs,
} from './operation-types';

export type StackbyOperationEndpoint<Id extends StackbyOperationId> =
	CorsairEndpoint<
		StackbyContext,
		StackbyOperationInputs[Id],
		StackbyOperationOutputs[Id]
	>;

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
	keys?: readonly string[];
};

/**
 * Issue paths and zod's messages, which name what was expected rather than the
 * value sent. Map keys (metadata keys) are masked, and so is every unknown key
 * the caller sent; the message lists the fields the operation takes instead.
 */
export function describeIssues(
	id: string,
	issues: readonly Issue[],
	mode: 'input' | 'output',
	limit: number,
): string {
	return issues
		.slice(0, limit)
		.map((issue) => {
			const where =
				maskedIssuePath(id, issue.path, mode) ||
				(mode === 'input' ? 'input' : 'response');
			const unknown = issue.keys?.length ?? 0;
			const message =
				issue.code === 'unrecognized_keys'
					? `${unknown} unknown field${unknown === 1 ? '' : 's'} (${Array(
							unknown,
						)
							.fill(MASKED_KEY)
							.join(', ')})${
							issue.path.length === 0 && mode === 'input'
								? `; this operation takes ${
										stackbyInputFields(id)
											.map((field) => field.name)
											.join(', ') || 'no fields'
									}`
								: ''
						}`
					: issue.message;
			return `${where}: ${message}`;
		})
		.join('; ');
}

const REQUIRED_FIELD_OPTIONS: Readonly<Record<string, readonly string[]>> = {
	singleOption: ['options'],
	multipleOptions: ['options'],
	dateAndTime: ['isTimeInclude', 'timeFormat'],
	link: ['linkToTableId', 'linkToTableViewId'],
	lookup: ['linkToTableId', 'linkColumnId', 'linkedColumnId'],
	lookupCount: ['linkToTableId', 'linkColumnId'],
	aggregation: [
		'linkToTableId',
		'linkToTableViewId',
		'linkColumnId',
		'linkedColumnId',
	],
};

function appendQuery(query: URLSearchParams, name: string, value: unknown) {
	if (name === 'sort' && Array.isArray(value)) {
		for (const [index, item] of value.entries()) {
			query.append(`sort[${index}][field]`, item.field);
			query.append(`sort[${index}][direction]`, item.direction);
		}
		return;
	}
	for (const item of Array.isArray(value) ? value : [value]) {
		query.append(name, String(item));
	}
}

export function createStackbyOperation<Id extends StackbyOperationId>(
	id: Id,
): StackbyOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = stackbyOperationFor(id);
		const parsed = getStackbyInputSchema(id).safeParse(input ?? {});
		if (!parsed.success) {
			throw new Error(
				`Invalid input for Stackby ${id}: ${describeIssues(id, parsed.error.issues, 'input', 5)}`,
			);
		}
		const valid = parsed.data;
		if (id === 'fields.create') {
			const required = REQUIRED_FIELD_OPTIONS[String(valid.type)] ?? [];
			const missing = required.filter((name) => valid[name] === undefined);
			if (missing.length)
				throw new Error(`Stackby field requires ${missing.join(', ')}`);
		}
		const request: StackbyRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters: {},
			query: new URLSearchParams(),
			echoes: [],
		};
		const body: Record<string, unknown> = {};
		for (const field of stackbyInputFields(id)) {
			const value = valid[field.name];
			if (value === undefined) continue;
			switch (field.in) {
				case 'path':
					request.pathParameters[field.wire] = String(value);
					break;
				case 'query':
					appendQuery(request.query, field.wire, value);
					break;
				case 'body':
					body[field.wire] = value;
					break;
			}
			if (
				!['type', 'timeFormat', 'skipDefaultColumns', 'sort', 'file'].includes(
					field.name,
				)
			) {
				request.echoes.push({ [field.wire]: value });
			}
		}
		if (operation.request === 'json') {
			request.body = body;
		} else if (operation.request === 'multipart') {
			const resolved = await resolveFileInput(valid.file as FileInput, {
				maxBytes: 25 * 1024 * 1024,
				fallbackName: 'attachment',
			});
			const form = new FormData();
			form.append('file', resolved.file, resolved.filename);
			request.body = form;
			request.echoes.push(resolved.filename);
		}
		const answer = await makeStackbyRequest(ctx, request);
		const schema = getStackbyOutputSchema(id);
		let result = schema.safeParse(
			answer.body ?? { ok: true, status: answer.status },
		);
		if (!result.success && operation.method !== 'GET') {
			result = schema.safeParse({
				ok: true,
				status: answer.status,
				response: answer.body,
			});
		}
		if (!result.success) {
			throw new Error(
				`Stackby ${id} response did not match its documented schema: ${describeIssues(id, result.error.issues, 'output', 3)}`,
			);
		}
		return result.data as StackbyOperationOutputs[Id];
	};
}

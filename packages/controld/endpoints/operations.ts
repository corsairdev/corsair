import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { ControlDRequest } from '../client';
import { makeControlDRequest, scrubContacts } from '../client';
import type { ControlDContext } from '../index';
import {
	controldInputFields,
	controldOperationFor,
	getControlDDocumentedOutputSchema,
	getControlDInputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	ControlDOperationId,
	ControlDOperationInputs,
	ControlDOperationOutputs,
} from './operation-types';

export type ControlDOperationEndpoint<Id extends ControlDOperationId> =
	CorsairEndpoint<
		ControlDContext,
		ControlDOperationInputs[Id],
		ControlDOperationOutputs[Id]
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
										controldInputFields(id)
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

/**
 * Query values: lists repeat the key (or go out as one joined value where
 * the spec says `explode: false`), maps go out as `name[key]=value`.
 */
// `unknown` because query values are validated scalars, lists or maps.
export function queryValue(value: unknown, join?: string): unknown {
	if (Array.isArray(value) && join !== undefined) {
		return value.map(String).join(join);
	}
	if (Array.isArray(value)) {
		return value.map((item) =>
			typeof item === 'object' && item !== null ? JSON.stringify(item) : item,
		);
	}
	// A map goes through as is: core writes it as `name[key]=value` (deepObject).
	return value;
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createControlDOperation<Id extends ControlDOperationId>(
	id: Id,
): ControlDOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = controldOperationFor(id);
		const parsedInput = getControlDInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for controld ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = controldInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
		// `unknown` because a raw body is a validated JSON value or a file.
		let rawBody: unknown;
		for (const field of fields) {
			if (field.in === 'body') continue;
			const value = valid[field.name];
			delete valid[field.name];
			if (value === undefined) continue;
			if (field.in === 'rawBody') {
				rawBody = value;
				continue;
			}
			if (value === null) continue;
			switch (field.in) {
				case 'path':
					pathParameters[field.wire] = String(value);
					break;
				case 'header':
					headers[field.header ?? field.wire] = String(value);
					break;
				case 'query':
					query[field.wire] = queryValue(value, field.join);
					break;
			}
		}

		const { folder_id: folder, ...wireQuery } = query;
		const request: ControlDRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			folderId:
				folder !== undefined && String(folder) !== '0'
					? String(folder)
					: undefined,
			query: wireQuery,
			headers,
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
		};
		// Fields the vendor sets itself never go back, even when the caller passes an object it read.
		for (const name of operation.serverSetFields ?? []) delete valid[name];
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		if (operation.request === 'json') {
			request.body = operation.bodyField ? rawBody : body;
		} else if (operation.request === 'form') {
			request.form = true;
			if (id === 'rules.createBlock') {
				const { hostnames, ...optional } = body;
				request.body = {
					...optional,
					'hostnames[]': hostnames,
					do: 0,
					status: 1,
				};
			} else {
				request.body = body;
			}
		}

		const result = await makeControlDRequest(ctx, request);
		const response = result.data;
		const parsedOutput =
			getControlDDocumentedOutputSchema(id).safeParse(response);
		const acknowledge =
			response === undefined ||
			((!parsedOutput.success || !result.responseVerified) &&
				operation.method !== 'GET');
		if (!parsedOutput.success && !acknowledge) {
			throw new Error(
				`ControlD ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}
		const output = acknowledge
			? {
					ok: true,
					status: result.status,
					...(!result.responseVerified
						? { responseVerified: false as const }
						: {}),
					...(response === undefined
						? {}
						: { response: scrubContacts(response) }),
				}
			: parsedOutput.data;

		// Inputs and results hold DNS profiles and endpoint policy metadata: log only which operation ran.
		await logEventFromContext(
			ctx,
			'controld.operation',
			{ operationId: id },
			'completed',
		);
		return output as ControlDOperationOutputs[Id];
	};
}

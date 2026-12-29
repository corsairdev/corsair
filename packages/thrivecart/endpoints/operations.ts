import type { CorsairEndpoint } from 'corsair/core';
import type { ThrivecartRequest } from '../client';
import { makeThrivecartRequest } from '../client';
import type { ThrivecartContext } from '../index';
import { maskThrivecartOutput } from '../privacy';
import {
	getThrivecartInputSchema,
	getThrivecartOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	thrivecartInputFields,
	thrivecartOperationFor,
} from './openapi-schema';
import type {
	ThrivecartOperationId,
	ThrivecartOperationInputs,
	ThrivecartOperationOutputs,
} from './operation-types';

export type ThrivecartOperationEndpoint<Id extends ThrivecartOperationId> =
	CorsairEndpoint<
		ThrivecartContext,
		ThrivecartOperationInputs[Id],
		ThrivecartOperationOutputs[Id]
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
										thrivecartInputFields(id)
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

function multipart(body: Record<string, unknown>): FormData {
	const form = new FormData();
	for (const [name, value] of Object.entries(body)) {
		if (Array.isArray(value)) {
			for (const item of value) form.append(name, String(item));
		} else if (value !== null && value !== undefined) {
			form.append(name, String(value));
		}
	}
	return form;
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
export function createThrivecartOperation<Id extends ThrivecartOperationId>(
	id: Id,
): ThrivecartOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = thrivecartOperationFor(id);
		const parsedInput = getThrivecartInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for thrivecart ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = thrivecartInputFields(id);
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

		const request: ThrivecartRequest = {
			method: operation.method,
			path: operation.path,
			singleAttempt: operation.singleAttempt,
			pathParameters,
			query,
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
		} else if (operation.request === 'multipart') {
			request.body = multipart(body);
		} else if (operation.request === 'form') {
			const form = new URLSearchParams();
			for (const [name, value] of Object.entries(body)) {
				if (value === null) continue;
				form.append(
					name,
					typeof value === 'object' ? JSON.stringify(value) : String(value),
				);
			}
			request.body = form.toString();
			request.formEncoded = true;
		}

		const result = maskThrivecartOutput(
			await makeThrivecartRequest(ctx, request),
		);
		const parsed = getThrivecartOutputSchema(id).safeParse(result);
		if (!parsed.success && !operation.singleAttempt) {
			throw new Error(
				`ThriveCart ${id} response did not match its documented schema: ${describeIssues(id, parsed.error.issues, 'output', 3)}`,
			);
		}
		return (
			parsed.success ? parsed.data : (result ?? { success: true })
		) as ThrivecartOperationOutputs[Id];
	};
}

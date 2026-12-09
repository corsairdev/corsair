import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { CleverReachRequest } from '../client';
import { makeCleverReachRequest } from '../client';
import type { CleverReachContext } from '../index';
import {
	cleverreachVerifyToken,
	keepCleverReachWebhookTokens,
} from '../webhooks/registration';
import {
	cleverreachInputFields,
	cleverreachOperationFor,
	customerMapKeys,
	getCleverReachInputSchema,
	getCleverReachOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	CleverReachOperationId,
	CleverReachOperationInputs,
	CleverReachOperationOutputs,
} from './operation-types';

export type CleverReachOperationEndpoint<Id extends CleverReachOperationId> =
	CorsairEndpoint<
		CleverReachContext,
		CleverReachOperationInputs[Id],
		CleverReachOperationOutputs[Id]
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
										cleverreachInputFields(id)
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
export function createCleverReachOperation<Id extends CleverReachOperationId>(
	id: Id,
): CleverReachOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = cleverreachOperationFor(id);
		const parsedInput = getCleverReachInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for cleverreach ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = cleverreachInputFields(id);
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
			if (
				field.in === 'path' &&
				typeof value !== 'string' &&
				typeof value !== 'number'
			) {
				throw new Error(
					`Invalid input for cleverreach ${id}: ${field.name} must be a string or number`,
				);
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

		// Every placeholder in the route needs its value: an untyped path field can
		// be left out without the schema noticing.
		for (const [, placeholder] of operation.path.matchAll(/\{([^}]+)\}/g)) {
			if (placeholder && !(placeholder in pathParameters)) {
				throw new Error(
					`Invalid input for cleverreach ${id}: ${placeholder} is required`,
				);
			}
		}

		const request: CleverReachRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
			sensitive: customerMapKeys(operation.input, parsedInput.data),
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
		}

		// webhooks.register sends this tenant's verify token, stored before the
		// call because CleverReach checks the endpoint during it.
		if (id === 'webhooks.register') {
			body.verify = await cleverreachVerifyToken(ctx);
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		const response = await makeCleverReachRequest(ctx, request);
		// Core hands back a non-JSON body as a string; an HTML page there is a
		// proxy or login page, never a CleverReach answer.
		if (
			typeof response === 'string' &&
			/^\s*<(!doctype|html)/i.test(response)
		) {
			throw new Error(`CleverReach ${id} answered with an HTML page, not JSON`);
		}
		if (response === undefined) {
			throw new Error(`CleverReach ${id} answered without a valid JSON body`);
		}

		// CleverReach's call token and secret never reach the caller: a
		// registration stores them on the tenant instead.
		const answer = await keepCleverReachWebhookTokens(ctx, id, response);

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getCleverReachOutputSchema(id).safeParse(answer);
		if (!parsedOutput.success) {
			throw new Error(
				`CleverReach ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold customer data: log only which operation ran.
		if (ctx.database) {
			await logEventFromContext(
				ctx,
				'cleverreach.operation',
				{ operationId: id },
				'completed',
			);
		}
		return parsedOutput.data as CleverReachOperationOutputs[Id];
	};
}

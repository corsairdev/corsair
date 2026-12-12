import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { StraleRequest } from '../client';
import { makeStraleRequest } from '../client';
import type { StraleContext } from '../index';
import { collectStraleInput, protectStraleOutput } from '../privacy';
import {
	getStraleInputSchema,
	getStraleOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	straleInputFields,
	straleOperationFor,
} from './openapi-schema';
import type {
	StraleOperationId,
	StraleOperationInputs,
	StraleOperationOutputs,
} from './operation-types';

export type StraleOperationEndpoint<Id extends StraleOperationId> =
	CorsairEndpoint<
		StraleContext,
		StraleOperationInputs[Id],
		StraleOperationOutputs[Id]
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
										straleInputFields(id)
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
export function createStraleOperation<Id extends StraleOperationId>(
	id: Id,
): StraleOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = straleOperationFor(id);
		const parsedInput = getStraleInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for strale ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = straleInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
		// `unknown` because a raw body is a validated JSON value or a file.
		const sent = new Set<string>();
		const secrets = new Set<string>();
		for (const field of fields) {
			if (field.in === 'body') {
				if (!isEnumValue(operation.input, field.name))
					collectStraleInput(field.wire, valid[field.name], sent, secrets);
				continue;
			}
			const value = valid[field.name];
			delete valid[field.name];
			if (value === undefined) continue;
			if (value === null) continue;
			if (!isEnumValue(operation.input, field.name))
				collectStraleInput(field.wire, value, sent, secrets);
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

		const request: StraleRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
		};
		const body = Object.fromEntries(
			Object.entries(valid)
				.filter(([, value]) => value !== undefined)
				.map(([key, value]) => [wire(key), value]),
		);
		if (operation.request === 'json') {
			if (typeof body.callback_url === 'string') {
				const callback = URL.parse(body.callback_url);
				if (
					!callback ||
					callback.protocol !== 'https:' ||
					callback.username ||
					callback.password
				) {
					throw new Error(
						'The Strale callback URL must be HTTPS without credentials.',
					);
				}
				callback.searchParams.set('tenantId', ctx.tenantId ?? 'default');
				body.callback_url = callback.href;
				collectStraleInput('callback_url', callback.href, sent, secrets);
			}
			if (id === 'capabilities.executeBatch' && Array.isArray(body.inputs)) {
				const seconds =
					typeof body.timeout_seconds === 'number' ? body.timeout_seconds : 30;
				request.timeoutMs =
					body.inputs.length * Math.min(60, Math.max(5, seconds)) * 1000 +
					15_000;
			}
			request.body = body;
		}
		const result = await makeStraleRequest(ctx, request, sent, secrets);

		const safe = protectStraleOutput(result.body, result.secrets);
		if (
			id === 'capabilities.execute' &&
			result.status === 202 &&
			(!safe ||
				typeof safe !== 'object' ||
				!('transaction_id' in safe) ||
				typeof safe.transaction_id !== 'string' ||
				!safe.transaction_id)
		) {
			throw new Error(
				'Strale did not return a valid transaction ID for the asynchronous execution.',
			);
		}
		const output = getStraleOutputSchema(id).safeParse(safe);
		if (safe === undefined || (!output.success && operation.method !== 'GET')) {
			return {
				ok: true,
				status: result.status,
				...(safe !== undefined && typeof safe !== 'string'
					? { response: safe }
					: {}),
			} as unknown as StraleOperationOutputs[Id];
		}
		if (!output.success) {
			throw new Error(
				`Strale ${id} response did not match its documented schema: ${describeIssues(id, output.error.issues, 'output', 3)}`,
			);
		}
		await logEventFromContext(
			ctx,
			'strale.operation',
			{ operationId: id },
			'completed',
		);
		return output.data as StraleOperationOutputs[Id];
	};
}

function isEnumValue(schema: { properties?: unknown }, field: string): boolean {
	const fields = schema.properties as
		| Record<string, { enum?: unknown[] }>
		| undefined;
	return Array.isArray(fields?.[field]?.enum);
}

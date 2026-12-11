import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { SharefileRequest } from '../client';
import { makeSharefileRequest } from '../client';
import type { SharefileContext } from '../index';
import { maskSharefileOutput } from '../privacy';

import {
	getSharefileInputSchema,
	getSharefileOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	sharefileInputFields,
	sharefileOperationFor,
} from './openapi-schema';
import type {
	SharefileOperationId,
	SharefileOperationInputs,
	SharefileOperationOutputs,
} from './operation-types';

export type SharefileOperationEndpoint<Id extends SharefileOperationId> =
	CorsairEndpoint<
		SharefileContext,
		SharefileOperationInputs[Id],
		SharefileOperationOutputs[Id]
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
										sharefileInputFields(id)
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
export function createSharefileOperation<Id extends SharefileOperationId>(
	id: Id,
): SharefileOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = sharefileOperationFor(id);
		const parsedInput = getSharefileInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for sharefile ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		if (id === 'webhookSubscriptions.create') {
			const context = valid.SubscriptionContext as {
				ResourceType: string;
				ResourceId?: string;
			};
			if (
				context.ResourceType.toLowerCase() !== 'account' &&
				!context.ResourceId?.trim()
			)
				throw new Error(
					'ShareFile requires a webhook resource ID outside account context',
				);
		}
		const fields = sharefileInputFields(id);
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

		const request: SharefileRequest = {
			method: operation.method,
			path: operation.path,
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
		}

		const { body: received, status } = await makeSharefileRequest(ctx, request);
		if (
			operation.response === 'empty' ||
			(operation.method !== 'GET' && received === undefined)
		) {
			return { success: true, status } as SharefileOperationOutputs[Id];
		}
		const response = maskSharefileOutput(received, ctx.key);
		const parsedOutput = getSharefileOutputSchema(id).safeParse(response);
		if (
			operation.method !== 'GET' &&
			!id.startsWith('items.search') &&
			!parsedOutput.success
		) {
			return {
				success: true,
				status,
				body: response,
			} as SharefileOperationOutputs[Id];
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		if (!parsedOutput.success) {
			throw new Error(
				`ShareFile ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold files, folders and sharing metadata: log only which operation ran.
		if (ctx.database)
			await logEventFromContext(
				ctx,
				'sharefile.operation',
				{ operationId: id },
				'completed',
			);
		return parsedOutput.data as SharefileOperationOutputs[Id];
	};
}

import type { CorsairEndpoint } from 'corsair/core';
import type { FundmomentumRequest } from '../client';
import { makeFundmomentumRequest } from '../client';
import type { FundmomentumContext } from '../index';
import { protectFundmomentumOutput } from '../privacy';
import { subscribe, unsubscribe } from '../webhooks/storage';
import {
	fundmomentumInputFields,
	fundmomentumOperationFor,
	getFundmomentumInputSchema,
	getFundmomentumOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	FundmomentumOperationId,
	FundmomentumOperationInputs,
	FundmomentumOperationOutputs,
} from './operation-types';

export type FundmomentumOperationEndpoint<Id extends FundmomentumOperationId> =
	CorsairEndpoint<
		FundmomentumContext,
		FundmomentumOperationInputs[Id],
		FundmomentumOperationOutputs[Id]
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
										fundmomentumInputFields(id)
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
export function createFundmomentumOperation<Id extends FundmomentumOperationId>(
	id: Id,
): FundmomentumOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = fundmomentumOperationFor(id);
		const parsedInput = getFundmomentumInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for fundmomentum ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = fundmomentumInputFields(id);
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

		if (id === 'funds.search' && typeof query.max_credits === 'number')
			query.max_credits = Math.min(query.max_credits, 25);
		const request: FundmomentumRequest = {
			method: operation.method,
			allowMissingKey: operation.path.startsWith('/_api/v1/'),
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

		const makeRequest = () => makeFundmomentumRequest(ctx, request);
		let result: unknown;
		if (id === 'subscriptions.create') {
			result = await subscribe(ctx, String(body.url), (url) =>
				makeFundmomentumRequest(ctx, { ...request, body: { ...body, url } }),
			);
		} else if (id === 'subscriptions.delete') {
			const subscription_id =
				typeof body.subscription_id === 'string'
					? body.subscription_id
					: undefined;
			const url = typeof body.url === 'string' ? body.url : undefined;
			if (!subscription_id && !url)
				throw new Error('Provide subscription_id or url');
			result = await unsubscribe(ctx, { subscription_id, url }, (target) =>
				makeFundmomentumRequest(ctx, { ...request, body: target }),
			);
		} else {
			result = await makeRequest();
		}
		if (operation.method === 'GET' && result === undefined) {
			throw new Error(`Fund Momentum ${id} answered without a JSON body`);
		}
		const safeResult = protectFundmomentumOutput(result, ctx.key);

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getFundmomentumOutputSchema(id).safeParse(safeResult);
		if (!parsedOutput.success) {
			if (operation.method !== 'GET')
				throw new Error(
					`Fund Momentum ${id} could not confirm the write result: response did not match its documented schema`,
				);
			throw new Error(
				`Fundmomentum ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		return parsedOutput.data as FundmomentumOperationOutputs[Id];
	};
}

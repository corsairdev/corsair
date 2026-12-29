import type { CorsairEndpoint } from 'corsair/core';
import { AuthMissingError, logEventFromContext } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import { hasKalshiKey, makeKalshiRequest } from '../client';
import type { KalshiContext } from '../index';
import {
	getKalshiInputSchema,
	getKalshiOutputSchema,
	kalshiInputFields,
	kalshiOperationFor,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	KalshiOperationId,
	KalshiOperationInputs,
	KalshiOperationOutputs,
} from './operation-types';

export type KalshiOperationEndpoint<Id extends KalshiOperationId> =
	CorsairEndpoint<
		KalshiContext,
		KalshiOperationInputs[Id],
		KalshiOperationOutputs[Id]
	>;

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
	keys?: readonly string[];
};

/**
 * Issue paths and zod's messages, which name what was expected rather than the
 * value sent. Map keys are masked, and so is every unknown key the caller
 * sent; the message lists the fields the operation takes instead.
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
										kalshiInputFields(id)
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

// `unknown` because the value came from core's binary transport.
function isBinaryResponse(value: unknown): value is BinaryResponse {
	return (
		typeof value === 'object' &&
		value !== null &&
		'bytes' in value &&
		value.bytes instanceof Uint8Array
	);
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path or query string as the route says, and
 * everything else is the JSON body. Signed operations need the account's key
 * ID and private key; public market data runs without them.
 */
export function createKalshiOperation<Id extends KalshiOperationId>(
	id: Id,
): KalshiOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = kalshiOperationFor(id);
		const parsedInput = getKalshiInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for kalshi ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };

		if (operation.auth === 'signed' && !hasKalshiKey(ctx.key)) {
			throw new AuthMissingError('kalshi', 'api_key');
		}

		let path = operation.path;
		// `unknown` because query values are validated scalars or lists of them.
		const query: Record<string, unknown> = {};
		// `unknown` because body values are validated per operation.
		const body: Record<string, unknown> = {};
		// `unknown` because a raw body is a validated list or object.
		let rawBody: unknown;
		const named = new Set<string>();
		for (const field of kalshiInputFields(id)) {
			named.add(field.name);
			const value = valid[field.name];
			if (value === undefined) continue;
			if (value === null && field.in !== 'body') continue;
			switch (field.in) {
				case 'path':
					path = path.replace(
						`{${field.wire}}`,
						encodeURIComponent(String(value)),
					);
					break;
				case 'query':
					query[field.wire] = value;
					break;
				case 'body-raw':
					rawBody = value;
					break;
				default:
					body[field.wire] = value;
			}
		}
		// Keys the schema let through (objects keep unknown keys, such as a
		// field Kalshi adds) go in the body.
		for (const [name, value] of Object.entries(valid)) {
			if (!named.has(name) && value !== undefined) body[name] = value;
		}

		const signed = operation.auth === 'signed';
		const requestBody =
			operation.request === 'json'
				? body
				: operation.request === 'json-raw'
					? rawBody
					: undefined;

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		if (operation.response === 'json' && !operation.emptyOk) {
			response = await makeKalshiRequest(path, ctx.key, {
				method: operation.method,
				query,
				body: requestBody,
				signed,
			});
		} else {
			const binary = await makeKalshiRequest(path, ctx.key, {
				method: operation.method,
				query,
				body: requestBody,
				signed,
				responseType: 'binary',
			});
			const text = isBinaryResponse(binary)
				? new TextDecoder().decode(binary.bytes)
				: '';
			if (operation.response === 'text') {
				response = { text };
			} else if (text.trim() === '') {
				response = { success: true };
			} else {
				try {
					response = JSON.parse(text);
				} catch {
					throw new Error(`Kalshi ${id} answered with a body that is not JSON`);
				}
			}
		}

		// The output schema is built from the route's own schema; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getKalshiOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`Kalshi ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold orders, balances and positions: log only
		// which operation ran.
		await logEventFromContext(
			ctx,
			`kalshi.${id}`,
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as KalshiOperationOutputs[Id];
	};
}

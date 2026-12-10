import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { TipaltiRequest } from '../client';
import { makeTipaltiRequest } from '../client';
import type { TipaltiContext } from '../index';
import { TIPALTI_KEEP_LINKS, withoutAnyLinkCredentials } from '../links';
import { maskTipaltiBankDetails } from '../mask';
import {
	getTipaltiInputSchema,
	getTipaltiOutputSchema,
	maskedIssuePath,
	plainSentValues,
	tipaltiFieldsAt,
	tipaltiInputFields,
	tipaltiOperationFor,
} from './openapi-schema';
import type {
	TipaltiOperationId,
	TipaltiOperationInputs,
	TipaltiOperationOutputs,
} from './operation-types';

export type TipaltiOperationEndpoint<Id extends TipaltiOperationId> =
	CorsairEndpoint<
		TipaltiContext,
		TipaltiOperationInputs[Id],
		TipaltiOperationOutputs[Id]
	>;

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
	keys?: readonly string[];
};

/**
 * Issue paths and zod's messages, which name what was expected rather than the
 * value sent ("Invalid input: expected string, received number"). Map keys
 * (metadata keys) are masked, and so is every unknown key the caller sent; the
 * message lists the fields that object takes instead (Y47).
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
			const fields = (names: readonly string[]) =>
				names.length > 40
					? `${names.slice(0, 40).join(', ')} and ${names.length - 40} more`
					: names.join(', ') || 'no fields';
			const message =
				issue.code === 'unrecognized_keys'
					? `${unknown} unknown field${unknown === 1 ? '' : 's'}; ${
							issue.path.length === 0 && mode === 'input'
								? `this operation takes ${fields(tipaltiInputFields(id).map((field) => field.name))}`
								: `this object takes ${fields(tipaltiFieldsAt(id, issue.path, mode))}`
						}`
					: issue.message ||
						(issue.code ?? 'invalid value').replaceAll('_', ' ');
			return `${where}: ${message}`;
		})
		.join('; ');
}

/** Query values: lists repeat the key, maps go out as `name[key]=value`. */
// `unknown` because query values are validated scalars, lists or maps.
export function queryValue(value: unknown): unknown {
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
 * each named field goes to the path or the query string as the spec says, and everything else is the request body.
 */
export function createTipaltiOperation<Id extends TipaltiOperationId>(
	id: Id,
): TipaltiOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = tipaltiOperationFor(id);
		const parsedInput = getTipaltiInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for tipalti ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = tipaltiInputFields(id);

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		for (const field of fields) {
			if (field.in === 'body') continue;
			const value = valid[field.name];
			delete valid[field.name];
			if (value === undefined) continue;
			if (value === null) continue;
			switch (field.in) {
				case 'path':
					pathParameters[field.name] = String(value);
					break;
				case 'query':
					query[field.name] = queryValue(value);
					break;
			}
		}

		const request: TipaltiRequest = {
			plain: plainSentValues(operation.input, parsedInput.data),
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
		};
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[name] = value;
		}
		if (operation.request === 'json') {
			request.body = body;
			if (operation.bodyMediaType) request.mediaType = operation.bodyMediaType;
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		const result = await makeTipaltiRequest(ctx, request);
		// Core hands back a non-JSON body as a string; an HTML page there is a
		// proxy or login page, never a Tipalti answer.
		if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
			throw new Error(`Tipalti ${id} answered with an HTML page, not JSON`);
		}
		if (result === undefined) {
			throw new Error(`Tipalti ${id} answered without a valid JSON body`);
		}
		response = result;

		// Bank, routing and IBAN numbers are masked and payment method tokens
		// dropped, the same on every op and event (mask.ts).
		response = maskTipaltiBankDetails(response);

		// Y50: links lose user info and signing parameters (links.ts).
		if (!TIPALTI_KEEP_LINKS.has(id))
			response = withoutAnyLinkCredentials(response);

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getTipaltiOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`Tipalti ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold payee, invoice and payment data: log only which operation ran.
		await logEventFromContext(
			ctx,
			'tipalti.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as TipaltiOperationOutputs[Id];
	};
}

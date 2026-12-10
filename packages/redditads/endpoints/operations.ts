import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { RedditAdsRequest } from '../client';
import { makeRedditAdsRequest } from '../client';
import type { RedditAdsContext } from '../index';
import { sanitizeRedditAdsResponse } from '../sanitize';
import {
	getRedditAdsInputSchema,
	getRedditAdsOutputSchema,
	maskedIssuePath,
	plainSentValues,
	redditAdsFieldsAt,
	redditAdsInputFields,
	redditAdsOperationFor,
} from './openapi-schema';
import type {
	RedditAdsOperationId,
	RedditAdsOperationInputs,
	RedditAdsOperationOutputs,
} from './operation-types';

export type RedditAdsOperationEndpoint<Id extends RedditAdsOperationId> =
	CorsairEndpoint<
		RedditAdsContext,
		RedditAdsOperationInputs[Id],
		RedditAdsOperationOutputs[Id]
	>;

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
	keys?: readonly string[];
};

/**
 * Issue paths and zod's messages, which name what was expected rather than the
 * value sent ("Too big: expected number to be <=100"). Map keys are masked,
 * and so is every unknown key the caller sent; the message lists the fields
 * that object takes instead (Y47).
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
								? `this operation takes ${fields(redditAdsInputFields(id).map((field) => field.name))}`
								: `this object takes ${fields(redditAdsFieldsAt(id, issue.path))}`
						}`
					: issue.message ||
						(issue.code ?? 'invalid value').replaceAll('_', ' ');
			return `${where}: ${message}`;
		})
		.join('; ');
}

/** A query list the spec sends as one joined value (`explode: false`). */
// `unknown` because query values are validated scalars or lists.
function queryValue(value: unknown, join?: string): unknown {
	if (Array.isArray(value) && join !== undefined) {
		return value.map(String).join(join);
	}
	return value;
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path or the query string as the spec says,
 * and everything else is the JSON body.
 */
export function createRedditAdsOperation<Id extends RedditAdsOperationId>(
	id: Id,
): RedditAdsOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = redditAdsOperationFor(id);
		const parsedInput = getRedditAdsInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for redditads ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		for (const field of redditAdsInputFields(id)) {
			if (field.in === 'body') continue;
			const value = valid[field.name];
			delete valid[field.name];
			if (value === undefined || value === null) continue;
			if (field.in === 'path') {
				pathParameters[field.wire] = String(value);
			} else {
				query[field.wire] = queryValue(value, field.join);
			}
		}
		const request: RedditAdsRequest = {
			id,
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			plain: plainSentValues(operation.input, parsedInput.data),
			retrySafe: operation.retrySafe === true,
		};
		if (operation.request === 'json') {
			// `unknown` because each body field keeps its validated type.
			const body: Record<string, unknown> = {};
			for (const [name, value] of Object.entries(valid)) {
				if (value !== undefined) body[name] = value;
			}
			request.body = body;
		}

		const answer = await makeRedditAdsRequest(ctx, request);
		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer. A body
			// there means the route did something other than documented.
			if (answer.body !== undefined) {
				throw new Error(
					`Reddit Ads ${id} answered with a body; the route is documented without one`,
				);
			}
			response = { success: true };
		} else {
			if (answer.body === undefined || typeof answer.body === 'string') {
				// The body itself stays out of the message: it can hold user data.
				throw new Error(`Reddit Ads ${id} answered without a valid JSON body`);
			}
			response = await sanitizeRedditAdsResponse(
				id,
				answer.body,
				answer.headers,
			);
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const outputSchema = getRedditAdsOutputSchema(id);
		const parsedOutput = outputSchema.safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`Reddit Ads ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results can hold customer data: log only which operation ran.
		await logEventFromContext(
			ctx,
			'redditads.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as RedditAdsOperationOutputs[Id];
	};
}

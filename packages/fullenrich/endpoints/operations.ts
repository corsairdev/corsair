import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { FullEnrichRequest } from '../client';
import { makeFullEnrichRequest } from '../client';
import type { FullEnrichContext } from '../index';
import {
	customerMapKeys,
	fullenrichInputFields,
	fullenrichOperationFor,
	getFullEnrichInputSchema,
	getFullEnrichOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	FullEnrichOperationId,
	FullEnrichOperationInputs,
	FullEnrichOperationOutputs,
} from './operation-types';

export type FullEnrichOperationEndpoint<Id extends FullEnrichOperationId> =
	CorsairEndpoint<
		FullEnrichContext,
		FullEnrichOperationInputs[Id],
		FullEnrichOperationOutputs[Id]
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
										fullenrichInputFields(id)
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

/** Operations that start a job whose results FullEnrich can post to a webhook. */
const JOB_OPERATIONS: ReadonlySet<string> = new Set([
	'contacts.enrich',
	'contacts.reverseLookup',
]);

/** Operations that read a job's results (a 402 can carry a partial result). */
const RESULT_OPERATIONS: ReadonlySet<string> = new Set([
	'contacts.getEnrichment',
	'contacts.getReverseLookup',
]);

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createFullEnrichOperation<Id extends FullEnrichOperationId>(
	id: Id,
): FullEnrichOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = fullenrichOperationFor(id);
		const parsedInput = getFullEnrichInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for fullenrich ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = fullenrichInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
		for (const field of fields) {
			if (field.in === 'body') continue;
			const value = valid[field.name];
			delete valid[field.name];
			if (value === undefined) continue;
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

		const request: FullEnrichRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
			sensitive: customerMapKeys(operation.input, parsedInput.data),
		};
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		if (JOB_OPERATIONS.has(id)) {
			// Where FullEnrich posts results is the app's setting (plugin
			// options), not an agent's input: a post carries the emails and
			// phones found.
			const { webhookUrl, contactWebhookUrl } = ctx.options;
			if (webhookUrl) body.webhook_url = webhookUrl;
			if (contactWebhookUrl) {
				body.webhook_events = { contact_finished: contactWebhookUrl };
			}
		}
		if (RESULT_OPERATIONS.has(id)) request.partialResult = true;
		if (operation.request === 'json') {
			request.body = body;
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		const result: unknown = await makeFullEnrichRequest(ctx, request);
		// Core hands back a non-JSON body as a string; an HTML page there is a
		// proxy or login page, never a FullEnrich answer.
		if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
			throw new Error(`FullEnrich ${id} answered with an HTML page, not JSON`);
		}
		if (result === undefined) {
			throw new Error(`FullEnrich ${id} answered without a valid JSON body`);
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getFullEnrichOutputSchema(id).safeParse(result);
		if (!parsedOutput.success) {
			throw new Error(
				`FullEnrich ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold contact data: names, work and personal emails, phone numbers and employment: log only which operation ran.
		await logEventFromContext(
			ctx,
			'fullenrich.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as FullEnrichOperationOutputs[Id];
	};
}

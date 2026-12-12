import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BuddyworksRequest } from '../client';
import { makeBuddyworksRequest, scrubContacts } from '../client';
import type { BuddyworksContext } from '../index';
import { filterBuddyworksOutput } from '../privacy';
import {
	buddyworksInputFields,
	buddyworksOperationFor,
	getBuddyworksDocumentedOutputSchema,
	getBuddyworksInputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	BuddyworksOperationId,
	BuddyworksOperationInputs,
	BuddyworksOperationOutputs,
} from './operation-types';

export type BuddyworksOperationEndpoint<Id extends BuddyworksOperationId> =
	CorsairEndpoint<
		BuddyworksContext,
		BuddyworksOperationInputs[Id],
		BuddyworksOperationOutputs[Id]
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
										buddyworksInputFields(id)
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
export function createBuddyworksOperation<Id extends BuddyworksOperationId>(
	id: Id,
): BuddyworksOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = buddyworksOperationFor(id);
		const parsedInput = getBuddyworksInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for buddyworks ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = buddyworksInputFields(id);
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

		const request: BuddyworksRequest = {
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
		if (
			id === 'projects.create' &&
			(body.external_project_id !== undefined ||
				body.integration !== undefined) &&
			(typeof body.external_project_id !== 'string' ||
				body.external_project_id.trim() === '' ||
				body.integration === undefined)
		) {
			throw new Error(
				'Integrated Buddy projects require both external_project_id and integration',
			);
		}
		if (operation.request === 'json') {
			request.body = operation.bodyField ? rawBody : body;
		}

		const result = await makeBuddyworksRequest(ctx, request);
		const response = filterBuddyworksOutput(result.data, id === 'actions.get');
		const parsedOutput =
			getBuddyworksDocumentedOutputSchema(id).safeParse(response);
		const acknowledge =
			response === undefined ||
			(!parsedOutput.success && operation.method !== 'GET');
		if (
			operation.response !== 'empty' &&
			!parsedOutput.success &&
			!acknowledge
		) {
			throw new Error(
				`Buddyworks ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}
		const output =
			operation.response === 'empty'
				? { success: true }
				: acknowledge
					? {
							ok: true,
							status: result.status,
							...(response === undefined
								? {}
								: { response: scrubContacts(response) }),
						}
					: parsedOutput.data;

		// Inputs and results hold project and pipeline metadata: log only which operation ran.
		await logEventFromContext(
			ctx,
			'buddyworks.operation',
			{ operationId: id },
			'completed',
		);
		return output as BuddyworksOperationOutputs[Id];
	};
}

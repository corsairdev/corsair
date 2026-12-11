import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { MicrosoftPurviewRequest } from '../client';
import { makeMicrosoftPurviewRequest, scrubContacts } from '../client';
import type { MicrosoftPurviewContext } from '../index';
import { filterPurviewOutput } from '../privacy';
import {
	getMicrosoftPurviewDocumentedOutputSchema,
	getMicrosoftPurviewInputSchema,
	MASKED_KEY,
	maskedIssuePath,
	microsoftpurviewInputFields,
	microsoftpurviewOperationFor,
} from './openapi-schema';
import type {
	MicrosoftPurviewOperationId,
	MicrosoftPurviewOperationInputs,
	MicrosoftPurviewOperationOutputs,
} from './operation-types';

export type MicrosoftPurviewOperationEndpoint<
	Id extends MicrosoftPurviewOperationId,
> = CorsairEndpoint<
	MicrosoftPurviewContext,
	MicrosoftPurviewOperationInputs[Id],
	MicrosoftPurviewOperationOutputs[Id]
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
										microsoftpurviewInputFields(id)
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
export function createMicrosoftPurviewOperation<
	Id extends MicrosoftPurviewOperationId,
>(id: Id): MicrosoftPurviewOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = microsoftpurviewOperationFor(id);
		const parsedInput = getMicrosoftPurviewInputSchema(id).safeParse(
			input ?? {},
		);
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for microsoftpurview ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = microsoftpurviewInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		let query: Record<string, unknown> = {};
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

		const nextLink = query.nextLink;
		query.nextLink = undefined;
		query = Object.fromEntries(
			Object.entries(query).map(([name, value]) => [
				['top', 'skip', 'expand'].includes(name) ? `$${name}` : name,
				value,
			]),
		);
		let continuation: string | undefined;
		if (typeof nextLink === 'string') {
			const url = new URL(nextLink);
			const expectedPath = operation.path.replace(
				/\{(\w+)\}/g,
				(_, field: string) => encodeURIComponent(pathParameters[field] ?? ''),
			);
			if (
				url.origin !== 'https://graph.microsoft.com' ||
				url.pathname !== expectedPath ||
				url.username ||
				url.password ||
				url.hash
			) {
				throw new Error(
					'nextLink must be a Microsoft Graph continuation for this resource',
				);
			}
			continuation = nextLink;
		}

		const request: MicrosoftPurviewRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			continuation,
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
		if (id === 'retentionLabels.create') {
			const eventTypeId = body.retentionEventTypeId;
			if (
				body.retentionTrigger === 'dateOfEvent' &&
				typeof eventTypeId !== 'string'
			) {
				throw new Error(
					'An event-based retention label requires retentionEventTypeId',
				);
			}
			if (typeof eventTypeId === 'string') {
				body['retentionEventType@odata.bind'] =
					`https://graph.microsoft.com/v1.0/security/triggerTypes/retentionEventTypes('${eventTypeId}')`;
				body.retentionEventTypeId = undefined;
			}
		}
		if (operation.request === 'json') {
			request.body = operation.bodyField ? rawBody : body;
		}

		const result = await makeMicrosoftPurviewRequest(ctx, request);
		const response = filterPurviewOutput(result.data);
		const parsedOutput =
			getMicrosoftPurviewDocumentedOutputSchema(id).safeParse(response);
		const acknowledge =
			response === undefined ||
			(!parsedOutput.success && operation.method !== 'GET');
		if (
			operation.response !== 'empty' &&
			!parsedOutput.success &&
			!acknowledge
		) {
			throw new Error(
				`MicrosoftPurview ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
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

		// Inputs and results hold audit search and Microsoft 365 retention metadata: log only which operation ran.
		await logEventFromContext(
			ctx,
			'microsoftpurview.operation',
			{ operationId: id },
			'completed',
		);
		return output as MicrosoftPurviewOperationOutputs[Id];
	};
}

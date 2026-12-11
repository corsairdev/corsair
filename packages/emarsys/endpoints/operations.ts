import type { CorsairEndpoint } from 'corsair/core';
import type { EmarsysRequest } from '../client';
import { makeEmarsysRequest } from '../client';
import type { EmarsysContext } from '../index';
import { maskEmarsysOutput } from '../privacy';
import { isReadOperation } from './manifest';
import {
	emarsysInputFields,
	emarsysOperationFor,
	getEmarsysInputSchema,
	getEmarsysWireOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	EmarsysOperationId,
	EmarsysOperationInputs,
} from './operation-types';
import type { EmarsysEndpointOutputs } from './types';

export type EmarsysOperationEndpoint<Id extends EmarsysOperationId> =
	CorsairEndpoint<
		EmarsysContext,
		EmarsysOperationInputs[Id],
		EmarsysEndpointOutputs[Id]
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
										emarsysInputFields(id)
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
export function createEmarsysOperation<Id extends EmarsysOperationId>(
	id: Id,
): EmarsysOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = emarsysOperationFor(id);
		const isMutation = !isReadOperation(operation);
		const parsedInput = getEmarsysInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for emarsys ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = emarsysInputFields(id);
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

		if (id === 'contacts.listData') {
			const { filterFieldId, filterValue } = query;
			query.filterFieldId = undefined;
			query.filterValue = undefined;
			if ((filterFieldId === undefined) !== (filterValue === undefined)) {
				throw new Error(
					'Emarsys contact filters require both filterFieldId and filterValue',
				);
			}
			if (filterFieldId !== undefined)
				query[String(filterFieldId)] = filterValue;
		}

		const request: EmarsysRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
		};
		if (
			id === 'segments.listSegments' &&
			pathParameters.segmentId === undefined
		) {
			request.path = '/v3/filter';
		}
		if (
			id === 'trackedLinks.listTrackedLinksInEmailCampaign' &&
			pathParameters.relativeId === undefined
		) {
			request.path = '/v3/email/{emailId}/trackedlinks';
		}
		// Fields the vendor sets itself never go back, even when the caller passes an object it read.
		for (const name of operation.serverSetFields ?? []) delete valid[name];
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		if (id === 'contacts.create' || id === 'contacts.update') {
			const fields = body.fields;
			body.fields = undefined;
			if ((fields === undefined) === (body.contacts === undefined)) {
				throw new Error('Emarsys contact writes require fields or contacts');
			}
			if (fields && typeof fields === 'object') {
				for (const [field, value] of Object.entries(fields)) {
					if (!/^(?:[1-9]\d*|id|uid|email)$/.test(field)) {
						throw new Error('Invalid Emarsys contact field identifier');
					}
					body[field] = value;
				}
			}
		}
		if (id === 'contacts.delete') {
			const selector = String(body.key_id ?? '3');
			if (!/^(?:[1-9]\d*|id|uid|eid|email)$/.test(selector)) {
				throw new Error('Invalid Emarsys contact identifier field');
			}
			body[selector] = body.identifiers;
			body.identifiers = undefined;
		}

		if (
			id === 'events.trigger' &&
			body.external_id !== undefined &&
			body.contacts !== undefined
		) {
			throw new Error(
				'Emarsys events require either one contact or the batch list',
			);
		}
		if (
			id === 'emailCampaigns.create' &&
			body.template !== undefined &&
			(body.html_source !== undefined || body.text_source !== undefined)
		)
			throw new Error(
				'Emarsys template campaigns cannot include HTML or text sources',
			);
		if (operation.request === 'json') {
			request.body = operation.bodyField ? rawBody : body;
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		if (operation.response === 'text') {
			request.responseType = 'binary';
			request.headers = {
				Accept: 'text/plain, text/markdown, */*',
				...headers,
			};
			const result = await makeEmarsysRequest(ctx, request);
			if (result.kind !== 'bytes') throw new Error('Emarsys returned no body');
			const binary = result.response;
			// A text route answers text; an HTML page is a proxy or login page.
			const type = (binary.contentType ?? '').toLowerCase();
			if (
				(!type.startsWith('text/') || type.startsWith('text/html')) &&
				!isMutation
			) {
				throw new Error(
					`Emarsys ${id} answered with ${type || 'no content type'}, not text`,
				);
			}
			response = {
				text: new TextDecoder().decode(binary.bytes),
				contentType: binary.contentType ?? null,
			};
		} else {
			const result = await makeEmarsysRequest(ctx, request);
			if (result.kind === 'empty') {
				return { success: true } as EmarsysEndpointOutputs[Id];
			}
			if (result.kind !== 'json') {
				if (!isMutation) {
					const reason =
						result.kind === 'invalid' && result.html
							? 'with an HTML page, not JSON'
							: 'without a valid JSON body';
					throw new Error(`Emarsys ${id} answered ${reason}`);
				}
				return {
					success: true,
					unconfirmedResponse: true,
				} as EmarsysEndpointOutputs[Id];
			}
			// The client checked any provider reply code, including on bodyless routes.
			response =
				operation.response === 'empty' ? { success: true } : result.value;
		}

		const masked = maskEmarsysOutput(response);
		const parsedOutput = getEmarsysWireOutputSchema(id).safeParse(masked);
		if (parsedOutput.success)
			return parsedOutput.data as EmarsysEndpointOutputs[Id];
		if (!isMutation) {
			throw new Error(
				`Emarsys ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		return {
			success: true,
			unconfirmedResponse: true,
			...(typeof masked === 'object' && masked !== null
				? { rawResponse: masked }
				: {}),
		} as EmarsysEndpointOutputs[Id];
	};
}

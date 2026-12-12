import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import type { EagleDocRequest } from '../client';
import { makeEagleDocRequest } from '../client';
import type { EagleDocContext } from '../index';
import { collectEagleDocInput, protectEagleDocOutput } from '../privacy';
import {
	eagledocInputFields,
	eagledocOperationFor,
	getEagleDocInputSchema,
	getEagleDocOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	EagleDocOperationId,
	EagleDocOperationInputs,
	EagleDocOperationOutputs,
} from './operation-types';

export type EagleDocOperationEndpoint<Id extends EagleDocOperationId> =
	CorsairEndpoint<
		EagleDocContext,
		EagleDocOperationInputs[Id],
		EagleDocOperationOutputs[Id]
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
										eagledocInputFields(id)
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
export function createEagleDocOperation<Id extends EagleDocOperationId>(
	id: Id,
): EagleDocOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = eagledocOperationFor(id);
		const parsedInput = getEagleDocInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for eagledoc ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = eagledocInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
		// `unknown` because a raw body is a validated JSON value or a file.
		let rawBody: unknown;
		const sent = new Set<string>();
		const secrets = new Set<string>();
		for (const field of fields) {
			if (field.in === 'body') {
				if (!isEnumValue(operation.input, field.name))
					collectEagleDocInput(field.wire, valid[field.name], sent, secrets);
				continue;
			}
			const value = valid[field.name];
			delete valid[field.name];
			if (value === undefined) continue;
			if (value === null) continue;
			if (!isEnumValue(operation.input, field.name))
				collectEagleDocInput(field.wire, value, sent, secrets);
			switch (field.in) {
				case 'rawBody':
					rawBody = value;
					break;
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

		const request: EagleDocRequest = {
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
		if (headers['x-sub-business-id'] && headers['x-sub-business-ref']) {
			throw new Error(
				'Use either subBusinessId or subBusinessRef on an Eagle Doc request.',
			);
		}
		if (operation.request === 'multipart') {
			const form = new FormData();
			for (const [field, input] of Object.entries(body)) {
				const files = Array.isArray(input) ? input : [input];
				for (const value of files) {
					const file = await resolveFileInput(value as FileInput, {
						maxBytes: 25 * 1024 * 1024,
					});
					form.append(field, file.file, file.filename);
					collectEagleDocInput(field, file.filename, sent, secrets);
				}
			}
			request.body = form;
			request.timeoutMs = id.startsWith('tasks.') ? 60_000 : 180_000;
		} else if (operation.request === 'json') {
			request.body = operation.bodyField ? rawBody : body;
			if (id === 'invoices.extractBase64') request.timeoutMs = 180_000;
		}
		const result = await makeEagleDocRequest(ctx, request, sent, secrets);

		const safe = protectEagleDocOutput(result.body, result.secrets);
		const output = getEagleDocOutputSchema(id).safeParse(safe);
		if (safe === undefined || (!output.success && operation.method !== 'GET')) {
			return {
				ok: true,
				status: result.status,
				...(safe !== undefined && typeof safe !== 'string'
					? { response: safe }
					: {}),
			} as unknown as EagleDocOperationOutputs[Id];
		}
		if (!output.success) {
			throw new Error(
				`EagleDoc ${id} response did not match its documented schema: ${describeIssues(id, output.error.issues, 'output', 3)}`,
			);
		}
		if (ctx.database) {
			await logEventFromContext(
				ctx,
				'eagledoc.operation',
				{ operationId: id },
				'completed',
			);
		}
		return output.data as EagleDocOperationOutputs[Id];
	};
}

function isEnumValue(schema: { properties?: unknown }, field: string): boolean {
	const fields = schema.properties as
		| Record<string, { enum?: unknown[] }>
		| undefined;
	return Array.isArray(fields?.[field]?.enum);
}

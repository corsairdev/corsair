import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { DomoRequest } from '../client';
import { makeDomoRequest } from '../client';
import type { DomoContext } from '../index';
import { collectDomoInput, protectDomoOutput } from '../privacy';
import { domoEndpointMeta } from './catalog';
import {
	domoInputFields,
	domoOperationFor,
	getDomoInputSchema,
	getDomoOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	DomoOperationId,
	DomoOperationInputs,
	DomoOperationOutputs,
} from './operation-types';

export type DomoOperationEndpoint<Id extends DomoOperationId> = CorsairEndpoint<
	DomoContext,
	DomoOperationInputs[Id],
	DomoOperationOutputs[Id]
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
										domoInputFields(id)
											.map((field) => field.name)
											.join(', ') || 'no fields'
									}`
								: ''
						}`
					: (issue.code ?? 'invalid value').replaceAll('_', ' ');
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
export function createDomoOperation<Id extends DomoOperationId>(
	id: Id,
): DomoOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = domoOperationFor(id);
		const parsedInput = getDomoInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for domo ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = domoInputFields(id);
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
			collectDomoInput(field.wire, valid[field.name], sent, secrets);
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

		const request: DomoRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
			timeoutMs: operation.timeoutMs,
			singleAttempt: operation.singleAttempt,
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
			request.csv =
				id === 'datasets.importCsv' || id === 'streamExecutions.uploadPart';
		}

		if (operation.response === 'text') {
			request.textResponse = true;
			request.headers = { ...headers, Accept: 'text/csv' };
		}
		const result = await makeDomoRequest(ctx, request, sent, secrets);
		if (
			operation.response === 'text' &&
			result.body &&
			typeof result.body === 'object' &&
			'contentType' in result.body &&
			typeof result.body.contentType === 'string' &&
			result.body.contentType.includes('text/html')
		) {
			throw new Error(`Domo ${id} answered with an HTML page instead of CSV`);
		}
		if (
			typeof result.body === 'string' &&
			/^\s*<(!doctype|html)/i.test(result.body)
		) {
			throw new Error(`Domo ${id} answered with an HTML page, instead of JSON`);
		}
		const response =
			operation.response === 'empty' ||
			(operation.emptyOk && result.body === undefined)
				? { success: true }
				: protectDomoOutput(result.body, result.secrets);
		const parsedOutput = getDomoOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			if (
				result.body === undefined ||
				String(domoEndpointMeta[id].riskLevel) === 'destructive'
			) {
				return {
					ok: true,
					status: result.status,
					...(response && typeof response === 'object' ? { response } : {}),
				} as unknown as DomoOperationOutputs[Id];
			}
			throw new Error(
				`Domo ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold catalog products, merchant offers, product subscriptions, and reporting data: log only which operation ran.
		await logEventFromContext(
			ctx,
			'domo.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as DomoOperationOutputs[Id];
	};
}

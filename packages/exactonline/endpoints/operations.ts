import type { CorsairEndpoint } from 'corsair/core';
import type { ExactOnlineRequest } from '../client';
import { makeExactOnlineRequest } from '../client';
import type { ExactOnlineContext } from '../index';
import { protectExactOnlineOutput } from '../privacy';
import {
	exactonlineInputFields,
	exactonlineOperationFor,
	getExactOnlineInputSchema,
	getExactOnlineOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	ExactOnlineOperationId,
	ExactOnlineOperationInputs,
	ExactOnlineOperationOutputs,
} from './operation-types';

export type ExactOnlineOperationEndpoint<Id extends ExactOnlineOperationId> =
	CorsairEndpoint<
		ExactOnlineContext,
		ExactOnlineOperationInputs[Id],
		ExactOnlineOperationOutputs[Id] | ExactOnlineAcknowledgement
	>;

export type ExactOnlineAcknowledgement = {
	success: true;
	status: number;
	location?: string;
	body?: unknown;
};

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
										exactonlineInputFields(id)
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
export function createExactOnlineOperation<Id extends ExactOnlineOperationId>(
	id: Id,
): ExactOnlineOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = exactonlineOperationFor(id);
		const parsedInput = getExactOnlineInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for exactonline ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = exactonlineInputFields(id);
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

		const request: ExactOnlineRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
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

		const result = await makeExactOnlineRequest(ctx, request);
		const output = getExactOnlineOutputSchema(id);
		const response = odataOutput(result.body, id.endsWith('.list'));
		const parsed = output.safeParse(response);
		if (operation.response === 'empty') {
			return {
				success: true,
				status: result.status,
				...(result.location ? { location: result.location } : {}),
				...(response === undefined ? {} : { body: response }),
			};
		}
		if (!parsed.success || response === undefined) {
			if (response === undefined || operation.method !== 'GET') {
				return {
					success: true,
					status: result.status,
					...(response === undefined ? {} : { body: response }),
				};
			}
			throw new Error(
				`EXACTONLINE ${id} response did not match its documented schema: ${describeIssues(id, parsed.error?.issues ?? [], 'output', 3)}`,
			);
		}

		return parsed.data as ExactOnlineOperationOutputs[Id];
	};
}

function record(value: unknown): Record<string, unknown> | undefined {
	return value !== null && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: undefined;
}

function odataOutput(body: unknown, list: boolean): unknown {
	const data = record(body)?.d;
	const envelope = record(data);
	if (list && Array.isArray(envelope?.results)) {
		const next = envelope.__next;
		let nextSkipToken: string | null = null;
		if (typeof next === 'string') {
			try {
				nextSkipToken = new URL(
					next,
					'https://start.exactonline.nl',
				).searchParams.get('$skiptoken');
			} catch {
				/* A malformed next link does not discard the returned page. */
			}
		}
		return {
			items: protectExactOnlineOutput(envelope.results),
			...(nextSkipToken ? { nextSkipToken } : {}),
		};
	}
	const single = Array.isArray(envelope?.results)
		? envelope.results[0]
		: (data ?? body);
	return protectExactOnlineOutput(single);
}

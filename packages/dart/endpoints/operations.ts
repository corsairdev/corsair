import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { DartRequest } from '../client';
import { makeDartRequest } from '../client';
import type { DartContext } from '../index';
import {
	dartInputFields,
	dartOperationFor,
	getDartInputSchema,
	getDartOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	DartOperationId,
	DartOperationInputs,
	DartOperationOutputs,
} from './operation-types';

export type DartOperationEndpoint<Id extends DartOperationId> = CorsairEndpoint<
	DartContext,
	DartOperationInputs[Id],
	DartOperationOutputs[Id]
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
										dartInputFields(id)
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
export function createDartOperation<Id extends DartOperationId>(
	id: Id,
): DartOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = dartOperationFor(id);
		const parsedInput = getDartInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for dart ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = dartInputFields(id);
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

		const request: DartRequest = {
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
			operation.method === 'PUT' &&
			pathParameters.id &&
			typeof body.item === 'object' &&
			body.item !== null
		) {
			body.item = { ...body.item, id: pathParameters.id };
		}
		if (
			id === 'tasks.move' &&
			Number(Object.hasOwn(body, 'beforeTaskId')) +
				Number(Object.hasOwn(body, 'afterTaskId')) !==
				1
		) {
			throw new Error('Specify exactly one position when moving a Dart task');
		}
		if (
			id === 'tasks.addTimeTracking' &&
			!(
				Date.parse(String(body.startedAt)) < Date.parse(String(body.finishedAt))
			)
		) {
			throw new Error(
				'Dart time tracking requires a finish timestamp after the start',
			);
		}
		if (operation.request === 'json') {
			request.body = operation.bodyField ? rawBody : body;
		}

		const answer = await makeDartRequest(ctx, request);
		let output: unknown = answer.empty
			? { success: true }
			: stripDartSecrets(answer.body);
		const schema = getDartOutputSchema(id);
		let parsedOutput = schema.safeParse(output);
		if (!parsedOutput.success && operation.method !== 'GET') {
			// The provider already accepted the write. Keep the status even if its
			// response does not match a Dart object so callers don't replay it.
			output = {
				success: true,
				status: answer.status,
				unrecognizedResponse: true,
			};
			parsedOutput = schema.safeParse(output);
		}
		if (!parsedOutput.success) {
			throw new Error(
				`Dart ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold workspace records: log only which operation ran.
		if (ctx.database)
			await logEventFromContext(
				ctx,
				'dart.operation',
				{ operationId: id },
				'completed',
			);
		return parsedOutput.data as DartOperationOutputs[Id];
	};
}

const credentialField =
	/^(?:headers|requestHeaders|authorization|password|secret|api[_-]?key|api[_-]?token|access[_-]?token|refresh[_-]?token|webhook[_-]?secret|client[_-]?secret)$/i;

/** Agent and webhook output may include forwarding credentials. */
export function stripDartSecrets(data: unknown, depth = 0): unknown {
	if (depth > 40) return undefined;
	if (Array.isArray(data))
		return data.map((item) => stripDartSecrets(item, depth + 1));
	if (typeof data !== 'object' || data === null) return data;
	return Object.fromEntries(
		Object.entries(data)
			.filter(([key]) => !credentialField.test(key))
			.map(([key, value]) => [key, stripDartSecrets(value, depth + 1)]),
	);
}

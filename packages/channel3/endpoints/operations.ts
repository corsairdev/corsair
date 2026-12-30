import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { Channel3Request } from '../client';
import { makeChannel3Request, NonJsonBody } from '../client';
import type { Channel3Context } from '../index';
import { collectChannel3Input, protectChannel3Output } from '../privacy';
import { channel3EndpointMeta } from './catalog';
import {
	channel3InputFields,
	channel3OperationFor,
	customerMapKeys,
	getChannel3InputSchema,
	getChannel3OutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	Channel3OperationId,
	Channel3OperationInputs,
	Channel3OperationOutputs,
} from './operation-types';

export type Channel3OperationEndpoint<Id extends Channel3OperationId> =
	CorsairEndpoint<
		Channel3Context,
		Channel3OperationInputs[Id],
		Channel3OperationOutputs[Id]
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
										channel3InputFields(id)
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
export function createChannel3Operation<Id extends Channel3OperationId>(
	id: Id,
): Channel3OperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = channel3OperationFor(id);
		const parsedInput = getChannel3InputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for channel3 ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = channel3InputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
		// `unknown` because a raw body is a validated JSON value or a file.
		let rawBody: unknown;
		const sent = new Set(customerMapKeys(operation.input, parsedInput.data));
		const secrets = new Set<string>();
		for (const field of fields) {
			collectChannel3Input(field.wire, valid[field.name], sent, secrets);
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

		const request: Channel3Request = {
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
			if (id === 'conversations.createTurn') body.stream = false;
			request.body = operation.bodyField ? rawBody : body;
		}

		const result = await makeChannel3Request(ctx, request, sent, secrets);
		if (
			result.body instanceof NonJsonBody &&
			String(channel3EndpointMeta[id].riskLevel) === 'read'
		) {
			throw new Error(`Channel3 ${id} answered without a JSON body.`);
		}
		if (
			typeof result.body === 'string' &&
			/^\s*<(!doctype|html)/i.test(result.body)
		) {
			throw new Error(
				`Channel3 ${id} answered with an HTML page, instead of JSON`,
			);
		}
		const response =
			operation.response === 'empty'
				? { success: true }
				: protectChannel3Output(
						result.body instanceof NonJsonBody ? undefined : result.body,
						result.secrets,
					);
		const parsedOutput = getChannel3OutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			if (
				result.body === undefined ||
				String(channel3EndpointMeta[id].riskLevel) === 'destructive'
			) {
				return {
					ok: true,
					status: result.status,
					...(response && typeof response === 'object' ? { response } : {}),
				} as unknown as Channel3OperationOutputs[Id];
			}
			throw new Error(
				`Channel3 ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold catalog products, merchant offers, product subscriptions, and reporting data: log only which operation ran.
		await logEventFromContext(
			ctx,
			'channel3.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as Channel3OperationOutputs[Id];
	};
}

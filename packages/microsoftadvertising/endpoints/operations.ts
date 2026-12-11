import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import {
	microsoftAdvertisingAccountHeaders,
	microsoftAdvertisingSandbox,
} from '../account';
import type { MicrosoftAdvertisingRequest } from '../client';
import { makeMicrosoftAdvertisingRequest } from '../client';
import type { MicrosoftAdvertisingContext } from '../index';
import {
	customerMapKeys,
	getMicrosoftAdvertisingInputSchema,
	getMicrosoftAdvertisingOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	microsoftadvertisingInputFields,
	microsoftadvertisingOperationFor,
} from './openapi-schema';
import type {
	MicrosoftAdvertisingOperationId,
	MicrosoftAdvertisingOperationInputs,
	MicrosoftAdvertisingOperationOutputs,
} from './operation-types';

export type MicrosoftAdvertisingOperationEndpoint<
	Id extends MicrosoftAdvertisingOperationId,
> = CorsairEndpoint<
	MicrosoftAdvertisingContext,
	MicrosoftAdvertisingOperationInputs[Id],
	MicrosoftAdvertisingOperationOutputs[Id]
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
										microsoftadvertisingInputFields(id)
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
export function createMicrosoftAdvertisingOperation<
	Id extends MicrosoftAdvertisingOperationId,
>(id: Id): MicrosoftAdvertisingOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = microsoftadvertisingOperationFor(id);
		const parsedInput = getMicrosoftAdvertisingInputSchema(id).safeParse(
			input ?? {},
		);
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for microsoftadvertising ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = microsoftadvertisingInputFields(id);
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
			if (
				field.in === 'path' &&
				typeof value !== 'string' &&
				typeof value !== 'number'
			) {
				throw new Error(
					`Invalid input for microsoftadvertising ${id}: ${field.name} must be a string or number`,
				);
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

		// Every placeholder in the route needs its value: an untyped path field can
		// be left out without the schema noticing.
		for (const [, placeholder] of operation.path.matchAll(/\{([^}]+)\}/g)) {
			if (placeholder && !(placeholder in pathParameters)) {
				throw new Error(
					`Invalid input for microsoftadvertising ${id}: ${placeholder} is required`,
				);
			}
		}

		const request: MicrosoftAdvertisingRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
			sensitive: customerMapKeys(operation.input, parsedInput.data),
		};
		// Fields the vendor sets itself never go back, even when the caller passes an object it read.
		for (const name of operation.serverSetFields ?? []) delete valid[name];
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		if (operation.request === 'json') {
			request.body = body;
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		// Sandbox or production: the default tenant's `sandbox` option, else the
		// account's stored `environment`.
		const sandbox = await microsoftAdvertisingSandbox(ctx);
		// DeveloperToken, CustomerId and CustomerAccountId on every call; this
		// call's own customerId / customerAccountId inputs win.
		const account = await microsoftAdvertisingAccountHeaders(ctx, sandbox);
		request.headers = { ...account, ...headers };
		request.sensitive = [...(request.sensitive ?? []), account.DeveloperToken];
		request.sandbox = sandbox;
		const response = await makeMicrosoftAdvertisingRequest(ctx, request);
		// Core hands back a non-JSON body as a string; an HTML page there is a
		// proxy or login page, never a MicrosoftAdvertising answer.
		if (
			typeof response === 'string' &&
			/^\s*<(!doctype|html)/i.test(response)
		) {
			throw new Error(
				`MicrosoftAdvertising ${id} answered with an HTML page, not JSON`,
			);
		}
		if (response === undefined) {
			throw new Error(
				`MicrosoftAdvertising ${id} answered without a valid JSON body`,
			);
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput =
			getMicrosoftAdvertisingOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`MicrosoftAdvertising ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold customer data: log only which operation ran.
		if (ctx.database) {
			await logEventFromContext(
				ctx,
				'microsoftadvertising.operation',
				{ operationId: id },
				'completed',
			);
		}
		return parsedOutput.data as MicrosoftAdvertisingOperationOutputs[Id];
	};
}

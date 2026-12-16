import type { CorsairEndpoint } from 'corsair/core';
import { AuthMissingError, logEventFromContext } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import type { CloudsmithRequest } from '../client';
import { makeCloudsmithRequest, tryGetStoredKey } from '../client';
import type { CloudsmithContext } from '../index';
import {
	cloudsmithInputFields,
	cloudsmithOperationFor,
	customerMapKeys,
	getCloudsmithInputSchema,
	getCloudsmithOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	CloudsmithOperationId,
	CloudsmithOperationInputs,
	CloudsmithOperationOutputs,
} from './operation-types';

export type CloudsmithOperationEndpoint<Id extends CloudsmithOperationId> =
	CorsairEndpoint<
		CloudsmithContext,
		CloudsmithOperationInputs[Id],
		CloudsmithOperationOutputs[Id]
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
					? `${unknown} unknown field${unknown === 1 ? '' : 's'}${unknown === 1 ? ` (${MASKED_KEY})` : ''}${
							issue.path.length === 0 && mode === 'input'
								? `; this operation takes ${
										cloudsmithInputFields(id)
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
 * The signature key webhooks.create and webhooks.update send: the first of
 * the account's stored webhook signatures (the default tenant can set them
 * as the webhookSecret option instead), so the key never passes through the
 * agent and deliveries verify against it.
 */
export async function storedWebhookSignature(
	ctx: CloudsmithContext,
): Promise<string | undefined> {
	const fromOptions =
		ctx.tenantId === undefined || ctx.tenantId === 'default'
			? ctx.options.webhookSecret
			: undefined;
	const secrets =
		fromOptions ||
		(await tryGetStoredKey(() => ctx.keys?.get_webhook_signature()));
	return secrets?.trim().split(/\s+/)[0] || undefined;
}

/** Marks a 2xx that came back without a body. */
const EMPTY = Symbol('empty');

/**
 * The body of a route the spec documents as JSON or no body at all, read as
 * bytes: nothing (or whitespace) is a bodiless success, anything else must
 * be JSON. A body that isn't is an error, never a made-up success.
 */
// `unknown` because the value came from core's binary transport and is parsed by the output schema next.
export function decodeMaybeEmpty(id: string, value: unknown): unknown {
	if (!isBinaryResponse(value)) return value;
	const text = new TextDecoder().decode(value.bytes);
	if (text.trim().length === 0) return EMPTY;
	try {
		return JSON.parse(text);
	} catch {
		// The body itself stays out of the message: it can hold user data.
		throw new Error(`Cloudsmith ${id} answered with a body that is not JSON`);
	}
}

// `unknown` because the value came from core's binary transport.
function isBinaryResponse(value: unknown): value is BinaryResponse {
	return (
		typeof value === 'object' &&
		value !== null &&
		'bytes' in value &&
		value.bytes instanceof Uint8Array
	);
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
export function createCloudsmithOperation<Id extends CloudsmithOperationId>(
	id: Id,
): CloudsmithOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = cloudsmithOperationFor(id);
		const parsedInput = getCloudsmithInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for cloudsmith ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = cloudsmithInputFields(id);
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

		const request: CloudsmithRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query: { ...query, ...operation.fixedQuery },
			headers,
			// A route that may answer with no body is read as bytes: core turns
			// both an empty body and JSON it can't decode into `undefined`, and
			// only the second is an error.
			...(operation.emptyOk || operation.response === 'empty'
				? { responseType: 'binary' as const }
				: {}),
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
			...(operation.host ? { host: operation.host } : {}),
			sensitive: customerMapKeys(operation.input, parsedInput.data),
		};
		// Fields the vendor sets itself never go back, even when the caller passes an object it read.
		for (const name of operation.serverSetFields ?? []) delete valid[name];
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		if (id === 'webhooks.create' || id === 'webhooks.update') {
			const signatureKey = await storedWebhookSignature(ctx);
			if (signatureKey) body.signature_key = signatureKey;
			// A new webhook needs one; an update without one leaves the key as it is.
			else if (id === 'webhooks.create') {
				throw new AuthMissingError(
					'cloudsmith',
					'webhook_signature',
					'Cloudsmith webhooks.create needs a webhook signature stored on the account (webhook_signature): new webhooks are signed with it and deliveries are verified against it.',
				);
			}
		}
		if (operation.request === 'json') {
			request.body = operation.bodyField ? rawBody : body;
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer. A body
			// is still read: JSON is fine, but bytes that aren't JSON point at
			// something other than Cloudsmith (a proxy page) and throw instead of
			// counting as a success.
			decodeMaybeEmpty(id, await makeCloudsmithRequest(ctx, request));
			response = { success: true };
		} else {
			let result = await makeCloudsmithRequest(ctx, request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a Cloudsmith answer.
			if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
				throw new Error(
					`Cloudsmith ${id} answered with an HTML page, not JSON`,
				);
			}
			if (operation.emptyOk) {
				result = decodeMaybeEmpty(id, result);
			}
			response = result === EMPTY ? { success: true } : result;
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getCloudsmithOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`Cloudsmith ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold package repositories, package files and organization membership: log only which operation ran.
		await logEventFromContext(
			ctx,
			'cloudsmith.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as CloudsmithOperationOutputs[Id];
	};
}

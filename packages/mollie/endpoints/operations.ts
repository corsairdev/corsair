import { randomUUID } from 'node:crypto';
import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse, FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import type { MollieRequest } from '../client';
import {
	MOLLIE_UPLOAD_MAX_BYTES,
	makeMollieRequest,
	tryGetStoredKey,
} from '../client';
import type { MollieContext } from '../index';
import { MOLLIE_KEEP_LINKS, withoutAnyLinkCredentials } from '../links';
import { maskMollie } from '../mask';
import { withMollieSecret, withoutMollieSecret } from '../webhooks';
import type { MollieOperationDefinition } from './manifest';
import {
	customerMapKeys,
	getMollieInputSchema,
	getMollieOutputSchema,
	maskedIssuePath,
	mollieFieldsAt,
	mollieInputFields,
	mollieOperationFor,
	plainSentValues,
} from './openapi-schema';
import type {
	MollieOperationId,
	MollieOperationInputs,
	MollieOperationOutputs,
} from './operation-types';

export type MollieOperationEndpoint<Id extends MollieOperationId> =
	CorsairEndpoint<
		MollieContext,
		MollieOperationInputs[Id],
		MollieOperationOutputs[Id]
	>;

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
	keys?: readonly string[];
};

/**
 * Issue paths and zod's messages, which name what was expected rather than the
 * value sent ("Invalid input: expected string, received number"). Map keys
 * (metadata keys) are masked, and so is every unknown key the caller sent; the
 * message lists the fields that object takes instead (Y47).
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
			const fields = (names: readonly string[]) =>
				names.length > 40
					? `${names.slice(0, 40).join(', ')} and ${names.length - 40} more`
					: names.join(', ') || 'no fields';
			const message =
				issue.code === 'unrecognized_keys'
					? `${unknown} unknown field${unknown === 1 ? '' : 's'}; ${
							issue.path.length === 0 && mode === 'input'
								? `this operation takes ${fields(mollieInputFields(id).map((field) => field.name))}`
								: `this object takes ${fields(mollieFieldsAt(id, issue.path, mode))}`
						}`
					: issue.message ||
						(issue.code ?? 'invalid value').replaceAll('_', ' ');
			return `${where}: ${message}`;
		})
		.join('; ');
}

// `unknown` because a form value is a validated scalar, file, list or object.
function isFileValue(value: unknown): value is FileInput | Blob {
	if (typeof Blob !== 'undefined' && value instanceof Blob) return true;
	if (typeof value === 'string') return false;
	return (
		typeof value === 'object' &&
		value !== null &&
		!Array.isArray(value) &&
		('base64' in value || 'url' in value)
	);
}

/** Top-level input fields that hold a file. */
export function fileFields(operation: MollieOperationDefinition): Set<string> {
	const names = new Set<string>();
	const properties = operation.input.properties;
	if (typeof properties !== 'object' || properties === null) return names;
	for (const [name, schema] of Object.entries(properties)) {
		if (typeof schema !== 'object' || schema === null) continue;
		// `unknown` because a property schema is raw provider JSON Schema.
		const record = schema as Record<string, unknown>;
		const items = record.items as Record<string, unknown> | undefined;
		if (record.format === 'binary' || items?.format === 'binary') {
			names.add(name);
		}
	}
	return names;
}

// `unknown` because the value is a validated file input of any accepted form.
async function bytesOf(value: unknown) {
	return resolveFileInput(value as FileInput, {
		maxBytes: MOLLIE_UPLOAD_MAX_BYTES,
		fallbackName: 'file',
	});
}

/**
 * The multipart form for an upload route. Each file field is turned into bytes
 * with core's `resolveFileInput` (a public URL is downloaded, base64 is
 * decoded) before the form is built; a bare string in a file field is a URL.
 * Other values go as text (objects and lists as JSON).
 */
async function buildForm(
	operation: MollieOperationDefinition,
	// `unknown` because the body fields are validated per operation.
	body: Record<string, unknown>,
): Promise<FormData> {
	const files = fileFields(operation);
	const form = new FormData();
	for (const [name, value] of Object.entries(body)) {
		if (value === undefined || value === null) continue;
		const key = name;
		if (files.has(name)) {
			const list = Array.isArray(value) ? value : [value];
			for (const item of list) {
				if (isFileValue(item) || typeof item === 'string') {
					const resolved = await bytesOf(item);
					form.append(key, resolved.file, resolved.filename);
				}
			}
		} else if (Array.isArray(value)) {
			for (const item of value) {
				form.append(
					key,
					typeof item === 'object' ? JSON.stringify(item) : String(item),
				);
			}
		} else {
			form.append(
				key,
				typeof value === 'object' ? JSON.stringify(value) : String(value),
			);
		}
	}
	return form;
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
		throw new Error(`Mollie ${id} answered with a body that is not JSON`);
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

/** Query values: lists repeat the key, maps go out as `name[key]=value`. */
// `unknown` because query values are validated scalars, lists or maps.
export function queryValue(value: unknown): unknown {
	if (Array.isArray(value)) {
		return value.map((item) =>
			typeof item === 'object' && item !== null ? JSON.stringify(item) : item,
		);
	}
	// A map goes through as is: core writes it as `name[key]=value` (deepObject).
	return value;
}

/**
 * Y90: a write Mollie answered with a 2xx has landed. When its answer is not
 * the documented shape (no body, a body where none is documented, an HTML
 * page, other fields), it comes back as it came, masked, with a note: never as
 * an error, which would invite the agent to send the write again. Core hands
 * back a success without its exact code, so the status is `2xx`.
 */
function landedWrite(
	id: string,
	why: string,
	// `unknown` because the answer is whatever Mollie sent.
	answer: unknown,
): unknown {
	return {
		landed: true,
		status: '2xx',
		note: `Mollie (or a proxy in front of it) answered ${id} with a 2xx, so the write most likely went through, but the answer was ${why}. Don't send it again: read the record to check it.`,
		answer: typeof answer === 'string' ? answer.slice(0, 2000) : answer,
	};
}

/** An object answer with the Idempotency-Key the write was sent with (Y70). */
// `unknown` because the answer is any parsed output.
function withKey(answer: unknown, idempotencyKey: string | undefined): unknown {
	if (!idempotencyKey) return answer;
	if (typeof answer !== 'object' || answer === null || Array.isArray(answer)) {
		return answer;
	}
	return { ...answer, idempotencyKey };
}

/**
 * webhooks.create: Mollie answers with the subscription's `webhookSecret`
 * once. It is stored on the account (`webhook_signature`, a JSON object of
 * subscription id -> secret) for the signature check, and the answer says
 * `webhookSecretStored` instead. When it can't be stored the secret is still
 * left out, with a note to rotate it in the dashboard and store it by hand.
 */
// `unknown` because the answer is untrusted until the output schema parses it.
async function storeSecret(
	ctx: MollieContext,
	answer: unknown,
): Promise<unknown> {
	if (typeof answer !== 'object' || answer === null || Array.isArray(answer)) {
		return answer;
	}
	const { webhookSecret, ...rest } = answer as Record<string, unknown>;
	if (typeof webhookSecret !== 'string' || !webhookSecret) {
		return { ...rest, webhookSecretStored: false };
	}
	try {
		if (!ctx.keys?.set_webhook_signature) throw new Error('no key store');
		const stored = await tryGetStoredKey(() =>
			ctx.keys.get_webhook_signature(),
		);
		const id = typeof rest.id === 'string' ? rest.id : 'webhook';
		await ctx.keys.set_webhook_signature(
			withMollieSecret(stored, id, webhookSecret),
		);
		return { ...rest, webhookSecretStored: true };
	} catch {
		return {
			...rest,
			webhookSecretStored: false,
			note: "The subscription was created, but its signing secret could not be stored on this account. Rotate the secret in the Mollie dashboard (Developers > Webhooks) and store it as the account's webhook_signature.",
		};
	}
}

/** webhooks.delete: the deleted subscription's stored secret goes too. */
async function removeSecret(
	ctx: MollieContext,
	webhookId: string | undefined,
): Promise<void> {
	if (!webhookId || !ctx.keys?.set_webhook_signature) return;
	try {
		const stored = await tryGetStoredKey(() =>
			ctx.keys.get_webhook_signature(),
		);
		const next = withoutMollieSecret(stored, webhookId);
		if (next !== undefined) await ctx.keys.set_webhook_signature(next);
	} catch {
		// The subscription is gone at Mollie; a stale secret only checks events nobody sends.
	}
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createMollieOperation<Id extends MollieOperationId>(
	id: Id,
): MollieOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = mollieOperationFor(id);
		const parsedInput = getMollieInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for mollie ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = mollieInputFields(id);

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
		for (const field of fields) {
			if (field.in === 'body') continue;
			const value = valid[field.name];
			delete valid[field.name];
			if (value === undefined) continue;
			if (value === null) continue;
			switch (field.in) {
				case 'path':
					pathParameters[field.name] = String(value);
					break;
				case 'header':
					headers[field.header ?? field.name] = String(value);
					break;
				case 'query':
					query[field.name] = queryValue(value);
					break;
			}
		}

		// Y70: every write carries an Idempotency-Key (the caller's, or a UUID4
		// made here) and hands it back, so a retry after a timeout is not done twice.
		let idempotencyKey: string | undefined;
		if (fields.some((field) => field.name === 'idempotencyKey')) {
			idempotencyKey = headers['idempotency-key'] || randomUUID();
			headers['idempotency-key'] = idempotencyKey;
		}
		const send = async (sent: MollieRequest) => {
			try {
				return await makeMollieRequest(ctx, sent);
			} catch (error) {
				if (idempotencyKey && error instanceof Error) {
					error.message += ` (Idempotency-Key ${idempotencyKey}: to retry, send the same call with this idempotencyKey so Mollie does not do it twice)`;
				}
				throw error;
			}
		};

		const request: MollieRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
			// A route that may answer with no body is read as bytes: core turns
			// both an empty body and JSON it can't decode into `undefined`, and
			// only the second is an error.
			...(operation.response === 'empty'
				? { responseType: 'binary' as const }
				: {}),
			sensitive: customerMapKeys(operation.input, parsedInput.data),
			plain: plainSentValues(operation.input, parsedInput.data),
		};
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[name] = value;
		}
		if (operation.request === 'json') {
			request.body = body;
		} else if (operation.request === 'multipart') {
			request.body = await buildForm(operation, valid);
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		// Y90: a write answered with a 2xx has landed (landedWrite).
		const write = operation.method !== 'GET';
		let unexpected: string | undefined;
		if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer. A body
			// is still read: any body there (JSON or not) means the route did
			// something other than documented, so it throws instead of counting
			// as a success.
			const raw = await send(request);
			// `unknown` because the body is untrusted until it is decoded.
			let answer: unknown;
			try {
				answer = decodeMaybeEmpty(id, raw);
			} catch (error) {
				if (!write) throw error;
				unexpected = 'a body that is not JSON';
				answer = isBinaryResponse(raw)
					? new TextDecoder().decode(raw.bytes)
					: raw;
			}
			if (answer === EMPTY) {
				response = { success: true };
			} else if (write) {
				unexpected ??= 'a body, where the route is documented without one';
				response = answer;
			} else {
				throw new Error(
					`Mollie ${id} answered with a body; the route is documented without one`,
				);
			}
		} else {
			const result = await send(request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a Mollie answer.
			if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
				if (!write) {
					throw new Error(`Mollie ${id} answered with an HTML page, not JSON`);
				}
				unexpected = 'an HTML page, not JSON';
			} else if (result === undefined) {
				if (!write) {
					throw new Error(`Mollie ${id} answered without a valid JSON body`);
				}
				unexpected = 'no JSON body';
			}
			response = result === undefined ? null : result;
		}

		// Y50: links lose user info and signing parameters (links.ts).
		if (!MOLLIE_KEEP_LINKS.has(id))
			response = withoutAnyLinkCredentials(response);
		// The new subscription's signing secret goes to the account, never to the caller.
		if (id === 'webhooks.create') response = await storeSecret(ctx, response);
		if (id === 'webhooks.delete') {
			await removeSecret(ctx, pathParameters.webhookId);
		}
		// mask.ts: the same masks on every answer, before it is parsed or handed back raw (Y44, Y110).
		response = maskMollie(response, { operationId: id });

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getMollieOutputSchema(id).safeParse(response);
		if (write && (unexpected !== undefined || !parsedOutput.success)) {
			await logEventFromContext(
				ctx,
				'mollie.operation',
				{ operationId: id, unexpectedAnswer: true },
				'completed',
			);
			// The write landed: its answer comes back as it came (Y90).
			return withKey(
				landedWrite(
					id,
					unexpected ??
						(parsedOutput.success
							? 'not the documented shape'
							: `not the documented shape (${describeIssues(id, parsedOutput.error.issues, 'output', 3)})`),
					response,
				),
				idempotencyKey,
			) as MollieOperationOutputs[Id];
		}
		if (!parsedOutput.success) {
			throw new Error(
				`Mollie ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold customer, payment and settlement data: log only which operation ran.
		await logEventFromContext(
			ctx,
			'mollie.operation',
			{ operationId: id },
			'completed',
		);
		return withKey(
			parsedOutput.data,
			idempotencyKey,
		) as MollieOperationOutputs[Id];
	};
}

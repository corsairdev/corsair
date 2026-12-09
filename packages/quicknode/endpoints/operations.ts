import type { CorsairEndpoint } from 'corsair/core';
import { AuthMissingError, logEventFromContext } from 'corsair/core';
import type { BinaryResponse, FileInput } from 'corsair/http';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import type { QuickNodeRequest } from '../client';
import {
	makeQuickNodeRequest,
	QUICKNODE_UPLOAD_MAX_BYTES,
	tryGetStoredKey,
} from '../client';
import type { QuickNodeContext } from '../index';
import type { QuickNodeOperationDefinition } from './manifest';
import {
	customerMapKeys,
	getQuickNodeInputSchema,
	getQuickNodeOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	quicknodeInputFields,
	quicknodeOperationFor,
} from './openapi-schema';
import type {
	QuickNodeOperationId,
	QuickNodeOperationInputs,
	QuickNodeOperationOutputs,
} from './operation-types';

export type QuickNodeOperationEndpoint<Id extends QuickNodeOperationId> =
	CorsairEndpoint<
		QuickNodeContext,
		QuickNodeOperationInputs[Id],
		QuickNodeOperationOutputs[Id]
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
										quicknodeInputFields(id)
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
export function fileFields(
	operation: QuickNodeOperationDefinition,
): Set<string> {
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
async function bytesOf(value: unknown, maxBytes = QUICKNODE_UPLOAD_MAX_BYTES) {
	return resolveFileInput(value as FileInput, {
		maxBytes,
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
	operation: QuickNodeOperationDefinition,
	// `unknown` because the body fields are validated per operation.
	body: Record<string, unknown>,
	wire: (name: string) => string,
): Promise<FormData> {
	const files = fileFields(operation);
	const form = new FormData();
	for (const [name, value] of Object.entries(body)) {
		if (value === undefined || value === null) continue;
		const key = wire(name);
		if (files.has(name)) {
			const list = Array.isArray(value) ? value : [value];
			for (const item of list) {
				if (isFileValue(item) || typeof item === 'string') {
					const resolved = await bytesOf(item, operation.maxUploadBytes);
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

/** File extensions for the content types downloads come back as. */
const EXTENSIONS: Record<string, string> = {
	'application/pdf': 'pdf',
	'application/zip': 'zip',
	'application/json': 'json',
	'text/csv': 'csv',
	'text/plain': 'txt',
	'image/png': 'png',
	'image/jpeg': 'jpg',
	'image/webp': 'webp',
	'video/mp4': 'mp4',
};

/**
 * What to call a downloaded file, from the operation and the content type:
 * `quicknode-sessions-downloads-list.zip`.
 */
export function fileNameFor(id: string, contentType?: string | null): string {
	const what = id
		.replace(/\./g, '-')
		.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const extension = EXTENSIONS[type];
	return `quicknode-${what}${extension ? `.${extension}` : ''}`;
}

/**
 * The body of a route the spec documents as JSON or no body at all, read as
 * bytes: nothing (or whitespace) is a bodiless success, anything else must
 * be JSON. A body that isn't is an error, never a made-up success.
 */
// `unknown` because the value came from core's binary transport and is parsed by the output schema next.
export function decodeMaybeEmpty(id: string, value: unknown): unknown {
	if (!isBinaryResponse(value)) return value;
	const text = new TextDecoder().decode(value.bytes);
	if (text.trim().length === 0) return undefined;
	try {
		return JSON.parse(text);
	} catch {
		// The body itself stays out of the message: it can hold user data.
		throw new Error(`QuickNode ${id} answered with a body that is not JSON`);
	}
}

/**
 * A download's body is usable when it isn't empty or an HTML page (a login
 * page, a proxy error), unless the route documents HTML.
 */
export function isUsableFile(
	operation: QuickNodeOperationDefinition,
	bytes: Uint8Array,
	contentType: string | null | undefined,
): boolean {
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	if ((operation.fileTypes ?? []).some((t) => t.includes('html'))) return true;
	if (type.includes('html')) return false;
	// A documented file type is the file, whatever its bytes look like (an
	// HTML report downloaded as application/octet-stream). Only a body
	// without a documented type is sniffed for a proxy or login page.
	if (
		bytes.byteLength > 0 &&
		(operation.fileTypes ?? []).some((t) => t.toLowerCase() === type)
	) {
		return true;
	}
	// An empty file is a file when it comes back with a type the route
	// documents; an empty body without one is a proxy or a dropped answer.
	if (bytes.byteLength === 0) {
		return (operation.fileTypes ?? []).some(
			(t) => t.toLowerCase() === type && type !== '',
		);
	}
	const head = new TextDecoder()
		.decode(bytes.subarray(0, 1024))
		.replace(/^[\s﻿]+/, '');
	return !/^<(!doctype html|html)/i.test(head);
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
 * The security token Streams and Webhooks writes send: the first of the
 * account's stored webhook secrets (the default tenant can set them as the
 * webhookSecret option instead), so the token never passes through the agent
 * and deliveries verify against it.
 */
export async function storedWebhookSecret(
	ctx: QuickNodeContext,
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

/** Operations that set where deliveries go, and so how they are signed. */
const SIGNED_DESTINATION_OPERATIONS = new Set<string>([
	'streams.create',
	'streams.update',
	'webhooks.createFromTemplate',
	'webhooks.update',
	'webhooks.updateTemplate',
]);

// `unknown` because destination settings are caller JSON.
function isRecord(value: unknown): value is Record<string, unknown> {
	return value !== null && typeof value === 'object' && !Array.isArray(value);
}

/**
 * Sets the stored webhook secret as the security_token of every destination
 * in a write that posts deliveries to a URL: a Webhook's destination, and a
 * Stream's webhook destinations (destination webhook, or on an update one
 * with a url; S3, Azure and Postgres destinations are not signed). With no
 * stored secret the write is refused, so no delivery goes out signed with a
 * token the plugin cannot check.
 */
async function signDestinations(
	ctx: QuickNodeContext,
	id: string,
	body: Record<string, unknown>,
): Promise<void> {
	const stream = id.startsWith('streams.');
	const main = body.destination_attributes;
	const signMain =
		isRecord(main) &&
		(!stream ||
			body.destination === 'webhook' ||
			(body.destination === undefined && 'url' in main));
	const signsExtra = (extra: unknown): extra is Record<string, unknown> =>
		isRecord(extra) &&
		extra.destination === 'webhook' &&
		isRecord(extra.destination_attributes);
	const extras =
		stream && Array.isArray(body.extra_destinations)
			? body.extra_destinations
			: undefined;
	// A token on a destination the plugin does not sign (a partial update
	// naming neither the destination nor its url, or an S3, Azure or Postgres
	// one) would go out as the caller sent it, so the write is refused.
	const hasToken = (attrs: unknown) =>
		isRecord(attrs) && 'security_token' in attrs;
	if (
		(!signMain && hasToken(main)) ||
		extras?.some(
			(extra) =>
				!signsExtra(extra) &&
				isRecord(extra) &&
				hasToken(extra.destination_attributes),
		)
	) {
		throw new Error(
			`QuickNode ${id} sets security_token itself, to the stored webhook secret: leave it out, or name the webhook destination (destination 'webhook', or its url on an update) so the plugin signs it.`,
		);
	}
	if (!signMain && !extras?.some(signsExtra)) return;
	const secret = await storedWebhookSecret(ctx);
	if (!secret) {
		throw new AuthMissingError(
			'quicknode',
			'webhook_signature',
			`QuickNode ${id} needs a webhook secret stored on the account (webhook_signature, a random string of at least 32 characters): deliveries are signed with it and verified against it.`,
		);
	}
	// Copies, so the caller's objects never hold the secret.
	if (signMain) {
		body.destination_attributes = {
			...(main as Record<string, unknown>),
			security_token: secret,
		};
	}
	if (extras) {
		body.extra_destinations = extras.map((extra) =>
			signsExtra(extra)
				? {
						...extra,
						destination_attributes: {
							...(extra.destination_attributes as Record<string, unknown>),
							security_token: secret,
						},
					}
				: extra,
		);
	}
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createQuickNodeOperation<Id extends QuickNodeOperationId>(
	id: Id,
): QuickNodeOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = quicknodeOperationFor(id);
		const parsedInput = getQuickNodeInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for quicknode ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = quicknodeInputFields(id);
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

		const request: QuickNodeRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query: { ...query, ...operation.fixedQuery },
			headers,
			// A route that may answer with no body is read as bytes: core turns
			// both an empty body and JSON it can't decode into `undefined`, and
			// only the second is an error.
			...(operation.response === 'empty'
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
		if (SIGNED_DESTINATION_OPERATIONS.has(id)) {
			await signDestinations(ctx, id, body);
		}
		if (operation.request === 'json') {
			request.body = operation.bodyField ? rawBody : body;
		} else if (operation.request === 'multipart') {
			request.body = await buildForm(operation, valid, wire);
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		if (operation.response === 'file') {
			request.responseType = 'binary';
			// A download asks for the types the route documents: some answer 400
			// to `application/json` or `*/*` (Azure DevOps blob zips).
			if (operation.fileTypes?.length) {
				request.headers = {
					Accept: operation.fileTypes.join(', '),
					...headers,
				};
			}
			const binary = await makeQuickNodeRequest(ctx, request);
			if (!isBinaryResponse(binary))
				throw new Error('QuickNode returned no file');
			if (!isUsableFile(operation, binary.bytes, binary.contentType)) {
				throw new Error(`QuickNode ${id} answered without a file`);
			}
			response = toFileOutput(binary.bytes, binary.contentType, {
				filename: fileNameFor(id, binary.contentType),
			});
		} else if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer. A body
			// is still read: JSON is fine, but bytes that aren't JSON point at
			// something other than QuickNode (a proxy page) and throw instead of
			// counting as a success.
			decodeMaybeEmpty(id, await makeQuickNodeRequest(ctx, request));
			response = { success: true };
		} else {
			let result = await makeQuickNodeRequest(ctx, request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a QuickNode answer.
			if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
				throw new Error(`QuickNode ${id} answered with an HTML page, not JSON`);
			}
			response = result;
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getQuickNodeOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`QuickNode ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold blockchain endpoints, streams, webhooks and account settings: log only which operation ran.
		await logEventFromContext(
			ctx,
			'quicknode.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as QuickNodeOperationOutputs[Id];
	};
}

import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import { toFileOutput } from 'corsair/http';
import type { ClioRegion } from '../auth';
import { parseClioRegion } from '../auth';
import type { ClioRequest } from '../client';
import { makeClioRequest, tryGetStoredKey } from '../client';
import type { ClioContext } from '../index';
import type { ClioOperationDefinition } from './manifest';
import {
	clioEmptyAsNull,
	clioFieldsAt,
	clioInputFields,
	clioOperationFor,
	getClioInputSchema,
	getClioOutputSchema,
	maskedIssuePath,
	plainSentValues,
} from './openapi-schema';
import type {
	ClioOperationId,
	ClioOperationInputs,
	ClioOperationOutputs,
} from './operation-types';

export type ClioOperationEndpoint<Id extends ClioOperationId> = CorsairEndpoint<
	ClioContext,
	ClioOperationInputs[Id],
	ClioOperationOutputs[Id]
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
								? `this operation takes ${fields(clioInputFields(id).map((field) => field.name))}`
								: `this object takes ${fields(clioFieldsAt(id, issue.path))}`
						}`
					: issue.message ||
						(issue.code ?? 'invalid value').replaceAll('_', ' ');
			return `${where}: ${message}`;
		})
		.join('; ');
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
 * `clio-bills-preview.zip`.
 */
export function fileNameFor(id: string, contentType?: string | null): string {
	const what = id
		.replace(/\./g, '-')
		.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const extension = EXTENSIONS[type];
	return `clio-${what}${extension ? `.${extension}` : ''}`;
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
		throw new Error(`Clio ${id} answered with a body that is not JSON`);
	}
}

/**
 * A download's body is usable when it isn't empty or an HTML page (a login
 * page, a proxy error), unless the route documents HTML.
 */
export function isUsableFile(
	operation: ClioOperationDefinition,
	bytes: Uint8Array,
	contentType: string | null | undefined,
): boolean {
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	if ((operation.fileTypes ?? []).some((t) => t.includes('html'))) return true;
	if (type.includes('html')) return false;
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

/** No body at all: `undefined`, `null`, blank text or zero bytes. */
// `unknown` because the answer is untrusted until it is decoded.
function isEmptyAnswer(value: unknown): boolean {
	return (
		value === undefined ||
		value === null ||
		(typeof value === 'string' && value.trim() === '') ||
		(isBinaryResponse(value) && value.bytes.byteLength === 0)
	);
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
 * Query values: lists repeat the key, maps go out as `name[key]=value`.
 */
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
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
/**
 * A webhook's `shared_secret` signs its deliveries and its `url` can carry a
 * token (an incoming-webhook URL): every webhooks operation masks the secret
 * and returns the URL as its origin, so neither passes through the agent
 * (X6, X71, Y27, Y44, Y84).
 */
// `unknown` because the answer is untrusted provider JSON, walked before the output schema parses it.
export function withoutWebhookSecrets(value: unknown, depth = 0): unknown {
	if (depth > 6 || typeof value !== 'object' || value === null) return value;
	if (Array.isArray(value)) {
		return value.map((item) => withoutWebhookSecrets(item, depth + 1));
	}
	const out: Record<string, unknown> = {};
	for (const [key, inner] of Object.entries(value)) {
		if (key === 'shared_secret') {
			out[key] = typeof inner === 'string' && inner ? '[REDACTED]' : inner;
		} else if (key === 'url' && typeof inner === 'string') {
			try {
				const url = new URL(inner);
				out[key] =
					url.pathname === '/' && !url.search
						? url.origin
						: `${url.origin}/[REDACTED]`;
			} catch {
				out[key] = '[REDACTED]';
			}
		} else {
			out[key] = withoutWebhookSecrets(inner, depth + 1);
		}
	}
	return out;
}

/** webhooks.create asks for the caller's fields plus the id and shared secret it keeps. */
function withSecretFields(
	// `unknown` because query values are validated scalars or lists.
	query: Record<string, unknown> | undefined,
): Record<string, unknown> {
	const named =
		typeof query?.fields === 'string'
			? query.fields
					.split(',')
					.map((field) => field.trim())
					.filter(Boolean)
			: [];
	return {
		...(query ?? {}),
		fields: [...new Set([...named, 'id', 'shared_secret'])].join(','),
	};
}

/**
 * Clio enables a new webhook once its shared secret is confirmed.
 * webhooks.create adds the secret to the account's `webhook_signature` (one
 * per line) and confirms it with `PUT /webhooks/{id}/activate` and
 * `X-Hook-Secret`, so the secret never passes through the agent. The webhook
 * exists either way: a failed store or confirmation leaves it pending and the
 * answer is still returned (Y90).
 */
async function keepWebhookSecret(
	ctx: ClioContext,
	region: ClioRegion,
	// `unknown` because the answer is untrusted provider JSON.
	response: unknown,
): Promise<void> {
	const data =
		typeof response === 'object' && response !== null
			? (response as { data?: { id?: unknown; shared_secret?: unknown } }).data
			: undefined;
	const webhookId = data?.id;
	const secret = data?.shared_secret;
	if (
		(typeof webhookId !== 'number' && typeof webhookId !== 'string') ||
		typeof secret !== 'string' ||
		!secret
	) {
		return;
	}
	const keys = ctx.keys as
		| {
				get_webhook_signature?: () => Promise<string | null>;
				set_webhook_signature?: (value: string) => Promise<void>;
		  }
		| undefined;
	try {
		if (keys?.set_webhook_signature) {
			const stored =
				(await tryGetStoredKey(async () =>
					keys.get_webhook_signature ? keys.get_webhook_signature() : null,
				)) ?? '';
			const lines = stored
				.split(/[\r\n]+/)
				.map((line) => line.trim())
				.filter(Boolean);
			if (!lines.includes(secret)) {
				await keys.set_webhook_signature([...lines, secret].join('\n'));
			}
		}
		await makeClioRequest(ctx, {
			region,
			method: 'PUT',
			path: '/webhooks/{id}/activate',
			pathParameters: { id: String(webhookId) },
			headers: { 'X-Hook-Secret': secret },
		});
	} catch {
		// Left pending: Clio's own handshake can still confirm it.
	}
}

/**
 * The account's region: a stored access token's `region` (the option covers
 * the default tenant); an OAuth tenant uses the app's region, the option.
 */
async function regionOf(ctx: ClioContext): Promise<ClioRegion> {
	const option = ctx.options?.region;
	// A Clio developer application belongs to one region (Y37).
	if (ctx.options?.authType === 'oauth_2')
		return parseClioRegion(option) ?? 'us';
	const keys = ctx.keys as
		| { get_region?: () => Promise<string | null> }
		| undefined;
	const stored = await tryGetStoredKey(async () =>
		keys?.get_region ? keys.get_region() : null,
	);
	const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
	return (
		parseClioRegion(stored) ??
		(isDefaultTenant ? parseClioRegion(option) : undefined) ??
		'us'
	);
}

/** Routes that hand back an upload slot the caller then uses: a new document or a new version. */
const UPLOAD_ROUTES = new Set(['documents.create', 'documents.update']);

/**
 * Credentials in Clio's answers: a calendar entry's meeting password, and a
 * document upload's signed URL and headers (`put_url`, `put_headers`), which
 * only the upload routes return for use. Masked at any depth before the
 * answer is parsed or returned raw (Y84, Y110).
 */
// `unknown` because the answer is untrusted provider JSON.
export function withoutClioCredentials(
	id: string,
	value: unknown,
	depth = 0,
): unknown {
	if (depth > 32 || typeof value !== 'object' || value === null) return value;
	if (Array.isArray(value)) {
		return value.map((item) => withoutClioCredentials(id, item, depth + 1));
	}
	const out: Record<string, unknown> = {};
	for (const [key, inner] of Object.entries(value)) {
		const masked =
			key === 'conference_password' ||
			((key === 'put_url' || key === 'put_headers') && !UPLOAD_ROUTES.has(id));
		out[key] =
			masked && inner !== null && inner !== undefined
				? '[REDACTED]'
				: withoutClioCredentials(id, inner, depth + 1);
	}
	return out;
}

export function createClioOperation<Id extends ClioOperationId>(
	id: Id,
): ClioOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = clioOperationFor(id);
		const parsedInput = getClioInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for clio ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		// Clio filters custom fields as `custom_field_values[<field id>]=<op><value>`
		// (`custom_field_values[105]=>=105.4`): the list of {id, op, value} becomes that map.
		if (Array.isArray(valid.custom_field_values)) {
			valid.custom_field_values = Object.fromEntries(
				(
					valid.custom_field_values as {
						id: number;
						op?: string;
						value: string | number;
					}[]
				).map((entry) => [
					String(entry.id),
					`${entry.op ?? '='}${entry.value}`,
				]),
			);
		}
		const fields = clioInputFields(id);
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
			if (value === null) continue;
			switch (field.in) {
				case 'path':
					pathParameters[field.wire] = String(value);
					break;
				case 'header':
					headers[field.header ?? field.wire] = String(value);
					break;
				case 'query':
					query[field.wire] = queryValue(value);
					break;
			}
		}

		const request: ClioRequest = {
			region: await regionOf(ctx),
			method: operation.method,
			plain: plainSentValues(operation.input, parsedInput.data),
			path: operation.path,
			pathParameters,
			query,
			headers,
			// A route that may answer with no body is read as bytes: core turns
			// both an empty body and JSON it can't decode into `undefined`, and
			// only the second is an error.
			...(operation.emptyOk || operation.response === 'empty'
				? { responseType: 'binary' as const }
				: {}),
		};
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		if (operation.request === 'json') {
			request.body = body;
		}

		if (id === 'webhooks.create')
			request.query = withSecretFields(request.query);

		// A write Clio answered with a 2xx has landed: an unexpected answer is
		// returned as it came instead of thrown, so the agent doesn't repeat it (Y90).
		const landed = operation.method !== 'GET';
		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		if (operation.response === 'file') {
			request.responseType = 'binary';
			const binary = await makeClioRequest(ctx, request);
			if (!isBinaryResponse(binary)) throw new Error('Clio returned no file');
			if (!isUsableFile(operation, binary.bytes, binary.contentType)) {
				throw new Error(`Clio ${id} answered without a file`);
			}
			response = toFileOutput(binary.bytes, binary.contentType, {
				filename: fileNameFor(id, binary.contentType),
			});
		} else if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer. A body
			// is still read: any body there (JSON or not) means the route did
			// something other than documented, so it throws instead of counting
			// as a success.
			const raw = await makeClioRequest(ctx, request);
			// `unknown` because the body is untrusted until it is decoded.
			let answer: unknown;
			try {
				answer = decodeMaybeEmpty(id, raw);
			} catch (error) {
				if (!landed) throw error;
				answer = isBinaryResponse(raw)
					? new TextDecoder().decode(raw.bytes).slice(0, 2000)
					: raw;
			}
			if (answer !== EMPTY && answer !== undefined && !landed) {
				throw new Error(
					`Clio ${id} answered with a body; the route is documented without one`,
				);
			}
			response =
				answer === EMPTY || answer === undefined
					? { success: true }
					: { success: true, body: answer };
		} else {
			let result = await makeClioRequest(ctx, request);
			if (isEmptyAnswer(result)) {
				// An empty 2xx is success on every route, reads included (Y105).
				return { success: true } as unknown as ClioOperationOutputs[Id];
			}
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a Clio answer.
			if (
				typeof result === 'string' &&
				/^\s*<(!doctype|html)/i.test(result) &&
				!landed
			) {
				throw new Error(`Clio ${id} answered with an HTML page, not JSON`);
			}
			if (result === undefined) {
				if (!landed) {
					throw new Error(`Clio ${id} answered without a valid JSON body`);
				}
				result = EMPTY;
			}
			response = result === EMPTY ? { success: true } : result;
		}

		if (id === 'webhooks.create') {
			await keepWebhookSecret(ctx, request.region ?? 'us', response);
		}
		response = withoutClioCredentials(id, response);
		if (id.startsWith('webhooks.')) response = withoutWebhookSecrets(response);

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const outputSchema = getClioOutputSchema(id);
		const parsedOutput = outputSchema.safeParse(
			clioEmptyAsNull(outputSchema, response),
		);
		if (!parsedOutput.success) {
			if (landed) {
				// The write landed: hand back Clio's answer as it came (Y90).
				return response as ClioOperationOutputs[Id];
			}
			throw new Error(
				`Clio ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold client, matter, billing and document details: log only which operation ran.
		await logEventFromContext(
			ctx,
			'clio.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as ClioOperationOutputs[Id];
	};
}

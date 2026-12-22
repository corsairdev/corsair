import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput } from 'corsair/http';
import type { ZeplinRequest } from '../client';
import { makeZeplinRequest, ZEPLIN_UPLOAD_MAX_BYTES } from '../client';
import type { ZeplinContext } from '../index';
import { maskZeplinOutput } from '../privacy';
import { webhookSecretFor } from '../webhooks';
import type { ZeplinOperationDefinition } from './manifest';
import {
	getZeplinInputSchema,
	getZeplinOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	zeplinInputFields,
	zeplinOperationFor,
} from './openapi-schema';
import type {
	ZeplinOperationId,
	ZeplinOperationInputs,
	ZeplinOperationOutputs,
} from './operation-types';

export type ZeplinOperationEndpoint<Id extends ZeplinOperationId> =
	CorsairEndpoint<
		ZeplinContext,
		ZeplinOperationInputs[Id],
		ZeplinOperationOutputs[Id]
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
										zeplinInputFields(id)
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
export function fileFields(operation: ZeplinOperationDefinition): Set<string> {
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
async function bytesOf(value: unknown, maxBytes = ZEPLIN_UPLOAD_MAX_BYTES) {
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
	operation: ZeplinOperationDefinition,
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
					const resolved = await bytesOf(item, operation.maxUploadBytes);
					const bytes = new Uint8Array(await resolved.file.arrayBuffer());
					const png = [137, 80, 78, 71, 13, 10, 26, 10].every(
						(byte, index) => bytes[index] === byte,
					);
					const jpeg = bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255;
					if (!png && !jpeg)
						throw new Error('Zeplin screen images must be PNG or JPEG');
					form.append(
						key,
						new Blob([bytes], { type: png ? 'image/png' : 'image/jpeg' }),
						png ? 'image.png' : 'image.jpeg',
					);
				}
			}
		} else if (key === 'tags' && Array.isArray(value)) {
			// The official SDK sends one comma-separated tags part:
			// https://github.com/zeplin/javascript-sdk/blob/819d3d44e08393a132af9e577c1bd4cb81e96d4d/src/apis/screens-api.ts#L203
			form.append(key, value.join(','));
		} else {
			form.append(
				key,
				typeof value === 'object' ? JSON.stringify(value) : String(value),
			);
		}
	}
	return form;
}

/**
 * The body of a route the spec documents without one, read as bytes:
 * nothing (or whitespace) and JSON both pass; anything else (a proxy page)
 * is an error, never a made-up success.
 */
// `unknown` because the value came from core's binary transport.
/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path or query string as the spec
 * says, and everything else is the request body.
 */
export function createZeplinOperation<Id extends ZeplinOperationId>(
	id: Id,
): ZeplinOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = zeplinOperationFor(id);
		const parsedInput = getZeplinInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for zeplin ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = zeplinInputFields(id);
		const pathParameters: Record<string, string> = {};
		const query: Record<string, unknown> = {};
		for (const { name, in: location } of fields) {
			if (location === 'body') continue;
			const value = valid[name];
			delete valid[name];
			if (value == null) continue;
			if (location === 'path') pathParameters[name] = String(value);
			else query[name] = value;
		}

		const request: ZeplinRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
		};
		const body = valid;
		if (id.endsWith('Webhooks.create')) {
			const secret = await webhookSecretFor(ctx);
			if (!secret)
				throw new Error(
					'Configure a Zeplin signing secret before creating a webhook',
				);
			body.secret = secret;
		}
		if (operation.request === 'json') {
			request.body = body;
		} else if (operation.request === 'multipart') {
			request.body = await buildForm(operation, body);
		}
		// Refresh invalidates the previous token immediately. Core retries reads.
		// For writes replay only the one request Zeplin refused with 401.
		let token = ctx.key;
		const { body: result, status } = await makeZeplinRequest(
			token,
			request,
		).catch(async (error) => {
			const refresh = (
				ctx as ZeplinContext & { _refreshAuth?: () => Promise<string> }
			)._refreshAuth;
			if (
				operation.method === 'GET' ||
				!(error instanceof ApiError) ||
				error.status !== 401 ||
				!refresh
			)
				throw error;
			token = await refresh();
			return makeZeplinRequest(token, request);
		});
		const safe = maskZeplinOutput(result, token);
		const acknowledgment = {
			success: true as const,
			status,
			...(safe === undefined ? {} : { body: safe }),
		};
		const outputSchema = getZeplinOutputSchema(id);
		const response =
			operation.response === 'empty' ||
			result === undefined ||
			(operation.method !== 'GET' && !outputSchema.safeParse(safe).success)
				? acknowledgment
				: safe;

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = outputSchema.safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`Zeplin ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold design and workspace records: log only which operation ran.
		if (ctx.database)
			await logEventFromContext(
				ctx,
				'zeplin.operation',
				{ operationId: id },
				'completed',
			);
		return parsedOutput.data as ZeplinOperationOutputs[Id];
	};
}

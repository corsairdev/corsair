import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import type { PostGridVerifyRequest } from '../client';
import {
	makePostGridVerifyRequest,
	POSTGRIDVERIFY_UPLOAD_MAX_BYTES,
} from '../client';
import type { PostGridVerifyContext } from '../index';
import {
	collectPostGridVerifyInput,
	protectPostGridVerifyOutput,
} from '../privacy';
import type { PostGridVerifyOperationDefinition } from './manifest';
import {
	getPostGridVerifyInputSchema,
	getPostGridVerifyOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	postgridverifyInputFields,
	postgridverifyOperationFor,
} from './openapi-schema';
import type {
	PostGridVerifyOperationId,
	PostGridVerifyOperationInputs,
	PostGridVerifyOperationOutputs,
} from './operation-types';

export type PostGridVerifyOperationEndpoint<
	Id extends PostGridVerifyOperationId,
> = CorsairEndpoint<
	PostGridVerifyContext,
	PostGridVerifyOperationInputs[Id],
	PostGridVerifyOperationOutputs[Id]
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
										postgridverifyInputFields(id)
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
	operation: PostGridVerifyOperationDefinition,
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
async function bytesOf(
	value: unknown,
	maxBytes = POSTGRIDVERIFY_UPLOAD_MAX_BYTES,
) {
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
	operation: PostGridVerifyOperationDefinition,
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
		} else if (typeof value === 'object') {
			for (const [column, mapping] of Object.entries(value)) {
				if (typeof mapping === 'string')
					form.append(`${key}[${column}]`, mapping);
			}
		} else {
			form.append(key, String(value));
		}
	}
	return form;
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
export function createPostGridVerifyOperation<
	Id extends PostGridVerifyOperationId,
>(id: Id): PostGridVerifyOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = postgridverifyOperationFor(id);
		const parsedInput = getPostGridVerifyInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for postgridverify ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = postgridverifyInputFields(id);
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
			collectPostGridVerifyInput(field.wire, valid[field.name], sent, secrets);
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

		const request: PostGridVerifyRequest = {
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
		} else if (operation.request === 'multipart') {
			if (valid.runCCOA && valid.runNCOA) {
				throw new Error(
					'Choose one change-of-address service for each PostGrid bulk list.',
				);
			}
			request.body = await buildForm(operation, valid, wire);
		}

		const result = await makePostGridVerifyRequest(ctx, request, sent, secrets);
		const safe = protectPostGridVerifyOutput(
			result.body,
			result.secrets,
			id.startsWith('bulkLists.'),
			sent,
		);
		// Core hands back a non-JSON body as a string; an HTML page there is a
		// proxy or login page, never a PostGridVerify answer.
		if (
			typeof result.body === 'string' &&
			/^\s*<(!doctype|html)/i.test(result.body)
		) {
			throw new Error(
				`PostGridVerify ${id} answered with an HTML page, not JSON`,
			);
		}
		if (result.body === undefined) {
			return {
				ok: true,
				status: result.status,
			} as unknown as PostGridVerifyOperationOutputs[Id];
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		if (
			id === 'international.complete' &&
			safe &&
			typeof safe === 'object' &&
			'data' in safe
		) {
			const data = safe.data;
			if (
				data &&
				typeof data === 'object' &&
				'geoData' in data &&
				data.geoData != null &&
				(typeof data.geoData !== 'object' || Array.isArray(data.geoData))
			) {
				throw new Error('PostGrid returned invalid geocoding information.');
			}
		}
		const parsedOutput = getPostGridVerifyOutputSchema(id).safeParse(safe);
		if (!parsedOutput.success) {
			if (id === 'bulkLists.upload') {
				return {
					ok: true,
					status: result.status,
					...(safe && typeof safe === 'object' ? { response: safe } : {}),
				} as unknown as PostGridVerifyOperationOutputs[Id];
			}
			throw new Error(
				`PostGridVerify ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold address, lookup usage, and verification job records: log only which operation ran.
		await logEventFromContext(
			ctx,
			'postgridverify.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as PostGridVerifyOperationOutputs[Id];
	};
}

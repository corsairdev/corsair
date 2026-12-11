import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import type { BuilderioRequest } from '../client';
import {
	BUILDERIO_UPLOAD_MAX_BYTES,
	makeBuilderioRequest,
	scrubContacts,
} from '../client';
import type { BuilderioContext } from '../index';
import { filterBuilderioOutput } from '../privacy';
import type { BuilderioOperationDefinition } from './manifest';
import {
	builderioInputFields,
	builderioOperationFor,
	getBuilderioDocumentedOutputSchema,
	getBuilderioInputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	BuilderioOperationId,
	BuilderioOperationInputs,
	BuilderioOperationOutputs,
} from './operation-types';

export type BuilderioOperationEndpoint<Id extends BuilderioOperationId> =
	CorsairEndpoint<
		BuilderioContext,
		BuilderioOperationInputs[Id],
		BuilderioOperationOutputs[Id]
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
										builderioInputFields(id)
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
	operation: BuilderioOperationDefinition,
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
async function bytesOf(value: unknown, maxBytes = BUILDERIO_UPLOAD_MAX_BYTES) {
	return resolveFileInput(value as FileInput, {
		maxBytes,
		fallbackName: 'file',
	});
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

/** Builder's Content API expects query.data.field and sort.createdDate. */
function flattenQuery(
	result: Record<string, unknown>,
	name: string,
	value: unknown,
	depth = 0,
) {
	if (depth > 12)
		throw new Error('Builder Content filters may be nested up to 12 levels');
	if (typeof value === 'object' && value !== null) {
		for (const [key, child] of Object.entries(value)) {
			flattenQuery(result, `${name}.${key}`, child, depth + 1);
		}
	} else if (value !== undefined) {
		result[name] = value === null ? 'null' : value;
	}
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createBuilderioOperation<Id extends BuilderioOperationId>(
	id: Id,
): BuilderioOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = builderioOperationFor(id);
		const parsedInput = getBuilderioInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for builderio ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = builderioInputFields(id);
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
					if (['query', 'sort', 'userAttributes'].includes(field.wire)) {
						flattenQuery(query, field.wire, value);
					} else {
						query[field.wire] = queryValue(value, field.join);
					}
					break;
			}
		}

		if (typeof query.url === 'string') {
			const url = new URL(query.url);
			if (url.protocol !== 'https:' || url.username || url.password) {
				throw new Error('The asset URL must be HTTPS without credentials');
			}
			if (
				id === 'assets.deleteByUrl' &&
				url.origin !== 'https://cdn.builder.io'
			) {
				throw new Error('The asset URL must point to the Builder CDN');
			}
		}

		const request: BuilderioRequest = {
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
		if (operation.request === 'json') {
			request.body = operation.bodyField ? rawBody : body;
		} else if (operation.request === 'binary') {
			if (Boolean(rawBody) === Boolean(query.url)) {
				throw new Error(
					'Provide exactly one of file or url for a Builder upload',
				);
			}
			if (rawBody) {
				const resolved = await bytesOf(rawBody, operation.maxUploadBytes);
				request.body = resolved.file;
				request.mediaType = resolved.contentType;
			}
		}

		const result = await makeBuilderioRequest(ctx, request);
		const response = filterBuilderioOutput(result.data);
		const parsedOutput =
			getBuilderioDocumentedOutputSchema(id).safeParse(response);
		const acknowledge =
			response === undefined ||
			(!parsedOutput.success && operation.method !== 'GET');
		if (!parsedOutput.success && !acknowledge) {
			throw new Error(
				`Builderio ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}
		const output = acknowledge
			? {
					ok: true,
					status: result.status,
					...(response === undefined
						? {}
						: { response: scrubContacts(response) }),
				}
			: parsedOutput.data;

		// Inputs and results hold content and assets: log only which operation ran.
		await logEventFromContext(
			ctx,
			'builderio.operation',
			{ operationId: id },
			'completed',
		);
		return output as BuilderioOperationOutputs[Id];
	};
}

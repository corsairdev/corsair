import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import type { DocuGenerateRequest } from '../client';
import {
	DOCUGENERATE_UPLOAD_MAX_BYTES,
	makeDocuGenerateRequest,
	maskOutput,
} from '../client';
import type { DocuGenerateContext } from '../index';
import type { DocuGenerateOperationDefinition } from './manifest';
import {
	docugenerateInputFields,
	docugenerateOperationFor,
	getDocuGenerateInputSchema,
	getDocuGenerateOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	DocuGenerateOperationId,
	DocuGenerateOperationInputs,
	DocuGenerateOperationOutputs,
} from './operation-types';

export type DocuGenerateOperationEndpoint<Id extends DocuGenerateOperationId> =
	CorsairEndpoint<
		DocuGenerateContext,
		DocuGenerateOperationInputs[Id],
		DocuGenerateOperationOutputs[Id]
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
										docugenerateInputFields(id)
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
	operation: DocuGenerateOperationDefinition,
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
	maxBytes = DOCUGENERATE_UPLOAD_MAX_BYTES,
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
	operation: DocuGenerateOperationDefinition,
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
			form.append(key, JSON.stringify(value));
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

async function downloadFromMetadata(data: unknown, id: string, key: string) {
	if (!data || typeof data !== 'object')
		throw new Error('DocuGenerate returned no file metadata.');
	const fields = data as Record<string, unknown>;
	const address =
		fields[id === 'templates.get' ? 'template_uri' : 'document_uri'];
	try {
		const url = typeof address === 'string' ? new URL(address) : undefined;
		if (
			!url ||
			url.protocol !== 'https:' ||
			url.username ||
			url.password ||
			url.port ||
			!(
				(url.hostname === 'firebasestorage.googleapis.com' &&
					/^\/v0\/b\/storage\.(?:us|eu|uk|au)\.docugenerate\.com\/o\//.test(
						url.pathname,
					)) ||
				(url.hostname === 'storage.googleapis.com' &&
					url.pathname.startsWith('/docugenerate.appspot.com/'))
			)
		)
			throw new Error('Unexpected file host');
		const file = await resolveFileInput(url.href, {
			maxBytes: DOCUGENERATE_UPLOAD_MAX_BYTES,
			timeoutMs: 60_000,
		});
		const filename =
			typeof fields.filename === 'string'
				? String(maskOutput(fields.filename, key))
				: undefined;
		return toFileOutput(file.bytes, file.contentType, {
			filename,
			maxBytes: DOCUGENERATE_UPLOAD_MAX_BYTES,
			text: false,
		});
	} catch {
		throw new Error('Could not download the file from DocuGenerate storage.');
	}
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createDocuGenerateOperation<Id extends DocuGenerateOperationId>(
	id: Id,
): DocuGenerateOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = docugenerateOperationFor(id);
		const parsedInput = getDocuGenerateInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for docugenerate ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = docugenerateInputFields(id);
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

		const download = query.download === true;
		query.download = undefined;
		const binary = valid.return_binary === true;
		valid.return_binary = undefined;
		if (
			id === 'documents.generate' &&
			(valid.data === undefined) === (valid.file === undefined)
		) {
			throw new Error(
				'DocuGenerate document generation requires either data or file.',
			);
		}
		const request: DocuGenerateRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
			binary,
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
		} else if (operation.request === 'multipart') {
			request.body = await buildForm(operation, valid, wire);
		}

		const answer = await makeDocuGenerateRequest(ctx, request);
		const receipt = { ok: true as const, status: answer.status };
		const response = download
			? await downloadFromMetadata(answer.body, id, ctx.key)
			: binary &&
					answer.body &&
					typeof answer.body === 'object' &&
					'byteLength' in answer.body
				? answer.body
				: maskOutput(answer.body, ctx.key);
		const schema = getDocuGenerateOutputSchema(id);
		let parsedOutput = schema.safeParse(response ?? receipt);
		if (!parsedOutput.success && operation.method !== 'GET') {
			parsedOutput = schema.safeParse({ ...receipt, response });
		}
		if (!parsedOutput.success) {
			throw new Error(
				`DocuGenerate ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold templates, merge data and rendered documents: log only which operation ran.
		await logEventFromContext(
			ctx,
			'docugenerate.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as DocuGenerateOperationOutputs[Id];
	};
}

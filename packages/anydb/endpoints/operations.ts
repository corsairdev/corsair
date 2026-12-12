import type { CorsairEndpoint } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import {
	downloadPublicFile,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
import type { AnyDBRequest } from '../client';
import {
	ANYDB_UPLOAD_MAX_BYTES,
	getCredential,
	makeAnyDBRequest,
	maskOutput,
} from '../client';
import type { AnyDBContext } from '../index';
import type { AnyDBOperationDefinition } from './manifest';
import {
	anydbInputFields,
	anydbOperationFor,
	getAnyDBInputSchema,
	getAnyDBOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	AnyDBOperationId,
	AnyDBOperationInputs,
	AnyDBOperationOutputs,
} from './operation-types';

export type AnyDBOperationEndpoint<Id extends AnyDBOperationId> =
	CorsairEndpoint<
		AnyDBContext,
		AnyDBOperationInputs[Id],
		AnyDBOperationOutputs[Id]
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
										anydbInputFields(id)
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
export function fileFields(operation: AnyDBOperationDefinition): Set<string> {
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
async function bytesOf(value: unknown, maxBytes = ANYDB_UPLOAD_MAX_BYTES) {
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

function field(value: unknown, name: string) {
	return value && typeof value === 'object'
		? (value as Record<string, unknown>)[name]
		: undefined;
}

function storageAddress(body: unknown): URL {
	const address = field(field(body, 'data'), 'url') ?? field(body, 'url');
	if (typeof address !== 'string')
		throw new Error('AnyDB returned no storage address.');
	try {
		const url = new URL(address);
		if (
			url.protocol === 'https:' &&
			!url.username &&
			!url.password &&
			!url.port
		)
			return url;
	} catch {
		/* Provider URLs can contain credentials. */
	}
	throw new Error('AnyDB returned an invalid storage address.');
}

async function uploadFile(
	ctx: AnyDBContext,
	request: AnyDBRequest,
	input: unknown,
) {
	const content = await bytesOf(input);
	const target = {
		...request.query,
		filename: content.filename,
		filesize: content.file.size,
	};
	const grant = await makeAnyDBRequest(ctx, { ...request, query: target });
	const url = storageAddress(grant.body);
	const storageHost = /(?:^|\.)s3(?:[.-][a-z0-9-]+)*\.amazonaws\.com$/i;
	if (
		!storageHost.test(url.hostname) ||
		!url.searchParams.has('X-Amz-Signature')
	)
		throw new Error('AnyDB returned an unsupported upload destination.');
	try {
		const response = await fetch(url, {
			method: 'PUT',
			headers: { 'Content-Type': content.contentType },
			body: content.file,
			redirect: 'manual',
			signal: AbortSignal.timeout(90_000),
		});
		if (!response.ok) throw new Error('Upload rejected.');
	} catch {
		throw new Error('AnyDB storage did not accept the file.');
	}
	return makeAnyDBRequest(ctx, {
		method: 'PUT',
		path: '/api/integrations/ext/completeupload',
		body: { ...request.query, filesize: content.file.size },
	});
}

async function downloadFile(body: unknown) {
	try {
		const address = storageAddress(body);
		const result = await downloadPublicFile(address.href, {
			maxBytes: 50_000_000,
			timeoutMs: 90_000,
		});
		return toFileOutput(result.bytes, result.contentType, {
			filename: result.filename,
		});
	} catch {
		throw new Error('Could not download the AnyDB record file.');
	}
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createAnyDBOperation<Id extends AnyDBOperationId>(
	id: Id,
): AnyDBOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = anydbOperationFor(id);
		const parsedInput = getAnyDBInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for anydb ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = anydbInputFields(id);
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

		const request: AnyDBRequest = {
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
		}
		const answer =
			id === 'files.upload'
				? await uploadFile(ctx, request, rawBody)
				: await makeAnyDBRequest(
						ctx,
						id === 'files.download'
							? { ...request, query: { ...query, redirect: '0' } }
							: request,
					);
		if (id === 'files.download') {
			const file = await downloadFile(answer.body);
			return file as AnyDBOperationOutputs[Id];
		}
		const credential = getCredential(ctx.key);
		const safeBody = maskOutput(
			maskOutput(answer.body, credential.apiKey),
			credential.email,
		);
		const schema = getAnyDBOutputSchema(id);
		const receipt = { ok: true as const, status: answer.status };
		if (id === 'files.upload' && field(safeBody, 'status') !== 'success') {
			return {
				...receipt,
				completionUnconfirmed: true,
			} as AnyDBOperationOutputs[Id];
		}
		let parsedOutput = schema.safeParse(safeBody ?? receipt);
		if (!parsedOutput.success && operation.method !== 'GET')
			parsedOutput = schema.safeParse({ ...receipt, response: safeBody });
		if (!parsedOutput.success) {
			throw new Error(
				`AnyDB ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		return parsedOutput.data as AnyDBOperationOutputs[Id];
	};
}

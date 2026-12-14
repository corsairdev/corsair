import type { CorsairEndpoint } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import { z } from 'zod';
import type { GemRequest } from '../client';
import { GEM_UPLOAD_MAX_BYTES, makeGemRequest } from '../client';
import type { GemContext } from '../index';
import { protectGemOutput } from '../privacy';
import type { GemOperationDefinition } from './manifest';
import {
	gemInputFields,
	gemOperationFor,
	getGemInputSchema,
	getGemOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	GemOperationId,
	GemOperationInputs,
	GemOperationOutputs,
} from './operation-types';

export type GemOperationEndpoint<Id extends GemOperationId> = CorsairEndpoint<
	GemContext,
	GemOperationInputs[Id],
	GemOperationOutputs[Id]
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
										gemInputFields(id)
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
export function fileFields(operation: GemOperationDefinition): Set<string> {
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
async function bytesOf(value: unknown, maxBytes = GEM_UPLOAD_MAX_BYTES) {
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
	operation: GemOperationDefinition,
	// `unknown` because the body fields are validated per operation.
	body: Record<string, unknown>,
	wire: (name: string) => string,
): Promise<FormData> {
	const files = fileFields(operation);
	const form = new FormData();
	for (const [name, value] of Object.entries(body)) {
		if (value === undefined || value === null) continue;
		const key = wire(name);
		if (operation.id === 'boardApplications.submit' && name === 'answers') {
			const answers = value as Record<
				string,
				string | string[] | { file: FileInput }
			>;
			for (const [question, answer] of Object.entries(answers)) {
				if (
					!/^[A-Za-z0-9_+/-]+={0,2}$/.test(question) ||
					Object.hasOwn(operation.input.properties as object, question)
				) {
					throw new Error(
						'Use the external field name returned by the job board for each custom answer',
					);
				}
				if (typeof answer === 'object' && !Array.isArray(answer)) {
					const resolved = await bytesOf(answer.file, operation.maxUploadBytes);
					form.append(question, resolved.file, resolved.filename);
					continue;
				}
				for (const part of Array.isArray(answer) ? answer : [answer])
					form.append(question, part);
			}
			continue;
		}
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

const paginationSchema = z.object({
	total: z.number().int().nullish(),
	total_pages: z.number().int().nullish(),
	first_page: z.number().int().nullish(),
	last_page: z.number().int().nullish(),
	page: z.number().int().nullish(),
	previous_page: z.number().int().nullish(),
	next_page: z.number().int().nullish(),
});

function paginationFrom(headers: Headers) {
	const raw = headers.get('X-Pagination');
	const parseInteger = (name: string) => {
		const value = headers.get(name);
		return value !== null && /^\d+$/.test(value) ? Number(value) : undefined;
	};
	let decoded: unknown;
	try {
		decoded = raw ? JSON.parse(raw) : undefined;
	} catch {
		decoded = undefined;
	}
	let nextPage: number | undefined;
	const link = headers.get('Link')?.match(/<([^>]+)>;\s*rel="?next"?/i)?.[1];
	let next: string | null = null;
	if (link) {
		try {
			next = new URL(link, 'https://api.gem.com').searchParams.get('page');
		} catch {
			// A malformed optional Link header does not invalidate the response page.
		}
	}
	if (next && /^\d+$/.test(next)) nextPage = Number(next);
	const metadata = paginationSchema.safeParse(decoded);
	return {
		...metadata.data,
		next_page: metadata.data?.next_page ?? nextPage,
		per_page_served: parseInteger('X-Per-Page-Served'),
		max_per_page: parseInteger('X-Max-Per-Page'),
	};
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
export function createGemOperation<Id extends GemOperationId>(
	id: Id,
): GemOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = gemOperationFor(id);
		const parsedInput = getGemInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for gem ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = gemInputFields(id);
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

		const request: GemRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
			public: operation.public,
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

		const result = await makeGemRequest(ctx, request);
		if (operation.method === 'GET' && result.body === undefined) {
			throw new Error(`Gem ${id} answered without a JSON body`);
		}
		const safeBody = protectGemOutput(result.body, ctx.key, id);
		const response =
			operation.response === 'empty'
				? { success: true }
				: operation.paginated
					? { items: safeBody, pagination: paginationFrom(result.headers) }
					: safeBody;
		const parsedOutput = getGemOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			if (operation.method !== 'GET') {
				throw new Error(
					`Gem ${id} could not confirm the write result: HTTP ${result.status} response did not match the documented schema`,
				);
			}
			throw new Error(
				`Gem ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		return parsedOutput.data as GemOperationOutputs[Id];
	};
}

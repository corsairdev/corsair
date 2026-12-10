import type { CorsairEndpoint } from 'corsair/core';
import type { BinaryResponse, FileInput } from 'corsair/http';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import type { NutrientRequest } from '../client';
import {
	appendNutrientJsonPart,
	appendNutrientMultipartValue,
	makeNutrientRequest,
	NUTRIENT_UPLOAD_MAX_BYTES,
} from '../client';
import type { NutrientContext } from '../index';
import type { NutrientOperationDefinition } from './manifest';
import {
	getNutrientInputSchema,
	getNutrientOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	nutrientInputFields,
	nutrientOperationFor,
} from './openapi-schema';
import type {
	NutrientOperationId,
	NutrientOperationInputs,
	NutrientOperationOutputs,
} from './operation-types';
import type { NutrientRequestUsage } from './usage';
import { nutrientUsageOperations } from './usage';

export type NutrientOperationEndpoint<Id extends NutrientOperationId> =
	CorsairEndpoint<
		NutrientContext,
		NutrientOperationInputs[Id],
		NutrientOperationOutputs[Id]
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
										nutrientInputFields(id)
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
	operation: NutrientOperationDefinition,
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
async function bytesOf(value: unknown, maxBytes = NUTRIENT_UPLOAD_MAX_BYTES) {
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
	operation: NutrientOperationDefinition,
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
 * `nutrient-accessibility-autotag.pdf`.
 */
export function fileNameFor(id: string, contentType?: string | null): string {
	const what = id
		.replace(/\./g, '-')
		.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const extension = EXTENSIONS[type];
	return `nutrient-${what}${extension ? `.${extension}` : ''}`;
}

/**
 * The body of a route the spec documents without one, read as bytes:
 * nothing (or whitespace) and JSON both pass; anything else (a proxy page)
 * is an error, never a made-up success.
 */
// `unknown` because the value came from core's binary transport.
export function checkEmptyBody(id: string, value: unknown): void {
	if (!isBinaryResponse(value)) return;
	const text = new TextDecoder().decode(value.bytes);
	if (text.trim().length === 0) return;
	try {
		JSON.parse(text);
	} catch {
		// The body itself stays out of the message: it can hold user data.
		throw new Error(`Nutrient ${id} answered with a body that is not JSON`);
	}
}

/**
 * A download's body is usable when it isn't empty or an HTML page (a login
 * page, a proxy error), unless the route documents HTML.
 */
export function isUsableFile(
	operation: NutrientOperationDefinition,
	bytes: Uint8Array,
	contentType: string | null | undefined,
	expectHtml = false,
): boolean {
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	if (operation.id === 'builds.download') {
		if (expectHtml) return bytes.byteLength > 0 && type === 'text/html';
	} else if ((operation.fileTypes ?? []).includes('text/html')) {
		return bytes.byteLength > 0 && type === 'text/html';
	}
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

function omitPublicLinks(id: NutrientOperationId, value: unknown): unknown {
	if (id === 'runs.get') return omitField(value, 'shareUrl');
	if (id !== 'runs.list' && id !== 'shares.list') return value;
	if (
		value === null ||
		typeof value !== 'object' ||
		!('data' in value) ||
		!Array.isArray(value.data)
	)
		return value;
	const field = id === 'shares.list' ? 'url' : 'shareUrl';
	return { ...value, data: value.data.map((item) => omitField(item, field)) };
}

function omitField(value: unknown, field: string): unknown {
	if (value === null || typeof value !== 'object' || Array.isArray(value))
		return value;
	return Object.fromEntries(
		Object.entries(value).filter(([name]) => name !== field),
	);
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createNutrientOperation<Id extends NutrientOperationId>(
	id: Id,
): NutrientOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = nutrientOperationFor(id);
		const parsedInput = getNutrientInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for nutrient ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const expectHtml = id === 'builds.download' && valid.expectHtml === true;
		if (id === 'builds.download') valid.expectHtml = undefined;
		const fields = nutrientInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
		if (operation.path.startsWith('/extraction/')) {
			headers['X-Nutrient-API-Version'] = '2026-05-25';
		}
		if (id === 'builds.start' || id === 'translations.start') {
			headers.Prefer = 'respond-async';
		}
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
					query[field.wire] = queryValue(value, field.join);
					break;
			}
		}

		let usage: NutrientRequestUsage | undefined;

		const request: NutrientRequest = {
			...(nutrientUsageOperations.has(id)
				? {
						onUsage: (received: NutrientRequestUsage) => {
							usage = received;
						},
					}
				: {}),

			method: operation.method,
			path: operation.path,
			requireJsonResponse: operation.response === 'json',
			pathParameters,
			query,
			headers,
			// A route documented without a body is read as bytes: core turns both
			// an empty body and JSON it can't decode into `undefined`, and only
			// the second is an error.
			...(operation.response === 'empty'
				? { responseType: 'binary' as const }
				: {}),
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
		};
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		if (
			operation.request === 'json' &&
			id.startsWith('processor.') &&
			body.file !== undefined
		) {
			const { file, watermarkFile, assetFiles, ...data } = body;
			const document = await bytesOf(file);
			const form = new FormData();
			form.append(
				id === 'processor.htmlToPdf' ? 'html' : 'file',
				document.file,
				document.filename,
			);
			if (watermarkFile !== undefined) {
				const watermark = await bytesOf(watermarkFile);
				form.append('logo', watermark.file, watermark.filename);
				data.image = 'logo';
			}
			if (assetFiles && typeof assetFiles === 'object') {
				const entries = Object.entries(assetFiles);
				let remaining = NUTRIENT_UPLOAD_MAX_BYTES - document.file.size;
				for (const [name, value] of entries) {
					if (remaining <= 0)
						throw new Error(
							'Nutrient HTML and assets exceed the 50 MiB upload limit',
						);
					const asset = await bytesOf(value, remaining);
					remaining -= asset.file.size;
					form.append(name, asset.file, asset.filename);
				}
				data.assets ??= entries.map(([name]) => name);
			}

			if (Object.keys(data).length > 0) {
				appendNutrientJsonPart(form, data);
			}
			request.body = form;
		} else if (id === 'processor.markdownToPdf') {
			const { markdown, html, assetFiles, ...data } = body;
			if (typeof markdown !== 'string')
				throw new Error('Nutrient requires Markdown content');
			const markdownFile = new Blob([markdown], { type: 'text/markdown' });
			if (markdownFile.size > 5_000_000)
				throw new Error('Nutrient Markdown exceeds the 5 MB limit');
			if (
				typeof html === 'string' ||
				(assetFiles && typeof assetFiles === 'object')
			) {
				const assets = Object.entries(assetFiles ?? {});
				if (
					assets.some(
						([name]) =>
							!name ||
							['markdown', 'html', 'data'].includes(name) ||
							/[\r\n]/.test(name),
					)
				) {
					throw new Error(
						'Nutrient Markdown assets need valid part names other than markdown, html or data',
					);
				}
				const htmlFile =
					typeof html === 'string'
						? new Blob([html], { type: 'text/html' })
						: undefined;
				let remaining =
					NUTRIENT_UPLOAD_MAX_BYTES - markdownFile.size - (htmlFile?.size ?? 0);
				if (remaining < 0)
					throw new Error(
						'Nutrient Markdown, HTML and assets exceed the 50 MiB upload limit',
					);
				const form = new FormData();
				appendNutrientMultipartValue(
					form,
					'markdown',
					markdown,
					markdownFile,
					'document.md',
				);
				if (htmlFile)
					appendNutrientMultipartValue(
						form,
						'html',
						html,
						htmlFile,
						'template.html',
					);
				if (Object.keys(data).length > 0) appendNutrientJsonPart(form, data);
				for (const [name, value] of assets) {
					if (remaining <= 0)
						throw new Error(
							'Nutrient Markdown, HTML and assets exceed the 50 MiB upload limit',
						);
					const asset = await bytesOf(value, remaining);
					remaining -= asset.file.size;
					form.append(name, asset.file, name);
				}
				request.body = form;
			} else {
				request.body = body;
			}
		} else if (operation.request === 'json') {
			request.body = body;
		} else if (operation.request === 'multipart') {
			request.body = await buildForm(operation, valid, wire);
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		if (operation.response === 'file') {
			request.responseType = 'binary';
			const binary = await makeNutrientRequest(ctx, request);
			if (!isBinaryResponse(binary))
				throw new Error('Nutrient returned no file');
			if (
				!isUsableFile(operation, binary.bytes, binary.contentType, expectHtml)
			) {
				throw new Error(`Nutrient ${id} answered without a file`);
			}
			response = toFileOutput(binary.bytes, binary.contentType, {
				filename: fileNameFor(id, binary.contentType),
			});
		} else if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer; a body
			// that is neither empty nor JSON throws instead of counting as one.
			checkEmptyBody(id, await makeNutrientRequest(ctx, request));
			response = { success: true };
		} else {
			const result = await makeNutrientRequest(ctx, request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a Nutrient answer.
			if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
				throw new Error(`Nutrient ${id} answered with an HTML page, not JSON`);
			}
			if (result === undefined) {
				throw new Error(`Nutrient ${id} answered without a valid JSON body`);
			}
			response = omitPublicLinks(id, result);
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		if (
			usage &&
			response &&
			typeof response === 'object' &&
			!Array.isArray(response)
		) {
			response = { ...response, usage };
		}

		const parsedOutput = getNutrientOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`Nutrient ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		return parsedOutput.data as NutrientOperationOutputs[Id];
	};
}

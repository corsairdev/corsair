import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import { toFileOutput } from 'corsair/http';
import type { ScrapflyRequest } from '../client';
import { makeScrapflyMeteredRequest, makeScrapflyRequest } from '../client';
import type { ScrapflyContext } from '../index';
import type { ScrapflyOperationDefinition } from './manifest';
import {
	customerMapKeys,
	getScrapflyInputSchema,
	getScrapflyOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	scrapflyInputFields,
	scrapflyOperationFor,
} from './openapi-schema';
import type {
	ScrapflyOperationId,
	ScrapflyOperationInputs,
	ScrapflyOperationOutputs,
} from './operation-types';

export type ScrapflyOperationEndpoint<Id extends ScrapflyOperationId> =
	CorsairEndpoint<
		ScrapflyContext,
		ScrapflyOperationInputs[Id],
		ScrapflyOperationOutputs[Id]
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
										scrapflyInputFields(id)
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
 * `scrapfly-crawls-get-artifact.png`.
 */
export function fileNameFor(id: string, contentType?: string | null): string {
	const what = id
		.replace(/\./g, '-')
		.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const extension = EXTENSIONS[type];
	return `scrapfly-${what}${extension ? `.${extension}` : ''}`;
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
		throw new Error(`Scrapfly ${id} answered with a body that is not JSON`);
	}
}

/**
 * A download's body is usable when it isn't empty or an HTML page (a login
 * page, a proxy error), unless the route documents HTML.
 */
export function isUsableFile(
	operation: ScrapflyOperationDefinition,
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

/** Scrapes that forward a caller's body to the target page. */
const FORWARDED_WRITES = new Set(['scrape.post', 'scrape.put', 'scrape.patch']);

/**
 * A forwarded body or header and each value inside it (form fields, JSON
 * leaves, words), so an error that quotes one field back loses it too.
 */
function forwardedParts(text: string): string[] {
	const parts = new Set<string>([text]);
	for (const word of text.split(/\s+/)) parts.add(word);
	try {
		// `unknown` because the forwarded body is any JSON the caller wrote.
		const visit = (value: unknown, depth: number): void => {
			if (depth > 32) return;
			if (typeof value === 'string' || typeof value === 'number') {
				parts.add(String(value));
			} else if (typeof value === 'object' && value !== null) {
				for (const inner of Object.values(value)) visit(inner, depth + 1);
			}
		};
		visit(JSON.parse(text), 0);
	} catch {
		for (const pair of text.split('&')) {
			const raw = pair.slice(pair.indexOf('=') + 1);
			parts.add(raw);
			try {
				parts.add(decodeURIComponent(raw.replace(/\+/g, ' ')));
			} catch {
				// Not percent-encoded: the raw value is already listed.
			}
		}
	}
	return [...parts].filter((part) => part.length >= 2);
}

/** A numeric response header (`X-Scrapfly-Api-Cost`), or null when it is missing or not a number. */
function headerNumber(value: string | null): number | null {
	if (value === null || value.trim() === '') return null;
	const number = Number(value);
	return Number.isFinite(number) ? number : null;
}

/**
 * A scrape queued with webhook_name answers with the webhook's signing secret
 * in `context.webhook.secret`; it is removed so the answer can be shown.
 */
function withoutWebhookSecret(
	json: Record<string, unknown>,
): Record<string, unknown> {
	const context = json.context;
	if (typeof context !== 'object' || context === null) return json;
	const webhook = (context as Record<string, unknown>).webhook;
	if (
		typeof webhook !== 'object' ||
		webhook === null ||
		!('secret' in webhook)
	) {
		return json;
	}
	const { secret: _secret, ...rest } = webhook as Record<string, unknown>;
	return { ...json, context: { ...context, webhook: rest } };
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createScrapflyOperation<Id extends ScrapflyOperationId>(
	id: Id,
): ScrapflyOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = scrapflyOperationFor(id);
		const parsedInput = getScrapflyInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for scrapfly ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = scrapflyInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
		let forwardedBody: string | undefined;
		let forwardedType: string | undefined;
		// The forwarded body and header values, and each value inside them,
		// scrubbed from errors like the key.
		const forwardedValues: string[] = [];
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
				case 'query':
					query[field.wire] = queryValue(value, field.join);
					// headers[name] values go to the target: caller data, like the body.
					if (field.wire === 'headers' && typeof value === 'object') {
						for (const header of Object.values(value)) {
							for (const part of forwardedParts(String(header))) {
								forwardedValues.push(part);
							}
						}
					}
					break;
				case 'base64Query': {
					// Scrapfly takes js and js_scenario base64url-encoded (no padding).
					let text: string;
					try {
						text = typeof value === 'string' ? value : JSON.stringify(value);
					} catch {
						// Only code can pass a cyclic object; JSON input cannot.
						throw new Error(
							`Invalid input for scrapfly ${id}: ${field.name} is not JSON`,
						);
					}
					query[field.wire] = Buffer.from(text, 'utf8').toString('base64url');
					break;
				}
				case 'bodyText':
					forwardedBody = String(value);
					for (const part of forwardedParts(forwardedBody))
						forwardedValues.push(part);
					break;
				case 'queryBodyType':
					query[field.wire] = String(value);
					forwardedType = String(value);
					break;
				case 'bodyType':
					forwardedType = String(value);
					break;
			}
		}

		// Scrapfly retries a failed scrape by default (retry=true), which could
		// send a forwarded body to the target twice; it goes once unless the
		// caller asks.
		if (FORWARDED_WRITES.has(id) && query.retry === undefined) {
			query.retry = false;
		}

		const request: ScrapflyRequest = {
			method: operation.method,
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
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
			sensitive: [
				...customerMapKeys(operation.input, parsedInput.data),
				...forwardedValues,
			],
		};
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		for (const [name, fixed] of Object.entries(operation.forceBody ?? {})) {
			const current = body[name];
			body[name] =
				typeof current === 'object' &&
				current !== null &&
				!Array.isArray(current)
					? { ...current, ...fixed }
					: fixed;
		}
		if (forwardedBody !== undefined) {
			// Sent as a Blob so the bytes go as they are. The type also goes as its
			// own header, because a Blob lowercases its type (a multipart boundary
			// is case-sensitive).
			const type = forwardedType ?? 'application/x-www-form-urlencoded';
			request.body = new Blob([forwardedBody], { type });
			request.headers = { ...request.headers, 'Content-Type': type };
		} else if (operation.request === 'json') {
			request.body = body;
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		if (operation.response === 'file') {
			request.responseType = 'binary';
			const binary = await makeScrapflyRequest(ctx, request);
			if (!isBinaryResponse(binary))
				throw new Error('Scrapfly returned no file');
			if (!isUsableFile(operation, binary.bytes, binary.contentType)) {
				throw new Error(`Scrapfly ${id} answered without a file`);
			}
			response = toFileOutput(binary.bytes, binary.contentType, {
				filename: fileNameFor(id, binary.contentType),
			});
		} else if (operation.response === 'text') {
			request.responseType = 'binary';
			request.headers = {
				Accept: 'text/plain, text/markdown, */*',
				...headers,
			};
			const binary = await makeScrapflyRequest(ctx, request);
			if (!isBinaryResponse(binary))
				throw new Error('Scrapfly returned no body');
			// A text route answers text; an HTML page is a proxy or login page.
			const type = (binary.contentType ?? '').toLowerCase();
			if (!type.startsWith('text/') || type.startsWith('text/html')) {
				throw new Error(
					`Scrapfly ${id} answered with ${type || 'no content type'}, not text`,
				);
			}
			response = {
				text: new TextDecoder().decode(binary.bytes),
				contentType: binary.contentType ?? null,
			};
		} else if (
			operation.response === 'metered' ||
			operation.response === 'page'
		) {
			// Sent with fetch so the credits spent (X-Scrapfly-Api-Cost) come back too.
			const answer = await makeScrapflyMeteredRequest(ctx, request);
			const cost = {
				apiCost: headerNumber(answer.headers.get('x-scrapfly-api-cost')),
				remainingApiCredit: headerNumber(
					answer.headers.get('x-scrapfly-remaining-api-credit'),
				),
			};
			const contentType = answer.contentType;
			const type =
				(contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
			const isJson = type === 'application/json' || type.endsWith('+json');
			// `unknown` because the JSON is untrusted until the output schema parses it.
			let json: unknown;
			if (isJson) {
				try {
					json = JSON.parse(new TextDecoder().decode(answer.bytes));
				} catch {
					throw new Error(
						`Scrapfly ${id} answered with a body that is not JSON`,
					);
				}
			}
			if (operation.response === 'page') {
				// A screenshot is a non-empty image; JSON only when it was queued to a
				// webhook. Anything else (a proxy's HTML page) is not a screenshot.
				const queued = isJson && query.webhook_name !== undefined;
				if (
					!queued &&
					(!type.startsWith('image/') || answer.bytes.byteLength === 0)
				) {
					throw new Error(
						`Scrapfly ${id} answered with ${type || 'no content type'}${answer.bytes.byteLength === 0 ? ' and no bytes' : ''}, not a screenshot image`,
					);
				}
				response = isJson
					? { contentType, json, ...cost }
					: {
							contentType,
							file: toFileOutput(answer.bytes, contentType, {
								filename: fileNameFor(id, contentType),
							}),
							...cost,
						};
			} else {
				if (typeof json !== 'object' || json === null || Array.isArray(json)) {
					throw new Error(
						`Scrapfly ${id} answered with ${type || 'no content type'}, not a JSON object`,
					);
				}
				response = {
					...withoutWebhookSecret(json as Record<string, unknown>),
					...cost,
				};
			}
		} else if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer. A body
			// is still read: JSON is fine, but bytes that aren't JSON point at
			// something other than Scrapfly (a proxy page) and throw instead of
			// counting as a success.
			decodeMaybeEmpty(id, await makeScrapflyRequest(ctx, request));
			response = { success: true };
		} else {
			let result = await makeScrapflyRequest(ctx, request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a Scrapfly answer.
			if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
				throw new Error(`Scrapfly ${id} answered with an HTML page, not JSON`);
			}
			if (operation.emptyOk) {
				result = decodeMaybeEmpty(id, result);
			}
			if (result === undefined) {
				throw new Error(`Scrapfly ${id} answered without a valid JSON body`);
			}
			response = result === EMPTY ? { success: true } : result;
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getScrapflyOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`Scrapfly ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold scraped pages, screenshots, extracted data and crawls: log only which operation ran.
		await logEventFromContext(
			ctx,
			'scrapfly.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as ScrapflyOperationOutputs[Id];
	};
}

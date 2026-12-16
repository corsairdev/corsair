import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { toFileOutput } from 'corsair/http';
import type { CrawlbaseRequest } from '../client';
import {
	CRAWLBASE_API_BASE,
	makeCrawlbasePageRequest,
	makeCrawlbaseRequest,
	maskToken,
} from '../client';
import type { CrawlbaseContext } from '../index';
import {
	crawlbaseInputFields,
	crawlbaseOperationFor,
	customerMapKeys,
	getCrawlbaseInputSchema,
	getCrawlbaseOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	CrawlbaseOperationId,
	CrawlbaseOperationInputs,
	CrawlbaseOperationOutputs,
} from './operation-types';

export type CrawlbaseOperationEndpoint<Id extends CrawlbaseOperationId> =
	CorsairEndpoint<
		CrawlbaseContext,
		CrawlbaseOperationInputs[Id],
		CrawlbaseOperationOutputs[Id]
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
										crawlbaseInputFields(id)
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
 * `crawlbase-pages-get.png`.
 */
export function fileNameFor(id: string, contentType?: string | null): string {
	const what = id
		.replace(/\./g, '-')
		.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const extension = EXTENSIONS[type];
	return `crawlbase-${what}${extension ? `.${extension}` : ''}`;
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

/** A numeric header or envelope value (`cb_status`), or null when it is missing or not a number. */
// `unknown` because the value is a header string or an untrusted JSON field.
function numberOf(value: unknown): number | null {
	if (typeof value === 'number') return Number.isFinite(value) ? value : null;
	if (typeof value !== 'string' || value.trim() === '') return null;
	const number = Number(value);
	return Number.isFinite(number) ? number : null;
}

// `unknown` because the value is an untrusted JSON field.
function stringOf(value: unknown): string | null {
	return typeof value === 'string' && value.length > 0 ? value : null;
}

/** The rid inside a storage_url (`https://api.crawlbase.com/storage?token=…&rid=…`). */
export function ridFromStorageUrl(value: string | null): string | null {
	if (!value) return null;
	try {
		return new URL(value).searchParams.get('rid');
	} catch {
		return null;
	}
}

/**
 * A page's metadata. Crawlbase sends it in response headers (html, md, a
 * scraper, a stored page), or inside the format=json envelope, whose
 * storage_url (it carries the account token) is dropped here for its rid.
 */
export function pageMetadata(
	headers: Headers,
	// `unknown` because the page body is untrusted until the output schema parses it.
	body: Record<string, unknown>,
) {
	const envelope =
		typeof body.json === 'object' &&
		body.json !== null &&
		!Array.isArray(body.json)
			? // `unknown` because the envelope's fields are narrowed one by one.
				(body.json as Record<string, unknown>)
			: {};
	const storageUrl =
		headers.get('storage_url') ?? stringOf(envelope.storage_url);
	const originalHeaders: Record<string, string> = {};
	for (const [name, value] of headers) {
		if (name.startsWith('original_header_')) {
			originalHeaders[name.slice('original_header_'.length)] = value;
		}
	}
	return {
		cbStatus: numberOf(
			headers.get('cb_status') ??
				headers.get('pc_status') ??
				envelope.cb_status ??
				envelope.pc_status,
		),
		originalStatus: numberOf(
			headers.get('original_status') ?? envelope.original_status,
		),
		url: headers.get('url') ?? stringOf(envelope.url),
		rid:
			headers.get('rid') ??
			ridFromStorageUrl(storageUrl) ??
			stringOf(envelope.rid),
		domainComplexity:
			headers.get('x-domain-complexity') ??
			stringOf(envelope.domain_complexity),
		screenshotUrl:
			headers.get('screenshot_url') ?? stringOf(envelope.screenshot_url),
		originalHeaders:
			Object.keys(originalHeaders).length > 0 ? originalHeaders : null,
		originalSetCookie:
			headers.get('original_set_cookie') ??
			stringOf(envelope.original_set_cookie),
		storedAt: headers.get('stored_at') ?? stringOf(envelope.stored_at),
		remaining: numberOf(headers.get('remaining')),
	};
}

/**
 * The format=json envelope without its storage_url, which carries the
 * account token; pageMetadata returns the rid it points at.
 */
// `unknown` because the JSON is the envelope, scraper output or a JSON target.
export function withoutStorageUrl(value: unknown): unknown {
	if (typeof value !== 'object' || value === null || Array.isArray(value)) {
		return value;
	}
	const { storage_url: storageUrl, ...rest } = value as Record<string, unknown>;
	return typeof storageUrl === 'string' &&
		storageUrl.startsWith(`${CRAWLBASE_API_BASE}/storage`)
		? rest
		: value;
}

/**
 * Page text in the charset its Content-Type names (a target's windows-1252
 * page stays readable); UTF-8 when none is named or the label is unknown.
 */
function decodeText(bytes: Uint8Array, contentType: string | null | undefined) {
	const label = /charset\s*=\s*"?([^";\s]+)/i.exec(contentType ?? '')?.[1];
	if (label) {
		try {
			return new TextDecoder(label).decode(bytes);
		} catch {
			// An unknown label falls back to UTF-8.
		}
	}
	return new TextDecoder().decode(bytes);
}

/** Operations whose items carry a base64-encoded, gzip-compressed `body`. */
const GZIP_BODY_OPERATIONS = new Set(['storage.getMany']);

/** A storage.getMany body: base64, then gzip ("base64-decode then gzip-inflate"). */
async function gunzipBase64(value: string): Promise<string> {
	const binary = atob(value.replace(/\s+/g, ''));
	const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
	const stream = new Blob([bytes])
		.stream()
		.pipeThrough(new DecompressionStream('gzip'));
	return new Response(stream).text();
}

/** Each item's `body`, decoded; one that isn't base64 gzip is an error, not a guess. */
// `unknown` because the answer is untrusted until the output schema parses it.
async function withDecodedBodies(id: string, value: unknown): Promise<unknown> {
	if (!Array.isArray(value)) return value;
	return Promise.all(
		value.map(async (item) => {
			if (typeof item !== 'object' || item === null || !('body' in item)) {
				return item;
			}
			const body = (item as { body: unknown }).body;
			if (typeof body !== 'string') return item;
			try {
				return { ...item, body: await gunzipBase64(body) };
			} catch {
				// The body itself stays out of the message: it is page content.
				throw new Error(
					`Crawlbase ${id} sent a page body that is not base64-encoded gzip`,
				);
			}
		}),
	);
}

/** storage.get reads by rid or by url: exactly one of them. */
function storageLookupConflict(
	id: string,
	// `unknown` because the fields differ per operation; each was just validated.
	input: Record<string, unknown>,
): string | undefined {
	if (id !== 'storage.get') return undefined;
	const given = ['rid', 'url'].filter(
		(name) => input[name] !== undefined && input[name] !== null,
	);
	return given.length === 1 ? undefined : 'pass exactly one of rid and url';
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createCrawlbaseOperation<Id extends CrawlbaseOperationId>(
	id: Id,
): CrawlbaseOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = crawlbaseOperationFor(id);
		const parsedInput = getCrawlbaseInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for crawlbase ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		const conflict = storageLookupConflict(
			id,
			parsedInput.data as Record<string, unknown>,
		);
		if (conflict) {
			throw new Error(`Invalid input for crawlbase ${id}: ${conflict}`);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = crawlbaseInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
		let forwardedBody: string | undefined;
		let forwardedType: string | undefined;
		// The forwarded body, scrubbed from errors like the values sent.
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
					break;
				case 'bodyText':
					forwardedBody = String(value);
					forwardedValues.push(forwardedBody);
					break;
				case 'bodyType':
					// Crawlbase reads the forwarded body's type from post_content_type.
					forwardedType = String(value);
					query[field.wire] = forwardedType;
					break;
			}
		}

		// pages.queue and crawlers.push share GET / with pages.get: their preset
		// (async=true, callback=true) is what makes them a queued crawl.
		if (operation.presetQuery) Object.assign(query, operation.presetQuery);

		const request: CrawlbaseRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
			...(operation.singleAttempt ? { singleAttempt: true } : {}),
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
		if (operation.request === 'json') {
			request.body = body;
		} else if (forwardedBody !== undefined) {
			// Sent as a Blob so the bytes go as they are. The type also goes as its
			// own header, because a Blob lowercases its type (a multipart boundary
			// is case-sensitive).
			const type = forwardedType ?? 'application/x-www-form-urlencoded';
			request.body = new Blob([forwardedBody], { type });
			request.headers = { ...request.headers, 'Content-Type': type };
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		if (operation.response === 'page') {
			const page = await makeCrawlbasePageRequest(ctx, request);
			const contentType = page.contentType;
			const type =
				(contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
			// `unknown` because the JSON comes from the crawled page, a scraper or the format=json envelope.
			let body: Record<string, unknown>;
			if (type === 'application/json' || type.endsWith('+json')) {
				const text = new TextDecoder().decode(page.bytes);
				try {
					body = { json: maskToken(JSON.parse(text), ctx.key) };
				} catch {
					// format=json is Crawlbase's own envelope: broken JSON there is an error, not a page.
					if (query.format === 'json') {
						throw new Error(
							`Crawlbase ${id} sent a format=json answer that is not valid JSON`,
						);
					}
					body = { text: maskToken(text, ctx.key) };
				}
			} else if (
				type.startsWith('text/') ||
				type.endsWith('/xml') ||
				type.endsWith('+xml') ||
				type === 'application/javascript'
			) {
				body = {
					text: maskToken(decodeText(page.bytes, contentType), ctx.key),
				};
			} else {
				body = {
					file: toFileOutput(page.bytes, contentType, {
						filename: fileNameFor(id, contentType),
					}),
				};
			}
			const metadata = pageMetadata(page.headers, body);
			response = {
				contentType,
				...body,
				...('json' in body ? { json: withoutStorageUrl(body.json) } : {}),
				...metadata,
			};
		} else {
			let result = await makeCrawlbaseRequest(ctx, request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a Crawlbase answer.
			if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
				throw new Error(`Crawlbase ${id} answered with an HTML page, not JSON`);
			}
			if (result === undefined) {
				throw new Error(`Crawlbase ${id} answered without a valid JSON body`);
			}
			response = result;
			if (GZIP_BODY_OPERATIONS.has(id)) {
				response = await withDecodedBodies(id, response);
			}
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getCrawlbaseOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`Crawlbase ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold crawled pages, crawler queues and stored pages: log only which operation ran.
		await logEventFromContext(
			ctx,
			'crawlbase.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as CrawlbaseOperationOutputs[Id];
	};
}

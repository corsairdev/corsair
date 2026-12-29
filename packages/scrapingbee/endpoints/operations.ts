import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { toFileOutput } from 'corsair/http';
import type { ScrapingbeeRequest } from '../client';
import { makeScrapingbeePageRequest, makeScrapingbeeRequest } from '../client';
import type { ScrapingbeeContext } from '../index';
import {
	customerMapKeys,
	getScrapingbeeInputSchema,
	getScrapingbeeOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	scrapingbeeInputFields,
	scrapingbeeOperationFor,
} from './openapi-schema';
import type {
	ScrapingbeeOperationId,
	ScrapingbeeOperationInputs,
	ScrapingbeeOperationOutputs,
} from './operation-types';

export type ScrapingbeeOperationEndpoint<Id extends ScrapingbeeOperationId> =
	CorsairEndpoint<
		ScrapingbeeContext,
		ScrapingbeeOperationInputs[Id],
		ScrapingbeeOperationOutputs[Id]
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
										scrapingbeeInputFields(id)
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
 * `scrapingbee-web-post.png`.
 */
export function fileNameFor(id: string, contentType?: string | null): string {
	const what = id
		.replace(/\./g, '-')
		.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const extension = EXTENSIONS[type];
	return `scrapingbee-${what}${extension ? `.${extension}` : ''}`;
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
 * Auto-Mode rules from the HTML API reference: `max_cost` "applies only to
 * Auto-Mode", and `mode=auto` with `render_js`, `premium_proxy` or
 * `stealth_proxy` answers 400. Only web.scrape has these fields.
 */
function autoModeConflict(input: Record<string, unknown>): string | undefined {
	const set = (name: string) =>
		input[name] !== undefined && input[name] !== null;
	if (set('max_cost') && input.mode !== 'auto') {
		return "max_cost needs mode 'auto'";
	}
	if (input.mode === 'auto') {
		const manual = ['render_js', 'premium_proxy', 'stealth_proxy'].filter(set);
		if (manual.length > 0) {
			return `mode 'auto' picks ${manual.join(', ')} itself, so leave ${manual.length === 1 ? 'it' : 'them'} out`;
		}
	}
	return undefined;
}

/**
 * True when a JSON query value holds NaN or Infinity, which JSON.stringify
 * would send as null. Each object is looked at once, so a shared or cyclic
 * reference costs nothing more; JSON.stringify then refuses a cycle.
 */
// `unknown` because the value is a validated JSON map or list.
function hasNonFiniteNumber(
	value: unknown,
	seen = new Set<object>(),
	depth = 0,
): boolean {
	if (typeof value === 'number') return !Number.isFinite(value);
	if (depth > 64 || typeof value !== 'object' || value === null) return false;
	if (seen.has(value)) return false;
	seen.add(value);
	return Object.values(value).some((inner) =>
		hasNonFiniteNumber(inner, seen, depth + 1),
	);
}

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

/**
 * Page text in the charset its Content-Type names (a windows-1252 page stays
 * readable); UTF-8 when none is named or the label is unknown.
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

/** A numeric response header (`Spb-cost`), or null when it is missing or not a number. */
function headerNumber(value: string | null): number | null {
	if (value === null || value.trim() === '') return null;
	const number = Number(value);
	return Number.isFinite(number) ? number : null;
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createScrapingbeeOperation<Id extends ScrapingbeeOperationId>(
	id: Id,
): ScrapingbeeOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = scrapingbeeOperationFor(id);
		const parsedInput = getScrapingbeeInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for scrapingbee ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		const autoMode = autoModeConflict(
			parsedInput.data as Record<string, unknown>,
		);
		if (autoMode) {
			throw new Error(`Invalid input for scrapingbee ${id}: ${autoMode}`);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = scrapingbeeInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
		let forwardedBody: string | undefined;
		let forwardedType: string | undefined;
		// Forwarded header values and body text, and each value inside them,
		// scrubbed from errors like the key.
		const forwardedValues: string[] = [];
		for (const field of fields) {
			const value = valid[field.name];
			delete valid[field.name];
			if (value === undefined) continue;
			if (value === null) continue;
			switch (field.in) {
				case 'query':
					query[field.wire] = queryValue(value, field.join);
					break;
				case 'jsonQuery':
					// ScrapingBee takes JSON-valued parameters as stringified JSON.
					if (hasNonFiniteNumber(value)) {
						throw new Error(
							`Invalid input for scrapingbee ${id}: ${field.name} holds NaN or Infinity, which JSON cannot carry`,
						);
					}
					try {
						query[field.wire] = JSON.stringify(value);
					} catch {
						// Only code can pass a cyclic object; JSON input cannot.
						throw new Error(
							`Invalid input for scrapingbee ${id}: ${field.name} is not JSON`,
						);
					}
					break;
				case 'forwardHeaders':
					for (const [name, header] of Object.entries(
						value as Record<string, string>,
					)) {
						headers[`Spb-${name}`] = header;
						for (const part of forwardedParts(header))
							forwardedValues.push(part);
					}
					break;
				case 'bodyText':
					forwardedBody = String(value);
					for (const part of forwardedParts(forwardedBody))
						forwardedValues.push(part);
					break;
				case 'bodyType':
					forwardedType = String(value);
					break;
			}
		}

		// Forwarded headers need forward_headers (or forward_headers_pure) set.
		// forward_headers_pure: false is the default, so it does not count.
		if (
			Object.keys(headers).some((name) => name.startsWith('Spb-')) &&
			query.forward_headers === undefined &&
			query.forward_headers_pure !== true
		) {
			query.forward_headers = true;
		}

		const request: ScrapingbeeRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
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
		if (forwardedBody !== undefined) {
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
			// Sent with fetch so ScrapingBee's cost and target-status headers come back too.
			const page = await makeScrapingbeePageRequest(ctx, request);
			const contentType = page.contentType;
			const type =
				(contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
			// `unknown` because the JSON comes from the scraped page or the extraction rules.
			let body: Record<string, unknown>;
			if (type === 'application/json' || type.endsWith('+json')) {
				const text = new TextDecoder().decode(page.bytes);
				try {
					body = { json: JSON.parse(text) };
				} catch {
					// json_response asks for ScrapingBee's own envelope: broken JSON there
					// is an error, not a page.
					if (String(query.json_response) === 'true') {
						throw new Error(
							`ScrapingBee ${id} sent a json_response answer that is not valid JSON`,
						);
					}
					body = { text };
				}
			} else if (
				type.startsWith('text/') ||
				type.endsWith('/xml') ||
				type.endsWith('+xml') ||
				type === 'application/javascript'
			) {
				body = { text: decodeText(page.bytes, contentType) };
			} else {
				body = {
					file: toFileOutput(page.bytes, contentType, {
						filename: fileNameFor(id, contentType),
					}),
				};
			}
			response = {
				contentType,
				...body,
				cost: headerNumber(page.headers.get('spb-cost')),
				initialStatusCode: headerNumber(
					page.headers.get('spb-initial-status-code'),
				),
				resolvedUrl: page.headers.get('spb-resolved-url'),
				autoCost: headerNumber(page.headers.get('spb-auto-cost')),
				requestId: page.headers.get('spb-request-id'),
			};
		} else {
			let result = await makeScrapingbeeRequest(ctx, request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a ScrapingBee answer.
			if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
				throw new Error(
					`ScrapingBee ${id} answered with an HTML page, not JSON`,
				);
			}
			if (result === undefined) {
				throw new Error(`ScrapingBee ${id} answered without a valid JSON body`);
			}
			response = result;
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getScrapingbeeOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`ScrapingBee ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold scraped pages, search results and prompts: log only which operation ran.
		await logEventFromContext(
			ctx,
			'scrapingbee.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as ScrapingbeeOperationOutputs[Id];
	};
}

import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { toFileOutput } from 'corsair/http';
import type { SpiderRequest } from '../client';
import { makeSpiderRequest } from '../client';
import type { SpiderContext } from '../index';
import {
	customerMapKeys,
	getSpiderInputSchema,
	getSpiderOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	spiderInputFields,
	spiderOperationFor,
} from './openapi-schema';
import type {
	SpiderOperationId,
	SpiderOperationInputs,
	SpiderOperationOutputs,
} from './operation-types';

export type SpiderOperationEndpoint<Id extends SpiderOperationId> =
	CorsairEndpoint<
		SpiderContext,
		SpiderOperationInputs[Id],
		SpiderOperationOutputs[Id]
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
										spiderInputFields(id)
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

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createSpiderOperation<Id extends SpiderOperationId>(
	id: Id,
): SpiderOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = spiderOperationFor(id);
		const parsedInput = getSpiderInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for spider ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = spiderInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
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
			}
		}
		// pages.fetch without a path fetches the site root (`/fetch/<domain>/`).
		if (
			operation.path.includes('{path}') &&
			pathParameters.path === undefined
		) {
			pathParameters.path = '';
		}

		const request: SpiderRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
			sensitive: [
				...customerMapKeys(operation.input, parsedInput.data),
				...cookieValues(parsedInput.data.cookies),
			],
		};
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		if (operation.request === 'json') {
			request.body = body;
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		const result: unknown = await makeSpiderRequest(ctx, request);
		// Core hands back a non-JSON body as a string; an HTML page there is a
		// proxy or login page, never a Spider answer.
		if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
			throw new Error(`Spider ${id} answered with an HTML page, not JSON`);
		}
		// Spider answers a url it can't parse with an empty 200 (live 2026-12-08).
		if (result === undefined || result === '') {
			throw new Error(
				`Spider ${id} answered without a valid JSON body (Spider sends an empty answer when it cannot parse the url)`,
			);
		}
		// A screenshot comes back as a file output, so a full-page image goes to
		// the host's file sink instead of the agent's context.
		const answer =
			id === 'screenshots.capture' ? withScreenshotFiles(result) : result;

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getSpiderOutputSchema(id).safeParse(answer);
		if (!parsedOutput.success) {
			throw new Error(
				`Spider ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold crawled pages, search results and screenshots: log only which operation ran.
		await logEventFromContext(
			ctx,
			'spider.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as SpiderOperationOutputs[Id];
	};
}

/** Each value in a Cookie header, scrubbed from errors like the whole header. */
// `unknown` because the field is read from the validated input by name.
function cookieValues(cookies: unknown): string[] {
	if (typeof cookies !== 'string') return [];
	const values: string[] = [];
	for (const pair of cookies.split(';')) {
		const mark = pair.indexOf('=');
		const value = (mark === -1 ? pair : pair.slice(mark + 1)).trim();
		if (value.length >= 2) values.push(value);
	}
	return values;
}

const BASE64 = /^[A-Za-z0-9+/_-]*={0,2}$/;

/** Spider's screenshot pages with each URL-safe base64 `content` swapped for `file`. */
// `unknown` because the response is untrusted until the output schema parses it.
export function withScreenshotFiles(result: unknown): unknown {
	if (!Array.isArray(result)) return result;
	return result.map((page) => {
		if (typeof page !== 'object' || page === null) return page;
		// `unknown` because each page field is checked by the output schema next.
		const { content, ...rest } = page as Record<string, unknown>;
		if (content === undefined || content === null || content === '') {
			return rest;
		}
		if (typeof content !== 'string' || !BASE64.test(content)) {
			throw new Error(
				'Spider screenshots.capture answered with content that is not base64 image data',
			);
		}
		const bytes = new Uint8Array(Buffer.from(content, 'base64'));
		return { ...rest, file: toFileOutput(bytes, imageType(bytes)) };
	});
}

/** The image type from its first bytes: PNG by default, JPEG or WebP through cdp_params. */
function imageType(bytes: Uint8Array): string {
	const head = String.fromCharCode(...bytes.subarray(0, 12));
	if (head.startsWith('\x89PNG')) return 'image/png';
	if (head.startsWith('\xff\xd8\xff')) return 'image/jpeg';
	if (head.startsWith('RIFF') && head.slice(8, 12) === 'WEBP')
		return 'image/webp';
	return 'application/octet-stream';
}

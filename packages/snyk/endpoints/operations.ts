import type { CorsairEndpoint } from 'corsair/core';
import { AuthMissingError, logEventFromContext } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import { toFileOutput } from 'corsair/http';
import {
	makeSnykAsyncRequest,
	SNYK_ASYNC_ROUTES,
	SnykUnexpectedAnswer,
} from '../async-answers';
import type { SnykRequest } from '../client';
import { makeSnykRequest, tryGetStoredKey } from '../client';
import type { SnykContext } from '../index';
import { makeSnykLinkPagedRequest, SNYK_LINK_PAGED } from '../link-paging';
import { withoutSnykSecrets } from '../secrets';
import type { SnykUploadFile } from '../upload-files';
import { snykUploadForm } from '../upload-files';
import type { SnykOperationDefinition } from './manifest';
import {
	customerMapKeys,
	getSnykInputSchema,
	getSnykOutputSchema,
	getSnykResponseBodySchema,
	listedValuesSent,
	maskedIssuePath,
	snykInputFields,
	snykOperationFor,
} from './openapi-schema';
import type {
	SnykOperationId,
	SnykOperationInputs,
	SnykOperationOutputs,
} from './operation-types';

export type SnykOperationEndpoint<Id extends SnykOperationId> = CorsairEndpoint<
	SnykContext,
	SnykOperationInputs[Id],
	SnykOperationOutputs[Id]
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
					? `${unknown} unknown field${unknown === 1 ? '' : 's'}${
							issue.path.length === 0 && mode === 'input'
								? `; this operation takes ${
										snykInputFields(id)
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
 * `snyk-findingsDocuments-get.zip`.
 */
export function fileNameFor(id: string, contentType?: string | null): string {
	const what = id
		.replace(/\./g, '-')
		.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const extension = EXTENSIONS[type];
	return `snyk-${what}${extension ? `.${extension}` : ''}`;
}

/**
 * The webhook secret new Snyk webhooks are signed with: the `webhookSecret`
 * option (default tenant only), else the account's stored webhook_signature.
 * webhooks.create sends it, so the secret never passes through the agent and
 * deliveries verify against it. The stored value is used whole (Y90).
 */
export async function storedWebhookSecret(
	ctx: SnykContext,
): Promise<string | undefined> {
	const fromOptions =
		(ctx.tenantId ?? 'default') === 'default'
			? ctx.options.webhookSecret
			: undefined;
	const secrets =
		fromOptions ||
		(await tryGetStoredKey(() => ctx.keys?.get_webhook_signature()));
	return secrets?.trim() ? secrets : undefined;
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
		throw new Error(`Snyk ${id} answered with a body that is not JSON`);
	}
}

/**
 * A download's body is usable when it isn't empty or an HTML page (a login
 * page, a proxy error), unless the route documents HTML.
 */
export function isUsableFile(
	operation: SnykOperationDefinition,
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

/** What a 2xx answer held, read from its bytes. */
type Answer =
	| { kind: 'empty' }
	| { kind: 'json'; value: unknown }
	| { kind: 'other'; why: string; value: string };

/**
 * A 2xx answer: nothing (or whitespace) is an empty answer, JSON is parsed,
 * and anything else is kept as text (cut to 2,000 characters) with what it
 * was. Core turns an empty body and JSON it can't read both into
 * `undefined`, so JSON routes are read as bytes to tell them apart.
 */
// `unknown` because the value is core's binary answer, a parsed body or text.
export function readAnswer(raw: unknown): Answer {
	if (raw === undefined || raw === null) return { kind: 'empty' };
	const text = isBinaryResponse(raw)
		? new TextDecoder().decode(raw.bytes)
		: typeof raw === 'string'
			? raw
			: undefined;
	if (text === undefined) return { kind: 'json', value: raw };
	if (text.trim().length === 0) return { kind: 'empty' };
	try {
		return { kind: 'json', value: JSON.parse(text) };
	} catch {
		return {
			kind: 'other',
			why: /^\s*<(!doctype|html)/i.test(text)
				? 'an HTML page, not JSON'
				: 'a body that is not JSON',
			value: text.slice(0, 2000),
		};
	}
}

/**
 * Y90: a write Snyk answered with a 2xx has landed. When its answer is not
 * the documented shape (a body where none is documented, an HTML page, text,
 * other fields), it comes back as it came, masked like any answer (Y110),
 * with a note: never as an error, which would invite the agent to send the
 * write again. Core hands back a success without its exact code, so the
 * status is `2xx`.
 */
export function landedWrite(
	id: string,
	why: string,
	// `unknown` because the answer is whatever Snyk sent.
	answer: unknown,
): { landed: true; status: '2xx'; note: string; answer: unknown } {
	return {
		landed: true,
		status: '2xx',
		note: `Snyk answered ${id} with a 2xx, so the write is done, but the answer was ${why}. Don't send it again: read the record to check it.`,
		answer: answer ?? null,
	};
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createSnykOperation<Id extends SnykOperationId>(
	id: Id,
): SnykOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = snykOperationFor(id);
		const parsedInput = getSnykInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for snyk ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = snykInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		// `unknown` because a raw body is a validated JSON value or a file.
		let rawBody: unknown;
		// Items of lists sent as one joined query value (`names=a,b`): Snyk can
		// quote one alone in an error, so each is scrubbed on its own.
		const joined: string[] = [];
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
				case 'query':
					query[field.wire] = queryValue(value, field.join);
					if (field.join !== undefined && Array.isArray(value)) {
						for (const item of value) {
							// Under 3 characters an item is a common word (Y49): kept.
							if (String(item).length >= 3) joined.push(String(item));
						}
					}
					break;
			}
		}

		// Every REST route needs its pinned version; v1 routes take none.
		if (operation.apiVersion) query.version = operation.apiVersion;

		const kept = listedValuesSent(operation.input, parsedInput.data);
		const request: SnykRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			// A route that may answer with no body is read as bytes: core turns
			// both an empty body and JSON it can't decode into `undefined`, and
			// only the second is an error.
			...(operation.emptyOk || operation.response === 'empty'
				? { responseType: 'binary' as const }
				: {}),
			sensitive: [
				...customerMapKeys(operation.input, parsedInput.data),
				...joined.filter((text) => !kept.includes(text)),
			],
			kept,
		};
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		if (id === 'webhooks.create') {
			const secret = await storedWebhookSecret(ctx);
			if (!secret) {
				throw new AuthMissingError(
					'snyk',
					'webhook_signature',
					'Snyk webhooks.create needs a webhook secret stored on the account (webhook_signature): new webhooks are signed with it and deliveries are verified against it.',
				);
			}
			body.secret = secret;
		}
		if (operation.request === 'json') {
			request.body = operation.bodyField ? rawBody : body;
			if (operation.bodyMediaType) request.mediaType = operation.bodyMediaType;
		} else if (operation.request === 'multipart') {
			// uploadRevisions.uploadFiles: one form part per file, named by its path.
			request.body = snykUploadForm(
				(valid.files ?? []) as readonly SnykUploadFile[],
			);
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		// Y90: a write answered with a 2xx has landed (landedWrite);
		// Y105: an empty 2xx is a success on every route.
		const write = operation.method !== 'GET';
		let unexpected: string | undefined;
		let emptyAnswer = false;
		// A body came back on a route that may answer without one.
		let bodyOnly = false;
		if (SNYK_ASYNC_ROUTES[id]) {
			// A redirect or Location answer (async-answers.ts): core would follow
			// the redirect or drop the header.
			try {
				response = await makeSnykAsyncRequest(ctx, request, id);
			} catch (error) {
				// A started search or import (a POST) has landed: an answer
				// without its Location comes back with a note (Y90).
				if (!(write && error instanceof SnykUnexpectedAnswer)) throw error;
				unexpected = error.why;
				response = error.answer;
			}
		} else if (operation.response === 'file') {
			request.responseType = 'binary';
			const binary = await makeSnykRequest(ctx, request);
			if (!isBinaryResponse(binary)) throw new Error('Snyk returned no file');
			if (!isUsableFile(operation, binary.bytes, binary.contentType)) {
				throw new Error(`Snyk ${id} answered without a file`);
			}
			response = toFileOutput(binary.bytes, binary.contentType, {
				filename: fileNameFor(id, binary.contentType),
			});
		} else if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer. A body
			// is still read: any body there (JSON or not) means the route did
			// something other than documented, so it throws instead of counting
			// as a success.
			const answer = readAnswer(await makeSnykRequest(ctx, request));
			if (answer.kind === 'empty') {
				emptyAnswer = true;
				response = { success: true };
			} else if (write) {
				unexpected =
					answer.kind === 'json'
						? 'a body, where the route is documented without one'
						: answer.why;
				response = answer.value;
			} else {
				throw new Error(
					`Snyk ${id} answered with a body; the route is documented without one`,
				);
			}
		} else {
			// `unknown` because the answer is validated by the output schema below.
			let result: unknown;
			if (SNYK_LINK_PAGED.has(id)) {
				// Its page numbers come only in the Link header.
				const page = await makeSnykLinkPagedRequest(ctx, request);
				result =
					typeof page.body === 'object' &&
					page.body !== null &&
					!Array.isArray(page.body)
						? { ...page.body, paging: page.pages }
						: page.body;
			} else {
				// Read as bytes, so an empty 2xx is told from a body that isn't JSON (Y105).
				request.responseType = 'binary';
				result = await makeSnykRequest(ctx, request);
			}
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a Snyk answer.
			const answer = readAnswer(result);
			if (answer.kind === 'empty') {
				emptyAnswer = true;
				response = { success: true };
			} else if (answer.kind === 'json') {
				bodyOnly = operation.emptyOk === true;
				response = answer.value;
			} else if (write) {
				unexpected = answer.why;
				response = answer.value;
			} else {
				throw new Error(`Snyk ${id} answered with ${answer.why}`);
			}
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = emptyAnswer
			? ({ success: true, data: response } as const)
			: (bodyOnly
					? getSnykResponseBodySchema(id)
					: getSnykOutputSchema(id)
				).safeParse(response);
		if (write && (unexpected !== undefined || !parsedOutput.success)) {
			await logEventFromContext(
				ctx,
				'snyk.operation',
				{ operationId: id, unexpectedAnswer: true },
				'completed',
			);
			// The write landed: its answer comes back masked, as it came (Y90, Y110).
			return landedWrite(
				id,
				unexpected ??
					(parsedOutput.success
						? 'not the documented shape'
						: `not the documented shape (${describeIssues(id, parsedOutput.error.issues, 'output', 3)})`),
				withoutSnykSecrets(id, response),
			) as unknown as SnykOperationOutputs[Id];
		}
		if (!parsedOutput.success) {
			throw new Error(
				`Snyk ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold vulnerability findings, repository names, user names and emails: log only which operation ran.
		await logEventFromContext(
			ctx,
			'snyk.operation',
			{ operationId: id },
			'completed',
		);
		// Stored credentials never leave in an answer (secrets.ts).
		return withoutSnykSecrets(
			id,
			parsedOutput.data,
		) as SnykOperationOutputs[Id];
	};
}

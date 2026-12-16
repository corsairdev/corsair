import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import { toFileOutput } from 'corsair/http';
import type { SeRankingRequest } from '../client';
import { makeSeRankingRequest } from '../client';
import type { SeRankingContext } from '../index';
import type { SeRankingOperationDefinition } from './manifest';
import {
	customerMapKeys,
	getSeRankingInputSchema,
	getSeRankingOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	serankingInputFields,
	serankingOperationFor,
} from './openapi-schema';
import type {
	SeRankingOperationId,
	SeRankingOperationInputs,
	SeRankingOperationOutputs,
} from './operation-types';

export type SeRankingOperationEndpoint<Id extends SeRankingOperationId> =
	CorsairEndpoint<
		SeRankingContext,
		SeRankingOperationInputs[Id],
		SeRankingOperationOutputs[Id]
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
										serankingInputFields(id)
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
 * `seranking-serp-get-html.png`.
 */
export function fileNameFor(id: string, contentType?: string | null): string {
	const what = id
		.replace(/\./g, '-')
		.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const extension = EXTENSIONS[type];
	return `seranking-${what}${extension ? `.${extension}` : ''}`;
}

/**
 * A download's body is usable when it isn't empty or an HTML page (a login
 * page, a proxy error), unless the route documents HTML.
 */
export function isUsableFile(
	operation: SeRankingOperationDefinition,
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

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createSeRankingOperation<Id extends SeRankingOperationId>(
	id: Id,
): SeRankingOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = serankingOperationFor(id);
		const parsedInput = getSeRankingInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for seranking ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const conflict = inputConflict(id, valid);
		if (conflict) {
			throw new Error(`Invalid input for seranking ${id}: ${conflict}`);
		}
		const fields = serankingInputFields(id);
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
				case 'query':
					query[field.wire] = queryValue(value, field.join);
					break;
			}
		}

		const request: SeRankingRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
			sensitive: customerMapKeys(operation.input, parsedInput.data),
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
		let response: unknown;
		if (operation.response === 'file') {
			request.responseType = 'binary';
			const binary = await makeSeRankingRequest(ctx, request);
			if (!isBinaryResponse(binary))
				throw new Error('SE Ranking returned no file');
			if (!isUsableFile(operation, binary.bytes, binary.contentType)) {
				throw new Error(`SE Ranking ${id} answered without a file`);
			}
			// A JSON status (a task still running) or an empty body is not the
			// archive, whatever its content type says.
			if (!isZipArchive(binary.bytes)) {
				throw new Error(
					`SE Ranking ${id} answered without a ZIP archive; check the task with serp.getResults`,
				);
			}
			response = toFileOutput(binary.bytes, binary.contentType, {
				filename: fileNameFor(id, binary.contentType),
			});
		} else {
			let result = await makeSeRankingRequest(ctx, request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a SE Ranking answer.
			if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
				throw new Error(
					`SE Ranking ${id} answered with an HTML page, not JSON`,
				);
			}
			if (result === undefined) {
				throw new Error(`SE Ranking ${id} answered without a valid JSON body`);
			}
			// An audit's settings carry the audited site's HTTP-auth password when one
			// was set in SE Ranking's app; it never goes back to the caller.
			response =
				id === 'audits.getHistory' ? withoutSitePassword(result) : result;
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getSeRankingOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`SE Ranking ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold SEO data: backlinks, domain traffic, keywords, SERPs, site audits and AI search visibility: log only which operation ran.
		await logEventFromContext(
			ctx,
			'seranking.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as SeRankingOperationOutputs[Id];
	};
}

const REDACTED_PASSWORD = '[REDACTED]';

/** An audit snapshot with `settings.password` replaced when it is set. */
// `unknown` because the response is untrusted until the output schema parses it.
export function withoutSitePassword(result: unknown): unknown {
	if (typeof result !== 'object' || result === null || Array.isArray(result)) {
		return result;
	}
	// `unknown` because each field is checked by the output schema next.
	const snapshot = result as Record<string, unknown>;
	const settings = snapshot.settings;
	if (typeof settings !== 'object' || settings === null) return result;
	// `unknown` because the settings fields are provider JSON.
	const { password, ...rest } = settings as Record<string, unknown>;
	if (password === undefined || password === null || password === '') {
		return result;
	}
	return { ...snapshot, settings: { ...rest, password: REDACTED_PASSWORD } };
}

/** Selectors SE Ranking documents as mutually exclusive: both would run one lookup. */
const EXACTLY_ONE: Readonly<Record<string, readonly string[]>> = {
	'domain.listKeywords': ['domain', 'url'],
	'domain.compareKeywords': ['domain', 'url'],
	'domain.listPaidAds': ['keyword', 'domain'],
};

/** Fields the plugin requires as a pair: SE Ranking answers a lone year with current rankings. */
const TOGETHER: Readonly<Record<string, readonly string[]>> = {
	'domain.listKeywords': ['year', 'month'],
};

/** Why an input breaks a rule the schema can't express, or undefined. */
// `unknown` because each field was just validated by the operation's schema.
export function inputConflict(
	id: string,
	input: Record<string, unknown>,
): string | undefined {
	const given = (name: string) =>
		input[name] !== undefined && input[name] !== null;
	const one = EXACTLY_ONE[id];
	if (one && one.filter(given).length !== 1) {
		return `pass exactly one of ${one.join(' and ')}`;
	}
	const pair = TOGETHER[id];
	if (pair && pair.filter(given).length === 1) {
		return `pass ${pair.join(' and ')} together, or neither`;
	}
	return undefined;
}

/** A ZIP archive starts with a local file header, or is an empty archive's end record. */
export function isZipArchive(bytes: Uint8Array): boolean {
	if (bytes.byteLength < 4 || bytes[0] !== 0x50 || bytes[1] !== 0x4b) {
		return false;
	}
	return (
		(bytes[2] === 0x03 && bytes[3] === 0x04) ||
		(bytes[2] === 0x05 && bytes[3] === 0x06)
	);
}

import type { CorsairEndpoint } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import { toFileOutput } from 'corsair/http';
import type { LeewouRequest } from '../client';
import { makeLeewouRequest } from '../client';
import type { LeewouContext } from '../index';
import {
	getLeewouInputSchema,
	getLeewouOutputSchema,
	leewouInputFields,
	leewouOperationFor,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	LeewouOperationId,
	LeewouOperationInputs,
	LeewouOperationOutputs,
} from './operation-types';

export type LeewouOperationEndpoint<Id extends LeewouOperationId> =
	CorsairEndpoint<
		LeewouContext,
		LeewouOperationInputs[Id],
		LeewouOperationOutputs[Id]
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
										leewouInputFields(id)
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

const EXPORT_CSV = 'text/csv';
const EXPORT_XLSX =
	'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
const REPORT_PDF = 'application/pdf';

function fileExtension(
	contentType: string | null | undefined,
): string | undefined {
	const type = contentType?.split(';')[0]?.trim().toLowerCase();
	if (type === EXPORT_CSV) return 'csv';
	if (type === EXPORT_XLSX) return 'xlsx';
	if (type === REPORT_PDF) return 'pdf';
	return undefined;
}

function isUsableFile(
	id: string,
	bytes: Uint8Array,
	extension: string | undefined,
): boolean {
	const head = new TextDecoder().decode(bytes.subarray(0, 1024)).trimStart();
	if (id === 'creators.downloadReport')
		return extension === 'pdf' && head.startsWith('%PDF-');
	if (extension === 'xlsx') return bytes[0] === 0x50 && bytes[1] === 0x4b;
	return extension === 'csv' && !head.startsWith('<');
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
export function createLeewouOperation<Id extends LeewouOperationId>(
	id: Id,
): LeewouOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = leewouOperationFor(id);
		const parsedInput = getLeewouInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for leewou ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = leewouInputFields(id);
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

		const request: LeewouRequest = {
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

		if (id === 'creators.getReport') headers.Prefer = 'respond-async';
		let response: unknown;
		if (operation.response === 'file') {
			request.responseType = 'binary';
			headers.Accept =
				id === 'creators.downloadReport'
					? REPORT_PDF
					: `${EXPORT_CSV}, ${EXPORT_XLSX}`;
			const binary = await makeLeewouRequest(ctx, request);
			if (!isBinaryResponse(binary)) throw new Error('Leewou returned no file');
			const extension = fileExtension(binary.contentType);
			if (!isUsableFile(id, binary.bytes, extension)) {
				throw new Error(`Leewou ${id} answered without a file`);
			}
			response = toFileOutput(binary.bytes, binary.contentType, {
				filename: `leewou-${id === 'creators.downloadReport' ? 'creator-report' : 'creator-export'}.${extension}`,
			});
		} else {
			const result = await makeLeewouRequest(ctx, request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a Leewou answer.
			if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
				throw new Error(`Leewou ${id} answered with an HTML page, not JSON`);
			}
			if (result === undefined) {
				throw new Error(`Leewou ${id} answered without a valid JSON body`);
			}
			response = result;
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getLeewouOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`Leewou ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		return parsedOutput.data as LeewouOperationOutputs[Id];
	};
}

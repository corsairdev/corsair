import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import { toFileOutput } from 'corsair/http';
import type { PendoRequest } from '../client';
import { makePendoRequest } from '../client';
import type { PendoContext } from '../index';
import { maskPendoOutput } from '../privacy';
import {
	getPendoInputSchema,
	getPendoOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	pendoInputFields,
	pendoOperationFor,
} from './openapi-schema';
import type {
	PendoOperationId,
	PendoOperationInputs,
	PendoOperationOutputs,
} from './operation-types';

export type PendoOperationEndpoint<Id extends PendoOperationId> =
	CorsairEndpoint<
		PendoContext,
		PendoOperationInputs[Id],
		PendoOperationOutputs[Id]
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
										pendoInputFields(id)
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
	'text/csv': 'csv',
	'application/xml': 'xml',
	'text/xml': 'xml',
};

/**
 * What to call a downloaded file, from the operation and the content type:
 * `pendo-reports-download-csv.csv`.
 */
export function fileNameFor(id: string, contentType?: string | null): string {
	const what = id
		.replace(/\./g, '-')
		.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const extension = EXTENSIONS[type];
	return `pendo-${what}${extension ? `.${extension}` : ''}`;
}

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
	return value;
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createPendoOperation<Id extends PendoOperationId>(
	id: Id,
): PendoOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = pendoOperationFor(id);
		const parsedInput = getPendoInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for pendo ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = pendoInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
		// `unknown` because a raw body is a validated JSON value or an XML document.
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

		const request: PendoRequest = {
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
		if (
			id === 'segments.update' &&
			valid.name === undefined &&
			valid.visitors === undefined
		) {
			throw new Error(
				'Provide a Pendo segment name or replacement visitor list',
			);
		}
		if (
			id === 'segmentVisitors.patch' &&
			(valid.patch as Array<{ value: string[] }>).reduce(
				(total, operation) => total + operation.value.length,
				0,
			) > 1000
		) {
			throw new Error(
				'A Pendo segment patch can include up to 1000 visitor IDs',
			);
		}
		if (
			id === 'metadata.setValues' &&
			(rawBody as Array<Record<string, unknown>>).some(
				(entry) =>
					!Object.hasOwn(
						entry,
						pathParameters.kind === 'visitor' ? 'visitorId' : 'accountId',
					),
			)
		)
			throw new Error(
				'Each metadata entry must use the ID field for the selected Pendo kind',
			);
		if (headers['x-pendo-base64-encoded-params'] === 'true') {
			const identifier =
				pathParameters.visitorId ??
				pathParameters.accountId ??
				pathParameters.id;
			if (!identifier || !/^b64_[A-Za-z0-9_-]+={0,2}$/.test(identifier)) {
				throw new Error(
					'Pendo base64 identifiers require the b64_ prefix and URL-safe base64',
				);
			}
		}
		if (operation.request === 'json')
			request.body = operation.bodyField ? rawBody : body;
		if (operation.request === 'xml') {
			request.xml = true;
			request.body = rawBody;
		}
		if (operation.response === 'file') {
			request.responseType = 'binary';
			if (operation.fileTypes?.length === 1)
				request.defaultFileType = operation.fileTypes[0];
		}
		if (operation.response === 'text') request.responseType = 'text';
		const { body: result, status } = await makePendoRequest(ctx, request);
		let response: unknown;
		if (operation.response === 'file') {
			if (!isBinaryResponse(result) || !result.bytes.length) {
				throw new Error(`Pendo ${id} answered without a file`);
			}
			response = toFileOutput(result.bytes, result.contentType, {
				filename: fileNameFor(id, result.contentType),
			});
		} else if (operation.response === 'empty' || result === undefined) {
			response = {
				success: true,
				status,
				...(result === undefined
					? {}
					: { body: maskPendoOutput(result, ctx.key) }),
			};
		} else {
			const safe = maskPendoOutput(result, ctx.key);
			response =
				operation.method !== 'GET' &&
				!getPendoOutputSchema(id).safeParse(safe).success
					? { success: true, status, body: safe }
					: safe;
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getPendoOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`Pendo ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold visitor metadata and product analytics: log only which operation ran.
		if (ctx.database)
			await logEventFromContext(
				ctx,
				'pendo.operation',
				{ operationId: id },
				'completed',
			);
		return parsedOutput.data as PendoOperationOutputs[Id];
	};
}

import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import { toFileOutput } from 'corsair/http';
import type { ClarifyRequest } from '../client';
import { makeClarifyRequest } from '../client';
import type { ClarifyContext } from '../index';
import type { ClarifyOperationDefinition } from './manifest';
import {
	clarifyInputFields,
	clarifyOperationFor,
	getClarifyDocumentOutputSchema,
	getClarifyInputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	ClarifyOperationId,
	ClarifyOperationInputs,
	ClarifyOperationOutputs,
} from './operation-types';

export type ClarifyOperationEndpoint<Id extends ClarifyOperationId> =
	CorsairEndpoint<
		ClarifyContext,
		ClarifyOperationInputs[Id],
		ClarifyOperationOutputs[Id]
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
										clarifyInputFields(id)
											.map((field) => field.name)
											.join(', ') || 'no fields'
									}`
								: ''
						}`
					: (issue.code ?? 'invalid value').replaceAll('_', ' ');
			return `${where}: ${message}`;
		})
		.join('; ');
}

/** File extensions for the content types downloads come back as. */
const EXTENSIONS: Record<string, string> = { 'text/csv': 'csv' };

/**
 * What to call a downloaded file, from the operation and the content type:
 * `clarify-lists-export-rows.csv`.
 */
export function fileNameFor(id: string, contentType?: string | null): string {
	const what = id
		.replace(/\./g, '-')
		.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const extension = EXTENSIONS[type];
	return `clarify-${what}${extension ? `.${extension}` : ''}`;
}

/**
 * A download's body is usable when it isn't empty or an HTML page (a login
 * page, a proxy error), unless the route documents HTML.
 */
export function isUsableFile(
	operation: ClarifyOperationDefinition,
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

const commaSeparatedFilters: Readonly<Record<string, string[]>> = {
	'campaigns.listRecipients': ['event', 'exit_reason'],
	'lists.list': ['id'],
	'lists.listWorkspace': ['entity'],
};

function filterQuery(value: unknown, fields: string[] | undefined): unknown {
	if (
		!fields ||
		typeof value !== 'object' ||
		value === null ||
		Array.isArray(value)
	)
		return value;
	return Object.fromEntries(
		Object.entries(value).map(([field, item]) => [
			field,
			fields.includes(field) && Array.isArray(item) ? item.join(',') : item,
		]),
	);
}

const recordWrites = new Set([
	'records.create',
	'records.createMany',
	'records.update',
	'records.updateMany',
]);
const readonlyPosts = new Set(['query.run', 'lists.exportRows']);

// Record write metadata carries arbitrary per-field merge strategies.
function defaultRecordWriteMeta(input: Record<string, unknown>) {
	const { meta } = input;
	if (
		meta !== undefined &&
		(typeof meta !== 'object' || meta === null || Array.isArray(meta))
	)
		return input;
	const options = (meta ?? {}) as Record<string, unknown>;
	return {
		...input,
		meta: {
			...options,
			autofill: options.autofill === undefined ? false : options.autofill,
			triggers: options.triggers === undefined ? false : options.triggers,
		},
	};
}

// Provider JSON is checked by the operation schema before preserving user data.
function hideSecrets(
	value: unknown,
	preserveFields = false,
	queryRoot = false,
	depth = 0,
): unknown {
	if (depth > 64) return '[REDACTED]';
	if (Array.isArray(value))
		return value.map((item) =>
			hideSecrets(item, preserveFields, false, depth + 1),
		);
	if (typeof value !== 'object' || value === null) return value;
	const resource =
		preserveFields &&
		'type' in value &&
		typeof value.type === 'string' &&
		'id' in value &&
		typeof value.id === 'string';
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([name]) =>
					!/^(?:api[_-]?key|authorization|password|secret|(?:access|refresh)[_-]?token|(?:client|workflow)[_-]secret)$/i.test(
						name,
					),
			)
			.map(([name, child]) => [
				name,
				(queryRoot && name === 'data') || (resource && name === 'attributes')
					? child
					: hideSecrets(child, preserveFields, false, depth + 1),
			]),
	);
}

function matchRecordTarget(
	data: unknown,
	object: string | undefined,
	key: string | undefined,
) {
	const records = Array.isArray(data) ? data : [data];
	for (const record of records) {
		if (
			typeof record !== 'object' ||
			record === null ||
			!('type' in record) ||
			record.type !== object
		) {
			throw new Error('Clarify record type must match the object parameter');
		}
		if (key && (!('id' in record) || record.id !== key)) {
			throw new Error('Clarify record ID must match the path ID');
		}
	}
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createClarifyOperation<Id extends ClarifyOperationId>(
	id: Id,
): ClarifyOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = clarifyOperationFor(id);
		const parsedInput = getClarifyInputSchema(id).safeParse(
			recordWrites.has(id)
				? defaultRecordWriteMeta(input ?? {})
				: (input ?? {}),
		);
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for clarify ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = clarifyInputFields(id);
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
					query[field.wire] =
						field.wire === 'filter'
							? filterQuery(value, commaSeparatedFilters[id])
							: queryValue(value, field.join);
					break;
			}
		}

		const request: ClarifyRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
			responseType: 'binary',
			readOnly: readonlyPosts.has(id),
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
			recordWrites.has(id) ||
			id === 'resources.create' ||
			id === 'records.merge'
		) {
			matchRecordTarget(
				body.data,
				pathParameters.object,
				id === 'records.update' ? pathParameters.id : undefined,
			);
		}
		if (operation.request === 'json') {
			request.body =
				id === 'schemas.createFields'
					? body.fields
					: operation.bodyField
						? rawBody
						: body;
		}

		const binary = await makeClarifyRequest(ctx, request);
		if (!isBinaryResponse(binary))
			throw new Error('Clarify returned an unexpected transport response');
		const isRead = operation.method === 'GET' || request.readOnly;
		let response: unknown;
		if (operation.response === 'file') {
			if (!isUsableFile(operation, binary.bytes, binary.contentType)) {
				throw new Error(`Clarify ${id} answered without a file`);
			}
			response = toFileOutput(binary.bytes, binary.contentType, {
				filename: fileNameFor(id, binary.contentType),
			});
		} else {
			const text = new TextDecoder().decode(binary.bytes).trim();
			if (!text || operation.response === 'empty') response = { success: true };
			else {
				let payload: unknown;
				try {
					payload = JSON.parse(text);
				} catch {
					if (isRead)
						throw new Error(`Clarify ${id} answered without a valid JSON body`);
					response = { success: true };
				}
				if (response === undefined) {
					const parsed = getClarifyDocumentOutputSchema(id).safeParse(payload);
					if (
						parsed.success &&
						typeof parsed.data === 'object' &&
						parsed.data !== null
					)
						response = hideSecrets(parsed.data, true, id === 'query.run');
					else if (!isRead) {
						const sanitized = hideSecrets(payload);
						response = {
							success: true,
							...(typeof sanitized === 'object' && sanitized !== null
								? { rawResponse: sanitized }
								: {}),
						};
					} else
						throw new Error(
							`Clarify ${id} response did not match its documented schema` +
								(!parsed.success
									? `: ${describeIssues(id, parsed.error.issues, 'output', 3)}`
									: ''),
						);
				}
			}
		}

		// Inputs and results hold CRM and workspace records: log only which operation ran.
		await logEventFromContext(
			ctx,
			'clarify.operation',
			{ operationId: id },
			'completed',
		);
		return response as ClarifyOperationOutputs[Id];
	};
}

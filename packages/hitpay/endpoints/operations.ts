import type { CorsairEndpoint } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import type { HitPayRequest } from '../client';
import { HITPAY_UPLOAD_MAX_BYTES, makeHitPayRequest } from '../client';
import type { HitPayContext } from '../index';
import { protectHitPayOutput } from '../privacy';
import type {
	HitPayOpenApiSchema,
	HitPayOperationDefinition,
} from './manifest';
import { hitpayDefinitions } from './manifest';
import {
	getHitPayInputSchema,
	getHitPayOutputSchema,
	hitpayInputFields,
	hitpayOperationFor,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	HitPayOperationId,
	HitPayOperationInputs,
	HitPayOperationOutputs,
} from './operation-types';

export type HitPayOperationEndpoint<Id extends HitPayOperationId> =
	CorsairEndpoint<
		HitPayContext,
		HitPayOperationInputs[Id],
		HitPayOperationOutputs[Id]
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
										hitpayInputFields(id)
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

// Multipart objects that contain files use HitPay's bracket notation.
function schemaRecord(value: unknown): HitPayOpenApiSchema {
	return value !== null && typeof value === 'object' && !Array.isArray(value)
		? (value as HitPayOpenApiSchema)
		: {};
}

function fields(schema: HitPayOpenApiSchema): HitPayOpenApiSchema {
	return schemaRecord(schema.properties);
}

function resolvedSchema(schema: HitPayOpenApiSchema): HitPayOpenApiSchema {
	return typeof schema.$ref === 'string' &&
		Object.hasOwn(hitpayDefinitions, schema.$ref)
		? (hitpayDefinitions[schema.$ref] ?? {})
		: schema;
}

function hasFile(schema: HitPayOpenApiSchema): boolean {
	const value = resolvedSchema(schema);
	return (
		value.format === 'binary' ||
		(value.items !== undefined && hasFile(schemaRecord(value.items))) ||
		Object.values(fields(value)).some((field) => hasFile(schemaRecord(field)))
	);
}

async function appendPart(
	form: FormData,
	name: string,
	value: unknown,
	schema: HitPayOpenApiSchema,
	maxBytes: number,
	nested = false,
): Promise<void> {
	if (value === undefined || value === null) return;
	const contract = resolvedSchema(schema);
	if (contract.format === 'binary') {
		const { file, filename } = await resolveFileInput(value as FileInput, {
			maxBytes,
			fallbackName: 'file',
		});
		form.append(name, file, filename);
		return;
	}
	if (Array.isArray(value)) {
		const itemSchema = schemaRecord(contract.items);
		const indexed =
			nested || (itemSchema.format !== 'binary' && hasFile(itemSchema));
		for (const [index, item] of value.entries()) {
			await appendPart(
				form,
				indexed ? `${name}[${index}]` : name,
				item,
				itemSchema,
				maxBytes,
				indexed,
			);
		}
		return;
	}
	if (typeof value === 'object' && (nested || hasFile(contract))) {
		const properties = fields(contract);
		for (const [key, item] of Object.entries(value)) {
			await appendPart(
				form,
				`${name}[${key}]`,
				item,
				schemaRecord(properties[key]),
				maxBytes,
				true,
			);
		}
		return;
	}
	form.append(
		name,
		typeof value === 'object' ? JSON.stringify(value) : String(value),
	);
}

async function buildForm(
	operation: HitPayOperationDefinition,
	body: Record<string, unknown>,
	wire: (name: string) => string,
): Promise<FormData> {
	const form = new FormData();
	const properties = fields(operation.input);
	const maxBytes = operation.maxUploadBytes ?? HITPAY_UPLOAD_MAX_BYTES;
	for (const [name, value] of Object.entries(body)) {
		await appendPart(
			form,
			wire(name),
			value,
			schemaRecord(properties[name]),
			maxBytes,
		);
	}
	return form;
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
export function createHitPayOperation<Id extends HitPayOperationId>(
	id: Id,
): HitPayOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = hitpayOperationFor(id);
		const parsedInput = getHitPayInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for hitpay ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = hitpayInputFields(id);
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

		const request: HitPayRequest = {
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
		} else if (operation.request === 'multipart') {
			request.body = await buildForm(operation, valid, wire);
		}

		const { status, body: received } = await makeHitPayRequest(ctx, request);
		const sanitized =
			typeof received === 'string' ? undefined : protectHitPayOutput(received);
		const completed = {
			success: true as const,
			status,
			...(sanitized === undefined ? {} : { body: sanitized }),
		};
		if (received === undefined || operation.response === 'empty') {
			return completed as HitPayOperationOutputs[Id];
		}
		const parsed = getHitPayOutputSchema(id).safeParse(sanitized);
		if (parsed.success) return parsed.data as HitPayOperationOutputs[Id];
		if (operation.method !== 'GET')
			return completed as HitPayOperationOutputs[Id];
		throw new Error(
			`HitPay ${id} response did not match its documented schema: ${describeIssues(id, parsed.error.issues, 'output', 3)}`,
		);
	};
}

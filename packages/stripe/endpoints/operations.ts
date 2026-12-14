import type { CorsairEndpoint } from 'corsair/core';
import { asRecord, logEventFromContext } from 'corsair/core';
import type { BinaryResponse, FileInput } from 'corsair/http';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import { makeStripeApiRequest } from '../client';
import type { StripeContext } from '../index';
import type {
	StripeOperationId,
	StripeOperationInputs,
	StripeOperationOutputs,
} from './generated/operation-types';
import type { StripeOperation } from './manifest';
import { stripeOperation } from './manifest';
import { inputSchema, outputSchema } from './openapi-schema';

export type StripeOperationEndpoint<Id extends StripeOperationId> =
	CorsairEndpoint<
		StripeContext,
		StripeOperationInputs[Id],
		StripeOperationOutputs[Id]
	>;

/** Stripe takes uploads up to 32 MB (files.create). */
const MAX_UPLOAD_BYTES = 32 * 1024 * 1024;

/**
 * Stripe ids never hold a slash. Each value is encoded, and `.`, `..` and
 * empty values are refused, so a value can't reach a route other than the one
 * whose permission was checked.
 */
export function encodeStripePathValue(name: string, raw: unknown): string {
	const value = String(raw);
	if (value === '') throw new Error(`Empty Stripe path value: ${name}`);
	if (value === '.' || value === '..') {
		throw new Error(`Invalid Stripe path value: ${name}`);
	}
	return encodeURIComponent(value);
}

/** Nested values as separate fields: `file_link_data[metadata][source]`. */
function appendFields(form: FormData, name: string, value: unknown) {
	if (value === undefined || value === null) return;
	if (Array.isArray(value)) {
		value.forEach((item, index) =>
			appendFields(form, `${name}[${index}]`, item),
		);
	} else if (typeof value === 'object') {
		for (const [key, inner] of Object.entries(value)) {
			appendFields(form, `${name}[${key}]`, inner);
		}
	} else {
		form.append(name, String(value));
	}
}

async function uploadForm(fields: Record<string, unknown>): Promise<FormData> {
	const form = new FormData();
	for (const [name, value] of Object.entries(fields)) {
		if (value === undefined) continue;
		if (name === 'file') {
			const file = await resolveFileInput(value as FileInput, {
				maxBytes: MAX_UPLOAD_BYTES,
			});
			form.set(
				'file',
				new Blob([Uint8Array.from(file.bytes)], {
					type: file.contentType || 'application/octet-stream',
				}),
				file.filename,
			);
		} else {
			appendFields(form, name, value);
		}
	}
	return form;
}

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
	keys?: readonly string[];
	errors?: readonly (readonly Issue[])[];
};

/** For a value that fits no variant, the issues of the variant it came closest to. */
function closestIssues(issue: Issue): Issue[] {
	const [closest] = [...(issue.errors ?? [])].sort(
		(a, b) => a.length - b.length,
	);
	if (issue.code !== 'invalid_union' || !closest?.length) return [issue];
	return closest
		.flatMap(closestIssues)
		.map((inner) => ({ ...inner, path: [...issue.path, ...inner.path] }));
}

/** A field name or list index; anything else is a caller's own key. */
const NAMED_SEGMENT = /^(?:\d+|[a-z][a-z0-9_]*)$/;

/**
 * Where an issue is, without the caller's own keys: a path stops at a
 * `metadata` map or at the first key that isn't a field name, since those
 * keys can hold personal details (`metadata.jane@example.com`).
 */
export function issueLocation(path: readonly PropertyKey[]): string {
	const kept: string[] = [];
	for (const segment of path) {
		const text = String(segment);
		if (!NAMED_SEGMENT.test(text)) break;
		kept.push(text);
		if (text === 'metadata') break;
	}
	return kept.join('.') || 'input';
}

/**
 * The fields that failed and what the operation takes instead. Zod's messages
 * name what was expected rather than the value sent, and issueLocation leaves
 * out the caller's own keys, so no input is quoted.
 */
export function describeIssues(id: string, issues: readonly Issue[]): string {
	return issues
		.flatMap(closestIssues)
		.slice(0, 5)
		.map((issue) => {
			const where = issueLocation(issue.path);
			if (issue.code === 'unrecognized_keys' && issue.path.length) {
				// Zod's message names the keys, which are the caller's own.
				const count = issue.keys?.length ?? 1;
				return `${where}: ${count} unknown field${count === 1 ? '' : 's'}`;
			}
			if (issue.code !== 'unrecognized_keys') {
				return `${where}: ${issue.message}`;
			}
			const accepted = stripeOperation(id).fields.map(([field]) => field);
			const count = issue.keys?.length ?? 1;
			return `${count} unknown field${count === 1 ? '' : 's'}; ${id} takes ${accepted.join(', ') || 'no fields'}`;
		})
		.join('; ');
}

/**
 * The hand-written operations keep these objects in the plugin's tables; the
 * generated calls that return the same objects keep them there too.
 */
const PERSISTED: Record<
	string,
	'customers' | 'charges' | 'coupons' | 'paymentIntents' | 'prices'
> = {
	'customers.update': 'customers',
	'customers.search': 'customers',
	'charges.capture': 'charges',
	'charges.search': 'charges',
	'coupons.get': 'coupons',
	'coupons.update': 'coupons',
	'paymentIntents.cancel': 'paymentIntents',
	'paymentIntents.capture': 'paymentIntents',
	'paymentIntents.confirm': 'paymentIntents',
	'paymentIntents.search': 'paymentIntents',
	'prices.get': 'prices',
	'prices.update': 'prices',
	'prices.search': 'prices',
};

async function persist(ctx: StripeContext, id: string, response: unknown) {
	const entity = PERSISTED[id];
	const table = entity && ctx.db[entity];
	if (!table) return;
	const record = asRecord(response);
	// Lists and searches return `{ data: [...] }`.
	const items = Array.isArray(record?.data) ? record.data : [response];
	// One row that fails to save doesn't stop the rest of the page.
	for (const item of items) {
		const object = asRecord(item);
		if (!object || typeof object.id !== 'string') continue;
		try {
			await table.upsertByEntityId(object.id, {
				...object,
				createdAt:
					typeof object.created === 'number'
						? new Date(object.created * 1000)
						: undefined,
			} as never);
		} catch (error) {
			console.warn(`Failed to save a result of stripe.${id}:`, error);
		}
	}
}

async function send(
	ctx: StripeContext,
	operation: StripeOperation,
	input: Record<string, unknown>,
): Promise<unknown> {
	const query: Record<string, unknown> = {};
	const body: Record<string, unknown> = {};
	let path = operation.path;
	for (const [field, location, wire] of operation.fields) {
		const value = input[field];
		if (value === undefined) continue;
		if (location === 'path') {
			path = path.replace(`{${wire}}`, encodeStripePathValue(wire, value));
		} else if (location === 'query') {
			query[wire] = value;
		} else {
			body[wire] = value;
		}
	}
	const result = await makeStripeApiRequest<unknown>(ctx.key, {
		method: operation.method as 'GET' | 'POST' | 'DELETE',
		path,
		query,
		...(operation.request === 'form' ? { body } : {}),
		...(operation.request === 'multipart'
			? { body: await uploadForm(body) }
			: {}),
		host: operation.host,
		...(operation.response === 'file'
			? { responseType: 'binary' as const }
			: {}),
	});
	if (operation.response === 'file') {
		const binary = result as BinaryResponse;
		return toFileOutput(binary.bytes, binary.contentType);
	}
	return result;
}

export function createStripeOperation<Id extends StripeOperationId>(
	id: Id,
): StripeOperationEndpoint<Id> {
	return async (ctx, input) => {
		const validated = inputSchema(id).safeParse(input ?? {});
		if (!validated.success) {
			throw new Error(
				`Invalid Stripe request for ${id}: ${describeIssues(id, validated.error.issues)}`,
			);
		}
		const fields = asRecord(validated.data) ?? {};
		const operation = stripeOperation(id);
		const result = await send(ctx, operation, fields);
		const parsed = outputSchema(id).safeParse(result);
		if (!parsed.success) {
			// The spec and live responses drift, and a write has already landed:
			// return what Stripe sent and say what differed.
			console.warn(
				`Unexpected Stripe response for ${id}: ${describeIssues(id, parsed.error.issues)}`,
			);
		}
		const response = parsed.success ? parsed.data : result;
		// Only a response that matched its schema goes into the tables.
		if (parsed.success) await persist(ctx, id, response);
		// Inputs hold customer and payment details: log the operation and ids only.
		if (ctx.database) {
			const ids = Object.fromEntries(
				operation.fields
					.filter(([, location]) => location === 'path')
					.map(([field]) => [field, fields[field]]),
			);
			await logEventFromContext(
				ctx,
				`stripe.${id}`,
				{ operationId: id, ...ids },
				'completed',
			);
		}
		return response as StripeOperationOutputs[Id];
	};
}

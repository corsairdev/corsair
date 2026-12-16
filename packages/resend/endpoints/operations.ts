import type { CorsairEndpoint } from 'corsair/core';
import { asRecord, logEventFromContext } from 'corsair/core';
import type { ApiRequestOptions, FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import { sendResendRequest } from '../client';
import type { ResendContext } from '../index';
import type {
	ResendOperationId,
	ResendOperationInputs,
	ResendOperationOutputs,
} from './generated/operation-types';
import type { ResendOperation } from './manifest';
import { resendOperation } from './manifest';
import { inputSchema, outputSchema } from './openapi-schema';

export type ResendOperationEndpoint<Id extends ResendOperationId> =
	CorsairEndpoint<
		ResendContext,
		ResendOperationInputs[Id],
		ResendOperationOutputs[Id]
	>;

/** Resend takes contact import files up to 50 MB. */
const MAX_UPLOAD_BYTES = 50 * 1024 * 1024;

/**
 * Each path value fills exactly one path segment, so `../api-keys` can't reach
 * a route other than the one whose permission was checked. Contacts,
 * suppressions and inboxes take an id or an email address here; the address
 * is encoded like any other value.
 */
export function encodeResendPathValue(name: string, raw: unknown): string {
	const value = String(raw);
	if (value === '' || value === '.' || value === '..') {
		throw new Error(`Invalid Resend path value: ${name}`);
	}
	return encodeURIComponent(value);
}

// The values here are `unknown` on purpose: they come from input that
// inputSchema(id) has already validated, and their types differ per operation
// (generated/operation-types.ts holds them). This builder only places each
// value where Resend reads it; it never inspects one.
async function requestOptions(
	operation: ResendOperation,
	input: Record<string, unknown>,
): Promise<ApiRequestOptions> {
	const query: Record<string, unknown> = {};
	const body: Record<string, unknown> = {};
	const formData: Record<string, unknown> = {};
	const headers: Record<string, string> = {};
	let root: unknown;
	let url = operation.path;
	for (const [field, location, wire] of operation.fields) {
		const value = input[field];
		if (value === undefined) continue;
		switch (location) {
			case 'path':
				url = url.replace(`{${wire}}`, encodeResendPathValue(wire, value));
				break;
			case 'query':
				query[wire] = value;
				break;
			case 'csv':
				query[wire] = Array.isArray(value) ? value.join(',') : value;
				break;
			case 'header':
				headers[wire] = String(value);
				break;
			case 'body':
				body[wire] = value;
				break;
			case 'root':
				root = value;
				break;
			case 'form':
				formData[wire] =
					wire === 'file'
						? (
								await resolveFileInput(value as FileInput, {
									maxBytes: MAX_UPLOAD_BYTES,
								})
							).file
						: String(value);
				break;
		}
	}
	const base: ApiRequestOptions = {
		method: operation.method,
		url,
		query,
		...(Object.keys(headers).length ? { headers } : {}),
	};
	switch (operation.request) {
		case 'json':
			return {
				...base,
				body: root === undefined ? body : root,
				mediaType: 'application/json',
			};
		case 'multipart':
			// No Content-Type here: fetch writes the multipart boundary.
			return { ...base, formData };
		default:
			return base;
	}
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

/** Maps whose keys are the caller's own (contact properties, event payloads, template variables). */
const MAPS = new Set(['properties', 'payload', 'variables', 'data', 'headers']);

/**
 * Where an issue is, without the caller's own keys: a path stops at a map or
 * at the first key that isn't a field name, since property names can hold
 * personal details.
 */
export function issueLocation(path: readonly PropertyKey[]): string {
	const kept: string[] = [];
	for (const segment of path) {
		const text = String(segment);
		if (!NAMED_SEGMENT.test(text)) break;
		kept.push(text);
		if (MAPS.has(text)) break;
	}
	return kept.join('.') || 'input';
}

/** The fields that failed, without quoting what was sent. */
export function describeIssues(id: string, issues: readonly Issue[]): string {
	return issues
		.flatMap(closestIssues)
		.slice(0, 5)
		.map((issue) => {
			const where = issueLocation(issue.path);
			if (issue.code !== 'unrecognized_keys')
				return `${where}: ${issue.message}`;
			const count = issue.keys?.length ?? 1;
			const unknown = `${count} unknown field${count === 1 ? '' : 's'}`;
			if (issue.path.length) return `${where}: ${unknown}`;
			const accepted = resendOperation(id).fields.map(([field]) => field);
			return `${unknown}; ${id} takes ${accepted.join(', ') || 'no fields'}`;
		})
		.join('; ');
}

/**
 * Path values that are an email address (a contact, suppression or inbox
 * named by address) are personal: the log keeps ids only. The values are the
 * validated input's own (`unknown` for the reason above).
 */
function loggedIds(
	operation: ResendOperation,
	fields: Record<string, unknown>,
): Record<string, unknown> {
	return Object.fromEntries(
		operation.fields
			.filter(([, location]) => location === 'path')
			.map(([field]) => [field, fields[field]])
			.filter(([, value]) => !String(value).includes('@')),
	);
}

export function createResendOperation<Id extends ResendOperationId>(
	id: Id,
): ResendOperationEndpoint<Id> {
	return async (ctx, input) => {
		const validated = inputSchema(id).safeParse(input ?? {});
		if (!validated.success) {
			throw new Error(
				`Invalid Resend request for ${id}: ${describeIssues(id, validated.error.issues)}`,
			);
		}
		const fields = asRecord(validated.data) ?? {};
		const operation = resendOperation(id);
		const options = await requestOptions(operation, fields);
		// `unknown` until outputSchema(id) has checked it, just below.
		const result = await sendResendRequest<unknown>(ctx.key, options);
		const parsed = outputSchema(id).safeParse(result);
		if (!parsed.success) {
			// Resend's description and its responses drift, and a write has
			// already landed: return what Resend sent and say what differed.
			console.warn(
				`Unexpected Resend response for ${id}: ${describeIssues(id, parsed.error.issues)}`,
			);
		}
		const response = parsed.success ? parsed.data : result;
		// Bodies hold email content and addresses: log the route's ids only.
		await logEventFromContext(
			ctx,
			`resend.${id}`,
			loggedIds(operation, fields),
			'completed',
		);
		return response as ResendOperationOutputs[Id];
	};
}

import type { CorsairEndpoint } from 'corsair/core';
import { asRecord, logEventFromContext } from 'corsair/core';
import type { ApiRequestOptions, FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import { makeCalRequest } from '../client';
import type { CalContext } from '../index';
import { persistCalResponse } from '../persist';
import { calOperation } from './manifest';
import { inputSchema, outputSchema } from './openapi-schema';
import type {
	CalOperationId,
	CalOperationInputs,
	CalOperationOutputs,
} from './operation-types';

export type CalOperationEndpoint<Id extends CalOperationId> = CorsairEndpoint<
	CalContext,
	CalOperationInputs[Id],
	CalOperationOutputs[Id]
>;

async function uploadForm(
	id: string,
	fields: Record<string, unknown>,
): Promise<FormData> {
	const form = new FormData();
	const maxBytes = (id === 'events.uploadCoverImage' ? 10 : 2) * 1024 * 1024;
	const file = await resolveFileInput(fields.file as FileInput, { maxBytes });
	form.set(
		'file',
		new Blob([Uint8Array.from(file.bytes)], { type: file.contentType }),
		file.filename,
	);
	return form;
}

async function requestOptions(
	id: string,
	input: Record<string, unknown>,
): Promise<ApiRequestOptions> {
	const operation = calOperation(id);
	const { fields, method, path: url } = operation;
	const path: Record<string, unknown> = {};
	const query: Record<string, unknown> = {};
	const headers: Record<string, unknown> = {};
	const body: Record<string, unknown> = {};
	let rawBody: unknown;
	const legacy =
		id === 'bookings.list' &&
		(input.take !== undefined || input.skip !== undefined);
	const version = legacy ? '2024-08-13' : operation.version;
	if (version) headers['cal-api-version'] = version;

	for (const [field, location, wire, join] of fields) {
		const value = input[field];
		if (value === undefined) continue;
		switch (location) {
			case 'path':
				path[wire] = value;
				break;
			case 'query':
				query[wire] = join && Array.isArray(value) ? value.join(join) : value;
				break;
			case 'header':
				headers[wire] = value;
				break;
			case 'body':
				body[wire] = value;
				break;
			case 'raw':
				rawBody = value;
				break;
		}
	}
	if (
		id === 'bookings.cancel' &&
		input.cancelSubsequentBookings !== undefined
	) {
		body.cancelSubsequentBookings = input.cancelSubsequentBookings;
	}
	const result: ApiRequestOptions = { url, method, path, query, headers };
	if (operation.request === 'multipart')
		return { ...result, body: await uploadForm(id, body) };
	if (operation.request === 'json') {
		return {
			...result,
			body: rawBody === undefined ? body : rawBody,
			mediaType: 'application/json',
		};
	}
	return result;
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
	// A wrong `type` means a different variant, not a mistake in this one.
	const distance = (issues: readonly Issue[]) =>
		issues.reduce(
			(sum, { code, path }) =>
				sum + (code === 'invalid_value' && path.length === 1 ? 10 : 1),
			0,
		);
	const [closest] = [...(issue.errors ?? [])].sort(
		(a, b) => distance(a) - distance(b),
	);
	if (issue.code !== 'invalid_union' || !closest?.length) return [issue];
	return closest
		.flatMap(closestIssues)
		.map((inner) => ({ ...inner, path: [...issue.path, ...inner.path] }));
}

/**
 * The fields that failed and what Cal takes instead. Zod's messages name what
 * was expected rather than the value sent, so no attendee details are quoted.
 */
export function describeIssues(id: string, issues: readonly Issue[]): string {
	return issues
		.flatMap(closestIssues)
		.slice(0, 5)
		.map((issue) => {
			const where = issue.path.map(String).join('.') || 'input';
			if (issue.code !== 'unrecognized_keys' || issue.path.length) {
				return `${where}: ${issue.message}`;
			}
			const accepted = calOperation(id).fields.map(([field]) => field);
			const count = issue.keys?.length ?? 1;
			return `${count} unknown field${count === 1 ? '' : 's'}; ${id} takes ${accepted.join(', ') || 'no fields'}`;
		})
		.join('; ');
}

export function createCalOperation<Id extends CalOperationId>(
	id: Id,
): CalOperationEndpoint<Id> {
	return async (ctx, input) => {
		const validated = inputSchema(id).safeParse(input ?? {});
		if (!validated.success) {
			throw new Error(
				`Invalid Cal request for ${id}: ${describeIssues(id, validated.error.issues)}`,
			);
		}
		const fields = asRecord(validated.data) ?? {};
		const options = await requestOptions(id, fields);
		const result = await makeCalRequest(ctx.key, options);
		const parsed = outputSchema(id).safeParse(result);
		if (!parsed.success) {
			const detail = describeIssues(id, parsed.error.issues);
			// Cal's spec and its responses drift, and a write has already landed:
			// an error would invite a second booking. Return what Cal sent. Only
			// a read that isn't JSON data at all fails.
			if (options.method === 'GET' && (typeof result !== 'object' || !result)) {
				throw new Error(`Unexpected Cal response for ${id}: ${detail}`);
			}
			console.warn(`Unexpected Cal response for ${id}: ${detail}`);
		}
		const response = parsed.success ? parsed.data : result;
		await persistCalResponse(ctx, id, fields, response);
		// Inputs and results hold attendee details: log only the operation.
		if (ctx.database) {
			await logEventFromContext(
				ctx,
				`cal.${id}`,
				{ operationId: id },
				'completed',
			);
		}
		return response as CalOperationOutputs[Id];
	};
}

import type { CorsairEndpoint } from 'corsair/core';
import { asRecord } from 'corsair/core';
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

export function createCalOperation<Id extends CalOperationId>(
	id: Id,
): CalOperationEndpoint<Id> {
	return async (ctx, input) => {
		const validated = inputSchema(id).safeParse(input ?? {});
		if (!validated.success) throw new Error(`Invalid Cal request for ${id}`);
		const fields = asRecord(validated.data) ?? {};
		const options = await requestOptions(id, fields);
		const result = await makeCalRequest(ctx.key, options);
		const parsed = outputSchema(id).safeParse(result);
		if (!parsed.success) throw new Error(`Unexpected Cal response for ${id}`);
		await persistCalResponse(ctx, id, fields, parsed.data);
		return parsed.data as CalOperationOutputs[Id];
	};
}

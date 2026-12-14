import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import { sendRequest } from '../client';
import type { ZernioContext } from '../index';
import {
	getZernioInputSchema,
	getZernioOutputSchema,
	zernioInputFields,
	zernioOperationFor,
} from './openapi-schema';
import type {
	ZernioOperationId,
	ZernioOperationInputs,
	ZernioOperationOutputs,
} from './operation-types';

// The selected operation determines the keys at runtime. Its input schema validates each value.
type OperationFields = Record<string, unknown>;

// Multipart operations validate file against the shared file schema before building the request.
async function buildForm(body: OperationFields): Promise<FormData> {
	const file = await resolveFileInput(body.file as FileInput, {
		fallbackName: 'upload',
		maxBytes: 50 * 1024 * 1024,
	});
	const form = new FormData();
	form.append('file', file.file, file.filename);
	if (typeof body.contentType === 'string')
		form.append('contentType', body.contentType);
	return form;
}

export function createZernioOperation<Id extends ZernioOperationId>(
	id: Id,
): CorsairEndpoint<
	ZernioContext,
	ZernioOperationInputs[Id],
	ZernioOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = zernioOperationFor(id);
		const parsed = getZernioInputSchema(id).safeParse(input ?? {});
		if (!parsed.success)
			throw new Error(
				`Invalid input for zernio ${id} (${parsed.error.issues[0]?.code})`,
			);
		const values = parsed.data;
		const path: Record<string, string> = {};
		const query: OperationFields = {};
		const headers: Record<string, string> = {};
		// Body fields come from the selected JSON or multipart schema.
		const body: OperationFields =
			operation.request === 'json' ? { ...values } : {};
		for (const field of zernioInputFields(id)) {
			const value = values[field.name];
			if (value === undefined) continue;
			if (field.in !== 'body' || field.wire !== field.name)
				delete body[field.name];
			if (field.in === 'path') path[field.wire] = String(value);
			else if (field.in === 'query')
				query[field.wire] =
					Array.isArray(value) && field.join ? value.join(field.join) : value;
			else if (field.in === 'header')
				headers[field.header ?? field.wire] = String(value);
			else if (field.in === 'body') body[field.wire] = value;
		}
		const raw = await sendRequest(ctx, id, {
			method: operation.method,
			url: operation.path,
			path,
			query,
			headers,
			...(operation.request === 'json'
				? { body, mediaType: 'application/json' }
				: {}),
			...(operation.request === 'multipart'
				? { body: await buildForm(body) }
				: {}),
		});
		const output = getZernioOutputSchema(id).safeParse(raw);
		if (!output.success || raw === undefined)
			throw new Error(
				`Zernio ${id} response did not match its documented schema`,
			);
		if (ctx.database) {
			await logEventFromContext(
				ctx,
				'zernio.operation',
				{ operationId: id },
				'completed',
			);
		}

		return output.data as ZernioOperationOutputs[Id];
	};
}

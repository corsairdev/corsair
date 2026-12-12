import type { CorsairEndpoint } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import { API_ORIGIN, providerError, readBody, send } from '../client';
import type { TripoContext } from '../index';
import type { Echo } from '../privacy';
import { asRecord, collectEcho, maskOutput } from '../privacy';
import {
	getTripoInputSchema,
	getTripoOutputSchema,
	tripoInputFields,
	tripoOperationFor,
} from './openapi-schema';
import type {
	TripoOperationId,
	TripoOperationInputs,
	TripoOperationOutputs,
} from './operation-types';

export function createTripoOperation<Id extends TripoOperationId>(
	id: Id,
): CorsairEndpoint<
	TripoContext,
	TripoOperationInputs[Id],
	TripoOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = tripoOperationFor(id);
		const parsed = getTripoInputSchema(id).safeParse(input);
		if (!parsed.success) {
			const message = parsed.error.issues
				.slice(0, 5)
				.map((issue) => {
					const path = issue.path.join('.') || 'input';
					if (issue.code === 'unrecognized_keys') {
						const root = asRecord(operation.input.properties);
						let shape = { properties: root } as Record<string, unknown>;
						for (const segment of issue.path) {
							shape =
								typeof segment === 'number'
									? asRecord(shape.items)
									: asRecord(asRecord(shape.properties)[String(segment)]);
						}
						const allowed = Object.keys(asRecord(shape.properties)).join(', ');
						return `${path}: unrecognized input fields. Accepted fields: ${allowed || 'see the operation schema'}`;
					}
					return `${path}: ${issue.message}`;
				})
				.join('; ');
			throw new Error(`Invalid Tripo input for ${id}: ${message}`);
		}

		const base = API_ORIGIN;
		const token = ctx.key;
		const echoes: Echo[] = [{ text: token, exact: false }];
		const fields = tripoInputFields(id);
		let path = operation.path;
		const body: Record<string, unknown> = Object.create(null);
		const query = new URLSearchParams();

		for (const { name, location, schema, wire } of fields) {
			const value = parsed.data[name];
			if (value === undefined) continue;
			if (operation.request !== 'multipart')
				collectEcho(value, schema, name, echoes);
			if (location === 'path') {
				const segment = String(value);
				if (segment === '.' || segment === '..')
					throw new Error('Invalid path parameter');
				path = path.replace(`{${wire}}`, encodeURIComponent(segment));
			} else if (location === 'query') {
				query.append(
					wire,
					Array.isArray(value) ? value.join(',') : String(value),
				);
			} else body[wire] = value;
		}
		const url = new URL(path, base);
		url.search = query.toString();
		const headers = new Headers({
			Accept: 'application/json',
			Authorization: `Bearer ${token}`,
		});
		let payload: string | FormData | undefined;
		if (operation.request === 'json') {
			headers.set('Content-Type', 'application/json');
			if (
				id === 'mesh.smartSegment' &&
				body.seg_type === 'model' &&
				!body.transform
			) {
				throw new Error('Model segmentation requires transform');
			}
			payload = JSON.stringify(body);
		} else if (operation.request === 'multipart') {
			const upload = await resolveFileInput(body.file as FileInput, {
				maxBytes: operation.maxUploadBytes,
				fallbackName: 'file',
			});
			if (
				upload.file.type.startsWith('image/') &&
				upload.file.size > 20_000_000
			)
				throw new Error('Tripo image uploads are limited to 20 MB');
			payload = new FormData();
			payload.append('file', upload.file, upload.filename);
		}
		const response = await send(
			url,
			{ method: operation.method, headers, body: payload },
			operation.timeoutMs,
		);

		const raw = response.ok
			? await readBody(response).catch(() => {
					throw new Error(
						`Could not read Tripo ${id} response (HTTP ${response.status})`,
					);
				})
			: await readBody(response).catch(() => undefined);
		const responseFields = asRecord(raw);
		if (
			!response.ok ||
			(typeof responseFields.code === 'number' && responseFields.code !== 0)
		)
			throw providerError(
				operation.method,
				operation.path,
				response,
				raw,
				echoes,
			);

		if (raw === undefined)
			throw new Error(`Tripo ${id} returned an empty response body`);
		if (responseFields.code !== 0 || responseFields.data == null) {
			throw new Error(
				`Tripo ${id} response lacked the documented success envelope`,
			);
		}
		const result = getTripoOutputSchema(id).safeParse(maskOutput(raw));
		const data = asRecord(responseFields.data);
		if (
			operation.method === 'POST' &&
			id !== 'tasks.getMany' &&
			id !== 'files.upload' &&
			!data.task_id
		) {
			throw new Error(`Tripo ${id} response did not include a task id`);
		}
		if (
			(id === 'files.upload' && !data.file_token) ||
			(id === 'tasks.get' && (!data.task_id || !data.status))
		) {
			throw new Error(
				`Tripo ${id} response did not include the documented result`,
			);
		}
		if (!result.success)
			throw new Error(
				`Tripo ${id} response did not match its documented schema`,
			);
		return result.data as TripoOperationOutputs[Id];
	};
}

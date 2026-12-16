import type { CorsairEndpoint } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import { API_ORIGIN, providerError, readBody, send } from '../client';
import type { TripoContext } from '../index';
import type { Echo } from '../privacy';
import { asRecord, collectEcho, maskOutput, scrubText } from '../privacy';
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
					const path = safeInputPath(operation.input, issue.path);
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
		const headers = new Headers({ Accept: 'application/json' });
		try {
			headers.set('Authorization', `Bearer ${token}`);
		} catch {
			throw new Error('Invalid Tripo API key format');
		}
		let payload: string | FormData | undefined;
		if (operation.request === 'json') {
			headers.set('Content-Type', 'application/json');
			payload = JSON.stringify(body);
		} else if (operation.request === 'multipart') {
			const upload = await resolveFileInput(body.file as FileInput, {
				maxBytes: operation.maxUploadBytes,
				fallbackName: 'file',
			});
			if (
				upload.file.size > 20_000_000 &&
				(await isImageUpload(upload.file, upload.filename))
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

		const read = operation.method === 'GET' || id === 'tasks.getMany';
		let unreadable = false;
		const raw =
			response.ok && read
				? await readBody(response)
				: await readBody(response).catch(() => {
						unreadable = true;
						return undefined;
					});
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

		const done = { ok: true as const, status: response.status };
		if (raw === undefined) {
			if (read) throw new Error(`Tripo ${id} returned an empty response body`);
			return (
				unreadable ? { ...done, body: { responseReadFailed: true } } : done
			) as TripoOperationOutputs[Id];
		}
		const masked =
			typeof raw === 'string' ? scrubText(raw, echoes) : maskOutput(raw);
		const result = getTripoOutputSchema(id).safeParse(masked);
		const data = asRecord(responseFields.data);
		const validEnvelope =
			responseFields.code === 0 && responseFields.data != null;
		const validReference =
			id === 'files.upload'
				? typeof data.file_token === 'string' && Boolean(data.file_token)
				: id === 'tasks.get'
					? typeof data.task_id === 'string' &&
						Boolean(data.task_id) &&
						typeof data.status === 'string' &&
						Boolean(data.status.trim())
					: id === 'tasks.getMany'
						? data.tasks != null
						: read ||
							(typeof data.task_id === 'string' && Boolean(data.task_id));
		const usable = validEnvelope && validReference;
		if (result.success && usable)
			return result.data as TripoOperationOutputs[Id];
		if (!read) return { ...done, body: masked } as TripoOperationOutputs[Id];
		throw new Error(`Tripo ${id} response did not match its documented schema`);
	};
}

function safeInputPath(
	root: Record<string, unknown>,
	path: readonly PropertyKey[],
) {
	let shape = root;
	const segments = path.map((segment) => {
		const key = String(segment);
		const variants = Array.isArray(shape.anyOf)
			? shape.anyOf.map(asRecord)
			: [shape];
		if (typeof segment === 'number') {
			shape = asRecord(variants.find((variant) => variant.items)?.items);
			return key;
		}
		const known = variants
			.map((variant) => asRecord(variant.properties))
			.find((properties) => Object.hasOwn(properties, key));
		shape = asRecord(known?.[key]);
		return known ? key : '<field>';
	});
	return segments.join('.') || 'input';
}

async function isImageUpload(file: Blob, filename: string) {
	if (
		file.type.startsWith('image/') ||
		/\.(?:png|jpe?g|webp|bmp|tiff?)$/i.test(filename)
	)
		return true;
	const [a, b, c, d] = new Uint8Array(await file.slice(0, 4).arrayBuffer());
	return (
		(a === 0x89 && b === 0x50 && c === 0x4e && d === 0x47) ||
		(a === 0xff && b === 0xd8 && c === 0xff)
	);
}

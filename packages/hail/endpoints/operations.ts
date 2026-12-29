import type { CorsairEndpoint } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import {
	downloadPublicFile,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
import { HAIL_ORIGIN, providerError, readBody, send } from '../client';
import type { HailContext } from '../index';
import type { Echo } from '../privacy';
import { asRecord, collectEcho, maskOutput } from '../privacy';
import {
	getHailInputSchema,
	getHailOutputSchema,
	hailInputFields,
	hailOperationFor,
} from './openapi-schema';
import type {
	HailOperationId,
	HailOperationInputs,
	HailOperationOutputs,
} from './operation-types';

export function createHailOperation<Id extends HailOperationId>(
	id: Id,
): CorsairEndpoint<
	HailContext,
	HailOperationInputs[Id],
	HailOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = hailOperationFor(id);
		const parsed = getHailInputSchema(id).safeParse(input);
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
			throw new Error(`Invalid Hail input for ${id}: ${message}`);
		}

		const token = ctx.key;
		const echoes: Echo[] = [{ text: token, exact: false }];
		const query = new URLSearchParams();
		const body: Record<string, unknown> = Object.create(null);
		const headers = new Headers({
			Accept: operation.response === 'file' ? '*/*' : 'application/json',
		});
		if (token) headers.set('Authorization', `Bearer ${token}`);
		let path = operation.path;
		let rawBody: unknown;
		for (const { name, location, schema, wire } of hailInputFields(id)) {
			const value = parsed.data[name];
			if (value === undefined) continue;
			collectEcho(value, schema, name, echoes);
			if (location === 'path') {
				const segment = String(value);
				if (segment === '.' || segment === '..')
					throw new Error(`Invalid Hail path input: ${name}`);
				path = path.replace(`{${wire}}`, encodeURIComponent(segment));
			} else if (location === 'query' && value !== null) {
				if (Array.isArray(value)) {
					const join = schema['x-corsair-join'];
					if (typeof join === 'string') query.append(wire, value.join(join));
					else for (const item of value) query.append(wire, String(item));
				} else query.append(wire, String(value));
			} else if (location === 'header' && value !== null) {
				headers.set(wire, String(value));
			} else if (location === 'rawBody') rawBody = value;
			else if (location === 'body') body[wire] = value;
		}

		let payload: RequestInit['body'];
		if (operation.request === 'json') {
			headers.set('Content-Type', 'application/json');
			payload = JSON.stringify(operation.bodyField ? rawBody : body);
		} else if (operation.request === 'multipart') {
			const file = await resolveFileInput(body.file as FileInput, {
				maxBytes: 10 * 1024 * 1024,
			});
			const form = new FormData();
			form.set('file', file.file);
			collectEcho(file.filename, {}, 'filename', echoes);
			payload = form;
		}

		const url = new URL(path, HAIL_ORIGIN);
		url.search = query.toString();
		const response = await send(
			url,
			{
				method: operation.method,
				headers,
				body: payload,
				redirect: operation.response === 'file' ? 'manual' : 'error',
			},
			operation.method === 'GET',
			id === 'sipConnections.verifyNumber' ? 150_000 : undefined,
		);

		if (operation.response === 'file') {
			let file: unknown;
			if (
				response.status === 302 ||
				response.status === 303 ||
				response.status === 307
			) {
				const location = response.headers.get('Location');
				if (!location)
					throw new Error('Hail did not provide a download location');
				try {
					const download = await downloadPublicFile(location, {
						maxBytes: 32 * 1024 * 1024,
					});
					file = toFileOutput(download.bytes, download.contentType);
				} catch {
					throw new Error('Could not download the file from Hail storage');
				}
			} else if (response.ok) {
				const reader = response.body?.getReader();
				const chunks: Uint8Array[] = [];
				let size = 0;
				if (reader) {
					try {
						for (;;) {
							const { done, value } = await reader.read();
							if (done) break;
							size += value.byteLength;
							if (size > 32 * 1024 * 1024)
								throw new Error('Hail file exceeds the 32 MiB download limit');
							chunks.push(value);
						}
					} finally {
						await reader.cancel().catch(() => undefined);
					}
				}
				file = toFileOutput(
					Buffer.concat(chunks),
					response.headers.get('Content-Type'),
				);
			}
			if (file)
				return getHailOutputSchema(id).parse(file) as HailOperationOutputs[Id];
		}

		const raw =
			response.ok && operation.method === 'GET'
				? await readBody(response)
				: await readBody(response).catch(() => undefined);
		if (!response.ok)
			throw providerError(
				operation.method,
				operation.path,
				response,
				raw,
				echoes,
			);
		const secrets = [
			...new Set(echoes.filter((echo) => !echo.exact).map((echo) => echo.text)),
		];
		const masked = secrets.reduce<unknown>(
			(data, secret) => maskOutput(data, secret),
			raw,
		);
		if (operation.response === 'empty') {
			return {
				success: true as const,
				status: response.status,
				body: masked,
			} as unknown as HailOperationOutputs[Id];
		}
		const done = { ok: true as const, status: response.status };
		const result = masked === undefined ? done : masked;
		const output = getHailOutputSchema(id).safeParse(result);
		if (output.success) return output.data as HailOperationOutputs[Id];
		if (operation.method !== 'GET')
			return { ...done, body: masked } as HailOperationOutputs[Id];
		throw new Error(`Hail ${id} response did not match its documented schema`);
	};
}

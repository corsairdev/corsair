import { AuthMissingError } from 'corsair/core';
import {
	ApiError,
	FileInputSchema,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
import { z } from 'zod';
import { routes } from './endpoints/routes';

async function transfer(
	id: keyof typeof routes,
	value: unknown,
	file: unknown,
	downloadIndex: unknown,
) {
	if (file !== undefined) {
		const source = z
			.object({
				contentBase64: z.string(),
				fileName: z.string(),
				contentType: z.string(),
			})
			.parse(file);
		// The provider leaves nested values open, so the schema preserves fields with no documented type.
		const slot = z
			.object({ fields: z.string(), url: z.string() })
			.parse(
				z.record(z.string(), z.unknown()).parse(value)[
					id === 'uploads.prepareDatasetImage'
						? 'uploadDatasetImage'
						: id === 'uploads.prepareMedia'
							? 'uploadMedia'
							: 'uploadInitImage'
				],
			);
		const url = new URL(slot.url);
		if (
			url.protocol !== 'https:' ||
			url.username ||
			url.password ||
			url.port ||
			!/(^|\.)s3(?:[.-][a-z0-9-]+)?\.amazonaws\.com$/.test(url.hostname)
		)
			throw new Error('Unrecognized upload host');
		const form = new FormData();
		for (const [k, v] of Object.entries(
			z.record(z.string(), z.string()).parse(JSON.parse(slot.fields)),
		))
			form.set(k, v);
		form.set(
			'file',
			new Blob([Buffer.from(source.contentBase64, 'base64')], {
				type: source.contentType,
			}),
			source.fileName,
		);
		const r = await fetch(url.toString(), {
			method: 'POST',
			body: form,
			credentials: 'omit',
			redirect: 'manual',
			signal: AbortSignal.timeout(180000),
		});
		await r.body?.cancel();
		if (!r.ok) throw new Error('Storage upload failed');
	}
	if (typeof downloadIndex === 'number') {
		const item = z
			.object({
				generations_by_pk: z.object({
					generated_images: z.array(z.object({ url: z.string() })),
				}),
			})
			.parse(value).generations_by_pk.generated_images[downloadIndex];
		if (!item) throw new Error('Missing image');
		const url = new URL(item.url);
		if (
			url.origin !== 'https://cdn.leonardo.ai' ||
			url.username ||
			url.password
		)
			throw new Error('Unrecognized download host');
		const r = await fetch(url.toString(), {
			method: 'GET',
			credentials: 'omit',
			redirect: 'manual',
			signal: AbortSignal.timeout(120000),
		});
		if (!r.ok) throw new Error('Image download failed');
		const bytes = await read(r);
		if (!bytes.length) throw new Error('Missing image');
		return {
			...z.record(z.string(), z.unknown()).parse(value),
			download: toFileOutput(bytes, r.headers.get('content-type'), {
				text: false,
				maxBytes: fileLimit,
			}),
		};
	}
	return value;
}

class TransferError extends Error {}
const fileLimit = 128 * 1024 * 1024;
async function sourceFile(input: unknown) {
	const file =
		input && typeof input === 'object' && 'contentBase64' in input
			? {
					base64: input.contentBase64,
					filename: 'fileName' in input ? input.fileName : undefined,
					contentType: 'contentType' in input ? input.contentType : undefined,
				}
			: input;
	return resolveFileInput(FileInputSchema.parse(file), { maxBytes: fileLimit });
}
function imageOutput(input: unknown, contentType?: unknown) {
	const raw = z.string().parse(input);
	const data = /^data:(image\/[\w.+-]+);base64,(.*)$/s.exec(raw);
	const bytes = Buffer.from(
		z
			.string()
			.min(1)
			.base64()
			.parse(data?.[2] ?? raw),
		'base64',
	);
	return toFileOutput(
		bytes,
		data?.[1] ?? (typeof contentType === 'string' ? contentType : 'image/png'),
		{ text: false, maxBytes: fileLimit },
	);
}
function images(value: unknown) {
	if (!value || typeof value !== 'object') return value;
	if ('results' in value && Array.isArray(value.results)) {
		return {
			...value,
			results: value.results.map((item: unknown) => {
				if (
					!item ||
					typeof item !== 'object' ||
					!('dataB64' in item) ||
					!item.dataB64
				)
					return item;
				const { dataB64, ...rest } = item;
				return {
					...rest,
					file: imageOutput(
						dataB64,
						'contentType' in rest ? rest.contentType : undefined,
					),
				};
			}),
		};
	}
	if (
		'lcmGenerationJob' in value &&
		value.lcmGenerationJob &&
		typeof value.lcmGenerationJob === 'object' &&
		'imageDataUrl' in value.lcmGenerationJob &&
		Array.isArray(value.lcmGenerationJob.imageDataUrl)
	) {
		const { imageDataUrl, ...rest } = value.lcmGenerationJob;
		return {
			...value,
			lcmGenerationJob: {
				...rest,
				files: imageDataUrl.map((data: unknown) => imageOutput(data)),
			},
		};
	}
	return value;
}

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const ms = Number.isFinite(Number(header))
		? Number(header) * 1000
		: Date.parse(header) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

async function read(response: Response) {
	if (!response.body) return Buffer.alloc(0);
	const reader = response.body.getReader();
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.length;
			if (size > fileLimit) {
				await reader.cancel();
				throw new Error('Response too large');
			}
			parts.push(chunk.value);
		}
		return Buffer.concat(parts);
	} finally {
		reader.releaseLock();
	}
}

// Preserve user-defined map keys even when they overlap an account field.
const credentialFields = new Set([
	'apikey',
	'apitoken',
	'callbackapikey',
	'accesstoken',
]);
const ownedMaps = new Set([
	'metadata',
	'labels',
	'tags',
	'properties',
	'preferences',
	'custom_fields',
	'custom_attributes',
	'answerPartsValues',
	'customFields',
	'attributes',
]);
function scrub(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(scrub);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([key, field]) => {
				if (['__proto__', 'prototype', 'constructor'].includes(key))
					return false;
				if (
					field == null ||
					typeof field === 'boolean' ||
					typeof field === 'number'
				)
					return true;
				return !credentialFields.has(key.toLowerCase().replace(/[_-]/g, ''));
			})
			.map(([key, field]) => [key, ownedMaps.has(key) ? field : scrub(field)]),
	);
}
// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function send(
	key: string,
	id: keyof typeof routes,
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	args: Record<string, unknown>,
): Promise<unknown> {
	const route = routes[id];
	const { method, path } = route;
	const fields = { ...args };
	const target = path.replace(/\{(\w+)\}/g, (_, name: string) => {
		const value = fields[name];
		if (
			(typeof value !== 'string' && typeof value !== 'number') ||
			!String(value) ||
			/^(?:\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(String(value))
		)
			throw new Error('Invalid Leonardo path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});

	const url = new URL('https://cloud.leonardo.ai/api/rest' + target);
	const headers = new Headers({ Accept: 'application/json' });
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('leonardo', 'api_key');
	headers.set('Authorization', 'Bearer ' + key);
	const { downloadIndex } = fields;
	const resolved =
		fields.file === undefined ? undefined : await sourceFile(fields.file);
	if (
		resolved &&
		!(
			id === 'uploads.prepareMedia'
				? /^(video\/(mp4|quicktime)|audio\/(mpeg|wav|x-wav))$/
				: /^image\//
		).test(resolved.contentType)
	)
		throw new Error('Invalid upload file type');
	const file = resolved
		? {
				fileName: resolved.filename,
				contentBase64: Buffer.from(resolved.bytes).toString('base64'),
				contentType: resolved.contentType,
			}
		: undefined;
	if (
		fields.body &&
		typeof fields.body === 'object' &&
		'imageDataUrl' in fields.body
	) {
		const image = await sourceFile(fields.body.imageDataUrl);
		if (!image.contentType.startsWith('image/'))
			throw new Error('Expected image input');
		fields.body = {
			...fields.body,
			imageDataUrl:
				'data:' +
				image.contentType +
				';base64,' +
				Buffer.from(image.bytes).toString('base64'),
		};
	}
	fields.file = undefined;
	fields.downloadIndex = undefined;
	const body = fields.body;
	fields.body = undefined;
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	for (const [k, value] of Object.entries(fields)) {
		if (value === undefined || value === null) continue;
		for (const item of Array.isArray(value) ? value : [value])
			if (item != null)
				url.searchParams.append(
					k,
					typeof item === 'object' ? JSON.stringify(item) : String(item),
				);
	}

	let response: Response;
	try {
		response = await fetch(url.toString(), {
			method,
			headers,
			body: body === undefined ? undefined : JSON.stringify(body),
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(180000),
		});
	} catch {
		throw new Error(
			'Leonardo connection failed.' +
				(route.riskLevel === 'read'
					? ''
					: ' Check the outcome before retrying.'),
		);
	}
	if (!response.ok) {
		const code = await failureCode(response, key, headers);
		throw new ApiError(
			{ method, url: id },
			{
				status: response.status,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: undefined,
			},
			'Leonardo ' +
				id +
				(code ? ' failed with ' + code + ' (' : ' failed (') +
				response.status +
				')' +
				(route.riskLevel === 'read' || response.status < 500
					? ''
					: '. Check the outcome before retrying.'),
			{ retryAfter: retryAfter(response) },
		);
	}
	try {
		const text = (await read(response)).toString('utf8');
		const value: unknown = JSON.parse(text);
		if (
			(id === 'generations.submit' || id === 'generations.sync') &&
			Array.isArray(value) &&
			value.length
		) {
			const details = z
				.object({
					extensions: z.object({ details: z.object({ code: z.string() }) }),
				})
				.safeParse(value[0]).data?.extensions.details;
			const code = providerCode(details, key, headers);
			throw new ApiError(
				{ method, url: id },
				{
					status: 400,
					ok: false,
					statusText: 'Generation rejected',
					url: id,
					body: undefined,
				},
				'Leonardo rejected generation' + (code ? ' (' + code + ')' : ''),
			);
		}
		if (
			id === 'generations.submit' &&
			value &&
			typeof value === 'object' &&
			'generate' in value
		)
			return scrub(value.generate);
		if (id.startsWith('blueprint') && Array.isArray(value))
			throw new Error('Leonardo blueprint request failed');
		if (
			id === 'generations.sync' &&
			value &&
			typeof value === 'object' &&
			'generateSync' in value
		)
			return scrub(images(value.generateSync));
		if (file || downloadIndex !== undefined) {
			try {
				return scrub(await transfer(id, value, file, downloadIndex));
			} catch (error) {
				if (
					error instanceof ApiError ||
					error instanceof TransferError ||
					(error instanceof Error && error.message === 'Response too large')
				)
					throw error;
				throw new TransferError(
					file
						? 'Leonardo created the upload slot, but the storage upload failed.'
						: 'Leonardo returned the generation, but the CDN download failed.',
				);
			}
		}
		return scrub(images(value));
	} catch (error) {
		if (
			error instanceof ApiError ||
			error instanceof TransferError ||
			(error instanceof Error && error.message === 'Response too large')
		)
			throw error;
		return undefined;
	}
}

// Only short machine codes are safe to expose. The server may echo credentials in free text.
function providerCode(
	value: unknown,
	key: string,
	headers: Headers,
): string | undefined {
	if (!value || typeof value !== 'object') return;
	const record = value as Record<string, unknown>;
	const detail =
		record.error ??
		(Array.isArray(record.errors) ? record.errors[0] : undefined);
	const error =
		detail && typeof detail === 'object'
			? (detail as Record<string, unknown>)
			: record;
	const code =
		error.code ??
		error.errorcode ??
		error.errorCode ??
		error.type ??
		record.code;
	if (typeof code !== 'string' && typeof code !== 'number') return;
	const token = String(code);
	if (!/^[A-Za-z0-9_.:-]{1,96}$/.test(token) || token.includes(key)) return;
	if (
		Object.values(Object.fromEntries(headers.entries())).some(
			(v) => v === token || v === 'Bearer ' + token,
		)
	)
		return;
	if (key.startsWith('{')) {
		try {
			if (Object.values(JSON.parse(key)).includes(token)) return;
		} catch {
			return;
		}
	}
	return token;
}
async function failureCode(response: Response, key: string, headers: Headers) {
	if (!response.body) return;
	const reader = response.body.getReader();
	try {
		let size = 0;
		const parts: Uint8Array[] = [];
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.byteLength;
			if (size > 16384) {
				await reader.cancel();
				return;
			}
			parts.push(chunk.value);
		}
		return providerCode(
			JSON.parse(Buffer.concat(parts).toString('utf8')),
			key,
			headers,
		);
	} catch {
		return;
	} finally {
		reader.releaseLock();
	}
}

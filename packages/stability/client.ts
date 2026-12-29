import { AuthMissingError } from 'corsair/core';
import {
	ApiError,
	FileInputSchema,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
import { z } from 'zod';
import { routes } from './endpoints/routes';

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
			if (size > 96 * 1024 * 1024) {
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
const credentialFields = new Set(['apikey', 'accesstoken', 'privatekey']);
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
// Values from the wire are untrusted until the response or event schema validates them.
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
			throw new Error('Invalid StabilityAI path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});

	const url = new URL('https://api.stability.ai' + target);
	const headers = new Headers({ Accept: 'application/json' });
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('stability', 'api_key');
	headers.set('Authorization', 'Bearer ' + key);
	const binary = id.startsWith('audio2.') || id === 'audio.getResult';
	if (binary) headers.set('Accept', 'audio/*');
	const source = fields.source;
	fields.source = undefined;
	const body = fields.body;
	const track =
		source === undefined
			? undefined
			: await resolveFileInput(FileInputSchema.parse(source), {
					maxBytes: 157286400,
				});
	if (track) {
		const spec = z
			.object({
				files: z
					.array(z.object({ filename: z.string(), size_bytes: z.number() }))
					.length(1),
			})
			.parse(body);
		if (track.filename !== spec.files[0]?.filename)
			throw new Error('The training filename must match the upload slot');
		if (track.bytes.byteLength !== spec.files[0]?.size_bytes)
			throw new Error('The training file size must match size_bytes');
	}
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

	let payload: FormData | string | undefined;
	if (
		target.startsWith('/v2beta/audio/stable-audio') &&
		typeof body === 'object' &&
		body
	) {
		headers.delete('Content-Type');
		const form = new FormData();
		for (const [k, v] of Object.entries(body).sort(
			([a], [b]) => Number(a === 'audio') - Number(b === 'audio'),
		)) {
			if (v === undefined) continue;
			if (k === 'audio') {
				const input =
					typeof v === 'string' && !/^(?:https?:|data:)/i.test(v)
						? { base64: v, filename: 'input.wav', contentType: 'audio/wav' }
						: FileInputSchema.parse(v);
				const audio = await resolveFileInput(input, {
					maxBytes: id.startsWith('audio2.') ? 50000000 : 100000000,
				});
				form.set(k, audio.file, audio.filename);
			} else form.set(k, typeof v === 'object' ? JSON.stringify(v) : String(v));
		}
		// Include headers, field values, boundaries and the closing delimiter in the request budget.
		const limit = id.startsWith('audio2.') ? 50_000_000 : 100_000_000;
		let upperBound = 128;
		for (const [name, part] of form.entries()) {
			upperBound += 512 + Buffer.byteLength(name);
			if (typeof part === 'string')
				upperBound += Buffer.byteLength(part.replace(/\r\n|\r|\n/g, '\r\n'));
			else
				upperBound +=
					part.size +
					Buffer.byteLength(part.name) * 3 +
					Buffer.byteLength(part.type);
		}
		if (upperBound > limit)
			throw new Error('Multipart request exceeds the audio upload limit');
		payload = form;
	} else if (body !== undefined) payload = JSON.stringify(body);

	let response: Response;
	try {
		response = await fetch(url.toString(), {
			method,
			headers,
			body: payload,
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(180000),
		});
	} catch {
		throw new Error(
			'StabilityAI connection failed.' +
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
			'StabilityAI ' +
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
		if (route.empty) {
			const data = await read(response);
			return data.length === 0 ? null : undefined;
		}
		const bytes = await read(response);
		if (id === 'audio.getResult' && response.status === 202 && !bytes.length)
			return { id: String(args.id), status: 'in-progress' };
		if (binary && response.status !== 202) {
			const type = response.headers.get('content-type');
			if (!bytes.length || !type?.startsWith('audio/')) return undefined;
			return {
				...toFileOutput(bytes, type, {
					filename: type.includes('wav') ? 'track.wav' : 'track.mp3',
					text: false,
					maxBytes: 96 * 1024 * 1024,
				}),
				seed: response.headers.get('seed'),
				finishReason: response.headers.get('finish-reason'),
			};
		}
		const text = bytes.toString('utf8');
		const value: unknown = JSON.parse(text);
		if (track) {
			const slot = z
				.object({
					uploads: z
						.array(
							z.object({
								url: z.string(),
								headers: z.record(z.string(), z.string()),
								method: z.literal('PUT'),
							}),
						)
						.length(1),
				})
				.parse(value).uploads[0]!;
			const dest = new URL(slot.url);
			if (
				dest.protocol !== 'https:' ||
				dest.username ||
				dest.password ||
				dest.port ||
				!/(^|\.)(?:amazonaws\.com|storage\.googleapis\.com|stability\.ai|r2\.cloudflarestorage\.com|blob\.core\.windows\.net)$/.test(
					dest.hostname,
				)
			)
				throw new Error('Invalid upload URL');
			const uploadHeaders = new Headers(slot.headers);
			if (
				Number(uploadHeaders.get('content-length')) !== track.bytes.length ||
				uploadHeaders.has('authorization') ||
				uploadHeaders.has('cookie')
			)
				throw new Error('Unexpected upload headers');
			const done = await fetch(dest, {
				method: 'PUT',
				headers: uploadHeaders,
				body: new Uint8Array(track.bytes),
				credentials: 'omit',
				redirect: 'manual',
				signal: AbortSignal.timeout(180000),
			});
			await done.body?.cancel().catch(() => undefined);
			if (!done.ok)
				throw new ApiError(
					{ method: 'PUT', url: id },
					{
						status: done.status,
						ok: false,
						statusText: 'Storage request failed',
						url: id,
						body: undefined,
					},
					'Stability created an upload slot, but the storage upload failed (' +
						done.status +
						'). Check its status before retrying.',
					{ retryAfter: retryAfter(done) },
				);
		}
		return scrub(value);
	} catch (error) {
		if (error instanceof Error && error.message === 'Response too large')
			throw error;
		if (error instanceof ApiError) throw error;
		if (track)
			throw new Error(
				'Stability issued an upload slot but the file transfer failed. Check its status before retrying.',
			);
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
		record.code ??
		record.name;
	if (typeof code !== 'string' && typeof code !== 'number') return;
	const token = String(code);
	if (!/^[A-Za-z0-9_.:-]{1,96}$/.test(token) || key === token) return;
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

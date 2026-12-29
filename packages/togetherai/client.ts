import { AuthMissingError } from 'corsair/core';
import {
	ApiError,
	FileInputSchema,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
import { routes } from './endpoints/routes';

// Values from the wire are untrusted until the response or event schema validates them.
async function filePart(input: unknown) {
	const file =
		input && typeof input === 'object' && 'contentBase64' in input
			? {
					base64: input.contentBase64,
					filename: 'fileName' in input ? input.fileName : undefined,
					contentType: 'contentType' in input ? input.contentType : undefined,
				}
			: input &&
					typeof input === 'object' &&
					'filename' in input &&
					input.filename === ''
				? // An empty name would hide the one in the link.
					{ ...input, filename: undefined }
				: input;
	return resolveFileInput(FileInputSchema.parse(file), {
		maxBytes: 80_000_000,
	});
}

const multipart = new Set<string>([
	'files.upload',
	'audio.transcribe',
	'audio.translate',
]);
const binaryDownloads = new Set<string>([
	'files.download',
	'audio.synthesizeSpeech',
]);
const binaryUploads = new Set<string>([]);
async function encodePayload(id: string, body: unknown, headers: Headers) {
	if (body === undefined) return;
	if (binaryUploads.has(id)) {
		const file = await filePart(body);
		headers.set('Content-Type', file.contentType);

		return Buffer.from(file.bytes);
	}
	if (!multipart.has(id)) return JSON.stringify(body);

	headers.delete('Content-Type');
	const form = new FormData();
	for (const [key, input] of Object.entries(body as Record<string, unknown>)) {
		if (input == null) continue;

		for (const value of Array.isArray(input) ? input : [input]) {
			if (value == null) continue;
			if (['file', 'files', 'externalEvidence', 'favicon'].includes(key)) {
				if (
					(id === 'audio.transcribe' || id === 'audio.translate') &&
					key === 'file'
				) {
					const link =
						typeof value === 'string'
							? value
							: typeof value === 'object' && 'url' in value
								? value.url
								: undefined;
					if (typeof link === 'string' && link.startsWith('https://')) {
						const target = new URL(link);
						if (target.password || target.username)
							throw new Error('Audio URL must not include credentials');
						// Together AI fetches a plain link itself, so a long recording is not
						// copied. A link can't carry a file name or type, so when the caller
						// gives one the file is downloaded and uploaded with it.
						const named =
							typeof value === 'object' &&
							(('filename' in value && value.filename) ||
								('contentType' in value && value.contentType));
						if (!named) {
							form.append(key, link);
							continue;
						}
					}
				}
				const file = await filePart(value);
				form.append(key, file.file, file.filename);
			} else
				form.append(
					key,
					typeof value === 'object' ? JSON.stringify(value) : String(value),
				);
		}
	}
	return form;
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
			if (size > 128 * 1024 * 1024) {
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
	'kubeconfig',
	'apikey',
	'accesstoken',
	'privatekey',
	'secretkey',
	'environmentvariables',
	'envvars',
	'secrets',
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
			.map(([key, field]) => [
				key,
				key === 'remoteUrl' && typeof field === 'string'
					? field.split(/[?#]/, 1)[0]
					: ownedMaps.has(key)
						? field
						: scrub(field),
			]),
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
			throw new Error('Invalid TogetherAI path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});

	const url = new URL(
		(id === 'chat.complete'
			? 'https://api-inference.together.ai'
			: 'https://api.together.ai') + target,
	);
	const headers = new Headers({ Accept: 'application/json' });
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('togetherai', 'api_key');
	headers.set('Authorization', 'Bearer ' + key);
	if (typeof fields.idempotencyKey === 'string') {
		headers.set('Idempotency-Key', fields.idempotencyKey);
		fields.idempotencyKey = undefined;
	}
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

	if (binaryDownloads.has(id)) headers.set('Accept', '*/*');
	const payload = await encodePayload(id, body, headers);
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
			'TogetherAI connection failed.' +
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
			'TogetherAI ' +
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
		const bytes = await read(response);
		if (binaryDownloads.has(id))
			return bytes.length === 0
				? undefined
				: toFileOutput(bytes, response.headers.get('content-type'), {
						text: false,
						maxBytes: 96 * 1024 * 1024,
						filename: id.split('.').pop(),
					});
		const text = bytes.toString('utf8');
		const value: unknown = JSON.parse(text);
		if (
			id === 'images.create' &&
			value &&
			typeof value === 'object' &&
			'data' in value &&
			Array.isArray(value.data)
		) {
			for (const [index, item] of value.data.entries()) {
				if (typeof item?.b64_json !== 'string') continue;
				const encoded = item.b64_json.replace(
					/^data:image\/[a-z0-9.+-]+;base64,/i,
					'',
				);
				if (
					!encoded ||
					encoded.length % 4 !== 0 ||
					!/^[A-Za-z0-9+/]+={0,2}$/.test(encoded)
				)
					throw new Error('Invalid image encoding');
				const bytes = Buffer.from(encoded, 'base64');
				if (!bytes.length || bytes.toString('base64') !== encoded)
					throw new Error('Invalid image encoding');
				const type =
					bytes[0] === 255
						? 'image/jpeg'
						: bytes[0] === 82
							? 'image/webp'
							: 'image/png';
				const file = toFileOutput(bytes, type, {
					filename: 'image-' + index + '.' + type.split('/')[1],
					text: false,
					maxBytes: 96 * 1024 * 1024,
				});
				const { b64_json: _raw, ...metadata } = item;
				value.data[index] = { ...metadata, file };
			}
		}
		return scrub(value);
	} catch (error) {
		if (error instanceof Error && error.message === 'Response too large')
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

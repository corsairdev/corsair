import type { FileInput, FileOutput } from 'corsair/http';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import type { AwsServiceModel, AwsShapeRef } from './model';
import { SCALAR_REFS } from './model';

/** Largest body an operation reads into memory to send (an S3 object upload). */
export const AWS_UPLOAD_MAX_BYTES = 100 * 1024 * 1024;

/** Largest streamed body an operation reads back (an S3 object download). */
export const AWS_DOWNLOAD_MAX_BYTES = 100 * 1024 * 1024;

const BASE64 = /^[A-Za-z0-9+/\r\n]*={0,2}$/;

function fail(path: string, message: string): never {
	throw new Error(`[aws] ${path || 'input'}: ${message}`);
}

function toDate(value: unknown, path: string): Date {
	if (value instanceof Date) {
		if (Number.isNaN(value.getTime())) fail(path, 'not a valid date');
		return value;
	}
	if (typeof value === 'number') {
		if (!Number.isFinite(value)) fail(path, 'not a valid timestamp');
		// Epoch seconds, as AWS writes them; milliseconds would land in the year 50000.
		return new Date(value * 1000);
	}
	if (typeof value === 'string') {
		const trimmed = value.trim();
		const date = /^\d+(\.\d+)?$/.test(trimmed)
			? new Date(Number(trimmed) * 1000)
			: new Date(trimmed);
		if (Number.isNaN(date.getTime())) {
			fail(path, 'not an ISO 8601 date-time or epoch seconds');
		}
		return date;
	}
	return fail(path, 'expected a date-time');
}

function fromBase64(value: string, path: string): Uint8Array {
	const clean = value.replace(/\s+/g, '');
	if (!BASE64.test(clean) || clean.length % 4 === 1)
		fail(path, 'not valid base64');
	return new Uint8Array(Buffer.from(clean, 'base64'));
}

/** UTF-8 bytes of a string, refused before encoding when it can't fit. */
function utf8(value: string, path: string): Uint8Array {
	// A UTF-16 code unit is at most 3 UTF-8 bytes.
	if (value.length > AWS_UPLOAD_MAX_BYTES) fail(path, 'larger than 100 MB');
	const bytes = new TextEncoder().encode(value);
	return withinLimit(bytes, path);
}

function withinLimit(bytes: Uint8Array, path: string): Uint8Array {
	if (bytes.byteLength > AWS_UPLOAD_MAX_BYTES) fail(path, 'larger than 100 MB');
	return bytes;
}

function toBlob(value: unknown, path: string): Uint8Array {
	if (value instanceof Uint8Array) return withinLimit(value, path);
	if (typeof value === 'string') return utf8(value, path);
	if (value && typeof value === 'object' && 'base64' in value) {
		return fromBase64(String((value as { base64: unknown }).base64), path);
	}
	return fail(path, 'expected a string or {base64}');
}

export type ResolvedBody = { bytes: Uint8Array; contentType?: string };

/** A streamed body (`Body` of `s3.putObject`) as bytes, with its type when the caller gave one. */
export async function toBody(
	value: unknown,
	path: string,
): Promise<ResolvedBody> {
	if (value instanceof Uint8Array) return { bytes: withinLimit(value, path) };
	if (typeof value === 'string') return { bytes: utf8(value, path) };
	if (typeof Blob !== 'undefined' && value instanceof Blob) {
		// Checked before reading: a Blob says its size.
		if (value.size > AWS_UPLOAD_MAX_BYTES) fail(path, 'larger than 100 MB');
		const bytes = new Uint8Array(await value.arrayBuffer());
		return { bytes, contentType: value.type || undefined };
	}
	if (value && typeof value === 'object') {
		const record = value as Record<string, unknown>;
		const contentType =
			typeof record.contentType === 'string' ? record.contentType : undefined;
		if (typeof record.text === 'string') {
			return { bytes: utf8(record.text, path), contentType };
		}
		if (typeof record.base64 === 'string') {
			// Line breaks (base64 wrapped at 76) don't count: measured once they're gone.
			const clean = record.base64.replace(/\s+/g, '');
			// Every 4 base64 characters are 3 bytes: refused before decoding.
			if ((clean.length / 4) * 3 > AWS_UPLOAD_MAX_BYTES + 3) {
				fail(path, 'larger than 100 MB');
			}
			const bytes = withinLimit(fromBase64(clean, path), path);
			return { bytes, contentType };
		}
		if (typeof record.url === 'string') {
			// Core downloads public URLs only (no private or internal addresses).
			const file = await resolveFileInput(value as FileInput, {
				maxBytes: AWS_UPLOAD_MAX_BYTES,
				fallbackName: 'file',
			});
			return {
				bytes: file.bytes,
				contentType: contentType ?? (file.contentType || undefined),
			};
		}
	}
	return fail(path, 'expected a string, {text}, {base64} or {url}');
}

/**
 * The validated input in the SDK's types, walked by the model: timestamps
 * become Dates, binary fields Uint8Arrays, a streamed body bytes. Everything
 * else is passed as it is. `region` is not an AWS member and is left out.
 */
export async function toSdkInput(
	model: AwsServiceModel,
	ref: AwsShapeRef | null,
	value: Record<string, unknown>,
): Promise<{ input: Record<string, unknown>; bodyType?: string }> {
	let bodyType: string | undefined;

	async function walk(
		shapeRef: AwsShapeRef,
		v: unknown,
		path: string,
	): Promise<unknown> {
		if (v === undefined || v === null) return v;
		if (SCALAR_REFS.has(shapeRef)) {
			switch (shapeRef) {
				case 't':
					return toDate(v, path);
				case 'B':
					return toBlob(v, path);
				case 'S': {
					const body = await toBody(v, path);
					bodyType = bodyType ?? body.contentType;
					return body.bytes;
				}
				default:
					return v;
			}
		}
		const shape = model.shapes[shapeRef];
		if (!shape) return v;
		if ('m' in shape || 'u' in shape) {
			const members = 'm' in shape ? shape.m : shape.u;
			const record = v as Record<string, unknown>;
			const out: Record<string, unknown> = {};
			const defaults = 'df' in shape ? shape.df : undefined;
			for (const [name, memberRef] of members) {
				if (record[name] === undefined) {
					// A required member with a default goes with it, as Smithy has clients do.
					if (defaults && Object.hasOwn(defaults, name))
						out[name] = defaults[name];
					continue;
				}
				out[name] = await walk(
					memberRef,
					record[name],
					path ? `${path}.${name}` : name,
				);
			}
			return out;
		}
		if ('l' in shape) {
			const list = v as unknown[];
			const out: unknown[] = [];
			for (let index = 0; index < list.length; index++) {
				out.push(await walk(shape.l, list[index], `${path}[${index}]`));
			}
			return out;
		}
		if ('k' in shape) {
			const out: Record<string, unknown> = {};
			for (const [entry, item] of Object.entries(
				v as Record<string, unknown>,
			)) {
				// Map keys can be the caller's own data: the path names the map only.
				out[entry] = await walk(shape.v, item, `${path}{}`);
			}
			return out;
		}
		return v;
	}

	const { region: _region, ...members } = value;
	if (!ref) return { input: {} };
	const input = (await walk(ref, members, '')) as Record<string, unknown>;
	return { input, ...(bodyType ? { bodyType } : {}) };
}

type SdkStream = {
	transformToByteArray: () => Promise<Uint8Array>;
};

function isSdkStream(value: unknown): value is SdkStream {
	return (
		typeof value === 'object' &&
		value !== null &&
		typeof (value as { transformToByteArray?: unknown })
			.transformToByteArray === 'function'
	);
}

/**
 * The SDK's answer as JSON: Dates as ISO 8601 strings, bytes as base64 (or
 * UTF-8 text for the `text` members), a streamed body as a file output.
 * `$metadata` (the HTTP status and request id) is left out.
 */
export async function fromSdkOutput(
	output: Record<string, unknown>,
	options: {
		text?: readonly string[];
		filename?: string;
		contentType?: string;
		/** The size AWS states (S3's ContentLength): a body over the limit isn't read. */
		contentLength?: number;
	} = {},
): Promise<Record<string, unknown>> {
	const textMembers = new Set(options.text ?? []);

	async function walk(v: unknown, top: string | undefined): Promise<unknown> {
		if (v === undefined) return undefined;
		if (v === null) return null;
		if (v instanceof Date) return v.toISOString();
		if (v instanceof Uint8Array) {
			if (top && textMembers.has(top)) return new TextDecoder().decode(v);
			return { base64: Buffer.from(v).toString('base64') };
		}
		if (isSdkStream(v)) {
			if ((options.contentLength ?? 0) > AWS_DOWNLOAD_MAX_BYTES) {
				// Closes the connection without reading the body.
				(v as { destroy?: () => void }).destroy?.();
				return {
					contentType: options.contentType ?? 'application/octet-stream',
					byteLength: options.contentLength as number,
					contentOmitted: 'over_limit',
				} satisfies FileOutput;
			}
			const bytes = await v.transformToByteArray();
			if (bytes.byteLength > AWS_DOWNLOAD_MAX_BYTES) {
				return {
					contentType: options.contentType ?? 'application/octet-stream',
					byteLength: bytes.byteLength,
					contentOmitted: 'over_limit',
				} satisfies FileOutput;
			}
			return toFileOutput(bytes, options.contentType, {
				...(options.filename ? { filename: options.filename } : {}),
			});
		}
		if (Array.isArray(v))
			return Promise.all(v.map((item) => walk(item, undefined)));
		if (typeof v === 'object') {
			const out: Record<string, unknown> = {};
			for (const [key, item] of Object.entries(v as Record<string, unknown>)) {
				const converted = await walk(item, undefined);
				if (converted !== undefined) out[key] = converted;
			}
			return out;
		}
		if (typeof v === 'bigint') return v.toString();
		return v;
	}

	const out: Record<string, unknown> = {};
	for (const [key, value] of Object.entries(output)) {
		if (key === '$metadata') continue;
		const converted = await walk(value, key);
		if (converted !== undefined) out[key] = converted;
	}
	return out;
}

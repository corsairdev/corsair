import type { OpenAPIConfig, RateLimitConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

const base = 'https://www.oksign.be/services/rest/v1';
const rateLimit: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
};
const noDek = /no dek found/i;

export async function tryGetStoredKey(
	getter: (() => Promise<string | null | undefined>) | undefined,
): Promise<string | undefined> {
	if (!getter) return undefined;
	try {
		const value = await getter();
		return value?.trim() || undefined;
	} catch (error) {
		if (error instanceof Error && noDek.test(error.message)) return undefined;
		throw error;
	}
}

export const docIdPattern =
	/^\d{4,8}-[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$/;
export const signerIdPattern = /^bt_\d{8}-\d{4}-\d{4}-\d{4}-\d{12}$/;

export function oksignKey(value: string): string {
	const key = value.trim();
	if (!/^\d{3,12};[A-Za-z0-9-]{8,80};[A-Za-z0-9_-]{1,40}$/.test(key)) {
		throw new Error('OKSign key is invalid');
	}
	return key;
}

export function oksignDocId(value: string): string {
	const id = value.trim();
	if (!docIdPattern.test(id)) throw new Error('document id is invalid');
	return id;
}

export function oksignSignerId(value: string): string {
	const id = value.trim();
	if (!signerIdPattern.test(id)) throw new Error('signer id is invalid');
	return id;
}

export function oksignName(value: string): string {
	const name = value.trim();
	if (!/^[\p{L}\p{N} .,'-]{1,80}$/u.test(name))
		throw new Error('name is invalid');
	return name;
}

export function oksignEmail(value: string): string {
	const email = value.trim();
	if (!/^[^\s@]{1,80}@[^\s@]{1,80}$/.test(email))
		throw new Error('email is invalid');
	return email;
}

export function oksignUrl(value: string): string {
	if (value === '') return '';
	if (!/^https:\/\/[^\s]{1,200}$/.test(value))
		throw new Error('url is invalid');
	return value;
}

const MAX_PDF_BYTES = 12582912;

/** Decodes base64 PDF content into a binary body so bytes above 0x7f survive. */
export function oksignPdf(base64: string): Blob {
	const compact = base64.replace(/\s+/g, '');
	if (!/^[A-Za-z0-9+/]+={0,2}$/.test(compact) || compact.length % 4 !== 0) {
		throw new Error('pdf is invalid');
	}
	const binary = atob(compact);
	if (!binary.startsWith('%PDF') || binary.length > MAX_PDF_BYTES) {
		throw new Error('pdf is invalid');
	}
	const bytes = new Uint8Array(binary.length);
	for (let index = 0; index < binary.length; index += 1) {
		bytes[index] = binary.charCodeAt(index);
	}
	return new Blob([bytes], { type: 'application/pdf' });
}

export function oksignConfig(
	key: string,
	extra: Record<string, string> = {},
): OpenAPIConfig {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			'x-oksign-authorization': key,
			...extra,
		},
	};
}

export async function oksignCall(args: {
	key: string;
	method: 'GET' | 'POST' | 'DELETE';
	path: string;
	headers?: Record<string, string>;
	body?: unknown;
	mediaType?: string;
}): Promise<unknown> {
	try {
		return await request(
			oksignConfig(args.key, args.headers),
			{
				method: args.method,
				url: args.path,
				...(args.body === undefined ? {} : { body: args.body }),
				...(args.mediaType ? { mediaType: args.mediaType } : {}),
			},
			{ rateLimitConfig: rateLimit },
		);
	} catch (error) {
		if (!(error instanceof ApiError)) throw error;
		const secret = args.key;
		const url = error.url.split(secret).join('[redacted]');
		const requestText = JSON.stringify(error.request);
		throw new ApiError(
			{
				method: args.method,
				url: requestText.includes(secret) ? '' : url,
			},
			{
				ok: false,
				url,
				status: error.status,
				statusText: error.statusText,
				body: undefined,
			},
			`OKSign HTTP ${error.status}`,
			{
				retryAfter: error.retryAfter,
				rateLimitReset: error.rateLimitReset,
				rateLimitRemaining: error.rateLimitRemaining,
				rateLimitLimit: error.rateLimitLimit,
			},
		);
	}
}

export function oksignRecord(
	value: unknown,
): Record<string, unknown> | undefined {
	if (!value || typeof value !== 'object' || Array.isArray(value))
		return undefined;
	return value as Record<string, unknown>;
}

export function oksignOk(
	value: unknown,
	options: { allowBare?: boolean } = {},
): Record<string, unknown> {
	const row = oksignRecord(value);
	if (!row) throw new Error('OKSign response is invalid');
	if (row.status === 'FAILED') throw new Error('OKSign request failed');
	// Every documented reply carries status OK, except the bare credits example.
	if (row.status !== 'OK' && !(options.allowBare && row.status === undefined)) {
		throw new Error('OKSign response is invalid');
	}
	return row;
}

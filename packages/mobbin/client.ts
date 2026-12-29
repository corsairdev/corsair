import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import { z } from 'zod';

/** Mobbin REST API. https://docs.mobbin.com/api/quickstart */
export const MOBBIN_API_BASE = 'https://api.mobbin.com';

/**
 * One call to the Mobbin API with the workspace's API key as a Bearer token.
 * Core's `request()` retries a 429 three times, honouring Mobbin's
 * `Retry-After` header (60 requests per 60 seconds per workspace).
 */
export async function mobbinRequest<T>(
	method: 'POST',
	path: string,
	key: string,
	// `unknown` because each endpoint sends its own validated input shape.
	body: Record<string, unknown>,
): Promise<T> {
	const token = key.trim();
	if (!token) throw new AuthMissingError('mobbin', 'api_key');
	// A control character makes the Headers constructor throw a TypeError that
	// quotes the whole header, key included.
	if (/[\u0000-\u001f\u007f]/.test(token)) {
		throw new Error('mobbin: the API key contains a control character');
	}
	const config: OpenAPIConfig = {
		BASE: MOBBIN_API_BASE,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${token}`,
		},
	};
	const options: ApiRequestOptions = {
		method,
		url: path,
		body,
		mediaType: 'application/json',
	};
	try {
		return await request<T>(config, options);
	} catch (error) {
		if (error instanceof ApiError) throw withoutRequestData(error, token);
		throw error;
	}
}

/**
 * Mobbin's error body is `{ error: { code, message } }`. The code and message
 * say what to fix ("Team or Enterprise plan required"), so they are kept, with
 * the key scrubbed and the length capped; the rest of the body is dropped.
 */
// `unknown` because an error body is whatever JSON (or text) Mobbin sent.
export function providerMessage(body: unknown): string | undefined {
	if (typeof body === 'string') return body.trim() || undefined;
	if (!body || typeof body !== 'object') return undefined;
	const error = (body as { error?: unknown }).error;
	if (!error || typeof error !== 'object') return undefined;
	const { code, message } = error as { code?: unknown; message?: unknown };
	const text = typeof message === 'string' ? message.trim() : '';
	const prefix = typeof code === 'string' && code.trim() ? `${code}: ` : '';
	return text ? `${prefix}${text}` : prefix.replace(/: $/, '') || undefined;
}

function withoutRequestData(error: ApiError, key: string): ApiError {
	const detail = providerMessage(error.body)
		?.split(key)
		.join('[redacted]')
		.slice(0, 300);
	return new ApiError(
		{
			method: error.request.method,
			url: error.request.url.split('?')[0] ?? '',
		},
		{
			url: error.url.split('?')[0] ?? '',
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: detail ? { message: detail } : undefined,
		},
		detail
			? `Mobbin HTTP ${error.status}: ${detail}`
			: `Mobbin HTTP ${error.status}`,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

// Matches only core's "no DEK on this account" error
// (core/auth/key-manager.ts: `No DEK found for account ...`). An account that
// was never given a stored key has no DEK, which means "no stored key"; any
// other failure (decryption, database) is real and propagates.
const NO_DEK_ERROR_PATTERN = /no dek found/i;

export async function tryGetStoredKey(
	getter: (() => Promise<string | null | undefined>) | undefined,
): Promise<string | undefined> {
	if (!getter) return undefined;
	try {
		const value = await getter();
		return value?.trim() || undefined;
	} catch (error) {
		if (error instanceof Error && NO_DEK_ERROR_PATTERN.test(error.message))
			return undefined;
		throw error;
	}
}

// Mobbin's documented 200 response (openapi.json, `POST /v1/screens/search`).
// A reply that doesn't match is an error, never an empty success (R8).
const ScreenImage = z.object({
	url: z.string(),
	width: z.number().int().nullish(),
	height: z.number().int().nullish(),
	url_expires_at: z.string(),
});

const Screen = z.object({
	id: z.string(),
	image: ScreenImage,
	mobbin_url: z.string(),
	app_name: z.string(),
	platform: z.enum(['ios', 'web']),
});

const SearchResponse = z.object({ screens: z.array(Screen) });

export type MobbinScreen = {
	id: string;
	image: {
		url: string;
		width?: number;
		height?: number;
		url_expires_at: string;
	};
	mobbin_url: string;
	app_name: string;
	platform: 'ios' | 'web';
};

/**
 * The matching screens. The deprecated top-level `image_url` is dropped:
 * Mobbin documents `image.url` as its replacement.
 */
// `unknown` because the reply is unchecked JSON until the schema accepts it.
export function projectSearch(body: unknown): { screens: MobbinScreen[] } {
	const parsed = SearchResponse.safeParse(body);
	if (!parsed.success) {
		// The issues are left out: they can quote values from the reply.
		throw new Error('mobbin: unexpected screens search response from Mobbin');
	}
	return {
		screens: parsed.data.screens.map((screen) => ({
			id: screen.id,
			image: {
				url: screen.image.url,
				width: screen.image.width ?? undefined,
				height: screen.image.height ?? undefined,
				url_expires_at: screen.image.url_expires_at,
			},
			mobbin_url: screen.mobbin_url,
			app_name: screen.app_name,
			platform: screen.platform,
		})),
	};
}

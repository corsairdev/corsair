import type { ApiRequestOptions } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { z } from 'zod';

export function infisicalOrigin(siteUrl = 'https://app.infisical.com'): string {
	const url = new URL(siteUrl);
	const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (
		(url.protocol !== 'https:' && !(loopback && url.protocol === 'http:')) ||
		url.username ||
		url.password ||
		url.search ||
		url.hash ||
		url.pathname !== '/'
	) {
		throw new Error(
			'Set siteUrl to an Infisical HTTPS origin or a local development origin.',
		);
	}
	return url.origin;
}

export async function callInfisical<S extends z.ZodType>(
	ctx: { key: string; options: { siteUrl?: string } },
	options: ApiRequestOptions,
	schema: S,
): Promise<z.output<S>> {
	try {
		// The HTTP body is untrusted until this operation’s response schema parses it.
		const result = await request<unknown>(
			{
				BASE: infisicalOrigin(ctx.options.siteUrl),
				VERSION: '1',
				WITH_CREDENTIALS: false,
				CREDENTIALS: 'omit',
				TOKEN: ctx.key,
				ENCODE_PATH: encodeURIComponent,
			},
			options,
		);
		return schema.parse(result);
	} catch (error) {
		if (!(error instanceof ApiError)) throw error;
		// The request and provider error can both contain the plaintext value.
		throw new ApiError(
			{ method: options.method, url: options.url },
			{
				url: options.url,
				ok: false,
				status: error.status,
				statusText: '',
				body: undefined,
			},
			`Infisical request failed (HTTP ${error.status})`,
			{
				retryAfter: error.retryAfter,
				rateLimitReset: error.rateLimitReset,
				rateLimitLimit: error.rateLimitLimit,
				rateLimitRemaining: error.rateLimitRemaining,
			},
		);
	}
}

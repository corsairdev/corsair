import type { KeyBuilderContext } from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { SeaTablePluginOptions, seatableAuthConfig } from './index';

// Do not surface error bodies or headers that may echo credentials or personal data.
function diagnosis(status: number) {
	const reasons: Partial<Record<number, string>> = {
		400: 'Invalid request',
		401: 'Invalid credentials',
		403: 'Access denied',
		404: 'Resource not found',
		429: 'Rate limit or quota exceeded',
	};
	return reasons[status] ?? 'Unexpected HTTP response';
}
export type RequestArgs = Record<string, string | number | boolean | undefined>;

// The transport can receive any JSON value. Only the caller knows the response schema.
async function read(response: Response): Promise<unknown> {
	const reader = response.body?.getReader();
	if (!reader) return;
	const chunks: Uint8Array[] = [];
	let size = 0;
	const limit = 25 * 1024 * 1024;
	for (;;) {
		const { done, value } = await reader.read();
		if (done) break;
		size += value.length;
		if (size > limit) {
			await reader.cancel();
			return;
		}
		chunks.push(value);
	}
	return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}
async function request(
	key: string,
	method: 'GET',
	path: string,
	args: RequestArgs,
) {
	if (!key?.trim()) throw new AuthMissingError('seatable', 'api_key');
	const resource = path.replace(/[{]([a-zA-Z_]+)[}]/g, (_, field: string) =>
		encodeURIComponent(String(args[field])),
	);
	const url = new URL('https://cloud.seatable.io' + resource);
	const headers = new Headers({ Accept: 'application/json' });

	for (const [field, value] of Object.entries(args)) {
		if (!path.includes('{' + field + '}') && value !== undefined)
			url.searchParams.set(field, String(value));
	}

	headers.set('Authorization', 'Bearer ' + key);
	let response: Response;
	try {
		response = await fetch(url, {
			method,
			headers,
			redirect: 'manual',
			signal: AbortSignal.timeout(30000),
		});
	} catch {
		throw new Error('SeaTable connection failed or timed out');
	}
	const body = response.ok
		? await read(response).catch(() => undefined)
		: undefined;
	if (!response.ok) await response.body?.cancel().catch(() => undefined);
	const failed =
		body !== null &&
		typeof body === 'object' &&
		('error' in body || ('success' in body && body.success === false));
	if (
		response.ok &&
		failed &&
		!(path.endsWith('/{row_id}/') && body && '_id' in body)
	)
		throw new Error('SeaTable API response: ' + diagnosis(response.status));
	if (!response.ok) {
		const retry = response.headers.get('Retry-After');
		const delay = retry
			? /^\d+$/.test(retry)
				? Number(retry) * 1000
				: Date.parse(retry) - Date.now()
			: NaN;
		const reason = diagnosis(response.status);
		throw new ApiError(
			{ method, url: path },
			{
				url: path,
				ok: false,
				status: response.status,
				statusText: reason,
				body: { error: reason },
			},
			`SeaTable ${response.status}: ${reason}`,
			{ retryAfter: Number.isFinite(delay) ? Math.max(0, delay) : undefined },
		);
	}
	return body;
}

export async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
): Promise<string | undefined> {
	try {
		return (await get()) || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

const exchangePath = '/api/v2.1/dtable/app-access-token/';
const grant = z.object({
	dtable_uuid: z.uuid(),
	access_token: z.string().regex(/^[!-~]+$/),
});
// The API token never leaves SeaTable Cloud. The exchange response also
// includes a server URL, which is deliberately ignored.
export async function send(
	key: string,
	method: 'GET',
	path: string,
	args: RequestArgs,
) {
	const base = await request(key, 'GET', exchangePath, {});
	if (path === exchangePath) return base;
	const parsed = grant.safeParse(base);
	if (!parsed.success)
		throw new Error('Invalid SeaTable token exchange response');
	const { access_token, dtable_uuid } = parsed.data;
	return request(access_token, method, path, {
		...args,
		base_uuid: dtable_uuid,
	});
}

type Context = KeyBuilderContext<
	SeaTablePluginOptions,
	typeof seatableAuthConfig
>;
// Older runtimes can omit account selection or individual credential getters.
type KeyScope = Pick<Context, 'tenantId'> & {
	hasExplicitAccount?: boolean;
	keys?: Partial<
		Pick<
			Context['keys'],
			'get_api_key' | 'get_webhook_id' | 'get_webhook_secret'
		>
	>;
};

export function createKeyBuilder(options: SeaTablePluginOptions) {
	return async (ctx: KeyScope, source: 'endpoint' | 'webhook') => {
		const local =
			ctx.tenantId === 'default' &&
			'hasExplicitAccount' in ctx &&
			ctx.hasExplicitAccount === false;
		if (source === 'webhook')
			return (await storedValue(() => ctx.keys?.get_webhook_secret?.())) ?? '';
		const saved = await storedValue(() => ctx.keys?.get_api_key?.());
		const allowOption =
			!saved &&
			local &&
			!(await storedValue(() => ctx.keys?.get_webhook_id?.())) &&
			!(await storedValue(() => ctx.keys?.get_webhook_secret?.()));
		const key = saved || (allowOption ? options.key : undefined);
		if (!key || !key.trim() || /[\r\n\x00]/.test(key))
			throw new AuthMissingError('seatable', 'api_key');
		return key;
	};
}

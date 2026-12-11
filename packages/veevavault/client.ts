import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

export const VAULT_VERSION = 'v26.3';
export const VAULT_FILE_MAX_BYTES = 25 * 1024 * 1024;

export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined>,
) {
	try {
		return (await getter())?.trim() || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function vaultOrigin(domain: string): string {
	if (!/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.veevavault\.com$/i.test(domain)) {
		throw new Error('Use the Vault hostname, such as myvault.veevavault.com');
	}
	return `https://${domain.toLowerCase()}`;
}

export type VeevaCredentials = {
	token?: string;
	domain: string;
	callbackUrl?: string;
};

export function credentialsFrom(key: string): VeevaCredentials {
	if (!key) throw new AuthMissingError('veevavault', 'api_key');
	return JSON.parse(key) as VeevaCredentials;
}

export function vaultPageUrl(page: string, origin: string): URL {
	try {
		const target = new URL(page, origin);
		if (
			target.origin === origin &&
			!target.username &&
			!target.password &&
			!target.hash &&
			new RegExp(
				`^/api/${VAULT_VERSION.replace('.', '\\.')}\\/query\\/[A-Za-z0-9._~%+=-]+/?$`,
			).test(target.pathname)
		)
			return target;
	} catch {
		// A rejected page URL can contain tenant data or credentials.
	}
	throw new Error('Use a pagination URL returned by the connected Vault');
}

type Request = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	url: URL;
	route: string;
	body?: string | FormData | URLSearchParams;
	json?: boolean;
	file?: boolean;
	read?: boolean;
};

const envelopeStatus = z.object({
	responseStatus: z.string().optional(),
});
const envelopeError = z.object({
	errors: z
		.array(
			z.object({
				type: z
					.string()
					.regex(/^[A-Z][A-Z0-9_]{2,60}$/)
					.optional(),
			}),
		)
		.optional(),
});

function numberHeader(response: Response, header: string) {
	const value = response.headers.get(header);
	const parsed = value && /^\d+$/.test(value) ? Number(value) : undefined;
	return Number.isSafeInteger(parsed) ? parsed : undefined;
}

function failure(request: Request, response: Response, type?: string) {
	const retry = numberHeader(response, 'Retry-After');
	const status =
		type === 'API_LIMIT_EXCEEDED'
			? 429
			: type === 'INVALID_SESSION_ID' || type === 'INVALID_ACCESS_TOKEN'
				? 401
				: !response.ok
					? response.status
					: 400;
	const executionId = response.headers.get('X-VaultAPI-ExecutionId');
	return new ApiError(
		{ method: request.method, url: request.route },
		{
			url: request.route,
			ok: false,
			status,
			statusText: '',
			body: {
				...(type ? { type } : {}),
				...(executionId && /^[a-zA-Z0-9_-]{1,80}$/.test(executionId)
					? { executionId }
					: {}),
			},
		},
		`Veeva Vault ${status}${type ? `: ${type}` : ''}`,
		{
			retryAfter:
				retry !== undefined
					? retry * 1000
					: type === 'API_LIMIT_EXCEEDED'
						? 10_000
						: undefined,
			rateLimitLimit: numberHeader(response, 'X-VaultAPI-BurstLimit'),
			rateLimitRemaining: numberHeader(
				response,
				'X-VaultAPI-BurstLimitRemaining',
			),
		},
	);
}

async function fileBytes(response: Response) {
	const size = numberHeader(response, 'Content-Length');
	if (size !== undefined && size > VAULT_FILE_MAX_BYTES) {
		await response.body?.cancel().catch(() => undefined);
		throw new Error('Vault file exceeds the 25 MiB transfer limit');
	}
	const reader = response.body?.getReader();
	if (!reader) return new Uint8Array();
	const chunks: Uint8Array[] = [];
	let length = 0;
	try {
		for (;;) {
			const { done, value } = await reader.read();
			if (done) break;
			length += value.byteLength;
			if (length > VAULT_FILE_MAX_BYTES) {
				await reader.cancel().catch(() => undefined);
				throw new Error('Vault file exceeds the 25 MiB transfer limit');
			}
			chunks.push(value);
		}
	} finally {
		reader.releaseLock();
	}
	const bytes = new Uint8Array(length);
	let offset = 0;
	for (const chunk of chunks) {
		bytes.set(chunk, offset);
		offset += chunk.byteLength;
	}
	return bytes;
}

export async function sendVaultRequest(
	credentials: VeevaCredentials,
	request: Request,
): Promise<{
	value: unknown;
	status: number;
	contentType: string | null;
	bytes?: Uint8Array;
}> {
	if (!credentials.token) throw new AuthMissingError('veevavault', 'api_key');
	const headers = new Headers({
		Accept: request.file ? 'application/octet-stream' : 'application/json',
		Authorization: `Bearer ${credentials.token}`,
	});
	if (request.json) headers.set('Content-Type', 'application/json');
	const response = await fetch(request.url, {
		method: request.method,
		headers,
		body: request.body,
		redirect: 'manual',
		signal: AbortSignal.timeout(60_000),
	});
	const contentType = response.headers.get('Content-Type');
	const vendorStatus = response.headers.get('X-VaultAPI-Status')?.toUpperCase();
	if (
		request.file &&
		response.ok &&
		vendorStatus !== 'FAILURE' &&
		vendorStatus !== 'EXCEPTION' &&
		(!contentType?.includes('json') ||
			response.headers.get('Content-Disposition')?.startsWith('attachment'))
	) {
		return {
			value: undefined,
			status: response.status,
			contentType,
			bytes: await fileBytes(response),
		};
	}
	const raw = await response.text().catch((error: unknown) => {
		if (!response.ok || !request.read) return '';
		throw error;
	});
	let value: unknown;
	if (raw.trim()) {
		try {
			value = JSON.parse(raw);
		} catch {
			if (request.read && response.ok)
				throw new Error('Vault returned an invalid JSON response');
		}
	}
	const result = envelopeStatus.safeParse(value);
	const bodyStatus = result.success
		? result.data.responseStatus?.toUpperCase()
		: undefined;
	if (
		!response.ok ||
		[vendorStatus, bodyStatus].some(
			(status) => status === 'FAILURE' || status === 'EXCEPTION',
		)
	) {
		const details = envelopeError.safeParse(value);
		throw failure(
			request,
			response,
			details.success ? details.data.errors?.[0]?.type : undefined,
		);
	}
	return { value, status: response.status, contentType };
}

export const vaultCredentialField =
	/^(?:authorization|headers|cookies?|client[_-]?secret|password|session[_-]?id|api[_-]?key|access[_-]?token|refresh[_-]?token|token__sys|secret__sys|ssn|social_security_number|passport_number|tax_id)$/i;

export function cleanVaultOutput(value: unknown, depth = 0): unknown {
	if (depth > 35) return undefined;
	if (typeof value === 'string' && /^veeva-vault-[a-f0-9-]{12,}$/i.test(value))
		return '[REDACTED]';
	if (Array.isArray(value))
		return value.map((item) => cleanVaultOutput(item, depth + 1));
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([key]) => !vaultCredentialField.test(key))
			.map(([key, member]) => [key, cleanVaultOutput(member, depth + 1)]),
	);
}

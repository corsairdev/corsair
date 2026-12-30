import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

export type NpmRequest = {
	path: string;
	query?: Record<string, string | number | undefined>;
	method?: 'GET' | 'PUT' | 'DELETE';
	body?: string;
	auth?: 'required';
	downloads?: boolean;
	abbreviated?: boolean;
};

const registry = 'https://registry.npmjs.org';
const downloads = 'https://api.npmjs.org';

function retryDelay(value: string | null): number | undefined {
	if (!value) return undefined;
	const delay = /^\d+$/.test(value)
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isSafeInteger(delay) ? Math.max(0, delay) : undefined;
}

// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function send(key: string, req: NpmRequest): Promise<unknown> {
	const base = req.downloads ? downloads : registry;
	const method = req.method ?? 'GET';
	if (!key && (req.auth === 'required' || method !== 'GET'))
		throw new AuthMissingError('npm', 'api_key');
	const url = new URL(base + req.path);
	for (const [k, v] of Object.entries(req.query ?? {})) {
		if (v !== undefined) url.searchParams.set(k, String(v));
	}
	const headers: Record<string, string> = {
		Accept: req.abbreviated
			? 'application/vnd.npm.install-v1+json'
			: 'application/json',
	};
	if (key && !req.downloads) headers.Authorization = 'Bearer ' + key;
	if (req.body !== undefined) headers['Content-Type'] = 'application/json';
	const caution =
		method === 'GET' ? '' : ' Check distTags.list before trying again.';
	try {
		// Core's default transport follows redirects. Keep both registry credentials
		// and private package names on their original host, even for a redirect.
		const response = await fetch(url.href, {
			method,
			headers,
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(30000),
			body: JSON.stringify(req.body),
		});
		if (!response.ok) {
			void response.body?.cancel().catch(() => {});
			const status = response.status;
			const reason =
				(
					{
						401: 'Token rejected or interactive authentication required',
						403: 'Insufficient permission or additional authentication required',
						404: 'Resource not found or not visible to this account',
						429: 'Rate limit reached',
					} as Record<number, string>
				)[status] ?? 'Request failed';
			// Registry messages can include private package names and account data.
			throw new ApiError(
				{ url: base, method },
				{ url: base, ok: false, status, statusText: reason, body: undefined },
				'npm ' + status + ' ' + reason + caution,
				{ retryAfter: retryDelay(response.headers.get('retry-after')) },
			);
		}
		if (method !== 'GET') {
			// The CLI accepts an empty result on a tag change. The caller reads
			// the tag map again and checks the exact change before returning it.
			void response.body?.cancel().catch(() => {});
			return undefined;
		}
		return await response.json();
	} catch (error) {
		if (error instanceof ApiError) throw error;
		throw new Error('Could not read the npm response.' + caution);
	}
}

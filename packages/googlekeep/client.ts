import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

const MAX_DOWNLOAD_BYTES = 25 * 1024 * 1024;

export const API_ORIGIN = 'https://keep.googleapis.com';

export type KeepRequest = {
	method: 'GET' | 'POST' | 'DELETE';
	route: string;
	path?: string;
	query?: Record<string, string | number | undefined>;
	body?: unknown;
	sent?: unknown[];
	download?: boolean;
};

export function resourcePath(name: string) {
	return name
		.split('/')
		.map((segment) => {
			if (segment === '.' || segment === '..')
				throw new Error('Invalid Google Keep resource name');
			return encodeURIComponent(segment);
		})
		.join('/');
}

function collectValues(values: unknown[]): string[] {
	const result = new Set<string>();
	const add = (value: unknown) => {
		if (typeof value === 'string') {
			if (
				value.length >= 3 &&
				/[\p{L}\p{N}]/u.test(value) &&
				value !== 'WRITER'
			)
				result.add(value);
		} else if (value && typeof value === 'object') {
			for (const inner of Object.values(value)) add(inner);
		}
	};
	for (const value of values) add(value);
	return [...result].sort((a, b) => b.length - a.length);
}

function redactText(text: string, values: string[]) {
	for (const value of values) {
		if (!/[\p{L}\p{N}]/u.test(value)) continue;
		text = text.replaceAll(value, '[REDACTED]');
	}
	return text
		.replace(/[\w.+%-]+@[\w.-]+\.[a-z]{2,}/gi, '[REDACTED]')
		.replace(
			/\+\d[\d ().-]{5,18}\d|(?<!\w)\(?\d{3}\)?[ .-]\d{3}[ .-]\d{4}(?!\w)/g,
			'[REDACTED]',
		);
}

function quotaInfo(value: unknown): Record<string, unknown> {
	return value && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

function hasExhaustedQuota(value: unknown): boolean {
	const error = quotaInfo(quotaInfo(value).error);
	const details = [
		...(Array.isArray(error.errors) ? error.errors : []),
		...(Array.isArray(error.details) ? error.details : []),
	];
	for (const item of details) {
		const detail = quotaInfo(item);
		if (
			typeof detail.reason === 'string' &&
			/^(?:dailyLimitExceeded(?:Unreg)?|quotaExceeded|QUOTA_EXCEEDED|DAILY_LIMIT_EXCEEDED|MONTHLY_LIMIT_EXCEEDED|variableTermLimitExceeded|variableTermExpiredDailyExceeded)$/i.test(
				detail.reason,
			)
		) {
			return true;
		}
		const metadata = quotaInfo(detail.metadata);
		const limits = [
			metadata.quota_limit,
			metadata.quota_limit_id,
			detail.quotaId,
			...(Array.isArray(detail.violations)
				? detail.violations.map((violation) => quotaInfo(violation).quotaId)
				: []),
		];
		if (
			limits.some(
				(limit) =>
					typeof limit === 'string' &&
					/per[_-]?(?:day|month)|daily|monthly/i.test(limit),
			)
		) {
			return true;
		}
	}
	return (
		typeof error.message === 'string' &&
		/\b(?:daily|monthly)\b.{0,50}\b(?:quota|limit)\b|\b(?:quota|limit)\b.{0,50}\bper (?:day|month)\b/i.test(
			error.message,
		)
	);
}

function googleReason(data: unknown, values: string[]) {
	const envelope =
		data && typeof data === 'object' && 'error' in data
			? data.error
			: undefined;
	const error =
		envelope && typeof envelope === 'object'
			? (envelope as Record<string, unknown>)
			: {};
	const status = typeof error.status === 'string' ? error.status : undefined;
	const violations = Array.isArray(error.details)
		? error.details.flatMap((detail) => {
				if (
					!detail ||
					typeof detail !== 'object' ||
					!Array.isArray(detail.fieldViolations)
				)
					return [];
				return (
					detail.fieldViolations as { field?: unknown; description?: unknown }[]
				).flatMap((item) =>
					typeof item.field === 'string' && typeof item.description === 'string'
						? [`${item.field}: ${item.description}`]
						: [],
				);
			})
		: [];
	return {
		...(status ? { status: redactText(status, values) } : {}),
		...(typeof error.message === 'string'
			? { message: redactText(error.message, values) }
			: {}),
		...(violations.length
			? {
					violations: violations
						.slice(0, 5)
						.map((value) => redactText(value, values)),
				}
			: {}),
	};
}

export function maskGoogleKeepOutput(
	value: unknown,
	token: string,
	depth = 0,
): unknown {
	if (depth > 64) return '[REDACTED]';
	if (typeof value === 'string') {
		const text = token ? value.replaceAll(token, '[REDACTED]') : value;
		return text.replace(/https?:\/\/[^\s<>"']+/gi, (url) =>
			/[?&](?:token|access_token|key|signature|sig|x-goog-[\w-]+)=/i.test(url)
				? '[REDACTED]'
				: url,
		);
	}
	if (Array.isArray(value))
		return value.map((item) => maskGoogleKeepOutput(item, token, depth + 1));
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value).flatMap(([key, item]) =>
			/^(?:authorization|cookie|email|accessToken|refreshToken|secret|password|apiKey|signature)$/i.test(
				key,
			)
				? []
				: [[key, maskGoogleKeepOutput(item, token, depth + 1)]],
		),
	);
}

async function downloadBytes(response: Response) {
	const reader = response.body?.getReader();
	if (!reader) return new Uint8Array();
	let size = 0;
	const chunks: Uint8Array[] = [];
	try {
		for (;;) {
			const { done, value } = await reader.read();
			if (done) break;
			size += value.length;
			if (size > MAX_DOWNLOAD_BYTES) {
				await reader.cancel();
				throw new Error(
					'The Google Keep attachment exceeds the Corsair file size limit',
				);
			}
			chunks.push(value);
		}
	} finally {
		reader.releaseLock();
	}
	return Buffer.concat(chunks);
}

export async function requestGoogleKeep(
	token: string,
	options: KeepRequest,
): Promise<{
	body: unknown;
	status: number;
	contentType: string | null;
	bytes?: Uint8Array;
}> {
	if (!token) throw new AuthMissingError('googlekeep', 'oauth_2');
	const url = new URL(API_ORIGIN + (options.path ?? options.route));
	for (const [name, value] of Object.entries(options.query ?? {})) {
		if (value !== undefined) url.searchParams.set(name, String(value));
	}
	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		const response = await fetch(url, {
			method: options.method,
			headers: {
				Authorization: `Bearer ${token}`,
				Accept: options.download ? '*/*' : 'application/json',
				...(options.body === undefined
					? {}
					: { 'Content-Type': 'application/json' }),
			},
			body:
				options.body === undefined ? undefined : JSON.stringify(options.body),
			redirect: 'manual',
			signal: AbortSignal.timeout(60_000),
		});
		const status = response.status;
		const contentType = response.headers.get('content-type');
		if (response.ok && options.download) {
			return {
				body: undefined,
				status,
				contentType,
				bytes: await downloadBytes(response),
			};
		}
		const raw = await response.text().catch((error: unknown) => {
			if (response.ok && options.method !== 'GET') return '';
			throw error;
		});
		let body: unknown = raw || undefined;
		if (raw) {
			try {
				body = JSON.parse(raw);
			} catch {
				/* Retain a successful write's raw text. */
			}
		}
		if (response.ok)
			return { body: maskGoogleKeepOutput(body, token), status, contentType };
		const header = response.headers.get('Retry-After');
		const retryAfter = header
			? /^\d+$/.test(header)
				? Number(header) * 1000
				: Date.parse(header) - Date.now()
			: NaN;
		const delay = Number.isFinite(retryAfter)
			? Math.max(0, retryAfter)
			: 1000 * 2 ** attempt;
		if (
			status === 429 &&
			!hasExhaustedQuota(body) &&
			attempt < 3 &&
			waited + delay <= 60_000
		) {
			waited += delay;
			await new Promise((resolve) => setTimeout(resolve, delay));
			continue;
		}
		const sent = [token, ...collectValues(options.sent ?? [])];
		const reason = googleReason(body, sent);
		const statusText = redactText(response.statusText, sent);
		throw new ApiError(
			{ method: options.method, url: options.route },
			{
				ok: false,
				status,
				statusText,
				url: API_ORIGIN + options.route,
				body: reason,
			},
			`Google Keep ${status}: ${reason.message || statusText || 'request failed'}${reason.status ? ` (${reason.status})` : ''}${reason.violations?.length ? ` ${reason.violations.join('; ')}` : ''}`,
			{ retryAfter: Number.isFinite(retryAfter) ? delay : undefined },
		);
	}
}

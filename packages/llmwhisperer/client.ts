import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/** US Cloud. EU is https://llmwhisperer-api.eu-west.unstract.com */
export const LLMWHISPERER_BASE =
	'https://llmwhisperer-api.us-central.unstract.com';

const TRANSPORT_RETRY_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
	isRateLimitError: (status) => status === 429,
};

/** v2 hashes can hold a `|` (e.g. `37efd|e92b...`). */
const HASH = /^[A-Za-z0-9_|-]{8,200}$/;
const NAME = /^[A-Za-z0-9][A-Za-z0-9._-]{0,80}$/;

export function whisperHash(value: string): string {
	if (!HASH.test(value)) throw new Error('llmwhisperer: invalid whisper_hash');
	return value;
}

export function webhookName(value: string): string {
	if (!NAME.test(value)) throw new Error('llmwhisperer: invalid webhook_name');
	return value;
}

export function documentUrl(value: string): string {
	let url: URL;
	try {
		url = new URL(value);
	} catch {
		throw new Error('llmwhisperer: invalid document url');
	}
	if (url.protocol !== 'https:' || url.username || url.password) {
		throw new Error('llmwhisperer: invalid document url');
	}
	return url.toString();
}

export function whisperBase(input?: string): string {
	const raw = input?.trim() || LLMWHISPERER_BASE;
	let url: URL;
	try {
		url = new URL(raw);
	} catch {
		throw new Error('llmwhisperer: invalid baseUrl');
	}
	if (
		url.protocol !== 'https:' ||
		url.username ||
		url.password ||
		!url.hostname.endsWith('.unstract.com')
	) {
		throw new Error('llmwhisperer: invalid baseUrl');
	}
	return url.origin;
}

export async function llmwhispererRequest<T>(args: {
	method: 'GET' | 'POST' | 'PUT' | 'DELETE';
	path: string;
	key: string;
	baseUrl?: string;
	query?: Record<string, string | undefined>;
	body?: Record<string, unknown> | string;
	mediaType?: string;
}): Promise<T> {
	if (!args.key.trim()) throw new AuthMissingError('llmwhisperer', 'api_key');
	// A header-invalid key makes `new Headers` throw a TypeError that quotes it.
	if (/[\r\n\0]/.test(args.key))
		throw new Error('llmwhisperer: api key contains invalid characters');
	const query = definedQuery(args.query);
	const config: OpenAPIConfig = {
		BASE: whisperBase(args.baseUrl),
		VERSION: '2',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			'unstract-key': args.key,
		},
	};
	const hasBody = args.body !== undefined;
	const options: ApiRequestOptions = hasBody
		? Object.keys(query).length === 0
			? {
					method: args.method,
					url: args.path,
					body: args.body,
					mediaType: args.mediaType ?? 'application/json',
				}
			: {
					method: args.method,
					url: args.path,
					query,
					body: args.body,
					mediaType: args.mediaType ?? 'application/json',
				}
		: Object.keys(query).length === 0
			? { method: args.method, url: args.path }
			: { method: args.method, url: args.path, query };
	try {
		return await request<T>(config, options, {
			rateLimitConfig: TRANSPORT_RETRY_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError) throw withoutSecrets(error);
		throw error;
	}
}

function definedQuery(
	query: Record<string, string | undefined> | undefined,
): Record<string, string> {
	if (!query) return {};
	return Object.fromEntries(
		Object.entries(query).filter(
			(entry): entry is [string, string] => entry[1] !== undefined,
		),
	);
}

function withoutSecrets(error: ApiError): ApiError {
	const url = error.request.url.split('?')[0] ?? '';
	return new ApiError(
		{ method: error.request.method, url },
		{
			url: '',
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: undefined,
		},
		`LLMWhisperer HTTP ${error.status}`,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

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

export function record(value: unknown): Record<string, unknown> | undefined {
	return value && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: undefined;
}

export function defined(
	input: Record<string, unknown>,
): Record<string, unknown> {
	return Object.fromEntries(
		Object.entries(input).filter(([, value]) => value !== undefined),
	);
}

function str(value: unknown): string | undefined {
	return typeof value === 'string' && value.length > 0 ? value : undefined;
}

function num(value: unknown): number | undefined {
	return typeof value === 'number' ? value : undefined;
}

export function projectWhisper(body: unknown): {
	whisper_hash?: string;
	status?: string;
} {
	const row = record(body);
	return defined({
		whisper_hash: str(row?.whisper_hash),
		status: str(row?.status),
	});
}

export function projectStatus(body: unknown): {
	status?: string;
	message?: string;
} {
	const row = record(body);
	return defined({
		status: str(row?.status),
		message: str(row?.message),
	});
}

export function projectDetail(body: unknown): {
	whisper_hash?: string;
	mode?: string;
	tag?: string;
	processed_pages?: number;
	requested_pages?: number;
	total_pages?: number;
	processing_time_in_seconds?: number;
} {
	const row = record(body);
	return defined({
		whisper_hash: str(row?.whisper_hash),
		mode: str(row?.mode),
		tag: str(row?.tag),
		processed_pages: num(row?.processed_pages),
		requested_pages: num(row?.requested_pages),
		total_pages: num(row?.total_pages),
		processing_time_in_seconds: num(row?.processing_time_in_seconds),
	});
}

export function projectText(body: unknown): { text: string } {
	if (typeof body === 'string') return { text: body };
	return { text: str(record(body)?.result_text) ?? '' };
}

export function projectHighlights(body: unknown): {
	lines: {
		line: string;
		page?: number;
		base_y?: number;
		height?: number;
		page_height?: number;
	}[];
} {
	const lines = Object.entries(record(body) ?? {}).flatMap(([line, value]) => {
		if (!/^\d+$/.test(line)) return [];
		const row = record(value);
		const box = {
			page: num(row?.page),
			base_y: num(row?.base_y),
			height: num(row?.height),
			page_height: num(row?.page_height),
		};
		return [
			{
				line,
				...Object.fromEntries(
					Object.entries(box).filter(([, v]) => v !== undefined),
				),
			},
		];
	});
	return { lines };
}

export function projectUsage(body: unknown): {
	subscription_plan?: string;
	monthly_quota?: number;
	daily_quota?: number;
	current_page_count?: number;
	today_page_count?: number;
	overage_page_count?: number;
} {
	const row = record(body);
	return defined({
		subscription_plan: str(row?.subscription_plan),
		monthly_quota: num(row?.monthly_quota),
		daily_quota: num(row?.daily_quota),
		current_page_count: num(row?.current_page_count),
		today_page_count: num(row?.today_page_count),
		overage_page_count: num(row?.overage_page_count),
	});
}

export function projectUsageStats(body: unknown): {
	tag?: string;
	start_date?: string;
	end_date?: string;
	usage: { pages_processed?: number; service_type?: string }[];
} {
	const row = record(body);
	const usage = Array.isArray(row?.usage)
		? row.usage.map((item) => {
				const entry = record(item);
				return defined({
					pages_processed: num(entry?.pages_processed),
					service_type: str(entry?.service_type),
				});
			})
		: [];
	return defined({
		tag: str(row?.tag),
		start_date: str(row?.start_date),
		end_date: str(row?.end_date),
		usage,
	}) as {
		tag?: string;
		start_date?: string;
		end_date?: string;
		usage: { pages_processed?: number; service_type?: string }[];
	};
}

export function projectWebhook(body: unknown): {
	webhook_name?: string;
	url?: string;
} {
	const row = record(body);
	return defined({
		webhook_name: str(row?.webhook_name),
		url: str(row?.url),
	});
}

export function projectOk(): { success: true } {
	return { success: true };
}

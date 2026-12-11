import { setTimeout as delay } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { asErrorRecord, redactProviderText } from './error-detail';

export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined>,
): Promise<string | undefined> {
	try {
		return (await getter()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

function retryAfterMs(value: string | null): number | undefined {
	if (!value) return undefined;
	if (/^\d+$/.test(value)) return Number(value) * 1000;
	const date = Date.parse(value);
	return Number.isFinite(date) ? Math.max(date - Date.now(), 0) : undefined;
}

function readVendorError(
	body: unknown,
	key: string,
	input: Record<string, unknown>,
) {
	const provider = asErrorRecord(body);
	const { code, name } = provider;
	const scrub = redactProviderText(key, input, 'enrichlayer.com');
	const redact = (value: string) =>
		value.length > 4096
			? '[Provider error text exceeded 4096 characters]'
			: scrub(value);
	const nested = asErrorRecord(provider.error);
	const candidates = [
		provider.description,
		provider.error_description,
		provider.message,
		provider.detail,
		nested.message,
		provider.error,
	];
	const detail = candidates.find(
		(value): value is string => typeof value === 'string' && value.length > 0,
	);
	const list = Array.isArray(provider.errors)
		? provider.errors
		: Array.isArray(provider.detail)
			? provider.detail
			: undefined;
	const errors = list?.slice(0, 20).map((value: unknown) => {
		const issue = asErrorRecord(value);
		return {
			loc: Array.isArray(issue.loc)
				? issue.loc.filter(
						(part): part is string | number =>
							typeof part === 'string' || typeof part === 'number',
					)
				: undefined,
			msg:
				typeof issue.msg === 'string'
					? redact(issue.msg)
					: typeof issue.message === 'string'
						? redact(issue.message)
						: undefined,
			type: typeof issue.type === 'string' ? issue.type : undefined,
		};
	});
	return {
		code: typeof code === 'number' ? code : undefined,
		name: typeof name === 'string' ? redact(name) : undefined,
		description: detail ? redact(detail) : undefined,
		...(typeof provider.error === 'string'
			? { error: redact(provider.error) }
			: {}),
		...(errors?.length ? { errors } : {}),
	};
}

export async function getEnrichLayer(
	key: string,
	path: string,
	query: URLSearchParams,
	input: Record<string, unknown>,
): Promise<unknown> {
	if (!key) throw new AuthMissingError('enrichlayer', 'api_key');
	if (!/^[\x21-\x7e]+$/.test(key)) {
		throw new Error('Enrich Layer API key contains invalid characters');
	}
	const v3 = path.startsWith('/v3/');
	const base = v3 ? 'https://api.enrichlayer.com' : 'https://enrichlayer.com';
	const url = new URL(path, base);
	url.search = query.toString();
	let retryWaitRemaining = 60_000;
	for (let attempt = 0; ; attempt++) {
		const signal = AbortSignal.timeout(v3 ? 300_000 : 90_000);
		const response = await fetch(url, {
			method: 'GET',
			headers: { Accept: 'application/json', Authorization: `Bearer ${key}` },
			redirect: 'manual',
			signal,
		});
		if (response.ok) {
			try {
				const data: unknown = await response.json();
				if (!v3) return data;
				const cost = response.headers.get('X-EnrichLayer-Credit-Cost');
				const creditCost = Number(cost);
				return cost?.trim() && Number.isFinite(creditCost) && creditCost >= 0
					? { data, creditCost }
					: { data };
			} catch {
				if (signal.aborted) throw new Error('Enrich Layer response timed out');
				throw new Error('Enrich Layer returned invalid JSON');
			}
		}
		const retryAfter = retryAfterMs(response.headers.get('Retry-After'));
		const wait = retryAfter ?? 1000 * 2 ** attempt;
		if (
			(response.status === 429 || response.status === 503) &&
			attempt < 3 &&
			wait <= retryWaitRemaining
		) {
			await response.body?.cancel().catch(() => undefined);
			retryWaitRemaining -= wait;
			await delay(wait);
			continue;
		}
		const body: unknown = await response.json().catch(() => undefined);
		const vendor = readVendorError(body, key, input);
		const cachedProfileAgeSeconds = asErrorRecord(body).cachedProfileAgeSeconds;
		const freshness =
			response.status === 409 &&
			v3 &&
			typeof cachedProfileAgeSeconds === 'number' &&
			Number.isSafeInteger(cachedProfileAgeSeconds) &&
			cachedProfileAgeSeconds >= 0;
		if (!v3 && response.status === 403 && !vendor.name && !vendor.description)
			vendor.description = 'You have run out of credits';
		const reason = [
			vendor.name ??
				(vendor.error !== vendor.description ? vendor.error : undefined),
			vendor.description,
			...(vendor.errors ?? []).map(({ loc, msg }) =>
				[loc?.join('.'), msg].filter(Boolean).join(': '),
			),
		]
			.filter(Boolean)
			.join(': ');
		throw new ApiError(
			{ method: 'GET', url: path },
			{
				url: base + path,
				ok: false,
				status: response.status,
				statusText: '',
				body: { ...vendor, ...(freshness ? { cachedProfileAgeSeconds } : {}) },
			},
			`Enrich Layer HTTP ${response.status}${reason ? `: ${reason}` : ''}${freshness ? ` (cached profile age ${cachedProfileAgeSeconds} s)` : ''}`,
			{ retryAfter },
		);
	}
}

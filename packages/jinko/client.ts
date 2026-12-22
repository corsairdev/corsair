import { setTimeout as wait } from 'node:timers/promises';
import type { ApiRequestOptions } from 'corsair/http';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { Echo } from './privacy';
import { asRecord, scrubText } from './privacy';

export const API_ORIGIN = 'https://api.gojinko.com';

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const delay = /^\d+$/.test(header)
		? Number(header) * 1_000
		: Date.parse(header) - Date.now();
	return Number.isFinite(delay) ? Math.max(0, delay) : undefined;
}

export async function send(
	url: URL,
	init: RequestInit,
	retrySafe: boolean,
	timeoutMs = 20_000,
) {
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url.toString(), {
				...init,
				redirect: init.redirect ?? 'error',
				signal: AbortSignal.timeout(timeoutMs),
			});
		} catch {
			if (!retrySafe || attempt >= 2) throw new Error('Could not reach Jinko');
			await wait(250 * 2 ** attempt);
			continue;
		}
		const delay = retryAfter(response) ?? 250 * 2 ** attempt;
		const retryable =
			response.status === 429 || (retrySafe && response.status >= 500);
		if (!retryable || attempt >= 2 || delay > 15_000) return response;
		await response.body?.cancel().catch(() => undefined);
		await wait(delay);
	}
}

export async function readBody(response: Response): Promise<unknown> {
	const text = await response.text();
	if (!text.length) return undefined;
	try {
		return JSON.parse(text) as unknown;
	} catch {
		return text;
	}
}

function string(value: unknown) {
	return typeof value === 'string' &&
		value.trim().length &&
		!value.trimStart().startsWith('<')
		? value.trim()
		: undefined;
}

function diagnostics(value: unknown, echoes: readonly Echo[]): string[] {
	if (Array.isArray(value))
		return value.slice(0, 5).flatMap((entry) => diagnostics(entry, echoes));
	const root = asRecord(value);
	const info = { ...root, ...asRecord(root.error) };
	const message =
		string(
			info.message ??
				info.msg ??
				info.error_description ??
				info.title ??
				info.detail,
		) ?? string(value);
	const code = string(info.code ?? info.type ?? info.error);
	const field = string(
		info.field ??
			info.path ??
			(Array.isArray(info.loc) ? info.loc.join('.') : undefined),
	);
	const options = Array.isArray(info.options)
		? info.options.slice(0, 5).flatMap((option) => {
				const { code, description } = asRecord(option);
				return [string(code), string(description)].filter(Boolean).join(' ');
			})
		: [];
	const text = [field, code, message, options.join(', ')]
		.filter(Boolean)
		.join(': ');
	const nested =
		info.errors ??
		info.messages ??
		(Array.isArray(info.detail) ? info.detail : undefined);
	return [
		...(text ? [scrubText(text, echoes)] : []),
		...(Array.isArray(nested)
			? nested.slice(0, 5).flatMap((entry) => diagnostics(entry, echoes))
			: Object.entries(asRecord(nested))
					.slice(0, 5)
					.flatMap(([name, entry]) =>
						diagnostics(entry, echoes).map(
							(reason) => `${scrubText(name, echoes)}: ${reason}`,
						),
					)),
	];
}

const recoverySchema = z.object({
	code: z.literal('quote_drift'),
	retry_quote_id: z.string().min(1).optional(),
	requote: z.string().min(1).optional(),
	current: z
		.object({
			refund: z.object({
				value: z.number().int(),
				currency: z.string().regex(/^[A-Z]{3}$/),
				decimal_places: z.number().int().nonnegative(),
			}),
		})
		.optional(),
});

const checkoutField = z.enum([
	'email',
	'title',
	'terms_accepted',
	'phone',
	'passport_number',
	'passport_expiry',
	'passport_country',
	'nationality',
	'driver_age',
	'residence_country',
]);

function checkoutErrorDetails(status: number, body: unknown) {
	if (status !== 422) return undefined;
	const root = asRecord(body);
	const error = { ...root, ...asRecord(root.error) };
	if (error.code !== 'MISSING_CUSTOMER_DETAILS') return undefined;
	const fields = Array.isArray(error.missing_fields)
		? error.missing_fields.flatMap((field) => {
				const result = checkoutField.safeParse(field);
				return result.success ? [result.data] : [];
			})
		: [];
	return {
		code: 'MISSING_CUSTOMER_DETAILS',
		missing_fields: [...new Set(fields)],
	};
}

export function providerError(
	method: ApiRequestOptions['method'],
	route: string,
	response: Response,
	body: unknown,
	echoes: readonly Echo[],
) {
	const isCheckout = route === '/v1/checkout';
	const checkout = isCheckout
		? checkoutErrorDetails(response.status, body)
		: undefined;
	const reasons = checkout
		? [
				checkout.missing_fields.length
					? `${checkout.code}: Required fields: ${checkout.missing_fields.join(', ')}`
					: checkout.code,
			]
		: isCheckout
			? []
			: diagnostics(body, echoes);
	const detail = reasons.join(' | ').slice(0, 600);
	const recovery =
		!isCheckout && response.status === 409
			? recoverySchema.safeParse(body)
			: undefined;
	const followUp = recovery?.success ? recovery.data : undefined;
	const quote = followUp?.retry_quote_id ?? followUp?.requote;
	const safeQuote =
		quote &&
		!echoes.some(
			(echo) => !echo.exact && echo.text && quote.includes(echo.text),
		)
			? quote
			: undefined;
	return new ApiError(
		{ method, url: route },
		{
			url: route,
			ok: false,
			status: response.status,
			statusText: '',
			body:
				checkout ??
				(followUp
					? {
							reasons,
							code: followUp.code,
							...(safeQuote ? { retry_quote_id: safeQuote } : {}),
							...(followUp.current ? { current: followUp.current } : {}),
						}
					: reasons.length
						? { reasons }
						: undefined),
		},
		`Jinko HTTP ${response.status}${detail ? `: ${detail}` : ''}`,
		{ retryAfter: retryAfter(response) },
	);
}

export async function storedKey(get: () => Promise<string | null | undefined>) {
	try {
		const value = await get();
		return value?.trim() ? value : undefined;
	} catch (error) {
		if (error instanceof Error && /no DEK found/i.test(error.message))
			return undefined;
		throw error;
	}
}

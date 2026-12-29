import { setTimeout as delay } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import { ApiError, downloadPublicFile, toFileOutput } from 'corsair/http';
import { asErrorRecord, redactProviderText } from './error-detail';

const BASE_URL = 'https://api.fiber.ai';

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

function retryAfterMs(header: string | null) {
	if (!header) return undefined;
	if (/^\d+$/.test(header)) return Number(header) * 1000;
	const timestamp = Date.parse(header);
	return Number.isFinite(timestamp)
		? Math.max(0, timestamp - Date.now())
		: undefined;
}

function sanitizeLoggedRequest(value: string): string {
	try {
		const decoded: unknown = JSON.parse(value);
		if (decoded !== null && typeof decoded === 'object')
			return JSON.stringify(sanitizeResponse(decoded));
	} catch {
		// Request history may store a plain-text request body.
	}
	return String(sanitizeResponse(value));
}

export function sanitizeResponse(
	value: unknown,
	endpointUrls = false,
): unknown {
	if (typeof value === 'string')
		return value.replace(/https?:\/\/[^\s"'<>]+/g, (link) => {
			const url = URL.parse(link);
			return [...(url?.searchParams.keys() ?? [])].some((name) =>
				/^(?:access_key|token|signature|x-amz-.*)$/i.test(name),
			)
				? '[REDACTED]'
				: link;
		});
	if (Array.isArray(value))
		return value.map((item) => sanitizeResponse(item, endpointUrls));
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([key]) =>
					!/^(?:api.?key|token|access.?token|refresh.?token|secret|signing.?secret|client.?secret|authorization|password|headers|outputCsvUrl|reportUrl|download.?url|upload.?url|webhook.?url)$/i.test(
						key,
					),
			)
			.map(([key, item]) => [
				key,
				endpointUrls && key === 'url' && typeof item === 'string'
					? maskEndpointUrl(item)
					: key === 'request' && typeof item === 'string'
						? sanitizeLoggedRequest(item)
						: sanitizeResponse(item, endpointUrls),
			]),
	);
}

function maskEndpointUrl(value: string): string {
	const parsed = URL.parse(value);
	if (!parsed || !['http:', 'https:'].includes(parsed.protocol))
		return '[REDACTED]';
	const routingId = parsed.searchParams.get('fiber_webhook_id');
	const visible = new URL('/redacted', parsed.origin);
	if (routingId && /^[A-Za-z0-9_-]{1,128}$/.test(routingId))
		visible.searchParams.set('fiber_webhook_id', routingId);
	return visible.href;
}

function errorDetails(
	data: unknown,
	key: string,
	input: Record<string, unknown>,
) {
	const provider = asErrorRecord(data);
	const nested = asErrorRecord(provider.error);
	const scrub = redactProviderText(key, input, 'fiber.ai');
	const redact = (value: unknown) =>
		typeof value === 'string' ? scrub(value) : undefined;
	const detail = Array.isArray(provider.detail)
		? provider.detail.map((value: unknown) => {
				const error = asErrorRecord(value);
				return {
					loc: Array.isArray(error.loc)
						? error.loc.flatMap<string | number>((part: unknown) =>
								typeof part === 'string'
									? [part]
									: typeof part === 'number'
										? [part]
										: [],
							)
						: undefined,
					type: redact(error.type),
					msg: redact(error.msg),
				};
			})
		: redact(
				provider.detail ??
					provider.message ??
					nested.message ??
					provider.error_description ??
					provider.error,
			);
	const type = redact(
		provider.declineCode ??
			provider.type ??
			provider.code ??
			nested.code ??
			provider.error,
	);
	const billingReason = redact(provider.reason ?? nested.reason);
	const advice = Array.isArray(provider.advice)
		? provider.advice.flatMap((value: unknown) => {
				const safe = redact(value);
				return safe ? [safe] : [];
			})
		: undefined;
	const alert = asErrorRecord(provider.outOfCreditsAlert);
	const billMessage = redact(alert.message);
	const availableCredits =
		typeof alert.availableCredits === 'number'
			? alert.availableCredits
			: undefined;
	const outOfCreditsAlert =
		billMessage || availableCredits !== undefined
			? { message: billMessage, availableCredits }
			: undefined;
	const reason =
		typeof detail === 'string'
			? detail
			: detail
					?.map((error) =>
						[error.loc?.join('.'), error.msg].filter(Boolean).join(': '),
					)
					.join('; ');
	return {
		body: { detail, type, reason: billingReason, advice, outOfCreditsAlert },
		reason: [
			reason,
			type ? `(${type})` : undefined,
			billingReason,
			billMessage && billMessage !== reason ? billMessage : undefined,
			availableCredits === undefined
				? undefined
				: `Available credits: ${availableCredits}`,
			...(advice ?? []),
		]
			.filter(Boolean)
			.join(' '),
	};
}

function timeoutFor(
	route: string,
	input: Record<string, unknown>,
	recommendedTimeoutSeconds?: number,
): number {
	switch (route) {
		case '/v1/scouting-report':
			return 150_000;
		case '/v1/contact-details/premium-phone/sync':
			return input.patience === 'MAXIMUM' ? 630_000 : 150_000;
		case '/v1/contact-details/reveal':
			return (
				(typeof input.timeBudgetMs === 'number'
					? input.timeBudgetMs
					: 600_000) + 30_000
			);
		default:
			return Math.max(90_000, ((recommendedTimeoutSeconds ?? 60) + 30) * 1000);
	}
}

export async function sendFiberAi(
	key: string,
	method: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE',
	route: string,
	path: string,
	query: URLSearchParams,
	body: Record<string, unknown> | undefined,
	input: Record<string, unknown>,
	echoInput: Record<string, unknown>,
	retryTimedOut: boolean,
	recommendedTimeoutSeconds?: number,
	mosaicFile?: 'csv' | 'report',
	write = false,
): Promise<{ status: number; data: unknown; landed?: true }> {
	if (!key) throw new AuthMissingError('fiberai', 'api_key');
	if (!/^[\x21-\x7e]+$/.test(key))
		throw new Error('Fiber AI API key contains invalid characters');

	const url = new URL(path, BASE_URL);
	url.search = query.toString();
	const headers = new Headers({
		Accept: 'application/json',
		'x-api-key': key,
	});
	if (body) headers.set('Content-Type', 'application/json');
	let retryWaitRemaining = 60_000;
	for (let attempt = 0; ; attempt++) {
		const timeoutMs = timeoutFor(route, input, recommendedTimeoutSeconds);
		const signal = AbortSignal.timeout(timeoutMs);
		const response = await fetch(url, {
			method,
			headers,
			body: body ? JSON.stringify(body) : undefined,
			redirect: 'manual',
			signal,
		}).catch((error: unknown) => {
			// Fiber AI takes no idempotency key, so a blind retry of a billed
			// start can run (and bill) the job twice.
			const recovery = write
				? ' The request may have started a job: check its status before retrying.'
				: '';
			throw new Error(
				signal.aborted || asErrorRecord(error).name === 'TimeoutError'
					? `Fiber AI request timed out after ${timeoutMs / 1000} seconds.${recovery}`
					: `Fiber AI request failed before receiving a response.${recovery}`,
			);
		});
		const retryAfter = retryAfterMs(response.headers.get('Retry-After'));
		const wait = retryAfter ?? 1000 * 2 ** attempt;
		if (
			(response.status === 429 || (response.status === 503 && retryTimedOut)) &&
			attempt < 2 &&
			wait <= retryWaitRemaining
		) {
			await response.body?.cancel().catch(() => undefined);
			retryWaitRemaining -= wait;
			await delay(wait);
			continue;
		}
		let text: string | undefined;
		try {
			text = await response.text();
		} catch {
			// The body stopped arriving; a 2xx write still landed.
		}
		let data: unknown;
		let parsed = false;
		try {
			data = JSON.parse(text ?? '');
			parsed = true;
		} catch {
			// A failed call's unreadable body leaves the reason empty.
		}
		if (response.ok && !parsed) {
			// A write that returned 2xx happened: hand back what came so the
			// caller does not retry it (Y90).
			if (write)
				return {
					status: response.status,
					data: sanitizeResponse((text ?? '').slice(0, 2000)),
					landed: true,
				};
			throw new Error(
				signal.aborted
					? 'FiberAi response timed out'
					: 'FiberAi returned invalid JSON',
			);
		}
		if (response.ok) {
			if (mosaicFile) {
				const run = asErrorRecord(
					asErrorRecord(asErrorRecord(data).output).run,
				);
				const link = mosaicFile === 'csv' ? run.outputCsvUrl : run.reportUrl;
				if (run.status !== 'done')
					throw new Error(
						`The Mosaic run is ${typeof run.status === 'string' && /^[a-z_]{1,40}$/i.test(run.status) ? run.status : 'not done'}: download its file once repairData.pollMosaic reports done.`,
					);
				if (typeof link !== 'string')
					throw new Error(
						`The finished Mosaic run has no ${mosaicFile === 'csv' ? 'CSV' : 'report'} file.`,
					);
				const url = URL.parse(link);
				if (!url || url.protocol !== 'https:' || url.username || url.password)
					throw new Error('Fiber AI returned an invalid Mosaic file URL.');
				const file = await downloadPublicFile(url.href).catch(
					(error: unknown) => {
						// Read the message by shape: an error from another realm fails
						// `instanceof Error`.
						const message = asErrorRecord(error).message;
						throw new Error(
							typeof message === 'string' && message
								? message.replace(/https?:\/\/[^\s"'<>]+/gi, '[REDACTED]')
								: 'Could not download the Mosaic file.',
						);
					},
				);
				return {
					status: response.status,
					data: toFileOutput(file.bytes, file.contentType, {
						filename: file.filename,
					}),
				};
			}
			const clean = sanitizeResponse(
				data,
				route.startsWith('/v1/webhooks/endpoints'),
			);
			if (response.status === 202 && retryAfter !== undefined) {
				return {
					status: response.status,
					data: {
						...asErrorRecord(clean),
						retryAfterSeconds: retryAfter / 1000,
					},
				};
			}
			return { status: response.status, data: clean };
		}
		const details = errorDetails(data, key, echoInput);
		throw new ApiError(
			{ method, url: route },
			{
				url: BASE_URL + route,
				ok: false,
				status: response.status,
				statusText: '',
				body: details.body,
			},
			`FiberAi HTTP ${response.status}${details.reason ? `: ${details.reason}` : ''}`,
			{ retryAfter },
		);
	}
}

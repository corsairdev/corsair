import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import {
	ApiError,
	BaseWebhookHandler,
	request,
	verifyHmacSignature,
} from 'corsair/http';
import type {
	ResendEventMap,
	ResendEventName,
	ResendWebhookPayload,
} from './webhooks/types';

export class ResendAPIError extends Error {
	constructor(
		message: string,
		public readonly code?: string,
		public readonly status?: number,
		// The provider's error body as sent: its shape differs by error (a name and message, or validation details).
		public readonly body?: unknown,
		/** Milliseconds Resend asked to wait (Retry-After), kept from core's ApiError. */
		public readonly retryAfter?: number,
	) {
		super(message);
		this.name = 'ResendAPIError';
	}
}

const RESEND_API_BASE = 'https://api.resend.com';

/** Resend's 429 for a spent daily or monthly sending quota: no retry succeeds before it resets. */
export function isResendQuotaError(error: unknown): boolean {
	if (!(error instanceof ApiError) || error.status !== 429) return false;
	const body = error.body as { name?: string } | null | undefined;
	return (
		body?.name === 'daily_quota_exceeded' ||
		body?.name === 'monthly_quota_exceeded'
	);
}

// Core retries every 429 three times on its own. Here core sends once and
// still reads Retry-After into the ApiError; resendRequest retries a rate
// limit but never a spent quota (PLUGIN_PR_RULES R8, Retries).
const SEND_ONCE: { rateLimitConfig: RateLimitConfig } = {
	rateLimitConfig: {
		enabled: true,
		maxRetries: 0,
		initialRetryDelay: 1000,
		backoffMultiplier: 2,
		headerNames: { retryAfter: 'retry-after' },
	},
};
const RATE_LIMIT_RETRIES = 3;
const MAX_RETRY_WAIT_MS = 60_000;

async function resendRequest<T>(
	config: OpenAPIConfig,
	options: ApiRequestOptions,
): Promise<T> {
	for (let attempt = 0; ; attempt++) {
		try {
			return await request<T>(config, options, SEND_ONCE);
		} catch (error) {
			if (
				!(error instanceof ApiError) ||
				error.status !== 429 ||
				isResendQuotaError(error) ||
				attempt >= RATE_LIMIT_RETRIES
			)
				throw error;
			// Never retry before Retry-After. A wait longer than a minute would hold
			// the caller's call open, so the 429 goes back with retryAfter instead.
			const wait = error.retryAfter ?? 1000 * 2 ** attempt;
			if (wait > MAX_RETRY_WAIT_MS) throw error;
			await new Promise((resolve) => setTimeout(resolve, wait));
		}
	}
}

/** An endpoint's context: its token, and with a sign-in the way to renew it. */
export type ResendCaller = {
	key: string;
	_refreshAuth?: () => Promise<string>;
};

/**
 * Sends a write, and once more with a renewed token when Resend refuses the
 * sign-in. Resend checks the token first, so a 401 means nothing ran. Core
 * renews and repeats an operation that reads, so a read is repeated here only
 * when it follows a write in the same operation. The new token stays on the caller for the requests
 * that follow in the same operation.
 */
async function sendAs<T>(
	caller: ResendCaller,
	renews: boolean,
	send: (key: string) => Promise<T>,
): Promise<T> {
	try {
		return await send(caller.key);
	} catch (error) {
		const refused =
			(error instanceof ApiError || error instanceof ResendAPIError) &&
			error.status === 401;
		if (!refused || !renews || !caller._refreshAuth) throw error;
		caller.key = await caller._refreshAuth();
		return send(caller.key);
	}
}

type ResendRequestInit = {
	method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
	body?: unknown;
	query?: Record<string, string | number | boolean | undefined>;
	/** A read that follows a write in the same operation. */
	readBack?: boolean;
};

export function makeResendRequest<T>(
	endpoint: string,
	caller: string | ResendCaller,
	options: ResendRequestInit = {},
): Promise<T> {
	return sendAs(
		typeof caller === 'string' ? { key: caller } : caller,
		(options.method ?? 'GET') !== 'GET' || options.readBack === true,
		(key) => sendJson<T>(endpoint, key, options),
	);
}

async function sendJson<T>(
	endpoint: string,
	apiKey: string,
	options: ResendRequestInit,
): Promise<T> {
	const { method = 'GET', body, query } = options;

	const config: OpenAPIConfig = {
		BASE: RESEND_API_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: apiKey,
		HEADERS: {
			'Content-Type': 'application/json',
		},
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		body:
			method === 'POST' || method === 'PUT' || method === 'PATCH'
				? body
				: undefined,
		mediaType: 'application/json; charset=utf-8',
		query: method === 'GET' ? query : undefined,
	};

	try {
		const response = await resendRequest<T>(config, requestOptions);
		return response;
	} catch (error: any) {
		if (error instanceof ApiError) {
			const msg =
				typeof error.body === 'object' && error.body && 'message' in error.body
					? String((error.body as any).message)
					: error.message;
			throw new ResendAPIError(
				msg || error.message,
				(error.body as any)?.name || (error.body as any)?.code,
				error.status,
				error.body,
				error.retryAfter,
			);
		}
		if (error instanceof Error) {
			throw new ResendAPIError(error.message);
		}
		throw new ResendAPIError('Unknown error');
	}
}

/**
 * One call for the generated operations (endpoints/operations.ts): any method
 * may carry a query, plus headers (Idempotency-Key) and multipart forms.
 * Errors are core's ApiError unchanged, so the plugin's error handlers see the
 * status and Retry-After. A rate limit is retried; a spent quota is not.
 */
export function sendResendRequest<T>(
	caller: ResendCaller,
	options: ApiRequestOptions,
): Promise<T> {
	return sendAs(caller, options.method !== 'GET', (key) => {
		const config: OpenAPIConfig = {
			BASE: RESEND_API_BASE,
			VERSION: '1.0.0',
			WITH_CREDENTIALS: false,
			CREDENTIALS: 'omit',
			TOKEN: key,
		};
		return resendRequest<T>(config, options);
	});
}

export type ResendEventHandler<T extends ResendEventName> = (
	event: ResendEventMap[T],
) => void | Promise<void>;

export interface ResendWebhookHeaders {
	'resend-signature'?: string;
	'content-type'?: string;
	[key: string]: string | undefined;
}

export interface ResendWebhookHandlerOptions {
	secret?: string;
}

export interface HandleWebhookResult {
	success: boolean;
	eventType?: ResendEventName;
	error?: string;
}

export class ResendWebhookHandler extends BaseWebhookHandler<
	ResendEventName,
	ResendEventMap[ResendEventName]
> {
	private secret?: string;

	constructor(options: ResendWebhookHandlerOptions = {}) {
		super();
		this.secret = options.secret;
	}

	on<T extends ResendEventName>(
		eventName: T,
		handler: ResendEventHandler<T>,
	): this {
		return super.on(eventName, handler as any) as this;
	}

	off<T extends ResendEventName>(
		eventName: T,
		handler: ResendEventHandler<T>,
	): this {
		return super.off(eventName, handler as any) as this;
	}

	verifySignature(payload: string, signature: string): boolean {
		if (!this.secret) {
			return true;
		}

		return verifyHmacSignature(payload, this.secret, signature);
	}

	async handleWebhook(
		headers: ResendWebhookHeaders,
		payload: string | ResendWebhookPayload,
	): Promise<HandleWebhookResult> {
		const payloadString =
			typeof payload === 'string' ? payload : JSON.stringify(payload);

		const parsedPayload: ResendWebhookPayload =
			typeof payload === 'string' ? JSON.parse(payload) : payload;

		if (this.secret) {
			const signature = headers['resend-signature'];

			if (!signature) {
				return {
					success: false,
					error: 'Missing signature header',
				};
			}

			const isValid = this.verifySignature(payloadString, signature);
			if (!isValid) {
				return {
					success: false,
					error: 'Invalid signature',
				};
			}
		}

		const eventType = parsedPayload.type as ResendEventName;
		try {
			await this.executeHandlers(eventType, parsedPayload as any);
		} catch (error) {
			return {
				success: false,
				eventType: eventType,
				error:
					error instanceof Error ? error.message : 'Handler execution failed',
			};
		}

		return {
			success: true,
			eventType: eventType,
		};
	}
}

export function createWebhookHandler(
	options?: ResendWebhookHandlerOptions,
): ResendWebhookHandler {
	return new ResendWebhookHandler(options);
}

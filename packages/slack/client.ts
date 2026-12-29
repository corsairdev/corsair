import type {
	ApiRequestOptions,
	BinaryResponse,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import {
	ApiError,
	BaseWebhookHandler,
	request,
	verifySlackSignature,
} from 'corsair/http';
import type { SlackEventMap, SlackEventName } from './webhooks/types';

export class SlackAPIError extends Error {
	constructor(
		message: string,
		public readonly code?: string,
	) {
		super(message);
		this.name = 'SlackAPIError';
	}
}

const SLACK_API_BASE = 'https://slack.com/api';

const SLACK_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'Retry-After',
	},
};

export async function makeSlackRequest<T>(
	endpoint: string,
	token: string,
	options: {
		method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
		body?: Record<string, unknown>;
		query?: Record<string, string | number | boolean | undefined>;
	} = {},
): Promise<T> {
	const { method = 'GET', body, query } = options;

	const config: OpenAPIConfig = {
		BASE: SLACK_API_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: token,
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
		query,
	};

	const response = await request<T>(config, requestOptions, {
		rateLimitConfig: SLACK_RATE_LIMIT_CONFIG,
	});

	if (
		response &&
		typeof response === 'object' &&
		'ok' in response &&
		!response.ok
	) {
		const error = (response as { error?: string }).error || 'Unknown error';
		throw new SlackAPIError(error, error);
	}

	return response;
}

/**
 * A Web API call with form-encoded arguments, the encoding every Slack method
 * takes (JSON bodies only work for write methods). Arrays and objects go as
 * JSON strings, as Slack's own SDK sends them.
 */
export async function makeSlackFormRequest<T>(
	method: string,
	token: string,
	fields: Record<string, unknown>,
): Promise<T> {
	const form = new URLSearchParams();
	for (const [name, value] of Object.entries(fields)) {
		if (value === undefined || value === null) continue;
		form.append(
			name,
			typeof value === 'object' ? JSON.stringify(value) : String(value),
		);
	}
	const config: OpenAPIConfig = {
		BASE: SLACK_API_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: token,
	};
	const response = await request<T>(
		config,
		{
			method: 'POST',
			url: method,
			// A string body passes through as-is with the form media type.
			body: form.toString(),
			mediaType: 'application/x-www-form-urlencoded',
		},
		{ rateLimitConfig: SLACK_RATE_LIMIT_CONFIG },
	);
	if (
		response &&
		typeof response === 'object' &&
		'ok' in response &&
		!response.ok
	) {
		const error = (response as { error?: string }).error || 'Unknown error';
		const needed = (response as { needed?: string }).needed;
		throw new SlackAPIError(
			needed ? `${error} (needs ${needed})` : error,
			error,
		);
	}
	return response;
}

export type SlackEventHandler<T extends SlackEventName> = (
	event: SlackEventMap[T],
) => void | Promise<void>;

export interface SlackWebhookHeaders {
	'x-slack-signature'?: string;
	'x-slack-request-timestamp'?: string;
	'content-type'?: string;
	[key: string]: string | undefined;
}

export interface SlackWebhookHandlerOptions {
	signingSecret?: string;
}

export interface HandleWebhookResult {
	success: boolean;
	eventType?: SlackEventName;
	error?: string;
	challenge?: string;
}

export interface SlackWebhookPayload {
	token?: string;
	team_id?: string;
	api_app_id?: string;
	event?: {
		type: string;
		[key: string]: any;
	};
	type: string;
	event_id?: string;
	event_time?: number;
	challenge?: string;
}

export class SlackWebhookHandler extends BaseWebhookHandler<
	SlackEventName,
	SlackEventMap[SlackEventName]
> {
	private signingSecret?: string;

	constructor(options: SlackWebhookHandlerOptions = {}) {
		super();
		this.signingSecret = options.signingSecret;
	}

	on<T extends SlackEventName>(
		eventName: T,
		handler: SlackEventHandler<T>,
	): this {
		return super.on(eventName, handler as any) as this;
	}

	off<T extends SlackEventName>(
		eventName: T,
		handler: SlackEventHandler<T>,
	): this {
		return super.off(eventName, handler as any) as this;
	}

	verifySignature(
		payload: string,
		timestamp: string,
		signature: string,
	): boolean {
		if (!this.signingSecret) {
			return true;
		}

		return verifySlackSignature(
			payload,
			this.signingSecret,
			timestamp,
			signature,
		);
	}

	async handleWebhook(
		headers: SlackWebhookHeaders,
		payload: string | SlackWebhookPayload,
	): Promise<HandleWebhookResult> {
		const payloadString =
			typeof payload === 'string' ? payload : JSON.stringify(payload);

		const parsedPayload: SlackWebhookPayload =
			typeof payload === 'string' ? JSON.parse(payload) : payload;

		if (parsedPayload.type === 'url_verification') {
			return {
				success: true,
				challenge: parsedPayload.challenge,
			};
		}

		if (this.signingSecret) {
			const signature = headers['x-slack-signature'];
			const timestamp = headers['x-slack-request-timestamp'];

			if (!signature || !timestamp) {
				return {
					success: false,
					error: 'Missing signature or timestamp header',
				};
			}

			const isValid = this.verifySignature(payloadString, timestamp, signature);
			if (!isValid) {
				return {
					success: false,
					error: 'Invalid signature',
				};
			}
		}

		if (parsedPayload.type !== 'event_callback' || !parsedPayload.event) {
			return {
				success: false,
				error: 'Invalid event payload',
			};
		}

		const event = parsedPayload.event;
		const eventType = event.type as SlackEventName;

		try {
			await this.executeHandlers(eventType, event as any);

			return {
				success: true,
				eventType: eventType,
			};
		} catch (error) {
			return {
				success: false,
				eventType: eventType,
				error:
					error instanceof Error ? error.message : 'Handler execution failed',
			};
		}
	}
}

export function createWebhookHandler(
	options?: SlackWebhookHandlerOptions,
): SlackWebhookHandler {
	return new SlackWebhookHandler(options);
}

// A private file URL answers only to a token that can see the file; for any
// other it serves a sign-in HTML page with a 200, which is refused here.
export async function downloadSlackFile(
	fileUrl: string,
	token: string,
	file: { id: string; mimetype?: string },
): Promise<BinaryResponse> {
	const { origin, pathname, search } = new URL(fileUrl);
	const config: OpenAPIConfig = {
		BASE: origin,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: token,
	};
	const response = await request<BinaryResponse>(
		config,
		{ method: 'GET', url: pathname + search, responseType: 'binary' },
		{ rateLimitConfig: SLACK_RATE_LIMIT_CONFIG },
	);
	if (
		response.contentType?.toLowerCase().startsWith('text/html') &&
		!file.mimetype?.toLowerCase().startsWith('text/html')
	) {
		throw new SlackAPIError(
			`Slack served a sign-in page instead of file ${file.id}: this token cannot see it. Files in private channels and DMs need the user token with files:read.`,
			'file_not_accessible',
		);
	}
	return response;
}

/**
 * Sends a file's bytes to the upload_url that files.getUploadURLExternal
 * returned. The URL is pre-signed, so no token goes with it.
 * https://docs.slack.dev/messaging/working-with-files#uploading_files
 */
export async function sendSlackUploadBytes(
	uploadUrl: string,
	bytes: Uint8Array,
	contentType: string,
): Promise<void> {
	const url = new URL(uploadUrl);
	if (url.protocol !== 'https:' || !/(^|\.)slack\.com$/.test(url.hostname)) {
		throw new SlackAPIError(
			`Slack returned an upload URL outside slack.com (${url.hostname}), so the file was not sent.`,
			'unexpected_upload_url',
		);
	}
	const config: OpenAPIConfig = {
		BASE: url.origin,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		// Core's 20 s default is too short for a 25 MB file on a slow link.
		TIMEOUT: 120_000,
	};
	try {
		// Slack answers the byte upload with plain text ("OK - <length>").
		await request<string>(
			config,
			{
				method: 'POST',
				url: url.pathname + url.search,
				// A copy on a plain ArrayBuffer: Blob's types refuse a Uint8Array
				// that may sit on a SharedArrayBuffer.
				body: new Blob([new Uint8Array(bytes)], { type: contentType }),
			},
			{ rateLimitConfig: SLACK_RATE_LIMIT_CONFIG },
		);
	} catch (error) {
		// Core's ApiError keeps the request, file bytes included. Rebuild it
		// without the body, keeping the status and rate-limit fields that the
		// plugin's error handlers read (a 429's Retry-After).
		if (error instanceof ApiError) {
			throw new ApiError(
				{ method: 'POST', url: url.origin + url.pathname },
				{
					url: error.url,
					ok: false,
					status: error.status,
					statusText: error.statusText,
					body: error.body,
				},
				`Slack refused the file bytes (HTTP ${error.status} ${error.statusText}).`,
				{
					retryAfter: error.retryAfter,
					rateLimitReset: error.rateLimitReset,
					rateLimitRemaining: error.rateLimitRemaining,
					rateLimitLimit: error.rateLimitLimit,
				},
			);
		}
		throw error;
	}
}

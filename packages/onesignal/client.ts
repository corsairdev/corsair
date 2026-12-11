import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/** OneSignal REST API. https://documentation.onesignal.com/reference/rest-api-overview */
export const ONESIGNAL_BASE = 'https://api.onesignal.com';

export async function onesignalRequest<T>(args: {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	key: string;
	query?: Record<string, string | number | undefined>;
	body?: Record<string, unknown>;
}): Promise<T> {
	if (!args.key.trim()) throw new AuthMissingError('onesignal', 'api_key');
	const query = definedQuery(args.query);
	const config: OpenAPIConfig = {
		BASE: ONESIGNAL_BASE,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Key ${args.key}`,
		},
	};
	const options: ApiRequestOptions =
		args.body === undefined
			? Object.keys(query).length === 0
				? { method: args.method, url: args.path }
				: { method: args.method, url: args.path, query }
			: Object.keys(query).length === 0
				? {
						method: args.method,
						url: args.path,
						body: args.body,
						mediaType: 'application/json',
					}
				: {
						method: args.method,
						url: args.path,
						query,
						body: args.body,
						mediaType: 'application/json',
					};
	try {
		// Core's default policy retries a 429 three times, honouring Retry-After.
		return await request<T>(config, options);
	} catch (error) {
		if (error instanceof ApiError) throw withoutSecrets(error);
		throw error;
	}
}

function definedQuery(
	query: Record<string, string | number | undefined> | undefined,
): Record<string, string | number> {
	if (!query) return {};
	return Object.fromEntries(
		Object.entries(query).filter(
			(entry): entry is [string, string | number] => entry[1] !== undefined,
		),
	);
}

/** `/users/by/<label>/<alias id>` carries a customer identifier (often an email). */
const ALIAS_ID_SEGMENT = /(\/users\/by\/[^/]+\/)[^/]+/;

function withoutSecrets(error: ApiError): ApiError {
	const url = (error.request.url.split('?')[0] ?? '').replace(
		ALIAS_ID_SEGMENT,
		'$1{alias_id}',
	);
	return new ApiError(
		{ method: error.request.method, url },
		{
			url: '',
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: undefined,
		},
		`OneSignal HTTP ${error.status}`,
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

const ID = /^[A-Za-z0-9][A-Za-z0-9._-]{0,128}$/;

export function pathId(value: string, label: string): string {
	if (!ID.test(value)) throw new Error(`onesignal: invalid ${label}`);
	return encodeURIComponent(value);
}

/**
 * Alias values (an External ID can be an email address) are free-form, so they
 * only need to be one non-traversal path segment; encoding keeps `/` inside it.
 */
export function aliasPathValue(value: string, label: string): string {
	if (
		value.length === 0 ||
		value.length > 512 ||
		value === '.' ||
		value === '..' ||
		/[\u0000-\u001f\u007f]/.test(value)
	)
		throw new Error(`onesignal: invalid ${label}`);
	return encodeURIComponent(value);
}

function str(value: unknown): string | undefined {
	return typeof value === 'string' && value.length > 0 ? value : undefined;
}

function num(value: unknown): number | undefined {
	return typeof value === 'number' ? value : undefined;
}

function bool(value: unknown): boolean | undefined {
	return typeof value === 'boolean' ? value : undefined;
}

function stringMap(value: unknown): Record<string, string> {
	const root = record(value);
	if (!root) return {};
	const out: Record<string, string> = {};
	for (const [key, item] of Object.entries(root)) {
		if (typeof item === 'string') out[key] = item;
	}
	return out;
}

export function projectNotification(body: unknown): {
	id?: string;
	recipients?: number;
} {
	const root = record(body) ?? {};
	return { id: str(root.id), recipients: num(root.recipients) };
}

export function projectNotificationList(body: unknown): {
	total_count?: number;
	notifications: {
		id?: string;
		successful?: number;
		failed?: number;
		queued_at?: number;
	}[];
} {
	const root = record(body) ?? {};
	const notifications = Array.isArray(root.notifications)
		? root.notifications.flatMap((row) => {
				const item = record(row);
				if (!item) return [];
				return [
					{
						id: str(item.id),
						successful: num(item.successful),
						failed: num(item.failed),
						queued_at: num(item.queued_at),
					},
				];
			})
		: [];
	return { total_count: num(root.total_count), notifications };
}

export function projectTemplate(body: unknown): { id?: string; name?: string } {
	const root = record(body) ?? {};
	return { id: str(root.id), name: str(root.name) };
}

export function projectUser(body: unknown): {
	identity: Record<string, string>;
} {
	const root = record(body) ?? {};
	return { identity: stringMap(root.identity) };
}

export function projectIdentity(body: unknown): {
	identity: Record<string, string>;
} {
	const root = record(body) ?? {};
	const identity = record(root.identity);
	return { identity: stringMap(identity ?? root) };
}

export function projectSuccess(body: unknown): { success?: boolean } {
	const root = record(body) ?? {};
	return { success: bool(root.success) };
}

export function projectMessages(body: unknown): { count: number } {
	if (Array.isArray(body)) return { count: body.length };
	const root = record(body) ?? {};
	for (const key of ['in_app_messages', 'iams', 'messages']) {
		if (Array.isArray(root[key])) return { count: root[key].length };
	}
	return { count: 0 };
}

export function projectDevice(body: unknown): {
	id?: string;
	device_type?: number;
	invalid_identifier?: boolean;
} {
	const root = record(body) ?? {};
	return {
		id: str(root.id),
		device_type: num(root.device_type),
		invalid_identifier: bool(root.invalid_identifier),
	};
}

export function projectDeviceList(body: unknown): {
	total_count?: number;
	players: {
		id?: string;
		device_type?: number;
		invalid_identifier?: boolean;
	}[];
} {
	const root = record(body) ?? {};
	const players = Array.isArray(root.players)
		? root.players.map((row) => projectDevice(row))
		: [];
	return { total_count: num(root.total_count), players };
}

export function projectSubscription(body: unknown): { id?: string } {
	const root = record(body) ?? {};
	const subscription = record(root.subscription);
	return { id: str(root.id) ?? str(subscription?.id) };
}

export function projectApp(body: unknown): {
	id?: string;
	name?: string;
	players?: number;
} {
	const root = record(body) ?? {};
	return {
		id: str(root.id),
		name: str(root.name),
		players: num(root.players),
	};
}

export function projectSegments(body: unknown): {
	total_count?: number;
	segments: { id?: string; name?: string }[];
} {
	const root = record(body) ?? {};
	const segments = Array.isArray(root.segments)
		? root.segments.flatMap((row) => {
				const item = record(row);
				if (!item) return [];
				return [{ id: str(item.id), name: str(item.name) }];
			})
		: [];
	return { total_count: num(root.total_count), segments };
}

export function projectActivity(body: unknown): { id?: string } {
	const root = record(body) ?? {};
	return { id: str(root.id) ?? str(root.notification_id) };
}

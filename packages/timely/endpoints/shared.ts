import { createHash } from 'node:crypto';
import { logEventFromContext } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import type { TimelyContext } from '..';
import type { TimelyQueryValue, TimelyRequestOptions } from '../client';
import {
	makeTimelyRequest,
	TimelyAccountIdMissingError,
	validateTimelyId,
} from '../client';

type TimelyId = string | number;

type TimelyCaller = {
	key: string;
	/** Set by the keyBuilder: renews the token through Hub or Timely. */
	_refreshAuth?: () => Promise<string>;
};

/**
 * Sends one Timely request. Core renews a refused token only for reads, by
 * running the endpoint again, so a connection that only writes would stay
 * refused. A 401 means Timely did not run the request: renew the token and send
 * that one request again, at most once per call. The rest of the call uses the
 * new token.
 */
async function sendTimelyRequest<T>(
	ctx: TimelyCaller,
	path: string,
	options?: TimelyRequestOptions,
): Promise<T> {
	try {
		return await makeTimelyRequest<T>(path, ctx.key, options);
	} catch (error) {
		const refresh = ctx._refreshAuth;
		if (!refresh || !(error instanceof ApiError) || error.status !== 401)
			throw error;
		ctx._refreshAuth = undefined;
		ctx.key = await refresh();
		return makeTimelyRequest<T>(path, ctx.key, options);
	}
}

// Workspace ids discovered from GET /accounts, keyed by a hash of the token so
// a long-lived client does not repeat the lookup on every call.
const discoveredAccountIds = new Map<string, string>();

function tokenFingerprint(token: string): string {
	return createHash('sha256').update(token).digest('hex');
}

/**
 * Resolves the workspace (`account_id`) every Timely path is scoped to:
 * the call's `accountId`, then timely({ accountId }), then the account's
 * stored `account_id`, then — when the token reaches exactly one workspace —
 * that workspace. Never builds a path from an unresolved id.
 */
export async function resolveTimelyAccountId(
	ctx: Pick<TimelyContext, 'key' | 'options' | 'keys'> & TimelyCaller,
	explicit?: TimelyId,
): Promise<string> {
	if (explicit !== undefined) return validateTimelyId(explicit, 'accountId');
	if (ctx.options?.accountId !== undefined) {
		return validateTimelyId(ctx.options.accountId, 'accountId');
	}
	const stored = await ctx.keys?.get_account_id?.();
	if (stored) return validateTimelyId(stored, 'account_id');

	if (!ctx.key) throw new TimelyAccountIdMissingError(0);
	const cached = discoveredAccountIds.get(tokenFingerprint(ctx.key));
	const resolved = cached ?? (await discoverWorkspace(ctx));
	if (ctx.options?.authType === 'managed')
		await ctx.keys?.set_account_id?.(resolved);
	// The lookup may have renewed the token, so the key is read again here.
	discoveredAccountIds.set(tokenFingerprint(ctx.key), resolved);
	return resolved;
}

async function discoverWorkspace(ctx: TimelyCaller) {
	const accounts = await sendTimelyRequest<Array<{ id?: TimelyId }>>(
		ctx,
		'/accounts',
	);
	const ids = (Array.isArray(accounts) ? accounts : [])
		.map((account) => account?.id)
		.filter((id): id is TimelyId => id !== undefined && id !== null);
	if (ids.length !== 1) throw new TimelyAccountIdMissingError(ids.length);
	return validateTimelyId(ids[0] as TimelyId, 'account id');
}

/** Test hook: forget workspace ids discovered from GET /accounts. */
export function clearDiscoveredTimelyAccountIds(): void {
	discoveredAccountIds.clear();
}

export function idPath(value: TimelyId, label = 'id'): string {
	return encodeURIComponent(validateTimelyId(value, label));
}

/** Comma-joins id lists the way Timely's filter parameters expect. */
export function joinIds(values?: readonly TimelyId[]): string | undefined {
	if (!values || values.length === 0) return undefined;
	return values.map((value) => validateTimelyId(value)).join(',');
}

const SECRET_KEYS = new Set(['secret_token']);

/** Copies a value with signing secrets replaced, for event logs and outputs. */
export function redactSecrets<T>(value: T): T {
	if (Array.isArray(value)) {
		return value.map((item) => redactSecrets(item)) as T;
	}
	if (value && typeof value === 'object') {
		const copy: Record<string, unknown> = {};
		for (const [key, entry] of Object.entries(value)) {
			copy[key] =
				SECRET_KEYS.has(key) && typeof entry === 'string' && entry.length > 0
					? '[redacted]'
					: redactSecrets(entry);
		}
		return copy as T;
	}
	return value;
}

export type TimelyCallSpec<TOut> = {
	/** Event name for the Corsair event log, e.g. `timely.clients.list`. */
	event: string;
	/** Parsed input, logged with secrets redacted. */
	input: Record<string, unknown>;
	path: string;
	method?: TimelyRequestOptions['method'];
	query?: Record<string, TimelyQueryValue>;
	// unknown: bodies are assembled from zod-validated inputs by each endpoint.
	body?: Record<string, unknown>;
	output: z.ZodType<TOut>;
	/** Replace the provider body (e.g. Timely's `{}` on delete) before parsing. */
	transform?: (response: unknown) => unknown;
};

export async function timelyCall<TOut>(
	ctx: TimelyContext,
	spec: TimelyCallSpec<TOut>,
): Promise<TOut> {
	// unknown: the raw provider response is validated by spec.output below.
	const response = await sendTimelyRequest<unknown>(ctx, spec.path, {
		method: spec.method ?? 'GET',
		query: spec.query,
		body: spec.body,
	});
	const shaped = spec.transform ? spec.transform(response) : response;
	const parsed = spec.output.parse(redactSecrets(shaped));
	await logEventFromContext(
		ctx,
		spec.event,
		redactSecrets({ ...spec.input }),
		'completed',
	);
	return parsed;
}

/** Drops `accountId` and `id` so the rest of an input can become a request body. */
export function bodyFields<T extends Record<string, unknown>>(
	input: T,
): Record<string, unknown> {
	const { accountId: _accountId, id: _id, ...rest } = input;
	const out: Record<string, unknown> = {};
	for (const [key, value] of Object.entries(rest)) {
		if (value !== undefined) out[key] = value;
	}
	return out;
}

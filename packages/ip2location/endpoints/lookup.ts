import type { CorsairEndpoint } from 'corsair/core';
import { AuthMissingError, logEventFromContext } from 'corsair/core';
import { makeIp2locationBulkRequest, makeIp2locationRequest } from '../client';
import type { Ip2locationContext } from '../context';
import { Ip2locationLookupEntity } from '../schema/database';
import type {
	BulkLookupInput,
	BulkLookupResponse,
	LookupInput,
	LookupResponse,
} from './types';
import {
	BulkLookupInputSchema,
	BulkLookupRawResponseSchema,
	LookupInputSchema,
	LookupResponseSchema,
} from './types';

/**
 * The docs describe failures as `{ error: { error_code, error_message } }`
 * with an HTTP error status. The body is untrusted provider JSON, so it stays
 * `unknown` and each level is checked before it is read. This guards the odd
 * case of that body arriving with HTTP 200.
 */
function failureMessage(body: unknown): string | undefined {
	if (!body || typeof body !== 'object' || !('error' in body)) return undefined;
	const error = (body as { error?: unknown }).error;
	if (!error || typeof error !== 'object' || !('error_message' in error)) {
		return undefined;
	}
	const message = (error as { error_message?: unknown }).error_message;
	return typeof message === 'string' ? message : undefined;
}

export const lookup: CorsairEndpoint<
	Ip2locationContext,
	LookupInput,
	LookupResponse
> = async (ctx, input) => {
	const parsed = LookupInputSchema.parse(input);
	// An empty key is fine: the API answers keyless calls, 1,000 a day per client IP.
	// `unknown` until LookupResponseSchema parses it: untrusted provider JSON.
	const body = await makeIp2locationRequest<unknown>(ctx.key ?? '', {
		ip: parsed.ip,
		lang: parsed.lang,
	});
	const failure = failureMessage(body);
	if (failure) {
		throw new Error(`IP2Location.io lookup failed: ${failure}`);
	}
	const result = LookupResponseSchema.parse(body);
	// Only an address the caller named is saved; a lookup of the caller's own
	// address is returned but not stored.
	if (parsed.ip) {
		await storeLookup(ctx, parsed.ip, result);
	}
	// The address stays out of the event payload.
	await logEventFromContext(
		ctx,
		'ip2location.ip.lookup',
		{ lang: parsed.lang ?? null },
		'completed',
	);
	return result;
};

export const lookupBulk: CorsairEndpoint<
	Ip2locationContext,
	BulkLookupInput,
	BulkLookupResponse
> = async (ctx, input) => {
	// The bulk endpoint needs a paid plan, so a key is required.
	if (!ctx.key) {
		throw new AuthMissingError('ip2location', 'api_key');
	}

	const parsed = BulkLookupInputSchema.parse(input);
	// `unknown` until BulkLookupRawResponseSchema parses it: untrusted provider JSON.
	const body = await makeIp2locationBulkRequest<unknown>(ctx.key, parsed.ips);
	const failure = failureMessage(body);
	if (failure) {
		throw new Error(`IP2Location.io bulk lookup failed: ${failure}`);
	}
	const raw = BulkLookupRawResponseSchema.parse(body);
	const result: BulkLookupResponse = Array.isArray(raw) ? {} : raw;
	for (const [ip, record] of Object.entries(result)) {
		await storeLookup(ctx, ip, record);
	}
	await logEventFromContext(
		ctx,
		'ip2location.ip.lookupBulk',
		{ requested: parsed.ips.length, returned: Object.keys(result).length },
		'completed',
	);
	return result;
};

async function storeLookup(
	ctx: Ip2locationContext,
	ip: string,
	record: Record<string, unknown>,
): Promise<void> {
	if (!ctx.db?.lookups) return;
	// `ip` comes from the caller's input or the bulk map key, in the form the
	// caller used, so a repeat lookup of the same string replaces the same row.
	const row = Ip2locationLookupEntity.safeParse({ ...record, ip });
	if (!row.success) return;
	try {
		await ctx.db.lookups.upsertByEntityId(row.data.ip, row.data);
	} catch {
		console.warn('Failed to save IP2Location.io lookup');
	}
}

export const Ip = { lookup, lookupBulk };

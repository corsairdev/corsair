import { asRecord } from 'corsair/core';
import type { IpinfoEndpoints } from '..';
import {
	extractIpinfoErrorDetails,
	IpinfoAPIError,
	isIpinfoPlanAccessMessage,
	segment,
} from '../client';
import { call } from './call';
import {
	IpinfoEndpointInputSchemas,
	IpinfoEndpointOutputSchemas,
} from './types';

// unknown: a batch body maps each query to a result or an error envelope of varying shape.
function detectBatchEnvelopeError(
	record: Record<string, unknown>,
): IpinfoAPIError | undefined {
	const keys = Object.keys(record);
	if (keys.length === 0) return undefined;

	// Legacy `POST https://ipinfo.io/batch` returns HTTP 200 `{ error: "API token required" }`
	// when authentication is missing.
	if (keys.length === 1 && typeof record.error === 'string') {
		const error = new IpinfoAPIError(`IPinfo 403: ${record.error}`, {
			status: 403,
			detail: record.error,
			method: 'POST',
			readOnly: true,
		});
		if (error.isAuthError || isIpinfoPlanAccessMessage(record.error)) {
			return error;
		}
	}

	// Legacy `POST https://ipinfo.io/batch?token=<bad>` returns HTTP 200 where
	// every requested key maps to `{ status: 403, error: { title: "Unknown token", ... } }`,
	// and `POST https://api.ipinfo.io/batch` returns HTTP 200 where every key
	// maps to `{ error: "Token does not have access to this API." }` on lower tiers.
	let firstError: IpinfoAPIError | undefined;
	for (const value of Object.values(record)) {
		const entry = asRecord(value);
		if (!entry) {
			return undefined;
		}
		const details = extractIpinfoErrorDetails(entry);
		const text = [details.title, details.detail].filter(Boolean).join(': ');
		if (entry.status === 403) {
			const candidate = new IpinfoAPIError(
				`IPinfo 403: ${text || 'Forbidden'}`,
				{
					status: 403,
					title: details.title,
					detail: details.detail,
					method: 'POST',
					readOnly: true,
				},
			);
			if (!candidate.isAuthError && !candidate.isPlanError) {
				return undefined;
			}
			firstError ??= candidate;
			continue;
		}
		if (
			(entry.status === undefined || entry.status === 401) &&
			typeof entry.error === 'string' &&
			isIpinfoPlanAccessMessage(entry.error)
		) {
			const status = entry.status === 401 ? 401 : 403;
			firstError ??= new IpinfoAPIError(`IPinfo ${status}: ${entry.error}`, {
				status,
				detail: entry.error,
				method: 'POST',
				readOnly: true,
			});
			continue;
		}
		return undefined;
	}

	return firstError;
}

export const lookup: IpinfoEndpoints['ipLookup'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'ip.lookup',
			input: IpinfoEndpointInputSchemas.ipLookup,
			output: IpinfoEndpointOutputSchemas.ipLookup,
		},
		input,
		(parsed) => ({
			host: 'legacy',
			method: 'GET',
			path: parsed.ip ? `/${segment(parsed.ip)}` : '/',
		}),
		{
			log: (parsed, result) => ({
				selfLookup: !parsed.ip,
				country: result.country ?? undefined,
				bogon: result.bogon ?? undefined,
			}),
		},
	);

export const lookupLite: IpinfoEndpoints['ipLookupLite'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'ip.lookupLite',
			input: IpinfoEndpointInputSchemas.ipLookupLite,
			output: IpinfoEndpointOutputSchemas.ipLookupLite,
		},
		input,
		(parsed) => ({
			host: 'api',
			method: 'GET',
			path: parsed.ip ? `/lite/${segment(parsed.ip)}` : '/lite/me',
		}),
		{
			log: (parsed, result) => ({
				selfLookup: !parsed.ip,
				country_code: result.country_code ?? undefined,
				bogon: result.bogon ?? undefined,
			}),
		},
	);

export const lookupCore: IpinfoEndpoints['ipLookupCore'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'ip.lookupCore',
			input: IpinfoEndpointInputSchemas.ipLookupCore,
			output: IpinfoEndpointOutputSchemas.ipLookupCore,
		},
		input,
		(parsed) => ({
			host: 'api',
			method: 'GET',
			path: parsed.ip ? `/lookup/${segment(parsed.ip)}` : '/lookup/me',
		}),
		{
			log: (parsed, result) => ({
				selfLookup: !parsed.ip,
				country_code: result.geo?.country_code ?? undefined,
				bogon: result.bogon ?? undefined,
			}),
		},
	);

export const batch: IpinfoEndpoints['ipBatch'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'ip.batch',
			input: IpinfoEndpointInputSchemas.ipBatch,
			output: IpinfoEndpointOutputSchemas.ipBatch,
		},
		input,
		(parsed) => {
			const tier = parsed.tier ?? 'lookup';
			if (tier === 'lite') {
				return {
					host: 'api',
					method: 'POST',
					path: '/batch/lite',
					body: parsed.queries,
					readOnly: true,
				};
			}
			if (tier === 'legacy') {
				return {
					host: 'legacy',
					method: 'POST',
					path: '/batch',
					body: parsed.queries,
					readOnly: true,
				};
			}
			return {
				host: 'api',
				method: 'POST',
				path: '/batch',
				body: parsed.queries,
				readOnly: true,
			};
		},
		{
			shape: (raw) => {
				const record = asRecord(raw);
				if (!record) return raw;
				const envelopeError = detectBatchEnvelopeError(record);
				if (envelopeError) throw envelopeError;
				return {
					results: record,
					count: Object.keys(record).length,
				};
			},
			log: (parsed, result) => ({
				tier: parsed.tier ?? 'lookup',
				requested: parsed.queries.length,
				returned: result.count,
			}),
		},
	);

export const getResidentialProxy: IpinfoEndpoints['ipGetResidentialProxy'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'ip.getResidentialProxy',
			input: IpinfoEndpointInputSchemas.ipGetResidentialProxy,
			output: IpinfoEndpointOutputSchemas.ipGetResidentialProxy,
		},
		input,
		(parsed) => ({
			host: 'legacy',
			method: 'GET',
			path: `/resproxy/${segment(parsed.ip)}`,
		}),
		{
			log: (_parsed, result) => ({
				detected: Boolean(result.service),
			}),
		},
	);

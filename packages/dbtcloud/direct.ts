import type { ApiRequestOptions } from 'corsair/http';
import { ApiError, toFileOutput } from 'corsair/http';
import type { DbtcloudCallContext, DbtcloudRequest } from './client';
import {
	credentialOf,
	dbtcloudMetadataUrl,
	makeDbtcloudRequest,
	statusDescription,
	withoutRequestData,
} from './client';

/** How long a Discovery API query may take (dbt documents no limit). */
export const DBTCLOUD_DISCOVERY_TIMEOUT_MS = 60_000;
/** How long the audit log export file may take to download. */
export const DBTCLOUD_EXPORT_TIMEOUT_MS = 120_000;

/** A GraphQL document that writes or subscribes: the Discovery API is read-only. */
const NOT_A_QUERY = /^\s*(?:#[^\n]*\n\s*)*(?:mutation|subscription)\b/i;

/**
 * Runs one GraphQL query on the account's Discovery API host
 * (`metadata.<access host>`, `<prefix>.metadata.<cell>.dbt.com`) with the
 * account's token ("Discovery API": "https://metadata.YOUR_ACCESS_URL/graphql").
 * The answer is returned as dbt sends it, `errors` included: a 200 with
 * `errors` is a partial answer, not a failure. Sent once (a read, but a slow
 * query costs the account's 500-a-minute Discovery budget).
 */
// `unknown` because a GraphQL answer has the shape of the query that asked for it.
export async function queryDbtcloudDiscovery(
	ctx: DbtcloudCallContext,
	body: { query: string; variables?: Record<string, unknown> },
	sensitive: readonly string[] = [],
): Promise<unknown> {
	if (NOT_A_QUERY.test(body.query)) {
		throw new Error(
			'dbt Cloud discovery.query runs queries only: the Discovery API has no mutations or subscriptions',
		);
	}
	const credential = credentialOf(ctx);
	const base = dbtcloudMetadataUrl(credential.accessUrl);
	const url = `${base}/graphql`;
	const response = await fetch(url, {
		method: 'POST',
		headers: {
			Accept: 'application/json',
			Authorization: `Bearer ${credential.key}`,
			'Content-Type': 'application/json',
		},
		body: JSON.stringify(body),
		redirect: 'error',
		signal: AbortSignal.timeout(DBTCLOUD_DISCOVERY_TIMEOUT_MS),
	});
	const text = await response.text();
	// `unknown` because the body is untrusted provider JSON or text.
	let parsed: unknown = text.length === 0 ? undefined : text;
	try {
		parsed = JSON.parse(text);
	} catch {
		// Not JSON: kept as text for the error.
	}
	if (response.ok && parsed !== null && typeof parsed === 'object') {
		return parsed;
	}
	const request: ApiRequestOptions = { method: 'POST', url: '/graphql', body };
	const error = new ApiError(
		request,
		{
			url,
			ok: false,
			status: response.ok ? 502 : response.status,
			statusText: statusDescription(response.status),
			body: parsed,
		},
		response.ok
			? 'dbt Cloud Discovery API answered without a JSON body'
			: statusDescription(response.status),
	);
	throw withoutRequestData(error, credential.key, base, sensitive);
}

/** A record, or undefined. */
// `unknown` because the answer is untrusted provider JSON.
function recordOf(value: unknown): Record<string, unknown> | undefined {
	return value !== null && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: undefined;
}

/**
 * auditLogs.getExportDownload: dbt answers `{data: {download_url}}`, a signed
 * link that works without a token (Y50). The plugin downloads the file and
 * returns it, so the link never reaches the caller. The link's own error
 * text stays out of the message: it can name the link.
 */
export async function downloadDbtcloudExport(
	ctx: DbtcloudCallContext,
	request: DbtcloudRequest,
	fileName: (contentType: string | null) => string,
): Promise<ReturnType<typeof toFileOutput>> {
	const answer = await makeDbtcloudRequest(ctx, {
		...request,
		responseType: undefined,
	});
	const link = recordOf(recordOf(answer)?.data)?.download_url;
	if (typeof link !== 'string' || !/^https:\/\//i.test(link)) {
		throw new Error(
			'dbt Cloud auditLogs.getExportDownload answered without a download link; check the export with auditLogs.getExportStatus',
		);
	}
	const response = await fetch(link, {
		redirect: 'follow',
		signal: AbortSignal.timeout(DBTCLOUD_EXPORT_TIMEOUT_MS),
	});
	if (!response.ok) {
		throw new Error(
			`dbt Cloud audit log export download failed: HTTP ${response.status} ${statusDescription(response.status)}`,
		);
	}
	const bytes = new Uint8Array(await response.arrayBuffer());
	const type = response.headers.get('content-type');
	return toFileOutput(bytes, type, { filename: fileName(type) });
}

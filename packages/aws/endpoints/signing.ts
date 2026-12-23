import { Sha256 } from '@aws-crypto/sha256-js';
import { SignatureV4 } from '@smithy/signature-v4';
import type { AwsCredentials } from '../client';

/**
 * Signed requests for `call` (services without a typed operation) and
 * `request` (any AWS API by method and path), with AWS Signature Version 4.
 *
 * A signed request can be replayed for up to 15 minutes by whoever receives
 * it, so it is only ever sent to an AWS host: a host outside AWS's domains is
 * refused before anything is signed.
 */
const AWS_HOST_SUFFIXES = [
	'.amazonaws.com',
	'.amazonaws.com.cn',
	// The European Sovereign Cloud (eusc-de-east-1).
	'.amazonaws.eu',
	'.api.aws',
	'.on.aws',
];
const HOSTNAME =
	/^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/;

export function isAwsHost(host: string): boolean {
	const lower = host.toLowerCase();
	return (
		HOSTNAME.test(lower) &&
		AWS_HOST_SUFFIXES.some((suffix) => lower.endsWith(suffix))
	);
}

/** `<prefix>.<region>.amazonaws.com`, or `.amazonaws.com.cn` in the China regions. */
export function defaultHost(prefix: string, region: string): string {
	if (region.startsWith('eusc-')) return `${prefix}.${region}.amazonaws.eu`;
	return `${prefix}.${region}.amazonaws.com${region.startsWith('cn-') ? '.cn' : ''}`;
}

export type SignedRequest = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'HEAD';
	host: string;
	/** The path as it goes on the wire (each value already URL-encoded). */
	path: string;
	query?: Record<string, string | string[]>;
	headers?: Record<string, string>;
	body?: string | Uint8Array;
	/** The service name requests are signed for (`execute-api`, `es`, `s3`). */
	signingName: string;
	region: string;
};

export type SignedResponse = {
	status: number;
	statusText: string;
	headers: Record<string, string>;
	bytes: Uint8Array;
	contentType: string;
};

/** Headers a caller may not set: the signer and fetch own them. */
const RESERVED_HEADERS =
	/^(authorization|host|x-amz-date|x-amz-security-token|x-amz-content-sha256|content-length|connection)$/i;

/** The response headers returned to the caller. */
const KEPT_RESPONSE_HEADERS =
	/^(content-type|content-length|etag|last-modified|location|x-amzn-requestid|x-amz-request-id|x-amzn-errortype|x-amz-version-id|retry-after)$/i;

/** Largest answer a signed request reads; past it the body is cancelled, not buffered. */
export const SIGNED_RESPONSE_MAX_BYTES = 100 * 1024 * 1024;

async function readBounded(
	response: Response,
	max: number,
): Promise<Uint8Array> {
	// A HEAD answer (or any without a body) may state the size of what a GET would return.
	if (!response.body) return new Uint8Array(0);
	const declared = Number(response.headers.get('content-length'));
	const tooLarge = () =>
		new Error(
			'[aws] the answer is larger than 100 MB; for an S3 object use s3.getObject, which returns a file',
		);
	if (Number.isFinite(declared) && declared > max) {
		await response.body?.cancel().catch(() => undefined);
		throw tooLarge();
	}
	const reader = response.body.getReader();
	const chunks: Uint8Array[] = [];
	let total = 0;
	for (;;) {
		const { done, value } = await reader.read();
		if (done) break;
		total += value.byteLength;
		if (total > max) {
			await reader.cancel().catch(() => undefined);
			throw tooLarge();
		}
		chunks.push(value);
	}
	const out = new Uint8Array(total);
	let offset = 0;
	for (const chunk of chunks) {
		out.set(chunk, offset);
		offset += chunk.byteLength;
	}
	return out;
}

let fetchForTests: typeof fetch | undefined;
export function setAwsFetchForTests(fn: typeof fetch | undefined) {
	fetchForTests = fn;
}

function encodeQuery(query: Record<string, string | string[]>): string {
	const pairs: string[] = [];
	const enc = (value: string) =>
		encodeURIComponent(value).replace(
			/[!'()*]/g,
			(c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`,
		);
	for (const [key, value] of Object.entries(query)) {
		for (const item of Array.isArray(value) ? value : [value]) {
			pairs.push(`${enc(key)}=${enc(item)}`);
		}
	}
	return pairs.join('&');
}

export async function signedFetch(
	credentials: AwsCredentials,
	request: SignedRequest,
): Promise<SignedResponse> {
	if (!isAwsHost(request.host)) {
		throw new Error(
			'[aws] host must be an AWS endpoint (ending in amazonaws.com, amazonaws.com.cn, amazonaws.eu, api.aws or on.aws)',
		);
	}
	if (!request.path.startsWith('/')) {
		throw new Error('[aws] path must start with /');
	}
	const headers: Record<string, string> = {};
	for (const [name, value] of Object.entries(request.headers ?? {})) {
		if (RESERVED_HEADERS.test(name)) continue;
		headers[name.toLowerCase()] = value;
	}
	headers.host = request.host;
	const s3 = request.signingName === 's3';
	const signer = new SignatureV4({
		credentials: {
			accessKeyId: credentials.accessKeyId,
			secretAccessKey: credentials.secretAccessKey,
			...(credentials.sessionToken
				? { sessionToken: credentials.sessionToken }
				: {}),
		},
		region: request.region,
		service: request.signingName,
		sha256: Sha256,
		// S3 signs the path as sent and needs the payload hash header.
		uriEscapePath: !s3,
		applyChecksum: s3,
	});
	const signed = await signer.sign({
		method: request.method,
		protocol: 'https:',
		hostname: request.host,
		path: request.path,
		query: request.query ?? {},
		headers,
		body: request.body,
	});
	const qs = request.query ? encodeQuery(request.query) : '';
	const url = `https://${request.host}${request.path}${qs ? `?${qs}` : ''}`;
	// fetch sets Host itself from the URL.
	const signedHeaders = Object.fromEntries(
		Object.entries(signed.headers as Record<string, string>).filter(
			([name]) => name.toLowerCase() !== 'host',
		),
	);
	const doFetch = fetchForTests ?? fetch;
	const response = await doFetch(url, {
		method: request.method,
		headers: signedHeaders,
		...(request.body !== undefined &&
		request.method !== 'GET' &&
		request.method !== 'HEAD'
			? { body: request.body }
			: {}),
		redirect: 'manual',
		signal: AbortSignal.timeout(120_000),
	});
	const bytes =
		request.method === 'HEAD'
			? new Uint8Array(0)
			: await readBounded(response, SIGNED_RESPONSE_MAX_BYTES);
	const kept: Record<string, string> = {};
	response.headers.forEach((value, name) => {
		if (KEPT_RESPONSE_HEADERS.test(name)) kept[name.toLowerCase()] = value;
	});
	return {
		status: response.status,
		statusText: response.statusText,
		headers: kept,
		bytes,
		contentType: response.headers.get('content-type') ?? '',
	};
}

import type { FileOutput } from 'corsair/http';
import { downloadPublicFile, toFileOutput } from 'corsair/http';
import type { BillcomCredential } from './auth';
import { billcomAuthHeaders } from './auth';

/**
 * Attachments and bill documents come back with a `downloadLink` that needs
 * BILL's credential ("Documents and attachments": `curl '{downloadLink}'
 * --header 'sessionId={session_id}'`), so an agent can't open it. These two
 * operations read the record, fetch its link server-side with the tenant's
 * credential and return the file (Y54, Y56: `read`).
 */
export const BILLCOM_DOWNLOADS = {
	'attachments.download': {
		path: '/connect/v3/attachments/{attachmentId}',
		param: 'attachmentId',
		kind: 'attachment',
	},
	'documents.download': {
		path: '/connect/v3/documents/{documentId}',
		param: 'documentId',
		kind: 'document',
	},
} as const;

export type BillcomDownloadId = keyof typeof BILLCOM_DOWNLOADS;

export function isBillcomDownload(id: string): id is BillcomDownloadId {
	return Object.hasOwn(BILLCOM_DOWNLOADS, id);
}

/**
 * Core's own download cap (25 MiB). BILL takes uploads up to 6 MB, so a real
 * attachment or document stays well under it.
 */
export const BILLCOM_DOWNLOAD_MAX_BYTES = 25 * 1024 * 1024;
/** One deadline for the whole download, redirects included. */
export const BILLCOM_DOWNLOAD_TIMEOUT_MS = 60_000;
const MAX_HOPS = 3;

/** BILL's own hosts (gateway.prod.bill.com, gateway.stage.bill.com, api.bill.com...). */
export function isBillcomHost(url: URL): boolean {
	const host = url.hostname.toLowerCase();
	return (
		url.protocol === 'https:' &&
		(host === 'bill.com' || host.endsWith('.bill.com'))
	);
}

/** Why a download failed, one reason per message (Y55). */
export class BillcomDownloadError extends Error {
	constructor(
		readonly reason:
			| 'not_bill_host'
			| 'no_link'
			| 'refused'
			| 'not_found'
			| 'http'
			| 'too_large'
			| 'timeout'
			| 'network',
		message: string,
		readonly status?: number,
	) {
		super(message);
		this.name = 'BillcomDownloadError';
	}
}

/** The link in the record BILL answered with. */
// `unknown` because the record is untrusted provider JSON.
export function billcomDownloadLink(
	id: BillcomDownloadId,
	record: unknown,
): URL {
	const kind = BILLCOM_DOWNLOADS[id].kind;
	const link =
		typeof record === 'object' && record !== null
			? (record as Record<string, unknown>).downloadLink
			: undefined;
	if (typeof link !== 'string' || link.trim() === '') {
		throw new BillcomDownloadError(
			'no_link',
			`BILL answered without a downloadLink for this ${kind} (a document still being processed has none yet).`,
		);
	}
	let url: URL;
	try {
		url = new URL(link);
	} catch {
		throw new BillcomDownloadError(
			'no_link',
			`BILL's downloadLink for this ${kind} is not a URL.`,
		);
	}
	if (!isBillcomHost(url)) {
		throw new BillcomDownloadError(
			'not_bill_host',
			`The ${kind}'s downloadLink is not an https bill.com address (${url.protocol}//${url.hostname}), so the BILL credential is not sent to it.`,
		);
	}
	return url;
}

async function readCapped(
	response: Response,
	maxBytes: number,
): Promise<Uint8Array> {
	const declared = Number(response.headers.get('content-length'));
	if (Number.isFinite(declared) && declared > maxBytes) {
		await response.body?.cancel();
		throw tooLarge(maxBytes);
	}
	if (!response.body) return new Uint8Array(0);
	const reader = response.body.getReader();
	const chunks: Uint8Array[] = [];
	let total = 0;
	for (;;) {
		const { done, value } = await reader.read();
		if (done) break;
		total += value.byteLength;
		if (total > maxBytes) {
			await reader.cancel();
			throw tooLarge(maxBytes);
		}
		chunks.push(value);
	}
	const bytes = new Uint8Array(total);
	let offset = 0;
	for (const chunk of chunks) {
		bytes.set(chunk, offset);
		offset += chunk.byteLength;
	}
	return bytes;
}

function tooLarge(maxBytes: number): BillcomDownloadError {
	return new BillcomDownloadError(
		'too_large',
		`The file is over the ${Math.round(maxBytes / 1024 / 1024)} MiB download limit.`,
	);
}

function filenameOf(header: string | null): string | undefined {
	if (!header) return undefined;
	const star = /filename\*\s*=\s*(?:UTF-8|utf-8)''([^;]+)/.exec(header)?.[1];
	if (star) {
		try {
			return decodeURIComponent(star.trim());
		} catch {
			// Fall through to the plain form.
		}
	}
	const plain = /filename\s*=\s*("([^"]*)"|[^;]+)/.exec(header);
	const name = (plain?.[2] ?? plain?.[1] ?? '').trim();
	return name || undefined;
}

/** A failure that is not an HTTP answer: the deadline, or the network. */
// `unknown` because a caught value can be anything.
function transportError(error: unknown): BillcomDownloadError {
	if (error instanceof BillcomDownloadError) return error;
	const name = error instanceof Error ? error.name : '';
	if (name === 'TimeoutError' || name === 'AbortError') {
		return new BillcomDownloadError(
			'timeout',
			`The download did not finish within ${BILLCOM_DOWNLOAD_TIMEOUT_MS / 1000} s.`,
		);
	}
	// `unknown` because a fetch error's cause is any value.
	const cause: unknown = error instanceof Error ? error.cause : undefined;
	const code =
		typeof cause === 'object' && cause !== null
			? (cause as Record<string, unknown>).code
			: undefined;
	return new BillcomDownloadError(
		'network',
		`The download could not reach BILL${typeof code === 'string' && /^[A-Z_]{3,32}$/.test(code) ? ` (${code})` : ''}.`,
	);
}

/**
 * Fetches a BILL link with the call's credential. Redirects are followed by
 * hand: a bill.com hop gets the credential again; any other host (a storage
 * link) gets none and goes through core's public download, which refuses
 * private addresses. 401/403 tries the sign-in session once when one is
 * available, the credential BILL's guide shows for these links.
 */
export async function fetchBillcomLink(
	id: BillcomDownloadId,
	link: URL,
	credential: BillcomCredential,
	session: () => Promise<BillcomCredential | undefined>,
	record: Record<string, unknown>,
): Promise<FileOutput> {
	const kind = BILLCOM_DOWNLOADS[id].kind;
	const signal = AbortSignal.timeout(BILLCOM_DOWNLOAD_TIMEOUT_MS);
	const recordName =
		typeof record.name === 'string' && record.name.trim() !== ''
			? record.name
			: undefined;
	let current = link;
	let auth = credential;
	let triedSession = false;
	for (let hop = 0; hop <= MAX_HOPS; ) {
		let response: Response;
		try {
			response = await fetch(current, {
				method: 'GET',
				headers: { Accept: '*/*', ...billcomAuthHeaders(auth) },
				redirect: 'manual',
				signal,
			});
		} catch (error) {
			throw transportError(error);
		}
		const location = response.headers.get('location');
		if (response.status >= 300 && response.status < 400 && location) {
			await response.body?.cancel();
			hop += 1;
			const next = new URL(location, current);
			if (isBillcomHost(next)) {
				current = next;
				continue;
			}
			// Another host: no BILL credential goes there.
			try {
				const got = await downloadPublicFile(next.toString(), {
					maxBytes: BILLCOM_DOWNLOAD_MAX_BYTES,
					timeoutMs: BILLCOM_DOWNLOAD_TIMEOUT_MS,
				});
				return toFileOutput(got.bytes, got.contentType, {
					filename: recordName ?? got.filename,
				});
			} catch (error) {
				if (error instanceof Error && error.name === 'UnsafeUrlError') {
					if (/larger than/i.test(error.message)) {
						throw tooLarge(BILLCOM_DOWNLOAD_MAX_BYTES);
					}
					throw new BillcomDownloadError(
						'not_bill_host',
						`BILL redirected the ${kind}'s downloadLink to a host that was refused: ${error.message}`,
					);
				}
				if (error instanceof Error && /\((\d{3})\)/.test(error.message)) {
					const status = Number(/\((\d{3})\)/.exec(error.message)?.[1]);
					throw new BillcomDownloadError(
						status === 403 ? 'refused' : status === 404 ? 'not_found' : 'http',
						`The ${kind}'s file host answered HTTP ${status} (the link may have expired; read the ${kind} again for a new one).`,
						status,
					);
				}
				throw transportError(error);
			}
		}
		if (response.status === 401 || response.status === 403) {
			await response.body?.cancel();
			if (!triedSession && !auth.session) {
				triedSession = true;
				const signedIn = await session();
				if (signedIn) {
					auth = signedIn;
					continue;
				}
			}
			throw new BillcomDownloadError(
				'refused',
				`BILL refused the ${kind}'s downloadLink (HTTP ${response.status}). BILL's guide opens it with a sign-in sessionId: store dev_key, username, password and organization_id if only OAuth is stored.`,
				response.status,
			);
		}
		if (response.status === 404) {
			await response.body?.cancel();
			throw new BillcomDownloadError(
				'not_found',
				`BILL answered 404 for the ${kind}'s downloadLink (the file is gone or the link expired).`,
				404,
			);
		}
		if (response.status < 200 || response.status >= 300) {
			await response.body?.cancel();
			throw new BillcomDownloadError(
				'http',
				`BILL answered HTTP ${response.status} for the ${kind}'s downloadLink.`,
				response.status,
			);
		}
		let bytes: Uint8Array;
		try {
			bytes = await readCapped(response, BILLCOM_DOWNLOAD_MAX_BYTES);
		} catch (error) {
			throw transportError(error);
		}
		return toFileOutput(bytes, response.headers.get('content-type'), {
			filename:
				recordName ?? filenameOf(response.headers.get('content-disposition')),
		});
	}
	throw new BillcomDownloadError(
		'http',
		`The ${kind}'s downloadLink redirected more than ${MAX_HOPS} times.`,
	);
}

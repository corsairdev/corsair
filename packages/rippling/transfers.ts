import { createHash } from 'node:crypto';
import type { ResolvedFile } from 'corsair/http';

/** Largest file a download link is read for (Rippling's own upload cap is 100 MB). */
export const RIPPLING_DOWNLOAD_MAX_BYTES = 100 * 1024 * 1024;

/** How long a signed link or upload form gets to answer. */
export const RIPPLING_TRANSFER_TIMEOUT_MS = 120_000;

/**
 * Routes that answer with `download_url`, a "short-lived signed URL"
 * (Rippling's words). The link is a secret (rule Y50), so the plugin reads
 * the file from it and answers with the file (rule Y54).
 */
export const RIPPLING_LINK_DOWNLOADS: ReadonlySet<string> = new Set([
	'sites.downloadFile',
]);

/**
 * Routes whose answer is a signed S3 upload form (`upload_url`,
 * `upload_fields`) the plugin fills itself (rule Y32), then confirms
 * (developer.rippling.com/documentation/rest-api/guides/file-uploads).
 */
export const RIPPLING_FORM_UPLOADS: ReadonlySet<string> = new Set([
	'files.upload',
]);

// `unknown` because the value is parsed Rippling JSON, narrowed field by field.
export function fieldOf(value: unknown, name: string): unknown {
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? Object.entries(value).find(([key]) => key === name)?.[1]
		: undefined;
}

// `unknown` because the value is parsed Rippling JSON.
export function httpsUrl(id: string, value: unknown, what: string): string {
	if (typeof value !== 'string') {
		throw new Error(`Rippling ${id} answered without ${what}`);
	}
	let url: URL;
	try {
		url = new URL(value);
	} catch {
		throw new Error(`Rippling ${id} answered with ${what} that is not a URL`);
	}
	if (url.protocol !== 'https:') {
		throw new Error(`Rippling ${id} answered with ${what} that is not https`);
	}
	return url.href;
}

/** What a download route answers: the signed link and what the file must match. */
export type RipplingDownload = {
	url: string;
	path?: string;
	contentType?: string;
	sha256?: string;
};

/**
 * The signed link in sites.downloadFile's answer (`download_url`), with the
 * path, content type and SHA-256 Rippling sends next to it.
 */
// `unknown` because the answer is parsed Rippling JSON.
export function downloadOf(id: string, answer: unknown): RipplingDownload {
	const path = fieldOf(answer, 'path');
	const contentType = fieldOf(answer, 'content_type');
	const sha256 = fieldOf(answer, 'sha256');
	return {
		url: httpsUrl(id, fieldOf(answer, 'download_url'), 'a file link'),
		...(typeof path === 'string' ? { path } : {}),
		...(typeof contentType === 'string' ? { contentType } : {}),
		...(typeof sha256 === 'string' && /^[0-9a-f]{64}$/i.test(sha256)
			? { sha256: sha256.toLowerCase() }
			: {}),
	};
}

/**
 * Reads a signed link without Rippling's credentials (the signature is the
 * access) and checks the bytes against Rippling's SHA-256 when it sent one.
 * The link never reaches an error message: it opens the file.
 */
export async function readSignedFile(
	id: string,
	download: RipplingDownload,
): Promise<{ bytes: Uint8Array; contentType: string | null }> {
	let response: Response;
	try {
		response = await fetch(download.url, {
			method: 'GET',
			signal: AbortSignal.timeout(RIPPLING_TRANSFER_TIMEOUT_MS),
		});
	} catch (error) {
		// The link stays out of the message: fetch's own error can quote it.
		const timedOut = error instanceof Error && TIMED_OUT.has(error.name);
		throw new Error(
			timedOut
				? `Rippling ${id}: the file link did not answer within ${RIPPLING_TRANSFER_TIMEOUT_MS / 1000} seconds; call ${id} again`
				: `Rippling ${id}: the file link could not be reached (network error); call ${id} again`,
		);
	}
	if (!response.ok) {
		throw new Error(
			`Rippling ${id}: the file link answered ${response.status}; it lasts minutes, so call ${id} again`,
		);
	}
	const declared = Number(response.headers.get('content-length') ?? '');
	if (Number.isFinite(declared) && declared > RIPPLING_DOWNLOAD_MAX_BYTES) {
		throw new Error(
			`Rippling ${id}: the file is larger than the plugin reads (100 MB)`,
		);
	}
	const bytes = await readCapped(id, response);
	if (
		download.sha256 &&
		createHash('sha256').update(bytes).digest('hex') !== download.sha256
	) {
		throw new Error(
			`Rippling ${id}: the downloaded file does not match the SHA-256 Rippling sent; call ${id} again`,
		);
	}
	return {
		bytes,
		contentType: download.contentType ?? response.headers.get('content-type'),
	};
}

/** Names fetch gives an aborted or timed-out request. */
const TIMED_OUT: ReadonlySet<string> = new Set(['TimeoutError', 'AbortError']);

/** The cap was crossed while reading (kept apart from transport failures). */
class TooLarge extends Error {}

/**
 * The body, read chunk by chunk: past the cap the read stops and the rest is
 * never fetched, whether or not a length was declared. A body that breaks off
 * (a reset connection, the timeout) says which op and what to do.
 */
async function readCapped(id: string, response: Response): Promise<Uint8Array> {
	const reader = response.body?.getReader();
	if (!reader) return new Uint8Array(0);
	const chunks: Uint8Array[] = [];
	let total = 0;
	try {
		for (;;) {
			const { done, value } = await reader.read();
			if (done) break;
			total += value.byteLength;
			if (total > RIPPLING_DOWNLOAD_MAX_BYTES) {
				await reader.cancel().catch(() => undefined);
				throw new TooLarge();
			}
			chunks.push(value);
		}
	} catch (error) {
		if (error instanceof TooLarge) {
			throw new Error(
				`Rippling ${id}: the file is larger than the plugin reads (100 MB)`,
			);
		}
		if (error instanceof Error && TIMED_OUT.has(error.name)) {
			throw new Error(
				`Rippling ${id}: the file link did not finish within ${RIPPLING_TRANSFER_TIMEOUT_MS / 1000} seconds; call ${id} again`,
			);
		}
		throw new Error(
			`Rippling ${id}: the file link broke off while sending the file (network error); call ${id} again`,
		);
	}
	const bytes = new Uint8Array(total);
	let at = 0;
	for (const chunk of chunks) {
		bytes.set(chunk, at);
		at += chunk.byteLength;
	}
	return bytes;
}

/** The file name of a downloaded site file: the last part of its path. */
export function fileNameOf(path: string | undefined): string | undefined {
	const name = path?.split('/').filter(Boolean).pop();
	return name && name !== '.' && name !== '..' ? name : undefined;
}

/**
 * The S3 upload form in a register answer (`upload_url`, `upload_fields`).
 * Rippling: "Include every key from `upload_fields`, then the file binary."
 */
// `unknown` because the answer is parsed Rippling JSON.
export function uploadFormOf(
	id: string,
	answer: unknown,
): { url: string; fields: Record<string, string> } {
	const fields = fieldOf(answer, 'upload_fields');
	const form: Record<string, string> = {};
	if (typeof fields === 'object' && fields !== null && !Array.isArray(fields)) {
		for (const [key, value] of Object.entries(fields)) {
			if (value !== undefined && value !== null) form[key] = String(value);
		}
	}
	return {
		url: httpsUrl(id, fieldOf(answer, 'upload_url'), 'an upload form'),
		fields: form,
	};
}

/**
 * Posts the file to a signed upload form: the form's fields first, the file
 * last in a `file` field (S3 reads fields up to the file; it answers 204).
 * The form's URL and fields never reach an error message. When the form
 * fails, the error names the file record the register call left behind
 * (`made`), which stays in `awaiting_upload` without its file.
 */
export async function sendToUploadForm(
	id: string,
	form: { url: string; fields: Record<string, string> },
	file: ResolvedFile,
	made: string,
): Promise<void> {
	const body = new FormData();
	for (const [key, value] of Object.entries(form.fields)) {
		body.append(key, value);
	}
	body.append('file', file.file, file.filename);
	let response: Response;
	try {
		response = await fetch(form.url, {
			method: 'POST',
			body,
			signal: AbortSignal.timeout(RIPPLING_TRANSFER_TIMEOUT_MS),
		});
	} catch (error) {
		throw new Error(
			error instanceof Error && TIMED_OUT.has(error.name)
				? `Rippling ${id}: the upload form did not answer within ${RIPPLING_TRANSFER_TIMEOUT_MS / 1000} seconds. ${made}`
				: `Rippling ${id}: the upload form could not be reached (network error). ${made}`,
		);
	}
	if (!response.ok) {
		// Rippling's guide: 400 = oversize, empty or altered fields; 403 = the form expired.
		throw new Error(
			`Rippling ${id}: the upload form answered ${response.status}. ${made}`,
		);
	}
}

/** The upload form fields of a register answer. */
const UPLOAD_FORM_FIELDS: ReadonlySet<string> = new Set([
	'upload_url',
	'upload_fields',
]);

/**
 * A file record without its signed upload form: the plugin used it, and
 * anyone holding it could write to the upload bucket for 24 hours.
 */
// `unknown` because the answer is parsed Rippling JSON.
export function withoutUploadForm(answer: unknown): unknown {
	if (typeof answer !== 'object' || answer === null || Array.isArray(answer)) {
		return answer;
	}
	return Object.fromEntries(
		Object.entries(answer).filter(([key]) => !UPLOAD_FORM_FIELDS.has(key)),
	);
}

/** A file a record names: its link, and the name and type Rippling records. */
export type RecordFile = {
	// `unknown` because the values are parsed Rippling JSON.
	url: unknown;
	filename?: unknown;
	contentType?: unknown;
};

/**
 * A download op (review 5, item 7): it reads the record from the record's own
 * route and returns the file the record links to (rules Y20, Y54, Y56).
 */
export type RipplingRecordDownload = {
	/** Inputs that pick the file. They are never sent to Rippling. */
	selectors: readonly string[];
	/** The file in the record, or the reason the record has none. */
	find: (
		// `unknown` because the record is parsed Rippling JSON.
		record: unknown,
		// `unknown` because the selectors are validated inputs.
		pick: Readonly<Record<string, unknown>>,
	) => RecordFile | string;
};

/** The list in a record field, or an empty list. */
// `unknown` because the value is parsed Rippling JSON.
function listOf(value: unknown): unknown[] {
	return Array.isArray(value) ? value : [];
}

/** The `index`-th entry of a record's list of files, or why there is none. */
function fileAt(
	// `unknown` because the values are parsed Rippling JSON and validated input.
	list: unknown,
	index: unknown,
	what: string,
): unknown {
	const files = listOf(list);
	const at = typeof index === 'number' ? index : 0;
	if (files.length === 0) return `the record has no ${what}`;
	if (at >= files.length) {
		return `the record has ${files.length} ${what}${files.length === 1 ? '' : 's'} (index 0 to ${files.length - 1}); ${at} is past the end`;
	}
	return files[at];
}

/** A `{ url, file_name }` file of a bill or reimbursement, or the reason. */
function namedFile(
	// `unknown` because the value is parsed Rippling JSON.
	entry: unknown,
	what: string,
): RecordFile | string {
	if (typeof entry === 'string') return entry;
	const url = fieldOf(entry, 'url');
	if (url === undefined || url === null) return `the ${what} has no file link`;
	return { url, filename: fieldOf(entry, 'file_name') };
}

/**
 * The download ops and how each finds its file in the record its own route
 * answers with:
 * - cardTransactions.downloadFile: `receipts[receipt_index]`, its `url`
 *   or, with `preview`, its `preview_url` ("signed and expire"), or
 *   `attachments[attachment_index]`;
 * - bills.downloadFile: `invoice`, or `attachments[attachment_index]`;
 * - reimbursements.downloadFile: `receipt`, or
 *   `attachments[attachment_index]`;
 * - files.download: `url_data.s3_url` of an `active` file; an `infected`
 *   file is refused.
 */
export const RIPPLING_RECORD_DOWNLOADS: Readonly<
	Record<string, RipplingRecordDownload>
> = {
	'cardTransactions.downloadFile': {
		selectors: ['receipt_index', 'preview', 'attachment_index'],
		find: (record, pick) => {
			if (pick.attachment_index !== undefined) {
				if (pick.receipt_index !== undefined || pick.preview !== undefined) {
					return 'send attachment_index for an attachment, or receipt_index and preview for a receipt, not both';
				}
				return namedFile(
					fileAt(
						fieldOf(record, 'attachments'),
						pick.attachment_index,
						'attachment',
					),
					'attachment',
				);
			}
			const receipt = fileAt(
				fieldOf(record, 'receipts'),
				pick.receipt_index,
				'receipt',
			);
			if (typeof receipt === 'string') return receipt;
			const url = fieldOf(
				receipt,
				pick.preview === true ? 'preview_url' : 'url',
			);
			if (url === undefined || url === null) {
				return pick.preview === true
					? 'the receipt has no preview (an image receipt has none); call it without preview'
					: 'the receipt has no file link';
			}
			return {
				url,
				filename:
					pick.preview === true ? undefined : fieldOf(receipt, 'file_name'),
				contentType:
					pick.preview === true ? undefined : fieldOf(receipt, 'content_type'),
			};
		},
	},
	'bills.downloadFile': {
		selectors: ['attachment_index'],
		find: (record, pick) =>
			pick.attachment_index === undefined
				? namedFile(
						fieldOf(record, 'invoice') ?? 'the bill has no invoice file',
						'invoice',
					)
				: namedFile(
						fileAt(
							fieldOf(record, 'attachments'),
							pick.attachment_index,
							'attachment',
						),
						'attachment',
					),
	},
	'reimbursements.downloadFile': {
		selectors: ['attachment_index'],
		find: (record, pick) =>
			pick.attachment_index === undefined
				? namedFile(
						fieldOf(record, 'receipt') ?? 'the reimbursement has no receipt',
						'receipt',
					)
				: namedFile(
						fileAt(
							fieldOf(record, 'attachments'),
							pick.attachment_index,
							'attachment',
						),
						'attachment',
					),
	},
	'files.download': {
		selectors: [],
		find: (record) => {
			const status = fieldOf(record, 'status');
			if (status === 'infected') {
				return 'Rippling marked the file infected, so it was not downloaded';
			}
			if (status !== 'active') {
				return `the file is not ready to download (status ${typeof status === 'string' ? status : 'unknown'}); confirm its upload first`;
			}
			const url = fieldOf(fieldOf(record, 'url_data'), 's3_url');
			if (url === undefined || url === null) return 'the file has no file link';
			return {
				url,
				filename: fieldOf(record, 'display_name'),
				contentType: fieldOf(record, 'content_type'),
			};
		},
	},
};

/** The file a record download returns: the link checked as https, its name and type. */
export function recordFileOf(
	id: string,
	plan: RipplingRecordDownload,
	// `unknown` because the record is parsed Rippling JSON.
	record: unknown,
	// `unknown` because the selectors are validated inputs.
	pick: Readonly<Record<string, unknown>>,
): RipplingDownload & { filename?: string } {
	const found = plan.find(record, pick);
	if (typeof found === 'string') throw new Error(`Rippling ${id}: ${found}`);
	return {
		url: httpsUrl(id, found.url, 'a file link'),
		...(typeof found.filename === 'string' && found.filename.length > 0
			? { filename: found.filename }
			: {}),
		...(typeof found.contentType === 'string' && found.contentType.length > 0
			? { contentType: found.contentType }
			: {}),
	};
}

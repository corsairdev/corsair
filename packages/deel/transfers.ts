import type { FileInput, ResolvedFile } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';

/** Largest file a download link is read for. */
export const DEEL_DOWNLOAD_MAX_BYTES = 100 * 1024 * 1024;

/** How long a signed link or upload form gets to answer. */
export const DEEL_TRANSFER_TIMEOUT_MS = 120_000;

/**
 * Routes that answer with `data.url`, a signed link valid for minutes. The
 * link is a secret (rule Y50), so the plugin reads the file from it and
 * answers with the file (rule Y54).
 */
export const DEEL_LINK_DOWNLOADS: ReadonlySet<string> = new Set([
	'gpWorkers.downloadPayslip',
	'eorWorkers.downloadPayslip',
	'invoices.download',
	'eorAmendments.getPdf',
	'hrxDocuments.download',
	'timeOffs.downloadAttachment',
	'registrationDocuments.downloadFile',
	'registrationDocuments.downloadTemplate',
	'eorContracts.previewEmployeeAgreement',
]);

/** Routes whose answer is an upload form the plugin fills itself (rule Y32). */
export const DEEL_FORM_UPLOADS: ReadonlySet<string> = new Set([
	'files.upload',
	'timeTrackingTimesheets.upload',
]);

// `unknown` because the value is parsed Deel JSON, narrowed field by field.
function fieldOf(value: unknown, name: string): unknown {
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? Object.entries(value).find(([key]) => key === name)?.[1]
		: undefined;
}

function httpsUrl(id: string, value: unknown, what: string): string {
	if (typeof value !== 'string') {
		throw new Error(`Deel ${id} answered without ${what}`);
	}
	let url: URL;
	try {
		url = new URL(value);
	} catch {
		throw new Error(`Deel ${id} answered with ${what} that is not a URL`);
	}
	if (url.protocol !== 'https:') {
		throw new Error(`Deel ${id} answered with ${what} that is not https`);
	}
	return url.href;
}

/**
 * The signed link in a download route's answer (`data.url`). A draft that is
 * still being made, or an invoice without a PDF yet, is an error that says so.
 */
// `unknown` because the answer is parsed Deel JSON.
export function downloadLinkOf(id: string, answer: unknown): string {
	const data = fieldOf(answer, 'data');
	if (fieldOf(data, 'is_processing') === true || fieldOf(data, 'url') == null) {
		const task = fieldOf(data, 'task_id');
		if (fieldOf(data, 'is_processing') === true) {
			throw new Error(
				`Deel is still preparing this file${typeof task === 'string' ? ` (task ${task})` : ''}: call ${id} again in a minute`,
			);
		}
		throw new Error(
			`Deel ${id} answered without a file link: the file is not ready`,
		);
	}
	return httpsUrl(id, fieldOf(data, 'url'), 'a file link');
}

/**
 * Reads a signed link without Deel's credentials (the signature is the
 * access). The link never reaches an error message: it opens the file.
 */
export async function readSignedFile(
	id: string,
	url: string,
): Promise<{ bytes: Uint8Array; contentType: string | null }> {
	const response = await fetch(url, {
		method: 'GET',
		signal: AbortSignal.timeout(DEEL_TRANSFER_TIMEOUT_MS),
	});
	if (!response.ok) {
		throw new Error(
			`Deel ${id}: the file link answered ${response.status}; it lasts minutes, so call ${id} again`,
		);
	}
	const declared = Number(response.headers.get('content-length') ?? '');
	if (Number.isFinite(declared) && declared > DEEL_DOWNLOAD_MAX_BYTES) {
		throw new Error(
			`Deel ${id}: the file is larger than the plugin reads (100 MB)`,
		);
	}
	const bytes = new Uint8Array(await response.arrayBuffer());
	if (bytes.byteLength > DEEL_DOWNLOAD_MAX_BYTES) {
		throw new Error(
			`Deel ${id}: the file is larger than the plugin reads (100 MB)`,
		);
	}
	return { bytes, contentType: response.headers.get('content-type') };
}

/**
 * The single-part upload form in an answer: `data.upload_parts[0]` (`url`,
 * `fields`) for files.upload, `data.upload_url` and `data.upload_fields` for
 * a timesheet. More than one part means Deel chose a multipart upload, which
 * the plugin never asks for (it sends no `x-upload-method`).
 */
// `unknown` because the answer is parsed Deel JSON.
export function uploadFormOf(
	id: string,
	answer: unknown,
): { url: string; fields: Record<string, string> } {
	const data = fieldOf(answer, 'data');
	const parts = fieldOf(data, 'upload_parts');
	let url: unknown;
	let fields: unknown;
	if (Array.isArray(parts)) {
		if (parts.length !== 1) {
			throw new Error(
				`Deel ${id} answered with a multipart upload; send one file under 1 GB`,
			);
		}
		url = fieldOf(parts[0], 'url');
		fields = fieldOf(parts[0], 'fields');
	} else {
		url = fieldOf(data, 'upload_url');
		fields = fieldOf(data, 'upload_fields');
	}
	const form: Record<string, string> = {};
	if (typeof fields === 'object' && fields !== null && !Array.isArray(fields)) {
		for (const [key, value] of Object.entries(fields)) {
			if (value !== undefined && value !== null) form[key] = String(value);
		}
	}
	return { url: httpsUrl(id, url, 'an upload form'), fields: form };
}

/**
 * Posts the file to a signed upload form: the form's fields first, the file
 * last (S3 reads fields up to the file). The form's URL and fields never
 * reach an error message.
 */
export async function sendToUploadForm(
	id: string,
	form: { url: string; fields: Record<string, string> },
	file: ResolvedFile,
): Promise<void> {
	const body = new FormData();
	for (const [key, value] of Object.entries(form.fields))
		body.append(key, value);
	body.append('file', file.file, file.filename);
	const response = await fetch(form.url, {
		method: 'POST',
		body,
		signal: AbortSignal.timeout(DEEL_TRANSFER_TIMEOUT_MS),
	});
	if (!response.ok) {
		throw new Error(
			`Deel ${id}: the upload form answered ${response.status}; nothing was stored, call ${id} again`,
		);
	}
}

/** The upload form fields of a register answer (files.upload, the timesheet upload). */
const UPLOAD_FORM_FIELDS: ReadonlySet<string> = new Set([
	'upload_id',
	'upload_parts',
	'upload_url',
	'upload_fields',
]);

/**
 * The register answer without its signed upload form: the plugin used it, and
 * anyone holding it could write to the organization's upload bucket.
 */
// `unknown` because the answer is parsed Deel JSON.
export function withoutUploadForm(answer: unknown): unknown {
	const data = fieldOf(answer, 'data');
	if (typeof data !== 'object' || data === null || Array.isArray(data)) {
		return answer;
	}
	return {
		...(answer as Record<string, unknown>),
		data: Object.fromEntries(
			Object.entries(data).filter(([key]) => !UPLOAD_FORM_FIELDS.has(key)),
		),
	};
}

/** One `[key]` step of a form field name. */
function bracket(name: string, key: string | number): string {
	return `${name}[${key}]`;
}

// `unknown` because a value is a validated input field: a file, a scalar, a list or an object.
function isFile(value: unknown): value is FileInput | Blob {
	if (typeof Blob !== 'undefined' && value instanceof Blob) return true;
	return (
		typeof value === 'object' &&
		value !== null &&
		!Array.isArray(value) &&
		('base64' in value || 'url' in value) &&
		Object.keys(value).every((key) =>
			['base64', 'url', 'filename', 'contentType'].includes(key),
		)
	);
}

/** `data[files][0]` -> `data.files`: the input path a form field name came from. */
export function inputPathOf(name: string): string {
	return name.replace(/\[\d+\]/g, '').replace(/\[([^\]]+)\]/g, '.$1');
}

/**
 * Deel's multipart routes take nested fields as bracketed form fields
 * (`data[reason]`, `data[used_time_off][tracking_type]`, files as repeated
 * `data[files]`; developer.deel.com: "sent as the data[files] form fields").
 * Lists of values repeat the name, lists of objects are indexed, booleans go
 * as `true`/`false`, and each file is read with core's `resolveFileInput` (a
 * bare string in a file field is a URL to it). `filePaths` holds the dotted
 * input paths of the route's file fields.
 */
export async function appendFormField(
	form: FormData,
	name: string,
	// `unknown` because the value is a validated input field of any shape.
	value: unknown,
	filePaths: ReadonlySet<string>,
	maxBytes: number,
): Promise<void> {
	if (value === undefined || value === null) return;
	// A file only in a documented file field: elsewhere `{ url }` is plain data.
	const fileField = filePaths.has(inputPathOf(name));
	if (
		(typeof Blob !== 'undefined' && value instanceof Blob) ||
		(fileField && (isFile(value) || typeof value === 'string'))
	) {
		const resolved = await resolveFileInput(value, {
			maxBytes,
			fallbackName: 'file',
		});
		form.append(name, resolved.file, resolved.filename);
		return;
	}
	if (Array.isArray(value)) {
		for (const [index, item] of value.entries()) {
			const object =
				typeof item === 'object' &&
				item !== null &&
				!(fileField && isFile(item)) &&
				!Array.isArray(item);
			await appendFormField(
				form,
				object ? bracket(name, index) : name,
				item,
				filePaths,
				maxBytes,
			);
		}
		return;
	}
	if (typeof value === 'object') {
		for (const [key, item] of Object.entries(value)) {
			await appendFormField(
				form,
				bracket(name, key),
				item,
				filePaths,
				maxBytes,
			);
		}
		return;
	}
	form.append(name, String(value));
}

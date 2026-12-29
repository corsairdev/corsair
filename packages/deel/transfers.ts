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

/** Pages read at most when a download op looks for its record in a list. */
export const DEEL_RECORD_MAX_PAGES = 40;

/** Where a download op found its file: the link, and the file's own name when Deel gives one. */
export type DeelRecordFile = { url: string; filename?: string };

/**
 * A download op that reads a record and takes the file link from it (review 5,
 * item 7): the read ops drop those links (sensitive.ts DEEL_FILE_LINK_FIELDS),
 * so the file is only reachable here.
 */
export type DeelRecordDownload = {
	/** Inputs that pick the file. They are never sent to Deel. */
	selectors: readonly string[];
	/** Query the route needs to include the link. */
	query?: Readonly<Record<string, string>>;
	/** How the source route pages: one answer, `offset` + `limit`, or `cursor`. */
	paging: 'none' | 'offset' | 'cursor';
	/**
	 * The file in one answer (a page): its link, or a reason the record has no
	 * file. `undefined` when the record is not in this page.
	 */
	find: (
		// `unknown` because the answer is parsed Deel JSON.
		answer: unknown,
		// `unknown` because the selectors are validated query values (text).
		pick: Readonly<Record<string, unknown>>,
	) => { url?: unknown; filename?: unknown; none?: string } | undefined;
	/** What the selectors name, for "not found" ("the attachment"). */
	what: string;
	/** How the caller narrows a list too long to search. */
	narrow?: string;
};

// `unknown` because the value is parsed Deel JSON.
function listOf(value: unknown): unknown[] {
	return Array.isArray(value) ? value : [];
}

// `unknown` because ids are strings or numbers in Deel answers.
function sameId(value: unknown, wanted: unknown): boolean {
	return (
		(typeof value === 'string' || typeof value === 'number') &&
		String(value) === String(wanted)
	);
}

/** File `file_index` of a document's `download_link` list. */
function documentFile(
	// `unknown` because the document is parsed Deel JSON.
	document: unknown,
	// `unknown` because the index is a validated query value (text).
	index: unknown,
	what: string,
) {
	if (typeof document !== 'object' || document === null) {
		return { none: `there is no ${what}` };
	}
	const links = listOf(fieldOf(document, 'download_link'));
	const at = index === undefined ? 0 : Number(index);
	if (links.length === 0) return { none: `the ${what} has no files` };
	if (at >= links.length) {
		return {
			none: `the ${what} has ${links.length} file${links.length === 1 ? '' : 's'}; file_index starts at 0`,
		};
	}
	return { url: links[at] };
}

// `unknown` because the attachment is parsed Deel JSON.
function attachmentFile(attachment: unknown, what: string) {
	const url = fieldOf(attachment, 'download_url');
	if (url === undefined || url === null)
		return { none: `the ${what} has no attachment` };
	return { url, filename: fieldOf(attachment, 'filename') };
}

export const DEEL_RECORD_DOWNLOADS: Readonly<
	Record<string, DeelRecordDownload>
> = {
	'immigration.downloadRightToWorkDocument': {
		selectors: ['file_index'],
		paging: 'none',
		what: 'right to work document',
		find: (answer, pick) =>
			documentFile(
				fieldOf(fieldOf(answer, 'data'), 'document'),
				pick.file_index,
				'right to work document',
			),
	},
	'immigration.downloadWorkerDocument': {
		selectors: ['document', 'file_index'],
		paging: 'none',
		what: 'document',
		find: (answer, pick) =>
			documentFile(
				fieldOf(fieldOf(answer, 'data'), String(pick.document)),
				pick.file_index,
				String(pick.document).replace(/_/g, ' '),
			),
	},
	'eorHiring.downloadBenefitAttachment': {
		selectors: ['attachment_id'],
		paging: 'none',
		what: 'benefit attachment',
		find: (answer, pick) => {
			for (const benefit of listOf(fieldOf(answer, 'data'))) {
				for (const provider of listOf(fieldOf(benefit, 'providers'))) {
					const attachments = [
						...listOf(fieldOf(provider, 'attachments')),
						...listOf(fieldOf(provider, 'plans')).flatMap((plan) =>
							listOf(fieldOf(plan, 'attachments')),
						),
					];
					const found = attachments.find((item) =>
						sameId(fieldOf(item, 'id'), pick.attachment_id),
					);
					if (found !== undefined) return { url: fieldOf(found, 'url') };
				}
			}
			return undefined;
		},
	},
	'timeTrackingTimesheets.downloadFile': {
		selectors: [],
		query: { extend: 'file_data' },
		paging: 'none',
		what: 'timesheet',
		find: (answer) => {
			const file = fieldOf(fieldOf(answer, 'data'), 'file_data');
			const url = fieldOf(file, 'download_url');
			if (url === undefined || url === null) {
				return { none: 'the timesheet has no uploaded file' };
			}
			return { url, filename: fieldOf(file, 'file_name') };
		},
	},
	'invoiceAdjustments.downloadAttachment': {
		selectors: [],
		paging: 'none',
		what: 'invoice adjustment',
		find: (answer) =>
			attachmentFile(
				fieldOf(fieldOf(answer, 'data'), 'attachment'),
				'invoice adjustment',
			),
	},
	'timesheets.downloadAttachment': {
		selectors: ['timesheet_id'],
		paging: 'offset',
		what: 'timesheet entry',
		narrow: 'narrow it with date_from, date_to, statuses or reporter_id',
		find: (answer, pick) => {
			const entry = listOf(fieldOf(answer, 'data')).find((item) =>
				sameId(fieldOf(item, 'id'), pick.timesheet_id),
			);
			return entry === undefined
				? undefined
				: attachmentFile(fieldOf(entry, 'attachment'), 'timesheet entry');
		},
	},
	'atsAttachments.download': {
		selectors: ['attachment_id'],
		paging: 'cursor',
		what: 'attachment',
		find: (answer, pick) => {
			const found = listOf(fieldOf(answer, 'data')).find((item) =>
				sameId(fieldOf(item, 'id'), pick.attachment_id),
			);
			return found === undefined
				? undefined
				: { url: fieldOf(found, 'url'), filename: fieldOf(found, 'file_name') };
		},
	},
};

/** Entries asked for per page while looking for a record. */
const RECORD_PAGE_SIZE = { offset: '50', cursor: '100' } as const;

/**
 * Reads the source route (page by page where it pages) until the record a
 * download op names turns up, and returns its file link. `read` sends the
 * source route with the extra query (paging, `extend`).
 */
export async function findRecordFile(
	id: string,
	plan: DeelRecordDownload,
	// `unknown` because the selectors are validated query values (text).
	pick: Readonly<Record<string, unknown>>,
	// `unknown` because the answer is parsed Deel JSON.
	read: (query: Record<string, string>) => Promise<unknown>,
): Promise<DeelRecordFile> {
	let offset = 0;
	let cursor: string | undefined;
	for (let page = 0; page < DEEL_RECORD_MAX_PAGES; page++) {
		const query: Record<string, string> = { ...(plan.query ?? {}) };
		if (plan.paging === 'offset') {
			query.limit = RECORD_PAGE_SIZE.offset;
			query.offset = String(offset);
		} else if (plan.paging === 'cursor') {
			query.limit = RECORD_PAGE_SIZE.cursor;
			if (cursor) query.cursor = cursor;
		}
		const answer = await read(query);
		const found = plan.find(answer, pick);
		if (found?.none !== undefined) throw new Error(`Deel ${id}: ${found.none}`);
		if (found !== undefined) {
			return {
				url: httpsUrl(id, found.url, 'a file link'),
				...(typeof found.filename === 'string' && found.filename.trim()
					? { filename: found.filename.trim() }
					: {}),
			};
		}
		if (plan.paging === 'offset') {
			const rows = listOf(fieldOf(answer, 'data')).length;
			const total = Number(fieldOf(fieldOf(answer, 'page'), 'total_rows'));
			offset += rows;
			if (rows === 0 || !(offset < total)) break;
		} else if (plan.paging === 'cursor') {
			const next = fieldOf(answer, 'next_cursor');
			if (
				fieldOf(answer, 'has_more') !== true ||
				typeof next !== 'string' ||
				!next
			)
				break;
			cursor = next;
		} else {
			break;
		}
		if (page === DEEL_RECORD_MAX_PAGES - 1) {
			throw new Error(
				`Deel ${id}: the ${plan.what} was not in the first ${DEEL_RECORD_MAX_PAGES} pages${plan.narrow ? `; ${plan.narrow}` : ''}`,
			);
		}
	}
	throw new Error(`Deel ${id}: Deel's answer has no ${plan.what} with that id`);
}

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
 * Download ops Deel prepares on request: the first call starts the file and
 * answers a `task_id`; a call with that `task_id` polls it.
 */
export const DEEL_POLLED_DOWNLOADS: ReadonlySet<string> = new Set([
	'eorContracts.previewEmployeeAgreement',
]);

/** A polled download Deel is still preparing. */
export type DeelPendingFile = {
	is_processing: true;
	task_id: string;
	note: string;
};

/**
 * A polled download's answer while Deel prepares the file: the task to pass
 * back on the next call (a call without it starts a new file). Undefined once
 * the link is there, and for every other op.
 */
// `unknown` because the answer is parsed Deel JSON.
export function pendingFileOf(
	id: string,
	answer: unknown,
): DeelPendingFile | undefined {
	if (!DEEL_POLLED_DOWNLOADS.has(id)) return undefined;
	const data = fieldOf(answer, 'data');
	if (fieldOf(data, 'is_processing') !== true) return undefined;
	const task = fieldOf(data, 'task_id');
	if (typeof task !== 'string' || task.length === 0) {
		throw new Error(
			`Deel ${id}: Deel is preparing the file but answered without a task_id; call ${id} again`,
		);
	}
	return {
		is_processing: true,
		task_id: task,
		note: `Deel is preparing the file: call ${id} again with task_id "${task}" in a minute. A call without it starts a new file.`,
	};
}

/** Error names fetch uses for a timeout (AbortSignal.timeout) and an abort. */
const TIMED_OUT: ReadonlySet<string> = new Set(['TimeoutError', 'AbortError']);

/**
 * Reads a signed link without Deel's credentials (the signature is the
 * access). The link never reaches an error message: it opens the file. A
 * timeout or a network failure (DNS, a refused connection) says which op and
 * what to do, like core's own transport errors (Y55).
 */
export async function readSignedFile(
	id: string,
	url: string,
): Promise<{ bytes: Uint8Array; contentType: string | null }> {
	let response: Response;
	try {
		response = await fetch(url, {
			method: 'GET',
			signal: AbortSignal.timeout(DEEL_TRANSFER_TIMEOUT_MS),
		});
	} catch (error) {
		if (error instanceof Error && TIMED_OUT.has(error.name)) {
			throw new Error(
				`Deel ${id}: the file link did not answer within ${DEEL_TRANSFER_TIMEOUT_MS / 1000} seconds; call ${id} again`,
			);
		}
		throw new Error(
			`Deel ${id}: the file link could not be reached (network error); call ${id} again`,
		);
	}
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
	return {
		bytes: await readCapped(id, response),
		contentType: response.headers.get('content-type'),
	};
}

/** The cap was crossed while reading (kept apart from transport failures). */
class TooLarge extends Error {}

/**
 * The body, read chunk by chunk: past the cap the read stops and the rest is
 * never fetched, whether or not a length was declared. A body that breaks off
 * (a reset connection, the timeout) says which op and what to do (Y55).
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
			if (total > DEEL_DOWNLOAD_MAX_BYTES) {
				await reader.cancel().catch(() => undefined);
				throw new TooLarge();
			}
			chunks.push(value);
		}
	} catch (error) {
		if (error instanceof TooLarge) {
			throw new Error(
				`Deel ${id}: the file is larger than the plugin reads (100 MB)`,
			);
		}
		if (error instanceof Error && TIMED_OUT.has(error.name)) {
			throw new Error(
				`Deel ${id}: the file link did not finish within ${DEEL_TRANSFER_TIMEOUT_MS / 1000} seconds; call ${id} again`,
			);
		}
		throw new Error(
			`Deel ${id}: the file link broke off while sending the file (network error); call ${id} again`,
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
): { url: string; fields: Record<string, string>; made: string } {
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
	const handle = uploadHandleOf(id, data);
	return {
		url: httpsUrl(id, url, 'an upload form'),
		fields: form,
		...handle,
	};
}

/**
 * What the register call made, checked before the file is sent: a file
 * handle (`file_id` and `one_time_secret`) or a timesheet record (`id`).
 * Without it an upload that works leaves nothing the caller can use.
 */
// `unknown` because the data is parsed Deel JSON.
function uploadHandleOf(id: string, data: unknown): { made: string } {
	const text = (name: string) => {
		const value = fieldOf(data, name);
		return typeof value === 'string' && value.length > 0 ? value : undefined;
	};
	if (id === 'files.upload') {
		const file = text('file_id');
		if (!file || !text('one_time_secret')) {
			throw new Error(
				`Deel ${id} answered without a file handle (file_id and one_time_secret); nothing was uploaded`,
			);
		}
		return { made: `Deel registered file ${file}, which holds no file` };
	}
	const timesheet = text('id');
	if (!timesheet) {
		throw new Error(
			`Deel ${id} answered without a timesheet id; nothing was uploaded`,
		);
	}
	return {
		made: `Deel made timesheet ${timesheet}, which stays without its file (Deel can mark it UPLOAD_FAILED): read it with timeTrackingTimesheets.get before calling ${id} again, which makes another timesheet`,
	};
}

/**
 * Posts the file to a signed upload form: the form's fields first, the file
 * last (S3 reads fields up to the file). The form's URL and fields never
 * reach an error message.
 */
export async function sendToUploadForm(
	id: string,
	form: { url: string; fields: Record<string, string>; made: string },
	file: ResolvedFile,
): Promise<void> {
	const body = new FormData();
	for (const [key, value] of Object.entries(form.fields))
		body.append(key, value);
	body.append('file', file.file, file.filename);
	const after =
		id === 'files.upload'
			? `${form.made}: call ${id} again for a new handle`
			: form.made;
	let response: Response;
	try {
		response = await fetch(form.url, {
			method: 'POST',
			body,
			signal: AbortSignal.timeout(DEEL_TRANSFER_TIMEOUT_MS),
		});
	} catch (error) {
		throw new Error(
			error instanceof Error && TIMED_OUT.has(error.name)
				? `Deel ${id}: the upload form did not answer within ${DEEL_TRANSFER_TIMEOUT_MS / 1000} seconds. ${after}`
				: `Deel ${id}: the upload form could not be reached (network error). ${after}`,
		);
	}
	if (!response.ok) {
		throw new Error(
			`Deel ${id}: the upload form answered ${response.status}. ${after}`,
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

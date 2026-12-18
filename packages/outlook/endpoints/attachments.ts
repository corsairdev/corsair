import type { FileInput, ResolvedFile } from 'corsair/http';
import { ApiError, resolveFileInput } from 'corsair/http';
import { makeOutlookRequest, OutlookAPIError } from '../client';
import type { OutlookEndpointOutputs } from './types';

const MB = 1024 * 1024;

export const ATTACHMENTS_MAX_BYTES = 25 * MB;
/** A Graph request is at most 4 MB, and base64 adds a third: what still fits in the message itself. */
export const INLINE_MAX_BYTES = 2.5 * MB;
/** From 3 MB a file goes through an upload session: as base64 it would pass a request's 4 MB. */
const SESSION_MIN_BYTES = 3_000_000;
/** Each piece has this long, its answer included, so a stalled upload ends and a send can clean up. */
const PIECE_TIMEOUT_MS = 60_000;
/** Sessions take up to 4 MB at a time, in multiples of 320 KiB. */
const CHUNK_BYTES = 12 * 320 * 1024;

/** The files, in order, within one size limit for all of them. */
export async function resolveAttachments(
	inputs: FileInput[] | undefined,
): Promise<ResolvedFile[]> {
	const files: ResolvedFile[] = [];
	let total = 0;
	for (const [i, input] of (inputs ?? []).entries()) {
		const file = await resolveFileInput(input, {
			maxBytes: ATTACHMENTS_MAX_BYTES,
			fallbackName: `attachment-${i + 1}`,
		});
		total += file.bytes.byteLength;
		if (total > ATTACHMENTS_MAX_BYTES) {
			throw new OutlookAPIError(
				'The attachments are over 25 MB together. Share a link to the larger ones instead.',
				'400',
			);
		}
		files.push(file);
	}
	return files;
}

/** How an image shown inside the message is named in its HTML. */
export type InlineOptions = {
	isInline?: boolean;
	contentId?: string;
	contentLocation?: string;
};

const inlineFields = ({
	isInline,
	contentId,
	contentLocation,
}: InlineOptions) => ({
	...(isInline !== undefined && { isInline }),
	...(contentId && { contentId }),
	...(contentLocation && { contentLocation }),
});

export const fileAttachment = (
	file: ResolvedFile,
	options: InlineOptions = {},
) => ({
	'@odata.type': '#microsoft.graph.fileAttachment',
	name: file.filename,
	contentType: file.contentType,
	contentBytes: Buffer.from(file.bytes).toString('base64'),
	...inlineFields(options),
});

/** Retry-After as milliseconds: it is a number of seconds or a date. */
function retryAfterMs(value: string | null): number | undefined {
	if (!value?.trim()) return undefined;
	const ms = /^\d+$/.test(value.trim())
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isNaN(ms) ? undefined : Math.max(0, ms);
}

const PIECE_TRIES = 4;
const LONGEST_WAIT_MS = 20_000;

/** Sends one piece. Told to slow down, it sends that piece again after the wait Outlook asks for, not the whole call. */
async function putPiece(
	uploadUrl: string,
	bytes: Uint8Array,
	{ range, at }: { range: string; at: string },
): Promise<Response> {
	for (let attempt = 1; ; attempt++) {
		// The address carries its own credential: Graph refuses the account's token here.
		const done = await fetch(uploadUrl, {
			method: 'PUT',
			headers: {
				'Content-Type': 'application/octet-stream',
				'Content-Range': range,
			},
			body: new Blob([new Uint8Array(bytes)]),
			signal: AbortSignal.timeout(PIECE_TIMEOUT_MS),
		});
		if (done.ok) return done;
		const wait =
			retryAfterMs(done.headers.get('retry-after')) ??
			1000 * 2 ** (attempt - 1);
		const busy = done.status === 429 || done.status === 503;
		if (busy && attempt < PIECE_TRIES && wait <= LONGEST_WAIT_MS) {
			await new Promise((resolve) => setTimeout(resolve, wait));
			continue;
		}
		// No file name, answer text or upload address: this is logged, and the address is a credential.
		const url = new URL(uploadUrl).origin;
		throw new ApiError(
			{ method: 'PUT', url },
			{
				url,
				ok: false,
				status: done.status,
				statusText: done.statusText,
				body: undefined,
			},
			`Uploading an attachment failed at ${at}: HTTP ${done.status}`,
			busy ? { retryAfter: wait } : undefined,
		);
	}
}

/** Whether the whole message, files included, fits in one request. With no files there is nothing to send apart. */
export function fitsInMessage(files: ResolvedFile[], message: object): boolean {
	if (files.length === 0) return true;
	if (files.reduce((n, f) => n + f.bytes.byteLength, 0) > INLINE_MAX_BYTES) {
		return false;
	}
	const attachments = files.map((file) => fileAttachment(file));
	const request = JSON.stringify({ message: { ...message, attachments } });
	return Buffer.byteLength(request) <= 3_900_000;
}

/** Adds one file to a saved message: in one request, or in pieces through an upload session when it is large. */
export async function attachFile(
	key: string,
	messagePath: string,
	file: ResolvedFile,
	options: InlineOptions = {},
): Promise<OutlookEndpointOutputs['messagesAddAttachment']> {
	const size = file.bytes.byteLength;
	const inOneRequest = () =>
		makeOutlookRequest<OutlookEndpointOutputs['messagesAddAttachment']>(
			`${messagePath}/attachments`,
			key,
			{ method: 'POST', body: fileAttachment(file, options) },
		);
	if (size < SESSION_MIN_BYTES) return inOneRequest();

	const session = makeOutlookRequest<{ uploadUrl?: string }>(
		`${messagePath}/attachments/createUploadSession`,
		key,
		{
			method: 'POST',
			body: {
				AttachmentItem: {
					attachmentType: 'file',
					name: file.filename,
					size,
					contentType: file.contentType,
					...inlineFields({ ...options, contentLocation: undefined }),
				},
			},
		},
	);
	let uploadUrl: string | undefined;
	try {
		({ uploadUrl } = await session);
	} catch (error) {
		// Microsoft says "3 MB" for both limits. Between 3,000,000 bytes and 3 MiB a session may be refused as too small.
		if (size < 3 * MB) return inOneRequest();
		throw error;
	}
	if (!uploadUrl?.startsWith('https://')) {
		throw new OutlookAPIError('Outlook gave no address to upload the file to.');
	}

	let done: Response | undefined;
	for (let start = 0; start < size; start += CHUNK_BYTES) {
		const end = Math.min(start + CHUNK_BYTES, size);
		done = await putPiece(uploadUrl, file.bytes.subarray(start, end), {
			range: `bytes ${start}-${end - 1}/${size}`,
			at: `byte ${start} of ${size}`,
		});
	}
	// The last piece answers with where the attachment is: .../attachments('<id>')
	const id = /attachments\('([^']+)'\)/i.exec(
		done?.headers.get('location') ?? '',
	)?.[1];
	return {
		'@odata.type': '#microsoft.graph.fileAttachment',
		...(id && { id: decodeURIComponent(id) }),
		name: file.filename,
		contentType: file.contentType,
		size,
		...(options.isInline !== undefined && { isInline: options.isInline }),
		...(options.contentId && { contentId: options.contentId }),
	};
}

/** Adds the files to a draft just made. If one fails the draft goes too, so trying again doesn't leave a second one. */
export async function attachAll(
	key: string,
	draftPath: string,
	files: ResolvedFile[],
): Promise<void> {
	try {
		for (const file of files) await attachFile(key, draftPath, file);
	} catch (error) {
		const left = await makeOutlookRequest(draftPath, key, {
			method: 'DELETE',
		}).then(
			() => false,
			() => true,
		);
		// Not the upload's own error: one that says 429 is retried from the start, and the id would be lost with it.
		if (left) {
			throw new OutlookAPIError(
				`An attachment could not be uploaded, and the unfinished draft could not be deleted. It is still in Drafts, id ${draftPath.split('/').at(-1)}`,
			);
		}
		throw error;
	}
}

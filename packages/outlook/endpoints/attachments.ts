import type { FileInput, ResolvedFile } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import { makeOutlookRequest, OutlookAPIError } from '../client';
import type { OutlookEndpointOutputs } from './types';

const MB = 1024 * 1024;

export const ATTACHMENTS_MAX_BYTES = 25 * MB;
/** A Graph request is at most 4 MB, and base64 adds a third: what still fits in the message itself. */
export const INLINE_MAX_BYTES = 2.5 * MB;
/** A file this size or larger needs an upload session. */
const SESSION_MIN_BYTES = 3 * MB;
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

export const fitsInMessage = (files: ResolvedFile[]) =>
	files.reduce((n, f) => n + f.bytes.byteLength, 0) <= INLINE_MAX_BYTES;

export const fileAttachment = (file: ResolvedFile) => ({
	'@odata.type': '#microsoft.graph.fileAttachment',
	name: file.filename,
	contentType: file.contentType,
	contentBytes: Buffer.from(file.bytes).toString('base64'),
});

/** Adds one file to a saved message: in one request, or in pieces through an upload session when it is large. */
export async function attachFile(
	key: string,
	messagePath: string,
	file: ResolvedFile,
): Promise<OutlookEndpointOutputs['messagesAddAttachment']> {
	const size = file.bytes.byteLength;
	if (size < SESSION_MIN_BYTES) {
		return makeOutlookRequest(`${messagePath}/attachments`, key, {
			method: 'POST',
			body: fileAttachment(file),
		});
	}

	const { uploadUrl } = await makeOutlookRequest<{ uploadUrl?: string }>(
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
				},
			},
		},
	);
	if (!uploadUrl?.startsWith('https://')) {
		throw new OutlookAPIError('Outlook gave no address to upload the file to.');
	}

	let done: Response | undefined;
	for (let start = 0; start < size; start += CHUNK_BYTES) {
		const end = Math.min(start + CHUNK_BYTES, size);
		// The address carries its own credential: Graph refuses the account's token here.
		done = await fetch(uploadUrl, {
			method: 'PUT',
			headers: {
				'Content-Type': 'application/octet-stream',
				'Content-Range': `bytes ${start}-${end - 1}/${size}`,
			},
			body: new Blob([new Uint8Array(file.bytes.subarray(start, end))]),
		});
		if (!done.ok) {
			throw new OutlookAPIError(
				`Uploading ${file.filename} failed at byte ${start}: ${done.status} ${(await done.text()).slice(0, 300)}`,
				String(done.status),
			);
		}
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
	};
}

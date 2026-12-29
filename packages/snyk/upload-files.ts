import { SNYK_UPLOAD_MAX_BYTES } from './client';

/** One file for uploadRevisions.uploadFiles, as the input schema validated it. */
export type SnykUploadFile = {
	path: string;
	content: string;
	encoding?: 'utf8' | 'base64';
};

/** Snyk: "The file path can be up to 256 bytes." */
const MAX_PATH_BYTES = 256;

const WHERE = 'Invalid input for snyk uploadRevisions.uploadFiles';

function bytesOf(file: SnykUploadFile, index: number): Uint8Array<ArrayBuffer> {
	if (file.encoding !== 'base64') return new TextEncoder().encode(file.content);
	const text = file.content.replace(/\s+/g, '');
	if (!/^[A-Za-z0-9+/]*={0,2}$/.test(text) || text.length % 4 !== 0) {
		throw new Error(`${WHERE}: files.${index}.content: not base64`);
	}
	const binary = atob(text);
	const bytes = new Uint8Array(binary.length);
	for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
	return bytes;
}

/**
 * The multipart form for uploadRevisions.uploadFiles: one part per file,
 * named by its path in `Content-Disposition` (Snyk reads the part name and
 * ignores the filename). Snyk refuses carriage returns, newlines and `"` in a
 * path and reads `\` as a literal character, so those are refused before the
 * call; so are no files at all, a path over 256 bytes and more than 50 MB in
 * one call. Messages name the file's position, never its path or content.
 */
export function snykUploadForm(files: readonly SnykUploadFile[]): FormData {
	if (files.length === 0) {
		throw new Error(`${WHERE}: files: send at least one file`);
	}
	const form = new FormData();
	let total = 0;
	for (const [index, file] of files.entries()) {
		if (file.path.length === 0 || /[\r\n"\\]/.test(file.path)) {
			throw new Error(
				`${WHERE}: files.${index}.path: use / between directories, with no carriage return, newline, " or backslash`,
			);
		}
		if (new TextEncoder().encode(file.path).byteLength > MAX_PATH_BYTES) {
			throw new Error(`${WHERE}: files.${index}.path: longer than 256 bytes`);
		}
		const bytes = bytesOf(file, index);
		total += bytes.byteLength;
		if (total > SNYK_UPLOAD_MAX_BYTES) {
			throw new Error(
				`${WHERE}: files: more than 50 MB in one call; send them in several calls`,
			);
		}
		form.append(
			file.path,
			new Blob([bytes]),
			file.path.split('/').pop() || 'file',
		);
	}
	return form;
}

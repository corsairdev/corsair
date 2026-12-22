import {
	GOOGLE_DRIVE_UPLOAD_BASE,
	makeAuthenticatedGoogleDriveRequest,
} from '../client';

// A file's bytes reach Drive only through the upload host. A JSON POST to
// /drive/v3/files keeps the metadata and drops anything else in the body, so
// a "content" field there makes an empty file.

const GOOGLE_TYPE_PREFIX = 'application/vnd.google-apps.';

/** Drive asks for a resumable upload above this; a multipart body below it. */
export const MULTIPART_MAX_BYTES = 5 * 1024 * 1024;
/** The most this plugin sends in one call: the bytes are held in memory. */
export const UPLOAD_MAX_BYTES = 25 * 1024 * 1024;

// Metadata naming a Google type makes Drive convert the upload. The media is
// then the source format: CSV becomes a Sheet, plain text a Doc.
const TEXT_SOURCE_FOR: Record<string, string> = {
	'application/vnd.google-apps.spreadsheet': 'text/csv',
	'application/vnd.google-apps.document': 'text/plain',
};

/** The type of the bytes sent for text, from the file's target type and an explicit one. */
export function textMediaType(
	target: string | undefined,
	given: string | undefined,
): string {
	if (given) return given;
	if (!target) return 'text/plain';
	if (!target.startsWith(GOOGLE_TYPE_PREFIX)) return target;
	const source = TEXT_SOURCE_FOR[target];
	if (source) return source;
	throw new Error(
		`Drive can't make a ${target} file from text. Text becomes a Google Sheet (mimeType application/vnd.google-apps.spreadsheet, content as CSV) or a Google Doc (application/vnd.google-apps.document, content as plain text, or set contentType to text/markdown or text/html). For Slides, upload a .pptx with files.upload and this mimeType.`,
	);
}

export function tooLargeForUpload(size: number): Error {
	return new Error(
		`The file is ${size} bytes; this plugin uploads up to ${UPLOAD_MAX_BYTES} bytes (25 MB) in one call.`,
	);
}

/**
 * A multipart/related body: the JSON metadata, then the bytes. Metadata is `Record<string, unknown>` because Drive's
 * File resource takes many optional fields of different types and this only JSON-encodes them.
 */
export function multipartBody(
	metadata: Record<string, unknown>,
	media: { bytes: Uint8Array; contentType: string },
): { body: Blob; mediaType: string } {
	const boundary = `corsair_${globalThis.crypto.randomUUID().replace(/-/g, '')}`;
	const head =
		`--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n` +
		`${JSON.stringify(metadata)}\r\n` +
		`--${boundary}\r\nContent-Type: ${media.contentType}\r\n\r\n`;
	const tail = `\r\n--${boundary}--`;
	return {
		body: new Blob([head, media.bytes.slice(), tail]),
		mediaType: `multipart/related; boundary=${boundary}`,
	};
}

/** Metadata with its unset fields left out, so an update changes only what was given. Values are passed through unread, hence `unknown`. */
export function definedFields(
	fields: Record<string, unknown>,
): Record<string, unknown> {
	return Object.fromEntries(
		Object.entries(fields).filter(([, value]) => value !== undefined),
	);
}

const UPLOAD_SESSION_ORIGIN = 'https://www.googleapis.com';

/**
 * Creates (POST /files) or replaces (PATCH /files/{id}) a file with its bytes:
 * one multipart request up to 5 MB, a resumable session above it.
 */
export async function sendContent<T>(
	ctx: { key: string; _refreshAuth?: () => Promise<string> },
	call: {
		method: 'POST' | 'PATCH';
		path: string;
		// Drive File fields of mixed types, only JSON-encoded here.
		metadata: Record<string, unknown>;
		media: { bytes: Uint8Array; contentType: string };
		query?: Record<string, string | number | boolean | undefined>;
	},
): Promise<T> {
	const { method, path, metadata, media, query } = call;
	if (media.bytes.byteLength > UPLOAD_MAX_BYTES)
		throw tooLargeForUpload(media.bytes.byteLength);

	if (media.bytes.byteLength <= MULTIPART_MAX_BYTES) {
		const { body, mediaType } = multipartBody(metadata, media);
		return makeAuthenticatedGoogleDriveRequest<T>(path, ctx, {
			method,
			base: GOOGLE_DRIVE_UPLOAD_BASE,
			body,
			mediaType,
			query: { ...query, uploadType: 'multipart' },
		});
	}

	// `unknown`: this call resolves with the Location header (responseHeader), checked as a string below.
	const location = await makeAuthenticatedGoogleDriveRequest<unknown>(
		path,
		ctx,
		{
			method,
			base: GOOGLE_DRIVE_UPLOAD_BASE,
			body: metadata,
			mediaType: 'application/json; charset=UTF-8',
			query: { ...query, uploadType: 'resumable' },
			headers: {
				'X-Upload-Content-Type': media.contentType,
				'X-Upload-Content-Length': String(media.bytes.byteLength),
			},
			responseHeader: 'Location',
		},
	);
	if (typeof location !== 'string' || !location)
		throw new Error('Drive did not start an upload session for this file.');
	// The session address carries its own authorization; the token only ever
	// goes back to Google.
	const session = new URL(location);
	if (session.origin !== UPLOAD_SESSION_ORIGIN)
		throw new Error('Drive returned an upload session on an unexpected host.');
	// The type rides on the Blob, not as mediaType: the shared serializer JSON-encodes any body whose mediaType
	// says json, which turned a JSON file into "{}". A Blob with no mediaType goes out as its own bytes.
	return makeAuthenticatedGoogleDriveRequest<T>(session.pathname, ctx, {
		method: 'PUT',
		base: session.origin,
		body: new Blob([media.bytes.slice()], { type: media.contentType }),
		query: Object.fromEntries(session.searchParams),
	});
}

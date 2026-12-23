import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import type { TikTokContext } from '../index';
import type { TikTokOperationId } from './operation-types';

/** Held in memory until it is sent, so well under TikTok's own 4 GB. */
const VIDEO_MAX_BYTES = 100 * 1024 * 1024;

/**
 * TikTok takes a file up to 64 MB in one piece. A larger one goes in chunks of
 * 5 to 64 MB, and the last one also carries what is left over (up to 128 MB).
 */
const SINGLE_CHUNK_MAX_BYTES = 60_000_000;
const CHUNK_BYTES = 30_000_000;

const UPLOAD_TIMEOUT_MS = 120_000;
const DOWNLOAD_TIMEOUT_MS = 60_000;

/** The media types TikTok takes, by file extension. */
const VIDEO_TYPES = new Map([
	['mp4', 'video/mp4'],
	['mov', 'video/quicktime'],
	['webm', 'video/webm'],
]);

export type TikTokVideoFile = { bytes: Uint8Array; contentType: string };

/** The `source_info` that announces a file this plugin then uploads. */
export type TikTokFileUploadSource = {
	source: 'FILE_UPLOAD';
	video_size: number;
	chunk_size: number;
	total_chunk_count: number;
};

/** The file's type as TikTok names it, from its media type or else its name. */
function videoType(contentType: string, filename: string): string {
	const stated = contentType.split(';')[0]?.trim().toLowerCase() ?? '';
	if ([...VIDEO_TYPES.values()].includes(stated)) return stated;
	const extension = /\.([a-z0-9]+)$/i.exec(filename)?.[1]?.toLowerCase();
	const named = extension ? VIDEO_TYPES.get(extension) : undefined;
	// A server that says something else (an HTML page, an image) is believed.
	if (named && (stated === '' || stated.endsWith('/octet-stream'))) {
		return named;
	}
	throw new Error(
		`TikTok takes MP4, MOV and WebM videos, and this file is ${stated || 'of an unknown type'}. If it is one of those, pass it as { url, contentType: 'video/mp4' }.`,
	);
}

export async function readVideo(input: FileInput): Promise<TikTokVideoFile> {
	const file = await resolveFileInput(input, {
		maxBytes: VIDEO_MAX_BYTES,
		timeoutMs: DOWNLOAD_TIMEOUT_MS,
		fallbackName: 'video',
	});
	return {
		bytes: file.bytes,
		contentType: videoType(file.contentType, file.filename),
	};
}

export function uploadSource(video: TikTokVideoFile): TikTokFileUploadSource {
	const size = video.bytes.byteLength;
	// A link can answer 200 with an empty body.
	if (size === 0) throw new Error('The video file is empty.');
	const chunk = size <= SINGLE_CHUNK_MAX_BYTES ? size : CHUNK_BYTES;
	return {
		source: 'FILE_UPLOAD',
		video_size: size,
		chunk_size: chunk,
		total_chunk_count: Math.floor(size / chunk),
	};
}

/**
 * TikTok's upload hosts differ by region: open-upload.tiktokapis.com in its
 * docs, open-upload.tiktokapis.us for a US account (seen live 2026-12-22).
 */
const UPLOAD_HOST = /\.tiktokapis\.[a-z]{2,3}$/;

/** The upload link carries its own token, so it is never quoted in an error. */
function checkedUploadUrl(value: string): string {
	let url: URL | undefined;
	try {
		url = new URL(value);
	} catch {
		// Refused below.
	}
	if (url?.protocol !== 'https:' || !UPLOAD_HOST.test(url.hostname)) {
		throw new Error('TikTok answered with an upload link that is not its own');
	}
	return url.href;
}

/** Sends the file to TikTok in order, one chunk at a time. */
export async function sendVideo(
	uploadUrl: string,
	video: TikTokVideoFile,
	source: TikTokFileUploadSource,
): Promise<void> {
	const url = checkedUploadUrl(uploadUrl);
	const { video_size: size, chunk_size: chunk, total_chunk_count } = source;
	for (let index = 0; index < total_chunk_count; index++) {
		const start = index * chunk;
		const end = index === total_chunk_count - 1 ? size : start + chunk;
		const send = () =>
			fetch(url, {
				method: 'PUT',
				headers: {
					'Content-Type': video.contentType,
					'Content-Range': `bytes ${start}-${end - 1}/${size}`,
				},
				// A copy, so the body has exactly this chunk's bytes.
				body: new Blob([new Uint8Array(video.bytes.subarray(start, end))]),
				redirect: 'error',
				signal: AbortSignal.timeout(UPLOAD_TIMEOUT_MS),
			});
		let response = await send();
		// TikTok's guide: send the same chunk again after a 5xx.
		if (response.status >= 500) response = await send();
		if (response.status === 429) {
			// Worded so the plugin's rate-limit handler recognises it.
			throw new Error(
				'TikTok rate limit reached while uploading the video (HTTP 429). Nothing was sent. Try again in a minute.',
			);
		}
		if (!response.ok) {
			throw new Error(
				`TikTok refused the video file (HTTP ${response.status}, part ${index + 1} of ${total_chunk_count}). Nothing was sent to the user's inbox or profile.`,
			);
		}
	}
}

/**
 * Direct posting needs `video.publish`, which Corsair's TikTok app doesn't have
 * yet. TikTok would answer 401, which reads as a sign-in to renew, and signing
 * in again would change nothing.
 */
export function refuseDirectPost(
	ctx: Pick<TikTokContext, 'options'>,
	id: TikTokOperationId,
	// unknown: the operation's validated fields, which differ per operation.
	input: Record<string, unknown>,
): void {
	if (ctx.options?.authType !== 'managed') return;
	const direct =
		id === 'videos.post' ||
		id === 'creatorInfo.get' ||
		(id === 'photos.post' && input.post_mode === 'DIRECT_POST');
	if (!direct) return;
	throw new Error(
		`tiktok ${id} can't run on a Corsair TikTok sign-in: posting straight to a profile needs TikTok's video.publish permission, which that sign-in doesn't include. Send a draft with videos.upload and the user posts it from their TikTok inbox, or connect your own TikTok app (oauth_2).`,
	);
}

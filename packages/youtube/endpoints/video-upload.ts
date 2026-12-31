import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import { makeYoutubeRequest } from '../client';
import type { YoutubeEndpointOutputs } from './types';
import type { VideoSettings } from './video-status';
import { checkSchedule, videoParts } from './video-status';

/** The most sent in one call: the video is held in memory. YouTube itself takes 256 GB. */
export const UPLOAD_MAX_BYTES = 100 * 1024 * 1024;

/** People & Blogs, what YouTube's own upload page starts with. */
const DEFAULT_CATEGORY = '22';

/** How PDF, PNG, JPEG and GIF files start, whatever type they came with. */
const NOT_VIDEO = [
	[0x25, 0x50, 0x44, 0x46],
	[0x89, 0x50, 0x4e, 0x47],
	[0xff, 0xd8, 0xff],
	[0x47, 0x49, 0x46, 0x38],
];

const SESSION_ORIGIN = 'https://www.googleapis.com';

type VideoDetails = VideoSettings & {
	title: string;
	privacyStatus: 'public' | 'private' | 'unlisted';
	publishAt?: string;
	notifySubscribers?: boolean;
};

/** The link in the older file shape, whichever of its fields holds one. */
export function linkOf(
	file: { s3_url?: string; s3_key?: string } | undefined,
): string | undefined {
	return [file?.s3_url, file?.s3_key].find((v) => v && /^https?:\/\//i.test(v));
}

/**
 * Uploads a video the way YouTube asks: a session opened with the video's
 * details, then its bytes sent to the session's address. The file is read first,
 * so a bad link never leaves a session open.
 */
export async function uploadVideo(
	ctx: { key: string },
	details: VideoDetails,
	file: FileInput | undefined,
): Promise<YoutubeEndpointOutputs['videosUpload']> {
	if (file === undefined) {
		throw new Error(
			'Give the video as file: a public URL, or {base64} for a small one.',
		);
	}
	if (details.publishAt) {
		checkSchedule(details.publishAt, details.privacyStatus);
	}
	const video = await resolveFileInput(file, {
		maxBytes: UPLOAD_MAX_BYTES,
		fallbackName: 'video.mp4',
		// Core's 30 s is short for 100 MB.
		timeoutMs: 120_000,
	});
	if (video.bytes.byteLength === 0) {
		throw new Error('The video is empty. Nothing was uploaded.');
	}
	// An expired link often answers with a web page, whatever type the caller gave.
	const start = new TextDecoder().decode(video.bytes.subarray(0, 512));
	if (/^\uFEFF?\s*<(!doctype|html|\?xml)/i.test(start)) {
		throw new Error(
			'That link returned a web page, not a video. Nothing was uploaded.',
		);
	}
	if (NOT_VIDEO.some((sign) => sign.every((b, i) => video.bytes[i] === b))) {
		throw new Error(
			'That file is an image or a PDF, not a video. Nothing was uploaded.',
		);
	}
	const stated = (video.contentType.split(';')[0] ?? '').trim();
	if (/^(text|image)\/|^application\/(json|pdf)$/i.test(stated)) {
		throw new Error(
			`That link returned ${stated}, not a video. Nothing was uploaded.`,
		);
	}
	// YouTube takes video/* or application/octet-stream and reads the format itself.
	const contentType = /^video\//i.test(stated)
		? stated
		: 'application/octet-stream';

	// Again, because the file can take minutes to load.
	if (details.publishAt) {
		checkSchedule(details.publishAt, details.privacyStatus);
	}
	const { snippet, status, paidProductPlacementDetails } = videoParts(details);
	const paid = details.hasPaidProductPlacement !== undefined;

	// `unknown`: the call resolves with the Location header, checked as a string below.
	const location = await makeYoutubeRequest<unknown>('/videos', ctx.key, {
		method: 'POST',
		query: {
			part: `snippet,status${paid ? ',paidProductPlacementDetails' : ''}`,
			uploadType: 'resumable',
			notifySubscribers: details.notifySubscribers,
		},
		upload: true,
		headers: {
			'X-Upload-Content-Type': contentType,
			'X-Upload-Content-Length': String(video.bytes.byteLength),
		},
		body: {
			snippet: {
				...snippet,
				categoryId: details.categoryId || DEFAULT_CATEGORY,
			},
			status: {
				...status,
				privacyStatus: details.privacyStatus,
				publishAt: details.publishAt,
			},
			...(paid && { paidProductPlacementDetails }),
		},
		responseHeader: 'Location',
	});
	if (typeof location !== 'string' || !location) {
		throw new Error('YouTube did not start an upload for this video.');
	}
	const session = new URL(location);
	// The token goes with the bytes, and only ever back to Google.
	if (session.origin !== SESSION_ORIGIN) {
		throw new Error(
			'YouTube returned an upload address on an unexpected host.',
		);
	}
	return makeYoutubeRequest<YoutubeEndpointOutputs['videosUpload']>(
		session.pathname,
		ctx.key,
		{
			method: 'PUT',
			base: session.origin,
			query: Object.fromEntries(session.searchParams),
			// The File core already built, so the video isn't copied again.
			body: video.file,
			// One minute, plus a second for every 512 KB (100 MB gets over four minutes).
			timeoutMs:
				60_000 + Math.ceil(video.bytes.byteLength / (512 * 1024)) * 1000,
			mediaType: contentType,
		},
	);
}

import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import { makeYoutubeRequest } from '../client';
import type { YoutubeEndpointOutputs } from './types';

/** The most sent in one call: the video is held in memory. YouTube itself takes 256 GB. */
export const UPLOAD_MAX_BYTES = 100 * 1024 * 1024;

const SESSION_ORIGIN = 'https://www.googleapis.com';

type VideoDetails = {
	title: string;
	description?: string;
	privacyStatus: 'public' | 'private' | 'unlisted';
	categoryId?: string;
	tags?: string[];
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
	const video = await resolveFileInput(file, {
		maxBytes: UPLOAD_MAX_BYTES,
		fallbackName: 'video.mp4',
	});
	const stated = (video.contentType.split(';')[0] as string).trim();
	if (/^(text|image)\/|^application\/(json|pdf)$/i.test(stated)) {
		throw new Error(
			`That link returned ${stated}, not a video. Nothing was uploaded.`,
		);
	}
	// YouTube takes video/* or application/octet-stream and reads the format itself.
	const contentType = /^video\//i.test(stated)
		? stated
		: 'application/octet-stream';

	// `unknown`: the call resolves with the Location header, checked as a string below.
	const location = await makeYoutubeRequest<unknown>('/videos', ctx.key, {
		method: 'POST',
		query: { part: 'snippet,status', uploadType: 'resumable' },
		upload: true,
		headers: {
			'X-Upload-Content-Type': contentType,
			'X-Upload-Content-Length': String(video.bytes.byteLength),
		},
		body: {
			snippet: {
				title: details.title,
				...(details.description !== undefined && {
					description: details.description,
				}),
				...(details.tags && { tags: details.tags }),
				...(details.categoryId && { categoryId: details.categoryId }),
			},
			status: { privacyStatus: details.privacyStatus },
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
			body: new Blob([video.bytes.slice()], { type: contentType }),
			mediaType: contentType,
		},
	);
}

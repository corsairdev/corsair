import type { PexelsEndpoints } from '..';
import { call, withId } from './call';
import { download as downloadFile, isTooLarge, MAX_FILE_BYTES } from './file';
import type { Video } from './types';
import {
	PexelsEndpointInputSchemas as Inputs,
	PexelsEndpointOutputSchemas as Outputs,
} from './types';

export const search: PexelsEndpoints['videosSearch'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'videos.search',
			input: Inputs.videosSearch,
			output: Outputs.videosSearch,
		},
		input,
		(query) => ({
			method: 'GET',
			path: '/v1/videos/search',
			query,
		}),
		{ log: (_, page) => ({ count: page.videos.length }) },
	);

export const get: PexelsEndpoints['videosGet'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'videos.get',
			input: Inputs.videosGet,
			output: Outputs.videosGet,
		},
		withId('videoId', input),
		({ videoId }) => ({ method: 'GET', path: `/v1/videos/videos/${videoId}` }),
		{ log: (_, video) => ({ videoId: video.id ?? undefined }) },
	);

export const popular: PexelsEndpoints['videosPopular'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'videos.popular',
			input: Inputs.videosPopular,
			output: Outputs.videosPopular,
		},
		input,
		({ min_width, min_height, min_duration, max_duration, ...paging }) => ({
			method: 'GET',
			path: '/v1/videos/popular',
			query: { min_width, min_height, min_duration, max_duration, ...paging },
		}),
		{ log: (_, page) => ({ count: page.videos.length }) },
	);

type VideoFile = NonNullable<Video['video_files']>[number];

type Downloadable = VideoFile & { link: string };

/**
 * The rendition asked for, or every one that may fit the limit, largest first.
 * Pexels sends sizes but doesn't document them, so one without a size may fit.
 */
export function pickVideoFiles(
	files: readonly VideoFile[],
	videoFileId?: number,
): Downloadable[] {
	// An hls entry is a playlist, not a file.
	const usable = files.filter(
		(file): file is Downloadable =>
			Boolean(file.link) && file.quality !== 'hls',
	);
	if (videoFileId !== undefined) {
		const asked = usable.find((file) => file.id === videoFileId);
		if (!asked) {
			throw new Error(
				`Pexels: this video has no file ${videoFileId}. It has ${usable.map((file) => file.id).join(', ') || 'none'}`,
			);
		}
		return [asked];
	}
	const pixels = (file: VideoFile) => (file.width ?? 0) * (file.height ?? 0);
	const picks = usable
		.filter((file) => (file.size ?? 0) <= MAX_FILE_BYTES)
		.sort((a, b) => pixels(b) - pixels(a));
	if (picks.length === 0) {
		throw new Error(
			'Pexels: this video has no file up to 25 MB. Use a link from the video_files of videos.get',
		);
	}
	return picks;
}

/**
 * Downloads the first that fits, and says which it was. Only a file that turns
 * out too large moves on to the next: its size is known before it is read,
 * where a timeout would cost another 30 seconds each time.
 */
async function downloadFirst(files: Downloadable[]) {
	// unknown: a rejected download can be any value; it is only thrown on.
	let failed: unknown;
	for (const file of files) {
		try {
			return { file, output: await downloadFile(file.link) };
		} catch (error) {
			if (!isTooLarge(error)) throw error;
			failed = error;
		}
	}
	throw failed;
}

export const download: PexelsEndpoints['videosDownload'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'videos.download',
			input: Inputs.videosDownload,
			output: Outputs.videosDownload,
		},
		withId('videoId', input),
		({ videoId }) => ({ method: 'GET', path: `/v1/videos/videos/${videoId}` }),
		{
			shape: async (raw, { videoFileId }) => {
				const video = Outputs.videosGet.parse(raw);
				const { file, output } = await downloadFirst(
					pickVideoFiles(video.video_files ?? [], videoFileId),
				);
				return {
					...output,
					video: {
						id: video.id,
						url: video.url,
						creator: video.user?.name,
						creator_url: video.user?.url,
						duration: video.duration,
						width: file.width,
						height: file.height,
					},
				};
			},
			log: ({ videoId }, file) => ({ videoId, bytes: file.byteLength }),
		},
	);

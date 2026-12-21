import type { PexelsEndpoints } from '..';
import { call } from './call';
import { download as downloadFile, MAX_FILE_BYTES } from './file';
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
		input,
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

/** The rendition asked for, or the largest that can be downloaded. */
export function pickVideoFile(
	files: readonly VideoFile[],
	videoFileId?: number,
): VideoFile & { link: string } {
	// An hls entry is a playlist, not a file.
	const usable = files.filter(
		(file): file is VideoFile & { link: string } =>
			Boolean(file.link) && file.quality !== 'hls',
	);
	if (videoFileId !== undefined) {
		const asked = usable.find((file) => file.id === videoFileId);
		if (!asked) {
			throw new Error(
				`Pexels: this video has no file ${videoFileId}. It has ${usable.map((file) => file.id).join(', ') || 'none'}`,
			);
		}
		return asked;
	}
	const pixels = (file: VideoFile) => (file.width ?? 0) * (file.height ?? 0);
	const [largest] = usable
		.filter((file) => (file.size ?? 0) <= MAX_FILE_BYTES)
		.sort((a, b) => pixels(b) - pixels(a));
	if (!largest) {
		throw new Error(
			'Pexels: this video has no file up to 25 MB. Use a link from the video_files of videos.get',
		);
	}
	return largest;
}

export const download: PexelsEndpoints['videosDownload'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'videos.download',
			input: Inputs.videosDownload,
			output: Outputs.videosDownload,
		},
		input,
		({ videoId }) => ({ method: 'GET', path: `/v1/videos/videos/${videoId}` }),
		{
			shape: async (raw, { videoFileId }) => {
				const video = Outputs.videosGet.parse(raw);
				const file = pickVideoFile(video.video_files ?? [], videoFileId);
				return {
					...(await downloadFile(file.link)),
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

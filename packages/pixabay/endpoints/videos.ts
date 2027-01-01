import type { PixabayEndpoints } from '..';
import { call } from './call';
import { downloadFirst, MAX_FILE_BYTES } from './file';
import { namedQuery, only, paging, searchQuery, toVideo } from './shape';
import type { VideoFile } from './types';
import {
	PixabayEndpointInputSchemas as Inputs,
	PixabayEndpointOutputSchemas as Outputs,
	VideoPageSchema,
} from './types';

export const search: PixabayEndpoints['videosSearch'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'videos.search',
			input: Inputs.videosSearch,
			wire: VideoPageSchema,
			output: Outputs.videosSearch,
		},
		namedQuery(input),
		{
			request: (parsed) => ({
				path: '/api/videos/',
				query: { ...searchQuery(parsed), video_type: parsed.video_type },
			}),
			shape: (found, parsed) => ({
				videos: found.hits.map(toVideo),
				...paging(found, parsed),
			}),
			log: (_, page) => ({
				count: page.videos.length,
				total: page.total_results,
			}),
		},
	);

export const get: PixabayEndpoints['videosGet'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'videos.get',
			input: Inputs.videosGet,
			wire: VideoPageSchema,
			output: Outputs.videosGet,
		},
		input,
		{
			request: ({ videoId }) => ({
				path: '/api/videos/',
				query: { id: videoId },
			}),
			shape: (found, { videoId }) =>
				toVideo(only(found.hits, `video ${videoId}`)),
			log: (_, video) => ({ videoId: video.id }),
		},
	);

/**
 * The size asked for, or every one that may fit the limit, largest first.
 * Pixabay calls its sizes approximate, so the largest that seems to fit is
 * followed by the smaller ones.
 */
export function pickVideoFiles(
	files: readonly VideoFile[],
	quality?: VideoFile['quality'],
): VideoFile[] {
	if (quality) {
		const asked = files.find((file) => file.quality === quality);
		if (!asked) {
			throw new Error(
				`Pixabay: this video has no ${quality} file. It has ${files.map((file) => file.quality).join(', ') || 'none'}`,
			);
		}
		return [asked];
	}
	const picks = files.filter((file) => (file.size ?? 0) <= MAX_FILE_BYTES);
	if (picks.length === 0) {
		throw new Error(
			'Pixabay: this video has no file up to 25 MB. Use a link from the video_files of videos.get',
		);
	}
	return picks;
}

export const download: PixabayEndpoints['videosDownload'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'videos.download',
			input: Inputs.videosDownload,
			wire: VideoPageSchema,
			output: Outputs.videosDownload,
		},
		input,
		{
			request: ({ videoId }) => ({
				path: '/api/videos/',
				query: { id: videoId },
			}),
			shape: async (found, { videoId, quality }) => {
				const video = toVideo(only(found.hits, `video ${videoId}`));
				const { pick, output } = await downloadFirst(
					pickVideoFiles(video.video_files, quality),
					video.url,
				);
				return {
					...output,
					video: {
						id: video.id,
						url: video.url,
						creator: video.user.name,
						creator_url: video.user.url,
						quality: pick.quality,
						duration: video.duration,
						width: pick.width,
						height: pick.height,
					},
				};
			},
			log: ({ videoId }, file) => ({ videoId, bytes: file.byteLength }),
		},
	);

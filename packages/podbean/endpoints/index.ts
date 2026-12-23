import { z } from 'zod';
import { operation } from './operation';

// Records can include account-specific fields beyond those in the examples.
const text = z.string().min(1),
	id = z.union([text, z.int()]),
	num = z.union([z.number(), text]),
	flag = z.boolean();

import { FileInputSchema } from 'corsair/http';

const episode = z.looseObject({
	publish_time: num.nullish(),
	id,
	title: z.string().nullish(),
	content: z.string().nullish(),
	status: z.string().nullish(),
});
const chapter = z.looseObject({ title: text, start_time: num });
const podcast = z.looseObject({
	podcast: z.looseObject({
		title: z.string().nullish(),
		desc: z.string().nullish(),
	}),
});
const result = z.looseObject({ episode });
const message = z.looseObject({ msg: text });

export const operations = {
	'embed.get': operation(
		'embed.get',
		'read',
		'GET',
		'/oembed',
		z.strictObject({ format: z.literal('json').default('json'), url: z.url() }),
		z.looseObject({ version: num }),
		'oEmbed.',
		'',
	),
	'episodes.delete': operation(
		'episodes.delete',
		'destructive',
		'POST',
		'/episodes/:episodeId/delete',
		z.strictObject({
			episodeId: id,
			delete_media_file: z.enum(['yes', 'no']).optional(),
		}),
		message,
		'Delete an episode and optionally its media file.',
		'',
	),
	'chapters.list': operation(
		'chapters.list',
		'read',
		'GET',
		'/episodes/:episodeId/chapters',
		z.strictObject({ episodeId: id }),
		z.union([chapter.array(), z.looseObject({ chapters: chapter.array() })]),
		'Get Chapters.',
		'',
	),
	'episodes.list': operation(
		'episodes.list',
		'read',
		'GET',
		'/episodes',
		z.strictObject({ offset: num.optional(), limit: num.optional() }),
		z.looseObject({
			episodes: episode.array(),
			offset: num.nullish(),
			limit: num.nullish(),
			count: num.nullish(),
			has_more: flag.nullish(),
		}),
		'Get Episodes.',
		'',
	),
	'episodes.createDraft': operation(
		'episodes.createDraft',
		'write',
		'POST',
		'/episodes',
		z.strictObject({
			title: z.string(),
			content: z.string(),
			logo_key: z.string().optional(),
			media_key: z.string().optional(),
			transcripts_key: z.string().optional(),
			remote_logo_url: z.string().optional(),
			remote_media_url: z.string().optional(),
			remote_transcripts_url: z.string().optional(),
			season_number: num.optional(),
			episode_number: num.optional(),
			apple_episode_type: z.string().optional(),
			content_explicit: z.string().optional(),
		}),
		result,
		'Save an unpublished episode draft.',
		'draft',
	),
	'episodes.publish': operation(
		'episodes.publish',
		'destructive',
		'POST',
		'/episodes',
		z.strictObject({
			title: z.string(),
			content: z.string(),
			status: z.enum(['publish', 'draft', 'future']),
			logo_key: z.string().optional(),
			media_key: z.string().optional(),
			transcripts_key: z.string().optional(),
			remote_logo_url: z.string().optional(),
			remote_media_url: z.string().optional(),
			remote_transcripts_url: z.string().optional(),
			season_number: num.optional(),
			episode_number: num.optional(),
			apple_episode_type: z.string().optional(),
			publish_timestamp: num.optional(),
			content_explicit: z.string().optional(),
		}),
		result,
		'Always create a new episode. Use status publish to release it or future with publish_timestamp to schedule it. To publish an existing draft, use episodes.update with its ID.',
		'',
	),
	'episodes.get': operation(
		'episodes.get',
		'read',
		'GET',
		'/episodes/:episodeId',
		z.strictObject({ episodeId: id }),
		result,
		'Read Episode.',
		'',
	),
	'chapters.replace': operation(
		'chapters.replace',
		'destructive',
		'POST',
		'/episodes/:episodeId/saveChapters',
		z.strictObject({
			episodeId: id,
			chapters: z.array(z.strictObject({ title: text, start_time: num })),
		}),
		message,
		'Replace all chapters. An empty list removes them all.',
		'',
	),
	'episodes.update': operation(
		'episodes.update',
		'destructive',
		'POST',
		'/episodes/:episodeId',
		z.strictObject({
			episodeId: id,
			title: z.string(),
			content: z.string(),
			status: z.enum(['publish', 'draft', 'future']),
			logo_key: z.string().optional(),
			media_key: z.string().optional(),
			transcripts_key: z.string().optional(),
			remote_media_url: z.string().optional(),
			remote_logo_url: z.string().optional(),
			remote_transcripts_url: z.string().optional(),
			season_number: num.optional(),
			episode_number: num.optional(),
			apple_episode_type: z.string().optional(),
			publish_timestamp: num.optional(),
			content_explicit: z.string().optional(),
		}),
		result,
		'Change or release an existing episode. Omitting publish_timestamp when publishing resets its publication date to now. Pass the original publish_time from episodes.get to preserve feed order.',
		'',
	),
	'files.upload': operation(
		'files.upload',
		'write',
		'GET',
		'/files/uploadAuthorize',
		z.strictObject({ file: FileInputSchema }),
		z.object({ file_key: text }),
		'Upload a media file and return its file key for publication.',
		'upload',
	),
	'podcast.get': operation(
		'podcast.get',
		'read',
		'GET',
		'/podcast',
		z.strictObject({}),
		podcast,
		'Get Podcast.',
		'',
	),
	'podcast.update': operation(
		'podcast.update',
		'write',
		'POST',
		'/podcast/update',
		z.strictObject({
			title: z.string().optional(),
			desc: z.string().optional(),
			category_name: z.string().optional(),
			author: z.string().optional(),
			copyright: z.string().optional(),
			logo_key: z.string().optional(),
			remote_logo_url: z.string().optional(),
		}),
		podcast,
		'Update Podcast.',
		'',
	),
	'reports.downloads': operation(
		'reports.downloads',
		'read',
		'GET',
		'/analytics/podcastReports',
		z.strictObject({ podcast_id: id, year: num }),
		z.looseObject({
			download_urls: z.union([
				z.record(text, z.union([text, z.literal(false)])),
				text.array(),
			]),
		}),
		'Raw data reports for podcast downloads.',
		'',
	),
	'reports.engagement': operation(
		'reports.engagement',
		'read',
		'GET',
		'/analytics/podcastEngagementReports',
		z.strictObject({ podcast_id: id, year: num }),
		z.looseObject({
			download_urls: z.union([
				z.record(text, z.union([text, z.literal(false)])),
				text.array(),
			]),
		}),
		'Raw data reports on podcast engagement.',
		'',
	),
	'stats.countries': operation(
		'stats.countries',
		'read',
		'GET',
		'/podcastStats/countries',
		z.strictObject({
			start: z.iso.date(),
			end: z.iso.date(),
			period: z.enum(['d', 'm']),
		}),
		z.record(text, num),
		'Country Stats.',
		'',
	),
	'stats.networkListeners': operation(
		'stats.networkListeners',
		'read',
		'GET',
		'/analytics/networkDailyListener',
		z.strictObject({
			month: z
				.union([z.string(), z.int()])
				.refine((v) => /^\d{4}(0[1-9]|1[0-2])$/.test(String(v)))
				.describe('Calendar month as YYYYMM'),
		}),
		z.record(text, num),
		'Daily listener reports on network.',
		'',
	),
	'stats.podcastListeners': operation(
		'stats.podcastListeners',
		'read',
		'GET',
		'/analytics/podcastDailyListener',
		z.strictObject({
			month: z
				.union([z.string(), z.int()])
				.refine((v) => /^\d{4}(0[1-9]|1[0-2])$/.test(String(v)))
				.describe('Calendar month as YYYYMM'),
		}),
		z.record(text, num),
		'Daily listener reports on podcast.',
		'',
	),
	'stats.downloads': operation(
		'stats.downloads',
		'read',
		'GET',
		'/podcastStats/stats',
		z.strictObject({
			episode_id: id.optional(),
			start: z.iso.date(),
			end: z.iso.date().optional(),
			period: z.enum(['d', 'm']).optional(),
		}),
		z.record(text, num),
		'Download Stats.',
		'',
	),
	'stats.engagement': operation(
		'stats.engagement',
		'read',
		'GET',
		'/engagementStats/stats',
		z.strictObject({
			episode_id: id,
			period: z.enum(['all_time', 'this_month', 'last_month']),
		}),
		z.record(text, num),
		'Episode Engagement stats.',
		'',
	),
	'stats.platforms': operation(
		'stats.platforms',
		'read',
		'GET',
		'/podcastStats/platforms',
		z.strictObject({
			start: z.iso.date(),
			end: z.iso.date(),
			period: z.enum(['d', 'm']),
		}),
		z.record(text, num),
		'Platform Stats.',
		'',
	),
	'stats.sources': operation(
		'stats.sources',
		'read',
		'GET',
		'/podcastStats/sources',
		z.strictObject({
			start: z.iso.date(),
			end: z.iso.date(),
			period: z.enum(['d', 'm']),
		}),
		z.record(text, num),
		'Source Stats.',
		'',
	),
	'stats.retention': operation(
		'stats.retention',
		'read',
		'GET',
		'/podcastStats/userRetention',
		z.strictObject({ period: z.enum(['m', 'w']) }),
		z.record(text, z.array(z.looseObject({ listeners: num, retention: num }))),
		'User Retention.',
		'',
	),
	'stats.summary': operation(
		'stats.summary',
		'read',
		'GET',
		'/analytics/podcastAnalyticReports',
		z.strictObject({
			types: z
				.array(
					z.enum(['followers', 'likes', 'comments', 'total_episode_length']),
				)
				.min(1),
			podcast_id: id.optional(),
		}),
		z.record(text, num),
		'Request one or more types such as followers, likes, comments or total_episode_length.',
		'',
	),
};
export const podbeanEndpoints = {
	embed: { get: operations['embed.get'].endpoint },
	episodes: {
		delete: operations['episodes.delete'].endpoint,
		list: operations['episodes.list'].endpoint,
		createDraft: operations['episodes.createDraft'].endpoint,
		publish: operations['episodes.publish'].endpoint,
		get: operations['episodes.get'].endpoint,
		update: operations['episodes.update'].endpoint,
	},
	chapters: {
		list: operations['chapters.list'].endpoint,
		replace: operations['chapters.replace'].endpoint,
	},
	files: { upload: operations['files.upload'].endpoint },
	podcast: {
		get: operations['podcast.get'].endpoint,
		update: operations['podcast.update'].endpoint,
	},
	reports: {
		downloads: operations['reports.downloads'].endpoint,
		engagement: operations['reports.engagement'].endpoint,
	},
	stats: {
		countries: operations['stats.countries'].endpoint,
		networkListeners: operations['stats.networkListeners'].endpoint,
		podcastListeners: operations['stats.podcastListeners'].endpoint,
		downloads: operations['stats.downloads'].endpoint,
		engagement: operations['stats.engagement'].endpoint,
		platforms: operations['stats.platforms'].endpoint,
		sources: operations['stats.sources'].endpoint,
		retention: operations['stats.retention'].endpoint,
		summary: operations['stats.summary'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
export const podbeanEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const podbeanEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const podbeanEndpointInputSchemas = project('input');
export const podbeanEndpointOutputSchemas = project('output');

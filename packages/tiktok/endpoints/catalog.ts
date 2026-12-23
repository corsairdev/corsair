// Generated with endpoints/operation-types.ts from an OpenAPI document built from TikTok's API reference:
// one entry per operation in tiktok-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	EndpointJob,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { tiktokSchemaEntry } from './openapi-schema';
import { createTikTokOperation as op } from './operations';

export const tiktokEndpointsNested = {
	creatorInfo: {
		get: op('creatorInfo.get'),
	},
	photos: {
		post: op('photos.post'),
	},
	publishes: {
		cancel: op('publishes.cancel'),
		getStatus: op('publishes.getStatus'),
	},
	users: {
		get: op('users.get'),
	},
	videos: {
		list: op('videos.list'),
		post: op('videos.post'),
		query: op('videos.query'),
		upload: op('videos.upload'),
	},
} as const;

export const tiktokEndpointSchemas = {
	'creatorInfo.get': tiktokSchemaEntry('creatorInfo.get'),
	'photos.post': tiktokSchemaEntry('photos.post'),
	'publishes.cancel': tiktokSchemaEntry('publishes.cancel'),
	'publishes.getStatus': tiktokSchemaEntry('publishes.getStatus'),
	'users.get': tiktokSchemaEntry('users.get'),
	'videos.list': tiktokSchemaEntry('videos.list'),
	'videos.post': tiktokSchemaEntry('videos.post'),
	'videos.query': tiktokSchemaEntry('videos.query'),
	'videos.upload': tiktokSchemaEntry('videos.upload'),
} satisfies RequiredPluginEndpointSchemas<typeof tiktokEndpointsNested>;

// TikTok answers a post or a draft with a publish_id and processes it afterwards.
// A draft ends in the user's inbox and reads PUBLISH_COMPLETE only once they post
// it themselves. No cancel: TikTok only stops a post it is still downloading from a URL.
const publishJob = {
	idPath: 'data.publish_id',
	status: {
		op: 'publishes.getStatus',
		idArg: 'publish_id',
		statusPath: 'data.status',
		done: ['SEND_TO_USER_INBOX', 'PUBLISH_COMPLETE'],
		failed: ['FAILED'],
	},
} as const satisfies EndpointJob;

export const tiktokEndpointMeta = {
	'creatorInfo.get': {
		riskLevel: 'read',
		description:
			"Reads what the connected creator can post right now: nickname, username and avatar, the privacy levels they may choose (a post's `privacy_level` must be one of them), whether comments, Duets and Stitches are off, and the longest video they can post. Apps must read it to show these options before a post. 20 calls a minute per user. Needs video.publish.",
	},
	'photos.post': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Posts up to 35 photos (`photo_images`, public URLs on a verified prefix) as one photo post: `post_mode` DIRECT_POST publishes it with a title, description and privacy level (video.publish), MEDIA_UPLOAD sends it to the user's inbox to finish in TikTok (video.upload). 6 calls a minute per user.",
		job: publishJob,
	},
	'publishes.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Cancels a post that TikTok is still downloading from a URL (`publish_id`), best effort: a download near completion or already processing can't be cancelled (publish_not_cancellable).",
	},
	'publishes.getStatus': {
		riskLevel: 'read',
		description:
			'Reads the state of a post started with videos.post, videos.upload or photos.post (`publish_id`): uploading, downloading, sent to the inbox, posted or failed, with the failure reason, bytes transferred and, once public and moderated, the post ids. 30 calls a minute per user.',
	},
	'users.get': {
		riskLevel: 'read',
		description:
			"Reads the connected TikTok user's profile: the fields named in `fields` from open_id, union_id, avatar URLs and display_name (user.info.basic), bio, profile link, verified badge and username (user.info.profile), and follower, following, like and video counts (user.info.stats).",
	},
	'videos.list': {
		riskLevel: 'read',
		description:
			"Lists the connected user's public videos, newest first, with the fields named in `fields`: up to 20 per page (`max_count`, default 10). Pass the returned `cursor` (Unix milliseconds) while `has_more` is true, or any timestamp to list videos posted before it. Needs video.list.",
	},
	'videos.post': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Starts a direct video post to the connected user's profile with a caption, privacy level, interaction settings and disclosure flags. Pass the file as `video` and it is uploaded for you. Posts from unaudited apps are private (SELF_ONLY). 6 calls a minute per user. Needs video.publish.",
		job: publishJob,
	},
	'videos.query': {
		riskLevel: 'read',
		description:
			"Reads up to 20 of the connected user's videos by id (`filters.video_ids`) with the fields named in `fields`, after checking they belong to the user; it also renews their cover image URLs, which expire after 6 hours. Needs video.list.",
	},
	'videos.upload': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Sends a video to the connected user's TikTok inbox as a draft: they get a notification and finish the post in TikTok's editor. Pass the file as `video` and it is uploaded for you. At most 5 pending drafts in 24 hours; 6 calls a minute per user. Needs video.upload.",
		job: publishJob,
	},
} as const satisfies RequiredPluginEndpointMeta<typeof tiktokEndpointsNested>;

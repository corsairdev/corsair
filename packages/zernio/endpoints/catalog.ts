// Generated with endpoints/operation-types.ts from Zernio's OpenAPI spec:
// one entry per operation in zernio-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { zernioSchemaEntry } from './openapi-schema';
import { createZernioOperation as op } from './operations';

export const zernioEndpointsNested = {
	accounts: {
		get: op('accounts.get'),
		getHealth: op('accounts.getHealth'),
		list: op('accounts.list'),
		listHealth: op('accounts.listHealth'),
		listPosts: op('accounts.listPosts'),
	},
	media: {
		prepare: op('media.prepare'),
		presign: op('media.presign'),
		upload: op('media.upload'),
	},
	posts: {
		bulkUpload: op('posts.bulkUpload'),
		create: op('posts.create'),
		delete: op('posts.delete'),
		editPublished: op('posts.editPublished'),
		get: op('posts.get'),
		getAuthenticity: op('posts.getAuthenticity'),
		list: op('posts.list'),
		listExternal: op('posts.listExternal'),
		pin: op('posts.pin'),
		retry: op('posts.retry'),
		review: op('posts.review'),
		setCommentsEnabled: op('posts.setCommentsEnabled'),
		syncExternal: op('posts.syncExternal'),
		unpin: op('posts.unpin'),
		unpublish: op('posts.unpublish'),
		update: op('posts.update'),
		updateMetadata: op('posts.updateMetadata'),
	},
	profiles: {
		create: op('profiles.create'),
		delete: op('profiles.delete'),
		get: op('profiles.get'),
		limits: op('profiles.limits'),
		list: op('profiles.list'),
		update: op('profiles.update'),
	},
	queue: {
		create: op('queue.create'),
		delete: op('queue.delete'),
		list: op('queue.list'),
		nextSlot: op('queue.nextSlot'),
		preview: op('queue.preview'),
		update: op('queue.update'),
	},
	validation: {
		media: op('validation.media'),
		post: op('validation.post'),
		postLength: op('validation.postLength'),
		subreddit: op('validation.subreddit'),
	},
	webhookEndpoints: {
		create: op('webhookEndpoints.create'),
		delete: op('webhookEndpoints.delete'),
		list: op('webhookEndpoints.list'),
		logs: op('webhookEndpoints.logs'),
		redeliver: op('webhookEndpoints.redeliver'),
		test: op('webhookEndpoints.test'),
		update: op('webhookEndpoints.update'),
	},
} as const;

export const zernioEndpointSchemas = {
	'accounts.get': zernioSchemaEntry('accounts.get'),
	'accounts.getHealth': zernioSchemaEntry('accounts.getHealth'),
	'accounts.list': zernioSchemaEntry('accounts.list'),
	'accounts.listHealth': zernioSchemaEntry('accounts.listHealth'),
	'accounts.listPosts': zernioSchemaEntry('accounts.listPosts'),
	'media.prepare': zernioSchemaEntry('media.prepare'),
	'media.presign': zernioSchemaEntry('media.presign'),
	'media.upload': zernioSchemaEntry('media.upload'),
	'posts.bulkUpload': zernioSchemaEntry('posts.bulkUpload'),
	'posts.create': zernioSchemaEntry('posts.create'),
	'posts.delete': zernioSchemaEntry('posts.delete'),
	'posts.editPublished': zernioSchemaEntry('posts.editPublished'),
	'posts.get': zernioSchemaEntry('posts.get'),
	'posts.getAuthenticity': zernioSchemaEntry('posts.getAuthenticity'),
	'posts.list': zernioSchemaEntry('posts.list'),
	'posts.listExternal': zernioSchemaEntry('posts.listExternal'),
	'posts.pin': zernioSchemaEntry('posts.pin'),
	'posts.retry': zernioSchemaEntry('posts.retry'),
	'posts.review': zernioSchemaEntry('posts.review'),
	'posts.setCommentsEnabled': zernioSchemaEntry('posts.setCommentsEnabled'),
	'posts.syncExternal': zernioSchemaEntry('posts.syncExternal'),
	'posts.unpin': zernioSchemaEntry('posts.unpin'),
	'posts.unpublish': zernioSchemaEntry('posts.unpublish'),
	'posts.update': zernioSchemaEntry('posts.update'),
	'posts.updateMetadata': zernioSchemaEntry('posts.updateMetadata'),
	'profiles.create': zernioSchemaEntry('profiles.create'),
	'profiles.delete': zernioSchemaEntry('profiles.delete'),
	'profiles.get': zernioSchemaEntry('profiles.get'),
	'profiles.limits': zernioSchemaEntry('profiles.limits'),
	'profiles.list': zernioSchemaEntry('profiles.list'),
	'profiles.update': zernioSchemaEntry('profiles.update'),
	'queue.create': zernioSchemaEntry('queue.create'),
	'queue.delete': zernioSchemaEntry('queue.delete'),
	'queue.list': zernioSchemaEntry('queue.list'),
	'queue.nextSlot': zernioSchemaEntry('queue.nextSlot'),
	'queue.preview': zernioSchemaEntry('queue.preview'),
	'queue.update': zernioSchemaEntry('queue.update'),
	'validation.media': zernioSchemaEntry('validation.media'),
	'validation.post': zernioSchemaEntry('validation.post'),
	'validation.postLength': zernioSchemaEntry('validation.postLength'),
	'validation.subreddit': zernioSchemaEntry('validation.subreddit'),
	'webhookEndpoints.create': zernioSchemaEntry('webhookEndpoints.create'),
	'webhookEndpoints.delete': zernioSchemaEntry('webhookEndpoints.delete'),
	'webhookEndpoints.list': zernioSchemaEntry('webhookEndpoints.list'),
	'webhookEndpoints.logs': zernioSchemaEntry('webhookEndpoints.logs'),
	'webhookEndpoints.redeliver': zernioSchemaEntry('webhookEndpoints.redeliver'),
	'webhookEndpoints.test': zernioSchemaEntry('webhookEndpoints.test'),
	'webhookEndpoints.update': zernioSchemaEntry('webhookEndpoints.update'),
} satisfies RequiredPluginEndpointSchemas<typeof zernioEndpointsNested>;

export const zernioEndpointMeta = {
	'accounts.get': {
		riskLevel: 'read',
		description:
			'Returns one connected account, in the same shape as an item of `GET /v1/accounts`.',
	},
	'accounts.getHealth': {
		riskLevel: 'read',
		description:
			'Returns detailed health info for a specific account including token status, permissions, and recommendations.',
	},
	'accounts.list': {
		riskLevel: 'read',
		description: 'Returns connected accounts.',
	},
	'accounts.listHealth': {
		riskLevel: 'read',
		description:
			'Returns health status of all connected accounts including token validity, permissions, and issues needing attention.',
	},
	'accounts.listPosts': {
		riskLevel: 'read',
		description:
			'Returns the most recent posts that exist on the platform for a connected account, newest first, read live from the platform API.',
	},
	'media.prepare': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Turn any image or video into a version the target platform accepts, using the same per-platform processing Zernio runs before publishing.',
	},
	'media.presign': {
		riskLevel: 'write',
		description:
			'Get a presigned URL to upload files directly to cloud storage (up to 5GB).',
	},
	'media.upload': {
		riskLevel: 'write',
		description:
			'Upload a media file using API key authentication and get back a publicly accessible URL.',
	},
	'posts.bulkUpload': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create posts from a CSV file. Set dryRun to validate the rows without saving them.',
	},
	'posts.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Save a draft, schedule a post or publish immediately. Reuse the same idempotency key when retrying a request.',
	},
	'posts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a post from Zernio.',
	},
	'posts.editPublished': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Edit the text of an already-published post.',
	},
	'posts.get': {
		riskLevel: 'read',
		description: 'Fetch a single post by ID.',
	},
	'posts.getAuthenticity': {
		riskLevel: 'read',
		description:
			"Returns Zernio's authenticity score for a post: an integer from 0 to 100 where higher means the view pattern looks more like organic viewing.",
	},
	'posts.list': {
		riskLevel: 'read',
		description: 'Returns a paginated list of posts.',
	},
	'posts.listExternal': {
		riskLevel: 'read',
		description:
			"Lists the posts Zernio synced from one connected account, newest first, with each post's platform ids.",
	},
	'posts.pin': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Pins a published Facebook Page post to the top of its Page.',
	},
	'posts.retry': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Retry failed post. Retry failed post.',
	},
	'posts.review': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Approves or rejects a post saved with `requiresApproval: true` (status `pending_approval`).',
	},
	'posts.setCommentsEnabled': {
		riskLevel: 'write',
		description:
			'Turns comments on or off on a published Instagram post, Reel or carousel, after publishing.',
	},
	'posts.syncExternal': {
		riskLevel: 'write',
		description:
			"Fetch an account's latest external posts (published directly on the platform, not through Zernio) on demand.",
	},
	'posts.unpin': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Unpins a published Facebook Page post from the top of its Page.',
	},
	'posts.unpublish': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a published post from the specified platform.',
	},
	'posts.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Update an existing post.',
	},
	'posts.updateMetadata': {
		riskLevel: 'write',
		description:
			'Updates metadata of a published video on the specified platform without re-uploading.',
	},
	'profiles.create': {
		riskLevel: 'write',
		description:
			'Creates a new profile with a name, optional description, and color.',
	},
	'profiles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Permanently deletes a profile.',
	},
	'profiles.get': {
		riskLevel: 'read',
		description:
			'Returns a single profile by ID, including its name, color, and default status.',
	},
	'profiles.limits': {
		riskLevel: 'read',
		description:
			"Returns every voice call limit that applies to calls on this profile's numbers: the profile's own limits (set with `maxOutboundCallsPerHour`, `maxDailyCallSpendUsd` and `maxForwardedMinutesPerDay` on the profile) and the team limits they sit inside.",
	},
	'profiles.list': {
		riskLevel: 'read',
		description:
			'Returns profiles sorted default-first, then by creation date.',
	},
	'profiles.update': {
		riskLevel: 'write',
		description:
			"Updates a profile's name, description, color, default timezone, externalId, default status, zero content retention, or call limits.",
	},
	'queue.create': {
		riskLevel: 'write',
		description: 'Create an additional queue for a profile.',
	},
	'queue.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete the selected queue, or all queues for the profile when queueId is omitted.',
	},
	'queue.list': {
		riskLevel: 'read',
		description: 'Returns queue schedules for a profile.',
	},
	'queue.nextSlot': {
		riskLevel: 'read',
		description: 'Returns the next available queue slot for preview purposes.',
	},
	'queue.preview': {
		riskLevel: 'read',
		description:
			'Returns the next N upcoming queue slot times for a profile as ISO datetime strings.',
	},
	'queue.update': {
		riskLevel: 'write',
		description: 'Create a new queue or update an existing one.',
	},
	'validation.media': {
		riskLevel: 'read',
		description:
			'Check that a media URL is reachable and that its bytes are a real image, video or PDF, then return metadata (detected format, file size, dimensions) plus per-platform size limit comparisons.',
	},
	'validation.post': {
		riskLevel: 'read',
		description:
			'Dry-run the full post validation pipeline without publishing.',
	},
	'validation.postLength': {
		riskLevel: 'read',
		description:
			"Check weighted character count per platform and whether the text is within each platform's limit.",
	},
	'validation.subreddit': {
		riskLevel: 'read',
		description:
			'Temporarily unavailable: Reddit has blocked third-party apps from its API, so this endpoint returns 503 `PLATFORM_DISABLED` until Reddit restores access.',
	},
	'webhookEndpoints.create': {
		riskLevel: 'write',
		description: 'Create a new webhook configuration.',
	},
	'webhookEndpoints.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Permanently delete a webhook configuration.',
	},
	'webhookEndpoints.list': {
		riskLevel: 'read',
		description: 'Retrieve all configured webhooks for the authenticated user.',
	},
	'webhookEndpoints.logs': {
		riskLevel: 'read',
		description:
			'Retrieve recorded webhook delivery attempts for the authenticated user, most recent first.',
	},
	'webhookEndpoints.redeliver': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Replay a past delivery: the original payload is re-sent, byte for byte, to the subscription's current URL.",
	},
	'webhookEndpoints.test': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Send a test webhook to verify your endpoint is configured correctly.',
	},
	'webhookEndpoints.update': {
		riskLevel: 'write',
		description: 'Update an existing webhook configuration.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof zernioEndpointsNested>;

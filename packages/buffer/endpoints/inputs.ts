import { z } from 'zod';
export const ChannelInput = z.strictObject({ id: z.string().min(1) });
export const ChannelsFiltersInput = z.strictObject({
	isLocked: z.boolean().nullish(),
	product: z
		.enum(['analyze', 'buffer', 'comments', 'engage', 'publish', 'startPage'])
		.nullish(),
});
export const ChannelsInput = z.strictObject({
	filter: ChannelsFiltersInput.nullish(),
	organizationId: z.string().min(1),
});
export const TagByIdInput = z.strictObject({ id: z.string().min(1) });
export const TagsFiltersInput = z.strictObject({
	isLocked: z.boolean().nullish(),
});
export const TagsInput = z.strictObject({
	filter: TagsFiltersInput.nullish(),
	organizationId: z.string().min(1),
});
export const TagToCreateInput = z.strictObject({
	color: z.string().regex(/^#[A-Fa-f0-9]{6}$/),
	name: z.string(),
});
export const CreateTagInput = z.strictObject({
	organizationId: z.string().min(1),
	tag: TagToCreateInput,
});
export const TagToUpdateInput = z.strictObject({
	color: z.string().regex(/^#[A-Fa-f0-9]{6}$/),
	name: z.string(),
});
export const UpdateTagInput = z.strictObject({
	id: z.string().min(1),
	tag: TagToUpdateInput,
});
export const DeleteTagInput = z.strictObject({ id: z.string().min(1) });
export const PostInput = z.strictObject({ id: z.string().min(1) });
export const DateTimeComparator = z.strictObject({
	end: z.iso.datetime({ offset: true }).nullish(),
	start: z.iso.datetime({ offset: true }).nullish(),
});
export const TagComparator = z.strictObject({
	in: z.array(z.string().min(1)),
	isEmpty: z.boolean(),
});
export const PostsFiltersInput = z.strictObject({
	channelIds: z.array(z.string().min(1)).nullish(),
	dueAt: DateTimeComparator.nullish(),
	dueAtPresence: z.enum(['absent', 'present']).nullish(),
	endDate: z.iso.datetime({ offset: true }).nullish(),
	postTypes: z
		.array(
			z.enum([
				'carousel',
				'event',
				'ghost_post',
				'offer',
				'post',
				'reel',
				'regularVideo',
				'short',
				'story',
				'thread',
				'whats_new',
			]),
		)
		.nullish(),
	startDate: z.iso.datetime({ offset: true }).nullish(),
	status: z
		.array(
			z.enum([
				'draft',
				'error',
				'needs_approval',
				'scheduled',
				'sending',
				'sent',
			]),
		)
		.nullish(),
	tagIds: z.array(z.string().min(1)).nullish(),
	tags: TagComparator.nullish(),
	createdAt: DateTimeComparator.nullish(),
});
export const PostSortInput = z.strictObject({
	direction: z.enum(['asc', 'desc']),
	field: z.enum(['dueAt', 'createdAt']),
});
export const PostsInput = z.strictObject({
	filter: PostsFiltersInput.nullish(),
	organizationId: z.string().min(1),
	sort: z.array(PostSortInput).nullish(),
});
export const AggregatedPostMetricsInput = z.strictObject({
	channelIds: z.array(z.string().min(1)).nullish(),
	endDateTime: z.iso.datetime({ offset: true }),
	organizationId: z.string().min(1),
	startDateTime: z.iso.datetime({ offset: true }),
	tags: TagComparator.nullish(),
});
export const DailyPostingLimitsInput = z.strictObject({
	channelIds: z.array(z.string().min(1)),
	date: z.iso.datetime({ offset: true }).nullish(),
});
export const DocumentAssetInput = z.strictObject({
	id: z.string().min(1).nullish(),
	thumbnailUrl: z.string().nullish(),
	title: z.string(),
	url: z.string().nullish(),
});
export const ImageDimensionsInput = z.strictObject({
	height: z.number().int().min(-2147483648).max(2147483647),
	width: z.number().int().min(-2147483648).max(2147483647),
});
export const UserTagInput = z.strictObject({
	handle: z.string(),
	x: z.number(),
	y: z.number(),
});
export const ImageMetadataInput = z.strictObject({
	altText: z.string(),
	animatedThumbnail: z.string().nullish(),
	dimensions: ImageDimensionsInput.nullish(),
	userTags: z.array(UserTagInput).nullish(),
});
export const ImageAssetInput = z.strictObject({
	id: z.string().min(1).nullish(),
	metadata: ImageMetadataInput.nullish(),
	thumbnailUrl: z.string().nullish(),
	url: z.string().nullish(),
});
export const VideoMetadataInput = z.strictObject({
	thumbnailOffset: z.number().int().min(-2147483648).max(2147483647).nullish(),
	title: z.string().nullish(),
});
export const VideoAssetInput = z.strictObject({
	id: z.string().min(1).nullish(),
	metadata: VideoMetadataInput.nullish(),
	thumbnailUrl: z.string().nullish(),
	url: z.string().nullish(),
});
export const AssetInput = z
	.strictObject({
		document: DocumentAssetInput.nullish(),
		image: ImageAssetInput.nullish(),
		video: VideoAssetInput.nullish(),
	})
	.refine(
		({ document, image, video }) =>
			[document, image, video].filter(Boolean).length === 1,
		'Provide exactly one asset variant.',
	);
export const LinkAttachmentThumbnailInput = z.strictObject({
	id: z.string().min(1).nullish(),
	url: z.string().nullish(),
});
export const LinkAttachmentInput = z.strictObject({
	description: z.string().nullish(),
	thumbnail: LinkAttachmentThumbnailInput.nullish(),
	title: z.string().nullish(),
	url: z.string(),
});
export const ThreadItemBlueskyMetadataInput = z.strictObject({
	linkAttachment: LinkAttachmentInput.nullish(),
});
export const ThreadItemThreadsMetadataInput = z.strictObject({
	linkAttachment: LinkAttachmentInput.nullish(),
});
export const ThreadItemMetadataInput = z.strictObject({
	bluesky: ThreadItemBlueskyMetadataInput.nullish(),
	threads: ThreadItemThreadsMetadataInput.nullish(),
});
function mediaAndLinkAreExclusive(input: {
	assets?: unknown[] | null;
	metadata?: Record<string, unknown> | null;
}) {
	return (
		!input.assets?.length ||
		!input.metadata ||
		!Object.values(input.metadata).some(
			(service) =>
				service &&
				typeof service === 'object' &&
				'linkAttachment' in service &&
				service.linkAttachment != null,
		)
	);
}

const mediaAndLinkMessage =
	'A link attachment cannot be combined with media assets.';

export const ThreadedPostInput = z
	.strictObject({
		assets: z.array(AssetInput),
		metadata: ThreadItemMetadataInput.nullish(),
		text: z.string().nullish(),
	})
	.refine(mediaAndLinkAreExclusive, mediaAndLinkMessage);
export const BlueskyPostMetadataInput = z.strictObject({
	linkAttachment: LinkAttachmentInput.nullish(),
	thread: z.array(ThreadedPostInput).nullish(),
});
export const AnnotationInputFacebook = z.strictObject({
	content: z.string(),
	indices: z.array(z.number().int().min(-2147483648).max(2147483647)),
	text: z.string(),
	url: z.string(),
});
export const FacebookPostMetadataInput = z.strictObject({
	annotations: z.array(AnnotationInputFacebook).nullish(),
	firstComment: z.string().nullish(),
	linkAttachment: LinkAttachmentInput.nullish(),
	type: z.enum(['post', 'reel', 'story']),
});
export const GoogleBusinessEventMetaDataInput = z.strictObject({
	button: z
		.enum(['book', 'call', 'learn_more', 'none', 'order', 'shop', 'signup'])
		.nullish(),
	endDate: z.iso.datetime({ offset: true }).nullish(),
	isFullDayEvent: z.boolean(),
	link: z.string().nullish(),
	startDate: z.iso.datetime({ offset: true }).nullish(),
	title: z.string().nullish(),
});
export const GoogleBusinessOfferMetaDataInput = z.strictObject({
	code: z.string().nullish(),
	endDate: z.iso.datetime({ offset: true }).nullish(),
	link: z.string().nullish(),
	startDate: z.iso.datetime({ offset: true }).nullish(),
	terms: z.string().nullish(),
	title: z.string().nullish(),
});
export const GoogleBusinessWhatsNewMetaDataInput = z.strictObject({
	button: z
		.enum(['book', 'call', 'learn_more', 'none', 'order', 'shop', 'signup'])
		.nullish(),
	link: z.string().nullish(),
});
export const GoogleBusinessPostMetadataInput = z.strictObject({
	detailsEvent: GoogleBusinessEventMetaDataInput.nullish(),
	detailsOffer: GoogleBusinessOfferMetaDataInput.nullish(),
	detailsWhatsNew: GoogleBusinessWhatsNewMetaDataInput.nullish(),
	title: z.string().nullish(),
	type: z.enum(['event', 'offer', 'whats_new']),
});
export const InstagramAudioSelectionInput = z.strictObject({
	audioId: z.string(),
	audioVolume: z.number().int().min(-2147483648).max(2147483647).nullish(),
	creatorUsername: z.string().nullish(),
	displayArtist: z.string().nullish(),
	duration: z.number().int().min(-2147483648).max(2147483647),
	title: z.string(),
	type: z.enum(['music', 'originalSound']),
	videoVolume: z.number().int().min(-2147483648).max(2147483647).nullish(),
});
export const InstagramGeolocationInput = z.strictObject({
	id: z.string().nullish(),
	text: z.string().nullish(),
});
export const InstagramStickerFieldsInput = z.strictObject({
	music: z.string().nullish(),
	other: z.string().nullish(),
	products: z.string().nullish(),
	text: z.string().nullish(),
	topics: z.string().nullish(),
});
export const InstagramPostMetadataInput = z.strictObject({
	audio: InstagramAudioSelectionInput.nullish(),
	collaborators: z.array(z.string()).nullish(),
	firstComment: z.string().nullish(),
	geolocation: InstagramGeolocationInput.nullish(),
	isAiGenerated: z.boolean().nullish(),
	link: z.string().nullish(),
	shouldShareToFeed: z.boolean(),
	stickerFields: InstagramStickerFieldsInput.nullish(),
	trialReelGraduationStrategy: z.enum(['automatic', 'manual']).nullish(),
	type: z.enum([
		'carousel',
		'event',
		'ghost_post',
		'offer',
		'post',
		'reel',
		'regularVideo',
		'short',
		'story',
		'thread',
		'whats_new',
	]),
});
export const AnnotationInputLinkedIn = z.strictObject({
	id: z.string(),
	entity: z.string(),
	length: z.number().int().min(-2147483648).max(2147483647),
	link: z.string(),
	localizedName: z.string(),
	start: z.number().int().min(-2147483648).max(2147483647),
	vanityName: z.string(),
});
export const LinkedInPostMetadataInput = z.strictObject({
	annotations: z.array(AnnotationInputLinkedIn).nullish(),
	firstComment: z.string().nullish(),
	linkAttachment: LinkAttachmentInput.nullish(),
});
export const MastodonPostMetadataInput = z.strictObject({
	spoilerText: z.string().nullish(),
	thread: z.array(ThreadedPostInput).nullish(),
});
export const PinterestPostMetadataInput = z.strictObject({
	boardServiceId: z.string().nullish(),
	title: z.string().nullish(),
	url: z.string().nullish(),
});
export const SubstackPostMetadataInput = z.strictObject({
	linkAttachment: LinkAttachmentInput.nullish(),
});
export const ThreadsPostMetadataInput = z.strictObject({
	linkAttachment: LinkAttachmentInput.nullish(),
	locationId: z.string().nullish(),
	locationName: z.string().nullish(),
	thread: z.array(ThreadedPostInput).nullish(),
	topic: z.string().nullish(),
	type: z
		.enum([
			'carousel',
			'event',
			'ghost_post',
			'offer',
			'post',
			'reel',
			'regularVideo',
			'short',
			'story',
			'thread',
			'whats_new',
		])
		.nullish(),
});
export const TikTokPostMetadataInput = z.strictObject({
	isAiGenerated: z.boolean().nullish(),
	isBrandedContent: z.boolean().nullish(),
	isBrandOrganic: z.boolean().nullish(),
	title: z.string().nullish(),
});
export const RetweetMetadataInput = z.strictObject({
	id: z.string(),
	comment: z.string().nullish(),
});
export const TwitterPostMetadataInput = z.strictObject({
	isAiGenerated: z.boolean().nullish(),
	retweet: RetweetMetadataInput.nullish(),
	thread: z.array(ThreadedPostInput).nullish(),
});
export const YoutubePostMetadataInput = z.strictObject({
	categoryId: z.string().nullish(),
	embeddable: z.boolean().nullish(),
	isAiGenerated: z.boolean().nullish(),
	license: z.enum(['creativeCommon', 'youtube']).nullish(),
	madeForKids: z.boolean().nullish(),
	notifySubscribers: z.boolean().nullish(),
	privacy: z.enum(['private', 'public', 'unlisted']).nullish(),
	title: z.string().nullish(),
	type: z
		.enum([
			'carousel',
			'event',
			'ghost_post',
			'offer',
			'post',
			'reel',
			'regularVideo',
			'short',
			'story',
			'thread',
			'whats_new',
		])
		.nullish(),
});
export const PostInputMetaData = z.strictObject({
	bluesky: BlueskyPostMetadataInput.nullish(),
	facebook: FacebookPostMetadataInput.nullish(),
	google: GoogleBusinessPostMetadataInput.nullish(),
	instagram: InstagramPostMetadataInput.nullish(),
	linkedin: LinkedInPostMetadataInput.nullish(),
	mastodon: MastodonPostMetadataInput.nullish(),
	pinterest: PinterestPostMetadataInput.nullish(),
	substack: SubstackPostMetadataInput.nullish(),
	threads: ThreadsPostMetadataInput.nullish(),
	tiktok: TikTokPostMetadataInput.nullish(),
	twitter: TwitterPostMetadataInput.nullish(),
	youtube: YoutubePostMetadataInput.nullish(),
});
export const CreatePostInput = z
	.strictObject({
		aiAssisted: z.boolean().nullish(),
		assets: z.array(AssetInput),
		channelId: z.string().min(1),
		draftId: z.string().min(1).nullish(),
		dueAt: z.iso.datetime({ offset: true }).nullish(),
		ideaId: z.string().min(1).nullish(),
		metadata: PostInputMetaData.nullish(),
		mode: z.enum(['addToQueue', 'customScheduled', 'shareNext', 'shareNow']),
		needsApproval: z.boolean(),
		saveToDraft: z.boolean().nullish(),
		schedulingType: z.enum(['automatic', 'notification']),
		source: z.string().nullish(),
		tagIds: z.array(z.string().min(1)).nullish(),
		text: z.string().nullish(),
	})
	.refine(mediaAndLinkAreExclusive, mediaAndLinkMessage);
export const EditPostInput = z
	.strictObject({
		id: z.string().min(1),
		aiAssisted: z.boolean().nullish(),
		approvalChange: z.enum(['request', 'revert']).nullish(),
		assets: z.array(AssetInput).nullish(),
		draftId: z.string().min(1).nullish(),
		dueAt: z.iso.datetime({ offset: true }).nullish(),
		ideaId: z.string().min(1).nullish(),
		metadata: PostInputMetaData.nullish(),
		mode: z
			.enum(['addToQueue', 'customScheduled', 'shareNext', 'shareNow'])
			.nullish(),
		saveToDraft: z.boolean().nullish(),
		schedulingType: z.enum(['automatic', 'notification']).nullish(),
		source: z.string().nullish(),
		tagIds: z.array(z.string().min(1)).nullish(),
		text: z.string().nullish(),
	})
	.refine(mediaAndLinkAreExclusive, mediaAndLinkMessage);
export const DeletePostInput = z.strictObject({ id: z.string().min(1) });
export const MovePostInQueueInput = z.strictObject({
	id: z.string().min(1),
	position: z.enum(['bottom', 'top']),
});
export const PublishPostNowInput = z.strictObject({ id: z.string().min(1) });
export const IdeaGroupsInput = z.strictObject({
	organizationId: z.string().min(1),
});
export const IdeasGroupFilter = z.strictObject({
	groups: z.array(z.string().min(1)).nullish(),
	membership: z.enum(['grouped', 'ungrouped']).nullish(),
});
export const IdeasInput = z.strictObject({
	groupFilter: IdeasGroupFilter.nullish(),
	organizationId: z.string().min(1),
	tagsFilter: TagComparator.nullish(),
});
export const IdeaMediaSourceInput = z.strictObject({
	name: z.string(),
	id: z.string().nullish(),
	trigger: z.string().nullish(),
	author: z.string().nullish(),
	authorUrl: z.string().nullish(),
});
export const IdeaMediaInput = z.strictObject({
	id: z.string().min(1).nullish(),
	url: z.string().nullish(),
	alt: z.string().nullish(),
	thumbnailUrl: z.string().nullish(),
	type: z.enum(['image', 'gif', 'video', 'link', 'document', 'unsupported']),
	size: z.number().int().min(-2147483648).max(2147483647).nullish(),
	source: IdeaMediaSourceInput.nullish(),
});
export const TagInput = z.strictObject({
	id: z.string().min(1),
	name: z.string(),
	color: z.string(),
});
export const IdeaContentInput = z.strictObject({
	aiAssisted: z.boolean().nullish(),
	date: z.iso.datetime({ offset: true }).nullish(),
	media: z.array(IdeaMediaInput).nullish(),
	services: z
		.array(
			z.enum([
				'bluesky',
				'facebook',
				'googlebusiness',
				'instagram',
				'linkedin',
				'mastodon',
				'pinterest',
				'startPage',
				'substack',
				'threads',
				'tiktok',
				'twitter',
				'whatsapp',
				'youtube',
			]),
		)
		.nullish(),
	tags: z.array(TagInput).nullish(),
	text: z.string().nullish(),
	title: z.string().nullish(),
});
export const IdeaGroupInput = z.strictObject({
	groupId: z.string().min(1).nullish(),
	placeAfterId: z.string().min(1).nullish(),
});
export const CreateIdeaInput = z.strictObject({
	content: IdeaContentInput,
	cta: z.string().nullish(),
	group: IdeaGroupInput.nullish(),
	organizationId: z.string().min(1),
	templateId: z.string().nullish(),
});
export const AssetsInput = z.strictObject({
	ids: z.array(z.string().min(1)).min(1).max(100),
	organizationId: z.string().min(1),
});
export const PostTemplateInput = z.strictObject({ id: z.string().min(1) });
export const PostTemplatesFilterInput = z.strictObject({
	visibility: z.enum(['internal', 'private', 'public']).nullish(),
});
export const PostTemplatesInput = z.strictObject({
	filter: PostTemplatesFilterInput.nullish(),
	organizationId: z.string().min(1),
});
export const PostTemplateCatalogFilterInput = z.strictObject({
	categories: z.array(z.string()).nullish(),
	channels: z.array(z.string()).nullish(),
	formats: z.array(z.string()).nullish(),
	intents: z.array(z.string()).nullish(),
	madeFor: z.array(z.string()).nullish(),
	search: z.string().nullish(),
});
export const PostTemplateCatalogInput = z.strictObject({
	filter: PostTemplateCatalogFilterInput.nullish(),
	organizationId: z.string().min(1),
});
export const PostTemplateCatalogEntryInput = z.strictObject({
	id: z.string().min(1),
	organizationId: z.string().min(1),
});
export const PostTemplateTaxonomyInput = z.strictObject({
	organizationId: z.string().min(1),
});
export const CreatePostTemplateInput = z.strictObject({
	body: z.string(),
	description: z.string().min(1),
	emoji: z.string().nullish(),
	organizationId: z.string().min(1),
	title: z.string(),
	visibility: z.enum(['internal', 'private']).nullish(),
});
export const UpdatePostTemplateInput = z.strictObject({
	id: z.string().min(1),
	body: z.string().nullish(),
	description: z.string().nullish(),
	emoji: z.string().nullish(),
	title: z.string().nullish(),
	visibility: z.enum(['internal', 'private']).nullish(),
});
export const DeletePostTemplateInput = z.strictObject({
	id: z.string().min(1),
});
export const ShortenLinkInput = z.strictObject({
	channelId: z.string().min(1),
	url: z.url(),
});

import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

const analyticsContentInput = z.looseObject({
	network: z.string().describe('Network id.'),
	id: id.describe(
		"The content's id as the analytics listing returns it for tagging (contentId on Instagram listings, the post, campaign or media id elsewhere).",
	),
});
const dateTimeInfoInput = z.looseObject({
	dateTime: z.string().describe('Local time, such as 2027-01-15T10:00:00.'),
	timezone: z
		.string()
		.optional()
		.describe('Time zone name, such as Europe/Madrid.'),
});
const performanceDashboardContentIndexInput = z.looseObject({
	contentDate: dateTimeInfoInput,
	network: z.string().describe('Network of the content'),
	type: z
		.string()
		.describe(
			"Content type (e.g., post, story, reel) or 'CAMPAIGN' for campaign content",
		),
	contentId: id.optional().describe('ID of the content'),
	status: z
		.string()
		.optional()
		.describe('Status of the content (e.g., PUBLISHED, PLANNED, DRAFT)'),
	isCollaborative: z.boolean().optional(),
});
const performanceDashboardCampaignIndexInput = z.looseObject({
	advertiserId: id.describe('Advertiser ID'),
	network: z.string().describe('Network of the campaign'),
	type: z.string().describe("'CAMPAIGN' for campaign content"),
	campaignId: id.describe('ID of the campaign'),
});
const insightBlockInput = z.looseObject({
	text: z.string().describe('Rich-text content of the box'),
});
const studioPeriodInput = z.looseObject({
	from: z
		.string()
		.describe(
			'Start date of the period (inclusive), ISO-8601 full-date (RFC 3339 full-date, YYYY-MM-DD)',
		),
	to: z
		.string()
		.describe(
			'End date of the period (inclusive), ISO-8601 full-date (RFC 3339 full-date, YYYY-MM-DD)',
		),
});
const boardOwnerInput = z.looseObject({ username: z.string().optional() });
const smartlinkDataInput = z.looseObject({
	targetUrl: z.string().optional(),
	ids: z.array(id).optional(),
});
const libraryPostCommonConfigurationInput = z.looseObject({
	content: z.string(),
	firstCommentText: z.string().optional(),
	publishMode: z.string().optional(),
	smartlinkData: smartlinkDataInput.optional(),
});
const libraryPostMediaInput = z.looseObject({
	id: id.optional(),
	position: z.number().int(),
	url: z.string().optional(),
	altText: z.string().optional(),
	videoCoverMilliseconds: z.number().int().optional(),
	videoThumbnailUrl: z.string().optional(),
});
const scheduledPostTwitterPollOptionInput = z.looseObject({
	text: z.string().optional(),
});
const scheduledPostTwitterPollSettingsInput = z.looseObject({
	durationMinutes: z.number().int().optional(),
});
const scheduledPostTwitterPollInput = z.looseObject({
	options: z.array(scheduledPostTwitterPollOptionInput).optional(),
	settings: scheduledPostTwitterPollSettingsInput.optional(),
});
const twitterConfigurationInput = z.looseObject({
	enabled: z.boolean().optional(),
	tags: z.array(z.string()).optional(),
	replySettings: z.string().optional(),
	type: z.string().optional(),
	poll: scheduledPostTwitterPollInput.optional(),
});
const libraryPostLocationCoordinatesInput = z.looseObject({
	city: z.string().optional(),
	country: z.string().optional(),
	state: z.string().optional(),
	street: z.string().optional(),
	zip: z.string().optional(),
	latitude: z.number().optional(),
	longitude: z.number().optional(),
});
const libraryPostLocationInput = z.looseObject({
	name: z.string().optional(),
	link: z.string().optional(),
	id: id.optional(),
	locationCoordinates: libraryPostLocationCoordinatesInput.optional(),
});
const facebookConfigurationInput = z.looseObject({
	enabled: z.boolean().optional(),
	boostBudget: z.number().optional(),
	boostPayer: z.string().optional(),
	boostBeneficiary: z.string().optional(),
	location: libraryPostLocationInput.optional(),
	type: z.string().optional(),
	reelTitle: z.string().optional(),
});
const libraryPostPeopleTagInput = z.looseObject({
	username: z.string().optional(),
	x: z.number().optional(),
	y: z.number().optional(),
});
const libraryPostProductTagInput = z.looseObject({
	productName: z.string().optional(),
	productId: id.optional(),
	x: z.number().optional(),
	y: z.number().optional(),
	catalogId: id.optional(),
	position: z.number().int().optional(),
});
const instagramCollaboratorTagInput = z.looseObject({
	username: z.string().optional(),
	deleted: z.boolean().optional(),
});
const instagramAudioConfigurationInput = z.looseObject({
	audioId: id.describe(
		'Unique identifier of the audio asset from the Instagram Audio API.',
	),
	audioType: z
		.enum(['music', 'original_sound'])
		.optional()
		.describe("Audio type. Allowed values: 'music', 'original_sound'."),
	title: z.string().optional().describe('Title of the audio track.'),
	displayArtist: z
		.string()
		.optional()
		.describe("Display artist name (populated for 'music' type)."),
	igUsername: z
		.string()
		.optional()
		.describe(
			"Instagram username of the creator (populated for 'original_sound' type).",
		),
	coverArtworkUrl: z
		.string()
		.optional()
		.describe('URL of the cover artwork thumbnail.'),
	durationMs: z
		.number()
		.int()
		.optional()
		.describe('Duration of the audio in milliseconds.'),
	audioVolume: z
		.number()
		.int()
		.min(0)
		.max(100)
		.optional()
		.describe(
			'Volume level for the audio asset, from 0 (muted) to 100 (full volume). Defaults to 100.',
		),
	videoVolume: z
		.number()
		.int()
		.min(0)
		.max(100)
		.optional()
		.describe(
			"Volume level for the video's original audio, from 0 (muted) to 100 (full volume). Defaults to 100.",
		),
});
const instagramConfigurationInput = z.looseObject({
	enabled: z.boolean().optional(),
	carouselTags: z
		.record(z.string(), z.array(libraryPostPeopleTagInput))
		.optional(),
	carouselProductTags: z
		.record(z.string(), z.array(libraryPostProductTagInput))
		.optional(),
	type: z.string().optional(),
	showReelOnFeed: z.boolean().optional(),
	isAiGenerated: z
		.boolean()
		.optional()
		.describe(
			'Whether the Instagram post is flagged as AI-generated content (sent as is_ai_generated on publish).',
		),
	isPaidPartnership: z
		.boolean()
		.optional()
		.describe(
			'Whether the Instagram post carries the "Paid partnership" label. Only for Instagram accounts connected through a Facebook Page; tagging a brand turns it on.',
		),
	paidPartnershipBrands: z
		.array(z.string())
		.optional()
		.describe(
			'Instagram @usernames of the brands tagged on the paid partnership, at most 2. Each must be an Instagram professional account.',
		),
	boostBudget: z.number().optional(),
	boostPayer: z.string().optional(),
	boostBeneficiary: z.string().optional(),
	location: libraryPostLocationInput.optional(),
	reelAudioName: z.string().optional(),
	collaborators: z.array(instagramCollaboratorTagInput).optional(),
	shareTrialAutomatically: z.boolean().optional(),
	audioConfiguration: instagramAudioConfigurationInput.optional(),
});
const threadsConfigurationInput = z.looseObject({
	enabled: z
		.boolean()
		.optional()
		.describe(
			'A boolean that represents if the Threads configuration is enabled for this library post',
		),
	allowedCountryCodes: z
		.array(z.string())
		.optional()
		.describe(
			'A string list of valid ISO 3166-1 alpha-2 country codes that represents the countries where this media should be shown.',
		),
	replyControl: z
		.string()
		.optional()
		.describe(
			'A string that represents who can reply to a Threads post, been EVERYONE by default. (EVERYONE, ACCOUNTS_YOU_FOLLOW,MENTIONED_ONLY,PARENT_POST_AUTHOR_ONLY,FOLLOWERS_ONLY)',
		),
	type: z.string().optional().describe('Post type (POST or GHOST)'),
	shareAsInstagramStory: z
		.boolean()
		.optional()
		.describe(
			'A boolean that represents if the Threads post must be cross-shared as an Instagram Story. The Story is published on the Instagram account linked to the Threads account, which may not match the Instagram account connected to this brand.',
		),
	instagramStoryTheme: z
		.string()
		.optional()
		.describe(
			'Theme used when the Threads post is cross-shared as an Instagram Story (LIGHT or DARK). Only allowed when shareAsInstagramStory is enabled; must be absent otherwise.',
		),
	isSpoiler: z
		.boolean()
		.optional()
		.describe('A boolean that represents if isSpoiler is activated or not'),
	isAiGenerated: z
		.boolean()
		.optional()
		.describe('Whether the Threads post is flagged as AI-generated content.'),
});
const linkedinOptionInput = z.looseObject({ text: z.string().optional() });
const linkedinSettingsInput = z.looseObject({
	duration: z.string().optional(),
});
const linkedinPollInput = z.looseObject({
	question: z.string().optional(),
	options: z.array(linkedinOptionInput).optional(),
	settings: linkedinSettingsInput.optional(),
});
const linkedinConfigurationInput = z.looseObject({
	enabled: z.boolean().optional(),
	documentTitle: z.string().optional(),
	publishImagesAsPDF: z.boolean(),
	previewIncluded: z.boolean(),
	type: z.string().optional(),
	poll: linkedinPollInput.optional(),
});
const pinterestConfigurationInput = z.looseObject({
	enabled: z
		.boolean()
		.optional()
		.describe('Whether Pinterest is selected for the library post.'),
	boardId: id.optional().describe('Id of the board the Pin is created on.'),
	pinTitle: z.string().optional().describe('Title of the Pin.'),
	pinLink: z.string().optional().describe('Destination link of the Pin.'),
	pinNewFormat: z
		.boolean()
		.optional()
		.describe('Whether the Pin uses the new (non-standard) format.'),
	isAiGenerated: z
		.boolean()
		.optional()
		.describe(
			'Whether the Pin is declared as AI-generated content (sent to Pinterest as AI_MODIFIED).',
		),
	isAiGeneratedPerson: z
		.boolean()
		.optional()
		.describe(
			'Whether the Pin includes an AI-generated person (sent to Pinterest as SYNTHETIC_PERFORMER). Setting it also turns isAiGenerated on.',
		),
});
const tikTokTrackInput = z.looseObject({
	musicId: id.optional(),
	title: z.string().optional(),
	author: z.string().optional(),
	previewUrl: z.string().optional(),
	thumbnailUrl: z.string().optional(),
	soundVolume: z.number().int().optional(),
	originalVolume: z.number().int().optional(),
	startMillis: z.number().int().optional(),
	endMillis: z.number().int().optional(),
});
const tikTokConfigurationInput = z.looseObject({
	enabled: z.boolean().optional(),
	disableComment: z.boolean().optional(),
	disableDuet: z.boolean().optional(),
	disableStitch: z.boolean().optional(),
	privacyOption: z.string().optional(),
	commercialContentThirdParty: z.boolean().optional(),
	commercialContentOwnBrand: z.boolean().optional(),
	title: z.string().optional(),
	autoAddMusic: z.boolean().optional(),
	photoCoverIndex: z.number().int().optional(),
	music: tikTokTrackInput.optional(),
	isAigc: z.boolean().optional(),
});
const youtubeConfigurationInput = z.looseObject({
	enabled: z.boolean().optional(),
	title: z.string().optional(),
	type: z.string().optional(),
	privacy: z.string().optional(),
	tags: z.array(z.string()).optional(),
	category: z.string().optional(),
	madeForKids: z.boolean().optional(),
	playlistId: id.optional(),
	isAiGeneratedContent: z.boolean().optional(),
	notifySubscribers: z.boolean().optional(),
});
const gbpConfigurationInput = z.looseObject({
	enabled: z.boolean().optional(),
	type: z.string().optional(),
});
const blueskyConfigurationInput = z.looseObject({
	enabled: z.boolean().optional(),
	postLanguages: z.array(z.string()).optional(),
});
const noteMentionInput = z.looseObject({
	userId: id
		.optional()
		.describe(
			'Regular user id of the mentioned user. Absent for an agency end client.',
		),
	agencyId: id
		.optional()
		.describe(
			'Agency id of the mentioned user. Only for an agency end client.',
		),
	agencyUserId: id
		.optional()
		.describe(
			'Agency user id of the mentioned user. Only for an agency end client.',
		),
	name: z
		.string()
		.optional()
		.describe(
			'Current display name of the mentioned user. Absent when the account was deleted, in which case the frontend renders its own localized deleted-user label.',
		),
	deleted: z
		.boolean()
		.optional()
		.describe(
			'True when the mentioned account no longer exists. A user that merely lost access to the brand is not deleted: their mention keeps rendering as it always did.',
		),
});
const libraryPostNoteInput = z.looseObject({
	id: id,
	libraryPostId: id,
	userId: id.optional(),
	agencyId: id.optional(),
	agencyUserId: id.optional(),
	userName: z.string(),
	created: dateTimeInfoInput,
	content: z.string(),
	updatedDate: dateTimeInfoInput.optional(),
	updated: z.boolean().optional(),
	deleted: z.boolean().optional(),
	profilePicture: z
		.string()
		.optional()
		.describe(
			"Public URL of the author's 400x400 profile picture. Absent when they have none, in which case the frontend renders its initials fallback. Filled for agency-authored notes too.",
		),
	mentions: z
		.array(noteMentionInput)
		.optional()
		.describe(
			'Users mentioned in the content of the note, resolved when the note is read. Empty when the note mentions nobody.',
		),
	mentionId: id
		.optional()
		.describe(
			'Identity of the note author, and the field to compare against your own to tell whether a note is yours. 12345 for a regular user, a: : for an agency end client. Prefer it over the raw id fields: an agency author has no userId at all, so comparing that one answers "not mine" on their own note.',
		),
});
const libraryPostAssigneeInput = z.looseObject({
	label: z
		.enum(['CLIENT', 'STAFF'])
		.optional()
		.describe(
			'Badge to show next to the user, relative to the requesting session: CLIENT (an agency end client, as seen by a Metricool session), STAFF (anyone who is not an agency end client, as seen by an agency end-client session), or absent for no badge.',
		),
	userId: id
		.optional()
		.describe(
			'Regular user id of the assignee. Absent for an agency end client.',
		),
	agencyId: id
		.optional()
		.describe('Agency id of the assignee. Only for an agency end client.'),
	agencyUserId: id
		.optional()
		.describe('Agency user id of the assignee. Only for an agency end client.'),
	name: z
		.string()
		.optional()
		.describe(
			'Display name of the assignee, or null when it cannot be resolved.',
		),
	deleted: z
		.boolean()
		.optional()
		.describe(
			"True when the assignee account has been deleted (frontend shows 'deleted user').",
		),
	hasBrandAccess: z
		.boolean()
		.optional()
		.describe(
			'False when the assignee no longer has access to this brand (frontend shows a warning).',
		),
	profilePicture: z
		.string()
		.optional()
		.describe(
			"Absolute URL of the assignee's profile picture. Omitted when it has none; the UI then renders its initials. Filled for both assignee kinds (ES5MPTM3-7292).",
		),
});
const libraryPostStateInput = z.looseObject({
	id: id.optional().describe('State id.'),
	name: z.string().optional().describe('Display name of the state.'),
	color: z.string().optional().describe('Color of the state.'),
	position: z
		.number()
		.int()
		.optional()
		.describe(
			"Ordering position of the state within the brand's workflow (ascending).",
		),
});
const libraryPostInput = z.looseObject({
	id: id.optional(),
	creationDate: dateTimeInfoInput.optional(),
	updatedDate: dateTimeInfoInput.optional(),
	shortener: z.boolean().optional(),
	draft: z.boolean().optional(),
	commonData: libraryPostCommonConfigurationInput.optional(),
	media: z.array(libraryPostMediaInput).optional(),
	saveExternalMediaFiles: z.boolean().optional(),
	parentId: id.optional(),
	twitterData: twitterConfigurationInput.optional(),
	facebookData: facebookConfigurationInput.optional(),
	instagramData: instagramConfigurationInput.optional(),
	threadsData: threadsConfigurationInput.optional(),
	linkedinData: linkedinConfigurationInput.optional(),
	pinterestData: pinterestConfigurationInput
		.optional()
		.describe('Pinterest-specific options of a library post.'),
	tiktokData: tikTokConfigurationInput.optional(),
	youtubeData: youtubeConfigurationInput.optional(),
	gbpData: gbpConfigurationInput.optional(),
	blueskyData: blueskyConfigurationInput.optional(),
	descendants: z
		.array(open)
		.optional()
		.describe(
			'The next posts of the thread, each with the same fields as this one.',
		),
	notes: z.array(libraryPostNoteInput).optional(),
	hasNotReadNotes: z.boolean().optional(),
	tags: z.string().optional(),
	performanceDashboardIds: z.array(id).optional(),
	assignee: libraryPostAssigneeInput
		.optional()
		.describe('Team member assigned to a library post.'),
	state: libraryPostStateInput
		.optional()
		.describe('A workflow state of a library post.'),
	brandTagIds: z.array(id).optional(),
});
const providerStatusInput = z.looseObject({
	network: z.string().optional(),
	id: id.optional(),
	publicUrl: z.string().optional(),
	detailedStatus: z.string().optional(),
});
const scheduledPostLocationCoordinatesInput = z.looseObject({
	city: z.string().optional(),
	country: z.string().optional(),
	state: z.string().optional(),
	street: z.string().optional(),
	zip: z.string().optional(),
	latitude: z.number().optional(),
	longitude: z.number().optional(),
});
const scheduledPostLocationInput = z.looseObject({
	name: z.string().optional(),
	link: z.string().optional(),
	id: id.optional(),
	location: scheduledPostLocationCoordinatesInput.optional(),
	deleted: z.boolean().optional(),
});
const scheduledPostImageTagInput = z.looseObject({
	username: z.string().optional(),
	x: z.number().optional(),
	y: z.number().optional(),
	deleted: z.boolean().optional(),
});
const scheduledPostTwitterDataInput = z.looseObject({
	tags: z.array(scheduledPostImageTagInput).optional(),
	replySettings: z.string().optional(),
	type: z.string().optional(),
	poll: scheduledPostTwitterPollInput.optional(),
	isPollChild: z.boolean().optional(),
});
const scheduledPostFacebookDataInput = z.looseObject({
	boost: z.number().optional(),
	boostPayer: z.string().optional(),
	boostBeneficiary: z.string().optional(),
	type: z.string().optional().describe('POST, REEL or STORY.'),
	title: z.string().optional(),
});
const scheduledPostSmartLinkDataInput = z.looseObject({
	targetUrl: z.string().optional(),
	ids: z.array(id).optional(),
});
const scheduledPostProductTagInput = z.looseObject({
	productName: z.string().optional(),
	productId: id.optional(),
	x: z.number().optional(),
	y: z.number().optional(),
	catalogId: id.optional(),
});
const scheduledPostInstagramAudioConfigurationInput = z.looseObject({
	audioId: id.describe(
		'Unique identifier of the audio asset from the Instagram Audio API.',
	),
	audioType: z
		.enum(['music', 'original_sound'])
		.optional()
		.describe("Audio type. Allowed values: 'music', 'original_sound'."),
	title: z.string().optional().describe('Title of the audio track.'),
	displayArtist: z
		.string()
		.optional()
		.describe("Display artist name (populated for 'music' type)."),
	igUsername: z
		.string()
		.optional()
		.describe(
			"Instagram username of the creator (populated for 'original_sound' type).",
		),
	coverArtworkUrl: z
		.string()
		.optional()
		.describe('URL of the cover artwork thumbnail.'),
	durationMs: z
		.number()
		.int()
		.optional()
		.describe('Duration of the audio in milliseconds.'),
	audioVolume: z
		.number()
		.int()
		.min(0)
		.max(100)
		.optional()
		.describe(
			'Volume level for the audio asset, from 0 (muted) to 100 (full volume). Defaults to 100.',
		),
	videoVolume: z
		.number()
		.int()
		.min(0)
		.max(100)
		.optional()
		.describe(
			"Volume level for the video's original audio, from 0 (muted) to 100 (full volume). Defaults to 100.",
		),
});
const scheduledPostInstagramDataInput = z.looseObject({
	autoPublish: z.boolean().optional(),
	tags: z.array(scheduledPostImageTagInput).optional(),
	productTags: z.array(scheduledPostProductTagInput).optional(),
	carouselTags: z
		.record(z.string(), z.array(scheduledPostImageTagInput))
		.optional(),
	carouselProductTags: z
		.record(z.string(), z.array(scheduledPostProductTagInput))
		.optional(),
	type: z.string().optional().describe('POST, REEL or STORY.'),
	showReelOnFeed: z.boolean().optional(),
	isAiGenerated: z
		.boolean()
		.optional()
		.describe(
			'Whether the Instagram post is flagged as AI-generated content (sent as is_ai_generated on publish).',
		),
	isPaidPartnership: z
		.boolean()
		.optional()
		.describe(
			'Whether the Instagram post carries Instagram\'s "Paid partnership" label. Only for Instagram accounts connected through a Facebook Page. Turned on when paidPartnershipBrands is not empty.',
		),
	paidPartnershipBrands: z
		.array(z.string())
		.optional()
		.describe(
			'Up to 2 brands tagged on the paid partnership, by Instagram @username. Each one must be an Instagram professional account other than the publishing one.',
		),
	boost: z.number().optional(),
	boostPayer: z.string().optional(),
	boostBeneficiary: z.string().optional(),
	audioName: z.string().optional(),
	audioConfiguration: scheduledPostInstagramAudioConfigurationInput.optional(),
	collaborators: z.array(instagramCollaboratorTagInput).optional(),
	shareTrialAutomatically: z.boolean().optional(),
});
const scheduledPostPinterestDataInput = z.looseObject({
	boardId: id.optional().describe('Id of the board the Pin is created on.'),
	pinTitle: z.string().optional().describe('Title of the Pin.'),
	pinLink: z.string().optional().describe('Destination link of the Pin.'),
	pinNewFormat: z
		.boolean()
		.optional()
		.describe('Whether the Pin uses the new (non-standard) format.'),
	isAiGenerated: z
		.boolean()
		.optional()
		.describe(
			'Whether the Pin is declared as AI-generated content (sent to Pinterest as AI_MODIFIED).',
		),
	isAiGeneratedPerson: z
		.boolean()
		.optional()
		.describe(
			'Whether the Pin includes an AI-generated person (sent to Pinterest as SYNTHETIC_PERFORMER). Setting it also turns isAiGenerated on.',
		),
});
const scheduledPostYoutubeDataInput = z.looseObject({
	title: z.string().optional(),
	type: z.string().optional().describe('video or short.'),
	privacy: z.string().optional(),
	tags: z.array(z.string()).optional(),
	category: z.string().optional(),
	playlistId: id.optional(),
	madeForKids: z.boolean().optional(),
	isAiGeneratedContent: z.boolean().optional(),
	notifySubscribers: z.boolean().optional(),
});
const scheduledPostTikTokTrackInput = z.looseObject({
	musicId: id,
	title: z.string(),
	author: z.string(),
	previewUrl: z.string(),
	thumbnailUrl: z.string(),
	soundVolume: z.number().int().optional(),
	originalVolume: z.number().int().optional(),
	startMillis: z.number().int().optional(),
	endMillis: z.number().int().optional(),
});
const scheduledPostTikTokArticleLinkInput = z.looseObject({
	url: z.string().describe('The article URL.'),
	title: z
		.string()
		.optional()
		.describe('Optional link title shown over the article link sticker.'),
});
const scheduledPostTikTokDataInput = z.looseObject({
	disableComment: z.boolean().optional(),
	disableDuet: z.boolean().optional(),
	disableStitch: z.boolean().optional(),
	privacyOption: z.string().optional(),
	commercialContentThirdParty: z.boolean().optional(),
	commercialContentOwnBrand: z.boolean().optional(),
	title: z.string().optional(),
	autoAddMusic: z.boolean().optional(),
	photoCoverIndex: z.number().int().optional(),
	music: scheduledPostTikTokTrackInput.optional(),
	articleLink: scheduledPostTikTokArticleLinkInput
		.optional()
		.describe(
			'TikTok Article Link attached to a post: an external URL shown as a link sticker on the video.',
		),
	isAigc: z.boolean().optional(),
});
const scheduledPostLinkedinPollOptionInput = z.looseObject({
	text: z.string().optional(),
});
const scheduledPostLinkedinPollSettingsInput = z.looseObject({
	duration: z.string().optional(),
});
const scheduledPostLinkedinPollInput = z.looseObject({
	question: z.string().optional(),
	options: z.array(scheduledPostLinkedinPollOptionInput).optional(),
	settings: scheduledPostLinkedinPollSettingsInput.optional(),
});
const scheduledPostLinkedinDataInput = z.looseObject({
	documentTitle: z.string().optional(),
	publishImagesAsPDF: z.boolean().optional(),
	previewIncluded: z.boolean().optional(),
	type: z.string().optional(),
	poll: scheduledPostLinkedinPollInput.optional(),
});
const scheduledPostGmbDataInput = z.looseObject({
	type: z.string().optional(),
});
const scheduledPostAutolistDataInput = z.looseObject({
	id: id.optional(),
	name: z.string().optional(),
});
const scheduledPostNoteInput = z.looseObject({
	id: id,
	postId: id,
	userId: id.optional(),
	agencyId: id.optional(),
	userName: z.string(),
	created: dateTimeInfoInput,
	content: z.string(),
	updatedDate: dateTimeInfoInput.optional(),
	updated: z.boolean().optional(),
	deletedDate: dateTimeInfoInput.optional(),
	deleted: z.boolean().optional(),
	profilePicture: z
		.string()
		.optional()
		.describe(
			"Public URL of the author's 400x400 profile picture. Absent when they have none, in which case the frontend renders its initials fallback. Filled for agency-authored notes too.",
		),
	mentions: z
		.array(noteMentionInput)
		.optional()
		.describe(
			'Users mentioned in the content of the note, resolved when the note is read. Empty when the note mentions nobody.',
		),
	mentionId: id
		.optional()
		.describe(
			'Identity of the note author, and the field to compare against your own to tell whether a note is yours. 12345 for a regular user, a: : for an agency end client.',
		),
});
const scheduledPostApprovalEventInput = z.looseObject({
	postUuid: z.string().optional().describe('Uuid of the post under review.'),
	postId: id.optional().describe('Id of the post under review.'),
	reviewerId: id
		.optional()
		.describe(
			'Metricool user reviewing the post. Negative for a stored external reviewer invited by email; absent for an agency end client and for a new external reviewer.',
		),
	reviewerAgencyUserId: id
		.optional()
		.describe(
			"Agency end client reviewing the post; absent for Metricool users and external reviewers. Mutually exclusive with reviewerId; set it to send the post for internal review to an end client of the brand's agency.",
		),
	reviewerMail: z
		.string()
		.describe(
			"Reviewer's email. Holds their name instead when the requesting session may not see other people's addresses.",
		),
	reviewerPortalPublicId: id
		.optional()
		.describe(
			"Public id of an external reviewer's brand review portal, to open its read-only preview. Absent for the other reviewers.",
		),
	status: z
		.enum(['pending', 'approved', 'rejected'])
		.optional()
		.describe("State of this reviewer's review."),
	updatedDate: dateTimeInfoInput.optional(),
	deletedDate: dateTimeInfoInput.optional(),
	deleted: z
		.boolean()
		.optional()
		.describe('Whether the reviewer was removed from the post.'),
});
const scheduledPostApprovalDataInput = z.looseObject({
	approvalStatus: z.string().optional(),
	approvalCriteria: z.string(),
	approvalEvents: z.array(scheduledPostApprovalEventInput),
	sendMailToReviewers: z.boolean().optional(),
	saveData: z.boolean().optional(),
	anonymousReviewerLanguage: z.string().optional(),
});
const scheduledPostThreadsDataInput = z.looseObject({
	allowedCountryCodes: z
		.array(z.string())
		.optional()
		.describe(
			'A string list of valid ISO 3166-1 alpha-2 country codes that represents the countries where this media should be shown.',
		),
	isSpoiler: z
		.boolean()
		.optional()
		.describe('A boolean that represents if isSpoiler is activated or not'),
	replyControl: z
		.string()
		.optional()
		.describe(
			'A string that represents who can reply to a Threads post, been EVERYONE by default. (EVERYONE, ACCOUNTS_YOU_FOLLOW,MENTIONED_ONLY,PARENT_POST_AUTHOR_ONLY,FOLLOWERS_ONLY)',
		),
	type: z.string().optional().describe('Post type (POST or GHOST)'),
	shareAsInstagramStory: z
		.boolean()
		.optional()
		.describe(
			'A boolean that represents if the Threads post must be cross-shared as an Instagram Story. The Story is published on the Instagram account linked to the Threads account, which may not match the Instagram account connected to this brand.',
		),
	instagramStoryTheme: z
		.string()
		.optional()
		.describe(
			'Theme used when the Threads post is cross-shared as an Instagram Story (LIGHT or DARK). Only allowed when shareAsInstagramStory is enabled; must be absent otherwise.',
		),
	isAiGenerated: z
		.boolean()
		.optional()
		.describe(
			'Whether Threads labels this post as AI-generated ("AI info"). Optional, false by default. In a thread each post carries its own value: Threads does not pass the label from the first post to the replies.',
		),
});
const scheduledPostBlueskyDataInput = z.looseObject({
	postLanguages: z.array(z.string()).optional(),
});
const scheduledPostInput = z.looseObject({
	id: id.optional(),
	publicationDate: dateTimeInfoInput.describe(
		'When to publish: local time with its time zone.',
	),
	creationDate: dateTimeInfoInput.optional(),
	text: z.string(),
	firstCommentText: z.string().optional(),
	providers: z
		.array(providerStatusInput)
		.describe(
			'Networks to publish on, such as [{"network": "facebook"}]. Networks: facebook, instagram, twitter, linkedin, pinterest, youtube, tiktok, gmb, threads, bluesky, twitch.',
		),
	media: z
		.array(z.string())
		.optional()
		.describe(
			'Public links to pictures or videos. media.normalizeUrl gives a lasting link.',
		),
	autoPublish: z
		.boolean()
		.optional()
		.describe(
			'true publishes the post by itself at publicationDate. false sends a reminder to publish it by hand.',
		),
	saveExternalMediaFiles: z.boolean().optional(),
	mediaAltText: z.array(z.string()).optional(),
	shortener: z.boolean().optional(),
	draft: z.boolean().optional(),
	location: scheduledPostLocationInput.optional(),
	videoCoverMilliseconds: z.number().int().optional(),
	videoThumbnailUrl: z.string().optional(),
	parentId: id.optional(),
	twitterData: scheduledPostTwitterDataInput.optional(),
	facebookData: scheduledPostFacebookDataInput.optional(),
	smartLinkData: scheduledPostSmartLinkDataInput.optional(),
	instagramData: scheduledPostInstagramDataInput.optional(),
	pinterestData: scheduledPostPinterestDataInput
		.optional()
		.describe('Pinterest-specific options of a scheduled post.'),
	youtubeData: scheduledPostYoutubeDataInput.optional(),
	tiktokData: scheduledPostTikTokDataInput.optional(),
	linkedinData: scheduledPostLinkedinDataInput.optional(),
	autolistData: scheduledPostAutolistDataInput.optional(),
	brandName: z.string().optional(),
	targetBrandId: id.optional(),
	gmbData: scheduledPostGmbDataInput.optional(),
	descendants: z
		.array(open)
		.optional()
		.describe(
			'The next posts of the thread, each with the same fields as this one.',
		),
	notes: z.array(scheduledPostNoteInput).optional(),
	hasNotReadNotes: z.boolean().optional(),
	uuid: z.string().optional(),
	copiedFrom: z.string().optional(),
	creatorUserMail: z.string().optional(),
	creatorUserId: id.optional(),
	creatorAgencyUserMail: z.string().optional(),
	creatorAgencyId: id.optional(),
	creatorAgencyUserId: id.optional(),
	postApprovalData: scheduledPostApprovalDataInput.optional(),
	threadsData: scheduledPostThreadsDataInput
		.optional()
		.describe('Threads-specific settings of a scheduled post'),
	blueskyData: scheduledPostBlueskyDataInput.optional(),
	libraryPostId: id.optional(),
	performanceDashboardIds: z.array(id).optional(),
	brandTagIds: z
		.array(id)
		.optional()
		.describe(
			'Ids of the brand tags to apply: absent keeps the current ones, empty removes them all, a list replaces them. Ids that are not live tags of the brand are ignored; at most 20.',
		),
});
const approvalTaskDecisionTargetInput = z.looseObject({
	blogId: id.describe('Id of the brand the post belongs to.'),
	postId: id.describe('Id of the post.'),
});
const iconInput = z.looseObject({
	id: id.optional(),
	deleted: z.boolean().optional(),
	shortener: z.string().optional(),
	destination: z.string().optional(),
	disabled: z.boolean().optional(),
	creationDate: z.string().optional(),
	icon: z.string().optional(),
});
const buttonInput = z.looseObject({
	id: id.optional(),
	deleted: z.boolean().optional(),
	shortener: z.string().optional(),
	destination: z.string().optional(),
	disabled: z.boolean().optional(),
	creationDate: z.string().optional(),
	type: z.string().optional(),
	background: z.string().optional(),
	color: z.string().optional(),
	text: z.string().optional(),
	border: z.string().optional(),
});
const imageInput = z.looseObject({
	id: id.optional(),
	deleted: z.boolean().optional(),
	shortener: z.string().optional(),
	destination: z.string().optional(),
	disabled: z.boolean().optional(),
	creationDate: z.string().optional(),
	provider: z.string().optional(),
	providerId: id.optional(),
	ratio: z.string().optional(),
	src: z.string().optional(),
});
const headerInput = z.looseObject({
	title: z.string().optional(),
	subtitle: z.string().optional(),
	imageUrl: z.string().optional(),
});
const contentInput = z.looseObject({
	icons: z.array(iconInput).optional(),
	buttons: z.array(buttonInput).optional(),
	images: z.array(imageInput).optional(),
	header: headerInput.optional(),
});
const autoTaggingItemKeyInput = z.looseObject({
	type: z
		.string()
		.describe('Where the post comes from: ANALYTICS, COMPETITORS or PLANNER.'),
	network: z.string().describe('Network id.'),
	contentId: id.describe(
		"Id of the post as the run's items return it; the planner post id for PLANNER.",
	),
});
const twitterEventReply = z.looseObject({
	twitterId: id.nullish(),
	date: count.nullish(),
	screenName: text.nullish(),
	fullName: text.nullish(),
	picture: text.nullish(),
	url: text.nullish(),
	description: text.nullish(),
	followers: count.nullish(),
	friends: count.nullish(),
	isFollowedByMe: flag.nullish(),
	isFollowingMe: flag.nullish(),
	isMuted: flag.nullish(),
	isBlocked: flag.nullish(),
	isProtected: flag.nullish(),
	isVerified: flag.nullish(),
});
const facebookLocationCoordinatesReply = z.looseObject({
	city: text.nullish(),
	country: text.nullish(),
	latitude: count.nullish(),
	longitude: count.nullish(),
	state: text.nullish(),
	street: text.nullish(),
	zip: text.nullish(),
});
const facebookLocationReply = z.looseObject({
	name: text.nullish(),
	link: text.nullish(),
	id: id.nullish(),
	location: facebookLocationCoordinatesReply.nullish(),
});
const dateTimeInfoReply = z.looseObject({
	dateTime: text.nullish(),
	timezone: text.nullish(),
});
const brandRoleActionsReply = z.looseObject({
	viewAnalytics: flag.nullish(),
	viewInbox: flag.nullish(),
	viewPlanner: flag.nullish(),
	viewAds: flag.nullish(),
	viewSmartlinks: flag.nullish(),
	fullAccessReports: flag.nullish(),
	fullAccessInbox: flag.nullish(),
	fullAccessPlanner: flag.nullish(),
	fullAccessAds: flag.nullish(),
	fullAccessSmartlinks: flag.nullish(),
	fullAccessHashtagTracker: flag.nullish(),
	editBrand: flag.nullish(),
	schedulePosts: flag.nullish(),
	publishPosts: flag.nullish(),
	approvePosts: flag.nullish(),
	viewCondensedAnalytics: flag.nullish(),
	fullAccessDashboards: flag.nullish(),
	viewDashboards: flag.nullish(),
	editFlow: flag.nullish(),
	viewFlow: flag.nullish(),
	fullAccessStudio: flag.nullish(),
});
const organizationRoleActionsReply = z.looseObject({
	manageBrands: flag.nullish(),
	manageRoles: flag.nullish(),
	manageTeamMembers: flag.nullish(),
	manageAgencyConfig: flag.nullish(),
	manageAgencyClients: flag.nullish(),
});
const brandRoleReply = z.looseObject({
	id: id.nullish(),
	userId: id.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	color: text.nullish(),
	type: text.nullish(),
	assignable: flag.nullish(),
	teamMemberOnly: flag.nullish(),
	deletedDate: dateTimeInfoReply.nullish(),
	deleted: flag.nullish(),
	actions: brandRoleActionsReply.nullish(),
	organizationActions: organizationRoleActionsReply.nullish(),
	assignedUsersCount: count.nullish(),
	assignedEnabledCount: count.nullish(),
	assignedDisabledCount: count.nullish(),
	assignedCollaboratorsCount: count.nullish(),
	assignedTeamMembersCount: count.nullish(),
	assignedAgencyClientsCount: count.nullish(),
	assignedAgencyClientsEnabledCount: count.nullish(),
	assignedAgencyClientsDisabledCount: count.nullish(),
});
const publicBlogReply = z.looseObject({
	id: id.nullish(),
	userId: id.nullish(),
	ownerUserId: id.nullish(),
	label: text.nullish(),
	url: text.nullish(),
	title: text.nullish(),
	description: text.nullish(),
	picture: text.nullish(),
	twitter: text.nullish(),
	facebook: text.nullish(),
	facebookPageId: id.nullish(),
	facebookGroup: text.nullish(),
	facebookGroupId: id.nullish(),
	instagram: text.nullish(),
	fbBusinessId: id.nullish(),
	googlePlus: text.nullish(),
	linkedinCompany: text.nullish(),
	facebookAds: text.nullish(),
	adwords: text.nullish(),
	gmb: text.nullish(),
	youtube: text.nullish(),
	twitch: text.nullish(),
	tiktokads: text.nullish(),
	pinterest: text.nullish(),
	tiktok: text.nullish(),
	threads: text.nullish(),
	bluesky: text.nullish(),
	feedRss: text.nullish(),
	tiktokAccountType: text.nullish(),
	instagramConnectionType: text.nullish(),
	instagramFollowsUnfollowsAvailable: flag.nullish(),
	imageVariantsEnabled: flag.nullish(),
	twitterPicture: text.nullish(),
	twitterSubscriptionType: text.nullish(),
	facebookPicture: text.nullish(),
	facebookGroupPicture: text.nullish(),
	instagramPicture: text.nullish(),
	linkedInPicture: text.nullish(),
	facebookAdsPicture: text.nullish(),
	facebookAdsName: text.nullish(),
	pinterestPicture: text.nullish(),
	pinterestBusiness: flag.nullish(),
	tiktokPicture: text.nullish(),
	tiktokBusinessTokenExpiration: text.nullish(),
	threadsPicture: text.nullish(),
	threadsAccountName: text.nullish(),
	blueskyPicture: text.nullish(),
	blueskyHandle: text.nullish(),
	fbUserId: id.nullish(),
	inUserId: id.nullish(),
	adwordsUserId: id.nullish(),
	adwordsAccountName: text.nullish(),
	gmbUserId: id.nullish(),
	gmbAccountName: text.nullish(),
	gmbAddress: text.nullish(),
	gmbUrl: text.nullish(),
	tiktokadsUserId: id.nullish(),
	linkedInCompanyPicture: text.nullish(),
	linkedInCompanyName: text.nullish(),
	linkedInTokenExpiration: text.nullish(),
	linkedInUserProfileURL: text.nullish(),
	youtubeChannelName: text.nullish(),
	youtubeChannelPicture: text.nullish(),
	twitchName: text.nullish(),
	twitchPicture: text.nullish(),
	twitchChannelId: id.nullish(),
	tiktokadsDisplayName: text.nullish(),
	tiktokadsPicture: text.nullish(),
	tiktokUserProfileUrl: text.nullish(),
	isShared: flag.nullish(),
	ownerUsername: text.nullish(),
	whiteLabelLink: text.nullish(),
	analyticModeWhitelabelLink: text.nullish(),
	whiteLabelAlias: text.nullish(),
	hash: text.nullish(),
	version: count.nullish(),
	frontendVersion: text.nullish(),
	role: text.nullish(),
	deleteDate: text.nullish(),
	deleted: flag.nullish(),
	joinDate: text.nullish(),
	firstConnectionDate: text.nullish(),
	lastResolvedInboxMessageTimestamp: count.nullish(),
	lastReadInboxMessageTimestamp: count.nullish(),
	timezone: text.nullish(),
	availableConnectors: z.array(text).nullish(),
	brandRole: brandRoleReply.nullish(),
	isWhiteLabel: flag.nullish(),
	isWhiteLabelOnlyRead: flag.nullish(),
	engagementRatio: count.nullish(),
	hasXOAuth2Token: flag.nullish(),
	isDemo: flag.nullish(),
	allWhiteLabelLinks: z.record(z.string(), text).nullish(),
});
const imageObjectReply = z.looseObject({
	type: text.nullish(),
	id: id.nullish(),
	title: text.nullish(),
	previewUrl: text.nullish(),
	originalUrl: text.nullish(),
});
const pageInfoReply = z.looseObject({
	offset: count.nullish(),
	count: count.nullish(),
});
const hashtagReply = z.looseObject({
	name: text.nullish(),
	postsCount: count.nullish(),
});
const brandTagUsageReply = z.looseObject({
	total: count.nullish(),
	analytics: count.nullish(),
	competitors: count.nullish(),
	planner: count.nullish(),
	library: count.nullish(),
	dashboards: count.nullish(),
});
const brandTagReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	color: text.nullish(),
	createdAt: text.nullish(),
	usage: brandTagUsageReply.nullish(),
	createdBy: text.nullish(),
});
const instagramPostReply = z.looseObject({
	postId: id.nullish(),
	userId: id.nullish(),
	businessId: id.nullish(),
	type: text.nullish(),
	publishedAt: dateTimeInfoReply.nullish(),
	filter: text.nullish(),
	url: text.nullish(),
	content: text.nullish(),
	imageUrl: text.nullish(),
	likes: count.nullish(),
	comments: count.nullish(),
	shares: count.nullish(),
	interactions: count.nullish(),
	engagement: count.nullish(),
	reach: count.nullish(),
	saved: count.nullish(),
	follows: count.nullish(),
	impressionsPaid: count.nullish(),
	impressionsTotal: count.nullish(),
	views: count.nullish(),
	reachPaid: count.nullish(),
	videoViewsPaid: count.nullish(),
	videoViewsTotal: count.nullish(),
	postClicksPaid: count.nullish(),
	postInteractionsPaid: count.nullish(),
	spend: count.nullish(),
	hashtags: z.array(text).nullish(),
	clicks: count.nullish(),
	impressions: count.nullish(),
	tags: z.array(brandTagReply).nullish(),
	contentId: id.nullish(),
});
const htcontributorReply = z.looseObject({
	userId: id.nullish(),
	name: text.nullish(),
	screenName: text.nullish(),
	imageURL: text.nullish(),
	sources: text.nullish(),
	followers: count.nullish(),
	tweetsCount: count.nullish(),
	picturesCount: count.nullish(),
	impressionsCount: count.nullish(),
	likes: count.nullish(),
	retweets: count.nullish(),
	originalTws: count.nullish(),
	twRetweets: count.nullish(),
	twReplays: count.nullish(),
	mentioned: count.nullish(),
	interactions: count.nullish(),
	interactionsPerFollower: count.nullish(),
	interactionsPerTweet: count.nullish(),
});
const trendingTopicReply = z.looseObject({
	placeId: id.nullish(),
	name: text.nullish(),
	parentId: id.nullish(),
	countryCode: text.nullish(),
	placeType: text.nullish(),
	minutes: count.nullish(),
	start: text.nullish(),
	end: text.nullish(),
	startTS: count.nullish(),
	endTS: count.nullish(),
	country: text.nullish(),
	id: id.nullish(),
	hashtagid: count.nullish(),
	volume: count.nullish(),
	position: count.nullish(),
});
const twitterProfileReply = z.looseObject({
	id: id.nullish(),
	screenName: text.nullish(),
	profileImageUrl: text.nullish(),
	profileBannerUrl: text.nullish(),
	url: text.nullish(),
	description: text.nullish(),
	followersCount: count.nullish(),
	listedCount: count.nullish(),
	createdAt: count.nullish(),
	email: text.nullish(),
	idStr: text.nullish(),
	timeZone: text.nullish(),
	language: text.nullish(),
	location: text.nullish(),
	verified: flag.nullish(),
	status: open.nullish(),
	followers: count.nullish(),
	profileUrl: text.nullish(),
	name: text.nullish(),
	profile_image_url_https: text.nullish(),
	picture: text.nullish(),
	profile_background_image_url_https: text.nullish(),
	profile_background_color: text.nullish(),
	statuses_count: count.nullish(),
	friends_count: count.nullish(),
	favourites_count: count.nullish(),
	protected: flag.nullish(),
	subscription_type: text.nullish(),
});
const twitterHashtagReply = z.looseObject({ text: text.nullish() });
const dmuserMentionReply = z.looseObject({
	screenName: text.nullish(),
	name: text.nullish(),
	idStr: text.nullish(),
	id: id.nullish(),
});
const dmvariantReply = z.looseObject({
	contentType: text.nullish(),
	url: text.nullish(),
	bitRate: count.nullish(),
});
const dmvideoInfoReply = z.looseObject({
	variants: z.array(dmvariantReply).nullish(),
});
const twitterMediaReply = z.looseObject({
	id: id.nullish(),
	type: text.nullish(),
	mediaUrl: text.nullish(),
	mediaUrlHttps: text.nullish(),
	videoInfo: dmvideoInfoReply.nullish(),
	mediaSecureUrl: text.nullish(),
});
const twitterUrlReply = z.looseObject({
	url: text.nullish(),
	expandedUrl: text.nullish(),
	displayUrl: text.nullish(),
});
const twitterEntitiesReply = z.looseObject({
	hashtags: z.array(twitterHashtagReply).nullish(),
	userMentions: z.array(dmuserMentionReply).nullish(),
	media: z.array(twitterMediaReply).nullish(),
	urls: z.array(twitterUrlReply).nullish(),
});
const twitterExtendedEntitiesReply = z.looseObject({
	hashtags: z.array(twitterHashtagReply).nullish(),
	userMentions: z.array(dmuserMentionReply).nullish(),
});
const twitterCoordinatesReply = z.looseObject({
	type: text.nullish(),
	coordinates: z.array(count).nullish(),
	latitude: count.nullish(),
	longitude: count.nullish(),
});
const extendedTweetReply = z.looseObject({
	fullText: text.nullish(),
	entities: twitterEntitiesReply.nullish(),
});
const tweetReply = z.looseObject({
	blogId: id.nullish(),
	id: id.nullish(),
	idStr: text.nullish(),
	userId: id.nullish(),
	createdAt: text.nullish(),
	text: text.nullish(),
	updatedAt: text.nullish(),
	favoriteCount: count.nullish(),
	retweetCount: count.nullish(),
	linkClicks: count.nullish(),
	promoted: flag.nullish(),
	metricsV2: z.record(z.string(), map).nullish(),
	userName: text.nullish(),
	screenName: text.nullish(),
	followers: count.nullish(),
	impressions: count.nullish(),
	imageUrl: text.nullish(),
	timestamp: count.nullish(),
	source: text.nullish(),
	interactions: count.nullish(),
	engagement: count.nullish(),
	picture: text.nullish(),
	ownerPicture: text.nullish(),
	hasVideo: flag.nullish(),
	hasPhoto: flag.nullish(),
	hasUrls: flag.nullish(),
	isRetweet: flag.nullish(),
	inReplyToScreenName: text.nullish(),
	inReplyToStatusIdStr: text.nullish(),
	inReplyToStatusId: id.nullish(),
	user: twitterProfileReply.nullish(),
	retweetedStatus: open.nullish(),
	entities: twitterEntitiesReply.nullish(),
	extendedEntities: twitterExtendedEntitiesReply.nullish(),
	coordinates: twitterCoordinatesReply.nullish(),
	extendedTweet: extendedTweetReply.nullish(),
	truncated: flag.nullish(),
	created: text.nullish(),
	retweet: flag.nullish(),
	retweets: count.nullish(),
	favorites: count.nullish(),
	tweetId: id.nullish(),
	fullText: text.nullish(),
	hasMedia: flag.nullish(),
	hasTags: flag.nullish(),
	lang: text.nullish(),
});
const instagramLinkTreeReply = z.looseObject({
	id: id.nullish(),
	blogId: id.nullish(),
	link: text.nullish(),
	text: text.nullish(),
	position: count.nullish(),
	color: text.nullish(),
	linkId: id.nullish(),
	shortUrl: text.nullish(),
});
const instagramBioCatalogReply = z.looseObject({
	id: id.nullish(),
	blogId: id.nullish(),
	postId: id.nullish(),
	timestamp: count.nullish(),
	url: text.nullish(),
	imageUrl: text.nullish(),
	linkId: id.nullish(),
	shortUrl: text.nullish(),
	type: text.nullish(),
});
const plannerListPostReply = z.looseObject({
	id: id.nullish(),
	listId: id.nullish(),
	text: text.nullish(),
	mediaUrls: z.array(text).nullish(),
	position: count.nullish(),
	weight: count.nullish(),
	enabled: flag.nullish(),
	mediaUpdateDate: text.nullish(),
	imageVariants: flag.nullish(),
});
const plannerListTimingReply = z.looseObject({
	id: id.nullish(),
	listId: id.nullish(),
	time: text.nullish(),
	timeStr: text.nullish(),
	monday: flag.nullish(),
	tuesday: flag.nullish(),
	wednesday: flag.nullish(),
	thursday: flag.nullish(),
	friday: flag.nullish(),
	saturday: flag.nullish(),
	sunday: flag.nullish(),
	nextMoment: text.nullish(),
});
const plannerListReply = z.looseObject({
	id: id.nullish(),
	blogId: id.nullish(),
	name: text.nullish(),
	twitter: flag.nullish(),
	facebook: flag.nullish(),
	linkedin: flag.nullish(),
	instagram: flag.nullish(),
	pinterest: flag.nullish(),
	gmb: flag.nullish(),
	tiktok: flag.nullish(),
	youtube: flag.nullish(),
	threads: flag.nullish(),
	bluesky: flag.nullish(),
	repeat: flag.nullish(),
	random: flag.nullish(),
	enable: flag.nullish(),
	deleted: flag.nullish(),
	shortener: flag.nullish(),
	feedURL: text.nullish(),
	feedViewed: text.nullish(),
	feedUpdated: text.nullish(),
	feedEnabled: flag.nullish(),
	feedAddFirst: flag.nullish(),
	feedPrefix: text.nullish(),
	feedSufix: text.nullish(),
	postCharacters: count.nullish(),
	finalText: text.nullish(),
	nextMoment: text.nullish(),
	nextMomentStr: text.nullish(),
	postsCount: count.nullish(),
	timezone: text.nullish(),
	igAuto: flag.nullish(),
	igType: text.nullish(),
	pnBoardId: id.nullish(),
	pnPinNewFormat: flag.nullish(),
	ytType: text.nullish(),
	ytPrivacy: text.nullish(),
	ytMadeForKids: flag.nullish(),
	gmbType: text.nullish(),
	fbType: text.nullish(),
	igShowReelOnFeed: flag.nullish(),
	igShareTrialAutomatically: flag.nullish(),
	tkDisableComment: flag.nullish(),
	tkDisableDuet: flag.nullish(),
	tkDisableStitch: flag.nullish(),
	tkPrivacy: text.nullish(),
	tkCommercialContentThirdParty: flag.nullish(),
	tkCommercialContentOwnBrand: flag.nullish(),
	tkAutoAddMusic: flag.nullish(),
	tkIsAiGeneratedContent: flag.nullish(),
	autoTitle: flag.nullish(),
	inPreviewIncluded: flag.nullish(),
	posts: z.array(plannerListPostReply).nullish(),
	timings: z.array(plannerListTimingReply).nullish(),
});
const genderAgeDistributionReply = z.looseObject({
	gender: text.nullish(),
	age: text.nullish(),
	value: count.nullish(),
});
const publicPostReply = z.looseObject({
	postUrl: text.nullish(),
	title: text.nullish(),
	excerpt: text.nullish(),
	date: text.nullish(),
	commentsCount: count.nullish(),
	picture: text.nullish(),
	twShares: count.nullish(),
	fbShares: count.nullish(),
	inShares: count.nullish(),
	pinShares: count.nullish(),
	totalShares: count.nullish(),
	pageViews: count.nullish(),
	totalPageViews: count.nullish(),
});
const templateReportReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	userId: id.nullish(),
	deleted: count.nullish(),
	blogId: id.nullish(),
});
const visitorEventReply = z.looseObject({
	index: count.nullish(),
	url: text.nullish(),
	fromUrl: text.nullish(),
	country: text.nullish(),
	region: text.nullish(),
	device: text.nullish(),
	browser: text.nullish(),
	date: count.nullish(),
});
const visitorSessionReply = z.looseObject({
	lastUrl: text.nullish(),
	fromUrl: text.nullish(),
	country: text.nullish(),
	region: text.nullish(),
	device: text.nullish(),
	browser: text.nullish(),
	firstDate: count.nullish(),
	lastDate: count.nullish(),
	pagesCount: count.nullish(),
	events: z.array(visitorEventReply).nullish(),
});
const jsonPagingReply = z.looseObject({
	next: text.nullish(),
	prev: text.nullish(),
	truncated: flag.nullish(),
	windowStart: text.nullish(),
	total: count.nullish(),
});
const adgroupReply = z.looseObject({
	network: text.nullish(),
	campaignId: id.nullish(),
	campaignName: text.nullish(),
	providerAdgroupId: id.nullish(),
	name: text.nullish(),
	status: text.nullish(),
	dailyBudget: count.nullish(),
	lifetimeBudget: count.nullish(),
	currency: text.nullish(),
	biddingStrategyType: text.nullish(),
	maxCPC: count.nullish(),
	metrics: z.record(z.string(), map).nullish(),
});
const mediaItemReply = z.looseObject({
	url: text.nullish(),
	mediaType: text.nullish(),
	width: text.nullish(),
	height: text.nullish(),
});
const adReply = z.looseObject({
	name: text.nullish(),
	businessName: text.nullish(),
	website: text.nullish(),
	titles: z.array(text).nullish(),
	descriptions: z.array(text).nullish(),
	logoUrl: text.nullish(),
	mediaItems: z.array(mediaItemReply).nullish(),
});
const fbAdsAccountDataReply = z.looseObject({
	currency: text.nullish(),
	defaultDsaBeneficiary: text.nullish(),
	defaultDsaPayer: text.nullish(),
});
const campaignReply = z.looseObject({
	network: text.nullish(),
	providerCampaignId: id.nullish(),
	name: text.nullish(),
	status: text.nullish(),
	objective: text.nullish(),
	created: dateTimeInfoReply.nullish(),
	updated: dateTimeInfoReply.nullish(),
	start: dateTimeInfoReply.nullish(),
	stop: dateTimeInfoReply.nullish(),
	dailyBudget: count.nullish(),
	lifetimeBudget: count.nullish(),
	currency: text.nullish(),
	biddingStrategyType: text.nullish(),
	metrics: z.record(z.string(), map).nullish(),
});
const keywordReply = z.looseObject({
	name: text.nullish(),
	composedName: text.nullish(),
	matchType: text.nullish(),
	currency: text.nullish(),
	campaignName: text.nullish(),
	adGroupName: text.nullish(),
	qualityScore: count.nullish(),
	searchScore: count.nullish(),
	creativityScore: count.nullish(),
	landingScore: count.nullish(),
	metrics: z.record(z.string(), map).nullish(),
});
const summaryReply = z.looseObject({
	numOfRecommendations: count.nullish(),
	clicks: count.nullish(),
	impressions: count.nullish(),
	conversions: count.nullish(),
});
const adRecommendationReply = z.looseObject({
	id: id.nullish(),
	type: text.nullish(),
	campaignId: id.nullish(),
	campaignName: text.nullish(),
	dismissed: flag.nullish(),
	currency: text.nullish(),
	details: z.record(z.string(), map).nullish(),
});
const recommendationsResponseReply = z.looseObject({
	summary: summaryReply.nullish(),
	recommendations: z.array(adRecommendationReply).nullish(),
});
const applyRecommendationResultReply = z.looseObject({
	recommendationId: id.nullish(),
	status: text.nullish(),
	detail: text.nullish(),
});
const blueskyEventReply = z.looseObject({
	did: text.nullish(),
	date: count.nullish(),
	screenName: text.nullish(),
	displayName: text.nullish(),
	picture: text.nullish(),
	profileUrl: text.nullish(),
	followers: count.nullish(),
	isFollowedByMe: flag.nullish(),
	isFollowingMe: flag.nullish(),
});
const brandSummaryPostReply = z.looseObject({
	id: id.nullish(),
	contentId: id.nullish(),
	network: text.nullish(),
	networkConnection: text.nullish(),
	text: text.nullish(),
	link: text.nullish(),
	picture: text.nullish(),
	publicationDate: dateTimeInfoReply.nullish(),
	type: text.nullish(),
	metrics: z.record(z.string(), map).nullish(),
	tags: z.array(brandTagReply).nullish(),
});
const googleAdsCampaignReply = z.looseObject({
	id: id.nullish(),
	providerId: id.nullish(),
	name: text.nullish(),
	objective: text.nullish(),
	buyingType: text.nullish(),
	adAccount: text.nullish(),
	status: text.nullish(),
	created: dateTimeInfoReply.nullish(),
	start: dateTimeInfoReply.nullish(),
	stop: dateTimeInfoReply.nullish(),
	updated: dateTimeInfoReply.nullish(),
	impressions: count.nullish(),
	clicks: count.nullish(),
	spent: count.nullish(),
	conversions: count.nullish(),
	purchaseROAS: count.nullish(),
	allConversionsValue: count.nullish(),
	ctr: count.nullish(),
	cpm: count.nullish(),
	cpc: count.nullish(),
	tags: z.array(brandTagReply).nullish(),
});
const tikTokAdsCampaignReply = z.looseObject({
	provider: text.nullish(),
	providerCampaignId: id.nullish(),
	name: text.nullish(),
	objective: text.nullish(),
	updated: dateTimeInfoReply.nullish(),
	currency: text.nullish(),
	metrics: z.record(z.string(), map).nullish(),
	tags: z.array(brandTagReply).nullish(),
});
const seriesValueReply = z.looseObject({
	dateTime: text.nullish(),
	value: count.nullish(),
});
const timelineAggregateReply = z.looseObject({
	aggregation: text.nullish(),
	value: count.nullish(),
});
const timelineSeriesReply = z.looseObject({
	metric: text.nullish(),
	values: z.array(seriesValueReply).nullish(),
	aggregate: timelineAggregateReply.nullish(),
});
const blueskyCompetitorReply = z.looseObject({
	did: text.nullish(),
	handle: text.nullish(),
	screenName: text.nullish(),
	picture: text.nullish(),
});
const youtubeCompetitorReply = z.looseObject({
	channelId: id.nullish(),
	url: text.nullish(),
	fullName: text.nullish(),
	picture: text.nullish(),
});
const twitchClipReply = z.looseObject({
	channelId: id.nullish(),
	videoId: id.nullish(),
	thumbnailUrl: text.nullish(),
	clipId: id.nullish(),
	title: text.nullish(),
	created: text.nullish(),
	createdTimestamp: text.nullish(),
	game: text.nullish(),
	views: count.nullish(),
	clipUrl: text.nullish(),
	videoNameForClip: text.nullish(),
	videoUrlForClip: text.nullish(),
	tags: z.array(brandTagReply).nullish(),
});
const instagramCollabTableRowReply = z.looseObject({
	postId: id.nullish(),
	thumbnailUrl: text.nullish(),
	mediaUrl: text.nullish(),
	caption: text.nullish(),
	permalink: text.nullish(),
	publishedAt: dateTimeInfoReply.nullish(),
	username: text.nullish(),
	contentType: text.nullish(),
	views: count.nullish(),
	likes: count.nullish(),
	comments: count.nullish(),
	reposts: count.nullish(),
	saved: count.nullish(),
	shares: count.nullish(),
	tags: z.array(brandTagReply).nullish(),
});
const instagramCollabTimelineItemReply = z.looseObject({
	postId: id.nullish(),
	publishedAt: dateTimeInfoReply.nullish(),
	contentType: text.nullish(),
	views: count.nullish(),
	likes: count.nullish(),
	comments: count.nullish(),
	reposts: count.nullish(),
	saved: count.nullish(),
	shares: count.nullish(),
});
const instagramCollabsTotalsReply = z.looseObject({
	views: count.nullish(),
	likes: count.nullish(),
	comments: count.nullish(),
	reposts: count.nullish(),
	saved: count.nullish(),
	shares: count.nullish(),
});
const instagramCollabsTimelineReply = z.looseObject({
	items: z.array(instagramCollabTimelineItemReply).nullish(),
	totals: instagramCollabsTotalsReply.nullish(),
});
const analyticsContentTagsReply = z.looseObject({
	network: text.nullish(),
	id: id.nullish(),
	tags: z.array(brandTagReply).nullish(),
});
const analyticsContentTagFailureReply = z.looseObject({
	network: text.nullish(),
	id: id.nullish(),
	reason: text.nullish(),
	tags: z.array(brandTagReply).nullish(),
});
const modifyAnalyticsContentTagsResultReply = z.looseObject({
	succeeded: z.array(analyticsContentTagsReply).nullish(),
	failures: z.array(analyticsContentTagFailureReply).nullish(),
});
const influencerReply = z.looseObject({
	id: id.nullish(),
	provider: text.nullish(),
	providerId: id.nullish(),
	screenName: text.nullish(),
	displayName: text.nullish(),
	picture: text.nullish(),
	cost: count.nullish(),
	favorite: flag.nullish(),
	costPer1kFollowers: count.nullish(),
	costPerInteraction: count.nullish(),
	updated: text.nullish(),
	verified: flag.nullish(),
	followers: count.nullish(),
	following: count.nullish(),
	posts: count.nullish(),
	reels: count.nullish(),
	likes: count.nullish(),
	favorites: count.nullish(),
	comments: count.nullish(),
	reactions: count.nullish(),
	shares: count.nullish(),
	engagement: count.nullish(),
	retweets: count.nullish(),
	views: count.nullish(),
	dislikes: count.nullish(),
	totalViews: count.nullish(),
	isDemo: flag.nullish(),
	clips: count.nullish(),
	quotes: count.nullish(),
});
const distributionItemReply = z.looseObject({
	key: text.nullish(),
	value: count.nullish(),
});
const gbpKeywordReply = z.looseObject({
	keyword: text.nullish(),
	value: count.nullish(),
});
const googleAdsKeywordReply = z.looseObject({
	name: text.nullish(),
	campaignName: text.nullish(),
	impressions: count.nullish(),
	clicks: count.nullish(),
	spent: count.nullish(),
	conversions: count.nullish(),
	purchaseROAS: count.nullish(),
	allConversionsValue: count.nullish(),
	ctr: count.nullish(),
	cpm: count.nullish(),
	cpc: count.nullish(),
});
const gbpMediaReply = z.looseObject({
	mediaId: id.nullish(),
	ownerName: text.nullish(),
	ownerUrl: text.nullish(),
	ownerPhotoUrl: text.nullish(),
	created: dateTimeInfoReply.nullish(),
	photoUrl: text.nullish(),
	views: count.nullish(),
	mediaFormat: text.nullish(),
	type: text.nullish(),
	text: text.nullish(),
	mediaUrl: text.nullish(),
	tags: z.array(brandTagReply).nullish(),
});
const instagramHashtagReply = z.looseObject({
	blogId: id.nullish(),
	hashtag: text.nullish(),
	impressions: count.nullish(),
	views: count.nullish(),
	count: count.nullish(),
	likes: count.nullish(),
	commentsCount: count.nullish(),
	posts: z.array(instagramPostReply).nullish(),
});
const pinReply = z.looseObject({
	accountId: id.nullish(),
	id: id.nullish(),
	createdAt: text.nullish(),
	link: text.nullish(),
	title: text.nullish(),
	description: text.nullish(),
	altText: text.nullish(),
	boardId: id.nullish(),
	boardSectionId: id.nullish(),
	boardOwner: text.nullish(),
	mediaType: text.nullish(),
	imageUrl: text.nullish(),
	impressions: count.nullish(),
	saves: count.nullish(),
	pinClicks: count.nullish(),
	outboundClicks: count.nullish(),
	videoMrcViews: count.nullish(),
	videoAvgWatchTime: count.nullish(),
	videoV50WatchTime: count.nullish(),
	quartile95PercentViews: count.nullish(),
	tags: z.array(brandTagReply).nullish(),
});
const twitterFollowsPerPostPointReply = z.looseObject({
	tweetId: id.nullish(),
	date: dateTimeInfoReply.nullish(),
	follows: count.nullish(),
	unfollows: count.nullish(),
});
const facebookReelReply = z.looseObject({
	pageId: id.nullish(),
	reelId: id.nullish(),
	created: dateTimeInfoReply.nullish(),
	description: text.nullish(),
	videoUrl: text.nullish(),
	length: count.nullish(),
	thumbnailUrl: text.nullish(),
	reelUrl: text.nullish(),
	blueReelsPlayCount: count.nullish(),
	postImpressionsUnique: count.nullish(),
	postVideoAvgTimeWatchedSeconds: count.nullish(),
	postVideoViewTimeSeconds: count.nullish(),
	postVideoReactions: count.nullish(),
	postVideoSocialActions: count.nullish(),
	engagement: count.nullish(),
	tags: z.array(brandTagReply).nullish(),
});
const instagramReelReply = z.looseObject({
	reelId: id.nullish(),
	userId: id.nullish(),
	businessId: id.nullish(),
	type: text.nullish(),
	publishedAt: dateTimeInfoReply.nullish(),
	filter: text.nullish(),
	url: text.nullish(),
	content: text.nullish(),
	imageUrl: text.nullish(),
	likes: count.nullish(),
	comments: count.nullish(),
	interactions: count.nullish(),
	engagement: count.nullish(),
	views: count.nullish(),
	reach: count.nullish(),
	saved: count.nullish(),
	shares: count.nullish(),
	impressionsPaid: count.nullish(),
	impressionsTotal: count.nullish(),
	reachPaid: count.nullish(),
	videoViewsPaid: count.nullish(),
	videoViewsTotal: count.nullish(),
	postClicksPaid: count.nullish(),
	postInteractionsPaid: count.nullish(),
	spend: count.nullish(),
	averageWatchTime: count.nullish(),
	videoViewTotalTime: count.nullish(),
	durationSeconds: count.nullish(),
	reelsSkipRate: count.nullish(),
	reposts: count.nullish(),
	videoViews: count.nullish(),
	impressions: count.nullish(),
	tags: z.array(brandTagReply).nullish(),
	contentId: id.nullish(),
});
const gbpReviewReply = z.looseObject({
	name: text.nullish(),
	text: text.nullish(),
	reviewerName: text.nullish(),
	reviewerPhoto: text.nullish(),
	created: text.nullish(),
	updated: text.nullish(),
	starRating: count.nullish(),
	replied: count.nullish(),
	replyComment: text.nullish(),
	locationId: id.nullish(),
});
const gbpReviewReplyReply = z.looseObject({
	reviewId: id.nullish(),
	replied: flag.nullish(),
	comment: text.nullish(),
});
const instagramStoryReply = z.looseObject({
	postId: id.nullish(),
	businessId: id.nullish(),
	type: text.nullish(),
	publishedAt: dateTimeInfoReply.nullish(),
	owner: text.nullish(),
	content: text.nullish(),
	thumbnailUrl: text.nullish(),
	mediaUrl: text.nullish(),
	permalink: text.nullish(),
	exits: count.nullish(),
	impressions: count.nullish(),
	reach: count.nullish(),
	replies: count.nullish(),
	tapsForward: count.nullish(),
	tapsBack: count.nullish(),
	impressionsPaid: count.nullish(),
	impressionsTotal: count.nullish(),
	reachPaid: count.nullish(),
	tags: z.array(brandTagReply).nullish(),
	contentId: id.nullish(),
});
const twitchSubscriptionReply = z.looseObject({
	broadcasterId: id.nullish(),
	subscriberId: id.nullish(),
	date: count.nullish(),
	subscriberName: text.nullish(),
	type: text.nullish(),
	isGift: flag.nullish(),
	picture: text.nullish(),
	profileUrl: text.nullish(),
	gifterName: text.nullish(),
	gifterId: id.nullish(),
});
const twitchSubscriptionsDistributionReply = z.looseObject({
	totalTier1Subscriptions: count.nullish(),
	totalTier2Subscriptions: count.nullish(),
	totalTier3Subscriptions: count.nullish(),
	totalGiftSubscriptions: count.nullish(),
});
const twitchVideoReply = z.looseObject({
	channelId: id.nullish(),
	videoId: id.nullish(),
	thumbnailUrl: text.nullish(),
	videoUrl: text.nullish(),
	title: text.nullish(),
	created: count.nullish(),
	createdTimestamp: text.nullish(),
	game: text.nullish(),
	duration: count.nullish(),
	views: count.nullish(),
	averageViews: count.nullish(),
	clips: count.nullish(),
	clipId: id.nullish(),
	clipUrl: text.nullish(),
	videoNameForClip: text.nullish(),
	videoUrlForClip: text.nullish(),
	ownerScreenName: text.nullish(),
	ownerDisplayName: text.nullish(),
	ownerPicture: text.nullish(),
	tags: z.array(brandTagReply).nullish(),
});
const webInactivityReply = z.looseObject({
	warning: flag.nullish(),
	daysWithoutVisits: count.nullish(),
	daysUntilDisconnection: count.nullish(),
});
const reportHistoryItemReply = z.looseObject({
	id: id.nullish(),
	creationDate: text.nullish(),
	from: text.nullish(),
	to: text.nullish(),
	rss: flag.nullish(),
	twitter: flag.nullish(),
	facebook: flag.nullish(),
	facebookAds: flag.nullish(),
	instagram: flag.nullish(),
	threads: flag.nullish(),
	bluesky: flag.nullish(),
	linkedin: flag.nullish(),
	pinterest: flag.nullish(),
	tiktok: flag.nullish(),
	adwords: flag.nullish(),
	gmb: flag.nullish(),
	youtube: flag.nullish(),
	twitch: flag.nullish(),
	tiktokAds: flag.nullish(),
	brandSummary: flag.nullish(),
	reportType: text.nullish(),
	reportFile: text.nullish(),
	status: text.nullish(),
	engineVersion: text.nullish(),
});
const pageDtoReportHistoryItemReply = z.looseObject({
	elements: z.array(reportHistoryItemReply).nullish(),
	pageNumber: count.nullish(),
	pageSize: count.nullish(),
	totalElements: count.nullish(),
});
const reportStatusInfoReply = z.looseObject({
	status: text.nullish(),
	reportPath: text.nullish(),
});
const flowMetricsReply = z.looseObject({
	sendings: count.nullish(),
	interactions: count.nullish(),
	ctr: count.nullish(),
});
const flowPostInfoReply = z.looseObject({
	id: id.nullish(),
	thumbnail: text.nullish(),
	description: text.nullish(),
	publicationDate: text.nullish(),
	postType: text.nullish(),
	scheduled: flag.nullish(),
	url: text.nullish(),
});
const flowSummaryReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	flowType: text.nullish(),
	socialNetwork: text.nullish(),
	status: text.nullish(),
	lastExecutionAt: dateTimeInfoReply.nullish(),
	createdAt: dateTimeInfoReply.nullish(),
	updatedAt: dateTimeInfoReply.nullish(),
	metrics: flowMetricsReply.nullish(),
	profileConnected: flag.nullish(),
	postScope: text.nullish(),
	posts: z.array(flowPostInfoReply).nullish(),
});
const flowResponseReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	flowType: text.nullish(),
	socialNetwork: text.nullish(),
	status: text.nullish(),
	triggerConfig: z.record(z.string(), map).nullish(),
	actionsConfig: z.record(z.string(), map).nullish(),
	creatorUserId: id.nullish(),
	creatorAgencyId: id.nullish(),
	creatorAgencyUserId: id.nullish(),
	createdAt: dateTimeInfoReply.nullish(),
	lastExecutionAt: dateTimeInfoReply.nullish(),
	updatedAt: dateTimeInfoReply.nullish(),
	profileConnected: flag.nullish(),
});
const flowsConsumptionReply = z.looseObject({
	packs: count.nullish(),
	quota: count.nullish(),
	used: count.nullish(),
	usedPercentage: count.nullish(),
	extraExecutions: count.nullish(),
	extraEstimatedAmount: count.nullish(),
	currency: text.nullish(),
	resetsAt: dateTimeInfoReply.nullish(),
	isPendingDeletion: flag.nullish(),
	endsAt: dateTimeInfoReply.nullish(),
	overageBehavior: text.nullish(),
	hardCap: count.nullish(),
	state: text.nullish(),
});
const flowsProfileConsumptionReply = z.looseObject({
	network: text.nullish(),
	accountId: id.nullish(),
	executions: count.nullish(),
	name: text.nullish(),
});
const flowsConsumptionBreakdownReply = z.looseObject({
	used: count.nullish(),
	profiles: z.array(flowsProfileConsumptionReply).nullish(),
	otherBrands: count.nullish(),
	carriedOver: count.nullish(),
	unattributed: count.nullish(),
});
const instagramFlowsAuthorizationReply = z.looseObject({
	missingScopes: z.array(text).nullish(),
	allowAccessToMessages: flag.nullish(),
});
const flowPostReply = z.looseObject({
	postId: id.nullish(),
	thumbnail: text.nullish(),
	description: text.nullish(),
	publicationDate: text.nullish(),
	postType: text.nullish(),
	contentSource: text.nullish(),
	isAssignedToActiveFlow: flag.nullish(),
});
const flowScheduledPostReply = z.looseObject({
	postId: id.nullish(),
	thumbnail: text.nullish(),
	description: text.nullish(),
	scheduledDate: text.nullish(),
	postType: text.nullish(),
	isAssignedToActiveFlow: flag.nullish(),
});
const flowExecutionReply = z.looseObject({
	triggerId: id.nullish(),
	triggeredAt: dateTimeInfoReply.nullish(),
	triggerUserId: id.nullish(),
	network: text.nullish(),
	status: text.nullish(),
	reason: text.nullish(),
	errorDetail: text.nullish(),
	visibilityReason: text.nullish(),
});
const hashtagsTrackerSessionReply = z.looseObject({
	id: id.nullish(),
	blogId: id.nullish(),
	hash: text.nullish(),
	start: dateTimeInfoReply.nullish(),
	end: dateTimeInfoReply.nullish(),
	createdAt: dateTimeInfoReply.nullish(),
	consolidatedDateTime: dateTimeInfoReply.nullish(),
	consolidated: flag.nullish(),
	scanned: flag.nullish(),
	duration: count.nullish(),
	query: text.nullish(),
	tweetsCount: count.nullish(),
	igPostsCount: count.nullish(),
	logo: text.nullish(),
	enabledNetworks: z.array(text).nullish(),
	manualConsolidationTodayCounter: count.nullish(),
});
const participantReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	email: text.nullish(),
	imageProfileUrl: text.nullish(),
});
const messageReply = z.looseObject({
	id: id.nullish(),
	from: text.nullish(),
	to: text.nullish(),
	text: text.nullish(),
	publicationDateTime: text.nullish(),
	attachments: z.array(text).nullish(),
	properties: z.record(z.string(), map).nullish(),
	status: text.nullish(),
});
const conversationReply = z.looseObject({
	id: id.nullish(),
	self: text.nullish(),
	provider: text.nullish(),
	status: text.nullish(),
	creationDate: text.nullish(),
	lastUpdateTime: text.nullish(),
	lastReadTime: text.nullish(),
	participants: z.array(participantReply).nullish(),
	messages: z.array(messageReply).nullish(),
	historyUnavailable: flag.nullish(),
});
const authorizationsReply = z.looseObject({
	missingScopes: z.array(text).nullish(),
	allowAccessToMessages: flag.nullish(),
});
const noteMentionReply = z.looseObject({
	userId: id.nullish(),
	agencyId: id.nullish(),
	agencyUserId: id.nullish(),
	name: text.nullish(),
	deleted: flag.nullish(),
});
const inboxNoteReply = z.looseObject({
	id: id.nullish(),
	contextBlogId: id.nullish(),
	participantScreenName: text.nullish(),
	participantAccountId: id.nullish(),
	provider: text.nullish(),
	userId: id.nullish(),
	agencyId: id.nullish(),
	agencyUserId: id.nullish(),
	userName: text.nullish(),
	created: dateTimeInfoReply.nullish(),
	content: text.nullish(),
	updatedDate: dateTimeInfoReply.nullish(),
	updated: flag.nullish(),
	deletedDate: dateTimeInfoReply.nullish(),
	deleted: flag.nullish(),
	profilePicture: text.nullish(),
	mentions: z.array(noteMentionReply).nullish(),
	mentionId: id.nullish(),
});
const mentionableUserReply = z.looseObject({
	mentionId: id.nullish(),
	userId: id.nullish(),
	agencyId: id.nullish(),
	agencyUserId: id.nullish(),
	label: text.nullish(),
	name: text.nullish(),
	email: text.nullish(),
	profilePicture: text.nullish(),
});
const elementReply = z.looseObject({
	id: id.nullish(),
	owner: participantReply.nullish(),
	link: text.nullish(),
	text: text.nullish(),
	mediaUrls: z.array(text).nullish(),
	commentCount: count.nullish(),
	reactionCount: count.nullish(),
	properties: z.record(z.string(), map).nullish(),
});
const commentReply = z.looseObject({
	parentId: id.nullish(),
	id: id.nullish(),
	creationDate: text.nullish(),
	owner: text.nullish(),
	text: text.nullish(),
	mediaUrl: text.nullish(),
	properties: z.record(z.string(), map).nullish(),
});
const rootCommentReply = z.looseObject({
	element: elementReply.nullish(),
	id: id.nullish(),
	creationDate: text.nullish(),
	owner: text.nullish(),
	text: text.nullish(),
	mediaUrl: text.nullish(),
	properties: z.record(z.string(), map).nullish(),
	comments: z.array(commentReply).nullish(),
});
const postCommentsThreadReply = z.looseObject({
	id: id.nullish(),
	self: text.nullish(),
	provider: text.nullish(),
	status: text.nullish(),
	creationDate: text.nullish(),
	lastUpdateTime: text.nullish(),
	lastReadTime: text.nullish(),
	participants: z.array(participantReply).nullish(),
	root: rootCommentReply.nullish(),
});
const replyReply = z.looseObject({
	comment: text.nullish(),
	updateTime: text.nullish(),
});
const businessLocationReply = z.looseObject({
	id: id.nullish(),
	url: text.nullish(),
	description: text.nullish(),
	properties: z.record(z.string(), map).nullish(),
});
const reviewReply = z.looseObject({
	id: id.nullish(),
	providerId: id.nullish(),
	self: text.nullish(),
	provider: text.nullish(),
	status: text.nullish(),
	creationDate: text.nullish(),
	lastUpdateTime: text.nullish(),
	lastReadTime: text.nullish(),
	participants: z.array(participantReply).nullish(),
	message: text.nullish(),
	stars: count.nullish(),
	reply: replyReply.nullish(),
	element: businessLocationReply.nullish(),
});
const srcReply = z.looseObject({
	original: text.nullish(),
	large: text.nullish(),
	medium: text.nullish(),
	small: text.nullish(),
});
const photoReply = z.looseObject({
	id: id.nullish(),
	width: count.nullish(),
	height: count.nullish(),
	url: text.nullish(),
	photographer: text.nullish(),
	photographerUrl: text.nullish(),
	photographerId: id.nullish(),
	avgColor: text.nullish(),
	src: srcReply.nullish(),
	alt: text.nullish(),
});
const taxDataReply = z.looseObject({
	vatRate: count.nullish(),
	company: text.nullish(),
	country: text.nullish(),
	state: text.nullish(),
	address: text.nullish(),
	vatNumber: text.nullish(),
	addOn: text.nullish(),
});
const onboardingDataReply = z.looseObject({
	required: flag.nullish(),
	finished: flag.nullish(),
	buyerPersona: text.nullish(),
	size: text.nullish(),
	goal: z.array(text).nullish(),
	networks: z.array(text).nullish(),
	phone: text.nullish(),
	partnersOnboardings: z.array(z.record(z.string(), map)).nullish(),
});
const vendastaDataReply = z.looseObject({
	accountId: id.nullish(),
	productNavBarDataUrl: text.nullish(),
});
const userAgencyDataReply = z.looseObject({
	agencyId: id.nullish(),
	isOwner: flag.nullish(),
	teamMemberRoleId: id.nullish(),
	agencyOwnerUserId: id.nullish(),
});
const featureSegmentAssignedReply = z.looseObject({
	name: text.nullish(),
	segmentAssigned: count.nullish(),
});
const userReply = z.looseObject({
	id: id.nullish(),
	userName: text.nullish(),
	role: text.nullish(),
	enabled: flag.nullish(),
	name: text.nullish(),
	lastName: text.nullish(),
	mail: text.nullish(),
	phone: text.nullish(),
	language: text.nullish(),
	timezone: text.nullish(),
	accountLogo: text.nullish(),
	headerLogo: text.nullish(),
	profilePicture: text.nullish(),
	btCustomerId: id.nullish(),
	stripeCustomerId: id.nullish(),
	taxData: taxDataReply.nullish(),
	affiliated: flag.nullish(),
	whiteLabel: flag.nullish(),
	academic: flag.nullish(),
	beta: flag.nullish(),
	sendToAlternativeEmail: flag.nullish(),
	alternativeEmail: text.nullish(),
	billEmails: z.array(text).nullish(),
	marketingNotifications: flag.nullish(),
	token: text.nullish(),
	created: dateTimeInfoReply.nullish(),
	deleted: dateTimeInfoReply.nullish(),
	isDeleted: flag.nullish(),
	locked: flag.nullish(),
	changePasswordRequired: flag.nullish(),
	onboarding: onboardingDataReply.nullish(),
	activeBrands: count.nullish(),
	registeredFromTkAppCenter: flag.nullish(),
	firstDayOfTheWeek: count.nullish(),
	whiteLabelIntegrator: flag.nullish(),
	requiresEmailAddress: flag.nullish(),
	vendastaSettings: vendastaDataReply.nullish(),
	crispWorkspaceId: id.nullish(),
	crispTokenId: id.nullish(),
	agencyCKId: id.nullish(),
	integratedIn: text.nullish(),
	accountManagerMail: text.nullish(),
	passwordExpirationDate: dateTimeInfoReply.nullish(),
	blogId: id.nullish(),
	customBrandMail: text.nullish(),
	brandLabel: text.nullish(),
	userAgencyData: userAgencyDataReply.nullish(),
	featureSegmentAssigned: z.array(featureSegmentAssignedReply).nullish(),
	internalTag: text.nullish(),
	hasPassword: flag.nullish(),
	appleEmailForwardingDisabled: flag.nullish(),
	newsletters: flag.nullish(),
});
const videoFileReply = z.looseObject({
	id: id.nullish(),
	quality: text.nullish(),
	fileType: text.nullish(),
	width: count.nullish(),
	height: count.nullish(),
	fps: count.nullish(),
	link: text.nullish(),
});
const videoReply = z.looseObject({
	id: id.nullish(),
	width: count.nullish(),
	height: count.nullish(),
	url: text.nullish(),
	image: text.nullish(),
	duration: count.nullish(),
	user: userReply.nullish(),
	videoFiles: z.array(videoFileReply).nullish(),
});
const notificationActorReply = z.looseObject({
	name: text.nullish(),
	regularUserId: id.nullish(),
	agencyId: id.nullish(),
	agencyUserId: id.nullish(),
});
const notificationFeedItemReply = z.looseObject({
	id: id.nullish(),
	eventType: text.nullish(),
	text: text.nullish(),
	link: text.nullish(),
	read: flag.nullish(),
	actor: notificationActorReply.nullish(),
	createdAt: dateTimeInfoReply.nullish(),
	network: text.nullish(),
	noteText: text.nullish(),
	scheduledDate: text.nullish(),
	accountName: text.nullish(),
	networks: z.array(text).nullish(),
	prompt: text.nullish(),
	postsCount: count.nullish(),
	errorMessage: text.nullish(),
	brandNames: z.array(text).nullish(),
	failedNetworks: z.array(text).nullish(),
	summary: text.nullish(),
});
const pageDtoNotificationFeedItemReply = z.looseObject({
	elements: z.array(notificationFeedItemReply).nullish(),
	pageNumber: count.nullish(),
	pageSize: count.nullish(),
	totalElements: count.nullish(),
});
const notificationFeedPageReply = z.looseObject({
	page: pageDtoNotificationFeedItemReply.nullish(),
	unreadCount: count.nullish(),
});
const markAllNotificationsResponseReply = z.looseObject({
	updatedCount: count.nullish(),
	unreadCount: count.nullish(),
});
const unreadCountReply = z.looseObject({ count: count.nullish() });
const notificationReadResponseReply = z.looseObject({
	notificationId: id.nullish(),
	unreadCount: count.nullish(),
});
const organizationOwnerReply = z.looseObject({
	name: text.nullish(),
	profilePicture: text.nullish(),
});
const organizationOwnerPlanReply = z.looseObject({
	maxBrands: count.nullish(),
	brandCount: count.nullish(),
});
const accessibleOrganizationReply = z.looseObject({
	id: id.nullish(),
	ownerId: id.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	isOwner: flag.nullish(),
	hasAgency: flag.nullish(),
	agencyId: id.nullish(),
	role: brandRoleReply.nullish(),
	owner: organizationOwnerReply.nullish(),
	ownerPlan: organizationOwnerPlanReply.nullish(),
});
const organizationBrandReply = z.looseObject({
	id: id.nullish(),
	label: text.nullish(),
	image: text.nullish(),
	connectedNetworks: z.array(text).nullish(),
});
const performanceDashboardNetworkReply = z.looseObject({
	network: text.nullish(),
	connected: flag.nullish(),
	connectionName: text.nullish(),
});
const dashboardConfigReply = z.looseObject({
	logo: text.nullish(),
	defaultLogo: flag.nullish(),
});
const performanceDashboardGoalReply = z.looseObject({
	goal: count.nullish(),
	currentValue: count.nullish(),
	byNetwork: z.record(z.string(), count).nullish(),
});
const performanceDashboardSyncChangesReply = z.looseObject({
	postsAdded: count.nullish(),
	postsRemoved: count.nullish(),
	campaignsAdded: count.nullish(),
	campaignsRemoved: count.nullish(),
});
const performanceDashboardReply = z.looseObject({
	id: id.nullish(),
	brandId: id.nullish(),
	creatorUserId: id.nullish(),
	title: text.nullish(),
	description: text.nullish(),
	status: text.nullish(),
	lastSyncDate: dateTimeInfoReply.nullish(),
	createdAt: dateTimeInfoReply.nullish(),
	updatedAt: dateTimeInfoReply.nullish(),
	from: dateTimeInfoReply.nullish(),
	to: dateTimeInfoReply.nullish(),
	networks: z.array(performanceDashboardNetworkReply).nullish(),
	contentCount: count.nullish(),
	dashboardConfig: dashboardConfigReply.nullish(),
	locked: flag.nullish(),
	viewsGoal: performanceDashboardGoalReply.nullish(),
	interactionsGoal: performanceDashboardGoalReply.nullish(),
	clicksGoal: performanceDashboardGoalReply.nullish(),
	contentSource: text.nullish(),
	tagIds: z.array(id).nullish(),
	tagMatch: text.nullish(),
	rollingDays: count.nullish(),
	lastSyncChanges: performanceDashboardSyncChangesReply.nullish(),
});
const performanceDashboardTagContentCountReply = z.looseObject({
	publishedCount: count.nullish(),
	plannedCount: count.nullish(),
	adsCount: count.nullish(),
});
const performanceDashboardMetricsReply = z.looseObject({
	network: text.nullish(),
	date: dateTimeInfoReply.nullish(),
	type: text.nullish(),
	metricName: text.nullish(),
	value: count.nullish(),
});
const performanceDashboardNetworkAggregateReply = z.looseObject({
	network: text.nullish(),
	metricName: text.nullish(),
	value: count.nullish(),
});
const performanceDashboardAnalyticsResponseReply = z.looseObject({
	postMetrics: z.array(performanceDashboardMetricsReply).nullish(),
	networkAggregates: z
		.array(performanceDashboardNetworkAggregateReply)
		.nullish(),
});
const performanceDashboardLinkInfoReply = z.looseObject({
	link: text.nullish(),
	createdAt: dateTimeInfoReply.nullish(),
});
const performanceDashboardContentItemReply = z.looseObject({
	id: id.nullish(),
	network: text.nullish(),
	text: text.nullish(),
	link: text.nullish(),
	picture: text.nullish(),
	publicationDate: dateTimeInfoReply.nullish(),
	type: text.nullish(),
	status: text.nullish(),
	isCollaborative: flag.nullish(),
	collaborativeOwnerUsername: text.nullish(),
	brandTags: z.array(brandTagReply).nullish(),
});
const performanceDashboardCampaignReply = z.looseObject({
	advertiserId: id.nullish(),
	network: text.nullish(),
	campaignId: id.nullish(),
	name: text.nullish(),
	objective: text.nullish(),
	created: dateTimeInfoReply.nullish(),
	updated: dateTimeInfoReply.nullish(),
});
const performanceDashboardSocialContentReply = z.looseObject({
	contentItems: z.array(performanceDashboardContentItemReply).nullish(),
	campaigns: z.array(performanceDashboardCampaignReply).nullish(),
});
const performanceDashboardBestPostReply = z.looseObject({
	contentId: id.nullish(),
	network: text.nullish(),
	type: text.nullish(),
	thumbnail: text.nullish(),
	caption: text.nullish(),
	link: text.nullish(),
	publicationDate: dateTimeInfoReply.nullish(),
	impressions: count.nullish(),
	interactions: count.nullish(),
	improvementPercentage: count.nullish(),
	networkDisplayName: text.nullish(),
	networkImageUrl: text.nullish(),
	collaborativeOwnerUsername: text.nullish(),
	isCollaborative: flag.nullish(),
});
const performanceDashboardBestPostsResponseReply = z.looseObject({
	bestPosts: z.array(performanceDashboardBestPostReply).nullish(),
	metric: text.nullish(),
	averageMetricValue: count.nullish(),
});
const performanceDashboardNetworkBestPostsReply = z.looseObject({
	network: text.nullish(),
	networkDisplayName: text.nullish(),
	networkImageUrl: text.nullish(),
	averageImpressions: count.nullish(),
	averageInteractions: count.nullish(),
	topPostsByImpressions: z.array(performanceDashboardBestPostReply).nullish(),
	topPostsByInteractions: z.array(performanceDashboardBestPostReply).nullish(),
});
const performanceDashboardBestPostsPerNetworkResponseReply = z.looseObject({
	networks: z.array(performanceDashboardNetworkBestPostsReply).nullish(),
});
const performanceDashboardCategorizationProgressReply = z.looseObject({
	status: text.nullish(),
	processed: count.nullish(),
	total: count.nullish(),
	added: count.nullish(),
});
const performanceDashboardContentIndexReply = z.looseObject({
	contentDate: dateTimeInfoReply.nullish(),
	network: text.nullish(),
	type: text.nullish(),
	contentId: id.nullish(),
	status: text.nullish(),
	collaborativeOwnerUsername: text.nullish(),
	isCollaborative: flag.nullish(),
});
const performanceDashboardCampaignIndexReply = z.looseObject({
	advertiserId: id.nullish(),
	network: text.nullish(),
	type: text.nullish(),
	campaignId: id.nullish(),
});
const performanceDashboardSocialContentIndexReply = z.looseObject({
	contentItems: z.array(performanceDashboardContentIndexReply).nullish(),
	campaigns: z.array(performanceDashboardCampaignIndexReply).nullish(),
});
const insightBlockReply = z.looseObject({ text: text.nullish() });
const insightSectionReply = z.looseObject({
	generationStatus: text.nullish(),
	content: z.array(insightBlockReply).nullish(),
});
const insightsContentReply = z.looseObject({
	language: text.nullish(),
	executiveSummary: insightSectionReply.nullish(),
	organicNetworks: z.record(z.string(), insightSectionReply).nullish(),
	adsPlatforms: z.record(z.string(), insightSectionReply).nullish(),
	bestPosts: insightSectionReply.nullish(),
});
const performanceDashboardInsightsResponseReply = z.looseObject({
	dashboardId: id.nullish(),
	status: text.nullish(),
	startedAt: dateTimeInfoReply.nullish(),
	finishedAt: dateTimeInfoReply.nullish(),
	errorMessage: text.nullish(),
	content: insightsContentReply.nullish(),
});
const performanceDashboardPlannedContentCountReply = z.looseObject({
	planned: count.nullish(),
	draft: count.nullish(),
	pendingReview: count.nullish(),
	rejected: count.nullish(),
});
const studioPeriodReply = z.looseObject({
	from: text.nullish(),
	to: text.nullish(),
});
const brandReply = z.looseObject({
	blogId: id.nullish(),
	name: text.nullish(),
	logo: text.nullish(),
});
const failedAgentReply = z.looseObject({
	taskIndex: count.nullish(),
	agentName: text.nullish(),
	errorType: text.nullish(),
});
const studioResponseReply = z.looseObject({
	id: id.nullish(),
	content: text.nullish(),
	status: text.nullish(),
	errorMessage: text.nullish(),
	errorType: text.nullish(),
	prompt: text.nullish(),
	versionCreatedAt: dateTimeInfoReply.nullish(),
	studioCreatedAt: dateTimeInfoReply.nullish(),
	studioId: id.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	period: text.nullish(),
	mainPeriod: studioPeriodReply.nullish(),
	comparisonPeriod: studioPeriodReply.nullish(),
	networks: z.array(text).nullish(),
	brands: z.array(brandReply).nullish(),
	accessBlockedReason: text.nullish(),
	totalVersions: count.nullish(),
	customLogoUrl: text.nullish(),
	sharedLink: text.nullish(),
	selected: flag.nullish(),
	hasManualEdits: flag.nullish(),
	totalAgents: count.nullish(),
	failedAgents: count.nullish(),
	failedAgentDetails: z.array(failedAgentReply).nullish(),
	shownVersionState: text.nullish(),
	metrifactCreatedAt: dateTimeInfoReply.nullish(),
	metrifactId: id.nullish(),
});
const studioLinkInfoReply = z.looseObject({
	link: text.nullish(),
	createdAt: dateTimeInfoReply.nullish(),
});
const bestTimesByHourReply = z.looseObject({
	hourOfDay: count.nullish(),
	value: count.nullish(),
});
const bestTimesReply = z.looseObject({
	dayOfWeek: count.nullish(),
	bestTimesByHour: z.array(bestTimesByHourReply).nullish(),
});
const boardOwnerReply = z.looseObject({ username: text.nullish() });
const boardReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	owner: boardOwnerReply.nullish(),
	privacy: text.nullish(),
});
const icsCalendarResponseDataReply = z.looseObject({
	id: id.nullish(),
	url: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	publicCalendar: flag.nullish(),
	language: text.nullish(),
	type: text.nullish(),
});
const twoListWithCalendarDtoUserSCalendarsAndBlogSCalendarsReply =
	z.looseObject({
		userCalendars: z.array(icsCalendarResponseDataReply).nullish(),
		blogCalendars: z.array(icsCalendarResponseDataReply).nullish(),
	});
const dailyFrecuencyReply = z.looseObject({
	dayOfWeek: text.nullish(),
	position: count.nullish(),
});
const repeatFrequencyReply = z.looseObject({
	repeatPattern: text.nullish(),
	frequency: text.nullish(),
	daysOfWeek: z.array(dailyFrecuencyReply).nullish(),
	daysOfMoth: z.array(count).nullish(),
	interval: count.nullish(),
	repeatCount: count.nullish(),
	until: text.nullish(),
});
const eventReply = z.looseObject({
	name: text.nullish(),
	description: text.nullish(),
	eventInit: text.nullish(),
	eventEnd: text.nullish(),
	repeatEvent: flag.nullish(),
	repeat: repeatFrequencyReply.nullish(),
	dailyEvent: flag.nullish(),
	uid: text.nullish(),
});
const calendarReply = z.looseObject({
	id: id.nullish(),
	url: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	publicCalendar: flag.nullish(),
	timeZone: text.nullish(),
	language: text.nullish(),
	type: text.nullish(),
	events: z.array(eventReply).nullish(),
});
const facebookRecommendedAudioReply = z.looseObject({
	title: text.nullish(),
	artist: text.nullish(),
	displayImageUri: text.nullish(),
});
const igcatalogReply = z.looseObject({
	catalogId: id.nullish(),
	catalogName: text.nullish(),
	shopName: text.nullish(),
	productCount: count.nullish(),
});
const instagramAudioItemReply = z.looseObject({
	audioId: id.nullish(),
	audioType: text.nullish(),
	title: text.nullish(),
	durationMs: count.nullish(),
	downloadUrl: text.nullish(),
	coverArtworkUrl: text.nullish(),
	displayArtist: text.nullish(),
	igUsername: text.nullish(),
});
const instagramAudioSearchResultReply = z.looseObject({
	music: z.array(instagramAudioItemReply).nullish(),
	originalSound: z.array(instagramAudioItemReply).nullish(),
	musicNextCursor: text.nullish(),
	originalSoundNextCursor: text.nullish(),
});
const linkedinMentionSuggestionReply = z.looseObject({
	id: id.nullish(),
	type: text.nullish(),
	name: text.nullish(),
	picture: text.nullish(),
	url: text.nullish(),
});
const productVariantReply = z.looseObject({
	productId: id.nullish(),
	variantName: text.nullish(),
});
const igcatalogProductReply = z.looseObject({
	productId: id.nullish(),
	merchantId: id.nullish(),
	productName: text.nullish(),
	imageUrl: text.nullish(),
	retailerId: id.nullish(),
	reviewStatus: text.nullish(),
	isCheckoutFlow: flag.nullish(),
	productVariants: z.array(productVariantReply).nullish(),
});
const tikTokCreatorInfoReply = z.looseObject({
	creatorAvatarUrl: text.nullish(),
	creatorUsername: text.nullish(),
	creatorNickname: text.nullish(),
	privacyLevelOptions: z.array(text).nullish(),
	commentDisabled: flag.nullish(),
	duetDisabled: flag.nullish(),
	stitchDisabled: flag.nullish(),
	maxVideoPostDurationSec: count.nullish(),
});
const tikTokTrendingTrackReply = z.looseObject({
	commercialMusicId: id.nullish(),
	commercialMusicName: text.nullish(),
	duration: count.nullish(),
	thumbnailUrl: text.nullish(),
	artist: text.nullish(),
	previewUrl: text.nullish(),
	genres: z.array(text).nullish(),
	rankPosition: text.nullish(),
});
const youtubeVideoCategoryReply = z.looseObject({
	key: text.nullish(),
	label: text.nullish(),
});
const youtubePlaylistReply = z.looseObject({
	id: id.nullish(),
	title: text.nullish(),
});
const schedulerCountersReply = z.looseObject({
	monthPublishedPostsByUser: count.nullish(),
	monthPublishedPostsByBrand: count.nullish(),
	last24HoursPublishedYoutubePostsByBrand: count.nullish(),
	aiCopiesAttemptsUsedThisMonth: count.nullish(),
	aiSpentCreditsThisMonth: count.nullish(),
});
const smartlinkDataReply = z.looseObject({
	targetUrl: text.nullish(),
	ids: z.array(id).nullish(),
});
const libraryPostCommonConfigurationReply = z.looseObject({
	content: text.nullish(),
	firstCommentText: text.nullish(),
	publishMode: text.nullish(),
	smartlinkData: smartlinkDataReply.nullish(),
});
const libraryPostMediaReply = z.looseObject({
	id: id.nullish(),
	position: count.nullish(),
	url: text.nullish(),
	altText: text.nullish(),
	videoCoverMilliseconds: count.nullish(),
	videoThumbnailUrl: text.nullish(),
});
const scheduledPostTwitterPollOptionReply = z.looseObject({
	text: text.nullish(),
});
const scheduledPostTwitterPollSettingsReply = z.looseObject({
	durationMinutes: count.nullish(),
});
const scheduledPostTwitterPollReply = z.looseObject({
	options: z.array(scheduledPostTwitterPollOptionReply).nullish(),
	settings: scheduledPostTwitterPollSettingsReply.nullish(),
});
const twitterConfigurationReply = z.looseObject({
	enabled: flag.nullish(),
	tags: z.array(text).nullish(),
	replySettings: text.nullish(),
	type: text.nullish(),
	poll: scheduledPostTwitterPollReply.nullish(),
});
const libraryPostLocationCoordinatesReply = z.looseObject({
	city: text.nullish(),
	country: text.nullish(),
	state: text.nullish(),
	street: text.nullish(),
	zip: text.nullish(),
	latitude: count.nullish(),
	longitude: count.nullish(),
});
const libraryPostLocationReply = z.looseObject({
	name: text.nullish(),
	link: text.nullish(),
	id: id.nullish(),
	locationCoordinates: libraryPostLocationCoordinatesReply.nullish(),
});
const facebookConfigurationReply = z.looseObject({
	enabled: flag.nullish(),
	boostBudget: count.nullish(),
	boostPayer: text.nullish(),
	boostBeneficiary: text.nullish(),
	location: libraryPostLocationReply.nullish(),
	type: text.nullish(),
	reelTitle: text.nullish(),
});
const libraryPostPeopleTagReply = z.looseObject({
	username: text.nullish(),
	x: count.nullish(),
	y: count.nullish(),
});
const libraryPostProductTagReply = z.looseObject({
	productName: text.nullish(),
	productId: id.nullish(),
	x: count.nullish(),
	y: count.nullish(),
	catalogId: id.nullish(),
	position: count.nullish(),
});
const instagramCollaboratorTagReply = z.looseObject({
	username: text.nullish(),
	deleted: flag.nullish(),
});
const instagramAudioConfigurationReply = z.looseObject({
	audioId: id.nullish(),
	audioType: text.nullish(),
	title: text.nullish(),
	displayArtist: text.nullish(),
	igUsername: text.nullish(),
	coverArtworkUrl: text.nullish(),
	durationMs: count.nullish(),
	audioVolume: count.nullish(),
	videoVolume: count.nullish(),
});
const instagramConfigurationReply = z.looseObject({
	enabled: flag.nullish(),
	carouselTags: z
		.record(z.string(), z.array(libraryPostPeopleTagReply))
		.nullish(),
	carouselProductTags: z
		.record(z.string(), z.array(libraryPostProductTagReply))
		.nullish(),
	type: text.nullish(),
	showReelOnFeed: flag.nullish(),
	isAiGenerated: flag.nullish(),
	isPaidPartnership: flag.nullish(),
	paidPartnershipBrands: z.array(text).nullish(),
	boostBudget: count.nullish(),
	boostPayer: text.nullish(),
	boostBeneficiary: text.nullish(),
	location: libraryPostLocationReply.nullish(),
	reelAudioName: text.nullish(),
	collaborators: z.array(instagramCollaboratorTagReply).nullish(),
	shareTrialAutomatically: flag.nullish(),
	audioConfiguration: instagramAudioConfigurationReply.nullish(),
});
const threadsConfigurationReply = z.looseObject({
	enabled: flag.nullish(),
	allowedCountryCodes: z.array(text).nullish(),
	replyControl: text.nullish(),
	type: text.nullish(),
	shareAsInstagramStory: flag.nullish(),
	instagramStoryTheme: text.nullish(),
	isSpoiler: flag.nullish(),
	isAiGenerated: flag.nullish(),
});
const linkedinOptionReply = z.looseObject({ text: text.nullish() });
const linkedinSettingsReply = z.looseObject({ duration: text.nullish() });
const linkedinPollReply = z.looseObject({
	question: text.nullish(),
	options: z.array(linkedinOptionReply).nullish(),
	settings: linkedinSettingsReply.nullish(),
});
const linkedinConfigurationReply = z.looseObject({
	enabled: flag.nullish(),
	documentTitle: text.nullish(),
	publishImagesAsPDF: flag.nullish(),
	previewIncluded: flag.nullish(),
	type: text.nullish(),
	poll: linkedinPollReply.nullish(),
});
const pinterestConfigurationReply = z.looseObject({
	enabled: flag.nullish(),
	boardId: id.nullish(),
	pinTitle: text.nullish(),
	pinLink: text.nullish(),
	pinNewFormat: flag.nullish(),
	isAiGenerated: flag.nullish(),
	isAiGeneratedPerson: flag.nullish(),
});
const tikTokTrackReply = z.looseObject({
	musicId: id.nullish(),
	title: text.nullish(),
	author: text.nullish(),
	previewUrl: text.nullish(),
	thumbnailUrl: text.nullish(),
	soundVolume: count.nullish(),
	originalVolume: count.nullish(),
	startMillis: count.nullish(),
	endMillis: count.nullish(),
});
const tikTokConfigurationReply = z.looseObject({
	enabled: flag.nullish(),
	disableComment: flag.nullish(),
	disableDuet: flag.nullish(),
	disableStitch: flag.nullish(),
	privacyOption: text.nullish(),
	commercialContentThirdParty: flag.nullish(),
	commercialContentOwnBrand: flag.nullish(),
	title: text.nullish(),
	autoAddMusic: flag.nullish(),
	photoCoverIndex: count.nullish(),
	music: tikTokTrackReply.nullish(),
	isAigc: flag.nullish(),
});
const youtubeConfigurationReply = z.looseObject({
	enabled: flag.nullish(),
	title: text.nullish(),
	type: text.nullish(),
	privacy: text.nullish(),
	tags: z.array(text).nullish(),
	category: text.nullish(),
	madeForKids: flag.nullish(),
	playlistId: id.nullish(),
	isAiGeneratedContent: flag.nullish(),
	notifySubscribers: flag.nullish(),
});
const gbpConfigurationReply = z.looseObject({
	enabled: flag.nullish(),
	type: text.nullish(),
});
const blueskyConfigurationReply = z.looseObject({
	enabled: flag.nullish(),
	postLanguages: z.array(text).nullish(),
});
const libraryPostNoteReply = z.looseObject({
	id: id.nullish(),
	libraryPostId: id.nullish(),
	userId: id.nullish(),
	agencyId: id.nullish(),
	agencyUserId: id.nullish(),
	userName: text.nullish(),
	created: dateTimeInfoReply.nullish(),
	content: text.nullish(),
	updatedDate: dateTimeInfoReply.nullish(),
	updated: flag.nullish(),
	deleted: flag.nullish(),
	profilePicture: text.nullish(),
	mentions: z.array(noteMentionReply).nullish(),
	mentionId: id.nullish(),
});
const libraryPostAssigneeReply = z.looseObject({
	label: text.nullish(),
	userId: id.nullish(),
	agencyId: id.nullish(),
	agencyUserId: id.nullish(),
	name: text.nullish(),
	deleted: flag.nullish(),
	hasBrandAccess: flag.nullish(),
	profilePicture: text.nullish(),
});
const libraryPostStateReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	color: text.nullish(),
	position: count.nullish(),
});
const libraryPostReply = z.looseObject({
	id: id.nullish(),
	creationDate: dateTimeInfoReply.nullish(),
	updatedDate: dateTimeInfoReply.nullish(),
	shortener: flag.nullish(),
	draft: flag.nullish(),
	commonData: libraryPostCommonConfigurationReply.nullish(),
	media: z.array(libraryPostMediaReply).nullish(),
	saveExternalMediaFiles: flag.nullish(),
	parentId: id.nullish(),
	twitterData: twitterConfigurationReply.nullish(),
	facebookData: facebookConfigurationReply.nullish(),
	instagramData: instagramConfigurationReply.nullish(),
	threadsData: threadsConfigurationReply.nullish(),
	linkedinData: linkedinConfigurationReply.nullish(),
	pinterestData: pinterestConfigurationReply.nullish(),
	tiktokData: tikTokConfigurationReply.nullish(),
	youtubeData: youtubeConfigurationReply.nullish(),
	gbpData: gbpConfigurationReply.nullish(),
	blueskyData: blueskyConfigurationReply.nullish(),
	descendants: z.array(open).nullish(),
	notes: z.array(libraryPostNoteReply).nullish(),
	hasNotReadNotes: flag.nullish(),
	tags: text.nullish(),
	performanceDashboardIds: z.array(id).nullish(),
	assignee: libraryPostAssigneeReply.nullish(),
	state: libraryPostStateReply.nullish(),
	brandTags: z.array(brandTagReply).nullish(),
	brandTagIds: z.array(id).nullish(),
});
const libraryPostAssignableUserReply = z.looseObject({
	label: text.nullish(),
	userId: id.nullish(),
	agencyId: id.nullish(),
	agencyUserId: id.nullish(),
	name: text.nullish(),
	email: text.nullish(),
	profilePicture: text.nullish(),
});
const libraryPostBrandTagsReply = z.looseObject({
	postId: id.nullish(),
	tags: z.array(brandTagReply).nullish(),
});
const libraryPostBrandTagFailureReply = z.looseObject({
	postId: id.nullish(),
	reason: text.nullish(),
	tags: z.array(brandTagReply).nullish(),
});
const modifyLibraryPostBrandTagsResultReply = z.looseObject({
	succeeded: z.array(libraryPostBrandTagsReply).nullish(),
	failures: z.array(libraryPostBrandTagFailureReply).nullish(),
});
const libraryPostBulkStateFailureReply = z.looseObject({
	postId: id.nullish(),
	reason: text.nullish(),
});
const bulkUpdateLibraryPostStateResultReply = z.looseObject({
	succeeded: z.array(libraryPostReply).nullish(),
	failures: z.array(libraryPostBulkStateFailureReply).nullish(),
});
const libraryPostEventReply = z.looseObject({
	id: id.nullish(),
	postId: id.nullish(),
	userId: id.nullish(),
	agencyId: id.nullish(),
	agencyUserId: id.nullish(),
	userName: text.nullish(),
	type: text.nullish(),
	version: count.nullish(),
	date: dateTimeInfoReply.nullish(),
	metadata: map.nullish(),
	profilePicture: text.nullish(),
});
const providerStatusReply = z.looseObject({
	network: text.nullish(),
	id: id.nullish(),
	status: text.nullish(),
	publicUrl: text.nullish(),
	detailedStatus: text.nullish(),
});
const scheduledPostLocationCoordinatesReply = z.looseObject({
	city: text.nullish(),
	country: text.nullish(),
	state: text.nullish(),
	street: text.nullish(),
	zip: text.nullish(),
	latitude: count.nullish(),
	longitude: count.nullish(),
});
const scheduledPostLocationReply = z.looseObject({
	name: text.nullish(),
	link: text.nullish(),
	id: id.nullish(),
	location: scheduledPostLocationCoordinatesReply.nullish(),
	deleted: flag.nullish(),
});
const scheduledPostImageTagReply = z.looseObject({
	username: text.nullish(),
	x: count.nullish(),
	y: count.nullish(),
	deleted: flag.nullish(),
});
const scheduledPostTwitterDataReply = z.looseObject({
	tags: z.array(scheduledPostImageTagReply).nullish(),
	replySettings: text.nullish(),
	type: text.nullish(),
	poll: scheduledPostTwitterPollReply.nullish(),
	isPollChild: flag.nullish(),
});
const scheduledPostFacebookDataReply = z.looseObject({
	boost: count.nullish(),
	boostPayer: text.nullish(),
	boostBeneficiary: text.nullish(),
	type: text.nullish(),
	title: text.nullish(),
});
const scheduledPostSmartLinkDataReply = z.looseObject({
	targetUrl: text.nullish(),
	ids: z.array(id).nullish(),
});
const scheduledPostProductTagReply = z.looseObject({
	productName: text.nullish(),
	productId: id.nullish(),
	x: count.nullish(),
	y: count.nullish(),
	catalogId: id.nullish(),
});
const scheduledPostInstagramAudioConfigurationReply = z.looseObject({
	audioId: id.nullish(),
	audioType: text.nullish(),
	title: text.nullish(),
	displayArtist: text.nullish(),
	igUsername: text.nullish(),
	coverArtworkUrl: text.nullish(),
	durationMs: count.nullish(),
	audioVolume: count.nullish(),
	videoVolume: count.nullish(),
});
const scheduledPostInstagramDataReply = z.looseObject({
	autoPublish: flag.nullish(),
	tags: z.array(scheduledPostImageTagReply).nullish(),
	productTags: z.array(scheduledPostProductTagReply).nullish(),
	carouselTags: z
		.record(z.string(), z.array(scheduledPostImageTagReply))
		.nullish(),
	carouselProductTags: z
		.record(z.string(), z.array(scheduledPostProductTagReply))
		.nullish(),
	type: text.nullish(),
	showReelOnFeed: flag.nullish(),
	isAiGenerated: flag.nullish(),
	isPaidPartnership: flag.nullish(),
	paidPartnershipBrands: z.array(text).nullish(),
	boost: count.nullish(),
	boostPayer: text.nullish(),
	boostBeneficiary: text.nullish(),
	audioName: text.nullish(),
	audioConfiguration: scheduledPostInstagramAudioConfigurationReply.nullish(),
	collaborators: z.array(instagramCollaboratorTagReply).nullish(),
	shareTrialAutomatically: flag.nullish(),
});
const scheduledPostPinterestDataReply = z.looseObject({
	boardId: id.nullish(),
	pinTitle: text.nullish(),
	pinLink: text.nullish(),
	pinNewFormat: flag.nullish(),
	isAiGenerated: flag.nullish(),
	isAiGeneratedPerson: flag.nullish(),
});
const scheduledPostYoutubeDataReply = z.looseObject({
	title: text.nullish(),
	type: text.nullish(),
	privacy: text.nullish(),
	tags: z.array(text).nullish(),
	category: text.nullish(),
	playlistId: id.nullish(),
	madeForKids: flag.nullish(),
	isAiGeneratedContent: flag.nullish(),
	notifySubscribers: flag.nullish(),
});
const scheduledPostTikTokTrackReply = z.looseObject({
	musicId: id.nullish(),
	title: text.nullish(),
	author: text.nullish(),
	previewUrl: text.nullish(),
	thumbnailUrl: text.nullish(),
	soundVolume: count.nullish(),
	originalVolume: count.nullish(),
	startMillis: count.nullish(),
	endMillis: count.nullish(),
});
const scheduledPostTikTokArticleLinkReply = z.looseObject({
	url: text.nullish(),
	title: text.nullish(),
});
const scheduledPostTikTokDataReply = z.looseObject({
	disableComment: flag.nullish(),
	disableDuet: flag.nullish(),
	disableStitch: flag.nullish(),
	privacyOption: text.nullish(),
	commercialContentThirdParty: flag.nullish(),
	commercialContentOwnBrand: flag.nullish(),
	title: text.nullish(),
	autoAddMusic: flag.nullish(),
	photoCoverIndex: count.nullish(),
	music: scheduledPostTikTokTrackReply.nullish(),
	articleLink: scheduledPostTikTokArticleLinkReply.nullish(),
	isAigc: flag.nullish(),
});
const scheduledPostLinkedinPollOptionReply = z.looseObject({
	text: text.nullish(),
});
const scheduledPostLinkedinPollSettingsReply = z.looseObject({
	duration: text.nullish(),
});
const scheduledPostLinkedinPollReply = z.looseObject({
	question: text.nullish(),
	options: z.array(scheduledPostLinkedinPollOptionReply).nullish(),
	settings: scheduledPostLinkedinPollSettingsReply.nullish(),
});
const scheduledPostLinkedinDataReply = z.looseObject({
	documentTitle: text.nullish(),
	publishImagesAsPDF: flag.nullish(),
	previewIncluded: flag.nullish(),
	type: text.nullish(),
	poll: scheduledPostLinkedinPollReply.nullish(),
});
const scheduledPostAutolistDataReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
});
const scheduledPostGmbDataReply = z.looseObject({ type: text.nullish() });
const scheduledPostNoteReply = z.looseObject({
	id: id.nullish(),
	postId: id.nullish(),
	userId: id.nullish(),
	agencyId: id.nullish(),
	userName: text.nullish(),
	created: dateTimeInfoReply.nullish(),
	content: text.nullish(),
	updatedDate: dateTimeInfoReply.nullish(),
	updated: flag.nullish(),
	deletedDate: dateTimeInfoReply.nullish(),
	deleted: flag.nullish(),
	profilePicture: text.nullish(),
	mentions: z.array(noteMentionReply).nullish(),
	mentionId: id.nullish(),
});
const scheduledPostApprovalEventReply = z.looseObject({
	postUuid: text.nullish(),
	postId: id.nullish(),
	reviewerId: id.nullish(),
	reviewerAgencyId: id.nullish(),
	reviewerAgencyUserId: id.nullish(),
	reviewerMail: text.nullish(),
	reviewerPortalPublicId: id.nullish(),
	status: text.nullish(),
	updatedDate: dateTimeInfoReply.nullish(),
	deletedDate: dateTimeInfoReply.nullish(),
	deleted: flag.nullish(),
	label: text.nullish(),
	reviewerName: text.nullish(),
});
const scheduledPostApprovalDataReply = z.looseObject({
	approvalStatus: text.nullish(),
	approvalCriteria: text.nullish(),
	approvalEvents: z.array(scheduledPostApprovalEventReply).nullish(),
	sendMailToReviewers: flag.nullish(),
	saveData: flag.nullish(),
	anonymousReviewerLanguage: text.nullish(),
});
const scheduledPostThreadsDataReply = z.looseObject({
	allowedCountryCodes: z.array(text).nullish(),
	isSpoiler: flag.nullish(),
	replyControl: text.nullish(),
	type: text.nullish(),
	shareAsInstagramStory: flag.nullish(),
	instagramStoryTheme: text.nullish(),
	isAiGenerated: flag.nullish(),
});
const scheduledPostBlueskyDataReply = z.looseObject({
	postLanguages: z.array(text).nullish(),
});
const scheduledPostReply = z.looseObject({
	id: id.nullish(),
	publicationDate: dateTimeInfoReply.nullish(),
	creationDate: dateTimeInfoReply.nullish(),
	text: text.nullish(),
	firstCommentText: text.nullish(),
	providers: z.array(providerStatusReply).nullish(),
	media: z.array(text).nullish(),
	autoPublish: flag.nullish(),
	saveExternalMediaFiles: flag.nullish(),
	mediaAltText: z.array(text).nullish(),
	shortener: flag.nullish(),
	draft: flag.nullish(),
	location: scheduledPostLocationReply.nullish(),
	videoCoverMilliseconds: count.nullish(),
	videoThumbnailUrl: text.nullish(),
	parentId: id.nullish(),
	twitterData: scheduledPostTwitterDataReply.nullish(),
	facebookData: scheduledPostFacebookDataReply.nullish(),
	smartLinkData: scheduledPostSmartLinkDataReply.nullish(),
	instagramData: scheduledPostInstagramDataReply.nullish(),
	pinterestData: scheduledPostPinterestDataReply.nullish(),
	youtubeData: scheduledPostYoutubeDataReply.nullish(),
	tiktokData: scheduledPostTikTokDataReply.nullish(),
	linkedinData: scheduledPostLinkedinDataReply.nullish(),
	autolistData: scheduledPostAutolistDataReply.nullish(),
	brandName: text.nullish(),
	targetBrandId: id.nullish(),
	gmbData: scheduledPostGmbDataReply.nullish(),
	descendants: z.array(open).nullish(),
	notes: z.array(scheduledPostNoteReply).nullish(),
	hasNotReadNotes: flag.nullish(),
	uuid: text.nullish(),
	copiedFrom: text.nullish(),
	creatorUserMail: text.nullish(),
	creatorUserId: id.nullish(),
	creatorAgencyUserMail: text.nullish(),
	creatorAgencyId: id.nullish(),
	creatorAgencyUserId: id.nullish(),
	postApprovalData: scheduledPostApprovalDataReply.nullish(),
	threadsData: scheduledPostThreadsDataReply.nullish(),
	blueskyData: scheduledPostBlueskyDataReply.nullish(),
	libraryPostId: id.nullish(),
	performanceDashboardIds: z.array(id).nullish(),
	brandTags: z.array(brandTagReply).nullish(),
	brandTagIds: z.array(id).nullish(),
});
const scheduledPostApprovalDataUpdateResponseReply = z.looseObject({
	uuid: text.nullish(),
	id: id.nullish(),
	status: text.nullish(),
	detail: map.nullish(),
});
const brandPossibleSchedulerReviewerReply = z.looseObject({
	userId: id.nullish(),
	agencyId: id.nullish(),
	agencyUserId: id.nullish(),
	mail: text.nullish(),
	fullName: text.nullish(),
	selected: flag.nullish(),
	label: text.nullish(),
	profilePicture: text.nullish(),
});
const brandSchedulerPostApprovalDataReply = z.looseObject({
	approvalStatus: text.nullish(),
	approvalCriteria: text.nullish(),
	possibleReviewers: z.array(brandPossibleSchedulerReviewerReply).nullish(),
	sendMailToReviewers: flag.nullish(),
	anonymousReviewerLanguage: text.nullish(),
});
const postBrandTagsReply = z.looseObject({
	postId: id.nullish(),
	tags: z.array(brandTagReply).nullish(),
});
const postBrandTagFailureReply = z.looseObject({
	postId: id.nullish(),
	reason: text.nullish(),
	tags: z.array(brandTagReply).nullish(),
});
const modifyPostBrandTagsResultReply = z.looseObject({
	succeeded: z.array(postBrandTagsReply).nullish(),
	failures: z.array(postBrandTagFailureReply).nullish(),
});
const scheduledMediaReply = z.looseObject({
	url: text.nullish(),
	altText: text.nullish(),
});
const deletedScheduledPostReply = z.looseObject({
	postUuid: text.nullish(),
	postId: id.nullish(),
	content: text.nullish(),
	networks: z.array(providerStatusReply).nullish(),
	creationDate: dateTimeInfoReply.nullish(),
	publicationDate: dateTimeInfoReply.nullish(),
	createdByUserName: text.nullish(),
	createdByUserId: id.nullish(),
	deletedByUserName: text.nullish(),
	deletedByUserId: id.nullish(),
	deletionDate: dateTimeInfoReply.nullish(),
	media: z.array(scheduledMediaReply).nullish(),
	draft: flag.nullish(),
});
const pageDtoDeletedScheduledPostReply = z.looseObject({
	elements: z.array(deletedScheduledPostReply).nullish(),
	pageNumber: count.nullish(),
	pageSize: count.nullish(),
	totalElements: count.nullish(),
});
const instagramAutoPublishPropertiesReply = z.looseObject({
	hasBeenCreator: flag.nullish(),
	autopublishAllowed: flag.nullish(),
});
const scheduledPostEventReply = z.looseObject({
	id: id.nullish(),
	postUuid: text.nullish(),
	userId: id.nullish(),
	agencyId: id.nullish(),
	userName: text.nullish(),
	type: text.nullish(),
	version: count.nullish(),
	date: dateTimeInfoReply.nullish(),
	metadata: map.nullish(),
	profilePicture: text.nullish(),
});
const approvalTaskUserReply = z.looseObject({
	id: id.nullish(),
	mail: text.nullish(),
	fullName: text.nullish(),
	status: text.nullish(),
	profilePicture: text.nullish(),
	agencyId: id.nullish(),
	agencyUserId: id.nullish(),
	label: text.nullish(),
});
const approvalTaskInstagramReply = z.looseObject({
	type: text.nullish(),
	showReelOnFeed: flag.nullish(),
	videoThumbnailUrl: text.nullish(),
});
const approvalTaskReply = z.looseObject({
	publicationDate: dateTimeInfoReply.nullish(),
	postId: id.nullish(),
	postUuid: text.nullish(),
	mediaUrl: text.nullish(),
	text: text.nullish(),
	networks: z.array(text).nullish(),
	status: text.nullish(),
	blogId: id.nullish(),
	blogName: text.nullish(),
	blogImage: text.nullish(),
	taskType: text.nullish(),
	approvalTaskUsers: z.array(approvalTaskUserReply).nullish(),
	instagram: approvalTaskInstagramReply.nullish(),
});
const reviewerPostDecisionResultReply = z.looseObject({
	postId: id.nullish(),
	reviewerStatus: text.nullish(),
	postApprovalStatus: text.nullish(),
	error: text.nullish(),
});
const reviewerPostsDecisionResponseReply = z.looseObject({
	results: z.array(reviewerPostDecisionResultReply).nullish(),
});
const openedTasksCountReply = z.looseObject({
	total: count.nullish(),
	details: z.array(map).nullish(),
});
const networksDataReply = z.looseObject({
	webData: text.nullish(),
	facebookData: text.nullish(),
	instagramData: text.nullish(),
	threadsData: text.nullish(),
	blueskyData: text.nullish(),
	twitterData: text.nullish(),
	linkedinData: text.nullish(),
	pinterestData: text.nullish(),
	tiktokData: text.nullish(),
	gbpData: text.nullish(),
	youtubeData: text.nullish(),
	twitchData: text.nullish(),
	facebookAdsData: text.nullish(),
	googleAdsData: text.nullish(),
	tiktokAdsData: text.nullish(),
});
const brandLiteReply = z.looseObject({
	id: id.nullish(),
	userId: id.nullish(),
	ownerUserId: id.nullish(),
	label: text.nullish(),
	title: text.nullish(),
	description: text.nullish(),
	image: text.nullish(),
	ownerUsername: text.nullish(),
	hash: text.nullish(),
	joinDate: dateTimeInfoReply.nullish(),
	firstConnectionDate: dateTimeInfoReply.nullish(),
	timezone: text.nullish(),
	brandRole: brandRoleReply.nullish(),
	engagementRatio: count.nullish(),
	networksData: networksDataReply.nullish(),
	isShared: flag.nullish(),
	imageVariantsEnabled: flag.nullish(),
});
const anonymousSocialConnectorLinkInfoReply = z.looseObject({
	link: text.nullish(),
	expiresAt: dateTimeInfoReply.nullish(),
});
const instagramFeedMediaReply = z.looseObject({
	id: id.nullish(),
	blogId: id.nullish(),
	username: text.nullish(),
	fbPostId: id.nullish(),
	type: text.nullish(),
	publishedAt: dateTimeInfoReply.nullish(),
	content: text.nullish(),
	imageUrl: text.nullish(),
	mediaUrl: text.nullish(),
});
const youTubeFeedMediaReply = z.looseObject({
	videoId: id.nullish(),
	thumbnailUrl: text.nullish(),
	videoUrl: text.nullish(),
	publishedAt: dateTimeInfoReply.nullish(),
});
const youTubeFeedResponseReply = z.looseObject({
	feedUrl: text.nullish(),
	videos: z.array(youTubeFeedMediaReply).nullish(),
});
const countryReply = z.looseObject({
	isoCode: text.nullish(),
	name: text.nullish(),
	isEUCountry: flag.nullish(),
});
const stateReply = z.looseObject({
	isoCode: text.nullish(),
	name: text.nullish(),
});
const timezoneReply = z.looseObject({ name: text.nullish() });
const savedTextWithPermissionsReply = z.looseObject({
	id: id.nullish(),
	blogId: id.nullish(),
	userId: id.nullish(),
	title: text.nullish(),
	text: text.nullish(),
	deleted: flag.nullish(),
	tags: z.array(text).nullish(),
	scope: text.nullish(),
	canDelete: flag.nullish(),
	canEdit: flag.nullish(),
});
const savedTextReply = z.looseObject({
	id: id.nullish(),
	blogId: id.nullish(),
	userId: id.nullish(),
	title: text.nullish(),
	text: text.nullish(),
	deleted: flag.nullish(),
	tags: z.array(text).nullish(),
	scope: text.nullish(),
});
const stTagCountReply = z.looseObject({
	tag: text.nullish(),
	tagCount: count.nullish(),
});
const apiConsumptionDataReply = z.looseObject({
	userId: id.nullish(),
	endpoint: text.nullish(),
	calls: count.nullish(),
	timeBucket: dateTimeInfoReply.nullish(),
});
const iconReply = z.looseObject({
	id: id.nullish(),
	deleted: flag.nullish(),
	shortener: text.nullish(),
	destination: text.nullish(),
	disabled: flag.nullish(),
	creationDate: text.nullish(),
	icon: text.nullish(),
});
const buttonReply = z.looseObject({
	id: id.nullish(),
	deleted: flag.nullish(),
	shortener: text.nullish(),
	destination: text.nullish(),
	disabled: flag.nullish(),
	creationDate: text.nullish(),
	type: text.nullish(),
	background: text.nullish(),
	color: text.nullish(),
	text: text.nullish(),
	border: text.nullish(),
});
const imageReply = z.looseObject({
	id: id.nullish(),
	deleted: flag.nullish(),
	shortener: text.nullish(),
	destination: text.nullish(),
	disabled: flag.nullish(),
	creationDate: text.nullish(),
	provider: text.nullish(),
	providerId: id.nullish(),
	ratio: text.nullish(),
	src: text.nullish(),
});
const headerReply = z.looseObject({
	title: text.nullish(),
	subtitle: text.nullish(),
	imageUrl: text.nullish(),
});
const contentReply = z.looseObject({
	icons: z.array(iconReply).nullish(),
	buttons: z.array(buttonReply).nullish(),
	images: z.array(imageReply).nullish(),
	header: headerReply.nullish(),
});
const smartLinkReply = z.looseObject({
	appearance: z.record(z.string(), map).nullish(),
	id: id.nullish(),
	slug: text.nullish(),
	name: text.nullish(),
	content: contentReply.nullish(),
	version: count.nullish(),
	free: flag.nullish(),
	createDate: dateTimeInfoReply.nullish(),
	youtubeFeed: text.nullish(),
});
const contentItemReply = z.looseObject({
	id: id.nullish(),
	deleted: flag.nullish(),
	shortener: text.nullish(),
	destination: text.nullish(),
	disabled: flag.nullish(),
	creationDate: text.nullish(),
});
const buttonRowReply = z.looseObject({
	id: id.nullish(),
	button: contentItemReply.nullish(),
	clicks: count.nullish(),
	ctr: count.nullish(),
});
const imageRowReply = z.looseObject({
	id: id.nullish(),
	image: imageReply.nullish(),
	clicks: count.nullish(),
	ctr: count.nullish(),
});
const resultInformationAboutAddedCalendarToAUserOrBlogReply = z.looseObject({
	calendarId: id.nullish(),
	aggregationTo: count.nullish(),
	userId: id.nullish(),
});
const atomicEventWithInitAndEndOneTimeReply = z.looseObject({
	eventName: text.nullish(),
	eventDescription: text.nullish(),
	eventInit: dateTimeInfoReply.nullish(),
	eventEnd: dateTimeInfoReply.nullish(),
	uid: text.nullish(),
});
const allEventsInLimitedTimeInOneCalendarReply = z.looseObject({
	'calendar-id': count.nullish(),
	'calendar-name': text.nullish(),
	'start-date': dateTimeInfoReply.nullish(),
	'end-date': dateTimeInfoReply.nullish(),
	'events-all-day': z.array(atomicEventWithInitAndEndOneTimeReply).nullish(),
	'events-by-hour': z.array(atomicEventWithInitAndEndOneTimeReply).nullish(),
});
const whiteLabelDataReply = z.looseObject({
	whiteLabelLink: text.nullish(),
	analyticModeWhitelabelLink: text.nullish(),
	whiteLabelAlias: text.nullish(),
	isWhiteLabel: flag.nullish(),
	isWhiteLabelOnlyRead: flag.nullish(),
});
const colorsReply = z.looseObject({
	blue: text.nullish(),
	teal: text.nullish(),
	pink: text.nullish(),
	yellow: text.nullish(),
	purple: text.nullish(),
	cyan: text.nullish(),
	red: text.nullish(),
	green: text.nullish(),
	slate: text.nullish(),
	charcoal: text.nullish(),
	lightYellow: text.nullish(),
	darkYellow: text.nullish(),
	cobalt: text.nullish(),
});
const defaultSchedulingTimeReply = z.looseObject({
	time: text.nullish(),
	timezone: text.nullish(),
});
const defaultLocationAddressReply = z.looseObject({
	street: text.nullish(),
	zip: text.nullish(),
	city: text.nullish(),
	state: text.nullish(),
	country: text.nullish(),
	latitude: count.nullish(),
	longitude: count.nullish(),
});
const defaultLocationReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	link: text.nullish(),
	location: defaultLocationAddressReply.nullish(),
});
const brandPropertiesReply = z.looseObject({
	customEmail: text.nullish(),
	additionalNotificationAddresses: z.array(text).nullish(),
	colors: colorsReply.nullish(),
	trialExcluded: text.nullish(),
	engagementRatio: count.nullish(),
	defaultSchedulingTime: defaultSchedulingTimeReply.nullish(),
	defaultLocation: defaultLocationReply.nullish(),
});
const brandReply2 = z.looseObject({
	id: id.nullish(),
	userId: id.nullish(),
	ownerUserId: id.nullish(),
	label: text.nullish(),
	title: text.nullish(),
	description: text.nullish(),
	image: text.nullish(),
	imageSource: text.nullish(),
	networksData: networksDataReply.nullish(),
	isShared: flag.nullish(),
	ownerUsername: text.nullish(),
	whiteLabelData: whiteLabelDataReply.nullish(),
	hash: text.nullish(),
	version: count.nullish(),
	deleteDate: dateTimeInfoReply.nullish(),
	deleted: flag.nullish(),
	joinDate: dateTimeInfoReply.nullish(),
	firstConnectionDate: dateTimeInfoReply.nullish(),
	lastResolvedInboxMessageTimestamp: count.nullish(),
	lastReadInboxMessageTimestamp: count.nullish(),
	timezone: text.nullish(),
	availableConnectors: z.array(text).nullish(),
	brandRole: brandRoleReply.nullish(),
	isDemo: flag.nullish(),
	properties: brandPropertiesReply.nullish(),
	imageVariantsEnabled: flag.nullish(),
});
const autoTaggingRunReply = z.looseObject({
	id: id.nullish(),
	status: text.nullish(),
	prompt: text.nullish(),
	from: dateTimeInfoReply.nullish(),
	to: dateTimeInfoReply.nullish(),
	networks: z.array(text).nullish(),
	contentTypes: z.array(text).nullish(),
	tagIds: z.array(id).nullish(),
	aiSummary: text.nullish(),
	counts: z.record(z.string(), z.record(z.string(), count)).nullish(),
	notTaggedByReason: z
		.record(z.string(), z.record(z.string(), count))
		.nullish(),
	createdAt: dateTimeInfoReply.nullish(),
	finishedAt: dateTimeInfoReply.nullish(),
});
const autoTaggingItemReply = z.looseObject({
	type: text.nullish(),
	network: text.nullish(),
	contentId: id.nullish(),
	outcome: text.nullish(),
	reason: text.nullish(),
	addedTags: z.array(brandTagReply).nullish(),
	existedTags: z.array(brandTagReply).nullish(),
	text: text.nullish(),
	thumbnailUrl: text.nullish(),
	date: dateTimeInfoReply.nullish(),
	networks: z.array(text).nullish(),
	deleted: flag.nullish(),
});
const autoTaggingItemKeyReply = z.looseObject({
	type: text.nullish(),
	network: text.nullish(),
	contentId: id.nullish(),
});
const autoTaggingRemovalReply = z.looseObject({
	removed: z.array(autoTaggingItemKeyReply).nullish(),
	skipped: z.array(autoTaggingItemKeyReply).nullish(),
});
const brandFeedReply = z.looseObject({ feedUrl: text.nullish() });
const requestedBrandTagReply = z.looseObject({
	requested: text.nullish(),
	tag: brandTagReply.nullish(),
});
const bulkCreateBrandTagsResponseReply = z.looseObject({
	tags: z.array(requestedBrandTagReply).nullish(),
	createdCount: count.nullish(),
	notCreated: z.array(text).nullish(),
});

export const metricoolEndpointInputSchemas = {
	'networks.searchBlueskyAccounts': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		q: z.string().optional().describe('Text to search for.'),
	}),
	'networks.searchFacebookPlaces': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		q: z.string().optional().describe('Text to search for.'),
	}),
	'networks.searchFacebookPages': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		q: z.string().optional().describe('Text to search for.'),
	}),
	'networks.suggestInstagramHashtags': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		q: z.string().optional().describe('Text to search for.'),
	}),
	'media.normalizeUrl': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		url: z.string(),
	}),
	'networks.searchXAccounts': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		q: z.string().optional().describe('Text to search for.'),
	}),
	'brands.restore': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		blogidtorestore: z.string(),
	}),
	'brands.list': z.strictObject({}),
	'media.searchGifs': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		q: z.string().optional().describe('Term to search'),
		offset: z.number().int().describe('Offset to implement navigation'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Max number of images to return'),
		lang: z
			.string()
			.optional()
			.describe(
				'language for regional content; use a 2-letter ISO 639-1 language code. By default, your metricool account language will',
			),
		rating: z
			.string()
			.optional()
			.describe(
				'rating GIF and Sticker library is thoroughly moderated and organized by rating. By default g is used',
			),
	}),
	'hashtagTracker.get': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		id: id,
	}),
	'hashtagTracker.getInstagramTimeline': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		start: z.string().optional(),
		end: z.string().optional(),
		id: id,
	}),
	'hashtagTracker.listInstagramPosts': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		start: z.string().optional(),
		end: z.string().optional(),
		q: z.string().optional().describe('Text to search for.'),
		id: id,
	}),
	'hashtagTracker.listParticipants': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		start: z.string().optional(),
		end: z.string().optional(),
		id: id,
	}),
	'hashtagTracker.getTimeline': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		start: z.string().optional(),
		end: z.string().optional(),
		minutes: z.string().optional(),
		id: id,
	}),
	'hashtagTracker.listTrends': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		start: z.string().optional(),
		end: z.string().optional(),
		id: id,
	}),
	'hashtagTracker.listXPosts': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		start: z.string().optional(),
		end: z.string().optional(),
		q: z.string().optional().describe('Text to search for.'),
		id: id,
	}),
	'hashtagTracker.countXPosts': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		start: z.string().optional(),
		end: z.string().optional(),
		id: id,
	}),
	'hashtagTracker.delete': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		id: id,
	}),
	'hashtagTracker.suggest': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		q: z.string().optional().describe('Text to search for.'),
		limit: z.number().int().optional().describe('How many to return.'),
	}),
	'linkInBio.addButton': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		textbutton: z.string(),
		linkbutton: z.string(),
		positionbutton: z.string().optional(),
		colorbutton: z.string().optional(),
	}),
	'linkInBio.deleteImage': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		itemid: z
			.string()
			.describe(
				'Id of the item, from linkInBio.listImages or linkInBio.listButtons.',
			),
	}),
	'linkInBio.deleteButton': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		itemid: z
			.string()
			.describe(
				'Id of the item, from linkInBio.listImages or linkInBio.listButtons.',
			),
	}),
	'linkInBio.updateButton': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		itemid: z
			.string()
			.describe(
				'Id of the item, from linkInBio.listImages or linkInBio.listButtons.',
			),
		link: z.string().optional(),
		text: z.string().optional(),
		color: z.string().optional(),
	}),
	'linkInBio.updateImage': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		itemid: z
			.string()
			.describe(
				'Id of the item, from linkInBio.listImages or linkInBio.listButtons.',
			),
		link: z.string(),
	}),
	'linkInBio.listButtons': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'linkInBio.listImages': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		editable: z.string().optional(),
	}),
	'linkInBio.moveButton': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		itemid: z
			.string()
			.describe(
				'Id of the item, from linkInBio.listImages or linkInBio.listButtons.',
			),
		itemposition: z.string(),
	}),
	'autolists.list': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'autolists.create': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'autolists.delete': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		listid: z.string().describe('Id of the autolist, from autolists.list.'),
	}),
	'autolists.setEnabled': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		listid: z.string().describe('Id of the autolist, from autolists.list.'),
		enable: z.string().describe('true or false.'),
	}),
	'autolists.get': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		listid: z.string().describe('Id of the autolist, from autolists.list.'),
	}),
	'autolists.listPosts': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		listid: z.string().describe('Id of the autolist, from autolists.list.'),
	}),
	'autolists.deletePost': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		listid: z.string().describe('Id of the autolist, from autolists.list.'),
		postid: z
			.string()
			.describe('Id of the post in the autolist, from autolists.listPosts.'),
	}),
	'autolists.deletePosts': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		listid: z.string().describe('Id of the autolist, from autolists.list.'),
	}),
	'autolists.previewFeed': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		feedUrl: z.string(),
	}),
	'autolists.addFeed': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		feedUrl: z.string(),
		prefix: z.string().optional(),
		sufix: z.string().optional(),
		allPost: z.string().optional(),
		enabled: z.string().optional().describe('true or false.'),
		addFirst: z.string().optional(),
		postCharacters: z.string().optional(),
		listid: z.string().describe('Id of the autolist, from autolists.list.'),
	}),
	'autolists.removeFeed': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		listid: z.string().describe('Id of the autolist, from autolists.list.'),
	}),
	'autolists.setPostEnabled': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		postid: z
			.string()
			.describe('Id of the post in the autolist, from autolists.listPosts.'),
		listid: z.string().describe('Id of the autolist, from autolists.list.'),
		enabled: z.string().describe('true or false.'),
	}),
	'autolists.movePost': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		postid: z
			.string()
			.describe('Id of the post in the autolist, from autolists.listPosts.'),
		listid: z.string().describe('Id of the autolist, from autolists.list.'),
		position: z.string().describe('Place in the list, starting at 0.'),
	}),
	'autolists.listTimes': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		listid: z.string().describe('Id of the autolist, from autolists.list.'),
	}),
	'autolists.addTime': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		listid: z.string().describe('Id of the autolist, from autolists.list.'),
	}),
	'autolists.deleteTime': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		listid: z.string().describe('Id of the autolist, from autolists.list.'),
		timingid: z
			.string()
			.describe('Id of the publishing time, from autolists.listTimes.'),
	}),
	'autolists.updateTime': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		id: id,
		listid: z.string().describe('Id of the autolist, from autolists.list.'),
		time: z.string().optional(),
		monday: z.string().optional(),
		tuesday: z.string().optional(),
		wednesday: z.string().optional(),
		thursday: z.string().optional(),
		friday: z.string().optional(),
		saturday: z.string().optional(),
		sunday: z.string().optional(),
	}),
	'autolists.update': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		listid: z.string().describe('Id of the autolist, from autolists.list.'),
		name: z.string().optional().describe('Name.'),
		twitter: z.string().optional(),
		facebook: z.string().optional(),
		linkedin: z.string().optional(),
		instagram: z.string().optional(),
		pinterest: z.string().optional(),
		gmb: z.string().optional(),
		tiktok: z.string().optional(),
		youtube: z.string().optional(),
		threads: z.string().optional(),
		bluesky: z.string().optional(),
		repeat: z.string().optional(),
		shortener: z.string().optional(),
		feedurl: z.string().optional(),
		feedviewed: z.string().optional(),
		feedenabled: z.string().optional(),
		feedaddfirst: z.string().optional(),
		feedprefix: z.string().optional(),
		feedsufix: z.string().optional(),
		postCharacters: z.string().optional(),
		random: z.string().optional(),
		enable: z.string().optional().describe('true or false.'),
		igAuto: z.string().optional(),
		pnBoardId: id.optional(),
		pnPinNewFormat: z.string().optional(),
		igType: z.string().optional(),
		gmbType: z.string().optional(),
		fbType: z.string().optional(),
		ytType: z.string().optional(),
		ytPrivacy: z.string().optional(),
		ytMadeForKids: z.string().optional(),
		igShowReelOnFeed: z.string().optional(),
		tkDisableComment: z.string().optional(),
		tkDisableDuet: z.string().optional(),
		tkDisableStitch: z.string().optional(),
		tkPrivacy: z.string().optional(),
		tkCommercialContentThirdParty: z.string().optional(),
		tkCommercialContentOwnBrand: z.string().optional(),
		tkAutoAddMusic: z.string().optional(),
		tkAiGeneratedContent: z.string().optional(),
		inPreviewIncluded: z.string().optional(),
		igShareTrialAutomatically: z.string().optional(),
	}),
	'brands.listSyncTimes': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'audience.getAges': z.strictObject({
		provider: segment.describe(
			'Network in lower case, such as instagram or facebook.',
		),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'website.getTotal': z.strictObject({
		metric: segment.describe(
			'Metric of that network. analytics.getTimeline lists the names.',
		),
		blogId: id.describe('Id of the brand, from brands.list.'),
		start: z.string().describe('First day as YYYYMMDD, such as 20261101.'),
		end: z.string().describe('Last day as YYYYMMDD, such as 20261101.'),
	}),
	'website.getTotals': z.strictObject({
		category: segment,
		blogId: id.describe('Id of the brand, from brands.list.'),
		start: z.string().describe('First day as YYYYMMDD, such as 20261101.'),
		end: z.string().describe('Last day as YYYYMMDD, such as 20261101.'),
	}),
	'audience.getCities': z.strictObject({
		provider: segment.describe(
			'Network in lower case, such as instagram or facebook.',
		),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'audience.getCountries': z.strictObject({
		provider: segment.describe(
			'Network in lower case, such as instagram or facebook.',
		),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'website.getDistribution': z.strictObject({
		type: segment,
		blogId: id.describe('Id of the brand, from brands.list.'),
		start: z.string().describe('First day as YYYYMMDD, such as 20261101.'),
		end: z.string().describe('Last day as YYYYMMDD, such as 20261101.'),
	}),
	'audience.getGendersByAge': z.strictObject({
		provider: segment.describe(
			'Network in lower case, such as instagram or facebook.',
		),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'audience.getGenders': z.strictObject({
		provider: segment.describe(
			'Network in lower case, such as instagram or facebook.',
		),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'website.listPosts': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		start: z.string().describe('First day as YYYYMMDD, such as 20261101.'),
		end: z.string().describe('Last day as YYYYMMDD, such as 20261101.'),
	}),
	'reports.listTemplates': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		allTemplates: z.string().optional(),
	}),
	'website.getTodayDistribution': z.strictObject({
		type: segment,
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'website.getPageViewsByHour': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'website.listSessions': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'website.getToday': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'website.getTimeline': z.strictObject({
		metric: segment.describe(
			'Metric of that network. analytics.getTimeline lists the names.',
		),
		blogId: id.describe('Id of the brand, from brands.list.'),
		start: z.string().describe('First day as YYYYMMDD, such as 20261101.'),
		end: z.string().describe('Last day as YYYYMMDD, such as 20261101.'),
	}),
	'audience.getTrafficSources': z.strictObject({
		provider: segment.describe(
			'Network in lower case, such as instagram or facebook.',
		),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'ads.listAdGroups': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
		providers: z
			.array(z.string())
			.optional()
			.describe('Only these ad networks: facebookads, googleads, tiktokads.'),
		status: z.array(z.string()).optional().describe('Only these states.'),
		campaignId: id
			.optional()
			.describe('Id of the campaign, from ads.listCampaigns.'),
	}),
	'ads.listAds': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
		providers: z
			.array(z.string())
			.optional()
			.describe('Only these ad networks: facebookads, googleads, tiktokads.'),
		status: z.array(z.string()).optional().describe('Only these states.'),
		adgroupId: id
			.optional()
			.describe('Id of the ad group, from ads.listAdGroups.'),
	}),
	'ads.getMetaAccount': z.strictObject({
		facebookAdsId: segment,
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'ads.listCampaigns': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
		providers: z
			.array(z.string())
			.optional()
			.describe('Only these ad networks: facebookads, googleads, tiktokads.'),
		status: z.array(z.string()).optional().describe('Only these states.'),
	}),
	'ads.listKeywords': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
		campaignId: id
			.optional()
			.describe('Id of the campaign, from ads.listCampaigns.'),
		adgroupId: id
			.optional()
			.describe('Id of the ad group, from ads.listAdGroups.'),
	}),
	'ads.listRecommendations': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'ads.applyRecommendations': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		ids: z.array(id),
	}),
	'ads.applyRecommendation': z.strictObject({
		recommendationId: segment,
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'analytics.getTotal': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		network: z
			.string()
			.describe(
				'Social network: facebook, instagram, twitter, linkedin, pinterest, youtube, tiktok, tiktokads, gmb, threads, bluesky or twitch.',
			),
		metric: z
			.string()
			.describe(
				'Metric of that network. analytics.getTimeline lists the names.',
			),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
		subject: z
			.string()
			.optional()
			.describe(
				'What to measure, such as account, posts, reels or stories. Instagram needs it.',
			),
		scope: z
			.string()
			.optional()
			.describe('A second filter, such as viewed or published.'),
	}),
	'analytics.listBlueskyFollowers': z.strictObject({
		type: segment,
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
		page: z.number().int().optional().describe('Page number.'),
		pagesize: z.number().int().optional(),
	}),
	'analytics.listTopPosts': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
		tags: z
			.array(z.number().int())
			.optional()
			.describe(
				'(Optional) Brand tag ids; keeps only the content having any of them.',
			),
	}),
	'ads.listMetaCampaigns': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
	}),
	'ads.listGoogleCampaigns': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
		tags: z
			.array(z.number().int())
			.optional()
			.describe(
				'(Optional) Brand tag ids; keeps only the content having any of them.',
			),
	}),
	'ads.listTiktokCampaigns': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
		metrics: z.array(z.string()),
		tags: z
			.array(z.number().int())
			.optional()
			.describe(
				'(Optional) Brand tag ids; keeps only the content having any of them.',
			),
	}),
	'ads.getCampaignTotal': z.strictObject({
		campaignId: segment.describe('Id of the campaign, from ads.listCampaigns.'),
		blogId: id.describe('Id of the brand, from brands.list.'),
		network: z
			.string()
			.describe(
				'Social network: facebook, instagram, twitter, linkedin, pinterest, youtube, tiktok, tiktokads, gmb, threads, bluesky or twitch.',
			),
		metric: z
			.string()
			.describe(
				'Metric of that network. analytics.getTimeline lists the names.',
			),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
	}),
	'ads.getCampaignTimeline': z.strictObject({
		campaignId: segment.describe('Id of the campaign, from ads.listCampaigns.'),
		blogId: id.describe('Id of the brand, from brands.list.'),
		network: z
			.string()
			.describe(
				'Social network: facebook, instagram, twitter, linkedin, pinterest, youtube, tiktok, tiktokads, gmb, threads, bluesky or twitch.',
			),
		metric: z
			.string()
			.describe(
				'Metric of that network. analytics.getTimeline lists the names.',
			),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
	}),
	'competitors.findBlueskyAccounts': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		handle: z.string().describe('Handle or name of the account.'),
	}),
	'competitors.findYoutubeAccounts': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		handle: z.string().describe('Handle or name of the account.'),
	}),
	'analytics.listTwitchClips': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
		tags: z
			.array(z.number().int())
			.optional()
			.describe(
				'(Optional) Brand tag ids; keeps only the content having any of them.',
			),
	}),
	'analytics.listInstagramCollabs': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
		tags: z
			.array(z.number().int())
			.optional()
			.describe(
				'(Optional) Brand tag ids; keeps only the content having any of them.',
			),
	}),
	'analytics.getInstagramCollabTimeline': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
	}),
	'competitors.listBlueskyPosts': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z.string().describe('Time zone name, such as Europe/Madrid.'),
		limit: z.string().describe('How many to return.'),
		competitors: z
			.array(z.string())
			.optional()
			.describe('Only these competitor ids.'),
	}),
	'competitors.listBlueskyPostsOf': z.strictObject({
		competitorId: segment.describe(
			'Id of the competitor, from competitors.list.',
		),
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z.string().describe('Time zone name, such as Europe/Madrid.'),
		limit: z.string().describe('How many to return.'),
	}),
	'competitors.addTags': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		contents: z
			.array(analyticsContentInput)
			.describe('Content to tag, as the analytics listings return it.'),
		brandTagIds: z
			.array(id)
			.describe('Live tags of the brand to add, never duplicated.'),
	}),
	'competitors.removeTags': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		contents: z
			.array(analyticsContentInput)
			.describe('Content to untag, as the analytics listings return it.'),
		brandTagIds: z.array(id).describe('Live tags of the brand to remove.'),
	}),
	'competitors.listFacebookPosts': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z.string().describe('Time zone name, such as Europe/Madrid.'),
		limit: z
			.string()
			.describe('number of posts to return (max of 5000 tweets).'),
		competitors: z
			.array(z.string())
			.optional()
			.describe('(Optional) Competitor id list to filter'),
	}),
	'competitors.listFacebookPostsOf': z.strictObject({
		competitorId: segment.describe('Competitor identifier'),
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z.string().describe('Time zone name, such as Europe/Madrid.'),
		limit: z
			.string()
			.describe('number of posts to return (max of 5000 tweets).'),
	}),
	'competitors.listInstagramPosts': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z.string().describe('Time zone name, such as Europe/Madrid.'),
		limit: z
			.string()
			.describe('number of posts to return (max of 5000 tweets).'),
		competitors: z
			.array(z.string())
			.optional()
			.describe('(Optional) Competitor id list to filter'),
	}),
	'competitors.listInstagramPostsOf': z.strictObject({
		competitorId: segment.describe('Competitor identifier'),
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z.string().describe('Time zone name, such as Europe/Madrid.'),
		limit: z
			.string()
			.describe('number of posts to return (max of 5000 tweets).'),
	}),
	'competitors.listInstagramReelsOf': z.strictObject({
		competitorId: segment.describe('Competitor identifier'),
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z.string().describe('Time zone name, such as Europe/Madrid.'),
		limit: z
			.string()
			.describe('number of posts to return (max of 5000 tweets).'),
	}),
	'competitors.listTwitchVideos': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z.string().describe('Time zone name, such as Europe/Madrid.'),
		limit: z.string().describe('How many to return.'),
		competitors: z
			.array(z.string())
			.optional()
			.describe('Only these competitor ids.'),
	}),
	'competitors.listTwitchClipsOf': z.strictObject({
		competitorId: segment.describe(
			'Id of the competitor, from competitors.list.',
		),
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z.string().describe('Time zone name, such as Europe/Madrid.'),
		limit: z.string().describe('How many to return.'),
	}),
	'competitors.listTwitchVideosOf': z.strictObject({
		competitorId: segment.describe(
			'Id of the competitor, from competitors.list.',
		),
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z.string().describe('Time zone name, such as Europe/Madrid.'),
		limit: z.string().describe('How many to return.'),
	}),
	'competitors.listXPosts': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z.string().describe('Time zone name, such as Europe/Madrid.'),
		limit: z
			.string()
			.describe('number of posts to return (max of 5000 tweets).'),
		competitors: z
			.array(z.string())
			.optional()
			.describe('(Optional) Competitor id list to filter'),
	}),
	'competitors.listXPostsOf': z.strictObject({
		competitorId: segment.describe('Competitor identifier'),
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z.string().describe('Time zone name, such as Europe/Madrid.'),
		limit: z
			.string()
			.describe('number of posts to return (max of 5000 tweets).'),
	}),
	'competitors.listYoutubeVideos': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z.string().describe('Time zone name, such as Europe/Madrid.'),
		limit: z.string().describe('How many to return.'),
		competitors: z
			.array(z.string())
			.optional()
			.describe('Only these competitor ids.'),
	}),
	'competitors.listYoutubeVideosOf': z.strictObject({
		competitorId: segment.describe(
			'Id of the competitor, from competitors.list.',
		),
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z.string().describe('Time zone name, such as Europe/Madrid.'),
		limit: z.string().describe('How many to return.'),
	}),
	'competitors.getTotal': z.strictObject({
		competitorId: segment.describe(
			'Id of the competitor, from competitors.list.',
		),
		blogId: id.describe('Id of the brand, from brands.list.'),
		network: z
			.string()
			.describe(
				'Social network: facebook, instagram, twitter, linkedin, pinterest, youtube, tiktok, tiktokads, gmb, threads, bluesky or twitch.',
			),
		metric: z
			.string()
			.describe(
				'Metric of that network. analytics.getTimeline lists the names.',
			),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
		subject: z
			.string()
			.optional()
			.describe(
				'What to measure, such as account, posts, reels or stories. Instagram needs it.',
			),
		scope: z
			.string()
			.optional()
			.describe('A second filter, such as viewed or published.'),
	}),
	'competitors.getTimeline': z.strictObject({
		competitorId: segment.describe(
			'Id of the competitor, from competitors.list.',
		),
		blogId: id.describe('Id of the brand, from brands.list.'),
		network: z
			.string()
			.describe(
				'Social network: facebook, instagram, twitter, linkedin, pinterest, youtube, tiktok, tiktokads, gmb, threads, bluesky or twitch.',
			),
		metric: z
			.string()
			.describe(
				'Metric of that network. analytics.getTimeline lists the names.',
			),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
		subject: z
			.string()
			.optional()
			.describe(
				'What to measure, such as account, posts, reels or stories. Instagram needs it.',
			),
		scope: z
			.string()
			.optional()
			.describe('A second filter, such as viewed or published.'),
	}),
	'competitors.list': z.strictObject({
		network: segment.describe(
			'Social network: facebook, instagram, twitter, linkedin, pinterest, youtube, tiktok, tiktokads, gmb, threads, bluesky or twitch.',
		),
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z.string().describe('Time zone name, such as Europe/Madrid.'),
		limit: z.string().describe('How many to return.'),
		competitors: z
			.array(z.string())
			.optional()
			.describe('Only these competitor ids.'),
	}),
	'competitors.add': z.strictObject({
		network: segment.describe(
			'Social network: facebook, instagram, twitter, linkedin, pinterest, youtube, tiktok, tiktokads, gmb, threads, bluesky or twitch.',
		),
		blogId: id.describe('Id of the brand, from brands.list.'),
		id: id,
	}),
	'competitors.remove': z.strictObject({
		network: segment.describe(
			'Social network: facebook, instagram, twitter, linkedin, pinterest, youtube, tiktok, tiktokads, gmb, threads, bluesky or twitch.',
		),
		blogId: id.describe('Id of the brand, from brands.list.'),
		competitorId: id.describe('Id of the competitor, from competitors.list.'),
	}),
	'competitors.setFavorite': z.strictObject({
		network: segment.describe(
			'Social network: facebook, instagram, twitter, linkedin, pinterest, youtube, tiktok, tiktokads, gmb, threads, bluesky or twitch.',
		),
		competitorId: segment.describe(
			'Id of the competitor, from competitors.list.',
		),
		blogId: id.describe('Id of the brand, from brands.list.'),
		favorite: z.boolean(),
	}),
	'analytics.addTags': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		contents: z
			.array(analyticsContentInput)
			.describe('Content to tag, as the analytics listings return it.'),
		brandTagIds: z
			.array(id)
			.describe('Live tags of the brand to add, never duplicated.'),
	}),
	'analytics.removeTags': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		contents: z
			.array(analyticsContentInput)
			.describe('Content to untag, as the analytics listings return it.'),
		brandTagIds: z.array(id).describe('Live tags of the brand to remove.'),
	}),
	'analytics.getDistribution': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		network: z
			.string()
			.describe(
				'Social network: facebook, instagram, twitter, linkedin, pinterest, youtube, tiktok, tiktokads, gmb, threads, bluesky or twitch.',
			),
		metric: z
			.string()
			.describe(
				'Metric of that network. analytics.getTimeline lists the names.',
			),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
		subject: z
			.string()
			.optional()
			.describe(
				'What to measure, such as account, posts, reels or stories. Instagram needs it.',
			),
		scope: z
			.string()
			.optional()
			.describe('A second filter, such as viewed or published.'),
	}),
	'analytics.listPopularHashtags': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		network: z
			.string()
			.optional()
			.describe(
				'Social network: facebook, instagram, twitter, linkedin, pinterest, youtube, tiktok, tiktokads, gmb, threads, bluesky or twitch.',
			),
		q: z.string().optional().describe('Text to search for.'),
		limit: z.number().int().optional().describe('How many to return.'),
	}),
	'analytics.listGoogleBusinessKeywords': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
	}),
	'ads.listGoogleKeywords': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
		campaignId: id
			.optional()
			.describe('(Optional) Campaign identifier to filter'),
	}),
	'analytics.listGoogleBusinessMedia': z.strictObject({
		type: segment.describe('Type of media: photo or post'),
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
		tags: z
			.array(z.number().int())
			.optional()
			.describe(
				'(Optional) Brand tag ids; keeps only the content having any of them.',
			),
	}),
	'analytics.listLinkedinNewsletters': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
	}),
	'analytics.listBlueskyPosts': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
	}),
	'analytics.listFacebookPosts': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
	}),
	'analytics.listInstagramPosts': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
		tags: z
			.array(z.number().int())
			.optional()
			.describe(
				'(Optional) Brand tag ids; keeps only the content having any of them.',
			),
	}),
	'analytics.listInstagramHashtags': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
	}),
	'analytics.listLinkedinPosts': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
	}),
	'analytics.listPins': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
		tags: z
			.array(z.number().int())
			.optional()
			.describe(
				'(Optional) Brand tag ids; keeps only the content having any of them.',
			),
	}),
	'analytics.listThreadsPosts': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
	}),
	'analytics.listTiktokPosts': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
	}),
	'analytics.listXPosts': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
	}),
	'analytics.getXFollowsPerPost': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
	}),
	'analytics.listFacebookReels': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
		tags: z
			.array(z.number().int())
			.optional()
			.describe(
				'(Optional) Brand tag ids; keeps only the content having any of them.',
			),
	}),
	'analytics.listInstagramReels': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
		tags: z
			.array(z.number().int())
			.optional()
			.describe(
				'(Optional) Brand tag ids; keeps only the content having any of them.',
			),
	}),
	'googleReviews.list': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
	}),
	'googleReviews.getReply': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		reviewId: id.describe(
			'Review identifier, as returned by the reviews list (name)',
		),
	}),
	'googleReviews.reply': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		reviewId: id.describe(
			'Review identifier, as returned by the reviews list (name)',
		),
		text: z.string().describe('Reply text. Google accepts up to 4096 bytes'),
		created: z
			.number()
			.int()
			.describe(
				'Review creation date in epoch milliseconds, as returned by the reviews list (created)',
			),
	}),
	'googleReviews.deleteReply': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		reviewId: id.describe(
			'Review identifier, as returned by the reviews list (name)',
		),
		created: z
			.number()
			.int()
			.describe(
				'Review creation date in epoch milliseconds, as returned by the reviews list (created)',
			),
	}),
	'analytics.listFacebookStories': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
	}),
	'analytics.listInstagramStories': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
		tags: z
			.array(z.number().int())
			.optional()
			.describe(
				'(Optional) Brand tag ids; keeps only the content having any of them.',
			),
	}),
	'analytics.listTwitchSubscriptions': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
	}),
	'analytics.getTwitchSubscriberTypes': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
	}),
	'analytics.getTimeline': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		network: z
			.string()
			.describe(
				'network Supported values: tiktok tiktokads pinterest youtube facebook gmb instagram linkedin twitter twitch',
			),
		metric: z
			.string()
			.describe(
				'metric Supported values: Metrics are case insensitive For TikTokAds: impressions, cost, clicks, conversions, cpm, cpc, ctr For TikTok Videos: videos, views, comments, shares, interactions, likes, reach, engagement, impressionSources, averageVideoViews For TikTok Account: video_views, profile_views, followers_count, followers_delta_count, likes, comments, shares, unique_video_views, engaged_audience, bio_link_clicks…',
			),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
		subject: z
			.string()
			.optional()
			.describe(
				"Is a filter when we retrieve data. Some examples: 'posts', 'reels', 'account'. Each network defines its own 'subjects'. Mandatory for Instagram, where the valid values are: account, posts, reels, stories, competitors, collabs. For breakdowns the possible subjects are: media_product_type, follow_type and contact_button_type",
			),
		scope: z
			.string()
			.optional()
			.describe(
				"Is a second filter. Some examples: 'viewed', 'published'. It is used for Youtube and for Instagram metrics breakdown, for the breakdowns the possible values are: BOOK_NOW, CALL, DIRECTION, EMAIL, INSTANT_EXPERIENCE, TEXT, UNDEFINED, FOLLOWER, NON_FOLLOWER, UNKNOWN, AD, CAROUSEL_CONTAINER, POST, REEL, STORY",
			),
	}),
	'analytics.listXFollowers': z.strictObject({
		type: segment,
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
		page: z.number().int().optional().describe('Page number.'),
		pagesize: z.number().int().optional(),
	}),
	'analytics.listTwitchVideos': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
		tags: z
			.array(z.number().int())
			.optional()
			.describe(
				'(Optional) Brand tag ids; keeps only the content having any of them.',
			),
	}),
	'website.checkTracking': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'reports.list': z.strictObject({
		blogId: segment.describe('Id of the brand, from brands.list.'),
		page: z.number().int().min(0).describe('Page number.'),
		pageSize: z.number().int().min(1).max(100).describe('Items on a page.'),
	}),
	'reports.get': z.strictObject({
		blogId: segment.describe('Id of the brand, from brands.list.'),
		jobId: segment,
	}),
	'reports.delete': z.strictObject({
		blogId: segment.describe('Id of the brand, from brands.list.'),
		jobId: segment,
	}),
	'flows.list': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'flows.create': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		name: z.string().describe('Flow name'),
		flowType: z.string().describe('Type of flow'),
		socialNetwork: z.string().describe('Social network for the flow'),
		status: z
			.enum(['DRAFT', 'ACTIVE', 'INACTIVE'])
			.describe('Initial flow status'),
		triggerConfig: z
			.record(z.string(), map)
			.describe('Trigger configuration defining when the flow is activated'),
		actionsConfig: z
			.record(z.string(), map)
			.describe(
				'Actions configuration defining what the flow does when triggered',
			),
	}),
	'flows.getUsage': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'flows.getUsageByNetwork': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'flows.checkInstagramAccess': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'flows.listPublishedPosts': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		flowType: z
			.string()
			.describe(
				'Flow type (COMMENT_WITH_KEYWORD, STORY_WITH_KEYWORD, TK_COMMENT_WITH_KEYWORD, TK_HIDE_WITH_KEYWORD, X_REPOST_UNPOST, X_COMMENT_TO_DM)',
			),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z.string().describe('Time zone name, such as Europe/Madrid.'),
	}),
	'flows.listLatestPosts': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		flowType: z
			.string()
			.describe(
				'Flow type (COMMENT_WITH_KEYWORD, STORY_WITH_KEYWORD, TK_COMMENT_WITH_KEYWORD, TK_HIDE_WITH_KEYWORD, X_REPOST_UNPOST, X_COMMENT_TO_DM)',
			),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z.string().describe('Time zone name, such as Europe/Madrid.'),
	}),
	'flows.listScheduledPosts': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		flowType: z
			.string()
			.describe(
				'Flow type (COMMENT_WITH_KEYWORD, STORY_WITH_KEYWORD, TK_COMMENT_WITH_KEYWORD, TK_HIDE_WITH_KEYWORD, X_REPOST_UNPOST, X_COMMENT_TO_DM)',
			),
	}),
	'flows.listTemplates': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'flows.get': z.strictObject({
		id: segment.describe('Flow identifier'),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'flows.update': z.strictObject({
		id: segment.describe('Flow identifier'),
		blogId: id.describe('Id of the brand, from brands.list.'),
		name: z.string().describe('Flow name'),
		status: z
			.enum([
				'DRAFT',
				'ACTIVE',
				'INACTIVE',
				'PAUSED_NO_QUOTA',
				'PAUSED_NO_ADDON',
				'PAUSED_DISCONNECTION',
			])
			.describe(
				'Flow status. PAUSED_NO_QUOTA, PAUSED_NO_ADDON and PAUSED_DISCONNECTION leave the stored status as it is: send them back to save the changes of a paused flow without changing its status (the stored one wins)',
			),
		triggerConfig: z
			.record(z.string(), map)
			.describe('Trigger configuration defining when the flow is activated'),
		actionsConfig: z
			.record(z.string(), map)
			.describe(
				'Actions configuration defining what the flow does when triggered',
			),
	}),
	'flows.delete': z.strictObject({
		id: segment.describe('Flow identifier'),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'flows.listExecutions': z.strictObject({
		id: segment.describe('Flow identifier'),
		blogId: id.describe('Id of the brand, from brands.list.'),
		status: z
			.enum(['completed', 'running', 'failed'])
			.optional()
			.describe('Filter by execution status'),
	}),
	'flows.getTimeline': z.strictObject({
		id: segment.describe('Flow identifier'),
		blogId: id.describe('Id of the brand, from brands.list.'),
		metric: z.string().describe('Metric name (sendings, interactions, ctr)'),
		scope: z
			.string()
			.optional()
			.describe(
				'Timeline scope: total (cumulative, default) or delta (daily count)',
			),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
	}),
	'flows.setStatus': z.strictObject({
		id: segment.describe('Flow identifier'),
		blogId: id.describe('Id of the brand, from brands.list.'),
		status: z.enum(['DRAFT', 'ACTIVE', 'INACTIVE']).describe('New flow status'),
	}),
	'hashtagTracker.list': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'hashtagTracker.start': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		start: dateTimeInfoInput,
		duration: z.number().int(),
		query: z.string(),
		networks: z.array(z.string()),
	}),
	'hashtagTracker.getDistribution': z.strictObject({
		id: segment,
		blogId: id.describe('Id of the brand, from brands.list.'),
		network: z
			.string()
			.describe(
				'Social network: facebook, instagram, twitter, linkedin, pinterest, youtube, tiktok, tiktokads, gmb, threads, bluesky or twitch.',
			),
		metric: z
			.string()
			.describe(
				'Metric of that network. analytics.getTimeline lists the names.',
			),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
		subject: z
			.string()
			.optional()
			.describe(
				'What to measure, such as account, posts, reels or stories. Instagram needs it.',
			),
	}),
	'inbox.listConversations': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		provider: z
			.string()
			.describe('Network in lower case, such as instagram or facebook.'),
	}),
	'inbox.sendMessage': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		provider: z.string(),
		conversationId: id,
		recipient: z.string(),
		text: z.string().optional(),
		attachment: z.string().optional(),
	}),
	'inbox.checkMessageAccess': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		provider: z
			.string()
			.describe(
				'Provider where you want to verify authorization. Example: INSTAGRAM, TWITTER,...',
			),
	}),
	'inbox.listNotes': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		participantScreenNames: z.array(z.string()).optional(),
		participantAccountIds: z.array(id).optional(),
		provider: z
			.string()
			.describe('Network in lower case, such as instagram or facebook.'),
	}),
	'inbox.addNote': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		participantScreenName: z.string().optional(),
		participantAccountId: id.optional(),
		provider: z.string().optional(),
		content: z.string(),
	}),
	'inbox.listMentionable': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'inbox.updateNote': z.strictObject({
		noteId: segment.describe('Id of the note.'),
		blogId: id.describe('Id of the brand, from brands.list.'),
		participantScreenName: z.string().optional(),
		participantAccountId: id.optional(),
		provider: z.string().optional(),
		content: z.string(),
	}),
	'inbox.deleteNote': z.strictObject({
		noteId: segment.describe('Id of the note.'),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'inbox.listComments': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		provider: z
			.string()
			.describe('Network in lower case, such as instagram or facebook.'),
	}),
	'inbox.replyToComment': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		provider: z.string(),
		objectId: id,
		text: z.string().optional(),
		attachment: z.string().optional(),
	}),
	'inbox.deleteComment': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		provider: z
			.string()
			.describe('Network in lower case, such as instagram or facebook.'),
		commentId: id,
	}),
	'inbox.checkCommentAccess': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		provider: z
			.string()
			.describe('Network in lower case, such as instagram or facebook.'),
	}),
	'inbox.listReviews': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		provider: z
			.string()
			.describe('Network in lower case, such as instagram or facebook.'),
	}),
	'inbox.replyToReview': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		provider: z.string(),
		reviewId: id,
		text: z.string().optional(),
		attachment: z.string().optional(),
	}),
	'inbox.deleteReviewReply': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		provider: z.string(),
		reviewId: id,
	}),
	'inbox.setStatus': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		provider: z.string(),
		conversationType: z.string(),
		conversationId: id,
		status: z.string(),
	}),
	'media.searchPhotos': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		query: z.string().optional(),
		orientation: z.string().optional(),
		size: z.string().optional(),
		color: z.string().optional(),
		lang: z.string().optional(),
		page: z.number().int().optional().describe('Page number.'),
	}),
	'media.searchVideos': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		query: z.string().optional(),
		orientation: z.string().optional(),
		size: z.string().optional(),
		lang: z.string().optional(),
		page: z.number().int().optional().describe('Page number.'),
		minWidth: z.number().int().optional(),
		minHeight: z.number().int().optional(),
		minDuration: z.number().int().optional(),
		maxDuration: z.number().int().optional(),
	}),
	'notifications.list': z.strictObject({
		page: z.number().int().min(0).describe('Page number (0-based)'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(50)
			.describe('Number of results per page'),
		unreadOnly: z.boolean().describe('Only return unread notifications'),
	}),
	'notifications.markAllRead': z.strictObject({}),
	'notifications.countUnread': z.strictObject({}),
	'notifications.markRead': z.strictObject({
		id: segment.describe('Notification id'),
		read: z.boolean().describe('true to mark as read, false to mark as unread'),
	}),
	'organizations.list': z.strictObject({}),
	'organizations.listBrands': z.strictObject({
		organizationId: segment.describe('Id of the organization'),
	}),
	'dashboards.list': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'dashboards.create': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		title: z.string().describe('Title of the Performance Dashboard'),
		description: z
			.string()
			.describe('Description of the Performance Dashboard'),
		from: dateTimeInfoInput.optional(),
		to: dateTimeInfoInput.optional(),
		networks: z
			.array(z.string())
			.describe('List of networks configured for the dashboard'),
		autoCategorize: z
			.boolean()
			.optional()
			.describe('Whether to trigger automatic post categorization on creation'),
		viewsGoal: z
			.number()
			.int()
			.optional()
			.describe(
				'Optional goal: total impressions to reach (organic + ads). Available on any dashboard.',
			),
		interactionsGoal: z
			.number()
			.int()
			.optional()
			.describe(
				"Optional goal: organic interactions to reach. Requires at least one organic network among 'networks'.",
			),
		clicksGoal: z
			.number()
			.int()
			.optional()
			.describe(
				"Optional goal: paid clicks to reach. Requires at least one ads network among 'networks'.",
			),
		contentSource: z
			.enum(['manual', 'tags'])
			.optional()
			.describe(
				"How the content is chosen: 'manual' (default, added by hand) or 'tags' (recalculated from the brand tags; needs the Advanced Analytics add-on). Cannot change later.",
			),
		tagIds: z
			.array(id)
			.optional()
			.describe(
				"Tag dashboards only: at least one live brand tag id; with tagMatch 'all', at most 20.",
			),
		tagMatch: z
			.enum(['any', 'all'])
			.optional()
			.describe(
				"Tag dashboards only: content needs 'any' (default) or 'all' of tagIds.",
			),
		rollingDays: z
			.number()
			.int()
			.max(365)
			.optional()
			.describe(
				'Tag dashboards only: last X days up to yesterday, 1 to 365, instead of from/to.',
			),
	}),
	'dashboards.countTagged': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		networks: z.array(z.string()).describe('Networks of the dashboard.'),
		tagIds: z
			.array(id)
			.describe(
				"Brand tag ids, at least one; with tagMatch 'all', at most 20.",
			),
		tagMatch: z
			.string()
			.optional()
			.describe("'any' (default) or 'all' of tagIds."),
		from: z
			.string()
			.optional()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.optional()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
		rollingDays: z
			.number()
			.int()
			.optional()
			.describe(
				'Last X days up to yesterday in the brand zone, 1 to 365, instead of from and to.',
			),
	}),
	'dashboards.get': z.strictObject({
		dashboardId: segment.describe('Dashboard id.'),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'dashboards.update': z.strictObject({
		dashboardId: segment.describe('Dashboard id.'),
		blogId: id.describe('Id of the brand, from brands.list.'),
		confirmContentRemoval: z
			.boolean()
			.optional()
			.describe(
				'Whether the user confirmed removing the content the new dates leave out. Without it, a change that removes content answers 409 and changes nothing.',
			),
		title: z.string().optional().describe('Dashboard title.'),
		description: z.string().optional().describe('Dashboard description.'),
		viewsGoal: z
			.number()
			.int()
			.optional()
			.describe('Views/impressions goal to reach. Available on any dashboard.'),
		interactionsGoal: z
			.number()
			.int()
			.optional()
			.describe(
				'Interactions goal to reach. Requires at least one organic network in the dashboard.',
			),
		clicksGoal: z
			.number()
			.int()
			.optional()
			.describe(
				'Paid clicks goal to reach. Requires at least one ads network in the dashboard.',
			),
		from: dateTimeInfoInput.optional(),
		to: dateTimeInfoInput.optional(),
		tagIds: z
			.array(id)
			.optional()
			.describe(
				"Tag dashboards only: at least one live brand tag id, replacing the current ones; with tagMatch 'all', at most 20.",
			),
		tagMatch: z
			.enum(['any', 'all'])
			.optional()
			.describe(
				"Tag dashboards only: content needs 'any' or 'all' of the tags.",
			),
		rollingDays: z
			.number()
			.int()
			.max(365)
			.optional()
			.describe(
				"Tag dashboards only: last X days up to yesterday, 1 to 365. Listing 'rolling_days' without it goes back to fixed dates, which then need 'from_date' and 'to_date'.",
			),
	}),
	'dashboards.delete': z.strictObject({
		dashboardId: segment.describe('Dashboard id to delete.'),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'dashboards.getAnalytics': z.strictObject({
		dashboardId: segment.describe('Dashboard id'),
		blogId: id.describe('Id of the brand, from brands.list.'),
		networks: z.array(z.string()).optional(),
	}),
	'dashboards.getShareLink': z.strictObject({
		dashboardId: segment.describe('Dashboard ID'),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'dashboards.createShareLink': z.strictObject({
		dashboardId: segment.describe('Dashboard ID'),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'dashboards.deleteShareLink': z.strictObject({
		dashboardId: segment.describe('Dashboard ID'),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'dashboards.listAvailableContent': z.strictObject({
		dashboardId: segment.describe('Dashboard id'),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'dashboards.listBestPosts': z.strictObject({
		dashboardId: segment.describe('Dashboard id'),
		blogId: id.describe('Id of the brand, from brands.list.'),
		metric: z
			.string()
			.describe('Metric to rank by: impressions or interactions'),
	}),
	'dashboards.listBestPostsByNetwork': z.strictObject({
		dashboardId: segment.describe('Dashboard id'),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'dashboards.getProgress': z.strictObject({
		dashboardId: segment.describe('Id of the dashboard, from dashboards.list.'),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'dashboards.listContent': z.strictObject({
		dashboardId: segment.describe('Dashboard id'),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'dashboards.addContent': z.strictObject({
		dashboardId: segment.describe('Dashboard id'),
		blogId: id.describe('Id of the brand, from brands.list.'),
		contents: z
			.array(performanceDashboardContentIndexInput)
			.describe('List of content items to be added to the dashboard'),
		campaigns: z
			.array(performanceDashboardCampaignIndexInput)
			.describe('List of campaign items to be added to the dashboard'),
	}),
	'dashboards.removeContent': z.strictObject({
		dashboardId: segment.describe('Dashboard id to delete.'),
		blogId: id.describe('Id of the brand, from brands.list.'),
		contents: z
			.array(performanceDashboardContentIndexInput)
			.describe('List of content items to be added to the dashboard'),
		campaigns: z
			.array(performanceDashboardCampaignIndexInput)
			.describe('List of campaign items to be added to the dashboard'),
	}),
	'dashboards.exportContent': z.strictObject({
		dashboardId: segment.describe('Dashboard id'),
		blogId: id.describe('Id of the brand, from brands.list.'),
		network: z
			.string()
			.optional()
			.describe(
				'Network or ads platform to export, addressed by the very token the content-metrics response hands back. Required: the file holds one network.',
			),
		type: z
			.string()
			.optional()
			.describe(
				'(Optional) Content types to export, comma separated. Omit it to export every type the network has in the dashboard.',
			),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
	}),
	'dashboards.getInsights': z.strictObject({
		dashboardId: segment.describe('Dashboard id'),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'dashboards.updateInsights': z.strictObject({
		dashboardId: segment.describe('Dashboard id'),
		blogId: id.describe('Id of the brand, from brands.list.'),
		section: z.string().describe('Section id, e.g. instagram, googleAds'),
		content: z
			.array(insightBlockInput)
			.describe(
				'Ordered boxes of the section (0 to 4). An empty list clears the section.',
			),
	}),
	'dashboards.regenerateInsights': z.strictObject({
		dashboardId: segment.describe('Dashboard id'),
		blogId: id.describe('Id of the brand, from brands.list.'),
		section: z.string().describe('Section id, e.g. instagram, googleAds'),
	}),
	'dashboards.countPlanned': z.strictObject({
		dashboardId: segment.describe('Dashboard id'),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'dashboards.sync': z.strictObject({
		dashboardId: segment.describe('Dashboard id to sync.'),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'studio.listReports': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		forNotifications: z
			.boolean()
			.optional()
			.describe('Filter for notifications'),
		includeTotalVersions: z
			.boolean()
			.optional()
			.describe('Include total number of non-deleted versions per report'),
	}),
	'studio.createReport': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		prompt: z.string().describe('User prompt for the report generation'),
		mode: z.enum(['Guided', 'Expert']).optional().describe('Generation mode'),
		customLogoUrl: z
			.string()
			.optional()
			.describe(
				'Public URL of a custom logo to display in the anonymous viewer header. Must be an HTTPS URL hosted on a Metricool S3/CDN domain. If null, the default Metricool logo is used.',
			),
	}),
	'studio.createFromTemplate': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		templateType: z
			.string()
			.describe('Identifier of the shortcut template to apply'),
		network: z
			.string()
			.optional()
			.describe(
				"Social network the shortcut targets. Required for every template except 'year-in-review', which covers every connected network of the brand and must not send it. Only 'instagram' for 'instagram-benchmark'.",
			),
		brandIds: z
			.array(id)
			.describe(
				"Brand (blog) identifiers the shortcut report covers. Exactly one for 'instagram-benchmark'.",
			),
		mainPeriod: studioPeriodInput.describe('Date range of a Studio period'),
		comparisonPeriod: studioPeriodInput
			.optional()
			.describe('Date range of a Studio period'),
		tableName: z
			.string()
			.optional()
			.describe(
				"Source table the insight is built from. Required for the 'table-insights' template; unused for 'compare-periods' and 'instagram-benchmark' and not allowed for 'year-in-review'.",
			),
		question: z
			.string()
			.optional()
			.describe(
				"Predefined question the insight answers. Required for the 'table-insights' template; unused for 'compare-periods' and 'instagram-benchmark' and not allowed for 'year-in-review'.",
			),
		sortDirection: z
			.string()
			.optional()
			.describe(
				"Ranking direction ('asc' or 'desc') for the topContent charts of 'table-insights' and 'instagram-benchmark', overriding the template's default. Unused for 'compare-periods' and not allowed for 'year-in-review'.",
			),
		prompt: z.string().describe('User prompt saved for refresh'),
	}),
	'studio.deleteReport': z.strictObject({
		reportId: segment.describe('Report ID'),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'studio.getShareLink': z.strictObject({
		reportId: segment.describe('Report ID'),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'studio.createShareLink': z.strictObject({
		reportId: segment.describe('Report ID'),
		blogId: id.describe('Id of the brand, from brands.list.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
	}),
	'studio.deleteShareLink': z.strictObject({
		reportId: segment.describe('Report ID'),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'studio.listVersions': z.strictObject({
		reportId: segment.describe('Report ID'),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'studio.getActiveVersion': z.strictObject({
		reportId: segment.describe('Report ID'),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'studio.getVersion': z.strictObject({
		versionId: segment.describe('Version ID'),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'studio.deleteVersion': z.strictObject({
		versionId: segment.describe('Version ID'),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'studio.getProgress': z.strictObject({
		versionId: segment.describe('Version ID'),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'posts.bestTimes': z.strictObject({
		provider: segment.describe(
			'supported values: facebook, instagram, tiktok, linkedin, youtube',
		),
		blogId: id.describe('Id of the brand, from brands.list.'),
		start: z
			.string()
			.optional()
			.describe(
				"The start date from you want to return the besttimes. ('2011-12-03T10:15:30')",
			),
		end: z
			.string()
			.optional()
			.describe(
				"The date until you want to return the besttimes. ('2011-12-04T10:15:30')",
			),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
	}),
	'networks.listPinterestBoards': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'networks.createPinterestBoard': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		id: id.optional(),
		name: z.string(),
		description: z.string().optional(),
		owner: boardOwnerInput.optional(),
		privacy: z.string().optional(),
	}),
	'calendars.list': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		language: z.string().optional().describe('calendar language'),
	}),
	'calendars.listAssigned': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		language: z.string().optional().describe('calendar language'),
	}),
	'calendars.preview': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		url: z.string().describe('Public url to ics calendar file'),
	}),
	'networks.listFacebookAudio': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		type: z.string(),
	}),
	'networks.listInstagramCatalogs': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'networks.searchInstagramAudio': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		searchQuery: z.string().optional(),
		musicCursor: z.string().optional(),
		originalSoundCursor: z.string().optional(),
		limit: z.number().int().optional().describe('How many to return.'),
	}),
	'networks.getInstagramAudio': z.strictObject({
		audioId: segment,
		blogId: id.describe('Id of the brand, from brands.list.'),
		title: z
			.string()
			.optional()
			.describe(
				'Optional - audio title used as fallback search when the id lookup fails',
			),
	}),
	'networks.canTagProducts': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'networks.searchLinkedinMentions': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		q: z.string().optional().describe('Text entered in the search field'),
	}),
	'networks.listInstagramProducts': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		catalogId: id.describe(
			'Id of the catalog, from networks.listInstagramCatalogs.',
		),
		q: z.string().optional().describe('Text to search for.'),
	}),
	'networks.canLimitThreadsCountries': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'networks.getTiktokCreator': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'networks.listTiktokTracks': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		genre: z
			.string()
			.optional()
			.describe('Optional - Filter by genre (default: ALL)'),
		countryCode: z
			.string()
			.optional()
			.describe('Optional - Filter by country code (default: US)'),
		dateRange: z
			.string()
			.optional()
			.describe('Optional - Filter by date range (default: 7DAY)'),
	}),
	'networks.listYoutubeCategories': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		lang: z.string().optional(),
	}),
	'networks.listYoutubePlaylists': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		refresh: z
			.boolean()
			.optional()
			.describe('If true, playlists will be refreshed from YouTube'),
	}),
	'posts.count': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'library.listPosts': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		tags: z
			.array(z.number().int())
			.optional()
			.describe(
				'OR filter by brand tag id; omitted or empty returns every post.',
			),
	}),
	'library.createPost': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		shortener: z.boolean().optional(),
		draft: z.boolean().optional(),
		commonData: libraryPostCommonConfigurationInput.optional(),
		media: z.array(libraryPostMediaInput).optional(),
		saveExternalMediaFiles: z.boolean().optional(),
		parentId: id.optional(),
		twitterData: twitterConfigurationInput.optional(),
		facebookData: facebookConfigurationInput.optional(),
		instagramData: instagramConfigurationInput.optional(),
		threadsData: threadsConfigurationInput.optional(),
		linkedinData: linkedinConfigurationInput.optional(),
		pinterestData: pinterestConfigurationInput
			.optional()
			.describe('Pinterest-specific options of a library post.'),
		tiktokData: tikTokConfigurationInput.optional(),
		youtubeData: youtubeConfigurationInput.optional(),
		gbpData: gbpConfigurationInput.optional(),
		blueskyData: blueskyConfigurationInput.optional(),
		descendants: z
			.array(libraryPostInput)
			.optional()
			.describe(
				'The next posts of the thread, each with the same fields as this one.',
			),
		tags: z.string().optional(),
		performanceDashboardIds: z.array(id).optional(),
		brandTagIds: z.array(id).optional(),
	}),
	'library.listAssignable': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'library.addTags': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		postIds: z.array(id).describe('Ids of the library posts to tag.'),
		brandTagIds: z
			.array(id)
			.describe('Live tags of the brand to add, never duplicated.'),
	}),
	'library.removeTags': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		postIds: z.array(id).describe('Ids of the library posts to untag.'),
		brandTagIds: z.array(id).describe('Tags to remove, never duplicated.'),
	}),
	'library.setStates': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		postIds: z
			.array(id)
			.describe(
				'Ids of the library posts to move. Must not be empty; duplicates are collapsed.',
			),
		stateId: id
			.optional()
			.describe(
				"Workflow state id to set on every post; null (or omitted) to move them to 'Sin asignar'.",
			),
	}),
	'library.getPost': z.strictObject({
		id: segment.describe('id of the library post.'),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'library.updatePost': z.strictObject({
		id: segment,
		blogId: id.describe('Id of the brand, from brands.list.'),
		shortener: z.boolean().optional(),
		draft: z.boolean().optional(),
		commonData: libraryPostCommonConfigurationInput.optional(),
		media: z.array(libraryPostMediaInput).optional(),
		saveExternalMediaFiles: z.boolean().optional(),
		parentId: id.optional(),
		twitterData: twitterConfigurationInput.optional(),
		facebookData: facebookConfigurationInput.optional(),
		instagramData: instagramConfigurationInput.optional(),
		threadsData: threadsConfigurationInput.optional(),
		linkedinData: linkedinConfigurationInput.optional(),
		pinterestData: pinterestConfigurationInput
			.optional()
			.describe('Pinterest-specific options of a library post.'),
		tiktokData: tikTokConfigurationInput.optional(),
		youtubeData: youtubeConfigurationInput.optional(),
		gbpData: gbpConfigurationInput.optional(),
		blueskyData: blueskyConfigurationInput.optional(),
		descendants: z
			.array(libraryPostInput)
			.optional()
			.describe(
				'The next posts of the thread, each with the same fields as this one.',
			),
		tags: z.string().optional(),
		performanceDashboardIds: z.array(id).optional(),
		brandTagIds: z.array(id).optional(),
	}),
	'library.deletePost': z.strictObject({
		id: segment.describe('id of the library post'),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'library.listPostEvents': z.strictObject({
		id: segment.describe('id of the library post.'),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'library.setAssignee': z.strictObject({
		postId: segment.describe('id of the library post.'),
		blogId: id.describe('Id of the brand, from brands.list.'),
		assigneeUserId: id
			.optional()
			.describe('Regular user id to assign; null (or omitted) to unassign.'),
		assigneeAgencyUserId: id
			.optional()
			.describe(
				'Agency user id (agency end client) to assign; null (or omitted) to unassign. Mutually exclusive with assigneeUserId.',
			),
	}),
	'library.setState': z.strictObject({
		postId: segment.describe('id of the library post.'),
		blogId: id.describe('Id of the brand, from brands.list.'),
		stateId: id
			.optional()
			.describe(
				"Workflow state id to set; null (or omitted) to move the post to 'Sin asignar'.",
			),
	}),
	'library.listStates': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'library.createState': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		name: z.string().describe('Display name of the state (1-20 characters).'),
		color: z.string().describe('Color of the state in #RRGGBB hex format.'),
	}),
	'library.updateState': z.strictObject({
		stateId: segment.describe('id of the workflow state.'),
		blogId: id.describe('Id of the brand, from brands.list.'),
		name: z.string().describe('Display name of the state (1-20 characters).'),
		color: z.string().describe('Color of the state in #RRGGBB hex format.'),
	}),
	'library.deleteState': z.strictObject({
		stateId: segment.describe('id of the workflow state.'),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'library.moveState': z.strictObject({
		stateId: segment.describe('id of the workflow state.'),
		blogId: id.describe('Id of the brand, from brands.list.'),
		position: z
			.number()
			.int()
			.min(0)
			.describe("0-based target position among the brand's states."),
	}),
	'posts.listMentionable': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'posts.list': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		start: z
			.string()
			.describe(
				"The start date from you want to return the posts. ('2011-12-03T10:15:30')",
			),
		end: z
			.string()
			.describe(
				"The date until you want to return the posts. ('2011-12-04T10:15:30')",
			),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
	}),
	'posts.createDraft': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		publicationDate: dateTimeInfoInput.describe(
			'When to publish: local time with its time zone.',
		),
		text: z.string(),
		firstCommentText: z.string().optional(),
		providers: z
			.array(providerStatusInput)
			.describe(
				'Networks to publish on, such as [{"network": "facebook"}]. Networks: facebook, instagram, twitter, linkedin, pinterest, youtube, tiktok, gmb, threads, bluesky, twitch.',
			),
		media: z
			.array(z.string())
			.optional()
			.describe(
				'Public links to pictures or videos. media.normalizeUrl gives a lasting link.',
			),
		autoPublish: z
			.boolean()
			.optional()
			.describe(
				'true publishes the post by itself at publicationDate. false sends a reminder to publish it by hand.',
			),
		saveExternalMediaFiles: z.boolean().optional(),
		mediaAltText: z.array(z.string()).optional(),
		shortener: z.boolean().optional(),
		location: scheduledPostLocationInput.optional(),
		videoCoverMilliseconds: z.number().int().optional(),
		videoThumbnailUrl: z.string().optional(),
		parentId: id.optional(),
		twitterData: scheduledPostTwitterDataInput.optional(),
		facebookData: scheduledPostFacebookDataInput.optional(),
		smartLinkData: scheduledPostSmartLinkDataInput.optional(),
		instagramData: scheduledPostInstagramDataInput.optional(),
		pinterestData: scheduledPostPinterestDataInput
			.optional()
			.describe('Pinterest-specific options of a scheduled post.'),
		youtubeData: scheduledPostYoutubeDataInput.optional(),
		tiktokData: scheduledPostTikTokDataInput.optional(),
		linkedinData: scheduledPostLinkedinDataInput.optional(),
		gmbData: scheduledPostGmbDataInput.optional(),
		descendants: z
			.array(scheduledPostInput)
			.optional()
			.describe(
				'The next posts of the thread, each with the same fields as this one.',
			),
		postApprovalData: scheduledPostApprovalDataInput.optional(),
		threadsData: scheduledPostThreadsDataInput
			.optional()
			.describe('Threads-specific settings of a scheduled post'),
		blueskyData: scheduledPostBlueskyDataInput.optional(),
		libraryPostId: id.optional(),
		performanceDashboardIds: z.array(id).optional(),
		brandTagIds: z
			.array(id)
			.optional()
			.describe(
				'Ids of the brand tags to apply: absent keeps the current ones, empty removes them all, a list replaces them. Ids that are not live tags of the brand are ignored; at most 20.',
			),
	}),
	'posts.schedule': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		publicationDate: dateTimeInfoInput.describe(
			'When to publish: local time with its time zone.',
		),
		text: z.string(),
		firstCommentText: z.string().optional(),
		providers: z
			.array(providerStatusInput)
			.describe(
				'Networks to publish on, such as [{"network": "facebook"}]. Networks: facebook, instagram, twitter, linkedin, pinterest, youtube, tiktok, gmb, threads, bluesky, twitch.',
			),
		media: z
			.array(z.string())
			.optional()
			.describe(
				'Public links to pictures or videos. media.normalizeUrl gives a lasting link.',
			),
		autoPublish: z
			.boolean()
			.optional()
			.describe(
				'true publishes the post by itself at publicationDate. false sends a reminder to publish it by hand.',
			),
		saveExternalMediaFiles: z.boolean().optional(),
		mediaAltText: z.array(z.string()).optional(),
		shortener: z.boolean().optional(),
		location: scheduledPostLocationInput.optional(),
		videoCoverMilliseconds: z.number().int().optional(),
		videoThumbnailUrl: z.string().optional(),
		parentId: id.optional(),
		twitterData: scheduledPostTwitterDataInput.optional(),
		facebookData: scheduledPostFacebookDataInput.optional(),
		smartLinkData: scheduledPostSmartLinkDataInput.optional(),
		instagramData: scheduledPostInstagramDataInput.optional(),
		pinterestData: scheduledPostPinterestDataInput
			.optional()
			.describe('Pinterest-specific options of a scheduled post.'),
		youtubeData: scheduledPostYoutubeDataInput.optional(),
		tiktokData: scheduledPostTikTokDataInput.optional(),
		linkedinData: scheduledPostLinkedinDataInput.optional(),
		gmbData: scheduledPostGmbDataInput.optional(),
		descendants: z
			.array(scheduledPostInput)
			.optional()
			.describe(
				'The next posts of the thread, each with the same fields as this one.',
			),
		postApprovalData: scheduledPostApprovalDataInput.optional(),
		threadsData: scheduledPostThreadsDataInput
			.optional()
			.describe('Threads-specific settings of a scheduled post'),
		blueskyData: scheduledPostBlueskyDataInput.optional(),
		libraryPostId: id.optional(),
		performanceDashboardIds: z.array(id).optional(),
		brandTagIds: z
			.array(id)
			.optional()
			.describe(
				'Ids of the brand tags to apply: absent keeps the current ones, empty removes them all, a list replaces them. Ids that are not live tags of the brand are ignored; at most 20.',
			),
	}),
	'reviews.request': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		approvalData: scheduledPostApprovalDataInput,
		posts: z.array(scheduledPostInput),
	}),
	'reviews.getSettings': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'posts.addTags': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		postIds: z
			.array(id)
			.describe(
				'Planner posts to modify, as the planner listing returns them; a repeated id counts once.',
			),
		brandTagIds: z
			.array(id)
			.describe(
				'Live tags of the brand to add to every post, never duplicated.',
			),
	}),
	'posts.removeTags': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		postIds: z
			.array(id)
			.describe(
				'Planner posts to modify, as the planner listing returns them; a repeated id counts once.',
			),
		brandTagIds: z
			.array(id)
			.describe(
				'Live tags of the brand to remove from every post, keeping the rest.',
			),
	}),
	'posts.listDeleted': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
		page: z.number().int().min(0).optional().describe('Page. Default value 0'),
		pageSize: z
			.number()
			.int()
			.min(10)
			.max(1000)
			.optional()
			.describe('Number of results per page'),
		orderBy: z
			.string()
			.describe(
				'Order by field. Available values: publishDate and deletionDate',
			),
		orderDirection: z.string().describe('Order direction'),
	}),
	'posts.restore': z.strictObject({
		id: segment.describe('id of the deleted scheduled post.'),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'networks.getInstagramPublishing': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'posts.get': z.strictObject({
		id: segment.describe('id of the scheduled post.'),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'posts.update': z.strictObject({
		id: segment,
		blogId: id.describe('Id of the brand, from brands.list.'),
		publicationDate: dateTimeInfoInput.describe(
			'When to publish: local time with its time zone.',
		),
		text: z.string(),
		firstCommentText: z.string().optional(),
		providers: z
			.array(providerStatusInput)
			.describe(
				'Networks to publish on, such as [{"network": "facebook"}]. Networks: facebook, instagram, twitter, linkedin, pinterest, youtube, tiktok, gmb, threads, bluesky, twitch.',
			),
		media: z
			.array(z.string())
			.optional()
			.describe(
				'Public links to pictures or videos. media.normalizeUrl gives a lasting link.',
			),
		autoPublish: z
			.boolean()
			.optional()
			.describe(
				'true publishes the post by itself at publicationDate. false sends a reminder to publish it by hand.',
			),
		saveExternalMediaFiles: z.boolean().optional(),
		mediaAltText: z.array(z.string()).optional(),
		shortener: z.boolean().optional(),
		draft: z.boolean().optional(),
		location: scheduledPostLocationInput.optional(),
		videoCoverMilliseconds: z.number().int().optional(),
		videoThumbnailUrl: z.string().optional(),
		parentId: id.optional(),
		twitterData: scheduledPostTwitterDataInput.optional(),
		facebookData: scheduledPostFacebookDataInput.optional(),
		smartLinkData: scheduledPostSmartLinkDataInput.optional(),
		instagramData: scheduledPostInstagramDataInput.optional(),
		pinterestData: scheduledPostPinterestDataInput
			.optional()
			.describe('Pinterest-specific options of a scheduled post.'),
		youtubeData: scheduledPostYoutubeDataInput.optional(),
		tiktokData: scheduledPostTikTokDataInput.optional(),
		linkedinData: scheduledPostLinkedinDataInput.optional(),
		gmbData: scheduledPostGmbDataInput.optional(),
		descendants: z
			.array(scheduledPostInput)
			.optional()
			.describe(
				'The next posts of the thread, each with the same fields as this one.',
			),
		uuid: z.string().optional(),
		postApprovalData: scheduledPostApprovalDataInput.optional(),
		threadsData: scheduledPostThreadsDataInput
			.optional()
			.describe('Threads-specific settings of a scheduled post'),
		blueskyData: scheduledPostBlueskyDataInput.optional(),
		libraryPostId: id.optional(),
		performanceDashboardIds: z.array(id).optional(),
		brandTagIds: z
			.array(id)
			.optional()
			.describe(
				'Ids of the brand tags to apply: absent keeps the current ones, empty removes them all, a list replaces them. Ids that are not live tags of the brand are ignored; at most 20.',
			),
	}),
	'posts.reschedule': z.strictObject({
		id: segment.describe('id of the post to update'),
		blogId: id.describe('Id of the brand, from brands.list.'),
		publicationDate: dateTimeInfoInput,
	}),
	'posts.delete': z.strictObject({
		id: segment.describe('id of the scheduled post'),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'reviews.decide': z.strictObject({
		id: segment.describe('id of the scheduled post.'),
		blogId: id.describe('Id of the brand, from brands.list.'),
		postUuid: z.string(),
		reviewerId: id,
		status: z.string(),
		noteContent: z.string().optional(),
	}),
	'posts.listNotes': z.strictObject({
		postId: segment.describe('Id of the post, from posts.list.'),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'posts.addNote': z.strictObject({
		postId: segment.describe('Id of the post, from posts.list.'),
		blogId: id.describe('Id of the brand, from brands.list.'),
		sourcePostId: id.optional(),
		content: z.string(),
	}),
	'posts.updateNote': z.strictObject({
		postId: segment.describe('Id of the post, from posts.list.'),
		noteId: segment.describe('Id of the note.'),
		blogId: id.describe('Id of the brand, from brands.list.'),
		content: z.string(),
	}),
	'posts.deleteNote': z.strictObject({
		postId: segment.describe('Id of the post, from posts.list.'),
		noteId: segment.describe('Id of the note.'),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'posts.listEvents': z.strictObject({
		uuid: segment.describe('The uuid of the post, from posts.list.'),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'reviews.listTasks': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		editorStatus: z.array(z.string()).optional(),
		reviewerStatus: z.array(z.string()).optional(),
	}),
	'reviews.decideMany': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		posts: z
			.array(approvalTaskDecisionTargetInput)
			.describe(
				'The posts to decide on. One target for a single action, several for bulk. At most 100 targets per call: a longer list is rejected with a 400 rather than truncated, so a decision is never applied to only part of what was sent. A target missing its brand or post id is rejected the same way, for the same reason.',
			),
		status: z
			.enum(['approved', 'rejected'])
			.describe('The decision, applied to every listed post.'),
		note: z
			.string()
			.optional()
			.describe(
				"Optional note; used only when rejecting. Attached as a post note and included in the rejection email to each post's creator.",
			),
	}),
	'reviews.countTasks': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'brands.create': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		brandLabel: z.string().describe('Name of the brand.'),
		organizationId: id
			.optional()
			.describe(
				'Organization to create the brand in, from organizations.list.',
			),
		picture: FileInputSchema.optional().describe(
			'PNG, JPEG or WebP, up to 1 MB and 2000 pixels a side.',
		),
	}),
	'brands.getConnectLink': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'brands.createConnectLink': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'brands.deleteConnectLink': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'brands.listInstagramFeed': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'brands.listYoutubeFeed': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		playlistId: id
			.optional()
			.describe(
				'Playlist ID (optional). If not provided, videos are fetched from the connected YouTube channel',
			),
	}),
	'brands.disconnectNetwork': z.strictObject({
		provider: segment.describe(
			'Network in lower case, such as instagram or facebook.',
		),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'catalogs.listCountries': z.strictObject({}),
	'catalogs.listRegions': z.strictObject({ region: segment }),
	'catalogs.listTimezones': z.strictObject({}),
	'savedTexts.list': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		savedTextType: z
			.string()
			.describe('Kind of saved text, as Metricool names it.'),
	}),
	'savedTexts.create': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		savedTextType: z
			.string()
			.describe('Kind of saved text, as Metricool names it.'),
		title: z.string(),
		text: z.string(),
		tags: z.array(z.string()).optional(),
		scope: z.string(),
	}),
	'savedTexts.listTags': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		savedTextType: z
			.string()
			.describe('Kind of saved text, as Metricool names it.'),
	}),
	'savedTexts.update': z.strictObject({
		savedTextId: segment,
		blogId: id.describe('Id of the brand, from brands.list.'),
		savedTextType: z
			.string()
			.describe('Kind of saved text, as Metricool names it.'),
		title: z.string(),
		text: z.string(),
		tags: z.array(z.string()).optional(),
		scope: z.string(),
	}),
	'savedTexts.delete': z.strictObject({
		savedTextId: segment,
		blogId: id.describe('Id of the brand, from brands.list.'),
		savedTextType: z
			.string()
			.describe('Kind of saved text, as Metricool names it.'),
	}),
	'account.getApiUsage': z.strictObject({
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		aggregation: z
			.string()
			.describe('Group the numbers by, such as DAY or MONTH.'),
		includeEndpoints: z.boolean().optional(),
	}),
	'smartLinks.list': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		slug: z.string().optional(),
	}),
	'smartLinks.create': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		appearance: z.record(z.string(), map).optional(),
		slug: z.string().optional(),
		name: z.string(),
		content: contentInput.optional(),
		youtubeFeed: z.string().optional(),
	}),
	'smartLinks.checkSlug': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		value: z.string(),
	}),
	'smartLinks.get': z.strictObject({
		id: segment,
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'smartLinks.update': z.strictObject({
		id: segment,
		blogId: id.describe('Id of the brand, from brands.list.'),
		appearance: z.record(z.string(), map).optional(),
		slug: z.string().optional(),
		name: z.string().optional(),
		content: contentInput.optional(),
		youtubeFeed: z.string().optional(),
	}),
	'smartLinks.delete': z.strictObject({
		id: segment,
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'smartLinks.listButtonClicks': z.strictObject({
		id: segment,
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
	}),
	'smartLinks.listImageClicks': z.strictObject({
		id: segment,
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
	}),
	'smartLinks.getTimeline': z.strictObject({
		id: segment,
		blogId: id.describe('Id of the brand, from brands.list.'),
		metric: z
			.string()
			.describe(
				'Metric of that network. analytics.getTimeline lists the names.',
			),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		itemId: id.optional(),
	}),
	'analytics.listTiktokMentionHashtags': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
	}),
	'analytics.listTiktokMentionKeywords': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
	}),
	'analytics.listTiktokMentions': z.strictObject({
		blogId: id.describe('Id of the brand, from brands.list.'),
		from: z
			.string()
			.describe('Start in ISO 8601, such as 2026-11-01T00:00:00+01:00.'),
		to: z
			.string()
			.describe('End in ISO 8601, such as 2026-11-30T23:59:59+01:00.'),
		timezone: z
			.string()
			.optional()
			.describe('Time zone name, such as Europe/Madrid.'),
	}),
	'calendars.assign': z.strictObject({
		calendarId: segment.describe('internal calendar id'),
		blogId: id.describe('Id of the brand, from brands.list.'),
		aggregationFrom: z.string().describe('Adding for a user or blog'),
	}),
	'calendars.unassign': z.strictObject({
		calendarId: segment.describe('internal calendar id'),
		blogId: id.describe('Id of the brand, from brands.list.'),
		removeFrom: z.string().describe('Erase calendar for a user or blog'),
	}),
	'calendars.refresh': z.strictObject({
		calendarId: segment.describe('Calendar ID'),
		blogId: id.describe('Id of the brand, from brands.list.'),
	}),
	'calendars.listEvents': z.strictObject({
		calendarId: segment.describe('Calendar identification'),
		blogId: id.describe('Id of the brand, from brands.list.'),
		initDate: z
			.string()
			.describe("init calendar period ('2025-02-01T00:00:00')"),
		endDate: z.string().describe("end calendar period ('2025-03-01T00:00:00')"),
		timeZone: z.string().describe('time zone'),
	}),
	'calendars.create': z.strictObject({
		calendarType: segment.describe('Calendar type'),
		blogId: id.describe('Id of the brand, from brands.list.'),
		url: z
			.string()
			.optional()
			.describe(
				'external url to access a public ICS file with this calendar information',
			),
		name: z.string().optional().describe('Calendar name'),
		description: z.string().optional().describe('Calendar description'),
		publicCalendar: z
			.boolean()
			.optional()
			.describe('Is this calendar visible to user?'),
		language: z.string().optional().describe('Calendar language'),
		aggregationFrom: z.string().describe('Adding for a user or blog'),
	}),
	'brands.get': z.strictObject({
		blogId: segment.describe('Id of the brand, from brands.list.'),
	}),
	'brands.update': z.strictObject({
		blogId: segment.describe('Id of the brand, from brands.list.'),
		label: z.string().optional(),
		title: z.string().optional(),
		description: z.string().optional(),
		timezone: z.string().optional(),
	}),
	'brands.delete': z.strictObject({
		blogId: segment.describe('Id of the brand, from brands.list.'),
		maxRecoveryDays: z
			.number()
			.int()
			.optional()
			.describe('Max recovery days for the deleted brand (max 45 days)'),
		agencyId: id
			.optional()
			.describe('Brand agency id (if the brand belongs to an agency)'),
	}),
	'tags.startAutoTagging': z.strictObject({
		blogId: segment.describe('Id of the brand, from brands.list.'),
		tagIds: z
			.array(id)
			.describe('Live tags of the brand to add to the matched posts.'),
		from: z
			.string()
			.describe('First day of the range, inclusive, in the timezone.'),
		to: z
			.string()
			.describe(
				'Last day of the range, inclusive, in the timezone; at most one year after from.',
			),
		timezone: z.string().describe('Timezone of the range.'),
		networks: z
			.array(z.string())
			.describe('Network ids whose posts are considered.'),
		contentTypes: z
			.array(z.string())
			.describe(
				'Where the posts come from: ANALYTICS, COMPETITORS and/or PLANNER.',
			),
		prompt: z.string().describe('What the posts to tag are about.'),
		newTagIds: z
			.array(id)
			.optional()
			.describe(
				'Tags of tagIds created on the fly in the launch modal; optional, every one must be in tagIds.',
			),
	}),
	'tags.getAutoTagging': z.strictObject({
		blogId: segment.describe('Id of the brand, from brands.list.'),
		runId: segment.describe('id of the run.'),
	}),
	'tags.listAutoTagged': z.strictObject({
		blogId: segment.describe('Id of the brand, from brands.list.'),
		runId: segment.describe('id of the run.'),
		type: z.string().describe('ANALYTICS, COMPETITORS or PLANNER.'),
		outcome: z.string().describe('TAGGED, NOT_TAGGED or REMOVED.'),
		reason: z
			.string()
			.optional()
			.describe(
				'TAG_LIMIT, NOT_FOUND, TAGS_DELETED or ALREADY_TAGGED; only with outcome NOT_TAGGED.',
			),
		page: z.number().int().min(0).describe('0-based page.'),
		pageSize: z.number().int().min(1).describe('Posts per page, at most 100.'),
	}),
	'tags.undoAutoTagging': z.strictObject({
		blogId: segment.describe('Id of the brand, from brands.list.'),
		runId: segment.describe('id of the run.'),
		items: z.array(autoTaggingItemKeyInput).describe('Posts of the run.'),
		tagIds: z
			.array(id)
			.optional()
			.describe(
				'Tags to take off every post, like the bulk actions; only the ones the run added to each post are removed, never the ones it already had. Absent: every tag the run added.',
			),
	}),
	'brands.getFeed': z.strictObject({
		blogId: segment.describe('Id of the brand, from brands.list.'),
	}),
	'brands.setFeed': z.strictObject({
		blogId: segment.describe('Id of the brand, from brands.list.'),
		feedUrl: z.string().optional(),
	}),
	'brands.deletePicture': z.strictObject({
		blogId: segment.describe('Id of the brand, from brands.list.'),
	}),
	'brands.setPicture': z.strictObject({
		blogId: segment.describe('Id of the brand, from brands.list.'),
		picture: FileInputSchema.describe(
			'PNG, JPEG or WebP, up to 1 MB and 2000 pixels a side.',
		),
	}),
	'tags.list': z.strictObject({
		blogId: segment.describe('Id of the brand, from brands.list.'),
		details: z
			.boolean()
			.optional()
			.describe(
				"Adds each tag's usage and creator, for the tag management screen; the tag pickers leave it out.",
			),
	}),
	'tags.create': z.strictObject({
		blogId: segment.describe('Id of the brand, from brands.list.'),
		name: z
			.string()
			.describe(
				'Tag name, 1-50 characters once whitespace is collapsed and trimmed; unique within the brand ignoring case, without commas.',
			),
		color: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Tag color in #RRGGBB hex format, or #RRGGBBAA with alpha, case-insensitive. Null or absent for no color.',
			),
	}),
	'tags.createMany': z.strictObject({
		blogId: segment.describe('Id of the brand, from brands.list.'),
		location: z
			.enum(['MCP'])
			.optional()
			.describe(
				'MCP, exactly and in uppercase, when the call comes from the MCP. Any other value answers 400; an empty value counts as absent. Each created tag is then tracked.',
			),
		names: z
			.array(z.string())
			.describe(
				'Tag names, each 1-50 characters once whitespace is collapsed and trimmed, without commas. Repeats ignoring case are created once.',
			),
	}),
	'tags.update': z.strictObject({
		blogId: segment.describe('Id of the brand, from brands.list.'),
		tagId: segment.describe('id of the tag.'),
		name: z
			.string()
			.describe(
				'Tag name, 1-50 characters once whitespace is collapsed and trimmed; unique within the brand ignoring case, without commas.',
			),
		color: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Tag color in #RRGGBB hex format, or #RRGGBBAA with alpha, case-insensitive. Null or absent for no color.',
			),
	}),
	'tags.delete': z.strictObject({
		blogId: segment.describe('Id of the brand, from brands.list.'),
		tagId: segment.describe('id of the tag.'),
	}),
};

export const metricoolEndpointOutputSchemas = {
	'networks.searchBlueskyAccounts': z.array(twitterEventReply),
	'networks.searchFacebookPlaces': z.array(facebookLocationReply),
	'networks.searchFacebookPages': z.array(twitterEventReply),
	'networks.suggestInstagramHashtags': z.record(z.string(), count),
	'media.normalizeUrl': z.looseObject({ url: z.string() }),
	'networks.searchXAccounts': z.array(twitterEventReply),
	'brands.restore': z.string(),
	'brands.list': z.array(publicBlogReply),
	'media.searchGifs': z.looseObject({
		data: z.array(imageObjectReply),
		pageInfo: pageInfoReply.nullish(),
	}),
	'hashtagTracker.get': hashtagReply,
	'hashtagTracker.getInstagramTimeline': z.record(
		z.string(),
		z.array(z.array(text)),
	),
	'hashtagTracker.listInstagramPosts': z.array(instagramPostReply),
	'hashtagTracker.listParticipants': z.array(htcontributorReply),
	'hashtagTracker.getTimeline': z.record(z.string(), z.array(z.array(text))),
	'hashtagTracker.listTrends': z.array(trendingTopicReply),
	'hashtagTracker.listXPosts': z.array(tweetReply),
	'hashtagTracker.countXPosts': z.record(z.string(), count),
	'hashtagTracker.delete': z.string(),
	'hashtagTracker.suggest': z.record(z.string(), count),
	'linkInBio.addButton': z.array(instagramLinkTreeReply),
	'linkInBio.deleteImage': z.array(instagramBioCatalogReply),
	'linkInBio.deleteButton': z.array(instagramLinkTreeReply),
	'linkInBio.updateButton': z.array(instagramLinkTreeReply),
	'linkInBio.updateImage': z.array(instagramBioCatalogReply),
	'linkInBio.listButtons': z.array(instagramLinkTreeReply),
	'linkInBio.listImages': z.array(instagramBioCatalogReply),
	'linkInBio.moveButton': z.array(instagramLinkTreeReply),
	'autolists.list': z.array(plannerListReply),
	'autolists.create': z.string(),
	'autolists.delete': z.array(plannerListReply),
	'autolists.setEnabled': z.array(plannerListReply),
	'autolists.get': z.looseObject({
		id: id,
		blogId: id.nullish(),
		name: text.nullish(),
		twitter: flag.nullish(),
		facebook: flag.nullish(),
		linkedin: flag.nullish(),
		instagram: flag.nullish(),
		pinterest: flag.nullish(),
		gmb: flag.nullish(),
		tiktok: flag.nullish(),
		youtube: flag.nullish(),
		threads: flag.nullish(),
		bluesky: flag.nullish(),
		repeat: flag.nullish(),
		random: flag.nullish(),
		enable: flag.nullish(),
		deleted: flag.nullish(),
		shortener: flag.nullish(),
		feedURL: text.nullish(),
		feedViewed: text.nullish(),
		feedUpdated: text.nullish(),
		feedEnabled: flag.nullish(),
		feedAddFirst: flag.nullish(),
		feedPrefix: text.nullish(),
		feedSufix: text.nullish(),
		postCharacters: count.nullish(),
		finalText: text.nullish(),
		nextMoment: text.nullish(),
		nextMomentStr: text.nullish(),
		postsCount: count.nullish(),
		timezone: text.nullish(),
		igAuto: flag.nullish(),
		igType: text.nullish(),
		pnBoardId: id.nullish(),
		pnPinNewFormat: flag.nullish(),
		ytType: text.nullish(),
		ytPrivacy: text.nullish(),
		ytMadeForKids: flag.nullish(),
		gmbType: text.nullish(),
		fbType: text.nullish(),
		igShowReelOnFeed: flag.nullish(),
		igShareTrialAutomatically: flag.nullish(),
		tkDisableComment: flag.nullish(),
		tkDisableDuet: flag.nullish(),
		tkDisableStitch: flag.nullish(),
		tkPrivacy: text.nullish(),
		tkCommercialContentThirdParty: flag.nullish(),
		tkCommercialContentOwnBrand: flag.nullish(),
		tkAutoAddMusic: flag.nullish(),
		tkIsAiGeneratedContent: flag.nullish(),
		autoTitle: flag.nullish(),
		inPreviewIncluded: flag.nullish(),
		posts: z.array(plannerListPostReply).nullish(),
		timings: z.array(plannerListTimingReply).nullish(),
	}),
	'autolists.listPosts': z.array(plannerListPostReply),
	'autolists.deletePost': z.array(plannerListPostReply),
	'autolists.deletePosts': z.array(plannerListPostReply),
	'autolists.previewFeed': z.record(z.string(), text),
	'autolists.addFeed': z.array(plannerListPostReply),
	'autolists.removeFeed': z.looseObject({
		id: id,
		blogId: id.nullish(),
		name: text.nullish(),
		twitter: flag.nullish(),
		facebook: flag.nullish(),
		linkedin: flag.nullish(),
		instagram: flag.nullish(),
		pinterest: flag.nullish(),
		gmb: flag.nullish(),
		tiktok: flag.nullish(),
		youtube: flag.nullish(),
		threads: flag.nullish(),
		bluesky: flag.nullish(),
		repeat: flag.nullish(),
		random: flag.nullish(),
		enable: flag.nullish(),
		deleted: flag.nullish(),
		shortener: flag.nullish(),
		feedURL: text.nullish(),
		feedViewed: text.nullish(),
		feedUpdated: text.nullish(),
		feedEnabled: flag.nullish(),
		feedAddFirst: flag.nullish(),
		feedPrefix: text.nullish(),
		feedSufix: text.nullish(),
		postCharacters: count.nullish(),
		finalText: text.nullish(),
		nextMoment: text.nullish(),
		nextMomentStr: text.nullish(),
		postsCount: count.nullish(),
		timezone: text.nullish(),
		igAuto: flag.nullish(),
		igType: text.nullish(),
		pnBoardId: id.nullish(),
		pnPinNewFormat: flag.nullish(),
		ytType: text.nullish(),
		ytPrivacy: text.nullish(),
		ytMadeForKids: flag.nullish(),
		gmbType: text.nullish(),
		fbType: text.nullish(),
		igShowReelOnFeed: flag.nullish(),
		igShareTrialAutomatically: flag.nullish(),
		tkDisableComment: flag.nullish(),
		tkDisableDuet: flag.nullish(),
		tkDisableStitch: flag.nullish(),
		tkPrivacy: text.nullish(),
		tkCommercialContentThirdParty: flag.nullish(),
		tkCommercialContentOwnBrand: flag.nullish(),
		tkAutoAddMusic: flag.nullish(),
		tkIsAiGeneratedContent: flag.nullish(),
		autoTitle: flag.nullish(),
		inPreviewIncluded: flag.nullish(),
		posts: z.array(plannerListPostReply).nullish(),
		timings: z.array(plannerListTimingReply).nullish(),
	}),
	'autolists.setPostEnabled': z.array(plannerListPostReply),
	'autolists.movePost': z.array(plannerListPostReply),
	'autolists.listTimes': z.array(plannerListTimingReply),
	'autolists.addTime': z.array(plannerListTimingReply),
	'autolists.deleteTime': z.array(plannerListTimingReply),
	'autolists.updateTime': z.array(plannerListTimingReply),
	'autolists.update': z.looseObject({
		id: id,
		blogId: id.nullish(),
		name: text.nullish(),
		twitter: flag.nullish(),
		facebook: flag.nullish(),
		linkedin: flag.nullish(),
		instagram: flag.nullish(),
		pinterest: flag.nullish(),
		gmb: flag.nullish(),
		tiktok: flag.nullish(),
		youtube: flag.nullish(),
		threads: flag.nullish(),
		bluesky: flag.nullish(),
		repeat: flag.nullish(),
		random: flag.nullish(),
		enable: flag.nullish(),
		deleted: flag.nullish(),
		shortener: flag.nullish(),
		feedURL: text.nullish(),
		feedViewed: text.nullish(),
		feedUpdated: text.nullish(),
		feedEnabled: flag.nullish(),
		feedAddFirst: flag.nullish(),
		feedPrefix: text.nullish(),
		feedSufix: text.nullish(),
		postCharacters: count.nullish(),
		finalText: text.nullish(),
		nextMoment: text.nullish(),
		nextMomentStr: text.nullish(),
		postsCount: count.nullish(),
		timezone: text.nullish(),
		igAuto: flag.nullish(),
		igType: text.nullish(),
		pnBoardId: id.nullish(),
		pnPinNewFormat: flag.nullish(),
		ytType: text.nullish(),
		ytPrivacy: text.nullish(),
		ytMadeForKids: flag.nullish(),
		gmbType: text.nullish(),
		fbType: text.nullish(),
		igShowReelOnFeed: flag.nullish(),
		igShareTrialAutomatically: flag.nullish(),
		tkDisableComment: flag.nullish(),
		tkDisableDuet: flag.nullish(),
		tkDisableStitch: flag.nullish(),
		tkPrivacy: text.nullish(),
		tkCommercialContentThirdParty: flag.nullish(),
		tkCommercialContentOwnBrand: flag.nullish(),
		tkAutoAddMusic: flag.nullish(),
		tkIsAiGeneratedContent: flag.nullish(),
		autoTitle: flag.nullish(),
		inPreviewIncluded: flag.nullish(),
		posts: z.array(plannerListPostReply).nullish(),
		timings: z.array(plannerListTimingReply).nullish(),
	}),
	'brands.listSyncTimes': z.record(z.string(), count),
	'audience.getAges': z.record(z.string(), count),
	'website.getTotal': count,
	'website.getTotals': z.record(z.string(), count),
	'audience.getCities': z.record(z.string(), count),
	'audience.getCountries': z.record(z.string(), count),
	'website.getDistribution': z.record(z.string(), count),
	'audience.getGendersByAge': z.array(genderAgeDistributionReply),
	'audience.getGenders': z.record(z.string(), count),
	'website.listPosts': z.array(publicPostReply),
	'reports.listTemplates': z.array(templateReportReply),
	'website.getTodayDistribution': z.record(z.string(), count),
	'website.getPageViewsByHour': z.record(z.string(), count),
	'website.listSessions': z.looseObject({
		sessions: z.array(visitorSessionReply),
		timeline: z.record(z.string(), count).nullish(),
	}),
	'website.getToday': z.record(z.string(), count),
	'website.getTimeline': z.array(z.array(text)),
	'audience.getTrafficSources': z.record(z.string(), count),
	'ads.listAdGroups': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(adgroupReply),
	}),
	'ads.listAds': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(adReply),
	}),
	'ads.getMetaAccount': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: fbAdsAccountDataReply,
	}),
	'ads.listCampaigns': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(campaignReply),
	}),
	'ads.listKeywords': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(keywordReply),
	}),
	'ads.listRecommendations': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: recommendationsResponseReply,
	}),
	'ads.applyRecommendations': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(applyRecommendationResultReply),
	}),
	'ads.applyRecommendation': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: flag,
	}),
	'analytics.getTotal': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: count,
	}),
	'analytics.listBlueskyFollowers': z.array(blueskyEventReply),
	'analytics.listTopPosts': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(brandSummaryPostReply),
	}),
	'ads.listMetaCampaigns': z.string().nullable(),
	'ads.listGoogleCampaigns': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(googleAdsCampaignReply),
	}),
	'ads.listTiktokCampaigns': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(tikTokAdsCampaignReply),
	}),
	'ads.getCampaignTotal': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: count,
	}),
	'ads.getCampaignTimeline': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(timelineSeriesReply),
	}),
	'competitors.findBlueskyAccounts': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(blueskyCompetitorReply),
	}),
	'competitors.findYoutubeAccounts': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(youtubeCompetitorReply),
	}),
	'analytics.listTwitchClips': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(twitchClipReply),
	}),
	'analytics.listInstagramCollabs': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(instagramCollabTableRowReply),
	}),
	'analytics.getInstagramCollabTimeline': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: instagramCollabsTimelineReply,
	}),
	'competitors.listBlueskyPosts': z.string().nullable(),
	'competitors.listBlueskyPostsOf': z.string().nullable(),
	'competitors.addTags': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: modifyAnalyticsContentTagsResultReply,
	}),
	'competitors.removeTags': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: modifyAnalyticsContentTagsResultReply,
	}),
	'competitors.listFacebookPosts': z.string().nullable(),
	'competitors.listFacebookPostsOf': z.string().nullable(),
	'competitors.listInstagramPosts': z.string().nullable(),
	'competitors.listInstagramPostsOf': z.string().nullable(),
	'competitors.listInstagramReelsOf': z.string().nullable(),
	'competitors.listTwitchVideos': z.string().nullable(),
	'competitors.listTwitchClipsOf': z.string().nullable(),
	'competitors.listTwitchVideosOf': z.string().nullable(),
	'competitors.listXPosts': z.string().nullable(),
	'competitors.listXPostsOf': z.string().nullable(),
	'competitors.listYoutubeVideos': z.string().nullable(),
	'competitors.listYoutubeVideosOf': z.string().nullable(),
	'competitors.getTotal': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: count,
	}),
	'competitors.getTimeline': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(timelineSeriesReply),
	}),
	'competitors.list': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(influencerReply),
	}),
	'competitors.add': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: flag,
	}),
	'competitors.remove': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: flag,
	}),
	'competitors.setFavorite': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: influencerReply,
	}),
	'analytics.addTags': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: modifyAnalyticsContentTagsResultReply,
	}),
	'analytics.removeTags': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: modifyAnalyticsContentTagsResultReply,
	}),
	'analytics.getDistribution': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(distributionItemReply),
	}),
	'analytics.listPopularHashtags': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(hashtagReply),
	}),
	'analytics.listGoogleBusinessKeywords': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(gbpKeywordReply),
	}),
	'ads.listGoogleKeywords': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(googleAdsKeywordReply),
	}),
	'analytics.listGoogleBusinessMedia': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(gbpMediaReply),
	}),
	'analytics.listLinkedinNewsletters': z.string().nullable(),
	'analytics.listBlueskyPosts': z.string().nullable(),
	'analytics.listFacebookPosts': z.string().nullable(),
	'analytics.listInstagramPosts': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(instagramPostReply),
	}),
	'analytics.listInstagramHashtags': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(instagramHashtagReply),
	}),
	'analytics.listLinkedinPosts': z.string().nullable(),
	'analytics.listPins': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(pinReply),
	}),
	'analytics.listThreadsPosts': z.string().nullable(),
	'analytics.listTiktokPosts': z.string().nullable(),
	'analytics.listXPosts': z.string().nullable(),
	'analytics.getXFollowsPerPost': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(twitterFollowsPerPostPointReply),
	}),
	'analytics.listFacebookReels': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(facebookReelReply),
	}),
	'analytics.listInstagramReels': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(instagramReelReply),
	}),
	'googleReviews.list': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(gbpReviewReply),
	}),
	'googleReviews.getReply': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: gbpReviewReplyReply,
	}),
	'googleReviews.reply': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: gbpReviewReplyReply,
	}),
	'googleReviews.deleteReply': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: text,
	}),
	'analytics.listFacebookStories': z.string().nullable(),
	'analytics.listInstagramStories': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(instagramStoryReply),
	}),
	'analytics.listTwitchSubscriptions': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(twitchSubscriptionReply),
	}),
	'analytics.getTwitchSubscriberTypes': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: twitchSubscriptionsDistributionReply,
	}),
	'analytics.getTimeline': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(timelineSeriesReply),
	}),
	'analytics.listXFollowers': z.array(twitterEventReply),
	'analytics.listTwitchVideos': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(twitchVideoReply),
	}),
	'website.checkTracking': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: webInactivityReply,
	}),
	'reports.list': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: pageDtoReportHistoryItemReply,
	}),
	'reports.get': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: reportStatusInfoReply,
	}),
	'reports.delete': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: flag,
	}),
	'flows.list': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(flowSummaryReply),
	}),
	'flows.create': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: flowResponseReply,
	}),
	'flows.getUsage': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: flowsConsumptionReply,
	}),
	'flows.getUsageByNetwork': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: flowsConsumptionBreakdownReply,
	}),
	'flows.checkInstagramAccess': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: instagramFlowsAuthorizationReply,
	}),
	'flows.listPublishedPosts': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(flowPostReply),
	}),
	'flows.listLatestPosts': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(flowPostReply),
	}),
	'flows.listScheduledPosts': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(flowScheduledPostReply),
	}),
	'flows.listTemplates': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(text),
	}),
	'flows.get': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: flowResponseReply,
	}),
	'flows.update': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: flowResponseReply,
	}),
	'flows.delete': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: flag,
	}),
	'flows.listExecutions': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(flowExecutionReply),
	}),
	'flows.getTimeline': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(timelineSeriesReply),
	}),
	'flows.setStatus': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: flowResponseReply,
	}),
	'hashtagTracker.list': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(hashtagsTrackerSessionReply),
	}),
	'hashtagTracker.start': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: hashtagsTrackerSessionReply,
	}),
	'hashtagTracker.getDistribution': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(distributionItemReply),
	}),
	'inbox.listConversations': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(conversationReply),
	}),
	'inbox.sendMessage': z.null(),
	'inbox.checkMessageAccess': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: authorizationsReply,
	}),
	'inbox.listNotes': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(inboxNoteReply),
	}),
	'inbox.addNote': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: inboxNoteReply,
	}),
	'inbox.listMentionable': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(mentionableUserReply),
	}),
	'inbox.updateNote': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: inboxNoteReply,
	}),
	'inbox.deleteNote': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: flag,
	}),
	'inbox.listComments': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(postCommentsThreadReply),
	}),
	'inbox.replyToComment': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: text,
	}),
	'inbox.deleteComment': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: text,
	}),
	'inbox.checkCommentAccess': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: authorizationsReply,
	}),
	'inbox.listReviews': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(reviewReply),
	}),
	'inbox.replyToReview': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: text,
	}),
	'inbox.deleteReviewReply': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: text,
	}),
	'inbox.setStatus': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: text,
	}),
	'media.searchPhotos': z.looseObject({
		photos: z.array(photoReply),
		page: count.nullish(),
		perPage: count.nullish(),
		totalResults: count.nullish(),
		prevPage: text.nullish(),
		nextPage: text.nullish(),
	}),
	'media.searchVideos': z.looseObject({
		videos: z.array(videoReply),
		page: count.nullish(),
		perPage: count.nullish(),
		totalResults: count.nullish(),
		prevPage: text.nullish(),
		nextPage: text.nullish(),
	}),
	'notifications.list': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: notificationFeedPageReply,
	}),
	'notifications.markAllRead': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: markAllNotificationsResponseReply,
	}),
	'notifications.countUnread': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: unreadCountReply,
	}),
	'notifications.markRead': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: notificationReadResponseReply,
	}),
	'organizations.list': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(accessibleOrganizationReply),
	}),
	'organizations.listBrands': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(organizationBrandReply),
	}),
	'dashboards.list': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(performanceDashboardReply),
	}),
	'dashboards.create': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: performanceDashboardReply,
	}),
	'dashboards.countTagged': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: performanceDashboardTagContentCountReply,
	}),
	'dashboards.get': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: performanceDashboardReply,
	}),
	'dashboards.update': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: performanceDashboardReply,
	}),
	'dashboards.delete': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: flag,
	}),
	'dashboards.getAnalytics': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: performanceDashboardAnalyticsResponseReply,
	}),
	'dashboards.getShareLink': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: performanceDashboardLinkInfoReply,
	}),
	'dashboards.createShareLink': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: performanceDashboardLinkInfoReply,
	}),
	'dashboards.deleteShareLink': z.null(),
	'dashboards.listAvailableContent': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: performanceDashboardSocialContentReply,
	}),
	'dashboards.listBestPosts': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: performanceDashboardBestPostsResponseReply,
	}),
	'dashboards.listBestPostsByNetwork': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: performanceDashboardBestPostsPerNetworkResponseReply,
	}),
	'dashboards.getProgress': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: performanceDashboardCategorizationProgressReply,
	}),
	'dashboards.listContent': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: performanceDashboardSocialContentIndexReply,
	}),
	'dashboards.addContent': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: flag,
	}),
	'dashboards.removeContent': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: flag,
	}),
	'dashboards.exportContent': z.string().nullable(),
	'dashboards.getInsights': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: performanceDashboardInsightsResponseReply,
	}),
	'dashboards.updateInsights': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: performanceDashboardInsightsResponseReply,
	}),
	'dashboards.regenerateInsights': z.null(),
	'dashboards.countPlanned': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: performanceDashboardPlannedContentCountReply,
	}),
	'dashboards.sync': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: flag,
	}),
	'studio.listReports': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: z.array(studioResponseReply),
	}),
	'studio.createReport': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: studioResponseReply,
	}),
	'studio.createFromTemplate': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: studioResponseReply,
	}),
	'studio.deleteReport': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: flag,
	}),
	'studio.getShareLink': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: studioLinkInfoReply,
	}),
	'studio.createShareLink': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: studioLinkInfoReply,
	}),
	'studio.deleteShareLink': z.null(),
	'studio.listVersions': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: z.array(studioResponseReply),
	}),
	'studio.getActiveVersion': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: studioResponseReply,
	}),
	'studio.getVersion': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: studioResponseReply,
	}),
	'studio.deleteVersion': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: flag,
	}),
	'studio.getProgress': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: studioResponseReply,
	}),
	'posts.bestTimes': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(bestTimesReply),
	}),
	'networks.listPinterestBoards': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(boardReply),
	}),
	'networks.createPinterestBoard': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: boardReply,
	}),
	'calendars.list': z
		.looseObject({
			metadata: map.nullish(),
			page: jsonPagingReply.nullish(),
			data: z.array(icsCalendarResponseDataReply),
		})
		.nullable(),
	'calendars.listAssigned': z
		.looseObject({
			page: jsonPagingReply.nullish(),
			data: twoListWithCalendarDtoUserSCalendarsAndBlogSCalendarsReply,
		})
		.nullable(),
	'calendars.preview': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: calendarReply,
	}),
	'networks.listFacebookAudio': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(facebookRecommendedAudioReply),
	}),
	'networks.listInstagramCatalogs': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(igcatalogReply),
	}),
	'networks.searchInstagramAudio': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: instagramAudioSearchResultReply,
	}),
	'networks.getInstagramAudio': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: instagramAudioItemReply,
	}),
	'networks.canTagProducts': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: flag,
	}),
	'networks.searchLinkedinMentions': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(linkedinMentionSuggestionReply),
	}),
	'networks.listInstagramProducts': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(igcatalogProductReply),
	}),
	'networks.canLimitThreadsCountries': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: flag,
	}),
	'networks.getTiktokCreator': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: tikTokCreatorInfoReply,
	}),
	'networks.listTiktokTracks': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(tikTokTrendingTrackReply),
	}),
	'networks.listYoutubeCategories': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: z.array(youtubeVideoCategoryReply),
	}),
	'networks.listYoutubePlaylists': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: z.array(youtubePlaylistReply),
	}),
	'posts.count': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: schedulerCountersReply,
	}),
	'library.listPosts': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(libraryPostReply),
	}),
	'library.createPost': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: libraryPostReply,
	}),
	'library.listAssignable': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(libraryPostAssignableUserReply),
	}),
	'library.addTags': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: modifyLibraryPostBrandTagsResultReply,
	}),
	'library.removeTags': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: modifyLibraryPostBrandTagsResultReply,
	}),
	'library.setStates': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: bulkUpdateLibraryPostStateResultReply,
	}),
	'library.getPost': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: libraryPostReply,
	}),
	'library.updatePost': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: libraryPostReply,
	}),
	'library.deletePost': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: flag,
	}),
	'library.listPostEvents': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(libraryPostEventReply),
	}),
	'library.setAssignee': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: libraryPostReply,
	}),
	'library.setState': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: libraryPostReply,
	}),
	'library.listStates': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(libraryPostStateReply),
	}),
	'library.createState': z.looseObject({ data: libraryPostStateReply }),
	'library.updateState': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: libraryPostStateReply,
	}),
	'library.deleteState': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: text,
	}),
	'library.moveState': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(libraryPostStateReply),
	}),
	'posts.listMentionable': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(mentionableUserReply),
	}),
	'posts.list': z.looseObject({ data: z.array(scheduledPostReply) }),
	'posts.createDraft': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: scheduledPostReply,
	}),
	'posts.schedule': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: scheduledPostReply,
	}),
	'reviews.request': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(scheduledPostApprovalDataUpdateResponseReply),
	}),
	'reviews.getSettings': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: brandSchedulerPostApprovalDataReply,
	}),
	'posts.addTags': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: modifyPostBrandTagsResultReply,
	}),
	'posts.removeTags': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: modifyPostBrandTagsResultReply,
	}),
	'posts.listDeleted': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: pageDtoDeletedScheduledPostReply,
	}),
	'posts.restore': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: flag,
	}),
	'networks.getInstagramPublishing': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: instagramAutoPublishPropertiesReply,
	}),
	'posts.get': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: scheduledPostReply,
	}),
	'posts.update': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: scheduledPostReply,
	}),
	'posts.reschedule': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: flag,
	}),
	'posts.delete': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: flag,
	}),
	'reviews.decide': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: flag,
	}),
	'posts.listNotes': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(scheduledPostNoteReply),
	}),
	'posts.addNote': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(scheduledPostNoteReply),
	}),
	'posts.updateNote': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: scheduledPostNoteReply,
	}),
	'posts.deleteNote': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: flag,
	}),
	'posts.listEvents': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(scheduledPostEventReply),
	}),
	'reviews.listTasks': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(approvalTaskReply),
	}),
	'reviews.decideMany': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: reviewerPostsDecisionResponseReply,
	}),
	'reviews.countTasks': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: openedTasksCountReply,
	}),
	'brands.create': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: brandLiteReply,
	}),
	'brands.getConnectLink': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: anonymousSocialConnectorLinkInfoReply,
	}),
	'brands.createConnectLink': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: anonymousSocialConnectorLinkInfoReply,
	}),
	'brands.deleteConnectLink': z.null(),
	'brands.listInstagramFeed': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(instagramFeedMediaReply),
	}),
	'brands.listYoutubeFeed': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: youTubeFeedResponseReply,
	}),
	'brands.disconnectNetwork': z.null(),
	'catalogs.listCountries': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(countryReply),
	}),
	'catalogs.listRegions': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(stateReply),
	}),
	'catalogs.listTimezones': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(timezoneReply),
	}),
	'savedTexts.list': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(savedTextWithPermissionsReply),
	}),
	'savedTexts.create': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: savedTextReply,
	}),
	'savedTexts.listTags': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(stTagCountReply),
	}),
	'savedTexts.update': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: savedTextReply,
	}),
	'savedTexts.delete': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: flag,
	}),
	'account.getApiUsage': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(apiConsumptionDataReply),
	}),
	'smartLinks.list': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(smartLinkReply),
	}),
	'smartLinks.create': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: smartLinkReply,
	}),
	'smartLinks.checkSlug': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: text,
	}),
	'smartLinks.get': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: smartLinkReply,
	}),
	'smartLinks.update': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: smartLinkReply,
	}),
	'smartLinks.delete': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: text,
	}),
	'smartLinks.listButtonClicks': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(buttonRowReply),
	}),
	'smartLinks.listImageClicks': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(imageRowReply),
	}),
	'smartLinks.getTimeline': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(timelineSeriesReply),
	}),
	'analytics.listTiktokMentionHashtags': z.string().nullable(),
	'analytics.listTiktokMentionKeywords': z.string().nullable(),
	'analytics.listTiktokMentions': z.string().nullable(),
	'calendars.assign': z
		.looseObject({
			page: jsonPagingReply.nullish(),
			data: resultInformationAboutAddedCalendarToAUserOrBlogReply,
		})
		.nullable(),
	'calendars.unassign': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: flag,
	}),
	'calendars.refresh': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: flag,
	}),
	'calendars.listEvents': z
		.looseObject({
			page: jsonPagingReply.nullish(),
			data: allEventsInLimitedTimeInOneCalendarReply,
		})
		.nullable(),
	'calendars.create': z.null(),
	'brands.get': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: brandReply2,
	}),
	'brands.update': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: brandReply2,
	}),
	'brands.delete': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: flag,
	}),
	'tags.startAutoTagging': z.looseObject({ data: autoTaggingRunReply }),
	'tags.getAutoTagging': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: autoTaggingRunReply,
	}),
	'tags.listAutoTagged': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(autoTaggingItemReply),
	}),
	'tags.undoAutoTagging': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: autoTaggingRemovalReply,
	}),
	'brands.getFeed': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: brandFeedReply,
	}),
	'brands.setFeed': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: brandFeedReply,
	}),
	'brands.deletePicture': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: flag,
	}),
	'brands.setPicture': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: brandReply2,
	}),
	'tags.list': z.looseObject({
		metadata: map.nullish(),
		page: jsonPagingReply.nullish(),
		data: z.array(brandTagReply),
	}),
	'tags.create': z.looseObject({ data: brandTagReply }),
	'tags.createMany': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: bulkCreateBrandTagsResponseReply,
	}),
	'tags.update': z.looseObject({
		page: jsonPagingReply.nullish(),
		data: brandTagReply,
	}),
	'tags.delete': z.looseObject({ page: jsonPagingReply.nullish(), data: flag }),
};

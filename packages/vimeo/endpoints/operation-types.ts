// Generated from Vimeo's OpenAPI spec (https://developer.vimeo.com/api/reference/,
// fetched 2026-12-08); vimeo-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type VimeoJsonValue =
	| null
	| boolean
	| number
	| string
	| VimeoJsonValue[]
	| { [key: string]: VimeoJsonValue | undefined };

export const VIMEO_OPERATION_IDS = [
	'apiApps.addWebhook',
	'apiApps.deleteWebhook',
	'apiApps.getWebhook',
	'apiApps.getWebhooks',
	'apiApps.updateWebhook',
	'categories.checkCategoryForVideo',
	'categories.checkIfUserSubscribedToCategory',
	'categories.getCategories',
	'categories.getCategory',
	'categories.getCategoryChannels',
	'categories.getCategoryGroups',
	'categories.getCategorySubscriptions',
	'categories.getCategoryVideos',
	'categories.getVideoCategories',
	'categories.subscribeToCategory',
	'categories.suggestVideoCategory',
	'categories.unsubscribeFromCategory',
	'channels.addChannelCategories',
	'channels.addChannelModerator',
	'channels.addChannelModerators',
	'channels.addChannelTag',
	'channels.addTagsToChannel',
	'channels.addVideoToChannel',
	'channels.addVideosToChannel',
	'channels.categorizeChannel',
	'channels.checkIfChannelHasTag',
	'channels.checkIfUserSubscribedToChannel',
	'channels.createChannel',
	'channels.deleteChannel',
	'channels.deleteChannelCategory',
	'channels.deleteChannelPrivacyUser',
	'channels.deleteTagFromChannel',
	'channels.deleteVideoFromChannel',
	'channels.editChannel',
	'channels.getAvailableVideoChannels',
	'channels.getChannel',
	'channels.getChannelCategories',
	'channels.getChannelModerator',
	'channels.getChannelModerators',
	'channels.getChannelPrivacyUsers',
	'channels.getChannelSubscribers',
	'channels.getChannelSubscriptions',
	'channels.getChannelTags',
	'channels.getChannelVideo',
	'channels.getChannelVideos',
	'channels.getChannels',
	'channels.removeChannelModerator',
	'channels.removeChannelModerators',
	'channels.removeVideosFromChannel',
	'channels.replaceChannelModerators',
	'channels.setChannelPrivacyUser',
	'channels.setChannelPrivacyUsers',
	'channels.subscribeToChannel',
	'channels.unsubscribeFromChannel',
	'embedPresets.addVideoEmbedPreset',
	'embedPresets.createCustomLogo',
	'embedPresets.createEmbedPresets',
	'embedPresets.createVideoCustomLogo',
	'embedPresets.deleteCustomLogo',
	'embedPresets.deleteEmbedPreset',
	'embedPresets.deleteFolderEmbedPreset',
	'embedPresets.deleteVideoEmbedPreset',
	'embedPresets.editEmbedPreset',
	'embedPresets.getCustomLogo',
	'embedPresets.getCustomLogos',
	'embedPresets.getEmbedPreset',
	'embedPresets.getEmbedPresetVideos',
	'embedPresets.getEmbedPresets',
	'embedPresets.getVideoCustomLogo',
	'embedPresets.getVideoEmbedPreset',
	'files.getPublicFile',
	'files.getPublicFilePages',
	'folders.addVideoToProject',
	'folders.addVideosToProject',
	'folders.createProject',
	'folders.deleteProject',
	'folders.editProject',
	'folders.getFolderItems',
	'folders.getFolderItemsForUsersByUserIdProjectsByProjectIdItems',
	'folders.getPrivateToMeFolder',
	'folders.getProject',
	'folders.getProjectVideos',
	'folders.getProjects',
	'folders.removeVideoFromProject',
	'folders.removeVideosFromProject',
	'groups.addVideoToGroup',
	'groups.checkIfUserJoinedGroup',
	'groups.createGroup',
	'groups.deleteGroup',
	'groups.deleteVideoFromGroup',
	'groups.getAvailableVideoGroups',
	'groups.getGroup',
	'groups.getGroupMembers',
	'groups.getGroupVideo',
	'groups.getGroupVideos',
	'groups.getGroups',
	'groups.getUserGroups',
	'groups.joinGroup',
	'groups.leaveGroup',
	'likes.checkIfUserLikedVideo',
	'likes.getLikes',
	'likes.getVideoLikes',
	'likes.getVodLikes',
	'likes.likeVideo',
	'likes.unlikeVideo',
	'onDemand.addVideoToVod',
	'onDemand.addVodGenre',
	'onDemand.addVodPoster',
	'onDemand.addVodRegion',
	'onDemand.createVod',
	'onDemand.createVodBackground',
	'onDemand.createVodPromotion',
	'onDemand.deleteVideoFromVod',
	'onDemand.deleteVodBackground',
	'onDemand.deleteVodDraft',
	'onDemand.deleteVodGenre',
	'onDemand.deleteVodPromotion',
	'onDemand.deleteVodRegion',
	'onDemand.deleteVodRegions',
	'onDemand.editVod',
	'onDemand.editVodBackground',
	'onDemand.editVodPoster',
	'onDemand.getGenreVod',
	'onDemand.getGenreVods',
	'onDemand.getRegion',
	'onDemand.getRegions',
	'onDemand.getUserVods',
	'onDemand.getVod',
	'onDemand.getVodBackground',
	'onDemand.getVodBackgrounds',
	'onDemand.getVodGenre',
	'onDemand.getVodGenreByOndemandId',
	'onDemand.getVodGenres',
	'onDemand.getVodGenresByOndemandId',
	'onDemand.getVodPoster',
	'onDemand.getVodPosters',
	'onDemand.getVodPromotion',
	'onDemand.getVodPromotionCodes',
	'onDemand.getVodPromotions',
	'onDemand.getVodPurchases',
	'onDemand.getVodRegion',
	'onDemand.getVodRegions',
	'onDemand.getVodSeason',
	'onDemand.getVodSeasonVideos',
	'onDemand.getVodSeasons',
	'onDemand.getVodVideo',
	'onDemand.getVodVideos',
	'onDemand.setVodRegions',
	'personProfiles.activatePersonProfilePicture',
	'personProfiles.createPersonProfile',
	'personProfiles.createPersonProfilePicture',
	'personProfiles.deletePersonProfile',
	'personProfiles.editPersonProfile',
	'personProfiles.getPersonProfile',
	'personProfiles.getPersonProfilePictures',
	'personProfiles.getPersonProfiles',
	'personProfiles.translatePersonProfileLocalizations',
	'portfolios.addVideoToPortfolio',
	'portfolios.deleteVideoFromPortfolio',
	'portfolios.getPortfolio',
	'portfolios.getPortfolioVideo',
	'portfolios.getPortfolioVideos',
	'portfolios.getPortfolios',
	'search.federatedSearchUserItems',
	'showcases.addFolderToShowcases',
	'showcases.addVideoToShowcase',
	'showcases.copyShowcase',
	'showcases.createShowcase',
	'showcases.createShowcaseCustomThumb',
	'showcases.createShowcaseLogo',
	'showcases.deleteShowcase',
	'showcases.deleteShowcaseCustomThumbnail',
	'showcases.deleteShowcaseLogo',
	'showcases.editShowcase',
	'showcases.getAvailableShowcaseVideos',
	'showcases.getAvailableVideoShowcases',
	'showcases.getShowcase',
	'showcases.getShowcaseCustomThumbnail',
	'showcases.getShowcaseCustomThumbs',
	'showcases.getShowcaseLogo',
	'showcases.getShowcaseLogos',
	'showcases.getShowcaseVideo',
	'showcases.getShowcaseVideos',
	'showcases.getShowcases',
	'showcases.removeVideoFromShowcase',
	'showcases.replaceShowcaseCustomThumb',
	'showcases.replaceShowcaseLogo',
	'showcases.replaceVideosInShowcase',
	'showcases.setVideoAsShowcaseFeatured',
	'showcases.setVideoAsShowcaseThumbnail',
	'showcases.updateShowcases',
	'tags.getTag',
	'teams.backfillTeamCustomMetadata',
	'teams.getTeamCustomMetadataIncompleteVideos',
	'teams.getTeamCustomMetadataSettings',
	'teams.getTeamInformation',
	'teams.getTeamInformationForUsersByUserIdTeamUsersByTeamUserId',
	'teams.getTeamRoleInformation',
	'teams.updateCustomMetadataFieldOptions',
	'teams.upsertCustomMetadataSettings',
	'users.checkIfUserIsFollowing',
	'users.createPicture',
	'users.deleteFromWatchHistory',
	'users.deletePicture',
	'users.deleteWatchHistory',
	'users.editPicture',
	'users.editUser',
	'users.followUser',
	'users.followUsers',
	'users.getFeed',
	'users.getFollowers',
	'users.getPicture',
	'users.getPictures',
	'users.getUser',
	'users.getUserFollowing',
	'users.getWatchHistory',
	'users.searchUsers',
	'users.unfollowUser',
	'videos.addOrRemoveMultipleAlbums',
	'videos.addVideoCredit',
	'videos.addVideoPrivacyDomain',
	'videos.addVideoPrivacyUser',
	'videos.addVideoPrivacyUsers',
	'videos.addVideoTag',
	'videos.addVideoTags',
	'videos.askAiQuestion',
	'videos.availableUsers',
	'videos.checkIfUserOwnsVideo',
	'videos.checkVideoForTag',
	'videos.clipTrim',
	'videos.copyVideo',
	'videos.createAnimatedThumbset',
	'videos.createAudioTrack',
	'videos.createChapter',
	'videos.createChapterThumbnailOrUploadLink',
	'videos.createComment',
	'videos.createCommentReply',
	'videos.createTextTrack',
	'videos.createUnsavedChapterThumbnailOrUploadLink',
	'videos.createVideoThumbnail',
	'videos.createVideoVersion',
	'videos.deleteAnimatedThumbset',
	'videos.deleteAudioTrack',
	'videos.deleteChapter',
	'videos.deleteChapterThumbnail',
	'videos.deleteComment',
	'videos.deleteFragments',
	'videos.deleteTextTrack',
	'videos.deleteVideo',
	'videos.deleteVideoCredit',
	'videos.deleteVideoPrivacyDomain',
	'videos.deleteVideoPrivacyUser',
	'videos.deleteVideoTag',
	'videos.deleteVideoThumbnail',
	'videos.deleteVideoVersion',
	'videos.deleteVideos',
	'videos.editAiTexttrack',
	'videos.editAudioTrack',
	'videos.editChapter',
	'videos.editComment',
	'videos.editTextTrack',
	'videos.editVideo',
	'videos.editVideoCredit',
	'videos.editVideoThumbnail',
	'videos.editVideoVersion',
	'videos.getAiLanguages',
	'videos.getAiMetadata',
	'videos.getAiQuestions',
	'videos.getAiTranscribeStatus',
	'videos.getAiTranslateDubbingStatus',
	'videos.getAiTranslateSubtitlesStatus',
	'videos.getAllAnimatedThumbset',
	'videos.getAnimatedThumbset',
	'videos.getAnimatedThumbsetStatus',
	'videos.getAppearances',
	'videos.getAudioTrack',
	'videos.getAudioTracks',
	'videos.getAudiotrackDownloads',
	'videos.getCcLicenses',
	'videos.getChapter',
	'videos.getChapterThumbnail',
	'videos.getChapterThumbnails',
	'videos.getChapters',
	'videos.getComment',
	'videos.getCommentReplies',
	'videos.getComments',
	'videos.getContentRatings',
	'videos.getFragments',
	'videos.getLanguages',
	'videos.getRelatedVideos',
	'videos.getReportReasons',
	'videos.getTextTrack',
	'videos.getTextTracks',
	'videos.getTranscript',
	'videos.getTranscriptMetadata',
	'videos.getUnsavedChapterThumbnail',
	'videos.getVersionThumbnail',
	'videos.getVideo',
	'videos.getVideoAlbums',
	'videos.getVideoCredit',
	'videos.getVideoCredits',
	'videos.getVideoPrivacyDomains',
	'videos.getVideoPrivacyUsers',
	'videos.getVideoReportingReasons',
	'videos.getVideoTags',
	'videos.getVideoThumbnail',
	'videos.getVideoThumbnails',
	'videos.getVideoVersion',
	'videos.getVideoVersions',
	'videos.getVideos',
	'videos.getVideosWithTag',
	'videos.putFragments',
	'videos.searchVideos',
	'videos.setChapterThumbnailActive',
	'videos.startAiTranscribe',
	'videos.startAiTranslateDubbing',
	'videos.startAiTranslateSubtitles',
	'videos.updateVideoCustomMetadata',
	'videos.uploadVideo',
	'watchLaterQueue.addVideoToWatchLater',
	'watchLaterQueue.checkWatchLaterQueue',
	'watchLaterQueue.deleteVideoFromWatchLater',
	'watchLaterQueue.getWatchLaterQueue',
] as const;

export type VimeoOperationId = (typeof VIMEO_OPERATION_IDS)[number];

export type VimeoActivity31 = {
	/** The category associated with the event. This field is present only when the activity type is `category`. */
	category?: Record<string, VimeoJsonValue> | null;
	/** The channel associated with the event. This field is present only when the activity type is `channel`. */
	channel?: Record<string, VimeoJsonValue> | null;
	/** The video associated with the activity. */
	clip?: Record<string, VimeoJsonValue> | null;
	/** The group associated with the event. This field is present only when the activity type is `group`. */
	group?: Record<string, VimeoJsonValue> | null;
	/** Information about the activity's metadata. */
	metadata?: {
		/** A list of resource URIs related to the activity. */
		connections?: {
			/** The activity's related content. */
			related?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
		} | null;
	} | null;
	/** The Vimeo On Demand page associated with the event. This field is present only when the activity type is `ondemand`. */
	ondemand_page?: Record<string, VimeoJsonValue> | null;
	/** The tag associated with the event. This field is present only when the activity type is `tag`. */
	tag?: Record<string, VimeoJsonValue> | null;
	/** The time that the event occurred. */
	time?: string | null;
	type?: string | null;
	/** The user associated with the event. This field is present only when the activity type is `like`, `appearance`, or `share`. */
	user?: Record<string, VimeoJsonValue> | null;
};

export type VimeoAlbum = {
	/** Whether the showcase permits continuous play. */
	allow_continuous_play?: boolean | null;
	/** Whether the showcase permits downloads. */
	allow_downloads?: boolean | null;
	/** Whether the showcase permits sharing. */
	allow_share?: boolean | null;
	/** An array of privacy settings supported for this showcase and the requesting user. */
	allowed_privacies?: Array<VimeoJsonValue> | null;
	/** Whether to start playback of the next video in the showcase's embedded playlist immediately after the previous video finishes. */
	autoplay?: boolean | null;
	/** The hexadecimal color code for the color of the player buttons and showcase controls. */
	brand_color?: string | null;
	/** The showcase's configuration settings. */
	config?: Record<string, VimeoJsonValue> | null;
	/** The time in ISO 8601 format when the showcase was created. */
	created_time?: string | null;
	/** The custom logo of the showcase. */
	custom_logo?: Record<string, VimeoJsonValue> | null;
	/** The custom thumbnail image of the showcase. */
	custom_thumbnail?: Record<string, VimeoJsonValue> | null;
	/** A brief description of the showcase's content. */
	description?: string | null;
	/** The custom domain of the showcase. */
	domain?: string | null;
	domain_certificate_state?: string | null;
	/** The total duration in seconds of all the videos in the showcase. */
	duration?: number | null;
	/** Embed data for the showcase. */
	embed?: {
		/** The responsive HTML code to embed the showcase's playlist on a website. This field appears only when the showcase has embeddable videos. */
		html?: string | null;
	} | null;
	/** Whether to show the showcase's custom brand color in the player of the showcase's embedded playlist. */
	embed_brand_color?: boolean | null;
	/** Whether to show the showcase's custom logo in the player of the showcase's embedded playlist. */
	embed_custom_logo?: boolean | null;
	/** Whether the showcase has a thumbnail. */
	has_chosen_thumbnail?: boolean | null;
	/** Whether the showcase has featured content. */
	has_featured_content?: boolean | null;
	/** Whether the showcase should be hidden from Vimeo when unlisted. */
	hide_from_vimeo?: boolean | null;
	/** Whether to hide Vimeo navigation when displaying the showcase. */
	hide_nav?: boolean | null;
	/** Whether to include the upcoming event in the showcase. */
	hide_upcoming?: boolean | null;
	/** Whether to hide the Vimeo logo in the player of the showcase's embedded playlist. */
	hide_vimeo_logo?: boolean | null;
	/** The type of layout for presenting the showcase. Option descriptions: * `grid` - The showcase videos appear in a grid. * `player` - The showcase videos appear in the player. */
	layout?: string | null;
	/** The URL of the showcase. */
	link?: string | null;
	/** Whether automatic playback restarts at the top of the showcase's embedded playlist after reaching the end of the last video in the playlist. */
	loop?: boolean | null;
	/** Metadata about the showcase. */
	metadata?: {
		/** Information about showcase connections. */
		connections?: {
			/** Information about the authenticated user's videos that can be added to or removed from this showcase. This data requires a bearer token with the `private` scope. */
			available_videos?: {
				/** An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of videos on this connection. This data requires a bearer token with the `private` scope. */
				total?: number | null;
				/** The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope. */
				uri?: string | null;
			} | null;
			/** Information about the requested video. */
			requested_clip?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the videos that belong to the showcase. */
			videos?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of videos on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
		} | null;
		/** A list of resource URIs related to the showcase. */
		interactions?: {
			/** An action indicating that the authenticated user is an administrator of the showcase and may therefore add custom thumbnails. This data requires a bearer token with the `private` scope. */
			add_custom_thumbnails?: {
				/** An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope. */
				uri?: string | null;
			} | null;
			/** An action indicating that the authenticated user is an administrator of the showcase and may therefore add events. This data requires a bearer token with the `private` scope. */
			add_live_events?: {
				/** An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope. */
				uri?: string | null;
			} | null;
			/** An action indicating that the authenticated user is an administrator of the showcase and may therefore add custom logos. This data requires a bearer token with the `private` scope. */
			add_logos?: {
				/** An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope. */
				uri?: string | null;
			} | null;
			/** Information about adding or removing a video from the showcase. This data requires a bearer token with the `private` scope. */
			add_to?: {
				/** An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope. */
				uri?: string | null;
			} | null;
			/** An action indicating that the authenticated user is an administrator of the showcase and may therefore add videos. This data requires a bearer token with the `private` scope. */
			add_videos?: {
				/** An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope. */
				uri?: string | null;
			} | null;
			/** Whether the user can update the showcase privacy to public. */
			can_update_privacy_to_public?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about where and how to delete a showcase. */
			delete?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about where and how to edit a showcase. */
			edit?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** An action indicating that the authenticated user can edit event videos inside the showcase. This data requires a bearer token with the `private` scope. */
			edit_live_events?: {
				/** An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope. */
				uri?: string | null;
			} | null;
			/** Information about where and how to invite a team member to a showcase. */
			invite?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about whether a user has permissions to view the privacy of the showcase. */
			view_privacy?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
		} | null;
	} | null;
	/** The time in ISO 8601 format when the showcase was last modified. */
	modified_time?: string | null;
	/** The display name of the showcase. */
	name?: string | null;
	/** The active image of the showcase. */
	pictures?: Record<string, VimeoJsonValue> | null;
	/** The privacy settings of the showcase. */
	privacy?: {
		/** The showcase's password. This field appears only when **privacy.view** is `password`. */
		password?: string | null;
		view?: string | null;
	} | null;
	/** The resource key of the showcase. */
	resource_key?: string | null;
	/** Whether showcase videos use the review mode URL. */
	review_mode?: boolean | null;
	/** Whether search engines can index the showcase. */
	seo_allow_indexed?: boolean | null;
	/** The SEO description of the showcase. */
	seo_description?: string | null;
	/** The SEO keywords of the showcase. */
	seo_keywords?: Array<VimeoJsonValue> | null;
	/** The SEO title of the showcase. */
	seo_title?: string | null;
	/** The URL for sharing the showcase. */
	share_link?: string | null;
	sort?: string | null;
	/** The color theme of the showcase. Option descriptions: * `dark` - The showcase uses the dark theme. * `standard` - The showcase uses the standard theme. */
	theme?: string | null;
	thumbnail_type?: number | null;
	/** The total number of videos in the showcase. */
	total_clips?: number | null;
	/** The unlisted hash of the showcase. Omit this hash from the showcase URL to prevent access to the showcase on Vimeo. */
	unlisted_hash?: string | null;
	/** The URI of the showcase. */
	uri?: string | null;
	/** The custom Vimeo URL of the showcase. */
	url?: string | null;
	/** Whether the showcase uses a custom domain. */
	use_custom_domain?: boolean | null;
	/** The owner of the showcase. */
	user?: Record<string, VimeoJsonValue> | null;
	/** Whether to use the showcase's brand color in the web layout. */
	web_brand_color?: boolean | null;
	/** Whether to use the showcase's custom logo in the web layout. */
	web_custom_logo?: boolean | null;
};

export type VimeoAlternateAudioTrack = {
	/** Whether the audio track is enabled. */
	active?: boolean | null;
	/** The downloads that are available for the audio track. */
	download?: Array<{
		/** The time in ISO 8601 format when the audio track link expires. */
		expires?: string | null;
		/** The file extension of the audio file. */
		extension?: string | null;
		/** The URL of the audio track download. */
		link?: string | null;
		/** The rendition of the audio track. Option descriptions: * `source` - The audio is the source file. */
		rendition?: string | null;
	}> | null;
	/** The language of the audio track. */
	language?: {
		/** The standard ISO 639-1 code for the language. */
		code?: string | null;
		/** The name of the language. */
		name?: string | null;
	} | null;
	provenance?: string | null;
	/** The quota parameters for the audio tracks available for this version. */
	quota?: {
		/** The number of audio tracks availible for this version. */
		free?: number | null;
		/** Whether the current version has reached its maximum quota for audio tracks. */
		has_reached_quota?: boolean | null;
		/** The maximum number of audio tracks that the user can upload per version based on their subscription tier. */
		max?: number | null;
		/** The number of audio tracks used for this version. */
		used?: number | null;
	} | null;
	/** The transcode information for the audio track. */
	transcode?: {
		status?: string | null;
	} | null;
	type?: string | null;
	/** The upload information for the audio track. */
	upload?: Record<string, VimeoJsonValue> | null;
	/** The audio track's canonical relative URI. */
	uri?: string | null;
};

export type VimeoAnimatedThumbset = {
	/** The URI of the video from which the sets of animated thumbnails were created. */
	clip_uri?: string | null;
	/** The time in ISO 8601 format when the GIF was created. */
	created_on?: string | null;
	/** An array of all the animated thumbnails in the set. */
	sizes?: Array<VimeoJsonValue> | null;
	status?: string | null;
	/** The URI of the set of animated thumbnails. */
	uri?: string | null;
};

export type VimeoApiAppWebhook = {
	/** The URI of the API app for which the webhook is created. */
	app_uri?: number | null;
	/** The time in ISO 8601 format when the webhook was created. */
	created_on?: string | null;
	/** The time in ISO 8601 format when the webhook was most recently disabled. If this field isn't present in the response, the webhook isn't disabled. */
	disabled_on?: string | null;
	/** The time in ISO 8601 format when the webhook was most recently enabled. If this field doesn't appear in the response, the webhook is disabled. */
	enabled_on?: string | null;
	/** The failure error rate at the time that the webhook was most recently disabled. If this field doesn't appear in the response, the webhook wasn't disabled after being active. */
	failure_rate_before_disabling?: number | null;
	/** Whether the webhook is activated. */
	is_enabled?: boolean | null;
	/** The time in ISO 8601 format when the last request to the webhook URL was made before the webhook was disabled. If this field doesn't appear in the response, the webhook wasn't disabled after being active. */
	last_request_time_before_disabling?: string | null;
	/** The time in ISO 8601 format when the webhook was most recently modified. */
	modified_on?: string | null;
	/** The number of requests that were executed before the webhook was most recently disabled. If this field doesn't appear in the response, the webhook wasn't disabled after being active. */
	requests_executed_before_disabling?: number | null;
	/** The number of requests that failed before the webhook was most recently disabled. If this field doesn't appear in the response, the webhook wasn't disabled after being active. */
	requests_failed_before_disabling?: number | null;
	/** The secret key that is passed on webhook payloads. If this field isn't present in the response, no secret key is passed. */
	secret?: string | null;
	/** The time period in seconds over which requests were executed before the webhook was most recently disabled. If this field doesn't appear in the response, the webhook wasn't disabled after being active. */
	time_period_failure_rate?: number | null;
	/** The URI of the webhook. */
	uri?: string | null;
	webhook_type?: string | null;
	/** The URL to which data is sent when the webhook is triggered. */
	webhook_url?: string | null;
};

export type VimeoCategory = {
	/** The active icon for the category. */
	icon?: Record<string, VimeoJsonValue> | null;
	/** Whether the category is deprecated and should not be used for new categorization. */
	is_deprecated?: boolean | null;
	/** The most recent time in ISO 8601 format when the video was featured. */
	last_video_featured_time?: string | null;
	/** The URL to access the category in a browser. */
	link?: string | null;
	/** Metadata about the category. */
	metadata?: {
		/** A collection of information that is connected to this resource. */
		connections?: {
			/** Information about the channels related to this category. */
			channels?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of channels on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the groups related to this category. */
			groups?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of groups on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the users related to this category. */
			users?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of users on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the videos related to this category. */
			videos?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of videos on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
		} | null;
		/** The permissible actions related to the category. */
		interactions?: {
			/** An action indicating if the authenticated user has followed the category. */
			follow?: {
				/** Whether the authenticated user has followed the category. */
				added?: boolean | null;
				/** The time in ISO 8601 format when the user followed the category, or the null value if the user hasn't followed the category. */
				added_time?: string | null;
				/** The URI for following or unfollowing the category: PUT to this URI to follow the category, or DELETE to this URI to unfollow the category. */
				uri?: string | null;
			} | null;
		} | null;
	} | null;
	/** The display name that identifies the category. */
	name?: string | null;
	/** The container of the category's parent category, if the current category is a subcategory. */
	parent?: {
		/** The URL to access the parent category in a browser. */
		link?: string | null;
		/** The display name that identifies the parent category. */
		name?: string | null;
		/** The unique identifier to access the parent of the category resource. */
		uri?: string | null;
	} | null;
	/** The active picture for this category. The default shows vertical color bars. */
	pictures?: Record<string, VimeoJsonValue> | null;
	/** The resource key of the category. */
	resource_key?: string | null;
	/** All the subcategories that belong to the category, if the current category is a top-level parent. */
	subcategories?: Array<{
		/** The URL to access the subcategory in a browser. */
		link?: string | null;
		/** The display name that identifies the subcategory. */
		name?: string | null;
		/** The unique identifier to access the subcategory. */
		uri?: string | null;
	}> | null;
	/** Whether the category isn't a subcategory of another category. */
	top_level?: boolean | null;
	/** The unique identifier to access the category resource. */
	uri?: string | null;
};

export type VimeoChannel = {
	/** The categories to which the channel belongs as specified by the channel moderators. */
	categories?: Array<VimeoJsonValue> | null;
	/** The time in ISO 8601 format when the channel was created. */
	created_time?: string | null;
	/** A brief explanation of the channel's content. */
	description?: string | null;
	/** The banner that appears by default at the top of the channel page. */
	header?: Record<string, VimeoJsonValue> | null;
	/** The URL to access the channel in a browser. */
	link?: string | null;
	/** Metadata about the channel. */
	metadata?: {
		/** A collection of information that is connected to this resource. */
		connections?: {
			/** Information provided to channel moderators about which users they have specifically permitted to access this private channel. This data requires a bearer token with the `private` scope. */
			privacy_users?: {
				/** An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of users on this connection. This data requires a bearer token with the `private` scope. */
				total?: number | null;
				/** The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope. */
				uri?: string | null;
			} | null;
			/** Information about the requested video. */
			requested_clip?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the users following or moderating this channel. */
			users?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of users on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the videos that belong to this channel. */
			videos?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of videos on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
		} | null;
		/** A list of resource URIs related to the channel. */
		interactions?: {
			/** An action indicating that the authenticated user is the owner of the channel and may therefore add other users as channel moderators. This data requires a bearer token with the `private` scope. */
			add_moderators?: {
				/** An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope. */
				uri?: string | null;
			} | null;
			add_to?: {
				/** An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope. */
				uri?: string | null;
			} | null;
			/** An action indicating if the authenticated user has followed this channel. This data requires a bearer token with the `private` scope. */
			follow?: {
				/** Whether the authenticated user has followed this channel. This data requires a bearer token with the `private` scope. */
				added?: boolean | null;
				/** The time in ISO 8601 format that the user followed this channel, or the null value if the user hasn't followed the channel. This data requires a bearer token with the `private` scope. */
				added_time?: string | null;
				type?: string | null;
				/** The URI for following or unfollowing this channel. PUT to this URI to follow the channel, or DELETE to this URI to unfollow the channel. This data requires a bearer token with the `private` scope. */
				uri?: string | null;
			} | null;
			/** An action indicating that the authenticated user is a moderator of the channel and may therefore add or remove videos from the channel. This data requires a bearer token with the `private` scope. */
			moderate_videos?: {
				/** An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope. */
				uri?: string | null;
			} | null;
		} | null;
	} | null;
	/** The time in ISO 8601 format when the channel was last modified. */
	modified_time?: string | null;
	/** The display name that identifies the channel. */
	name?: string | null;
	/** The active image for the channel. The default is the thumbnail of the last video added to the channel. */
	pictures?: Record<string, VimeoJsonValue> | null;
	/** The privacy settings of the channel. */
	privacy?: {
		view?: string | null;
	} | null;
	/** The channel resource key. */
	resource_key?: string | null;
	/** An array of all tags assigned to the channel. */
	tags?: Array<VimeoJsonValue> | null;
	/** The unique identifier to access the channel resource. */
	uri?: string | null;
	/** The Vimeo user who owns the channel. */
	user?: Record<string, VimeoJsonValue> | null;
};

export type VimeoChapter = {
	/** The URI of the active thumbnail. */
	active_thumbnail_uri?: string | null;
	/** The thumbnails associated with the video chapter. */
	thumbnails?: Array<VimeoJsonValue> | null;
	/** The timecode of the chapter in seconds from the start of the video. */
	timecode?: number | null;
	/** The title of the chapter. */
	title?: string | null;
	/** The relative URI of the chapter. */
	uri?: string | null;
};

export type VimeoComment = {
	/** The time in ISO 8601 format when the comment was posted. */
	created_on?: string | null;
	/** The time in ISO 8601 format when the comment was deleted. */
	deleted_on?: string | null;
	/** The time in ISO 8601 format when the comment was last edited. */
	last_edited_on?: string | null;
	/** The permalink to the comment. */
	link?: string | null;
	/** The list of replies to the comment. */
	replies?: Array<VimeoJsonValue> | null;
	/** The comment's resource key string. */
	resource_key?: string | null;
	/** The stringified Rich Text JSON. */
	richtext?: string | null;
	/** The content of the comment. */
	text?: string | null;
	/** An array of text decorations for the note. */
	text_decorations?: Array<{
		/** The assets that are needed to decorate the text. */
		assets?: {
			/** The user object associated with the note's text decoration. */
			user?: Record<string, VimeoJsonValue> | null;
			/** The video object associated with the note's text decoration. */
			video?: Record<string, VimeoJsonValue> | null;
		} | null;
		/** The note text to decorate. */
		text?: string | null;
		/** The type of text decoration. Option descriptions: * `url` - The URL of the Vimeo video. */
		type?: string | null;
	}> | null;
	/** The Vimeo content to which the comment relates. Option descriptions: * `video` - The comment is about a video. */
	type?: string | null;
	/** The unique identifier to access the comment resource. */
	uri?: string | null;
	/** The user who posted the comment. _This field is deprecated. Use the **metadata.connections.user** field instead._ */
	user?: Record<string, VimeoJsonValue> | null;
	metadata?: {
		/** An object containing the actions that the user can perform on the comment. */
		interactions?: {
			/** Metadata for reporting the comment as inappropriate or violating community guidelines. */
			report?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** A list of predefined reasons for which the comment can be reported. These reasons correspond to the available flagging options. */
				reason?: Array<VimeoJsonValue> | null;
				/** The URI to use for sending a report request for the comment. */
				uri?: string | null;
			} | null;
		} | null;
		connections?: {
			/** Information about the guest user who posted the comment. */
			guest_user?: {
				/** The display name of the guest user who posted the comment. */
				name?: string | null;
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The unique identifier to access the guest user resource. */
				uri?: string | null;
			} | null;
			/** Information about the replies to the comment. */
			replies?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of replies on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the user who posted the comment. */
			user?: {
				/** The user's badge type, if applicable. */
				badge?: string | null;
				/** Whether the user has had a staff-picked video. */
				is_staff_picked?: boolean | null;
				/** The absolute URL of the authenticated users's profile page. */
				link?: string | null;
				/** The display name of the user who posted the comment. */
				name?: string | null;
				/** Information about the user's portraits. */
				pictures?: Record<string, VimeoJsonValue> | null;
				/** The unique identifier to access the user resource. */
				uri?: string | null;
			} | null;
		} | null;
	} | null;
};

export type VimeoContentRating = {
	code?: string | null;
	/** The name of the content rating. */
	name?: string | null;
	/** The canonical relative URI of the content rating. */
	uri?: string | null;
};

export type VimeoCreativeCommons = {
	code?: string | null;
	/** The description of the Creative Commons license. */
	name?: string | null;
	/** The canonical relative URI of the Creative Commons license. */
	uri?: string | null;
};

export type VimeoCredit = {
	/** The name of the person credited. */
	name?: string | null;
	/** The character that the person portrayed, or the job that the person performed. */
	role?: string | null;
	/** The unique identifier to access the credit resource. */
	uri?: string | null;
	/** The Vimeo user associated with the credit. */
	user?: Record<string, VimeoJsonValue> | null;
	/** The video associated with the credit. */
	video?: Record<string, VimeoJsonValue> | null;
};

export type VimeoCustomMetadataSettings = {
	/** Default value for the metadata field. */
	default?: string | null;
	/** Optional description of the metadata field. */
	description?: string | null;
	/** The unique identifier of the metadata field. */
	id?: number | null;
	/** Whether this metadata field is required. */
	mandatory?: boolean | null;
	/** The name of the metadata field. */
	name?: string | null;
	type?: string | null;
	/** Allowed values for select/multi-select types. */
	values?: Array<VimeoJsonValue> | null;
};

export type VimeoCustomMetadataValues = {
	/** Default value. */
	default?: string | null;
	/** Optional description. */
	description?: string | null;
	/** The unique identifier of the metadata field. */
	field_id?: number | null;
	/** The current value for the video. */
	field_value?: string | null;
	/** Whether this metadata field is required. */
	mandatory?: boolean | null;
	/** The name of the metadata field. */
	name?: string | null;
	/** The data type of the metadata field. */
	type?: string | null;
	/** Allowed values for select/multi-select types. */
	values?: Array<VimeoJsonValue> | null;
};

export type VimeoDomain = {
	/** Whether to permit HD embeds on this domain. */
	allow_hd?: boolean | null;
	/** The domain name. */
	domain?: string | null;
	/** The URI of the domain. */
	uri?: string | null;
};

export type VimeoFederatedSearchItems = {
	/** The project item folder. */
	folder?: Record<string, VimeoJsonValue> | null;
	/** The project item event. */
	live_event?: Record<string, VimeoJsonValue> | null;
	/** The project item showcase. */
	showcase?: Record<string, VimeoJsonValue> | null;
	type?: string | null;
	/** The project item video. */
	video?: Record<string, VimeoJsonValue> | null;
};

export type VimeoFile = {
	/** Whether viewers are allowed to download the file. */
	allow_downloads?: boolean | null;
	/** Whether the current user can delete the file. */
	can_user_delete?: boolean | null;
	/** Whether the current user can edit the file. */
	can_user_edit?: boolean | null;
	/** Whether the current user can view the file. */
	can_user_view?: boolean | null;
	/** The IANA media type of the file. */
	content_type?: string | null;
	/** The time in ISO 8601 format when the file was uploaded. */
	created_time?: string | null;
	/** The user who deleted this file. Null when the file was deleted by its owner, isn't in Recently Deleted, or was moved to permanent deletion. */
	deleted_by?: {
		/** The display name of the user who deleted the file. */
		name?: string | null;
		/** The portrait of the user who deleted the file. */
		pictures?: Record<string, VimeoJsonValue> | null;
		/** The URI of the user who deleted the file. */
		uri?: string | null;
	} | null;
	/** The description of the file. A Quill Delta JSON string when rich text is enabled. */
	description?: string | null;
	/** A signed URL to download the original file, when the current user is allowed to download it. */
	download_url?: string | null;
	/** The size of the file in bytes. */
	file_size?: number | null;
	/** The pixel height of the file, for visual items (images) where it is known. */
	height?: number | null;
	/** Whether the file has been frozen in cold storage. */
	is_cold_storage?: boolean | null;
	/** Whether the file is in the owner's Recently Deleted bin. */
	is_recently_deleted?: boolean | null;
	/** The time in ISO 8601 format when the file was last modified. */
	modified_time?: string | null;
	/** The display name of the file. */
	name?: string | null;
	/** The folder that contains the file, when the file lives inside a folder. */
	parent_folder?: {
		/** Whether the parent folder is a private-to-me folder for the current user. */
		is_private_to_user?: boolean | null;
		/** The display name of the parent folder. */
		name?: string | null;
		/** The API URI of the parent folder. */
		uri?: string | null;
	} | null;
	/** The password required to view the file. Only returned to the owner or a user with edit access, and only when **privacy** is `password`. */
	password?: string | null;
	/** The multi-page preview of a PDF file, when one applies. */
	preview?: {
		/** The number of page images available. */
		rendered_pages?: number | null;
		/** One of `generating`, `ready` or `failed`. */
		state?: string | null;
		/** The number of pages in the source PDF. */
		total_pages?: number | null;
	} | null;
	privacy?: string | null;
	/** The public identifier of the file. */
	public_id?: string | null;
	/** The malware scan state of a PDF: `pending`, `clean` or `failed`. Absent for content types that are never scanned. */
	scan_status?: string | null;
	/** The image that represents the file in a library, when one has been generated. */
	thumbnail?: {
		/** The URL of the thumbnail image on the Vimeo CDN. */
		url?: string | null;
	} | null;
	/** The file's upload information. */
	upload?: {
		/** The approach for uploading the file. Option descriptions: * `post` - The file upload uses the POST approach. * `tus` - The file upload uses the tus approach. */
		approach?: string | null;
		error?: string | null;
		/** The HTML form for uploading a file through the POST approach. */
		form?: string | null;
		/** The file size in bytes. */
		size?: number | null;
		/** The status of the file upload. Option descriptions: * `canceled` - The upload was canceled. * `complete` - The upload is complete. * `error` - The upload ended with an error. * `in_progress` - The upload is underway. */
		status?: string | null;
		/** The link for sending file data. */
		upload_link?: string | null;
	} | null;
	/** The upload state of the file. Option descriptions: * `complete` - The file was uploaded and stored. * `failed` - The upload failed. * `uploading` - The file is being uploaded. */
	upload_state?: string | null;
	/** The file's uploader. */
	uploader?: {
		/** The profile link of the user who uploaded the file. */
		link?: string | null;
		/** The display name of the user who uploaded the file. */
		name?: string | null;
		/** The active portrait of the user who uploaded the file. */
		pictures?: Record<string, VimeoJsonValue> | null;
	} | null;
	/** The URI of the file. */
	uri?: string | null;
	/** The pixel width of the file, for visual items (images) where it is known. */
	width?: number | null;
	metadata?: {
		connections?: {
			/** Information about the file's ancestry, ordered from the direct parent folder to higher-level ancestors. */
			ancestor_path?: Array<VimeoJsonValue> | null;
		} | null;
	} | null;
};

export type VimeoFilePages = {
	/** The page images, ordered by page number. */
	pages?: Array<{
		/** The pixel height of the page image. */
		height?: number | null;
		/** The 1-based page number within the document. */
		page?: number | null;
		/** The URL of the page image on the Vimeo CDN. */
		url?: string | null;
		/** The pixel width of the page image. */
		width?: number | null;
	}> | null;
	/** The number of page images the file has. */
	total?: number | null;
};

export type VimeoFragments = {
	/** The time in ISO 8601 format when the fragment was created. */
	created_on?: string | null;
	/** Metadata about the fragments. */
	metadata?: {
		/** A collection of information that is connected to this resource. */
		connections?: {
			/** Information about the videos that belong to this channel. */
			clip?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
		} | null;
	} | null;
	/** The time in ISO 8601 format when the fragment was last updated. */
	modified_on?: string | null;
	/** The time in milliseconds of the fragment's _inpoint_, or the time from the start of the video that marks the beginning of the fragment. */
	timecode?: number | null;
	/** The URI of the video fragment. */
	uri?: string | null;
};

export type VimeoGroup = {
	/** The time in ISO 8601 format when the group was created. */
	created_time?: string | null;
	/** The group's description. */
	description?: string | null;
	/** The link to the group. */
	link?: string | null;
	/** Metadata about the group. */
	metadata?: {
		/** A collection of information that is connected to this resource. */
		connections?: {
			/** Information about the requested video. */
			requested_clip?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the members or moderators of the group. */
			users?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of users on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the videos contained within the group. */
			videos?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of videos on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
		} | null;
		/** User actions that have involved the group. This data requires a bearer token with the `private` scope. */
		interactions?: {
			/** An action indicating that someone has joined the group. This data requires a bearer token with the `private` scope. */
			join?: {
				/** Whether the user has followed the group. This data requires a bearer token with the `private` scope. */
				added?: boolean | null;
				/** The time in ISO 8601 format when the user joined the group. This data requires a bearer token with the `private` scope. */
				added_time?: string | null;
				/** The user's title. If this field isn't applicable, it takes the null value. This data requires a bearer token with the `private` scope. */
				title?: string | null;
				/** The user's role type. This data requires a bearer token with the `private` scope. Option descriptions: * `member` - The user is a member. * `moderator` - The user is a moderator. */
				type?: string | null;
				/** The URI for following the group. PUT to this URI to follow the group, or DELETE to this URI to unfollow the group. This data requires a bearer token with the `private` scope. */
				uri?: string | null;
			} | null;
		} | null;
	} | null;
	/** The time in ISO 8601 format when the group was last modified. */
	modified_time?: string | null;
	/** The group's display name. */
	name?: string | null;
	/** The active picture for the group. */
	pictures?: Record<string, VimeoJsonValue> | null;
	/** The group's privacy settings. */
	privacy?: {
		/** Who can comment on the group. Option descriptions: * `all` - Anyone can comment on the group. * `members` - Only group members can comment on the group. */
		comment?: string | null;
		/** Who can invite new members to the group. Option descriptions: * `all` - Anyone can invite new members to the group. * `members` - Only group members can invite new members to the group. */
		invite?: string | null;
		/** Who can join the group. Option descriptions: * `anybody` - Anyone can join the group. * `members` - Only people with a Vimeo account can join the group. */
		join?: string | null;
		/** Who can add videos to the group. Option descriptions: * `all` - Anyone can add videos to the group. * `members` - Only group members can add videos to the group. */
		videos?: string | null;
		/** Who can access the group. Option descriptions: * `anybody` - Anyone can access the group. This privacy setting appears as `Public` on the Vimeo front end. * `members` - Only group members can access the group. */
		view?: string | null;
	} | null;
	/** The resource key of the group. */
	resource_key?: string | null;
	/** The canonical relative URI of the group. */
	uri?: string | null;
	/** The owner of the group. */
	user?: Record<string, VimeoJsonValue> | null;
};

export type VimeoLanguage = {
	/** The standard ISO 639-1 code for the language. */
	code?: string | null;
	/** The name of the language. */
	name?: string | null;
};

export type VimeoOnDemandGenre = {
	/** The canonical name or URL slug of the genre. */
	canonical?: string | null;
	/** The Vimeo URL for the genre. */
	link?: string | null;
	/** The descriptive name of the genre. */
	name?: string | null;
	/** The relative URI of the On Demand genre. */
	uri?: string | null;
	interactions?: {
		/** Interactions for On Demand pages that belong to the genre. */
		page?: {
			/** Whether the On Demand genre was added. */
			added?: boolean | null;
			/** An array of HTTP methods permitted on this URI. */
			options?: Array<VimeoJsonValue> | null;
			/** The URI to access the On Demand page. */
			uri?: string | null;
		} | null;
	} | null;
	metadata?: {
		/** A collection of information connected to this resource. */
		connections?: {
			/** Information about the On Demand pages related to this group. */
			pages?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
		} | null;
	} | null;
};

export type VimeoOnDemandPage = {
	/** The background image for the On Demand page. */
	background?: Record<string, VimeoJsonValue> | null;
	/** The first and second colors of the On Demand page. */
	colors?: {
		/** The hexadecimal color code for the On Demand page's first color. */
		primary?: string | null;
		/** The hexadecimal color code for the On Demand page's second color. */
		secondary?: string | null;
	} | null;
	/** An array of the On Demand page's content ratings. */
	content_rating?: Array<VimeoJsonValue> | null;
	/** The time in ISO 8601 format when the On Demand page was created. */
	created_time?: string | null;
	/** The description of the On Demand page. */
	description?: string | null;
	/** The link to the On Demand page on its own domain. */
	domain_link?: string | null;
	/** Information about the On Demand page's episodes, if the page is for a series. */
	episodes?: {
		buy?: {
			/** Whether all the videos on the On Demand page can be purchased as a whole. */
			active?: boolean | null;
			/** The default price to buy an episode. */
			price?: number | null;
		} | null;
		rent?: {
			/** Whether all the videos on the On Demand page can be rented as a whole. */
			active?: boolean | null;
			period?: string | null;
			/** The default price to rent an episode. */
			price?: number | null;
		} | null;
	} | null;
	/** The On Demand page's film, if the page is for a film. */
	film?: Record<string, VimeoJsonValue> | null;
	/** An array of the genres assigned to the On Demand page. */
	genres?: Array<VimeoJsonValue> | null;
	/** The link to the On Demand page. */
	link?: string | null;
	/** Metadata about the On Demand page. */
	metadata?: {
		/** A collection of information that is connected to this resource, including videos, genres, and pictures connections. */
		connections?: {
			metadata?: {
				connections?: {
					/** Information about the comments associated with the On Demand page. */
					comments?: {
						/** An array of HTTP methods permitted on this URI. */
						options?: Array<VimeoJsonValue> | null;
						/** The total number of comments on this connection. */
						total?: number | null;
						/** The API URI that resolves to the connection data. */
						uri?: string | null;
					} | null;
					/** Information about the genres associated with the On Demand page. */
					genres?: {
						/** An array of HTTP methods permitted on this URI. */
						options?: Array<VimeoJsonValue> | null;
						/** The total number of genres on this connection. */
						total?: number | null;
						/** The API URI that resolves to the connection data. */
						uri?: string | null;
					} | null;
					/** Information about the likes associated with the On Demand page. */
					likes?: {
						/** An array of HTTP methods permitted on this URI. */
						options?: Array<VimeoJsonValue> | null;
						/** The total number of likes on this connection. */
						total?: number | null;
						/** The API URI that resolves to the connection data. */
						uri?: string | null;
					} | null;
					/** Information about the pictures associated with the On Demand page. */
					pictures?: {
						/** An array of HTTP methods permitted on this URI. */
						options?: Array<VimeoJsonValue> | null;
						/** The total number of pictures on this connection. */
						total?: number | null;
						/** The API URI that resolves to the connection data. */
						uri?: string | null;
					} | null;
					/** Information about the seasons associated with the On Demand page. */
					seasons?: {
						/** An array of HTTP methods permitted on this URI. */
						options?: Array<VimeoJsonValue> | null;
						/** The total number of seasons on this connection. */
						total?: number | null;
						/** The API URI that resolves to the connection data. */
						uri?: string | null;
					} | null;
					/** Information about the videos associated with the On Demand page. */
					videos?: {
						/** The total number of extra videos on the On Demand page. */
						extra_total?: number | null;
						/** The total number of main videos on the On Demand page. */
						main_total?: number | null;
						/** An array of HTTP methods permitted on this URI. */
						options?: Array<VimeoJsonValue> | null;
						/** The total number of videos on this connection. */
						total?: number | null;
						/** The API URI that resolves to the connection data. */
						uri?: string | null;
						/** The total number of viewable videos on the On Demand page. */
						viewable_total?: number | null;
					} | null;
				} | null;
			} | null;
		} | null;
		/** The user's available purchase interactions. */
		interactions?: Record<string, VimeoJsonValue> | null;
	} | null;
	/** The time in ISO 8601 format when the On Demand page was last modified. */
	modified_time?: string | null;
	/** The descriptive title of the On Demand page. */
	name?: string | null;
	/** The active poster for the On Demand page. */
	pictures?: Record<string, VimeoJsonValue> | null;
	/** The rating of the On Demand page. */
	rating?: number | null;
	/** The On Demand resource key. */
	resource_key?: string | null;
	/** The creator-designated SKU for the On Demand page. */
	sku?: string | null;
	/** Information about subscribing to the On Demand page, if subscription is enabled. */
	subscription?: {
		/** Whether the On Demand product is active. */
		active?: boolean | null;
		/** The link to the On Demand product. */
		link?: string | null;
		/** The On Demand product's rental period. */
		period?: string | null;
		/** The accepted currencies and respective pricing for the On Demand product. */
		price?: Record<string, VimeoJsonValue> | null;
	} | null;
	/** The graphical theme for the On Demand page. */
	theme?: string | null;
	/** The thumbnail image for the On Demand page. */
	thumbnail?: Record<string, VimeoJsonValue> | null;
	/** The trailer for the On Demand page. */
	trailer?: Record<string, VimeoJsonValue> | null;
	/** The type of the On Demand page. Option descriptions: * `film` - The On Demand page is for a film. * `series` - The On Demand page is for a series. */
	type?: string | null;
	/** The relative URI of the On Demand page. */
	uri?: string | null;
	/** The user who created the On Demand page. */
	user?: Record<string, VimeoJsonValue> | null;
	preorder?: {
		/** Whether the On Demand page is available for preorder. */
		active?: boolean | null;
		/** The time in ISO 8601 format when the preorder was cancelled. */
		cancel_time?: string | null;
		/** The time in ISO 8601 format when the preorder was released to the public. */
		publish_time?: string | null;
		/** The time in ISO 8601 format when the preorder started. */
		time?: string | null;
	} | null;
	published?: {
		/** Whether the On Demand page has been published. */
		enabled?: boolean | null;
		/** The time in ISO 8601 format when this page was published. */
		time?: string | null;
	} | null;
};

export type VimeoOnDemandPromotion = {
	access_type?: string | null;
	discount_type?: string | null;
	/** Whether the promotion grants download access to On Demand content. */
	download?: boolean | null;
	/** The prefix string for batch codes, or the null value for single codes. */
	label?: string | null;
	/** The video's metadata. */
	metadata?: {
		/** A list of resource URIs related to the promotion. */
		connections?: {
			/** Information about the codes associated with the promotion. */
			codes?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of uses on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
		} | null;
	} | null;
	/** When **discount_type** is `percent`, the percentage amount that is deducted from the product price. */
	percent_off?: number | null;
	product_type?: string | null;
	stream_period?: string | null;
	/** When **type** is `single`, the total number of times that the promotion can be used. When **type** is `batch` or `batch_prefix`, the total number of promo codes that have been generated. */
	total?: number | null;
	type?: string | null;
	/** The promotion's canonical relative URI. */
	uri?: string | null;
};

export type VimeoOnDemandPromotionCode = {
	/** The Vimeo promotion code. */
	code?: string | null;
	/** The link to redeem the promotion code. */
	link?: string | null;
	/** The total number of times that this code can be used. */
	max_uses?: number | null;
	/** The current number of times that this code has been used. */
	uses?: number | null;
};

export type VimeoOnDemandRegion = {
	/** The ISO 3166-1 alpha-2 code for this country. */
	country_code?: string | null;
	/** The descriptive name of this country. */
	country_name?: string | null;
	/** The region container's relative URI. */
	uri?: string | null;
};

export type VimeoOnDemandSeason = {
	/** The description of the season. */
	description?: string | null;
	/** The name of the season. */
	name?: string | null;
	/** The position of the season relative to other seasons in the series. */
	position?: number | null;
	/** The unique identifier of the On Demand season. */
	resource_key?: string | null;
	/** The type of the season. */
	type?: string | null;
	/** The season container's relative URI. */
	uri?: string | null;
	/** The creator of the season's On Demand page. */
	user?: Record<string, VimeoJsonValue> | null;
	metadata?: {
		connections?: {
			/** The connection to the associated videos. */
			videos?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of videos on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
		} | null;
	} | null;
};

export type VimeoOnDemandVideo = {
	/** Information about purchasing the video. */
	buy?: {
		/** Whether the video can be purchased. */
		active?: boolean | null;
		/** The purchase price of the video by currency type. */
		price?: Record<string, VimeoJsonValue> | null;
		/** Whether the video has been purchased. */
		purchased?: boolean | null;
	} | null;
	/** The description of the video. */
	description?: string | null;
	/** The duration of the video. */
	duration?: string | null;
	/** The episode number of the video. */
	episode?: number | null;
	/** An object containing information about how the authenticated user can interact with the video's On Demand page. */
	interactions?: {
		/** Information about how the authenticated user can interact with the connection to the video's On Demand page. */
		page?: {
			/** Whether the On Demand page was added. */
			added?: boolean | null;
			/** An array of HTTP methods permitted on this URI. */
			options?: Array<VimeoJsonValue> | null;
			/** The URI to access the On Demand page. */
			uri?: string | null;
		} | null;
	} | null;
	/** The link to the video on Vimeo. */
	link?: string | null;
	/** Metadata information about the video. */
	metadata?: {
		connections?: {
			/** Information about the video's season. */
			season?: {
				/** The name of the season on this connection. */
				name?: string | null;
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
		} | null;
		interactions?: {
			/** Information about the authenticated user's interaction to like the video. */
			likes?: {
				/** Whether the authenticated user has liked the video. */
				added?: boolean | null;
				/** The time in ISO 8601 format when the authenticated user liked the video. */
				added_time?: string | null;
				/** The URI for the authenticated user to like the video. */
				uri?: string | null;
			} | null;
			/** Information about the authenticated user's interaction to watch the video later. */
			watchlater?: {
				/** Whether the authenticated user has added the video to their Watch Later queue. */
				added?: boolean | null;
				/** The time in ISO 8601 format when the authenticated user added the video to their Watch Later queue. */
				added_time?: string | null;
				/** The URI for the authenticated user to add the video to their Watch Later queue. */
				uri?: string | null;
			} | null;
		} | null;
	} | null;
	/** The title of the video. */
	name?: string | null;
	/** An array of HTTP methods permitted on this URI. */
	options?: Array<VimeoJsonValue> | null;
	/** The active picture of the video. */
	pictures?: Record<string, VimeoJsonValue> | null;
	/** The authenticated user's most recent play position in the video, in seconds. */
	play_progress?: number | null;
	/** The position of the video relative to the other videos on the On Demand page. */
	position?: number | null;
	/** The time in ISO 8601 format when the video was created or published. */
	release_date?: string | null;
	/** The year that the video was released. */
	release_year?: number | null;
	/** Information about renting the video. */
	rent?: {
		/** Whether the video can be rented. */
		active?: boolean | null;
		/** The rental price of the video by currency type. */
		price?: Record<string, VimeoJsonValue> | null;
		/** Whether the video has been rented. */
		purchased?: boolean | null;
	} | null;
	/** The type of video. Option descriptions: * `extra` - The video is an extra feature. * `main` - The video is a main feature. * `trailer` - The video is a trailer. */
	type?: string | null;
	/** The video container's relative URI. */
	uri?: string | null;
	/** The owner of the video. */
	user?: Record<string, VimeoJsonValue> | null;
};

export type VimeoPersonProfile = {
	/** The crop rectangle for the avatar, in original-image pixels. */
	avatar_crop?: {
		/** The height of the crop rectangle. */
		height?: number | null;
		/** The width of the crop rectangle. */
		width?: number | null;
		/** The left edge of the crop rectangle. */
		x?: number | null;
		/** The top edge of the crop rectangle. */
		y?: number | null;
	} | null;
	/** The time in ISO 8601 format when the profile was created. */
	created_time?: string | null;
	/** The biography of the person. */
	description?: string | null;
	/** The ID of the person profile. */
	id?: number | null;
	/** The time in ISO 8601 format when the profile was last modified. */
	modified_time?: string | null;
	/** The display name of the person. */
	name?: string | null;
	/** The account that owns the person profile. */
	owner?: {
		/** The ID of the owning account. */
		id?: number | null;
		/** The relative URI of the owning account. */
		uri?: string | null;
	} | null;
	/** The active thumbnail of the person. */
	pictures?: Record<string, VimeoJsonValue> | null;
	/** The role or title of the person. */
	role?: string | null;
	/** The relative URI of the person profile. */
	uri?: string | null;
};

export type VimeoPersonProfileSpeakerTranslation = {
	/** One entry per live event and locale; an event that could not be processed has a single entry without a locale. */
	results?: Array<{
		/** The ID of the live event. */
		live_event_id?: number | null;
		/** The target locale, or null when the whole event was skipped. */
		locale?: string | null;
		reason?: string | null;
		/** One of `published` (the locale was updated and is live), `drafted` (the translation was saved as a draft), `skipped` or `failed`. */
		status?: string | null;
	}> | null;
};

export type VimeoPicture = {
	/** Whether the picture is currently active. */
	active?: boolean | null;
	/** The base link to the image file, without any parameters. */
	base_link?: string | null;
	/** Whether the picture is Vimeo's default. */
	default_picture?: boolean | null;
	/** The upload URL of the picture. This field appears upon the initial creation of a picture resource. */
	link?: string | null;
	/** The resource key string of the picture. */
	resource_key?: string | null;
	/** An array containing reference information about all available image files. */
	sizes?: Array<{
		/** The height of the picture in pixels. */
		height?: number | null;
		/** The direct link to the image file. For information about the format of the image file, see our [Working with Thumbnail Uploads](https://developer.vimeo.com/api/upload/thumbnails#returning-the-link-to-a-thumbnail) guide. */
		link?: string | null;
		link_with_play_button?: string | null;
		/** The width of the picture in pixels. */
		width?: number | null;
	}> | null;
	/** The type of picture. Option descriptions: * `caution` - The picture isn't appropriate for all ages. * `custom` - The picture is a custom video image. * `default` - The picture is the default video image. */
	type?: string | null;
	/** The URI of the picture. */
	uri?: string | null;
};

export type VimeoPortfolio = {
	/** The time in ISO 8601 format when the portfolio was created. */
	created_time?: string | null;
	/** The description of the portfolio. */
	description?: string | null;
	/** The link to the portfolio. */
	link?: string | null;
	/** Metadata about the portfolio. */
	metadata?: {
		/** A list of resource URIs related to the portfolio. */
		connections?: {
			/** Information about the videos contained within the portfolio. */
			videos?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of videos on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
		} | null;
	} | null;
	/** The time in ISO 8601 format when the portfolio's data was last modified. */
	modified_time?: string | null;
	/** The display name of the portfolio. */
	name?: string | null;
	sort?: string | null;
	/** The canonical relative URI of the portfolio. */
	uri?: string | null;
};

export type VimeoPreset = {
	/** The time in ISO 8601 format when the preset was created. */
	created_on?: string | null;
	/** Metadata about the preset. */
	metadata?: {
		/** A list of resource URIs related to the preset. */
		connections?: {
			/** Information about the videos in the preset. */
			videos?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of videos on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
		} | null;
	} | null;
	/** The time in ISO 8601 format when the preset was last modified. */
	modified_on?: string | null;
	/** The display name of the preset group. */
	name?: string | null;
	/** The contents of the preset group. */
	settings?: {
		/** Whether AirPlay is enabled in the embeddable player. */
		airplay?: boolean | null;
		/** Whether Ask AI is enabled in the embeddable player. */
		ask_ai?: boolean | null;
		/** Whether multiple audio tracks can appear in the embeddable player. */
		audio_tracks?: boolean | null;
		byline?: string | null;
		/** Whether clicking the closed-captions button reveals the caption-language menu in the embeddable player. */
		cc_track_menu?: boolean | null;
		/** Whether chapters are enabled in the embeddable player. */
		chapters?: boolean | null;
		/** Whether the Chromecast button appears in the embeddable player. */
		chromecast?: boolean | null;
		/** Whether closed captions are enabled in the embeddable player. */
		closed_captions?: boolean | null;
		/** The second player color, which controls the player accent color. _This field is identical to **colors.color_two**._ */
		color?: string | null;
		/** Whether the right-click context menu appears in the embeddable player. */
		context_menu?: boolean | null;
		/** A representation of the end screen settings. */
		end_screen?: {
			/** The custom image that appears after the video ends. */
			image?: {
				/** The description of the custom image's content. */
				description?: string | null;
				/** The URL that loads upon clicking the custom image. */
				link?: string | null;
				/** The custom image to display. */
				picture?: Record<string, VimeoJsonValue> | null;
				/** The URI of the custom image to use in the background. */
				picture_uri?: string | null;
			} | null;
			/** The links that appear after the video ends. */
			link?: {
				/** The attributes of the button control. */
				button?: {
					/** The text of the button label. */
					label?: string | null;
					/** The URL that loads upon clicking the button. */
					link?: string | null;
				} | null;
				/** The text that appears beneath the link, if any. */
				description?: string | null;
				/** The title of the call to action. */
				name?: string | null;
				/** The background image to display in the area for the call to action. */
				picture?: Record<string, VimeoJsonValue> | null;
				/** The URI of the background image that appears in the area for the call to action. */
				picture_uri?: string | null;
				/** The attributes of the secondary link. */
				secondary_link?: {
					/** The text of the secondary link. */
					label?: string | null;
					/** The URL of the secondary link. */
					link?: string | null;
				} | null;
			} | null;
			/** The share options that appear after the video ends. */
			share?: {
				/** The image to display behind the share options. */
				picture?: Record<string, VimeoJsonValue> | null;
				/** The URI of the background image that appears behind the share options. */
				picture_uri?: string | null;
			} | null;
			/** The text block that appears after the video ends. */
			text?: {
				/** The text of the description. */
				description?: string | null;
			} | null;
			type?: string | null;
			/** The additional videos that are offered after the main video ends. */
			videos?: {
				outro_videos_collection_type?: string | null;
				/** The URI of the video collection that appears in the area for more videos when the value of **videos.outro_videos_collection_type** is `album`. */
				outro_videos_collection_uri?: string | null;
				/** The background image to display in the area for more videos. */
				picture?: Record<string, VimeoJsonValue> | null;
				/** The URI of the background image that appears in the area for more videos. */
				picture_uri?: string | null;
				/** The URIs of the videos when the value of **videos.outro_videos_collection_type** is `uploaded_videos`. */
				video_uris?: Array<VimeoJsonValue> | null;
			} | null;
		} | null;
		/** Whether picture-in-picture is enabled and the button appears in the embeddable player. */
		pip?: boolean | null;
		/** A representation of the play button's settings. */
		play_button?: {
			position?: string | null;
		} | null;
		/** Whether the playbar appears in the embeddable player. */
		playbar?: boolean | null;
		portrait?: string | null;
		/** Whether to show the quality selector in the embeddable player. */
		quality_selector?: boolean | null;
		/** Whether users can skip forward in the embeddable player. */
		skipping_forward?: boolean | null;
		/** Whether the speed controls appear in the embeddable player. */
		speed?: boolean | null;
		/** How the embeddable player handles the video title. Option descriptions: * `hide` - The title is hidden. * `show` - The title is shown. * `user` - The title can be toggled to `show` or `hide` by the user. */
		title?: string | null;
		/** Whether the transcript controls appear in the embeddable player. */
		transcript?: boolean | null;
		/** Whether the volume controls appear in the embeddable player. */
		volume?: boolean | null;
		buttons?: {
			/** Whether the preset includes settings for the embed button. */
			embed?: boolean | null;
			/** Whether the preset includes settings for the fullscreen button. */
			fullscreen?: boolean | null;
			/** Whether the preset includes settings for the HD button. */
			hd?: boolean | null;
			/** Whether the preset includes settings for the like button. */
			like?: boolean | null;
			/** Whether the preset includes settings for the reaction button. */
			reaction?: boolean | null;
			/** Whether the preset includes settings for the share button. */
			share?: boolean | null;
			/** Whether the preset includes settings for the vote button. */
			vote?: boolean | null;
			/** Whether the preset includes settings for the watch later button. */
			watchlater?: boolean | null;
		} | null;
		colors?: {
			/** The fourth player color, which controls the player background color. */
			color_four?: string | null;
			/** The first player color, which controls the color of the progress bar, buttons, and more. */
			color_one?: string | null;
			/** The third player color, which controls the color of text and icons. */
			color_three?: string | null;
			/** The second player color, which controls the player accent color. _This field is identical to **color**._ */
			color_two?: string | null;
		} | null;
		outro?: {
			/** A comma-separated list of video URIs. This field appears only when **type** is `uploaded_clips`. */
			clips?: string | null;
			/** The outro link settings. These fields appear only when **type** is `link`. */
			link?: {
				/** The name of the outro link. */
				name?: string | null;
				/** The URL of the outro link. */
				url?: string | null;
			} | null;
			/** The outro text. This appears only when **type** is `text`. */
			text?: string | null;
			type?: string | null;
			/** A comma-separated list of video URIs. This field appears only when **type** is `no idea`. */
			videos?: string | null;
		} | null;
	} | null;
	/** The canonical relative URI of the preset object. */
	uri?: string | null;
	/** The owner of the preset. */
	user?: Record<string, VimeoJsonValue> | null;
};

export type VimeoProject = {
	/** The access grant response that applies to the team member. _This field is deprecated because grants are no longer exposed via API responses._ */
	access_grant?: Record<string, VimeoJsonValue> | null;
	ask_ai?: Record<string, VimeoJsonValue> | null;
	/** The time in ISO 8601 format when the folder was created. */
	created_time?: string | null;
	/** The URI for the user who created the folder. */
	creator_uri?: string | null;
	/** Whether the folder requires a password to open its share link. */
	has_password?: boolean | null;
	/** Whether this folder has at least one subfolder. */
	has_subfolder?: boolean | null;
	/** Whether the folder is the root of a member's personal library (the private-to-me folder with no parent). */
	is_library_root?: boolean | null;
	/** Whether the folder is pinned. */
	is_pinned?: boolean | null;
	/** Whether the folder is a private-to-me folder for the user. */
	is_private_to_user?: boolean | null;
	/** Whether the current user has starred this folder. */
	is_starred_by_cur_user?: boolean | null;
	/** The time in ISO 8601 format when a user last performed an action on the folder. */
	last_user_action_event_date?: string | null;
	/** The link to the folder on Vimeo. */
	link?: string | null;
	/** The link to the folder management page. */
	manage_link?: string | null;
	/** Information about the folders's metadata. */
	metadata?: {
		/** A list of resource URIs related to the folder. */
		connections?: {
			/** Information about the folder's ancestry ordered from the direct parent to higher-level ancestors. */
			ancestor_path?: Array<{
				/** Whether the user can upload to this ancestor folder. */
				can_upload?: boolean | null;
				/** The name of the folder. */
				name?: string | null;
				/** The URI of the ancestor folder. */
				uri?: string | null;
			}> | null;
			/** A standard connection object indicating how to return all the subfolders in the folder. */
			folders?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of subfolders on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the folder's group access grants. */
			group_folder_grants?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of group access grants on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** A standard connection object indicating how to return all the items in the folder. */
			items?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of items on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** A standard connection object indicating how to return the folder's parent folder. */
			parent_folder?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the owner of the personal team folder. */
			personal_team_folder_owner?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The URI of the owner of the personal team folder. */
				uri?: string | null;
			} | null;
			/** Information about the team user who created the folder. This data requires a bearer token with the `private` scope. */
			resource_creator_team_user?: {
				/** The URI for the team user who created the folder. This data requires a bearer token with the `private` scope. */
				uri?: string | null;
			} | null;
			/** Information about the folder's team permissions list. This data requires a bearer token with the `private` scope. */
			team_permissions?: {
				/** An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope. */
				options?: Array<VimeoJsonValue> | null;
			} | null;
			/** Information about the folder's user folder access grants. */
			user_folder_access_grants?: {
				/** Information about the owner's folder permission policies. */
				folder_permission_policies?: Array<{
					/** The permission policy's name. */
					name?: string | null;
					/** The permission policy's API URI. */
					uri?: string | null;
				}> | null;
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of user folder access grants on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** A standard connection object indicating how to return all the videos in the folder. */
			videos?: {
				/** The total number of videos in this folder and all subfolders. */
				deep_total?: number | null;
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of videos on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			data_retention?: {
				/** Information about the folder's data retention policy. This data requires a bearer token with the `private` scope. */
				policy?: {
					/** An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope. */
					options?: Array<VimeoJsonValue> | null;
					/** The title of the data retention policy. This data requires a bearer token with the `private` scope. */
					title?: string | null;
					/** The URI of the data retention policy. This data requires a bearer token with the `private` scope. */
					uri?: string | null;
				} | null;
			} | null;
		} | null;
		/** A list of permitted interactions related to the folder. */
		interactions?: {
			/** Information about adding a subfolder to the current folder. */
			add_subfolder?: {
				/** Whether the folder can contain a subfolder. */
				can_add_subfolders?: boolean | null;
				/** The subfolder content type. */
				content_type?: string | null;
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** Properties that can be added to the request body. */
				properties?: Array<VimeoJsonValue> | null;
				/** Whether the user has reached the maximum subfolder depth. */
				subfolder_depth_limit_reached?: boolean | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Whether the folder can have multiple review links. */
			allow_multiple_review_links?: boolean | null;
			/** Whether the user can comment on the videos of the current folder. */
			can_comment?: boolean | null;
			/** The user's delete permissions information for this project. */
			delete?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** The user's delete permissions information for this project. */
			delete_video?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** The user's edit permissions information for this project. */
			edit?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** The user's edit settings permissions information for this project. */
			edit_settings?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** The user's invite permissions information for this project. */
			invite?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** The user's move permissions information for this project. */
			move_video?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** The default review redirect link for the current folder. */
			review_redirect_link?: string | null;
			/** The user's upload permissions information for this project. */
			upload_video?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** The user's view permissions information for this project. */
			view?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
		} | null;
	} | null;
	/** The time in ISO 8601 format when the folder was last modified. */
	modified_time?: string | null;
	/** The name of the folder. */
	name?: string | null;
	/** The password required to open the folder's share link when **privacy.view** is `password`. Only returned to the owner or a user with edit access. */
	password?: string | null;
	/** The time in ISO 8601 format when the folder was pinned. */
	pinned_on?: string | null;
	/** The privacy settings of the folder. */
	privacy?: {
		view?: string | null;
	} | null;
	/** The privacy options available for the folder, evaluated for the folder owner. Only returned to the owner and users with edit access. */
	privacy_options?: Array<{
		/** Whether selecting this privacy requires an upgrade. */
		has_upsell?: boolean | null;
		/** Whether the option can not be selected. */
		is_disabled?: boolean | null;
		value?: string | null;
	}> | null;
	/** The resource key string of the folder. */
	resource_key?: string | null;
	/** All active review links associated with the folder. */
	review_links?: Array<VimeoJsonValue> | null;
	/** The settings of the folder. */
	settings?: {
		/** The hexadecimal color code of the folder color. */
		color?: string | null;
		/** The ID of the embed preset for the folder. */
		embed_preset_id?: number | null;
		/** The URI of the folder. */
		folder_uri?: string | null;
		/** Whether embed preset inheritance is enabled for the folder. */
		is_embed_preset_inheritance_enabled?: boolean | null;
		/** The upload preset of the folder, or null when none is set. Videos uploaded into the folder get these values instead of the account defaults. */
		upload_preset?: {
			/** Whether viewers can download videos uploaded into the folder, or null when the preset doesn't set it. */
			allow_downloads?: boolean | null;
			/** The embed domain allowlist. Empty unless **embed_permission** is `whitelist`. */
			embed_domains?: Array<VimeoJsonValue> | null;
			embed_permission?: string | null;
			/** Whether the preset carries a video password. */
			has_password?: boolean | null;
			/** Whether the preset also applies to subfolders that don't carry their own preset. */
			is_inheritance_enabled?: boolean | null;
			password?: string | null;
			privacy?: string | null;
		} | null;
	} | null;
	/** Whether to display a folder notification that directs the current user to the team library page. */
	should_show_team_library_notification?: boolean | null;
	/** The URI of the folder. */
	uri?: string | null;
	/** The owner of the folder. */
	user?: Record<string, VimeoJsonValue> | null;
};

export type VimeoReportReasonDiscovery = {
	reasons?: Array<VimeoJsonValue> | null;
};

export type VimeoTag = {
	/** The normalized canonical tag name. */
	canonical?: string | null;
	/** Metadata about the tag. */
	metadata?: {
		/** A collection of information that is connected to this resource. */
		connections?: {
			/** Information about the videos related to this tag. */
			videos?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of videos on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
		} | null;
	} | null;
	/** The tag value. */
	name?: string | null;
	/** The tag's resource key string. */
	resource_key?: string | null;
	/** The canonical relative URI of the tag. */
	uri?: string | null;
};

export type VimeoTextTrack = {
	/** Whether the text track is active. */
	active?: boolean | null;
	/** The time in ISO 8601 format when the text track was created. */
	created_on?: string | null;
	/** The name of the language. */
	display_language?: string | null;
	/** A map of read-only download URLs for the text track, keyed by file format. */
	download_links?: {
		/** The download URL for the SubRip representation. */
		srt?: string | null;
		/** The download URL for the TTML representation. */
		ttml?: string | null;
		/** The download URL for the WebVTT representation. */
		vtt?: string | null;
	} | null;
	/** The time in ISO 8601 format when the URLs in `download_links` expire. */
	download_links_expires_time?: string | null;
	/** The read-only URL of the text track file, intended for use with HLS playback. */
	hls_link?: string | null;
	/** The time in ISO 8601 format when the read-only HLS playback text track file expires. */
	hls_link_expires_time?: string | null;
	/** The text track identifier. */
	id?: number | null;
	/** The language code for the text track. To see a full list, request `/languages?filter=texttrack`. */
	language?: string | null;
	/** The read-only URL of the text track file. You can upload to this link when you create it for the first time. */
	link?: string | null;
	/** The time in ISO 8601 format when the text track link expires. */
	link_expires_time?: string | null;
	/** The time in ISO 8601 format when the text track was last modified. */
	modified_on?: string | null;
	/** The descriptive name of the text track. */
	name?: string | null;
	provenance?: string | null;
	/** The read-only URL of the source text track file that was originally uploaded. */
	source_link?: string | null;
	/** The time in ISO 8601 format when the read-only source text track link expires. */
	source_link_expires_time?: string | null;
	/** The type of text track. Option descriptions: * `captions` - The text track is for captions. * `descriptions` - The text track is for descriptions. * `subtitles` - The text track is for subtitles. */
	type?: string | null;
	/** The relative URI of the text track. */
	uri?: string | null;
	/** The version of the text track. This data requires a bearer token with the `private` scope. */
	version?: number | null;
	metadata?: {
		connections?: {
			/** Metadata for the child text tracks. This data requires a bearer token with the `private` scope. */
			child_text_tracks?: {
				/** The request filters to use for child text tracks. This data requires a bearer token with the `private` scope. */
				filters?: {
					/** A filter that represents the ID of the parent text track. This data requires a bearer token with the `private` scope. */
					parent_id?: number | null;
				} | null;
				/** An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope. */
				uri?: string | null;
			} | null;
			/** Metadata for the parent text track. */
			parent_text_track?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
		} | null;
	} | null;
};

export type VimeoTrimmedVideo = {
	/** The ID of the video. _This field is deprecated._ */
	clip_id?: number | null;
	/** The time in ISO 8601 format when the trim was created. */
	created_on?: string | null;
	/** The most recent version of the trimmed video. _This field is deprecated._ */
	created_version_id?: string | null;
	/** The end of the trim from the last trim, in seconds. */
	end?: string | null;
	/** Whether the transcoding jobs for the video file have finished. _This field is deprecated._ */
	is_clip_finished_transcoding?: boolean | null;
	/** The time in ISO 8601 format when the trim policy was last modified. */
	modified_on?: string | null;
	/** The video version that is the source of the trimmed video. _This field is deprecated._ */
	root_version_id?: string | null;
	/** The start of the trim from the last trim, in seconds. */
	start?: string | null;
	/** The URI of the player or the trim service. _This field is deprecated._ */
	uri?: string | null;
	/** The quality of the root version video file. */
	version_quality?: string | null;
	metadata?: {
		connections?: {
			/** Information about the video version that is created from the trim operation. */
			created_version?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the video version that is the source of the trimmed video. */
			root_version?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the video associated with the trim. */
			video?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
		} | null;
	} | null;
};

export type VimeoUser = {
	/** Account dictionary usage and entry limits. */
	account_dictionary_quota?: {
		/** Custom rules character usage and limit. */
		custom_rules_characters?: {
			/** The maximum number of custom rules characters the account can actually store. */
			enforced_limit?: number | null;
			/** The maximum number of custom rules characters permitted for the account. */
			limit?: number | null;
			/** The number of characters stored across active custom rules. */
			used?: number | null;
		} | null;
		/** Glossary term usage and limit. */
		glossary_terms?: {
			/** The maximum number of glossary terms the account can actually store; may exceed the permitted limit for exempt accounts. */
			enforced_limit?: number | null;
			/** The maximum number of glossary terms permitted for the account. */
			limit?: number | null;
			/** The number of active glossary terms. */
			used?: number | null;
		} | null;
		/** Translation dictionary usage and limit. */
		language_replacement_terms?: {
			/** The maximum number of translation dictionary terms the account can actually store across all translation sets. */
			enforced_limit?: number | null;
			/** The maximum number of translation dictionary terms permitted for the account across all translation sets. */
			limit?: number | null;
			/** The total number of distinct active translation dictionary terms across every translation set. */
			used?: number | null;
		} | null;
	} | null;
	/** The status of the user's age verification. Option descriptions: * `failed` - The user has failed age verification. * `passed` - The user has passed age verification. * `pending` - The user's age verification is pending. */
	age_verification_status?: string | null;
	/** When the user's access to agentic smart search comes from a trial, the date (YYYY-MM-DD) the access expires. Null for users with staff or paid access or no trial access. */
	agentic_search_trial_expires_on?: string | null;
	ai_analytics_access?: string | null;
	/** Information about the user's weekly AI analytics widget quota. */
	ai_analytics_widget_quota?: {
		/** The maximum number of AI analytics widget requests permitted per week. */
		available?: number | null;
		/** The time period for which the AI analytics widget usage is evaluated. Option descriptions: * `week` - The quota period is one week. */
		period?: string | null;
		/** The number of AI analytics widget requests remaining in the current period. */
		remaining?: number | null;
		/** The date of the next AI analytics widget quota reset. */
		reset_date?: string | null;
		/** The number of AI analytics widget requests used in the current period. */
		used?: number | null;
	} | null;
	/** Information about the user's AI credits quota. */
	ai_credits_quota?: {
		/** The maximum number of AI credits granted to the authenticated user. */
		available?: number | null;
		/** An array of objects listing the balances and expiration dates for the user's AI credits quota. */
		balances?: Array<{
			/** The expiration date of the balance in ISO 8601 format. */
			expiration_date?: string | null;
			/** The number of AI credits that are remaining for the balance. */
			remaining?: number | null;
		}> | null;
		/** Used/granted AI credits broken down by credit type, sourced from the enterprise credit ledger. */
		breakdown?: {
			addons?: {
				/** Add-on credits granted. */
				granted?: number | null;
				/** Add-on credits used. */
				used?: number | null;
			} | null;
			base?: {
				/** Base credits granted. */
				granted?: number | null;
				/** Base credits used. */
				used?: number | null;
			} | null;
			gift?: {
				/** Gifted credits granted. */
				granted?: number | null;
				/** Gifted credits used. */
				used?: number | null;
			} | null;
		} | null;
		period?: string | null;
		/** The number of AI credits that are remaining for the authenticated user. */
		remaining?: number | null;
		/** The date of the user's next AI credits reset. */
		reset_date?: string | null;
		/** The number of AI credits that have been spent. */
		used?: number | null;
	} | null;
	/** Whether the authenticated user is available for hire. */
	available_for_hire?: boolean | null;
	/** The authenticated user's long biography text. */
	bio?: string | null;
	/** Whether the authenticated user can work remotely. */
	can_work_remotely?: boolean | null;
	/** The users's capabilities list. */
	capabilities?: Record<string, VimeoJsonValue> | null;
	/** The comma-separated list of clients. */
	clients?: string | null;
	content_filter?: string | null;
	/** The time in ISO 8601 format when the user account was created. */
	created_time?: string | null;
	/** Information about the user's DRM usage quota. */
	drm_licenses_quota?: {
		/** The maximum number of DRM sessions granted to the authenticated user. */
		available?: number | null;
		/** The time period for which the DRM usage activity is evaluated. Option descriptions: * `lifetime` - The quota period is for the lifetime of the account. * `year` - The quota period is one year. */
		period?: string | null;
		/** The number of DRM sessions that are remaining for the authenticated user. */
		remaining?: number | null;
		/** The date of the user's next DRM sessions reset. */
		reset_date?: string | null;
		/** The number of DRM sessions that have been consumed. */
		used?: number | null;
	} | null;
	/** Free-trial state for each Enterprise add-on that offers a trial. Present only for requests with a private-scoped token from the account itself or one of its team members. */
	enterprise_addon_trials?: Array<{
		/** Whether the account currently has the add-on, from any source (staff, grant, or trial). */
		access?: boolean | null;
		expires_on?: string | null;
		forced_upsell?: boolean | null;
		/** The stable add-on key. */
		key?: string | null;
		/** Whether access comes from a purchased entitlement. */
		paid?: boolean | null;
		/** Whether the account is currently inside the free trial window. */
		trial?: boolean | null;
	}> | null;
	/** The authenticated user's gender. */
	gender?: string | null;
	/** Whether the user's email is invalid. */
	has_invalid_email?: boolean | null;
	/** Whether the creator enrolled in and successfully completed the Vimeo Experts program. */
	is_expert?: boolean | null;
	/** Whether the user has had a staff-picked video. */
	is_staff_picked?: boolean | null;
	/** The time in ISO 8601 format of the user's most recent video upload, or null if the user has no videos. Backed by a lean, indexed clip lookup cached for one hour. */
	last_video_upload_date?: string | null;
	/** The absolute URL of the authenticated users's profile page. */
	link?: string | null;
	live_localization_trial_expires_on?: string | null;
	/** Information about the user's learning management system learner seats quota. */
	lms_learner_seats_quota?: {
		/** The maximum number of learning management system learner seats granted to the authenticated user. */
		available?: number | null;
		/** The number of learning management system learner seats already used by the authenticated user. */
		used?: number | null;
	} | null;
	/** The authenticated user's location. */
	location?: string | null;
	/** The authenticated user's location details. */
	location_details?: Record<string, VimeoJsonValue> | null;
	/** The maximum number of team members the user may have. */
	max_team_members?: number | null;
	/** Information about the authenticated user's Vimeo membership. */
	membership?: Record<string, VimeoJsonValue> | null;
	/** The authenticated user's metadata. */
	metadata?: {
		/** The list of resource URIs related to the authenticated user. */
		connections?: {
			/** Information about the showcases created by the authenticated user. */
			albums?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of showcases on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the appearances of the authenticated user in other videos. */
			appearances?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of appearances on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the users who have been blocked by the authenticated user. This data requires a bearer token with the `private` scope. This data requires a bearer token with the `private` scope. */
			block?: {
				/** An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of blocked users on this connection. This data requires a bearer token with the `private` scope. */
				total?: number | null;
				/** The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope. */
				uri?: string | null;
			} | null;
			/** Information about the categories that the authenticated user is following. */
			categories?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of categories on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the channels to which the authenticated user subscribes. */
			channels?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of channels on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the authenticated user's connected apps. */
			connected_apps?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of connected apps on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the authenticated user's feed. */
			feed?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the authenticated user's root level folders and videos. */
			folders_root?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the authenticated user's followers. */
			followers?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of followers on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the users who are followed by the authenticated user. */
			following?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of users on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the groups created by the authenticated user. */
			groups?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of groups on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the authenticated user's auto upload apps. */
			import_apps?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of auto upload apps on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the authenticated user's lead capture form. This data requires a bearer token with the `private` scope. */
			lead_capture_form?: {
				/** An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope. */
				options?: Array<VimeoJsonValue> | null;
			} | null;
			/** Information about the videos that the authenticated user has liked. */
			likes?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of likes on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the channels that the authenticated user moderates. */
			moderated_channels?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of channels on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the upload folder for Microsoft Teams recordings. */
			ms_teams_team_folder_id?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the Microsoft Teams tenant token ID. */
			ms_teams_tenant_token_id?: string | null;
			/** Information about the authenticated user's portraits. */
			pictures?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of pictures on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the authenticated user's portfolios. */
			portfolios?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of portfolios on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the authenticated user's projects. */
			projects?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of projects on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** A collection of recommended channels for the authenticated user to follow. This data requires a bearer token with the `private` scope. This data requires a bearer token with the `private` scope. */
			recommended_channels?: {
				/** An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of channels on this connection. This data requires a bearer token with the `private` scope. */
				total?: number | null;
				/** The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope. */
				uri?: string | null;
			} | null;
			/** A collection of recommended users for the authenticated user to follow. This data requires a bearer token with the `private` scope. This data requires a bearer token with the `private` scope. */
			recommended_users?: {
				/** An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of users on this connection. This data requires a bearer token with the `private` scope. */
				total?: number | null;
				/** The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope. */
				uri?: string | null;
			} | null;
			/** Information about the videos that have been shared with the authenticated user. */
			shared?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of videos on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the videos that the authenticated user has uploaded. */
			videos?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of videos on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the user's profile. */
			view_profile?: {
				/** Information regarding the current authenticated user's inability to access the user's profile. */
				disabled?: {
					/** The reasons the current authenticated user can't access the user's profile. */
					reasons?: Array<VimeoJsonValue> | null;
				} | null;
				/** Whether the current authenticated user can access the user's profile with a moderator override. */
				mod_override?: boolean | null;
				/** An array of HTTP methods permitted on this URI for the current authenticated user. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the user's profile. */
				uri?: string | null;
			} | null;
			/** Information about the videos that the authenticated user has watched. */
			watched_videos?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of videos on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the videos that the authenticated user has marked to watch later. */
			watchlater?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of videos on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
		} | null;
		/** Information about the Microsoft Teams encrypted team ID. */
		ms_teams_encrypted_team_id?: string | null;
		interactions?: {
			/** Information about the block status of the authenticated user. */
			block?: {
				/** Whether the authenticated user is blocking the requested user. */
				added?: boolean | null;
				/** The time in ISO 8601 format when the block occurred, or the null value if no block exists. */
				added_time?: string | null;
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The URI to block or unblock the requested user. */
				uri?: string | null;
			} | null;
			/** Information about the followed status of the authenticated user. */
			follow?: {
				/** Whether the authenticated user is following the requested user. */
				added?: boolean | null;
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The URI to follow the requested user. */
				uri?: string | null;
			} | null;
			/** Information about where and how to report the requested user. */
			report?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** A list of valid reasons for reporting a video. */
				reason?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			add_privacy_user?: {
				/** An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope. */
				uri?: string | null;
			} | null;
			connected_apps?: {
				/** The list of all the scopes on the connected app that are needed for a particular Vimeo feature. */
				all_scopes?: Record<string, VimeoJsonValue> | null;
				/** Whether the authenticated user is connected to the connected app. */
				is_connected?: boolean | null;
				/** The list of the remaining scopes on the connected app that the authenticated user needs for a particular Vimeo feature. */
				needed_scopes?: Record<string, VimeoJsonValue> | null;
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The URI of the connected app. */
				uri?: string | null;
			} | null;
		} | null;
		public_videos?: {
			/** The total number of public videos that the authenticated user has uploaded. */
			total?: number | null;
		} | null;
	} | null;
	/** The authenticated user's display name. */
	name?: string | null;
	/** The active portrait of the authenticated user. */
	pictures?: Record<string, VimeoJsonValue> | null;
	/** Whether the user has enabled profile discovery from their profile settings. */
	profile_discovery?: boolean | null;
	/** Whether the user is required to verify their age. */
	requires_age_verification?: boolean | null;
	/** The authenticated user's resource key string. */
	resource_key?: string | null;
	/** The authenticated user's short biography text. */
	short_bio?: string | null;
	/** A list of the authenticated user's skills. */
	skills?: Array<VimeoJsonValue> | null;
	/** The maximum number of transcript phrases permitted for the user. */
	transcript_phrases_limit?: number | null;
	/** The upload quota. This information appears only when the authenticated user has upload access and is looking at their own user record. */
	upload_quota?: {
		/** The number of bytes used by videos and files currently in cold storage. */
		cold_storage_disk_space?: number | null;
		/** Information about the authenticated user's lifetime upload usage. */
		lifetime?: {
			/** The number of bytes or videos remaining in the authenticated user's lifetime maximum. Null means unlimited. */
			free?: number | null;
			/** The total number of bytes or videos that the authenticated user can upload across the lifetime of their account. Null means unlimited. */
			max?: number | null;
			/** The unit that's used to compute quota. Option descriptions: * `video_count` - The quota is calculated using the count of the videos. * `video_size` - The quota is calculated using the byte size of the videos. */
			unit?: string | null;
			/** The number of bytes or videos that the authenticated user has already uploaded against their lifetime limit. */
			used?: number | null;
		} | null;
		/** Information about the authenticated user's usage for the current period. */
		periodic?: {
			/** The number of bytes or video count remaining in the authenticated user's upload quota for the current period. Null means unlimited. */
			free?: number | null;
			/** The total number of bytes or videos that the authenticated user can upload per period. Null means unlimited. */
			max?: number | null;
			period?: string | null;
			/** The time in ISO 8601 format when the authenticated user's upload quota resets. */
			reset_date?: string | null;
			/** The unit that's used to compute quota. Option descriptions: * `video_count` - The quota is calculated using the count of the videos. * `video_size` - The quota is calculated using the byte size of the videos. */
			unit?: string | null;
			/** The number of bytes or video count that the authenticated user has already uploaded against their quota in the current period. */
			used?: number | null;
		} | null;
		/** The number of bytes used by videos and files currently in the Recently Deleted folder. */
		recently_deleted_disk_space?: number | null;
		/** The restricted video storage quota (for embeddable and private videos). */
		restricted?: {
			/** The number of bytes remaining in the authenticated user's restricted video storage quota. */
			free?: number | null;
			/** The total number of bytes that the authenticated user can use for restricted videos (embeddable or private). */
			max?: number | null;
			/** The unit that's used to compute quota. Option descriptions: * `video_size` - The quota is calculated using the byte size of the videos. */
			unit?: string | null;
			/** The number of bytes that the authenticated user has already used for restricted videos. */
			used?: number | null;
		} | null;
		/** Information about the authenticated user's upload space remaining for the current period. */
		space?: {
			/** The number of bytes or videos remaining in the authenticated user's upload quota. */
			free?: number | null;
			/** The maximum number of bytes or videos allotted to the authenticated user's upload quota. */
			max?: number | null;
			/** The type of quota for the values of the **upload_quota.space** field. Option descriptions: * `lifetime` - The quota type is lifetime. * `periodic` - The quota type is periodic. */
			showing?: string | null;
			/** The unit that's used to compute quota. Option descriptions: * `video_count` - The quota is calculated using the count of the videos. * `video_size` - The quota is calculated using the byte size of the videos. */
			unit?: string | null;
			/** The number of bytes or videos that the authenticated user has already uploaded against their quota. */
			used?: number | null;
		} | null;
	} | null;
	/** The authenticated user's canonical relative URI. */
	uri?: string | null;
	/** The authenticated user's websites. */
	websites?: Array<{
		/** The website's description. */
		description?: string | null;
		/** The URL of the website. */
		link?: string | null;
		/** The name of the website. */
		name?: string | null;
		/** The URL type of the website. */
		type?: string | null;
		/** The URI of the custom website or social media page belonging to the user. */
		uri?: string | null;
	}> | null;
	bandwidth?: {
		/** The quota period for which the bandwidth is evaluated. Option descriptions: * `calendar_month` - The quota period is one month. * `year` - The quota period is one year. */
		period?: string | null;
	} | null;
	preferences?: {
		videos?: {
			/** Whether the user has automatic review link generation enabled by default. */
			auto_generate_review_link?: boolean | null;
			/** Whether the user has automatic closed captions enabled by default. */
			autocc_display_enabled_by_default?: boolean | null;
			/** The URI of the user's video page theme preset preference. */
			custom_page_preset_uri?: string | null;
			/** The URI of the user's embed preset preference. */
			embed_preset_uri?: string | null;
			/** Whether the user has hidden stats enabled by default. */
			hide_stats?: boolean | null;
			/** Whether the user keeps source files after upload. */
			keep_source_files?: boolean | null;
			license?: string | null;
			/** The URI of the user's video page preset preference. */
			page_preset_uri?: string | null;
			/** The password for viewing the authenticated user's videos. */
			password?: string | null;
			rating?: string | null;
			sharing_link_default_expiry_days?: number | null;
			translation_defaults?: {
				/** The dubbing languages. */
				dubbing_languages?: Array<{
					/** The dubbing accent. */
					accent?: string | null;
					/** The dubbing model for this language. Option descriptions: * `v1` - Legacy dubbing. * `v2` - Dubbing PRO. */
					dubbing_api_version?: string | null;
					/** The dubbing language code. */
					lang?: string | null;
				}> | null;
				/** The account dubbing model. Option descriptions: * `v1` - Legacy dubbing. * `v2` - Dubbing PRO. */
				dubbing_model?: string | null;
				/** The ID of the user who last saved the defaults. The defaults are applied to new videos only once saved. */
				saved_by?: number | null;
				/** The subtitle languages. */
				subtitle_languages?: Array<VimeoJsonValue> | null;
				/** Whether the account dictionary is applied. */
				use_account_dictionary?: boolean | null;
			} | null;
			translation_suggestions?: {
				/** The date the suggestions were computed. */
				computed_at?: string | null;
				/** The suggested dubbing languages, most relevant first. */
				dubbing_languages?: Array<VimeoJsonValue> | null;
				/** The suggested subtitle languages, most relevant first. */
				subtitle_languages?: Array<VimeoJsonValue> | null;
			} | null;
			privacy?: {
				/** Whether other users can add the authenticated user's videos. */
				add?: boolean | null;
				/** Whether unlisted videos are hidden from Vimeo. */
				allow_share_link?: boolean | null;
				/** The list of domains where the authenticated user can embed the video. */
				clip_embed_allowed_domains?: Array<VimeoJsonValue> | null;
				comments?: string | null;
				/** Whether other users can download the authenticated user's videos. */
				download?: boolean | null;
				embed?: string | null;
				is_default?: boolean | null;
				/** The default password for the video. */
				password?: string | null;
				view?: string | null;
			} | null;
		} | null;
	} | null;
};

export type VimeoVideo = {
	/** Whether the video can have multiple review links. */
	allow_multiple_review_links?: boolean | null;
	/** An array of privacy settings supported for this video and the requesting user. */
	allowed_privacies?: Array<VimeoJsonValue> | null;
	/** The API application associated with the video owner's token. */
	app?: Record<string, VimeoJsonValue> | null;
	/** Whether the video can be moved to a folder. This data requires a bearer token with the `private` scope. */
	can_move_to_project?: boolean | null;
	/** The categories that the video belongs to. */
	categories?: Array<VimeoJsonValue> | null;
	content_rating?: string | null;
	content_rating_class?: string | null;
	/** The context of the video's subscription, if the video is part of a subscription. */
	context?: {
		/** The relevant contextual action. Option descriptions: * `Added to` - An Added To action. * `Appearance by` - An Appearance By action. * `Liked by` - A Liked By action. * `Uploaded by` - An Uploaded By action. */
		action?: string | null;
		/** The contextual resource: a user, group, or channel representation, or an object of a tag. */
		resource?: Record<string, VimeoJsonValue> | null;
		/** The contextual resource type. */
		resource_type?: string | null;
	} | null;
	counts_toward_managed_storage?: boolean | null;
	/** The time in ISO 8601 format when the video was created. */
	created_time?: string | null;
	/** The video's custom metadata fields with their settings and current values. */
	custom_metadata?: Array<{
		/** Default value for the metadata field. */
		default?: string | null;
		/** Optional description of the metadata field. */
		description?: string | null;
		/** The unique identifier of the metadata field. */
		field_id?: number | null;
		/** The current value of this metadata field for the video. */
		field_value?: string | null;
		/** Whether this metadata field is required. */
		mandatory?: boolean | null;
		/** The name of the metadata field. */
		name?: string | null;
		/** The data type of the metadata field. */
		type?: string | null;
		/** Allowed values for select/multi-select types. */
		values?: Array<VimeoJsonValue> | null;
	}> | null;
	/** The custom URL of the video. */
	custom_url?: string | null;
	/** The user who deleted this video. Null if the video was moved to cold storage automatically. */
	deleted_by?: {
		/** The display name of the user who deleted the video. */
		name?: string | null;
		/** The portrait of the user who deleted the video. */
		pictures?: Record<string, VimeoJsonValue> | null;
		/** The URI of the user who deleted the video. */
		uri?: string | null;
	} | null;
	/** A brief explanation of the video's content. */
	description?: string | null;
	/** A brief explanation of the video's content, formatted with HTML entities. */
	description_html?: string | null;
	/** A JSON representation of the description. */
	description_rich?: string | null;
	/** The list of downloadable files for the video. This data requires a bearer token with the `private` scope. */
	download?: Array<VimeoJsonValue> | null;
	/** The video's duration in seconds. A value of `0` indicates the duration hasn't been calculated yet. */
	duration?: number | null;
	/** Information about the video's Vimeo Create editing session. This data requires a bearer token with the `private` scope. */
	edit_session?: Record<string, VimeoJsonValue> | null;
	/** Information about embedding the video. */
	embed?: Record<string, VimeoJsonValue> | null;
	/** The explicit access summary of the video. This data requires a bearer token with the `private` scope. */
	explicit_access_summary?: {
		/** The number of direct access grants for all teams. This data requires a bearer token with the `private` scope. */
		all_team_count?: number | null;
		/** The number of direct access grants for team groups. This data requires a bearer token with the `private` scope. */
		team_group_count?: number | null;
		/** The number of direct access grants for team users. This data requires a bearer token with the `private` scope. */
		team_user_count?: number | null;
	} | null;
	/** The list of files for the video. This data requires a bearer token with the `private` scope. */
	files?: Array<VimeoJsonValue> | null;
	/** The total combined file size for all versions of the video, and the file size type. */
	files_size?: Record<string, VimeoJsonValue> | null;
	/** Whether the video has audio. */
	has_audio?: boolean | null;
	/** Whether the video has alternate audio tracks. */
	has_audio_tracks?: boolean | null;
	/** Whether the video has chapters. */
	has_chapters?: boolean | null;
	/** Whether the video has interactive capability. */
	has_interactive?: boolean | null;
	/** Whether the video has text tracks. */
	has_text_tracks?: boolean | null;
	/** The video's height in pixels. */
	height?: number | null;
	is_cold_privacy_restricted?: boolean | null;
	/** Whether the video has been moved to cold storage. */
	is_cold_storage?: boolean | null;
	/** Whether the video is privacy restricted due to a copyright infringement. This data requires a bearer token with the `private` scope. */
	is_copyright_restricted?: boolean | null;
	/** Whether the video is a free Vimeo Stock video. */
	is_free?: boolean | null;
	/** Whether the video is playable. */
	is_playable?: boolean | null;
	/** Whether the current user has starred this video. */
	is_starred_by_cur_user?: boolean | null;
	/** The video's primary language. */
	language?: string | null;
	/** The time in ISO 8601 format when the user last modified the video. */
	last_user_action_event_date?: string | null;
	license?: string | null;
	/** The link to the video. */
	link?: string | null;
	/** The link to the video management page. This data requires a bearer token with the `private` scope. */
	manage_link?: string | null;
	/** The video's metadata. */
	metadata?: {
		/** Information about the video's AI content. */
		ai_content?: {
			/** Whether the video contains AI-generated audio. */
			audio?: boolean | null;
			/** Whether the video contains AI-generated audio that is marked automatically. */
			audio_auto?: boolean | null;
			/** Whether the video contains AI-generated visuals. */
			visual?: boolean | null;
			/** Whether the video contains AI-generated visuals that are marked automatically. */
			visual_auto?: boolean | null;
		} | null;
		/** Whether the video can be replaced. */
		can_be_replaced?: boolean | null;
		/** A list of resource URIs related to the video. */
		connections?: {
			/** Information about the showcases that contain the video. This data requires a bearer token with the `private` scope. */
			albums?: {
				/** An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of showcases on this connection. This data requires a bearer token with the `private` scope. */
				total?: number | null;
				/** The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope. */
				uri?: string | null;
				disabled?: {
					/** The link to re-enable the showcase presets feature. This data requires a bearer token with the `private` scope. */
					enable_link?: string | null;
					/** The reasons why showcase presets are disabled for the video. This data requires a bearer token with the `private` scope. */
					reasons?: Array<{
						icon?: string | null;
						/** An explanation for the user about why showcase presets are disabled. This data requires a bearer token with the `private` scope. */
						message?: string | null;
					}> | null;
				} | null;
			} | null;
			/** Information about the video's ancestry, ordered from the direct parent folder to higher-level ancestors. */
			ancestor_path?: Array<VimeoJsonValue> | null;
			/** Information about the available showcases, or the showcases to which the video can be added. This data requires a bearer token with the `private` scope. */
			available_albums?: {
				/** An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of showcases on this connection. This data requires a bearer token with the `private` scope. */
				total?: number | null;
				/** The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope. */
				uri?: string | null;
				disabled?: {
					/** The link to re-enable the available showcase presets feature. This data requires a bearer token with the `private` scope. */
					enable_link?: string | null;
					/** The reasons why available showcase presets are disabled for the video. This data requires a bearer token with the `private` scope. */
					reasons?: Array<{
						icon?: string | null;
						/** An explanation for the user about why available showcase presets are disabled. This data requires a bearer token with the `private` scope. */
						message?: string | null;
					}> | null;
				} | null;
			} | null;
			/** Information about the channels to which the video can be added. This data requires a bearer token with the `private` scope. */
			available_channels?: {
				/** An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of channels on this connection. This data requires a bearer token with the `private` scope. */
				total?: number | null;
				/** The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope. */
				uri?: string | null;
			} | null;
			/** Information about the comments on the video. */
			comments?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of comments on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the users credited in the video. */
			credits?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of users on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the users who have liked the video. */
			likes?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of likes on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the video's On Demand data. */
			ondemand?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The On Demand connection resource key. */
				resource_key?: string | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the video's thumbnails. */
			pictures?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** Total number of thumbnails on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the user's publish-to-social history for the video. */
			publish_to_social?: {
				/** Whether the publish-to-social feature is disabled. */
				disabled?: {
					/** The link to re-enable the publish-to-social feature. */
					enable_link?: string | null;
					/** The reasons why publish-to-social presets are disabled for the video. */
					reasons?: Array<{
						icon?: string | null;
						/** An explanation for the user about why publish-to-social presets are disabled. */
						message?: string | null;
					}> | null;
				} | null;
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** Information about the publish blockers of the video. */
				publish_blockers?: Record<string, VimeoJsonValue> | null;
				/** Information about the publish constraints of the video. */
				publish_constraints?: Record<string, VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the recommendations for the video. */
			recommendations?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The signature for the recommendations resource. */
				resource_signature?: string | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the video's related content. */
			related?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the team user who uploaded the video. This data requires a bearer token with the `private` scope. */
			resource_creator_team_user?: {
				/** The URI for the team user who uploaded the video. This data requires a bearer token with the `private` scope. */
				uri?: string | null;
			} | null;
			/** Information about the video's season. */
			season?: {
				/** The name of the season. */
				name?: string | null;
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the video's team permissions list. This data requires a bearer token with the `private` scope. */
			team_permissions?: {
				/** An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope. */
				options?: Array<VimeoJsonValue> | null;
			} | null;
			/** Information about the video's text tracks. */
			texttracks?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of text tracks on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the video's Vimeo On Demand trailer. */
			trailer?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The trailer connection resource key. */
				resource_key?: string | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the user privacy of the video, if the video privacy setting is `users`. */
			users_with_access?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of users on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about the video's versions. */
			versions?: {
				/** The storyboard ID of the video version. */
				create_storyboard_id?: string | null;
				/** The URI of the current version of the video. */
				current_uri?: string | null;
				/** Whether the video has interactive capability. */
				has_interactive?: boolean | null;
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** Whether the video has unified resolution. If the value of this field is `false`, the video requires transcoding. */
				origin_variable_frame_resolution?: boolean | null;
				/** The resource key string of the current version of the video. */
				resource_key?: string | null;
				/** The sequence number of the video version. */
				sequence_number?: number | null;
				/** The total number of versions on this connection. */
				total?: number | null;
				/** The total number of versions on this connection, including deleted versions. */
				total_including_deleted?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
		} | null;
		/** The video's Vimeo Create ID. */
		edit_session_vsid?: number | null;
		/** Whether the video has chapter suggestions. */
		has_chapter_suggestions?: boolean | null;
		/** Whether the video has the email capture feature. */
		has_email_capture?: boolean | null;
		/** The video contains an interactive quiz. */
		has_interactive_quiz?: boolean | null;
		/** Whether the video has mandatory email capture feature. */
		has_mandatory_email_capture?: boolean | null;
		/** A list of resource URIs related to the video. */
		interactions?: {
			/** Information about adding or removing a video from the showcase. This information is included only when the video is referenced by the URI of a showcase that's moderated by the user. */
			album?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about where and how to submit questions to the AI service for this video. */
			ask_ai?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about where and how to submit questions by managers to the AI service for this video. */
			ask_ai_manager?: {
				/** Whether the summary method is disabled. */
				disabled?: boolean | null;
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				reason?: string | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about where and how to submit questions by viewers to the AI service for this video. */
			ask_ai_viewer?: {
				/** Whether Ask AI is disabled. */
				disabled?: boolean | null;
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				reason?: string | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** The Buy interaction for the On Demand video. */
			buy?: {
				/** The currency code for the user's region. */
				currency?: string | null;
				/** The formatted display price for buying the On Demand video. */
				display_price?: string | null;
				download?: string | null;
				/** Whether the On Demand video has DRM. */
				drm?: boolean | null;
				/** The URL to buy the On Demand video on Vimeo. */
				link?: string | null;
				/** The price to buy the On Demand video. */
				price?: number | null;
				/** The time in ISO 8601 format when the On Demand video was purchased. */
				purchase_time?: string | null;
				stream?: string | null;
				/** The product URI to purchase the On Demand video. */
				uri?: string | null;
			} | null;
			/** Whether the current user can comment on the video on the video management page. */
			can_comment?: boolean | null;
			/** Whether the current user can add reactions to collaborator comments. */
			can_react_to_collab_comments?: boolean | null;
			/** Information about whether the user can request a team upgrade from the Viewer role. */
			can_request_team_role_upgrade?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** An object of suggested fields to be used for this interaction. */
				properties?: {
					/** An object containing data on the value of **folder_uri** and whether it's required for the interaction. */
					folder_uri?: {
						/** Whether the URI of the folder must be sent to achieve the desired action. */
						required?: boolean | null;
						/** The URI of the folder to which the team member should have access. */
						value?: string | null;
					} | null;
					/** An object containing data on the value of **status** and whether it's required for the interaction. */
					status?: {
						/** Whether the status of the role upgrade request must be sent to achieve the desired action. */
						required?: boolean | null;
						/** The status of the role upgrade request to which the team member should have access. */
						value?: string | null;
					} | null;
					/** An object containing data on the value of **upgrade_to_role** and whether it's required for the interaction. */
					upgrade_to_role?: {
						/** Whether the upgrade role must be sent to achieve the desired action. */
						required?: boolean | null;
						/** The value of the team role to which the user should be upgraded. */
						value?: number | null;
					} | null;
				} | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Whether a user can update the video privacy to public. */
			can_update_privacy_to_public?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about removing a video from the channel. This information is included only when the video is referenced by the URI of a channel that's moderated by the user. */
			channel?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about where and how to edit a video using the Vimeo Create editor. */
			create_editor?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about where and how to delete a video. */
			delete?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about where and how to edit a video. */
			edit?: {
				/** An array of video fields that a user can't interact with. */
				blocked_fields?: Array<VimeoJsonValue> | null;
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about editing the privacy of the video. */
			edit_privacy?: {
				/** A list of valid content rating flags for the video. */
				content_rating?: Array<VimeoJsonValue> | null;
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** An array of suggested fields to be used for this interaction. */
				properties?: Array<{
					/** The name of the property to be sent. */
					name?: string | null;
					/** An array of the field's selectable options. */
					options?: Array<VimeoJsonValue> | null;
					/** Whether the field must be sent to achieve the desired action. */
					required?: boolean | null;
				}> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Whether the current user can report the video. */
			flag_clip?: boolean | null;
			/** Information about whether the video has restricted privacy options. */
			has_restricted_privacy_options?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Whether the user can interact with the video. */
			interact?: boolean | null;
			/** Information about where and how to get a list of team members or groups who were explicitly invited to a video, and where and how to invite a team member to a video. */
			invite?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** The associated legal hold object. */
			legal_hold?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about whether the user has liked this video. Omitted when the viewer cannot like the video (missing like capability, private-mode optout of the viewer or the video owner, or the owner has blocked the viewer). */
			like?: {
				/** Whether the user has liked the video. */
				added?: boolean | null;
				/** The time in ISO 8601 format when the user liked the video. */
				added_time?: string | null;
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** Whether the user can access the video's number of likes. */
				show_count?: boolean | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about whether the video owner has LMS export enabled. */
			lms_export?: Record<string, VimeoJsonValue> | null;
			/** The Rent interaction for the On Demand video. */
			rent?: {
				/** The currency code for the user's region. */
				currency?: string | null;
				/** The formatted display price for renting the On Demand video. */
				display_price?: string | null;
				/** Whether the On Demand video has DRM. */
				drm?: boolean | null;
				/** The time in ISO 8601 format when the rental period for the On Demand video expires. */
				expires_time?: string | null;
				/** The URL to rent the On Demand video on Vimeo. */
				link?: string | null;
				/** The price to buy the On Demand video. */
				price?: number | null;
				/** The time in ISO 8601 format when the On Demand video was rented. */
				purchase_time?: string | null;
				stream?: string | null;
				/** The product URI to rent the On Demand video. */
				uri?: string | null;
			} | null;
			/** Information about where and how to report a video. */
			report?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** A list of valid reasons for reporting a video. */
				reason?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about setting a content rating for the video. */
			set_content_rating?: {
				/** A list of valid content rating flags for the video. */
				content_rating?: Array<VimeoJsonValue> | null;
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Subscription information for an On Demand video. */
			subscribe?: {
				/** Whether the On Demand video has DRM. */
				drm?: boolean | null;
				/** The time in ISO 8601 format when the subscription expires. */
				expires_time?: string | null;
				/** The time in ISO 8601 format when the subscription was purchased. */
				purchase_time?: string | null;
				/** The stream type. */
				stream?: string | null;
			} | null;
			/** Information about whether the current user can create or get a summary for the video. */
			summary?: {
				/** Whether the summary method is disabled. */
				disabled?: boolean | null;
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				reason?: string | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about where and how to create a text translation for the video. */
			text_translations?: {
				/** Whether the translation method is disabled. */
				disabled?: boolean | null;
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				reason?: string | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about where and how to edit a video using the Transcription-based Video Editor editor. */
			transcript_video_editor?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about where and how to create a translation for the video. */
			translations?: {
				/** Whether the translation method is disabled. */
				disabled?: boolean | null;
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				reason?: string | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about where and how to trim the video. */
			trim?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about where and how to validate a video field. */
			validate?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about whether a user has permissions to view the privacy of the video. */
			view_privacy?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about whether a user can view the team members associated with a video. */
			view_team_members?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about removing this video from the user's list of watched videos. */
			watched?: {
				/** Whether the user has watched the video. */
				added?: boolean | null;
				/** The time in ISO 8601 format when the user watched the video. */
				added_time?: string | null;
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
			/** Information about whether this video appears on the user's Watch Later list. */
			watchlater?: {
				/** Whether the user has added the video to their Watch Later list. */
				added?: boolean | null;
				/** The time in ISO 8601 format when the user added the video to their Watch Later list. */
				added_time?: string | null;
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
		} | null;
		/** Whether the video is a screen recording. */
		is_screen_record?: boolean | null;
		/** Whether the video is a Vimeo Create video. */
		is_vimeo_create?: boolean | null;
		/** Whether the video is a Zoom upload. */
		is_zoom_upload?: boolean | null;
	} | null;
	/** The time in ISO 8601 format when the video metadata was last modified. */
	modified_time?: string | null;
	/** The video's title. */
	name?: string | null;
	/** Whether the video has unified resolution. If the value of this field is `false`, the video requires transcoding. */
	origin_variable_frame_resolution?: boolean | null;
	/** Information about the video's page settings. This data requires a bearer token with the `private` scope. */
	page?: Record<string, VimeoJsonValue> | null;
	/** Information about the project that contains the video. */
	parent_project?: Record<string, VimeoJsonValue> | null;
	/** The privacy-enabled password to watch the video. Only the video's owner and team members with permission can access the video's password. This data requires a bearer token with the `private` scope. */
	password?: string | null;
	/** The video's active picture. */
	pictures?: Record<string, VimeoJsonValue> | null;
	/** The `Play` representation. */
	play?: Record<string, VimeoJsonValue> | null;
	/** The video's player embed URL. */
	player_embed_url?: string | null;
	/** The video's privacy setting. */
	privacy?: {
		/** Whether the video can be added to collections. */
		add?: boolean | null;
		/** Whether the share link is usable. */
		allow_share_link?: boolean | null;
		/** The video's comment permission setting. Option descriptions: * `anybody` - Anyone can comment on the video. * `contacts` - Only contacts can comment on the video. * `nobody` - No one can comment on the video. */
		comments?: string | null;
		/** Whether the video can be downloaded. */
		download?: boolean | null;
		/** The video's embed permission setting. Option descriptions: * `private` - The video is private. * `public` - Anyone can embed the video. * `whitelist` - The video can be embedded on specific domains. */
		embed?: string | null;
		/** Whether the video can be saved for offline viewing in the mobile apps. Independent of privacy.download; only emitted when the offline_viewing.enabled config flag is on (absent when the flag is off). */
		offline_viewing?: boolean | null;
		original_view?: string | null;
		view?: string | null;
	} | null;
	/** Whether the video's content rating is locked by a moderator. */
	rating_mod_locked?: boolean | null;
	/** The time in ISO 8601 format when the video was released. */
	release_time?: string | null;
	/** The resource key string of the video. */
	resource_key?: string | null;
	/** All active review links associated with the video. */
	review_links?: Array<VimeoJsonValue> | null;
	/** The review status of the video. Option descriptions: * `approved` - The video review was approved. * `in_progress` - The video review is in progress. * `needs_review` - The video needs to be reviewed. */
	review_status?: string | null;
	/** Whether to show the button for reviews on single video view recipient pages. This data requires a bearer token with the `private` scope. */
	show_review_page?: boolean | null;
	/** Whether to show the single video view footer banner on recipient pages. This data requires a bearer token with the `private` scope. */
	show_svv_footer_banner?: boolean | null;
	/** Whether to enable timecoded comments on the single video view recipient page. This data requires a bearer token with the `private` scope. */
	show_svv_timecoded_comments?: boolean | null;
	/** The video's 360 spatial data. */
	spatial?: {
		/** The video's 360 director timeline. */
		director_timeline?: Array<{
			/** The timeline pitch value, ranging from a minimum of `-90` to a maximum of `90`. */
			pitch?: number | null;
			/** The timeline roll value. */
			roll?: number | null;
			/** The timeline time code. */
			time_code?: number | null;
			/** The timeline yaw value, ranging from a minimum of `0` to a maximum of `360`. */
			yaw?: number | null;
		}> | null;
		/** The video's 360 field of view value, ranging from a mininum of `30` to a maximum of `90`. The default value is `50`. */
		field_of_view?: number | null;
		projection?: string | null;
		/** The video's 360 stereo format. Option descriptions: * `left-right` - The stereo format is left-right. * `mono` - The audio is monaural. * `top-bottom` - The stereo format is top-bottom. */
		stereo_format?: string | null;
	} | null;
	/** A collection of analytics associated with the video. */
	stats?: {
		/** The current total number of times that the video has been played. */
		plays?: number | null;
	} | null;
	status?: string | null;
	/** An array of all tags assigned to the video. */
	tags?: Array<VimeoJsonValue> | null;
	/** The transcode information of the video upload. */
	transcode?: {
		status?: string | null;
	} | null;
	/** The transcript information of the video. This data requires a bearer token with the `private` scope. */
	transcript?: {
		/** The video transcript's language. This data requires a bearer token with the `private` scope. */
		language?: string | null;
		status?: string | null;
	} | null;
	/** The type of the video. Option descriptions: * `live` - The video is or was an event. * `stock` - The video is a Vimeo Stock video. * `video` - The video is a standard Vimeo video. */
	type?: string | null;
	/** The video's upload information. */
	upload?: {
		/** The approach for uploading the video. Option descriptions: * `post` - The video upload uses the POST approach. * `pull` - The video upload uses the pull approach. * `tus` - The video upload uses the tus approach. */
		approach?: string | null;
		error?: string | null;
		/** The HTML form for uploading a video through the POST approach. */
		form?: string | null;
		/** The ID of the Google Cloud Storage upload. */
		gcs_uid?: string | null;
		/** The link of the video to capture through the pull approach. */
		link?: string | null;
		/** The redirect URL for the upload app. */
		redirect_url?: string | null;
		/** The file size in bytes of the uploaded video. */
		size?: number | null;
		status?: string | null;
		/** The link for sending video file data. */
		upload_link?: string | null;
	} | null;
	/** The video's uploader. */
	uploader?: {
		/** The profile link of the user who uploaded the video. */
		link?: string | null;
		/** The display name of the user who uploaded the video. */
		name?: string | null;
		/** The active portrait of the user who uploaded the video. */
		pictures?: Record<string, VimeoJsonValue> | null;
	} | null;
	/** The video's canonical relative URI. */
	uri?: string | null;
	/** The video's owner. */
	user?: Record<string, VimeoJsonValue> | null;
	/** Whether the video uses digital rights management. */
	uses_drm?: boolean | null;
	/** Detailed transcode status information for the current version of the video upload. */
	version_transcode_status?: Record<string, VimeoJsonValue> | null;
	/** The video's Vimeo On Demand information. */
	vod?: {
		/** The video's Vimeo On Demand ID. */
		id?: number | null;
		/** The video's Vimeo On Demand link. */
		link?: string | null;
	} | null;
	/** The video's width in pixels. */
	width?: number | null;
};

export type VimeoVideoReportReason = {
	reasons?: Array<VimeoJsonValue> | null;
};

export type VimeoVideoVersion = {
	/** Whether the video version is currently active. */
	active?: boolean | null;
	/** The API app associated with the video version. */
	app?: Record<string, VimeoJsonValue> | null;
	/** The quota parameters for the audio tracks available for this version. */
	audio_track_quota?: {
		/** The number of audio tracks availible for this version. */
		free?: number | null;
		/** Whether the current version has reached its maximum quota for audio tracks. */
		has_reached_quota?: boolean | null;
		/** The maximum number of audio tracks that the user can upload per version based on their subscription tier. */
		max?: number | null;
		/** The number of audio tracks used for this version. */
		used?: number | null;
	} | null;
	/** Whether the version can be restored. */
	can_restore_create?: boolean | null;
	/** The storyboard ID of the video version. */
	create_storyboard_id?: string | null;
	/** The time in ISO 8601 format when the video version was created. */
	created_time?: string | null;
	/** A description of the video version. This description can make use of the full unicode character set. This field appears in the response only when a corresponding value is present. */
	description?: string | null;
	/** The download configuration associated with the version. */
	download_config?: Record<string, VimeoJsonValue> | null;
	/** The duration in seconds of the video version. */
	duration?: number | null;
	/** Information about the video's Vimeo Create editing session. This data requires a bearer token with the `private` scope. */
	edit_session?: {
		status?: string | null;
	} | null;
	/** The file name of the video version. */
	filename?: string | null;
	/** The size in byes of the video version file. */
	filesize?: number | null;
	/** Whether the video has interactive capability. */
	has_interactive?: boolean | null;
	/** The height of the version's video. */
	height?: number | null;
	/** Whether the video version has been deleted. */
	is_deleted?: boolean | null;
	/** Whether the video version is playable. */
	is_playable?: boolean | null;
	/** The video version's metadata. */
	metadata?: {
		connections?: {
			/** Data from the video associated with the version. */
			video?: {
				/** An array of HTTP methods permitted on this URI. */
				options?: Array<VimeoJsonValue> | null;
				/** The total number of videos on this connection. */
				total?: number | null;
				/** The API URI that resolves to the connection data. */
				uri?: string | null;
			} | null;
		} | null;
	} | null;
	/** The time in ISO 8601 format when the video version was last modified. */
	modified_time?: string | null;
	/** Whether the video has unified resolution. If the value of this field is `false`, the video requires transcoding. */
	origin_variable_frame_resolution?: boolean | null;
	/** The thumbnail for the video version. */
	pictures?: Record<string, VimeoJsonValue> | null;
	/** The `Play` representation. */
	play?: Record<string, VimeoJsonValue> | null;
	/** The embed URL for the video's player. This data requires a bearer token with the `private` scope. */
	player_embed_url?: string | null;
	/** The sequence number of the video version. */
	sequence_number?: number | null;
	/** Metadata about the source file. */
	source_metadata?: {
		/** Audio metadata information. */
		audio?: {
			/** The number of audio channels in the source file. */
			channels?: number | null;
			/** The raw audio codec of the source file. */
			codec?: string | null;
			/** A human-readable version of the audio codec name, such as `AAC`, `MP3`, or `Opus`, or the raw codec value, depending on the codec. */
			display_codec?: string | null;
		} | null;
		/** A human-readable version of the source video MIME type, such as `MP4`, `WebM`, or `MOV`, or the raw MIME type, depending on the MIME type. */
		display_filetype?: string | null;
		/** The MIME type of the source video. */
		filetype?: string | null;
		/** Video metadata information. */
		video?: {
			/** The raw video codec of the source file. */
			codec?: string | null;
			/** A human-readable version of the video codec name, such as `MP4`, `WebM`, or `MOV`, or the raw codec value, depending on the codec. */
			display_codec?: string | null;
			/** The frames per second of the source video. */
			fps?: number | null;
			/** The height of the source video in pixels. */
			height?: number | null;
			/** The spatial projection type of the source video. */
			projection?: string | null;
			/** The stereo mode of the source video. */
			stereo_mode?: string | null;
			/** The width of the source video in pixels. */
			width?: number | null;
		} | null;
	} | null;
	/** The version's transcode information. */
	transcode?: {
		status?: string | null;
	} | null;
	/** The version's upload information. */
	upload?: {
		/** The approach for uploading the video. Option descriptions: * `post` - The video upload uses the POST approach. * `pull` - The video upload uses the pull approach. * `tus` - The video upload uses the tus approach. */
		approach?: string | null;
		error?: string | null;
		/** The HTML form for uploading a video through the POST approach. */
		form?: string | null;
		/** The ID of the Google Cloud Storage upload. */
		gcs_uid?: string | null;
		/** The link of the video to capture through the pull approach. */
		link?: string | null;
		/** The redirect URL for the upload app. */
		redirect_url?: string | null;
		/** The file size in bytes of the uploaded video. */
		size?: number | null;
		status?: string | null;
		/** The link for sending video file data. */
		upload_link?: string | null;
	} | null;
	/** The time in ISO 8601 format when the video version was uploaded. */
	upload_date?: string | null;
	/** The version's canonical relative URI. */
	uri?: string | null;
	/** The owner of the video version. */
	user?: Record<string, VimeoJsonValue> | null;
	version_transcode_status?: string | null;
	version_type?: string | null;
	/** The width of the version's video. */
	width?: number | null;
};

export type VimeoOperationInputs = {
	'apiApps.addWebhook': {
		/** The ID of the app for which the webhook is created. */
		app_id: number;
		/** Whether the webhook is activated. The default value is `false`. */
		is_enabled?: boolean;
		/** The secret key that is passed on webhook payloads. The null value means that no secret key is passed. */
		secret?: string;
		webhook_type:
			| 'automatic-thumbnail-available'
			| 'content-scan-completed'
			| 'live-event-archive-available'
			| 'live-event-clip-created'
			| 'live-event-deleted'
			| 'live-event-ended'
			| 'live-event-started'
			| 'live-event-updated'
			| 'registration-created'
			| 'registration-deleted'
			| 'registration-updated'
			| 'transcript-status-complete'
			| 'transcript-status-updated'
			| 'video-created'
			| 'video-deleted'
			| 'video-transcode-complete'
			| 'video-transcode-fully-playable'
			| 'video-transcode-playable'
			| 'video-updated'
			| 'video-upload-failed';
		/** The URL to which data is sent. */
		webhook_url: string;
	};
	'apiApps.deleteWebhook': {
		/** The ID of the app that the webhook is associated with. */
		app_id: number;
		/** The ID of the webhook. */
		webhook_id: number;
	};
	'apiApps.getWebhook': {
		/** The ID of the app that the webhook is associated with. */
		app_id: number;
		/** The ID of the webhook. */
		webhook_id: number;
	};
	'apiApps.getWebhooks': {
		/** The ID of the app that the webhook is associated with. */
		app_id: number;
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
	};
	'apiApps.updateWebhook': {
		/** The ID of the app that the webhook is associated with. */
		app_id: number;
		/** The ID of the webhook. */
		webhook_id: number;
		/** Whether the webhook is activated. */
		is_enabled?: boolean;
		/** The secret key that is passed on webhook payloads. The null value means that no secret key is passed. */
		secret?: string | null;
		webhook_type?:
			| 'automatic-thumbnail-available'
			| 'content-scan-completed'
			| 'live-event-archive-available'
			| 'live-event-clip-created'
			| 'live-event-deleted'
			| 'live-event-ended'
			| 'live-event-started'
			| 'live-event-updated'
			| 'registration-created'
			| 'registration-deleted'
			| 'registration-updated'
			| 'transcript-status-complete'
			| 'transcript-status-updated'
			| 'video-created'
			| 'video-deleted'
			| 'video-transcode-complete'
			| 'video-transcode-fully-playable'
			| 'video-transcode-playable'
			| 'video-updated'
			| 'video-upload-failed';
		/** The URL to which data is sent. */
		webhook_url?: string;
	};
	'categories.checkCategoryForVideo': {
		/** The name of the category. */
		category: string;
		/** The ID of the video. */
		video_id: number;
	};
	'categories.checkIfUserSubscribedToCategory': {
		/** The name of the category. */
		category: string;
		/** The ID of the user. */
		user_id: number;
	};
	'categories.getCategories': {
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The way to sort the results. Option descriptions: * `last_video_featured_time` - Sort the results by most recently featured. * `name` - Sort the results by name. */
		sort?: 'last_video_featured_time' | 'name';
	};
	'categories.getCategory': {
		/** The name of the category. */
		category: string;
	};
	'categories.getCategoryChannels': {
		/** The name of the category. */
		category: string;
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The search query to use to filter the results. */
		query?: string;
		sort?: 'alphabetical' | 'date' | 'followers' | 'videos';
	};
	'categories.getCategoryGroups': {
		/** The name of the category. */
		category: string;
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The search query to use to filter the results. */
		query?: string;
		sort?: 'alphabetical' | 'date' | 'members' | 'videos';
	};
	'categories.getCategorySubscriptions': {
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The way to sort the results. Option descriptions: * `alphabetical` - Sort the results alphabetically. * `date` - Sort the results by date. * `name` - Sort the results by name. */
		sort?: 'alphabetical' | 'date' | 'name';
		/** The ID of the user. */
		user_id: number;
	};
	'categories.getCategoryVideos': {
		/** The name of the category. */
		category: string;
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The attribute by which to filter the results. Option descriptions: * `conditional_featured` - Return featured videos. * `embeddable` - Return embeddable videos. */
		filter?: 'conditional_featured' | 'embeddable';
		/** Whether to filter the results by embeddable videos (`true`) or non-embeddable videos (`false`). This parameter is required only when **filter** is `embeddable`. */
		filter_embeddable?: boolean;
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The search query to use to filter the results. */
		query?: string;
		sort?:
			| 'alphabetical'
			| 'comments'
			| 'date'
			| 'duration'
			| 'featured'
			| 'likes'
			| 'plays'
			| 'relevant';
	};
	'categories.getVideoCategories': {
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The ID of the video. */
		video_id: number;
	};
	'categories.subscribeToCategory': {
		/** The name of the category. */
		category: string;
		/** The ID of the user. */
		user_id: number;
	};
	'categories.suggestVideoCategory': {
		/** The ID of the video. */
		video_id: number;
		/** An array of the names of the desired categories. */
		category: Array<VimeoJsonValue>;
	};
	'categories.unsubscribeFromCategory': {
		/** The name of the category. */
		category: string;
		/** The ID of the user. */
		user_id: number;
	};
	'channels.addChannelCategories': {
		/** The ID of the channel. */
		channel_id: number;
		/** The array of category URIs to add. */
		channels: Array<VimeoJsonValue>;
	};
	'channels.addChannelModerator': {
		/** The ID of the channel. */
		channel_id: number;
		/** The ID of the user. */
		user_id: number;
	};
	'channels.addChannelModerators': {
		/** The ID of the channel. */
		channel_id: number;
	};
	'channels.addChannelTag': {
		/** The ID of the channel. */
		channel_id: number;
		/** The word to use as the tag. */
		word: string;
	};
	'channels.addTagsToChannel': {
		/** The ID of the channel. */
		channel_id: number;
		/** The name of the tag to assign. */
		name: string;
	};
	'channels.addVideoToChannel': {
		/** The ID of the channel. */
		channel_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'channels.addVideosToChannel': {
		/** The ID of the channel. */
		channel_id: number;
		video_uri: string;
	};
	'channels.categorizeChannel': {
		/** The name of the category. */
		category: string;
		/** The ID of the channel. */
		channel_id: number;
	};
	'channels.checkIfChannelHasTag': {
		/** The ID of the channel. */
		channel_id: number;
		/** The word to use as the tag. */
		word: string;
	};
	'channels.checkIfUserSubscribedToChannel': {
		/** The ID of the channel. */
		channel_id: number;
		/** The ID of the user. */
		user_id: number;
	};
	'channels.createChannel': {
		/** The description of the channel. */
		description?: string;
		/** The link to access the channel. You can use a custom name in the URL in place of a numeric channel ID, as in `/channels/{url_custom}`. */
		link?: string;
		/** The name of the channel. */
		name: string;
		privacy: 'anybody' | 'moderators' | 'user';
	};
	'channels.deleteChannel': {
		/** The ID of the channel. */
		channel_id: number;
	};
	'channels.deleteChannelCategory': {
		/** The name of the category. */
		category: string;
		/** The ID of the channel. */
		channel_id: number;
	};
	'channels.deleteChannelPrivacyUser': {
		/** The ID of the channel. */
		channel_id: number;
		/** The ID of the user. */
		user_id: number;
	};
	'channels.deleteTagFromChannel': {
		/** The ID of the channel. */
		channel_id: number;
		/** The word to use as the tag. */
		word: string;
	};
	'channels.deleteVideoFromChannel': {
		/** The ID of the channel. */
		channel_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'channels.editChannel': {
		/** The ID of the channel. */
		channel_id: number;
		/** The description of the channel. */
		description?: string;
		/** The link to access the channel. You can use a custom name in the URL in place of a numeric channel ID, as in `/channels/{url_custom}`. Submitting `""` for this field removes the link alias. */
		link?: string;
		/** The name of the channel. */
		name?: string;
		privacy?: 'anybody' | 'moderators' | 'users';
	};
	'channels.getAvailableVideoChannels': {
		/** The ID of the video. */
		video_id: number;
	};
	'channels.getChannel': {
		/** The ID of the channel. */
		channel_id: number;
		/** The pixel dimensions of the image in `{width}x{height}` format. For more information, see our [Using Common Formats and Parameters](https://developer.vimeo.com/api/common-formats#using-the-sizes-parameter) guide. */
		sizes?: string;
	};
	'channels.getChannelCategories': {
		/** The ID of the channel. */
		channel_id: number;
	};
	'channels.getChannelModerator': {
		/** The ID of the channel. */
		channel_id: number;
		/** The ID of the user. */
		user_id: number;
	};
	'channels.getChannelModerators': {
		/** The ID of the channel. */
		channel_id: number;
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The search query to use to filter the results. */
		query?: string;
		/** The way to sort the results. Option descriptions: * `alphabetical` - Sort the results alphabetically. * `date` - Sort the results by date added. */
		sort?: 'alphabetical' | 'date';
	};
	'channels.getChannelPrivacyUsers': {
		/** The ID of the channel. */
		channel_id: number;
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
	};
	'channels.getChannelSubscribers': {
		/** The ID of the channel. */
		channel_id: number;
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The attribute by which to filter the results. Option descriptions: * `moderators` - Return moderators. */
		filter: 'moderators';
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The search query to use to filter the results. */
		query?: string;
		/** The way to sort the results. Option descriptions: * `alphabetical` - Sort the results alphabetically. * `date` - Sort the results by follow date. */
		sort?: 'alphabetical' | 'date';
	};
	'channels.getChannelSubscriptions': {
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The attribute by which to filter the results. Option descriptions: * `moderated` - Return moderated channels. */
		filter?: 'moderated';
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The search query to use to filter the results. */
		query?: string;
		sort?: 'alphabetical' | 'date' | 'followers' | 'videos';
		/** The ID of the user. */
		user_id: number;
	};
	'channels.getChannelTags': {
		/** The ID of the channel. */
		channel_id: number;
	};
	'channels.getChannelVideo': {
		/** The ID of the channel. */
		channel_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'channels.getChannelVideos': {
		/** The ID of the channel. */
		channel_id: number;
		/** The page that contains the video URI. */
		containing_uri?: string;
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The attribute by which to filter the results. Option descriptions: * `embeddable` - Return embeddable videos. */
		filter?: 'embeddable';
		/** Whether to filter the results by embeddable videos (`true`) or non-embeddable videos (`false`). This parameter is required only when **filter** is `embeddable`. */
		filter_embeddable?: boolean;
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The search query to use to filter the results. */
		query?: string;
		/** The pixel dimensions of the image in `{width}x{height}` format. For more information, see our [Using Common Formats and Parameters](https://developer.vimeo.com/api/common-formats#using-the-sizes-parameter) guide. */
		sizes?: string;
		sort?:
			| 'added'
			| 'alphabetical'
			| 'comments'
			| 'date'
			| 'default'
			| 'duration'
			| 'likes'
			| 'manual'
			| 'modified_time'
			| 'plays';
	};
	'channels.getChannels': {
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The attribute by which to filter the results. Option descriptions: * `featured` - Return featured channels. */
		filter?: 'featured';
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The search query to use to filter the results. */
		query?: string;
		sort?:
			| 'alphabetical'
			| 'date'
			| 'default'
			| 'followers'
			| 'relevant'
			| 'videos';
	};
	'channels.removeChannelModerator': {
		/** The ID of the channel. */
		channel_id: number;
		/** The ID of the user. */
		user_id: number;
	};
	'channels.removeChannelModerators': {
		/** The ID of the channel. */
		channel_id: number;
		/** The URI of a user to remove as a moderator. */
		user_uri: string;
	};
	'channels.removeVideosFromChannel': {
		/** The ID of the channel. */
		channel_id: number;
		/** The URI of a video to remove. */
		video_uri: string;
	};
	'channels.replaceChannelModerators': {
		/** The ID of the channel. */
		channel_id: number;
		/** The URI of the user to add as a moderator. */
		user_uri: string;
	};
	'channels.setChannelPrivacyUser': {
		/** The ID of the channel. */
		channel_id: number;
		/** The ID of the user. */
		user_id: number;
	};
	'channels.setChannelPrivacyUsers': {
		/** The ID of the channel. */
		channel_id: number;
		/** The array of either the user URIs or the user IDs to permit to access the private channel. */
		users: Array<VimeoJsonValue>;
	};
	'channels.subscribeToChannel': {
		/** The ID of the channel. */
		channel_id: number;
		/** The ID of the user. */
		user_id: number;
	};
	'channels.unsubscribeFromChannel': {
		/** The ID of the channel. */
		channel_id: number;
		/** The ID of the user. */
		user_id: number;
	};
	'embedPresets.addVideoEmbedPreset': {
		/** The ID of the embed preset. */
		preset_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'embedPresets.createCustomLogo': {
		/** The ID of the user. */
		user_id: number;
	};
	'embedPresets.createEmbedPresets': {
		/** The ID of the user. */
		user_id: number;
		/** Whether to apply the preset to all of the user's videos. */
		apply_to_all?: boolean;
		/** The name of the embed preset. */
		name?: string;
		embed?: {
			/** Whether AirPlay is enabled in the embeddable player. */
			airplay?: boolean;
			/** Whether multiple audio tracks can appear in the embeddable player. */
			audio_tracks?: boolean;
			/** Whether clicking the closed-captions button reveals the caption-language menu in the embeddable player. */
			cc_track_menu?: boolean;
			/** Whether chapters are enabled in the embeddable player. */
			chapters?: boolean;
			/** Whether the Chromecast button appears in the embeddable player. */
			chromecast?: boolean;
			/** Whether closed captions are enabled in the embeddable player. */
			closed_captions?: boolean;
			/** The main color of the embeddable player. */
			color?: string;
			/** Whether the right-click context menu appears in the embeddable player. */
			context_menu?: boolean;
			/** An object representing the play button's settings. */
			play_button?: {
				position?: 'auto' | 'bottom' | 'center';
			};
			/** Whether to show the playbar on the embeddable player. */
			playbar?: boolean;
			/** Whether to show the quality selector in the embeddable player. */
			quality_selector?: boolean;
			/** Whether users can skip forward in the embeddable player. */
			skipping_forward?: boolean;
			/** Whether the transcript controls appear in the embeddable player. */
			transcript?: boolean;
			/** Whether to show the volume selector on the embeddable player. */
			volume?: boolean;
			buttons?: {
				/** Whether to show the button for embeds on the embeddable player. */
				embed?: boolean;
				/** Whether to show the button for fullscreen mode on the embeddable player. */
				fullscreen?: boolean;
				/** Whether to show the button for HD videos on the embeddable player. */
				hd?: boolean;
				/** Whether to show the button for likes on the embeddable player. */
				like?: boolean;
				/** Whether to show the button for scaling on the embeddable player in fullscreen mode. */
				scaling?: boolean;
				/** Whether to show the button for shares on the embeddable player. */
				share?: boolean;
				/** Whether to show the button for watching later on the embeddable player. */
				watchlater?: boolean;
			};
			colors?: {
				/** The hexadecimal color code of the fourth player color, which controls the player background color. */
				color_four?: string;
				/** The hexadecimal color code of the first player color, which controls the color of the progress bar, buttons, and more. */
				color_one?: string;
				/** The hexadecimal color code of the third player color, which controls the color of text and icons. */
				color_three?: string;
				/** The hexadecimal color code of the second player color, which controls the player accent color. */
				color_two?: string;
			};
			end_screen?: {
				type?:
					| 'beginning'
					| 'custom'
					| 'email'
					| 'image'
					| 'link'
					| 'loop'
					| 'nothing'
					| 'share'
					| 'text'
					| 'threevideos'
					| 'videos';
			};
			logos?: {
				/** Whether to show the Vimeo logo on the embeddable player. */
				vimeo?: boolean;
				custom?: {
					/** Whether to show the active custom logo on the embeddable player. */
					active?: boolean;
					/** The ID of the custom logo that appears on the embeddable player. */
					id?: number | null;
					/** The URL that loads when the user clicks the custom logo. */
					link?: string | null;
					/** Whether the custom logo is always visible on the embeddable player (`true`) or whether the logo appears and disappears with the rest of the UI (`false`). */
					sticky?: boolean;
				};
			};
			title?: {
				/** How to handle the video title in the title bar of the embeddable player. Option descriptions: * `hide` - Hide the video title. * `show` - Show the video title. * `user` - Enable the user to decide. */
				name?: 'hide' | 'show' | 'user';
				/** How to handle the owner information in the title bar of the embeddable player. Option descriptions: * `hide` - Hide the owner info. * `show` - Show the owner info. * `user` - Enable the user to decide. */
				owner?: 'hide' | 'show' | 'user';
				/** How to handle the owner portrait in the title bar of the embeddable player. Option descriptions: * `hide` - Hide the portrait. * `show` - Show the portrait. * `user` - Enable the user to decide. */
				portrait?: 'hide' | 'show' | 'user';
			};
		};
	};
	'embedPresets.createVideoCustomLogo': {
		/** The ID of the video. */
		video_id: number;
	};
	'embedPresets.deleteCustomLogo': {
		/** The ID of the custom logo. */
		logo_id: number;
		/** The ID of the user. */
		user_id: number;
	};
	'embedPresets.deleteEmbedPreset': {
		/** The ID of the embed preset. */
		preset_id: number;
		/** The ID of the user. */
		user_id: number;
	};
	'embedPresets.deleteFolderEmbedPreset': {
		/** The ID of the embed preset. */
		preset_id: number;
		/** The ID of the folder. */
		project_id: number;
		/** The ID of the user. */
		user_id: number;
	};
	'embedPresets.deleteVideoEmbedPreset': {
		/** The ID of the embed preset. */
		preset_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'embedPresets.editEmbedPreset': {
		/** The ID of the preset. */
		preset_id: number;
		/** The ID of the user. */
		user_id: number;
		/** The name of the embed preset. */
		name?: string;
		/** What to do with the outro. Option descriptions: * `nothing` - Disable the outro. */
		outro?: 'nothing';
		embed?: {
			/** Whether AirPlay is enabled in the embeddable player. */
			airplay?: boolean;
			/** Whether multiple audio tracks can appear in the embeddable player. */
			audio_tracks?: boolean;
			/** Whether clicking the closed-captions button reveals the caption-language menu in the embeddable player. */
			cc_track_menu?: boolean;
			/** Whether chapters are enabled in the embeddable player. */
			chapters?: boolean;
			/** Whether the Chromecast button appears in the embeddable player. */
			chromecast?: boolean;
			/** Whether closed captions are enabled in the embeddable player. */
			closed_captions?: boolean;
			/** The main color of the embeddable player. */
			color?: string;
			/** Whether the right-click context menu appears in the embeddable player. */
			context_menu?: boolean;
			/** An object representing the play button's settings. */
			play_button?: {
				position?: 'auto' | 'bottom' | 'center';
			};
			/** Whether to show the playbar on the embeddable player. */
			playbar?: boolean;
			/** Whether to show the quality selector in the embeddable player. */
			quality_selector?: boolean;
			/** Whether users can skip forward in the embeddable player. */
			skipping_forward?: boolean;
			/** Whether to show speed options in the embeddable player. */
			speed?: boolean;
			/** Whether the transcript controls appear in the embeddable player. */
			transcript?: boolean;
			/** Whether to show the volume selector on the embeddable player. */
			volume?: boolean;
			buttons?: {
				/** Whether to show the button for embeds on the embeddable player. */
				embed?: boolean;
				/** Whether to show the button for fullscreen mode on the embeddable player. */
				fullscreen?: boolean;
				/** Whether to show the button for HD videos on the embeddable player. */
				hd?: boolean;
				/** Whether to show the button for likes on the embeddable player. */
				like?: boolean;
				/** Whether to show the button for scaling on the embeddable player in fullscreen mode. */
				scaling?: boolean;
				/** Whether to show the button for shares on the embeddable player. */
				share?: boolean;
				/** Whether to show the button for watching later on the embeddable player. */
				watchlater?: boolean;
			};
			colors?: {
				/** The hexadecimal color code of the fourth player color, which controls the player background color. */
				color_four?: string;
				/** The hexadecimal color code of the first player color, which controls the color of the progress bar, buttons, and more. */
				color_one?: string;
				/** The hexadecimal color code of the third player color, which controls the color of text and icons. */
				color_three?: string;
				/** The hexadecimal color code of the second player color, which controls the player accent color. */
				color_two?: string;
			};
			end_screen?: {
				type?:
					| 'beginning'
					| 'custom'
					| 'email'
					| 'image'
					| 'link'
					| 'loop'
					| 'nothing'
					| 'share'
					| 'text'
					| 'threevideos'
					| 'videos';
			};
			logos?: {
				/** Whether to show the Vimeo logo on the embeddable player. */
				vimeo?: boolean;
				custom?: {
					/** Whether to show the active custom logo on the embeddable player. */
					active?: boolean;
					/** The ID of the custom logo that appears on the embeddable player. */
					id?: number | null;
					/** The URL that loads when the user clicks the custom logo. */
					link?: string | null;
					/** Whether the custom logo is always visible on the embeddable player (`true`) or whether the logo appears and disappears with the rest of the UI (`false`). */
					sticky?: boolean;
				};
			};
			title?: {
				/** How to handle the video title in the title bar of the embeddable player. Option descriptions: * `hide` - Hide the video title. * `show` - Show the video title. * `user` - Enable the user to decide. */
				name?: 'hide' | 'show' | 'user';
				/** How to handle the owner information in the title bar of the embeddable player. Option descriptions: * `hide` - Hide the owner info. * `show` - Show the owner info. * `user` - Enable the user to decide. */
				owner?: 'hide' | 'show' | 'user';
				/** How to handle the owner portrait in the title bar of the embeddable player. Option descriptions: * `hide` - Hide the portrait. * `show` - Show the portrait. * `user` - Enable the user to decide. */
				portrait?: 'hide' | 'show' | 'user';
			};
		};
	};
	'embedPresets.getCustomLogo': {
		/** The ID of the custom logo. */
		logo_id: number;
		/** The ID of the user. */
		user_id: number;
	};
	'embedPresets.getCustomLogos': {
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The pixel dimensions of the image in `{width}x{height}` format. For more information, see our [Using Common Formats and Parameters](https://developer.vimeo.com/api/common-formats#using-the-sizes-parameter) guide. */
		sizes?: string;
		/** The ID of the user. */
		user_id: number;
	};
	'embedPresets.getEmbedPreset': {
		/** The ID of the preset. */
		preset_id: number;
		/** The ID of the user. */
		user_id: number;
	};
	'embedPresets.getEmbedPresetVideos': {
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The ID of the embed preset. */
		preset_id: number;
		/** The ID of the user. */
		user_id: number;
	};
	'embedPresets.getEmbedPresets': {
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The ID of the user. */
		user_id: number;
	};
	'embedPresets.getVideoCustomLogo': {
		/** The ID of the timeline event thumbnail. */
		thumbnail_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'embedPresets.getVideoEmbedPreset': {
		/** The ID of the embed preset. */
		preset_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'files.getPublicFile': {
		/** The public ID of the file. */
		file_id: string;
		/** The password required to view the file when its privacy is `password`. The value stored in the visitor's unlock cookie may be sent in place of the plaintext password. */
		password?: string;
	};
	'files.getPublicFilePages': {
		/** The public ID of the file. */
		file_id: string;
		/** The number of pages to return, from 1 to 50. Defaults to 10. */
		limit?: number;
		/** The number of pages to skip, ordered by page number. Defaults to 0. */
		offset?: number;
		/** The password required to view the file when its privacy is `password`. The value stored in the visitor's unlock cookie may be sent in place of the plaintext password. */
		password?: string;
	};
	'folders.addVideoToProject': {
		/** The ID of the folder. */
		project_id: number;
		/** The ID of the user. */
		user_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'folders.addVideosToProject': {
		/** The ID of the folder. */
		project_id: number;
		/** The ID of the user. */
		user_id: number;
		/** A comma-separated list of video URIs to add. */
		uris: string;
	};
	'folders.createProject': {
		/** The ID of the user. */
		user_id: number;
		/** The name of the folder. */
		name: string;
		/** The URI of the parent folder. */
		parent_folder_uri?: string;
	};
	'folders.deleteProject': {
		/** The ID of the folder. */
		project_id: number;
		/** The ID of the user. */
		user_id: number;
		/** When true and should_delete_clips is true, deleted videos use the Recently Deleted purgatory bucket (30-day retention). */
		send_to_recently_deleted?: boolean;
		/** Whether to delete all the videos in the folder along with the folder itself. */
		should_delete_clips?: boolean;
	};
	'folders.editProject': {
		/** The ID of the folder. */
		project_id: number;
		/** The ID of the user. */
		user_id: number;
		/** The name of the folder. */
		name?: string;
	};
	'folders.getFolderItems': {
		clip_privacy_filters?: string;
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		filter?: 'file' | 'folder' | 'live_event' | 'video';
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The ID of the folder. */
		project_id: number;
		sort?:
			| 'alphabetical'
			| 'date'
			| 'default'
			| 'duration'
			| 'last_user_action_event_date';
	};
	'folders.getFolderItemsForUsersByUserIdProjectsByProjectIdItems': {
		clip_privacy_filters?: string;
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		filter?: 'file' | 'folder' | 'live_event' | 'video';
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The ID of the folder. */
		project_id: number;
		sort?:
			| 'alphabetical'
			| 'date'
			| 'default'
			| 'duration'
			| 'last_user_action_event_date';
		/** The ID of the user. */
		user_id: number;
	};
	'folders.getPrivateToMeFolder': {
		/** The ID of the owner. */
		owner_id: number;
	};
	'folders.getProject': {
		/** The ID of the folder. */
		project_id: number;
		/** The ID of the user. */
		user_id: number;
	};
	'folders.getProjectVideos': {
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** A comma-separated list of tags to filter on. All results must include at least one of these tags. The use of this parameter triggers a search. */
		filter_tag?: string;
		/** A comma-separated list of tags to filter on. All results must include all of these tags. The use of this parameter triggers a search. */
		filter_tag_all_of?: string;
		/** A comma-separated list of tags to exclude. The use of this parameter triggers a search. */
		filter_tag_exclude?: string;
		/** Whether to include subfolders. */
		include_subfolders?: boolean;
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The ID of the folder. */
		project_id: number;
		/** The search query to use to filter the results. */
		query?: string;
		/** A comma-separated list of fields to query over. The default value is `title,description,chapters,tags`. */
		query_fields?: string;
		sort?:
			| 'alphabetical'
			| 'date'
			| 'default'
			| 'duration'
			| 'last_user_action_event_date';
		/** The ID of the user. */
		user_id: number;
	};
	'folders.getProjects': {
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The search query to use to filter the results. */
		query?: string;
		sort?: 'date' | 'default' | 'modified_time' | 'name' | 'pinned_on';
		/** The ID of the user. */
		user_id: number;
	};
	'folders.removeVideoFromProject': {
		/** The ID of the folder. */
		project_id: number;
		/** The ID of the user. */
		user_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'folders.removeVideosFromProject': {
		/** The ID of the folder. */
		project_id: number;
		/** The ID of the user. */
		user_id: number;
		/** When deleting clips, use Recently Deleted purgatory when true. */
		send_to_recently_deleted?: boolean;
		/** Whether to delete the videos when removing them from the folder. */
		should_delete_clips?: boolean;
		/** A comma-separated list of the video URIs to remove. */
		uris: string;
	};
	'groups.addVideoToGroup': {
		/** The ID of the group. */
		group_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'groups.checkIfUserJoinedGroup': {
		/** The ID of the group. */
		group_id: number;
		/** The ID of the user. */
		user_id: number;
	};
	'groups.createGroup': {
		/** The description of the group. */
		description?: string;
		/** The name of the group. */
		name: string;
	};
	'groups.deleteGroup': {
		/** The ID of the group. */
		group_id: number;
	};
	'groups.deleteVideoFromGroup': {
		/** The ID of the group. */
		group_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'groups.getAvailableVideoGroups': {
		/** The ID of the video. */
		video_id: number;
	};
	'groups.getGroup': {
		/** The ID of the group. */
		group_id: number;
	};
	'groups.getGroupMembers': {
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The attribute by which to filter the results. Option descriptions: * `moderators` - Return group moderators. */
		filter?: 'moderators';
		/** The ID of the group. */
		group_id: number;
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The search query to use to filter the results. */
		query?: string;
		/** The way to sort the results. Option descriptions: * `alphabetical` - Sort the results alphabetically. * `date` - Sort the results by creation date. */
		sort?: 'alphabetical' | 'date';
	};
	'groups.getGroupVideo': {
		/** The ID of the group. */
		group_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'groups.getGroupVideos': {
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The attribute by which to filter the results. Option descriptions: * `embeddable` - Return embeddable videos. */
		filter?: 'embeddable';
		/** Whether to filter the results by embeddable videos (`true`) or non-embeddable videos (`false`). This parameter is required only when **filter** is `embeddable`. */
		filter_embeddable?: boolean;
		/** The ID of the group. */
		group_id: number;
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The search query to use to filter the results. */
		query?: string;
		sort?:
			| 'alphabetical'
			| 'comments'
			| 'date'
			| 'duration'
			| 'likes'
			| 'plays';
	};
	'groups.getGroups': {
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The attribute by which to filter the results. Option descriptions: * `featured` - Return featured groups. */
		filter?: 'featured';
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The search query to use to filter the results. */
		query?: string;
		sort?: 'alphabetical' | 'date' | 'followers' | 'relevant' | 'videos';
	};
	'groups.getUserGroups': {
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The attribute by which to filter the results. Option descriptions: * `moderated` - Return moderated groups. */
		filter?: 'moderated';
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The search query to use to filter the results. */
		query?: string;
		sort?: 'alphabetical' | 'date' | 'members' | 'videos';
		/** The ID of the user. */
		user_id: number;
	};
	'groups.joinGroup': {
		/** The ID of the group. */
		group_id: number;
		/** The ID of the user. */
		user_id: number;
	};
	'groups.leaveGroup': {
		/** The ID of the group. */
		group_id: number;
		/** The ID of the user. */
		user_id: number;
	};
	'likes.checkIfUserLikedVideo': {
		/** The ID of the user. */
		user_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'likes.getLikes': {
		/** The attribute by which to filter the results. Option descriptions: * `embeddable` - Return embeddable videos. */
		filter?: 'embeddable';
		/** Whether to filter the results by embeddable videos (`true`) or non-embeddable videos (`false`). This parameter is required only when **filter** is `embeddable`. */
		filter_embeddable?: boolean;
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The search query to use to filter the results. */
		query?: string;
		sort?:
			| 'alphabetical'
			| 'comments'
			| 'date'
			| 'duration'
			| 'likes'
			| 'plays';
		/** The ID of the user. */
		user_id: number;
	};
	'likes.getVideoLikes': {
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The way to sort the results. Option descriptions: * `alphabetical` - Sort the results alphabetically. * `date` - Sort the results by join date. */
		sort?: 'alphabetical' | 'date';
		/** The ID of the video. */
		video_id: number;
	};
	'likes.getVodLikes': {
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The attribute by which to filter the results. Option descriptions: * `extra` - Consider extra content only. * `main` - Consider main content only. * `trailer` - Consider trailer content only. */
		filter?: 'extra' | 'main' | 'trailer';
		/** The ID of the On Demand page. */
		ondemand_id: number;
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The way to sort the results. Option descriptions: * `alphabetical` - Sort the results alphabetically. * `date` - Sort the results by join date. */
		sort?: 'alphabetical' | 'date';
	};
	'likes.likeVideo': {
		/** The ID of the user. */
		user_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'likes.unlikeVideo': {
		/** The ID of the user. */
		user_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'onDemand.addVideoToVod': {
		/** The ID of the On Demand page. */
		ondemand_id: number;
		/** The ID of the video. */
		video_id: number;
		/** The position of the video in the On Demand collection. */
		position?: number;
		/** The release year of the video. */
		release_year?: number;
		/** The type of the video. Option descriptions: * `extra` - The video type is extra footage. * `main` - The video type is the main video. * `trailer` - The video type is a trailer. */
		type: 'extra' | 'main' | 'trailer';
		buy?: {
			price?: {
				/** The purchase price of the video in Australian dollars. */
				AUD?: number;
				/** The purchase price of the video in Canadian dollars. */
				CAD?: number;
				/** The purchase price of the video in Swiss francs. */
				CHF?: number;
				/** The purchase price of the video in Danish krone. */
				DKK?: number;
				/** The purchase price of the video in euros. */
				EUR?: number;
				/** The purchase price of the video in British pounds. */
				GBP?: number;
				/** The purchase price of the video in Japanese yen. */
				JPY?: number;
				/** The purchase price of the video in South Korean won. */
				KRW?: number;
				/** The purchase price of the video in Norwegian krone. */
				NOK?: number;
				/** The purchase price of the video in Polish zloty. */
				PLN?: number;
				/** The purchase price of the video in Swedish krona. */
				SEK?: number;
				/** The purchase price of the video in United States dollars. This parameter is required when **buy.active** is `true`. */
				USD?: number;
			};
		};
		rent?: {
			price?: {
				/** The rental price of the video in Australian dollars. */
				AUD?: number;
				/** The rental price of the video in Canadian dollars. */
				CAD?: number;
				/** The rental price of the video in Swiss francs. */
				CHF?: number;
				/** The rental price of the video in Danish krone. */
				DKK?: number;
				/** The rental price of the video in euros. */
				EUR?: number;
				/** The rental price of the video in British pounds. */
				GBP?: number;
				/** The rental price of the video in Japanese yen. */
				JPY?: number;
				/** The rental price of the video in South Korean won. */
				KRW?: number;
				/** The rental price of the video in Norwegian krone. */
				NOK?: number;
				/** The rental price of the video in Polish zloty. */
				PLN?: number;
				/** The rental price of the video in Swedish krona. */
				SEK?: number;
				/** The rental price of the video in United States dollars. This parameter is required when **rent.active** is `true`. */
				USD?: number;
			};
		};
	};
	'onDemand.addVodGenre': {
		/** The ID of the genre. */
		genre_id: string;
		/** The ID of the On Demand page. */
		ondemand_id: number;
	};
	'onDemand.addVodPoster': {
		/** The ID of the On Demand page. */
		ondemand_id: number;
	};
	'onDemand.addVodRegion': {
		/** The country code of the region to add. */
		country: string;
		/** The ID of the On Demand page. */
		ondemand_id: number;
	};
	'onDemand.createVod': {
		/** The ID of the user. */
		user_id: number;
		accepted_currencies?:
			| 'AUD'
			| 'CAD'
			| 'CHF'
			| 'DKK'
			| 'EUR'
			| 'GBP'
			| 'JPY'
			| 'KRW'
			| 'NOK'
			| 'PLN'
			| 'SEK'
			| 'USD';
		content_rating:
			| 'drugs'
			| 'language'
			| 'nudity'
			| 'safe'
			| 'unrated'
			| 'violence';
		/** The description of the On Demand page. */
		description: string;
		/** The custom domain of the On Demand page. */
		domain_link?: string;
		/** The custom string to use in the Vimeo URL of the On Demand page. */
		link?: string;
		/** The name of the On Demand page. */
		name: string;
		/** The type of the On Demand page. Option descriptions: * `film` - The On Demand page is a film. * `series` - The On Demand page is a series. */
		type: 'film' | 'series';
		buy?: {
			/** Whether the video can be purchased. This parameter is required when **rent.active** is `false`. */
			active?: boolean;
			/** Whether people who buy the video can download it. To use this parameter, **type** must be `film`. */
			download?: boolean;
			price?: {
				/** The purchase price of the video in Australian dollars. */
				AUD?: number;
				/** The purchase price of the video in Canadian dollars. */
				CAD?: number;
				/** The purchase price of the video in Swiss francs. */
				CHF?: number;
				/** The purchase price of the video in Danish krone. */
				DKK?: number;
				/** The purchase price of the video in euros. */
				EUR?: number;
				/** The purchase price of the video in British pounds. */
				GBP?: number;
				/** The purchase price of the video in Japanese yen. */
				JPY?: number;
				/** The purchase price of the video in South Korean won. */
				KRW?: number;
				/** The purchase price of the video in Norwegian krone. */
				NOK?: number;
				/** The purchase price of the video in Polish zloty. */
				PLN?: number;
				/** The purchase price of the video in Swedish krona. */
				SEK?: number;
				/** When **type** is `film`, the purchase price of the video in United States dollars. When **type** is `series`, the purchase price of the entire collection in United States dollars. */
				USD?: number;
			};
		};
		rent?: {
			/** Whether the video can be rented. This parameter is required when **episodes.rent.active** is `true`. */
			active?: boolean;
			period?:
				| '1 week'
				| '1 year'
				| '3 month'
				| '6 month'
				| '24 hour'
				| '30 day'
				| '48 hour'
				| '72 hour';
			price?: {
				/** The rental price of the video in Australian dollars. */
				AUD?: number;
				/** The rental price of the video in Canadian dollars. */
				CAD?: number;
				/** The rental price of the video in Swiss francs. */
				CHF?: number;
				/** The rental price of the video in Danish krone. */
				DKK?: number;
				/** The rental price of the video in euros. */
				EUR?: number;
				/** The rental price of the video in British pounds. */
				GBP?: number;
				/** The rental price of the video in Japanese yen. */
				JPY?: number;
				/** The rental price of the video in South Korean won. */
				KRW?: number;
				/** The rental price of the video in Norwegian krone. */
				NOK?: number;
				/** The rental price of the video in Polish zloty. */
				PLN?: number;
				/** The rental price of the video in Swedish krona. */
				SEK?: number;
				/** When **type** is `film`, the rental price of the video in United States dollars. When **type** is `series`, the rental price of the entire collection in United States dollars. */
				USD?: number;
			};
		};
		episodes?: {
			buy?: {
				/** Whether episodes can be purchased. */
				active?: boolean;
				/** Whether people who buy episodes can download them. To use this parameter, **type** must be `series`. */
				download?: boolean;
				price?: {
					/** The purchase price per episode in United States dollars. This parameter is required when **episodes.buy.active** is `true`. */
					USD?: number;
				};
			};
			rent?: {
				/** Whether episodes can be rented. */
				active?: boolean;
				period?:
					| '1 week'
					| '1 year'
					| '3 month'
					| '6 month'
					| '24 hour'
					| '30 day'
					| '48 hour'
					| '72 hour';
				price?: {
					/** The rental price per episode in United States dollars. This parameter is applicable only when **type** is `series`, and it's required when **episode.rent.active** is `true`. */
					USD?: number;
				};
			};
		};
		subscription?: {
			monthly?: {
				/** Whether a monthly subscription is active. This parameter is required when **rent.active** and **buy.active** are `false`. */
				active?: boolean;
				price?: {
					/** The monthly subscription price in United States dollars. This parameter is required when **rent.active** and **buy.active** are `false`. */
					USD?: number;
				};
			};
		};
	};
	'onDemand.createVodBackground': {
		/** The ID of the On Demand page. */
		ondemand_id: number;
	};
	'onDemand.createVodPromotion': {
		/** The ID of the On Demand page. */
		ondemand_id: number;
		access_type?: 'default' | 'vip';
		/** The promotion code. This parameter is ignored when the promotion type is `batch`. */
		code?: string;
		discount_type?: 'free' | 'percent';
		download: boolean;
		/** The time at which the promotion period ends. If this parameter has no value, the promotion never expires. */
		end_time?: string;
		/** The description of the promotion when the promotion type is `batch`. This parameter is ignored when the promotion type is `single`. */
		label?: string;
		/** The percentage of the discount. This parameter is applicable only when **discount_type** is `percent`. */
		percent_off?: number;
		product_type?:
			| 'any'
			| 'buy'
			| 'buy_episode'
			| 'rent'
			| 'rent_episode'
			| 'subscribe';
		/** The time at which the promotion period starts. If this parameter has no value, the start time defaults to the time at which the promotion was created. */
		start_time?: string;
		stream_period:
			| '1_week'
			| '1_year'
			| '3_month'
			| '6_month'
			| '24_hour'
			| '30_day'
			| '48_hour'
			| '72_hour';
		/** When **type** is `batch`, the total number of promotions to generate. When **type** is `single`, the total number of uses of the promotion. */
		total: number;
		type: 'batch' | 'single';
	};
	'onDemand.deleteVideoFromVod': {
		/** The ID of the On Demand page. */
		ondemand_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'onDemand.deleteVodBackground': {
		/** The ID of the background image. */
		background_id: number;
		/** The ID of the On Demand page. */
		ondemand_id: number;
	};
	'onDemand.deleteVodDraft': {
		/** The ID of the On Demand page. */
		ondemand_id: number;
	};
	'onDemand.deleteVodGenre': {
		/** The ID of the genre. */
		genre_id: string;
		/** The ID of the On Demand page. */
		ondemand_id: number;
	};
	'onDemand.deleteVodPromotion': {
		/** The ID of the On Demand page. */
		ondemand_id: number;
		/** The ID of the promotion. */
		promotion_id: number;
	};
	'onDemand.deleteVodRegion': {
		/** The country code of the region to remove. */
		country: string;
		/** The ID of the On Demand page. */
		ondemand_id: number;
	};
	'onDemand.deleteVodRegions': {
		/** The ID of the On Demand page. */
		ondemand_id: number;
		/** An array of country codes for the regions to remove. */
		countries?: Array<VimeoJsonValue>;
	};
	'onDemand.editVod': {
		/** The ID of the On Demand page. */
		ondemand_id: number;
		/** The custom string to use in the Vimeo URL of the On Demand page. */
		link?: string;
		/** Whether to publish the On Demand page automatically after all videos have finished transcoding. */
		publish_when_ready?: boolean;
		preorder?: {
			/** Whether to enable preorders on the On Demand page. */
			active?: boolean;
			/** The time in ISO 8601 format when the On Demand page will be published. This parameter is required when **preorder.active** is `true`. */
			publish_time?: string;
		};
		publish?: {
			/** Whether to publish the On Demand page. */
			active?: boolean;
		};
	};
	'onDemand.editVodBackground': {
		/** The ID of the background image. */
		background_id: number;
		/** The ID of the On Demand page. */
		ondemand_id: number;
		/** Whether this background image is the one that appears on the On Demand page. */
		active?: boolean;
	};
	'onDemand.editVodPoster': {
		/** The ID of the On Demand page. */
		ondemand_id: number;
		/** The ID of the poster. */
		poster_id: number;
		/** Whether this poster is the one that appears on the On Demand page. */
		active?: boolean;
	};
	'onDemand.getGenreVod': {
		/** The ID of the genre. */
		genre_id: string;
		/** The ID of the On Demand page. */
		ondemand_id: number;
	};
	'onDemand.getGenreVods': {
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The attribute by which to filter the results. Option descriptions: * `country` - Sort the results by country. * `my_region` - Sort the results by user's region. */
		filter?: 'country' | 'my_region';
		/** The ID of the genre. */
		genre_id: string;
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The search query to use to filter the results. */
		query?: string;
		sort?: 'alphabetical' | 'date' | 'name' | 'publish.time' | 'videos';
	};
	'onDemand.getRegion': {
		/** The country code of the region to return. */
		country: string;
	};
	'onDemand.getRegions': Record<string, never>;
	'onDemand.getUserVods': {
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The type of the page to return. Option descriptions: * `film` - The page type is a film. * `series` - The page type is a series. */
		filter?: 'film' | 'series';
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		sort?:
			| 'added'
			| 'alphabetical'
			| 'date'
			| 'modified_time'
			| 'name'
			| 'publish.time'
			| 'rating';
		/** The ID of the user. */
		user_id: number;
	};
	'onDemand.getVod': {
		/** The ID of the On Demand page. */
		ondemand_id: number;
	};
	'onDemand.getVodBackground': {
		/** The ID of the background image. */
		background_id: number;
		/** The ID of the On Demand page. */
		ondemand_id: number;
	};
	'onDemand.getVodBackgrounds': {
		/** The ID of the On Demand page. */
		ondemand_id: number;
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
	};
	'onDemand.getVodGenre': {
		/** The ID of the genre. */
		genre_id: string;
	};
	'onDemand.getVodGenreByOndemandId': {
		/** The ID of the genre. */
		genre_id: string;
		/** The ID of the On Demand page. */
		ondemand_id: number;
	};
	'onDemand.getVodGenres': Record<string, never>;
	'onDemand.getVodGenresByOndemandId': {
		/** The ID of the On Demand page. */
		ondemand_id: number;
	};
	'onDemand.getVodPoster': {
		/** The ID of the On Demand page. */
		ondemand_id: number;
		/** The ID of the poster. */
		poster_id: number;
	};
	'onDemand.getVodPosters': {
		/** The ID of the On Demand page. */
		ondemand_id: number;
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
	};
	'onDemand.getVodPromotion': {
		/** The ID of the On Demand page. */
		ondemand_id: number;
		/** The ID of the promotion. */
		promotion_id: number;
	};
	'onDemand.getVodPromotionCodes': {
		/** The ID of the On Demand page. */
		ondemand_id: number;
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The ID of the promotion. */
		promotion_id: number;
	};
	'onDemand.getVodPromotions': {
		filter: 'batch' | 'default' | 'single' | 'vip';
		/** The ID of the On Demand page. */
		ondemand_id: number;
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
	};
	'onDemand.getVodPurchases': {
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		filter?:
			| 'all'
			| 'expiring_soon'
			| 'film'
			| 'important'
			| 'purchased'
			| 'rented'
			| 'series'
			| 'subscription'
			| 'unwatched'
			| 'watched';
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		sort?:
			| 'added'
			| 'alphabetical'
			| 'date'
			| 'name'
			| 'purchase_time'
			| 'rating'
			| 'release_date';
		/** The ID of the user. */
		user_id: number;
	};
	'onDemand.getVodRegion': {
		/** The country code of the region to return. */
		country: string;
		/** The ID of the On Demand page. */
		ondemand_id: number;
	};
	'onDemand.getVodRegions': {
		/** The ID of the On Demand page. */
		ondemand_id: number;
	};
	'onDemand.getVodSeason': {
		/** The ID of the On Demand page. */
		ondemand_id: number;
		/** The ID of the season. */
		season_id: number;
	};
	'onDemand.getVodSeasonVideos': {
		/** The attribute by which to filter the results. Option descriptions: * `viewable` - Filter by viewable videos. */
		filter?: 'viewable';
		/** The ID of the On Demand page. */
		ondemand_id: number;
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The ID of the season. */
		season_id: number;
		sort?:
			| 'date'
			| 'default'
			| 'manual'
			| 'name'
			| 'purchase_time'
			| 'release_date';
	};
	'onDemand.getVodSeasons': {
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The attribute by which to filter the results. Option descriptions: * `viewable` - Filter by viewable seasons. */
		filter?: 'viewable';
		/** The ID of the On Demand page. */
		ondemand_id: number;
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The way to sort the results. Option descriptions: * `date` - Sort the results by date. * `manual` - Sort the results manually. */
		sort?: 'date' | 'manual';
	};
	'onDemand.getVodVideo': {
		/** The ID of the On Demand page. */
		ondemand_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'onDemand.getVodVideos': {
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		filter?:
			| 'all'
			| 'buy'
			| 'expiring_soon'
			| 'extra'
			| 'main'
			| 'main.viewable'
			| 'rent'
			| 'trailer'
			| 'unwatched'
			| 'viewable'
			| 'watched';
		/** The ID of the On Demand page. */
		ondemand_id: number;
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		sort?:
			| 'date'
			| 'default'
			| 'episode'
			| 'manual'
			| 'name'
			| 'purchase_time'
			| 'release_date';
	};
	'onDemand.setVodRegions': {
		/** The ID of the On Demand page. */
		ondemand_id: number;
		/** An array of country codes for the regions to add. */
		countries: Array<VimeoJsonValue>;
	};
	'personProfiles.activatePersonProfilePicture': {
		/** The ID of the person profile. */
		person_profile_id: number;
		/** The UID of the picture. */
		picture_id: string;
		/** Whether this upload becomes the active thumbnail. */
		active?: boolean;
	};
	'personProfiles.createPersonProfile': {
		/** The crop rectangle for the avatar, in original-image pixels. */
		avatar_crop?: {
			/** The height of the crop rectangle. */
			height?: number;
			/** The width of the crop rectangle. */
			width?: number;
			/** The left edge of the crop rectangle. */
			x?: number;
			/** The top edge of the crop rectangle. */
			y?: number;
		} | null;
		/** The biography of the person. */
		description?: string | null;
		/** The display name of the person. Limited to 255 characters. */
		name: string;
		/** The role or title of the person. Limited to 255 characters. */
		role?: string | null;
	};
	'personProfiles.createPersonProfilePicture': {
		/** The ID of the person profile. */
		person_profile_id: number;
	};
	'personProfiles.deletePersonProfile': {
		/** The ID of the person profile. */
		person_profile_id: number;
	};
	'personProfiles.editPersonProfile': {
		/** The ID of the person profile. */
		person_profile_id: number;
		/** The crop rectangle for the avatar, in original-image pixels. Send `null` to clear it. */
		avatar_crop?: {
			/** The height of the crop rectangle. */
			height?: number;
			/** The width of the crop rectangle. */
			width?: number;
			/** The left edge of the crop rectangle. */
			x?: number;
			/** The top edge of the crop rectangle. */
			y?: number;
		} | null;
		/** The biography of the person. */
		description?: string | null;
		/** The display name of the person. Limited to 255 characters. */
		name?: string;
		/** The role or title of the person. Limited to 255 characters. */
		role?: string | null;
	};
	'personProfiles.getPersonProfile': {
		/** The ID of the person profile. */
		person_profile_id: number;
	};
	'personProfiles.getPersonProfilePictures': {
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The ID of the person profile. */
		person_profile_id: number;
	};
	'personProfiles.getPersonProfiles': {
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
	};
	'personProfiles.translatePersonProfileLocalizations': {
		/** The ID of the person profile. */
		person_profile_id: number;
		/** The live event the request comes from. It is translated first, so the cap on events per request never leaves it out. */
		live_event_id?: number;
	};
	'portfolios.addVideoToPortfolio': {
		/** The ID of the portfolio. */
		portfolio_id: number;
		/** The ID of the user. */
		user_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'portfolios.deleteVideoFromPortfolio': {
		/** The ID of the portfolio. */
		portfolio_id: number;
		/** The ID of the user. */
		user_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'portfolios.getPortfolio': {
		/** The ID of the portfolio. */
		portfolio_id: number;
		/** The ID of the user. */
		user_id: number;
	};
	'portfolios.getPortfolioVideo': {
		/** The ID of the portfolio. */
		portfolio_id: number;
		/** The ID of the user. */
		user_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'portfolios.getPortfolioVideos': {
		/** The page that contains the video URI. */
		containing_uri?: string;
		/** The attribute by which to filter the results. Option descriptions: * `embeddable` - Return embeddable videos. */
		filter?: 'embeddable';
		/** Whether to filter the results by embeddable videos (`true`) or non-embeddable videos (`false`). This parameter is required only when **filter** is `embeddable`. */
		filter_embeddable?: boolean;
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The ID of the portfolio. */
		portfolio_id: number;
		sort?:
			| 'alphabetical'
			| 'comments'
			| 'date'
			| 'default'
			| 'likes'
			| 'manual'
			| 'plays';
		/** The ID of the user. */
		user_id: number;
	};
	'portfolios.getPortfolios': {
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The search query to use to filter the results. */
		query?: string;
		/** The way to sort the results. Option descriptions: * `alphabetical` - Sort the results alphabetically. * `date` - Sort the results by creation date. */
		sort?: 'alphabetical' | 'date';
		/** The ID of the user. */
		user_id: number;
	};
	'search.federatedSearchUserItems': {
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The attribute by which to filter the results. Option descriptions: * `video` - Return videos. */
		filter?: 'video';
		filter_privacy?: string;
		/** The inclusive end date of the range. */
		modified_end_date?: string;
		/** The inclusive start date of the range. This value must be earlier than the modified end date. */
		modified_start_date?: string;
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The search query to use to filter the results. */
		query?: string;
		/** A comma-separated list of fields to query over. The default value is `title,description,chapters,tags`. */
		query_fields?: string;
		sort?:
			| 'alphabetical'
			| 'date'
			| 'default'
			| 'duration'
			| 'folder_path'
			| 'last_user_action_event_date';
		/** The ID of the user. */
		user_id: number;
	};
	'showcases.addFolderToShowcases': {
		/** A comma-separated list of showcase URIs. */
		album_uris: string;
		/** The ID of the folder containing videos and events to add. */
		folder_id: number;
		/** The ID of the user. */
		user_id: number;
	};
	'showcases.addVideoToShowcase': {
		/** The ID of the showcase. */
		album_id: number;
		/** The ID of the user. */
		user_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'showcases.copyShowcase': {
		/** The ID of the showcase. */
		album_id: number;
		/** The ID of the user. */
		user_id: number;
		/** The copied showcase name, up to 255 characters. By default, this becomes the source showcase name prefixed with Copy of. */
		name?: string;
	};
	'showcases.createShowcase': {
		/** The ID of the user. */
		user_id: number;
		/** The hexadecimal color code for the color of the player buttons and showcase controls. */
		brand_color?: string;
		/** The description of the showcase. */
		description?: string;
		/** Whether the showcase should be hidden from Vimeo when unlisted. */
		hide_from_vimeo?: boolean;
		/** Whether to hide Vimeo navigation when displaying the showcase. */
		hide_nav?: boolean;
		/** Whether to include the upcoming event in the showcase. */
		hide_upcoming?: boolean;
		/** The type of layout for presenting the showcase. Option descriptions: * `grid` - The videos appear in a grid. * `player` - The videos appear in the player. */
		layout?: 'grid' | 'player';
		/** The name of the showcase. */
		name: string;
		/** The showcase's password. This field is required only when **privacy** is `password`. */
		password?: string;
		privacy?:
			| 'anybody'
			| 'embed_only'
			| 'nobody'
			| 'password'
			| 'team'
			| 'unlisted';
		/** Whether showcase videos use the review mode URL. */
		review_mode?: boolean;
		sort?:
			| 'added_first'
			| 'added_last'
			| 'alphabetical'
			| 'alphabetical_desc'
			| 'arranged'
			| 'comments'
			| 'likes'
			| 'modified_time_asc'
			| 'modified_time_desc'
			| 'newest'
			| 'oldest'
			| 'plays';
		/** The color theme of the showcase. Option descriptions: * `dark` - The showcase uses the dark theme. * `standard` - The showcase uses the standard theme. */
		theme?: 'dark' | 'standard';
	};
	'showcases.createShowcaseCustomThumb': {
		/** The ID of the showcase. */
		album_id: number;
		/** The ID of the user. */
		user_id: number;
	};
	'showcases.createShowcaseLogo': {
		/** The ID of the showcase. */
		album_id: number;
		/** The ID of the user. */
		user_id: number;
	};
	'showcases.deleteShowcase': {
		/** The ID of the showcase. */
		album_id: number;
		/** The ID of the user. */
		user_id: number;
	};
	'showcases.deleteShowcaseCustomThumbnail': {
		/** The ID of the showcase. */
		album_id: number;
		/** The ID of the custom thumbnail. */
		thumbnail_id: number;
		/** The ID of the user. */
		user_id: number;
	};
	'showcases.deleteShowcaseLogo': {
		/** The ID of the showcase. */
		album_id: number;
		/** The ID of the custom logo. */
		logo_id: number;
		/** The ID of the user. */
		user_id: number;
	};
	'showcases.editShowcase': {
		/** The ID of the showcase. */
		album_id: number;
		/** The ID of the user. */
		user_id: number;
		/** The hexadecimal color code for the color of the player buttons and showcase controls. */
		brand_color?: string;
		/** The description of the showcase. */
		description?: string;
		/** The custom domain of the showcase. */
		domain?: string | null;
		/** Whether to hide Vimeo navigation when displaying the showcase. */
		hide_nav?: boolean;
		/** Whether to include the upcoming event in the showcase. */
		hide_upcoming?: boolean;
		/** The type of layout for presenting the showcase. Option descriptions: * `grid` - The videos appear in a grid. * `player` - The videos appear in the player. */
		layout?: 'grid' | 'player';
		/** The name of the showcase. */
		name?: string;
		/** The showcase's password. This field is required only when **privacy** is `password`. */
		password?: string;
		privacy?:
			| 'anybody'
			| 'embed_only'
			| 'nobody'
			| 'password'
			| 'team'
			| 'unlisted';
		/** Whether showcase videos use the review mode URL. */
		review_mode?: boolean;
		sort?:
			| 'added_first'
			| 'added_last'
			| 'alphabetical'
			| 'alphabetical_desc'
			| 'arranged'
			| 'comments'
			| 'likes'
			| 'modified_time_asc'
			| 'modified_time_desc'
			| 'newest'
			| 'oldest'
			| 'plays';
		/** The color theme of the showcase. Option descriptions: * `dark` - The showcase uses the dark theme. * `standard` - The showcase uses the standard theme. */
		theme?: 'dark' | 'standard';
		/** The custom Vimeo URL of the showcase. */
		url?: string | null;
		/** Whether the user has opted for a custom domain for their showcase. */
		use_custom_domain?: boolean;
	};
	'showcases.getAvailableShowcaseVideos': {
		/** The ID of the showcase. */
		album_id: number;
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The search query to use to filter the results. */
		query?: string;
		sort?:
			| 'alphabetical'
			| 'comments'
			| 'date'
			| 'default'
			| 'duration'
			| 'last_user_action_event_date'
			| 'likes'
			| 'modified_time'
			| 'plays';
	};
	'showcases.getAvailableVideoShowcases': {
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The search query to use to filter the results. */
		query?: string;
		sort?: 'alphabetical' | 'date' | 'duration' | 'videos';
		/** The ID of the video. */
		video_id: number;
	};
	'showcases.getShowcase': {
		/** The ID of the showcase. */
		album_id: number;
		/** The ID of the user. */
		user_id: number;
	};
	'showcases.getShowcaseCustomThumbnail': {
		/** The ID of the showcase. */
		album_id: number;
		/** The ID of the custom thumbnail. */
		thumbnail_id: number;
		/** The ID of the user. */
		user_id: number;
	};
	'showcases.getShowcaseCustomThumbs': {
		/** The ID of the showcase. */
		album_id: number;
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The ID of the user. */
		user_id: number;
	};
	'showcases.getShowcaseLogo': {
		/** The ID of the showcase. */
		album_id: number;
		/** The ID of the custom logo. */
		logo_id: number;
		/** The ID of the user. */
		user_id: number;
	};
	'showcases.getShowcaseLogos': {
		/** The ID of the showcase. */
		album_id: number;
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The ID of the user. */
		user_id: number;
	};
	'showcases.getShowcaseVideo': {
		/** The ID of the showcase. */
		album_id: number;
		/** The password of the showcase. */
		password?: string;
		/** The ID of the user. */
		user_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'showcases.getShowcaseVideos': {
		/** The ID of the showcase. */
		album_id: number;
		/** The page containing the video URI. */
		containing_uri?: string;
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The attribute by which to filter the results. Option descriptions: * `embeddable` - Filter the results by the **embeddable** attribute. * `playable` - Filter the results by the **playable** attribute. */
		filter?: 'embeddable' | 'playable';
		/** Whether to filter the results by embeddable videos (`true`) or non-embeddable videos (`false`). This parameter is required only when **filter** is `embeddable`. */
		filter_embeddable?: boolean;
		/** The page number of the results to show. */
		page?: number;
		/** The password of the showcase. */
		password?: string;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The search query to use to filter the results. */
		query?: string;
		sort?:
			| 'alphabetical'
			| 'comments'
			| 'date'
			| 'default'
			| 'duration'
			| 'likes'
			| 'manual'
			| 'modified_time'
			| 'plays';
		/** The ID of the user. */
		user_id: number;
		/** Whether to include private videos in the search. Please note that a separate search service provides this functionality. The service performs a partial text search on the video's name. */
		weak_search?: boolean;
	};
	'showcases.getShowcases': {
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		filter_privacy?: string;
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The search query to use to filter the results. */
		query?: string;
		sort?: 'alphabetical' | 'date' | 'duration' | 'last_modified' | 'videos';
		/** The ID of the user. */
		user_id: number;
	};
	'showcases.removeVideoFromShowcase': {
		/** The ID of the showcase. */
		album_id: number;
		/** The ID of the user. */
		user_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'showcases.replaceShowcaseCustomThumb': {
		/** The ID of the showcase. */
		album_id: number;
		/** The ID of the custom thumbnail. */
		thumbnail_id: number;
		/** The ID of the user. */
		user_id: number;
		/** Whether to make this image the active custom showcase thumbnail. */
		active?: boolean;
	};
	'showcases.replaceShowcaseLogo': {
		/** The ID of the showcase. */
		album_id: number;
		/** The ID of the custom logo. */
		logo_id: number;
		/** The ID of the user. */
		user_id: number;
		/** Whether to make this image the active showcase logo. */
		active?: boolean;
	};
	'showcases.replaceVideosInShowcase': {
		/** The ID of the showcase. */
		album_id: number;
		/** The ID of the user. */
		user_id: number;
		/** A comma-separated list of video URIs corresponding to the videos to add. */
		videos: string;
	};
	'showcases.setVideoAsShowcaseFeatured': {
		/** The ID of the showcase. */
		album_id: number;
		/** The ID of the user. */
		user_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'showcases.setVideoAsShowcaseThumbnail': {
		/** The ID of the showcase. */
		album_id: number;
		/** The ID of the user. */
		user_id: number;
		/** The ID of the video. */
		video_id: number;
		/** The time in seconds of the video frame to use as the thumbnail image. */
		time_code?: number;
	};
	'showcases.updateShowcases': {
		/** A comma-separated list of video or event URIs. */
		album_item_uris: string;
		/** A comma-separated list of showcase URIs. */
		album_uris: string;
		/** The ID of the user. */
		user_id: number;
	};
	'tags.getTag': {
		/** The tag to return. */
		word: string;
	};
	'teams.backfillTeamCustomMetadata': {
		/** The ID of the team owner. */
		user_id: number;
		/** The ID of the custom metadata field to populate. */
		field_id: number;
		/** The value to assign to the field. Must match the field's data type. For `str` fields, the value can be up to 50 characters. */
		field_value: string;
		/** Whether to overwrite values that are already set. When `false` (the default), only videos that don't yet have a value are updated. */
		override_existing?: boolean;
	};
	'teams.getTeamCustomMetadataIncompleteVideos': {
		/** The page number of the results to show. Defaults to `1`. */
		page?: number;
		/** The number of items to show on each page, up to a maximum of `100`. Defaults to `25`. */
		per_page?: number;
		sort?: 'modified_asc' | 'modified_desc' | 'title_asc' | 'title_desc';
		/** The ID of the team owner. */
		user_id: number;
	};
	'teams.getTeamCustomMetadataSettings': {
		/** The ID of the team owner. */
		user_id: number;
	};
	'teams.getTeamInformation': {
		/** The code corresponding to the desired team. This value appears under `TeamUser` > `code`. */
		code: string;
	};
	'teams.getTeamInformationForUsersByUserIdTeamUsersByTeamUserId': {
		/** The ID of the team user. */
		team_user_id: number;
		/** The ID of the team owner. */
		user_id: number;
	};
	'teams.getTeamRoleInformation': {
		/** The ID of the team owner. */
		user_id: number;
	};
	'teams.updateCustomMetadataFieldOptions': {
		/** The ID of the team owner. */
		user_id: number;
		/** The ID of the `select` or `multi-select` custom metadata field to modify. */
		field_id: number;
		/** The list of changes to apply to the field's allowed values. */
		options: Array<{
			/** The replacement value. Required for rename and add; omit (or set to `null`) when deleting. */
			new_value?: string | null;
			/** The existing value the operation targets. Required for rename and delete; omit (or set to `null`) when adding a new value. */
			old_value?: string | null;
		}>;
	};
	'teams.upsertCustomMetadataSettings': {
		/** The ID of the team owner. */
		user_id: number;
		/** The custom metadata fields to create, update, or delete. */
		fields?: Array<{
			/** The value applied by default when a video doesn't specify one. For `str` fields, the default can be up to 50 characters. */
			default_value?: string | null;
			/** When `true`, combined with `id`, deletes the field and all values assigned to it. */
			delete?: boolean;
			/** A short explanation of the field's purpose. Up to 1024 characters. */
			description?: string | null;
			/** The ID of an existing field. Omit to create a new field. */
			id?: number;
			/** Whether videos must have a value for this field. Required when creating a new field. Can only be relaxed (`true` to `false`) after creation, not made stricter. */
			mandatory?: boolean;
			/** The display name of the field. Required when creating a new field. Up to 255 characters. */
			name?: string;
			type?: 'bool' | 'date' | 'int' | 'multi-select' | 'select' | 'str';
			/** The list of allowed values. Required for `select` and `multi-select` fields. */
			values?: Array<VimeoJsonValue> | null;
		}>;
	};
	'users.checkIfUserIsFollowing': {
		/** The ID of the user to follow. */
		follow_user_id: number;
		/** The ID of the user. */
		user_id: number;
	};
	'users.createPicture': {
		/** The ID of the user. */
		user_id: number;
	};
	'users.deleteFromWatchHistory': {
		/** The ID of the video. */
		video_id: number;
	};
	'users.deletePicture': {
		/** The ID of the picture. */
		portraitset_id: number;
		/** The ID of the user. */
		user_id: number;
	};
	'users.deleteWatchHistory': Record<string, never>;
	'users.editPicture': {
		/** The ID of the picture. */
		portraitset_id: number;
		/** The ID of the user. */
		user_id: number;
		/** Whether the picture is the authenticated user's active portrait. */
		active?: boolean;
	};
	'users.editUser': {
		/** The ID of the user. */
		user_id: number;
		/** The user's bio. */
		bio?: string;
		content_filter?: Array<VimeoJsonValue>;
		gender?: 'f' | 'm' | 'n' | 'o';
		/** The user's custom Vimeo URL. */
		link?: string;
		/** The user's location. */
		location?: string;
		/** The user's display name. */
		name?: string;
		/** The default password for all future videos that this user uploads. To use this field, the **videos.privacy.view** field must be `password`. */
		password?: string;
		videos?: {
			rating?:
				| 'drugs'
				| 'language'
				| 'nudity'
				| 'safe'
				| 'unrated'
				| 'violence';
			privacy?: {
				/** Whether the user can add videos to showcases, channels, or groups by default. */
				add?: boolean;
				/** Who can comment on the user's video uploads by default. Option descriptions: * `anybody` - Anyone can comment. * `contacts` - Only the user's contacts can comment. * `nobody` - No one can comment. */
				comments?: 'anybody' | 'contacts' | 'nobody';
				/** Whether the user can download videos. This value becomes the default download setting for all future videos that the user uploads. */
				download?: boolean;
				embed?: 'private' | 'public' | 'whitelist';
				/** An array of the user's default list of valid domains for embedding videos. */
				embed_allowed_domains?: Array<VimeoJsonValue>;
				view?:
					| 'anybody'
					| 'contacts'
					| 'disable'
					| 'nobody'
					| 'password'
					| 'unlisted'
					| 'users';
			};
		};
	};
	'users.followUser': {
		/** The ID of the user to follow. */
		follow_user_id: number;
		/** The ID of the user. */
		user_id: number;
	};
	'users.followUsers': {
		/** The ID of the user. */
		user_id: number;
		/** An array of user IDs for the authenticated user to follow. */
		users: Array<VimeoJsonValue>;
	};
	'users.getFeed': {
		offset?: string;
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		type?:
			| 'appears'
			| 'category_featured'
			| 'channel'
			| 'facebook_feed'
			| 'following'
			| 'group'
			| 'likes'
			| 'ondemand_publish'
			| 'share'
			| 'tagged_with'
			| 'twitter_timeline'
			| 'uploads';
		/** The ID of the user. */
		user_id: number;
	};
	'users.getFollowers': {
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The search query to use to filter the results. */
		query?: string;
		/** The way to sort the results. Option descriptions: * `alphabetical` - Sort the results alphabetically. * `date` - Sort the results by date followed. */
		sort?: 'alphabetical' | 'date';
		/** The ID of the user. */
		user_id: number;
	};
	'users.getPicture': {
		/** The ID of the picture. */
		portraitset_id: number;
		/** The ID of the user. */
		user_id: number;
	};
	'users.getPictures': {
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The ID of the user. */
		user_id: number;
	};
	'users.getUser': {
		/** The ID of the user. */
		user_id: number;
	};
	'users.getUserFollowing': {
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The attribute by which to filter the results. Option descriptions: * `online` - Return users who are currently online. */
		filter?: 'online';
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The search query to use to filter the results. */
		query?: string;
		/** The way to sort the results. Option descriptions: * `alphabetical` - Sort the results alphabetically. * `date` - Sort the results by date followed. */
		sort?: 'alphabetical' | 'date';
		/** The ID of the user. */
		user_id: number;
	};
	'users.getWatchHistory': {
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
	};
	'users.searchUsers': {
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The search query to use to filter the results. */
		query?: string;
		sort?: 'alphabetical' | 'date' | 'followers' | 'relevant' | 'videos';
	};
	'users.unfollowUser': {
		/** The ID of the user to unfollow. */
		follow_user_id: number;
		/** The ID of the user. */
		user_id: number;
	};
	'videos.addOrRemoveMultipleAlbums': {
		/** The ID of the video. */
		video_id: number;
		add?: Array<{
			/** The showcase URI to add the video to. */
			uri?: string;
		}>;
		remove?: Array<{
			/** The showcase URI to remove the video from. */
			uri?: string;
		}>;
	};
	'videos.addVideoCredit': {
		/** The ID of the video. */
		video_id: number;
		/** The email address of the credited person. */
		email: string;
		/** The name of the credited person. */
		name: string;
		/** The role of the credited person. */
		role: string;
		/** The Vimeo URI of the credited person. */
		user_uri: string;
	};
	'videos.addVideoPrivacyDomain': {
		/** The domain name. */
		domain: string;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.addVideoPrivacyUser': {
		/** The ID of the user. */
		user_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.addVideoPrivacyUsers': {
		/** The ID of the video. */
		video_id: number;
	};
	'videos.addVideoTag': {
		/** The ID of the video. */
		video_id: number;
		/** The tag word. */
		word: string;
	};
	'videos.addVideoTags': {
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.askAiQuestion': {
		/** The ID of the video. */
		video_id: number;
		/** The language the answer, related questions and relevant quotes should be written in, as a BCP-47 code or English name (e.g. `ja`, `ja-JP`, `Japanese`). Defaults to the language of the question. */
		language?: string;
		/** The question to ask about the video content. Maximum 500 characters. */
		question?: string;
	};
	'videos.availableUsers': {
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The search query to use to filter the results. */
		query?: string;
		/** The way to sort the results. Option descriptions: * `alphabetical` - Sort the results alphabetically. * `date` - Sort the results by date followed. */
		sort?: 'alphabetical' | 'date';
		/** The ID of the video. */
		video_id: number;
	};
	'videos.checkIfUserOwnsVideo': {
		/** The ID of the user. */
		user_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.checkVideoForTag': {
		/** The ID of the video. */
		video_id: number;
		/** The tag word. */
		word: string;
	};
	'videos.clipTrim': {
		/** The ID of the video. */
		video_id: number;
		/** The end position in seconds of the trim in the video. */
		trim_end?: string;
		/** The start position in seconds of the trim in the video. */
		trim_start?: string;
	};
	'videos.copyVideo': {
		/** The ID of the user. */
		user_id: number;
		/** The ID of the video. */
		video_id: number;
		/** The copied video name, up to 128 characters. By default, this becomes the source video name prefixed with Copy of. */
		name?: string;
	};
	'videos.createAnimatedThumbset': {
		/** The ID of the video. */
		video_id: number;
		/** The duration of the animation in seconds. The maximum value is 6. */
		duration: number;
		/** The time in seconds corresponding to the start of the animation in the video. The default value is 0. */
		start_time?: number;
	};
	'videos.createAudioTrack': {
		/** The ID of the video version. */
		version_id: number;
		/** The ID of the video. */
		video_id: number;
		/** Whether the audio track is enabled. */
		active?: boolean;
		/** The language of the audio track. For a full list of supported languages, use the [`/languages?filter=audiotracks`](https://developer.vimeo.com/api/reference/videos#get_languages) method. */
		language_code?: string;
		provenance?:
			| 'ai_generated'
			| 'user_uploaded'
			| 'user_uploaded_and_ai_generated';
		/** The type of audio track. Option descriptions: * `commentary` - The audio track is the commentary type. * `descriptive` - The audio track is the descriptive type. * `main` - The audio track is the main type. */
		type?: 'commentary' | 'descriptive' | 'main';
		upload?: {
			approach: 'post' | 'pull' | 'tus';
			/** The public URL at which the video is hosted. The URL must be valid for at least 24 hours. Use this parameter when **approach** is `pull`. */
			link?: string;
			/** The app's redirect URL. Use this parameter when **approach** is `post`. */
			redirect_url?: string;
			/** The size in bytes of the asset to upload. The maximum value of this field is `322122547200`, which corresponds to 300 GB. */
			size?: string;
		};
	};
	'videos.createChapter': {
		/** The ID of the video. */
		video_id: number;
		/** The URI of the chapter's active thumbnail. */
		active_thumbnail_uri?: string;
		/** An array of URIs of the thumbnails associated with the video chapter. */
		thumbnail_uris?: Array<VimeoJsonValue>;
		/** The timecode of the chapter in seconds from the start of the video. */
		timecode?: number | null;
		/** The title of the chapter. */
		title?: string | null;
	};
	'videos.createChapterThumbnailOrUploadLink': {
		/** The ID of the chapter. */
		chapter_id: number;
		/** The ID of the video. */
		video_id: number;
		/** The timecode, given in seconds from the start of the video, indicating when the thumbnail should be generated from the video. */
		timecode?: number;
	};
	'videos.createComment': {
		/** The ID of the video. */
		video_id: number;
		/** The rich comment in JSON stringified form. Either this field or the **text** field is required. */
		richtext?: string;
		/** The comment as plain text. Either this field or the **richtext** field is required. */
		text?: string;
	};
	'videos.createCommentReply': {
		/** The ID of the comment. */
		comment_id: number;
		/** The ID of the video. */
		video_id: number;
		/** The rich comment in JSON stringified form. */
		richtext?: string;
		/** The reply to the comment. */
		text: string;
	};
	'videos.createTextTrack': {
		/** The ID of the video. */
		video_id: number;
		/** Whether the current text track is the *active text track,* or the one that appears in the player. Only one text track per language and type can be active. */
		active?: boolean;
		/** Whether the text track was uploaded automatically by the Seshat audio annotation management platform. */
		is_auto_generated?: boolean;
		/** Whether the text track was uploaded by the Seshat audio annotation management platform after the user edited their transcript. */
		is_edited?: boolean;
		/** The language of the text track. For a full list of supported languages, use the [`/languages?filter=texttracks`](https://developer.vimeo.com/api/reference/videos#get_languages) endpoint. */
		language: string;
		/** The name of the text track. */
		name: string;
		type: 'captions' | 'chapters' | 'descriptions' | 'metadata' | 'subtitles';
	};
	'videos.createUnsavedChapterThumbnailOrUploadLink': {
		/** The ID of the video. */
		video_id: number;
		/** The timecode, given in seconds from the start of the video, indicating when the thumbnail should be generated from the video. */
		timecode?: number;
	};
	'videos.createVideoThumbnail': {
		/** The ID of the video. */
		video_id: number;
		/** Whether the image created by the **time** field should be the default thumbnail for the video. */
		active?: boolean;
		/** The time offset in seconds from which to create the thumbnail. */
		time?: number;
	};
	'videos.createVideoVersion': {
		/** The ID of the video. */
		video_id: number;
		/** The name of the version. */
		file_name: string;
		upload?: {
			/** The approach by which to upload the version. Option descriptions: * `post` - Use the POST approach. * `pull` - Use the pull approach. * `tus` - Use the tus approach. */
			approach: 'post' | 'pull' | 'tus';
			/** The public URL from which to download the version when **upload.approach** is `pull`. This URL must be valid for at least 24 hours. */
			link?: string;
			/** The app's redirect URL when **upload.approach** is `post`. */
			redirect_url?: string;
			/** The upload size of the version. */
			size?: string;
		};
	};
	'videos.deleteAnimatedThumbset': {
		/** The UUID of the set of animated thumbnails. */
		picture_id: string;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.deleteAudioTrack': {
		/** The ID of the audio track. */
		audiotrack_id: string;
		/** The ID of the video version. */
		version_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.deleteChapter': {
		/** The ID of the chapter. */
		chapter_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.deleteChapterThumbnail': {
		/** The ID of the chapter. */
		chapter_id: number;
		/** The unique ID of the thumbnail. */
		uid: string;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.deleteComment': {
		/** The ID of the comment. */
		comment_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.deleteFragments': {
		/** The ID of the video. */
		video_id: number;
	};
	'videos.deleteTextTrack': {
		/** The ID of the text track. */
		texttrack_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.deleteVideo': {
		/** The ID of the video. */
		video_id: number;
		/** When true, the video is placed in the Recently Deleted purgatory bucket (30-day retention). When false or omitted, legacy user-delete purgatory applies. */
		send_to_recently_deleted?: boolean;
	};
	'videos.deleteVideoCredit': {
		/** The ID of the credit. */
		credit_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.deleteVideoPrivacyDomain': {
		/** The domain name. */
		domain: string;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.deleteVideoPrivacyUser': {
		/** The ID of the user. */
		user_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.deleteVideoTag': {
		/** The ID of the video. */
		video_id: number;
		/** The tag word. */
		word: string;
	};
	'videos.deleteVideoThumbnail': {
		/** The ID of the thumbnail. */
		picture_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.deleteVideoVersion': {
		/** Whether to revert the in-progress replacement version and repair the video's playback state. */
		revert?: boolean;
		/** The ID of the video version. */
		version_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.deleteVideos': {
		/** A comma-separated list of the video URIs to delete. */
		uris: string;
		/** The ID of the user. */
		user_id: number;
		/** When true, deleted videos use the Recently Deleted purgatory bucket (30-day retention). */
		send_to_recently_deleted?: boolean;
	};
	'videos.editAiTexttrack': {
		/** The ID of the text track. */
		texttrack_id: number;
		/** The ID of the video. */
		video_id: number;
		/** The segments to edit. */
		segments?: Array<{
			/** The end time in milliseconds. Must be non-negative. Cannot overlap with the next segment's start time. */
			end_time?: number;
			/** The segment UUID. */
			id?: string;
			/** The start time in milliseconds. Must be non-negative and less than `end_time`. Cannot overlap with the previous segment's end time. */
			start_time?: number;
			/** The updated text for the segment. Required for text edits; omit for timestamp-only changes. */
			text?: string;
		}>;
	};
	'videos.editAudioTrack': {
		/** The ID of the audio track. */
		audiotrack_id: string;
		/** The ID of the video version. */
		version_id: number;
		/** The ID of the video. */
		video_id: number;
		/** Whether the audio track is enabled. */
		active?: boolean;
		/** The language of the audio track. For a full list of supported languages, use the [`/languages?filter=audiotracks`](https://developer.vimeo.com/api/reference/videos#get_languages) method. */
		language_code?: string;
		provenance?:
			| 'ai_generated'
			| 'user_uploaded'
			| 'user_uploaded_and_ai_generated';
		/** The type of audio track. Option descriptions: * `commentary` - The audio track is the commentary type. * `descriptive` - The audio track is the descriptive type. * `main` - The audio track is the main type. */
		type?: 'commentary' | 'descriptive' | 'main';
	};
	'videos.editChapter': {
		/** The ID of the chapter. */
		chapter_id: number;
		/** The ID of the video. */
		video_id: number;
		/** The URI of the chapter's active thumbnail. */
		active_thumbnail_uri?: string;
		/** The timecode of the chapter in seconds from the start of the video. */
		timecode?: number | null;
		/** The title of the chapter. */
		title?: string | null;
	};
	'videos.editComment': {
		/** The ID of the comment. */
		comment_id: number;
		/** The ID of the video. */
		video_id: number;
		/** The rich comment in JSON stringified form. Either this field or the **text** field is required. */
		richtext?: string;
		/** The comment as plain text. Either this field or the **richtext** field is required. */
		text?: string;
	};
	'videos.editTextTrack': {
		/** The ID of the text track. */
		texttrack_id: number;
		/** The ID of the video. */
		video_id: number;
		/** Whether the current text track is the *active text track,* or the one that appears in the player. Only one text track per language and per type can be active. */
		active?: boolean;
		/** The language of the text track. For a full list of supported languages, use the [`/languages?filter=texttracks`](https://developer.vimeo.com/api/reference/videos#get_languages) endpoint. */
		language?: string;
		/** The name of the text track. */
		name?: string;
		type?: 'captions' | 'chapters' | 'descriptions' | 'metadata' | 'subtitles';
	};
	'videos.editVideo': {
		/** The ID of the video. */
		video_id: number;
		/** A list of values describing the content in this video. For a full list of values, use the [`/contentratings`](https://developer.vimeo.com/api/reference/videos#get_content_ratings) endpoint. */
		content_rating?: Array<VimeoJsonValue>;
		/** The custom link of the video. This link doesn't include the base URL and the username or user ID of the video's owner. */
		custom_url?: string;
		/** The description of the video. This field can hold a maximum of 5000 characters. */
		description?: string;
		/** The complete list of domains the video can be embedded on. This field overwrites existing domains and requires that **privacy_embed** have the value `whitelist`. */
		embed_domains?: Array<VimeoJsonValue>;
		/** A list of domains intended to be added to an existing set of domains. This field requires that **privacy_embed** have the value `whitelist`. */
		embed_domains_add?: Array<VimeoJsonValue>;
		/** A list of domains intended to be removed from an existing set of domains. This field requires that **privacy_embed** have the value `whitelist`. */
		embed_domains_delete?: Array<VimeoJsonValue>;
		/** Whether to hide the video from everyone except the video's owner. When the value is `true`, unlisted video links work only for the video's owner. */
		hide_from_vimeo?: boolean;
		license?:
			| 'by'
			| 'by-nc'
			| 'by-nc-nd'
			| 'by-nc-sa'
			| 'by-nd'
			| 'by-sa'
			| 'cc0';
		/** The video's default language. For a full list of supported languages, use the [`/languages?filter=texttracks`](https://developer.vimeo.com/api/reference/videos#get_languages) endpoint. */
		locale?: string;
		/** The title of the video. This field can hold a maximum of 128 characters. */
		name?: string;
		/** The password. When you set **privacy.view** to `password`, you must provide the password as an additional parameter. This field can hold a maximum of 32 characters. */
		password?: string;
		embed?: {
			/** Whether AirPlay is enabled in the embeddable player. */
			airplay?: boolean;
			/** Whether multiple audio tracks can appear in the embeddable player. */
			audio_tracks?: boolean;
			/** A collection of cards associated with the selected video. */
			cards?: Array<{
				/** The number of seconds for which the card appears. */
				display_time?: number;
				/** The title of the card. */
				headline?: string;
				/** The UUID of the card. */
				id?: string;
				/** The URL of the thumbnail for the card. */
				image_url?: string;
				/** The description of the card. */
				teaser?: string;
				/** The playback timestamp, given in seconds, when the card appears. */
				timecode?: number;
				/** The URL of the card. */
				url?: string;
			}>;
			/** Whether clicking the closed-captions button reveals the caption-language menu in the embeddable player. */
			cc_track_menu?: boolean;
			/** Whether chapters are enabled in the embeddable player. */
			chapters?: boolean;
			/** Whether the Chromecast button appears in the embeddable player. */
			chromecast?: boolean;
			/** Whether closed captions are enabled in the embeddable player. */
			closed_captions?: boolean;
			/** The main color of the embeddable player. */
			color?: string;
			/** Whether the right-click context menu appears in the embeddable player. */
			context_menu?: boolean;
			/** An object representing the play button's settings. */
			play_button?: {
				position?: 'auto' | 'bottom' | 'center';
			};
			/** Whether to show the playbar on the embeddable player. */
			playbar?: boolean;
			/** Whether to show the quality selector in the embeddable player. */
			quality_selector?: boolean;
			/** A collection of sentiment widget configurations for the video. */
			sentiment_widgets?: Array<{
				/** The playback position in seconds when the widget disappears. */
				end_time?: number;
				/** The headline text shown above the widget. */
				headline?: string;
				/** The unique identifier of the sentiment widget. */
				id?: string;
				/** The playback position in seconds when the widget appears. */
				start_time?: number;
				/** The widget variant. Option descriptions: * `ranking` - The widget shows a ranking of options. * `thumbs` - The widget shows thumbs up/down buttons. */
				type?: 'ranking' | 'thumbs';
			}>;
			/** Whether users can skip forward in the embeddable player. */
			skipping_forward?: boolean;
			/** Whether the transcript controls appear in the embeddable player. */
			transcript?: boolean;
			/** Whether to show the volume selector on the embeddable player. */
			volume?: boolean;
			buttons?: {
				/** Whether to show the button for embeds on the embeddable player. */
				embed?: boolean;
				/** Whether to show the button for fullscreen mode on the embeddable player. */
				fullscreen?: boolean;
				/** Whether to show the button for HD video on the embeddable player. */
				hd?: boolean;
				/** Whether to show the button for likes on the embeddable player. */
				like?: boolean;
				/** Whether to show the button for scaling on the embeddable player in fullscreen mode. */
				scaling?: boolean;
				/** Whether to show the button for shares on the embeddable player. */
				share?: boolean;
				/** Whether to show the button for watching later on the embeddable player. */
				watchlater?: boolean;
			};
			end_screen?: {
				type?: 'empty' | 'loop' | 'share' | 'thumbnail';
			};
			logos?: {
				/** Whether to show the Vimeo logo on the embeddable player. */
				vimeo?: boolean;
				custom?: {
					/** Whether to show the active custom logo on the embeddable player. */
					active?: boolean;
					/** The ID of the custom logo that will show on the emeddable player. */
					id?: number | null;
					/** The URL that loads when the user clicks the custom logo. */
					link?: string | null;
					/** Whether the custom logo is always visible on the embeddable player (`true`) or whether the logo appears and disappears with the rest of the UI (`false`). */
					sticky?: boolean;
				};
			};
			title?: {
				/** How to handle the video title in the title bar of the embeddable player. Option descriptions: * `hide` - Hide the video title. * `show` - Show the video title. * `user` - Enable the user to decide. */
				name?: 'hide' | 'show' | 'user';
				/** How to handle the owner information in the title bar of the embeddable player. Option descriptions: * `hide` - Hide the owner info. * `show` - Show the owner info. * `user` - Enable the user to decide. */
				owner?: 'hide' | 'show' | 'user';
				/** How to handle the owner portrait in the title bar of the embeddable player. Option descriptions: * `hide` - Hide the portrait. * `show` - Show the portrait. * `user` - Enable the user to decide. */
				portrait?: 'hide' | 'show' | 'user';
			};
		};
		privacy?: {
			/** Whether a user can add the video to a showcase, channel, or group. */
			add?: boolean;
			comments?: 'anybody' | 'contacts' | 'nobody';
			/** Whether a user can download the video. This field isn't available to Vimeo Free members. */
			download?: boolean;
			embed?: 'private' | 'public' | 'whitelist';
			view?:
				| 'anybody'
				| 'contacts'
				| 'disable'
				| 'nobody'
				| 'password'
				| 'team'
				| 'unlisted'
				| 'users';
		};
		review_page?: {
			/** Whether to enable video review. */
			active?: boolean;
		};
		spatial?: {
			/** An array representing the 360 director timeline. */
			director_timeline?: Array<{
				/** The 360 director timeline pitch. This value must be between −90 and 90, and you must specify it only when **spatial.director_timeline** is defined. */
				pitch: number;
				/** The 360 director timeline roll. */
				roll?: number;
				/** The 360 director timeline time code. This paramater is required only when **spatial.director_timeline** is defined. */
				time_code: number;
				/** The 360 director timeline yaw. This value must be between 0 and 360, and you must specify it only when **spatial.director_timeline** is defined. */
				yaw: number;
			}>;
			/** The 360 field of view. This value must be between 30 and 90. The default is 50. */
			field_of_view?: number;
			projection?:
				| 'cubical'
				| 'cylindrical'
				| 'dome'
				| 'equirectangular'
				| 'pyramid';
			/** The 360 spatial stereo format. Option descriptions: * `left-right` - Use left-right stereo. * `mono` - Use monaural audio. * `top-bottom` - Use top-bottom stereo. */
			stereo_format?: 'left-right' | 'mono' | 'top-bottom';
		};
	};
	'videos.editVideoCredit': {
		/** The ID of the credit. */
		credit_id: number;
		/** The ID of the video. */
		video_id: number;
		/** The name of the credited person. */
		name?: string;
		/** The role of the credited person. */
		role?: string;
	};
	'videos.editVideoThumbnail': {
		/** The ID of the thumbnail. */
		picture_id: number;
		/** The ID of the video. */
		video_id: number;
		/** Whether this thumbnail is the default. */
		active?: boolean;
	};
	'videos.editVideoVersion': {
		/** The ID of the video version. */
		version_id: number;
		/** The ID of the video. */
		video_id: number;
		/** A description of the video version. This description can make use of the full unicode character set. */
		description?: string;
		/** Whether the video version is active. */
		is_current?: boolean;
	};
	'videos.getAiLanguages': {
		dubbing_api_version?: 'v1' | 'v2';
		type?: 'dubbing' | 'subtitling' | 'transcription';
	};
	'videos.getAiMetadata': {
		/** The ID of the video. */
		video_id: number;
	};
	'videos.getAiQuestions': {
		/** The language for suggested questions. Defaults to `en`. Available: `en`, `fr`, `es`, `de`, `it`, `pt`, `ja`, `ko`. */
		language?: string;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.getAiTranscribeStatus': {
		/** The ID of the video. */
		video_id: number;
	};
	'videos.getAiTranslateDubbingStatus': {
		/** Filter results to a specific target language code. When omitted, all dubbing jobs are returned. */
		language?: string;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.getAiTranslateSubtitlesStatus': {
		/** Filter results to a specific target language code. When omitted, all subtitle translation jobs are returned. */
		language?: string;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.getAllAnimatedThumbset': {
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.getAnimatedThumbset': {
		/** The UUID of the set of animated thumbnails. */
		picture_id: string;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.getAnimatedThumbsetStatus': {
		/** The UUID of the set of animated thumbnails. */
		picture_id: string;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.getAppearances': {
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The attribute by which to filter the results. Option descriptions: * `embeddable` - Return embeddable videos. */
		filter?: 'embeddable';
		/** Whether to filter the results by embeddable videos (`true`) or non-embeddable videos (`false`). This parameter is required only when **filter** is `embeddable`. */
		filter_embeddable?: boolean;
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The search query to use to filter the results. */
		query?: string;
		sort?:
			| 'alphabetical'
			| 'comments'
			| 'date'
			| 'duration'
			| 'likes'
			| 'plays';
		/** The ID of the user. */
		user_id: number;
	};
	'videos.getAudioTrack': {
		/** The ID of the audio track. */
		audiotrack_id: string;
		/** The ID of the video version. */
		version_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.getAudioTracks': {
		/** The ID of the video version. */
		version_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.getAudiotrackDownloads': {
		/** The ID of the video version. */
		version_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.getCcLicenses': {
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
	};
	'videos.getChapter': {
		/** The ID of the chapter. */
		chapter_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.getChapterThumbnail': {
		/** The ID of the chapter. */
		chapter_id: number;
		/** The ID of the video. */
		video_id: number;
		/** The unique ID of the thumbnail. */
		uid: string;
	};
	'videos.getChapterThumbnails': {
		/** The ID of the chapter. */
		chapter_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.getChapters': {
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.getComment': {
		/** The ID of the comment. */
		comment_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.getCommentReplies': {
		/** The ID of the comment. */
		comment_id: number;
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.getComments': {
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.getContentRatings': Record<string, never>;
	'videos.getFragments': {
		/** The ID of the video. */
		video_id: number;
	};
	'videos.getLanguages': {
		/** The attribute by which to filter the results. Option descriptions: * `audiotracks` - Return languages that can be used for audio tracks. * `texttracks` - Return languages that can be used for text tracks. */
		filter?: 'audiotracks' | 'texttracks';
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
	};
	'videos.getRelatedVideos': {
		/** The attribute by which to filter the results. Option descriptions: * `related` - Return related videos. */
		filter?: 'related';
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.getReportReasons': {
		content_type: 'comment' | 'file' | 'user' | 'video';
	};
	'videos.getTextTrack': {
		/** The ID of the text track. */
		texttrack_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.getTextTracks': {
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.getTranscript': {
		/** The ID of the text track. */
		texttrack_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.getTranscriptMetadata': {
		/** The UUID of the video container. */
		container_uuid: string;
		/** The ID of the text track. */
		texttrack_id: number;
	};
	'videos.getUnsavedChapterThumbnail': {
		/** The ID of the video. */
		video_id: number;
		/** The unique ID of the thumbnail. */
		uid: string;
	};
	'videos.getVersionThumbnail': {
		/** The ID of the version. */
		version_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.getVideo': {
		/** Whether to return timestamps in the description as links. */
		time_links?: boolean;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.getVideoAlbums': {
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.getVideoCredit': {
		/** The ID of the credit. */
		credit_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.getVideoCredits': {
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The search query to use to filter the results. */
		query?: string;
		/** The way to sort the results. Option descriptions: * `alphabetical` - Sort the results alphabetically. * `date` - Sort the results by date. */
		sort?: 'alphabetical' | 'date';
		/** The ID of the video. */
		video_id: number;
	};
	'videos.getVideoPrivacyDomains': {
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The way to sort the results. Option descriptions: * `default` - Sort the results by the video's allowlist ID. */
		sort?: 'default';
		/** The ID of the video. */
		video_id: number;
	};
	'videos.getVideoPrivacyUsers': {
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.getVideoReportingReasons': Record<string, never>;
	'videos.getVideoTags': {
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.getVideoThumbnail': {
		/** The ID of the thumbnail. */
		picture_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.getVideoThumbnails': {
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.getVideoVersion': {
		/** The ID of the video version. */
		version_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.getVideoVersions': {
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The ID of the video. */
		video_id: number;
	};
	'videos.getVideos': {
		/** The page that contains the video URI. The field is available only when not paired with **query**. */
		containing_uri?: string;
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		filter?:
			| 'app_only'
			| 'cold_privacy'
			| 'cold_storage'
			| 'embeddable'
			| 'featured'
			| 'live'
			| 'no_placeholder'
			| 'nolive'
			| 'playable'
			| 'screen_recorded';
		filter_custom_metadata?: string;
		/** Whether to filter the results by embeddable videos (`true`) or non-embeddable videos (`false`). This parameter is required only when **filter** is `embeddable`. */
		filter_embeddable?: boolean;
		/** Whether to filter the results by playable videos (`true`) or non-playable videos (`false`). */
		filter_playable?: boolean;
		/** Whether to filter the results by screen-recorded videos (`true`) or non-screen-recorded videos (`false`). */
		filter_screen_recorded?: boolean;
		/** A comma-separated list of tags to filter on. All results must include at least one of these tags. */
		filter_tag?: string;
		/** A comma-separated list of tags to filter on. All results must include all of these tags. */
		filter_tag_all_of?: string;
		/** A comma-separated list of tags to exclude. All results must exclude all of these tags. */
		filter_tag_exclude?: string;
		/** The ID of the team member or team owner uploader to filter for. */
		filter_uploader?: number;
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The search query to use to filter the results. */
		query?: string;
		query_fields?: 'chapters' | 'description' | 'tags' | 'title';
		sort?:
			| 'alphabetical'
			| 'date'
			| 'default'
			| 'duration'
			| 'last_user_action_event_date'
			| 'likes'
			| 'modified_time'
			| 'plays';
		/** The ID of the user. */
		user_id: number;
	};
	'videos.getVideosWithTag': {
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The way to sort the results. Option descriptions: * `created_time` - Sort the results by creation time. * `duration` - Sort the results by duration. * `name` - Sort the results by name. */
		sort?: 'created_time' | 'duration' | 'name';
		/** The tag word. */
		word: string;
	};
	'videos.putFragments': {
		/** The ID of the video. */
		video_id: number;
	};
	'videos.searchVideos': {
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		filter?:
			| 'CC'
			| 'CC-BY'
			| 'CC-BY-NC'
			| 'CC-BY-NC-ND'
			| 'CC-BY-NC-SA'
			| 'CC-BY-ND'
			| 'CC-BY-SA'
			| 'CC0'
			| 'categories'
			| 'duration'
			| 'in-progress'
			| 'minimum_likes'
			| 'trending'
			| 'upload_date';
		/** A comma-separated list of video URLs to find. Querying, filtering, and sorting aren't supported when using this field. */
		links?: string;
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The search query. */
		query?: string;
		sort?:
			| 'alphabetical'
			| 'comments'
			| 'date'
			| 'duration'
			| 'likes'
			| 'plays'
			| 'relevant';
		/** A comma-separated list of video URIs to find. Querying, filtering, and sorting aren't supported when using this field. */
		uris?: string;
	};
	'videos.setChapterThumbnailActive': {
		/** The ID of the chapter. */
		chapter_id: number;
		/** The ID of the video. */
		video_id: number;
		/** The unique ID of the thumbnail. */
		uid: string;
		/** Whether to set the chapter thumbnail as active. */
		active?: boolean;
	};
	'videos.startAiTranscribe': {
		/** The ID of the video. */
		video_id: number;
		language?: string;
	};
	'videos.startAiTranslateDubbing': {
		/** The ID of the video. */
		video_id: number;
		accent?: string;
		dubbing_api_version?: 'v1' | 'v2';
		language?: string;
	};
	'videos.startAiTranslateSubtitles': {
		/** The ID of the video. */
		video_id: number;
		/** The target language for translation as a language code. Use the [`/videos/ai/languages?type=subtitling`](#get_ai_languages) endpoint for a list of supported languages. */
		language?: string;
		/** The ID of the text track to use as the translation source. When omitted, the system uses the video's primary transcript. Use `GET /videos/{video_id}/texttracks` to list available text tracks. */
		texttrack_id?: number;
	};
	'videos.updateVideoCustomMetadata': {
		/** The ID of the video. */
		video_id: number;
		/** The custom metadata values to apply to the video. */
		fields?: Array<{
			/** The ID of the custom metadata field, as returned by `GET /teams/{user_id}/custom_metadata`. */
			field_id?: number;
			/** The value to assign to the field. Send `null` to clear an existing value. For `str` fields, the value can be up to 50 characters; other types have their own format constraints (see the description above). */
			field_value?: string | null;
		}>;
	};
	'videos.uploadVideo': {
		/** The ID of the user. */
		user_id: number;
		/** A list of values describing the content in this video. For a full list of values, use the [`/contentratings`](https://developer.vimeo.com/api/reference/videos#get_content_ratings) endpoint. */
		content_rating?: Array<VimeoJsonValue>;
		/** The description of the video. */
		description?: string;
		/** The complete list of domains the video can be embedded on. This field requires that **privacy_embed** have the value `whitelist`. */
		embed_domains?: Array<VimeoJsonValue>;
		/** The URI of the folder to which the video is uploaded. */
		folder_uri?: string;
		/** Whether to hide the video from everyone except the video's owner. When the value is `true`, unlisted video links work only for the video's owner. */
		hide_from_vimeo?: boolean;
		license?:
			| 'by'
			| 'by-nc'
			| 'by-nc-nd'
			| 'by-nc-sa'
			| 'by-nd'
			| 'by-sa'
			| 'cc0';
		/** The video's default language. For a full list of supported languages, use the [`/languages?filter=texttracks`](https://developer.vimeo.com/api/reference/videos#get_languages) endpoint. */
		locale?: string;
		/** The title of the video. */
		name?: string;
		/** The password. This field is required when **privacy.view** is `password`. */
		password?: string;
		embed?: {
			/** The main color of the embeddable player. */
			color?: string;
			/** Whether to show the playbar on the embeddable player. */
			playbar?: boolean;
			/** Whether to show the volume selector on the embeddable player. */
			volume?: boolean;
			buttons?: {
				/** Whether to show the button for embeds on the embeddable player. */
				embed?: boolean;
				/** Whether to show the button for fullscreen mode on the embeddable player. */
				fullscreen?: boolean;
				/** Whether to show the button for HD videos on the embeddable player. */
				hd?: boolean;
				/** Whether to show the button for likes on the embeddable player. */
				like?: boolean;
				/** Whether to show the button for scaling on the embeddable player in fullscreen mode. */
				scaling?: boolean;
				/** Whether to show the button for shares on the embeddable player. */
				share?: boolean;
				/** Whether to show the button for watching later on the embeddable player. */
				watchlater?: boolean;
			};
			end_screen?: {
				type?: 'empty' | 'loop' | 'share' | 'thumbnail';
			};
			logos?: {
				/** Whether to show the Vimeo logo on the embeddable player. */
				vimeo?: boolean;
				custom?: {
					/** Whether to show the active custom logo on the embeddable player. */
					active?: boolean;
					/** The URL that loads when the user clicks the custom logo. */
					link?: string;
					/** Whether the custom logo is always visible on the embeddable player (`true`) or whether the logo appears and disappears with the rest of the UI (`false`). */
					sticky?: boolean;
				};
			};
			title?: {
				/** How to handle the video title in the title bar of the embeddable player. Option descriptions: * `hide` - Hide the video title. * `show` - Show the video title. * `user` - Enable the user to decide. */
				name?: 'hide' | 'show' | 'user';
				/** How to handle the owner information in the title bar of the embeddable player. Option descriptions: * `hide` - Hide the owner info. * `show` - Show the owner info. * `user` - Enable the user to decide. */
				owner?: 'hide' | 'show' | 'user';
				/** How to handle the owner portrait in the title bar of the embeddable player. Option descriptions: * `hide` - Hide the portrait. * `show` - Show the portrait. * `user` - Enable the user to decide. */
				portrait?: 'hide' | 'show' | 'user';
			};
		};
		privacy?: {
			/** Whether a user can add the video to a showcase, channel, or group. */
			add?: boolean;
			comments?: 'anybody' | 'contacts' | 'nobody';
			/** Whether a user can download the video. This field isn't available to Vimeo Free members. */
			download?: boolean;
			embed?: 'private' | 'public' | 'whitelist';
			view?:
				| 'anybody'
				| 'contacts'
				| 'disable'
				| 'nobody'
				| 'password'
				| 'team'
				| 'unlisted'
				| 'users';
		};
		review_page?: {
			/** Whether to enable video review. */
			active?: boolean;
		};
		spatial?: {
			/** An array representing the 360 director timeline. */
			director_timeline?: Array<{
				/** The 360 director timeline pitch. This value must be between `−90` and `90`, and it's required only when **spatial.director_timeline** is defined. */
				pitch: number;
				/** The 360 director timeline roll. */
				roll?: number;
				/** The 360 director timeline time code. This field is required only when **spatial.director_timeline** is defined. */
				time_code: number;
				/** The 360 director timeline yaw. This value must be between `0` and `360`, and it's required only when **spatial.director_timeline** is defined. */
				yaw: number;
			}>;
			/** The 360 field of view. This value must be between `30` and `90`; the default value is `50`. */
			field_of_view?: number;
			projection?:
				| 'cubical'
				| 'cylindrical'
				| 'dome'
				| 'equirectangular'
				| 'pyramid';
			/** The 360 spatial stereo format. Option descriptions: * `left-right` - Use left-right stereo. * `mono` - Use monaural audio. * `top-bottom` - Use top-bottom stereo. */
			stereo_format?: 'left-right' | 'mono' | 'top-bottom';
		};
		upload?: {
			/** The upload approach. Option descriptions: * `post` - Use the POST approach. * `pull` - Use the pull approach. * `tus` - Use the tus approach. */
			approach: 'post' | 'pull' | 'tus';
			/** The public URL at which the video is hosted. The URL must be valid for at least 24 hours. Use this parameter when **approach** is `pull`. */
			link?: string;
			/** The app's redirect URL. Use this parameter when **approach** is `post`. */
			redirect_url?: string;
			/** The size in bytes of the video to upload. The maximum value of this field is `322122547200`, which corresponds to 300 GB. */
			size?: string;
		};
	};
	'watchLaterQueue.addVideoToWatchLater': {
		/** The ID of the user. */
		user_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'watchLaterQueue.checkWatchLaterQueue': {
		/** The ID of the user. */
		user_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'watchLaterQueue.deleteVideoFromWatchLater': {
		/** The ID of the user. */
		user_id: number;
		/** The ID of the video. */
		video_id: number;
	};
	'watchLaterQueue.getWatchLaterQueue': {
		/** The sort direction of the results. Option descriptions: * `asc` - Sort the results in ascending order. * `desc` - Sort the results in descending order. */
		direction?: 'asc' | 'desc';
		/** The attribute by which to filter the results. Option descriptions: * `embeddable` - Return embeddable videos. */
		filter?: 'embeddable';
		/** Whether to filter the results by embeddable videos (`true`) or non-embeddable videos (`false`). This parameter is required only when **filter** is `embeddable`. */
		filter_embeddable?: boolean;
		/** The page number of the results to show. */
		page?: number;
		/** The number of items to show on each page of results, up to a maximum of 100. */
		per_page?: number;
		/** The search query to use to filter the results. */
		query?: string;
		sort?:
			| 'alphabetical'
			| 'comments'
			| 'date'
			| 'duration'
			| 'likes'
			| 'plays';
		/** The ID of the user. */
		user_id: number;
	};
};

export type VimeoOperationOutputs = {
	'apiApps.addWebhook': VimeoApiAppWebhook;
	'apiApps.deleteWebhook': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'apiApps.getWebhook': VimeoApiAppWebhook;
	'apiApps.getWebhooks': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoApiAppWebhook> | null;
	};
	'apiApps.updateWebhook': VimeoApiAppWebhook;
	'categories.checkCategoryForVideo': VimeoVideo;
	'categories.checkIfUserSubscribedToCategory': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'categories.getCategories': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoCategory> | null;
	};
	'categories.getCategory': VimeoCategory;
	'categories.getCategoryChannels': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoChannel> | null;
	};
	'categories.getCategoryGroups': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoGroup> | null;
	};
	'categories.getCategorySubscriptions': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoCategory> | null;
	};
	'categories.getCategoryVideos': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoVideo> | null;
	};
	'categories.getVideoCategories': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoCategory> | null;
	};
	'categories.subscribeToCategory': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'categories.suggestVideoCategory': VimeoCategory;
	'categories.unsubscribeFromCategory': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'channels.addChannelCategories': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'channels.addChannelModerator': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'channels.addChannelModerators': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'channels.addChannelTag': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'channels.addTagsToChannel': Array<VimeoTag>;
	'channels.addVideoToChannel': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'channels.addVideosToChannel': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'channels.categorizeChannel': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'channels.checkIfChannelHasTag': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'channels.checkIfUserSubscribedToChannel': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'channels.createChannel': VimeoChannel;
	'channels.deleteChannel': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'channels.deleteChannelCategory': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'channels.deleteChannelPrivacyUser': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'channels.deleteTagFromChannel': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'channels.deleteVideoFromChannel': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'channels.editChannel': VimeoChannel;
	'channels.getAvailableVideoChannels': Array<VimeoChannel>;
	'channels.getChannel': VimeoChannel;
	'channels.getChannelCategories': Array<VimeoCategory>;
	'channels.getChannelModerator': VimeoUser;
	'channels.getChannelModerators': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoUser> | null;
	};
	'channels.getChannelPrivacyUsers': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoUser> | null;
	};
	'channels.getChannelSubscribers': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoUser> | null;
	};
	'channels.getChannelSubscriptions': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoChannel> | null;
	};
	'channels.getChannelTags': Array<VimeoTag>;
	'channels.getChannelVideo': VimeoVideo;
	'channels.getChannelVideos': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoVideo> | null;
	};
	'channels.getChannels': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoChannel> | null;
	};
	'channels.removeChannelModerator': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'channels.removeChannelModerators': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'channels.removeVideosFromChannel': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'channels.replaceChannelModerators': Array<VimeoUser>;
	'channels.setChannelPrivacyUser': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'channels.setChannelPrivacyUsers': Array<VimeoUser>;
	'channels.subscribeToChannel': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'channels.unsubscribeFromChannel': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'embedPresets.addVideoEmbedPreset': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'embedPresets.createCustomLogo': VimeoPicture;
	'embedPresets.createEmbedPresets': VimeoPreset;
	'embedPresets.createVideoCustomLogo': VimeoPicture;
	'embedPresets.deleteCustomLogo': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'embedPresets.deleteEmbedPreset': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'embedPresets.deleteFolderEmbedPreset': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'embedPresets.deleteVideoEmbedPreset': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'embedPresets.editEmbedPreset': VimeoPreset;
	'embedPresets.getCustomLogo': VimeoPicture;
	'embedPresets.getCustomLogos': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoPicture> | null;
	};
	'embedPresets.getEmbedPreset': VimeoPreset;
	'embedPresets.getEmbedPresetVideos': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoVideo> | null;
	};
	'embedPresets.getEmbedPresets': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoPreset> | null;
	};
	'embedPresets.getVideoCustomLogo': VimeoPicture;
	'embedPresets.getVideoEmbedPreset': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'files.getPublicFile': VimeoFile;
	'files.getPublicFilePages': VimeoFilePages;
	'folders.addVideoToProject': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'folders.addVideosToProject': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'folders.createProject': VimeoProject;
	'folders.deleteProject': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'folders.editProject': VimeoProject;
	'folders.getFolderItems': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'folders.getFolderItemsForUsersByUserIdProjectsByProjectIdItems': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'folders.getPrivateToMeFolder': VimeoProject;
	'folders.getProject': VimeoProject;
	'folders.getProjectVideos': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoVideo> | null;
	};
	'folders.getProjects': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoProject> | null;
	};
	'folders.removeVideoFromProject': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'folders.removeVideosFromProject': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'groups.addVideoToGroup':
		| VimeoVideo
		| {
				/** Vimeo accepted the call; it answered with no body. */ success: true;
		  };
	'groups.checkIfUserJoinedGroup': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'groups.createGroup': VimeoGroup;
	'groups.deleteGroup': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'groups.deleteVideoFromGroup': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'groups.getAvailableVideoGroups': Array<VimeoGroup>;
	'groups.getGroup': VimeoGroup;
	'groups.getGroupMembers': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoUser> | null;
	};
	'groups.getGroupVideo': VimeoVideo;
	'groups.getGroupVideos': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoVideo> | null;
	};
	'groups.getGroups': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoGroup> | null;
	};
	'groups.getUserGroups': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoGroup> | null;
	};
	'groups.joinGroup': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'groups.leaveGroup': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'likes.checkIfUserLikedVideo': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'likes.getLikes': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoVideo> | null;
	};
	'likes.getVideoLikes': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoUser> | null;
	};
	'likes.getVodLikes': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoUser> | null;
	};
	'likes.likeVideo': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'likes.unlikeVideo': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'onDemand.addVideoToVod': VimeoOnDemandVideo;
	'onDemand.addVodGenre': VimeoOnDemandGenre;
	'onDemand.addVodPoster': VimeoPicture;
	'onDemand.addVodRegion': VimeoOnDemandRegion;
	'onDemand.createVod': VimeoOnDemandPage;
	'onDemand.createVodBackground': VimeoPicture;
	'onDemand.createVodPromotion': VimeoOnDemandPromotion;
	'onDemand.deleteVideoFromVod': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'onDemand.deleteVodBackground': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'onDemand.deleteVodDraft': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'onDemand.deleteVodGenre': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'onDemand.deleteVodPromotion': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'onDemand.deleteVodRegion': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'onDemand.deleteVodRegions': Array<VimeoOnDemandRegion>;
	'onDemand.editVod': VimeoOnDemandPage;
	'onDemand.editVodBackground': VimeoPicture;
	'onDemand.editVodPoster': VimeoPicture;
	'onDemand.getGenreVod': VimeoOnDemandPage;
	'onDemand.getGenreVods': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoOnDemandPage> | null;
	};
	'onDemand.getRegion': VimeoOnDemandRegion;
	'onDemand.getRegions': Array<VimeoOnDemandRegion>;
	'onDemand.getUserVods': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoOnDemandPage> | null;
	};
	'onDemand.getVod': VimeoOnDemandPage;
	'onDemand.getVodBackground': VimeoPicture;
	'onDemand.getVodBackgrounds': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoPicture> | null;
	};
	'onDemand.getVodGenre': VimeoOnDemandGenre;
	'onDemand.getVodGenreByOndemandId': VimeoOnDemandGenre;
	'onDemand.getVodGenres': Array<VimeoOnDemandGenre>;
	'onDemand.getVodGenresByOndemandId': Array<VimeoOnDemandGenre>;
	'onDemand.getVodPoster': VimeoPicture;
	'onDemand.getVodPosters': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoPicture> | null;
	};
	'onDemand.getVodPromotion': VimeoOnDemandPromotion;
	'onDemand.getVodPromotionCodes': VimeoOnDemandPromotionCode;
	'onDemand.getVodPromotions': VimeoOnDemandPromotion;
	'onDemand.getVodPurchases': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoOnDemandPage> | null;
	};
	'onDemand.getVodRegion': VimeoOnDemandRegion;
	'onDemand.getVodRegions': Array<VimeoOnDemandRegion>;
	'onDemand.getVodSeason': VimeoOnDemandSeason;
	'onDemand.getVodSeasonVideos': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoVideo> | null;
	};
	'onDemand.getVodSeasons': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoOnDemandSeason> | null;
	};
	'onDemand.getVodVideo': VimeoVideo;
	'onDemand.getVodVideos': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoOnDemandVideo> | null;
	};
	'onDemand.setVodRegions': VimeoOnDemandRegion;
	'personProfiles.activatePersonProfilePicture': VimeoPicture;
	'personProfiles.createPersonProfile': VimeoPersonProfile;
	'personProfiles.createPersonProfilePicture': VimeoPicture;
	'personProfiles.deletePersonProfile': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'personProfiles.editPersonProfile': VimeoPersonProfile;
	'personProfiles.getPersonProfile': VimeoPersonProfile;
	'personProfiles.getPersonProfilePictures': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoPicture> | null;
	};
	'personProfiles.getPersonProfiles': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoPersonProfile> | null;
	};
	'personProfiles.translatePersonProfileLocalizations': VimeoPersonProfileSpeakerTranslation;
	'portfolios.addVideoToPortfolio': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'portfolios.deleteVideoFromPortfolio': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'portfolios.getPortfolio': VimeoPortfolio;
	'portfolios.getPortfolioVideo': VimeoVideo;
	'portfolios.getPortfolioVideos': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoVideo> | null;
	};
	'portfolios.getPortfolios': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoPortfolio> | null;
	};
	'search.federatedSearchUserItems': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoFederatedSearchItems> | null;
	};
	'showcases.addFolderToShowcases': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'showcases.addVideoToShowcase': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'showcases.copyShowcase': VimeoAlbum;
	'showcases.createShowcase': VimeoAlbum;
	'showcases.createShowcaseCustomThumb': VimeoPicture;
	'showcases.createShowcaseLogo': VimeoPicture;
	'showcases.deleteShowcase': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'showcases.deleteShowcaseCustomThumbnail': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'showcases.deleteShowcaseLogo': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'showcases.editShowcase': VimeoAlbum;
	'showcases.getAvailableShowcaseVideos': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoVideo> | null;
	};
	'showcases.getAvailableVideoShowcases': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoAlbum> | null;
	};
	'showcases.getShowcase': VimeoAlbum;
	'showcases.getShowcaseCustomThumbnail': VimeoPicture;
	'showcases.getShowcaseCustomThumbs': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoPicture> | null;
	};
	'showcases.getShowcaseLogo': VimeoPicture;
	'showcases.getShowcaseLogos': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoPicture> | null;
	};
	'showcases.getShowcaseVideo': VimeoVideo;
	'showcases.getShowcaseVideos': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoVideo> | null;
	};
	'showcases.getShowcases': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoAlbum> | null;
	};
	'showcases.removeVideoFromShowcase': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'showcases.replaceShowcaseCustomThumb': VimeoPicture;
	'showcases.replaceShowcaseLogo': VimeoPicture;
	'showcases.replaceVideosInShowcase': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'showcases.setVideoAsShowcaseFeatured': VimeoAlbum;
	'showcases.setVideoAsShowcaseThumbnail': VimeoAlbum;
	'showcases.updateShowcases': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'tags.getTag': VimeoTag;
	'teams.backfillTeamCustomMetadata': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'teams.getTeamCustomMetadataIncompleteVideos': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'teams.getTeamCustomMetadataSettings': Array<VimeoCustomMetadataSettings>;
	'teams.getTeamInformation': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'teams.getTeamInformationForUsersByUserIdTeamUsersByTeamUserId': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'teams.getTeamRoleInformation': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'teams.updateCustomMetadataFieldOptions': VimeoCustomMetadataSettings;
	'teams.upsertCustomMetadataSettings': Array<VimeoCustomMetadataSettings>;
	'users.checkIfUserIsFollowing': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'users.createPicture': VimeoPicture;
	'users.deleteFromWatchHistory': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'users.deletePicture': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'users.deleteWatchHistory': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'users.editPicture': VimeoPicture;
	'users.editUser': VimeoUser;
	'users.followUser': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'users.followUsers': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'users.getFeed': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoActivity31> | null;
	};
	'users.getFollowers': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoUser> | null;
	};
	'users.getPicture': VimeoPicture;
	'users.getPictures': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoPicture> | null;
	};
	'users.getUser': VimeoUser;
	'users.getUserFollowing': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoUser> | null;
	};
	'users.getWatchHistory': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoVideo> | null;
	};
	'users.searchUsers': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoUser> | null;
	};
	'users.unfollowUser': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'videos.addOrRemoveMultipleAlbums': Array<VimeoAlbum>;
	'videos.addVideoCredit': VimeoCredit;
	'videos.addVideoPrivacyDomain': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'videos.addVideoPrivacyUser':
		| VimeoUser
		| {
				/** Vimeo accepted the call; it answered with no body. */ success: true;
		  };
	'videos.addVideoPrivacyUsers': Array<VimeoUser>;
	'videos.addVideoTag': VimeoTag;
	'videos.addVideoTags': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoTag> | null;
	};
	'videos.askAiQuestion': {
		answer?: string | null;
	};
	'videos.availableUsers': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoUser> | null;
	};
	'videos.checkIfUserOwnsVideo': VimeoVideo;
	'videos.checkVideoForTag': VimeoTag;
	'videos.clipTrim': VimeoTrimmedVideo;
	'videos.copyVideo': VimeoVideo;
	'videos.createAnimatedThumbset': VimeoAnimatedThumbset;
	'videos.createAudioTrack': VimeoAlternateAudioTrack;
	'videos.createChapter': VimeoChapter;
	'videos.createChapterThumbnailOrUploadLink': VimeoPicture;
	'videos.createComment': VimeoComment;
	'videos.createCommentReply': VimeoComment;
	'videos.createTextTrack': VimeoTextTrack;
	'videos.createUnsavedChapterThumbnailOrUploadLink': VimeoPicture;
	'videos.createVideoThumbnail': VimeoPicture;
	'videos.createVideoVersion': VimeoVideoVersion;
	'videos.deleteAnimatedThumbset': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'videos.deleteAudioTrack': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'videos.deleteChapter': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'videos.deleteChapterThumbnail': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'videos.deleteComment': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'videos.deleteFragments': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'videos.deleteTextTrack': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'videos.deleteVideo': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'videos.deleteVideoCredit': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'videos.deleteVideoPrivacyDomain': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'videos.deleteVideoPrivacyUser': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'videos.deleteVideoTag': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'videos.deleteVideoThumbnail': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'videos.deleteVideoVersion': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'videos.deleteVideos': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'videos.editAiTexttrack': VimeoJsonValue;
	'videos.editAudioTrack': VimeoAlternateAudioTrack;
	'videos.editChapter': VimeoChapter;
	'videos.editComment': VimeoComment;
	'videos.editTextTrack': VimeoTextTrack;
	'videos.editVideo': VimeoVideo;
	'videos.editVideoCredit': VimeoCredit;
	'videos.editVideoThumbnail': VimeoPicture;
	'videos.editVideoVersion': VimeoVideoVersion;
	'videos.getAiLanguages': VimeoJsonValue;
	'videos.getAiMetadata': {
		title?: string | null;
		description?: string | null;
	};
	'videos.getAiQuestions': VimeoJsonValue;
	'videos.getAiTranscribeStatus': {
		video_id?: number | null;
		status?: string | null;
		language?: string | null;
		texttrack_id?: number | null;
	};
	'videos.getAiTranslateDubbingStatus': VimeoJsonValue;
	'videos.getAiTranslateSubtitlesStatus': VimeoJsonValue;
	'videos.getAllAnimatedThumbset': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoAnimatedThumbset> | null;
	};
	'videos.getAnimatedThumbset': VimeoAnimatedThumbset;
	'videos.getAnimatedThumbsetStatus': VimeoAnimatedThumbset;
	'videos.getAppearances': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoVideo> | null;
	};
	'videos.getAudioTrack': VimeoAlternateAudioTrack;
	'videos.getAudioTracks': Array<VimeoAlternateAudioTrack>;
	'videos.getAudiotrackDownloads': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'videos.getCcLicenses': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoCreativeCommons> | null;
	};
	'videos.getChapter': VimeoChapter;
	'videos.getChapterThumbnail': VimeoPicture;
	'videos.getChapterThumbnails': VimeoPicture;
	'videos.getChapters': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoChapter> | null;
	};
	'videos.getComment': VimeoComment;
	'videos.getCommentReplies': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoComment> | null;
	};
	'videos.getComments': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoComment> | null;
	};
	'videos.getContentRatings': Array<VimeoContentRating>;
	'videos.getFragments': VimeoFragments;
	'videos.getLanguages': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoLanguage> | null;
	};
	'videos.getRelatedVideos': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoVideo> | null;
	};
	'videos.getReportReasons': VimeoReportReasonDiscovery;
	'videos.getTextTrack': VimeoTextTrack;
	'videos.getTextTracks': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoTextTrack> | null;
	};
	'videos.getTranscript': FileOutput;
	'videos.getTranscriptMetadata': FileOutput;
	'videos.getUnsavedChapterThumbnail': VimeoPicture;
	'videos.getVersionThumbnail': VimeoPicture;
	'videos.getVideo': VimeoVideo;
	'videos.getVideoAlbums': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoAlbum> | null;
	};
	'videos.getVideoCredit': VimeoCredit;
	'videos.getVideoCredits': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoCredit> | null;
	};
	'videos.getVideoPrivacyDomains': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoDomain> | null;
	};
	'videos.getVideoPrivacyUsers': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoUser> | null;
	};
	'videos.getVideoReportingReasons': VimeoVideoReportReason;
	'videos.getVideoTags': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoTag> | null;
	};
	'videos.getVideoThumbnail': VimeoPicture;
	'videos.getVideoThumbnails': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoPicture> | null;
	};
	'videos.getVideoVersion': VimeoVideoVersion;
	'videos.getVideoVersions': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoVideoVersion> | null;
	};
	'videos.getVideos': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoVideo> | null;
	};
	'videos.getVideosWithTag': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoVideo> | null;
	};
	'videos.putFragments': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'videos.searchVideos': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoVideo> | null;
	};
	'videos.setChapterThumbnailActive': VimeoPicture;
	'videos.startAiTranscribe': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'videos.startAiTranslateDubbing': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'videos.startAiTranslateSubtitles': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'videos.updateVideoCustomMetadata': Array<VimeoCustomMetadataValues>;
	'videos.uploadVideo': VimeoVideo;
	'watchLaterQueue.addVideoToWatchLater': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'watchLaterQueue.checkWatchLaterQueue': VimeoVideo;
	'watchLaterQueue.deleteVideoFromWatchLater': {
		/** Vimeo accepted the call; it answered with no body. */
		success: true;
	};
	'watchLaterQueue.getWatchLaterQueue': {
		total?: number | null;
		page?: number | null;
		per_page?: number | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
			first?: string | null;
			last?: string | null;
		} | null;
		data?: Array<VimeoVideo> | null;
	};
};

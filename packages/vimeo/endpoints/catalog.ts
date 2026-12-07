// Generated with endpoints/operation-types.ts from Vimeo's OpenAPI spec:
// one entry per operation in vimeo-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { vimeoSchemaEntry } from './openapi-schema';
import { createVimeoOperation as op } from './operations';

export const vimeoEndpointsNested = {
	apiApps: {
		addWebhook: op('apiApps.addWebhook'),
		deleteWebhook: op('apiApps.deleteWebhook'),
		getWebhook: op('apiApps.getWebhook'),
		getWebhooks: op('apiApps.getWebhooks'),
		updateWebhook: op('apiApps.updateWebhook'),
	},
	categories: {
		checkCategoryForVideo: op('categories.checkCategoryForVideo'),
		checkIfUserSubscribedToCategory: op(
			'categories.checkIfUserSubscribedToCategory',
		),
		getCategories: op('categories.getCategories'),
		getCategory: op('categories.getCategory'),
		getCategoryChannels: op('categories.getCategoryChannels'),
		getCategoryGroups: op('categories.getCategoryGroups'),
		getCategorySubscriptions: op('categories.getCategorySubscriptions'),
		getCategoryVideos: op('categories.getCategoryVideos'),
		getVideoCategories: op('categories.getVideoCategories'),
		subscribeToCategory: op('categories.subscribeToCategory'),
		suggestVideoCategory: op('categories.suggestVideoCategory'),
		unsubscribeFromCategory: op('categories.unsubscribeFromCategory'),
	},
	channels: {
		addChannelCategories: op('channels.addChannelCategories'),
		addChannelModerator: op('channels.addChannelModerator'),
		addChannelModerators: op('channels.addChannelModerators'),
		addChannelTag: op('channels.addChannelTag'),
		addTagsToChannel: op('channels.addTagsToChannel'),
		addVideoToChannel: op('channels.addVideoToChannel'),
		addVideosToChannel: op('channels.addVideosToChannel'),
		categorizeChannel: op('channels.categorizeChannel'),
		checkIfChannelHasTag: op('channels.checkIfChannelHasTag'),
		checkIfUserSubscribedToChannel: op(
			'channels.checkIfUserSubscribedToChannel',
		),
		createChannel: op('channels.createChannel'),
		deleteChannel: op('channels.deleteChannel'),
		deleteChannelCategory: op('channels.deleteChannelCategory'),
		deleteChannelPrivacyUser: op('channels.deleteChannelPrivacyUser'),
		deleteTagFromChannel: op('channels.deleteTagFromChannel'),
		deleteVideoFromChannel: op('channels.deleteVideoFromChannel'),
		editChannel: op('channels.editChannel'),
		getAvailableVideoChannels: op('channels.getAvailableVideoChannels'),
		getChannel: op('channels.getChannel'),
		getChannelCategories: op('channels.getChannelCategories'),
		getChannelModerator: op('channels.getChannelModerator'),
		getChannelModerators: op('channels.getChannelModerators'),
		getChannelPrivacyUsers: op('channels.getChannelPrivacyUsers'),
		getChannelSubscribers: op('channels.getChannelSubscribers'),
		getChannelSubscriptions: op('channels.getChannelSubscriptions'),
		getChannelTags: op('channels.getChannelTags'),
		getChannelVideo: op('channels.getChannelVideo'),
		getChannelVideos: op('channels.getChannelVideos'),
		getChannels: op('channels.getChannels'),
		removeChannelModerator: op('channels.removeChannelModerator'),
		removeChannelModerators: op('channels.removeChannelModerators'),
		removeVideosFromChannel: op('channels.removeVideosFromChannel'),
		replaceChannelModerators: op('channels.replaceChannelModerators'),
		setChannelPrivacyUser: op('channels.setChannelPrivacyUser'),
		setChannelPrivacyUsers: op('channels.setChannelPrivacyUsers'),
		subscribeToChannel: op('channels.subscribeToChannel'),
		unsubscribeFromChannel: op('channels.unsubscribeFromChannel'),
	},
	embedPresets: {
		addVideoEmbedPreset: op('embedPresets.addVideoEmbedPreset'),
		createCustomLogo: op('embedPresets.createCustomLogo'),
		createEmbedPresets: op('embedPresets.createEmbedPresets'),
		createVideoCustomLogo: op('embedPresets.createVideoCustomLogo'),
		deleteCustomLogo: op('embedPresets.deleteCustomLogo'),
		deleteEmbedPreset: op('embedPresets.deleteEmbedPreset'),
		deleteFolderEmbedPreset: op('embedPresets.deleteFolderEmbedPreset'),
		deleteVideoEmbedPreset: op('embedPresets.deleteVideoEmbedPreset'),
		editEmbedPreset: op('embedPresets.editEmbedPreset'),
		getCustomLogo: op('embedPresets.getCustomLogo'),
		getCustomLogos: op('embedPresets.getCustomLogos'),
		getEmbedPreset: op('embedPresets.getEmbedPreset'),
		getEmbedPresetVideos: op('embedPresets.getEmbedPresetVideos'),
		getEmbedPresets: op('embedPresets.getEmbedPresets'),
		getVideoCustomLogo: op('embedPresets.getVideoCustomLogo'),
		getVideoEmbedPreset: op('embedPresets.getVideoEmbedPreset'),
	},
	files: {
		getPublicFile: op('files.getPublicFile'),
		getPublicFilePages: op('files.getPublicFilePages'),
	},
	folders: {
		addVideoToProject: op('folders.addVideoToProject'),
		addVideosToProject: op('folders.addVideosToProject'),
		createProject: op('folders.createProject'),
		deleteProject: op('folders.deleteProject'),
		editProject: op('folders.editProject'),
		getFolderItems: op('folders.getFolderItems'),
		getFolderItemsForUsersByUserIdProjectsByProjectIdItems: op(
			'folders.getFolderItemsForUsersByUserIdProjectsByProjectIdItems',
		),
		getPrivateToMeFolder: op('folders.getPrivateToMeFolder'),
		getProject: op('folders.getProject'),
		getProjectVideos: op('folders.getProjectVideos'),
		getProjects: op('folders.getProjects'),
		removeVideoFromProject: op('folders.removeVideoFromProject'),
		removeVideosFromProject: op('folders.removeVideosFromProject'),
	},
	groups: {
		addVideoToGroup: op('groups.addVideoToGroup'),
		checkIfUserJoinedGroup: op('groups.checkIfUserJoinedGroup'),
		createGroup: op('groups.createGroup'),
		deleteGroup: op('groups.deleteGroup'),
		deleteVideoFromGroup: op('groups.deleteVideoFromGroup'),
		getAvailableVideoGroups: op('groups.getAvailableVideoGroups'),
		getGroup: op('groups.getGroup'),
		getGroupMembers: op('groups.getGroupMembers'),
		getGroupVideo: op('groups.getGroupVideo'),
		getGroupVideos: op('groups.getGroupVideos'),
		getGroups: op('groups.getGroups'),
		getUserGroups: op('groups.getUserGroups'),
		joinGroup: op('groups.joinGroup'),
		leaveGroup: op('groups.leaveGroup'),
	},
	likes: {
		checkIfUserLikedVideo: op('likes.checkIfUserLikedVideo'),
		getLikes: op('likes.getLikes'),
		getVideoLikes: op('likes.getVideoLikes'),
		getVodLikes: op('likes.getVodLikes'),
		likeVideo: op('likes.likeVideo'),
		unlikeVideo: op('likes.unlikeVideo'),
	},
	onDemand: {
		addVideoToVod: op('onDemand.addVideoToVod'),
		addVodGenre: op('onDemand.addVodGenre'),
		addVodPoster: op('onDemand.addVodPoster'),
		addVodRegion: op('onDemand.addVodRegion'),
		createVod: op('onDemand.createVod'),
		createVodBackground: op('onDemand.createVodBackground'),
		createVodPromotion: op('onDemand.createVodPromotion'),
		deleteVideoFromVod: op('onDemand.deleteVideoFromVod'),
		deleteVodBackground: op('onDemand.deleteVodBackground'),
		deleteVodDraft: op('onDemand.deleteVodDraft'),
		deleteVodGenre: op('onDemand.deleteVodGenre'),
		deleteVodPromotion: op('onDemand.deleteVodPromotion'),
		deleteVodRegion: op('onDemand.deleteVodRegion'),
		deleteVodRegions: op('onDemand.deleteVodRegions'),
		editVod: op('onDemand.editVod'),
		editVodBackground: op('onDemand.editVodBackground'),
		editVodPoster: op('onDemand.editVodPoster'),
		getGenreVod: op('onDemand.getGenreVod'),
		getGenreVods: op('onDemand.getGenreVods'),
		getRegion: op('onDemand.getRegion'),
		getRegions: op('onDemand.getRegions'),
		getUserVods: op('onDemand.getUserVods'),
		getVod: op('onDemand.getVod'),
		getVodBackground: op('onDemand.getVodBackground'),
		getVodBackgrounds: op('onDemand.getVodBackgrounds'),
		getVodGenre: op('onDemand.getVodGenre'),
		getVodGenreByOndemandId: op('onDemand.getVodGenreByOndemandId'),
		getVodGenres: op('onDemand.getVodGenres'),
		getVodGenresByOndemandId: op('onDemand.getVodGenresByOndemandId'),
		getVodPoster: op('onDemand.getVodPoster'),
		getVodPosters: op('onDemand.getVodPosters'),
		getVodPromotion: op('onDemand.getVodPromotion'),
		getVodPromotionCodes: op('onDemand.getVodPromotionCodes'),
		getVodPromotions: op('onDemand.getVodPromotions'),
		getVodPurchases: op('onDemand.getVodPurchases'),
		getVodRegion: op('onDemand.getVodRegion'),
		getVodRegions: op('onDemand.getVodRegions'),
		getVodSeason: op('onDemand.getVodSeason'),
		getVodSeasonVideos: op('onDemand.getVodSeasonVideos'),
		getVodSeasons: op('onDemand.getVodSeasons'),
		getVodVideo: op('onDemand.getVodVideo'),
		getVodVideos: op('onDemand.getVodVideos'),
		setVodRegions: op('onDemand.setVodRegions'),
	},
	personProfiles: {
		activatePersonProfilePicture: op(
			'personProfiles.activatePersonProfilePicture',
		),
		createPersonProfile: op('personProfiles.createPersonProfile'),
		createPersonProfilePicture: op('personProfiles.createPersonProfilePicture'),
		deletePersonProfile: op('personProfiles.deletePersonProfile'),
		editPersonProfile: op('personProfiles.editPersonProfile'),
		getPersonProfile: op('personProfiles.getPersonProfile'),
		getPersonProfilePictures: op('personProfiles.getPersonProfilePictures'),
		getPersonProfiles: op('personProfiles.getPersonProfiles'),
		translatePersonProfileLocalizations: op(
			'personProfiles.translatePersonProfileLocalizations',
		),
	},
	portfolios: {
		addVideoToPortfolio: op('portfolios.addVideoToPortfolio'),
		deleteVideoFromPortfolio: op('portfolios.deleteVideoFromPortfolio'),
		getPortfolio: op('portfolios.getPortfolio'),
		getPortfolioVideo: op('portfolios.getPortfolioVideo'),
		getPortfolioVideos: op('portfolios.getPortfolioVideos'),
		getPortfolios: op('portfolios.getPortfolios'),
	},
	search: {
		federatedSearchUserItems: op('search.federatedSearchUserItems'),
	},
	showcases: {
		addFolderToShowcases: op('showcases.addFolderToShowcases'),
		addVideoToShowcase: op('showcases.addVideoToShowcase'),
		copyShowcase: op('showcases.copyShowcase'),
		createShowcase: op('showcases.createShowcase'),
		createShowcaseCustomThumb: op('showcases.createShowcaseCustomThumb'),
		createShowcaseLogo: op('showcases.createShowcaseLogo'),
		deleteShowcase: op('showcases.deleteShowcase'),
		deleteShowcaseCustomThumbnail: op(
			'showcases.deleteShowcaseCustomThumbnail',
		),
		deleteShowcaseLogo: op('showcases.deleteShowcaseLogo'),
		editShowcase: op('showcases.editShowcase'),
		getAvailableShowcaseVideos: op('showcases.getAvailableShowcaseVideos'),
		getAvailableVideoShowcases: op('showcases.getAvailableVideoShowcases'),
		getShowcase: op('showcases.getShowcase'),
		getShowcaseCustomThumbnail: op('showcases.getShowcaseCustomThumbnail'),
		getShowcaseCustomThumbs: op('showcases.getShowcaseCustomThumbs'),
		getShowcaseLogo: op('showcases.getShowcaseLogo'),
		getShowcaseLogos: op('showcases.getShowcaseLogos'),
		getShowcaseVideo: op('showcases.getShowcaseVideo'),
		getShowcaseVideos: op('showcases.getShowcaseVideos'),
		getShowcases: op('showcases.getShowcases'),
		removeVideoFromShowcase: op('showcases.removeVideoFromShowcase'),
		replaceShowcaseCustomThumb: op('showcases.replaceShowcaseCustomThumb'),
		replaceShowcaseLogo: op('showcases.replaceShowcaseLogo'),
		replaceVideosInShowcase: op('showcases.replaceVideosInShowcase'),
		setVideoAsShowcaseFeatured: op('showcases.setVideoAsShowcaseFeatured'),
		setVideoAsShowcaseThumbnail: op('showcases.setVideoAsShowcaseThumbnail'),
		updateShowcases: op('showcases.updateShowcases'),
	},
	tags: {
		getTag: op('tags.getTag'),
	},
	teams: {
		backfillTeamCustomMetadata: op('teams.backfillTeamCustomMetadata'),
		getTeamCustomMetadataIncompleteVideos: op(
			'teams.getTeamCustomMetadataIncompleteVideos',
		),
		getTeamCustomMetadataSettings: op('teams.getTeamCustomMetadataSettings'),
		getTeamInformation: op('teams.getTeamInformation'),
		getTeamInformationForUsersByUserIdTeamUsersByTeamUserId: op(
			'teams.getTeamInformationForUsersByUserIdTeamUsersByTeamUserId',
		),
		getTeamRoleInformation: op('teams.getTeamRoleInformation'),
		updateCustomMetadataFieldOptions: op(
			'teams.updateCustomMetadataFieldOptions',
		),
		upsertCustomMetadataSettings: op('teams.upsertCustomMetadataSettings'),
	},
	users: {
		checkIfUserIsFollowing: op('users.checkIfUserIsFollowing'),
		createPicture: op('users.createPicture'),
		deleteFromWatchHistory: op('users.deleteFromWatchHistory'),
		deletePicture: op('users.deletePicture'),
		deleteWatchHistory: op('users.deleteWatchHistory'),
		editPicture: op('users.editPicture'),
		editUser: op('users.editUser'),
		followUser: op('users.followUser'),
		followUsers: op('users.followUsers'),
		getFeed: op('users.getFeed'),
		getFollowers: op('users.getFollowers'),
		getPicture: op('users.getPicture'),
		getPictures: op('users.getPictures'),
		getUser: op('users.getUser'),
		getUserFollowing: op('users.getUserFollowing'),
		getWatchHistory: op('users.getWatchHistory'),
		searchUsers: op('users.searchUsers'),
		unfollowUser: op('users.unfollowUser'),
	},
	videos: {
		addOrRemoveMultipleAlbums: op('videos.addOrRemoveMultipleAlbums'),
		addVideoCredit: op('videos.addVideoCredit'),
		addVideoPrivacyDomain: op('videos.addVideoPrivacyDomain'),
		addVideoPrivacyUser: op('videos.addVideoPrivacyUser'),
		addVideoPrivacyUsers: op('videos.addVideoPrivacyUsers'),
		addVideoTag: op('videos.addVideoTag'),
		addVideoTags: op('videos.addVideoTags'),
		askAiQuestion: op('videos.askAiQuestion'),
		availableUsers: op('videos.availableUsers'),
		checkIfUserOwnsVideo: op('videos.checkIfUserOwnsVideo'),
		checkVideoForTag: op('videos.checkVideoForTag'),
		clipTrim: op('videos.clipTrim'),
		copyVideo: op('videos.copyVideo'),
		createAnimatedThumbset: op('videos.createAnimatedThumbset'),
		createAudioTrack: op('videos.createAudioTrack'),
		createChapter: op('videos.createChapter'),
		createChapterThumbnailOrUploadLink: op(
			'videos.createChapterThumbnailOrUploadLink',
		),
		createComment: op('videos.createComment'),
		createCommentReply: op('videos.createCommentReply'),
		createTextTrack: op('videos.createTextTrack'),
		createUnsavedChapterThumbnailOrUploadLink: op(
			'videos.createUnsavedChapterThumbnailOrUploadLink',
		),
		createVideoThumbnail: op('videos.createVideoThumbnail'),
		createVideoVersion: op('videos.createVideoVersion'),
		deleteAnimatedThumbset: op('videos.deleteAnimatedThumbset'),
		deleteAudioTrack: op('videos.deleteAudioTrack'),
		deleteChapter: op('videos.deleteChapter'),
		deleteChapterThumbnail: op('videos.deleteChapterThumbnail'),
		deleteComment: op('videos.deleteComment'),
		deleteFragments: op('videos.deleteFragments'),
		deleteTextTrack: op('videos.deleteTextTrack'),
		deleteVideo: op('videos.deleteVideo'),
		deleteVideoCredit: op('videos.deleteVideoCredit'),
		deleteVideoPrivacyDomain: op('videos.deleteVideoPrivacyDomain'),
		deleteVideoPrivacyUser: op('videos.deleteVideoPrivacyUser'),
		deleteVideoTag: op('videos.deleteVideoTag'),
		deleteVideoThumbnail: op('videos.deleteVideoThumbnail'),
		deleteVideoVersion: op('videos.deleteVideoVersion'),
		deleteVideos: op('videos.deleteVideos'),
		editAiTexttrack: op('videos.editAiTexttrack'),
		editAudioTrack: op('videos.editAudioTrack'),
		editChapter: op('videos.editChapter'),
		editComment: op('videos.editComment'),
		editTextTrack: op('videos.editTextTrack'),
		editVideo: op('videos.editVideo'),
		editVideoCredit: op('videos.editVideoCredit'),
		editVideoThumbnail: op('videos.editVideoThumbnail'),
		editVideoVersion: op('videos.editVideoVersion'),
		getAiLanguages: op('videos.getAiLanguages'),
		getAiMetadata: op('videos.getAiMetadata'),
		getAiQuestions: op('videos.getAiQuestions'),
		getAiTranscribeStatus: op('videos.getAiTranscribeStatus'),
		getAiTranslateDubbingStatus: op('videos.getAiTranslateDubbingStatus'),
		getAiTranslateSubtitlesStatus: op('videos.getAiTranslateSubtitlesStatus'),
		getAllAnimatedThumbset: op('videos.getAllAnimatedThumbset'),
		getAnimatedThumbset: op('videos.getAnimatedThumbset'),
		getAnimatedThumbsetStatus: op('videos.getAnimatedThumbsetStatus'),
		getAppearances: op('videos.getAppearances'),
		getAudioTrack: op('videos.getAudioTrack'),
		getAudioTracks: op('videos.getAudioTracks'),
		getAudiotrackDownloads: op('videos.getAudiotrackDownloads'),
		getCcLicenses: op('videos.getCcLicenses'),
		getChapter: op('videos.getChapter'),
		getChapterThumbnail: op('videos.getChapterThumbnail'),
		getChapterThumbnails: op('videos.getChapterThumbnails'),
		getChapters: op('videos.getChapters'),
		getComment: op('videos.getComment'),
		getCommentReplies: op('videos.getCommentReplies'),
		getComments: op('videos.getComments'),
		getContentRatings: op('videos.getContentRatings'),
		getFragments: op('videos.getFragments'),
		getLanguages: op('videos.getLanguages'),
		getRelatedVideos: op('videos.getRelatedVideos'),
		getReportReasons: op('videos.getReportReasons'),
		getTextTrack: op('videos.getTextTrack'),
		getTextTracks: op('videos.getTextTracks'),
		getTranscript: op('videos.getTranscript'),
		getTranscriptMetadata: op('videos.getTranscriptMetadata'),
		getUnsavedChapterThumbnail: op('videos.getUnsavedChapterThumbnail'),
		getVersionThumbnail: op('videos.getVersionThumbnail'),
		getVideo: op('videos.getVideo'),
		getVideoAlbums: op('videos.getVideoAlbums'),
		getVideoCredit: op('videos.getVideoCredit'),
		getVideoCredits: op('videos.getVideoCredits'),
		getVideoPrivacyDomains: op('videos.getVideoPrivacyDomains'),
		getVideoPrivacyUsers: op('videos.getVideoPrivacyUsers'),
		getVideoReportingReasons: op('videos.getVideoReportingReasons'),
		getVideoTags: op('videos.getVideoTags'),
		getVideoThumbnail: op('videos.getVideoThumbnail'),
		getVideoThumbnails: op('videos.getVideoThumbnails'),
		getVideoVersion: op('videos.getVideoVersion'),
		getVideoVersions: op('videos.getVideoVersions'),
		getVideos: op('videos.getVideos'),
		getVideosWithTag: op('videos.getVideosWithTag'),
		putFragments: op('videos.putFragments'),
		searchVideos: op('videos.searchVideos'),
		setChapterThumbnailActive: op('videos.setChapterThumbnailActive'),
		startAiTranscribe: op('videos.startAiTranscribe'),
		startAiTranslateDubbing: op('videos.startAiTranslateDubbing'),
		startAiTranslateSubtitles: op('videos.startAiTranslateSubtitles'),
		updateVideoCustomMetadata: op('videos.updateVideoCustomMetadata'),
		uploadVideo: op('videos.uploadVideo'),
	},
	watchLaterQueue: {
		addVideoToWatchLater: op('watchLaterQueue.addVideoToWatchLater'),
		checkWatchLaterQueue: op('watchLaterQueue.checkWatchLaterQueue'),
		deleteVideoFromWatchLater: op('watchLaterQueue.deleteVideoFromWatchLater'),
		getWatchLaterQueue: op('watchLaterQueue.getWatchLaterQueue'),
	},
} as const;

export const vimeoEndpointSchemas = {
	'apiApps.addWebhook': vimeoSchemaEntry('apiApps.addWebhook'),
	'apiApps.deleteWebhook': vimeoSchemaEntry('apiApps.deleteWebhook'),
	'apiApps.getWebhook': vimeoSchemaEntry('apiApps.getWebhook'),
	'apiApps.getWebhooks': vimeoSchemaEntry('apiApps.getWebhooks'),
	'apiApps.updateWebhook': vimeoSchemaEntry('apiApps.updateWebhook'),
	'categories.checkCategoryForVideo': vimeoSchemaEntry(
		'categories.checkCategoryForVideo',
	),
	'categories.checkIfUserSubscribedToCategory': vimeoSchemaEntry(
		'categories.checkIfUserSubscribedToCategory',
	),
	'categories.getCategories': vimeoSchemaEntry('categories.getCategories'),
	'categories.getCategory': vimeoSchemaEntry('categories.getCategory'),
	'categories.getCategoryChannels': vimeoSchemaEntry(
		'categories.getCategoryChannels',
	),
	'categories.getCategoryGroups': vimeoSchemaEntry(
		'categories.getCategoryGroups',
	),
	'categories.getCategorySubscriptions': vimeoSchemaEntry(
		'categories.getCategorySubscriptions',
	),
	'categories.getCategoryVideos': vimeoSchemaEntry(
		'categories.getCategoryVideos',
	),
	'categories.getVideoCategories': vimeoSchemaEntry(
		'categories.getVideoCategories',
	),
	'categories.subscribeToCategory': vimeoSchemaEntry(
		'categories.subscribeToCategory',
	),
	'categories.suggestVideoCategory': vimeoSchemaEntry(
		'categories.suggestVideoCategory',
	),
	'categories.unsubscribeFromCategory': vimeoSchemaEntry(
		'categories.unsubscribeFromCategory',
	),
	'channels.addChannelCategories': vimeoSchemaEntry(
		'channels.addChannelCategories',
	),
	'channels.addChannelModerator': vimeoSchemaEntry(
		'channels.addChannelModerator',
	),
	'channels.addChannelModerators': vimeoSchemaEntry(
		'channels.addChannelModerators',
	),
	'channels.addChannelTag': vimeoSchemaEntry('channels.addChannelTag'),
	'channels.addTagsToChannel': vimeoSchemaEntry('channels.addTagsToChannel'),
	'channels.addVideoToChannel': vimeoSchemaEntry('channels.addVideoToChannel'),
	'channels.addVideosToChannel': vimeoSchemaEntry(
		'channels.addVideosToChannel',
	),
	'channels.categorizeChannel': vimeoSchemaEntry('channels.categorizeChannel'),
	'channels.checkIfChannelHasTag': vimeoSchemaEntry(
		'channels.checkIfChannelHasTag',
	),
	'channels.checkIfUserSubscribedToChannel': vimeoSchemaEntry(
		'channels.checkIfUserSubscribedToChannel',
	),
	'channels.createChannel': vimeoSchemaEntry('channels.createChannel'),
	'channels.deleteChannel': vimeoSchemaEntry('channels.deleteChannel'),
	'channels.deleteChannelCategory': vimeoSchemaEntry(
		'channels.deleteChannelCategory',
	),
	'channels.deleteChannelPrivacyUser': vimeoSchemaEntry(
		'channels.deleteChannelPrivacyUser',
	),
	'channels.deleteTagFromChannel': vimeoSchemaEntry(
		'channels.deleteTagFromChannel',
	),
	'channels.deleteVideoFromChannel': vimeoSchemaEntry(
		'channels.deleteVideoFromChannel',
	),
	'channels.editChannel': vimeoSchemaEntry('channels.editChannel'),
	'channels.getAvailableVideoChannels': vimeoSchemaEntry(
		'channels.getAvailableVideoChannels',
	),
	'channels.getChannel': vimeoSchemaEntry('channels.getChannel'),
	'channels.getChannelCategories': vimeoSchemaEntry(
		'channels.getChannelCategories',
	),
	'channels.getChannelModerator': vimeoSchemaEntry(
		'channels.getChannelModerator',
	),
	'channels.getChannelModerators': vimeoSchemaEntry(
		'channels.getChannelModerators',
	),
	'channels.getChannelPrivacyUsers': vimeoSchemaEntry(
		'channels.getChannelPrivacyUsers',
	),
	'channels.getChannelSubscribers': vimeoSchemaEntry(
		'channels.getChannelSubscribers',
	),
	'channels.getChannelSubscriptions': vimeoSchemaEntry(
		'channels.getChannelSubscriptions',
	),
	'channels.getChannelTags': vimeoSchemaEntry('channels.getChannelTags'),
	'channels.getChannelVideo': vimeoSchemaEntry('channels.getChannelVideo'),
	'channels.getChannelVideos': vimeoSchemaEntry('channels.getChannelVideos'),
	'channels.getChannels': vimeoSchemaEntry('channels.getChannels'),
	'channels.removeChannelModerator': vimeoSchemaEntry(
		'channels.removeChannelModerator',
	),
	'channels.removeChannelModerators': vimeoSchemaEntry(
		'channels.removeChannelModerators',
	),
	'channels.removeVideosFromChannel': vimeoSchemaEntry(
		'channels.removeVideosFromChannel',
	),
	'channels.replaceChannelModerators': vimeoSchemaEntry(
		'channels.replaceChannelModerators',
	),
	'channels.setChannelPrivacyUser': vimeoSchemaEntry(
		'channels.setChannelPrivacyUser',
	),
	'channels.setChannelPrivacyUsers': vimeoSchemaEntry(
		'channels.setChannelPrivacyUsers',
	),
	'channels.subscribeToChannel': vimeoSchemaEntry(
		'channels.subscribeToChannel',
	),
	'channels.unsubscribeFromChannel': vimeoSchemaEntry(
		'channels.unsubscribeFromChannel',
	),
	'embedPresets.addVideoEmbedPreset': vimeoSchemaEntry(
		'embedPresets.addVideoEmbedPreset',
	),
	'embedPresets.createCustomLogo': vimeoSchemaEntry(
		'embedPresets.createCustomLogo',
	),
	'embedPresets.createEmbedPresets': vimeoSchemaEntry(
		'embedPresets.createEmbedPresets',
	),
	'embedPresets.createVideoCustomLogo': vimeoSchemaEntry(
		'embedPresets.createVideoCustomLogo',
	),
	'embedPresets.deleteCustomLogo': vimeoSchemaEntry(
		'embedPresets.deleteCustomLogo',
	),
	'embedPresets.deleteEmbedPreset': vimeoSchemaEntry(
		'embedPresets.deleteEmbedPreset',
	),
	'embedPresets.deleteFolderEmbedPreset': vimeoSchemaEntry(
		'embedPresets.deleteFolderEmbedPreset',
	),
	'embedPresets.deleteVideoEmbedPreset': vimeoSchemaEntry(
		'embedPresets.deleteVideoEmbedPreset',
	),
	'embedPresets.editEmbedPreset': vimeoSchemaEntry(
		'embedPresets.editEmbedPreset',
	),
	'embedPresets.getCustomLogo': vimeoSchemaEntry('embedPresets.getCustomLogo'),
	'embedPresets.getCustomLogos': vimeoSchemaEntry(
		'embedPresets.getCustomLogos',
	),
	'embedPresets.getEmbedPreset': vimeoSchemaEntry(
		'embedPresets.getEmbedPreset',
	),
	'embedPresets.getEmbedPresetVideos': vimeoSchemaEntry(
		'embedPresets.getEmbedPresetVideos',
	),
	'embedPresets.getEmbedPresets': vimeoSchemaEntry(
		'embedPresets.getEmbedPresets',
	),
	'embedPresets.getVideoCustomLogo': vimeoSchemaEntry(
		'embedPresets.getVideoCustomLogo',
	),
	'embedPresets.getVideoEmbedPreset': vimeoSchemaEntry(
		'embedPresets.getVideoEmbedPreset',
	),
	'files.getPublicFile': vimeoSchemaEntry('files.getPublicFile'),
	'files.getPublicFilePages': vimeoSchemaEntry('files.getPublicFilePages'),
	'folders.addVideoToProject': vimeoSchemaEntry('folders.addVideoToProject'),
	'folders.addVideosToProject': vimeoSchemaEntry('folders.addVideosToProject'),
	'folders.createProject': vimeoSchemaEntry('folders.createProject'),
	'folders.deleteProject': vimeoSchemaEntry('folders.deleteProject'),
	'folders.editProject': vimeoSchemaEntry('folders.editProject'),
	'folders.getFolderItems': vimeoSchemaEntry('folders.getFolderItems'),
	'folders.getFolderItemsForUsersByUserIdProjectsByProjectIdItems':
		vimeoSchemaEntry(
			'folders.getFolderItemsForUsersByUserIdProjectsByProjectIdItems',
		),
	'folders.getPrivateToMeFolder': vimeoSchemaEntry(
		'folders.getPrivateToMeFolder',
	),
	'folders.getProject': vimeoSchemaEntry('folders.getProject'),
	'folders.getProjectVideos': vimeoSchemaEntry('folders.getProjectVideos'),
	'folders.getProjects': vimeoSchemaEntry('folders.getProjects'),
	'folders.removeVideoFromProject': vimeoSchemaEntry(
		'folders.removeVideoFromProject',
	),
	'folders.removeVideosFromProject': vimeoSchemaEntry(
		'folders.removeVideosFromProject',
	),
	'groups.addVideoToGroup': vimeoSchemaEntry('groups.addVideoToGroup'),
	'groups.checkIfUserJoinedGroup': vimeoSchemaEntry(
		'groups.checkIfUserJoinedGroup',
	),
	'groups.createGroup': vimeoSchemaEntry('groups.createGroup'),
	'groups.deleteGroup': vimeoSchemaEntry('groups.deleteGroup'),
	'groups.deleteVideoFromGroup': vimeoSchemaEntry(
		'groups.deleteVideoFromGroup',
	),
	'groups.getAvailableVideoGroups': vimeoSchemaEntry(
		'groups.getAvailableVideoGroups',
	),
	'groups.getGroup': vimeoSchemaEntry('groups.getGroup'),
	'groups.getGroupMembers': vimeoSchemaEntry('groups.getGroupMembers'),
	'groups.getGroupVideo': vimeoSchemaEntry('groups.getGroupVideo'),
	'groups.getGroupVideos': vimeoSchemaEntry('groups.getGroupVideos'),
	'groups.getGroups': vimeoSchemaEntry('groups.getGroups'),
	'groups.getUserGroups': vimeoSchemaEntry('groups.getUserGroups'),
	'groups.joinGroup': vimeoSchemaEntry('groups.joinGroup'),
	'groups.leaveGroup': vimeoSchemaEntry('groups.leaveGroup'),
	'likes.checkIfUserLikedVideo': vimeoSchemaEntry(
		'likes.checkIfUserLikedVideo',
	),
	'likes.getLikes': vimeoSchemaEntry('likes.getLikes'),
	'likes.getVideoLikes': vimeoSchemaEntry('likes.getVideoLikes'),
	'likes.getVodLikes': vimeoSchemaEntry('likes.getVodLikes'),
	'likes.likeVideo': vimeoSchemaEntry('likes.likeVideo'),
	'likes.unlikeVideo': vimeoSchemaEntry('likes.unlikeVideo'),
	'onDemand.addVideoToVod': vimeoSchemaEntry('onDemand.addVideoToVod'),
	'onDemand.addVodGenre': vimeoSchemaEntry('onDemand.addVodGenre'),
	'onDemand.addVodPoster': vimeoSchemaEntry('onDemand.addVodPoster'),
	'onDemand.addVodRegion': vimeoSchemaEntry('onDemand.addVodRegion'),
	'onDemand.createVod': vimeoSchemaEntry('onDemand.createVod'),
	'onDemand.createVodBackground': vimeoSchemaEntry(
		'onDemand.createVodBackground',
	),
	'onDemand.createVodPromotion': vimeoSchemaEntry(
		'onDemand.createVodPromotion',
	),
	'onDemand.deleteVideoFromVod': vimeoSchemaEntry(
		'onDemand.deleteVideoFromVod',
	),
	'onDemand.deleteVodBackground': vimeoSchemaEntry(
		'onDemand.deleteVodBackground',
	),
	'onDemand.deleteVodDraft': vimeoSchemaEntry('onDemand.deleteVodDraft'),
	'onDemand.deleteVodGenre': vimeoSchemaEntry('onDemand.deleteVodGenre'),
	'onDemand.deleteVodPromotion': vimeoSchemaEntry(
		'onDemand.deleteVodPromotion',
	),
	'onDemand.deleteVodRegion': vimeoSchemaEntry('onDemand.deleteVodRegion'),
	'onDemand.deleteVodRegions': vimeoSchemaEntry('onDemand.deleteVodRegions'),
	'onDemand.editVod': vimeoSchemaEntry('onDemand.editVod'),
	'onDemand.editVodBackground': vimeoSchemaEntry('onDemand.editVodBackground'),
	'onDemand.editVodPoster': vimeoSchemaEntry('onDemand.editVodPoster'),
	'onDemand.getGenreVod': vimeoSchemaEntry('onDemand.getGenreVod'),
	'onDemand.getGenreVods': vimeoSchemaEntry('onDemand.getGenreVods'),
	'onDemand.getRegion': vimeoSchemaEntry('onDemand.getRegion'),
	'onDemand.getRegions': vimeoSchemaEntry('onDemand.getRegions'),
	'onDemand.getUserVods': vimeoSchemaEntry('onDemand.getUserVods'),
	'onDemand.getVod': vimeoSchemaEntry('onDemand.getVod'),
	'onDemand.getVodBackground': vimeoSchemaEntry('onDemand.getVodBackground'),
	'onDemand.getVodBackgrounds': vimeoSchemaEntry('onDemand.getVodBackgrounds'),
	'onDemand.getVodGenre': vimeoSchemaEntry('onDemand.getVodGenre'),
	'onDemand.getVodGenreByOndemandId': vimeoSchemaEntry(
		'onDemand.getVodGenreByOndemandId',
	),
	'onDemand.getVodGenres': vimeoSchemaEntry('onDemand.getVodGenres'),
	'onDemand.getVodGenresByOndemandId': vimeoSchemaEntry(
		'onDemand.getVodGenresByOndemandId',
	),
	'onDemand.getVodPoster': vimeoSchemaEntry('onDemand.getVodPoster'),
	'onDemand.getVodPosters': vimeoSchemaEntry('onDemand.getVodPosters'),
	'onDemand.getVodPromotion': vimeoSchemaEntry('onDemand.getVodPromotion'),
	'onDemand.getVodPromotionCodes': vimeoSchemaEntry(
		'onDemand.getVodPromotionCodes',
	),
	'onDemand.getVodPromotions': vimeoSchemaEntry('onDemand.getVodPromotions'),
	'onDemand.getVodPurchases': vimeoSchemaEntry('onDemand.getVodPurchases'),
	'onDemand.getVodRegion': vimeoSchemaEntry('onDemand.getVodRegion'),
	'onDemand.getVodRegions': vimeoSchemaEntry('onDemand.getVodRegions'),
	'onDemand.getVodSeason': vimeoSchemaEntry('onDemand.getVodSeason'),
	'onDemand.getVodSeasonVideos': vimeoSchemaEntry(
		'onDemand.getVodSeasonVideos',
	),
	'onDemand.getVodSeasons': vimeoSchemaEntry('onDemand.getVodSeasons'),
	'onDemand.getVodVideo': vimeoSchemaEntry('onDemand.getVodVideo'),
	'onDemand.getVodVideos': vimeoSchemaEntry('onDemand.getVodVideos'),
	'onDemand.setVodRegions': vimeoSchemaEntry('onDemand.setVodRegions'),
	'personProfiles.activatePersonProfilePicture': vimeoSchemaEntry(
		'personProfiles.activatePersonProfilePicture',
	),
	'personProfiles.createPersonProfile': vimeoSchemaEntry(
		'personProfiles.createPersonProfile',
	),
	'personProfiles.createPersonProfilePicture': vimeoSchemaEntry(
		'personProfiles.createPersonProfilePicture',
	),
	'personProfiles.deletePersonProfile': vimeoSchemaEntry(
		'personProfiles.deletePersonProfile',
	),
	'personProfiles.editPersonProfile': vimeoSchemaEntry(
		'personProfiles.editPersonProfile',
	),
	'personProfiles.getPersonProfile': vimeoSchemaEntry(
		'personProfiles.getPersonProfile',
	),
	'personProfiles.getPersonProfilePictures': vimeoSchemaEntry(
		'personProfiles.getPersonProfilePictures',
	),
	'personProfiles.getPersonProfiles': vimeoSchemaEntry(
		'personProfiles.getPersonProfiles',
	),
	'personProfiles.translatePersonProfileLocalizations': vimeoSchemaEntry(
		'personProfiles.translatePersonProfileLocalizations',
	),
	'portfolios.addVideoToPortfolio': vimeoSchemaEntry(
		'portfolios.addVideoToPortfolio',
	),
	'portfolios.deleteVideoFromPortfolio': vimeoSchemaEntry(
		'portfolios.deleteVideoFromPortfolio',
	),
	'portfolios.getPortfolio': vimeoSchemaEntry('portfolios.getPortfolio'),
	'portfolios.getPortfolioVideo': vimeoSchemaEntry(
		'portfolios.getPortfolioVideo',
	),
	'portfolios.getPortfolioVideos': vimeoSchemaEntry(
		'portfolios.getPortfolioVideos',
	),
	'portfolios.getPortfolios': vimeoSchemaEntry('portfolios.getPortfolios'),
	'search.federatedSearchUserItems': vimeoSchemaEntry(
		'search.federatedSearchUserItems',
	),
	'showcases.addFolderToShowcases': vimeoSchemaEntry(
		'showcases.addFolderToShowcases',
	),
	'showcases.addVideoToShowcase': vimeoSchemaEntry(
		'showcases.addVideoToShowcase',
	),
	'showcases.copyShowcase': vimeoSchemaEntry('showcases.copyShowcase'),
	'showcases.createShowcase': vimeoSchemaEntry('showcases.createShowcase'),
	'showcases.createShowcaseCustomThumb': vimeoSchemaEntry(
		'showcases.createShowcaseCustomThumb',
	),
	'showcases.createShowcaseLogo': vimeoSchemaEntry(
		'showcases.createShowcaseLogo',
	),
	'showcases.deleteShowcase': vimeoSchemaEntry('showcases.deleteShowcase'),
	'showcases.deleteShowcaseCustomThumbnail': vimeoSchemaEntry(
		'showcases.deleteShowcaseCustomThumbnail',
	),
	'showcases.deleteShowcaseLogo': vimeoSchemaEntry(
		'showcases.deleteShowcaseLogo',
	),
	'showcases.editShowcase': vimeoSchemaEntry('showcases.editShowcase'),
	'showcases.getAvailableShowcaseVideos': vimeoSchemaEntry(
		'showcases.getAvailableShowcaseVideos',
	),
	'showcases.getAvailableVideoShowcases': vimeoSchemaEntry(
		'showcases.getAvailableVideoShowcases',
	),
	'showcases.getShowcase': vimeoSchemaEntry('showcases.getShowcase'),
	'showcases.getShowcaseCustomThumbnail': vimeoSchemaEntry(
		'showcases.getShowcaseCustomThumbnail',
	),
	'showcases.getShowcaseCustomThumbs': vimeoSchemaEntry(
		'showcases.getShowcaseCustomThumbs',
	),
	'showcases.getShowcaseLogo': vimeoSchemaEntry('showcases.getShowcaseLogo'),
	'showcases.getShowcaseLogos': vimeoSchemaEntry('showcases.getShowcaseLogos'),
	'showcases.getShowcaseVideo': vimeoSchemaEntry('showcases.getShowcaseVideo'),
	'showcases.getShowcaseVideos': vimeoSchemaEntry(
		'showcases.getShowcaseVideos',
	),
	'showcases.getShowcases': vimeoSchemaEntry('showcases.getShowcases'),
	'showcases.removeVideoFromShowcase': vimeoSchemaEntry(
		'showcases.removeVideoFromShowcase',
	),
	'showcases.replaceShowcaseCustomThumb': vimeoSchemaEntry(
		'showcases.replaceShowcaseCustomThumb',
	),
	'showcases.replaceShowcaseLogo': vimeoSchemaEntry(
		'showcases.replaceShowcaseLogo',
	),
	'showcases.replaceVideosInShowcase': vimeoSchemaEntry(
		'showcases.replaceVideosInShowcase',
	),
	'showcases.setVideoAsShowcaseFeatured': vimeoSchemaEntry(
		'showcases.setVideoAsShowcaseFeatured',
	),
	'showcases.setVideoAsShowcaseThumbnail': vimeoSchemaEntry(
		'showcases.setVideoAsShowcaseThumbnail',
	),
	'showcases.updateShowcases': vimeoSchemaEntry('showcases.updateShowcases'),
	'tags.getTag': vimeoSchemaEntry('tags.getTag'),
	'teams.backfillTeamCustomMetadata': vimeoSchemaEntry(
		'teams.backfillTeamCustomMetadata',
	),
	'teams.getTeamCustomMetadataIncompleteVideos': vimeoSchemaEntry(
		'teams.getTeamCustomMetadataIncompleteVideos',
	),
	'teams.getTeamCustomMetadataSettings': vimeoSchemaEntry(
		'teams.getTeamCustomMetadataSettings',
	),
	'teams.getTeamInformation': vimeoSchemaEntry('teams.getTeamInformation'),
	'teams.getTeamInformationForUsersByUserIdTeamUsersByTeamUserId':
		vimeoSchemaEntry(
			'teams.getTeamInformationForUsersByUserIdTeamUsersByTeamUserId',
		),
	'teams.getTeamRoleInformation': vimeoSchemaEntry(
		'teams.getTeamRoleInformation',
	),
	'teams.updateCustomMetadataFieldOptions': vimeoSchemaEntry(
		'teams.updateCustomMetadataFieldOptions',
	),
	'teams.upsertCustomMetadataSettings': vimeoSchemaEntry(
		'teams.upsertCustomMetadataSettings',
	),
	'users.checkIfUserIsFollowing': vimeoSchemaEntry(
		'users.checkIfUserIsFollowing',
	),
	'users.createPicture': vimeoSchemaEntry('users.createPicture'),
	'users.deleteFromWatchHistory': vimeoSchemaEntry(
		'users.deleteFromWatchHistory',
	),
	'users.deletePicture': vimeoSchemaEntry('users.deletePicture'),
	'users.deleteWatchHistory': vimeoSchemaEntry('users.deleteWatchHistory'),
	'users.editPicture': vimeoSchemaEntry('users.editPicture'),
	'users.editUser': vimeoSchemaEntry('users.editUser'),
	'users.followUser': vimeoSchemaEntry('users.followUser'),
	'users.followUsers': vimeoSchemaEntry('users.followUsers'),
	'users.getFeed': vimeoSchemaEntry('users.getFeed'),
	'users.getFollowers': vimeoSchemaEntry('users.getFollowers'),
	'users.getPicture': vimeoSchemaEntry('users.getPicture'),
	'users.getPictures': vimeoSchemaEntry('users.getPictures'),
	'users.getUser': vimeoSchemaEntry('users.getUser'),
	'users.getUserFollowing': vimeoSchemaEntry('users.getUserFollowing'),
	'users.getWatchHistory': vimeoSchemaEntry('users.getWatchHistory'),
	'users.searchUsers': vimeoSchemaEntry('users.searchUsers'),
	'users.unfollowUser': vimeoSchemaEntry('users.unfollowUser'),
	'videos.addOrRemoveMultipleAlbums': vimeoSchemaEntry(
		'videos.addOrRemoveMultipleAlbums',
	),
	'videos.addVideoCredit': vimeoSchemaEntry('videos.addVideoCredit'),
	'videos.addVideoPrivacyDomain': vimeoSchemaEntry(
		'videos.addVideoPrivacyDomain',
	),
	'videos.addVideoPrivacyUser': vimeoSchemaEntry('videos.addVideoPrivacyUser'),
	'videos.addVideoPrivacyUsers': vimeoSchemaEntry(
		'videos.addVideoPrivacyUsers',
	),
	'videos.addVideoTag': vimeoSchemaEntry('videos.addVideoTag'),
	'videos.addVideoTags': vimeoSchemaEntry('videos.addVideoTags'),
	'videos.askAiQuestion': vimeoSchemaEntry('videos.askAiQuestion'),
	'videos.availableUsers': vimeoSchemaEntry('videos.availableUsers'),
	'videos.checkIfUserOwnsVideo': vimeoSchemaEntry(
		'videos.checkIfUserOwnsVideo',
	),
	'videos.checkVideoForTag': vimeoSchemaEntry('videos.checkVideoForTag'),
	'videos.clipTrim': vimeoSchemaEntry('videos.clipTrim'),
	'videos.copyVideo': vimeoSchemaEntry('videos.copyVideo'),
	'videos.createAnimatedThumbset': vimeoSchemaEntry(
		'videos.createAnimatedThumbset',
	),
	'videos.createAudioTrack': vimeoSchemaEntry('videos.createAudioTrack'),
	'videos.createChapter': vimeoSchemaEntry('videos.createChapter'),
	'videos.createChapterThumbnailOrUploadLink': vimeoSchemaEntry(
		'videos.createChapterThumbnailOrUploadLink',
	),
	'videos.createComment': vimeoSchemaEntry('videos.createComment'),
	'videos.createCommentReply': vimeoSchemaEntry('videos.createCommentReply'),
	'videos.createTextTrack': vimeoSchemaEntry('videos.createTextTrack'),
	'videos.createUnsavedChapterThumbnailOrUploadLink': vimeoSchemaEntry(
		'videos.createUnsavedChapterThumbnailOrUploadLink',
	),
	'videos.createVideoThumbnail': vimeoSchemaEntry(
		'videos.createVideoThumbnail',
	),
	'videos.createVideoVersion': vimeoSchemaEntry('videos.createVideoVersion'),
	'videos.deleteAnimatedThumbset': vimeoSchemaEntry(
		'videos.deleteAnimatedThumbset',
	),
	'videos.deleteAudioTrack': vimeoSchemaEntry('videos.deleteAudioTrack'),
	'videos.deleteChapter': vimeoSchemaEntry('videos.deleteChapter'),
	'videos.deleteChapterThumbnail': vimeoSchemaEntry(
		'videos.deleteChapterThumbnail',
	),
	'videos.deleteComment': vimeoSchemaEntry('videos.deleteComment'),
	'videos.deleteFragments': vimeoSchemaEntry('videos.deleteFragments'),
	'videos.deleteTextTrack': vimeoSchemaEntry('videos.deleteTextTrack'),
	'videos.deleteVideo': vimeoSchemaEntry('videos.deleteVideo'),
	'videos.deleteVideoCredit': vimeoSchemaEntry('videos.deleteVideoCredit'),
	'videos.deleteVideoPrivacyDomain': vimeoSchemaEntry(
		'videos.deleteVideoPrivacyDomain',
	),
	'videos.deleteVideoPrivacyUser': vimeoSchemaEntry(
		'videos.deleteVideoPrivacyUser',
	),
	'videos.deleteVideoTag': vimeoSchemaEntry('videos.deleteVideoTag'),
	'videos.deleteVideoThumbnail': vimeoSchemaEntry(
		'videos.deleteVideoThumbnail',
	),
	'videos.deleteVideoVersion': vimeoSchemaEntry('videos.deleteVideoVersion'),
	'videos.deleteVideos': vimeoSchemaEntry('videos.deleteVideos'),
	'videos.editAiTexttrack': vimeoSchemaEntry('videos.editAiTexttrack'),
	'videos.editAudioTrack': vimeoSchemaEntry('videos.editAudioTrack'),
	'videos.editChapter': vimeoSchemaEntry('videos.editChapter'),
	'videos.editComment': vimeoSchemaEntry('videos.editComment'),
	'videos.editTextTrack': vimeoSchemaEntry('videos.editTextTrack'),
	'videos.editVideo': vimeoSchemaEntry('videos.editVideo'),
	'videos.editVideoCredit': vimeoSchemaEntry('videos.editVideoCredit'),
	'videos.editVideoThumbnail': vimeoSchemaEntry('videos.editVideoThumbnail'),
	'videos.editVideoVersion': vimeoSchemaEntry('videos.editVideoVersion'),
	'videos.getAiLanguages': vimeoSchemaEntry('videos.getAiLanguages'),
	'videos.getAiMetadata': vimeoSchemaEntry('videos.getAiMetadata'),
	'videos.getAiQuestions': vimeoSchemaEntry('videos.getAiQuestions'),
	'videos.getAiTranscribeStatus': vimeoSchemaEntry(
		'videos.getAiTranscribeStatus',
	),
	'videos.getAiTranslateDubbingStatus': vimeoSchemaEntry(
		'videos.getAiTranslateDubbingStatus',
	),
	'videos.getAiTranslateSubtitlesStatus': vimeoSchemaEntry(
		'videos.getAiTranslateSubtitlesStatus',
	),
	'videos.getAllAnimatedThumbset': vimeoSchemaEntry(
		'videos.getAllAnimatedThumbset',
	),
	'videos.getAnimatedThumbset': vimeoSchemaEntry('videos.getAnimatedThumbset'),
	'videos.getAnimatedThumbsetStatus': vimeoSchemaEntry(
		'videos.getAnimatedThumbsetStatus',
	),
	'videos.getAppearances': vimeoSchemaEntry('videos.getAppearances'),
	'videos.getAudioTrack': vimeoSchemaEntry('videos.getAudioTrack'),
	'videos.getAudioTracks': vimeoSchemaEntry('videos.getAudioTracks'),
	'videos.getAudiotrackDownloads': vimeoSchemaEntry(
		'videos.getAudiotrackDownloads',
	),
	'videos.getCcLicenses': vimeoSchemaEntry('videos.getCcLicenses'),
	'videos.getChapter': vimeoSchemaEntry('videos.getChapter'),
	'videos.getChapterThumbnail': vimeoSchemaEntry('videos.getChapterThumbnail'),
	'videos.getChapterThumbnails': vimeoSchemaEntry(
		'videos.getChapterThumbnails',
	),
	'videos.getChapters': vimeoSchemaEntry('videos.getChapters'),
	'videos.getComment': vimeoSchemaEntry('videos.getComment'),
	'videos.getCommentReplies': vimeoSchemaEntry('videos.getCommentReplies'),
	'videos.getComments': vimeoSchemaEntry('videos.getComments'),
	'videos.getContentRatings': vimeoSchemaEntry('videos.getContentRatings'),
	'videos.getFragments': vimeoSchemaEntry('videos.getFragments'),
	'videos.getLanguages': vimeoSchemaEntry('videos.getLanguages'),
	'videos.getRelatedVideos': vimeoSchemaEntry('videos.getRelatedVideos'),
	'videos.getReportReasons': vimeoSchemaEntry('videos.getReportReasons'),
	'videos.getTextTrack': vimeoSchemaEntry('videos.getTextTrack'),
	'videos.getTextTracks': vimeoSchemaEntry('videos.getTextTracks'),
	'videos.getTranscript': vimeoSchemaEntry('videos.getTranscript'),
	'videos.getTranscriptMetadata': vimeoSchemaEntry(
		'videos.getTranscriptMetadata',
	),
	'videos.getUnsavedChapterThumbnail': vimeoSchemaEntry(
		'videos.getUnsavedChapterThumbnail',
	),
	'videos.getVersionThumbnail': vimeoSchemaEntry('videos.getVersionThumbnail'),
	'videos.getVideo': vimeoSchemaEntry('videos.getVideo'),
	'videos.getVideoAlbums': vimeoSchemaEntry('videos.getVideoAlbums'),
	'videos.getVideoCredit': vimeoSchemaEntry('videos.getVideoCredit'),
	'videos.getVideoCredits': vimeoSchemaEntry('videos.getVideoCredits'),
	'videos.getVideoPrivacyDomains': vimeoSchemaEntry(
		'videos.getVideoPrivacyDomains',
	),
	'videos.getVideoPrivacyUsers': vimeoSchemaEntry(
		'videos.getVideoPrivacyUsers',
	),
	'videos.getVideoReportingReasons': vimeoSchemaEntry(
		'videos.getVideoReportingReasons',
	),
	'videos.getVideoTags': vimeoSchemaEntry('videos.getVideoTags'),
	'videos.getVideoThumbnail': vimeoSchemaEntry('videos.getVideoThumbnail'),
	'videos.getVideoThumbnails': vimeoSchemaEntry('videos.getVideoThumbnails'),
	'videos.getVideoVersion': vimeoSchemaEntry('videos.getVideoVersion'),
	'videos.getVideoVersions': vimeoSchemaEntry('videos.getVideoVersions'),
	'videos.getVideos': vimeoSchemaEntry('videos.getVideos'),
	'videos.getVideosWithTag': vimeoSchemaEntry('videos.getVideosWithTag'),
	'videos.putFragments': vimeoSchemaEntry('videos.putFragments'),
	'videos.searchVideos': vimeoSchemaEntry('videos.searchVideos'),
	'videos.setChapterThumbnailActive': vimeoSchemaEntry(
		'videos.setChapterThumbnailActive',
	),
	'videos.startAiTranscribe': vimeoSchemaEntry('videos.startAiTranscribe'),
	'videos.startAiTranslateDubbing': vimeoSchemaEntry(
		'videos.startAiTranslateDubbing',
	),
	'videos.startAiTranslateSubtitles': vimeoSchemaEntry(
		'videos.startAiTranslateSubtitles',
	),
	'videos.updateVideoCustomMetadata': vimeoSchemaEntry(
		'videos.updateVideoCustomMetadata',
	),
	'videos.uploadVideo': vimeoSchemaEntry('videos.uploadVideo'),
	'watchLaterQueue.addVideoToWatchLater': vimeoSchemaEntry(
		'watchLaterQueue.addVideoToWatchLater',
	),
	'watchLaterQueue.checkWatchLaterQueue': vimeoSchemaEntry(
		'watchLaterQueue.checkWatchLaterQueue',
	),
	'watchLaterQueue.deleteVideoFromWatchLater': vimeoSchemaEntry(
		'watchLaterQueue.deleteVideoFromWatchLater',
	),
	'watchLaterQueue.getWatchLaterQueue': vimeoSchemaEntry(
		'watchLaterQueue.getWatchLaterQueue',
	),
} satisfies RequiredPluginEndpointSchemas<typeof vimeoEndpointsNested>;

export const vimeoEndpointMeta = {
	'apiApps.addWebhook': {
		riskLevel: 'write',
		description: 'Add a webhook for an app.',
	},
	'apiApps.deleteWebhook': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'This method deletes the specified webhook.',
	},
	'apiApps.getWebhook': {
		riskLevel: 'read',
		description: 'This method returns the specified webhook.',
	},
	'apiApps.getWebhooks': {
		riskLevel: 'read',
		description: 'Get all webhooks for an app.',
	},
	'apiApps.updateWebhook': {
		riskLevel: 'write',
		description: 'This method updates the specified webhook.',
	},
	'categories.checkCategoryForVideo': {
		riskLevel: 'read',
		description: 'Get a specific video in a category.',
	},
	'categories.checkIfUserSubscribedToCategory': {
		riskLevel: 'read',
		description: 'Check if the user follows a category.',
	},
	'categories.getCategories': {
		riskLevel: 'read',
		description: 'This method returns every available category.',
	},
	'categories.getCategory': {
		riskLevel: 'read',
		description: 'Get a specific category.',
	},
	'categories.getCategoryChannels': {
		riskLevel: 'read',
		description: 'Get all the channels in a category.',
	},
	'categories.getCategoryGroups': {
		riskLevel: 'read',
		description: 'Get all the groups in a category.',
	},
	'categories.getCategorySubscriptions': {
		riskLevel: 'read',
		description: 'Get all the categories that the user follows.',
	},
	'categories.getCategoryVideos': {
		riskLevel: 'read',
		description: 'Get all the videos in a category.',
	},
	'categories.getVideoCategories': {
		riskLevel: 'read',
		description: 'Get all the categories to which a video belongs.',
	},
	'categories.subscribeToCategory': {
		riskLevel: 'write',
		description: 'Cause the user to follow a specific category.',
	},
	'categories.suggestVideoCategory': {
		riskLevel: 'write',
		description: 'Set categories for a video.',
	},
	'categories.unsubscribeFromCategory': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cause the user to stop following a category.',
	},
	'channels.addChannelCategories': {
		riskLevel: 'write',
		description: 'Add a channel to a list of categories.',
	},
	'channels.addChannelModerator': {
		riskLevel: 'write',
		description: 'Add a specific moderator to a channel.',
	},
	'channels.addChannelModerators': {
		riskLevel: 'write',
		description: 'Add a list of moderators to a channel.',
	},
	'channels.addChannelTag': {
		riskLevel: 'write',
		description: 'Add a specific tag to a channel.',
	},
	'channels.addTagsToChannel': {
		riskLevel: 'write',
		description: 'Add a list of tags to a channel.',
	},
	'channels.addVideoToChannel': {
		riskLevel: 'write',
		description: 'Add a specific video to a channel.',
	},
	'channels.addVideosToChannel': {
		riskLevel: 'write',
		description: 'Add a list of videos to a channel.',
	},
	'channels.categorizeChannel': {
		riskLevel: 'write',
		description: 'Add a channel to a specific category.',
	},
	'channels.checkIfChannelHasTag': {
		riskLevel: 'read',
		description: 'Check if a tag has been added to a channel.',
	},
	'channels.checkIfUserSubscribedToChannel': {
		riskLevel: 'read',
		description: 'Check if a user follows a channel.',
	},
	'channels.createChannel': {
		riskLevel: 'write',
		description: 'This method creates a new channel.',
	},
	'channels.deleteChannel': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'This method deletes the specified channel.',
	},
	'channels.deleteChannelCategory': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a channel from a category.',
	},
	'channels.deleteChannelPrivacyUser': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Restrict a user from accessing a private channel.',
	},
	'channels.deleteTagFromChannel': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a tag from a channel.',
	},
	'channels.deleteVideoFromChannel': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a specific video from a channel.',
	},
	'channels.editChannel': {
		riskLevel: 'write',
		description: 'This method edits the specified channel.',
	},
	'channels.getAvailableVideoChannels': {
		riskLevel: 'read',
		description:
			'Get all the channels to which the user can add or remove a specific video.',
	},
	'channels.getChannel': {
		riskLevel: 'read',
		description: 'Get a specific channel.',
	},
	'channels.getChannelCategories': {
		riskLevel: 'read',
		description: 'Get all the categories to which a channel belongs.',
	},
	'channels.getChannelModerator': {
		riskLevel: 'read',
		description: 'Get a specific moderator of a channel.',
	},
	'channels.getChannelModerators': {
		riskLevel: 'read',
		description: 'Get all the moderators of a channel.',
	},
	'channels.getChannelPrivacyUsers': {
		riskLevel: 'read',
		description: 'Get all the users who can access a private channel.',
	},
	'channels.getChannelSubscribers': {
		riskLevel: 'read',
		description: 'Get all the followers of a channel.',
	},
	'channels.getChannelSubscriptions': {
		riskLevel: 'read',
		description: 'Get all the channels to which a user subscribes.',
	},
	'channels.getChannelTags': {
		riskLevel: 'read',
		description: 'Get all the tags that have been added to a channel.',
	},
	'channels.getChannelVideo': {
		riskLevel: 'read',
		description: 'Get a specific video in a channel.',
	},
	'channels.getChannelVideos': {
		riskLevel: 'read',
		description: 'Get all the videos in a channel.',
	},
	'channels.getChannels': {
		riskLevel: 'read',
		description: 'This method returns all available channels.',
	},
	'channels.removeChannelModerator': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a specific moderator from a channel.',
	},
	'channels.removeChannelModerators': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a list of moderators from a channel.',
	},
	'channels.removeVideosFromChannel': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a list of videos from a channel.',
	},
	'channels.replaceChannelModerators': {
		riskLevel: 'write',
		description: 'Replace the moderators of a channel.',
	},
	'channels.setChannelPrivacyUser': {
		riskLevel: 'write',
		description: 'Permit a specific user to access a private channel.',
	},
	'channels.setChannelPrivacyUsers': {
		riskLevel: 'write',
		description: 'Permit a list of users to access a private channel.',
	},
	'channels.subscribeToChannel': {
		riskLevel: 'write',
		description: 'Subscribe the user to a specific channel.',
	},
	'channels.unsubscribeFromChannel': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unsubscribe the user from a specific channel.',
	},
	'embedPresets.addVideoEmbedPreset': {
		riskLevel: 'write',
		description: 'Add an embed preset to a video.',
	},
	'embedPresets.createCustomLogo': {
		riskLevel: 'write',
		description: 'Add a custom user logo.',
	},
	'embedPresets.createEmbedPresets': {
		riskLevel: 'write',
		description: 'Create an embed preset.',
	},
	'embedPresets.createVideoCustomLogo': {
		riskLevel: 'write',
		description: 'Add a timeline event thumbnail to a video.',
	},
	'embedPresets.deleteCustomLogo': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a custom user logo.',
	},
	'embedPresets.deleteEmbedPreset': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an embed preset.',
	},
	'embedPresets.deleteFolderEmbedPreset': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove an embed preset from a folder.',
	},
	'embedPresets.deleteVideoEmbedPreset': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove an embed preset from a video.',
	},
	'embedPresets.editEmbedPreset': {
		riskLevel: 'write',
		description: 'Edit an embed preset.',
	},
	'embedPresets.getCustomLogo': {
		riskLevel: 'read',
		description: 'Get a specific custom user logo.',
	},
	'embedPresets.getCustomLogos': {
		riskLevel: 'read',
		description: 'Get all the custom logos that belong to the user.',
	},
	'embedPresets.getEmbedPreset': {
		riskLevel: 'read',
		description: 'Get a specific embed preset.',
	},
	'embedPresets.getEmbedPresetVideos': {
		riskLevel: 'read',
		description: 'Get all the videos that have a specific embed preset.',
	},
	'embedPresets.getEmbedPresets': {
		riskLevel: 'read',
		description: 'Get all the embed presets that a user has created.',
	},
	'embedPresets.getVideoCustomLogo': {
		riskLevel: 'read',
		description: 'Get a timeline event thumbnail.',
	},
	'embedPresets.getVideoEmbedPreset': {
		riskLevel: 'read',
		description: 'Check if an embed preset has been added to a video.',
	},
	'files.getPublicFile': {
		riskLevel: 'read',
		description: 'This method returns a single hosted file by its public ID.',
	},
	'files.getPublicFilePages': {
		riskLevel: 'read',
		description:
			"This method returns a page of a hosted PDF's rendered pages, with their dimensions.",
	},
	'folders.addVideoToProject': {
		riskLevel: 'write',
		description: 'Add a video to a folder.',
	},
	'folders.addVideosToProject': {
		riskLevel: 'write',
		description: 'Add a list of videos to a folder.',
	},
	'folders.createProject': {
		riskLevel: 'write',
		description: 'This method creates a new folder for the authenticated user.',
	},
	'folders.deleteProject': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'This method deletes the specified folder and optionally also the videos that it contains.',
	},
	'folders.editProject': {
		riskLevel: 'write',
		description: 'This method edits the specified folder.',
	},
	'folders.getFolderItems': {
		riskLevel: 'read',
		description: 'Get all the items in a folder.',
	},
	'folders.getFolderItemsForUsersByUserIdProjectsByProjectIdItems': {
		riskLevel: 'read',
		description: 'Get all the items in a folder.',
	},
	'folders.getPrivateToMeFolder': {
		riskLevel: 'read',
		description: "Get a user's private-to-me folder.",
	},
	'folders.getProject': {
		riskLevel: 'read',
		description: 'Get a specific folder.',
	},
	'folders.getProjectVideos': {
		riskLevel: 'read',
		description: 'Get all the videos in a folder.',
	},
	'folders.getProjects': {
		riskLevel: 'read',
		description: 'Get all the folders that belong to the user.',
	},
	'folders.removeVideoFromProject': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a video from a folder.',
	},
	'folders.removeVideosFromProject': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a list of videos from a folder.',
	},
	'groups.addVideoToGroup': {
		riskLevel: 'write',
		description: 'Add a video to a group.',
	},
	'groups.checkIfUserJoinedGroup': {
		riskLevel: 'read',
		description: 'Check if a user has joined a group.',
	},
	'groups.createGroup': {
		riskLevel: 'write',
		description: 'This method creates a new group.',
	},
	'groups.deleteGroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'This method deletes the specified group.',
	},
	'groups.deleteVideoFromGroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a video from a group.',
	},
	'groups.getAvailableVideoGroups': {
		riskLevel: 'read',
		description:
			'Get all the groups to which the user can add or remove a specific video.',
	},
	'groups.getGroup': {
		riskLevel: 'read',
		description: 'Get a specific group.',
	},
	'groups.getGroupMembers': {
		riskLevel: 'read',
		description: 'Get all the members of a group.',
	},
	'groups.getGroupVideo': {
		riskLevel: 'read',
		description: 'Get a specific video in a group.',
	},
	'groups.getGroupVideos': {
		riskLevel: 'read',
		description: 'Get all the videos in a group.',
	},
	'groups.getGroups': {
		riskLevel: 'read',
		description: 'This method returns every available group.',
	},
	'groups.getUserGroups': {
		riskLevel: 'read',
		description: 'Get all the groups that the user has joined.',
	},
	'groups.joinGroup': {
		riskLevel: 'write',
		description: 'Add the user to a group.',
	},
	'groups.leaveGroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove the user from a group.',
	},
	'likes.checkIfUserLikedVideo': {
		riskLevel: 'read',
		description: 'Check if the user has liked a video.',
	},
	'likes.getLikes': {
		riskLevel: 'read',
		description: 'Get all the videos that the user has liked.',
	},
	'likes.getVideoLikes': {
		riskLevel: 'read',
		description: 'Get all the users who have liked a video.',
	},
	'likes.getVodLikes': {
		riskLevel: 'read',
		description:
			'Get all the users who have liked a video on an On Demand page.',
	},
	'likes.likeVideo': {
		riskLevel: 'write',
		description: 'Cause the user to like a video.',
	},
	'likes.unlikeVideo': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cause the user to unlike a video.',
	},
	'onDemand.addVideoToVod': {
		riskLevel: 'write',
		description: 'Add a video to an On Demand page.',
	},
	'onDemand.addVodGenre': {
		riskLevel: 'write',
		description: 'Add a genre to an On Demand page.',
	},
	'onDemand.addVodPoster': {
		riskLevel: 'write',
		description: 'Add a poster to an On Demand page.',
	},
	'onDemand.addVodRegion': {
		riskLevel: 'write',
		description: 'Add a specific region to an On Demand page.',
	},
	'onDemand.createVod': {
		riskLevel: 'write',
		description: 'Create an On Demand page.',
	},
	'onDemand.createVodBackground': {
		riskLevel: 'write',
		description: 'Add a background to an On Demand page.',
	},
	'onDemand.createVodPromotion': {
		riskLevel: 'write',
		description: 'Add a promotion to an On Demand page.',
	},
	'onDemand.deleteVideoFromVod': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a video from an On Demand page.',
	},
	'onDemand.deleteVodBackground': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a background on an On Demand page.',
	},
	'onDemand.deleteVodDraft': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an On Demand page.',
	},
	'onDemand.deleteVodGenre': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a genre from an On Demand page.',
	},
	'onDemand.deleteVodPromotion': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a promotion on an On Demand page.',
	},
	'onDemand.deleteVodRegion': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a specific region from an On Demand page.',
	},
	'onDemand.deleteVodRegions': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a list of regions from an On Demand page.',
	},
	'onDemand.editVod': {
		riskLevel: 'write',
		description: 'Edit an On Demand page.',
	},
	'onDemand.editVodBackground': {
		riskLevel: 'write',
		description: 'Edit a background on an On Demand page.',
	},
	'onDemand.editVodPoster': {
		riskLevel: 'write',
		description: 'Edit a poster on an On Demand page.',
	},
	'onDemand.getGenreVod': {
		riskLevel: 'read',
		description: 'Get a specific On Demand page in a genre.',
	},
	'onDemand.getGenreVods': {
		riskLevel: 'read',
		description: 'Get all the On Demand pages in a genre.',
	},
	'onDemand.getRegion': {
		riskLevel: 'read',
		description: 'Get a specific On Demand region.',
	},
	'onDemand.getRegions': {
		riskLevel: 'read',
		description: 'Get all the On Demand regions.',
	},
	'onDemand.getUserVods': {
		riskLevel: 'read',
		description: 'Get all the On Demand pages of the user.',
	},
	'onDemand.getVod': {
		riskLevel: 'read',
		description: 'Get a specific On Demand page.',
	},
	'onDemand.getVodBackground': {
		riskLevel: 'read',
		description: 'Get a specific background on an On Demand page.',
	},
	'onDemand.getVodBackgrounds': {
		riskLevel: 'read',
		description: 'Get all the backgrounds on an On Demand page.',
	},
	'onDemand.getVodGenre': {
		riskLevel: 'read',
		description: 'Get a specific On Demand genre.',
	},
	'onDemand.getVodGenreByOndemandId': {
		riskLevel: 'read',
		description: 'Check whether an On Demand page belongs to a specific genre.',
	},
	'onDemand.getVodGenres': {
		riskLevel: 'read',
		description: 'Get all On Demand genres.',
	},
	'onDemand.getVodGenresByOndemandId': {
		riskLevel: 'read',
		description: 'Get all the genres of an On Demand page.',
	},
	'onDemand.getVodPoster': {
		riskLevel: 'read',
		description: 'Get a specific poster on an On Demand page.',
	},
	'onDemand.getVodPosters': {
		riskLevel: 'read',
		description: 'Get all the posters on an On Demand page.',
	},
	'onDemand.getVodPromotion': {
		riskLevel: 'read',
		description: 'Get a specific promotion on an On Demand page.',
	},
	'onDemand.getVodPromotionCodes': {
		riskLevel: 'read',
		description: 'Get all the codes of a promotion on an On Demand page.',
	},
	'onDemand.getVodPromotions': {
		riskLevel: 'read',
		description: 'Get all the promotions on an On Demand page.',
	},
	'onDemand.getVodPurchases': {
		riskLevel: 'read',
		description: "Get all of the user's On Demand purchases and rentals.",
	},
	'onDemand.getVodRegion': {
		riskLevel: 'read',
		description: 'Get a specific region on an On Demand page.',
	},
	'onDemand.getVodRegions': {
		riskLevel: 'read',
		description: 'Get all the regions on an On Demand page.',
	},
	'onDemand.getVodSeason': {
		riskLevel: 'read',
		description: 'Get a specific season on an On Demand page.',
	},
	'onDemand.getVodSeasonVideos': {
		riskLevel: 'read',
		description: 'Get all the videos in a season on an On Demand page.',
	},
	'onDemand.getVodSeasons': {
		riskLevel: 'read',
		description: 'Get all the seasons on an On Demand page.',
	},
	'onDemand.getVodVideo': {
		riskLevel: 'read',
		description: 'Get a specific video on an On Demand page.',
	},
	'onDemand.getVodVideos': {
		riskLevel: 'read',
		description: 'Get all the videos on an On Demand page.',
	},
	'onDemand.setVodRegions': {
		riskLevel: 'write',
		description: 'Add a list of regions to an On Demand page.',
	},
	'personProfiles.activatePersonProfilePicture': {
		riskLevel: 'write',
		description: 'Activate a person profile thumbnail.',
	},
	'personProfiles.createPersonProfile': {
		riskLevel: 'write',
		description: 'Create a person profile.',
	},
	'personProfiles.createPersonProfilePicture': {
		riskLevel: 'write',
		description: 'Add a thumbnail upload slot for a person profile.',
	},
	'personProfiles.deletePersonProfile': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a person profile.',
	},
	'personProfiles.editPersonProfile': {
		riskLevel: 'write',
		description: 'Edit a person profile.',
	},
	'personProfiles.getPersonProfile': {
		riskLevel: 'read',
		description: 'Get a person profile.',
	},
	'personProfiles.getPersonProfilePictures': {
		riskLevel: 'read',
		description: 'Get all the thumbnails of a person profile.',
	},
	'personProfiles.getPersonProfiles': {
		riskLevel: 'read',
		description: 'Get all the person profiles of an account.',
	},
	'personProfiles.translatePersonProfileLocalizations': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Translate a person profile into its live events.',
	},
	'portfolios.addVideoToPortfolio': {
		riskLevel: 'write',
		description: 'Add a video to a portfolio.',
	},
	'portfolios.deleteVideoFromPortfolio': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a video from a portfolio.',
	},
	'portfolios.getPortfolio': {
		riskLevel: 'read',
		description: 'Get a specific portfolio.',
	},
	'portfolios.getPortfolioVideo': {
		riskLevel: 'read',
		description: 'Get a specific video in a portfolio.',
	},
	'portfolios.getPortfolioVideos': {
		riskLevel: 'read',
		description: 'Get all the videos in a portfolio.',
	},
	'portfolios.getPortfolios': {
		riskLevel: 'read',
		description: 'Get all the portfolios that belong to the user.',
	},
	'search.federatedSearchUserItems': {
		riskLevel: 'read',
		description: "Get the federated search results of the user's items.",
	},
	'showcases.addFolderToShowcases': {
		riskLevel: 'write',
		description: 'Add folder contents to showcases.',
	},
	'showcases.addVideoToShowcase': {
		riskLevel: 'write',
		description: 'Add a specific video to a showcase.',
	},
	'showcases.copyShowcase': {
		riskLevel: 'write',
		description: 'This method creates a copy of the specified showcase.',
	},
	'showcases.createShowcase': {
		riskLevel: 'write',
		description: 'This method creates a new showcase for the specified user.',
	},
	'showcases.createShowcaseCustomThumb': {
		riskLevel: 'write',
		description: 'Add a custom thumbnail to a showcase.',
	},
	'showcases.createShowcaseLogo': {
		riskLevel: 'write',
		description: 'Add a custom logo to a showcase.',
	},
	'showcases.deleteShowcase': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'This method deletes the specified showcase.',
	},
	'showcases.deleteShowcaseCustomThumbnail': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a custom showcase thumbnail.',
	},
	'showcases.deleteShowcaseLogo': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a custom showcase logo.',
	},
	'showcases.editShowcase': {
		riskLevel: 'write',
		description: 'This method edits the specified showcase.',
	},
	'showcases.getAvailableShowcaseVideos': {
		riskLevel: 'read',
		description:
			"Get all the user's videos that can be added to or removed from a showcase.",
	},
	'showcases.getAvailableVideoShowcases': {
		riskLevel: 'read',
		description:
			'Get all the showcases to which the user can add or remove a specific video.',
	},
	'showcases.getShowcase': {
		riskLevel: 'read',
		description: 'Get a specific showcase.',
	},
	'showcases.getShowcaseCustomThumbnail': {
		riskLevel: 'read',
		description: 'Get a specific custom showcase thumbnail.',
	},
	'showcases.getShowcaseCustomThumbs': {
		riskLevel: 'read',
		description: 'Get all the custom thumbnails of a showcase.',
	},
	'showcases.getShowcaseLogo': {
		riskLevel: 'read',
		description: 'Get a specific custom showcase logo.',
	},
	'showcases.getShowcaseLogos': {
		riskLevel: 'read',
		description: 'Get all the custom logos of a showcase.',
	},
	'showcases.getShowcaseVideo': {
		riskLevel: 'read',
		description: 'Get a specific video in a showcase.',
	},
	'showcases.getShowcaseVideos': {
		riskLevel: 'read',
		description: 'Get all the videos in a showcase.',
	},
	'showcases.getShowcases': {
		riskLevel: 'read',
		description: 'Get all the showcases that belong to the user.',
	},
	'showcases.removeVideoFromShowcase': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a video from a showcase.',
	},
	'showcases.replaceShowcaseCustomThumb': {
		riskLevel: 'write',
		description: 'Replace a custom showcase thumbnail.',
	},
	'showcases.replaceShowcaseLogo': {
		riskLevel: 'write',
		description: 'Replace a custom showcase logo.',
	},
	'showcases.replaceVideosInShowcase': {
		riskLevel: 'write',
		description: 'Replace all the videos in a showcase.',
	},
	'showcases.setVideoAsShowcaseFeatured': {
		riskLevel: 'write',
		description: 'Set the featured video of a showcase.',
	},
	'showcases.setVideoAsShowcaseThumbnail': {
		riskLevel: 'write',
		description: 'Create a thumbnail for a showcase from a showcase video.',
	},
	'showcases.updateShowcases': {
		riskLevel: 'write',
		description: 'Add videos and events to showcases.',
	},
	'tags.getTag': {
		riskLevel: 'read',
		description: 'This method returns the specified tag.',
	},
	'teams.backfillTeamCustomMetadata': {
		riskLevel: 'write',
		description: "Backfill a custom metadata value across a team's videos.",
	},
	'teams.getTeamCustomMetadataIncompleteVideos': {
		riskLevel: 'read',
		description: 'List videos missing mandatory custom metadata.',
	},
	'teams.getTeamCustomMetadataSettings': {
		riskLevel: 'read',
		description: "Get a team's custom metadata fields.",
	},
	'teams.getTeamInformation': {
		riskLevel: 'read',
		description: 'Get membership information about a team.',
	},
	'teams.getTeamInformationForUsersByUserIdTeamUsersByTeamUserId': {
		riskLevel: 'read',
		description: 'Get membership information about a team.',
	},
	'teams.getTeamRoleInformation': {
		riskLevel: 'read',
		description: "Get information about the user's role on a team.",
	},
	'teams.updateCustomMetadataFieldOptions': {
		riskLevel: 'write',
		description:
			"Add, rename, or remove a custom metadata field's allowed values.",
	},
	'teams.upsertCustomMetadataSettings': {
		riskLevel: 'write',
		description: "Create, update, or delete a team's custom metadata fields.",
	},
	'users.checkIfUserIsFollowing': {
		riskLevel: 'read',
		description: 'Check if the user is following another user.',
	},
	'users.createPicture': {
		riskLevel: 'write',
		description: "Add a picture to the user's account.",
	},
	'users.deleteFromWatchHistory': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Delete a specific video from the user's watch history.",
	},
	'users.deletePicture': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Delete a picture from the user's account.",
	},
	'users.deleteWatchHistory': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Delete the user's watch history.",
	},
	'users.editPicture': {
		riskLevel: 'write',
		description: "Edit a picture in the user's account.",
	},
	'users.editUser': {
		riskLevel: 'write',
		description: "Edit the user's account.",
	},
	'users.followUser': {
		riskLevel: 'write',
		description: 'Follow a specific user.',
	},
	'users.followUsers': {
		riskLevel: 'write',
		description: 'Follow a list of users.',
	},
	'users.getFeed': {
		riskLevel: 'read',
		description: "Get all the videos in the user's feed.",
	},
	'users.getFollowers': {
		riskLevel: 'read',
		description: 'Get all the followers of the user.',
	},
	'users.getPicture': {
		riskLevel: 'read',
		description: 'Get a specific picture that belongs to the user.',
	},
	'users.getPictures': {
		riskLevel: 'read',
		description: 'Get all the pictures that belong to the user.',
	},
	'users.getUser': {
		riskLevel: 'read',
		description: 'This method returns the authenticated user.',
	},
	'users.getUserFollowing': {
		riskLevel: 'read',
		description: 'Get all the users who are followed by the user.',
	},
	'users.getWatchHistory': {
		riskLevel: 'read',
		description: 'Get all the videos that a user has watched.',
	},
	'users.searchUsers': {
		riskLevel: 'read',
		description: 'This method returns user search results.',
	},
	'users.unfollowUser': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'This method causes the authenticated user to stop following another user.',
	},
	'videos.addOrRemoveMultipleAlbums': {
		riskLevel: 'write',
		description: 'Add or remove a video from a list of showcases.',
	},
	'videos.addVideoCredit': {
		riskLevel: 'write',
		description: 'Credit a user in a video.',
	},
	'videos.addVideoPrivacyDomain': {
		riskLevel: 'write',
		description: "Add a domain to a video's allowlist.",
	},
	'videos.addVideoPrivacyUser': {
		riskLevel: 'write',
		description: 'Permit a single user to access an unlisted video.',
	},
	'videos.addVideoPrivacyUsers': {
		riskLevel: 'write',
		description: 'Permit a list of users to access an unlisted video.',
	},
	'videos.addVideoTag': {
		riskLevel: 'write',
		description: 'Add a specific tag to a video.',
	},
	'videos.addVideoTags': {
		riskLevel: 'write',
		description: 'Add a list of tags to a video.',
	},
	'videos.askAiQuestion': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Ask a question about a video.',
	},
	'videos.availableUsers': {
		riskLevel: 'read',
		description: 'Get users who can be credited on a video.',
	},
	'videos.checkIfUserOwnsVideo': {
		riskLevel: 'read',
		description: 'Check if the user owns a video.',
	},
	'videos.checkVideoForTag': {
		riskLevel: 'read',
		description: 'Check if a tag has been added to a video.',
	},
	'videos.clipTrim': {
		riskLevel: 'write',
		description: 'Start a trim operation for a video.',
	},
	'videos.copyVideo': {
		riskLevel: 'write',
		description: 'This method creates a copy of the specified video.',
	},
	'videos.createAnimatedThumbset': {
		riskLevel: 'write',
		description: 'Create a set of animated thumbnails for a video.',
	},
	'videos.createAudioTrack': {
		riskLevel: 'write',
		description: 'Create an audio track for a video version.',
	},
	'videos.createChapter': {
		riskLevel: 'write',
		description: 'Add a chapter to a video.',
	},
	'videos.createChapterThumbnailOrUploadLink': {
		riskLevel: 'write',
		description:
			'Generate an upload link or timecode-based thumbnail for a saved video chapter.',
	},
	'videos.createComment': {
		riskLevel: 'write',
		description: 'Add a video comment to a video.',
	},
	'videos.createCommentReply': {
		riskLevel: 'write',
		description: 'Add a reply to a video comment.',
	},
	'videos.createTextTrack': {
		riskLevel: 'write',
		description: 'Add a text track to a video.',
	},
	'videos.createUnsavedChapterThumbnailOrUploadLink': {
		riskLevel: 'write',
		description:
			'Generate an upload link or timecode-based thumbnail for an unsaved video chapter.',
	},
	'videos.createVideoThumbnail': {
		riskLevel: 'write',
		description: 'Add a video thumbnail.',
	},
	'videos.createVideoVersion': {
		riskLevel: 'write',
		description: 'Add a version to a video.',
	},
	'videos.deleteAnimatedThumbset': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a set of animated thumbnails for a video.',
	},
	'videos.deleteAudioTrack': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an audio track from a video version.',
	},
	'videos.deleteChapter': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'This method deletes the specified chapter from a video.',
	},
	'videos.deleteChapterThumbnail': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a chapter thumbnail.',
	},
	'videos.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a video comment.',
	},
	'videos.deleteFragments': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Delete a video's fragments.",
	},
	'videos.deleteTextTrack': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'This method deletes the specified text track from a video.',
	},
	'videos.deleteVideo': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'This method deletes the specified video.',
	},
	'videos.deleteVideoCredit': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the credit for a user in a video.',
	},
	'videos.deleteVideoPrivacyDomain': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Remove a domain from a video's allowlist.",
	},
	'videos.deleteVideoPrivacyUser': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Restrict a user from viewing an unlisted video.',
	},
	'videos.deleteVideoTag': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a tag from a video.',
	},
	'videos.deleteVideoThumbnail': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a video thumbnail.',
	},
	'videos.deleteVideoVersion': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a video version.',
	},
	'videos.deleteVideos': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Delete a user's videos.",
	},
	'videos.editAiTexttrack': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Edit text track segments.',
	},
	'videos.editAudioTrack': {
		riskLevel: 'write',
		description: 'Edit an audio track for a video version.',
	},
	'videos.editChapter': {
		riskLevel: 'write',
		description: 'This method edits the specified chapter of a video.',
	},
	'videos.editComment': {
		riskLevel: 'write',
		description: 'Edit a video comment.',
	},
	'videos.editTextTrack': {
		riskLevel: 'write',
		description: 'This method edits the specified text track of a video.',
	},
	'videos.editVideo': {
		riskLevel: 'write',
		description: 'This method edits the specified video.',
	},
	'videos.editVideoCredit': {
		riskLevel: 'write',
		description: 'Edit the credit for a user in a video.',
	},
	'videos.editVideoThumbnail': {
		riskLevel: 'write',
		description: 'Edit a video thumbnail.',
	},
	'videos.editVideoVersion': {
		riskLevel: 'write',
		description: 'Edit a video version.',
	},
	'videos.getAiLanguages': {
		riskLevel: 'read',
		description: 'Get supported languages for AI features.',
	},
	'videos.getAiMetadata': {
		riskLevel: 'read',
		description: 'Get AI-generated video metadata.',
	},
	'videos.getAiQuestions': {
		riskLevel: 'read',
		description: 'Get suggested questions for a video.',
	},
	'videos.getAiTranscribeStatus': {
		riskLevel: 'read',
		description: 'Get AI transcription status for a video.',
	},
	'videos.getAiTranslateDubbingStatus': {
		riskLevel: 'read',
		description: 'Get AI dubbing status for a video.',
	},
	'videos.getAiTranslateSubtitlesStatus': {
		riskLevel: 'read',
		description: 'Get AI subtitle translation status for a video.',
	},
	'videos.getAllAnimatedThumbset': {
		riskLevel: 'read',
		description: 'Get all the animated thumbnails of a video.',
	},
	'videos.getAnimatedThumbset': {
		riskLevel: 'read',
		description: 'Get a specific set of animated thumbnails.',
	},
	'videos.getAnimatedThumbsetStatus': {
		riskLevel: 'read',
		description: 'Get the status of a set of animated thumbnails.',
	},
	'videos.getAppearances': {
		riskLevel: 'read',
		description: 'Get all the videos in which the user appears.',
	},
	'videos.getAudioTrack': {
		riskLevel: 'read',
		description: 'Get an audio track for a video version.',
	},
	'videos.getAudioTracks': {
		riskLevel: 'read',
		description: 'Get all audio tracks for a video version.',
	},
	'videos.getAudiotrackDownloads': {
		riskLevel: 'read',
		description:
			'Get a list of downloadable file links for a video with an alternate audio track.',
	},
	'videos.getCcLicenses': {
		riskLevel: 'read',
		description: 'Get all Creative Commons licenses.',
	},
	'videos.getChapter': {
		riskLevel: 'read',
		description: 'Get a specific chapter.',
	},
	'videos.getChapterThumbnail': {
		riskLevel: 'read',
		description:
			'Get a single chapter thumbnail associated with a saved video chapter.',
	},
	'videos.getChapterThumbnails': {
		riskLevel: 'read',
		description:
			'Get all the thumbnails associated with a saved video chapter.',
	},
	'videos.getChapters': {
		riskLevel: 'read',
		description: 'Get all the chapters of a video.',
	},
	'videos.getComment': {
		riskLevel: 'read',
		description: 'Get a specific video comment.',
	},
	'videos.getCommentReplies': {
		riskLevel: 'read',
		description: 'Get all the replies to a video comment.',
	},
	'videos.getComments': {
		riskLevel: 'read',
		description: 'Get all the video comments on a video.',
	},
	'videos.getContentRatings': {
		riskLevel: 'read',
		description: 'Get all content ratings.',
	},
	'videos.getFragments': {
		riskLevel: 'read',
		description: 'Get all the fragments for a video.',
	},
	'videos.getLanguages': {
		riskLevel: 'read',
		description: 'This method returns all available video languages.',
	},
	'videos.getRelatedVideos': {
		riskLevel: 'read',
		description: 'Get all the related videos of a video.',
	},
	'videos.getReportReasons': {
		riskLevel: 'read',
		description: 'Get the reasons that content can be reported.',
	},
	'videos.getTextTrack': {
		riskLevel: 'read',
		description: 'Get a specific text track.',
	},
	'videos.getTextTracks': {
		riskLevel: 'read',
		description: 'Get all the text tracks of a video.',
	},
	'videos.getTranscript': {
		riskLevel: 'read',
		description: 'Get transcript segments.',
	},
	'videos.getTranscriptMetadata': {
		riskLevel: 'read',
		description: 'Get the transcript metadata of a text track.',
	},
	'videos.getUnsavedChapterThumbnail': {
		riskLevel: 'read',
		description:
			'Get a single chapter thumbnail associated with an unsaved video chapter.',
	},
	'videos.getVersionThumbnail': {
		riskLevel: 'read',
		description: 'Get the thumbnail for a video version.',
	},
	'videos.getVideo': {
		riskLevel: 'read',
		description: 'Get a specific video.',
	},
	'videos.getVideoAlbums': {
		riskLevel: 'read',
		description: 'Get all the showcases that contain a video.',
	},
	'videos.getVideoCredit': {
		riskLevel: 'read',
		description: 'Get a specific credited user in a video.',
	},
	'videos.getVideoCredits': {
		riskLevel: 'read',
		description: 'Get all the credited users in a video.',
	},
	'videos.getVideoPrivacyDomains': {
		riskLevel: 'read',
		description: "Get all the domains on a video's allowlist.",
	},
	'videos.getVideoPrivacyUsers': {
		riskLevel: 'read',
		description: 'Get the users who can access an unlisted video.',
	},
	'videos.getVideoReportingReasons': {
		riskLevel: 'read',
		description: 'Get the reasons that videos can be reported.',
	},
	'videos.getVideoTags': {
		riskLevel: 'read',
		description: 'Get all the tags of a video.',
	},
	'videos.getVideoThumbnail': {
		riskLevel: 'read',
		description: 'Get a specific video thumbnail.',
	},
	'videos.getVideoThumbnails': {
		riskLevel: 'read',
		description: 'Get all the thumbnails of a video.',
	},
	'videos.getVideoVersion': {
		riskLevel: 'read',
		description: 'Get a specific video version.',
	},
	'videos.getVideoVersions': {
		riskLevel: 'read',
		description: 'Get all the versions of a video.',
	},
	'videos.getVideos': {
		riskLevel: 'read',
		description: 'Get all the videos that the user has uploaded.',
	},
	'videos.getVideosWithTag': {
		riskLevel: 'read',
		description: 'Get all the videos with a specific tag.',
	},
	'videos.putFragments': {
		riskLevel: 'write',
		description: "Update a video's fragments.",
	},
	'videos.searchVideos': {
		riskLevel: 'read',
		description:
			'This method returns all the videos that match custom search criteria.',
	},
	'videos.setChapterThumbnailActive': {
		riskLevel: 'write',
		description: 'Set a chapter thumbnail as active.',
	},
	'videos.startAiTranscribe': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Start AI transcription for a video.',
	},
	'videos.startAiTranslateDubbing': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Start AI audio dubbing for a video.',
	},
	'videos.startAiTranslateSubtitles': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Start AI subtitle translation for a video.',
	},
	'videos.updateVideoCustomMetadata': {
		riskLevel: 'write',
		description: 'Set custom metadata values for a video.',
	},
	'videos.uploadVideo': {
		riskLevel: 'write',
		description:
			'This method begins the video upload process for the authenticated user.',
	},
	'watchLaterQueue.addVideoToWatchLater': {
		riskLevel: 'write',
		description: "Add a video to the user's Watch Later queue.",
	},
	'watchLaterQueue.checkWatchLaterQueue': {
		riskLevel: 'read',
		description:
			'Check if the user has added a video to their Watch Later queue.',
	},
	'watchLaterQueue.deleteVideoFromWatchLater': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Remove a video from the user's Watch Later queue.",
	},
	'watchLaterQueue.getWatchLaterQueue': {
		riskLevel: 'read',
		description: "Get all the videos in the user's Watch Later queue.",
	},
} as const satisfies RequiredPluginEndpointMeta<typeof vimeoEndpointsNested>;

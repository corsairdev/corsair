// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { schemaEntry } from '../openapi-schema';
import { createOperation as op } from '../operations';
export const socialfetchEndpointsNested = {
	account: {
		getBalance: op('account.getBalance'),
		whoami: op('account.whoami'),
	},
	airbnb: {
		getListing: op('airbnb.getListing'),
		getListingAvailability: op('airbnb.getListingAvailability'),
		listListingReviews: op('airbnb.listListingReviews'),
		searchStays: op('airbnb.searchStays'),
	},
	amazon: {
		getShop: op('amazon.getShop'),
	},
	appleAppStore: {
		getApp: op('appleAppStore.getApp'),
		getAppDetails: op('appleAppStore.getAppDetails'),
		getApps: op('appleAppStore.getApps'),
		getDeveloper: op('appleAppStore.getDeveloper'),
		listCharts: op('appleAppStore.listCharts'),
		listInAppPurchases: op('appleAppStore.listInAppPurchases'),
		listReviews: op('appleAppStore.listReviews'),
		searchApps: op('appleAppStore.searchApps'),
	},
	appleMusic: {
		getAlbum: op('appleMusic.getAlbum'),
		getArtist: op('appleMusic.getArtist'),
		getTrack: op('appleMusic.getTrack'),
		search: op('appleMusic.search'),
	},
	behance: {
		getFreelanceBrief: op('behance.getFreelanceBrief'),
		getProfile: op('behance.getProfile'),
		getProject: op('behance.getProject'),
		getTag: op('behance.getTag'),
		listFeatured: op('behance.listFeatured'),
		listFreelanceBriefs: op('behance.listFreelanceBriefs'),
		listProfileProjects: op('behance.listProfileProjects'),
		listProjectsRecent: op('behance.listProjectsRecent'),
		listTags: op('behance.listTags'),
	},
	bing: {
		checkRank: op('bing.checkRank'),
		searchVideos: op('bing.searchVideos'),
		searchWeb: op('bing.searchWeb'),
		suggestSearches: op('bing.suggestSearches'),
	},
	bluesky: {
		getPost: op('bluesky.getPost'),
		getProfile: op('bluesky.getProfile'),
		getProfilePosts: op('bluesky.getProfilePosts'),
		searchPosts: op('bluesky.searchPosts'),
	},
	booking: {
		getProperty: op('booking.getProperty'),
		listPropertyReviews: op('booking.listPropertyReviews'),
		searchProperties: op('booking.searchProperties'),
	},
	composites: {
		getComments: op('composites.getComments'),
		getCreatorCard: op('composites.getCreatorCard'),
		getProfileEverywhere: op('composites.getProfileEverywhere'),
		searchBrandMentions: op('composites.searchBrandMentions'),
		searchCreators: op('composites.searchCreators'),
		vetCreator: op('composites.vetCreator'),
	},
	cosmos: {
		getCollection: op('cosmos.getCollection'),
		getPost: op('cosmos.getPost'),
		getProfile: op('cosmos.getProfile'),
		listCollectionPosts: op('cosmos.listCollectionPosts'),
		listProfileCollections: op('cosmos.listProfileCollections'),
		listProfilePosts: op('cosmos.listProfilePosts'),
		searchPosts: op('cosmos.searchPosts'),
	},
	dailymotion: {
		getPlaylist: op('dailymotion.getPlaylist'),
		getShortsFeed: op('dailymotion.getShortsFeed'),
		getUser: op('dailymotion.getUser'),
		getVideo: op('dailymotion.getVideo'),
		getVideoSubtitles: op('dailymotion.getVideoSubtitles'),
		getVideoTranscript: op('dailymotion.getVideoTranscript'),
		listCategoryVideos: op('dailymotion.listCategoryVideos'),
		listChannels: op('dailymotion.listChannels'),
		listCommentReplies: op('dailymotion.listCommentReplies'),
		listHashtagVideos: op('dailymotion.listHashtagVideos'),
		listRelatedVideos: op('dailymotion.listRelatedVideos'),
		listUserFollowers: op('dailymotion.listUserFollowers'),
		listUserFollowing: op('dailymotion.listUserFollowing'),
		listUserPlaylists: op('dailymotion.listUserPlaylists'),
		listUserVideos: op('dailymotion.listUserVideos'),
		listVideoComments: op('dailymotion.listVideoComments'),
		searchUsers: op('dailymotion.searchUsers'),
		searchVideos: op('dailymotion.searchVideos'),
	},
	deezer: {
		getAlbum: op('deezer.getAlbum'),
		getAlbumByUpc: op('deezer.getAlbumByUpc'),
		getAlbums: op('deezer.getAlbums'),
		getArtist: op('deezer.getArtist'),
		getArtistMix: op('deezer.getArtistMix'),
		getArtists: op('deezer.getArtists'),
		getCharts: op('deezer.getCharts'),
		getEpisode: op('deezer.getEpisode'),
		getEvent: op('deezer.getEvent'),
		getOembed: op('deezer.getOembed'),
		getPages: op('deezer.getPages'),
		getPlaylist: op('deezer.getPlaylist'),
		getPlaylists: op('deezer.getPlaylists'),
		getShow: op('deezer.getShow'),
		getStation: op('deezer.getStation'),
		getTrack: op('deezer.getTrack'),
		getTrackByIsrc: op('deezer.getTrackByIsrc'),
		getTrackLyrics: op('deezer.getTrackLyrics'),
		getTracks: op('deezer.getTracks'),
		getUser: op('deezer.getUser'),
		listArtistAlbums: op('deezer.listArtistAlbums'),
		listArtistEvents: op('deezer.listArtistEvents'),
		listArtistPlaylists: op('deezer.listArtistPlaylists'),
		listArtistTopTracks: op('deezer.listArtistTopTracks'),
		listEvents: op('deezer.listEvents'),
		listGenreArtists: op('deezer.listGenreArtists'),
		listGenres: op('deezer.listGenres'),
		listPlaylistTracks: op('deezer.listPlaylistTracks'),
		listRadioTracks: op('deezer.listRadioTracks'),
		listRadios: op('deezer.listRadios'),
		listRelatedArtists: op('deezer.listRelatedArtists'),
		listShowEpisodes: op('deezer.listShowEpisodes'),
		listUserConnections: op('deezer.listUserConnections'),
		listUserLibrary: op('deezer.listUserLibrary'),
		listUserPlaylists: op('deezer.listUserPlaylists'),
		search: op('deezer.search'),
	},
	devTo: {
		getArticle: op('devTo.getArticle'),
		getArticleDetails: op('devTo.getArticleDetails'),
		getComment: op('devTo.getComment'),
		getOrganization: op('devTo.getOrganization'),
		getPodcastEpisode: op('devTo.getPodcastEpisode'),
		getTag: op('devTo.getTag'),
		getTrend: op('devTo.getTrend'),
		getUser: op('devTo.getUser'),
		getUserProfile: op('devTo.getUserProfile'),
		listArticleComments: op('devTo.listArticleComments'),
		listArticles: op('devTo.listArticles'),
		listCommunities: op('devTo.listCommunities'),
		listEvents: op('devTo.listEvents'),
		listFeed: op('devTo.listFeed'),
		listOrganizationMembers: op('devTo.listOrganizationMembers'),
		listOrganizations: op('devTo.listOrganizations'),
		listPodcastEpisodes: op('devTo.listPodcastEpisodes'),
		listTags: op('devTo.listTags'),
		listTrends: op('devTo.listTrends'),
		listVideos: op('devTo.listVideos'),
		searchArticles: op('devTo.searchArticles'),
	},
	discord: {
		getAnnouncement: op('discord.getAnnouncement'),
		getApplication: op('discord.getApplication'),
		getGame: op('discord.getGame'),
		getInvite: op('discord.getInvite'),
		getServer: op('discord.getServer'),
		getServerWidget: op('discord.getServerWidget'),
		getTemplate: op('discord.getTemplate'),
		listAnnouncementIndex: op('discord.listAnnouncementIndex'),
		listAnnouncements: op('discord.listAnnouncements'),
		listApplicationCollections: op('discord.listApplicationCollections'),
		listApplicationIndex: op('discord.listApplicationIndex'),
		listGameIndex: op('discord.listGameIndex'),
		listServerIndex: op('discord.listServerIndex'),
		listServers: op('discord.listServers'),
		listSimilarApplications: op('discord.listSimilarApplications'),
		listTrendingGames: op('discord.listTrendingGames'),
		searchServers: op('discord.searchServers'),
	},
	douyin: {
		getProfile: op('douyin.getProfile'),
		getTrending: op('douyin.getTrending'),
		getVideo: op('douyin.getVideo'),
		listProfileVideos: op('douyin.listProfileVideos'),
		listVideoComments: op('douyin.listVideoComments'),
	},
	dribbble: {
		getBrief: op('dribbble.getBrief'),
		getCollection: op('dribbble.getCollection'),
		getJob: op('dribbble.getJob'),
		getProfile: op('dribbble.getProfile'),
		getProfileReviews: op('dribbble.getProfileReviews'),
		getService: op('dribbble.getService'),
		getStory: op('dribbble.getStory'),
		listProfileArticles: op('dribbble.listProfileArticles'),
		listProfileCollections: op('dribbble.listProfileCollections'),
		listProfileMembers: op('dribbble.listProfileMembers'),
		listProfileServices: op('dribbble.listProfileServices'),
		listProfileShots: op('dribbble.listProfileShots'),
		listStories: op('dribbble.listStories'),
		searchBriefs: op('dribbble.searchBriefs'),
		searchDesigners: op('dribbble.searchDesigners'),
		searchJobs: op('dribbble.searchJobs'),
		searchServices: op('dribbble.searchServices'),
	},
	duckDuckGo: {
		checkRank: op('duckDuckGo.checkRank'),
		getInstantAnswer: op('duckDuckGo.getInstantAnswer'),
		searchImages: op('duckDuckGo.searchImages'),
		searchNews: op('duckDuckGo.searchNews'),
		searchVideos: op('duckDuckGo.searchVideos'),
		searchWeb: op('duckDuckGo.searchWeb'),
		suggestSearches: op('duckDuckGo.suggestSearches'),
	},
	economy: {
		getConsumerSpend: op('economy.getConsumerSpend'),
		getGovernmentSpend: op('economy.getGovernmentSpend'),
		getImports: op('economy.getImports'),
		getTourismSpend: op('economy.getTourismSpend'),
		searchGovernmentContracts: op('economy.searchGovernmentContracts'),
	},
	etsy: {
		getListing: op('etsy.getListing'),
		listSearchSuggestions: op('etsy.listSearchSuggestions'),
		listShopListings: op('etsy.listShopListings'),
		listSimilarListings: op('etsy.listSimilarListings'),
	},
	facebook: {
		getAdLibraryAd: op('facebook.getAdLibraryAd'),
		getAlbumPhotos: op('facebook.getAlbumPhotos'),
		getEvent: op('facebook.getEvent'),
		getGroup: op('facebook.getGroup'),
		getMarketplaceItem: op('facebook.getMarketplaceItem'),
		getPageReviews: op('facebook.getPageReviews'),
		getPost: op('facebook.getPost'),
		getPostCommentReplies: op('facebook.getPostCommentReplies'),
		getPostComments: op('facebook.getPostComments'),
		getPostTranscript: op('facebook.getPostTranscript'),
		getProfile: op('facebook.getProfile'),
		getProfileAlbums: op('facebook.getProfileAlbums'),
		getProfileEvents: op('facebook.getProfileEvents'),
		getProfilePhotos: op('facebook.getProfilePhotos'),
		getProfilePosts: op('facebook.getProfilePosts'),
		getProfileReels: op('facebook.getProfileReels'),
		listCityEvents: op('facebook.listCityEvents'),
		listCompanyAds: op('facebook.listCompanyAds'),
		listGroupPosts: op('facebook.listGroupPosts'),
		searchAdLibraryAds: op('facebook.searchAdLibraryAds'),
		searchAdLibraryCompanies: op('facebook.searchAdLibraryCompanies'),
		searchEvents: op('facebook.searchEvents'),
		searchMarketplace: op('facebook.searchMarketplace'),
		searchMarketplaceLocations: op('facebook.searchMarketplaceLocations'),
		searchPeople: op('facebook.searchPeople'),
		searchVideos: op('facebook.searchVideos'),
	},
	fandom: {
		getDiscussionThread: op('fandom.getDiscussionThread'),
		getPage: op('fandom.getPage'),
		getWiki: op('fandom.getWiki'),
		listActivity: op('fandom.listActivity'),
		listArticleComments: op('fandom.listArticleComments'),
		listCategoryMembers: op('fandom.listCategoryMembers'),
		listDiscussions: op('fandom.listDiscussions'),
		listPages: op('fandom.listPages'),
		listRecentChanges: op('fandom.listRecentChanges'),
		search: op('fandom.search'),
	},
	flickr: {
		getAlbum: op('flickr.getAlbum'),
		getGallery: op('flickr.getGallery'),
		getGroup: op('flickr.getGroup'),
		getPhoto: op('flickr.getPhoto'),
		getPhotoContexts: op('flickr.getPhotoContexts'),
		getPhotoExif: op('flickr.getPhotoExif'),
		getUser: op('flickr.getUser'),
		listCommonsInstitutions: op('flickr.listCommonsInstitutions'),
		listExplore: op('flickr.listExplore'),
		listGalleryComments: op('flickr.listGalleryComments'),
		listGroupDiscussionReplies: op('flickr.listGroupDiscussionReplies'),
		listGroupDiscussions: op('flickr.listGroupDiscussions'),
		listGroupPhotos: op('flickr.listGroupPhotos'),
		listLatest: op('flickr.listLatest'),
		listPhotoComments: op('flickr.listPhotoComments'),
		listPhotoFavorites: op('flickr.listPhotoFavorites'),
		listRelatedTags: op('flickr.listRelatedTags'),
		listTagPhotos: op('flickr.listTagPhotos'),
		listTrendingTags: op('flickr.listTrendingTags'),
		listUserAlbums: op('flickr.listUserAlbums'),
		listUserFavorites: op('flickr.listUserFavorites'),
		listUserFollowing: op('flickr.listUserFollowing'),
		listUserGalleries: op('flickr.listUserGalleries'),
		listUserGroups: op('flickr.listUserGroups'),
		listUserPhotos: op('flickr.listUserPhotos'),
		listUserPhotosOf: op('flickr.listUserPhotosOf'),
		listUserTags: op('flickr.listUserTags'),
		searchGroups: op('flickr.searchGroups'),
		searchPhotos: op('flickr.searchPhotos'),
		searchUserPhotos: op('flickr.searchUserPhotos'),
		searchUsers: op('flickr.searchUsers'),
	},
	g2: {
		getCategory: op('g2.getCategory'),
		getProduct: op('g2.getProduct'),
		getSeller: op('g2.getSeller'),
		listCategories: op('g2.listCategories'),
		listProductReviews: op('g2.listProductReviews'),
		listProducts: op('g2.listProducts'),
		listSellerProducts: op('g2.listSellerProducts'),
	},
	gab: {
		getPost: op('gab.getPost'),
		getProfile: op('gab.getProfile'),
		listPostComments: op('gab.listPostComments'),
		listProfilePosts: op('gab.listProfilePosts'),
		searchGroups: op('gab.searchGroups'),
		searchPosts: op('gab.searchPosts'),
		searchProfiles: op('gab.searchProfiles'),
	},
	github: {
		getProfile: op('github.getProfile'),
		getProfileContributions: op('github.getProfileContributions'),
		getRepository: op('github.getRepository'),
		listProfileActivity: op('github.listProfileActivity'),
		listProfileFollowers: op('github.listProfileFollowers'),
		listProfileFollowing: op('github.listProfileFollowing'),
		listProfilePullRequests: op('github.listProfilePullRequests'),
		listProfileRepositories: op('github.listProfileRepositories'),
		listTrendingDevelopers: op('github.listTrendingDevelopers'),
		listTrendingRepositories: op('github.listTrendingRepositories'),
	},
	goodreads: {
		getAuthor: op('goodreads.getAuthor'),
		getBook: op('goodreads.getBook'),
		getList: op('goodreads.getList'),
		getSeries: op('goodreads.getSeries'),
		listAuthorBooks: op('goodreads.listAuthorBooks'),
		listBookEditions: op('goodreads.listBookEditions'),
		listBookReviews: op('goodreads.listBookReviews'),
		listLists: op('goodreads.listLists'),
		listQuotes: op('goodreads.listQuotes'),
		listReviewComments: op('goodreads.listReviewComments'),
		searchBooks: op('goodreads.searchBooks'),
	},
	google: {
		getAdLibraryAd: op('google.getAdLibraryAd'),
		listCompanyAds: op('google.listCompanyAds'),
		searchAdLibraryAdvertisers: op('google.searchAdLibraryAdvertisers'),
	},
	googleMaps: {
		getBusiness: op('googleMaps.getBusiness'),
		searchBusinesses: op('googleMaps.searchBusinesses'),
	},
	googleNews: {
		getHome: op('googleNews.getHome'),
		getStory: op('googleNews.getStory'),
		listHeadlines: op('googleNews.listHeadlines'),
		listPublisherArticles: op('googleNews.listPublisherArticles'),
		listSections: op('googleNews.listSections'),
		listTopStories: op('googleNews.listTopStories'),
		listTopicArticles: op('googleNews.listTopicArticles'),
		resolveArticles: op('googleNews.resolveArticles'),
		resolveTopic: op('googleNews.resolveTopic'),
		search: op('googleNews.search'),
		suggest: op('googleNews.suggest'),
	},
	googlePlay: {
		getApp: op('googlePlay.getApp'),
		getDeveloper: op('googlePlay.getDeveloper'),
		listCategories: op('googlePlay.listCategories'),
		listCharts: op('googlePlay.listCharts'),
		listLanguages: op('googlePlay.listLanguages'),
		listReviews: op('googlePlay.listReviews'),
		listStorefronts: op('googlePlay.listStorefronts'),
		listSuggestions: op('googlePlay.listSuggestions'),
		searchApps: op('googlePlay.searchApps'),
	},
	googleShopping: {
		getProduct: op('googleShopping.getProduct'),
		getProductPriceHistory: op('googleShopping.getProductPriceHistory'),
		getProductReviews: op('googleShopping.getProductReviews'),
		getProductSellers: op('googleShopping.getProductSellers'),
		search: op('googleShopping.search'),
	},
	googleTrends: {
		getInterestByRegion: op('googleTrends.getInterestByRegion'),
		getInterestOverTime: op('googleTrends.getInterestOverTime'),
		getRelatedQueries: op('googleTrends.getRelatedQueries'),
		getReport: op('googleTrends.getReport'),
		listCategories: op('googleTrends.listCategories'),
		listGeos: op('googleTrends.listGeos'),
		listSuggestions: op('googleTrends.listSuggestions'),
		listTrending: op('googleTrends.listTrending'),
		listTrendingHeadlines: op('googleTrends.listTrendingHeadlines'),
	},
	gumroad: {
		getCreator: op('gumroad.getCreator'),
		getPost: op('gumroad.getPost'),
		getProduct: op('gumroad.getProduct'),
		getProductDetails: op('gumroad.getProductDetails'),
		getWishlist: op('gumroad.getWishlist'),
		listCategories: op('gumroad.listCategories'),
		listCreatorPosts: op('gumroad.listCreatorPosts'),
		listCreatorProducts: op('gumroad.listCreatorProducts'),
		listPostComments: op('gumroad.listPostComments'),
		listProductCallSlots: op('gumroad.listProductCallSlots'),
		listProductRelated: op('gumroad.listProductRelated'),
		listProductReviews: op('gumroad.listProductReviews'),
		listSearchSuggestions: op('gumroad.listSearchSuggestions'),
		listWishlistItems: op('gumroad.listWishlistItems'),
		search: op('gumroad.search'),
		searchTags: op('gumroad.searchTags'),
	},
	gumtree: {
		getFilters: op('gumtree.getFilters'),
		getListing: op('gumtree.getListing'),
		getSeller: op('gumtree.getSeller'),
		listCategories: op('gumtree.listCategories'),
		listLocationAreas: op('gumtree.listLocationAreas'),
		listSellerListings: op('gumtree.listSellerListings'),
		listSimilarListings: op('gumtree.listSimilarListings'),
		listTrendingSearches: op('gumtree.listTrendingSearches'),
		searchListings: op('gumtree.searchListings'),
		searchLocations: op('gumtree.searchLocations'),
		suggestSearches: op('gumtree.suggestSearches'),
	},
	hackerNews: {
		getCommentContext: op('hackerNews.getCommentContext'),
		getItem: op('hackerNews.getItem'),
		getMaxItem: op('hackerNews.getMaxItem'),
		getStory: op('hackerNews.getStory'),
		getStoryComments: op('hackerNews.getStoryComments'),
		getUpdates: op('hackerNews.getUpdates'),
		getUserComments: op('hackerNews.getUserComments'),
		getUserFavorites: op('hackerNews.getUserFavorites'),
		getUserProfile: op('hackerNews.getUserProfile'),
		getUserSubmissions: op('hackerNews.getUserSubmissions'),
		listFeed: op('hackerNews.listFeed'),
		listWhoIsHiring: op('hackerNews.listWhoIsHiring'),
		search: op('hackerNews.search'),
	},
	hm: {
		getProduct: op('hm.getProduct'),
		getProductSuppliers: op('hm.getProductSuppliers'),
		listCategories: op('hm.listCategories'),
		listCountries: op('hm.listCountries'),
		listProductReviews: op('hm.listProductReviews'),
		listStores: op('hm.listStores'),
		searchProducts: op('hm.searchProducts'),
		suggestSearches: op('hm.suggestSearches'),
	},
	homeDepot: {
		getProduct: op('homeDepot.getProduct'),
		getProductQuestions: op('homeDepot.getProductQuestions'),
		getProductReviews: op('homeDepot.getProductReviews'),
		listStores: op('homeDepot.listStores'),
		search: op('homeDepot.search'),
	},
	huggingFace: {
		getAccount: op('huggingFace.getAccount'),
		getCollection: op('huggingFace.getCollection'),
		getDataset: op('huggingFace.getDataset'),
		getDatasetStatistics: op('huggingFace.getDatasetStatistics'),
		getDatasetViewer: op('huggingFace.getDatasetViewer'),
		getDiscussion: op('huggingFace.getDiscussion'),
		getKernel: op('huggingFace.getKernel'),
		getModel: op('huggingFace.getModel'),
		getPaper: op('huggingFace.getPaper'),
		getPaperContent: op('huggingFace.getPaperContent'),
		getProfile: op('huggingFace.getProfile'),
		getReadme: op('huggingFace.getReadme'),
		getSpace: op('huggingFace.getSpace'),
		listAccountRepos: op('huggingFace.listAccountRepos'),
		listActivity: op('huggingFace.listActivity'),
		listBlogPosts: op('huggingFace.listBlogPosts'),
		listBuckets: op('huggingFace.listBuckets'),
		listChanges: op('huggingFace.listChanges'),
		listCommits: op('huggingFace.listCommits'),
		listDailyPapers: op('huggingFace.listDailyPapers'),
		listDatasetRows: op('huggingFace.listDatasetRows'),
		listDiscussions: op('huggingFace.listDiscussions'),
		listFiles: op('huggingFace.listFiles'),
		listFollowers: op('huggingFace.listFollowers'),
		listFollowing: op('huggingFace.listFollowing'),
		listInferenceModels: op('huggingFace.listInferenceModels'),
		listLikers: op('huggingFace.listLikers'),
		listLikes: op('huggingFace.listLikes'),
		listOrganizationMembers: op('huggingFace.listOrganizationMembers'),
		listPaperRepos: op('huggingFace.listPaperRepos'),
		listPosts: op('huggingFace.listPosts'),
		listTags: op('huggingFace.listTags'),
		listTrending: op('huggingFace.listTrending'),
		searchAll: op('huggingFace.searchAll'),
		searchCollections: op('huggingFace.searchCollections'),
		searchDatasets: op('huggingFace.searchDatasets'),
		searchKernels: op('huggingFace.searchKernels'),
		searchModels: op('huggingFace.searchModels'),
		searchPapers: op('huggingFace.searchPapers'),
		searchReadmes: op('huggingFace.searchReadmes'),
		searchSpaces: op('huggingFace.searchSpaces'),
		searchSpacesByDescription: op('huggingFace.searchSpacesByDescription'),
	},
	instagram: {
		getAudio: op('instagram.getAudio'),
		getHashtag: op('instagram.getHashtag'),
		getHighlight: op('instagram.getHighlight'),
		getLocation: op('instagram.getLocation'),
		getMedia: op('instagram.getMedia'),
		getMediaTranscript: op('instagram.getMediaTranscript'),
		getProfile: op('instagram.getProfile'),
		getProfileEngagement: op('instagram.getProfileEngagement'),
		getProfileHighlights: op('instagram.getProfileHighlights'),
		getProfileStories: op('instagram.getProfileStories'),
		getStory: op('instagram.getStory'),
		getTopic: op('instagram.getTopic'),
		listAudioMedia: op('instagram.listAudioMedia'),
		listCommentLikers: op('instagram.listCommentLikers'),
		listCommentReplies: op('instagram.listCommentReplies'),
		listHashtagMedia: op('instagram.listHashtagMedia'),
		listLocationMedia: op('instagram.listLocationMedia'),
		listMediaComments: op('instagram.listMediaComments'),
		listMediaLikers: op('instagram.listMediaLikers'),
		listProfileFollowers: op('instagram.listProfileFollowers'),
		listProfileFollowing: op('instagram.listProfileFollowing'),
		listProfileMedia: op('instagram.listProfileMedia'),
		listSimilarProfiles: op('instagram.listSimilarProfiles'),
		listTrendingReels: op('instagram.listTrendingReels'),
		searchAudio: op('instagram.searchAudio'),
		searchHashtags: op('instagram.searchHashtags'),
		searchLocations: op('instagram.searchLocations'),
		searchProfileFollowers: op('instagram.searchProfileFollowers'),
		searchProfileFollowing: op('instagram.searchProfileFollowing'),
		searchProfiles: op('instagram.searchProfiles'),
		searchReels: op('instagram.searchReels'),
	},
	jobs: {
		create: op('jobs.create'),
		get: op('jobs.get'),
	},
	kick: {
		getCategory: op('kick.getCategory'),
		getChannel: op('kick.getChannel'),
		getChannelLeaderboard: op('kick.getChannelLeaderboard'),
		getChannelLivestream: op('kick.getChannelLivestream'),
		getClip: op('kick.getClip'),
		getClipTranscript: op('kick.getClipTranscript'),
		getUser: op('kick.getUser'),
		getVideo: op('kick.getVideo'),
		listCategories: op('kick.listCategories'),
		listCategoryGroups: op('kick.listCategoryGroups'),
		listChannelChatters: op('kick.listChannelChatters'),
		listChannelClips: op('kick.listChannelClips'),
		listChannelEmotes: op('kick.listChannelEmotes'),
		listChannelGoals: op('kick.listChannelGoals'),
		listChannelRewards: op('kick.listChannelRewards'),
		listChannelVideos: op('kick.listChannelVideos'),
		listClips: op('kick.listClips'),
		listDrops: op('kick.listDrops'),
		listEvents: op('kick.listEvents'),
		listLanguageCodes: op('kick.listLanguageCodes'),
		listLivestreams: op('kick.listLivestreams'),
		listTopCategories: op('kick.listTopCategories'),
		listTopChannels: op('kick.listTopChannels'),
		listTopGiftedLivestreams: op('kick.listTopGiftedLivestreams'),
		search: op('kick.search'),
	},
	klarna: {
		getCategoryFilters: op('klarna.getCategoryFilters'),
		getCategoryGuide: op('klarna.getCategoryGuide'),
		getDealFilters: op('klarna.getDealFilters'),
		getProduct: op('klarna.getProduct'),
		getProductOffers: op('klarna.getProductOffers'),
		getProductPriceHistory: op('klarna.getProductPriceHistory'),
		getProductReviewSummary: op('klarna.getProductReviewSummary'),
		getProductReviews: op('klarna.getProductReviews'),
		getSearchSuggestions: op('klarna.getSearchSuggestions'),
		getSimilarProducts: op('klarna.getSimilarProducts'),
		getStoreProducts: op('klarna.getStoreProducts'),
		listCategoryChildren: op('klarna.listCategoryChildren'),
		listCategoryKeywords: op('klarna.listCategoryKeywords'),
		listCategoryProducts: op('klarna.listCategoryProducts'),
		listDeals: op('klarna.listDeals'),
		listStores: op('klarna.listStores'),
		searchProducts: op('klarna.searchProducts'),
	},
	koFi: {
		getAlbum: op('koFi.getAlbum'),
		getGalleryItem: op('koFi.getGalleryItem'),
		getPost: op('koFi.getPost'),
		getProfile: op('koFi.getProfile'),
		getShopItem: op('koFi.getShopItem'),
		listAlbums: op('koFi.listAlbums'),
		listComments: op('koFi.listComments'),
		listCommissions: op('koFi.listCommissions'),
		listGallery: op('koFi.listGallery'),
		listPosts: op('koFi.listPosts'),
		listShopItems: op('koFi.listShopItems'),
		listSupporters: op('koFi.listSupporters'),
		listTiers: op('koFi.listTiers'),
	},
	kohls: {
		getProductQuestions: op('kohls.getProductQuestions'),
		getProductReviews: op('kohls.getProductReviews'),
		search: op('kohls.search'),
	},
	komi: {
		getProfile: op('komi.getProfile'),
	},
	kwai: {
		getProfile: op('kwai.getProfile'),
		getVideo: op('kwai.getVideo'),
		listProfileVideos: op('kwai.listProfileVideos'),
	},
	lemmy: {
		getComment: op('lemmy.getComment'),
		getCommunity: op('lemmy.getCommunity'),
		getInstance: op('lemmy.getInstance'),
		getPost: op('lemmy.getPost'),
		getUser: op('lemmy.getUser'),
		listComments: op('lemmy.listComments'),
		listCommunities: op('lemmy.listCommunities'),
		listInstances: op('lemmy.listInstances'),
		listModlog: op('lemmy.listModlog'),
		listPostComments: op('lemmy.listPostComments'),
		listPosts: op('lemmy.listPosts'),
		listUserComments: op('lemmy.listUserComments'),
		listUserPosts: op('lemmy.listUserPosts'),
		search: op('lemmy.search'),
	},
	letterboxd: {
		getFilm: op('letterboxd.getFilm'),
		getList: op('letterboxd.getList'),
		getReview: op('letterboxd.getReview'),
		getUser: op('letterboxd.getUser'),
		getUserActivity: op('letterboxd.getUserActivity'),
		getUserStats: op('letterboxd.getUserStats'),
		listPersonFilms: op('letterboxd.listPersonFilms'),
		listPopularMembers: op('letterboxd.listPopularMembers'),
		listUserDiary: op('letterboxd.listUserDiary'),
		listUserFilms: op('letterboxd.listUserFilms'),
		listUserFollowers: op('letterboxd.listUserFollowers'),
		listUserFollowing: op('letterboxd.listUserFollowing'),
		listUserLists: op('letterboxd.listUserLists'),
		listUserReviews: op('letterboxd.listUserReviews'),
		listUserTags: op('letterboxd.listUserTags'),
		listUserWatchlist: op('letterboxd.listUserWatchlist'),
	},
	linkedin: {
		findProfileEmail: op('linkedin.findProfileEmail'),
		findProfilePhones: op('linkedin.findProfilePhones'),
		getActivity: op('linkedin.getActivity'),
		getActivityComments: op('linkedin.getActivityComments'),
		getActivityReactions: op('linkedin.getActivityReactions'),
		getAdLibraryAd: op('linkedin.getAdLibraryAd'),
		getAffiliatedOrganizations: op('linkedin.getAffiliatedOrganizations'),
		getCommentReplies: op('linkedin.getCommentReplies'),
		getCompany: op('linkedin.getCompany'),
		getEmploymentHistory: op('linkedin.getEmploymentHistory'),
		getGroup: op('linkedin.getGroup'),
		getGroupPosts: op('linkedin.getGroupPosts'),
		getHiringTeam: op('linkedin.getHiringTeam'),
		getInterests: op('linkedin.getInterests'),
		getJob: op('linkedin.getJob'),
		getJobs: op('linkedin.getJobs'),
		getOrganization: op('linkedin.getOrganization'),
		getOrganizationHeadcount: op('linkedin.getOrganizationHeadcount'),
		getOrganizationInsights: op('linkedin.getOrganizationInsights'),
		getOrganizationJobs: op('linkedin.getOrganizationJobs'),
		getOrganizationPosts: op('linkedin.getOrganizationPosts'),
		getOrganizations: op('linkedin.getOrganizations'),
		getPost: op('linkedin.getPost'),
		getPostTranscript: op('linkedin.getPostTranscript'),
		getProfile: op('linkedin.getProfile'),
		getProfileComments: op('linkedin.getProfileComments'),
		getProfileContact: op('linkedin.getProfileContact'),
		getProfileFeatured: op('linkedin.getProfileFeatured'),
		getProfilePosts: op('linkedin.getProfilePosts'),
		getProfileReactions: op('linkedin.getProfileReactions'),
		getProfiles: op('linkedin.getProfiles'),
		getRecommendations: op('linkedin.getRecommendations'),
		getRelatedJobs: op('linkedin.getRelatedJobs'),
		getSimilarJobs: op('linkedin.getSimilarJobs'),
		getSimilarOrganizations: op('linkedin.getSimilarOrganizations'),
		getSimilarPeople: op('linkedin.getSimilarPeople'),
		listCompanyPosts: op('linkedin.listCompanyPosts'),
		resolveOrganization: op('linkedin.resolveOrganization'),
		resolvePerson: op('linkedin.resolvePerson'),
		searchAdLibraryAds: op('linkedin.searchAdLibraryAds'),
		searchJobs: op('linkedin.searchJobs'),
		searchLocations: op('linkedin.searchLocations'),
		searchOrganizations: op('linkedin.searchOrganizations'),
		searchPeople: op('linkedin.searchPeople'),
		searchPosts: op('linkedin.searchPosts'),
		searchSchools: op('linkedin.searchSchools'),
	},
	linkedinData: {
		getCompany: op('linkedinData.getCompany'),
		getCompanyEmployees: op('linkedinData.getCompanyEmployees'),
		getCompanyHeadcount: op('linkedinData.getCompanyHeadcount'),
		getCompanyTalentFlows: op('linkedinData.getCompanyTalentFlows'),
		getCompanyWorkforce: op('linkedinData.getCompanyWorkforce'),
		getInstitution: op('linkedinData.getInstitution'),
		getInstitutionAlumni: op('linkedinData.getInstitutionAlumni'),
		getProfile: op('linkedinData.getProfile'),
		getSkill: op('linkedinData.getSkill'),
		getWorkforceIndex: op('linkedinData.getWorkforceIndex'),
		getWorkforceRankings: op('linkedinData.getWorkforceRankings'),
		listWorkforceCompanies: op('linkedinData.listWorkforceCompanies'),
		searchCompanies: op('linkedinData.searchCompanies'),
		searchInstitutions: op('linkedinData.searchInstitutions'),
		searchJobChanges: op('linkedinData.searchJobChanges'),
		searchPeople: op('linkedinData.searchPeople'),
		searchSkills: op('linkedinData.searchSkills'),
	},
	linkme: {
		getProfile: op('linkme.getProfile'),
	},
	linktree: {
		getProfile: op('linktree.getProfile'),
	},
	lnkBio: {
		getProfile: op('lnkBio.getProfile'),
		listLinks: op('lnkBio.listLinks'),
		listProfiles: op('lnkBio.listProfiles'),
		searchLinks: op('lnkBio.searchLinks'),
	},
	mastodon: {
		getHashtag: op('mastodon.getHashtag'),
		getPost: op('mastodon.getPost'),
		getPostContext: op('mastodon.getPostContext'),
		getPostsBatch: op('mastodon.getPostsBatch'),
		getProfile: op('mastodon.getProfile'),
		getProfilesBatch: op('mastodon.getProfilesBatch'),
		getServer: op('mastodon.getServer'),
		listDirectory: op('mastodon.listDirectory'),
		listHashtagTimeline: op('mastodon.listHashtagTimeline'),
		listPostEdits: op('mastodon.listPostEdits'),
		listPostReactions: op('mastodon.listPostReactions'),
		listProfileCollections: op('mastodon.listProfileCollections'),
		listProfileFollowers: op('mastodon.listProfileFollowers'),
		listProfileFollowing: op('mastodon.listProfileFollowing'),
		listProfilePosts: op('mastodon.listProfilePosts'),
		listPublicTimeline: op('mastodon.listPublicTimeline'),
		listServerActivity: op('mastodon.listServerActivity'),
		listServerBlocks: op('mastodon.listServerBlocks'),
		listServerEmojis: op('mastodon.listServerEmojis'),
		listServerPeers: op('mastodon.listServerPeers'),
		listTrendingHashtags: op('mastodon.listTrendingHashtags'),
		listTrendingLinks: op('mastodon.listTrendingLinks'),
		listTrendingPosts: op('mastodon.listTrendingPosts'),
		search: op('mastodon.search'),
	},
	medium: {
		getSitemapIndex: op('medium.getSitemapIndex'),
		listAuthorPosts: op('medium.listAuthorPosts'),
		listPublicationPosts: op('medium.listPublicationPosts'),
		listSitemapEntities: op('medium.listSitemapEntities'),
		listSitemapPosts: op('medium.listSitemapPosts'),
		listTagPosts: op('medium.listTagPosts'),
	},
	monitors: {
		create: op('monitors.create'),
		delete: op('monitors.delete'),
		get: op('monitors.get'),
		list: op('monitors.list'),
		listChecks: op('monitors.listChecks'),
		listEvents: op('monitors.listEvents'),
		listSources: op('monitors.listSources'),
		trigger: op('monitors.trigger'),
		update: op('monitors.update'),
	},
	myAnimeList: {
		getAnime: op('myAnimeList.getAnime'),
		getAnimeEpisode: op('myAnimeList.getAnimeEpisode'),
		getAnimeStatistics: op('myAnimeList.getAnimeStatistics'),
		getCharacter: op('myAnimeList.getCharacter'),
		getClub: op('myAnimeList.getClub'),
		getCompany: op('myAnimeList.getCompany'),
		getFeatured: op('myAnimeList.getFeatured'),
		getForumTopic: op('myAnimeList.getForumTopic'),
		getManga: op('myAnimeList.getManga'),
		getMangaStatistics: op('myAnimeList.getMangaStatistics'),
		getNews: op('myAnimeList.getNews'),
		getPerson: op('myAnimeList.getPerson'),
		getSeason: op('myAnimeList.getSeason'),
		getStack: op('myAnimeList.getStack'),
		getUser: op('myAnimeList.getUser'),
		listAnimeCharacters: op('myAnimeList.listAnimeCharacters'),
		listAnimeEpisodes: op('myAnimeList.listAnimeEpisodes'),
		listAnimePictures: op('myAnimeList.listAnimePictures'),
		listAnimeRecommendations: op('myAnimeList.listAnimeRecommendations'),
		listAnimeReviews: op('myAnimeList.listAnimeReviews'),
		listAnimeVideos: op('myAnimeList.listAnimeVideos'),
		listFeatured: op('myAnimeList.listFeatured'),
		listGenreTitles: op('myAnimeList.listGenreTitles'),
		listMangaCharacters: op('myAnimeList.listMangaCharacters'),
		listMangaPictures: op('myAnimeList.listMangaPictures'),
		listMangaRecommendations: op('myAnimeList.listMangaRecommendations'),
		listMangaReviews: op('myAnimeList.listMangaReviews'),
		listNews: op('myAnimeList.listNews'),
		listSeasons: op('myAnimeList.listSeasons'),
		listTop: op('myAnimeList.listTop'),
		listUserActivity: op('myAnimeList.listUserActivity'),
		listUserAnimeList: op('myAnimeList.listUserAnimeList'),
		listUserMangaList: op('myAnimeList.listUserMangaList'),
		listUserReviews: op('myAnimeList.listUserReviews'),
		search: op('myAnimeList.search'),
		suggest: op('myAnimeList.suggest'),
	},
	naver: {
		checkAdultTerm: op('naver.checkAdultTerm'),
		checkTypo: op('naver.checkTypo'),
		getBlog: op('naver.getBlog'),
		getPlace: op('naver.getPlace'),
		getPlaceRank: op('naver.getPlaceRank'),
		getSearchBrief: op('naver.getSearchBrief'),
		getSearchTrend: op('naver.getSearchTrend'),
		getShoppingCategoryTrend: op('naver.getShoppingCategoryTrend'),
		getShoppingKeywordTrend: op('naver.getShoppingKeywordTrend'),
		listBlogPosts: op('naver.listBlogPosts'),
		listPlaceReviews: op('naver.listPlaceReviews'),
		listShoppingCategories: op('naver.listShoppingCategories'),
		searchBlogs: op('naver.searchBlogs'),
		searchCafes: op('naver.searchCafes'),
		searchEncyclopedia: op('naver.searchEncyclopedia'),
		searchImages: op('naver.searchImages'),
		searchKin: op('naver.searchKin'),
		searchNews: op('naver.searchNews'),
		searchPlaces: op('naver.searchPlaces'),
		searchWeb: op('naver.searchWeb'),
	},
	npm: {
		getDownloads: op('npm.getDownloads'),
		getOrg: op('npm.getOrg'),
		getPackage: op('npm.getPackage'),
		getPackageDetails: op('npm.getPackageDetails'),
		getPackagesDownloads: op('npm.getPackagesDownloads'),
		getProvenance: op('npm.getProvenance'),
		getUser: op('npm.getUser'),
		getVersion: op('npm.getVersion'),
		getVersionDownloads: op('npm.getVersionDownloads'),
		listAdvisories: op('npm.listAdvisories'),
		listDependents: op('npm.listDependents'),
		listOrgPackages: op('npm.listOrgPackages'),
		listRegistryChanges: op('npm.listRegistryChanges'),
		listRegistryPackages: op('npm.listRegistryPackages'),
		listRegistryRecent: op('npm.listRegistryRecent'),
		listUserPackages: op('npm.listUserPackages'),
		listVersions: op('npm.listVersions'),
		search: op('npm.search'),
	},
	pillar: {
		getProfile: op('pillar.getProfile'),
	},
	pinterest: {
		getPin: op('pinterest.getPin'),
		getProfile: op('pinterest.getProfile'),
		getTopic: op('pinterest.getTopic'),
		listBoardPins: op('pinterest.listBoardPins'),
		listProfileBoards: op('pinterest.listProfileBoards'),
		listProfilePins: op('pinterest.listProfilePins'),
		searchPins: op('pinterest.searchPins'),
	},
	polymarket: {
		getBooks: op('polymarket.getBooks'),
		getEvent: op('polymarket.getEvent'),
		getEventInsights: op('polymarket.getEventInsights'),
		getMarket: op('polymarket.getMarket'),
		getMarketResolution: op('polymarket.getMarketResolution'),
		getMarketStats: op('polymarket.getMarketStats'),
		getMarketsBatch: op('polymarket.getMarketsBatch'),
		getPerpsBook: op('polymarket.getPerpsBook'),
		getPrices: op('polymarket.getPrices'),
		getSeries: op('polymarket.getSeries'),
		getTag: op('polymarket.getTag'),
		getUsEvent: op('polymarket.getUsEvent'),
		getUsMarket: op('polymarket.getUsMarket'),
		getUser: op('polymarket.getUser'),
		getUserStats: op('polymarket.getUserStats'),
		listBiggestWins: op('polymarket.listBiggestWins'),
		listEventAnnotations: op('polymarket.listEventAnnotations'),
		listEventComments: op('polymarket.listEventComments'),
		listEvents: op('polymarket.listEvents'),
		listLeaderboard: op('polymarket.listLeaderboard'),
		listMarketHolders: op('polymarket.listMarketHolders'),
		listMarketTrades: op('polymarket.listMarketTrades'),
		listMarkets: op('polymarket.listMarkets'),
		listMovers: op('polymarket.listMovers'),
		listPerpsInstruments: op('polymarket.listPerpsInstruments'),
		listPerpsKlines: op('polymarket.listPerpsKlines'),
		listPerpsLeaderboard: op('polymarket.listPerpsLeaderboard'),
		listPerpsTickers: op('polymarket.listPerpsTickers'),
		listPerpsTrades: op('polymarket.listPerpsTrades'),
		listPriceHistory: op('polymarket.listPriceHistory'),
		listSeries: op('polymarket.listSeries'),
		listSports: op('polymarket.listSports'),
		listTags: op('polymarket.listTags'),
		listTeams: op('polymarket.listTeams'),
		listTrades: op('polymarket.listTrades'),
		listUsEvents: op('polymarket.listUsEvents'),
		listUsSeries: op('polymarket.listUsSeries'),
		listUserActivity: op('polymarket.listUserActivity'),
		listUserPnl: op('polymarket.listUserPnl'),
		listUserPositions: op('polymarket.listUserPositions'),
		search: op('polymarket.search'),
		searchUsers: op('polymarket.searchUsers'),
	},
	productHunt: {
		getCategory: op('productHunt.getCategory'),
		getPost: op('productHunt.getPost'),
		getProduct: op('productHunt.getProduct'),
		getTopic: op('productHunt.getTopic'),
		getUser: op('productHunt.getUser'),
		listLaunches: op('productHunt.listLaunches'),
		listLeaderboard: op('productHunt.listLeaderboard'),
		listPostComments: op('productHunt.listPostComments'),
		listPosts: op('productHunt.listPosts'),
		listProductReviews: op('productHunt.listProductReviews'),
		listTopicPosts: op('productHunt.listTopicPosts'),
		listTopics: op('productHunt.listTopics'),
		listUserPosts: op('productHunt.listUserPosts'),
		search: op('productHunt.search'),
	},
	query: {
		ask: op('query.ask'),
		search: op('query.search'),
		suggest: op('query.suggest'),
		validate: op('query.validate'),
	},
	reddit: {
		getPost: op('reddit.getPost'),
		getPostTranscript: op('reddit.getPostTranscript'),
		getSubreddit: op('reddit.getSubreddit'),
		listPostComments: op('reddit.listPostComments'),
		listSubredditPosts: op('reddit.listSubredditPosts'),
		search: op('reddit.search'),
		searchSubreddit: op('reddit.searchSubreddit'),
	},
	rumble: {
		getVideo: op('rumble.getVideo'),
		getVideoTranscript: op('rumble.getVideoTranscript'),
		listChannelVideos: op('rumble.listChannelVideos'),
		listVideoComments: op('rumble.listVideoComments'),
		search: op('rumble.search'),
	},
	savedQueries: {
		addCompetitors: op('savedQueries.addCompetitors'),
		addMatchNote: op('savedQueries.addMatchNote'),
		compareStats: op('savedQueries.compareStats'),
		create: op('savedQueries.create'),
		delete: op('savedQueries.delete'),
		get: op('savedQueries.get'),
		getCheck: op('savedQueries.getCheck'),
		getLookBack: op('savedQueries.getLookBack'),
		getPdfReport: op('savedQueries.getPdfReport'),
		getStats: op('savedQueries.getStats'),
		list: op('savedQueries.list'),
		listChannels: op('savedQueries.listChannels'),
		listExclusions: op('savedQueries.listExclusions'),
		listMatchNotes: op('savedQueries.listMatchNotes'),
		listMatches: op('savedQueries.listMatches'),
		listMembers: op('savedQueries.listMembers'),
		listRecipients: op('savedQueries.listRecipients'),
		listReviewPages: op('savedQueries.listReviewPages'),
		listRuns: op('savedQueries.listRuns'),
		listSources: op('savedQueries.listSources'),
		run: op('savedQueries.run'),
		setPdfReport: op('savedQueries.setPdfReport'),
		startCheck: op('savedQueries.startCheck'),
		startLookBack: op('savedQueries.startLookBack'),
		stopCheck: op('savedQueries.stopCheck'),
		stopLookBack: op('savedQueries.stopLookBack'),
		update: op('savedQueries.update'),
		updateChannels: op('savedQueries.updateChannels'),
		updateExclusions: op('savedQueries.updateExclusions'),
		updateMatchWorkflow: op('savedQueries.updateMatchWorkflow'),
		updateRecipients: op('savedQueries.updateRecipients'),
		updateReviewPages: op('savedQueries.updateReviewPages'),
	},
	sephora: {
		getBrandProducts: op('sephora.getBrandProducts'),
		getCategory: op('sephora.getCategory'),
		getCategoryProducts: op('sephora.getCategoryProducts'),
		getProduct: op('sephora.getProduct'),
		getProductQuestions: op('sephora.getProductQuestions'),
		getProductReviews: op('sephora.getProductReviews'),
		getSearchSuggestions: op('sephora.getSearchSuggestions'),
		getStore: op('sephora.getStore'),
		listBrands: op('sephora.listBrands'),
		listCategories: op('sephora.listCategories'),
		listStores: op('sephora.listStores'),
		search: op('sephora.search'),
	},
	shopify: {
		getArticle: op('shopify.getArticle'),
		getCollection: op('shopify.getCollection'),
		getPage: op('shopify.getPage'),
		getProduct: op('shopify.getProduct'),
		getProductMetafields: op('shopify.getProductMetafields'),
		getProductReviewSummary: op('shopify.getProductReviewSummary'),
		getProductsBatch: op('shopify.getProductsBatch'),
		getStore: op('shopify.getStore'),
		getStoreMenu: op('shopify.getStoreMenu'),
		getStorePolicies: op('shopify.getStorePolicies'),
		listArticles: op('shopify.listArticles'),
		listBlogs: op('shopify.listBlogs'),
		listCollectionProducts: op('shopify.listCollectionProducts'),
		listCollections: op('shopify.listCollections'),
		listPages: op('shopify.listPages'),
		listProductAvailability: op('shopify.listProductAvailability'),
		listProductRecommendations: op('shopify.listProductRecommendations'),
		listProductReviews: op('shopify.listProductReviews'),
		listProducts: op('shopify.listProducts'),
		listStoreLocations: op('shopify.listStoreLocations'),
		listStoreRedirects: op('shopify.listStoreRedirects'),
		listStoreReviews: op('shopify.listStoreReviews'),
		listStoreSitemap: op('shopify.listStoreSitemap'),
		search: op('shopify.search'),
		suggestSearch: op('shopify.suggestSearch'),
	},
	snapchat: {
		getProfile: op('snapchat.getProfile'),
		getSpotlight: op('snapchat.getSpotlight'),
		listSpotlightComments: op('snapchat.listSpotlightComments'),
	},
	soundCloud: {
		getProfile: op('soundCloud.getProfile'),
		getTrack: op('soundCloud.getTrack'),
		listProfileTracks: op('soundCloud.listProfileTracks'),
	},
	spotify: {
		getAlbum: op('spotify.getAlbum'),
		getArtist: op('spotify.getArtist'),
		getPlaylist: op('spotify.getPlaylist'),
		getPodcast: op('spotify.getPodcast'),
		getTrack: op('spotify.getTrack'),
		listPodcastEpisodes: op('spotify.listPodcastEpisodes'),
		search: op('spotify.search'),
	},
	stackOverflow: {
		getPostCitation: op('stackOverflow.getPostCitation'),
		getPostsComments: op('stackOverflow.getPostsComments'),
		getQuestion: op('stackOverflow.getQuestion'),
		getQuestionsBatch: op('stackOverflow.getQuestionsBatch'),
		getTag: op('stackOverflow.getTag'),
		getUser: op('stackOverflow.getUser'),
		getUsersBatch: op('stackOverflow.getUsersBatch'),
		listPostComments: op('stackOverflow.listPostComments'),
		listPostRevisions: op('stackOverflow.listPostRevisions'),
		listPostTimeline: op('stackOverflow.listPostTimeline'),
		listQuestionAnswers: op('stackOverflow.listQuestionAnswers'),
		listQuestions: op('stackOverflow.listQuestions'),
		listSites: op('stackOverflow.listSites'),
		listTags: op('stackOverflow.listTags'),
		listUserAnswers: op('stackOverflow.listUserAnswers'),
		listUserBadges: op('stackOverflow.listUserBadges'),
		listUserComments: op('stackOverflow.listUserComments'),
		listUserQuestions: op('stackOverflow.listUserQuestions'),
		listUserReputation: op('stackOverflow.listUserReputation'),
		listUserTags: op('stackOverflow.listUserTags'),
		searchQuestions: op('stackOverflow.searchQuestions'),
		searchTitles: op('stackOverflow.searchTitles'),
		searchUsers: op('stackOverflow.searchUsers'),
	},
	stanStore: {
		getAvailability: op('stanStore.getAvailability'),
		getCreator: op('stanStore.getCreator'),
		getProduct: op('stanStore.getProduct'),
		listCreators: op('stanStore.listCreators'),
		listProducts: op('stanStore.listProducts'),
	},
	steam: {
		browseApps: op('steam.browseApps'),
		getApp: op('steam.getApp'),
		getAppAchievements: op('steam.getAppAchievements'),
		getAppCommunity: op('steam.getAppCommunity'),
		getAppNews: op('steam.getAppNews'),
		getAppPlayers: op('steam.getAppPlayers'),
		getAppReviews: op('steam.getAppReviews'),
		getAppReviewsHistogram: op('steam.getAppReviewsHistogram'),
		getAppReviewsSummary: op('steam.getAppReviewsSummary'),
		getAppsBatch: op('steam.getAppsBatch'),
		getCharts: op('steam.getCharts'),
		getFeatured: op('steam.getFeatured'),
		getGroup: op('steam.getGroup'),
		getHardwareSurvey: op('steam.getHardwareSurvey'),
		getMarketItemPrice: op('steam.getMarketItemPrice'),
		listTags: op('steam.listTags'),
		searchApps: op('steam.searchApps'),
		searchMarketItems: op('steam.searchMarketItems'),
		suggestApps: op('steam.suggestApps'),
	},
	substack: {
		getNote: op('substack.getNote'),
		getPost: op('substack.getPost'),
		getProfile: op('substack.getProfile'),
		getPublication: op('substack.getPublication'),
		getPublicationFeed: op('substack.getPublicationFeed'),
		listCategories: op('substack.listCategories'),
		listCategoryPublications: op('substack.listCategoryPublications'),
		listDirectory: op('substack.listDirectory'),
		listExploreNotes: op('substack.listExploreNotes'),
		listNoteReplies: op('substack.listNoteReplies'),
		listNoteRestacks: op('substack.listNoteRestacks'),
		listPostComments: op('substack.listPostComments'),
		listPostReactors: op('substack.listPostReactors'),
		listPostRestackers: op('substack.listPostRestackers'),
		listProfileNotes: op('substack.listProfileNotes'),
		listProfilePosts: op('substack.listProfilePosts'),
		listProfileSubscriptions: op('substack.listProfileSubscriptions'),
		listPublicationPostBodies: op('substack.listPublicationPostBodies'),
		listPublicationPostIndex: op('substack.listPublicationPostIndex'),
		listPublicationPosts: op('substack.listPublicationPosts'),
		listPublicationRecommendations: op(
			'substack.listPublicationRecommendations',
		),
		searchPodcasts: op('substack.searchPodcasts'),
		searchProfiles: op('substack.searchProfiles'),
		searchPublicationPosts: op('substack.searchPublicationPosts'),
		searchPublications: op('substack.searchPublications'),
		searchTop: op('substack.searchTop'),
	},
	telegram: {
		getChannel: op('telegram.getChannel'),
		getChannelPost: op('telegram.getChannelPost'),
		getChannelPosts: op('telegram.getChannelPosts'),
	},
	threads: {
		getPost: op('threads.getPost'),
		getProfile: op('threads.getProfile'),
		getProfilePosts: op('threads.getProfilePosts'),
		search: op('threads.search'),
		searchUsers: op('threads.searchUsers'),
	},
	tiktok: {
		getAdLibraryAd: op('tiktok.getAdLibraryAd'),
		getLiveInfo: op('tiktok.getLiveInfo'),
		getProduct: op('tiktok.getProduct'),
		getProductReviews: op('tiktok.getProductReviews'),
		getProfile: op('tiktok.getProfile'),
		getProfileAudience: op('tiktok.getProfileAudience'),
		getProfileEngagement: op('tiktok.getProfileEngagement'),
		getProfileFollowers: op('tiktok.getProfileFollowers'),
		getProfileFollowing: op('tiktok.getProfileFollowing'),
		getProfileLive: op('tiktok.getProfileLive'),
		getProfileRegion: op('tiktok.getProfileRegion'),
		getProfileShowcaseProducts: op('tiktok.getProfileShowcaseProducts'),
		getProfileVideos: op('tiktok.getProfileVideos'),
		getSong: op('tiktok.getSong'),
		getVideo: op('tiktok.getVideo'),
		getVideoCommentReplies: op('tiktok.getVideoCommentReplies'),
		getVideoComments: op('tiktok.getVideoComments'),
		getVideoDownload: op('tiktok.getVideoDownload'),
		getVideoTranscript: op('tiktok.getVideoTranscript'),
		listCollectionVideos: op('tiktok.listCollectionVideos'),
		listMusicVideos: op('tiktok.listMusicVideos'),
		listShopProducts: op('tiktok.listShopProducts'),
		listTrendingFeed: op('tiktok.listTrendingFeed'),
		searchAdLibraryAds: op('tiktok.searchAdLibraryAds'),
		searchHashtags: op('tiktok.searchHashtags'),
		searchLive: op('tiktok.searchLive'),
		searchShopProducts: op('tiktok.searchShopProducts'),
		searchSuggestions: op('tiktok.searchSuggestions'),
		searchTop: op('tiktok.searchTop'),
		searchUsers: op('tiktok.searchUsers'),
		searchVideos: op('tiktok.searchVideos'),
	},
	tripadvisor: {
		getAttraction: op('tripadvisor.getAttraction'),
		getCruiseShip: op('tripadvisor.getCruiseShip'),
		getHotel: op('tripadvisor.getHotel'),
		getPlace: op('tripadvisor.getPlace'),
		getRestaurant: op('tripadvisor.getRestaurant'),
		listAttractionReviews: op('tripadvisor.listAttractionReviews'),
		listAttractionTypes: op('tripadvisor.listAttractionTypes'),
		listAttractions: op('tripadvisor.listAttractions'),
		listCruiseShipReviews: op('tripadvisor.listCruiseShipReviews'),
		listHotelReviews: op('tripadvisor.listHotelReviews'),
		listHotels: op('tripadvisor.listHotels'),
		listPlaceReviews: op('tripadvisor.listPlaceReviews'),
		listRestaurantReviews: op('tripadvisor.listRestaurantReviews'),
		listRestaurants: op('tripadvisor.listRestaurants'),
		search: op('tripadvisor.search'),
		searchCruises: op('tripadvisor.searchCruises'),
	},
	trustpilot: {
		getBusiness: op('trustpilot.getBusiness'),
		listBusinessReviews: op('trustpilot.listBusinessReviews'),
		searchBusinesses: op('trustpilot.searchBusinesses'),
	},
	truthSocial: {
		getPost: op('truthSocial.getPost'),
		getProfile: op('truthSocial.getProfile'),
		getProfilePosts: op('truthSocial.getProfilePosts'),
	},
	twitch: {
		getClip: op('twitch.getClip'),
		getClipTranscript: op('twitch.getClipTranscript'),
		getProfile: op('twitch.getProfile'),
		getProfileSchedule: op('twitch.getProfileSchedule'),
		listProfileVideos: op('twitch.listProfileVideos'),
	},
	twitter: {
		getCommunity: op('twitter.getCommunity'),
		getCommunityTweets: op('twitter.getCommunityTweets'),
		getFriendship: op('twitter.getFriendship'),
		getList: op('twitter.getList'),
		getProfile: op('twitter.getProfile'),
		getProfileAbout: op('twitter.getProfileAbout'),
		getProfileTweets: op('twitter.getProfileTweets'),
		getProfilesBatch: op('twitter.getProfilesBatch'),
		getSpace: op('twitter.getSpace'),
		getSpaceStream: op('twitter.getSpaceStream'),
		getTweet: op('twitter.getTweet'),
		getTweetTranscript: op('twitter.getTweetTranscript'),
		getTweetsBatch: op('twitter.getTweetsBatch'),
		listCommunityMembers: op('twitter.listCommunityMembers'),
		listListFollowers: op('twitter.listListFollowers'),
		listListMembers: op('twitter.listListMembers'),
		listListTweets: op('twitter.listListTweets'),
		listProfileFollowerIds: op('twitter.listProfileFollowerIds'),
		listProfileFollowers: op('twitter.listProfileFollowers'),
		listProfileFollowing: op('twitter.listProfileFollowing'),
		listProfileFollowingIds: op('twitter.listProfileFollowingIds'),
		listProfileMedia: op('twitter.listProfileMedia'),
		listProfileSubscriptions: op('twitter.listProfileSubscriptions'),
		listProfileVerifiedFollowers: op('twitter.listProfileVerifiedFollowers'),
		listTweetQuotes: op('twitter.listTweetQuotes'),
		listTweetReplies: op('twitter.listTweetReplies'),
		listTweetRetweeters: op('twitter.listTweetRetweeters'),
		search: op('twitter.search'),
		searchCommunities: op('twitter.searchCommunities'),
		searchHashtags: op('twitter.searchHashtags'),
	},
	vimeo: {
		browseVideos: op('vimeo.browseVideos'),
		getChannel: op('vimeo.getChannel'),
		getGroup: op('vimeo.getGroup'),
		getOnDemand: op('vimeo.getOnDemand'),
		getShowcase: op('vimeo.getShowcase'),
		getUser: op('vimeo.getUser'),
		getVideo: op('vimeo.getVideo'),
		getVideoCaptions: op('vimeo.getVideoCaptions'),
		getVideoEmbed: op('vimeo.getVideoEmbed'),
		listCategories: op('vimeo.listCategories'),
		listChannelSubscribers: op('vimeo.listChannelSubscribers'),
		listChannelVideos: op('vimeo.listChannelVideos'),
		listGroupMembers: op('vimeo.listGroupMembers'),
		listGroupVideos: op('vimeo.listGroupVideos'),
		listShowcaseVideos: op('vimeo.listShowcaseVideos'),
		listTagVideos: op('vimeo.listTagVideos'),
		listUserAppearances: op('vimeo.listUserAppearances'),
		listUserChannels: op('vimeo.listUserChannels'),
		listUserFollowers: op('vimeo.listUserFollowers'),
		listUserFollowing: op('vimeo.listUserFollowing'),
		listUserGroups: op('vimeo.listUserGroups'),
		listUserLikes: op('vimeo.listUserLikes'),
		listUserShowcases: op('vimeo.listUserShowcases'),
		listUserVideos: op('vimeo.listUserVideos'),
		listVideoComments: op('vimeo.listVideoComments'),
		listVideoCredits: op('vimeo.listVideoCredits'),
		listVideoLikes: op('vimeo.listVideoLikes'),
		searchChannels: op('vimeo.searchChannels'),
		searchGroups: op('vimeo.searchGroups'),
		searchUsers: op('vimeo.searchUsers'),
		searchVideos: op('vimeo.searchVideos'),
	},
	walmart: {
		getCategoryProducts: op('walmart.getCategoryProducts'),
		getProduct: op('walmart.getProduct'),
		getProductReviews: op('walmart.getProductReviews'),
		search: op('walmart.search'),
	},
	web: {
		ask: op('web.ask'),
		auditSeo: op('web.auditSeo'),
		captureNetwork: op('web.captureNetwork'),
		crawl: op('web.crawl'),
		extract: op('web.extract'),
		getHtml: op('web.getHtml'),
		getMarkdown: op('web.getMarkdown'),
		getScreenshot: op('web.getScreenshot'),
		map: op('web.map'),
		search: op('web.search'),
	},
	webhookDeliveries: {
		redeliver: op('webhookDeliveries.redeliver'),
	},
	webhookEndpoints: {
		create: op('webhookEndpoints.create'),
		delete: op('webhookEndpoints.delete'),
		get: op('webhookEndpoints.get'),
		list: op('webhookEndpoints.list'),
		listDeliveries: op('webhookEndpoints.listDeliveries'),
		rotateSecret: op('webhookEndpoints.rotateSecret'),
		sendTest: op('webhookEndpoints.sendTest'),
		update: op('webhookEndpoints.update'),
	},
	weibo: {
		getPost: op('weibo.getPost'),
		getProfile: op('weibo.getProfile'),
		listCommentReplies: op('weibo.listCommentReplies'),
		listPostComments: op('weibo.listPostComments'),
		listProfilePosts: op('weibo.listProfilePosts'),
		listTrending: op('weibo.listTrending'),
		searchPosts: op('weibo.searchPosts'),
		searchProfiles: op('weibo.searchProfiles'),
	},
	wikipedia: {
		getFeed: op('wikipedia.getFeed'),
		getPage: op('wikipedia.getPage'),
		getPageContent: op('wikipedia.getPageContent'),
		getPageHistoryStats: op('wikipedia.getPageHistoryStats'),
		getPagePageviews: op('wikipedia.getPagePageviews'),
		getPages: op('wikipedia.getPages'),
		getSitePageviews: op('wikipedia.getSitePageviews'),
		getUser: op('wikipedia.getUser'),
		getWikidataEntity: op('wikipedia.getWikidataEntity'),
		listCategoryMembers: op('wikipedia.listCategoryMembers'),
		listLogs: op('wikipedia.listLogs'),
		listNearbyPages: op('wikipedia.listNearbyPages'),
		listOnThisDay: op('wikipedia.listOnThisDay'),
		listPageBacklinks: op('wikipedia.listPageBacklinks'),
		listPageLanguages: op('wikipedia.listPageLanguages'),
		listPageLinks: op('wikipedia.listPageLinks'),
		listPageMedia: op('wikipedia.listPageMedia'),
		listPageRevisions: op('wikipedia.listPageRevisions'),
		listPageviewsTop: op('wikipedia.listPageviewsTop'),
		listRandomPages: op('wikipedia.listRandomPages'),
		listRecentChanges: op('wikipedia.listRecentChanges'),
		listUserContributions: op('wikipedia.listUserContributions'),
		runWikidataQuery: op('wikipedia.runWikidataQuery'),
		search: op('wikipedia.search'),
		searchWikidata: op('wikipedia.searchWikidata'),
		suggestTitles: op('wikipedia.suggestTitles'),
	},
	xiaohongshu: {
		getNote: op('xiaohongshu.getNote'),
		getProfile: op('xiaohongshu.getProfile'),
		listNoteComments: op('xiaohongshu.listNoteComments'),
		listProfileNotes: op('xiaohongshu.listProfileNotes'),
	},
	xing: {
		getJob: op('xing.getJob'),
		searchJobs: op('xing.searchJobs'),
	},
	yahooFinance: {
		getAnalyst: op('yahooFinance.getAnalyst'),
		getChart: op('yahooFinance.getChart'),
		getEarnings: op('yahooFinance.getEarnings'),
		getFund: op('yahooFinance.getFund'),
		getHolders: op('yahooFinance.getHolders'),
		getIndustry: op('yahooFinance.getIndustry'),
		getInsiders: op('yahooFinance.getInsiders'),
		getInsights: op('yahooFinance.getInsights'),
		getInstrument: op('yahooFinance.getInstrument'),
		getMarket: op('yahooFinance.getMarket'),
		getOptions: op('yahooFinance.getOptions'),
		getProfile: op('yahooFinance.getProfile'),
		getScreener: op('yahooFinance.getScreener'),
		getSector: op('yahooFinance.getSector'),
		getStatistics: op('yahooFinance.getStatistics'),
		getTranscript: op('yahooFinance.getTranscript'),
		listCalendar: op('yahooFinance.listCalendar'),
		listFilings: op('yahooFinance.listFilings'),
		listFinancials: op('yahooFinance.listFinancials'),
		listFundamentals: op('yahooFinance.listFundamentals'),
		listNews: op('yahooFinance.listNews'),
		listQuotes: op('yahooFinance.listQuotes'),
		listRelated: op('yahooFinance.listRelated'),
		listScreenerFields: op('yahooFinance.listScreenerFields'),
		listScreeners: op('yahooFinance.listScreeners'),
		listTranscripts: op('yahooFinance.listTranscripts'),
		listTrending: op('yahooFinance.listTrending'),
		lookup: op('yahooFinance.lookup'),
		search: op('yahooFinance.search'),
		searchScreener: op('yahooFinance.searchScreener'),
	},
	yelp: {
		getBusiness: op('yelp.getBusiness'),
		getPhotos: op('yelp.getPhotos'),
		getReviews: op('yelp.getReviews'),
		searchBusinesses: op('yelp.searchBusinesses'),
	},
	youtube: {
		analyzeVideoComments: op('youtube.analyzeVideoComments'),
		getChannel: op('youtube.getChannel'),
		getChannelCommunityPosts: op('youtube.getChannelCommunityPosts'),
		getChannelLiveStreams: op('youtube.getChannelLiveStreams'),
		getChannelPlaylists: op('youtube.getChannelPlaylists'),
		getChannelShorts: op('youtube.getChannelShorts'),
		getChannelVideos: op('youtube.getChannelVideos'),
		getCommunityPost: op('youtube.getCommunityPost'),
		getPlaylist: op('youtube.getPlaylist'),
		getTrendingShorts: op('youtube.getTrendingShorts'),
		getVideo: op('youtube.getVideo'),
		getVideoCommentReplies: op('youtube.getVideoCommentReplies'),
		getVideoComments: op('youtube.getVideoComments'),
		getVideoSponsors: op('youtube.getVideoSponsors'),
		getVideoTranscript: op('youtube.getVideoTranscript'),
		search: op('youtube.search'),
		searchChannel: op('youtube.searchChannel'),
		searchHashtag: op('youtube.searchHashtag'),
		searchSuggestions: op('youtube.searchSuggestions'),
	},
} as const;
export const socialfetchEndpointSchemas = {
	'account.getBalance': schemaEntry('account.getBalance'),
	'account.whoami': schemaEntry('account.whoami'),
	'airbnb.getListing': schemaEntry('airbnb.getListing'),
	'airbnb.getListingAvailability': schemaEntry('airbnb.getListingAvailability'),
	'airbnb.listListingReviews': schemaEntry('airbnb.listListingReviews'),
	'airbnb.searchStays': schemaEntry('airbnb.searchStays'),
	'amazon.getShop': schemaEntry('amazon.getShop'),
	'appleAppStore.getApp': schemaEntry('appleAppStore.getApp'),
	'appleAppStore.getAppDetails': schemaEntry('appleAppStore.getAppDetails'),
	'appleAppStore.getApps': schemaEntry('appleAppStore.getApps'),
	'appleAppStore.getDeveloper': schemaEntry('appleAppStore.getDeveloper'),
	'appleAppStore.listCharts': schemaEntry('appleAppStore.listCharts'),
	'appleAppStore.listInAppPurchases': schemaEntry(
		'appleAppStore.listInAppPurchases',
	),
	'appleAppStore.listReviews': schemaEntry('appleAppStore.listReviews'),
	'appleAppStore.searchApps': schemaEntry('appleAppStore.searchApps'),
	'appleMusic.getAlbum': schemaEntry('appleMusic.getAlbum'),
	'appleMusic.getArtist': schemaEntry('appleMusic.getArtist'),
	'appleMusic.getTrack': schemaEntry('appleMusic.getTrack'),
	'appleMusic.search': schemaEntry('appleMusic.search'),
	'behance.getFreelanceBrief': schemaEntry('behance.getFreelanceBrief'),
	'behance.getProfile': schemaEntry('behance.getProfile'),
	'behance.getProject': schemaEntry('behance.getProject'),
	'behance.getTag': schemaEntry('behance.getTag'),
	'behance.listFeatured': schemaEntry('behance.listFeatured'),
	'behance.listFreelanceBriefs': schemaEntry('behance.listFreelanceBriefs'),
	'behance.listProfileProjects': schemaEntry('behance.listProfileProjects'),
	'behance.listProjectsRecent': schemaEntry('behance.listProjectsRecent'),
	'behance.listTags': schemaEntry('behance.listTags'),
	'bing.checkRank': schemaEntry('bing.checkRank'),
	'bing.searchVideos': schemaEntry('bing.searchVideos'),
	'bing.searchWeb': schemaEntry('bing.searchWeb'),
	'bing.suggestSearches': schemaEntry('bing.suggestSearches'),
	'bluesky.getPost': schemaEntry('bluesky.getPost'),
	'bluesky.getProfile': schemaEntry('bluesky.getProfile'),
	'bluesky.getProfilePosts': schemaEntry('bluesky.getProfilePosts'),
	'bluesky.searchPosts': schemaEntry('bluesky.searchPosts'),
	'booking.getProperty': schemaEntry('booking.getProperty'),
	'booking.listPropertyReviews': schemaEntry('booking.listPropertyReviews'),
	'booking.searchProperties': schemaEntry('booking.searchProperties'),
	'composites.getComments': schemaEntry('composites.getComments'),
	'composites.getCreatorCard': schemaEntry('composites.getCreatorCard'),
	'composites.getProfileEverywhere': schemaEntry(
		'composites.getProfileEverywhere',
	),
	'composites.searchBrandMentions': schemaEntry(
		'composites.searchBrandMentions',
	),
	'composites.searchCreators': schemaEntry('composites.searchCreators'),
	'composites.vetCreator': schemaEntry('composites.vetCreator'),
	'cosmos.getCollection': schemaEntry('cosmos.getCollection'),
	'cosmos.getPost': schemaEntry('cosmos.getPost'),
	'cosmos.getProfile': schemaEntry('cosmos.getProfile'),
	'cosmos.listCollectionPosts': schemaEntry('cosmos.listCollectionPosts'),
	'cosmos.listProfileCollections': schemaEntry('cosmos.listProfileCollections'),
	'cosmos.listProfilePosts': schemaEntry('cosmos.listProfilePosts'),
	'cosmos.searchPosts': schemaEntry('cosmos.searchPosts'),
	'dailymotion.getPlaylist': schemaEntry('dailymotion.getPlaylist'),
	'dailymotion.getShortsFeed': schemaEntry('dailymotion.getShortsFeed'),
	'dailymotion.getUser': schemaEntry('dailymotion.getUser'),
	'dailymotion.getVideo': schemaEntry('dailymotion.getVideo'),
	'dailymotion.getVideoSubtitles': schemaEntry('dailymotion.getVideoSubtitles'),
	'dailymotion.getVideoTranscript': schemaEntry(
		'dailymotion.getVideoTranscript',
	),
	'dailymotion.listCategoryVideos': schemaEntry(
		'dailymotion.listCategoryVideos',
	),
	'dailymotion.listChannels': schemaEntry('dailymotion.listChannels'),
	'dailymotion.listCommentReplies': schemaEntry(
		'dailymotion.listCommentReplies',
	),
	'dailymotion.listHashtagVideos': schemaEntry('dailymotion.listHashtagVideos'),
	'dailymotion.listRelatedVideos': schemaEntry('dailymotion.listRelatedVideos'),
	'dailymotion.listUserFollowers': schemaEntry('dailymotion.listUserFollowers'),
	'dailymotion.listUserFollowing': schemaEntry('dailymotion.listUserFollowing'),
	'dailymotion.listUserPlaylists': schemaEntry('dailymotion.listUserPlaylists'),
	'dailymotion.listUserVideos': schemaEntry('dailymotion.listUserVideos'),
	'dailymotion.listVideoComments': schemaEntry('dailymotion.listVideoComments'),
	'dailymotion.searchUsers': schemaEntry('dailymotion.searchUsers'),
	'dailymotion.searchVideos': schemaEntry('dailymotion.searchVideos'),
	'deezer.getAlbum': schemaEntry('deezer.getAlbum'),
	'deezer.getAlbumByUpc': schemaEntry('deezer.getAlbumByUpc'),
	'deezer.getAlbums': schemaEntry('deezer.getAlbums'),
	'deezer.getArtist': schemaEntry('deezer.getArtist'),
	'deezer.getArtistMix': schemaEntry('deezer.getArtistMix'),
	'deezer.getArtists': schemaEntry('deezer.getArtists'),
	'deezer.getCharts': schemaEntry('deezer.getCharts'),
	'deezer.getEpisode': schemaEntry('deezer.getEpisode'),
	'deezer.getEvent': schemaEntry('deezer.getEvent'),
	'deezer.getOembed': schemaEntry('deezer.getOembed'),
	'deezer.getPages': schemaEntry('deezer.getPages'),
	'deezer.getPlaylist': schemaEntry('deezer.getPlaylist'),
	'deezer.getPlaylists': schemaEntry('deezer.getPlaylists'),
	'deezer.getShow': schemaEntry('deezer.getShow'),
	'deezer.getStation': schemaEntry('deezer.getStation'),
	'deezer.getTrack': schemaEntry('deezer.getTrack'),
	'deezer.getTrackByIsrc': schemaEntry('deezer.getTrackByIsrc'),
	'deezer.getTrackLyrics': schemaEntry('deezer.getTrackLyrics'),
	'deezer.getTracks': schemaEntry('deezer.getTracks'),
	'deezer.getUser': schemaEntry('deezer.getUser'),
	'deezer.listArtistAlbums': schemaEntry('deezer.listArtistAlbums'),
	'deezer.listArtistEvents': schemaEntry('deezer.listArtistEvents'),
	'deezer.listArtistPlaylists': schemaEntry('deezer.listArtistPlaylists'),
	'deezer.listArtistTopTracks': schemaEntry('deezer.listArtistTopTracks'),
	'deezer.listEvents': schemaEntry('deezer.listEvents'),
	'deezer.listGenreArtists': schemaEntry('deezer.listGenreArtists'),
	'deezer.listGenres': schemaEntry('deezer.listGenres'),
	'deezer.listPlaylistTracks': schemaEntry('deezer.listPlaylistTracks'),
	'deezer.listRadioTracks': schemaEntry('deezer.listRadioTracks'),
	'deezer.listRadios': schemaEntry('deezer.listRadios'),
	'deezer.listRelatedArtists': schemaEntry('deezer.listRelatedArtists'),
	'deezer.listShowEpisodes': schemaEntry('deezer.listShowEpisodes'),
	'deezer.listUserConnections': schemaEntry('deezer.listUserConnections'),
	'deezer.listUserLibrary': schemaEntry('deezer.listUserLibrary'),
	'deezer.listUserPlaylists': schemaEntry('deezer.listUserPlaylists'),
	'deezer.search': schemaEntry('deezer.search'),
	'devTo.getArticle': schemaEntry('devTo.getArticle'),
	'devTo.getArticleDetails': schemaEntry('devTo.getArticleDetails'),
	'devTo.getComment': schemaEntry('devTo.getComment'),
	'devTo.getOrganization': schemaEntry('devTo.getOrganization'),
	'devTo.getPodcastEpisode': schemaEntry('devTo.getPodcastEpisode'),
	'devTo.getTag': schemaEntry('devTo.getTag'),
	'devTo.getTrend': schemaEntry('devTo.getTrend'),
	'devTo.getUser': schemaEntry('devTo.getUser'),
	'devTo.getUserProfile': schemaEntry('devTo.getUserProfile'),
	'devTo.listArticleComments': schemaEntry('devTo.listArticleComments'),
	'devTo.listArticles': schemaEntry('devTo.listArticles'),
	'devTo.listCommunities': schemaEntry('devTo.listCommunities'),
	'devTo.listEvents': schemaEntry('devTo.listEvents'),
	'devTo.listFeed': schemaEntry('devTo.listFeed'),
	'devTo.listOrganizationMembers': schemaEntry('devTo.listOrganizationMembers'),
	'devTo.listOrganizations': schemaEntry('devTo.listOrganizations'),
	'devTo.listPodcastEpisodes': schemaEntry('devTo.listPodcastEpisodes'),
	'devTo.listTags': schemaEntry('devTo.listTags'),
	'devTo.listTrends': schemaEntry('devTo.listTrends'),
	'devTo.listVideos': schemaEntry('devTo.listVideos'),
	'devTo.searchArticles': schemaEntry('devTo.searchArticles'),
	'discord.getAnnouncement': schemaEntry('discord.getAnnouncement'),
	'discord.getApplication': schemaEntry('discord.getApplication'),
	'discord.getGame': schemaEntry('discord.getGame'),
	'discord.getInvite': schemaEntry('discord.getInvite'),
	'discord.getServer': schemaEntry('discord.getServer'),
	'discord.getServerWidget': schemaEntry('discord.getServerWidget'),
	'discord.getTemplate': schemaEntry('discord.getTemplate'),
	'discord.listAnnouncementIndex': schemaEntry('discord.listAnnouncementIndex'),
	'discord.listAnnouncements': schemaEntry('discord.listAnnouncements'),
	'discord.listApplicationCollections': schemaEntry(
		'discord.listApplicationCollections',
	),
	'discord.listApplicationIndex': schemaEntry('discord.listApplicationIndex'),
	'discord.listGameIndex': schemaEntry('discord.listGameIndex'),
	'discord.listServerIndex': schemaEntry('discord.listServerIndex'),
	'discord.listServers': schemaEntry('discord.listServers'),
	'discord.listSimilarApplications': schemaEntry(
		'discord.listSimilarApplications',
	),
	'discord.listTrendingGames': schemaEntry('discord.listTrendingGames'),
	'discord.searchServers': schemaEntry('discord.searchServers'),
	'douyin.getProfile': schemaEntry('douyin.getProfile'),
	'douyin.getTrending': schemaEntry('douyin.getTrending'),
	'douyin.getVideo': schemaEntry('douyin.getVideo'),
	'douyin.listProfileVideos': schemaEntry('douyin.listProfileVideos'),
	'douyin.listVideoComments': schemaEntry('douyin.listVideoComments'),
	'dribbble.getBrief': schemaEntry('dribbble.getBrief'),
	'dribbble.getCollection': schemaEntry('dribbble.getCollection'),
	'dribbble.getJob': schemaEntry('dribbble.getJob'),
	'dribbble.getProfile': schemaEntry('dribbble.getProfile'),
	'dribbble.getProfileReviews': schemaEntry('dribbble.getProfileReviews'),
	'dribbble.getService': schemaEntry('dribbble.getService'),
	'dribbble.getStory': schemaEntry('dribbble.getStory'),
	'dribbble.listProfileArticles': schemaEntry('dribbble.listProfileArticles'),
	'dribbble.listProfileCollections': schemaEntry(
		'dribbble.listProfileCollections',
	),
	'dribbble.listProfileMembers': schemaEntry('dribbble.listProfileMembers'),
	'dribbble.listProfileServices': schemaEntry('dribbble.listProfileServices'),
	'dribbble.listProfileShots': schemaEntry('dribbble.listProfileShots'),
	'dribbble.listStories': schemaEntry('dribbble.listStories'),
	'dribbble.searchBriefs': schemaEntry('dribbble.searchBriefs'),
	'dribbble.searchDesigners': schemaEntry('dribbble.searchDesigners'),
	'dribbble.searchJobs': schemaEntry('dribbble.searchJobs'),
	'dribbble.searchServices': schemaEntry('dribbble.searchServices'),
	'duckDuckGo.checkRank': schemaEntry('duckDuckGo.checkRank'),
	'duckDuckGo.getInstantAnswer': schemaEntry('duckDuckGo.getInstantAnswer'),
	'duckDuckGo.searchImages': schemaEntry('duckDuckGo.searchImages'),
	'duckDuckGo.searchNews': schemaEntry('duckDuckGo.searchNews'),
	'duckDuckGo.searchVideos': schemaEntry('duckDuckGo.searchVideos'),
	'duckDuckGo.searchWeb': schemaEntry('duckDuckGo.searchWeb'),
	'duckDuckGo.suggestSearches': schemaEntry('duckDuckGo.suggestSearches'),
	'economy.getConsumerSpend': schemaEntry('economy.getConsumerSpend'),
	'economy.getGovernmentSpend': schemaEntry('economy.getGovernmentSpend'),
	'economy.getImports': schemaEntry('economy.getImports'),
	'economy.getTourismSpend': schemaEntry('economy.getTourismSpend'),
	'economy.searchGovernmentContracts': schemaEntry(
		'economy.searchGovernmentContracts',
	),
	'etsy.getListing': schemaEntry('etsy.getListing'),
	'etsy.listSearchSuggestions': schemaEntry('etsy.listSearchSuggestions'),
	'etsy.listShopListings': schemaEntry('etsy.listShopListings'),
	'etsy.listSimilarListings': schemaEntry('etsy.listSimilarListings'),
	'facebook.getAdLibraryAd': schemaEntry('facebook.getAdLibraryAd'),
	'facebook.getAlbumPhotos': schemaEntry('facebook.getAlbumPhotos'),
	'facebook.getEvent': schemaEntry('facebook.getEvent'),
	'facebook.getGroup': schemaEntry('facebook.getGroup'),
	'facebook.getMarketplaceItem': schemaEntry('facebook.getMarketplaceItem'),
	'facebook.getPageReviews': schemaEntry('facebook.getPageReviews'),
	'facebook.getPost': schemaEntry('facebook.getPost'),
	'facebook.getPostCommentReplies': schemaEntry(
		'facebook.getPostCommentReplies',
	),
	'facebook.getPostComments': schemaEntry('facebook.getPostComments'),
	'facebook.getPostTranscript': schemaEntry('facebook.getPostTranscript'),
	'facebook.getProfile': schemaEntry('facebook.getProfile'),
	'facebook.getProfileAlbums': schemaEntry('facebook.getProfileAlbums'),
	'facebook.getProfileEvents': schemaEntry('facebook.getProfileEvents'),
	'facebook.getProfilePhotos': schemaEntry('facebook.getProfilePhotos'),
	'facebook.getProfilePosts': schemaEntry('facebook.getProfilePosts'),
	'facebook.getProfileReels': schemaEntry('facebook.getProfileReels'),
	'facebook.listCityEvents': schemaEntry('facebook.listCityEvents'),
	'facebook.listCompanyAds': schemaEntry('facebook.listCompanyAds'),
	'facebook.listGroupPosts': schemaEntry('facebook.listGroupPosts'),
	'facebook.searchAdLibraryAds': schemaEntry('facebook.searchAdLibraryAds'),
	'facebook.searchAdLibraryCompanies': schemaEntry(
		'facebook.searchAdLibraryCompanies',
	),
	'facebook.searchEvents': schemaEntry('facebook.searchEvents'),
	'facebook.searchMarketplace': schemaEntry('facebook.searchMarketplace'),
	'facebook.searchMarketplaceLocations': schemaEntry(
		'facebook.searchMarketplaceLocations',
	),
	'facebook.searchPeople': schemaEntry('facebook.searchPeople'),
	'facebook.searchVideos': schemaEntry('facebook.searchVideos'),
	'fandom.getDiscussionThread': schemaEntry('fandom.getDiscussionThread'),
	'fandom.getPage': schemaEntry('fandom.getPage'),
	'fandom.getWiki': schemaEntry('fandom.getWiki'),
	'fandom.listActivity': schemaEntry('fandom.listActivity'),
	'fandom.listArticleComments': schemaEntry('fandom.listArticleComments'),
	'fandom.listCategoryMembers': schemaEntry('fandom.listCategoryMembers'),
	'fandom.listDiscussions': schemaEntry('fandom.listDiscussions'),
	'fandom.listPages': schemaEntry('fandom.listPages'),
	'fandom.listRecentChanges': schemaEntry('fandom.listRecentChanges'),
	'fandom.search': schemaEntry('fandom.search'),
	'flickr.getAlbum': schemaEntry('flickr.getAlbum'),
	'flickr.getGallery': schemaEntry('flickr.getGallery'),
	'flickr.getGroup': schemaEntry('flickr.getGroup'),
	'flickr.getPhoto': schemaEntry('flickr.getPhoto'),
	'flickr.getPhotoContexts': schemaEntry('flickr.getPhotoContexts'),
	'flickr.getPhotoExif': schemaEntry('flickr.getPhotoExif'),
	'flickr.getUser': schemaEntry('flickr.getUser'),
	'flickr.listCommonsInstitutions': schemaEntry(
		'flickr.listCommonsInstitutions',
	),
	'flickr.listExplore': schemaEntry('flickr.listExplore'),
	'flickr.listGalleryComments': schemaEntry('flickr.listGalleryComments'),
	'flickr.listGroupDiscussionReplies': schemaEntry(
		'flickr.listGroupDiscussionReplies',
	),
	'flickr.listGroupDiscussions': schemaEntry('flickr.listGroupDiscussions'),
	'flickr.listGroupPhotos': schemaEntry('flickr.listGroupPhotos'),
	'flickr.listLatest': schemaEntry('flickr.listLatest'),
	'flickr.listPhotoComments': schemaEntry('flickr.listPhotoComments'),
	'flickr.listPhotoFavorites': schemaEntry('flickr.listPhotoFavorites'),
	'flickr.listRelatedTags': schemaEntry('flickr.listRelatedTags'),
	'flickr.listTagPhotos': schemaEntry('flickr.listTagPhotos'),
	'flickr.listTrendingTags': schemaEntry('flickr.listTrendingTags'),
	'flickr.listUserAlbums': schemaEntry('flickr.listUserAlbums'),
	'flickr.listUserFavorites': schemaEntry('flickr.listUserFavorites'),
	'flickr.listUserFollowing': schemaEntry('flickr.listUserFollowing'),
	'flickr.listUserGalleries': schemaEntry('flickr.listUserGalleries'),
	'flickr.listUserGroups': schemaEntry('flickr.listUserGroups'),
	'flickr.listUserPhotos': schemaEntry('flickr.listUserPhotos'),
	'flickr.listUserPhotosOf': schemaEntry('flickr.listUserPhotosOf'),
	'flickr.listUserTags': schemaEntry('flickr.listUserTags'),
	'flickr.searchGroups': schemaEntry('flickr.searchGroups'),
	'flickr.searchPhotos': schemaEntry('flickr.searchPhotos'),
	'flickr.searchUserPhotos': schemaEntry('flickr.searchUserPhotos'),
	'flickr.searchUsers': schemaEntry('flickr.searchUsers'),
	'g2.getCategory': schemaEntry('g2.getCategory'),
	'g2.getProduct': schemaEntry('g2.getProduct'),
	'g2.getSeller': schemaEntry('g2.getSeller'),
	'g2.listCategories': schemaEntry('g2.listCategories'),
	'g2.listProductReviews': schemaEntry('g2.listProductReviews'),
	'g2.listProducts': schemaEntry('g2.listProducts'),
	'g2.listSellerProducts': schemaEntry('g2.listSellerProducts'),
	'gab.getPost': schemaEntry('gab.getPost'),
	'gab.getProfile': schemaEntry('gab.getProfile'),
	'gab.listPostComments': schemaEntry('gab.listPostComments'),
	'gab.listProfilePosts': schemaEntry('gab.listProfilePosts'),
	'gab.searchGroups': schemaEntry('gab.searchGroups'),
	'gab.searchPosts': schemaEntry('gab.searchPosts'),
	'gab.searchProfiles': schemaEntry('gab.searchProfiles'),
	'github.getProfile': schemaEntry('github.getProfile'),
	'github.getProfileContributions': schemaEntry(
		'github.getProfileContributions',
	),
	'github.getRepository': schemaEntry('github.getRepository'),
	'github.listProfileActivity': schemaEntry('github.listProfileActivity'),
	'github.listProfileFollowers': schemaEntry('github.listProfileFollowers'),
	'github.listProfileFollowing': schemaEntry('github.listProfileFollowing'),
	'github.listProfilePullRequests': schemaEntry(
		'github.listProfilePullRequests',
	),
	'github.listProfileRepositories': schemaEntry(
		'github.listProfileRepositories',
	),
	'github.listTrendingDevelopers': schemaEntry('github.listTrendingDevelopers'),
	'github.listTrendingRepositories': schemaEntry(
		'github.listTrendingRepositories',
	),
	'goodreads.getAuthor': schemaEntry('goodreads.getAuthor'),
	'goodreads.getBook': schemaEntry('goodreads.getBook'),
	'goodreads.getList': schemaEntry('goodreads.getList'),
	'goodreads.getSeries': schemaEntry('goodreads.getSeries'),
	'goodreads.listAuthorBooks': schemaEntry('goodreads.listAuthorBooks'),
	'goodreads.listBookEditions': schemaEntry('goodreads.listBookEditions'),
	'goodreads.listBookReviews': schemaEntry('goodreads.listBookReviews'),
	'goodreads.listLists': schemaEntry('goodreads.listLists'),
	'goodreads.listQuotes': schemaEntry('goodreads.listQuotes'),
	'goodreads.listReviewComments': schemaEntry('goodreads.listReviewComments'),
	'goodreads.searchBooks': schemaEntry('goodreads.searchBooks'),
	'google.getAdLibraryAd': schemaEntry('google.getAdLibraryAd'),
	'google.listCompanyAds': schemaEntry('google.listCompanyAds'),
	'google.searchAdLibraryAdvertisers': schemaEntry(
		'google.searchAdLibraryAdvertisers',
	),
	'googleMaps.getBusiness': schemaEntry('googleMaps.getBusiness'),
	'googleMaps.searchBusinesses': schemaEntry('googleMaps.searchBusinesses'),
	'googleNews.getHome': schemaEntry('googleNews.getHome'),
	'googleNews.getStory': schemaEntry('googleNews.getStory'),
	'googleNews.listHeadlines': schemaEntry('googleNews.listHeadlines'),
	'googleNews.listPublisherArticles': schemaEntry(
		'googleNews.listPublisherArticles',
	),
	'googleNews.listSections': schemaEntry('googleNews.listSections'),
	'googleNews.listTopStories': schemaEntry('googleNews.listTopStories'),
	'googleNews.listTopicArticles': schemaEntry('googleNews.listTopicArticles'),
	'googleNews.resolveArticles': schemaEntry('googleNews.resolveArticles'),
	'googleNews.resolveTopic': schemaEntry('googleNews.resolveTopic'),
	'googleNews.search': schemaEntry('googleNews.search'),
	'googleNews.suggest': schemaEntry('googleNews.suggest'),
	'googlePlay.getApp': schemaEntry('googlePlay.getApp'),
	'googlePlay.getDeveloper': schemaEntry('googlePlay.getDeveloper'),
	'googlePlay.listCategories': schemaEntry('googlePlay.listCategories'),
	'googlePlay.listCharts': schemaEntry('googlePlay.listCharts'),
	'googlePlay.listLanguages': schemaEntry('googlePlay.listLanguages'),
	'googlePlay.listReviews': schemaEntry('googlePlay.listReviews'),
	'googlePlay.listStorefronts': schemaEntry('googlePlay.listStorefronts'),
	'googlePlay.listSuggestions': schemaEntry('googlePlay.listSuggestions'),
	'googlePlay.searchApps': schemaEntry('googlePlay.searchApps'),
	'googleShopping.getProduct': schemaEntry('googleShopping.getProduct'),
	'googleShopping.getProductPriceHistory': schemaEntry(
		'googleShopping.getProductPriceHistory',
	),
	'googleShopping.getProductReviews': schemaEntry(
		'googleShopping.getProductReviews',
	),
	'googleShopping.getProductSellers': schemaEntry(
		'googleShopping.getProductSellers',
	),
	'googleShopping.search': schemaEntry('googleShopping.search'),
	'googleTrends.getInterestByRegion': schemaEntry(
		'googleTrends.getInterestByRegion',
	),
	'googleTrends.getInterestOverTime': schemaEntry(
		'googleTrends.getInterestOverTime',
	),
	'googleTrends.getRelatedQueries': schemaEntry(
		'googleTrends.getRelatedQueries',
	),
	'googleTrends.getReport': schemaEntry('googleTrends.getReport'),
	'googleTrends.listCategories': schemaEntry('googleTrends.listCategories'),
	'googleTrends.listGeos': schemaEntry('googleTrends.listGeos'),
	'googleTrends.listSuggestions': schemaEntry('googleTrends.listSuggestions'),
	'googleTrends.listTrending': schemaEntry('googleTrends.listTrending'),
	'googleTrends.listTrendingHeadlines': schemaEntry(
		'googleTrends.listTrendingHeadlines',
	),
	'gumroad.getCreator': schemaEntry('gumroad.getCreator'),
	'gumroad.getPost': schemaEntry('gumroad.getPost'),
	'gumroad.getProduct': schemaEntry('gumroad.getProduct'),
	'gumroad.getProductDetails': schemaEntry('gumroad.getProductDetails'),
	'gumroad.getWishlist': schemaEntry('gumroad.getWishlist'),
	'gumroad.listCategories': schemaEntry('gumroad.listCategories'),
	'gumroad.listCreatorPosts': schemaEntry('gumroad.listCreatorPosts'),
	'gumroad.listCreatorProducts': schemaEntry('gumroad.listCreatorProducts'),
	'gumroad.listPostComments': schemaEntry('gumroad.listPostComments'),
	'gumroad.listProductCallSlots': schemaEntry('gumroad.listProductCallSlots'),
	'gumroad.listProductRelated': schemaEntry('gumroad.listProductRelated'),
	'gumroad.listProductReviews': schemaEntry('gumroad.listProductReviews'),
	'gumroad.listSearchSuggestions': schemaEntry('gumroad.listSearchSuggestions'),
	'gumroad.listWishlistItems': schemaEntry('gumroad.listWishlistItems'),
	'gumroad.search': schemaEntry('gumroad.search'),
	'gumroad.searchTags': schemaEntry('gumroad.searchTags'),
	'gumtree.getFilters': schemaEntry('gumtree.getFilters'),
	'gumtree.getListing': schemaEntry('gumtree.getListing'),
	'gumtree.getSeller': schemaEntry('gumtree.getSeller'),
	'gumtree.listCategories': schemaEntry('gumtree.listCategories'),
	'gumtree.listLocationAreas': schemaEntry('gumtree.listLocationAreas'),
	'gumtree.listSellerListings': schemaEntry('gumtree.listSellerListings'),
	'gumtree.listSimilarListings': schemaEntry('gumtree.listSimilarListings'),
	'gumtree.listTrendingSearches': schemaEntry('gumtree.listTrendingSearches'),
	'gumtree.searchListings': schemaEntry('gumtree.searchListings'),
	'gumtree.searchLocations': schemaEntry('gumtree.searchLocations'),
	'gumtree.suggestSearches': schemaEntry('gumtree.suggestSearches'),
	'hackerNews.getCommentContext': schemaEntry('hackerNews.getCommentContext'),
	'hackerNews.getItem': schemaEntry('hackerNews.getItem'),
	'hackerNews.getMaxItem': schemaEntry('hackerNews.getMaxItem'),
	'hackerNews.getStory': schemaEntry('hackerNews.getStory'),
	'hackerNews.getStoryComments': schemaEntry('hackerNews.getStoryComments'),
	'hackerNews.getUpdates': schemaEntry('hackerNews.getUpdates'),
	'hackerNews.getUserComments': schemaEntry('hackerNews.getUserComments'),
	'hackerNews.getUserFavorites': schemaEntry('hackerNews.getUserFavorites'),
	'hackerNews.getUserProfile': schemaEntry('hackerNews.getUserProfile'),
	'hackerNews.getUserSubmissions': schemaEntry('hackerNews.getUserSubmissions'),
	'hackerNews.listFeed': schemaEntry('hackerNews.listFeed'),
	'hackerNews.listWhoIsHiring': schemaEntry('hackerNews.listWhoIsHiring'),
	'hackerNews.search': schemaEntry('hackerNews.search'),
	'hm.getProduct': schemaEntry('hm.getProduct'),
	'hm.getProductSuppliers': schemaEntry('hm.getProductSuppliers'),
	'hm.listCategories': schemaEntry('hm.listCategories'),
	'hm.listCountries': schemaEntry('hm.listCountries'),
	'hm.listProductReviews': schemaEntry('hm.listProductReviews'),
	'hm.listStores': schemaEntry('hm.listStores'),
	'hm.searchProducts': schemaEntry('hm.searchProducts'),
	'hm.suggestSearches': schemaEntry('hm.suggestSearches'),
	'homeDepot.getProduct': schemaEntry('homeDepot.getProduct'),
	'homeDepot.getProductQuestions': schemaEntry('homeDepot.getProductQuestions'),
	'homeDepot.getProductReviews': schemaEntry('homeDepot.getProductReviews'),
	'homeDepot.listStores': schemaEntry('homeDepot.listStores'),
	'homeDepot.search': schemaEntry('homeDepot.search'),
	'huggingFace.getAccount': schemaEntry('huggingFace.getAccount'),
	'huggingFace.getCollection': schemaEntry('huggingFace.getCollection'),
	'huggingFace.getDataset': schemaEntry('huggingFace.getDataset'),
	'huggingFace.getDatasetStatistics': schemaEntry(
		'huggingFace.getDatasetStatistics',
	),
	'huggingFace.getDatasetViewer': schemaEntry('huggingFace.getDatasetViewer'),
	'huggingFace.getDiscussion': schemaEntry('huggingFace.getDiscussion'),
	'huggingFace.getKernel': schemaEntry('huggingFace.getKernel'),
	'huggingFace.getModel': schemaEntry('huggingFace.getModel'),
	'huggingFace.getPaper': schemaEntry('huggingFace.getPaper'),
	'huggingFace.getPaperContent': schemaEntry('huggingFace.getPaperContent'),
	'huggingFace.getProfile': schemaEntry('huggingFace.getProfile'),
	'huggingFace.getReadme': schemaEntry('huggingFace.getReadme'),
	'huggingFace.getSpace': schemaEntry('huggingFace.getSpace'),
	'huggingFace.listAccountRepos': schemaEntry('huggingFace.listAccountRepos'),
	'huggingFace.listActivity': schemaEntry('huggingFace.listActivity'),
	'huggingFace.listBlogPosts': schemaEntry('huggingFace.listBlogPosts'),
	'huggingFace.listBuckets': schemaEntry('huggingFace.listBuckets'),
	'huggingFace.listChanges': schemaEntry('huggingFace.listChanges'),
	'huggingFace.listCommits': schemaEntry('huggingFace.listCommits'),
	'huggingFace.listDailyPapers': schemaEntry('huggingFace.listDailyPapers'),
	'huggingFace.listDatasetRows': schemaEntry('huggingFace.listDatasetRows'),
	'huggingFace.listDiscussions': schemaEntry('huggingFace.listDiscussions'),
	'huggingFace.listFiles': schemaEntry('huggingFace.listFiles'),
	'huggingFace.listFollowers': schemaEntry('huggingFace.listFollowers'),
	'huggingFace.listFollowing': schemaEntry('huggingFace.listFollowing'),
	'huggingFace.listInferenceModels': schemaEntry(
		'huggingFace.listInferenceModels',
	),
	'huggingFace.listLikers': schemaEntry('huggingFace.listLikers'),
	'huggingFace.listLikes': schemaEntry('huggingFace.listLikes'),
	'huggingFace.listOrganizationMembers': schemaEntry(
		'huggingFace.listOrganizationMembers',
	),
	'huggingFace.listPaperRepos': schemaEntry('huggingFace.listPaperRepos'),
	'huggingFace.listPosts': schemaEntry('huggingFace.listPosts'),
	'huggingFace.listTags': schemaEntry('huggingFace.listTags'),
	'huggingFace.listTrending': schemaEntry('huggingFace.listTrending'),
	'huggingFace.searchAll': schemaEntry('huggingFace.searchAll'),
	'huggingFace.searchCollections': schemaEntry('huggingFace.searchCollections'),
	'huggingFace.searchDatasets': schemaEntry('huggingFace.searchDatasets'),
	'huggingFace.searchKernels': schemaEntry('huggingFace.searchKernels'),
	'huggingFace.searchModels': schemaEntry('huggingFace.searchModels'),
	'huggingFace.searchPapers': schemaEntry('huggingFace.searchPapers'),
	'huggingFace.searchReadmes': schemaEntry('huggingFace.searchReadmes'),
	'huggingFace.searchSpaces': schemaEntry('huggingFace.searchSpaces'),
	'huggingFace.searchSpacesByDescription': schemaEntry(
		'huggingFace.searchSpacesByDescription',
	),
	'instagram.getAudio': schemaEntry('instagram.getAudio'),
	'instagram.getHashtag': schemaEntry('instagram.getHashtag'),
	'instagram.getHighlight': schemaEntry('instagram.getHighlight'),
	'instagram.getLocation': schemaEntry('instagram.getLocation'),
	'instagram.getMedia': schemaEntry('instagram.getMedia'),
	'instagram.getMediaTranscript': schemaEntry('instagram.getMediaTranscript'),
	'instagram.getProfile': schemaEntry('instagram.getProfile'),
	'instagram.getProfileEngagement': schemaEntry(
		'instagram.getProfileEngagement',
	),
	'instagram.getProfileHighlights': schemaEntry(
		'instagram.getProfileHighlights',
	),
	'instagram.getProfileStories': schemaEntry('instagram.getProfileStories'),
	'instagram.getStory': schemaEntry('instagram.getStory'),
	'instagram.getTopic': schemaEntry('instagram.getTopic'),
	'instagram.listAudioMedia': schemaEntry('instagram.listAudioMedia'),
	'instagram.listCommentLikers': schemaEntry('instagram.listCommentLikers'),
	'instagram.listCommentReplies': schemaEntry('instagram.listCommentReplies'),
	'instagram.listHashtagMedia': schemaEntry('instagram.listHashtagMedia'),
	'instagram.listLocationMedia': schemaEntry('instagram.listLocationMedia'),
	'instagram.listMediaComments': schemaEntry('instagram.listMediaComments'),
	'instagram.listMediaLikers': schemaEntry('instagram.listMediaLikers'),
	'instagram.listProfileFollowers': schemaEntry(
		'instagram.listProfileFollowers',
	),
	'instagram.listProfileFollowing': schemaEntry(
		'instagram.listProfileFollowing',
	),
	'instagram.listProfileMedia': schemaEntry('instagram.listProfileMedia'),
	'instagram.listSimilarProfiles': schemaEntry('instagram.listSimilarProfiles'),
	'instagram.listTrendingReels': schemaEntry('instagram.listTrendingReels'),
	'instagram.searchAudio': schemaEntry('instagram.searchAudio'),
	'instagram.searchHashtags': schemaEntry('instagram.searchHashtags'),
	'instagram.searchLocations': schemaEntry('instagram.searchLocations'),
	'instagram.searchProfileFollowers': schemaEntry(
		'instagram.searchProfileFollowers',
	),
	'instagram.searchProfileFollowing': schemaEntry(
		'instagram.searchProfileFollowing',
	),
	'instagram.searchProfiles': schemaEntry('instagram.searchProfiles'),
	'instagram.searchReels': schemaEntry('instagram.searchReels'),
	'jobs.create': schemaEntry('jobs.create'),
	'jobs.get': schemaEntry('jobs.get'),
	'kick.getCategory': schemaEntry('kick.getCategory'),
	'kick.getChannel': schemaEntry('kick.getChannel'),
	'kick.getChannelLeaderboard': schemaEntry('kick.getChannelLeaderboard'),
	'kick.getChannelLivestream': schemaEntry('kick.getChannelLivestream'),
	'kick.getClip': schemaEntry('kick.getClip'),
	'kick.getClipTranscript': schemaEntry('kick.getClipTranscript'),
	'kick.getUser': schemaEntry('kick.getUser'),
	'kick.getVideo': schemaEntry('kick.getVideo'),
	'kick.listCategories': schemaEntry('kick.listCategories'),
	'kick.listCategoryGroups': schemaEntry('kick.listCategoryGroups'),
	'kick.listChannelChatters': schemaEntry('kick.listChannelChatters'),
	'kick.listChannelClips': schemaEntry('kick.listChannelClips'),
	'kick.listChannelEmotes': schemaEntry('kick.listChannelEmotes'),
	'kick.listChannelGoals': schemaEntry('kick.listChannelGoals'),
	'kick.listChannelRewards': schemaEntry('kick.listChannelRewards'),
	'kick.listChannelVideos': schemaEntry('kick.listChannelVideos'),
	'kick.listClips': schemaEntry('kick.listClips'),
	'kick.listDrops': schemaEntry('kick.listDrops'),
	'kick.listEvents': schemaEntry('kick.listEvents'),
	'kick.listLanguageCodes': schemaEntry('kick.listLanguageCodes'),
	'kick.listLivestreams': schemaEntry('kick.listLivestreams'),
	'kick.listTopCategories': schemaEntry('kick.listTopCategories'),
	'kick.listTopChannels': schemaEntry('kick.listTopChannels'),
	'kick.listTopGiftedLivestreams': schemaEntry('kick.listTopGiftedLivestreams'),
	'kick.search': schemaEntry('kick.search'),
	'klarna.getCategoryFilters': schemaEntry('klarna.getCategoryFilters'),
	'klarna.getCategoryGuide': schemaEntry('klarna.getCategoryGuide'),
	'klarna.getDealFilters': schemaEntry('klarna.getDealFilters'),
	'klarna.getProduct': schemaEntry('klarna.getProduct'),
	'klarna.getProductOffers': schemaEntry('klarna.getProductOffers'),
	'klarna.getProductPriceHistory': schemaEntry('klarna.getProductPriceHistory'),
	'klarna.getProductReviewSummary': schemaEntry(
		'klarna.getProductReviewSummary',
	),
	'klarna.getProductReviews': schemaEntry('klarna.getProductReviews'),
	'klarna.getSearchSuggestions': schemaEntry('klarna.getSearchSuggestions'),
	'klarna.getSimilarProducts': schemaEntry('klarna.getSimilarProducts'),
	'klarna.getStoreProducts': schemaEntry('klarna.getStoreProducts'),
	'klarna.listCategoryChildren': schemaEntry('klarna.listCategoryChildren'),
	'klarna.listCategoryKeywords': schemaEntry('klarna.listCategoryKeywords'),
	'klarna.listCategoryProducts': schemaEntry('klarna.listCategoryProducts'),
	'klarna.listDeals': schemaEntry('klarna.listDeals'),
	'klarna.listStores': schemaEntry('klarna.listStores'),
	'klarna.searchProducts': schemaEntry('klarna.searchProducts'),
	'koFi.getAlbum': schemaEntry('koFi.getAlbum'),
	'koFi.getGalleryItem': schemaEntry('koFi.getGalleryItem'),
	'koFi.getPost': schemaEntry('koFi.getPost'),
	'koFi.getProfile': schemaEntry('koFi.getProfile'),
	'koFi.getShopItem': schemaEntry('koFi.getShopItem'),
	'koFi.listAlbums': schemaEntry('koFi.listAlbums'),
	'koFi.listComments': schemaEntry('koFi.listComments'),
	'koFi.listCommissions': schemaEntry('koFi.listCommissions'),
	'koFi.listGallery': schemaEntry('koFi.listGallery'),
	'koFi.listPosts': schemaEntry('koFi.listPosts'),
	'koFi.listShopItems': schemaEntry('koFi.listShopItems'),
	'koFi.listSupporters': schemaEntry('koFi.listSupporters'),
	'koFi.listTiers': schemaEntry('koFi.listTiers'),
	'kohls.getProductQuestions': schemaEntry('kohls.getProductQuestions'),
	'kohls.getProductReviews': schemaEntry('kohls.getProductReviews'),
	'kohls.search': schemaEntry('kohls.search'),
	'komi.getProfile': schemaEntry('komi.getProfile'),
	'kwai.getProfile': schemaEntry('kwai.getProfile'),
	'kwai.getVideo': schemaEntry('kwai.getVideo'),
	'kwai.listProfileVideos': schemaEntry('kwai.listProfileVideos'),
	'lemmy.getComment': schemaEntry('lemmy.getComment'),
	'lemmy.getCommunity': schemaEntry('lemmy.getCommunity'),
	'lemmy.getInstance': schemaEntry('lemmy.getInstance'),
	'lemmy.getPost': schemaEntry('lemmy.getPost'),
	'lemmy.getUser': schemaEntry('lemmy.getUser'),
	'lemmy.listComments': schemaEntry('lemmy.listComments'),
	'lemmy.listCommunities': schemaEntry('lemmy.listCommunities'),
	'lemmy.listInstances': schemaEntry('lemmy.listInstances'),
	'lemmy.listModlog': schemaEntry('lemmy.listModlog'),
	'lemmy.listPostComments': schemaEntry('lemmy.listPostComments'),
	'lemmy.listPosts': schemaEntry('lemmy.listPosts'),
	'lemmy.listUserComments': schemaEntry('lemmy.listUserComments'),
	'lemmy.listUserPosts': schemaEntry('lemmy.listUserPosts'),
	'lemmy.search': schemaEntry('lemmy.search'),
	'letterboxd.getFilm': schemaEntry('letterboxd.getFilm'),
	'letterboxd.getList': schemaEntry('letterboxd.getList'),
	'letterboxd.getReview': schemaEntry('letterboxd.getReview'),
	'letterboxd.getUser': schemaEntry('letterboxd.getUser'),
	'letterboxd.getUserActivity': schemaEntry('letterboxd.getUserActivity'),
	'letterboxd.getUserStats': schemaEntry('letterboxd.getUserStats'),
	'letterboxd.listPersonFilms': schemaEntry('letterboxd.listPersonFilms'),
	'letterboxd.listPopularMembers': schemaEntry('letterboxd.listPopularMembers'),
	'letterboxd.listUserDiary': schemaEntry('letterboxd.listUserDiary'),
	'letterboxd.listUserFilms': schemaEntry('letterboxd.listUserFilms'),
	'letterboxd.listUserFollowers': schemaEntry('letterboxd.listUserFollowers'),
	'letterboxd.listUserFollowing': schemaEntry('letterboxd.listUserFollowing'),
	'letterboxd.listUserLists': schemaEntry('letterboxd.listUserLists'),
	'letterboxd.listUserReviews': schemaEntry('letterboxd.listUserReviews'),
	'letterboxd.listUserTags': schemaEntry('letterboxd.listUserTags'),
	'letterboxd.listUserWatchlist': schemaEntry('letterboxd.listUserWatchlist'),
	'linkedin.findProfileEmail': schemaEntry('linkedin.findProfileEmail'),
	'linkedin.findProfilePhones': schemaEntry('linkedin.findProfilePhones'),
	'linkedin.getActivity': schemaEntry('linkedin.getActivity'),
	'linkedin.getActivityComments': schemaEntry('linkedin.getActivityComments'),
	'linkedin.getActivityReactions': schemaEntry('linkedin.getActivityReactions'),
	'linkedin.getAdLibraryAd': schemaEntry('linkedin.getAdLibraryAd'),
	'linkedin.getAffiliatedOrganizations': schemaEntry(
		'linkedin.getAffiliatedOrganizations',
	),
	'linkedin.getCommentReplies': schemaEntry('linkedin.getCommentReplies'),
	'linkedin.getCompany': schemaEntry('linkedin.getCompany'),
	'linkedin.getEmploymentHistory': schemaEntry('linkedin.getEmploymentHistory'),
	'linkedin.getGroup': schemaEntry('linkedin.getGroup'),
	'linkedin.getGroupPosts': schemaEntry('linkedin.getGroupPosts'),
	'linkedin.getHiringTeam': schemaEntry('linkedin.getHiringTeam'),
	'linkedin.getInterests': schemaEntry('linkedin.getInterests'),
	'linkedin.getJob': schemaEntry('linkedin.getJob'),
	'linkedin.getJobs': schemaEntry('linkedin.getJobs'),
	'linkedin.getOrganization': schemaEntry('linkedin.getOrganization'),
	'linkedin.getOrganizationHeadcount': schemaEntry(
		'linkedin.getOrganizationHeadcount',
	),
	'linkedin.getOrganizationInsights': schemaEntry(
		'linkedin.getOrganizationInsights',
	),
	'linkedin.getOrganizationJobs': schemaEntry('linkedin.getOrganizationJobs'),
	'linkedin.getOrganizationPosts': schemaEntry('linkedin.getOrganizationPosts'),
	'linkedin.getOrganizations': schemaEntry('linkedin.getOrganizations'),
	'linkedin.getPost': schemaEntry('linkedin.getPost'),
	'linkedin.getPostTranscript': schemaEntry('linkedin.getPostTranscript'),
	'linkedin.getProfile': schemaEntry('linkedin.getProfile'),
	'linkedin.getProfileComments': schemaEntry('linkedin.getProfileComments'),
	'linkedin.getProfileContact': schemaEntry('linkedin.getProfileContact'),
	'linkedin.getProfileFeatured': schemaEntry('linkedin.getProfileFeatured'),
	'linkedin.getProfilePosts': schemaEntry('linkedin.getProfilePosts'),
	'linkedin.getProfileReactions': schemaEntry('linkedin.getProfileReactions'),
	'linkedin.getProfiles': schemaEntry('linkedin.getProfiles'),
	'linkedin.getRecommendations': schemaEntry('linkedin.getRecommendations'),
	'linkedin.getRelatedJobs': schemaEntry('linkedin.getRelatedJobs'),
	'linkedin.getSimilarJobs': schemaEntry('linkedin.getSimilarJobs'),
	'linkedin.getSimilarOrganizations': schemaEntry(
		'linkedin.getSimilarOrganizations',
	),
	'linkedin.getSimilarPeople': schemaEntry('linkedin.getSimilarPeople'),
	'linkedin.listCompanyPosts': schemaEntry('linkedin.listCompanyPosts'),
	'linkedin.resolveOrganization': schemaEntry('linkedin.resolveOrganization'),
	'linkedin.resolvePerson': schemaEntry('linkedin.resolvePerson'),
	'linkedin.searchAdLibraryAds': schemaEntry('linkedin.searchAdLibraryAds'),
	'linkedin.searchJobs': schemaEntry('linkedin.searchJobs'),
	'linkedin.searchLocations': schemaEntry('linkedin.searchLocations'),
	'linkedin.searchOrganizations': schemaEntry('linkedin.searchOrganizations'),
	'linkedin.searchPeople': schemaEntry('linkedin.searchPeople'),
	'linkedin.searchPosts': schemaEntry('linkedin.searchPosts'),
	'linkedin.searchSchools': schemaEntry('linkedin.searchSchools'),
	'linkedinData.getCompany': schemaEntry('linkedinData.getCompany'),
	'linkedinData.getCompanyEmployees': schemaEntry(
		'linkedinData.getCompanyEmployees',
	),
	'linkedinData.getCompanyHeadcount': schemaEntry(
		'linkedinData.getCompanyHeadcount',
	),
	'linkedinData.getCompanyTalentFlows': schemaEntry(
		'linkedinData.getCompanyTalentFlows',
	),
	'linkedinData.getCompanyWorkforce': schemaEntry(
		'linkedinData.getCompanyWorkforce',
	),
	'linkedinData.getInstitution': schemaEntry('linkedinData.getInstitution'),
	'linkedinData.getInstitutionAlumni': schemaEntry(
		'linkedinData.getInstitutionAlumni',
	),
	'linkedinData.getProfile': schemaEntry('linkedinData.getProfile'),
	'linkedinData.getSkill': schemaEntry('linkedinData.getSkill'),
	'linkedinData.getWorkforceIndex': schemaEntry(
		'linkedinData.getWorkforceIndex',
	),
	'linkedinData.getWorkforceRankings': schemaEntry(
		'linkedinData.getWorkforceRankings',
	),
	'linkedinData.listWorkforceCompanies': schemaEntry(
		'linkedinData.listWorkforceCompanies',
	),
	'linkedinData.searchCompanies': schemaEntry('linkedinData.searchCompanies'),
	'linkedinData.searchInstitutions': schemaEntry(
		'linkedinData.searchInstitutions',
	),
	'linkedinData.searchJobChanges': schemaEntry('linkedinData.searchJobChanges'),
	'linkedinData.searchPeople': schemaEntry('linkedinData.searchPeople'),
	'linkedinData.searchSkills': schemaEntry('linkedinData.searchSkills'),
	'linkme.getProfile': schemaEntry('linkme.getProfile'),
	'linktree.getProfile': schemaEntry('linktree.getProfile'),
	'lnkBio.getProfile': schemaEntry('lnkBio.getProfile'),
	'lnkBio.listLinks': schemaEntry('lnkBio.listLinks'),
	'lnkBio.listProfiles': schemaEntry('lnkBio.listProfiles'),
	'lnkBio.searchLinks': schemaEntry('lnkBio.searchLinks'),
	'mastodon.getHashtag': schemaEntry('mastodon.getHashtag'),
	'mastodon.getPost': schemaEntry('mastodon.getPost'),
	'mastodon.getPostContext': schemaEntry('mastodon.getPostContext'),
	'mastodon.getPostsBatch': schemaEntry('mastodon.getPostsBatch'),
	'mastodon.getProfile': schemaEntry('mastodon.getProfile'),
	'mastodon.getProfilesBatch': schemaEntry('mastodon.getProfilesBatch'),
	'mastodon.getServer': schemaEntry('mastodon.getServer'),
	'mastodon.listDirectory': schemaEntry('mastodon.listDirectory'),
	'mastodon.listHashtagTimeline': schemaEntry('mastodon.listHashtagTimeline'),
	'mastodon.listPostEdits': schemaEntry('mastodon.listPostEdits'),
	'mastodon.listPostReactions': schemaEntry('mastodon.listPostReactions'),
	'mastodon.listProfileCollections': schemaEntry(
		'mastodon.listProfileCollections',
	),
	'mastodon.listProfileFollowers': schemaEntry('mastodon.listProfileFollowers'),
	'mastodon.listProfileFollowing': schemaEntry('mastodon.listProfileFollowing'),
	'mastodon.listProfilePosts': schemaEntry('mastodon.listProfilePosts'),
	'mastodon.listPublicTimeline': schemaEntry('mastodon.listPublicTimeline'),
	'mastodon.listServerActivity': schemaEntry('mastodon.listServerActivity'),
	'mastodon.listServerBlocks': schemaEntry('mastodon.listServerBlocks'),
	'mastodon.listServerEmojis': schemaEntry('mastodon.listServerEmojis'),
	'mastodon.listServerPeers': schemaEntry('mastodon.listServerPeers'),
	'mastodon.listTrendingHashtags': schemaEntry('mastodon.listTrendingHashtags'),
	'mastodon.listTrendingLinks': schemaEntry('mastodon.listTrendingLinks'),
	'mastodon.listTrendingPosts': schemaEntry('mastodon.listTrendingPosts'),
	'mastodon.search': schemaEntry('mastodon.search'),
	'medium.getSitemapIndex': schemaEntry('medium.getSitemapIndex'),
	'medium.listAuthorPosts': schemaEntry('medium.listAuthorPosts'),
	'medium.listPublicationPosts': schemaEntry('medium.listPublicationPosts'),
	'medium.listSitemapEntities': schemaEntry('medium.listSitemapEntities'),
	'medium.listSitemapPosts': schemaEntry('medium.listSitemapPosts'),
	'medium.listTagPosts': schemaEntry('medium.listTagPosts'),
	'monitors.create': schemaEntry('monitors.create'),
	'monitors.delete': schemaEntry('monitors.delete'),
	'monitors.get': schemaEntry('monitors.get'),
	'monitors.list': schemaEntry('monitors.list'),
	'monitors.listChecks': schemaEntry('monitors.listChecks'),
	'monitors.listEvents': schemaEntry('monitors.listEvents'),
	'monitors.listSources': schemaEntry('monitors.listSources'),
	'monitors.trigger': schemaEntry('monitors.trigger'),
	'monitors.update': schemaEntry('monitors.update'),
	'myAnimeList.getAnime': schemaEntry('myAnimeList.getAnime'),
	'myAnimeList.getAnimeEpisode': schemaEntry('myAnimeList.getAnimeEpisode'),
	'myAnimeList.getAnimeStatistics': schemaEntry(
		'myAnimeList.getAnimeStatistics',
	),
	'myAnimeList.getCharacter': schemaEntry('myAnimeList.getCharacter'),
	'myAnimeList.getClub': schemaEntry('myAnimeList.getClub'),
	'myAnimeList.getCompany': schemaEntry('myAnimeList.getCompany'),
	'myAnimeList.getFeatured': schemaEntry('myAnimeList.getFeatured'),
	'myAnimeList.getForumTopic': schemaEntry('myAnimeList.getForumTopic'),
	'myAnimeList.getManga': schemaEntry('myAnimeList.getManga'),
	'myAnimeList.getMangaStatistics': schemaEntry(
		'myAnimeList.getMangaStatistics',
	),
	'myAnimeList.getNews': schemaEntry('myAnimeList.getNews'),
	'myAnimeList.getPerson': schemaEntry('myAnimeList.getPerson'),
	'myAnimeList.getSeason': schemaEntry('myAnimeList.getSeason'),
	'myAnimeList.getStack': schemaEntry('myAnimeList.getStack'),
	'myAnimeList.getUser': schemaEntry('myAnimeList.getUser'),
	'myAnimeList.listAnimeCharacters': schemaEntry(
		'myAnimeList.listAnimeCharacters',
	),
	'myAnimeList.listAnimeEpisodes': schemaEntry('myAnimeList.listAnimeEpisodes'),
	'myAnimeList.listAnimePictures': schemaEntry('myAnimeList.listAnimePictures'),
	'myAnimeList.listAnimeRecommendations': schemaEntry(
		'myAnimeList.listAnimeRecommendations',
	),
	'myAnimeList.listAnimeReviews': schemaEntry('myAnimeList.listAnimeReviews'),
	'myAnimeList.listAnimeVideos': schemaEntry('myAnimeList.listAnimeVideos'),
	'myAnimeList.listFeatured': schemaEntry('myAnimeList.listFeatured'),
	'myAnimeList.listGenreTitles': schemaEntry('myAnimeList.listGenreTitles'),
	'myAnimeList.listMangaCharacters': schemaEntry(
		'myAnimeList.listMangaCharacters',
	),
	'myAnimeList.listMangaPictures': schemaEntry('myAnimeList.listMangaPictures'),
	'myAnimeList.listMangaRecommendations': schemaEntry(
		'myAnimeList.listMangaRecommendations',
	),
	'myAnimeList.listMangaReviews': schemaEntry('myAnimeList.listMangaReviews'),
	'myAnimeList.listNews': schemaEntry('myAnimeList.listNews'),
	'myAnimeList.listSeasons': schemaEntry('myAnimeList.listSeasons'),
	'myAnimeList.listTop': schemaEntry('myAnimeList.listTop'),
	'myAnimeList.listUserActivity': schemaEntry('myAnimeList.listUserActivity'),
	'myAnimeList.listUserAnimeList': schemaEntry('myAnimeList.listUserAnimeList'),
	'myAnimeList.listUserMangaList': schemaEntry('myAnimeList.listUserMangaList'),
	'myAnimeList.listUserReviews': schemaEntry('myAnimeList.listUserReviews'),
	'myAnimeList.search': schemaEntry('myAnimeList.search'),
	'myAnimeList.suggest': schemaEntry('myAnimeList.suggest'),
	'naver.checkAdultTerm': schemaEntry('naver.checkAdultTerm'),
	'naver.checkTypo': schemaEntry('naver.checkTypo'),
	'naver.getBlog': schemaEntry('naver.getBlog'),
	'naver.getPlace': schemaEntry('naver.getPlace'),
	'naver.getPlaceRank': schemaEntry('naver.getPlaceRank'),
	'naver.getSearchBrief': schemaEntry('naver.getSearchBrief'),
	'naver.getSearchTrend': schemaEntry('naver.getSearchTrend'),
	'naver.getShoppingCategoryTrend': schemaEntry(
		'naver.getShoppingCategoryTrend',
	),
	'naver.getShoppingKeywordTrend': schemaEntry('naver.getShoppingKeywordTrend'),
	'naver.listBlogPosts': schemaEntry('naver.listBlogPosts'),
	'naver.listPlaceReviews': schemaEntry('naver.listPlaceReviews'),
	'naver.listShoppingCategories': schemaEntry('naver.listShoppingCategories'),
	'naver.searchBlogs': schemaEntry('naver.searchBlogs'),
	'naver.searchCafes': schemaEntry('naver.searchCafes'),
	'naver.searchEncyclopedia': schemaEntry('naver.searchEncyclopedia'),
	'naver.searchImages': schemaEntry('naver.searchImages'),
	'naver.searchKin': schemaEntry('naver.searchKin'),
	'naver.searchNews': schemaEntry('naver.searchNews'),
	'naver.searchPlaces': schemaEntry('naver.searchPlaces'),
	'naver.searchWeb': schemaEntry('naver.searchWeb'),
	'npm.getDownloads': schemaEntry('npm.getDownloads'),
	'npm.getOrg': schemaEntry('npm.getOrg'),
	'npm.getPackage': schemaEntry('npm.getPackage'),
	'npm.getPackageDetails': schemaEntry('npm.getPackageDetails'),
	'npm.getPackagesDownloads': schemaEntry('npm.getPackagesDownloads'),
	'npm.getProvenance': schemaEntry('npm.getProvenance'),
	'npm.getUser': schemaEntry('npm.getUser'),
	'npm.getVersion': schemaEntry('npm.getVersion'),
	'npm.getVersionDownloads': schemaEntry('npm.getVersionDownloads'),
	'npm.listAdvisories': schemaEntry('npm.listAdvisories'),
	'npm.listDependents': schemaEntry('npm.listDependents'),
	'npm.listOrgPackages': schemaEntry('npm.listOrgPackages'),
	'npm.listRegistryChanges': schemaEntry('npm.listRegistryChanges'),
	'npm.listRegistryPackages': schemaEntry('npm.listRegistryPackages'),
	'npm.listRegistryRecent': schemaEntry('npm.listRegistryRecent'),
	'npm.listUserPackages': schemaEntry('npm.listUserPackages'),
	'npm.listVersions': schemaEntry('npm.listVersions'),
	'npm.search': schemaEntry('npm.search'),
	'pillar.getProfile': schemaEntry('pillar.getProfile'),
	'pinterest.getPin': schemaEntry('pinterest.getPin'),
	'pinterest.getProfile': schemaEntry('pinterest.getProfile'),
	'pinterest.getTopic': schemaEntry('pinterest.getTopic'),
	'pinterest.listBoardPins': schemaEntry('pinterest.listBoardPins'),
	'pinterest.listProfileBoards': schemaEntry('pinterest.listProfileBoards'),
	'pinterest.listProfilePins': schemaEntry('pinterest.listProfilePins'),
	'pinterest.searchPins': schemaEntry('pinterest.searchPins'),
	'polymarket.getBooks': schemaEntry('polymarket.getBooks'),
	'polymarket.getEvent': schemaEntry('polymarket.getEvent'),
	'polymarket.getEventInsights': schemaEntry('polymarket.getEventInsights'),
	'polymarket.getMarket': schemaEntry('polymarket.getMarket'),
	'polymarket.getMarketResolution': schemaEntry(
		'polymarket.getMarketResolution',
	),
	'polymarket.getMarketStats': schemaEntry('polymarket.getMarketStats'),
	'polymarket.getMarketsBatch': schemaEntry('polymarket.getMarketsBatch'),
	'polymarket.getPerpsBook': schemaEntry('polymarket.getPerpsBook'),
	'polymarket.getPrices': schemaEntry('polymarket.getPrices'),
	'polymarket.getSeries': schemaEntry('polymarket.getSeries'),
	'polymarket.getTag': schemaEntry('polymarket.getTag'),
	'polymarket.getUsEvent': schemaEntry('polymarket.getUsEvent'),
	'polymarket.getUsMarket': schemaEntry('polymarket.getUsMarket'),
	'polymarket.getUser': schemaEntry('polymarket.getUser'),
	'polymarket.getUserStats': schemaEntry('polymarket.getUserStats'),
	'polymarket.listBiggestWins': schemaEntry('polymarket.listBiggestWins'),
	'polymarket.listEventAnnotations': schemaEntry(
		'polymarket.listEventAnnotations',
	),
	'polymarket.listEventComments': schemaEntry('polymarket.listEventComments'),
	'polymarket.listEvents': schemaEntry('polymarket.listEvents'),
	'polymarket.listLeaderboard': schemaEntry('polymarket.listLeaderboard'),
	'polymarket.listMarketHolders': schemaEntry('polymarket.listMarketHolders'),
	'polymarket.listMarketTrades': schemaEntry('polymarket.listMarketTrades'),
	'polymarket.listMarkets': schemaEntry('polymarket.listMarkets'),
	'polymarket.listMovers': schemaEntry('polymarket.listMovers'),
	'polymarket.listPerpsInstruments': schemaEntry(
		'polymarket.listPerpsInstruments',
	),
	'polymarket.listPerpsKlines': schemaEntry('polymarket.listPerpsKlines'),
	'polymarket.listPerpsLeaderboard': schemaEntry(
		'polymarket.listPerpsLeaderboard',
	),
	'polymarket.listPerpsTickers': schemaEntry('polymarket.listPerpsTickers'),
	'polymarket.listPerpsTrades': schemaEntry('polymarket.listPerpsTrades'),
	'polymarket.listPriceHistory': schemaEntry('polymarket.listPriceHistory'),
	'polymarket.listSeries': schemaEntry('polymarket.listSeries'),
	'polymarket.listSports': schemaEntry('polymarket.listSports'),
	'polymarket.listTags': schemaEntry('polymarket.listTags'),
	'polymarket.listTeams': schemaEntry('polymarket.listTeams'),
	'polymarket.listTrades': schemaEntry('polymarket.listTrades'),
	'polymarket.listUsEvents': schemaEntry('polymarket.listUsEvents'),
	'polymarket.listUsSeries': schemaEntry('polymarket.listUsSeries'),
	'polymarket.listUserActivity': schemaEntry('polymarket.listUserActivity'),
	'polymarket.listUserPnl': schemaEntry('polymarket.listUserPnl'),
	'polymarket.listUserPositions': schemaEntry('polymarket.listUserPositions'),
	'polymarket.search': schemaEntry('polymarket.search'),
	'polymarket.searchUsers': schemaEntry('polymarket.searchUsers'),
	'productHunt.getCategory': schemaEntry('productHunt.getCategory'),
	'productHunt.getPost': schemaEntry('productHunt.getPost'),
	'productHunt.getProduct': schemaEntry('productHunt.getProduct'),
	'productHunt.getTopic': schemaEntry('productHunt.getTopic'),
	'productHunt.getUser': schemaEntry('productHunt.getUser'),
	'productHunt.listLaunches': schemaEntry('productHunt.listLaunches'),
	'productHunt.listLeaderboard': schemaEntry('productHunt.listLeaderboard'),
	'productHunt.listPostComments': schemaEntry('productHunt.listPostComments'),
	'productHunt.listPosts': schemaEntry('productHunt.listPosts'),
	'productHunt.listProductReviews': schemaEntry(
		'productHunt.listProductReviews',
	),
	'productHunt.listTopicPosts': schemaEntry('productHunt.listTopicPosts'),
	'productHunt.listTopics': schemaEntry('productHunt.listTopics'),
	'productHunt.listUserPosts': schemaEntry('productHunt.listUserPosts'),
	'productHunt.search': schemaEntry('productHunt.search'),
	'query.ask': schemaEntry('query.ask'),
	'query.search': schemaEntry('query.search'),
	'query.suggest': schemaEntry('query.suggest'),
	'query.validate': schemaEntry('query.validate'),
	'reddit.getPost': schemaEntry('reddit.getPost'),
	'reddit.getPostTranscript': schemaEntry('reddit.getPostTranscript'),
	'reddit.getSubreddit': schemaEntry('reddit.getSubreddit'),
	'reddit.listPostComments': schemaEntry('reddit.listPostComments'),
	'reddit.listSubredditPosts': schemaEntry('reddit.listSubredditPosts'),
	'reddit.search': schemaEntry('reddit.search'),
	'reddit.searchSubreddit': schemaEntry('reddit.searchSubreddit'),
	'rumble.getVideo': schemaEntry('rumble.getVideo'),
	'rumble.getVideoTranscript': schemaEntry('rumble.getVideoTranscript'),
	'rumble.listChannelVideos': schemaEntry('rumble.listChannelVideos'),
	'rumble.listVideoComments': schemaEntry('rumble.listVideoComments'),
	'rumble.search': schemaEntry('rumble.search'),
	'savedQueries.addCompetitors': schemaEntry('savedQueries.addCompetitors'),
	'savedQueries.addMatchNote': schemaEntry('savedQueries.addMatchNote'),
	'savedQueries.compareStats': schemaEntry('savedQueries.compareStats'),
	'savedQueries.create': schemaEntry('savedQueries.create'),
	'savedQueries.delete': schemaEntry('savedQueries.delete'),
	'savedQueries.get': schemaEntry('savedQueries.get'),
	'savedQueries.getCheck': schemaEntry('savedQueries.getCheck'),
	'savedQueries.getLookBack': schemaEntry('savedQueries.getLookBack'),
	'savedQueries.getPdfReport': schemaEntry('savedQueries.getPdfReport'),
	'savedQueries.getStats': schemaEntry('savedQueries.getStats'),
	'savedQueries.list': schemaEntry('savedQueries.list'),
	'savedQueries.listChannels': schemaEntry('savedQueries.listChannels'),
	'savedQueries.listExclusions': schemaEntry('savedQueries.listExclusions'),
	'savedQueries.listMatchNotes': schemaEntry('savedQueries.listMatchNotes'),
	'savedQueries.listMatches': schemaEntry('savedQueries.listMatches'),
	'savedQueries.listMembers': schemaEntry('savedQueries.listMembers'),
	'savedQueries.listRecipients': schemaEntry('savedQueries.listRecipients'),
	'savedQueries.listReviewPages': schemaEntry('savedQueries.listReviewPages'),
	'savedQueries.listRuns': schemaEntry('savedQueries.listRuns'),
	'savedQueries.listSources': schemaEntry('savedQueries.listSources'),
	'savedQueries.run': schemaEntry('savedQueries.run'),
	'savedQueries.setPdfReport': schemaEntry('savedQueries.setPdfReport'),
	'savedQueries.startCheck': schemaEntry('savedQueries.startCheck'),
	'savedQueries.startLookBack': schemaEntry('savedQueries.startLookBack'),
	'savedQueries.stopCheck': schemaEntry('savedQueries.stopCheck'),
	'savedQueries.stopLookBack': schemaEntry('savedQueries.stopLookBack'),
	'savedQueries.update': schemaEntry('savedQueries.update'),
	'savedQueries.updateChannels': schemaEntry('savedQueries.updateChannels'),
	'savedQueries.updateExclusions': schemaEntry('savedQueries.updateExclusions'),
	'savedQueries.updateMatchWorkflow': schemaEntry(
		'savedQueries.updateMatchWorkflow',
	),
	'savedQueries.updateRecipients': schemaEntry('savedQueries.updateRecipients'),
	'savedQueries.updateReviewPages': schemaEntry(
		'savedQueries.updateReviewPages',
	),
	'sephora.getBrandProducts': schemaEntry('sephora.getBrandProducts'),
	'sephora.getCategory': schemaEntry('sephora.getCategory'),
	'sephora.getCategoryProducts': schemaEntry('sephora.getCategoryProducts'),
	'sephora.getProduct': schemaEntry('sephora.getProduct'),
	'sephora.getProductQuestions': schemaEntry('sephora.getProductQuestions'),
	'sephora.getProductReviews': schemaEntry('sephora.getProductReviews'),
	'sephora.getSearchSuggestions': schemaEntry('sephora.getSearchSuggestions'),
	'sephora.getStore': schemaEntry('sephora.getStore'),
	'sephora.listBrands': schemaEntry('sephora.listBrands'),
	'sephora.listCategories': schemaEntry('sephora.listCategories'),
	'sephora.listStores': schemaEntry('sephora.listStores'),
	'sephora.search': schemaEntry('sephora.search'),
	'shopify.getArticle': schemaEntry('shopify.getArticle'),
	'shopify.getCollection': schemaEntry('shopify.getCollection'),
	'shopify.getPage': schemaEntry('shopify.getPage'),
	'shopify.getProduct': schemaEntry('shopify.getProduct'),
	'shopify.getProductMetafields': schemaEntry('shopify.getProductMetafields'),
	'shopify.getProductReviewSummary': schemaEntry(
		'shopify.getProductReviewSummary',
	),
	'shopify.getProductsBatch': schemaEntry('shopify.getProductsBatch'),
	'shopify.getStore': schemaEntry('shopify.getStore'),
	'shopify.getStoreMenu': schemaEntry('shopify.getStoreMenu'),
	'shopify.getStorePolicies': schemaEntry('shopify.getStorePolicies'),
	'shopify.listArticles': schemaEntry('shopify.listArticles'),
	'shopify.listBlogs': schemaEntry('shopify.listBlogs'),
	'shopify.listCollectionProducts': schemaEntry(
		'shopify.listCollectionProducts',
	),
	'shopify.listCollections': schemaEntry('shopify.listCollections'),
	'shopify.listPages': schemaEntry('shopify.listPages'),
	'shopify.listProductAvailability': schemaEntry(
		'shopify.listProductAvailability',
	),
	'shopify.listProductRecommendations': schemaEntry(
		'shopify.listProductRecommendations',
	),
	'shopify.listProductReviews': schemaEntry('shopify.listProductReviews'),
	'shopify.listProducts': schemaEntry('shopify.listProducts'),
	'shopify.listStoreLocations': schemaEntry('shopify.listStoreLocations'),
	'shopify.listStoreRedirects': schemaEntry('shopify.listStoreRedirects'),
	'shopify.listStoreReviews': schemaEntry('shopify.listStoreReviews'),
	'shopify.listStoreSitemap': schemaEntry('shopify.listStoreSitemap'),
	'shopify.search': schemaEntry('shopify.search'),
	'shopify.suggestSearch': schemaEntry('shopify.suggestSearch'),
	'snapchat.getProfile': schemaEntry('snapchat.getProfile'),
	'snapchat.getSpotlight': schemaEntry('snapchat.getSpotlight'),
	'snapchat.listSpotlightComments': schemaEntry(
		'snapchat.listSpotlightComments',
	),
	'soundCloud.getProfile': schemaEntry('soundCloud.getProfile'),
	'soundCloud.getTrack': schemaEntry('soundCloud.getTrack'),
	'soundCloud.listProfileTracks': schemaEntry('soundCloud.listProfileTracks'),
	'spotify.getAlbum': schemaEntry('spotify.getAlbum'),
	'spotify.getArtist': schemaEntry('spotify.getArtist'),
	'spotify.getPlaylist': schemaEntry('spotify.getPlaylist'),
	'spotify.getPodcast': schemaEntry('spotify.getPodcast'),
	'spotify.getTrack': schemaEntry('spotify.getTrack'),
	'spotify.listPodcastEpisodes': schemaEntry('spotify.listPodcastEpisodes'),
	'spotify.search': schemaEntry('spotify.search'),
	'stackOverflow.getPostCitation': schemaEntry('stackOverflow.getPostCitation'),
	'stackOverflow.getPostsComments': schemaEntry(
		'stackOverflow.getPostsComments',
	),
	'stackOverflow.getQuestion': schemaEntry('stackOverflow.getQuestion'),
	'stackOverflow.getQuestionsBatch': schemaEntry(
		'stackOverflow.getQuestionsBatch',
	),
	'stackOverflow.getTag': schemaEntry('stackOverflow.getTag'),
	'stackOverflow.getUser': schemaEntry('stackOverflow.getUser'),
	'stackOverflow.getUsersBatch': schemaEntry('stackOverflow.getUsersBatch'),
	'stackOverflow.listPostComments': schemaEntry(
		'stackOverflow.listPostComments',
	),
	'stackOverflow.listPostRevisions': schemaEntry(
		'stackOverflow.listPostRevisions',
	),
	'stackOverflow.listPostTimeline': schemaEntry(
		'stackOverflow.listPostTimeline',
	),
	'stackOverflow.listQuestionAnswers': schemaEntry(
		'stackOverflow.listQuestionAnswers',
	),
	'stackOverflow.listQuestions': schemaEntry('stackOverflow.listQuestions'),
	'stackOverflow.listSites': schemaEntry('stackOverflow.listSites'),
	'stackOverflow.listTags': schemaEntry('stackOverflow.listTags'),
	'stackOverflow.listUserAnswers': schemaEntry('stackOverflow.listUserAnswers'),
	'stackOverflow.listUserBadges': schemaEntry('stackOverflow.listUserBadges'),
	'stackOverflow.listUserComments': schemaEntry(
		'stackOverflow.listUserComments',
	),
	'stackOverflow.listUserQuestions': schemaEntry(
		'stackOverflow.listUserQuestions',
	),
	'stackOverflow.listUserReputation': schemaEntry(
		'stackOverflow.listUserReputation',
	),
	'stackOverflow.listUserTags': schemaEntry('stackOverflow.listUserTags'),
	'stackOverflow.searchQuestions': schemaEntry('stackOverflow.searchQuestions'),
	'stackOverflow.searchTitles': schemaEntry('stackOverflow.searchTitles'),
	'stackOverflow.searchUsers': schemaEntry('stackOverflow.searchUsers'),
	'stanStore.getAvailability': schemaEntry('stanStore.getAvailability'),
	'stanStore.getCreator': schemaEntry('stanStore.getCreator'),
	'stanStore.getProduct': schemaEntry('stanStore.getProduct'),
	'stanStore.listCreators': schemaEntry('stanStore.listCreators'),
	'stanStore.listProducts': schemaEntry('stanStore.listProducts'),
	'steam.browseApps': schemaEntry('steam.browseApps'),
	'steam.getApp': schemaEntry('steam.getApp'),
	'steam.getAppAchievements': schemaEntry('steam.getAppAchievements'),
	'steam.getAppCommunity': schemaEntry('steam.getAppCommunity'),
	'steam.getAppNews': schemaEntry('steam.getAppNews'),
	'steam.getAppPlayers': schemaEntry('steam.getAppPlayers'),
	'steam.getAppReviews': schemaEntry('steam.getAppReviews'),
	'steam.getAppReviewsHistogram': schemaEntry('steam.getAppReviewsHistogram'),
	'steam.getAppReviewsSummary': schemaEntry('steam.getAppReviewsSummary'),
	'steam.getAppsBatch': schemaEntry('steam.getAppsBatch'),
	'steam.getCharts': schemaEntry('steam.getCharts'),
	'steam.getFeatured': schemaEntry('steam.getFeatured'),
	'steam.getGroup': schemaEntry('steam.getGroup'),
	'steam.getHardwareSurvey': schemaEntry('steam.getHardwareSurvey'),
	'steam.getMarketItemPrice': schemaEntry('steam.getMarketItemPrice'),
	'steam.listTags': schemaEntry('steam.listTags'),
	'steam.searchApps': schemaEntry('steam.searchApps'),
	'steam.searchMarketItems': schemaEntry('steam.searchMarketItems'),
	'steam.suggestApps': schemaEntry('steam.suggestApps'),
	'substack.getNote': schemaEntry('substack.getNote'),
	'substack.getPost': schemaEntry('substack.getPost'),
	'substack.getProfile': schemaEntry('substack.getProfile'),
	'substack.getPublication': schemaEntry('substack.getPublication'),
	'substack.getPublicationFeed': schemaEntry('substack.getPublicationFeed'),
	'substack.listCategories': schemaEntry('substack.listCategories'),
	'substack.listCategoryPublications': schemaEntry(
		'substack.listCategoryPublications',
	),
	'substack.listDirectory': schemaEntry('substack.listDirectory'),
	'substack.listExploreNotes': schemaEntry('substack.listExploreNotes'),
	'substack.listNoteReplies': schemaEntry('substack.listNoteReplies'),
	'substack.listNoteRestacks': schemaEntry('substack.listNoteRestacks'),
	'substack.listPostComments': schemaEntry('substack.listPostComments'),
	'substack.listPostReactors': schemaEntry('substack.listPostReactors'),
	'substack.listPostRestackers': schemaEntry('substack.listPostRestackers'),
	'substack.listProfileNotes': schemaEntry('substack.listProfileNotes'),
	'substack.listProfilePosts': schemaEntry('substack.listProfilePosts'),
	'substack.listProfileSubscriptions': schemaEntry(
		'substack.listProfileSubscriptions',
	),
	'substack.listPublicationPostBodies': schemaEntry(
		'substack.listPublicationPostBodies',
	),
	'substack.listPublicationPostIndex': schemaEntry(
		'substack.listPublicationPostIndex',
	),
	'substack.listPublicationPosts': schemaEntry('substack.listPublicationPosts'),
	'substack.listPublicationRecommendations': schemaEntry(
		'substack.listPublicationRecommendations',
	),
	'substack.searchPodcasts': schemaEntry('substack.searchPodcasts'),
	'substack.searchProfiles': schemaEntry('substack.searchProfiles'),
	'substack.searchPublicationPosts': schemaEntry(
		'substack.searchPublicationPosts',
	),
	'substack.searchPublications': schemaEntry('substack.searchPublications'),
	'substack.searchTop': schemaEntry('substack.searchTop'),
	'telegram.getChannel': schemaEntry('telegram.getChannel'),
	'telegram.getChannelPost': schemaEntry('telegram.getChannelPost'),
	'telegram.getChannelPosts': schemaEntry('telegram.getChannelPosts'),
	'threads.getPost': schemaEntry('threads.getPost'),
	'threads.getProfile': schemaEntry('threads.getProfile'),
	'threads.getProfilePosts': schemaEntry('threads.getProfilePosts'),
	'threads.search': schemaEntry('threads.search'),
	'threads.searchUsers': schemaEntry('threads.searchUsers'),
	'tiktok.getAdLibraryAd': schemaEntry('tiktok.getAdLibraryAd'),
	'tiktok.getLiveInfo': schemaEntry('tiktok.getLiveInfo'),
	'tiktok.getProduct': schemaEntry('tiktok.getProduct'),
	'tiktok.getProductReviews': schemaEntry('tiktok.getProductReviews'),
	'tiktok.getProfile': schemaEntry('tiktok.getProfile'),
	'tiktok.getProfileAudience': schemaEntry('tiktok.getProfileAudience'),
	'tiktok.getProfileEngagement': schemaEntry('tiktok.getProfileEngagement'),
	'tiktok.getProfileFollowers': schemaEntry('tiktok.getProfileFollowers'),
	'tiktok.getProfileFollowing': schemaEntry('tiktok.getProfileFollowing'),
	'tiktok.getProfileLive': schemaEntry('tiktok.getProfileLive'),
	'tiktok.getProfileRegion': schemaEntry('tiktok.getProfileRegion'),
	'tiktok.getProfileShowcaseProducts': schemaEntry(
		'tiktok.getProfileShowcaseProducts',
	),
	'tiktok.getProfileVideos': schemaEntry('tiktok.getProfileVideos'),
	'tiktok.getSong': schemaEntry('tiktok.getSong'),
	'tiktok.getVideo': schemaEntry('tiktok.getVideo'),
	'tiktok.getVideoCommentReplies': schemaEntry('tiktok.getVideoCommentReplies'),
	'tiktok.getVideoComments': schemaEntry('tiktok.getVideoComments'),
	'tiktok.getVideoDownload': schemaEntry('tiktok.getVideoDownload'),
	'tiktok.getVideoTranscript': schemaEntry('tiktok.getVideoTranscript'),
	'tiktok.listCollectionVideos': schemaEntry('tiktok.listCollectionVideos'),
	'tiktok.listMusicVideos': schemaEntry('tiktok.listMusicVideos'),
	'tiktok.listShopProducts': schemaEntry('tiktok.listShopProducts'),
	'tiktok.listTrendingFeed': schemaEntry('tiktok.listTrendingFeed'),
	'tiktok.searchAdLibraryAds': schemaEntry('tiktok.searchAdLibraryAds'),
	'tiktok.searchHashtags': schemaEntry('tiktok.searchHashtags'),
	'tiktok.searchLive': schemaEntry('tiktok.searchLive'),
	'tiktok.searchShopProducts': schemaEntry('tiktok.searchShopProducts'),
	'tiktok.searchSuggestions': schemaEntry('tiktok.searchSuggestions'),
	'tiktok.searchTop': schemaEntry('tiktok.searchTop'),
	'tiktok.searchUsers': schemaEntry('tiktok.searchUsers'),
	'tiktok.searchVideos': schemaEntry('tiktok.searchVideos'),
	'tripadvisor.getAttraction': schemaEntry('tripadvisor.getAttraction'),
	'tripadvisor.getCruiseShip': schemaEntry('tripadvisor.getCruiseShip'),
	'tripadvisor.getHotel': schemaEntry('tripadvisor.getHotel'),
	'tripadvisor.getPlace': schemaEntry('tripadvisor.getPlace'),
	'tripadvisor.getRestaurant': schemaEntry('tripadvisor.getRestaurant'),
	'tripadvisor.listAttractionReviews': schemaEntry(
		'tripadvisor.listAttractionReviews',
	),
	'tripadvisor.listAttractionTypes': schemaEntry(
		'tripadvisor.listAttractionTypes',
	),
	'tripadvisor.listAttractions': schemaEntry('tripadvisor.listAttractions'),
	'tripadvisor.listCruiseShipReviews': schemaEntry(
		'tripadvisor.listCruiseShipReviews',
	),
	'tripadvisor.listHotelReviews': schemaEntry('tripadvisor.listHotelReviews'),
	'tripadvisor.listHotels': schemaEntry('tripadvisor.listHotels'),
	'tripadvisor.listPlaceReviews': schemaEntry('tripadvisor.listPlaceReviews'),
	'tripadvisor.listRestaurantReviews': schemaEntry(
		'tripadvisor.listRestaurantReviews',
	),
	'tripadvisor.listRestaurants': schemaEntry('tripadvisor.listRestaurants'),
	'tripadvisor.search': schemaEntry('tripadvisor.search'),
	'tripadvisor.searchCruises': schemaEntry('tripadvisor.searchCruises'),
	'trustpilot.getBusiness': schemaEntry('trustpilot.getBusiness'),
	'trustpilot.listBusinessReviews': schemaEntry(
		'trustpilot.listBusinessReviews',
	),
	'trustpilot.searchBusinesses': schemaEntry('trustpilot.searchBusinesses'),
	'truthSocial.getPost': schemaEntry('truthSocial.getPost'),
	'truthSocial.getProfile': schemaEntry('truthSocial.getProfile'),
	'truthSocial.getProfilePosts': schemaEntry('truthSocial.getProfilePosts'),
	'twitch.getClip': schemaEntry('twitch.getClip'),
	'twitch.getClipTranscript': schemaEntry('twitch.getClipTranscript'),
	'twitch.getProfile': schemaEntry('twitch.getProfile'),
	'twitch.getProfileSchedule': schemaEntry('twitch.getProfileSchedule'),
	'twitch.listProfileVideos': schemaEntry('twitch.listProfileVideos'),
	'twitter.getCommunity': schemaEntry('twitter.getCommunity'),
	'twitter.getCommunityTweets': schemaEntry('twitter.getCommunityTweets'),
	'twitter.getFriendship': schemaEntry('twitter.getFriendship'),
	'twitter.getList': schemaEntry('twitter.getList'),
	'twitter.getProfile': schemaEntry('twitter.getProfile'),
	'twitter.getProfileAbout': schemaEntry('twitter.getProfileAbout'),
	'twitter.getProfileTweets': schemaEntry('twitter.getProfileTweets'),
	'twitter.getProfilesBatch': schemaEntry('twitter.getProfilesBatch'),
	'twitter.getSpace': schemaEntry('twitter.getSpace'),
	'twitter.getSpaceStream': schemaEntry('twitter.getSpaceStream'),
	'twitter.getTweet': schemaEntry('twitter.getTweet'),
	'twitter.getTweetTranscript': schemaEntry('twitter.getTweetTranscript'),
	'twitter.getTweetsBatch': schemaEntry('twitter.getTweetsBatch'),
	'twitter.listCommunityMembers': schemaEntry('twitter.listCommunityMembers'),
	'twitter.listListFollowers': schemaEntry('twitter.listListFollowers'),
	'twitter.listListMembers': schemaEntry('twitter.listListMembers'),
	'twitter.listListTweets': schemaEntry('twitter.listListTweets'),
	'twitter.listProfileFollowerIds': schemaEntry(
		'twitter.listProfileFollowerIds',
	),
	'twitter.listProfileFollowers': schemaEntry('twitter.listProfileFollowers'),
	'twitter.listProfileFollowing': schemaEntry('twitter.listProfileFollowing'),
	'twitter.listProfileFollowingIds': schemaEntry(
		'twitter.listProfileFollowingIds',
	),
	'twitter.listProfileMedia': schemaEntry('twitter.listProfileMedia'),
	'twitter.listProfileSubscriptions': schemaEntry(
		'twitter.listProfileSubscriptions',
	),
	'twitter.listProfileVerifiedFollowers': schemaEntry(
		'twitter.listProfileVerifiedFollowers',
	),
	'twitter.listTweetQuotes': schemaEntry('twitter.listTweetQuotes'),
	'twitter.listTweetReplies': schemaEntry('twitter.listTweetReplies'),
	'twitter.listTweetRetweeters': schemaEntry('twitter.listTweetRetweeters'),
	'twitter.search': schemaEntry('twitter.search'),
	'twitter.searchCommunities': schemaEntry('twitter.searchCommunities'),
	'twitter.searchHashtags': schemaEntry('twitter.searchHashtags'),
	'vimeo.browseVideos': schemaEntry('vimeo.browseVideos'),
	'vimeo.getChannel': schemaEntry('vimeo.getChannel'),
	'vimeo.getGroup': schemaEntry('vimeo.getGroup'),
	'vimeo.getOnDemand': schemaEntry('vimeo.getOnDemand'),
	'vimeo.getShowcase': schemaEntry('vimeo.getShowcase'),
	'vimeo.getUser': schemaEntry('vimeo.getUser'),
	'vimeo.getVideo': schemaEntry('vimeo.getVideo'),
	'vimeo.getVideoCaptions': schemaEntry('vimeo.getVideoCaptions'),
	'vimeo.getVideoEmbed': schemaEntry('vimeo.getVideoEmbed'),
	'vimeo.listCategories': schemaEntry('vimeo.listCategories'),
	'vimeo.listChannelSubscribers': schemaEntry('vimeo.listChannelSubscribers'),
	'vimeo.listChannelVideos': schemaEntry('vimeo.listChannelVideos'),
	'vimeo.listGroupMembers': schemaEntry('vimeo.listGroupMembers'),
	'vimeo.listGroupVideos': schemaEntry('vimeo.listGroupVideos'),
	'vimeo.listShowcaseVideos': schemaEntry('vimeo.listShowcaseVideos'),
	'vimeo.listTagVideos': schemaEntry('vimeo.listTagVideos'),
	'vimeo.listUserAppearances': schemaEntry('vimeo.listUserAppearances'),
	'vimeo.listUserChannels': schemaEntry('vimeo.listUserChannels'),
	'vimeo.listUserFollowers': schemaEntry('vimeo.listUserFollowers'),
	'vimeo.listUserFollowing': schemaEntry('vimeo.listUserFollowing'),
	'vimeo.listUserGroups': schemaEntry('vimeo.listUserGroups'),
	'vimeo.listUserLikes': schemaEntry('vimeo.listUserLikes'),
	'vimeo.listUserShowcases': schemaEntry('vimeo.listUserShowcases'),
	'vimeo.listUserVideos': schemaEntry('vimeo.listUserVideos'),
	'vimeo.listVideoComments': schemaEntry('vimeo.listVideoComments'),
	'vimeo.listVideoCredits': schemaEntry('vimeo.listVideoCredits'),
	'vimeo.listVideoLikes': schemaEntry('vimeo.listVideoLikes'),
	'vimeo.searchChannels': schemaEntry('vimeo.searchChannels'),
	'vimeo.searchGroups': schemaEntry('vimeo.searchGroups'),
	'vimeo.searchUsers': schemaEntry('vimeo.searchUsers'),
	'vimeo.searchVideos': schemaEntry('vimeo.searchVideos'),
	'walmart.getCategoryProducts': schemaEntry('walmart.getCategoryProducts'),
	'walmart.getProduct': schemaEntry('walmart.getProduct'),
	'walmart.getProductReviews': schemaEntry('walmart.getProductReviews'),
	'walmart.search': schemaEntry('walmart.search'),
	'web.ask': schemaEntry('web.ask'),
	'web.auditSeo': schemaEntry('web.auditSeo'),
	'web.captureNetwork': schemaEntry('web.captureNetwork'),
	'web.crawl': schemaEntry('web.crawl'),
	'web.extract': schemaEntry('web.extract'),
	'web.getHtml': schemaEntry('web.getHtml'),
	'web.getMarkdown': schemaEntry('web.getMarkdown'),
	'web.getScreenshot': schemaEntry('web.getScreenshot'),
	'web.map': schemaEntry('web.map'),
	'web.search': schemaEntry('web.search'),
	'webhookDeliveries.redeliver': schemaEntry('webhookDeliveries.redeliver'),
	'webhookEndpoints.create': schemaEntry('webhookEndpoints.create'),
	'webhookEndpoints.delete': schemaEntry('webhookEndpoints.delete'),
	'webhookEndpoints.get': schemaEntry('webhookEndpoints.get'),
	'webhookEndpoints.list': schemaEntry('webhookEndpoints.list'),
	'webhookEndpoints.listDeliveries': schemaEntry(
		'webhookEndpoints.listDeliveries',
	),
	'webhookEndpoints.rotateSecret': schemaEntry('webhookEndpoints.rotateSecret'),
	'webhookEndpoints.sendTest': schemaEntry('webhookEndpoints.sendTest'),
	'webhookEndpoints.update': schemaEntry('webhookEndpoints.update'),
	'weibo.getPost': schemaEntry('weibo.getPost'),
	'weibo.getProfile': schemaEntry('weibo.getProfile'),
	'weibo.listCommentReplies': schemaEntry('weibo.listCommentReplies'),
	'weibo.listPostComments': schemaEntry('weibo.listPostComments'),
	'weibo.listProfilePosts': schemaEntry('weibo.listProfilePosts'),
	'weibo.listTrending': schemaEntry('weibo.listTrending'),
	'weibo.searchPosts': schemaEntry('weibo.searchPosts'),
	'weibo.searchProfiles': schemaEntry('weibo.searchProfiles'),
	'wikipedia.getFeed': schemaEntry('wikipedia.getFeed'),
	'wikipedia.getPage': schemaEntry('wikipedia.getPage'),
	'wikipedia.getPageContent': schemaEntry('wikipedia.getPageContent'),
	'wikipedia.getPageHistoryStats': schemaEntry('wikipedia.getPageHistoryStats'),
	'wikipedia.getPagePageviews': schemaEntry('wikipedia.getPagePageviews'),
	'wikipedia.getPages': schemaEntry('wikipedia.getPages'),
	'wikipedia.getSitePageviews': schemaEntry('wikipedia.getSitePageviews'),
	'wikipedia.getUser': schemaEntry('wikipedia.getUser'),
	'wikipedia.getWikidataEntity': schemaEntry('wikipedia.getWikidataEntity'),
	'wikipedia.listCategoryMembers': schemaEntry('wikipedia.listCategoryMembers'),
	'wikipedia.listLogs': schemaEntry('wikipedia.listLogs'),
	'wikipedia.listNearbyPages': schemaEntry('wikipedia.listNearbyPages'),
	'wikipedia.listOnThisDay': schemaEntry('wikipedia.listOnThisDay'),
	'wikipedia.listPageBacklinks': schemaEntry('wikipedia.listPageBacklinks'),
	'wikipedia.listPageLanguages': schemaEntry('wikipedia.listPageLanguages'),
	'wikipedia.listPageLinks': schemaEntry('wikipedia.listPageLinks'),
	'wikipedia.listPageMedia': schemaEntry('wikipedia.listPageMedia'),
	'wikipedia.listPageRevisions': schemaEntry('wikipedia.listPageRevisions'),
	'wikipedia.listPageviewsTop': schemaEntry('wikipedia.listPageviewsTop'),
	'wikipedia.listRandomPages': schemaEntry('wikipedia.listRandomPages'),
	'wikipedia.listRecentChanges': schemaEntry('wikipedia.listRecentChanges'),
	'wikipedia.listUserContributions': schemaEntry(
		'wikipedia.listUserContributions',
	),
	'wikipedia.runWikidataQuery': schemaEntry('wikipedia.runWikidataQuery'),
	'wikipedia.search': schemaEntry('wikipedia.search'),
	'wikipedia.searchWikidata': schemaEntry('wikipedia.searchWikidata'),
	'wikipedia.suggestTitles': schemaEntry('wikipedia.suggestTitles'),
	'xiaohongshu.getNote': schemaEntry('xiaohongshu.getNote'),
	'xiaohongshu.getProfile': schemaEntry('xiaohongshu.getProfile'),
	'xiaohongshu.listNoteComments': schemaEntry('xiaohongshu.listNoteComments'),
	'xiaohongshu.listProfileNotes': schemaEntry('xiaohongshu.listProfileNotes'),
	'xing.getJob': schemaEntry('xing.getJob'),
	'xing.searchJobs': schemaEntry('xing.searchJobs'),
	'yahooFinance.getAnalyst': schemaEntry('yahooFinance.getAnalyst'),
	'yahooFinance.getChart': schemaEntry('yahooFinance.getChart'),
	'yahooFinance.getEarnings': schemaEntry('yahooFinance.getEarnings'),
	'yahooFinance.getFund': schemaEntry('yahooFinance.getFund'),
	'yahooFinance.getHolders': schemaEntry('yahooFinance.getHolders'),
	'yahooFinance.getIndustry': schemaEntry('yahooFinance.getIndustry'),
	'yahooFinance.getInsiders': schemaEntry('yahooFinance.getInsiders'),
	'yahooFinance.getInsights': schemaEntry('yahooFinance.getInsights'),
	'yahooFinance.getInstrument': schemaEntry('yahooFinance.getInstrument'),
	'yahooFinance.getMarket': schemaEntry('yahooFinance.getMarket'),
	'yahooFinance.getOptions': schemaEntry('yahooFinance.getOptions'),
	'yahooFinance.getProfile': schemaEntry('yahooFinance.getProfile'),
	'yahooFinance.getScreener': schemaEntry('yahooFinance.getScreener'),
	'yahooFinance.getSector': schemaEntry('yahooFinance.getSector'),
	'yahooFinance.getStatistics': schemaEntry('yahooFinance.getStatistics'),
	'yahooFinance.getTranscript': schemaEntry('yahooFinance.getTranscript'),
	'yahooFinance.listCalendar': schemaEntry('yahooFinance.listCalendar'),
	'yahooFinance.listFilings': schemaEntry('yahooFinance.listFilings'),
	'yahooFinance.listFinancials': schemaEntry('yahooFinance.listFinancials'),
	'yahooFinance.listFundamentals': schemaEntry('yahooFinance.listFundamentals'),
	'yahooFinance.listNews': schemaEntry('yahooFinance.listNews'),
	'yahooFinance.listQuotes': schemaEntry('yahooFinance.listQuotes'),
	'yahooFinance.listRelated': schemaEntry('yahooFinance.listRelated'),
	'yahooFinance.listScreenerFields': schemaEntry(
		'yahooFinance.listScreenerFields',
	),
	'yahooFinance.listScreeners': schemaEntry('yahooFinance.listScreeners'),
	'yahooFinance.listTranscripts': schemaEntry('yahooFinance.listTranscripts'),
	'yahooFinance.listTrending': schemaEntry('yahooFinance.listTrending'),
	'yahooFinance.lookup': schemaEntry('yahooFinance.lookup'),
	'yahooFinance.search': schemaEntry('yahooFinance.search'),
	'yahooFinance.searchScreener': schemaEntry('yahooFinance.searchScreener'),
	'yelp.getBusiness': schemaEntry('yelp.getBusiness'),
	'yelp.getPhotos': schemaEntry('yelp.getPhotos'),
	'yelp.getReviews': schemaEntry('yelp.getReviews'),
	'yelp.searchBusinesses': schemaEntry('yelp.searchBusinesses'),
	'youtube.analyzeVideoComments': schemaEntry('youtube.analyzeVideoComments'),
	'youtube.getChannel': schemaEntry('youtube.getChannel'),
	'youtube.getChannelCommunityPosts': schemaEntry(
		'youtube.getChannelCommunityPosts',
	),
	'youtube.getChannelLiveStreams': schemaEntry('youtube.getChannelLiveStreams'),
	'youtube.getChannelPlaylists': schemaEntry('youtube.getChannelPlaylists'),
	'youtube.getChannelShorts': schemaEntry('youtube.getChannelShorts'),
	'youtube.getChannelVideos': schemaEntry('youtube.getChannelVideos'),
	'youtube.getCommunityPost': schemaEntry('youtube.getCommunityPost'),
	'youtube.getPlaylist': schemaEntry('youtube.getPlaylist'),
	'youtube.getTrendingShorts': schemaEntry('youtube.getTrendingShorts'),
	'youtube.getVideo': schemaEntry('youtube.getVideo'),
	'youtube.getVideoCommentReplies': schemaEntry(
		'youtube.getVideoCommentReplies',
	),
	'youtube.getVideoComments': schemaEntry('youtube.getVideoComments'),
	'youtube.getVideoSponsors': schemaEntry('youtube.getVideoSponsors'),
	'youtube.getVideoTranscript': schemaEntry('youtube.getVideoTranscript'),
	'youtube.search': schemaEntry('youtube.search'),
	'youtube.searchChannel': schemaEntry('youtube.searchChannel'),
	'youtube.searchHashtag': schemaEntry('youtube.searchHashtag'),
	'youtube.searchSuggestions': schemaEntry('youtube.searchSuggestions'),
} satisfies RequiredPluginEndpointSchemas<typeof socialfetchEndpointsNested>;
export const socialfetchEndpointMeta = {
	'account.getBalance': {
		description:
			'Get remaining credit balance before running large batches of metered tools.',
		riskLevel: 'read',
	},
	'account.whoami': {
		description: 'Get the authenticated API account for this session.',
		riskLevel: 'read',
	},
	'airbnb.getListing': {
		description: 'Get an Airbnb listing by id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'airbnb.getListingAvailability': {
		description:
			"Get an Airbnb listing's availability calendar day by day, with minimum and maximum stays. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'airbnb.listListingReviews': {
		description: 'List guest reviews for an Airbnb listing. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'airbnb.searchStays': {
		description:
			'Search Airbnb stays in a place for your dates and guests. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'amazon.getShop': {
		description: 'Get a creator Amazon Shop storefront by URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'appleAppStore.getApp': {
		description:
			'Get an Apple App Store app by app id or bundle id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'appleAppStore.getAppDetails': {
		description:
			'Get Apple App Store app details like rating histogram and version history. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'appleAppStore.getApps': {
		description:
			"Get up to 200 Apple App Store apps in one request. Cost: 1 credit per app reference; up to 200 app references per request; max 200 credits; an app reference that isn't found is still charged.",
		riskLevel: 'read',
	},
	'appleAppStore.getDeveloper': {
		description:
			'Get an App Store developer and every app they publish. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'appleAppStore.listCharts': {
		description:
			'List Apple App Store charts with full app records. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'appleAppStore.listInAppPurchases': {
		description:
			'List in-app purchases and subscriptions an Apple App Store app sells. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'appleAppStore.listReviews': {
		description:
			'List customer reviews for an Apple App Store app with developer replies. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'appleAppStore.searchApps': {
		description:
			'Search the App Store for apps by keyword in any storefront, up to 200 results. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'appleMusic.getAlbum': {
		description: 'Get an Apple Music album by id or album URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'appleMusic.getArtist': {
		description:
			'Get an Apple Music artist by id or artist URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'appleMusic.getTrack': {
		description: 'Get an Apple Music track by id or track URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'appleMusic.search': {
		description: 'Search the Apple Music catalog by keyword. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'behance.getFreelanceBrief': {
		description: 'Get a Behance freelance brief by id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'behance.getProfile': {
		description:
			'Get a Behance person or team profile by username. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'behance.getProject': {
		description:
			"Get a Behance project's id, name, URL, owners, covers, colour and downloadable source files. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'behance.getTag': {
		description:
			'Get a Behance tag and the projects carrying downloadable source files under it. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'behance.listFeatured': {
		description:
			'List the current featured Behance projects with their covers and publish dates. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'behance.listFreelanceBriefs': {
		description:
			'List current Behance freelance briefs, one page at a time. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'behance.listProfileProjects': {
		description:
			"List a Behance profile's most recent projects. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'behance.listProjectsRecent': {
		description:
			'List recently published Behance projects, one page at a time. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'behance.listTags': {
		description: 'List Behance tags, one page at a time. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'bing.checkRank': {
		description:
			"Check where a site ranks in Bing's web results for a keyword, up to 100 results deep. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'bing.searchVideos': {
		description:
			'Search Bing Videos by keyword, market and time. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'bing.searchWeb': {
		description:
			'Search Bing web results by keyword, market and time. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'bing.suggestSearches': {
		description:
			"List Bing's search suggestions for the start of a query, in any market. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'bluesky.getPost': {
		description: 'Get a single Bluesky post by URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'bluesky.getProfile': {
		description:
			'Get a Bluesky profile for a creator or account. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'bluesky.getProfilePosts': {
		description: 'List posts from a Bluesky profile by handle. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'bluesky.searchPosts': {
		description:
			'Search Bluesky posts by text, with filters for language, author, date, link and tag. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'booking.getProperty': {
		description: "Get a Booking.com property's details. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'booking.listPropertyReviews': {
		description:
			'List guest reviews for a Booking.com property. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'booking.searchProperties': {
		description:
			'Search Booking.com properties for a destination and stay. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'composites.getComments': {
		description:
			"List every comment under a TikTok, Instagram, YouTube, Reddit, X or Facebook post from its URL, with replies when includeReplies=true, in one shape, page by page with a cursor. Each page bills at its platform endpoint's rate; dryRun=true returns the quote for 0 credits. Cost: Each page of comments or replies bills at its platform endpoint's credit rate; a dry run (dryRun=true) returns the quote for 0 credits; never more than the quote; failed pages are refunded; see meta.creditsCharged for the total.",
		riskLevel: 'read',
	},
	'composites.getCreatorCard': {
		description:
			"Get one creator's accounts across TikTok, Instagram, YouTube, X, Threads, Twitch and more from a handle or profile link on one, each with its profile basics and how it was found: only accounts the creator links themselves, or the same handle linking back. 10 credits a card, nothing when the creator isn't found; dryRun=true returns the quote for 0 credits. Cost: 10 credits for a card, whatever it finds; nothing when the creator isn't found; a dry run (dryRun=true) returns the quote for 0 credits; see meta.creditsCharged for the total.",
		riskLevel: 'read',
	},
	'composites.getProfileEverywhere': {
		description:
			"Look up one handle on TikTok, Instagram and YouTube in one call. dryRun=true returns the quote for 0 credits; failed lookups are refunded, and the receipt lists each call. Cost: Each platform looked up bills at its own endpoint's credit rate; a dry run (dryRun=true) returns the quote for 0 credits; never more than the quote; failed lookups are refunded; see meta.creditsCharged for the total.",
		riskLevel: 'read',
	},
	'composites.searchBrandMentions': {
		description:
			"Find a brand's public mentions on Reddit, X, YouTube, TikTok and Threads over the last 1 to 30 days, each with author, date, text, link, engagement and free AI labels (question, complaint, purchase intent, sponsored, sentiment), plus a summary: mentions per platform, the sentiment split and the top complaints and questions. Instagram is searched only when asked for: its search has no date filter, so recent mentions are often missing. Cost: 4 credits for each platform searched (20 for the 5 searched by default); a platform whose search fails costs nothing; AI labels are free; a dry run (dryRun=true) returns the quote for 0 credits; see meta.creditsCharged for the total.",
		riskLevel: 'read',
	},
	'composites.searchCreators': {
		description:
			'Find creators on TikTok, Instagram and YouTube by topic, country, followers and views, each with a fit score, median views, engagement and the contact email they publish, page by page with a cursor. 5 credits a call that searches, 10 per creator, 15 more with an email; dryRun=true returns the quote for 0 credits. Cost: 5 credits for each call that searches, even one that finds nobody; 10 credits for each creator returned; 15 more for each creator returned with a public contact email; a dry run (dryRun=true) returns the quote for 0 credits; never more than the quote; creators not found are refunded; see meta.creditsCharged for the total.',
		riskLevel: 'read',
	},
	'composites.vetCreator': {
		description:
			"Vet a TikTok, Instagram or YouTube creator from their public profile and recent posts: engagement, authenticity signals with their rules, posting cadence, sponsored-post share and brand-safety keyword matches. 25 credits a vet, nothing when the creator isn't found or is private. Nothing is charged if the creator has no public posts. dryRun=true returns the quote for 0 credits. Cost: 25 credits for a vet; nothing when the creator isn't found or is private; nothing is charged if the creator has no public posts; a dry run (dryRun=true) returns the quote for 0 credits; see meta.creditsCharged for the total.",
		riskLevel: 'read',
	},
	'cosmos.getCollection': {
		description: 'Get a Cosmos collection by URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'cosmos.getPost': {
		description: 'Get a Cosmos post by URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'cosmos.getProfile': {
		description: 'Get a Cosmos profile by handle. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'cosmos.listCollectionPosts': {
		description:
			'List the latest posts in a Cosmos collection by its URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'cosmos.listProfileCollections': {
		description:
			"List a Cosmos profile's public collections with their covers and sizes. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'cosmos.listProfilePosts': {
		description:
			"List a Cosmos profile's latest public posts with their media and sources. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'cosmos.searchPosts': {
		description:
			'Search Cosmos posts by meaning, with their media and sources. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'dailymotion.getPlaylist': {
		description:
			'Get a Dailymotion playlist and a page of its videos. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'dailymotion.getShortsFeed': {
		description:
			"List a feed of Dailymotion's short videos for a country. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'dailymotion.getUser': {
		description: 'Get a Dailymotion user profile. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'dailymotion.getVideo': {
		description: 'Get a Dailymotion video by id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'dailymotion.getVideoSubtitles': {
		description:
			'List the subtitle tracks (languages) of a Dailymotion video. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'dailymotion.getVideoTranscript': {
		description:
			'Get the timecoded transcript of a Dailymotion video, where one exists. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'dailymotion.listCategoryVideos': {
		description:
			"List the videos of a Dailymotion category, in Dailymotion's order. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'dailymotion.listChannels': {
		description:
			'List the 17 Dailymotion categories (Dailymotion also calls them channels). Cost: 1 credit.',
		riskLevel: 'read',
	},
	'dailymotion.listCommentReplies': {
		description:
			'List the replies to one comment on a Dailymotion video. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'dailymotion.listHashtagVideos': {
		description:
			'List the newest Dailymotion videos that use a hashtag. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'dailymotion.listRelatedVideos': {
		description:
			'List the videos Dailymotion relates to a video. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'dailymotion.listUserFollowers': {
		description: 'List the followers of a Dailymotion user. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'dailymotion.listUserFollowing': {
		description:
			'List the accounts a Dailymotion user follows. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'dailymotion.listUserPlaylists': {
		description: "List a Dailymotion user's playlists. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'dailymotion.listUserVideos': {
		description:
			"List a Dailymotion user's videos, with a time window to go past the 1,000-video limit. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'dailymotion.listVideoComments': {
		description:
			'List the comments on a Dailymotion video, each with its first replies. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'dailymotion.searchUsers': {
		description:
			'Search Dailymotion users by name, optionally only partners or verified users. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'dailymotion.searchVideos': {
		description:
			'Search Dailymotion videos by term, category, language, country, tag, duration and time window. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'deezer.getAlbum': {
		description: 'Get a Deezer album by id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'deezer.getAlbumByUpc': {
		description:
			'Get a Deezer album from its UPC or EAN barcode, with the same fields as the album lookup. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'deezer.getAlbums': {
		description:
			'Get up to 200 Deezer albums in one request; ids that match nothing are listed. Cost: 1 credit per id; up to 200 ids per request; max 200 credits; an id Deezer does not know is still charged.',
		riskLevel: 'read',
	},
	'deezer.getArtist': {
		description: 'Get a Deezer artist by id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'deezer.getArtistMix': {
		description:
			'Get a Deezer mix of tracks by an artist and similar artists. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'deezer.getArtists': {
		description:
			'Get up to 200 Deezer artists in one request; ids that match nothing are listed. Cost: 1 credit per id; up to 200 ids per request; max 200 credits; an id Deezer does not know is still charged.',
		riskLevel: 'read',
	},
	'deezer.getCharts': {
		description:
			'Get a Deezer chart of tracks, albums, artists, playlists or podcasts, with a country for the tracks chart. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'deezer.getEpisode': {
		description:
			"Get a Deezer podcast episode with the publisher's own audio link. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'deezer.getEvent': {
		description:
			'Get one upcoming Deezer concert or festival with venue and artists. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'deezer.getOembed': {
		description:
			'Get the embed code and thumbnail for a Deezer track, album, playlist, podcast or episode page URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'deezer.getPages': {
		description:
			"Get one of Deezer's editorial pages (home, charts, moods, genres, radios, podcasts or a channel) as sections of items. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'deezer.getPlaylist': {
		description: "Get a Deezer playlist's details. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'deezer.getPlaylists': {
		description:
			'Get up to 200 public Deezer playlists in one request; ids that match nothing are listed. Cost: 1 credit per id; up to 200 ids per request; max 200 credits; an id Deezer does not know is still charged.',
		riskLevel: 'read',
	},
	'deezer.getShow': {
		description: 'Get a Deezer podcast show by id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'deezer.getStation': {
		description:
			"Get an internet radio station on Deezer with the station's own stream links by bit rate. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'deezer.getTrack': {
		description: 'Get a Deezer track by id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'deezer.getTrackByIsrc': {
		description:
			'Get a Deezer track from its ISRC recording code, with the same fields as the track lookup. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'deezer.getTrackLyrics': {
		description:
			"Get a Deezer track's lyrics, or none when Deezer shows no lyrics. Lyrics Deezer withholds from signed-out visitors are unavailable and cost no credits. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'deezer.getTracks': {
		description:
			'Get up to 200 Deezer tracks in one request; ids that match nothing are listed. Cost: 1 credit per id; up to 200 ids per request; max 200 credits; an id Deezer does not know is still charged.',
		riskLevel: 'read',
	},
	'deezer.getUser': {
		description: "Get a Deezer account's public profile. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'deezer.listArtistAlbums': {
		description:
			"List a Deezer artist's releases or appearances. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'deezer.listArtistEvents': {
		description:
			'List upcoming Deezer artist concerts and festivals. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'deezer.listArtistPlaylists': {
		description:
			'List the playlists that feature a Deezer artist, up to 100. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'deezer.listArtistTopTracks': {
		description:
			"List a Deezer artist's most played tracks, up to 100. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'deezer.listEvents': {
		description:
			'Search upcoming Deezer concerts and festivals by place or act. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'deezer.listGenreArtists': {
		description:
			'List the artists Deezer features in a genre, up to 50. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'deezer.listGenres': {
		description:
			'List every Deezer genre, named in the language you ask for. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'deezer.listPlaylistTracks': {
		description:
			"List a Deezer playlist's tracks in order with the date each was added, up to 1,000 per page. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'deezer.listRadioTracks': {
		description: 'Get about 25 tracks from a Deezer radio. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'deezer.listRadios': {
		description:
			"List Deezer's genre and mood radios, or those of one genre. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'deezer.listRelatedArtists': {
		description:
			'List up to 40 artists Deezer relates to an artist. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'deezer.listShowEpisodes': {
		description:
			'List the episodes of a Deezer podcast show, newest first, with paging. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'deezer.listUserConnections': {
		description:
			'List the accounts that follow a Deezer account, or that it follows. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'deezer.listUserLibrary': {
		description:
			"List a Deezer account's favourite albums, artists or tracks. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'deezer.listUserPlaylists': {
		description: "List a Deezer account's public playlists. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'deezer.search': {
		description:
			'Search Deezer for tracks, artists, albums, playlists, podcasts, episodes, radio stations and accounts. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'devTo.getArticle': {
		description:
			'Get a Dev.to post with its full Markdown and HTML body. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'devTo.getArticleDetails': {
		description:
			'Get Dev.to post details: series parts, comment ids and comment reactions. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'devTo.getComment': {
		description: 'Get one Dev.to comment with its replies. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'devTo.getOrganization': {
		description: 'Get a Dev.to organization by username. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'devTo.getPodcastEpisode': {
		description:
			"Get a Dev.to podcast episode's audio, publish date and show notes. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'devTo.getTag': {
		description:
			'Get a Dev.to tag with its guidelines and about text. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'devTo.getTrend': {
		description:
			'Get a trending Dev.to topic with its top posts. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'devTo.getUser': {
		description:
			"Get a Dev.to user's name, bio, links and join date. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'devTo.getUserProfile': {
		description: 'Get a Dev.to user profile. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'devTo.listArticleComments': {
		description:
			'List the comments and replies on a Dev.to post or podcast episode. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'devTo.listArticles': {
		description:
			'List Dev.to posts: the feed, a tag, a user, a series, or the top posts of a period. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'devTo.listCommunities': {
		description: 'List the communities that run on Dev.to. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'devTo.listEvents': {
		description:
			'List Dev.to challenges, live streams and other events. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'devTo.listFeed': {
		description:
			'List the public Dev.to home feed, with the top comments under each post. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'devTo.listOrganizationMembers': {
		description: 'List the members of a Dev.to organization. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'devTo.listOrganizations': {
		description: 'List Dev.to organizations. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'devTo.listPodcastEpisodes': {
		description:
			'List the episodes of a podcast hosted on Dev.to. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'devTo.listTags': {
		description: 'List Dev.to tags, most used first. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'devTo.listTrends': {
		description: 'List the topics trending on Dev.to. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'devTo.listVideos': {
		description: 'List Dev.to posts that carry a video. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'devTo.searchArticles': {
		description: 'Search Dev.to posts by keyword. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'discord.getAnnouncement': {
		description:
			'Get one public Discord announcement post by channel and message id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'discord.getApplication': {
		description:
			'Get a public Discord application record, with its app-directory detail when the application is discoverable. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'discord.getGame': {
		description: 'Get a Discord game page by application id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'discord.getInvite': {
		description:
			"Get a Discord invite's live member and online counts, the server behind it, its boosts, tag, traits and games. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'discord.getServer': {
		description: "Get a Discord server's public page. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'discord.getServerWidget': {
		description: "Get a Discord server's public widget. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'discord.getTemplate': {
		description: 'Get a Discord guild template by code. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'discord.listAnnouncementIndex': {
		description:
			'List public announcement channel and post ids from the public Discord catalogue. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'discord.listAnnouncements': {
		description:
			'List the latest public posts of a Discord announcement channel. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'discord.listApplicationCollections': {
		description:
			"List Discord's curated app-directory collections and the applications in each. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'discord.listApplicationIndex': {
		description:
			'List application ids from the public Discord app-directory catalogue. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'discord.listGameIndex': {
		description:
			'List game ids and slugs from the public Discord game catalogue. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'discord.listServerIndex': {
		description:
			'List Discord server ids and slugs from the public directory. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'discord.listServers': {
		description:
			'List the public Discord server directory by category, with the largest servers first on the first page. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'discord.listSimilarApplications': {
		description:
			"List the applications Discord's app directory shows as similar to one application, paged. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'discord.listTrendingGames': {
		description:
			"List Discord's ten weekly trending games, by week and optional category, with their official servers. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'discord.searchServers': {
		description:
			'Search the public Discord server directory by relevance, with an optional category filter. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'douyin.getProfile': {
		description:
			'Get a Douyin profile by user id or link. Cost: 1 credit; a not-found answer is still charged, except a v.douyin.com short link that leads nowhere, which is free.',
		riskLevel: 'read',
	},
	'douyin.getTrending': {
		description:
			"Get Douyin's hot search board: about 50 trending phrases with heat scores, plus the rising list. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'douyin.getVideo': {
		description:
			'Get a Douyin video or photo post by URL. Cost: 1 credit; a not-found answer is still charged, except a v.douyin.com short link that leads nowhere, which is free.',
		riskLevel: 'read',
	},
	'douyin.listProfileVideos': {
		description:
			"List the videos Douyin shows signed-out visitors on a creator's page. The list can lag the creator's newest posts by days. Cost: 2 credits; a not-found answer is still charged, except a v.douyin.com short link that leads nowhere, which is free.",
		riskLevel: 'read',
	},
	'douyin.listVideoComments': {
		description:
			"List a Douyin video's comments, paged with a cursor. Cost: 1 credit; a not-found answer is still charged, except a v.douyin.com short link that leads nowhere, which is free.",
		riskLevel: 'read',
	},
	'dribbble.getBrief': {
		description: 'Get a Dribbble project brief by id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'dribbble.getCollection': {
		description:
			'Get Dribbble collection details and a page of its shots with likes and views. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'dribbble.getJob': {
		description: 'Get a Dribbble job listing by id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'dribbble.getProfile': {
		description: 'Get a Dribbble profile by handle. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'dribbble.getProfileReviews': {
		description:
			'List ratings and reviews for a Dribbble profile. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'dribbble.getService': {
		description: 'Get a Dribbble service by id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'dribbble.getStory': {
		description: 'Get a Dribbble story by slug. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'dribbble.listProfileArticles': {
		description:
			'List articles published by a Dribbble profile. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'dribbble.listProfileCollections': {
		description:
			'List Dribbble profile collections with shot and designer counts and cover images. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'dribbble.listProfileMembers': {
		description: 'List members of a Dribbble team. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'dribbble.listProfileServices': {
		description: 'List services offered by a Dribbble profile. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'dribbble.listProfileShots': {
		description:
			'List shots from a Dribbble profile, newest or popular. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'dribbble.listStories': {
		description: 'List Dribbble stories. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'dribbble.searchBriefs': {
		description:
			'Search Dribbble project briefs by keyword and filters. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'dribbble.searchDesigners': {
		description:
			'Search Dribbble designers by keyword and filters. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'dribbble.searchJobs': {
		description:
			'Search Dribbble jobs by query, location and employment type. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'dribbble.searchServices': {
		description:
			'Search Dribbble services by keyword and filters. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'duckDuckGo.checkRank': {
		description:
			"Check where a site ranks in DuckDuckGo's web results for a keyword, up to 200 results deep. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'duckDuckGo.getInstantAnswer': {
		description: "Get DuckDuckGo's instant answer for a topic. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'duckDuckGo.searchImages': {
		description:
			"Search DuckDuckGo Images by keyword and region, filtered by size, colour, type, layout, licence and date, with each image's size and source page. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'duckDuckGo.searchNews': {
		description:
			'Search DuckDuckGo News by keyword, region and time. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'duckDuckGo.searchVideos': {
		description:
			'Search DuckDuckGo Videos by keyword and region. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'duckDuckGo.searchWeb': {
		description:
			"Search DuckDuckGo's web results by keyword, region and time, with sponsored results apart and cursor paging. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'duckDuckGo.suggestSearches': {
		description:
			"List DuckDuckGo's search suggestions for the start of a query, in any region. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'economy.getConsumerSpend': {
		description:
			"Get household spending for up to 10 European countries by category (food, housing, transport and more) and year, in euro, per person or as a share, with the publisher's credit line. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'economy.getGovernmentSpend': {
		description:
			'Get US federal spending summed by state, county or country for a date window, filtered by award type, industry (NAICS), product or service (PSC) and keyword. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'economy.getImports': {
		description:
			"Get a US importer's sea shipments by company name. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'economy.getTourismSpend': {
		description:
			'Get what residents of up to 10 European countries spend on trips by category (transport, accommodation, restaurants and more) and year, filtered by purpose, destination and trip length. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'economy.searchGovernmentContracts': {
		description:
			'Search US federal contract awards by recipient, keyword, NAICS, PSC or state. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'etsy.getListing': {
		description: 'Get an Etsy listing by id or URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'etsy.listSearchSuggestions': {
		description:
			"Get the searches Etsy's search box suggests for a partial query, best first. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'etsy.listShopListings': {
		description: "List an Etsy shop's active listings. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'etsy.listSimilarListings': {
		description:
			'List similar listings Etsy recommends beside a listing. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'facebook.getAdLibraryAd': {
		description:
			'Get a single Facebook Ad Library ad by archive id or public Ad Library URL. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'facebook.getAlbumPhotos': {
		description: 'List the photos in a public Facebook album. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'facebook.getEvent': {
		description: 'Get a Facebook event by URL or event id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'facebook.getGroup': {
		description: 'Get a Facebook group by URL or group id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'facebook.getMarketplaceItem': {
		description:
			'Get details for a Facebook Marketplace listing by item URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'facebook.getPageReviews': {
		description:
			'List the reviews (recommendations) on a Facebook Page, with its overall rating. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'facebook.getPost': {
		description: 'Get a Facebook post or Reel by URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'facebook.getPostCommentReplies': {
		description: 'List replies to a Facebook comment. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'facebook.getPostComments': {
		description:
			'List comments on a Facebook post or Reel by URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'facebook.getPostTranscript': {
		description:
			'Get the transcript for a Facebook post or Reel by URL. Cost: 5 credits; +10 credits per started minute of transcribed video, up to 60 minutes (allowLongTranscription); max 605 credits.',
		riskLevel: 'read',
	},
	'facebook.getProfile': {
		description:
			"Get a Facebook profile or Page by URL or username, with a person's city, hometown, work and education. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'facebook.getProfileAlbums': {
		description:
			"List the photo albums on a Facebook profile or Page, with each album's title, cover and item count. Cost: 1 credit; +2 credits for includeLatestPhotoAt; max 3 credits.",
		riskLevel: 'read',
	},
	'facebook.getProfileEvents': {
		description:
			'List events hosted by a Facebook profile or Page. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'facebook.getProfilePhotos': {
		description:
			"List photos from a Facebook profile or Page, optionally with the date each was posted. Cost: 1 credit; +2 credits per hosted file (hostMedia), max 24 files; +1 credit for the photos' posted dates (includeDates), charged only when dates are returned; max 50 credits.",
		riskLevel: 'read',
	},
	'facebook.getProfilePosts': {
		description:
			'List posts from a Facebook profile or Page. Cost: 1 credit; +2 credits per hosted file (hostMedia), max 24 files; max 49 credits.',
		riskLevel: 'read',
	},
	'facebook.getProfileReels': {
		description:
			'List Reels from a Facebook profile or Page. Cost: 1 credit; +2 credits per hosted file (hostMedia), max 24 files; max 49 credits.',
		riskLevel: 'read',
	},
	'facebook.listCityEvents': {
		description:
			'List Facebook events for a city by explore URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'facebook.listCompanyAds': {
		description:
			'List ads a company or Page is running in the Facebook Ad Library. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'facebook.listGroupPosts': {
		description:
			'List posts from a Facebook group by group URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'facebook.searchAdLibraryAds': {
		description:
			'Search Facebook Ad Library ads by keyword and filters. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'facebook.searchAdLibraryCompanies': {
		description:
			'Search Facebook Ad Library companies / advertisers by name. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'facebook.searchEvents': {
		description: 'Search Facebook events by name. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'facebook.searchMarketplace': {
		description:
			'Search Facebook Marketplace listings by keyword near a latitude and longitude. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'facebook.searchMarketplaceLocations': {
		description:
			'Search Facebook Marketplace locations to obtain coordinates for listing search. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'facebook.searchPeople': {
		description:
			'Search public Facebook profiles by name with locations, work and education snippets, verified status, 240x240 avatars, cursor pagination, native city/employer/school filters, strict name filtering, optional parallel profile enrichment (`enrich=true`), and 90-day hosted avatars (`hostMedia=true`). Cost: 1 credit; +2 credits per hosted file (hostMedia), max 24 files; +1 credit per enriched profile (enrich), max 12 profiles; max 61 credits.',
		riskLevel: 'read',
	},
	'facebook.searchVideos': {
		description: 'Search Facebook videos and Reels by keyword. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'fandom.getDiscussionThread': {
		description:
			'Get a Fandom Discussions thread and its replies. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'fandom.getPage': {
		description:
			"Get a Fandom wiki article's text, wikitext, infoboxes and metadata. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'fandom.getWiki': {
		description:
			"Get a Fandom wiki's metadata, statistics and enabled features. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'fandom.listActivity': {
		description:
			'List every new post on a Fandom wiki: Discussions, article comments and message walls. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'fandom.listArticleComments': {
		description:
			'List the comments and replies under a Fandom wiki article. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'fandom.listCategoryMembers': {
		description:
			'List the pages, subcategories and files in a Fandom wiki category. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'fandom.listDiscussions': {
		description:
			'List Discussions forum threads on a Fandom wiki, newest or trending first. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'fandom.listPages': {
		description:
			'List every page on a Fandom wiki in title order. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'fandom.listRecentChanges': {
		description:
			'List recent edits, new pages and log events on a Fandom wiki. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'fandom.search': {
		description:
			'Search the pages of a Fandom wiki by keyword. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'flickr.getAlbum': {
		description: 'Get a Flickr album and a page of its photos. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'flickr.getGallery': {
		description:
			'Get one Flickr gallery and a page of its photos. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'flickr.getGroup': {
		description:
			"Get one Flickr group's description, rules, named privacy and activity. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'flickr.getPhoto': {
		description: 'Get a Flickr photo by id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'flickr.getPhotoContexts': {
		description:
			'Get the albums and groups that hold a Flickr photo. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'flickr.getPhotoExif': {
		description:
			"Get a Flickr photo's camera and EXIF tags with display values, with location, serial and owner tags removed. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'flickr.getUser': {
		description: 'Get a Flickr public profile by user id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'flickr.listCommonsInstitutions': {
		description:
			'List the institutions that publish through Flickr Commons. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'flickr.listExplore': {
		description: 'List a day of Flickr Explore photos. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'flickr.listGalleryComments': {
		description: 'List the comments on a Flickr gallery. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'flickr.listGroupDiscussionReplies': {
		description:
			'List the replies to a Flickr group discussion topic. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'flickr.listGroupDiscussions': {
		description: "List a Flickr group's discussion topics. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'flickr.listGroupPhotos': {
		description: 'List a Flickr group pool, newest first. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'flickr.listLatest': {
		description:
			'List the newest 20 Flickr public uploads; dateTaken is owner-local with no zone. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'flickr.listPhotoComments': {
		description: 'List Flickr photo comments. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'flickr.listPhotoFavorites': {
		description:
			'List the people who favourited a Flickr photo. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'flickr.listRelatedTags': {
		description: 'List the Flickr tags related to a tag. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'flickr.listTagPhotos': {
		description:
			'List Flickr photos for a tag, sorted by interestingness; a walk can repeat a row. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'flickr.listTrendingTags': {
		description:
			'List Flickr trending tags for the week, the day or all time. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'flickr.listUserAlbums': {
		description:
			"List a Flickr user's albums with counts and cover photos. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'flickr.listUserFavorites': {
		description:
			'List the photos a Flickr user has favourited. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'flickr.listUserFollowing': {
		description: 'List the people a Flickr user follows. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'flickr.listUserGalleries': {
		description:
			"List a Flickr user's galleries; list records have no total or cover images. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'flickr.listUserGroups': {
		description: 'List the groups a Flickr user belongs to. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'flickr.listUserPhotos': {
		description:
			"List a Flickr user's photostream, newest first, with full photo records. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'flickr.listUserPhotosOf': {
		description:
			'List the photos a Flickr user is tagged in; a walk can repeat a row. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'flickr.listUserTags': {
		description: 'List every tag a Flickr user has used. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'flickr.searchGroups': {
		description: 'Search Flickr groups by name or description. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'flickr.searchPhotos': {
		description:
			'Search Flickr photos by text, tags, dates, licence, media, user or place. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'flickr.searchUserPhotos': {
		description:
			"Search within one Flickr user's photos by tag or text. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'flickr.searchUsers': {
		description: 'Search Flickr people by name or username. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'g2.getCategory': {
		description:
			'Get a G2 category and its ranked products or sub-categories. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'g2.getProduct': {
		description: 'Get a G2 product profile by slug. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'g2.getSeller': {
		description: 'Get a G2 seller profile by slug. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'g2.listCategories': {
		description:
			"List every category in G2's directory with its slug and the group it belongs to. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'g2.listProductReviews': {
		description:
			"List a product's G2 reviews, filtered by stars or text. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'g2.listProducts': {
		description:
			'List every product page on G2 with its slug and listing type, a page at a time. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'g2.listSellerProducts': {
		description:
			"List every product a seller has on G2, with each one's review count and description. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'gab.getPost': {
		description: 'Get a Gab post by URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'gab.getProfile': {
		description: 'Get a Gab profile by handle. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'gab.listPostComments': {
		description:
			'List the comments on a Gab post, most liked, newest or oldest first. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'gab.listProfilePosts': {
		description:
			"List a Gab profile's recent public posts, newest first, with a cursor. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'gab.searchGroups': {
		description:
			'Search Gab groups by name or topic, with a cursor. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'gab.searchPosts': {
		description:
			'Search Gab posts by keyword, newest first, with a cursor. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'gab.searchProfiles': {
		description:
			'Search Gab profiles by name or keyword, with a cursor. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'github.getProfile': {
		description:
			'Get a GitHub profile for a user or organization. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'github.getProfileContributions': {
		description:
			'Get the contribution graph for a GitHub profile for a given year. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'github.getRepository': {
		description: 'Get a single GitHub repository by URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'github.listProfileActivity': {
		description:
			'List recent public activity for a GitHub profile, one month per request. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'github.listProfileFollowers': {
		description: 'List followers for a GitHub profile. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'github.listProfileFollowing': {
		description: 'List accounts a GitHub profile follows. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'github.listProfilePullRequests': {
		description:
			'List pull requests authored by a GitHub user. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'github.listProfileRepositories': {
		description:
			'List repositories for a GitHub user or organization. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'github.listTrendingDevelopers': {
		description:
			'List trending GitHub developers for a language and time window. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'github.listTrendingRepositories': {
		description:
			'List trending GitHub repositories for a language and time window. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'goodreads.getAuthor': {
		description: 'Get a Goodreads author by id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'goodreads.getBook': {
		description: 'Get a Goodreads book by id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'goodreads.getList': {
		description: 'Get a Goodreads Listopia list by id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'goodreads.getSeries': {
		description:
			'Get a Goodreads series with its books in reading order. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'goodreads.listAuthorBooks': {
		description:
			'List the books of a Goodreads author, most popular first. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'goodreads.listBookEditions': {
		description: 'List editions of a Goodreads book. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'goodreads.listBookReviews': {
		description:
			'List the reader reviews of a Goodreads book across its editions, with ratings and likes. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'goodreads.listLists': {
		description:
			'List the Goodreads Listopia lists that carry a tag. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'goodreads.listQuotes': {
		description:
			'List Goodreads quotes for a tag or by an author, most liked first. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'goodreads.listReviewComments': {
		description:
			'List the comments under a Goodreads review, newest or oldest first, up to 100 in each order. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'goodreads.searchBooks': {
		description:
			'Search Goodreads books by title, author or ISBN and get the best matches. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'google.getAdLibraryAd': {
		description:
			'Get a single Google Ad Transparency creative by public Ad Transparency URL. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'google.listCompanyAds': {
		description:
			'List ads a company or advertiser is running in Google Ad Transparency. Cost: 25 credits.',
		riskLevel: 'read',
	},
	'google.searchAdLibraryAdvertisers': {
		description:
			'Search Google Ad Transparency advertisers by name. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'googleMaps.getBusiness': {
		description:
			'Get a Google Maps business listing with its hours, attributes, and the reviews and photos the listing shows. Cost: 2 credits.',
		riskLevel: 'read',
	},
	'googleMaps.searchBusinesses': {
		description:
			'Search Google Maps for businesses by keyword, optionally near a location. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'googleNews.getHome': {
		description:
			"Get Google News home briefing articles with the edition's navigation sections. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'googleNews.getStory': {
		description:
			'Get Google News Full Coverage story and articles from different outlets. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'googleNews.listHeadlines': {
		description:
			'List Google News headlines grouped by section for an edition, with publisher URLs. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'googleNews.listPublisherArticles': {
		description: 'List Google News articles for a publisher. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'googleNews.listSections': {
		description:
			'List Google News sections for an edition, with their topic ids. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'googleNews.listTopStories': {
		description:
			'List Google News top-story clusters for an edition, each with the other outlets covering it. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'googleNews.listTopicArticles': {
		description:
			'List Google News articles for a topic, tab or publisher. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'googleNews.resolveArticles': {
		description:
			'Get publisher URLs for up to ten Google News article ids. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'googleNews.resolveTopic': {
		description:
			'Get Google News topic or publisher ids matching a place, section, MID or name. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'googleNews.search': {
		description:
			'Search Google News by words, operators, edition and time window, and follow the cursor into older windows. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'googleNews.suggest': {
		description:
			'List Google News topic and publisher suggestions matching a name. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'googlePlay.getApp': {
		description: 'Get a Google Play app by app id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'googlePlay.getDeveloper': {
		description:
			'Get a Google Play developer with their profile and every app they publish. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'googlePlay.listCategories': {
		description:
			'List every Google Play app and game category with its id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'googlePlay.listCharts': {
		description: 'List a Google Play app chart by category. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'googlePlay.listLanguages': {
		description:
			'List every language Google Play shows its store in. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'googlePlay.listReviews': {
		description:
			'List Google Play reviews of an app, newest or most relevant first, with star filters and developer replies. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'googlePlay.listStorefronts': {
		description:
			'List every country Google Play has a storefront for. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'googlePlay.listSuggestions': {
		description:
			'List the searches Google Play suggests for the start of a query. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'googlePlay.searchApps': {
		description:
			'Search Google Play apps by keyword, with free and paid filters. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'googleShopping.getProduct': {
		description: 'Get a Google Shopping product by id. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'googleShopping.getProductPriceHistory': {
		description:
			"Get a Google Shopping product's daily price over the last months and the price range Google calls typical. Cost: 3 credits.",
		riskLevel: 'read',
	},
	'googleShopping.getProductReviews': {
		description: 'List reviews for a Google Shopping product. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'googleShopping.getProductSellers': {
		description:
			'List stores selling a Google Shopping product. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'googleShopping.search': {
		description:
			'Search Google Shopping for products in any country. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'googleTrends.getInterestByRegion': {
		description:
			'Get Google Trends search interest by place for one to five terms. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'googleTrends.getInterestOverTime': {
		description:
			'Get Google Trends search interest over time for one to five terms. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'googleTrends.getRelatedQueries': {
		description:
			'Get the top and rising related queries on Google Trends. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'googleTrends.getReport': {
		description:
			'Get Google Trends interest over time, by region and related queries in one request. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'googleTrends.listCategories': {
		description:
			'List the categories Google Trends explore requests accept. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'googleTrends.listGeos': {
		description:
			'List the places Google Trends explore requests accept. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'googleTrends.listSuggestions': {
		description:
			'List the topics Google Trends suggests for a text. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'googleTrends.listTrending': {
		description:
			'List the searches trending on Google Trends by place. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'googleTrends.listTrendingHeadlines': {
		description:
			'List the ten searches trending on Google Trends with their news. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'gumroad.getCreator': {
		description: "Get a Gumroad creator's public profile. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'gumroad.getPost': {
		description: 'Get a Gumroad post by URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'gumroad.getProduct': {
		description: 'Get a Gumroad product by URL or id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'gumroad.getProductDetails': {
		description: 'Get extended details for a Gumroad product. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'gumroad.getWishlist': {
		description:
			'Get a Gumroad wishlist with its owner and first items. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'gumroad.listCategories': {
		description: 'List Gumroad Discover categories. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'gumroad.listCreatorPosts': {
		description:
			"List every post title, slug and date a Gumroad creator's profile exposes. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'gumroad.listCreatorProducts': {
		description:
			'List Gumroad creator products, one profile section at a time. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'gumroad.listPostComments': {
		description:
			'List Gumroad post comments with their replies, 20 per page. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'gumroad.listProductCallSlots': {
		description:
			"List a Gumroad call product's open availability slots. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'gumroad.listProductRelated': {
		description:
			'List products bought together with Gumroad products. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'gumroad.listProductReviews': {
		description:
			"List a Gumroad product's written reviews with the reviewer's display name and the creator's reply. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'gumroad.listSearchSuggestions': {
		description:
			"Get Gumroad's autocomplete product suggestions, or trending products for an empty query. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'gumroad.listWishlistItems': {
		description: 'List Gumroad wishlist items, 20 per page. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'gumroad.search': {
		description:
			'Search Gumroad products by text, category, tags, price, rating and file type. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'gumroad.searchTags': {
		description:
			'Search Gumroad tag names with site-wide use counts, up to 10 by use. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'gumtree.getFilters': {
		description:
			'Get the search filters, sort orders and radius options of a Gumtree category. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'gumtree.getListing': {
		description: 'Get a Gumtree listing by id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'gumtree.getSeller': {
		description: 'Get a Gumtree seller profile. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'gumtree.listCategories': {
		description:
			'List Gumtree categories one level at a time, from the top level down. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'gumtree.listLocationAreas': {
		description:
			'List the areas inside a Gumtree location, from the whole UK down to towns. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'gumtree.listSellerListings': {
		description:
			"List a Gumtree seller's live listings, 25 a page, with paging. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'gumtree.listSimilarListings': {
		description:
			'List the listings Gumtree shows as similar to a listing, with prices and photos. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'gumtree.listTrendingSearches': {
		description:
			'List the searches trending on Gumtree across the UK or in one area. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'gumtree.searchListings': {
		description:
			'Search Gumtree UK listings by keyword, category, place, radius and price, with paging. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'gumtree.searchLocations': {
		description:
			'Search Gumtree locations by place name, postcode district or postcode. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'gumtree.suggestSearches': {
		description:
			'List Gumtree search suggestions for partial text, with suggested categories. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'hackerNews.getCommentContext': {
		description:
			'Get a Hacker News comment with its ancestor chain to the root story. Cost: 2 credits.',
		riskLevel: 'read',
	},
	'hackerNews.getItem': {
		description: 'Get a Hacker News item by id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'hackerNews.getMaxItem': {
		description: 'Get the current largest Hacker News item id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'hackerNews.getStory': {
		description: 'Get a Hacker News story by id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'hackerNews.getStoryComments': {
		description: 'List comments on a Hacker News story by id. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'hackerNews.getUpdates': {
		description:
			'Get recently changed Hacker News item ids and usernames. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'hackerNews.getUserComments': {
		description:
			"List a Hacker News user's comments (newest first). Cost: 1 credit.",
		riskLevel: 'read',
	},
	'hackerNews.getUserFavorites': {
		description:
			'List favorites for a Hacker News user by username. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'hackerNews.getUserProfile': {
		description: 'Get a Hacker News user profile by username. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'hackerNews.getUserSubmissions': {
		description:
			"List a Hacker News user's stories, polls, and jobs (newest first). Cost: 1 credit.",
		riskLevel: 'read',
	},
	'hackerNews.listFeed': {
		description:
			'List a Hacker News feed by type (top, new, best, ask, show, or jobs). Cost: 1 credit.',
		riskLevel: 'read',
	},
	'hackerNews.listWhoIsHiring': {
		description:
			'List top-level jobs from the monthly Hacker News Who is Hiring thread (latest thread, or a YYYY-MM month). Cost: 1 credit.',
		riskLevel: 'read',
	},
	'hackerNews.search': {
		description: 'Search Hacker News by keyword. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'hm.getProduct': {
		description: 'Get an H&M product by id. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'hm.getProductSuppliers': {
		description:
			'Get the suppliers and factories H&M names for a product, with countries and worker counts. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'hm.listCategories': {
		description: "List categories in an H&M country's menu. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'hm.listCountries': {
		description:
			'List the countries H&M sells in, with their region and the languages of each site. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'hm.listProductReviews': {
		description: 'List reviews for an H&M product. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'hm.listStores': {
		description: 'List H&M stores in a country. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'hm.searchProducts': {
		description: 'Search H&M products in a country. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'hm.suggestSearches': {
		description:
			'List H&M search suggestions and suggested pages for the start of a query. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'homeDepot.getProduct': {
		description: 'Get a Home Depot product by id or URL. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'homeDepot.getProductQuestions': {
		description:
			'List shopper questions about a Home Depot product with their answers. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'homeDepot.getProductReviews': {
		description: 'List reviews for a Home Depot product. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'homeDepot.listStores': {
		description: 'List Home Depot stores near a US ZIP code. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'homeDepot.search': {
		description: 'Search Home Depot products by keyword. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'huggingFace.getAccount': {
		description: 'Get a Hugging Face user or organization. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.getCollection': {
		description:
			"Get a Hugging Face collection with every item and the curator's notes. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'huggingFace.getDataset': {
		description: 'Get a Hugging Face dataset by repository id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.getDatasetStatistics': {
		description:
			'Get per-column statistics of a Hugging Face dataset split. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.getDatasetViewer': {
		description:
			'Get what a Hugging Face dataset viewer can show. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.getDiscussion': {
		description:
			'Get one discussion or pull request of a Hugging Face repository with every comment. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.getKernel': {
		description: 'Get a Hugging Face compute kernel. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.getModel': {
		description:
			'Get a Hugging Face model by repository id. Pass the full repository id as `owner/name`, for example `openai-community/gpt2`. A bare id such as `gpt2` is not accepted. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.getPaper': {
		description: 'Get a Hugging Face paper by arXiv id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.getPaperContent': {
		description:
			'Get the full text of a Hugging Face paper as Markdown. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.getProfile': {
		description:
			'Get Hugging Face profile details beyond the account record. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.getReadme': {
		description:
			'Get the README of a Hugging Face model, dataset or Space. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.getSpace': {
		description: 'Get a Hugging Face Space by repository id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.listAccountRepos': {
		description:
			'List the public models, datasets or Spaces of a Hugging Face account. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.listActivity': {
		description:
			'List the recent public activity of a Hugging Face user or organization. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.listBlogPosts': {
		description:
			'List posts from the official or community Hugging Face blog. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.listBuckets': {
		description:
			'List the public storage buckets of a Hugging Face account. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.listChanges': {
		description:
			'List the Hugging Face models, datasets, Spaces, papers or blog posts that changed most recently. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.listCommits': {
		description:
			'List the commit history of a Hugging Face repository. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.listDailyPapers': {
		description:
			'List the papers on the Hugging Face daily papers list for a day, week or month. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.listDatasetRows': {
		description:
			'List rows from a Hugging Face dataset a page at a time. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.listDiscussions': {
		description:
			'List the discussions and pull requests of a Hugging Face repository. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.listFiles': {
		description:
			'List the files and folders of a Hugging Face repository. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.listFollowers': {
		description:
			'List the followers of a Hugging Face user or organization. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.listFollowing': {
		description:
			'List the accounts a Hugging Face user follows. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.listInferenceModels': {
		description:
			'List the Hugging Face models that inference providers host. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.listLikers': {
		description:
			'List the accounts that liked a Hugging Face repository. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.listLikes': {
		description:
			'List the repositories a Hugging Face user liked. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.listOrganizationMembers': {
		description:
			'List every member of a Hugging Face organization. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.listPaperRepos': {
		description:
			'List the Hugging Face models, datasets and Spaces that cite a paper. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.listPosts': {
		description:
			'List posts from the Hugging Face social feed, newest first. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.listTags': {
		description:
			'List the Hugging Face tags in one group, such as tasks or languages. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.listTrending': {
		description:
			'List the models, datasets and Spaces trending on Hugging Face now. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.searchAll': {
		description:
			'Search Hugging Face models, datasets, Spaces, organizations, users, papers, collections, buckets, kernels and blog posts. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.searchCollections': {
		description:
			'Search Hugging Face collections, or find the collections that contain a model, dataset, Space or paper. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.searchDatasets': {
		description:
			'Search and filter Hugging Face datasets by keyword, language, licence and tags. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.searchKernels': {
		description: 'Search Hugging Face compute kernels. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.searchModels': {
		description:
			'Search and filter Hugging Face models by task, library, language, licence, base model and more. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.searchPapers': {
		description:
			'Search Hugging Face papers by keyword, or list the newest papers. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.searchReadmes': {
		description:
			'Search the text of Hugging Face READMEs and code files. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.searchSpaces': {
		description:
			'Search Hugging Face Spaces by keyword, SDK and tags. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'huggingFace.searchSpacesByDescription': {
		description:
			'Search Hugging Face Spaces that match a plain-words description. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'instagram.getAudio': {
		description:
			'Get an Instagram song or original sound by audio id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'instagram.getHashtag': {
		description:
			"Get an Instagram hashtag's id, post count and trending flag by name or tag link. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'instagram.getHighlight': {
		description:
			'Get a saved Instagram highlight and the stories inside it by highlight id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'instagram.getLocation': {
		description:
			"Get an Instagram location's name, coordinates and category by location id or URL. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'instagram.getMedia': {
		description:
			"Get an Instagram post or Reel by shortcode, URL or media id, optionally with its files hosted on our media CDN. Cost: 1 credit per lookup, found or not found; +10 credits per 16 MB of files, max 60 (most posts: 10); files that aren't hosted are free.",
		riskLevel: 'read',
	},
	'instagram.getMediaTranscript': {
		description:
			'Get the transcript of an Instagram post or Reel video. Cost: 5 credits; +10 credits per started minute of transcribed video, up to 60 minutes (allowLongTranscription); max 605 credits.',
		riskLevel: 'read',
	},
	'instagram.getProfile': {
		description:
			"Get an Instagram profile by handle, profile URL or user id, optionally with its latest posts and About this account details. Cost: 1 credit; +1 credit for recentMedia; +1 credit for about; max 3 credits; you're only charged for what's returned.",
		riskLevel: 'read',
	},
	'instagram.getProfileEngagement': {
		description:
			"Get an engagement audit of an Instagram profile's recent posts by handle, profile URL or user id. Cost: 5 credits for an audited profile; 1 credit when the profile is private or not found.",
		riskLevel: 'read',
	},
	'instagram.getProfileHighlights': {
		description:
			"List an Instagram profile's story highlights by handle, profile URL or user id. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'instagram.getProfileStories': {
		description:
			"List an Instagram profile's live stories by handle, profile URL or user id. Cost: 3 credits.",
		riskLevel: 'read',
	},
	'instagram.getStory': {
		description:
			'Get an Instagram story by its id or URL, while it is live. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'instagram.getTopic': {
		description:
			'Get an Instagram Popular topic and its curated posts. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'instagram.listAudioMedia': {
		description: 'List the Reels that use an Instagram audio. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'instagram.listCommentLikers': {
		description:
			'List the accounts that liked a comment on an Instagram post or Reel. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'instagram.listCommentReplies': {
		description:
			'List the replies to an Instagram comment, oldest first. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'instagram.listHashtagMedia': {
		description:
			'List posts and Reels under an Instagram hashtag. Cost: 1 credit per page; deeper `tab=recent` pages, past page 11 on a busy tag: 2 credits per page.',
		riskLevel: 'read',
	},
	'instagram.listLocationMedia': {
		description:
			'List posts and Reels tagged at an Instagram location. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'instagram.listMediaComments': {
		description:
			'List the comments on an Instagram post or Reel by shortcode, URL or media id, top or newest first. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'instagram.listMediaLikers': {
		description:
			'List the accounts that liked an Instagram post or Reel. Large posts return a sample. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'instagram.listProfileFollowers': {
		description:
			'List the accounts that follow an Instagram profile by handle, profile URL or user id. Large accounts return a sample. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'instagram.listProfileFollowing': {
		description:
			'List the accounts an Instagram profile follows by handle, profile URL or user id. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'instagram.listProfileMedia': {
		description:
			"List an Instagram profile's posts, Reels, tagged posts or reposts by handle, profile URL or user id, paged with a cursor. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'instagram.listSimilarProfiles': {
		description:
			'List the accounts Instagram suggests as similar to a profile. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'instagram.listTrendingReels': {
		description:
			'List the Reels Instagram is trending right now. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'instagram.searchAudio': {
		description:
			'Search Instagram songs and original sounds by keyword to get audio ids. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'instagram.searchHashtags': {
		description:
			'Search Instagram hashtags by keyword to get their names and post counts. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'instagram.searchLocations': {
		description:
			'Search Instagram locations by name to get their ids, names and coordinates. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'instagram.searchProfileFollowers': {
		description:
			'Search the accounts that follow an Instagram profile by username or name. Large accounts only search a sample. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'instagram.searchProfileFollowing': {
		description:
			'Search the accounts an Instagram profile follows by username or name. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'instagram.searchProfiles': {
		description:
			"Search Instagram profiles by keyword, optionally with each account's follower counts. Cost: 1 credit per page; with `include=metrics`: +1 credit per account whose counts were filled, max 25.",
		riskLevel: 'read',
	},
	'instagram.searchReels': {
		description:
			'Search Instagram Reels by keyword, optionally only from creators based in one country. Cost: 1 credit per page; with `country`: +1 credit per creator on the page whose country was checked, max 24.',
		riskLevel: 'read',
	},
	'jobs.create': {
		description:
			"Run one GET endpoint for up to 1,000 inputs in the background. dryRun: true returns the quote for 0 credits; maxCredits approves it. Failed inputs are refunded, and a signed webhook can say when it ends. Spends credits: each input is billed at its endpoint's rate, up to maxCredits. Cost: Each input bills at its endpoint's own credit rate; a dry run (dryRun: true) returns the quote for 0 credits; the quote is held while the job runs; failed inputs are refunded.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'jobs.get': {
		description:
			"Get a batch job's status and progress, and its results page by page. Results are kept for 7 days. Cost: Free.",
		riskLevel: 'read',
	},
	'kick.getCategory': {
		description: 'Get a Kick category by slug. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'kick.getChannel': {
		description:
			"Get a Kick channel's profile, socials, follower count, chat modes, links, subscriber badges and live stream. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'kick.getChannelLeaderboard': {
		description:
			"Get a Kick channel's top gifters for all time, last week and last month. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'kick.getChannelLivestream': {
		description: 'Check whether a Kick channel is live. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'kick.getClip': {
		description: 'Get a Kick clip by id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'kick.getClipTranscript': {
		description:
			"Get the transcript of a Kick clip's audio by clip id. Cost: 1 credit; +10 credits per started minute of transcribed video, up to 60 minutes (allowLongTranscription); max 601 credits.",
		riskLevel: 'read',
	},
	'kick.getUser': {
		description: 'Get a Kick user profile by username. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'kick.getVideo': {
		description: 'Get a Kick VOD by UUID. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'kick.listCategories': {
		description:
			'List the busiest Kick categories, 32 per page, up to page 20. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'kick.listCategoryGroups': {
		description: "List Kick's top-level category groups. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'kick.listChannelChatters': {
		description:
			"List up to 100 people in a live Kick channel's chat. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'kick.listChannelClips': {
		description:
			"List a Kick channel's clips filtered by views or date and by time window, with a cursor. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'kick.listChannelEmotes': {
		description:
			"List a Kick channel's emotes plus the shared global emotes and emoji. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'kick.listChannelGoals': {
		description:
			"List a Kick channel's follower and subscriber goals with their progress. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'kick.listChannelRewards': {
		description:
			"List a Kick channel's channel-point rewards, including disabled and paused ones. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'kick.listChannelVideos': {
		description:
			"List a Kick channel's latest videos, up to 30, newest first and with no paging. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'kick.listClips': {
		description:
			'List Kick clips globally by views or date and time window, by category, or the newest clips across Kick; cursor paging. Newest first holds within a page, and clip times can overlap across pages. A walk ends after 200 pages, which can be less than a full day of sort=date clips. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'kick.listDrops': {
		description:
			'List Kick drop campaigns, including expired ones. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'kick.listEvents': {
		description:
			'List Kick events, the featured events, or one event by id or slug, its live streams or its clips. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'kick.listLanguageCodes': {
		description:
			'List the language codes the Kick live directory accepts. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'kick.listLivestreams': {
		description: 'List live streams in the Kick directory. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'kick.listTopCategories': {
		description: 'List the busiest Kick categories. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'kick.listTopChannels': {
		description:
			"List Kick's top channels by followers and live status, with a limit. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'kick.listTopGiftedLivestreams': {
		description:
			'List the live Kick streams receiving the most gifts. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'kick.search': {
		description:
			'Search Kick channels and categories by a word of at least three characters. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'klarna.getCategoryFilters': {
		description:
			"Get the filters of a Klarna category, such as brand, price, store and its own specifications, or one filter's options with product counts. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'klarna.getCategoryGuide': {
		description: "Get a Klarna category's buying guide. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'klarna.getDealFilters': {
		description:
			'Get the categories, brands, stores and discount bands Klarna offers on its deals, with deal counts. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'klarna.getProduct': {
		description:
			'Get a Klarna product by id in any Klarna country. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'klarna.getProductOffers': {
		description: 'List store offers for a Klarna product. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'klarna.getProductPriceHistory': {
		description:
			"Get a Klarna product's lowest price for each day of the last three months, with the store that had it. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'klarna.getProductReviewSummary': {
		description:
			"Get a Klarna product's average rating, review counts and score distributions for shoppers and professionals. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'klarna.getProductReviews': {
		description:
			'List shopper and professional reviews for a Klarna product. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'klarna.getSearchSuggestions': {
		description:
			'List the products, categories, stores and brands Klarna suggests for partly typed text. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'klarna.getSimilarProducts': {
		description:
			'List the products Klarna shows as similar to a product, with prices and ratings. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'klarna.getStoreProducts': {
		description: "List a store's products on sale on Klarna. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'klarna.listCategoryChildren': {
		description:
			"List Klarna's top-level categories, or the categories and sub-categories below one, each with the ones a level further down. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'klarna.listCategoryKeywords': {
		description:
			'List the popular searches Klarna shows for a category, each with the page that search opens. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'klarna.listCategoryProducts': {
		description:
			'List products in a Klarna category in any Klarna country. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'klarna.listDeals': {
		description: 'List products on sale on Klarna. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'klarna.listStores': {
		description:
			'List stores with products on sale on Klarna in a country. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'klarna.searchProducts': {
		description:
			'Search Klarna products by keyword in any Klarna country. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'koFi.getAlbum': {
		description:
			'Get one public Ko-fi album with its gallery tiles, 15 a page. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'koFi.getGalleryItem': {
		description: 'Get a Ko-fi gallery item by id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'koFi.getPost': {
		description:
			"Get a Ko-fi post's title, author, date, full body, image and tags. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'koFi.getProfile': {
		description:
			"Get a Ko-fi creator's public profile by handle. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'koFi.getShopItem': {
		description: 'Get a Ko-fi shop item by alias. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'koFi.listAlbums': {
		description: "List a Ko-fi creator's public albums. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'koFi.listComments': {
		description:
			"List a Ko-fi post's comments and one level of replies, 25 a page. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'koFi.listCommissions': {
		description: "List a Ko-fi creator's commissions. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'koFi.listGallery': {
		description: "List items in a Ko-fi creator's gallery. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'koFi.listPosts': {
		description: "List posts from a Ko-fi creator's feed. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'koFi.listShopItems': {
		description: "List a Ko-fi creator's shop items. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'koFi.listSupporters': {
		description:
			"List a Ko-fi creator's ranked supporters, up to ten from the leaderboard or else the top three, with rank and avatar. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'koFi.listTiers': {
		description: "List a Ko-fi creator's membership tiers. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'kohls.getProductQuestions': {
		description:
			"List shopper questions about a Kohl's product with their answers. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'kohls.getProductReviews': {
		description: "List reviews for a Kohl's product. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'kohls.search': {
		description: "Search Kohl's products by keyword. Cost: 4 credits.",
		riskLevel: 'read',
	},
	'komi.getProfile': {
		description: 'Get a Komi creator page by handle. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'kwai.getProfile': {
		description: 'Get a Kwai profile by handle. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'kwai.getVideo': {
		description: 'Get a Kwai video by URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'kwai.listProfileVideos': {
		description:
			"List a Kwai creator's videos, newest first, about 20 a page with a cursor. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'lemmy.getComment': {
		description: 'Get a Lemmy comment. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'lemmy.getCommunity': {
		description: 'Get a Lemmy community. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'lemmy.getInstance': {
		description:
			'Get Lemmy instance version, counts, registration and federation settings. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'lemmy.getPost': {
		description: 'Get a Lemmy post. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'lemmy.getUser': {
		description: 'Get a Lemmy user profile. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'lemmy.listComments': {
		description:
			'List the latest Lemmy comments across an instance or community. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'lemmy.listCommunities': {
		description:
			'List Lemmy communities, local or federated, in the order asked for. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'lemmy.listInstances': {
		description: 'List federated Lemmy instances. Cost: 2 credits.',
		riskLevel: 'read',
	},
	'lemmy.listModlog': {
		description:
			'List the Lemmy moderation log by kind, community or moderator. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'lemmy.listPostComments': {
		description:
			'List comments on one Lemmy post, or the replies to one comment. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'lemmy.listPosts': {
		description:
			'List Lemmy posts, optionally for one community, in the order asked for. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'lemmy.listUserComments': {
		description:
			'List Lemmy comments by one user, in the order asked for. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'lemmy.listUserPosts': {
		description:
			'List Lemmy posts by one user, in the order asked for. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'lemmy.search': {
		description:
			'Search Lemmy posts, comments, communities, users or exact URLs; All and Comments can take longer. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'letterboxd.getFilm': {
		description:
			"Get a Letterboxd film's identity, synopsis, cast, crew, releases, rating, similar films and popular reviews. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'letterboxd.getList': {
		description:
			'Get a Letterboxd list and its first 100 films. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'letterboxd.getReview': {
		description: 'Get a Letterboxd review. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'letterboxd.getUser': {
		description:
			"Get a Letterboxd member's public header and the number of films they have watched. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'letterboxd.getUserActivity': {
		description: "List a Letterboxd member's recent activity. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'letterboxd.getUserStats': {
		description:
			"Get a Letterboxd member's statistics, or the partial header when they are restricted. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'letterboxd.listPersonFilms': {
		description:
			'List the films in a Letterboxd person or studio filmography; a studio returns its first 24. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'letterboxd.listPopularMembers': {
		description:
			'List the first 30 popular Letterboxd members, with their public counts. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'letterboxd.listUserDiary': {
		description:
			'List the first 50 diary entries of a Letterboxd member. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'letterboxd.listUserFilms': {
		description:
			'List the first 72 films a Letterboxd member has watched, with their rating and like. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'letterboxd.listUserFollowers': {
		description:
			'List the first 25 followers of a Letterboxd member. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'letterboxd.listUserFollowing': {
		description:
			'List the first 25 accounts a Letterboxd member follows. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'letterboxd.listUserLists': {
		description:
			'List the first 12 public lists of a Letterboxd member. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'letterboxd.listUserReviews': {
		description:
			'List the first 12 reviews of a Letterboxd member. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'letterboxd.listUserTags': {
		description:
			"List up to 120 of a Letterboxd member's tags, with the number of films under each. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'letterboxd.listUserWatchlist': {
		description:
			"List the first 28 films on a Letterboxd member's public watchlist; a private one answers `restricted`. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'linkedin.findProfileEmail': {
		description:
			"Find a person's work email from their LinkedIn profile URL. Cost: 20 credits.",
		riskLevel: 'read',
	},
	'linkedin.findProfilePhones': {
		description:
			"Find a person's phone numbers from their LinkedIn profile URL. Cost: 30 credits; 3 credits when nothing is found.",
		riskLevel: 'read',
	},
	'linkedin.getActivity': {
		description: 'Get a LinkedIn activity by id. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'linkedin.getActivityComments': {
		description: 'List comments on a LinkedIn activity. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'linkedin.getActivityReactions': {
		description: 'List reactions on a LinkedIn activity. Cost: 8 credits.',
		riskLevel: 'read',
	},
	'linkedin.getAdLibraryAd': {
		description:
			'Get a LinkedIn Ad Library ad by ad id or Ad Library URL. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'linkedin.getAffiliatedOrganizations': {
		description:
			'List affiliated organizations for a LinkedIn organization. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'linkedin.getCommentReplies': {
		description: 'List replies to a LinkedIn comment. Cost: 6 credits.',
		riskLevel: 'read',
	},
	'linkedin.getCompany': {
		description:
			'Get a LinkedIn company page by company URL — for a /school/ or organization-guest URL, use `linkedin.getOrganization` with the URL as `slug`. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'linkedin.getEmploymentHistory': {
		description:
			'Get grouped employment history for a LinkedIn person. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'linkedin.getGroup': {
		description: 'Get a LinkedIn group by id. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'linkedin.getGroupPosts': {
		description: 'List posts in a LinkedIn group. Cost: 6 credits.',
		riskLevel: 'read',
	},
	'linkedin.getHiringTeam': {
		description: 'List the hiring team for a LinkedIn job. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'linkedin.getInterests': {
		description:
			'Get interests for a LinkedIn person: up to 20 per category, with no further pages. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'linkedin.getJob': {
		description: 'Get a LinkedIn job by id. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'linkedin.getJobs': {
		description:
			"Get LinkedIn jobs by URL. Cost: Up to 3 credits per URL; up to 50 URLs per request; max 150 credits; you're only charged for what's returned, including verified misses.",
		riskLevel: 'read',
	},
	'linkedin.getOrganization': {
		description:
			"Get a LinkedIn organization by slug or id. Cost: 6 credits; +3 credits for slug; max 9 credits; you're only charged for what's returned.",
		riskLevel: 'read',
	},
	'linkedin.getOrganizationHeadcount': {
		description: 'Get headcount for a LinkedIn organization. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'linkedin.getOrganizationInsights': {
		description:
			"Get where a LinkedIn organization's employees live, studied and work, with counts. Cost: 6 credits.",
		riskLevel: 'read',
	},
	'linkedin.getOrganizationJobs': {
		description: 'List jobs for LinkedIn organizations. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'linkedin.getOrganizationPosts': {
		description: 'List posts from a LinkedIn organization. Cost: 6 credits.',
		riskLevel: 'read',
	},
	'linkedin.getOrganizations': {
		description:
			"Get LinkedIn organizations by URL. Cost: Up to 9 credits per URL; up to 50 URLs per request; max 450 credits; you're only charged for what's returned, including verified misses.",
		riskLevel: 'read',
	},
	'linkedin.getPost': {
		description: 'Get a LinkedIn post or article by URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'linkedin.getPostTranscript': {
		description:
			'Get the transcript for a LinkedIn post video by URL. Cost: 5 credits when a transcript is found; free when a transcript is unavailable.',
		riskLevel: 'read',
	},
	'linkedin.getProfile': {
		description:
			'Get a LinkedIn profile by handle or entity id. Cost: 5 credits.',
		riskLevel: 'read',
	},
	'linkedin.getProfileComments': {
		description:
			'List comments authored by a LinkedIn person. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'linkedin.getProfileContact': {
		description:
			'Get the websites and profile links a LinkedIn person lists publicly. Cost: 6 credits.',
		riskLevel: 'read',
	},
	'linkedin.getProfileFeatured': {
		description:
			'Get up to 5 items a LinkedIn person features on their profile. Cost: 6 credits.',
		riskLevel: 'read',
	},
	'linkedin.getProfilePosts': {
		description: 'List posts from a LinkedIn person. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'linkedin.getProfileReactions': {
		description:
			'List the posts a LinkedIn person reacted to, with each reaction. Cost: 6 credits.',
		riskLevel: 'read',
	},
	'linkedin.getProfiles': {
		description:
			"Get LinkedIn person profiles by URL. Cost: Up to 5 credits per URL; up to 50 URLs per request; max 250 credits; you're only charged for what's returned, including verified misses.",
		riskLevel: 'read',
	},
	'linkedin.getRecommendations': {
		description: 'Get recommendations for a LinkedIn person. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'linkedin.getRelatedJobs': {
		description: 'List related jobs for a LinkedIn job. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'linkedin.getSimilarJobs': {
		description: 'List similar LinkedIn jobs. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'linkedin.getSimilarOrganizations': {
		description: 'List similar LinkedIn organizations. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'linkedin.getSimilarPeople': {
		description: 'List similar LinkedIn people. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'linkedin.listCompanyPosts': {
		description:
			'List posts from one specific LinkedIn company page by URL (not a keyword search — use linkedin.posts.search.list to search across public posts). Cost: 1 credit.',
		riskLevel: 'read',
	},
	'linkedin.resolveOrganization': {
		description:
			'Resolve a LinkedIn organization slug to an organization id. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'linkedin.resolvePerson': {
		description:
			'Resolve a LinkedIn handle to a person entity id. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'linkedin.searchAdLibraryAds': {
		description:
			'Search LinkedIn Ad Library ads by company, keyword, or company id. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'linkedin.searchJobs': {
		description:
			'Search LinkedIn jobs by keyword and filters. Cost: 6 credits.',
		riskLevel: 'read',
	},
	'linkedin.searchLocations': {
		description:
			'Search LinkedIn locations by name to get the geo IDs search filters take. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'linkedin.searchOrganizations': {
		description:
			'Search LinkedIn organizations by name keyword, filtered by location, size and industry. Cost: 8 credits.',
		riskLevel: 'read',
	},
	'linkedin.searchPeople': {
		description:
			'Search LinkedIn people by keyword and filters. Cost: 8 credits.',
		riskLevel: 'read',
	},
	'linkedin.searchPosts': {
		description:
			'Search public LinkedIn posts site-wide by keyword (not scoped to one profile or company — use linkedin.profiles.posts.list or linkedin.company.posts.list for that). Cost: 5 credits.',
		riskLevel: 'read',
	},
	'linkedin.searchSchools': {
		description: 'Search LinkedIn schools by name. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'linkedinData.getCompany': {
		description:
			'Get a stored LinkedIn company by slug or permanent company ID (org_…). Cost: 3 credits.',
		riskLevel: 'read',
	},
	'linkedinData.getCompanyEmployees': {
		description:
			"List a company's current and former employees, filtered by title, location and start date, with the newest starters or latest leavers first. Cost: 3 credits.",
		riskLevel: 'read',
	},
	'linkedinData.getCompanyHeadcount': {
		description:
			"Get a company's monthly headcount, hires and departures since 2010, in total or split by department, seniority or country. Cost: 3 credits.",
		riskLevel: 'read',
	},
	'linkedinData.getCompanyTalentFlows': {
		description:
			"List the companies a company's people moved to after leaving, or came from before joining, ranked by the number of people. Cost: 3 credits.",
		riskLevel: 'read',
	},
	'linkedinData.getCompanyWorkforce': {
		description:
			"Get a company's workforce metrics: size, 12-month growth, hires, departures, attrition, a layoff signal, retention, promotions, talent movement, and the education, experience and AI skills of its staff. Cost: 3 credits.",
		riskLevel: 'read',
	},
	'linkedinData.getInstitution': {
		description:
			'Get a LinkedIn school or university by its normalized name. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'linkedinData.getInstitutionAlumni': {
		description:
			"List a school's alumni and current students, filtered by degree, field of study, years and location. Cost: 3 credits.",
		riskLevel: 'read',
	},
	'linkedinData.getProfile': {
		description:
			'Get a stored LinkedIn profile by handle or permanent person ID (prsn_…), with positions, education and skills. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'linkedinData.getSkill': {
		description: 'Get a LinkedIn skill by its ID (skl_…). Cost: 1 credit.',
		riskLevel: 'read',
	},
	'linkedinData.getWorkforceIndex': {
		description:
			'Get monthly headcount, hires and departures summed over every company in the world, one country or one industry, to benchmark a company against. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'linkedinData.getWorkforceRankings': {
		description:
			'Get a workforce leaderboard: the fastest-growing or fastest-shrinking companies, layoff spikes, talent magnets or top hirers, worldwide or in one country. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'linkedinData.listWorkforceCompanies': {
		description:
			'List the companies that have workforce data, page by page, with the ids the workforce endpoints take. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'linkedinData.searchCompanies': {
		description:
			'Search stored LinkedIn companies by name or website, filtered by size, followers, industry, headquarters and founding year. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'linkedinData.searchInstitutions': {
		description:
			'Search LinkedIn schools and universities by name, for the IDs and names the institution, alumni and people search routes take. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'linkedinData.searchJobChanges': {
		description:
			'Search people who recently joined, left or changed title at a company, freshest first. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'linkedinData.searchPeople': {
		description:
			'Search stored LinkedIn profiles with over 40 filters: title, company, skills, education, tenure and recent job changes. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'linkedinData.searchSkills': {
		description:
			'Search LinkedIn skills by name, for the skill names the people search takes. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'linkme.getProfile': {
		description: 'Get a Linkme profile by handle. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'linktree.getProfile': {
		description: 'Get a public Linktree profile by handle. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'lnkBio.getProfile': {
		description:
			"Get a Lnk.Bio profile's identity, bio, avatar, social icons, page tabs and main-page links. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'lnkBio.listLinks': {
		description:
			"List a Lnk.Bio profile's links, paged with a cursor. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'lnkBio.listProfiles': {
		description:
			'List public Lnk.Bio profiles with last-modified time and priority; an empty page can still have more. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'lnkBio.searchLinks': {
		description:
			"Search inside one Lnk.Bio profile's links, up to 30 matches, with a visible cap flag and no paging. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'mastodon.getHashtag': {
		description:
			'Get daily use and account counts for a Mastodon hashtag. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'mastodon.getPost': {
		description: 'Get a public Mastodon post by URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'mastodon.getPostContext': {
		description:
			'Get the posts a Mastodon post replies to and the replies under it. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'mastodon.getPostsBatch': {
		description: 'Get up to 20 Mastodon posts by their ids. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'mastodon.getProfile': {
		description:
			"Get a Mastodon account's public profile by handle. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'mastodon.getProfilesBatch': {
		description: 'Get up to 40 Mastodon profiles by their ids. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'mastodon.getServer': {
		description:
			"Get a Mastodon server's public profile, rules and statistics. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'mastodon.listDirectory': {
		description:
			'List the accounts a Mastodon server shows in its directory. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'mastodon.listHashtagTimeline': {
		description: 'List public Mastodon posts with a hashtag. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'mastodon.listPostEdits': {
		description: 'List every saved version of a Mastodon post. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'mastodon.listPostReactions': {
		description:
			'List the accounts that boosted or favourited a Mastodon post. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'mastodon.listProfileCollections': {
		description:
			"List an account's curated collections of accounts (Mastodon 4.7 and later), with the member accounts. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'mastodon.listProfileFollowers': {
		description:
			'List the accounts that follow a Mastodon profile. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'mastodon.listProfileFollowing': {
		description:
			'List the accounts a Mastodon profile follows. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'mastodon.listProfilePosts': {
		description: 'List the public posts of a Mastodon profile. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'mastodon.listPublicTimeline': {
		description:
			'List the public timeline of a Mastodon server. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'mastodon.listServerActivity': {
		description:
			'Get twelve weeks of activity for a Mastodon server. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'mastodon.listServerBlocks': {
		description:
			'List the domains a Mastodon server publicly blocks. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'mastodon.listServerEmojis': {
		description: 'List the custom emoji of a Mastodon server. Cost: 2 credits.',
		riskLevel: 'read',
	},
	'mastodon.listServerPeers': {
		description:
			'List the domains a Mastodon server federates with. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'mastodon.listTrendingHashtags': {
		description:
			'List the hashtags trending on a Mastodon server. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'mastodon.listTrendingLinks': {
		description:
			'List the links trending on a Mastodon server. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'mastodon.listTrendingPosts': {
		description:
			'List the posts trending on a Mastodon server. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'mastodon.search': {
		description:
			'Search a Mastodon server for accounts, hashtags or posts. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'medium.getSitemapIndex': {
		description:
			'List one page of the available Medium sitemap files of one kind, with the newest real file. Cost: 2 credits.',
		riskLevel: 'read',
	},
	'medium.listAuthorPosts': {
		description:
			"List an author's ten newest Medium posts, with the full article HTML when the article body is available. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'medium.listPublicationPosts': {
		description:
			"List a publication's ten newest Medium posts by Medium slug or its own domain, optionally filtered by tag. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'medium.listSitemapEntities': {
		description:
			"List the user, publication, tag, list, topic, removed-post or removed-user URLs in one day's Medium sitemap. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'medium.listSitemapPosts': {
		description:
			"List the post URLs and last-modified dates in one UTC day's Medium sitemap, paged with a cursor. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'medium.listTagPosts': {
		description:
			'List the ten newest Medium posts carrying a tag, with snippets and first image when available. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'monitors.create': {
		description:
			'Create a monitor that polls a watchable source on a schedule. Starts recurring checks that spend credits until the monitor is paused or deleted.',
		riskLevel: 'destructive',
	},
	'monitors.delete': {
		description: 'Delete a monitor permanently.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'monitors.get': { description: 'Get a monitor by id.', riskLevel: 'read' },
	'monitors.list': {
		description: 'List monitors for the authenticated account.',
		riskLevel: 'read',
	},
	'monitors.listChecks': {
		description: 'List recent poll/check history for a monitor.',
		riskLevel: 'read',
	},
	'monitors.listEvents': {
		description: 'List detected events for a monitor.',
		riskLevel: 'read',
	},
	'monitors.listSources': {
		description:
			'List Social Fetch operations that can be watched by a monitor.',
		riskLevel: 'read',
	},
	'monitors.trigger': {
		description:
			'Manually trigger a monitor poll outside its schedule. Spends the credits of one check.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'monitors.update': {
		description:
			"Update a monitor's schedule, destination, or status. A shorter schedule or a resumed monitor spends more credits.",
		riskLevel: 'destructive',
	},
	'myAnimeList.getAnime': {
		description: 'Get a MyAnimeList anime title by id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'myAnimeList.getAnimeEpisode': {
		description: 'Get a MyAnimeList anime episode. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'myAnimeList.getAnimeStatistics': {
		description:
			'Get the status counts and score histogram for a MyAnimeList anime. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'myAnimeList.getCharacter': {
		description:
			"Get a MyAnimeList character's profile, attributes, biography and voice actors. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'myAnimeList.getClub': {
		description: 'Get a MyAnimeList club by id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'myAnimeList.getCompany': {
		description:
			"Get a MyAnimeList company's profile, links and titles. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'myAnimeList.getFeatured': {
		description: 'Get a MyAnimeList featured article. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'myAnimeList.getForumTopic': {
		description:
			'Get a MyAnimeList forum topic with its posts and paging. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'myAnimeList.getManga': {
		description: 'Get a MyAnimeList manga title by id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'myAnimeList.getMangaStatistics': {
		description:
			'Get the status counts and score histogram for a MyAnimeList manga. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'myAnimeList.getNews': {
		description: 'Get a MyAnimeList news article. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'myAnimeList.getPerson': {
		description:
			"Get a MyAnimeList person's profile, voice roles, staff work and published works. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'myAnimeList.getSeason': {
		description:
			'Get a whole MyAnimeList anime season with every title card. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'myAnimeList.getStack': {
		description:
			'Get a MyAnimeList interest stack with its entries and restacks. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'myAnimeList.getUser': {
		description: 'Get a public MyAnimeList user profile. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'myAnimeList.listAnimeCharacters': {
		description:
			'List the characters, voice actors and staff on a MyAnimeList anime. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'myAnimeList.listAnimeEpisodes': {
		description: 'List episodes of a MyAnimeList anime title. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'myAnimeList.listAnimePictures': {
		description: 'List the pictures for a MyAnimeList anime. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'myAnimeList.listAnimeRecommendations': {
		description:
			'List the recommended titles and user recommendations for a MyAnimeList anime. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'myAnimeList.listAnimeReviews': {
		description: 'List reviews for a MyAnimeList anime title. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'myAnimeList.listAnimeVideos': {
		description:
			'List the promo and episode videos for a MyAnimeList anime. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'myAnimeList.listFeatured': {
		description:
			'List MyAnimeList featured articles, 20 per page, with a cursor. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'myAnimeList.listGenreTitles': {
		description:
			'List MyAnimeList titles in a genre, theme or demographic. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'myAnimeList.listMangaCharacters': {
		description:
			'List the characters, voice actors and staff on a MyAnimeList manga. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'myAnimeList.listMangaPictures': {
		description: 'List the pictures for a MyAnimeList manga. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'myAnimeList.listMangaRecommendations': {
		description:
			'List the recommended titles and user recommendations for a MyAnimeList manga. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'myAnimeList.listMangaReviews': {
		description: 'List reviews for a MyAnimeList manga title. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'myAnimeList.listNews': {
		description:
			'List MyAnimeList news articles, 20 per page, with a cursor. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'myAnimeList.listSeasons': {
		description:
			'List every MyAnimeList season in the archive or upcoming titles. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'myAnimeList.listTop': {
		description:
			'List MyAnimeList anime or manga rankings, 50 rows per page. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'myAnimeList.listUserActivity': {
		description:
			"List a public MyAnimeList user's anime, episode or manga activity. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'myAnimeList.listUserAnimeList': {
		description: "List a MyAnimeList user's public anime list. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'myAnimeList.listUserMangaList': {
		description: "List a MyAnimeList user's public manga list. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'myAnimeList.listUserReviews': {
		description:
			'List the reviews written by a public MyAnimeList user. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'myAnimeList.search': {
		description:
			'Search MyAnimeList anime, manga, characters and people. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'myAnimeList.suggest': {
		description:
			'Get MyAnimeList autocomplete suggestions across anime, manga, characters, people and more. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'naver.checkAdultTerm': {
		description:
			'Check whether Naver treats search words as adult-only. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'naver.checkTypo': {
		description:
			'Get what Naver searches for instead when words are mistyped, such as Korean typed on an English keyboard. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'naver.getBlog': {
		description:
			"Get a Naver blog's card, its visitor counter for the last five days and its newest posts. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'naver.getPlace': {
		description: 'Get a Naver Place by id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'naver.getPlaceRank': {
		description:
			'Check where a Naver Place ranks in Naver Map for up to five keywords. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'naver.getSearchBrief': {
		description:
			'Get the top Naver blog posts, news, cafe articles, KnowledgeiN questions and web documents for a keyword. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'naver.getSearchTrend': {
		description:
			'Get how often people searched Naver for up to five keywords over time. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'naver.getShoppingCategoryTrend': {
		description:
			'Get how often Naver Shopping users clicked into a category over time. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'naver.getShoppingKeywordTrend': {
		description:
			'Get how often Naver Shopping users clicked on up to five keywords inside a category over time. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'naver.listBlogPosts': {
		description:
			'List every post of a Naver blog, newest first, page by page. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'naver.listPlaceReviews': {
		description:
			'List visitor reviews for a Naver Place, newest first. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'naver.listShoppingCategories': {
		description:
			'List the Naver Shopping categories and their ids, one level at a time. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'naver.searchBlogs': {
		description:
			'Search Naver blog posts by keyword, by relevance or newest first, 30 a page, with any ads listed apart. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'naver.searchCafes': {
		description:
			'Search Naver cafe (community forum) articles by keyword, 30 a page. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'naver.searchEncyclopedia': {
		description:
			"Search Naver's encyclopedia (지식백과) by keyword: the first 30 dictionary entries, articles and explainer videos. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'naver.searchImages': {
		description:
			'Search Naver images by keyword, with the original image and the page it is on. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'naver.searchKin': {
		description:
			'Search Naver KnowledgeiN (지식iN) questions and answers by keyword. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'naver.searchNews': {
		description: 'Search Naver News by keyword. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'naver.searchPlaces': {
		description:
			"Search Naver Map places by keyword, in Naver's own order, up to 300 places deep. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'naver.searchWeb': {
		description:
			'Get the web documents Naver shows for a keyword on its main results page. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'npm.getDownloads': {
		description:
			"Get npm downloads for a package over a period or a day range, or the whole registry's total. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'npm.getOrg': {
		description:
			'Get an npm org or scope profile, including the type npm actually stores. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'npm.getPackage': {
		description:
			"Get an npm package's latest version, every dist-tag, publisher, dependencies and last week's downloads. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'npm.getPackageDetails': {
		description: "Get an npm package's full registry document. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'npm.getPackagesDownloads': {
		description:
			'Get npm downloads for up to 128 package names in one call, one result per requested name. Cost: 1 credit per name; up to 128 names per request; max 128 credits; a name that is not found is still charged.',
		riskLevel: 'read',
	},
	'npm.getProvenance': {
		description:
			'Get the publish and SLSA provenance attestations attached to an npm version, decoded from their sigstore bundles. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'npm.getUser': {
		description: "Get an npm user's profile. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'npm.getVersion': {
		description:
			'Get one npm package version by exact version or dist-tag. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'npm.getVersionDownloads': {
		description:
			"Get last week's npm downloads for every version of a package. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'npm.listAdvisories': {
		description:
			'List the security advisories affecting an npm package version, or every version. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'npm.listDependents': {
		description:
			'List packages that depend on an npm package, 36 per page; a page past the served list is empty. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'npm.listOrgPackages': {
		description:
			'List the packages an npm org or scope can publish, 25 per page. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'npm.listRegistryChanges': {
		description:
			'List npm registry changes from a sequence cursor, with deleted-document markers. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'npm.listRegistryPackages': {
		description:
			'List npm package names in registry key order, with an opaque cursor. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'npm.listRegistryRecent': {
		description:
			'List recent npm package updates, newest first, at most 50 items. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'npm.listUserPackages': {
		description:
			'List the packages an npm user can publish, 25 per page. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'npm.listVersions': {
		description:
			"List an npm package's versions, newest first. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'npm.search': {
		description:
			"Search the npm registry by words and qualifiers, ranked by npm's search score; a page past the results is empty. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'pillar.getProfile': {
		description: 'Get a Pillar creator page by handle. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'pinterest.getPin': {
		description: 'Fetch a public Pinterest pin by URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'pinterest.getProfile': {
		description: 'Get a public Pinterest profile by username. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'pinterest.getTopic': {
		description: 'Get a Pinterest topic by ideas URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'pinterest.listBoardPins': {
		description:
			'List public pins on a Pinterest board by URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'pinterest.listProfileBoards': {
		description: 'List public boards for a Pinterest profile. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'pinterest.listProfilePins': {
		description: 'List public pins for a Pinterest profile. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'pinterest.searchPins': {
		description: 'Search public Pinterest pins by keyword. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'polymarket.getBooks': {
		description:
			"Get the order books of up to 150 Polymarket outcome tokens in one request. Cost: 1 credit per token id; up to 150 token ids per request; max 150 credits; a token id that isn't found is still charged.",
		riskLevel: 'read',
	},
	'polymarket.getEvent': {
		description: 'Get a Polymarket event and its markets. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'polymarket.getEventInsights': {
		description:
			'Get the written market context shown on a Polymarket event page. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'polymarket.getMarket': {
		description:
			"Get a Polymarket market's prices, volume, rules and resolution state. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'polymarket.getMarketResolution': {
		description:
			"Get how a Polymarket market resolved or is resolving, with the oracle's record. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'polymarket.getMarketStats': {
		description:
			"Get a Polymarket market's open interest and taker volume. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'polymarket.getMarketsBatch': {
		description:
			"Get up to 100 Polymarket markets by condition id or token id. Cost: 1 credit per market id; up to 100 market ids per request; max 100 credits; a market id that isn't found is still charged.",
		riskLevel: 'read',
	},
	'polymarket.getPerpsBook': {
		description:
			'Get the Polymarket perps order book for one instrument. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'polymarket.getPrices': {
		description:
			"Get Polymarket prices for up to 150 outcome tokens in one request. Cost: 1 credit per token id; up to 150 token ids per request; max 150 credits; a token id that isn't found is still charged.",
		riskLevel: 'read',
	},
	'polymarket.getSeries': {
		description:
			'Get one Polymarket series and, on request, its recent events. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'polymarket.getTag': {
		description:
			'Get one Polymarket topic tag, with the tags most related to it. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'polymarket.getUsEvent': {
		description:
			'Get one event on the Polymarket US exchange with its markets. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'polymarket.getUsMarket': {
		description:
			'Get one market on the Polymarket US exchange, with its order book on request. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'polymarket.getUser': {
		description:
			"Get a Polymarket user's public profile and headline statistics by wallet or username. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'polymarket.getUserStats': {
		description:
			"Get a Polymarket wallet's profit and loss, volume and biggest win. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'polymarket.listBiggestWins': {
		description:
			'List the largest winning positions on Polymarket by window and category. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'polymarket.listEventAnnotations': {
		description:
			"List the dated explanations of a Polymarket event's price moves. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'polymarket.listEventComments': {
		description:
			'List the comments and replies on a Polymarket event, newest or oldest first, with no depth limit. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'polymarket.listEvents': {
		description:
			"List Polymarket events by volume, date, tag or title, with each event's markets. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'polymarket.listLeaderboard': {
		description:
			"List Polymarket's leaderboard by profit or volume, by window and category. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'polymarket.listMarketHolders': {
		description:
			'List the largest holders of each outcome of a Polymarket market. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'polymarket.listMarketTrades': {
		description:
			'List the public trade tape of one Polymarket market, newest first. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'polymarket.listMarkets': {
		description:
			'List Polymarket markets by volume, liquidity, tag or ids, with prices and rules. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'polymarket.listMovers': {
		description:
			'List the Polymarket markets whose price moved most, with short price histories. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'polymarket.listPerpsInstruments': {
		description:
			"List Polymarket's perpetual futures instruments with leverage limits. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'polymarket.listPerpsKlines': {
		description:
			'List Polymarket perps candles for one instrument. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'polymarket.listPerpsLeaderboard': {
		description:
			'List the Polymarket perps leaderboard by profit. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'polymarket.listPerpsTickers': {
		description:
			'List Polymarket perps prices, open interest and funding. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'polymarket.listPerpsTrades': {
		description: 'List recent Polymarket perps trades. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'polymarket.listPriceHistory': {
		description:
			'List the price history of a Polymarket outcome token. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'polymarket.listSeries': {
		description:
			'List Polymarket event series such as league seasons and recurring markets. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'polymarket.listSports': {
		description:
			'List the sports and leagues Polymarket lists markets for. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'polymarket.listTags': {
		description: "List Polymarket's topic tags. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'polymarket.listTeams': {
		description:
			'List the sports teams and fighters Polymarket has markets for. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'polymarket.listTrades': {
		description:
			'List Polymarket trades across all markets or one wallet. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'polymarket.listUsEvents': {
		description:
			'List events on the separate Polymarket US exchange with their markets. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'polymarket.listUsSeries': {
		description: 'List series on the Polymarket US exchange. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'polymarket.listUserActivity': {
		description:
			"List a Polymarket wallet's trades, splits, merges and redemptions. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'polymarket.listUserPnl': {
		description:
			"List a Polymarket wallet's profit and loss over time. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'polymarket.listUserPositions': {
		description:
			"List a wallet's open, closed and redeemable Polymarket positions with profit. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'polymarket.search': {
		description:
			'Search Polymarket events, tags and profiles by keyword. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'polymarket.searchUsers': {
		description:
			'Search Polymarket users by name and get their wallet addresses. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'productHunt.getCategory': {
		description:
			'Get one Product Hunt product category with its subcategories and a cursor-paged product list. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'productHunt.getPost': {
		description: 'Get a Product Hunt post by slug. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'productHunt.getProduct': {
		description: 'Get a Product Hunt product by slug. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'productHunt.getTopic': {
		description:
			'Get one Product Hunt topic by slug: name, description and follower count. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'productHunt.getUser': {
		description: 'Get a Product Hunt user profile by username. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'productHunt.listLaunches': {
		description:
			'List Product Hunt launches for today or a chosen day, week, month or year, with scores and ranks. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'productHunt.listLeaderboard': {
		description:
			'List the Product Hunt leaderboard for today or a chosen day, week, month or year. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'productHunt.listPostComments': {
		description:
			'List Product Hunt post comments, cursor-paged, with the first 20 replies on each thread. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'productHunt.listPosts': {
		description:
			'List the current most-active public Product Hunt posts, optionally filtered by one topic slug. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'productHunt.listProductReviews': {
		description: 'List reviews for a Product Hunt product. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'productHunt.listTopicPosts': {
		description:
			'List posts of one Product Hunt topic, ordered and cursor-paged, with the total count. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'productHunt.listTopics': {
		description:
			'List Product Hunt topics, cursor-paged, with up to 100 topics per page. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'productHunt.listUserPosts': {
		description:
			"List a Product Hunt user's made, submitted or voted posts, cursor-paged. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'productHunt.search': {
		description:
			'Search Product Hunt products, users, posts, topics and categories, cursor-paged. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'query.ask': {
		description:
			"Route a natural-language social-data question to the right lookup when you do not yet know the typed tool — prefer typed tools once the operation is known. Cost: Routing is free; the nested lookup bills at that endpoint's normal credit rate; see meta.creditsCharged for the total.",
		riskLevel: 'read',
	},
	'query.search': {
		description:
			"Search several platforms live with one Boolean query, or ask a question in plain words with plainLanguage and get the posts ranked and grouped into themes. Requires an Idempotency-Key header and a maxCredits cap. Cost: The searches it runs bill at their normal credit rates; the searches and their publisher links never charge more than maxCredits; what isn't used isn't charged; with sentiment, 1 credit per 10 posts given one, on top of maxCredits; with insights, 1 credit per 10 posts given them, on top of maxCredits; with plainLanguage, 10 credits on top of maxCredits when the posts are ranked; with spoken, up to 5 credits per video transcript read, on top of maxCredits; with pages, up to 2 credits per web page read, on top of maxCredits; a page that can't be read is free; with google_news, 1 credit per 10 articles kept for their publishers' links, from what the searches leave of maxCredits; send maxTotalCredits to cap everything the request charges, the options included; see meta.creditsCharged for the total, and data.credits for what each part charged.",
		riskLevel: 'read',
	},
	'query.suggest': {
		description:
			'Write a Boolean query with AI from a plain-language description. Free.',
		riskLevel: 'read',
	},
	'query.validate': {
		description:
			'Check, explain and plan a Boolean query before searching. Free.',
		riskLevel: 'read',
	},
	'reddit.getPost': {
		description: 'Get a Reddit post by URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'reddit.getPostTranscript': {
		description:
			'Get captions transcript for a Reddit video post. Cost: 5 credits.',
		riskLevel: 'read',
	},
	'reddit.getSubreddit': {
		description:
			'Get details for a Reddit community (subreddit). Cost: 1 credit.',
		riskLevel: 'read',
	},
	'reddit.listPostComments': {
		description: 'List comments on a Reddit post by URL. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'reddit.listSubredditPosts': {
		description:
			"List a subreddit's post feed (hot/new/top, no keyword) — use reddit.subreddit.search.list to search within it by keyword. An age-restricted subreddit answers `lookupStatus: restricted` with no posts. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'reddit.search': {
		description:
			'Search Reddit posts or comments site-wide by keyword (to search one subreddit, use reddit.subreddit.search.list). Cost: 1 credit.',
		riskLevel: 'read',
	},
	'reddit.searchSubreddit': {
		description:
			'Search posts within one subreddit (not site-wide — use reddit.search.list for that). Cost: 1 credit.',
		riskLevel: 'read',
	},
	'rumble.getVideo': {
		description: 'Get metadata for a Rumble video by URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'rumble.getVideoTranscript': {
		description:
			'Get captions for a Rumble video when available. Cost: 1 credit when a transcript is found; free when captions are unavailable.',
		riskLevel: 'read',
	},
	'rumble.listChannelVideos': {
		description:
			'List videos and Shorts from a Rumble channel, a page of each at a time. Keep paging until hasMore is false to read both. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'rumble.listVideoComments': {
		description: 'List top-level comments on a Rumble video. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'rumble.search': {
		description:
			'Search Rumble for videos and Shorts by keyword. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'savedQueries.addCompetitors': {
		description:
			"Make a saved query's competitors from their names, up to 9: each a saved query of its own, linked to it (`competitorOf`), with a query built from its name, other words and accounts, and the brand's platforms, languages, schedule and caps. Sentiment is on and insights off by default, with no summary or alerts, so they cost less than the brand. Send `dryRun` first to see each query and the most it could cost a month. Their share of voice beside the brand is `savedQueries.compareStats`. Free to make;",
		riskLevel: 'destructive',
	},
	'savedQueries.addMatchNote': {
		description:
			'Add an internal note to one match, by mention.key: plain text up to 1,000 characters, seen only in the workspace, at most 100 a match. Free.',
		riskLevel: 'write',
	},
	'savedQueries.compareStats': {
		description:
			"Share of voice: 2 to 10 saved queries' posts over the same UTC days, each as a share of their sum, overall and per day. Free; nothing is searched.",
		riskLevel: 'read',
	},
	'savedQueries.create': {
		description:
			'Create a Boolean query that runs on a schedule and stores the posts it matches. Starts recurring runs that spend credits, up to maxCreditsPerRun each.',
		riskLevel: 'destructive',
	},
	'savedQueries.delete': {
		description:
			'Delete a saved query permanently, along with its matches and runs.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'savedQueries.get': {
		description: 'Get a saved query by id.',
		riskLevel: 'read',
	},
	'savedQueries.getCheck': {
		description:
			"What checking a saved query's kept posts now would judge and cost: the posts lacking the sentiment or insights it has on, about 1 credit per 10 posts per option, and the room left under its monthly cap. Also its latest check, with posts done and credits charged. Free.",
		riskLevel: 'read',
	},
	'savedQueries.getLookBack': {
		description:
			"Read a saved query's past posts: the look-back waiting for its next run, and how far the last run that loaded one reached on each platform (such as X 30 days, Reddit 12 of 30 days). Free.",
		riskLevel: 'read',
	},
	'savedQueries.getPdfReport': {
		description:
			"Get a saved query's scheduled PDF report: whether it's sent weekly or monthly, when next, and how many recipients and channels get it (those that get the summary). Free.",
		riskLevel: 'read',
	},
	'savedQueries.getStats': {
		description:
			"A saved query's numbers over its stored matches: posts and stories per UTC day and platform, each platform's posts, and the accounts and sites heard from most. Free; nothing is searched.",
		riskLevel: 'read',
	},
	'savedQueries.list': {
		description: "List the workspace's saved queries, newest first.",
		riskLevel: 'read',
	},
	'savedQueries.listChannels': {
		description:
			"List the Slack and Teams channels a saved query's summary and alerts are posted to, up to 5, with what each gets and how its posts are going. Webhook URLs are shown masked. Free.",
		riskLevel: 'read',
	},
	'savedQueries.listExclusions': {
		description:
			"List a saved query's exclude list: the authors, linked sites, communities and keywords its runs leave out before anything is judged or kept. Free.",
		riskLevel: 'read',
	},
	'savedQueries.listMatchNotes': {
		description:
			"Read one match's status, assignee, internal notes (oldest first) and what teammates did to it (newest first, the last 50), by mention.key. Free.",
		riskLevel: 'read',
	},
	'savedQueries.listMatches': {
		description: 'List the posts a saved query matched, newest first.',
		riskLevel: 'read',
	},
	'savedQueries.listMembers': {
		description:
			"List the workspace's members a saved query's posts can be assigned to, by user id and name, up to 500: send an id as assignee to `savedQueries.updateMatchWorkflow`, or filter matches by it. No email addresses. Free.",
		riskLevel: 'read',
	},
	'savedQueries.listRecipients': {
		description:
			"List the email addresses a saved query's summary and alerts go to, up to 10, with what each gets and whether it's confirmed, waiting for confirmation or unsubscribed. Free.",
		riskLevel: 'read',
	},
	'savedQueries.listReviewPages': {
		description:
			"List the review pages a saved query follows (Trustpilot, G2, App Store, Google Play, Tripadvisor, Yelp, Steam, Product Hunt): each page's site, the id its reviews are read by, its name, the newest review kept and whether the last read worked. Free.",
		riskLevel: 'read',
	},
	'savedQueries.listRuns': {
		description: "List a saved query's latest runs, newest first.",
		riskLevel: 'read',
	},
	'savedQueries.listSources': {
		description:
			"Where a saved query's kept matches come from: the accounts (YouTube channels included) and the communities (subreddits, groups) with the most matches, and how many of each were judged not to fit its brief. Free; nothing is searched.",
		riskLevel: 'read',
	},
	'savedQueries.run': {
		description:
			"Run a saved query now, outside its schedule. The run is one search and charges up to the query's maxCreditsPerRun, as `query.search` does; its matches appear in the query's matches once it finishes. Spends credits.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'savedQueries.setPdfReport': {
		description:
			"Turn a saved query's scheduled PDF report on (weekly, on Mondays, of the last 7 days; or monthly, on the 1st, of the last 30 days) or off. Each report is a branded PDF of the topic's report, sent as a link that works for 30 days to the confirmed recipients and channels that get the summary. Free. A report goes to every confirmed recipient and channel.",
		riskLevel: 'destructive',
	},
	'savedQueries.startCheck': {
		description:
			"Give a saved query's kept posts the sentiment and insights it has on but they lack, newest first, up to 2,000 posts a check, in batches. Each batch is charged when it's kept, about 1 credit per 10 posts per option for the posts that gained one, as a run's sentiment and insights are, within the monthly cap. Answers at once with the check, still running; follow it with `savedQueries.getCheck`, and stop it with `savedQueries.stopCheck`. Never replaces a judgement a post already has, and never charges for one it has;",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'savedQueries.startLookBack': {
		description:
			"Load a saved query's past posts: its next run searches 7 or 30 days back, or a background import reads 90 or 365, paging deeper than a usual run, and keeps posts with the dates they were posted. A run starts now when it can. The run is charged as any run is, up to the look-back's own maxCredits and within the monthly cap. Asking is free. Spends credits.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'savedQueries.stopCheck': {
		description:
			"Stop a saved query's running check. The batches it has kept stay, and stay charged; it stops once the batch it's judging ends, and that batch isn't kept or charged. Answers the check, or the latest one when none was running. Free.",
		riskLevel: 'write',
	},
	'savedQueries.stopLookBack': {
		description:
			"Stop a saved query's running history import (90 days or 12 months of past posts). A pass already going finishes and is charged for what it read; no more start. Answers its newest import, stopped, or as it was when none was running. Free.",
		riskLevel: 'write',
	},
	'savedQueries.update': {
		description:
			'Change any field of a saved query, including its query, schedule and status. Can raise what each run costs or restart paused runs.',
		riskLevel: 'destructive',
	},
	'savedQueries.updateChannels': {
		description:
			"Add, change or remove the Slack and Teams channels a saved query's summary and alerts are posted to, by incoming-webhook URL, up to 5. Only Slack's and Teams' own webhook URLs are taken. A channel is turned off after 5 failed posts in a row; turn it back on with `enabled: true`. Free. Changes which Slack or Teams channels get posts.",
		riskLevel: 'destructive',
	},
	'savedQueries.updateExclusions': {
		description:
			"Add or remove entries on a saved query's exclude list, up to 5,000 each a call and 50,000 on the list. From its next run, posts it names are left out before they're judged or kept, so they cost nothing beyond the search. Free.",
		riskLevel: 'write',
	},
	'savedQueries.updateMatchWorkflow': {
		description:
			"Assign some of a saved query's matches to a workspace member (or no one), give them a status (open, in_progress or done), or both, by mention.key, up to 100 a call. Each change is recorded on the match's activity, and a member assigned posts by someone else gets one email for the change. Free. Assigning a match emails the member.",
		riskLevel: 'destructive',
	},
	'savedQueries.updateRecipients': {
		description:
			"Add, change or remove the email addresses a saved query's summary and alerts go to, up to 10. A workspace member's verified address starts at once; any other is sent one confirmation email and gets nothing else until it confirms. At most one alert email a window, never one per post, and every email has a one-click unsubscribe. Free. Sends a confirmation email to each new address outside the workspace.",
		riskLevel: 'destructive',
	},
	'savedQueries.updateReviewPages': {
		description:
			"Follow review pages by URL, or stop following them by id, up to 20 a saved query. Each run then reads each page's new reviews (the first run looks back 30 days, at most 50 reviews a page) and keeps them as matches with their rating, charged at each review endpoint's price on top of the run's maxCredits and within its monthly cap. Managing them is free. Each followed page adds to what every run costs.",
		riskLevel: 'destructive',
	},
	'sephora.getBrandProducts': {
		description: "List a Sephora brand's products. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'sephora.getCategory': {
		description: 'Get a Sephora category. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'sephora.getCategoryProducts': {
		description: 'List products in a Sephora category. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'sephora.getProduct': {
		description: 'Get a Sephora product by id or URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'sephora.getProductQuestions': {
		description:
			'List shopper questions about a Sephora product with their answers. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'sephora.getProductReviews': {
		description: 'List reviews for a Sephora product. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'sephora.getSearchSuggestions': {
		description:
			'List the searches, categories and products Sephora suggests for partly typed text. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'sephora.getStore': {
		description:
			"Get a Sephora store's address, coordinates, opening hours and services. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'sephora.listBrands': {
		description: 'List every brand Sephora sells. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'sephora.listCategories': {
		description:
			"List Sephora's top-level product categories and their subcategories, with product counts. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'sephora.listStores': {
		description:
			'List Sephora stores in the United States and Canada, by country or state. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'sephora.search': {
		description: 'Search Sephora products by keyword. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'shopify.getArticle': {
		description:
			'Get one Shopify article by handle, with its comments. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'shopify.getCollection': {
		description:
			'Get one Shopify collection with its filter facets and counts. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'shopify.getPage': {
		description: 'Get one Shopify page by handle. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'shopify.getProduct': {
		description: 'Get a Shopify product by handle. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'shopify.getProductMetafields': {
		description:
			'Get merchant-exposed metafields for one Shopify product. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'shopify.getProductReviewSummary': {
		description:
			"Get a Shopify product's review summary and star distribution. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'shopify.getProductsBatch': {
		description:
			'Get up to 25 Shopify products by handle in one call. Cost: 1 credit per product handle; up to 25 handles per request; max 25 credits; a handle the store does not know is still charged.',
		riskLevel: 'read',
	},
	'shopify.getStore': {
		description:
			"Get a Shopify store's identity, brand, market, payment settings, policy summary and agent-commerce capabilities. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'shopify.getStoreMenu': {
		description:
			"Get one of a Shopify store's navigation menus, including nested items. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'shopify.getStorePolicies': {
		description:
			"Get a Shopify store's privacy, refund, shipping, terms, subscription, contact and legal policies with their full text. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'shopify.listArticles': {
		description: 'List articles in a Shopify blog. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'shopify.listBlogs': {
		description: "List a Shopify store's blogs. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'shopify.listCollectionProducts': {
		description: 'List products in a Shopify collection. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'shopify.listCollections': {
		description: "List a Shopify store's collections. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'shopify.listPages': {
		description: "List a Shopify store's pages. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'shopify.listProductAvailability': {
		description:
			'List per-variant pickup availability and location for one Shopify product. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'shopify.listProductRecommendations': {
		description:
			'Get the products a Shopify store recommends beside one product, related or complementary. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'shopify.listProductReviews': {
		description:
			"List a Shopify product's reviews, ratings and review media the store publishes. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'shopify.listProducts': {
		description: "List a Shopify store's products. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'shopify.listStoreLocations': {
		description: "List a Shopify store's physical locations. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'shopify.listStoreRedirects': {
		description: "List a Shopify store's URL redirect table. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'shopify.listStoreReviews': {
		description:
			"List a Shopify store's store-wide reviews, ratings and review media the store publishes. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'shopify.listStoreSitemap': {
		description:
			"Get a Shopify store's sitemap index or one typed child sitemap, with last-modified dates and image metadata. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'shopify.search': {
		description:
			"Search a Shopify store's products, articles and pages, with the store's facets and result count. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'shopify.suggestSearch': {
		description:
			"Get a Shopify store's search suggestions across products, collections, pages, articles and queries. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'snapchat.getProfile': {
		description: 'Get a public Snapchat profile by handle. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'snapchat.getSpotlight': {
		description: 'Get a Snapchat Spotlight video by URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'snapchat.listSpotlightComments': {
		description:
			'List top-level comments on a Snapchat Spotlight video. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'soundCloud.getProfile': {
		description: 'Get a SoundCloud profile by handle. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'soundCloud.getTrack': {
		description: 'Get a SoundCloud track by URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'soundCloud.listProfileTracks': {
		description:
			"List a SoundCloud profile's tracks, newest first. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'spotify.getAlbum': {
		description: 'Get a Spotify album by id or album URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'spotify.getArtist': {
		description: 'Get a Spotify artist by id or profile URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'spotify.getPlaylist': {
		description:
			'Get a Spotify playlist and its tracks by id or playlist URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'spotify.getPodcast': {
		description: 'Get a Spotify podcast by id or podcast URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'spotify.getTrack': {
		description: 'Get a Spotify track by id or track URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'spotify.listPodcastEpisodes': {
		description:
			"List a Spotify podcast's episodes by id or podcast URL. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'spotify.search': {
		description:
			'Search Spotify for tracks, artists, albums, playlists, podcasts, episodes and audiobooks. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'stackOverflow.getPostCitation': {
		description:
			'Get a BibTeX, AMS and text citation for a Stack Overflow question or answer. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'stackOverflow.getPostsComments': {
		description:
			'Get the comments on up to 100 Stack Overflow questions and answers in one call. Cost: 1 credit per post id; up to 100 ids per request; max 100 credits; an id that is not a post is still charged.',
		riskLevel: 'read',
	},
	'stackOverflow.getQuestion': {
		description:
			'Get a Stack Overflow question by id, optionally with its answers and comments. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'stackOverflow.getQuestionsBatch': {
		description:
			'Get up to 100 Stack Overflow questions in one call, by id. Cost: 1 credit per question id; up to 100 ids per request; max 100 credits; an id that is not a question is still charged.',
		riskLevel: 'read',
	},
	'stackOverflow.getTag': {
		description: 'Get a Stack Overflow tag by name. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'stackOverflow.getUser': {
		description: "Get a Stack Overflow user's profile. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'stackOverflow.getUsersBatch': {
		description:
			'Get up to 100 Stack Overflow users in one call, by id. Cost: 1 credit per user id; up to 100 ids per request; max 100 credits; an id that is not a user is still charged.',
		riskLevel: 'read',
	},
	'stackOverflow.listPostComments': {
		description:
			'List every comment on a Stack Overflow question or answer. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'stackOverflow.listPostRevisions': {
		description:
			'List the versions of a Stack Overflow post, with the text before and after each edit. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'stackOverflow.listPostTimeline': {
		description:
			'List the activity timeline of a Stack Overflow post. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'stackOverflow.listQuestionAnswers': {
		description:
			'List the answers to a Stack Overflow question by votes, activity or time. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'stackOverflow.listQuestions': {
		description:
			'List Stack Overflow questions by tag, time range, votes or activity, or the questions related to or linking to one. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'stackOverflow.listSites': {
		description:
			'List the sites of the Stack Exchange network and the name each takes in the `site` parameter. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'stackOverflow.listTags': {
		description:
			'List Stack Overflow tags by popularity, activity or name, with question counts. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'stackOverflow.listUserAnswers': {
		description:
			'List the answers a Stack Overflow user has given, by activity, votes or time. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'stackOverflow.listUserBadges': {
		description:
			'List the badges a Stack Overflow user has earned. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'stackOverflow.listUserComments': {
		description:
			'List the comments a Stack Overflow user has written, by time or votes. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'stackOverflow.listUserQuestions': {
		description:
			'List the questions a Stack Overflow user has asked, by activity, votes or time. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'stackOverflow.listUserReputation': {
		description:
			"List the changes to a Stack Overflow user's reputation, newest first. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'stackOverflow.listUserTags': {
		description:
			'List the tags a Stack Overflow user posts under, with question and answer counts and scores. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'stackOverflow.searchQuestions': {
		description:
			'Search Stack Overflow questions and answers by words, title, body, tag, author or answer count, with snippets. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'stackOverflow.searchTitles': {
		description:
			'Search Stack Overflow questions whose title is closest to a title. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'stackOverflow.searchUsers': {
		description:
			'Search Stack Overflow users by name, reputation or when they joined. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'stanStore.getAvailability': {
		description:
			'Get free meeting slots or upcoming webinar sessions with seats for one Stan Store product. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'stanStore.getCreator': {
		description:
			"Get a Stan Store creator's profile, socials, payment methods, sections and every listed product. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'stanStore.getProduct': {
		description:
			'Get a Stan Store product by creator handle and slug. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'stanStore.listCreators': {
		description:
			'List Stan Store creators with a cursor, filtered by handle prefix or by whether they have products. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'stanStore.listProducts': {
		description:
			'List the products a Stan Store creator shows on the store page, in store order, with description links and images. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'steam.browseApps': {
		description:
			'List the whole Steam catalogue page by page, filtered by type, tags, price, review score and release date. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'steam.getApp': {
		description: "Get a Steam app's store details by app id. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'steam.getAppAchievements': {
		description:
			"List a Steam app's achievements with the share of players who earned each. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'steam.getAppCommunity': {
		description:
			'Get the players in game and in chat on a Steam community hub. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'steam.getAppNews': {
		description:
			"List a Steam app's news and announcements, newest first. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'steam.getAppPlayers': {
		description:
			'Get how many players a Steam app has right now. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'steam.getAppReviews': {
		description:
			'List the user reviews of a Steam app, filtered by language, sentiment, playtime and date. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'steam.getAppReviewsHistogram': {
		description:
			'Get how many positive and negative reviews a Steam app received each month or week. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'steam.getAppReviewsSummary': {
		description:
			"Get the review totals and Steam's score label for a Steam app. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'steam.getAppsBatch': {
		description:
			'Get up to 100 Steam apps in one call, as short records or full ones. Cost: 1 credit per app id; up to 100 app ids per request; max 100 credits; an id Steam does not know is still charged.',
		riskLevel: 'read',
	},
	'steam.getCharts': {
		description:
			"List Steam's most played, daily peak and weekly top sellers charts. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'steam.getFeatured': {
		description:
			'Get the specials, upcoming games, top sellers and new releases on the Steam store front page. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'steam.getGroup': {
		description:
			"Get a Steam group's name, description and members online. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'steam.getHardwareSurvey': {
		description:
			'Get the monthly Steam Hardware and Software Survey. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'steam.getMarketItemPrice': {
		description:
			'Get the lowest price and daily volume of a Steam Community Market item. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'steam.listTags': {
		description:
			"List Steam's store tags with their ids, or the most popular ones. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'steam.searchApps': {
		description:
			'Search the Steam store by keyword and filters. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'steam.searchMarketItems': {
		description:
			'Search items on the Steam Community Market with their lowest price. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'steam.suggestApps': {
		description:
			'Get the best matches the Steam search box shows for a few words. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'substack.getNote': {
		description: 'Get a Substack note by id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'substack.getPost': {
		description:
			'Get a Substack post by id or URL, with the full free body or paid preview. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'substack.getProfile': {
		description:
			"Get a Substack reader's public profile and subscriptions. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'substack.getPublication': {
		description:
			'Get Substack publication metadata, plans, audience bands and sections. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'substack.getPublicationFeed': {
		description:
			"Get a Substack publication's feed with its newest items. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'substack.listCategories': {
		description:
			'List Substack categories with their subcategories and the recommended view. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'substack.listCategoryPublications': {
		description:
			'List one page of a Substack category leaderboard. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'substack.listDirectory': {
		description:
			'List Substack publication subdomains, one directory file at a time, cursor paged. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'substack.listExploreNotes': {
		description:
			'List the public Substack explore feed of notes and posts. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'substack.listNoteReplies': {
		description:
			'List the reply branches and comments of a Substack note. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'substack.listNoteRestacks': {
		description:
			'List the notes that restacked a Substack note. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'substack.listPostComments': {
		description:
			'Get the whole nested comment tree of a Substack post. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'substack.listPostReactors': {
		description:
			'List the people who reacted to a Substack post. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'substack.listPostRestackers': {
		description:
			'List the people who restacked a Substack post. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'substack.listProfileNotes': {
		description:
			"List a Substack reader's public Notes and replies. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'substack.listProfilePosts': {
		description: 'List the posts a Substack reader published. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'substack.listProfileSubscriptions': {
		description:
			'List the publications a Substack reader shows publicly. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'substack.listPublicationPostBodies': {
		description:
			'List Substack posts with their full free bodies. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'substack.listPublicationPostIndex': {
		description:
			'List every post URL in a Substack publication sitemap. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'substack.listPublicationPosts': {
		description:
			'List the posts in a Substack publication archive. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'substack.listPublicationRecommendations': {
		description:
			'List the publications a Substack publication recommends. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'substack.searchPodcasts': {
		description: 'Search Substack podcast shows. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'substack.searchProfiles': {
		description: 'Search Substack profiles by text. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'substack.searchPublicationPosts': {
		description:
			'Search the posts inside a Substack publication. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'substack.searchPublications': {
		description:
			'Search Substack publications and their metadata. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'substack.searchTop': {
		description:
			'Search Substack posts, notes and profiles, cursor paged. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'telegram.getChannel': {
		description:
			'Get metadata for a public Telegram channel or group by username. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'telegram.getChannelPost': {
		description:
			'Get a single public post from a Telegram channel by handle and post ID. Groups are not supported. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'telegram.getChannelPosts': {
		description:
			'List recent posts from a public Telegram channel. Groups are not supported. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'threads.getPost': {
		description: 'Get a single Threads post by URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'threads.getProfile': {
		description:
			'Get a Threads profile for a creator or account. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'threads.getProfilePosts': {
		description: 'List posts from a Threads profile by handle. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'threads.search': {
		description: 'Search Threads posts by keyword. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'threads.searchUsers': {
		description: 'Search Threads users by keyword. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tiktok.getAdLibraryAd': {
		description:
			'Get a single TikTok Ad Library or Top Ads creative by ad id or public ad URL. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'tiktok.getLiveInfo': {
		description:
			'Get current room details and engagement counts for a TikTok live broadcast. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tiktok.getProduct': {
		description:
			'Get details for a TikTok Shop product by product id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tiktok.getProductReviews': {
		description:
			'List buyer reviews for a TikTok Shop product by product id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tiktok.getProfile': {
		description: 'Get a TikTok profile by handle. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tiktok.getProfileAudience': {
		description:
			'Get audience location demographics for a TikTok profile by handle. Cost: 30 credits.',
		riskLevel: 'read',
	},
	'tiktok.getProfileEngagement': {
		description: 'Get TikTok profile engagement audit. Cost: 5 credits.',
		riskLevel: 'read',
	},
	'tiktok.getProfileFollowers': {
		description:
			'List followers of a TikTok profile by handle. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tiktok.getProfileFollowing': {
		description:
			'List accounts followed by a TikTok profile by handle. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tiktok.getProfileLive': {
		description:
			'Check whether a TikTok creator is currently live by handle. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tiktok.getProfileRegion': {
		description:
			'Get the region code reported for a TikTok profile by handle. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tiktok.getProfileShowcaseProducts': {
		description:
			"List products featured on a creator's TikTok showcase by handle. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'tiktok.getProfileVideos': {
		description:
			'List videos from a TikTok profile by handle. Cost: 1 credit; +2 credits per hosted file (hostMedia), max 24 files; max 49 credits.',
		riskLevel: 'read',
	},
	'tiktok.getSong': {
		description:
			'Get details for a TikTok song or sound by id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tiktok.getVideo': {
		description:
			'Get a single TikTok video by URL. Cost: 1 credit; +10 credits for downloadMedia; max 11 credits.',
		riskLevel: 'read',
	},
	'tiktok.getVideoCommentReplies': {
		description: 'List replies to a TikTok video comment. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tiktok.getVideoComments': {
		description: 'List comments on a TikTok video by URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tiktok.getVideoDownload': {
		description:
			'Download TikTok video or photo post media. Cost: 11 credits when media is downloaded; 1 credit when the post is not found or has no downloadable media.',
		riskLevel: 'read',
	},
	'tiktok.getVideoTranscript': {
		description:
			'Get the spoken transcript for a TikTok video by URL. Cost: 5 credits; +10 credits when AI transcribes the audio (useAiFallback); +10 credits per started minute of AI transcript, replacing the flat +10 (allowLongTranscription); max 605 credits; 5 credits for transcript_target_not_video (HTTP 400).',
		riskLevel: 'read',
	},
	'tiktok.listCollectionVideos': {
		description:
			'List videos in a public TikTok collection by URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tiktok.listMusicVideos': {
		description:
			'List TikTok videos that use a specific music clip. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tiktok.listShopProducts': {
		description:
			'List products in a TikTok Shop store by shop id or URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tiktok.listTrendingFeed': {
		description:
			'List currently trending TikTok posts for a region. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'tiktok.searchAdLibraryAds': {
		description:
			'Search the public TikTok Ads Library by keyword or advertiser name. Narrow it by country, last-shown dates, format, status, target age and gender, and unique reach. Pass `sortBy=last-shown` for the most recently shown ads first. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'tiktok.searchHashtags': {
		description:
			'Search TikTok videos by hashtag (not free-text keyword — use tiktok.search.videos.list for that). Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tiktok.searchLive': {
		description:
			"Search TikTok live streams by keyword, with each stream's current viewers and likes so far; optionally only streams under a viewer or like ceiling. Cost: 2 credits.",
		riskLevel: 'read',
	},
	'tiktok.searchShopProducts': {
		description: 'Search products in TikTok Shop by keyword. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tiktok.searchSuggestions': {
		description: 'Get TikTok search suggestions by query. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tiktok.searchTop': {
		description:
			'Search TikTok Top results by keyword (not videos-only — use tiktok.search.videos.list for that). Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tiktok.searchUsers': {
		description: 'Search TikTok users by keyword. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tiktok.searchVideos': {
		description:
			'Search TikTok videos by free-text keyword (not hashtag — use tiktok.search.hashtag.list for that). With a region and a date filter or date sort, results combine the newest matching posts worldwide with posts found from that region. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tripadvisor.getAttraction': {
		description: 'Get a Tripadvisor attraction by location id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tripadvisor.getCruiseShip': {
		description:
			'Get a Tripadvisor cruise ship by location id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tripadvisor.getHotel': {
		description: 'Get a Tripadvisor hotel by location id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tripadvisor.getPlace': {
		description:
			'Get a Tripadvisor hotel, restaurant or attraction by URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tripadvisor.getRestaurant': {
		description: 'Get a Tripadvisor restaurant by location id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tripadvisor.listAttractionReviews': {
		description:
			'List reviews of a Tripadvisor attraction, newest first. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tripadvisor.listAttractionTypes': {
		description:
			'List the kinds of attractions and experiences in a Tripadvisor city or region, with how many of each there are. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tripadvisor.listAttractions': {
		description:
			'List attractions and things to do in a Tripadvisor city or region. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tripadvisor.listCruiseShipReviews': {
		description:
			'List reviews of a Tripadvisor cruise ship, newest first. Past the first page the text is a snippet, as the site shows it. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tripadvisor.listHotelReviews': {
		description:
			'List reviews of a Tripadvisor hotel, newest first. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tripadvisor.listHotels': {
		description: 'List hotels in a Tripadvisor city or region. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tripadvisor.listPlaceReviews': {
		description:
			'List reviews of a Tripadvisor hotel, restaurant or attraction, newest first. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tripadvisor.listRestaurantReviews': {
		description:
			'List reviews of a Tripadvisor restaurant, newest first. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tripadvisor.listRestaurants': {
		description:
			'List restaurants in a Tripadvisor city or region. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tripadvisor.search': {
		description:
			'Search Tripadvisor for cities, hotels, restaurants and attractions by name. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'tripadvisor.searchCruises': {
		description: 'Search Tripadvisor cruises to a destination. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'trustpilot.getBusiness': {
		description:
			"Get a business's Trustpilot profile by domain. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'trustpilot.listBusinessReviews': {
		description: "List a business's Trustpilot reviews. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'trustpilot.searchBusinesses': {
		description:
			'Search Trustpilot for businesses by name or keyword. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'truthSocial.getPost': {
		description: 'Get a Truth Social post by URL. Cost: 2 credits.',
		riskLevel: 'read',
	},
	'truthSocial.getProfile': {
		description:
			'Get a Truth Social profile by handle or account id. Cost: 2 credits.',
		riskLevel: 'read',
	},
	'truthSocial.getProfilePosts': {
		description:
			'List posts from a Truth Social profile by handle or account id. Cost: 2 credits; +2 credits for includeReplies; max 4 credits.',
		riskLevel: 'read',
	},
	'twitch.getClip': {
		description:
			'Get metadata and playback URLs for a Twitch clip by URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'twitch.getClipTranscript': {
		description: 'Get the transcript for a Twitch clip by URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'twitch.getProfile': {
		description:
			'Get a Twitch profile for a channel by handle. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'twitch.getProfileSchedule': {
		description:
			'Get the stream schedule for a Twitch channel by handle. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'twitch.listProfileVideos': {
		description: 'List videos from a Twitch channel by handle. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'twitter.getCommunity': {
		description:
			'Get details for an X community by community id or URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'twitter.getCommunityTweets': {
		description:
			'List tweets from an X community by community id or URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'twitter.getFriendship': {
		description:
			'Check whether one X account follows another, by handles or numeric user ids. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'twitter.getList': {
		description: 'Get an X list by URL or id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'twitter.getProfile': {
		description:
			'Get an X (Twitter) profile by handle or numeric user id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'twitter.getProfileAbout': {
		description:
			'Get X account transparency details (location, verification, username history) by handle or numeric user id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'twitter.getProfileTweets': {
		description:
			'List tweets from an X profile by handle or numeric user id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'twitter.getProfilesBatch': {
		description:
			'Get up to 50 X profiles in one request by handles and/or numeric user ids. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'twitter.getSpace': {
		description: 'Get an X Space (audio room) by URL or id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'twitter.getSpaceStream': {
		description:
			'Get the HLS audio stream URL for an X Space by URL or id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'twitter.getTweet': {
		description:
			'Get a single tweet by permalink or numeric id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'twitter.getTweetTranscript': {
		description:
			'Get the transcript for a video tweet by URL. Cost: 5 credits; +10 credits per started minute of transcribed video, up to 60 minutes (allowLongTranscription); max 605 credits.',
		riskLevel: 'read',
	},
	'twitter.getTweetsBatch': {
		description:
			'Get up to 200 tweets in one request by ids or permalinks. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'twitter.listCommunityMembers': {
		description:
			'List members of an X community by community URL or id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'twitter.listListFollowers': {
		description:
			'List accounts following (subscribed to) an X list, by list URL or id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'twitter.listListMembers': {
		description:
			'List member accounts of an X list, by list URL or id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'twitter.listListTweets': {
		description:
			'List recent tweets from members of an X list, by list URL or id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'twitter.listProfileFollowerIds': {
		description:
			'List numeric user ids of accounts following an X profile. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'twitter.listProfileFollowers': {
		description:
			'List accounts following an X profile by handle or numeric user id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'twitter.listProfileFollowing': {
		description:
			'List accounts an X profile follows by handle or numeric user id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'twitter.listProfileFollowingIds': {
		description:
			'List numeric user ids of accounts an X profile follows. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'twitter.listProfileMedia': {
		description:
			"List an X profile's photo or video tweets by handle or numeric user id. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'twitter.listProfileSubscriptions': {
		description:
			'List creator accounts an X profile subscribes to, by handle or numeric user id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'twitter.listProfileVerifiedFollowers': {
		description:
			'List verified accounts following an X profile by handle or numeric user id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'twitter.listTweetQuotes': {
		description:
			'List tweets that quote a tweet, by permalink or id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'twitter.listTweetReplies': {
		description: 'List replies to a tweet by URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'twitter.listTweetRetweeters': {
		description:
			'List accounts that retweeted a tweet, by permalink or id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'twitter.search': {
		description: 'Search X posts or people by query. Cost: 2 credits.',
		riskLevel: 'read',
	},
	'twitter.searchCommunities': {
		description: 'Search X communities by keyword. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'twitter.searchHashtags': {
		description:
			'Search X posts by hashtag (not free-text keyword — use twitter.search.list for that). Cost: 2 credits.',
		riskLevel: 'read',
	},
	'vimeo.browseVideos': {
		description:
			'List videos from a Vimeo user or tag with sorting and deep paging. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'vimeo.getChannel': {
		description: 'Get a Vimeo channel. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'vimeo.getGroup': {
		description: 'Get a Vimeo group. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'vimeo.getOnDemand': {
		description: 'Get a Vimeo On Demand title by slug. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'vimeo.getShowcase': {
		description: 'Get a Vimeo showcase. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'vimeo.getUser': {
		description: 'Get a Vimeo user profile. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'vimeo.getVideo': {
		description: 'Get a Vimeo video by id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'vimeo.getVideoCaptions': {
		description:
			"Get a Vimeo video's caption and subtitle tracks, their parsed WebVTT cues and the player's public metadata. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'vimeo.getVideoEmbed': {
		description:
			"Get a Vimeo video's embed markup; restricted when embedding is off. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'vimeo.listCategories': {
		description:
			"List Vimeo's categories with their counts and subcategories. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'vimeo.listChannelSubscribers': {
		description: 'List the subscribers of a Vimeo channel. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'vimeo.listChannelVideos': {
		description: "List a Vimeo channel's videos. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'vimeo.listGroupMembers': {
		description: "List a Vimeo group's members. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'vimeo.listGroupVideos': {
		description: "List a Vimeo group's videos. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'vimeo.listShowcaseVideos': {
		description:
			"List a Vimeo showcase's videos, with play counts on every row where available. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'vimeo.listTagVideos': {
		description: 'List the videos carrying a Vimeo tag. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'vimeo.listUserAppearances': {
		description: 'List the videos a Vimeo user appears in. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'vimeo.listUserChannels': {
		description: 'List the channels a Vimeo user belongs to. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'vimeo.listUserFollowers': {
		description: "List a Vimeo user's followers. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'vimeo.listUserFollowing': {
		description: 'List the accounts a Vimeo user follows. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'vimeo.listUserGroups': {
		description: 'List the groups a Vimeo user belongs to. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'vimeo.listUserLikes': {
		description:
			'List the videos a Vimeo user liked, with the like time when known. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'vimeo.listUserShowcases': {
		description: "List a Vimeo user's showcases. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'vimeo.listUserVideos': {
		description:
			"List a Vimeo user's videos in the requested order. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'vimeo.listVideoComments': {
		description:
			"List a Vimeo video's comments with their authors and reply counts. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'vimeo.listVideoCredits': {
		description: "List a Vimeo video's credits. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'vimeo.listVideoLikes': {
		description: 'List the users who liked a Vimeo video. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'vimeo.searchChannels': {
		description: 'Search Vimeo channels by term. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'vimeo.searchGroups': {
		description: 'Search Vimeo groups by term. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'vimeo.searchUsers': {
		description: 'Search Vimeo users by term. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'vimeo.searchVideos': {
		description: 'Search Vimeo videos by keyword. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'walmart.getCategoryProducts': {
		description: 'List products in a Walmart category. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'walmart.getProduct': {
		description: 'Get a Walmart product by id or URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'walmart.getProductReviews': {
		description: 'List reviews for a Walmart product. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'walmart.search': {
		description: 'Search Walmart products by keyword. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'web.ask': {
		description:
			'Ask a natural-language question about a specific web page and get an LLM-generated answer. Cost: 1 credit; +24 credits for maxCredits; max 25 credits.',
		riskLevel: 'read',
	},
	'web.auditSeo': {
		description:
			"Check a web page's on-page SEO metadata and structure. Cost: 1 credit; +24 credits for maxCredits; max 25 credits; you're only charged for what's returned.",
		riskLevel: 'read',
	},
	'web.captureNetwork': {
		description:
			"Load a web page and return the JSON and other responses its own scripts fetch while it loads. Cost: 1 credit; +24 credits for maxCredits; max 25 credits; you're only charged for what's returned.",
		riskLevel: 'read',
	},
	'web.crawl': {
		description:
			'Crawl a small set of web pages synchronously. Cost: 1 credit per URL; up to 5 URLs per request; up to 25 credits per URL with maxCredits, charged for the data used.',
		riskLevel: 'read',
	},
	'web.extract': {
		description:
			'Extract structured fields from a web page using a CSS selector schema. Cost: 2 credits; +23 credits for maxCredits; max 25 credits.',
		riskLevel: 'read',
	},
	'web.getHtml': {
		description:
			'Fetch cleaned HTML for a web page URL. Cost: 1 credit; +24 credits for maxCredits; max 25 credits.',
		riskLevel: 'read',
	},
	'web.getMarkdown': {
		description:
			'Convert a web page URL into clean markdown. Cost: 1 credit; +24 credits for maxCredits; max 25 credits.',
		riskLevel: 'read',
	},
	'web.getScreenshot': {
		description:
			'Capture a screenshot of a public web page URL as a hosted image artifact. Cost: 1 credit; +1 credit for region; max 2 credits; free when the page blocks the capture (restricted).',
		riskLevel: 'read',
	},
	'web.map': {
		description:
			"List a website's URLs from its sitemaps, or from the page's own links when it has none. Cost: 1 credit; +24 credits for maxCredits; max 25 credits; you're only charged for what's returned.",
		riskLevel: 'read',
	},
	'web.search': {
		description:
			'Search the public web and return ranked organic results with snippets. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'webhookDeliveries.redeliver': {
		description:
			'Manually redeliver a previous webhook delivery attempt. The receiver gets the event a second time.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'webhookEndpoints.create': {
		description:
			'Create a webhook endpoint to receive signed monitor deliveries. The signing secret in the answer is shown only this once.',
		riskLevel: 'destructive',
	},
	'webhookEndpoints.delete': {
		description: 'Delete a webhook endpoint permanently.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'webhookEndpoints.get': {
		description: 'Get a webhook endpoint by id.',
		riskLevel: 'read',
	},
	'webhookEndpoints.list': {
		description: 'List webhook endpoints for the authenticated account.',
		riskLevel: 'read',
	},
	'webhookEndpoints.listDeliveries': {
		description: 'List recent deliveries for a webhook endpoint.',
		riskLevel: 'read',
	},
	'webhookEndpoints.rotateSecret': {
		description:
			'Rotate the signing secret for a webhook endpoint. The new secret is shown only this once; the old one works for 24 more hours.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'webhookEndpoints.sendTest': {
		description: 'Send a signed test event to a webhook endpoint.',
		riskLevel: 'write',
	},
	'webhookEndpoints.update': {
		description:
			"Rename a webhook endpoint, or switch it on or off. Its URL can't be changed.",
		riskLevel: 'destructive',
	},
	'weibo.getPost': {
		description: 'Get a Weibo post by id, short code or link. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'weibo.getProfile': {
		description:
			'Get a Weibo account by id, link or screen name. Cost: 1 credit; a not-found answer is still charged, except a screen name no account has, which is free.',
		riskLevel: 'read',
	},
	'weibo.listCommentReplies': {
		description:
			'List the replies to a Weibo comment, about 20, with the comment they answer. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'weibo.listPostComments': {
		description: 'List top comments on a Weibo post. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'weibo.listProfilePosts': {
		description:
			"List a Weibo account's newest posts. Cost: 1 credit; a not-found answer is still charged, except a screen name no account has, which is free.",
		riskLevel: 'read',
	},
	'weibo.listTrending': {
		description:
			"List Weibo's real-time hot-search topics, about 50, with their rank and heat. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'weibo.searchPosts': {
		description:
			'Search Weibo posts by keyword, popular or newest first, from the first page of results. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'weibo.searchProfiles': {
		description:
			'Search Weibo accounts by name or keyword, with followers and verification. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'wikipedia.getFeed': {
		description:
			"Get a Wikipedia edition's featured article, most-read articles, picture of the day and on-this-day entries for a day. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'wikipedia.getPage': {
		description:
			"Get a Wikipedia page's identity, lead, images, protection and optional assessments and pageviews. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'wikipedia.getPageContent': {
		description:
			"Get a Wikipedia page's plain-text lead, rendered HTML or wikitext. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'wikipedia.getPageHistoryStats': {
		description:
			"Get a Wikipedia page's edit and editor counts plus its first revision. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'wikipedia.getPagePageviews': {
		description:
			"Get a Wikipedia page's daily or monthly views by access method and agent. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'wikipedia.getPages': {
		description:
			"Get up to 20 Wikipedia pages in one call, with the lookup status of each requested title. Cost: 1 credit per title; up to 20 titles per request; max 20 credits; a title that isn't found is still charged.",
		riskLevel: 'read',
	},
	'wikipedia.getSitePageviews': {
		description:
			"Get a Wikipedia edition's site-wide pageviews or unique-device totals. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'wikipedia.getUser': {
		description:
			"Get a Wikipedia user's block, groups, edit count, registration date, gender and central ids. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'wikipedia.getWikidataEntity': {
		description:
			'Get a Wikidata item, property, lexeme or media entity, or resolve a wiki title to its entity. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'wikipedia.listCategoryMembers': {
		description:
			"List a Wikipedia category's members with sort keys and timestamps, plus the category counts. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'wikipedia.listLogs': {
		description:
			'List public Wikipedia log events by type, page, user or time. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'wikipedia.listNearbyPages': {
		description:
			'List Wikipedia pages near a coordinate or a named page, within a radius. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'wikipedia.listOnThisDay': {
		description:
			'Get selected Wikipedia anniversaries, births, deaths, events or holidays for a month and day. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'wikipedia.listPageBacklinks': {
		description:
			'List the pages that link to or transclude a Wikipedia page. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'wikipedia.listPageLanguages': {
		description:
			'List the Wikipedia editions that have a page for the title. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'wikipedia.listPageLinks': {
		description:
			"List a Wikipedia page's internal links, external URLs, templates, categories or interwiki links. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'wikipedia.listPageMedia': {
		description:
			'List the images and other media used on a Wikipedia page. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'wikipedia.listPageRevisions': {
		description:
			"List a Wikipedia page's revisions. A reversed date window is swapped for the chosen direction. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'wikipedia.listPageviewsTop': {
		description:
			'Get the most-viewed Wikipedia pages of a day or month, including non-article pages. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'wikipedia.listRandomPages': {
		description:
			'List random pages in a Wikipedia edition and namespace. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'wikipedia.listRecentChanges': {
		description:
			'List recent changes on a Wikipedia edition by type, namespace, page or time. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'wikipedia.listUserContributions': {
		description: "List a Wikipedia user's contributions. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'wikipedia.runWikidataQuery': {
		description:
			'Get a read-only Wikidata SPARQL query result as bindings or an ASK answer. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'wikipedia.search': {
		description: 'Search a Wikipedia edition by keyword. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'wikipedia.searchWikidata': {
		description:
			'Search Wikidata entities by label, alias or description. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'wikipedia.suggestTitles': {
		description:
			'Get title suggestions for a fragment on a Wikipedia edition. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'xiaohongshu.getNote': {
		description: 'Get a Xiaohongshu note by id or link. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'xiaohongshu.getProfile': {
		description: 'Get a Xiaohongshu creator profile by id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'xiaohongshu.listNoteComments': {
		description:
			"List the top comments on a Xiaohongshu note with their first replies and the note's comment totals. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'xiaohongshu.listProfileNotes': {
		description:
			"List notes on a Xiaohongshu creator's profile. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'xing.getJob': {
		description: 'Get a XING job listing by slug. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'xing.searchJobs': {
		description:
			'Search XING job listings by keyword and location. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'yahooFinance.getAnalyst': {
		description:
			'Get Yahoo Finance analyst recommendations, price targets and upgrades. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'yahooFinance.getChart': {
		description:
			'Get Yahoo Finance chart bars, dividends, splits and capital gains. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'yahooFinance.getEarnings': {
		description:
			'Get Yahoo Finance quarterly and yearly earnings, estimates and history. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'yahooFinance.getFund': {
		description:
			'Get Yahoo Finance fund profile, performance and top holdings. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'yahooFinance.getHolders': {
		description:
			'Get Yahoo Finance institutional and fund holders and holder breakdown. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'yahooFinance.getIndustry': {
		description:
			'Get Yahoo Finance industry performance and top and growing companies. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'yahooFinance.getInsiders': {
		description:
			'Get Yahoo Finance insider holders, transactions and share purchases. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'yahooFinance.getInsights': {
		description:
			'Get Yahoo Finance technical events, technicals and company snapshot. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'yahooFinance.getInstrument': {
		description:
			'Get Yahoo Finance instrument quote record and quote type. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'yahooFinance.getMarket': {
		description:
			'Get Yahoo Finance market summary, clock, ticker lists and currencies. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'yahooFinance.getOptions': {
		description:
			'Get Yahoo Finance option expiries, strikes, calls and puts. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'yahooFinance.getProfile': {
		description:
			'Get Yahoo Finance company profile, address, officers, sector and industry. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'yahooFinance.getScreener': {
		description:
			'Get one page of a Yahoo Finance predefined screener. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'yahooFinance.getSector': {
		description:
			'Get Yahoo Finance sector performance, top companies and industries. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'yahooFinance.getStatistics': {
		description:
			'Get Yahoo Finance key statistics, summary detail and valuation ratios. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'yahooFinance.getTranscript': {
		description:
			'Get Yahoo Finance earnings-call transcript with speakers and paragraphs. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'yahooFinance.listCalendar': {
		description:
			'List Yahoo Finance earnings, economic, split and IPO calendar rows. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'yahooFinance.listFilings': {
		description:
			'List Yahoo Finance SEC filings and SEC reports with EDGAR links. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'yahooFinance.listFinancials': {
		description:
			'List Yahoo Finance income, balance-sheet and cash-flow periods. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'yahooFinance.listFundamentals': {
		description:
			'List Yahoo Finance fundamental metric values for a symbol and period. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'yahooFinance.listNews': {
		description:
			'List Yahoo Finance news headlines for a symbol with publisher links. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'yahooFinance.listQuotes': {
		description:
			'Get Yahoo Finance quote records for up to 200 symbols. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'yahooFinance.listRelated': {
		description:
			'List related Yahoo Finance tickers and recommended symbols. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'yahooFinance.listScreenerFields': {
		description:
			'List Yahoo Finance screener filter and output fields by instrument type. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'yahooFinance.listScreeners': {
		description:
			'List Yahoo Finance predefined screeners and their titles. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'yahooFinance.listTranscripts': {
		description:
			'List Yahoo Finance earnings-call transcript entries for a company. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'yahooFinance.listTrending': {
		description:
			'List Yahoo Finance trending symbols for a region. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'yahooFinance.lookup': {
		description:
			'Search Yahoo Finance symbols by text and instrument kind. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'yahooFinance.search': {
		description:
			'Search Yahoo Finance entities, news, lists and research reports. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'yahooFinance.searchScreener': {
		description:
			'Search Yahoo Finance with a custom screener query. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'yelp.getBusiness': {
		description: 'Get public details for a Yelp business. Cost: 2 credits.',
		riskLevel: 'read',
	},
	'yelp.getPhotos': {
		description: 'List public photos for a Yelp business. Cost: 2 credits.',
		riskLevel: 'read',
	},
	'yelp.getReviews': {
		description: 'List public reviews for a Yelp business. Cost: 2 credits.',
		riskLevel: 'read',
	},
	'yelp.searchBusinesses': {
		description:
			'Search Yelp businesses by name, category, or location. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'youtube.analyzeVideoComments': {
		description: 'Analyze YouTube video comments. Cost: 2 credits.',
		riskLevel: 'read',
	},
	'youtube.getChannel': {
		description:
			'Get YouTube channel details by channel id, handle, or URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'youtube.getChannelCommunityPosts': {
		description:
			"List the community posts on a YouTube channel's Posts tab, newest first. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'youtube.getChannelLiveStreams': {
		description:
			"List a YouTube channel's live, scheduled and past streams. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'youtube.getChannelPlaylists': {
		description:
			"List the playlists on a YouTube channel's Playlists tab. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'youtube.getChannelShorts': {
		description:
			'List Shorts from a YouTube channel (not long-form videos). Cost: 1 credit.',
		riskLevel: 'read',
	},
	'youtube.getChannelVideos': {
		description:
			'List long-form videos from a YouTube channel (not Shorts — use youtube.channel.shorts.list). Cost: 1 credit.',
		riskLevel: 'read',
	},
	'youtube.getCommunityPost': {
		description: 'Get a YouTube community post by URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'youtube.getPlaylist': {
		description: 'Get a YouTube playlist by playlist id. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'youtube.getTrendingShorts': {
		description: 'List currently trending YouTube Shorts. Cost: 3 credits.',
		riskLevel: 'read',
	},
	'youtube.getVideo': {
		description: 'Get a single YouTube video by URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'youtube.getVideoCommentReplies': {
		description: 'List replies to a YouTube comment. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'youtube.getVideoComments': {
		description: 'List comments on a YouTube video by URL. Cost: 1 credit.',
		riskLevel: 'read',
	},
	'youtube.getVideoSponsors': {
		description:
			"Get a YouTube video's paid promotion flag and its likely sponsors by URL. Cost: 1 credit.",
		riskLevel: 'read',
	},
	'youtube.getVideoTranscript': {
		description:
			'Get the transcript for a YouTube video by URL. Cost: 5 credits when a transcript is found; free when a transcript is unavailable.',
		riskLevel: 'read',
	},
	'youtube.search': {
		description:
			'Search YouTube videos, channels, and playlists by free-text keyword (not hashtag — use youtube.search.hashtag.list for that). Cost: 1 credit.',
		riskLevel: 'read',
	},
	'youtube.searchChannel': {
		description:
			"Search one YouTube channel's videos, Shorts, live streams and playlists by keyword (for all of YouTube, use youtube.search.list). Cost: 1 credit.",
		riskLevel: 'read',
	},
	'youtube.searchHashtag': {
		description:
			'Search YouTube content by hashtag (not free-text keyword — use youtube.search.list for that). Cost: 1 credit.',
		riskLevel: 'read',
	},
	'youtube.searchSuggestions': {
		description:
			'Get YouTube search suggestions for a partial query. Cost: 1 credit.',
		riskLevel: 'read',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof socialfetchEndpointsNested
>;

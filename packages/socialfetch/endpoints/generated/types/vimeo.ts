// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
// `unknown`: Social Fetch's spec leaves these values open, such as scraped page data or the
// parameters of whichever endpoint a job or monitor runs.
export type Avatar = {
	small?: string | null;
	medium?: string | null;
	large?: string | null;
	huge?: string | null;
	base?: string | null;
	portrait360?: string | null;
};
export type Channel = {
	id?: number | null;
	name?: string | null;
	description?: string | null;
	logo?: string | null;
	badge?: string | null;
	url?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	creator?: {
		id?: number | null;
		name?: string | null;
		url?: string | null;
	} | null;
	counts?: {
		videos?: number | null;
		subscribers?: number | null;
	} | null;
	tags?: Array<string> | null;
	categories?: Array<string> | null;
};
export type Data = {
	lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
	user?: string | null;
	videos?: Array<Video> | null;
	page?: Page | null;
};
export type Film = {
	id?: number | null;
	name?: string | null;
	description?: string | null;
	url?: string | null;
	durationSeconds?: number | null;
	width?: number | null;
	height?: number | null;
	language?: string | null;
};
export type Group = {
	id?: number | null;
	name?: string | null;
	description?: string | null;
	url?: string | null;
	logo?: string | null;
	thumbnail?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	creator?: {
		id?: number | null;
		name?: string | null;
		url?: string | null;
	} | null;
	counts?: {
		members?: number | null;
		videos?: number | null;
	} | null;
	tags?: Array<string> | null;
	categories?: Array<string> | null;
};
export type Owner = {
	id?: number | null;
	name?: string | null;
	handle?: string | null;
	url?: string | null;
	bio?: string | null;
	shortBio?: string | null;
	location?: string | null;
	website?: string | null;
	links?: Array<{
		name?: string | null;
		url?: string | null;
		type?: string | null;
	}> | null;
	verified?: boolean | null;
	hasPublicVideos?: boolean | null;
	createdAt?: string | null;
	account?: {
		plus?: boolean | null;
		pro?: boolean | null;
		type?: string | null;
	} | null;
	counts?: {
		videos?: number | null;
		videosOnProfile?: number | null;
		appearances?: number | null;
		likes?: number | null;
		contacts?: number | null;
		showcases?: number | null;
		channels?: number | null;
		groups?: number | null;
		followers?: number | null;
		following?: number | null;
		portfolios?: number | null;
	} | null;
	avatar?: Avatar | null;
	profile?: {
		available?: boolean | null;
		isPrivate?: boolean | null;
		updatedAt?: string | null;
		socialLinks?: Array<string> | null;
		portraitLarge?: string | null;
	} | null;
};
export type Owner2 = {
	id?: number | null;
	name?: string | null;
	handle?: string | null;
	url?: string | null;
	avatar?: Avatar | null;
};
export type Page = {
	page?: number | null;
	perPage?: number | null;
	total?: number | null;
	hasMore?: boolean | null;
	nextCursor?: string | null;
	truncated?: boolean | null;
};
export type Poster = {
	url?: string | null;
	sizes?: Array<{
		width?: number | null;
		height?: number | null;
		url?: string | null;
	}> | null;
};
export type Rent = {
	active?: boolean | null;
	prices?: Array<{
		currency?: string | null;
		amount?: number | null;
	}> | null;
	url?: string | null;
	period?: string | null;
};
export type Showcase = {
	id?: number | null;
	title?: string | null;
	description?: string | null;
	url?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	thumbnails?: Thumbnail | null;
	counts?: {
		videos?: number | null;
	} | null;
	owner?: Owner2 | null;
};
export type Thumbnail = {
	small?: string | null;
	medium?: string | null;
	large?: string | null;
	base?: string | null;
};
export type Video = {
	id?: number | null;
	url?: string | null;
	title?: string | null;
	description?: string | null;
	descriptionHtml?: string | null;
	uploadedAt?: string | null;
	modifiedAt?: string | null;
	releasedAt?: string | null;
	durationSeconds?: number | null;
	width?: number | null;
	height?: number | null;
	orientation?:
		| 'landscape'
		| 'portrait'
		| 'square'
		| (string & {})
		| null
		| null;
	tags?: Array<string> | null;
	categories?: Array<string> | null;
	language?: string | null;
	license?: string | null;
	contentRating?: Array<string> | null;
	privacy?: {
		view?: string | null;
		embed?: string | null;
		comments?: string | null;
	} | null;
	embedPermission?:
		| 'anywhere'
		| 'approved'
		| 'nowhere'
		| (string & {})
		| null
		| null;
	thumbnails?: Thumbnail | null;
	owner?: Owner2 | null;
	stats?: {
		plays?: number | null;
		likes?: number | null;
		comments?: number | null;
	} | null;
};
export type VimeoInputs = {
	'vimeo.browseVideos': {
		tag?: string;
		user?: string;
		sort?: 'date' | 'alphabetical' | 'duration' | 'plays' | 'likes';
		page?: number;
		cursor?: string;
	};
	'vimeo.getChannel': {
		channel: string;
	};
	'vimeo.getGroup': {
		group: string;
	};
	'vimeo.getOnDemand': {
		slug: string;
	};
	'vimeo.getShowcase': {
		showcaseId: string | number;
	};
	'vimeo.getUser': {
		user: string;
	};
	'vimeo.getVideo': {
		videoId: string | number;
	};
	'vimeo.getVideoCaptions': {
		videoId: string | number;
		language?: string;
	};
	'vimeo.getVideoEmbed': {
		videoId: string | number;
		maxWidth?: number;
		maxHeight?: number;
		width?: number;
		hash?: string;
		responsive?: boolean;
		autoplay?: boolean;
		dnt?: boolean;
		byline?: boolean;
		portrait?: boolean;
		title?: boolean;
		color?: string;
	};
	'vimeo.listCategories': Record<string, never>;
	'vimeo.listChannelSubscribers': {
		channel: string;
		page?: number;
		limit?: number;
		cursor?: string;
	};
	'vimeo.listChannelVideos': {
		channel: string;
		sort?:
			| 'added'
			| 'date'
			| 'plays'
			| 'likes'
			| 'comments'
			| 'duration'
			| 'alphabetical'
			| 'manual';
		direction?: 'desc' | 'asc';
		page?: number;
		limit?: number;
		cursor?: string;
	};
	'vimeo.listGroupMembers': {
		group: string;
		page?: number;
		limit?: number;
		cursor?: string;
	};
	'vimeo.listGroupVideos': {
		group: string;
		page?: number;
		limit?: number;
		cursor?: string;
	};
	'vimeo.listShowcaseVideos': {
		showcaseId: string | number;
		page?: number;
		limit?: number;
		cursor?: string;
	};
	'vimeo.listTagVideos': {
		tag: string;
		sort?: 'plays';
		page?: number;
		limit?: number;
		cursor?: string;
	};
	'vimeo.listUserAppearances': {
		user: string;
		page?: number;
		limit?: number;
		cursor?: string;
	};
	'vimeo.listUserChannels': {
		user: string;
		page?: number;
		limit?: number;
		cursor?: string;
	};
	'vimeo.listUserFollowers': {
		user: string;
		page?: number;
		limit?: number;
		cursor?: string;
	};
	'vimeo.listUserFollowing': {
		user: string;
		page?: number;
		limit?: number;
		cursor?: string;
	};
	'vimeo.listUserGroups': {
		user: string;
		page?: number;
		limit?: number;
		cursor?: string;
	};
	'vimeo.listUserLikes': {
		user: string;
		page?: number;
		limit?: number;
		cursor?: string;
	};
	'vimeo.listUserShowcases': {
		user: string;
		page?: number;
		limit?: number;
		cursor?: string;
	};
	'vimeo.listUserVideos': {
		user: string;
		sort?:
			| 'date'
			| 'alphabetical'
			| 'plays'
			| 'likes'
			| 'duration'
			| 'modified_time';
		direction?: 'desc' | 'asc';
		page?: number;
		limit?: number;
		cursor?: string;
	};
	'vimeo.listVideoComments': {
		videoId: string | number;
		page?: number;
		limit?: number;
		cursor?: string;
		labels?: boolean;
	};
	'vimeo.listVideoCredits': {
		videoId: string | number;
	};
	'vimeo.listVideoLikes': {
		videoId: string | number;
		page?: number;
		limit?: number;
		cursor?: string;
	};
	'vimeo.searchChannels': {
		query: string;
		page?: number;
		limit?: number;
		cursor?: string;
	};
	'vimeo.searchGroups': {
		query: string;
		page?: number;
		limit?: number;
		cursor?: string;
	};
	'vimeo.searchUsers': {
		query: string;
		sort?: 'followers';
		page?: number;
		limit?: number;
		cursor?: string;
	};
	'vimeo.searchVideos': {
		query?: string;
		sort?:
			| 'relevant'
			| 'date'
			| 'alphabetical'
			| 'plays'
			| 'likes'
			| 'comments'
			| 'duration';
		license?: 'CC' | 'CC-BY';
		trending?: boolean;
		page?: number;
		limit?: number;
		cursor?: string;
	};
};
export type VimeoOutputs = {
	'vimeo.browseVideos': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		videos?: Array<{
			id?: number | null;
			title?: string | null;
			url?: string | null;
			thumbnail?: string | null;
			uploadedAt?: string | null;
		}> | null;
		page?: {
			page?: number | null;
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
	}>;
	'vimeo.getChannel': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		channel?: Channel | null;
	}>;
	'vimeo.getGroup': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		group?: Group | null;
	}>;
	'vimeo.getOnDemand': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		onDemand?: {
			id?: number | null;
			name?: string | null;
			description?: string | null;
			type?: string | null;
			url?: string | null;
			domainUrl?: string | null;
			contentRating?: Array<string> | null;
			theme?: string | null;
			colors?: {
				primary?: string | null;
				secondary?: string | null;
			} | null;
			publish?: {
				active?: boolean | null;
				at?: string | null;
			} | null;
			preorder?: {
				active?: boolean | null;
				at?: string | null;
				cancelAt?: string | null;
				publishAt?: string | null;
			} | null;
			rating?: string | null;
			poster?: Poster | null;
			thumbnail?: Poster | null;
			background?: Poster | null;
			genres?: Array<{
				id?: string | null;
				name?: string | null;
				canonical?: string | null;
				url?: string | null;
			}> | null;
			rent?: Rent | null;
			buy?: Rent | null;
			subscription?: Rent | null;
			episodes?: {
				rent?: Rent | null;
				buy?: Rent | null;
			} | null;
			owner?: Owner | null;
			film?: Film | null;
			trailer?: Film | null;
			counts?: {
				videos?: number | null;
				genres?: number | null;
				likes?: number | null;
				comments?: number | null;
				seasons?: number | null;
			} | null;
		} | null;
	}>;
	'vimeo.getShowcase': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		showcase?: Showcase | null;
	}>;
	'vimeo.getUser': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		user?: Owner | null;
	}>;
	'vimeo.getVideo': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		video?: Video | null;
	}>;
	'vimeo.getVideoCaptions': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		videoId?: number | null;
		captions?: Array<{
			id?: number | null;
			language?: string | null;
			displayLanguage?: string | null;
			kind?: string | null;
			label?: string | null;
			source?: string | null;
			default?: boolean | null;
			cuesAvailable?: boolean | null;
			cues?: Array<{
				startSeconds?: number | null;
				endSeconds?: number | null;
				text?: string | null;
			}> | null;
		}> | null;
		captionsComplete?: boolean | null;
		player?: {
			videoId?: number | null;
			title?: string | null;
			width?: number | null;
			height?: number | null;
			durationSeconds?: number | null;
			fps?: number | null;
			audioChannels?: string | null;
			privacy?: string | null;
			contentRatingId?: number | null;
			isSpatial?: boolean | null;
			owner?: {
				id?: number | null;
				name?: string | null;
				accountType?: string | null;
				url?: string | null;
			} | null;
			storyboard?: {
				spriteUrl?: string | null;
				frameWidth?: number | null;
				frameHeight?: number | null;
				columns?: number | null;
				frames?: number | null;
			} | null;
			qualities?: Array<{
				label?: string | null;
				fps?: number | null;
			}> | null;
			onDemand?: {
				buttonText?: string | null;
				feature?: string | null;
				purchaseOptions?: Array<Record<string, unknown>> | null;
			} | null;
		} | null;
	}>;
	'vimeo.getVideoEmbed': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		videoId?: number | null;
		embed?: {
			html?: string | null;
			width?: number | null;
			height?: number | null;
			thumbnail?: string | null;
			thumbnailWithPlayButton?: string | null;
			domainStatusCode?: number | null;
		} | null;
		owner?: {
			name?: string | null;
			url?: string | null;
			accountType?: string | null;
		} | null;
		title?: string | null;
		description?: string | null;
		uploadedAt?: string | null;
	}>;
	'vimeo.listCategories': SocialfetchResult<{
		categories?: Array<{
			id?: string | null;
			name?: string | null;
			url?: string | null;
			topLevel?: boolean | null;
			deprecated?: boolean | null;
			thumbnail?: string | null;
			lastVideoFeaturedAt?: string | null;
			parent?: {
				id?: string | null;
				name?: string | null;
			} | null;
			counts?: {
				videos?: number | null;
				channels?: number | null;
				groups?: number | null;
				users?: number | null;
			} | null;
			subcategories?: Array<{
				id?: string | null;
				name?: string | null;
				url?: string | null;
			}> | null;
		}> | null;
	}>;
	'vimeo.listChannelSubscribers': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		channel?: string | null;
		users?: Array<Owner> | null;
		page?: Page | null;
	}>;
	'vimeo.listChannelVideos': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		channel?: string | null;
		videos?: Array<Video> | null;
		page?: Page | null;
	}>;
	'vimeo.listGroupMembers': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		group?: string | null;
		users?: Array<Owner> | null;
		page?: Page | null;
	}>;
	'vimeo.listGroupVideos': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		group?: string | null;
		videos?: Array<Video> | null;
		page?: Page | null;
	}>;
	'vimeo.listShowcaseVideos': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		showcase?: string | null;
		videos?: Array<Video> | null;
		page?: Page | null;
		playsAvailable?: boolean | null;
	}>;
	'vimeo.listTagVideos': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		tag?: string | null;
		videos?: Array<Video> | null;
		total?: number | null;
		page?: Page | null;
	}>;
	'vimeo.listUserAppearances': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		user?: string | null;
		videos?: Array<Video> | null;
		page?: Page | null;
	}>;
	'vimeo.listUserChannels': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		user?: string | null;
		channels?: Array<Channel> | null;
		page?: Page | null;
	}>;
	'vimeo.listUserFollowers': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		user?: string | null;
		users?: Array<Owner> | null;
		page?: Page | null;
		capped?: boolean | null;
	}>;
	'vimeo.listUserFollowing': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		user?: string | null;
		users?: Array<Owner> | null;
		page?: Page | null;
	}>;
	'vimeo.listUserGroups': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		user?: string | null;
		groups?: Array<Group> | null;
		page?: Page | null;
	}>;
	'vimeo.listUserLikes': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		user?: string | null;
		videos?: Array<Video> | null;
		page?: Page | null;
	}>;
	'vimeo.listUserShowcases': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		user?: string | null;
		showcases?: Array<Showcase> | null;
		page?: Page | null;
	}>;
	'vimeo.listUserVideos': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		user?: string | null;
		videos?: Array<Video> | null;
		page?: Page | null;
	}>;
	'vimeo.listVideoComments': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		videoId?: number | null;
		comments?: Array<{
			id?: number | null;
			text?: string | null;
			createdAt?: string | null;
			editedAt?: string | null;
			url?: string | null;
			author?: Owner2 | null;
			replyCount?: number | null;
			labels?: {
				question?: boolean | null;
				complaint?: boolean | null;
				purchaseIntent?: boolean | null;
				sponsored?: boolean | null;
				sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
			} | null;
		}> | null;
		total?: number | null;
		page?: Page | null;
	}>;
	'vimeo.listVideoCredits': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		videoId?: number | null;
		credits?: Array<{
			id?: number | null;
			name?: string | null;
			role?: string | null;
			user?: Owner2 | null;
		}> | null;
		total?: number | null;
		creditsComplete?: boolean | null;
	}>;
	'vimeo.listVideoLikes': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		videoId?: number | null;
		users?: Array<Owner> | null;
		total?: number | null;
		page?: Page | null;
	}>;
	'vimeo.searchChannels': SocialfetchResult<{
		channels?: Array<Channel> | null;
		total?: number | null;
		page?: Page | null;
	}>;
	'vimeo.searchGroups': SocialfetchResult<{
		groups?: Array<Group> | null;
		total?: number | null;
		page?: Page | null;
	}>;
	'vimeo.searchUsers': SocialfetchResult<{
		users?: Array<Owner> | null;
		total?: number | null;
		page?: Page | null;
	}>;
	'vimeo.searchVideos': SocialfetchResult<{
		videos?: Array<Video> | null;
		total?: number | null;
		page?: Page | null;
	}>;
};

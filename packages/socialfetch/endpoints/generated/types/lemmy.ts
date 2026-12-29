// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Admin = {
	id?: number | null;
	name?: string | null;
	displayName?: string | null;
	bio?: string | null;
	avatar?: string | null;
	banner?: string | null;
	actorId?: string | null;
	host?: string | null;
	handle?: string | null;
	publishedAt?: string | null;
	updatedAt?: string | null;
	banned?: boolean | null;
	banExpiresAt?: string | null;
	deleted?: boolean | null;
	isBot?: boolean | null;
	isLocal?: boolean | null;
	matrixUserId?: string | null;
	postCount?: number | null;
	commentCount?: number | null;
	postScore?: number | null;
	commentScore?: number | null;
	isAdmin?: boolean | null;
	moderates?: Array<Community> | null;
};
export type Author = {
	id?: number | null;
	name?: string | null;
	displayName?: string | null;
	bio?: string | null;
	avatar?: string | null;
	banner?: string | null;
	actorId?: string | null;
	host?: string | null;
	handle?: string | null;
	publishedAt?: string | null;
	updatedAt?: string | null;
	banned?: boolean | null;
	banExpiresAt?: string | null;
	deleted?: boolean | null;
	isBot?: boolean | null;
	isLocal?: boolean | null;
	matrixUserId?: string | null;
};
export type Comment = {
	id?: number | null;
	apId?: string | null;
	content?: string | null;
	postId?: number | null;
	path?: string | null;
	depth?: number | null;
	parentId?: number | null;
	distinguished?: boolean | null;
	languageId?: number | null;
	isLocal?: boolean | null;
	removed?: boolean | null;
	deleted?: boolean | null;
	publishedAt?: string | null;
	updatedAt?: string | null;
	score?: number | null;
	upvotes?: number | null;
	downvotes?: number | null;
	replyCount?: number | null;
	isAdmin?: boolean | null;
	isModerator?: boolean | null;
	bannedFromCommunity?: boolean | null;
	post?: Post | null;
	community?: Community | null;
	author?: Author | null;
};
export type Community = {
	id?: number | null;
	name?: string | null;
	title?: string | null;
	actorId?: string | null;
	host?: string | null;
	handle?: string | null;
	icon?: string | null;
	nsfw?: boolean | null;
	isLocal?: boolean | null;
};
export type Community2 = {
	id?: number | null;
	name?: string | null;
	title?: string | null;
	actorId?: string | null;
	host?: string | null;
	handle?: string | null;
	icon?: string | null;
	nsfw?: boolean | null;
	isLocal?: boolean | null;
	description?: string | null;
	banner?: string | null;
	publishedAt?: string | null;
	updatedAt?: string | null;
	removed?: boolean | null;
	deleted?: boolean | null;
	hidden?: boolean | null;
	postingRestrictedToMods?: boolean | null;
	visibility?: string | null;
	subscriberCount?: number | null;
	localSubscriberCount?: number | null;
	postCount?: number | null;
	commentCount?: number | null;
	activeUsers?: {
		day?: number | null;
		week?: number | null;
		month?: number | null;
		halfYear?: number | null;
	} | null;
	moderators?: Array<Author> | null;
	languageIds?: Array<number> | null;
};
export type Page = {
	page?: number | null;
	hasMore?: boolean | null;
	nextPage?: number | null;
	nextCursor?: string | null;
	limitReached?: boolean | null;
};
export type Post = {
	id?: number | null;
	apId?: string | null;
	title?: string | null;
	url?: string | null;
	urlContentType?: string | null;
	thumbnailUrl?: string | null;
	nsfw?: boolean | null;
	locked?: boolean | null;
	removed?: boolean | null;
	deleted?: boolean | null;
	publishedAt?: string | null;
	updatedAt?: string | null;
	languageId?: number | null;
	isLocal?: boolean | null;
	score?: number | null;
	upvotes?: number | null;
	downvotes?: number | null;
	commentCount?: number | null;
	community?: Community | null;
	author?: Author | null;
};
export type Post2 = {
	id?: number | null;
	apId?: string | null;
	title?: string | null;
	url?: string | null;
	urlContentType?: string | null;
	thumbnailUrl?: string | null;
	nsfw?: boolean | null;
	locked?: boolean | null;
	removed?: boolean | null;
	deleted?: boolean | null;
	publishedAt?: string | null;
	updatedAt?: string | null;
	languageId?: number | null;
	isLocal?: boolean | null;
	score?: number | null;
	upvotes?: number | null;
	downvotes?: number | null;
	commentCount?: number | null;
	community?: Community2 | null;
	author?: Author | null;
	body?: string | null;
	embed?: {
		title?: string | null;
		description?: string | null;
		videoUrl?: string | null;
	} | null;
	altText?: string | null;
	image?: {
		link?: string | null;
		width?: number | null;
		height?: number | null;
		contentType?: string | null;
	} | null;
	featuredInCommunity?: boolean | null;
	featuredOnInstance?: boolean | null;
	newestCommentAt?: string | null;
	isAdmin?: boolean | null;
	isModerator?: boolean | null;
	bannedFromCommunity?: boolean | null;
	crossPosts?: Array<Post> | null;
	moderators?: Array<Author> | null;
};
export type Reason = {
	code?:
		| 'instance_private'
		| 'not_a_lemmy_instance'
		| 'not_available'
		| 'deleted'
		| 'host_not_found'
		| (string & {})
		| null;
	message?: string | null;
};
export type LemmyInputs = {
	'lemmy.getComment': {
		instance: string;
		id: number | string;
	};
	'lemmy.getCommunity': {
		instance: string;
		name?: string;
		id?: number | string;
	};
	'lemmy.getInstance': {
		instance: string;
		include?: Array<'emoji' | 'blockedUrls' | 'taglines'> | string;
	};
	'lemmy.getPost': {
		instance: string;
		id?: number | string;
		commentId?: number | string;
	};
	'lemmy.getUser': {
		instance: string;
		username?: string;
		id?: number | string;
	};
	'lemmy.listComments': {
		instance: string;
		community?: string;
		scope?: 'local' | 'all';
		sort?: 'Hot' | 'Top' | 'New' | 'Old' | 'Controversial';
		page?: number;
		cursor?: string;
		limit?: number;
	};
	'lemmy.listCommunities': {
		instance: string;
		scope?: 'local' | 'all';
		sort?:
			| 'Active'
			| 'Hot'
			| 'New'
			| 'Old'
			| 'TopHour'
			| 'TopSixHour'
			| 'TopTwelveHour'
			| 'TopDay'
			| 'TopWeek'
			| 'TopMonth'
			| 'TopThreeMonths'
			| 'TopSixMonths'
			| 'TopNineMonths'
			| 'TopYear'
			| 'TopAll'
			| 'MostComments'
			| 'NewComments'
			| 'Controversial'
			| 'Scaled';
		nsfw?: boolean;
		page?: number;
		cursor?: string;
		limit?: number;
	};
	'lemmy.listInstances': {
		source: string;
		software?: string;
		activeSince?: string;
		blocked?: boolean;
		page?: number;
		cursor?: string;
		limit?: number;
	};
	'lemmy.listModlog': {
		instance: string;
		kind?:
			| 'all'
			| 'ModRemovePost'
			| 'ModLockPost'
			| 'ModFeaturePost'
			| 'ModRemoveComment'
			| 'ModRemoveCommunity'
			| 'ModBanFromCommunity'
			| 'ModBan'
			| 'ModAddCommunity'
			| 'ModTransferCommunity'
			| 'ModAdd'
			| 'AdminPurgePerson'
			| 'AdminPurgeCommunity'
			| 'AdminPurgePost'
			| 'AdminPurgeComment'
			| 'ModHideCommunity';
		communityId?: number | string;
		modPersonId?: number | string;
		otherPersonId?: number | string;
		page?: number;
		cursor?: string;
		limit?: number;
	};
	'lemmy.listPostComments': {
		instance: string;
		postId?: number | string;
		parentId?: number | string;
		sort?: 'Hot' | 'Top' | 'New' | 'Old' | 'Controversial';
		page?: number;
		cursor?: string;
		limit?: number;
		labels?: boolean;
	};
	'lemmy.listPosts': {
		instance: string;
		community?: string;
		scope?: 'local' | 'all';
		sort?:
			| 'Active'
			| 'Hot'
			| 'New'
			| 'Old'
			| 'TopHour'
			| 'TopSixHour'
			| 'TopTwelveHour'
			| 'TopDay'
			| 'TopWeek'
			| 'TopMonth'
			| 'TopThreeMonths'
			| 'TopSixMonths'
			| 'TopNineMonths'
			| 'TopYear'
			| 'TopAll'
			| 'MostComments'
			| 'NewComments'
			| 'Controversial'
			| 'Scaled';
		nsfw?: boolean;
		page?: number;
		cursor?: string;
		limit?: number;
	};
	'lemmy.listUserComments': {
		instance: string;
		username: string;
		sort?:
			| 'New'
			| 'Old'
			| 'TopHour'
			| 'TopSixHour'
			| 'TopTwelveHour'
			| 'TopDay'
			| 'TopWeek'
			| 'TopMonth'
			| 'TopThreeMonths'
			| 'TopSixMonths'
			| 'TopNineMonths'
			| 'TopYear';
		page?: number;
		cursor?: string;
		limit?: number;
	};
	'lemmy.listUserPosts': {
		instance: string;
		username: string;
		sort?:
			| 'New'
			| 'Old'
			| 'TopHour'
			| 'TopSixHour'
			| 'TopTwelveHour'
			| 'TopDay'
			| 'TopWeek'
			| 'TopMonth'
			| 'TopThreeMonths'
			| 'TopSixMonths'
			| 'TopNineMonths'
			| 'TopYear';
		page?: number;
		cursor?: string;
		limit?: number;
	};
	'lemmy.search': {
		instance: string;
		query: string;
		type?: 'All' | 'Comments' | 'Posts' | 'Communities' | 'Users' | 'Url';
		sort?:
			| 'Active'
			| 'Hot'
			| 'New'
			| 'Old'
			| 'TopHour'
			| 'TopSixHour'
			| 'TopTwelveHour'
			| 'TopDay'
			| 'TopWeek'
			| 'TopMonth'
			| 'TopThreeMonths'
			| 'TopSixMonths'
			| 'TopNineMonths'
			| 'TopYear'
			| 'TopAll'
			| 'MostComments'
			| 'NewComments'
			| 'Controversial'
			| 'Scaled';
		community?: string;
		author?: string;
		scope?: 'local' | 'all';
		page?: number;
		cursor?: string;
		limit?: number;
	};
};
export type LemmyOutputs = {
	'lemmy.getComment': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'not_compatible'
			| (string & {})
			| null;
		instance?: string | null;
		reason?: Reason | null;
		comment?: Comment | null;
	}>;
	'lemmy.getCommunity': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'not_compatible'
			| (string & {})
			| null;
		instance?: string | null;
		reason?: Reason | null;
		community?: Community2 | null;
	}>;
	'lemmy.getInstance': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'not_compatible'
			| (string & {})
			| null;
		instance?: string | null;
		reason?: Reason | null;
		site?: {
			name?: string | null;
			description?: string | null;
			sidebar?: string | null;
			icon?: string | null;
			banner?: string | null;
			actorId?: string | null;
			publishedAt?: string | null;
			updatedAt?: string | null;
			host?: string | null;
			software?: {
				name?: string | null;
				version?: string | null;
			} | null;
			registration?: {
				mode?: string | null;
				requiresEmail?: boolean | null;
				question?: string | null;
				captcha?: boolean | null;
			} | null;
			isPrivate?: boolean | null;
			federationEnabled?: boolean | null;
			downvotesEnabled?: boolean | null;
			nsfwEnabled?: boolean | null;
			communityCreationAdminOnly?: boolean | null;
			hidesModeratorNames?: boolean | null;
			legalInformation?: string | null;
			defaultSort?: string | null;
			defaultListing?: string | null;
			limits?: {
				search?: {
					requests?: number | null;
					windowSeconds?: number | null;
				} | null;
			} | null;
			stats?: {
				users?: number | null;
				posts?: number | null;
				comments?: number | null;
				communities?: number | null;
				activeDay?: number | null;
				activeWeek?: number | null;
				activeMonth?: number | null;
				activeHalfYear?: number | null;
			} | null;
			admins?: Array<Admin> | null;
			languages?: Array<{
				id?: number | null;
				code?: string | null;
				name?: string | null;
			}> | null;
			discussionLanguages?: Array<{
				id?: number | null;
				code?: string | null;
				name?: string | null;
			}> | null;
			taglines?: Array<{
				content?: string | null;
			}> | null;
			customEmojis?: Array<{
				shortcode?: string | null;
				imageUrl?: string | null;
				altText?: string | null;
				category?: string | null;
				keywords?: Array<string> | null;
			}> | null;
			blockedUrls?: Array<string> | null;
		} | null;
		nodeinfo?: {
			software?: {
				name?: string | null;
				version?: string | null;
			} | null;
			usage?: {
				usersTotal?: number | null;
				activeHalfYear?: number | null;
				activeMonth?: number | null;
				localPosts?: number | null;
				localComments?: number | null;
			} | null;
			openRegistrations?: boolean | null;
		} | null;
	}>;
	'lemmy.getPost': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'not_compatible'
			| (string & {})
			| null;
		instance?: string | null;
		reason?: Reason | null;
		post?: Post2 | null;
	}>;
	'lemmy.getUser': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'not_compatible'
			| (string & {})
			| null;
		instance?: string | null;
		reason?: Reason | null;
		user?: Admin | null;
		posts?: Array<Post2> | null;
		comments?: Array<Comment> | null;
	}>;
	'lemmy.listComments': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'not_compatible'
			| (string & {})
			| null;
		instance?: string | null;
		reason?: Reason | null;
		comments?: Array<Comment> | null;
		page?: Page | null;
	}>;
	'lemmy.listCommunities': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'not_compatible'
			| (string & {})
			| null;
		instance?: string | null;
		reason?: Reason | null;
		communities?: Array<Community2> | null;
		page?: Page | null;
	}>;
	'lemmy.listInstances': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'not_compatible'
			| (string & {})
			| null;
		instance?: string | null;
		reason?: Reason | null;
		software?: string | null;
		blocked?: boolean | null;
		total?: number | null;
		instances?: Array<{
			domain?: string | null;
			software?: string | null;
			version?: string | null;
			firstSeenAt?: string | null;
			updatedAt?: string | null;
			lastFederatedAt?: string | null;
			failCount?: number | null;
			lastRetryAt?: string | null;
			nextRetryAt?: string | null;
			blocked?: boolean | null;
		}> | null;
		page?: Page | null;
	}>;
	'lemmy.listModlog': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'not_compatible'
			| (string & {})
			| null;
		instance?: string | null;
		reason?: Reason | null;
		entries?: Array<{
			kind?:
				| 'all'
				| 'ModRemovePost'
				| 'ModLockPost'
				| 'ModFeaturePost'
				| 'ModRemoveComment'
				| 'ModRemoveCommunity'
				| 'ModBanFromCommunity'
				| 'ModBan'
				| 'ModAddCommunity'
				| 'ModTransferCommunity'
				| 'ModAdd'
				| 'AdminPurgePerson'
				| 'AdminPurgeCommunity'
				| 'AdminPurgePost'
				| 'AdminPurgeComment'
				| 'ModHideCommunity'
				| (string & {})
				| null;
			at?: string | null;
			reason?: string | null;
			moderator?: Author | null;
			flags?: {
				removed?: boolean | null;
				locked?: boolean | null;
				banned?: boolean | null;
				featured?: boolean | null;
				featuredCommunity?: boolean | null;
			} | null;
			expiresAt?: string | null;
			subject?: {
				post?: Post2 | null;
				comment?: Comment | null;
				community?: Community2 | null;
				person?: Author | null;
			} | null;
		}> | null;
		page?: Page | null;
	}>;
	'lemmy.listPostComments': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'not_compatible'
			| (string & {})
			| null;
		instance?: string | null;
		reason?: Reason | null;
		comments?: Array<{
			id?: number | null;
			apId?: string | null;
			content?: string | null;
			postId?: number | null;
			path?: string | null;
			depth?: number | null;
			parentId?: number | null;
			distinguished?: boolean | null;
			languageId?: number | null;
			isLocal?: boolean | null;
			removed?: boolean | null;
			deleted?: boolean | null;
			publishedAt?: string | null;
			updatedAt?: string | null;
			score?: number | null;
			upvotes?: number | null;
			downvotes?: number | null;
			replyCount?: number | null;
			isAdmin?: boolean | null;
			isModerator?: boolean | null;
			bannedFromCommunity?: boolean | null;
			post?: Post | null;
			community?: Community | null;
			author?: Author | null;
			labels?: {
				question?: boolean | null;
				complaint?: boolean | null;
				purchaseIntent?: boolean | null;
				sponsored?: boolean | null;
				sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
			} | null;
		}> | null;
		page?: Page | null;
	}>;
	'lemmy.listPosts': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'not_compatible'
			| (string & {})
			| null;
		instance?: string | null;
		reason?: Reason | null;
		posts?: Array<Post2> | null;
		page?: Page | null;
	}>;
	'lemmy.listUserComments': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'not_compatible'
			| (string & {})
			| null;
		instance?: string | null;
		reason?: Reason | null;
		user?: Author | null;
		comments?: Array<Comment> | null;
		page?: Page | null;
	}>;
	'lemmy.listUserPosts': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'not_compatible'
			| (string & {})
			| null;
		instance?: string | null;
		reason?: Reason | null;
		user?: Author | null;
		posts?: Array<Post2> | null;
		page?: Page | null;
	}>;
	'lemmy.search': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'not_compatible'
			| (string & {})
			| null;
		instance?: string | null;
		reason?: Reason | null;
		type?: string | null;
		posts?: Array<Post2> | null;
		comments?: Array<Comment> | null;
		communities?: Array<Community2> | null;
		users?: Array<Admin> | null;
		page?: Page | null;
	}>;
};

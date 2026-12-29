// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Author = {
	id?: string | null;
	name?: string | null;
	avatarUrl?: string | null;
	profileUrl?: string | null;
};
export type Page = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
};
export type Page2 = {
	page?: number | null;
	hasMore?: boolean | null;
	nextPage?: number | null;
};
export type Poll = {
	question?: string | null;
	totalVotes?: number | null;
	answers?: Array<{
		text?: string | null;
		votes?: number | null;
		imageUrl?: string | null;
	}> | null;
};
export type Thread = {
	id?: string | null;
	url?: string | null;
	title?: string | null;
	forum?: {
		id?: string | null;
		name?: string | null;
	} | null;
	author?: Author | null;
	createdAt?: string | null;
	lastActivityAt?: string | null;
	text?: string | null;
	images?: Array<{
		url?: string | null;
		width?: number | null;
		height?: number | null;
	}> | null;
	links?: Array<string> | null;
	hasPoll?: boolean | null;
	poll?: Poll | null;
	replyCount?: number | null;
	upvotes?: number | null;
	trendingScore?: number | null;
	isLocked?: boolean | null;
	isDeleted?: boolean | null;
	articles?: Array<{
		title?: string | null;
		url?: string | null;
	}> | null;
};
export type FandomInputs = {
	'fandom.getDiscussionThread': {
		wiki: string;
		threadId: string | number;
		lang?: string;
		sort?: 'newest' | 'oldest';
		limit?: number;
		cursor?: string;
	};
	'fandom.getPage': {
		wiki: string;
		title: string;
		lang?: string;
		includeHtml?: boolean;
		includeWikitext?: boolean;
	};
	'fandom.getWiki': {
		wiki: string;
		lang?: string;
	};
	'fandom.listActivity': {
		wiki: string;
		lang?: string;
		type?: 'all' | 'forum' | 'article_comment' | 'wall';
		since?: string;
		limit?: number;
		cursor?: string;
	};
	'fandom.listArticleComments': {
		wiki: string;
		title: string;
		lang?: string;
		page?: number;
		labels?: boolean;
	};
	'fandom.listCategoryMembers': {
		wiki: string;
		category: string;
		lang?: string;
		type?: 'all' | 'page' | 'subcat' | 'file';
		limit?: number;
		cursor?: string;
	};
	'fandom.listDiscussions': {
		wiki: string;
		lang?: string;
		sort?: 'newest' | 'trending';
		forumId?: string | number;
		since?: string;
		limit?: number;
		cursor?: string;
	};
	'fandom.listPages': {
		wiki: string;
		lang?: string;
		namespace?: number | null;
		prefix?: string;
		includeRedirects?: boolean;
		limit?: number;
		cursor?: string;
	};
	'fandom.listRecentChanges': {
		wiki: string;
		lang?: string;
		since?: string;
		namespace?: number | null;
		type?: 'all' | 'edit' | 'new' | 'log';
		includeBots?: boolean;
		limit?: number;
		cursor?: string;
	};
	'fandom.search': {
		wiki: string;
		query: string;
		lang?: string;
		namespace?: number | null;
		limit?: number;
		page?: number;
	};
};
export type FandomOutputs = {
	'fandom.getDiscussionThread': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		wiki?: {
			id?: string | null;
			lang?: string | null;
			url?: string | null;
		} | null;
		thread?: Thread | null;
		replies?: Array<{
			id?: string | null;
			threadId?: string | null;
			isReply?: boolean | null;
			createdAt?: string | null;
			editedAt?: string | null;
			author?: Author | null;
			text?: string | null;
			images?: Array<{
				url?: string | null;
				width?: number | null;
				height?: number | null;
			}> | null;
			links?: Array<string> | null;
			mentions?: Array<{
				id?: string | null;
				name?: string | null;
			}> | null;
			hasPoll?: boolean | null;
			poll?: Poll | null;
			upvotes?: number | null;
			position?: number | null;
			isDeleted?: boolean | null;
		}> | null;
		page?: Page | null;
	}>;
	'fandom.getPage': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		wiki?: {
			id?: string | null;
			lang?: string | null;
			url?: string | null;
		} | null;
		page?: {
			pageId?: number | null;
			title?: string | null;
			displayTitle?: string | null;
			namespace?: number | null;
			url?: string | null;
			file?: {
				url?: string | null;
				mime?: string | null;
				size?: number | null;
				width?: number | null;
				height?: number | null;
				uploadedAt?: string | null;
				uploader?: string | null;
			} | null;
			redirectedFrom?: string | null;
			revisionId?: number | null;
			lastEditedAt?: string | null;
			lastEditor?: string | null;
			lastEditComment?: string | null;
			length?: number | null;
			plainText?: string | null;
			wikitext?: string | null;
			html?: string | null;
			infoboxes?: Array<{
				title?: string | null;
				images?: Array<{
					url?: string | null;
					caption?: string | null;
				}> | null;
				fields?: Array<{
					group?: string | null;
					key?: string | null;
					label?: string | null;
					value?: string | null;
				}> | null;
			}> | null;
			sections?: Array<{
				index?: number | null;
				level?: number | null;
				title?: string | null;
				anchor?: string | null;
			}> | null;
			categories?: Array<string> | null;
			hiddenCategories?: Array<string> | null;
			links?: Array<string> | null;
			templates?: Array<string> | null;
			images?: Array<string> | null;
			externalLinks?: Array<string> | null;
			languageLinks?: Array<{
				lang?: string | null;
				title?: string | null;
				url?: string | null;
			}> | null;
		} | null;
	}>;
	'fandom.getWiki': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		wiki?: {
			id?: string | null;
			lang?: string | null;
			url?: string | null;
		} | null;
		info?: {
			name?: string | null;
			url?: string | null;
			mainPageTitle?: string | null;
			logoUrl?: string | null;
			language?: string | null;
			mediawikiVersion?: string | null;
			license?: {
				name?: string | null;
				url?: string | null;
			} | null;
			stats?: {
				pages?: number | null;
				articles?: number | null;
				edits?: number | null;
				images?: number | null;
				users?: number | null;
				activeUsers?: number | null;
				admins?: number | null;
				discussionThreads?: number | null;
				discussionPosts?: number | null;
			} | null;
			features?: {
				articleComments?: boolean | null;
				discussions?: boolean | null;
				portableInfobox?: boolean | null;
			} | null;
		} | null;
	}>;
	'fandom.listActivity': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		wiki?: {
			id?: string | null;
			lang?: string | null;
			url?: string | null;
		} | null;
		type?: 'all' | 'forum' | 'article_comment' | 'wall' | (string & {}) | null;
		posts?: Array<{
			id?: string | null;
			threadId?: string | null;
			isReply?: boolean | null;
			createdAt?: string | null;
			editedAt?: string | null;
			author?: Author | null;
			text?: string | null;
			images?: Array<{
				url?: string | null;
				width?: number | null;
				height?: number | null;
			}> | null;
			links?: Array<string> | null;
			mentions?: Array<{
				id?: string | null;
				name?: string | null;
			}> | null;
			hasPoll?: boolean | null;
			poll?: Poll | null;
			upvotes?: number | null;
			position?: number | null;
			isDeleted?: boolean | null;
			type?: 'forum' | 'article_comment' | 'wall' | (string & {}) | null;
			url?: string | null;
			threadTitle?: string | null;
			forum?: {
				id?: string | null;
				name?: string | null;
			} | null;
			article?: {
				title?: string | null;
				url?: string | null;
			} | null;
			wallOwner?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'fandom.listArticleComments': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		wiki?: {
			id?: string | null;
			lang?: string | null;
			url?: string | null;
		} | null;
		commentsEnabled?: boolean | null;
		article?: {
			title?: string | null;
			url?: string | null;
		} | null;
		totalComments?: number | null;
		comments?: Array<{
			id?: string | null;
			threadId?: string | null;
			isReply?: boolean | null;
			createdAt?: string | null;
			editedAt?: string | null;
			author?: Author | null;
			text?: string | null;
			images?: Array<{
				url?: string | null;
				width?: number | null;
				height?: number | null;
			}> | null;
			links?: Array<string> | null;
			mentions?: Array<{
				id?: string | null;
				name?: string | null;
			}> | null;
			hasPoll?: boolean | null;
			poll?: Poll | null;
			upvotes?: number | null;
			position?: number | null;
			isDeleted?: boolean | null;
			url?: string | null;
			replies?: Array<{
				id?: string | null;
				threadId?: string | null;
				isReply?: boolean | null;
				createdAt?: string | null;
				editedAt?: string | null;
				author?: Author | null;
				text?: string | null;
				images?: Array<{
					url?: string | null;
					width?: number | null;
					height?: number | null;
				}> | null;
				links?: Array<string> | null;
				mentions?: Array<{
					id?: string | null;
					name?: string | null;
				}> | null;
				hasPoll?: boolean | null;
				poll?: Poll | null;
				upvotes?: number | null;
				position?: number | null;
				isDeleted?: boolean | null;
				url?: string | null;
			}> | null;
			labels?: {
				question?: boolean | null;
				complaint?: boolean | null;
				purchaseIntent?: boolean | null;
				sponsored?: boolean | null;
				sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
			} | null;
		}> | null;
		page?: Page2 | null;
	}>;
	'fandom.listCategoryMembers': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		wiki?: {
			id?: string | null;
			lang?: string | null;
			url?: string | null;
		} | null;
		category?: string | null;
		members?: Array<{
			pageId?: number | null;
			title?: string | null;
			namespace?: number | null;
			url?: string | null;
			type?: 'page' | 'subcat' | 'file' | (string & {}) | null;
		}> | null;
		page?: Page | null;
	}>;
	'fandom.listDiscussions': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		wiki?: {
			id?: string | null;
			lang?: string | null;
			url?: string | null;
		} | null;
		discussionsEnabled?: boolean | null;
		totalThreads?: number | null;
		forums?: Array<{
			id?: string | null;
			name?: string | null;
			threadCount?: number | null;
		}> | null;
		threads?: Array<Thread> | null;
		page?: Page | null;
	}>;
	'fandom.listPages': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		wiki?: {
			id?: string | null;
			lang?: string | null;
			url?: string | null;
		} | null;
		pages?: Array<{
			pageId?: number | null;
			title?: string | null;
			namespace?: number | null;
			url?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'fandom.listRecentChanges': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		wiki?: {
			id?: string | null;
			lang?: string | null;
			url?: string | null;
		} | null;
		changes?: Array<{
			type?: 'edit' | 'new' | 'log' | 'other' | (string & {}) | null;
			title?: string | null;
			pageId?: number | null;
			namespace?: number | null;
			url?: string | null;
			revisionId?: number | null;
			previousRevisionId?: number | null;
			user?: string | null;
			timestamp?: string | null;
			comment?: string | null;
			oldSize?: number | null;
			newSize?: number | null;
			sizeDelta?: number | null;
			minor?: boolean | null;
			bot?: boolean | null;
			logType?: string | null;
			logAction?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'fandom.search': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		wiki?: {
			id?: string | null;
			lang?: string | null;
			url?: string | null;
		} | null;
		query?: string | null;
		results?: Array<{
			pageId?: number | null;
			title?: string | null;
			namespace?: number | null;
			url?: string | null;
			size?: number | null;
			wordCount?: number | null;
			lastEditedAt?: string | null;
		}> | null;
		page?: Page2 | null;
	}>;
};

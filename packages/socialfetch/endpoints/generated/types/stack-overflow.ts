// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Answer = {
	id?: number | null;
	questionId?: number | null;
	questionTitle?: string | null;
	tags?: Array<string> | null;
	url?: string | null;
	score?: number | null;
	votes?: {
		up?: number | null;
		down?: number | null;
	} | null;
	isAccepted?: boolean | null;
	createdAt?: string | null;
	lastActivityAt?: string | null;
	lastEditedAt?: string | null;
	communityWikiAt?: string | null;
	lockedAt?: string | null;
	author?: Author | null;
	lastEditor?: Author | null;
	license?: string | null;
	commentCount?: number | null;
	bountyAwarded?: {
		amount?: number | null;
		users?: Array<Author> | null;
	} | null;
	bodyHtml?: string | null;
	bodyMarkdown?: string | null;
	comments?: Array<Comment> | null;
};
export type Author = {
	id?: number | null;
	accountId?: number | null;
	name?: string | null;
	url?: string | null;
	imageUrl?: string | null;
	reputation?: number | null;
	type?:
		| 'registered'
		| 'moderator'
		| 'unregistered'
		| 'does_not_exist'
		| 'team_admin'
		| (string & {})
		| null
		| null;
	acceptRate?: number | null;
};
export type Comment = {
	id?: number | null;
	postId?: number | null;
	postType?: 'question' | 'answer' | (string & {}) | null | null;
	url?: string | null;
	score?: number | null;
	edited?: boolean | null;
	createdAt?: string | null;
	author?: Author | null;
	replyTo?: Author | null;
	isByPostAuthor?: boolean | null;
	license?: string | null;
	bodyHtml?: string | null;
	bodyMarkdown?: string | null;
};
export type Question = {
	id?: number | null;
	url?: string | null;
	title?: string | null;
	tags?: Array<string> | null;
	score?: number | null;
	votes?: {
		up?: number | null;
		down?: number | null;
	} | null;
	viewCount?: number | null;
	answerCount?: number | null;
	commentCount?: number | null;
	favoriteCount?: number | null;
	isAnswered?: boolean | null;
	acceptedAnswerId?: number | null;
	createdAt?: string | null;
	lastActivityAt?: string | null;
	lastEditedAt?: string | null;
	communityWikiAt?: string | null;
	protectedAt?: string | null;
	lockedAt?: string | null;
	closed?: {
		at?: string | null;
		reason?: string | null;
		descriptionHtml?: string | null;
		byUsers?: Array<Author> | null;
		originalQuestions?: Array<{
			id?: number | null;
			title?: string | null;
			answerCount?: number | null;
			accepted?: boolean | null;
		}> | null;
	} | null;
	bounty?: {
		amount?: number | null;
		closesAt?: string | null;
		sponsor?: Author | null;
	} | null;
	notice?: {
		bodyHtml?: string | null;
		createdAt?: string | null;
		ownerUserId?: number | null;
	} | null;
	author?: Author | null;
	lastEditor?: Author | null;
	license?: string | null;
	migratedFrom?: string | null;
	migratedTo?: string | null;
	bodyHtml?: string | null;
	bodyMarkdown?: string | null;
	answers?: Array<Answer> | null;
	answersComplete?: boolean | null;
	comments?: Array<Comment> | null;
};
export type Tag = {
	name?: string | null;
	questionCount?: number | null;
	hasSynonyms?: boolean | null;
	isModeratorOnly?: boolean | null;
	isRequired?: boolean | null;
	lastActivityAt?: string | null;
	synonyms?: Array<string> | null;
};
export type User = {
	id?: number | null;
	accountId?: number | null;
	name?: string | null;
	url?: string | null;
	imageUrl?: string | null;
	type?:
		| 'registered'
		| 'moderator'
		| 'unregistered'
		| 'does_not_exist'
		| 'team_admin'
		| (string & {})
		| null
		| null;
	reputation?: number | null;
	reputationChange?: {
		day?: number | null;
		week?: number | null;
		month?: number | null;
		quarter?: number | null;
		year?: number | null;
	} | null;
	badges?: {
		gold?: number | null;
		silver?: number | null;
		bronze?: number | null;
	} | null;
	acceptRate?: number | null;
	location?: string | null;
	websiteUrl?: string | null;
	aboutHtml?: string | null;
	joinedAt?: string | null;
	lastSeenAt?: string | null;
	lastModifiedAt?: string | null;
	questionCount?: number | null;
	answerCount?: number | null;
	profileViews?: number | null;
	votesCast?: {
		up?: number | null;
		down?: number | null;
	} | null;
	isEmployee?: boolean | null;
	collectives?: Array<{
		slug?: string | null;
		name?: string | null;
		url?: string | null;
		description?: string | null;
		tags?: Array<string> | null;
		role?: string | null;
	}> | null;
};
export type StackOverflowInputs = {
	'stackOverflow.getPostCitation': {
		postId: number | string;
		site?: string;
	};
	'stackOverflow.getPostsComments': {
		ids: Array<number | string> | string;
		site?: string;
	};
	'stackOverflow.getQuestion': {
		questionId: number | string;
		site?: string;
		include?: Array<string> | string;
	};
	'stackOverflow.getQuestionsBatch': {
		ids: Array<number | string> | string;
		site?: string;
		include?: Array<string> | string;
	};
	'stackOverflow.getTag': {
		tag: string;
		site?: string;
		include?: Array<string> | string;
	};
	'stackOverflow.getUser': {
		memberId: number | string;
		site?: string;
	};
	'stackOverflow.getUsersBatch': {
		ids: Array<number | string> | string;
		site?: string;
	};
	'stackOverflow.listPostComments': {
		postId: number | string;
		site?: string;
	};
	'stackOverflow.listPostRevisions': {
		postId: number | string;
		site?: string;
		limit?: number;
		cursor?: string;
	};
	'stackOverflow.listPostTimeline': {
		postId: number | string;
		site?: string;
		types?:
			| Array<'answer' | 'comment' | 'history' | 'review' | 'vote' | 'other'>
			| string;
		limit?: number;
		cursor?: string;
	};
	'stackOverflow.listQuestionAnswers': {
		questionId: number | string;
		site?: string;
		sort?: 'votes' | 'activity' | 'creation';
		order?: 'desc' | 'asc';
		include?: Array<string> | string;
		limit?: number;
		cursor?: string;
	};
	'stackOverflow.listQuestions': {
		site?: string;
		sort?: 'creation' | 'activity' | 'votes' | 'hot' | 'week' | 'month';
		order?: 'desc' | 'asc';
		tagged?: Array<string> | string;
		unanswered?: boolean;
		relatedTo?: number;
		linkedTo?: number;
		createdAfter?: string;
		createdBefore?: string;
		include?: Array<string> | string;
		limit?: number;
		cursor?: string;
	};
	'stackOverflow.listSites': {
		limit?: number;
		cursor?: string;
	};
	'stackOverflow.listTags': {
		site?: string;
		query?: string;
		sort?: 'popular' | 'activity' | 'name';
		order?: 'desc' | 'asc';
		limit?: number;
		cursor?: string;
	};
	'stackOverflow.listUserAnswers': {
		memberId: number | string;
		site?: string;
		sort?: 'activity' | 'creation' | 'votes';
		order?: 'desc' | 'asc';
		include?: Array<string> | string;
		limit?: number;
		cursor?: string;
	};
	'stackOverflow.listUserBadges': {
		memberId: number | string;
		site?: string;
		sort?: 'rank' | 'name' | 'type' | 'awarded';
		order?: 'desc' | 'asc';
		limit?: number;
		cursor?: string;
	};
	'stackOverflow.listUserComments': {
		memberId: number | string;
		site?: string;
		sort?: 'creation' | 'votes';
		order?: 'desc' | 'asc';
		limit?: number;
		cursor?: string;
	};
	'stackOverflow.listUserQuestions': {
		memberId: number | string;
		site?: string;
		sort?: 'activity' | 'creation' | 'votes';
		order?: 'desc' | 'asc';
		include?: Array<string> | string;
		limit?: number;
		cursor?: string;
	};
	'stackOverflow.listUserReputation': {
		memberId: number | string;
		site?: string;
		limit?: number;
		cursor?: string;
	};
	'stackOverflow.listUserTags': {
		memberId: number | string;
		site?: string;
		limit?: number;
		cursor?: string;
	};
	'stackOverflow.searchQuestions': {
		site?: string;
		q?: string;
		title?: string;
		body?: string;
		tagged?: Array<string> | string;
		notTagged?: Array<string> | string;
		user?: number;
		accepted?: boolean;
		closed?: boolean;
		answersMin?: number;
		viewsMin?: number;
		createdAfter?: string;
		createdBefore?: string;
		sort?: 'relevance' | 'creation' | 'activity' | 'votes';
		order?: 'desc' | 'asc';
		mode?: 'full' | 'excerpt';
		include?: Array<string> | string;
		limit?: number;
		cursor?: string;
	};
	'stackOverflow.searchTitles': {
		title: string;
		tagged?: string;
		site?: string;
	};
	'stackOverflow.searchUsers': {
		site?: string;
		name?: string;
		sort?: 'reputation' | 'creation' | 'name' | 'modified';
		order?: 'desc' | 'asc';
		joinedAfter?: string;
		joinedBefore?: string;
		reputationMin?: number;
		reputationMax?: number;
		include?: Array<string> | string;
		limit?: number;
		cursor?: string;
	};
};
export type StackOverflowOutputs = {
	'stackOverflow.getPostCitation': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		site?: string | null;
		postId?: number | null;
		bibtex?: string | null;
		amsref?: string | null;
		exampleHtml?: string | null;
	}>;
	'stackOverflow.getPostsComments': SocialfetchResult<{
		site?: string | null;
		posts?: Array<{
			postId?: number | null;
			lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
			postType?: 'question' | 'answer' | (string & {}) | null | null;
			commentCount?: number | null;
			commentsComplete?: boolean | null;
			comments?: Array<Comment> | null;
		}> | null;
	}>;
	'stackOverflow.getQuestion': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		site?: string | null;
		question?: Question | null;
	}>;
	'stackOverflow.getQuestionsBatch': SocialfetchResult<{
		site?: string | null;
		questions?: Array<{
			id?: number | null;
			lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
			question?: Question | null;
		}> | null;
	}>;
	'stackOverflow.getTag': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		site?: string | null;
		tag?: Tag | null;
		wiki?: {
			excerpt?: string | null;
			bodyHtml?: string | null;
			excerptEditedAt?: string | null;
			bodyEditedAt?: string | null;
		} | null;
		synonyms?: Array<{
			fromTag?: string | null;
			toTag?: string | null;
			appliedCount?: number | null;
			createdAt?: string | null;
			lastAppliedAt?: string | null;
		}> | null;
		synonymsComplete?: boolean | null;
		related?: Array<Tag> | null;
		topAnswerers?: Array<{
			user?: Author | null;
			postCount?: number | null;
			score?: number | null;
		}> | null;
	}>;
	'stackOverflow.getUser': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		site?: string | null;
		user?: User | null;
	}>;
	'stackOverflow.getUsersBatch': SocialfetchResult<{
		site?: string | null;
		users?: Array<{
			id?: number | null;
			lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
			user?: User | null;
		}> | null;
	}>;
	'stackOverflow.listPostComments': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		site?: string | null;
		postId?: number | null;
		comments?: Array<Comment> | null;
		complete?: boolean | null;
	}>;
	'stackOverflow.listPostRevisions': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		site?: string | null;
		postId?: number | null;
		revisions?: Array<{
			guid?: string | null;
			number?: number | null;
			type?: string | null;
			postId?: number | null;
			postType?: string | null;
			createdAt?: string | null;
			author?: Author | null;
			comment?: string | null;
			isRollback?: boolean | null;
			setCommunityWiki?: boolean | null;
			title?: string | null;
			tags?: Array<string> | null;
			bodyHtml?: string | null;
			previousTitle?: string | null;
			previousTags?: Array<string> | null;
			previousBodyHtml?: string | null;
		}> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
		limitReached?: boolean | null;
	}>;
	'stackOverflow.listPostTimeline': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		site?: string | null;
		postId?: number | null;
		title?: string | null;
		license?: string | null;
		events?: Array<{
			id?: string | null;
			type?:
				| 'answer'
				| 'comment'
				| 'history'
				| 'review'
				| 'vote'
				| 'other'
				| (string & {})
				| null;
			at?: string | null;
			action?: string | null;
			actor?: {
				id?: number | null;
				name?: string | null;
				url?: string | null;
			} | null;
			license?: string | null;
			detail?: string | null;
			linkedPostId?: number | null;
			isDeleted?: boolean | null;
		}> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
	}>;
	'stackOverflow.listQuestionAnswers': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		site?: string | null;
		questionId?: number | null;
		answers?: Array<Answer> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
		limitReached?: boolean | null;
	}>;
	'stackOverflow.listQuestions': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		site?: string | null;
		questions?: Array<Question> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
		limitReached?: boolean | null;
	}>;
	'stackOverflow.listSites': SocialfetchResult<{
		sites?: Array<{
			apiName?: string | null;
			name?: string | null;
			url?: string | null;
			kind?: 'main_site' | 'meta_site' | (string & {}) | null | null;
			state?: string | null;
			audience?: string | null;
			aliases?: Array<string> | null;
			relatedSites?: Array<{
				relation?: string | null;
				name?: string | null;
				apiName?: string | null;
				url?: string | null;
			}> | null;
			launchedAt?: string | null;
			openBetaAt?: string | null;
			closedBetaAt?: string | null;
			markdownExtensions?: Array<string> | null;
		}> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
		limitReached?: boolean | null;
	}>;
	'stackOverflow.listTags': SocialfetchResult<{
		site?: string | null;
		tags?: Array<Tag> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
		limitReached?: boolean | null;
		approximate?: boolean | null;
	}>;
	'stackOverflow.listUserAnswers': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		site?: string | null;
		memberId?: number | null;
		answers?: Array<Answer> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
		limitReached?: boolean | null;
	}>;
	'stackOverflow.listUserBadges': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		site?: string | null;
		memberId?: number | null;
		badges?: Array<{
			id?: number | null;
			name?: string | null;
			rank?: 'bronze' | 'silver' | 'gold' | (string & {}) | null | null;
			type?: 'named' | 'tag_based' | (string & {}) | null | null;
			awardCount?: number | null;
			url?: string | null;
		}> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
		limitReached?: boolean | null;
	}>;
	'stackOverflow.listUserComments': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		site?: string | null;
		memberId?: number | null;
		comments?: Array<Comment> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
		limitReached?: boolean | null;
	}>;
	'stackOverflow.listUserQuestions': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		site?: string | null;
		memberId?: number | null;
		questions?: Array<Question> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
		limitReached?: boolean | null;
	}>;
	'stackOverflow.listUserReputation': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		site?: string | null;
		memberId?: number | null;
		events?: Array<{
			at?: string | null;
			change?: number | null;
			voteType?: string | null;
			postId?: number | null;
			postType?: string | null;
		}> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
		limitReached?: boolean | null;
	}>;
	'stackOverflow.listUserTags': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		site?: string | null;
		memberId?: number | null;
		tags?: Array<{
			tag?: string | null;
			questionCount?: number | null;
			questionScore?: number | null;
			answerCount?: number | null;
			answerScore?: number | null;
		}> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
		limitReached?: boolean | null;
	}>;
	'stackOverflow.searchQuestions': SocialfetchResult<{
		site?: string | null;
		mode?: 'full' | 'excerpt' | (string & {}) | null;
		questions?: Array<Question> | null;
		excerpts?: Array<{
			itemType?: 'question' | 'answer' | (string & {}) | null;
			questionId?: number | null;
			answerId?: number | null;
			title?: string | null;
			url?: string | null;
			excerptHtml?: string | null;
			bodyHtml?: string | null;
			tags?: Array<string> | null;
			score?: number | null;
			questionScore?: number | null;
			isAnswered?: boolean | null;
			hasAcceptedAnswer?: boolean | null;
			isAccepted?: boolean | null;
			answerCount?: number | null;
			createdAt?: string | null;
			lastActivityAt?: string | null;
			equivalentTagSearch?: boolean | null;
		}> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
		limitReached?: boolean | null;
	}>;
	'stackOverflow.searchTitles': SocialfetchResult<{
		site?: string | null;
		matches?: Array<{
			id?: number | null;
			url?: string | null;
			slug?: string | null;
			title?: string | null;
			excerpt?: string | null;
			answerCount?: number | null;
			hasAcceptedAnswer?: boolean | null;
			askedAt?: string | null;
			author?: {
				id?: number | null;
				name?: string | null;
			} | null;
		}> | null;
	}>;
	'stackOverflow.searchUsers': SocialfetchResult<{
		site?: string | null;
		users?: Array<User> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
		limitReached?: boolean | null;
	}>;
};

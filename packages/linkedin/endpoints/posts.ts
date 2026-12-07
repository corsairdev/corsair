import { logEventFromContext } from 'corsair/core';
import { LinkedInAPIError, makeAuthenticatedLinkedInRequest } from '../client';
import type { LinkedInEndpoints } from '../index';
import { encodeUrnPath } from '../restli';
import type { LinkedInEndpointOutputs } from './types';

// The Posts API rejects a create without distribution. MAIN_FEED with no
// target entities and no third-party channels is an ordinary organic post.
const MAIN_FEED_DISTRIBUTION = {
	feedDistribution: 'MAIN_FEED',
	targetEntities: [],
	thirdPartyDistributionChannels: [],
} as const;

type ArticleFields = {
	article_url?: string;
	article_title?: string;
	article_description?: string;
	article_thumbnail?: string;
};

// ArticleContent: source and title are required (LinkedIn does not scrape the
// URL); thumbnail is an image URN from the Images API.
function articleContent(input: ArticleFields): Record<string, unknown> {
	const article: Record<string, unknown> = { source: input.article_url };
	if (input.article_title) article.title = input.article_title;
	if (input.article_description)
		article.description = input.article_description;
	if (input.article_thumbnail) article.thumbnail = input.article_thumbnail;
	return article;
}

/**
 * POSTs a post to /rest/posts. LinkedIn answers 201 with an empty body and
 * the new post's URN in the x-restli-id header.
 */
async function createRestPost(
	ctx: Parameters<LinkedInEndpoints['CreatePost']>[0],
	body: Record<string, unknown>,
): Promise<{ id: string }> {
	const postId = await makeAuthenticatedLinkedInRequest<unknown>(
		'/rest/posts',
		ctx,
		{ method: 'POST', body, responseHeader: 'x-restli-id' },
	);
	if (typeof postId === 'string' && postId.length > 0) {
		return { id: postId };
	}
	// A 2xx without the header means LinkedIn most likely created the post,
	// so retrying could post it twice; say so instead of reporting a failure.
	throw new LinkedInAPIError(
		'LinkedIn accepted the post but returned no x-restli-id header. Check the author feed before retrying, the post was probably created.',
	);
}

/** Accepts a URN, or a bare numeric id that is wrapped as urn:li:{type}:{id}. */
function toPostUrn(value: string, type: 'share' | 'ugcPost'): string {
	return value.startsWith('urn:li:') ? value : `urn:li:${type}:${value}`;
}

async function deleteRestPost(
	ctx: Parameters<LinkedInEndpoints['DeletePost']>[0],
	postUrn: string,
): Promise<void> {
	// Idempotent: LinkedIn returns 204 for a post that is already deleted.
	await makeAuthenticatedLinkedInRequest<void>(
		`/rest/posts/${encodeUrnPath(postUrn)}`,
		ctx,
		{ method: 'DELETE' },
	);
}

export const createPost: LinkedInEndpoints['CreatePost'] = async (
	ctx,
	input,
) => {
	// The schema refuses this too, but a caller can reach the handler without
	// it; publishing a text-only post and dropping the alt text would hide
	// that the image is missing.
	if (input.image_alt_text && !input.image_urn) {
		throw new LinkedInAPIError(
			'image_alt_text requires image_urn: attach the image the alt text describes.',
			400,
			'invalid_input',
		);
	}
	const body: Record<string, unknown> = {
		author: input.author,
		commentary: input.commentary,
		visibility: input.visibility ?? 'PUBLIC',
		distribution: MAIN_FEED_DISTRIBUTION,
		lifecycleState: input.lifecycleState ?? 'PUBLISHED',
	};

	if (input.isReshareDisabledByAuthor !== undefined) {
		body.isReshareDisabledByAuthor = input.isReshareDisabledByAuthor;
	}

	if (input.article_url) {
		body.content = { article: articleContent(input) };
	} else if (input.image_urn) {
		const media: Record<string, unknown> = { id: input.image_urn };
		if (input.image_alt_text) media.altText = input.image_alt_text;
		body.content = { media };
	}

	const result = await createRestPost(ctx, body);

	await logEventFromContext(
		ctx,
		'linkedin.posts.create',
		{ ...input },
		'completed',
	);
	return result;
};

export const createArticleShare: LinkedInEndpoints['CreateArticleShare'] =
	async (ctx, input) => {
		// Formerly a /v2/ugcPosts ShareContent call. LinkedIn's Posts API
		// replaces ugcPosts, so the same inputs now build a /rest/posts
		// article post: shareCommentary -> commentary, media originalUrl/title/
		// description -> content.article source/title/description.
		const body: Record<string, unknown> = {
			author: input.authorUrn,
			commentary: input.text ?? '',
			visibility: input.visibility ?? 'PUBLIC',
			distribution: MAIN_FEED_DISTRIBUTION,
			lifecycleState: input.lifecycleState ?? 'PUBLISHED',
			content: { article: articleContent(input) },
		};

		const result = await createRestPost(ctx, body);

		await logEventFromContext(
			ctx,
			'linkedin.posts.createArticleShare',
			{ ...input },
			'completed',
		);
		return result;
	};

export const getPostContent: LinkedInEndpoints['GetPostContent'] = async (
	ctx,
	input,
) => {
	const result = await makeAuthenticatedLinkedInRequest<
		LinkedInEndpointOutputs['GetPostContent']
	>(`/rest/posts/${encodeUrnPath(input.post_urn)}`, ctx, {
		method: 'GET',
		query: { viewContext: input.view_context },
	});

	await logEventFromContext(
		ctx,
		'linkedin.posts.getContent',
		{ ...input },
		'completed',
	);
	return result;
};

export const listPosts: LinkedInEndpoints['ListPosts'] = async (ctx, input) => {
	const result = await makeAuthenticatedLinkedInRequest<
		LinkedInEndpointOutputs['ListPosts']
	>('/rest/posts', ctx, {
		method: 'GET',
		query: {
			author: input.author,
			q: 'author',
			start: input.start,
			count: input.count,
			sortBy: input.sort_by,
			viewContext: input.view_context,
		},
		headers: { 'X-RestLi-Method': 'FINDER' },
	});

	await logEventFromContext(
		ctx,
		'linkedin.posts.list',
		{ ...input },
		'completed',
	);
	return result;
};

export const deletePost: LinkedInEndpoints['DeletePost'] = async (
	ctx,
	input,
) => {
	await deleteRestPost(ctx, input.post_id);

	await logEventFromContext(
		ctx,
		'linkedin.posts.delete',
		{ ...input },
		'completed',
	);
	return { success: true };
};

export const deleteSharePost: LinkedInEndpoints['DeleteSharePost'] = async (
	ctx,
	input,
) => {
	// The Shares API (/v2/shares) is retired; the Posts API deletes shares
	// by their urn:li:share URN.
	await deleteRestPost(ctx, toPostUrn(input.share_id, 'share'));

	await logEventFromContext(
		ctx,
		'linkedin.posts.deleteShare',
		{ ...input },
		'completed',
	);
	return { success: true };
};

export const deleteUgcPost: LinkedInEndpoints['DeleteUgcPost'] = async (
	ctx,
	input,
) => {
	// The Posts API replaces /v2/ugcPosts and deletes urn:li:ugcPost URNs.
	await deleteRestPost(ctx, toPostUrn(input.ugc_post_urn, 'ugcPost'));

	await logEventFromContext(
		ctx,
		'linkedin.posts.deleteUgc',
		{ ...input },
		'completed',
	);
	return { success: true };
};

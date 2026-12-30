import { logEventFromContext } from 'corsair/core';
import { z } from 'zod';
import {
	InstagramAPIError,
	makeAuthenticatedInstagramRequest,
} from '../client';
import type { InstagramEndpoints } from '../index';
import type { InstagramEndpointOutputs } from './types';
import { InstagramEndpointInputSchemas } from './types';

const PagingSchema = z
	.object({
		cursors: z.object({ after: z.string().optional() }).optional(),
		next: z.string().optional(),
	})
	.optional();
const SharedAccountsSchema = z.object({
	data: z.array(z.object({ id: z.string(), username: z.string().optional() })),
	paging: PagingSchema,
});
const LinkedPagesSchema = z.object({
	data: z.array(
		z.object({
			id: z.string(),
			name: z.string().optional(),
			instagram_business_account: z
				.object({ id: z.string(), username: z.string().optional() })
				.optional(),
		}),
	),
	paging: PagingSchema,
});

/** Graph's code for a field or edge this kind of token doesn't have. */
const NO_SUCH_FIELD = 100;
/** Marks a cursor from the linked Pages, so the next page asks the same list. */
const PAGES_CURSOR = 'pages:';

// Graph sends a cursor on the last page too; only `next` says there is more.
const nextCursor = (paging: z.infer<typeof PagingSchema>) =>
	paging?.next ? paging.cursors?.after : undefined;

export const listAccounts: InstagramEndpoints['ListAccounts'] = async (
	ctx,
	input,
) => {
	const { limit, after } =
		InstagramEndpointInputSchemas.ListAccounts.parse(input);

	// Only a Unified Login's token lists its accounts here. Facebook Login's
	// gets an empty list, and names them through the Pages they are linked to.
	const sharedAccounts = async () => {
		try {
			return SharedAccountsSchema.parse(
				await makeAuthenticatedInstagramRequest(
					'/me/assigned_instagram_accounts',
					ctx,
					{ method: 'GET', query: { fields: 'id,username', limit, after } },
				),
			);
		} catch (error) {
			if (
				!after &&
				error instanceof InstagramAPIError &&
				error.code === NO_SUCH_FIELD
			) {
				return null;
			}
			throw error;
		}
	};
	const linkedPages = async () =>
		LinkedPagesSchema.parse(
			await makeAuthenticatedInstagramRequest('/me/accounts', ctx, {
				method: 'GET',
				query: {
					fields: 'id,name,instagram_business_account{id,username}',
					limit,
					after: after?.slice(PAGES_CURSOR.length),
				},
			}),
		);

	const shared = after?.startsWith(PAGES_CURSOR)
		? null
		: await sharedAccounts();
	let result: InstagramEndpointOutputs['ListAccounts'];
	if (shared && (after || shared.data.length)) {
		result = {
			data: shared.data.map(({ id, username }) => ({ ig_id: id, username })),
			next_cursor: nextCursor(shared.paging),
		};
	} else {
		const pages = await linkedPages();
		const next = nextCursor(pages.paging);
		result = {
			data: pages.data.flatMap(({ id, name, instagram_business_account }) =>
				instagram_business_account
					? [
							{
								ig_id: instagram_business_account.id,
								username: instagram_business_account.username,
								page_id: id,
								page_name: name,
							},
						]
					: [],
			),
			next_cursor: next && `${PAGES_CURSOR}${next}`,
		};
	}

	await logEventFromContext(
		ctx,
		'instagram.profile.listAccounts',
		{ ...input },
		'completed',
	);

	return result;
};

export const get: InstagramEndpoints['GetInstagramUser'] = async (
	ctx,
	input,
) => {
	const result = await makeAuthenticatedInstagramRequest<
		InstagramEndpointOutputs['GetInstagramUser']
	>(`/${input.ig_id}`, ctx, {
		method: 'GET',
		query: {
			fields: input.q,
		},
	});

	if (result && ctx.db.users) {
		try {
			const res = await ctx.db.users.upsertByEntityId(input.ig_id, {
				...result,
			});
		} catch (err) {
			console.warn('error to save instagram account details into database');
		}
	}

	await logEventFromContext(
		ctx,
		'instagram.profile.getInstagramUser',
		{ ...input },
		'completed',
	);

	return result;
};

export const insights: InstagramEndpoints['GetAccountInsights'] = async (
	ctx,
	input,
) => {
	const result = await makeAuthenticatedInstagramRequest<
		InstagramEndpointOutputs['GetAccountInsights']
	>(`/${input.ig_id}/insights`, ctx, {
		method: 'GET',
		query: {
			metric: input.metric,
			period: input.period,
			timeframe: input.timeframe,
			metric_type: input.metric_type,
			breakdown: input.breakdown,
			since: input.since,
			until: input.until,
		},
	});

	await logEventFromContext(
		ctx,
		'instagram.profile.insights',
		{ ...input },
		'completed',
	);

	return result;
};

export const contentPublishingLimit: InstagramEndpoints['GetIgUserContentPublishingLimit'] =
	async (ctx, input) => {
		const result = await makeAuthenticatedInstagramRequest<
			InstagramEndpointOutputs['GetIgUserContentPublishingLimit']
		>(`/${input.ig_id}/content_publishing_limit`, ctx, {
			method: 'GET',
			query: {
				fields: 'config,quota_usage',
			},
		});

		await logEventFromContext(
			ctx,
			'instagram.profile.contentPublishingLimit',
			{ ...input },
			'completed',
		);

		return result;
	};

export const liveMedia: InstagramEndpoints['GetIgUserLiveMedia'] = async (
	ctx,
	input,
) => {
	const result = await makeAuthenticatedInstagramRequest<
		InstagramEndpointOutputs['GetIgUserLiveMedia']
	>(`/${input.ig_id}/live_media`, ctx, {
		method: 'GET',
		query: {
			fields: input.fields,
			after: input.after,
			before: input.before,
		},
	});

	await logEventFromContext(
		ctx,
		'instagram.profile.liveMedia',
		{ ...input },
		'completed',
	);

	return result;
};

export const stories: InstagramEndpoints['GetIgUserStories'] = async (
	ctx,
	input,
) => {
	const result = await makeAuthenticatedInstagramRequest<
		InstagramEndpointOutputs['GetIgUserStories']
	>(`/${input.ig_id}/stories`, ctx, {
		method: 'GET',
		query: {
			fields: input.fields,
			after: input.after,
			before: input.before,
		},
	});

	await logEventFromContext(
		ctx,
		'instagram.profile.stories',
		{ ...input },
		'completed',
	);

	return result;
};

export const tags: InstagramEndpoints['GetIgUserTags'] = async (ctx, input) => {
	const result = await makeAuthenticatedInstagramRequest<
		InstagramEndpointOutputs['GetIgUserTags']
	>(`/${input.ig_id}/tags`, ctx, {
		method: 'GET',
		query: {
			fields: input.fields,
			after: input.after,
			before: input.before,
		},
	});

	await logEventFromContext(
		ctx,
		'instagram.profile.tags',
		{ ...input },
		'completed',
	);

	return result;
};

export const replyMentions: InstagramEndpoints['ReplyToIgUserMentions'] =
	async (ctx, input) => {
		const result = await makeAuthenticatedInstagramRequest<
			InstagramEndpointOutputs['ReplyToIgUserMentions']
		>(`/${input.mention_id}/comments`, ctx, {
			method: 'POST',
			body: {
				message: input.message,
			},
		});

		await logEventFromContext(
			ctx,
			'instagram.profile.replyMentions',
			{ ...input },
			'completed',
		);

		return result;
	};

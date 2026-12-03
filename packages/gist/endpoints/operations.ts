import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import { API_BASE, callApi, queryString, toRecords } from '../client';
import type { GistContext } from '../context';
import { RecordEntity } from '../schema/database';
import type { RecordsResult } from './types';
import {
	CommentsCreateInput,
	CommentsDeleteInput,
	CommentsGetInput,
	CommentsListInput,
	CommentsUpdateInput,
	GistsCheckStarInput,
	GistsCreateInput,
	GistsDeleteInput,
	GistsForkInput,
	GistsGetInput,
	GistsGetRevisionInput,
	GistsListCommitsInput,
	GistsListForksInput,
	GistsListForUserInput,
	GistsListInput,
	GistsListPublicInput,
	GistsListStarredInput,
	GistsStarInput,
	GistsUnstarInput,
	GistsUpdateInput,
	RecordsResultSchema,
} from './types';

async function save(ctx: GistContext, result: RecordsResult) {
	const table = ctx.database ? ctx.db.records : undefined;
	if (!table) return;
	for (const row of result.records) {
		const parsed = RecordEntity.safeParse(row);
		if (!parsed.success) continue;
		try {
			await table.upsertByEntityId(parsed.data.id, parsed.data);
		} catch {
			console.warn('Failed to save GitHub Gists record');
		}
	}
}

/** GET /gists */
export const gistsList: CorsairEndpoint<
	GistContext,
	z.infer<typeof GistsListInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = GistsListInput.parse(input);
	const url =
		'/gists' +
		queryString([
			['per_page', parsed.per_page],
			['page', parsed.page],
		]);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'gist.gists.list',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /gists/public */
export const gistsListPublic: CorsairEndpoint<
	GistContext,
	z.infer<typeof GistsListPublicInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = GistsListPublicInput.parse(input);
	const url =
		'/gists/public' +
		queryString([
			['per_page', parsed.per_page],
			['page', parsed.page],
		]);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'gist.gists.listPublic',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /gists/starred */
export const gistsListStarred: CorsairEndpoint<
	GistContext,
	z.infer<typeof GistsListStarredInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = GistsListStarredInput.parse(input);
	const url =
		'/gists/starred' +
		queryString([
			['per_page', parsed.per_page],
			['page', parsed.page],
		]);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'gist.gists.listStarred',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /users/{username}/gists */
export const gistsListForUser: CorsairEndpoint<
	GistContext,
	z.infer<typeof GistsListForUserInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = GistsListForUserInput.parse(input);
	const url =
		'/users/' +
		encodeURIComponent(parsed.username) +
		'/gists' +
		queryString([
			['per_page', parsed.per_page],
			['page', parsed.page],
		]);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'gist.gists.listForUser',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /gists/{gist_id} */
export const gistsGet: CorsairEndpoint<
	GistContext,
	z.infer<typeof GistsGetInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = GistsGetInput.parse(input);
	const url = '/gists/' + encodeURIComponent(parsed.gist_id);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'gist.gists.get',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /gists/{gist_id}/{sha} */
export const gistsGetRevision: CorsairEndpoint<
	GistContext,
	z.infer<typeof GistsGetRevisionInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = GistsGetRevisionInput.parse(input);
	const url =
		'/gists/' +
		encodeURIComponent(parsed.gist_id) +
		'/' +
		encodeURIComponent(parsed.sha);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'gist.gists.getRevision',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** POST /gists */
export const gistsCreate: CorsairEndpoint<
	GistContext,
	z.infer<typeof GistsCreateInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = GistsCreateInput.parse(input);
	const url = '/gists';
	const payload = parsed.body;
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'POST', url, payload)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'gist.gists.create',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** PATCH /gists/{gist_id} */
export const gistsUpdate: CorsairEndpoint<
	GistContext,
	z.infer<typeof GistsUpdateInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = GistsUpdateInput.parse(input);
	const url = '/gists/' + encodeURIComponent(parsed.gist_id);
	const payload = parsed.body;
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'PATCH', url, payload)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'gist.gists.update',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** DELETE /gists/{gist_id} */
export const gistsDelete: CorsairEndpoint<
	GistContext,
	z.infer<typeof GistsDeleteInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = GistsDeleteInput.parse(input);
	const url = '/gists/' + encodeURIComponent(parsed.gist_id);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'DELETE', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'gist.gists.delete',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /gists/{gist_id}/commits */
export const gistsListCommits: CorsairEndpoint<
	GistContext,
	z.infer<typeof GistsListCommitsInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = GistsListCommitsInput.parse(input);
	const url =
		'/gists/' +
		encodeURIComponent(parsed.gist_id) +
		'/commits' +
		queryString([
			['per_page', parsed.per_page],
			['page', parsed.page],
		]);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'gist.gists.listCommits',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** POST /gists/{gist_id}/forks */
export const gistsFork: CorsairEndpoint<
	GistContext,
	z.infer<typeof GistsForkInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = GistsForkInput.parse(input);
	const url = '/gists/' + encodeURIComponent(parsed.gist_id) + '/forks';
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'POST', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'gist.gists.fork',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /gists/{gist_id}/forks */
export const gistsListForks: CorsairEndpoint<
	GistContext,
	z.infer<typeof GistsListForksInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = GistsListForksInput.parse(input);
	const url =
		'/gists/' +
		encodeURIComponent(parsed.gist_id) +
		'/forks' +
		queryString([
			['per_page', parsed.per_page],
			['page', parsed.page],
		]);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'gist.gists.listForks',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /gists/{gist_id}/star */
export const gistsCheckStar: CorsairEndpoint<
	GistContext,
	z.infer<typeof GistsCheckStarInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = GistsCheckStarInput.parse(input);
	const url = '/gists/' + encodeURIComponent(parsed.gist_id) + '/star';
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'gist.gists.checkStar',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** PUT /gists/{gist_id}/star */
export const gistsStar: CorsairEndpoint<
	GistContext,
	z.infer<typeof GistsStarInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = GistsStarInput.parse(input);
	const url = '/gists/' + encodeURIComponent(parsed.gist_id) + '/star';
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'PUT', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'gist.gists.star',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** DELETE /gists/{gist_id}/star */
export const gistsUnstar: CorsairEndpoint<
	GistContext,
	z.infer<typeof GistsUnstarInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = GistsUnstarInput.parse(input);
	const url = '/gists/' + encodeURIComponent(parsed.gist_id) + '/star';
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'DELETE', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'gist.gists.unstar',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /gists/{gist_id}/comments */
export const commentsList: CorsairEndpoint<
	GistContext,
	z.infer<typeof CommentsListInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = CommentsListInput.parse(input);
	const url =
		'/gists/' +
		encodeURIComponent(parsed.gist_id) +
		'/comments' +
		queryString([
			['per_page', parsed.per_page],
			['page', parsed.page],
		]);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'gist.comments.list',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** POST /gists/{gist_id}/comments */
export const commentsCreate: CorsairEndpoint<
	GistContext,
	z.infer<typeof CommentsCreateInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = CommentsCreateInput.parse(input);
	const url = '/gists/' + encodeURIComponent(parsed.gist_id) + '/comments';
	const payload = parsed.body;
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'POST', url, payload)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'gist.comments.create',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /gists/{gist_id}/comments/{comment_id} */
export const commentsGet: CorsairEndpoint<
	GistContext,
	z.infer<typeof CommentsGetInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = CommentsGetInput.parse(input);
	const url =
		'/gists/' +
		encodeURIComponent(parsed.gist_id) +
		'/comments/' +
		encodeURIComponent(parsed.comment_id);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'gist.comments.get',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** PATCH /gists/{gist_id}/comments/{comment_id} */
export const commentsUpdate: CorsairEndpoint<
	GistContext,
	z.infer<typeof CommentsUpdateInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = CommentsUpdateInput.parse(input);
	const url =
		'/gists/' +
		encodeURIComponent(parsed.gist_id) +
		'/comments/' +
		encodeURIComponent(parsed.comment_id);
	const payload = parsed.body;
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'PATCH', url, payload)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'gist.comments.update',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** DELETE /gists/{gist_id}/comments/{comment_id} */
export const commentsDelete: CorsairEndpoint<
	GistContext,
	z.infer<typeof CommentsDeleteInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = CommentsDeleteInput.parse(input);
	const url =
		'/gists/' +
		encodeURIComponent(parsed.gist_id) +
		'/comments/' +
		encodeURIComponent(parsed.comment_id);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'DELETE', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'gist.comments.delete',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

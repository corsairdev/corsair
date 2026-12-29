import { makeRizamoRequest } from '../client';
import type { RizamoEndpoints } from '../index';
import { logCall } from './log';
import { keepPosts } from './store';
import type {
	PostsCreateResponse,
	PostsDeleteResponse,
	PostsGetResponse,
	PostsListResponse,
	PostsPublishResponse,
	PostsUpdateResponse,
	PostsValidateResponse,
} from './types';

/** GET /v1/posts */
export const list: RizamoEndpoints['postsList'] = async (ctx, input) => {
	const answer = await makeRizamoRequest<PostsListResponse>(ctx.key, {
		method: 'GET',
		url: 'posts',
		query: input,
	});
	await keepPosts(ctx, answer.items);
	await logCall(ctx, 'posts.list', input);
	return answer;
};

/** GET /v1/posts/{id} */
export const get: RizamoEndpoints['postsGet'] = async (ctx, input) => {
	const post = await makeRizamoRequest<PostsGetResponse>(ctx.key, {
		method: 'GET',
		url: 'posts/{id}',
		path: { id: input.id },
	});
	await keepPosts(ctx, [post]);
	await logCall(ctx, 'posts.get', input);
	return post;
};

/** POST /v1/posts/validate, which creates nothing */
export const validate: RizamoEndpoints['postsValidate'] = async (
	ctx,
	input,
) => {
	const answer = await makeRizamoRequest<PostsValidateResponse>(ctx.key, {
		method: 'POST',
		url: 'posts/validate',
		body: input,
		readOnly: true,
	});
	await logCall(ctx, 'posts.validate', input);
	return answer;
};

/** POST /v1/posts */
export const create: RizamoEndpoints['postsCreate'] = async (ctx, input) => {
	const { idempotencyKey, ...body } = input;
	const post = await makeRizamoRequest<PostsCreateResponse>(ctx.key, {
		method: 'POST',
		url: 'posts',
		body,
		idempotencyKey,
	});
	await keepPosts(ctx, [post]);
	await logCall(ctx, 'posts.create', body);
	return post;
};

/** PATCH /v1/posts/{id} */
export const update: RizamoEndpoints['postsUpdate'] = async (ctx, input) => {
	const { id, ...body } = input;
	const post = await makeRizamoRequest<PostsUpdateResponse>(ctx.key, {
		method: 'PATCH',
		url: 'posts/{id}',
		path: { id },
		body,
	});
	await keepPosts(ctx, [post]);
	await logCall(ctx, 'posts.update', input);
	return post;
};

/** POST /v1/posts/{id}/publish */
export const publish: RizamoEndpoints['postsPublish'] = async (ctx, input) => {
	const { id, idempotencyKey } = input;
	const post = await makeRizamoRequest<PostsPublishResponse>(ctx.key, {
		method: 'POST',
		url: 'posts/{id}/publish',
		path: { id },
		idempotencyKey,
	});
	await keepPosts(ctx, [post]);
	await logCall(ctx, 'posts.publish', { id });
	return post;
};

/** DELETE /v1/posts/{id} */
export const remove: RizamoEndpoints['postsDelete'] = async (ctx, input) => {
	const post = await makeRizamoRequest<PostsDeleteResponse>(ctx.key, {
		method: 'DELETE',
		url: 'posts/{id}',
		path: { id: input.id },
	});
	await keepPosts(ctx, [post]);
	await logCall(ctx, 'posts.delete', input);
	return post;
};

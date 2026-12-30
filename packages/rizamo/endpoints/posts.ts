import type { RizamoEndpoints } from '../index';
import { call } from './call';
import { logCall } from './log';
import { keepPosts } from './store';

/** GET /v1/posts */
export const list: RizamoEndpoints['postsList'] = async (ctx, input) => {
	const answer = await call(ctx, 'postsList', input, (query) => ({
		method: 'GET',
		url: 'posts',
		query,
	}));
	await keepPosts(ctx, answer.items);
	await logCall(ctx, 'posts.list', input);
	return answer;
};

/** GET /v1/posts/{id} */
export const get: RizamoEndpoints['postsGet'] = async (ctx, input) => {
	const post = await call(ctx, 'postsGet', input, ({ id }) => ({
		method: 'GET',
		url: 'posts/{id}',
		path: { id },
	}));
	await keepPosts(ctx, [post]);
	await logCall(ctx, 'posts.get', input);
	return post;
};

/** POST /v1/posts/validate, which creates nothing */
export const validate: RizamoEndpoints['postsValidate'] = async (
	ctx,
	input,
) => {
	const answer = await call(ctx, 'postsValidate', input, (body) => ({
		method: 'POST',
		url: 'posts/validate',
		body,
		readOnly: true,
	}));
	await logCall(ctx, 'posts.validate', input);
	return answer;
};

/** POST /v1/posts */
export const create: RizamoEndpoints['postsCreate'] = async (ctx, input) => {
	const post = await call(
		ctx,
		'postsCreate',
		input,
		({ idempotencyKey, ...body }) => ({
			method: 'POST',
			url: 'posts',
			body,
			idempotencyKey,
		}),
	);
	await keepPosts(ctx, [post]);
	await logCall(ctx, 'posts.create', input);
	return post;
};

/** PATCH /v1/posts/{id} */
export const update: RizamoEndpoints['postsUpdate'] = async (ctx, input) => {
	const post = await call(ctx, 'postsUpdate', input, ({ id, ...body }) => ({
		method: 'PATCH',
		url: 'posts/{id}',
		path: { id },
		body,
	}));
	await keepPosts(ctx, [post]);
	await logCall(ctx, 'posts.update', input);
	return post;
};

/** POST /v1/posts/{id}/publish */
export const publish: RizamoEndpoints['postsPublish'] = async (ctx, input) => {
	const post = await call(
		ctx,
		'postsPublish',
		input,
		({ id, idempotencyKey }) => ({
			method: 'POST',
			url: 'posts/{id}/publish',
			path: { id },
			idempotencyKey,
		}),
	);
	await keepPosts(ctx, [post]);
	await logCall(ctx, 'posts.publish', input);
	return post;
};

/** DELETE /v1/posts/{id} */
export const remove: RizamoEndpoints['postsDelete'] = async (ctx, input) => {
	const post = await call(ctx, 'postsDelete', input, ({ id }) => ({
		method: 'DELETE',
		url: 'posts/{id}',
		path: { id },
	}));
	await keepPosts(ctx, [post]);
	await logCall(ctx, 'posts.delete', input);
	return post;
};

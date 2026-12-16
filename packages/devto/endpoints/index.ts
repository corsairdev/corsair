import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestSpec } from '../client';
import { send } from '../client';
import type { DevtoContext } from '../index';

function operation<Input extends z.ZodType, Output extends z.ZodType>(
	riskLevel: 'read' | 'write' | 'destructive',
	description: string,
	input: Input,
	output: Output,
	wire: (args: z.output<Input>) => RequestSpec,
) {
	const endpoint: CorsairEndpoint<
		DevtoContext,
		z.input<Input>,
		z.output<Output>
	> = async (ctx, args) => {
		const valid = input.safeParse(args);
		if (!valid.success)
			throw new Error(
				'Invalid Devto input (' + valid.error.issues[0]?.code + ')',
			);
		const result = output.safeParse(await send(ctx.key, wire(valid.data)));
		if (!result.success)
			throw new Error(
				riskLevel === 'read'
					? 'Invalid Devto response'
					: 'Invalid Devto response. The change may have succeeded. Check before retrying.',
			);
		return result.data;
	};
	return { endpoint, input, output, riskLevel, description };
}

const numberId = z.int().positive();
const slug = z.string().regex(/^[A-Za-z0-9_-]+$/);
const user = z.object({
	id: numberId,
	username: z.string(),
	name: z.string().nullish(),
	summary: z.string().nullish(),
});
const article = z.object({
	id: numberId,
	title: z.string(),
	description: z.string().nullish(),
	url: z.string().nullish(),
	slug: z.string().nullish(),
	published: z.boolean().optional(),
	published_at: z.string().nullish(),
	tag_list: z.union([z.array(z.string()), z.string()]).optional(),
	comments_count: z.int().optional(),
	public_reactions_count: z.int().optional(),
	body_markdown: z.string().nullish(),
	body_html: z.string().nullish(),
	user: z.object({ username: z.string() }).optional(),
});
const commentFields = z.object({
	id_code: z.string().min(1),
	body_html: z.string(),
	created_at: z.string().optional(),
});
type CommentThread = z.infer<typeof commentFields> & {
	children?: CommentThread[];
};
const comment: z.ZodType<CommentThread> = commentFields.extend({
	children: z.lazy(() => z.array(comment)).optional(),
});
const post = z.strictObject({
	title: z.string().trim().min(1),
	body_markdown: z
		.string()
		.min(1)
		.refine((text) => !text.trimStart().startsWith('---')),
	published: z.boolean(),
	tags: z
		.string()
		.refine((value) => value.split(',').length <= 4)
		.optional(),
	series: z.string().nullish(),
	main_image: z.httpUrl().nullish(),
	canonical_url: z.httpUrl().nullish(),
	description: z.string().optional(),
	organization_id: numberId.nullish(),
});

const operations = {
	'users.me': operation(
		'read',
		'Read the authenticated profile',
		z.strictObject({}),
		user,
		(fields) => ({ method: 'GET', path: `/api/users/me`, fields }),
	),
	'users.get': operation(
		'read',
		'Get a user by ID',
		z.strictObject({ id: numberId }),
		user,
		({ id, ...fields }) => ({
			method: 'GET',
			path: `/api/users/${id}`,
			fields,
		}),
	),
	'articles.mine': operation(
		'read',
		'List my drafts and public posts',
		z.strictObject({
			page: numberId.optional(),
			per_page: numberId.max(1000).optional(),
		}),
		z.array(article),
		(fields) => ({ method: 'GET', path: `/api/articles/me/all`, fields }),
	),
	'articles.drafts': operation(
		'read',
		'List my drafts',
		z.strictObject({
			page: numberId.optional(),
			per_page: numberId.max(1000).optional(),
		}),
		z.array(article),
		(fields) => ({
			method: 'GET',
			path: `/api/articles/me/unpublished`,
			fields,
		}),
	),
	'articles.published': operation(
		'read',
		'List my published posts',
		z.strictObject({
			page: numberId.optional(),
			per_page: numberId.max(1000).optional(),
		}),
		z.array(article),
		(fields) => ({ method: 'GET', path: `/api/articles/me/published`, fields }),
	),
	'articles.latest': operation(
		'read',
		'List the latest posts',
		z.strictObject({
			page: numberId.optional(),
			per_page: numberId.max(1000).optional(),
		}),
		z.array(article),
		(fields) => ({ method: 'GET', path: `/api/articles/latest`, fields }),
	),
	'readingList.list': operation(
		'read',
		'Read saved posts',
		z.strictObject({
			page: numberId.optional(),
			per_page: numberId.max(1000).optional(),
		}),
		z.array(article),
		(fields) => ({ method: 'GET', path: `/api/readinglist`, fields }),
	),
	'articles.list': operation(
		'read',
		'List published articles by tag or author',
		z.strictObject({
			page: numberId.optional(),
			per_page: numberId.max(1000).optional(),
			tag: z.string().optional(),
			tags: z.string().optional(),
			tags_exclude: z.string().optional(),
			username: slug.optional(),
			state: z.enum(['fresh', 'rising', 'all']).optional(),
			top: numberId.optional(),
			collection_id: numberId.optional(),
		}),
		z.array(article),
		(fields) => ({ method: 'GET', path: `/api/articles`, fields }),
	),
	'articles.search': operation(
		'read',
		'Search article titles, tags and content',
		z.strictObject({
			q: z.string().min(1),
			top: numberId.optional(),
			page: numberId.optional(),
			per_page: numberId.max(1000).optional(),
		}),
		z.array(article),
		(fields) => ({ method: 'GET', path: `/api/articles/search`, fields }),
	),
	'articles.get': operation(
		'read',
		'Read one article',
		z.strictObject({ id: numberId }),
		article,
		({ id, ...fields }) => ({
			method: 'GET',
			path: `/api/articles/${id}`,
			fields,
		}),
	),
	'articles.byPath': operation(
		'read',
		'Read a post by username and slug',
		z.strictObject({ username: slug, slug: slug }),
		article,
		({ username, slug, ...fields }) => ({
			method: 'GET',
			path: `/api/articles/${username}/${slug}`,
			fields,
		}),
	),
	'tags.list': operation(
		'read',
		'List tags',
		z.strictObject({
			page: numberId.optional(),
			per_page: numberId.max(1000).optional(),
		}),
		z.array(z.object({ id: numberId, name: z.string() })),
		(fields) => ({ method: 'GET', path: `/api/tags`, fields }),
	),
	'comments.list': operation(
		'read',
		'Read comments on an article',
		z.strictObject({ a_id: numberId, page: numberId.optional() }),
		z.array(comment),
		(fields) => ({ method: 'GET', path: `/api/comments`, fields }),
	),
	'comments.get': operation(
		'read',
		'Get a comment',
		z.strictObject({ id: slug }),
		comment,
		({ id, ...fields }) => ({
			method: 'GET',
			path: `/api/comments/${id}`,
			fields,
		}),
	),
	'articles.create': operation(
		'destructive',
		'Create a draft or publish an article',
		z.strictObject({ article: post }),
		article,
		(fields) => ({ method: 'POST', path: `/api/articles`, fields }),
	),
	'articles.update': operation(
		'destructive',
		'Replace article content and set publication status',
		z.strictObject({ id: numberId, article: post }),
		article,
		({ id, ...fields }) => ({
			method: 'PUT',
			path: `/api/articles/${id}`,
			fields,
		}),
	),
};
export const devtoEndpoints = {
	users: {
		me: operations['users.me'].endpoint,
		get: operations['users.get'].endpoint,
	},
	articles: {
		mine: operations['articles.mine'].endpoint,
		drafts: operations['articles.drafts'].endpoint,
		published: operations['articles.published'].endpoint,
		latest: operations['articles.latest'].endpoint,
		list: operations['articles.list'].endpoint,
		search: operations['articles.search'].endpoint,
		get: operations['articles.get'].endpoint,
		byPath: operations['articles.byPath'].endpoint,
		create: operations['articles.create'].endpoint,
		update: operations['articles.update'].endpoint,
	},
	readingList: { list: operations['readingList.list'].endpoint },
	tags: { list: operations['tags.list'].endpoint },
	comments: {
		list: operations['comments.list'].endpoint,
		get: operations['comments.get'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses literal keys. Each projection below keeps the original
// operation name paired with fields taken only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
export const devtoEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const devtoEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const devtoEndpointInputSchemas = project('input');
export const devtoEndpointOutputSchemas = project('output');

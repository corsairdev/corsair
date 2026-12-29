import { readDesearchBody, requestDesearch } from '../client';
import type { DesearchEndpoint } from '../index';
import { desearchEndpointSchemas, xPosts } from './types';

const web: DesearchEndpoint<'search.web'> = async (ctx, input) => {
	const schema = desearchEndpointSchemas['search.web'];
	const query = schema.input.parse(input);
	const response = await requestDesearch(ctx.key, {
		method: 'GET',
		path: '/web',
		query,
	});
	return readDesearchBody(response, 'json', schema.output);
};

const ranked: DesearchEndpoint<'search.ranked'> = async (ctx, input) => {
	const schema = desearchEndpointSchemas['search.ranked'];
	const body = schema.input.parse(input);
	const response = await requestDesearch(ctx.key, {
		method: 'POST',
		path: '/search',
		body,
	});
	return readDesearchBody(response, 'json', schema.output);
};

const x: DesearchEndpoint<'search.x'> = async (ctx, input) => {
	const schema = desearchEndpointSchemas['search.x'];
	const query = schema.input.parse(input);
	const response = await requestDesearch(ctx.key, {
		method: 'GET',
		path: '/twitter',
		query,
	});
	const posts = await readDesearchBody(response, 'json', xPosts);
	const nextCursor = response.headers.get('x-desearch-next-cursor');
	return nextCursor ? { posts, nextCursor } : { posts };
};

export const Search = { web, ranked, x };

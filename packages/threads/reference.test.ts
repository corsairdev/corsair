import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { threadsEndpointMeta } from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import { threads } from './index';

// Literal requests and responses from Meta's Threads API reference
// (https://developers.facebook.com/documentation/threads/reference) and its
// guides, independent of the generated route table.
const originalFetch = global.fetch;
afterEach(() => {
	global.fetch = originalFetch;
});

const api = () =>
	createCorsair({ plugins: [threads({ key: 'THQVJlonglived' })] }).threads.api;

const post = {
	id: '1234567',
	media_product_type: 'THREADS',
	media_type: 'TEXT_POST',
	permalink: 'https://www.threads.com/@threadsapitestuser/post/abcdefg',
	owner: { id: '1234567' },
	username: 'threadsapitestuser',
	text: 'Today Is Monday',
	topic_tag: 'Mondays',
	timestamp: '2023-10-17T05:42:03+0000',
	shortcode: 'abcdefg',
	is_quote_post: false,
};

it("lists the user's posts and follows the after cursor", async () => {
	const urls: string[] = [];
	global.fetch = jest.fn(async (input, init) => {
		expect(init?.method).toBe('GET');
		expect(new Headers(init?.headers).get('authorization')).toBe(
			'Bearer THQVJlonglived',
		);
		urls.push(String(input));
		return Response.json(
			urls.length === 1
				? {
						data: [post],
						paging: { cursors: { before: 'QVFIUjBlR3', after: 'QVFIUmxtcF' } },
					}
				: { data: [], paging: { cursors: {} } },
		);
	});
	const first = await api().users.listThreads({
		threads_user_id: 'me',
		fields: 'id,media_type,permalink,owner,text,timestamp',
		since: '2023-10-15',
		limit: 1,
	});
	expect(first.data).toEqual([post]);
	await api().users.listThreads({
		threads_user_id: 'me',
		limit: 1,
		after: first.paging?.cursors?.after ?? undefined,
	});
	expect(urls).toEqual([
		'https://graph.threads.com/v1.0/me/threads?fields=id%2Cmedia_type%2Cpermalink%2Cowner%2Ctext%2Ctimestamp&since=2023-10-15&limit=1',
		'https://graph.threads.com/v1.0/me/threads?limit=1&after=QVFIUmxtcF',
	]);
});

it('creates a text container with a poll, then publishes it', async () => {
	const calls: Array<{ url: string; method?: string; body: unknown }> = [];
	global.fetch = jest.fn(async (input, init) => {
		calls.push({
			url: String(input),
			method: init?.method,
			body: JSON.parse(String(init?.body)),
		});
		return Response.json({
			id: calls.length === 1 ? '17889615691921648' : '18050206876707110',
		});
	});
	const container = await api().containers.create({
		threads_user_id: 'me',
		media_type: 'TEXT',
		text: 'Which trail should we test next?',
		poll_attachment: { option_a: 'Ridge loop', option_b: 'River path' },
		reply_control: 'everyone',
	});
	expect(container).toEqual({ id: '17889615691921648' });
	await expect(
		api().containers.publish({
			threads_user_id: 'me',
			creation_id: String(container.id),
		}),
	).resolves.toEqual({ id: '18050206876707110' });
	expect(calls).toEqual([
		{
			url: 'https://graph.threads.com/v1.0/me/threads',
			method: 'POST',
			body: {
				media_type: 'TEXT',
				text: 'Which trail should we test next?',
				poll_attachment: { option_a: 'Ridge loop', option_b: 'River path' },
				reply_control: 'everyone',
			},
		},
		{
			url: 'https://graph.threads.com/v1.0/me/threads_publish',
			method: 'POST',
			body: { creation_id: '17889615691921648' },
		},
	]);
});

it("reads a container's ERROR status and message", async () => {
	global.fetch = jest.fn(async (input) => {
		expect(String(input)).toBe(
			'https://graph.threads.com/v1.0/17889615691921648?fields=status%2Cerror_message',
		);
		return Response.json({
			status: 'ERROR',
			id: '17889615691921648',
			error_message: 'FAILED_DOWNLOADING_VIDEO',
		});
	});
	await expect(
		api().containers.get({
			threads_container_id: '17889615691921648',
			fields: 'status,error_message',
		}),
	).resolves.toEqual({
		status: 'ERROR',
		id: '17889615691921648',
		error_message: 'FAILED_DOWNLOADING_VIDEO',
	});
});

it('deletes a post and returns the deleted id', async () => {
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe('https://graph.threads.com/v1.0/1234567');
		expect(init?.method).toBe('DELETE');
		return Response.json({ success: true, deleted_id: '1234567' });
	});
	await expect(
		api().posts.delete({ threads_media_id: '1234567' }),
	).resolves.toEqual({ success: true, deleted_id: '1234567' });
});

it('reads media insights with the documented response', async () => {
	const insights = {
		data: [
			{
				name: 'likes',
				period: 'lifetime',
				values: [{ value: 100 }],
				title: 'Likes',
				description: 'The number of likes on your post.',
				id: '1234567/insights/likes/lifetime',
			},
		],
	};
	global.fetch = jest.fn(async (input) => {
		expect(String(input)).toBe(
			'https://graph.threads.com/v1.0/1234567/insights?metric=likes%2Creplies',
		);
		return Response.json(insights);
	});
	await expect(
		api().insights.getMedia({
			threads_media_id: '1234567',
			metric: 'likes,replies',
		}),
	).resolves.toEqual(insights);
});

it("keeps Meta's error message and maps its codes", async () => {
	const body = {
		error: {
			message: 'Application request limit reached',
			type: 'OAuthException',
			code: 4,
			fbtrace_id: 'AxVt0bXkFh3',
		},
	};
	global.fetch = jest.fn(async () => Response.json(body, { status: 400 }));
	const failure = (await api()
		.posts.get({ threads_media_id: '1234567' })
		.catch((cause: unknown) => cause)) as ApiError;
	expect(failure).toBeInstanceOf(ApiError);
	expect(failure.message).toBe(
		'Threads 400: Application request limit reached',
	);
	expect(errorHandlers.RATE_LIMIT_ERROR.match(failure)).toBe(true);

	const expired = new ApiError(
		{ method: 'GET', url: '/{threads_media_id}' },
		{
			url: 'https://graph.threads.com/v1.0/1234567',
			ok: false,
			status: 400,
			statusText: 'Bad Request',
			body: {
				error: {
					message: 'Error validating access token: Session has expired.',
					type: 'OAuthException',
					code: 190,
				},
			},
		},
		'Threads 400: Error validating access token: Session has expired.',
	);
	expect(errorHandlers.RATE_LIMIT_ERROR.match(expired)).toBe(false);
	expect(errorHandlers.AUTH_ERROR.match(expired)).toBe(true);
});

it('marks publishing, reposting and deleting as destructive', () => {
	expect(threadsEndpointMeta['containers.create']?.riskLevel).toBe(
		'destructive',
	);
	expect(threadsEndpointMeta['containers.publish']?.riskLevel).toBe(
		'destructive',
	);
	expect(threadsEndpointMeta['posts.repost']?.riskLevel).toBe('destructive');
	expect(threadsEndpointMeta['posts.delete']?.riskLevel).toBe('destructive');
	expect(threadsEndpointMeta['replies.setHidden']?.riskLevel).toBe('write');
	expect(threadsEndpointMeta['posts.search']?.riskLevel).toBe('read');
});

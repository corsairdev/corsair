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
		'https://graph.threads.com/v1.0/me/threads?limit=1&after=QVFIUmxtcF&fields=id%2Cusername%2Ctext%2Ctimestamp%2Cmedia_type%2Cmedia_url%2Cpermalink%2Cis_quote_post%2Chas_replies',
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

describe("Meta's cross-field input rules", () => {
	const sent = () => {
		const urls: string[] = [];
		global.fetch = jest.fn(async (input) => {
			urls.push(String(input));
			return Response.json({ id: '17889615691921648', data: [] });
		});
		return urls;
	};
	const refused = (call: Promise<unknown>) =>
		call.then(
			() => '',
			(error: Error) => error.message,
		);

	it('needs the payload that matches media_type', async () => {
		const urls = sent();
		for (const [media_type, field] of [
			['TEXT', 'text'],
			['IMAGE', 'image_url'],
			['VIDEO', 'video_url'],
			['CAROUSEL', 'children'],
		] as const) {
			await expect(
				refused(api().containers.create({ threads_user_id: 'me', media_type })),
			).resolves.toContain(`media_type ${media_type} needs \`${field}\``);
		}
		expect(urls).toEqual([]);

		await api().containers.create({
			threads_user_id: 'me',
			media_type: 'IMAGE',
			image_url: 'https://www.example.com/images/trail-map.jpg',
		});
		await api().containers.create({
			threads_user_id: 'me',
			media_type: 'CAROUSEL',
			children: '17899506308402767,18006742225167815',
		});
		expect(urls).toHaveLength(2);
	});

	it('searches locations by text or by both coordinates', async () => {
		const urls = sent();
		await expect(refused(api().locations.search({}))).resolves.toContain(
			'send `q`, or `latitude` and `longitude`',
		);
		await expect(
			refused(api().locations.search({ latitude: 0 })),
		).resolves.toContain('send `latitude` and `longitude` together');
		expect(urls).toEqual([]);

		await api().locations.search({ q: 'Menlo Park' });
		await api().locations.search({ latitude: 0, longitude: 0 });
		expect(urls).toEqual([
			'https://graph.threads.com/v1.0/location_search?q=Menlo%20Park&fields=id%2Cname%2Caddress%2Ccity%2Ccountry%2Clatitude%2Clongitude%2Cpostal_code',
			'https://graph.threads.com/v1.0/location_search?latitude=0&longitude=0&fields=id%2Cname%2Caddress%2Ccity%2Ccountry%2Clatitude%2Clongitude%2Cpostal_code',
		]);
	});

	it('pages replies with before or after, never both', async () => {
		const urls = sent();
		await expect(
			refused(
				api().replies.list({
					threads_media_id: '1234567',
					before: 'QVFIUjBlR3',
					after: 'QVFIUmxtcF',
				}),
			),
		).resolves.toContain('send `before` or `after`, not both');
		expect(urls).toEqual([]);
		await api().replies.list({
			threads_media_id: '1234567',
			after: 'QVFIUmxtcF',
		});
		expect(urls).toEqual([
			'https://graph.threads.com/v1.0/1234567/replies?after=QVFIUmxtcF&fields=id%2Cusername%2Ctext%2Ctimestamp%2Cmedia_type%2Cmedia_url%2Cpermalink%2Chas_replies%2Creplied_to%2Chide_status',
		]);
	});

	it('takes at most ten spoiler ranges', async () => {
		const urls = sent();
		const spoilers = (count: number) =>
			Array.from({ length: count }, (_, index) => ({
				entity_type: 'SPOILER',
				offset: index * 2,
				length: 1,
			}));
		const post = {
			threads_user_id: 'me',
			media_type: 'TEXT' as const,
			text: 'a b c d e f g h i j k',
		};
		await expect(
			refused(
				api().containers.create({ ...post, text_entities: spoilers(11) }),
			),
		).resolves.toContain('text_entities');
		expect(urls).toEqual([]);
		await api().containers.create({ ...post, text_entities: spoilers(10) });
		expect(urls).toHaveLength(1);
	});
});

it('keeps exact coordinates out of an error message', async () => {
	global.fetch = jest.fn(async () =>
		Response.json(
			{
				error: {
					message: 'No locations near 37.4848, -122.1484',
					type: 'OAuthException',
					code: 100,
				},
			},
			{ status: 400 },
		),
	);
	const failure = (await api()
		.locations.search({ latitude: 37.4848, longitude: -122.1484 })
		.catch((cause: unknown) => cause)) as Error;
	expect(failure).toBeInstanceOf(ApiError);
	expect(failure.message).not.toContain('37.4848');
	expect(failure.message).not.toContain('122.1484');
});

it('embeds a post without sending the access token', async () => {
	const url = 'https://www.threads.com/@meta/post/DDzbnVKx57R';
	const fetched = jest.fn(
		async (_input: string | URL | Request, _init?: RequestInit) =>
			Response.json({
				type: 'rich',
				version: '1.0',
				html: '<blockquote class="text-post-media"></blockquote>',
				provider_name: 'Threads',
				provider_url: 'https://www.threads.com/',
				width: 658,
			}),
	);
	global.fetch = fetched;
	const embed = await api().oembed.get({ url });
	expect(embed.html).toContain('text-post-media');
	const [input, init] = fetched.mock.calls[0] ?? [];
	const sent = new URL(String(input));
	expect(sent.pathname).toBe('/v1.0/oembed');
	expect(sent.searchParams.get('url')).toBe(url);
	expect(sent.href).not.toContain('THQVJlonglived');
	expect(new Headers(init?.headers).has('authorization')).toBe(false);
});

it('keeps the fields a caller names', async () => {
	const fetched = jest.fn(async (_input: string | URL | Request) =>
		Response.json({ id: '1234567' }),
	);
	global.fetch = fetched;
	await api().posts.get({ threads_media_id: '1234567', fields: 'id' });
	await api().posts.get({ threads_media_id: '1234567' });
	const fields = fetched.mock.calls.map(([input]) =>
		new URL(String(input)).searchParams.get('fields'),
	);
	expect(fields[0]).toBe('id');
	expect(fields[1]?.split(',')).toEqual(
		expect.arrayContaining(['id', 'text', 'timestamp', 'permalink']),
	);
});

it('filters pending replies by approval status', async () => {
	const fetched = jest.fn(async (_input: string | URL | Request) =>
		Response.json({ data: [{ id: '1', reply_approval_status: 'ignored' }] }),
	);
	global.fetch = fetched;
	await api().replies.listPending({
		threads_media_id: '1234567',
		approval_status: 'ignored',
	});
	const sent = new URL(String(fetched.mock.calls[0]?.[0]));
	expect(sent.searchParams.get('approval_status')).toBe('ignored');
	expect(sent.searchParams.get('fields')).toContain('reply_approval_status');
});

describe("Meta's error explanations", () => {
	const failWith = async (error: Record<string, string | number>) => {
		global.fetch = jest.fn(async () =>
			Response.json({ error }, { status: 400 }),
		);
		const failure = (await api()
			.insights.getUser({
				threads_user_id: 'me',
				metric: 'follower_demographics',
				breakdown: 'country',
			})
			.catch((cause: unknown) => cause)) as ApiError;
		expect(failure).toBeInstanceOf(ApiError);
		return failure;
	};

	// Both bodies are live answers (2026-12-18); error_user_msg came in Hindi.
	it('says in English why a known error happened', async () => {
		const few = await failWith({
			message: 'Invalid operation',
			code: 801,
			type: 'OAuthException',
			error_subcode: 4279032,
			error_user_msg: 'ऐसे यूज़र्स 100',
		});
		expect(few.message).toBe(
			'Threads 400: Invalid operation. Follower demographics need a profile with at least 100 followers.',
		);

		const access = await failWith({
			message: 'Application does not have permission for this action',
			code: 10,
			type: 'OAuthException',
			error_subcode: 4279067,
		});
		expect(access.message).toContain("Meta's App Review");
		expect(errorHandlers.AUTH_ERROR.match(access)).toBe(true);
	});

	it("passes on Meta's own explanation for the rest, once", async () => {
		const unknown = await failWith({
			message: 'Invalid parameter',
			code: 100,
			error_subcode: 1,
			error_user_msg: 'The breakdown is not supported.',
		});
		expect(unknown.message).toBe(
			'Threads 400: Invalid parameter. The breakdown is not supported.',
		);
		const repeated = await failWith({
			message: 'The breakdown is not supported.',
			code: 100,
			error_user_msg: 'The breakdown is not supported.',
		});
		expect(repeated.message).toBe(
			'Threads 400: The breakdown is not supported.',
		);
	});
});

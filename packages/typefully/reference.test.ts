import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { typefullyErrorMessage, typefullyRetryWaitMs } from './client';
import { errorHandlers } from './error-handlers';
import { typefully } from './index';

// Literal requests and responses from Typefully's API v2 reference
// (typefully.com/docs/api and its OpenAPI document: the create-draft example,
// social set 67890, draft 12345, the APIErrorResponse examples), independent
// of the generated route table.
const originalFetch = global.fetch;
afterEach(() => {
	global.fetch = originalFetch;
});

const key = 'fixture-api-key';

type Call = { url: string; method?: string; headers: Headers; body?: string };
function record(response: (call: Call) => Response) {
	const calls: Call[] = [];
	global.fetch = jest.fn(async (input, init) => {
		const call = {
			url: String(input),
			method: init?.method,
			headers: new Headers(init?.headers),
			body: init?.body === undefined ? undefined : String(init.body),
		};
		calls.push(call);
		return response(call);
	});
	return calls;
}

const api = () =>
	createCorsair({ plugins: [typefully({ key })] }).typefully.api;

const draft = {
	id: 12345,
	social_set_id: 67890,
	draft_id: 12345,
	status: 'draft',
	publish_state: null,
	created_at: '2025-01-15T10:30:00Z',
	updated_at: '2025-01-15T10:30:00Z',
	scheduled_date: null,
	published_at: null,
	draft_title: null,
	tags: [],
	preview: 'Just shipped a new feature! 🚀',
	share_url: null,
	private_url: 'https://typefully.com/?d=12345&a=67890',
	platforms: {
		x: {
			enabled: true,
			posts: [{ text: 'Just shipped a new feature! 🚀', media_ids: [] }],
			settings: {},
		},
	},
	x_published_url: null,
	linkedin_published_url: null,
	mastodon_published_url: null,
	threads_published_url: null,
	bluesky_published_url: null,
	scratchpad_text: null,
};

const failure = async (promise: Promise<unknown>) =>
	promise.then(
		() => undefined,
		(reason: Error) => reason,
	);

describe('Typefully requests', () => {
	it("creates a draft as the help center's curl example does", async () => {
		const calls = record(() => Response.json(draft, { status: 201 }));
		const result = await api().drafts.create({
			social_set_id: 67890,
			platforms: {
				x: {
					enabled: true,
					posts: [{ text: 'Just shipped a new feature! 🚀' }],
				},
			},
		});
		expect(result).toMatchObject({ id: 12345, status: 'draft' });
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		expect(calls[0]?.url).toBe(
			'https://api.typefully.com/v2/social-sets/67890/drafts',
		);
		expect(calls[0]?.headers.get('authorization')).toBe(`Bearer ${key}`);
		expect(calls[0]?.headers.get('content-type')).toContain('application/json');
		expect(JSON.parse(calls[0]?.body ?? '{}')).toEqual({
			platforms: {
				x: {
					enabled: true,
					posts: [{ text: 'Just shipped a new feature! 🚀' }],
				},
			},
		});
	});

	it("keeps the social set route's trailing slash", async () => {
		const calls = record(() =>
			Response.json({
				id: 67890,
				username: 'elonmusk',
				name: 'Elon Musk',
				profile_image_url:
					'https://typefully-user-avatars.s3.amazonaws.com/_generic/account/537/twitter.jpeg',
				team: { id: 'abc123def4567890', name: 'Marketing Team' },
				platforms: {},
			}),
		);
		await api().socialSets.get({ social_set_id: 67890 });
		expect(calls[0]?.url).toBe(
			'https://api.typefully.com/v2/social-sets/67890/',
		);
	});

	it('lists drafts page by page with limit and offset until next is null', async () => {
		const pageUrl = (offset: number) =>
			`https://api.typefully.com/v2/social-sets/67890/drafts?limit=1&offset=${offset}`;
		const second = { ...draft, id: 12346, draft_id: 12346 };
		const calls = record((call) =>
			new URL(call.url).searchParams.get('offset') === '1'
				? Response.json({
						results: [second],
						count: 2,
						limit: 1,
						offset: 1,
						next: null,
						previous: pageUrl(0),
					})
				: Response.json({
						results: [draft],
						count: 2,
						limit: 1,
						offset: 0,
						next: pageUrl(1),
						previous: null,
					}),
		);
		// Response fields are nullish: a field Typefully drops still parses.
		const ids: unknown[] = [];
		let offset = 0;
		for (let page = 0; page < 5; page++) {
			const result = await api().drafts.list({
				social_set_id: 67890,
				status: 'scheduled',
				limit: 1,
				offset,
			});
			ids.push(...(result.results ?? []).map((item) => item.id));
			if (!result.next) break;
			offset = (result.offset ?? offset) + (result.limit ?? 1);
		}
		expect(ids).toEqual([12345, 12346]);
		expect(calls).toHaveLength(2);
		const urls = calls.map((call) => new URL(call.url));
		expect(urls[0]?.pathname).toBe('/v2/social-sets/67890/drafts');
		expect(urls.map((url) => url.searchParams.get('offset'))).toEqual([
			'0',
			'1',
		]);
		expect(urls[1]?.searchParams.get('status')).toBe('scheduled');
		expect(urls[1]?.searchParams.get('limit')).toBe('1');
	});

	it('checks each platform object before sending a draft', async () => {
		const calls = record(() => Response.json(draft, { status: 201 }));
		await api().drafts.create({
			social_set_id: 67890,
			platforms: {
				x: { enabled: true, posts: [{ text: 'Just shipped a new feature!' }] },
				linkedin: { enabled: false },
			},
		});
		expect(JSON.parse(calls[0]?.body ?? '{}')).toEqual({
			platforms: {
				x: { enabled: true, posts: [{ text: 'Just shipped a new feature!' }] },
				linkedin: { enabled: false },
			},
		});

		for (const x of [
			// A post's text is a string.
			{ enabled: true, posts: [{ text: 42 }] },
			// Enabled needs posts (the spec's if/then).
			{ enabled: true },
			// The platform object is closed.
			{ enabled: true, posts: [{ text: 'Hi' }], schedule: 'now' },
		]) {
			const error = await failure(
				api().drafts.create({
					social_set_id: 67890,
					// `never`: each of these breaks the platform schema on purpose.
					platforms: { x } as never,
				}),
			);
			expect(error?.message).toContain(
				'Invalid input for typefully drafts.create',
			);
			expect(error?.message).toContain('platforms.x');
		}
		expect(calls).toHaveLength(1);
	});

	it("refuses a draft response whose enabled platform isn't valid", async () => {
		record(() =>
			Response.json({
				...draft,
				platforms: {
					x: { enabled: true, posts: 42 },
					linkedin: { enabled: false },
				},
			}),
		);
		const error = await failure(
			api().drafts.get({ social_set_id: 67890, draft_id: 12345 }),
		);
		expect(error?.message).toContain('did not match its documented schema');

		record(() =>
			Response.json({
				...draft,
				platforms: { ...draft.platforms, linkedin: { enabled: false } },
			}),
		);
		await expect(
			api().drafts.get({ social_set_id: 67890, draft_id: 12345 }),
		).resolves.toMatchObject({
			platforms: { x: { enabled: true }, linkedin: { enabled: false } },
		});
	});

	it('takes the 204 of a deleted draft', async () => {
		const calls = record(() => new Response(null, { status: 204 }));
		await expect(
			api().drafts.delete({ social_set_id: 67890, draft_id: 12345 }),
		).resolves.toBeDefined();
		expect(calls[0]?.method).toBe('DELETE');
		expect(calls[0]?.url).toBe(
			'https://api.typefully.com/v2/social-sets/67890/drafts/12345',
		);
	});
	it("sends the engagement draft as the body's draft_id and the parent in the route", async () => {
		const calls = record(() =>
			Response.json(
				{
					id: 812,
					social_set_id: 67890,
					offset_seconds: 86400,
					engagement_kind: 'quote',
				},
				{ status: 201 },
			),
		);
		await api().engagements.create({
			social_set_id: 67890,
			draft_id: 12345,
			engagement_draft_id: 812,
			offset_seconds: 86400,
			engagement_kind: 'quote',
		});
		expect(calls[0]?.url).toBe(
			'https://api.typefully.com/v2/social-sets/67890/drafts/12345/engagements',
		);
		expect(JSON.parse(calls[0]?.body ?? '{}')).toEqual({
			draft_id: 812,
			offset_seconds: 86400,
			engagement_kind: 'quote',
		});
	});
});

describe('Typefully errors', () => {
	it('keeps the code, the message and each field of an error object', () => {
		expect(
			typefullyErrorMessage(422, 'Unprocessable Entity', {
				error: {
					code: 'VALIDATION_ERROR',
					message: 'Some fields are invalid.',
					details: [
						{
							field: 'platforms.x.posts.0.text',
							message: 'Must not be empty.',
						},
					],
				},
			}),
		).toBe(
			'Typefully 422: VALIDATION_ERROR: Some fields are invalid. (platforms.x.posts.0.text: Must not be empty.)',
		);
		expect(
			typefullyErrorMessage(400, 'Bad Request', {
				error: {
					code: 'VALIDATION_ERROR',
					message: 'At least one platform must be enabled',
				},
			}),
		).toBe(
			'Typefully 400: VALIDATION_ERROR: At least one platform must be enabled',
		);
	});

	function apiError(status: number, body: unknown) {
		return new ApiError(
			{ method: 'POST', url: '/v2/social-sets/{social_set_id}/drafts' },
			{
				url: 'https://api.typefully.com/v2/social-sets/67890/drafts',
				ok: false,
				status,
				statusText: '',
				body,
			},
			`Typefully ${status}`,
		);
	}

	it.each([
		[
			403,
			'BAD_REQUEST_ERROR',
			'MONETIZATION_ERROR',
			'You need to upgrade to use X communities',
		],
		[
			402,
			'BAD_REQUEST_ERROR',
			'MONETIZATION_ERROR',
			'Upgrade your plan to create drafts from this account',
		],
		[
			403,
			'AUTH_ERROR',
			'INSUFFICIENT_ACCESS_LEVEL',
			'You need write access to create drafts in this social set.',
		],
		[401, 'AUTH_ERROR', 'UNAUTHORIZED', 'Invalid API key'],
	] as const)('maps %s %s (%s)', (status, handler, code, message) => {
		const error = apiError(status, { error: { code, message } });
		expect(errorHandlers[handler].match(error)).toBe(true);
		const other = handler === 'AUTH_ERROR' ? 'BAD_REQUEST_ERROR' : 'AUTH_ERROR';
		expect(errorHandlers[other].match(error)).toBe(false);
	});

	it('keeps the error code when the call sent a word of it', async () => {
		record(() =>
			Response.json(
				{
					error: {
						code: 'MONETIZATION_ERROR',
						message: 'You need to upgrade to use X communities',
					},
				},
				{ status: 403 },
			),
		);
		const error = await failure(
			api().drafts.create({
				social_set_id: 67890,
				draft_title: 'ERROR',
				platforms: { x: { enabled: true, posts: [{ text: 'Hello' }] } },
			}),
		);
		if (!(error instanceof ApiError)) throw new Error('Expected an ApiError');
		expect(error.body).toMatchObject({ error: { code: 'MONETIZATION_ERROR' } });
		expect(error.message).toContain('MONETIZATION_ERROR');
		expect(errorHandlers.BAD_REQUEST_ERROR.match(error)).toBe(true);
		expect(errorHandlers.AUTH_ERROR.match(error)).toBe(false);
	});

	it('keeps a sent value scrubbed when the body echoes it as the code', async () => {
		record(() =>
			Response.json(
				{
					error: {
						code: 'PRIVATE_DRAFT',
						message: 'Draft PRIVATE_DRAFT could not be saved',
					},
				},
				{ status: 400 },
			),
		);
		const error = await failure(
			api().drafts.create({
				social_set_id: 67890,
				draft_title: 'PRIVATE_DRAFT',
				platforms: { x: { enabled: true, posts: [{ text: 'Hello' }] } },
			}),
		);
		if (!(error instanceof ApiError)) throw new Error('Expected an ApiError');
		expect(JSON.stringify(error.body)).not.toContain('PRIVATE_DRAFT');
		expect(error.message).not.toContain('PRIVATE_DRAFT');
	});

	it('keeps the key out of the error', async () => {
		record(() =>
			Response.json(
				{
					error: { code: 'UNAUTHORIZED', message: `Key ${key} is not valid.` },
				},
				{ status: 401 },
			),
		);
		const error = await failure(api().user.get({}));
		expect(error?.message).toContain('UNAUTHORIZED');
		expect(JSON.stringify(error)).not.toContain(key);
		expect(error?.message).not.toContain(key);
	});
});

describe('Typefully rate limits', () => {
	const limited = (retryAfter: string) =>
		Response.json(
			{
				error: {
					code: 'RATE_LIMITED',
					message: 'Rate limit exceeded. Try again later.',
				},
			},
			{
				status: 429,
				headers: {
					'Retry-After': retryAfter,
					'X-RateLimit-User-Limit': '500',
					'X-RateLimit-User-Remaining': '0',
					'X-RateLimit-User-Reset': '1796778900',
				},
			},
		);

	it('returns a 429 at once when Typefully asks to wait past a minute', async () => {
		const calls = record(() => limited('3600'));
		const error = await failure(api().user.get({}));
		expect(calls).toHaveLength(1);
		if (!(error instanceof ApiError)) throw new Error('Expected an ApiError');
		expect(error.status).toBe(429);
		expect(error.retryAfter).toBe(3_600_000);
		expect(error.rateLimitRemaining).toBe(0);
		expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(true);
	});

	it('retries a 429 whose wait is short', async () => {
		let sent = 0;
		const calls = record(() =>
			sent++ === 0
				? limited('0')
				: Response.json({
						id: 1,
						name: 'Corsair Tests',
						email: 'corsair-tests@inkboxmail.com',
						signup_date: '2025-01-15T10:30:00Z',
					}),
		);
		await expect(api().user.get({})).resolves.toMatchObject({ id: 1 });
		expect(calls).toHaveLength(2);
	});

	it.each([
		[429, undefined, 1, 1000],
		[429, undefined, 3, 4000],
		[429, 30_000, 2, 30_000],
		[429, 60_000, 1, 60_000],
		[429, 61_000, 1, undefined],
		[429, 1000, 4, undefined],
		[503, undefined, 1, undefined],
	] as const)(
		'waits for a %s with Retry-After %s ms on attempt %s: %s ms',
		(status, retryAfter, attempt, wait) => {
			const error = new ApiError(
				{ method: 'GET', url: '/v2/me' },
				{
					url: 'https://api.typefully.com/v2/me',
					ok: false,
					status,
					statusText: '',
					body: {},
				},
				`Typefully ${status}`,
				{ retryAfter },
			);
			expect(typefullyRetryWaitMs(error, attempt)).toBe(wait);
		},
	);
	it('never retries an error that is not a Typefully 429', () => {
		expect(typefullyRetryWaitMs(new Error('network down'), 1)).toBeUndefined();
	});
});

describe('Typefully risk levels', () => {
	it.each([
		['user.get', 'read'],
		['queue.get', 'read'],
		['linkedin.resolveOrganization', 'read'],
		['tags.create', 'write'],
		['media.createUpload', 'write'],
		['comments.createThread', 'write'],
		['comments.resolveThread', 'write'],
		// publish_at "now" publishes at once; share makes a public URL.
		['drafts.create', 'destructive'],
		['drafts.update', 'destructive'],
		['drafts.delete', 'destructive'],
		// An engagement publishes a quote post after its parent.
		['engagements.create', 'destructive'],
		['engagements.update', 'destructive'],
		['engagements.detach', 'destructive'],
		// Replaces every slot rule; [] empties the schedule.
		['queue.replaceSchedule', 'destructive'],
		// Overwrites the comment's text with no way back, like deleting it.
		['comments.update', 'destructive'],
		['comments.delete', 'destructive'],
		['comments.deleteThread', 'destructive'],
	])('%s is %s', (path, risk) => {
		const meta = typefully().endpointMeta as unknown as Record<
			string,
			{ riskLevel: string }
		>;
		expect(meta[path]?.riskLevel).toBe(risk);
	});
});

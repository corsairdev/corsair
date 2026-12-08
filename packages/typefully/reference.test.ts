import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { typefullyErrorMessage } from './client';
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

	it('lists drafts with limit-offset paging', async () => {
		const calls = record(() =>
			Response.json({
				results: [draft],
				count: 1,
				limit: 10,
				offset: 0,
				next: null,
				previous: null,
			}),
		);
		const page = await api().drafts.list({
			social_set_id: 67890,
			status: 'scheduled',
			limit: 10,
			offset: 0,
		});
		expect(page).toMatchObject({ count: 1, results: [{ id: 12345 }] });
		const url = new URL(calls[0]?.url ?? '');
		expect(url.pathname).toBe('/v2/social-sets/67890/drafts');
		expect(url.searchParams.get('status')).toBe('scheduled');
		expect(url.searchParams.get('limit')).toBe('10');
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

import { ApiError } from 'corsair/http';
import { readaiEndpointsNested } from './endpoints/catalog';
import type { ReadaiContext } from './index';

// The API Reference's own examples (support.read.ai, "API Reference"): each
// example request, sent through the plugin, must make the exact URL the
// article's curl shows, and each example response must parse. Then the
// shapes Read AI answered live on 2026-12-08, which differ from the article.

const ACCESS_TOKEN = 'fixture-access-token';

type Sent = { url: string; method: string; headers: Headers };
let sent: Sent[] = [];

// `unknown` because each case answers its own JSON body.
function answer(status: number, body: unknown) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		sent.push({
			url: String(input),
			method: init?.method ?? 'GET',
			headers: new Headers(init?.headers),
		});
		return new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json' },
		});
	});
}

function ctx(): ReadaiContext {
	// `unknown` because a test context fills only the fields the endpoints read.
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: ACCESS_TOKEN,
		options: {},
		db: {},
	} as unknown as ReadaiContext;
}

/** The URL as the article's curl prints it: brackets unescaped. */
function asPrinted(url: string): string {
	return decodeURI(url).replaceAll('%5B', '[').replaceAll('%5D', ']');
}

beforeEach(() => {
	sent = [];
});

afterEach(() => {
	jest.restoreAllMocks();
});

const participant = {
	name: 'Alice Example',
	email: 'alice@example.com',
	invited: true,
	attended: true,
};
const owner = { name: 'Alice Example', email: 'alice@example.com' };
const base = {
	id: '01HFYH0A6JM4R7MZ2E6X5T9BNP',
	start_time_ms: 1733800000000,
	end_time_ms: 1733803600000,
	scheduled_start_time_ms: 1733799800000,
	scheduled_end_time_ms: 1733803400000,
	participants: [participant],
	owner,
	title: 'Weekly status sync',
	report_url:
		'https://app.read.ai/analytics/meetings/01HFYH0A6JM4R7MZ2E6X5T9BNP',
	platform: 'zoom',
	platform_id: '987654321',
	folders: ['Weekly Sync'],
	live_enabled: false,
};

describe('API Reference examples', () => {
	it('1. List Meetings', async () => {
		const body = {
			object: 'list',
			url: '/v1/meetings',
			has_more: false,
			data: [base],
		};
		answer(200, body);
		const result = await readaiEndpointsNested.meetings.list(ctx(), {
			limit: 5,
			start_time_ms_gte: 1733700000000,
		});
		expect(asPrinted(sent[0]!.url)).toBe(
			'https://api.read.ai/v1/meetings?limit=5&start_time_ms.gte=1733700000000',
		);
		expect(sent[0]!.method).toBe('GET');
		expect(sent[0]!.headers.get('authorization')).toBe(
			'Bearer ACCESS_TOKEN'.replace('ACCESS_TOKEN', ACCESS_TOKEN),
		);
		expect(sent[0]!.headers.get('accept')).toBe('application/json');
		expect(result).toEqual(body);
	});

	it('2. Retrieve a Meeting', async () => {
		const body = {
			...base,
			summary: 'We reviewed project timelines and assigned new action items.',
			metrics: { read_score: 0.9, sentiment: 0.3, engagement: 0.75 },
		};
		answer(200, body);
		const result = await readaiEndpointsNested.meetings.get(ctx(), {
			id: '01HFYH0A6JM4R7MZ2E6X5T9BNP',
			expand: ['summary', 'metrics'],
		});
		expect(asPrinted(sent[0]!.url)).toBe(
			'https://api.read.ai/v1/meetings/01HFYH0A6JM4R7MZ2E6X5T9BNP?expand[]=summary&expand[]=metrics',
		);
		expect(result).toEqual(body);
	});

	it('3. Retrieve a Live Meeting', async () => {
		const body = {
			...base,
			end_time_ms: null,
			live_enabled: true,
			transcript: {
				speakers: [{ name: 'Alice Example' }],
				turns: [
					{
						speaker: { name: 'Alice Example' },
						text: "Let's start with the project updates.",
						start_time_ms: 1733800000000,
						end_time_ms: 1733800005000,
					},
				],
				text: "[Alice Example]: Let's start with the project updates.",
			},
		};
		answer(200, body);
		const result = await readaiEndpointsNested.meetings.getLive(ctx(), {
			id: '01HFYH0A6JM4R7MZ2E6X5T9BNP',
			expand: ['transcript'],
			start_time_ms_gte: 1733800000000,
		});
		// The plugin sends inputs in the article's table order; the curl lists
		// expand first. Same parameters either way.
		const url = new URL(sent[0]!.url);
		expect(`${url.origin}${url.pathname}`).toBe(
			'https://api.read.ai/v1/meetings/01HFYH0A6JM4R7MZ2E6X5T9BNP/live',
		);
		expect([...url.searchParams].sort()).toEqual(
			[
				...new URL(
					'https://api.read.ai/v1/meetings/01HFYH0A6JM4R7MZ2E6X5T9BNP/live?expand[]=transcript&start_time_ms.gte=1733800000000',
				).searchParams,
			].sort(),
		);
		expect(result).toEqual(body);
	});

	it('Pagination: the next page by the last id', async () => {
		answer(200, {
			object: 'list',
			url: '/v1/meetings',
			has_more: false,
			data: [],
		});
		await readaiEndpointsNested.meetings.list(ctx(), {
			cursor: '01KG4JRNA0EEFAJTM0S3PMDARK',
		});
		expect(sent[0]!.url).toBe(
			'https://api.read.ai/v1/meetings?cursor=01KG4JRNA0EEFAJTM0S3PMDARK',
		);
	});

	it('Expandable Fields: expand[]=metrics&expand[]=transcript on a list', async () => {
		answer(200, {
			object: 'list',
			url: '/v1/meetings',
			has_more: false,
			data: [],
		});
		await readaiEndpointsNested.meetings.list(ctx(), {
			expand: ['metrics', 'transcript'],
		});
		expect(asPrinted(sent[0]!.url)).toBe(
			'https://api.read.ai/v1/meetings?expand[]=metrics&expand[]=transcript',
		);
	});
});

describe('live answers (2026-12-08)', () => {
	it('parses a sample report as Read AI sent it: strings for list items, 0-100 metrics, access_level, no email or schedule', async () => {
		// Shape of a live answer; the names and text are made up.
		const body = {
			id: '01KDRNJD1KAG9RTPDJWED2V1DH',
			start_time_ms: 1767294000000,
			end_time_ms: 1767294511573,
			participants: [
				{
					name: 'Speaker One',
					email: 'one@company.com',
					invited: false,
					attended: true,
				},
				{ name: 'Speaker Two', invited: false, attended: true },
			],
			owner: { name: 'Speaker One', email: 'one@company.com' },
			title: 'Sample Report',
			report_url:
				'https://app.read.ai/analytics/meetings/01KDRNJD1KAG9RTPDJWED2V1DH',
			platform: 'meet',
			platform_id: 'abc-defg-hij',
			folders: ['Sample Reports - Read AI'],
			live_enabled: false,
			access_level: 'viewer_full',
			summary: 'A short summary.',
			chapter_summaries: [
				{ title: 'Chapter one', description: 'What was said.' },
			],
			action_items: ['Speaker One will send the notes.'],
			key_questions: ['What comes next?'],
			topics: ['Next steps'],
			transcript: {
				speakers: [{ name: 'Speaker One' }, { name: 'UNKNOWN_SPEAKER' }],
				turns: [
					{
						start_time_ms: 1767294000000,
						end_time_ms: 1767294005000,
						speaker: { name: 'Speaker One' },
						text: 'Hello.',
					},
				],
				text: '[Speaker One]: Hello.',
			},
			metrics: {
				read_score: 88.7733771594566,
				sentiment: 84.92288133133783,
				engagement: 92.62387298757535,
			},
			recording_download: {
				url: 'https://readai-recordings.s3.amazonaws.com/r.mp4?X-Amz-Security-Token=fixture',
				expires_in: 3600,
			},
		};
		answer(200, body);
		const result = await readaiEndpointsNested.meetings.get(ctx(), {
			id: '01KDRNJD1KAG9RTPDJWED2V1DH',
			expand: [
				'summary',
				'chapter_summaries',
				'action_items',
				'key_questions',
				'topics',
				'transcript',
				'metrics',
			],
		});
		const { recording_download: _link, ...withoutLink } = body;
		expect(result).toEqual(withoutLink);
	});

	it('answers an empty page for a cursor (the sample reports only list unfiltered)', async () => {
		answer(200, {
			object: 'list',
			url: '/v1/meetings',
			has_more: false,
			data: [],
		});
		await expect(
			readaiEndpointsNested.meetings.list(ctx(), {
				cursor: '01KD42W96QHMPZMHGSFRJ2F5H3',
			}),
		).resolves.toEqual({
			object: 'list',
			url: '/v1/meetings',
			has_more: false,
			data: [],
		});
	});

	it.each([
		[401, { detail: 'Not authenticated' }, 'Read AI 401: Not authenticated'],
		[
			403,
			{
				detail: {
					error: 'insufficient_scope',
					error_description: 'Token missing required scopes: email',
				},
			},
			'Read AI 403: Token missing required scopes: email',
		],
		[
			404,
			{
				type: 'MeetingException.not_found',
				status: 404,
				title: 'MeetingException not_found',
				detail: 'Meeting 01HFYH0A6JM4R7MZ2E6X5T9BNP not found',
				error_reason: 'not_found',
			},
			'Read AI 404: Meeting [REDACTED] not found',
		],
		[
			422,
			{
				status_code: 422,
				message: 'Validation error',
				data: [
					{
						loc: ['path', 'id'],
						msg: 'String should have at least 26 characters',
						type: 'string_too_short',
					},
				],
			},
			'Read AI 422: Validation error (id: String should have at least 26 characters)',
		],
	])(
		'turns the live %i body into an ApiError with its reason',
		async (status, body, message) => {
			answer(status, body);
			const error = await readaiEndpointsNested.meetings
				.get(ctx(), { id: '01HFYH0A6JM4R7MZ2E6X5T9BNP' })
				.catch((caught: unknown) => caught);
			expect(error).toBeInstanceOf(ApiError);
			expect((error as ApiError).status).toBe(status);
			expect((error as ApiError).message).toBe(message);
			expect(sent).toHaveLength(1);
		},
	);
});

import { ApiError } from 'corsair/http';
import { createReadwiseOperation } from './endpoints';
import type { ReadwiseContext } from './index';

// Hand-written contract tests: literal requests and responses from Readwise's
// API pages (https://readwise.io/api_deets, https://readwise.io/reader_api),
// sent through the real client and core transport with only fetch faked.

type Sent = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is a JSON string (or nothing).
	body: unknown;
};

let sent: Sent[] = [];

function answer(
	...replies: Array<{
		status: number;
		// `unknown` because each reply is a literal JSON body from the docs.
		body?: unknown;
		headers?: Record<string, string>;
	}>
) {
	let i = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const headers: Record<string, string> = {};
		new Headers(init?.headers).forEach((value, key) => {
			headers[key] = value;
		});
		sent.push({
			url: String(input),
			method: init?.method ?? 'GET',
			headers,
			body: init?.body,
		});
		const reply = replies[Math.min(i++, replies.length - 1)];
		return new Response(
			reply?.body === undefined ? null : JSON.stringify(reply.body),
			{
				status: reply?.status ?? 200,
				headers: {
					...(reply?.body === undefined
						? {}
						: { 'content-type': 'application/json' }),
					...reply?.headers,
				},
			},
		);
	});
}

// The docs' placeholder token ("Token XXX").
const TOKEN = 'XXX';
const API = 'https://readwise.io/api';

function ctx(): ReadwiseContext {
	return {
		key: TOKEN,
		options: {},
		tenantId: 'acme',
		keys: {},
		db: {},
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		// `unknown` because a test context fills only the fields endpoints read.
	} as unknown as ReadwiseContext;
}

function jsonBody(i = 0): unknown {
	return JSON.parse(String(sent[i]?.body));
}

beforeEach(() => {
	sent = [];
});

afterEach(() => {
	jest.useRealTimers();
	jest.restoreAllMocks();
});

// "Highlight DETAIL" / "Highlight UPDATE" response.
const HIGHLIGHT = {
	id: 13,
	text: 'To be alone for any length of time is to shed an outer skin. The...',
	note: '',
	location: 57,
	location_type: 'location',
	highlighted_at: '2020-02-02T16:46:07Z',
	created_at: '2020-02-02T16:46:07Z',
	url: null,
	color: 'orange',
	updated: '2020-04-06T12:30:52.318552Z',
	book_id: 1337,
	external_id: null,
	tags: [],
	end_location: null,
	readwise_url: 'https://readwise.io/open/13',
};

// "Book DETAIL" response.
const BOOK = {
	id: 1776,
	title: 'Early Retirement Extreme',
	author: 'Jacob Lund Fisker',
	category: 'books',
	source: 'kindle',
	num_highlights: 68,
	last_highlight_at: '2019-03-19T03:49:23Z',
	updated: '2020-10-01T17:47:31.234826Z',
	cover_image_url: 'https://readwise.io/static/images/default-book-icon-2.png',
	highlights_url: 'https://readwise.io/bookreview/1776',
	source_url: null,
	asin: 'B0046LU7H0',
	tags: [],
	document_note: '',
};

describe('Auth and limits', () => {
	it('auth.check: sends the token as `Token XXX` and reads the 204', async () => {
		answer({ status: 204 });
		await expect(
			createReadwiseOperation('auth.check')(ctx(), {}),
		).resolves.toEqual({ success: true });
		expect(sent[0]?.url).toBe(`${API}/v2/auth/`);
		expect(sent[0]?.headers.authorization).toBe('Token XXX');
	});

	it('waits the Retry-After of a 429, then tries again', async () => {
		// The 429 Readwise sent live on 2026-12-08 (21st books.list call in a minute),
		// with a shorter wait: Retry-After "59" and the same detail with 59 seconds.
		jest.useFakeTimers();
		answer(
			{
				status: 429,
				body: {
					detail: 'Request was throttled. Expected available in 7 seconds.',
				},
				headers: { 'retry-after': '7' },
			},
			{
				status: 200,
				body: { count: 1, next: null, previous: null, results: [HIGHLIGHT] },
			},
		);
		const call = createReadwiseOperation('highlights.list')(ctx(), {});
		await jest.advanceTimersByTimeAsync(6_999);
		expect(sent).toHaveLength(1);
		await jest.advanceTimersByTimeAsync(1);
		await expect(call).resolves.toMatchObject({ count: 1 });
		expect(sent).toHaveLength(2);
	});
});

describe('Highlights (API v2)', () => {
	it('highlights.createMany: sends the docs body and reads the created books', async () => {
		// "Highlight CREATE", the Python example and the documented response.
		const response = [
			{
				id: 111,
				title: 'Moby Dick',
				author: 'Herman Melville',
				category: 'books',
				source: 'api_book',
				num_highlights: 2,
				last_highlight_at: null,
				updated: '2020-10-08T12:00:22.447912Z',
				cover_image_url:
					'https://readwise.io/static/images/default-book-icon-0.png',
				highlights_url: 'https://readwise.io/bookreview/111',
				source_url: null,
				asin: null,
				tags: [],
				document_note: '',
				resurface_weighting: 1.0,
				source_syncs_all_books_together: false,
				modified_highlights: [1337],
			},
		];
		answer({ status: 200, body: response });
		const highlights = [
			{
				text: 'Call me Ishmael',
				title: 'Moby Dick',
				author: 'Herman Melville',
				source_type: 'my_reading_app',
				category: 'books' as const,
				location_type: 'page' as const,
				location: 3,
				highlighted_at: '2020-07-14T20:11:24+00:00',
			},
		];
		await expect(
			createReadwiseOperation('highlights.createMany')(ctx(), { highlights }),
		).resolves.toEqual(response);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(`${API}/v2/highlights/`);
		expect(jsonBody()).toEqual({ highlights });
	});

	it('highlights.createMany: refuses a source_type with a space before sending', async () => {
		answer({ status: 200, body: [] });
		await expect(
			createReadwiseOperation('highlights.createMany')(ctx(), {
				highlights: [{ text: 'Call me Ishmael', source_type: 'my app' }],
			}),
		).rejects.toThrow(/Invalid input/);
		expect(sent).toHaveLength(0);
	});

	it('highlights.export: sends book ids comma-separated and reads the documented page', async () => {
		const page = {
			count: 2,
			nextPageCursor: null,
			results: [
				{
					user_book_id: 123,
					is_deleted: false,
					title: 'Some title',
					author: 'Some author',
					readable_title: 'Some title',
					source: 'raindrop',
					cover_image_url: 'https://cover.com/image.png',
					unique_url: '',
					book_tags: [],
					category: 'articles',
					document_note: '',
					summary: '',
					readwise_url: 'https://readwise.io/bookreview/123',
					source_url: '',
					external_id: '01arz3ndektsv4rrffq69g5fav',
					asin: null,
					highlights: [
						{
							id: 456,
							is_deleted: false,
							text: '“XPTO.”',
							location: 1,
							location_type: 'order',
							note: null,
							color: 'yellow',
							highlighted_at: '2022-09-13T16:41:53.186Z',
							created_at: '2022-09-13T16:41:53.186Z',
							updated_at: '2022-09-14T18:50:30.564Z',
							external_id: '6320b2bd7fbcdd7b0c000b3e',
							end_location: null,
							url: null,
							book_id: 123,
							tags: [],
							is_favorite: false,
							is_discard: false,
							readwise_url: 'https://readwise.io/open/456',
						},
					],
				},
			],
		};
		answer({ status: 200, body: page });
		await expect(
			createReadwiseOperation('highlights.export')(ctx(), {
				ids: [123, 456],
				updatedAfter: '2022-09-13T16:41:53.186Z',
				includeDeleted: true,
			}),
		).resolves.toEqual(page);
		const url = new URL(String(sent[0]?.url));
		expect(url.pathname).toBe('/api/v2/export/');
		expect(url.searchParams.get('ids')).toBe('123,456');
		expect(url.searchParams.get('updatedAfter')).toBe(
			'2022-09-13T16:41:53.186Z',
		);
		expect(url.searchParams.get('includeDeleted')).toBe('true');
	});

	it('highlights.list: sends the docs query and reads the documented page', async () => {
		const page = {
			count: 1163,
			next: 'https://readwise.io/api/v2/highlights?page=2',
			previous: null,
			results: [
				{
					id: 59758950,
					text: 'The fundamental belief of metaphysicians is THE BELIEF IN ANTITHESES OF VALUES.',
					note: '',
					location: 9,
					location_type: 'order',
					highlighted_at: null,
					created_at: '2020-10-01T12:58:44.716235Z',
					url: null,
					color: '',
					updated: '2020-10-01T12:58:44.716235Z',
					book_id: 2608248,
					external_id: null,
					tags: [{ id: 123456, name: 'philosophy' }],
					end_location: null,
					readwise_url: 'https://readwise.io/open/59758950',
				},
			],
		};
		answer({ status: 200, body: page });
		await expect(
			createReadwiseOperation('highlights.list')(ctx(), {
				book_id: 1337,
				highlighted_at__gt: '2020-02-01T21:35:53Z',
			}),
		).resolves.toEqual(page);
		const url = new URL(String(sent[0]?.url));
		expect(url.searchParams.get('book_id')).toBe('1337');
		expect(url.searchParams.get('highlighted_at__gt')).toBe(
			'2020-02-01T21:35:53Z',
		);
	});

	it('highlights.update: sends the docs PATCH and reads the highlight', async () => {
		answer({ status: 200, body: { ...HIGHLIGHT, color: 'green' } });
		await createReadwiseOperation('highlights.update')(ctx(), {
			id: 13,
			color: 'green',
			note: 'This makes me think of what Marcus Aurelius wrote',
		});
		expect(sent[0]?.method).toBe('PATCH');
		expect(sent[0]?.url).toBe(`${API}/v2/highlights/13/`);
		expect(jsonBody()).toEqual({
			color: 'green',
			note: 'This makes me think of what Marcus Aurelius wrote',
		});
	});

	it('highlights.update: needs at least one field', async () => {
		answer({ status: 200, body: HIGHLIGHT });
		await expect(
			createReadwiseOperation('highlights.update')(ctx(), { id: 13 }),
		).rejects.toThrow(/Invalid input/);
		expect(sent).toHaveLength(0);
	});

	it('highlights.delete: reads the 204', async () => {
		answer({ status: 204 });
		await expect(
			createReadwiseOperation('highlights.delete')(ctx(), { id: 13 }),
		).resolves.toEqual({ success: true });
		expect(sent[0]?.method).toBe('DELETE');
		expect(sent[0]?.url).toBe(`${API}/v2/highlights/13/`);
	});

	it('highlightTags.create: sends the tag name and reads the tag', async () => {
		answer({ status: 200, body: { id: 11311390, name: 'philosophy' } });
		await expect(
			createReadwiseOperation('highlightTags.create')(ctx(), {
				id: 59767830,
				name: 'philosophy',
			}),
		).resolves.toEqual({ id: 11311390, name: 'philosophy' });
		expect(sent[0]?.url).toBe(`${API}/v2/highlights/59767830/tags/`);
		expect(jsonBody()).toEqual({ name: 'philosophy' });
	});

	it('highlightTags.create: refuses a name longer than 127 characters', async () => {
		answer({ status: 200, body: {} });
		await expect(
			createReadwiseOperation('highlightTags.create')(ctx(), {
				id: 59767830,
				name: 'x'.repeat(128),
			}),
		).rejects.toThrow(/Invalid input/);
		expect(sent).toHaveLength(0);
	});
});

describe('Books (API v2)', () => {
	it('books.list: sends the docs query and reads the documented page', async () => {
		const page = {
			count: 9,
			next: 'https://readwise.io/api/v2/books/?page=2',
			previous: null,
			results: [
				{
					...BOOK,
					resurface_weighting: 1.0,
					source_syncs_all_books_together: true,
				},
			],
		};
		answer({ status: 200, body: page });
		await expect(
			createReadwiseOperation('books.list')(ctx(), {
				page_size: 500,
				category: 'articles',
			}),
		).resolves.toEqual(page);
		const url = new URL(String(sent[0]?.url));
		expect(url.searchParams.get('page_size')).toBe('500');
		expect(url.searchParams.get('category')).toBe('articles');
	});

	it('books.update: sends a data URI cover and reads the book', async () => {
		const updated = {
			...BOOK,
			cover_image_url:
				'https://readwise-assets.s3.amazonaws.com/media/uploaded_book_covers/profile_1/5f2b0c.png',
		};
		answer({ status: 200, body: updated });
		await expect(
			createReadwiseOperation('books.update')(ctx(), {
				id: 1776,
				title_override:
					'Early Retirement Extreme: A Philosophical and Practical Guide',
				cover_image: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA...',
			}),
		).resolves.toEqual(updated);
		expect(sent[0]?.method).toBe('PATCH');
		expect(sent[0]?.url).toBe(`${API}/v2/books/1776/`);
	});

	it('books.update: `cover_image: null` goes back to the default cover', async () => {
		answer({ status: 200, body: BOOK });
		await createReadwiseOperation('books.update')(ctx(), {
			id: 1776,
			cover_image: null,
		});
		expect(jsonBody()).toEqual({ cover_image: null });
	});
});

describe('Daily review (API v2)', () => {
	it("dailyReview.get: reports the docs' 404 when there is no review", async () => {
		answer({ status: 404, body: { detail: 'Review not found.' } });
		const error = await createReadwiseOperation('dailyReview.get')(
			ctx(),
			{},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).message).toBe('Readwise 404: Review not found.');
		expect(sent).toHaveLength(1);
	});

	it('dailyReview.complete: posts with no body and reads the review', async () => {
		answer({
			status: 200,
			body: { review_id: 877266693, review_completed: true },
		});
		await expect(
			createReadwiseOperation('dailyReview.complete')(ctx(), {}),
		).resolves.toEqual({ review_id: 877266693, review_completed: true });
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(`${API}/v2/review/complete/`);
		expect(sent[0]?.body ?? null).toBeNull();
	});
});

describe('Documents (Reader API v3)', () => {
	const SAVED = {
		id: '0000ffff2222eeee3333dddd4444',
		url: 'https://read.readwise.io/new/read/0000ffff2222eeee3333dddd4444',
	};

	it('documents.create: sends the docs body and reads the 201', async () => {
		answer({ status: 201, body: SAVED });
		const input = {
			url: 'https://example.com/article/',
			html: '<div><h1>This article is awesome</h1><p>content here!</p></div>',
			language: 'de',
			tags: ['tag1', 'tag2'],
		};
		await expect(
			createReadwiseOperation('documents.create')(ctx(), input),
		).resolves.toEqual(SAVED);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(`${API}/v3/save/`);
		expect(jsonBody()).toEqual(input);
	});

	it('documents.createHighlight: sends the docs highlight body', async () => {
		answer({ status: 200, body: SAVED });
		const input = {
			parent_id: '0000ffff2222eeee3333dddd4444',
			content: 'the passage, exactly as it appears in the document',
			notes: 'my note on this highlight',
			tags: ['tag5'],
		};
		await createReadwiseOperation('documents.createHighlight')(ctx(), input);
		expect(sent[0]?.url).toBe(`${API}/v3/save/`);
		expect(jsonBody()).toEqual(input);
	});

	it('documents.list: repeats `tag` and reads the documented page', async () => {
		const page = {
			count: 2304,
			nextPageCursor: '01gm6kjzabcd609yepjrmcgz8a',
			results: [
				{
					id: '01gwfvp9pyaabcdgmx14f6ha0',
					url: 'https://readiwise.io/feed/read/01gwfvp9pyaabcdgmx14f6ha0',
					source_url:
						'https://www.driverlesscrocodile.com/values/ends-and-meanings-3-alasdair-macintyre-virtue-mortality-and-story-in-heroic-societies/',
					title:
						'Ends and Meanings (3): Alasdair MacIntyre virtue, mortality and story in heroic societies',
					author: 'Stuart Patience',
					source: 'Reader RSS',
					category: 'rss',
					location: 'feed',
					tags: {},
					site_name: 'Driverless Crocodile',
					word_count: 819,
					reading_time: '4 mins',
					listening_time: null,
					created_at: '2023-03-26T21:02:51.618751+00:00',
					updated_at: '2023-03-26T21:02:55.453827+00:00',
					notes: '',
					published_date: '2023-03-22',
					summary: 'Without … a place in the social order, ...',
					image_url:
						'https://i0.wp.com/www.driverlesscrocodile.com/wp-content/uploads/2019/10/cropped-driverlesscrocodile-icon-e1571123201159-4.jpg?fit=32%2C32&ssl=1',
					parent_id: null,
					highlight_offset: null,
					highlight_location: null,
					reading_progress: 0.15,
					first_opened_at: null,
					last_opened_at: null,
					saved_at: '2023-03-26T21:02:51.618751+00:00',
					last_moved_at: '2023-03-27T21:03:52.118752+00:00',
				},
			],
		};
		answer({ status: 200, body: page });
		await expect(
			createReadwiseOperation('documents.list')(ctx(), {
				location: 'later',
				tag: ['first-tag', 'second-tag'],
			}),
		).resolves.toEqual(page);
		const url = new URL(String(sent[0]?.url));
		expect(url.pathname).toBe('/api/v3/list/');
		expect(url.searchParams.get('location')).toBe('later');
		expect(url.searchParams.getAll('tag')).toEqual(['first-tag', 'second-tag']);
	});

	it('documents.list: refuses more than 5 tags before sending', async () => {
		answer({ status: 200, body: {} });
		await expect(
			createReadwiseOperation('documents.list')(ctx(), {
				tag: ['a', 'b', 'c', 'd', 'e', 'f'],
			}),
		).rejects.toThrow(/Invalid input/);
		expect(sent).toHaveLength(0);
	});

	it('documents.updateMany: reads the 207 with per-item errors', async () => {
		const results = {
			results: [
				{ id: 'abc123', success: true },
				{ id: 'def456', success: true },
				{ id: 'ghi789', success: false, error: 'Document not found' },
			],
		};
		answer({ status: 207, body: results });
		const updates = [
			{ id: 'abc123', location: 'archive' as const, seen: true },
			{ id: 'def456', category: 'pdf' as const },
			{ id: 'ghi789', tags: ['reading-list'] },
		];
		await expect(
			createReadwiseOperation('documents.updateMany')(ctx(), { updates }),
		).resolves.toEqual(results);
		expect(sent[0]?.method).toBe('PATCH');
		expect(sent[0]?.url).toBe(`${API}/v3/bulk_update/`);
		expect(jsonBody()).toEqual({ updates });
	});

	it('documents.updateMany: refuses more than 50 items before sending', async () => {
		answer({ status: 200, body: {} });
		await expect(
			createReadwiseOperation('documents.updateMany')(ctx(), {
				updates: Array.from({ length: 51 }, (_, i) => ({
					id: `doc${i}`,
					seen: true,
				})),
			}),
		).rejects.toThrow(/Invalid input/);
		expect(sent).toHaveLength(0);
	});

	it('documents.delete: reads the 204', async () => {
		answer({ status: 204 });
		await expect(
			createReadwiseOperation('documents.delete')(ctx(), {
				id: '0000ffff2222eeee3333dddd4444',
			}),
		).resolves.toEqual({ success: true });
		expect(sent[0]?.method).toBe('DELETE');
		expect(sent[0]?.url).toBe(`${API}/v3/delete/0000ffff2222eeee3333dddd4444/`);
	});

	it('documentTags.list: reads the documented page', async () => {
		const page = {
			count: 2,
			nextPageCursor: null,
			results: [
				{ key: 'first-tag', name: 'First tag' },
				{ key: 'second-tag', name: 'Second tag' },
			],
		};
		answer({ status: 200, body: page });
		await expect(
			createReadwiseOperation('documentTags.list')(ctx(), {}),
		).resolves.toEqual(page);
		expect(sent[0]?.url).toBe(`${API}/v3/tags/`);
	});

	it('bookTags.list: reads the plain list Readwise sent live, and the documented page', async () => {
		// Live 2026-12-08: a plain list, with or without page_size; the docs show a page.
		const tags = [{ id: 11311390, name: 'philosophy' }];
		answer({ status: 200, body: tags });
		await expect(
			createReadwiseOperation('bookTags.list')(ctx(), { id: 1776 }),
		).resolves.toEqual(tags);
		expect(sent[0]?.url).toBe(`${API}/v2/books/1776/tags/`);
		const page = { count: 1, next: null, previous: null, results: tags };
		answer({ status: 200, body: page });
		await expect(
			createReadwiseOperation('bookTags.list')(ctx(), { id: 1776 }),
		).resolves.toEqual(page);
		// An object without `results` is neither shape.
		answer({ status: 200, body: { detail: 'Request failed.' } });
		await expect(
			createReadwiseOperation('bookTags.list')(ctx(), { id: 1776 }),
		).rejects.toThrow('did not match its documented schema');
	});
});

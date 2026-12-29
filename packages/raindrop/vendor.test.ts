import { ApiError } from 'corsair/http';
import { createRaindropOperation } from './endpoints';
import type { RaindropContext } from './index';

// Hand-written contract tests: literal requests and responses from Raindrop's
// API docs (https://developer.raindrop.io), plus one answer seen live, sent
// through the real client and core transport with only fetch faked.

type Sent = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is a JSON string or a FormData.
	body: unknown;
};

let sent: Sent[] = [];

function answer(
	...replies: Array<{
		status: number;
		// `unknown` because each reply is a literal JSON body from the docs.
		body?: unknown;
		headers?: Record<string, string>;
		contentType?: string;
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
		const raw =
			reply?.body === undefined
				? null
				: typeof reply.body === 'string'
					? reply.body
					: JSON.stringify(reply.body);
		return new Response(raw, {
			status: reply?.status ?? 200,
			headers: {
				...(reply?.body === undefined
					? {}
					: { 'content-type': reply.contentType ?? 'application/json' }),
				...reply?.headers,
			},
		});
	});
}

// The token from "Make authorized calls".
const TOKEN = 'ae261404-11r4-47c0-bce3-e18a423da828';

function ctx(): RaindropContext {
	return {
		key: TOKEN,
		options: {},
		tenantId: 'acme',
		keys: {},
		db: {},
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		// `unknown` because a test context fills only the fields endpoints read.
	} as unknown as RaindropContext;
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

const COLLECTION = {
	_id: 8492393,
	access: { level: 4, draggable: true },
	collaborators: { $id: '5dc1759a0e123be5f2654b6f' },
	color: '#0c797d',
	count: 16,
	cover: [
		'https://up.raindrop.io/collection/thumbs/849/239/3/333ce18769311113836cf93a223a14a3.png',
	],
	created: '2019-10-09T11:49:53.518Z',
	expanded: false,
	lastUpdate: '2019-11-27T17:51:19.085Z',
	public: false,
	sort: 8492393,
	title: 'Development',
	user: { $id: 32 },
	view: 'list',
};

const HIGHLIGHTS = [
	{
		note: 'Trully native macOS app',
		color: 'red',
		text: 'Orion is the new WebKit-based browser for Mac',
		created: '2022-03-21T14:41:34.059Z',
		lastUpdate: '2022-03-22T14:30:52.004Z',
		_id: '62388e9e48b63606f41e44a6',
	},
	{
		note: '',
		color: 'green',
		text: 'Built on WebKit, Orion gives you a fast, smooth and lightweight browsing experience',
		created: '2022-03-21T15:13:21.128Z',
		lastUpdate: '2022-03-22T09:15:18.751Z',
		_id: '62389611058af151c840f667',
	},
];

describe('Overview and authentication', () => {
	it('sends the token as a Bearer header to api.raindrop.io/rest/v1', async () => {
		// "Get user" response.
		const user = {
			result: true,
			user: {
				_id: 32,
				config: {
					broken_level: 'strict',
					font_color: '',
					font_size: 0,
					lang: 'ru_RU',
					last_collection: 8492393,
					raindrops_sort: '-lastUpdate',
					raindrops_view: 'list',
				},
				dropbox: { enabled: true },
				email: 'some@email.com',
				email_MD5: '13a0a20681d8781912e5314150694bf7',
				files: {
					used: 6766094,
					size: 10000000000,
					lastCheckPoint: '2020-01-26T23:53:19.676Z',
				},
				fullName: 'Mussabekov Rustem',
				gdrive: { enabled: true },
				groups: [
					{
						title: 'My Collections',
						hidden: false,
						sort: 0,
						collections: [8364483, 8364403, 66],
					},
				],
				password: true,
				pro: true,
				proExpire: '2028-09-27T22:00:00.000Z',
				registered: '2014-09-30T07:51:15.406Z',
			},
		};
		answer({ status: 200, body: user });
		await expect(
			createRaindropOperation('user.get')(ctx(), {}),
		).resolves.toEqual(user);
		expect(sent[0]?.url).toBe('https://api.raindrop.io/rest/v1/user');
		expect(sent[0]?.method).toBe('GET');
		expect(sent[0]?.headers.authorization).toBe(`Bearer ${TOKEN}`);
	});

	it('waits on a 429 with the documented headers, then tries again', async () => {
		jest.useFakeTimers();
		answer(
			{
				status: 429,
				body: { result: false, errorMessage: 'Too Many Requests' },
				headers: {
					'x-ratelimit-limit': '120',
					'x-ratelimit-remaining': '0',
					'x-ratelimit-reset': '1392321600',
				},
			},
			{ status: 200, body: { result: true, items: [COLLECTION] } },
		);
		const call = createRaindropOperation('collections.listRoot')(ctx(), {});
		// No Retry-After: the first wait is 10 seconds.
		await jest.advanceTimersByTimeAsync(9_999);
		expect(sent).toHaveLength(1);
		await jest.advanceTimersByTimeAsync(1);
		await expect(call).resolves.toEqual({ result: true, items: [COLLECTION] });
		expect(sent).toHaveLength(2);
	});
});

describe('Collections', () => {
	it('collections.updateAll and user.update: refuse an input with no field to change', async () => {
		await expect(
			// `never` because the types require one of the fields.
			createRaindropOperation('collections.updateAll')(ctx(), {} as never),
		).rejects.toThrow('Raindrop needs at least one of: sort, expanded');
		await expect(
			createRaindropOperation('user.update')(ctx(), {} as never),
		).rejects.toThrow('Raindrop needs at least one of');
		expect(sent).toHaveLength(0);
		answer({ status: 200, body: { result: true } });
		await createRaindropOperation('collections.updateAll')(ctx(), {
			expanded: false,
		});
		expect(jsonBody()).toEqual({ expanded: false });
	});

	it('collections.get: returns the documented collection', async () => {
		const page = {
			result: true,
			item: {
				...COLLECTION,
				access: { for: 32, level: 4, root: true, draggable: true },
				author: true,
			},
		};
		answer({ status: 200, body: page });
		await expect(
			createRaindropOperation('collections.get')(ctx(), { id: 8492393 }),
		).resolves.toEqual(page);
		expect(sent[0]?.url).toBe(
			'https://api.raindrop.io/rest/v1/collection/8492393',
		);
	});

	it("collections.create: reports Raindrop's errorMessage and error code, without retrying", async () => {
		answer({
			status: 400,
			body: {
				result: false,
				error: 'view',
				errorMessage:
					'Collection validation failed: view: `bla` is not a valid enum value for path `view`.',
			},
		});
		const error = await createRaindropOperation('collections.create')(ctx(), {
			title: 'Development',
		}).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(400);
		expect((error as ApiError).message).toBe(
			'Raindrop 400: Collection validation failed: view: `bla` is not a valid enum value for path `view`. (view)',
		);
		expect(sent).toHaveLength(1);
		expect(jsonBody()).toEqual({ title: 'Development' });
	});

	it('collections.share: refuses more than 10 emails before sending, and reports a 403', async () => {
		await expect(
			createRaindropOperation('collections.share')(ctx(), {
				id: 8492393,
				role: 'viewer',
				emails: Array.from({ length: 11 }, (_, i) => `user${i}@user.com`),
			}),
		).rejects.toThrow();
		expect(sent).toHaveLength(0);
		answer({
			status: 403,
			body: {
				result: false,
				errorMessage:
					'you have too many pending invitations, you will be banned if you continue send more',
			},
		});
		const error = await createRaindropOperation('collections.share')(ctx(), {
			id: 8492393,
			role: 'viewer',
			emails: ['some@user.com', 'other@user.com'],
		}).catch((e: unknown) => e);
		expect((error as ApiError).status).toBe(403);
		expect((error as ApiError).message).toContain(
			'you have too many pending invitations',
		);
		expect(jsonBody()).toEqual({
			role: 'viewer',
			emails: ['some@user.com', 'other@user.com'],
		});
	});
});

describe('Raindrops', () => {
	it('raindrops.update: adds a highlight with the documented body', async () => {
		const page = {
			result: true,
			item: { _id: 373777232, highlights: HIGHLIGHTS },
		};
		answer({ status: 200, body: page });
		await expect(
			createRaindropOperation('raindrops.update')(ctx(), {
				id: 373777232,
				highlights: [{ text: 'Some quote', color: 'red', note: 'Some note' }],
			}),
		).resolves.toEqual(page);
		expect(sent[0]?.method).toBe('PUT');
		expect(sent[0]?.url).toBe(
			'https://api.raindrop.io/rest/v1/raindrop/373777232',
		);
		expect(jsonBody()).toEqual({
			highlights: [{ text: 'Some quote', color: 'red', note: 'Some note' }],
		});
	});

	it('raindrops.update: removes a highlight with its _id and an empty text', async () => {
		answer({
			status: 200,
			body: { result: true, item: { _id: 373777232, highlights: [] } },
		});
		await createRaindropOperation('raindrops.update')(ctx(), {
			id: 373777232,
			highlights: [{ _id: '62388e9e48b63606f41e44a6', text: '' }],
		});
		expect(jsonBody()).toEqual({
			highlights: [{ _id: '62388e9e48b63606f41e44a6', text: '' }],
		});
	});

	it('raindrops.update: a highlight needs text, or its _id and a change', async () => {
		for (const highlight of [
			{ color: 'red' as const },
			{ _id: '62388e9e48b63606f41e44a6' },
		]) {
			await expect(
				createRaindropOperation('raindrops.update')(ctx(), {
					id: 373777232,
					// `never` because these items are the ones the types refuse.
					highlights: [highlight as never],
				}),
			).rejects.toThrow('Raindrop needs at least one of');
		}
		expect(sent).toHaveLength(0);
		answer({
			status: 200,
			body: { result: true, item: { _id: 373777232, highlights: [] } },
		});
		await createRaindropOperation('raindrops.update')(ctx(), {
			id: 373777232,
			highlights: [{ _id: '62388e9e48b63606f41e44a6', note: 'New note' }],
		});
		expect(jsonBody()).toEqual({
			highlights: [{ _id: '62388e9e48b63606f41e44a6', note: 'New note' }],
		});
	});

	it('raindrops.updateMany and deleteMany: refuse collection 0 before sending, take -99', async () => {
		await expect(
			createRaindropOperation('raindrops.updateMany')(ctx(), {
				collectionId: 0,
				ids: [1],
				important: true,
			}),
		).rejects.toThrow('Invalid input');
		await expect(
			createRaindropOperation('raindrops.deleteMany')(ctx(), {
				collectionId: 0,
				ids: [1],
			}),
		).rejects.toThrow('Invalid input');
		expect(sent).toHaveLength(0);
		answer({ status: 200, body: { result: true, modified: 1 } });
		await createRaindropOperation('raindrops.deleteMany')(ctx(), {
			collectionId: -99,
			ids: [1],
		});
		expect(sent[0]?.url).toBe('https://api.raindrop.io/rest/v1/raindrops/-99');
	});

	it('raindrops.deleteMany: sends the ids in a DELETE body and returns the count', async () => {
		answer({ status: 200, body: { result: true, modified: 330 } });
		await expect(
			createRaindropOperation('raindrops.deleteMany')(ctx(), {
				collectionId: -99,
				ids: [3322, 12323],
			}),
		).resolves.toEqual({ result: true, modified: 330 });
		expect(sent[0]?.method).toBe('DELETE');
		expect(sent[0]?.url).toBe('https://api.raindrop.io/rest/v1/raindrops/-99');
		expect(jsonBody()).toEqual({ ids: [3322, 12323] });
	});

	it('raindrops.createMany: accepts the bare user id as creatorRef (seen live)', async () => {
		// A raindrops.createMany answer from a free account, 2026-12-08 (one item, values trimmed).
		const page = {
			result: true,
			items: [
				{
					link: 'https://help.raindrop.io/files',
					title: 'corsair-plugin-test capture',
					excerpt: '',
					note: '',
					type: 'link',
					user: { $ref: 'users', $id: 32 },
					cover: '',
					media: [],
					tags: [],
					removed: false,
					collection: { $ref: 'collections', $id: 8492393, oid: 8492393 },
					highlights: [],
					_id: 373777232,
					created: '2026-12-08T19:12:41.093Z',
					lastUpdate: '2026-12-08T19:12:41.093Z',
					domain: 'help.raindrop.io',
					creatorRef: 32,
					sort: 1960237147,
					__v: 0,
					collectionId: 8492393,
				},
			],
		};
		answer({ status: 200, body: page });
		await expect(
			createRaindropOperation('raindrops.createMany')(ctx(), {
				items: [
					{
						link: 'https://help.raindrop.io/files',
						title: 'corsair-plugin-test capture',
						collection: { $id: 8492393 },
					},
				],
			}),
		).resolves.toEqual(page);
	});

	it('raindrops.uploadFile: sends multipart and reports file_invalid', async () => {
		answer({
			status: 400,
			body: {
				result: false,
				error: 'file_invalid',
				errorMessage: 'File is invalid',
			},
		});
		const error = await createRaindropOperation('raindrops.uploadFile')(ctx(), {
			file: {
				base64: 'SGVsbG8gZnJvbSBDb3JzYWly',
				filename: 'notes.xyz',
				contentType: 'application/octet-stream',
			},
			collectionId: '8492393',
		}).catch((e: unknown) => e);
		expect((error as ApiError).message).toBe(
			'Raindrop 400: File is invalid (file_invalid)',
		);
		expect(sent[0]?.method).toBe('PUT');
		expect(sent[0]?.url).toBe('https://api.raindrop.io/rest/v1/raindrop/file');
		const form = sent[0]?.body as FormData;
		expect(form).toBeInstanceOf(FormData);
		// The collection goes ahead of the file: Raindrop ignores fields after it (seen live).
		expect([...form.keys()]).toEqual(['collectionId', 'file']);
		expect(form.get('collectionId')).toBe('8492393');
		expect((form.get('file') as File).name).toBe('notes.xyz');
	});
});

describe('Highlights, filters, tags and import', () => {
	it('import.parseFile: returns the documented nested folders and the flat list seen live', async () => {
		const bookmark = (link: string, title: string) => ({
			link,
			title,
			lastUpdate: '2016-09-13T11:17:09.000Z',
			tags: ['tag'],
			excerpt: '',
		});
		const page = {
			result: true,
			items: [
				{
					title: 'Web',
					folders: [
						{
							title: 'Default',
							folders: [],
							bookmarks: [bookmark('https://aaa.com/a', 'Name 1')],
						},
					],
					bookmarks: [bookmark('https://bbb.com/b', 'Name 2')],
				},
			],
		};
		answer({ status: 200, body: page });
		const file = {
			base64: Buffer.from(
				'<!DOCTYPE NETSCAPE-Bookmark-file-1>\n<DL><p>\n<DT><A HREF="https://bbb.com/b">Name 2</A>\n</DL><p>\n',
			).toString('base64'),
			filename: 'bookmarks.html',
			contentType: 'text/html',
		};
		await expect(
			createRaindropOperation('import.parseFile')(ctx(), { import: file }),
		).resolves.toEqual(page);
		expect(sent[0]?.url).toBe('https://api.raindrop.io/rest/v1/import/file');
		// The answer seen live for a file with a folder inside a folder (2026-12-08).
		const live = {
			result: true,
			_id: '5af00498-a51a-468a-9dd8-0b0823f9dab6',
			count: {
				bookmarks: 2,
				duplicates: 0,
				folders: 2,
				tags: 0,
				highlights: 0,
			},
			folders: [
				{
					type: 'folder',
					_id: 1,
					parent: null,
					title: 'Web',
					count: 1,
					created: '2026-12-08T20:44:07.769Z',
					lastUpdate: '2026-12-08T20:44:07.769Z',
				},
				{
					type: 'folder',
					_id: 2,
					parent: 1,
					title: 'Default',
					count: 1,
					created: '2026-12-08T20:44:07.769Z',
					lastUpdate: '2026-12-08T20:44:07.769Z',
				},
			],
		};
		answer({ status: 200, body: live });
		await expect(
			createRaindropOperation('import.parseFile')(ctx(), { import: file }),
		).resolves.toEqual(live);
		// A bookmark link that isn't text is not the documented shape.
		answer({
			status: 200,
			body: {
				result: true,
				items: [{ title: 'Web', bookmarks: [{ link: 42 }] }],
			},
		});
		await expect(
			createRaindropOperation('import.parseFile')(ctx(), { import: file }),
		).rejects.toThrow();
	});

	it('highlights.list: returns the documented page', async () => {
		const page = {
			result: true,
			items: [
				{
					note: 'Trully native macOS app',
					color: 'red',
					text: 'Orion is the new WebKit-based browser for Mac',
					created: '2022-03-21T14:41:34.059Z',
					tags: ['tag1', 'tag2'],
					_id: '62388e9e48b63606f41e44a6',
					raindropRef: 123,
					link: 'https://apple.com',
					title: 'Orion Browser',
				},
			],
		};
		answer({ status: 200, body: page });
		await expect(
			createRaindropOperation('highlights.list')(ctx(), {
				page: 0,
				perpage: 50,
			}),
		).resolves.toEqual(page);
		expect(sent[0]?.url).toBe(
			'https://api.raindrop.io/rest/v1/highlights?page=0&perpage=50',
		);
	});

	it('filters.get: returns the documented counts', async () => {
		const page = {
			result: true,
			broken: { count: 31 },
			duplicates: { count: 7 },
			important: { count: 59 },
			notag: { count: 1366 },
			tags: [
				{ _id: 'performanc', count: 19 },
				{ _id: 'guides', count: 9 },
			],
			types: [
				{ _id: 'article', count: 313 },
				{ _id: 'image', count: 143 },
			],
		};
		answer({ status: 200, body: page });
		await expect(
			createRaindropOperation('filters.get')(ctx(), {
				collectionId: 0,
				tagsSort: '-count',
			}),
		).resolves.toEqual(page);
		expect(sent[0]?.url).toBe(
			'https://api.raindrop.io/rest/v1/filters/0?tagsSort=-count',
		);
	});

	it('tags.rename: renames one tag with the documented body', async () => {
		answer({ status: 200, body: { result: true } });
		await createRaindropOperation('tags.rename')(ctx(), {
			collectionId: 0,
			replace: 'performance',
			tags: ['performanc'],
		});
		expect(sent[0]?.method).toBe('PUT');
		expect(sent[0]?.url).toBe('https://api.raindrop.io/rest/v1/tags/0');
		expect(jsonBody()).toEqual({
			replace: 'performance',
			tags: ['performanc'],
		});
	});

	it('import.parseUrl: keeps the fallback item of a URL that failed', async () => {
		const page = {
			error: 'not_found',
			errorMessage: 'url_status_404',
			item: {
				title: 'Some',
				excerpt: '',
				media: [{ link: '<screenshot>' }],
				type: 'link',
				parser: 'local',
				meta: { possibleArticle: false, tags: [] },
			},
			result: true,
		};
		answer({ status: 200, body: page });
		await expect(
			createRaindropOperation('import.parseUrl')(ctx(), {
				url: 'https://help.raindrop.io/no-such-page',
			}),
		).resolves.toEqual(page);
		expect(sent[0]?.url).toBe(
			'https://api.raindrop.io/rest/v1/import/url/parse?url=https%3A%2F%2Fhelp.raindrop.io%2Fno-such-page',
		);
	});

	it("collections.getSystemCounts: accepts the documented meta and a new account's null", async () => {
		const page = {
			items: [
				{ _id: 0, count: 1570 },
				{ _id: -1, count: 34 },
				{ _id: -99, count: 543 },
			],
			meta: {
				pro: true,
				_id: 32,
				changedBookmarksDate: '2020-02-11T11:23:43.143Z',
				duplicates: { count: 3 },
				broken: { count: 31 },
			},
			result: true,
		};
		answer({ status: 200, body: page });
		await expect(
			createRaindropOperation('collections.getSystemCounts')(ctx(), {}),
		).resolves.toEqual(page);
		expect(sent[0]?.url).toBe('https://api.raindrop.io/rest/v1/user/stats');
		const fresh = { result: true, items: [{ _id: 0, count: 0 }], meta: null };
		answer({ status: 200, body: fresh });
		await expect(
			createRaindropOperation('collections.getSystemCounts')(ctx(), {}),
		).resolves.toEqual(fresh);
	});
});

describe('Backups and export', () => {
	it('backups.download: returns the CSV file', async () => {
		answer({
			status: 200,
			body: 'id,title,note\n1,Example,\n',
			contentType: 'text/csv',
		});
		const file = await createRaindropOperation('backups.download')(ctx(), {
			id: '659d42a35ffbb2eb5ae1cb86',
			format: 'csv',
		});
		expect(sent[0]?.url).toBe(
			'https://api.raindrop.io/rest/v1/backup/659d42a35ffbb2eb5ae1cb86.csv',
		);
		expect(file).toEqual(
			expect.objectContaining({ contentType: 'text/csv', byteLength: 25 }),
		);
	});

	it('backups.download: refuses an HTML page or an empty body for a CSV, takes HTML for html', async () => {
		const page = '<!DOCTYPE html><html><body>Sign in</body></html>';
		const download = (format: 'csv' | 'html') =>
			createRaindropOperation('backups.download')(ctx(), {
				id: '659d42a35ffbb2eb5ae1cb86',
				format,
			});
		answer({ status: 200, body: page, contentType: 'text/html' });
		await expect(download('csv')).rejects.toThrow(
			'Raindrop backups.download answered without a file',
		);
		answer({ status: 200, body: page, contentType: 'text/plain' });
		await expect(download('csv')).rejects.toThrow('answered without a file');
		answer({ status: 200 });
		await expect(download('csv')).rejects.toThrow('answered without a file');
		answer({ status: 200, body: page, contentType: 'text/html' });
		await expect(download('html')).resolves.toEqual(
			expect.objectContaining({ contentType: 'text/html' }),
		);
		// An empty CSV (a collection with no raindrops) is still a file.
		answer({ status: 200, body: '', contentType: 'text/csv' });
		await expect(download('csv')).resolves.toEqual(
			expect.objectContaining({ contentType: 'text/csv', byteLength: 0 }),
		);
	});

	it('backups.create: accepts the documented text and the JSON seen live', async () => {
		const text =
			"We will send you email with html export file when it's ready!";
		answer({ status: 200, body: text, contentType: 'text/plain' });
		await expect(
			createRaindropOperation('backups.create')(ctx(), {}),
		).resolves.toBe(text);
		expect(sent[0]?.url).toBe('https://api.raindrop.io/rest/v1/backup');
		// Seen live (2026-12-08).
		const live = {
			result: true,
			message:
				'We will send you email with html export file when it be ready! Time depends on bookmarks count and queue.',
		};
		answer({ status: 200, body: live });
		await expect(
			createRaindropOperation('backups.create')(ctx(), {}),
		).resolves.toEqual(live);
	});
});

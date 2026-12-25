import { createCorsair } from 'corsair/core';
import { send, server } from './client';
import type { routes } from './endpoints/routes';
import { zammad } from './index';

const options = JSON.stringify({
	baseUrl: 'https://support.example.org',
	key: 'fixture',
});
type Id = keyof typeof routes;
// Each test checks its own body.
let calls: {
	url: string;
	method?: string;
	auth: string | null;
	body: unknown;
}[];
let replies: Response[];
// Some replies are broken on purpose.
const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), { status });
// Any reply counts here: only the failure is looked at.
const failure = async (call: Promise<unknown>): Promise<Error> =>
	call.then(
		() => {
			throw new Error('The call was expected to fail');
		},
		(error) => error,
	);

beforeEach(() => {
	calls = [];
	replies = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
		calls.push({
			url: String(url).replace('https://support.example.org/api/v1/', ''),
			method: init?.method,
			auth: new Headers(init?.headers).get('Authorization'),
			body: typeof init?.body === 'string' ? JSON.parse(init.body) : init?.body,
		});
		return replies.shift() ?? json({ id: 5 });
	});
});
afterEach(() => jest.restoreAllMocks());

const body = async (id: Id, args: object) => {
	calls = [];
	await send(options, id, { ...args });
	return calls[0]?.body;
};

test.each([
	['https://support.example.org', 'https://support.example.org'],
	['support.example.org/', 'https://support.example.org'],
	['https://support.example.org/#ticket/zoom/5', 'https://support.example.org'],
	['https://support.example.org/api/v1/', 'https://support.example.org'],
	[
		'https://support.example.org/desktop/tickets/5',
		'https://support.example.org',
	],
	['https://support.example.org/mobile/', 'https://support.example.org'],
	['https://example.org/zammad/', 'https://example.org/zammad'],
	['http://localhost:3000', 'http://localhost:3000'],
])('reads the server address %s', (raw, expected) => {
	expect(server(raw)).toBe(expected);
});

test.each([
	'http://support.example.org',
	'https://user:pass@support.example.org',
	'https://support.example.org\\@evil.example',
	'ftp://support.example.org',
	'https://',
])('refuses the server address %s', (raw) => {
	expect(() => server(raw)).toThrow('Invalid server URL');
});

test('sends an access token and a sign-in in their own way', async () => {
	await send(options, 'users.getMe', {});
	const { baseUrl } = JSON.parse(options);
	await send(
		JSON.stringify({ baseUrl, key: 'fixture', oauth: true }),
		'users.getMe',
		{},
	);
	expect(calls.map(({ auth }) => auth)).toEqual([
		'Token token=fixture',
		'Bearer fixture',
	]);
});

describe('a refused call', () => {
	test.each([
		// The answer to a request without a token. A wrong one gets a 401.
		[403, 'Authentication required', 401, 'token was not accepted'],
		[401, 'Invalid BasicAuth credentials', 401, 'credentials'],
		[403, 'API token access disabled!', 403, 'System > API'],
		[403, 'Maintenance mode enabled!', 403, 'maintenance'],
		[403, 'Not authorized', 403, 'do not allow this'],
		[404, "Couldn't find Ticket with 'id'=5", 404, 'no such record'],
		[422, `No lookup value found for 'group': "private"`, 422, 'Check group'],
		[422, "Can't delete, object has references.", 422, 'still use this one'],
		[
			422,
			"Email address 'private@example.org' is already used for another user.",
			422,
			'one like this already',
		],
		[422, 'This scheduler is already running.', 422, 'running already'],
		[422, 'Something private', 422, 'not accepted'],
	])('%i "%s" is reported as %i', async (from, error, status, words) => {
		replies = [json({ error, error_human: error }, from)];
		const found = await failure(send(options, 'users.getMe', {}));
		expect(found).toMatchObject({ status });
		expect(found.message).toContain(`(${status})`);
		expect(found.message).toContain(words);
		expect(found.message).not.toContain('private');
	});
	test('keeps the time to wait', async () => {
		const body = JSON.stringify({ error: 'Authentication required' });
		replies = [
			new Response(body, { status: 403, headers: { 'Retry-After': '7' } }),
		];
		expect(await failure(send(options, 'users.getMe', {}))).toMatchObject({
			status: 401,
			retryAfter: 7000,
		});
	});
	test('names the ticket that stopped a change of several', async () => {
		replies = [json({ error: true, ticket_id: 8 }, 422)];
		const found = await failure(
			send(options, 'tickets.updateMany', { ticket_ids: ['5', '8'] }),
		);
		expect(found.message).toContain('ticket 8 could not be changed, so none');
	});
});

describe('a new ticket', () => {
	const article = { body: 'Late order' };
	test('starts with a note that only agents see', async () => {
		expect(
			await body('tickets.create', {
				title: 'a',
				customer_email: 'sam@example.org',
				tags: ['a', 'b'],
				article,
			}),
		).toEqual({
			title: 'a',
			customer_id: 'guess:sam@example.org',
			tags: 'a,b',
			article: { type: 'note', sender: 'Agent', internal: true, ...article },
		});
		expect(
			await body('tickets.createPublic', {
				customer_id: '11',
				article: { ...article, type: 'phone', sender: 'Customer' },
			}),
		).toEqual({
			customer_id: '11',
			article: {
				...article,
				type: 'phone',
				sender: 'Customer',
				internal: false,
			},
		});
	});
	test('takes files', async () => {
		const file = {
			base64: 'SGVsbG8=',
			filename: 'a.txt',
			contentType: 'text/plain',
		};
		expect(
			await body('tickets.create', {
				article: { ...article, attachments: [file] },
			}),
		).toMatchObject({
			article: {
				attachments: [
					{ filename: 'a.txt', data: 'SGVsbG8=', 'mime-type': 'text/plain' },
				],
			},
		});
	});
	test('stops at 20 MB of files together', async () => {
		const file = {
			base64: Buffer.alloc(11 * 1024 * 1024).toString('base64'),
			filename: 'a.bin',
			contentType: 'application/octet-stream',
		};
		await expect(
			send(options, 'articles.addNote', { attachments: [file, file] }),
		).rejects.toThrow('larger than 20 MB together');
		expect(calls).toEqual([]);
	});
});

test('entries say who can see them', async () => {
	const entry = { ticket_id: '5', body: 'a' };
	expect(await body('articles.addNote', entry)).toMatchObject({
		internal: true,
	});
	expect(await body('articles.addPublic', entry)).toMatchObject({
		type: 'note',
		internal: false,
	});
	expect(
		await body('articles.sendEmail', {
			...entry,
			to: ['sam@example.org', 'kim@example.org'],
		}),
	).toMatchObject({
		type: 'email',
		to: 'sam@example.org, kim@example.org',
		internal: false,
	});
});

test('a new organization keeps the tickets of its members apart', async () => {
	expect(await body('organizations.create', { name: 'a' })).toEqual({
		name: 'a',
		shared: false,
	});
});

describe('own fields', () => {
	test('go next to the others', async () => {
		expect(
			await body('tickets.update', {
				id: '5',
				custom_fields: { order: '4711' },
			}),
		).toEqual({ order: '4711' });
	});
	test.each([
		...['group', 'owner_id', 'customer', 'article', 'macro', 'articles'],
		...['shared_draft_id', 'mentions', 'links', 'preferences', 'role_ids'],
		...['roles', 'password', 'shared', 'sharing_mode', 'domain_assignment'],
		...['members', 'active', 'email', 'login', 'Title', '__proto__', 'invite'],
		...['out_of_office_replacement', 'organizations', 'expand', 'form_id'],
	])('cannot be %s', async (name) => {
		for (const id of [
			'tickets.create',
			'tickets.update',
			'users.create',
			'users.update',
			'organizations.create',
			'organizations.update',
		] as const)
			await expect(
				send(options, id, {
					article: {},
					custom_fields: JSON.parse(`{"${name}":"x"}`),
				}),
			).rejects.toThrow('only takes your own fields');
		expect(calls).toEqual([]);
	});
});

describe('a merge', () => {
	const merge = () =>
		send(options, 'tickets.merge', {
			source_ticket_id: '5',
			target_ticket_number: '22001',
		});
	test('that failed is an error, also with a good status', async () => {
		replies = [json({ result: 'failed', message: 'private' })];
		expect((await failure(merge())).message).toMatch(
			/no such ticket.*by number/,
		);
	});
});

test('finds users with one of several roles', async () => {
	await send(options, 'users.search', { query: 'a', role_ids: ['1', '2'] });
	expect(decodeURIComponent(calls[0]!.url)).toContain(
		'role_ids[]=1&role_ids[]=2',
	);
});

test('a summary that could not be made is an error', async () => {
	replies = [json({ result: null, error: true }), json({ result: null })];
	expect(
		(await failure(send(options, 'tickets.summarize', { id: '5' }))).message,
	).toContain('AI provider');
	await expect(
		send(options, 'tickets.summarize', { id: '5' }),
	).resolves.toEqual({ result: null });
});

describe('secrets', () => {
	test('stay out of replies, and text stays as it is', async () => {
		replies = [
			json([
				{
					time_unit: 5,
					customer: { id: 11, password: '{ARGON2}hash', note: 'password: a' },
				},
			]),
		];
		await expect(
			send(options, 'timeReports.byCustomer', { year: 2026, month: 12 }),
		).resolves.toEqual([
			{ time_unit: 5, customer: { id: 11, note: 'password: a' } },
		]);
	});
	const hook = {
		id: 1,
		endpoint: 'https://example.org/a?key=hidden',
		signature_token: 'hidden',
		bearer_token: null,
	};
	const shown = {
		id: 1,
		endpoint: 'https://example.org/[set]',
		signature_token: '**********',
		bearer_token: null,
	};
	test('of webhooks and calendars are masked, in the history too', async () => {
		replies = [
			json([hook]),
			json({ id: 1, ical_url: 'https://example.org/a.ics?token=hidden' }),
			json({ id: 1, value_from: hook, value_to: null }),
		];
		await expect(send(options, 'webhooks.list', {})).resolves.toEqual([shown]);
		await expect(send(options, 'calendars.get', { id: 1 })).resolves.toEqual({
			id: 1,
			ical_url: 'https://example.org/[set]',
		});
		await expect(send(options, 'auditLogs.get', { id: 1 })).resolves.toEqual({
			id: 1,
			value_from: shown,
			value_to: null,
		});
	});
	// https://github.com/zammad/zammad/blob/stable/app/models/object_manager/attribute.rb
	const source = {
		search_url: 'https://example.org/find?key=hidden&q=#{search.term}',
		http_basic_auth_username: 'sam',
		http_basic_auth_password: 'hidden',
		http_basic_auth_password_confirm: 'hidden',
		bearer_token_auth: 'hidden',
		verify_ssl: true,
		options: [{ api_key: 'hidden', note: 'token: a' }],
	};
	const open = {
		search_url: 'https://example.org/[set]',
		http_basic_auth_username: 'sam',
		http_basic_auth_password: '**********',
		http_basic_auth_password_confirm: '**********',
		bearer_token_auth: '**********',
		verify_ssl: true,
		options: [{ api_key: '**********', note: 'token: a' }],
	};
	test('of fields are masked, in the history too', async () => {
		const row = { id: 1, data_option: source, data_option_new: source };
		const shown = { id: 1, data_option: open, data_option_new: open };
		for (const id of [
			'objects.get',
			'objects.create',
			'objects.update',
		] as const) {
			replies = [json(row)];
			await expect(send(options, id, { id: 1 })).resolves.toEqual(shown);
		}
		replies = [json([row]), json({ id: 1, value_from: row, value_to: row })];
		await expect(send(options, 'objects.list', {})).resolves.toEqual([shown]);
		await expect(send(options, 'auditLogs.get', { id: 1 })).resolves.toEqual({
			id: 1,
			value_from: shown,
			value_to: shown,
		});
	});
	test('are not replaced by their mask', async () => {
		for (const [id, args] of [
			['objects.create', { data_option: { bearer_token_auth: '**********' } }],
			['objects.update', { id: 1, data_option: open }],
			['objects.update', { id: 1, data_option: { a: [{ b: '**********' }] } }],
			[
				'objects.update',
				{ id: 1, data_option: { search_url: open.search_url } },
			],
			['webhooks.create', { endpoint: shown.endpoint }],
			['webhooks.update', { id: 1, signature_token: '**********' }],
			['webhooks.update', { id: 1, basic_auth_password: '**********' }],
			[
				'calendars.update',
				{ id: 1, ical_url: 'https://example.org/?a=%5Bset%5D' },
			],
		] as const)
			await expect(send(options, id, args)).rejects.toThrow('does not show');
		expect(calls).toEqual([]);
	});
});

test('knowledge base texts and rights go where Zammad looks for them', async () => {
	expect(
		await body('kbAnswers.update', {
			kb: 1,
			id: 4,
			translations: [
				{ id: '7', body: '<p>a</p>' },
				{ id: '8', title: 'b' },
			],
		}),
	).toEqual({
		translations_attributes: [
			{ id: '7', content_attributes: { body: '<p>a</p>' } },
			{ id: '8', title: 'b' },
		],
	});
	expect(
		await body('kbCategories.reorderRoot', { kb: 1, ordered_ids: ['2', 1] }),
	).toEqual({ ordered_ids: [2, 1], sorting_mode: 'manual' });
	expect(
		await body('kbCategories.setPermissions', {
			kb: 1,
			id: 2,
			permissions: { 1: 'editor' },
		}),
	).toEqual({ permissions_dialog: { permissions: { 1: 'editor' } } });
});

test('an own field called error or ok does not make a call fail', async () => {
	const { api } = createCorsair({
		plugins: [
			zammad({
				baseUrl: 'https://support.example.org',
				key: 'fixture',
				permissions: { mode: 'open' },
			}),
		],
	}).zammad;
	const own = { error: 'E42', errors: ['a'], success: false, ok: false };
	replies = [json({ id: 5, number: '22005', ...own }), json({ id: 3, ...own })];
	expect(await api.tickets.get({ id: '5' })).toMatchObject(own);
	expect(
		await api.organizations.update({ id: '3', name: 'Example' }),
	).toMatchObject(own);
	// Zammad says no with a status.
	replies = [json({ error: 'private', error_human: 'private' }, 422)];
	expect(
		await failure(api.organizations.update({ id: '3', name: 'Example' })),
	).toMatchObject({ status: 422 });
});

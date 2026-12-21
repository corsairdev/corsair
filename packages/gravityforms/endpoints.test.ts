// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomUUID } from 'node:crypto';
import { EventEmitter } from 'node:events';
import { Readable } from 'node:stream';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { publicLookup, siteBase } from './client';
import { operations } from './endpoints';
import { examples } from './examples';
import { gravityforms } from './index';

jest.mock('node:https', () => ({ request: jest.fn() }));
jest.mock('node:dns', () => ({ lookup: jest.fn() }));
const key = randomUUID(),
	consumerSecret = randomUUID();
const siteUrl = 'https://forms.example.org/blog/';
const plugin = gravityforms({ key, consumerSecret, siteUrl });
const {
	gravityforms: { api },
} = createCorsair({ plugins: [plugin] });
// The factories above supply plain Jest functions, independent of Node's overloaded signatures.
const mock = jest.requireMock<{ request: jest.Mock }>('node:https').request;
const resolve = jest.requireMock<{ lookup: jest.Mock }>('node:dns').lookup;
const body = jest.fn();
function respond(data: unknown, status = 200) {
	mock.mockImplementationOnce(
		(_url: URL, _options: object, callback: (res: Readable) => void) => {
			const req = Object.assign(new EventEmitter(), {
				end: (content?: string) => {
					body(content ? JSON.parse(content) : undefined);
					const chunks = [
						Buffer.from(typeof data === 'string' ? data : JSON.stringify(data)),
					];
					const res = Object.assign(Readable.from(chunks), {
						statusCode: status,
						headers: {
							'retry-after': '7',
							location: 'https://elsewhere.example.org',
						},
					});
					callback(res);
				},
			});
			return req;
		},
	);
}
afterEach(() => jest.resetAllMocks());
const formId = 31,
	entryId = 159,
	feedId = 39;
const form = {
	title: 'Inquiry',
	fields: [{ type: 'text', id: 1, label: 'Name' }],
};
const full = { ...form, id: formId };
const result = { id: entryId, form_id: formId, '1': 'Name' };
const feed = {
	id: feedId,
	form_id: formId,
	addon_slug: 'gravityformsmailchimp',
	meta: { feedName: 'Signups' },
};
const inputs = { input_1: 'Open house', input_4_3: 'Alex' };
const filters = [{ key: '1', text: 'Company' }];
const receipt = { is_valid: true, entry_id: entryId };
const page = { total_count: '1', entries: [result] };
const search = {
	status: 'active',
	field_filters: [{ key: '1', value: 'A & B', operator: 'contains' }],
} as const;
const cases: [
	keyof typeof operations,
	() => Promise<unknown>,
	string,
	string,
	unknown,
	object?,
	Record<string, string[]>?,
][] = [
	[
		'forms.list',
		() => api.forms.list({ include: [31, 32] }),
		'GET',
		'forms',
		{ '31': full },
		undefined,
		{ 'include[]': ['31', '32'] },
	],
	['forms.get', () => api.forms.get({ formId }), 'GET', 'forms/31', full],
	[
		'forms.create',
		() => api.forms.create({ form }),
		'POST',
		'forms',
		full,
		form,
	],
	[
		'forms.replace',
		() => api.forms.replace({ formId, form }),
		'PUT',
		'forms/31',
		full,
		full,
	],
	[
		'forms.delete',
		() => api.forms.delete({ formId, force: true }),
		'DELETE',
		'forms/31',
		{ deleted: true, previous: full },
		undefined,
		{ force: ['1'] },
	],
	[
		'forms.fieldFilters',
		() => api.forms.fieldFilters({ formId, adminLabels: true }),
		'GET',
		'forms/31/field-filters',
		filters,
		undefined,
		{ _admin_labels: ['1'] },
	],
	[
		'forms.results',
		() => api.forms.results({ formId, search: { status: 'active' } }),
		'GET',
		'forms/31/results',
		{ entry_count: 0, field_data: [] },
		undefined,
		{ search: ['{"status":"active"}'] },
	],
	[
		'entries.list',
		() =>
			api.entries.list({
				formIds: [31],
				include: [159],
				search: {
					...search,
					mode: 'any',
					field_filters: [...search.field_filters],
				},
				paging: { current_page: 2, page_size: 5 },
				sorting: { key: '1', is_numeric: false, direction: 'ASC' },
			}),
		'GET',
		'entries',
		page,
		undefined,
		{
			'form_ids[]': ['31'],
			'include[]': ['159'],
			'paging[current_page]': ['2'],
			'paging[page_size]': ['5'],
			'sorting[key]': ['1'],
			'sorting[is_numeric]': ['false'],
			'sorting[direction]': ['ASC'],
			search: [
				JSON.stringify({
					status: 'active',
					field_filters: { 0: search.field_filters[0], mode: 'any' },
				}),
			],
		},
	],
	[
		'entries.listForForm',
		() => api.entries.listForForm({ formId, paging: { offset: 0 } }),
		'GET',
		'forms/31/entries',
		page,
		undefined,
		{ 'paging[offset]': ['0'] },
	],
	[
		'entries.get',
		() => api.entries.get({ entryId, fields: ['1.3', '4'], labels: true }),
		'GET',
		'entries/159',
		{ '1.3': 'Alex' },
		undefined,
		{ _field_ids: ['1.3,4'], _labels: ['1'] },
	],
	[
		'entries.create',
		() => api.entries.create({ formId, data: { '1': 'Name' } }),
		'POST',
		'forms/31/entries',
		result,
		{ form_id: 31, '1': 'Name' },
	],
	[
		'entries.replace',
		() => api.entries.replace({ entryId, data: result }),
		'PUT',
		'entries/159',
		result,
		result,
	],
	[
		'entries.delete',
		() => api.entries.delete({ entryId }),
		'DELETE',
		'entries/159',
		result,
	],
	[
		'entries.sendNotifications',
		() =>
			api.entries.sendNotifications({
				entryId,
				notificationIds: ['abc', 'def'],
				event: 'custom',
			}),
		'POST',
		'entries/159/notifications',
		['abc', 'def'],
		{ _notifications: 'abc,def', _event: 'custom' },
	],
	[
		'submissions.submit',
		() => api.submissions.submit({ formId, inputs, source_page: 1 }),
		'POST',
		'forms/31/submissions',
		receipt,
		{ ...inputs, source_page: 1 },
	],
	[
		'submissions.validate',
		() => api.submissions.validate({ formId, inputs }),
		'POST',
		'forms/31/submissions/validation',
		{ is_valid: false, validation_messages: { '1': 'Missing' } },
		inputs,
	],
	[
		'feeds.list',
		() => api.feeds.list({ addon: feed.addon_slug }),
		'GET',
		'feeds',
		[feed],
		undefined,
		{ addon: [feed.addon_slug] },
	],
	[
		'feeds.listForForm',
		() => api.feeds.listForForm({ formId, include: [feedId] }),
		'GET',
		'forms/31/feeds',
		[feed],
		undefined,
		{ 'include[]': ['39'] },
	],
	['feeds.get', () => api.feeds.get({ feedId }), 'GET', 'feeds/39', feed],
	[
		'feeds.update',
		() => api.feeds.update({ feedId, is_active: false }),
		'PATCH',
		'feeds/39',
		feed,
		{ is_active: false },
	],
	[
		'feeds.delete',
		() => api.feeds.delete({ feedId }),
		'DELETE',
		'feeds/39',
		{ deleted: true, previous: feed },
	],
];
it('tests every endpoint', () =>
	expect(cases.map(([id]) => id).sort()).toEqual(
		Object.keys(operations).sort(),
	));
it.each(cases)('%s via createCorsair', async (...row) => {
	const [id, call, method, path, data, expected, query = {}] = row;
	respond(data, id === 'submissions.validate' ? 400 : 200);
	expect(await call()).toEqual(data);
	expect(mock).toHaveBeenCalledTimes(1);
	const [url, opts] = mock.mock.calls[0]!;
	expect(url.origin + url.pathname).toBe(siteUrl + 'wp-json/gf/v2/' + path);
	const values = url.searchParams as URLSearchParams;
	expect(
		Object.fromEntries(Array.from(values.keys(), (k) => [k, values.getAll(k)])),
	).toEqual(query);
	expect(opts.method).toBe(method);
	expect(opts.agent).toBe(false);
	expect(opts.lookup).toBe(publicLookup);
	expect(
		opts.headers.Authorization ===
			'Basic ' + Buffer.from(key + ':' + consumerSecret).toString('base64'),
	).toBe(true);
	expect(body).toHaveBeenCalledWith(expected);
});
it.each(Object.keys(examples) as (keyof typeof examples)[])(
	'accepts vendor responses for %s',
	(id) => {
		for (const data of examples[id])
			expect(operations[id].output.safeParse(data).success).toBe(true);
	},
);
it.each([
	'http://example.org',
	'https://localhost',
	'https://service.internal',
	'https://127.0.0.1',
	'https://[::1]',
	'https://2130706433',
	'https://user@example.org',
	'https://example.org:80',
	'https://example.org#',
	'https://example.org?',
	'https://example.org/../x',
	'https://example.org/%2e%2e',
	'https://example.org\\@elsewhere.org',
	'https://example.org/\n',
	'https://example.org/wp-json',
	'https://example.org//elsewhere.org',
])('rejects unsafe site %s', (s) => {
	expect(() => siteBase(s)).toThrow();
});
it.each([
	'127.0.0.1',
	'192.168.1.1',
	'169.254.169.254',
	'100.64.0.1',
	'::1',
	'::ffff:127.0.0.1',
	'fd12::abcd',
	'fe80::1',
	'2002:7f00:1::',
	'64:ff9b::a00:1',
	'2001:db8::1',
])('rejects mixed DNS answers containing %s', (address) => {
	resolve.mockImplementationOnce((_host, _opts, cb) =>
		cb(null, [
			{ address: '93.184.216.34', family: 4 },
			{ address, family: address.includes(':') ? 6 : 4 },
		]),
	);
	const done = jest.fn();
	publicLookup('forms.example.org', { all: true }, done);
	expect(done).toHaveBeenCalledWith(expect.any(Error), '', 0);
});
it('returns only the checked addresses to the socket for both lookup shapes', () => {
	const answers = [{ address: '93.184.216.34', family: 4 }];
	resolve.mockImplementation((_host, _opts, cb) => cb(null, answers));
	const done = jest.fn();
	publicLookup('forms.example.org', { all: true }, done);
	expect(done).toHaveBeenCalledWith(null, answers);
	publicLookup('forms.example.org', {}, done);
	expect(done).toHaveBeenCalledWith(null, answers[0]?.address, 4);
	expect(resolve).toHaveBeenCalledTimes(2);
});
it('removes private feed settings and receiver credentials', async () => {
	respond({
		...feed,
		meta: {
			...feed.meta,
			requestHeaders: [{ value: 'private' }],
			requestURL: 'https://receiver.example.org',
			signingSecret: 'private',
		},
		token: 'private',
	});
	expect(await api.feeds.get({ feedId })).toEqual(feed);
});
it('refuses malformed identifiers, conflicting paging and method overrides', async () => {
	await expect(api.entries.get({ entryId: '../forms' })).rejects.toThrow();
	await expect(
		api.entries.list({ paging: { current_page: 1, offset: 0 } }),
	).rejects.toThrow();
	await expect(
		api.entries.create({ formId, data: JSON.parse('{"_method":"DELETE"}') }),
	).rejects.toThrow();
	await expect(
		api.submissions.submit({ formId, inputs: { _method: 'PUT' } }),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
it.each([302, 307, 400, 401, 429, 503])(
	'does not follow or replay writes after HTTP %i',
	async (status) => {
		respond({ message: consumerSecret }, status);
		const error = await api.forms.create({ form }).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 7000 });
		expect(JSON.stringify(error).includes(consumerSecret)).toBe(false);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('rejects invalid replies without leaking contents or replaying a write', async () => {
	respond({});
	respond('<html>' + key);
	await expect(api.entries.get({ entryId })).rejects.toThrow('Missing');
	await expect(api.forms.create({ form })).rejects.toThrow(
		'Invalid Gravity Forms',
	);
	expect(mock).toHaveBeenCalledTimes(2);
});
it('rejects partial site credentials before sending any request', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'gravityforms');
		const client = createCorsair({
			database: db,
			plugins: [plugin],
			kek: Buffer.alloc(32, 3).toString('base64'),
			multiTenancy: true,
		});
		const account = client.withTenant('default').gravityforms;
		const stored = randomUUID();
		await account.keys.issue_new_dek();
		await account.keys.set_site_url(siteUrl);
		await expect(account.api.forms.list({})).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		await account.keys.set_api_key(stored);
		await expect(account.api.forms.list({})).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		expect(mock).not.toHaveBeenCalled();
		await account.keys.set_consumer_secret(consumerSecret);
		respond([]);
		await account.api.forms.list({});
		expect(
			mock.mock.calls[0]?.[1].headers.Authorization ===
				'Basic ' +
					Buffer.from(stored + ':' + consumerSecret).toString('base64'),
		).toBe(true);
		await expect(
			client.withTenant('other').gravityforms.api.forms.list({}),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			client
				.withTenant('default', { accounts: { gravityforms: 'missing' } })
				.gravityforms.api.forms.list({}),
		).rejects.toThrow();
		expect(mock).toHaveBeenCalledTimes(1);
	} finally {
		cleanup();
	}
});

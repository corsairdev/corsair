import { ApiError } from 'corsair/http';
import { createWufooOperation } from './endpoints';
import type { WufooContext } from './index';

// Hand-written contract tests: literal methods, URLs, bodies and response
// bodies from Wufoo's API docs (wufoo.github.io/docs, the `fishbowl` examples)
// and from a free Wufoo account's live answers (2026-12-08; names, emails and
// IP addresses replaced), sent through the real client and core transport with
// only fetch faked.

type Sent = {
	url: string;
	method: string;
	headers: Record<string, string>;
	body: string | undefined;
};

let sent: Sent[] = [];

function answer(
	status: number,
	// `unknown` because each reply is a literal body from the docs or a live run.
	body: unknown,
	contentType = 'application/json; charset=utf-8',
) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const headers: Record<string, string> = {};
		new Headers(init?.headers).forEach((value, key) => {
			headers[key] = value;
		});
		sent.push({
			url: String(input),
			method: init?.method ?? 'GET',
			headers,
			body: typeof init?.body === 'string' ? init.body : undefined,
		});
		return new Response(
			typeof body === 'string' ? body : JSON.stringify(body),
			{ status, headers: { 'content-type': contentType } },
		);
	});
}

// The docs' sample key and password (wufoo.github.io/docs, Authentication).
const KEY = 'AOI6-LFKL-VM1Q-IEX9';

// The docs' sample handshake key (wufoo.github.io/docs, Webhooks).
const HANDSHAKE = 'secret123';

function ctx(
	subdomain = 'fishbowl',
	webhookSecret: string | null = HANDSHAKE,
	tenantId = 'acme',
	options: WufooContext['options'] = {},
): WufooContext {
	return {
		key: KEY,
		options,
		tenantId,
		keys: {
			get_api_key: () => Promise.resolve(KEY),
			get_subdomain: () => Promise.resolve(subdomain),
			get_webhook_signature: () => Promise.resolve(webhookSecret),
		},
		db: {},
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		// `unknown` because a test context fills only the fields endpoints read.
	} as unknown as WufooContext;
}

// `unknown` because each operation takes its own validated input.
function run(id: string, input: unknown, context = ctx()) {
	const endpoint = createWufooOperation(id as 'forms.list') as unknown as (
		ctx: WufooContext,
		input: unknown,
	) => Promise<unknown>;
	return endpoint(context, input);
}

beforeEach(() => {
	sent = [];
});

afterEach(() => {
	jest.restoreAllMocks();
});

const FISHBOWL = 'https://fishbowl.wufoo.com/api/v3';
const LIVE = 'https://corsairplugintest.wufoo.com/api/v3';

// ── Docs examples ───────────────────────────────────────────────────────────

const docsForm = {
	Name: 'Wufoo API Example',
	Description: "This is my form. Please fill it out. It's awesome!",
	RedirectMessage: 'Success! Thanks for filling out my form!',
	Url: 'wufoo-api-example',
	Email: '',
	IsPublic: '1',
	Language: 'english',
	StartDate: '2000-01-01 12:00:00',
	EndDate: '2030-01-01 12:00:00',
	EntryLimit: '0',
	DateCreated: '0000-00-00 00:00:00',
	DateUpdated: '0000-00-00 00:00:00',
	Hash: 's1afea8b1vk0jf7',
	LinkFields: `${FISHBOWL}/forms/s1afea8b1vk0jf7/fields.json`,
	LinkEntries: `${FISHBOWL}/forms/s1afea8b1vk0jf7/entries.json`,
	LinkEntriesCount: `${FISHBOWL}/forms/s1afea8b1vk0jf7/entries/count.json`,
};

it('gets a form by hash with Basic auth, as the docs curl sends it', async () => {
	answer(200, { Forms: [docsForm] });
	const result = await run('forms.get', {
		identifier: 's1afea8b1vk0jf7',
		includeTodayCount: true,
	});
	expect(sent[0]).toMatchObject({
		method: 'GET',
		url: `${FISHBOWL}/forms/s1afea8b1vk0jf7.json?includeTodayCount=true`,
	});
	// curl -u "AOI6-LFKL-VM1Q-IEX9":"footastic"
	expect(sent[0]?.headers.authorization).toBe(
		`Basic ${Buffer.from(`${KEY}:footastic`).toString('base64')}`,
	);
	expect(result).toEqual({ Forms: [docsForm] });
});

it('pages forms with limit and page, as the docs example', async () => {
	answer(200, { Forms: [docsForm] });
	await run('forms.list', { limit: 3, page: 1 });
	const url = new URL(String(sent[0]?.url));
	expect(`${url.origin}${url.pathname}`).toBe(`${FISHBOWL}/forms.json`);
	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '3',
		page: '1',
	});
});

it('reads checkbox subfields and choices from the fields docs', async () => {
	const fields = {
		Fields: [
			{ Title: 'Entry Id', Type: 'text', ID: 'EntryId' },
			{
				Title: 'Checkbox',
				Instructions: '',
				IsRequired: '0',
				ClassNames: '',
				DefaultVal: '0',
				Page: '1',
				SubFields: [
					{ DefaultVal: '0', ID: 'Field108', Label: 'Check One' },
					{ DefaultVal: '0', ID: 'Field109', Label: 'Check Two' },
				],
				Type: 'checkbox',
				ID: 'Field108',
			},
			{
				Title: 'Multiple Choice',
				Instructions: '',
				IsRequired: '0',
				ClassNames: '',
				DefaultVal: '',
				Page: '1',
				Choices: [{ Label: 'MC One' }, { Label: 'MC Two' }],
				Type: 'radio',
				ID: 'Field208',
				HasOtherField: false,
			},
			{ Title: 'Payment Status', IsSystem: true, Type: 'text', ID: 'Status' },
		],
	};
	answer(200, fields);
	await expect(
		run('forms.listFields', { identifier: 's1afea8b1vk0jf7', system: true }),
	).resolves.toEqual(fields);
	expect(sent[0]?.url).toBe(
		`${FISHBOWL}/forms/s1afea8b1vk0jf7/fields.json?system=true`,
	);
});

it('reads comments for one entry and their count', async () => {
	const comments = {
		Comments: [
			{
				CommentId: '4',
				EntryId: '6',
				Text: "Here's another comment",
				CommentedBy: 'fishbowl',
				DateCreated: '2015-04-20 15:37:56',
			},
		],
	};
	answer(200, comments);
	await expect(
		run('forms.listComments', {
			identifier: 's1afea8b1vk0jf7',
			entryId: 6,
			pageSize: 10,
		}),
	).resolves.toEqual(comments);
	expect(sent[0]?.url).toBe(
		`${FISHBOWL}/forms/s1afea8b1vk0jf7/comments.json?entryId=6&pageSize=10`,
	);
	jest.restoreAllMocks();
	// Docs: `{ "Count": 3 }`; live: `{ "Count": 0 }`, a number both times.
	answer(200, { Count: 3 });
	await expect(
		run('forms.countComments', { identifier: 's1afea8b1vk0jf7' }),
	).resolves.toEqual({ Count: 3 });
});

it('lists entries sorted newest first by the form slug, as the docs example', async () => {
	const entries = {
		Entries: [
			{
				EntryId: '9',
				Field105: 'Some Text',
				Field106: '123',
				Field1: 'Wufoo',
				Field2: 'Test',
				Field210:
					'test.txt (https://fishbowl.wufoo.com/cabinet/s1afea8b1vk0jf7/gTVeAerMQyk%3D/test.txt)',
				Field217: '2015-04-20',
				Field218: 'test@wufoo.test',
				DateCreated: '2015-04-20 15:50:34',
				CreatedBy: 'public',
				DateUpdated: '',
				UpdatedBy: null,
			},
		],
	};
	answer(200, entries);
	await expect(
		run('entries.list', {
			identifier: 'wufoo-api-example',
			sort: 'EntryId',
			sortDirection: 'DESC',
		}),
	).resolves.toEqual(entries);
	expect(sent[0]?.url).toBe(
		`${FISHBOWL}/forms/wufoo-api-example/entries.json?sort=EntryId&sortDirection=DESC`,
	);
});

it('counts entries between two ids with the docs filter example', async () => {
	answer(200, { EntryCount: '8' });
	await expect(
		run('entries.count', {
			identifier: 's1afea8b1vk0jf7',
			filters: [
				{ field: 'EntryId', operator: 'Is_greater_than', value: 1 },
				{ field: 'EntryId', operator: 'Is_less_than', value: 5 },
			],
			match: 'AND',
		}),
	).resolves.toEqual({ EntryCount: '8' });
	// The docs write `Filter1=EntryId+Is_greater_than+1`: `+` is a space.
	const url = new URL(String(sent[0]?.url));
	expect(url.pathname).toBe('/api/v3/forms/s1afea8b1vk0jf7/entries/count.json');
	expect([...url.searchParams]).toEqual([
		['Filter1', 'EntryId Is_greater_than 1'],
		['Filter2', 'EntryId Is_less_than 5'],
		['match', 'AND'],
	]);
});

it('submits an entry with the docs form body and returns the PostResponse', async () => {
	const saved = {
		Success: 1,
		EntryId: 10,
		EntryLink: `${FISHBOWL}/forms/s1afea8b1vk0jf7/entries.json?Filter1=EntryId+Is_equal_to+10`,
		RedirectUrl: 'http://wufoo.com',
	};
	answer(201, saved);
	await expect(
		run('entries.submit', {
			identifier: 's1afea8b1vk0jf7',
			fields: {
				Field1: 'Wufoo',
				Field2: 'Test',
				Field105: 'API-Test',
				Field106: '42',
			},
		}),
	).resolves.toEqual(saved);
	expect(sent[0]).toMatchObject({
		method: 'POST',
		url: `${FISHBOWL}/forms/s1afea8b1vk0jf7/entries.json`,
		// curl -d "Field1=Wufoo" -d "Field2=Test" -d "Field105=API-Test" -d "Field106=42"
		body: 'Field1=Wufoo&Field2=Test&Field105=API-Test&Field106=42',
	});
	expect(sent[0]?.headers['content-type']).toBe(
		'application/x-www-form-urlencoded',
	);
});

it("raises the docs' failed PostResponse with each field's reason", async () => {
	answer(200, {
		RedirectUrl: 'http://wufoo.com',
		Success: 0,
		ErrorText: 'Errors have been <b>highlighted</b> below.',
		FieldErrors: [
			{
				ID: 'Field105',
				ErrorText: 'This field is required. Please enter a value.',
			},
			{ ID: 'Field106', ErrorText: 'Please enter a numeric value.' },
		],
	});
	await expect(
		run('entries.submit', {
			identifier: 's1afea8b1vk0jf7',
			fields: { Field1: 'Wufoo', Field2: 'Test', Field106: 'test' },
		}),
	).rejects.toThrow(
		'Field105: This field is required. Please enter a value.; Field106: Please enter a numeric value.',
	);
});

it("names the docs' 429 for too many submissions, and sends it once", async () => {
	answer(429, '{"Text":"Slow Down","HTTPCode":429}', 'text/html');
	const error = await run('entries.submit', {
		identifier: 's1afea8b1vk0jf7',
		fields: { Field1: 'Wufoo' },
	}).catch((e: unknown) => e);
	expect(error).toBeInstanceOf(ApiError);
	expect((error as ApiError).message).toMatch(/^Wufoo 429: Slow Down \(/);
	expect(sent).toHaveLength(1);
});

it('reads reports, report entries, their count, fields and widgets from the docs', async () => {
	const report = {
		Name: 'Colors',
		IsPublic: '0',
		Url: 'colors',
		Description: null,
		DateCreated: '0000-00-00 00:00:00',
		DateUpdated: '0000-00-00 00:00:00',
		Hash: 'mbrtcpw036ecgn',
		LinkFields: `${FISHBOWL}/reports/mbrtcpw036ecgn/fields.json?pretty=true`,
		LinkEntries: `${FISHBOWL}/reports/mbrtcpw036ecgn/entries.json?pretty=true`,
		LinkEntriesCount: `${FISHBOWL}/reports/mbrtcpw036ecgn/entries/count.json?pretty=true`,
		LinkWidgets: `${FISHBOWL}/reports/mbrtcpw036ecgn/widgets.json?pretty=true`,
	};
	const cases: Array<[string, Record<string, unknown>, unknown, string]> = [
		['reports.list', {}, { Reports: [report] }, `${FISHBOWL}/reports.json`],
		[
			'reports.get',
			{ identifier: 'qa4d98l1ib9or7' },
			{
				Reports: [
					{
						...report,
						Description: 'This is my report. View it in all its glory!',
					},
				],
			},
			`${FISHBOWL}/reports/qa4d98l1ib9or7.json`,
		],
		[
			'reports.listEntries',
			{ identifier: 'qa4d98l1ib9or7' },
			{
				Entries: [
					{ EntryId: '1', Field105: '', DateCreated: '2008-11-24 09:46:04' },
				],
			},
			`${FISHBOWL}/reports/qa4d98l1ib9or7/entries.json`,
		],
		[
			'reports.countEntries',
			{ identifier: 'qa4d98l1ib9or7' },
			{ EntryCount: '9' },
			`${FISHBOWL}/reports/qa4d98l1ib9or7/entries/count.json`,
		],
		[
			'reports.listWidgets',
			{ identifier: 'qa4d98l1ib9or7' },
			{
				Widgets: [
					{
						Name: 'Graph Widget',
						Size: 'small',
						Hash: 'jKyonpg4od1IeSBnJxqqc8n0N6kyD38YOofKjPwuslash5MI8=',
						Type: 'pie',
						TypeDesc: 'Pie Graph',
					},
					{
						Name: 'Chart Widget',
						Size: 'fill',
						Hash: 'Dv0H6fRnzFwuBeWzVLhJailsckhmKzVQVjFxPMGI7S4olI=',
						Type: 'fieldChart',
						TypeDesc: 'Chart',
					},
				],
			},
			`${FISHBOWL}/reports/qa4d98l1ib9or7/widgets.json`,
		],
	];
	for (const [id, input, body, url] of cases) {
		sent = [];
		jest.restoreAllMocks();
		answer(200, body);
		await expect(run(id, input)).resolves.toEqual(body);
		expect([id, sent[0]?.url]).toEqual([id, url]);
	}
});

it("lists users without the API key Wufoo puts in each one (the docs' example)", async () => {
	answer(200, {
		Users: [
			{
				User: 'fishbowl',
				Email: 'fishbowl@wufoo.test',
				TimeZone: '',
				Company: '',
				IsAccountOwner: '1',
				CreateForms: '1',
				CreateReports: '1',
				CreateThemes: '1',
				AdminAccess: '0',
				Image: 'boy_1',
				ApiKey: KEY,
				LinkForms: `${FISHBOWL}/forms.json?pretty=true`,
				LinkReports: `${FISHBOWL}/reports.json?pretty=true`,
				Hash: 'b1fe5l920lqsh58',
				ImageUrlBig: 'https://wufoo.com/images/avatars/big/boy_1.png',
				ImageUrlSmall: 'https://wufoo.com/images/avatars/small/boy_1.png',
				HttpsEnabled: '1',
			},
		],
	});
	const result = await run('users.list', {});
	expect(JSON.stringify(result)).not.toContain(KEY);
	expect(result).toMatchObject({
		Users: [{ User: 'fishbowl', Hash: 'b1fe5l920lqsh58', IsAccountOwner: '1' }],
	});
});

it('adds a webhook with the docs PUT body and deletes it by its hash', async () => {
	answer(200, { WebHookPutResult: { Hash: 'h1elg2i41wauer1' } });
	await expect(
		run('webhooks.add', {
			identifier: 's1afea8b1vk0jf7',
			url: 'https://www.wufoo.com',
			metadata: true,
		}),
	).resolves.toEqual({ WebHookPutResult: { Hash: 'h1elg2i41wauer1' } });
	expect(sent[0]).toMatchObject({
		method: 'PUT',
		url: `${FISHBOWL}/forms/s1afea8b1vk0jf7/webhooks.json`,
		// curl -X PUT -d "url=https://www.wufoo.com" -d "handshakeKey=secret123" -d "metadata=true"
		// The handshake key is the account's stored webhook secret (X65).
		body: 'url=https%3A%2F%2Fwww.wufoo.com&handshakeKey=secret123&metadata=true',
	});
	sent = [];
	jest.restoreAllMocks();
	answer(200, { WebHookDeleteResult: { Hash: 'h1elg2i41wauer1' } });
	await expect(
		run('webhooks.delete', {
			identifier: 's1afea8b1vk0jf7',
			webhookHash: 'h1elg2i41wauer1',
		}),
	).resolves.toEqual({ WebHookDeleteResult: { Hash: 'h1elg2i41wauer1' } });
	expect(sent[0]).toMatchObject({
		method: 'DELETE',
		url: `${FISHBOWL}/forms/s1afea8b1vk0jf7/webhooks/h1elg2i41wauer1.json`,
	});
});

// ── Live answers (free account, 2026-12-08) ────────────────────────────────

it('takes the live form shape: EntryCountToday a number, Array null', async () => {
	const form = {
		Name: 'corsair-plugin-test',
		Description: 'Corsair plugin test form.',
		RedirectMessage: 'Great! Thanks for filling out my form!',
		Url: 'corsairplugintest',
		Email: '',
		IsPublic: '1',
		Language: 'english',
		StartDate: '2000-01-01 12:00:00',
		EndDate: '2030-01-01 12:00:00',
		EntryLimit: '0',
		DateCreated: '2026-12-08 14:26:53',
		DateUpdated: '2026-12-08 14:26:53',
		Hash: 'z151qtr10zonru0',
		LinkFields: `${LIVE}/forms/z151qtr10zonru0/fields.json?includeTodayCount=true`,
		LinkEntries: `${LIVE}/forms/z151qtr10zonru0/entries.json?includeTodayCount=true`,
		LinkEntriesCount: `${LIVE}/forms/z151qtr10zonru0/entries/count.json?includeTodayCount=true`,
		EntryCountToday: 1,
		Array: null,
	};
	answer(200, { Forms: [form] });
	await expect(
		run('forms.list', { includeTodayCount: true }, ctx('corsairplugintest')),
	).resolves.toEqual({ Forms: [form] });
});

it('takes the live entry with the system fields, Immutable included', async () => {
	const entries = {
		Entries: [
			{
				EntryId: '1',
				Field1: 'corsair-plugin-test',
				Field2: '42',
				Field3: 'Second Choice',
				Field4: 'tester@wufoo.test',
				Field5: '2026-12-08',
				Field6: 'Line one.\nLine two.',
				DateCreated: '2026-12-08 17:30:29',
				CreatedBy: 'public',
				DateUpdated: '',
				UpdatedBy: null,
				IP: '203.0.113.7',
				LastPage: '1',
				CompleteSubmission: '1',
				Immutable: '0',
			},
		],
	};
	answer(200, entries);
	await expect(
		run(
			'entries.list',
			{ identifier: 'z151qtr10zonru0', system: true, pageSize: 5 },
			ctx('corsairplugintest'),
		),
	).resolves.toEqual(entries);
});

it('takes the live report shapes: IsPublic "0" in the list, 0 alone', async () => {
	const report = {
		Name: 'Untitled Report',
		Url: 'untitled-report',
		Description: 'This is my report. View it in all its glory!',
		DateCreated: '2026-12-08 14:31:49',
		DateUpdated: '2026-12-08 14:31:49',
		Hash: 'z151qtr10zonru0',
	};
	answer(200, { Reports: [{ ...report, IsPublic: '0' }] });
	await expect(
		run('reports.list', {}, ctx('corsairplugintest')),
	).resolves.toEqual({ Reports: [{ ...report, IsPublic: '0' }] });
	jest.restoreAllMocks();
	answer(200, { Reports: [{ ...report, IsPublic: 0 }] });
	await expect(
		run(
			'reports.get',
			{ identifier: 'untitled-report' },
			ctx('corsairplugintest'),
		),
	).resolves.toEqual({ Reports: [{ ...report, IsPublic: 0 }] });
});

it('takes the live submission answers: 201 saved, 200 refused', async () => {
	answer(201, {
		Success: 1,
		EntryId: 1,
		EntryLink: `${LIVE}/forms/z151qtr10zonru0/entries.json?Filter1=EntryId+Is_equal_to+1`,
	});
	await expect(
		run(
			'entries.submit',
			{
				identifier: 'z151qtr10zonru0',
				fields: { Field1: 'corsair-plugin-test', Field2: 42 },
			},
			ctx('corsairplugintest'),
		),
	).resolves.toMatchObject({ Success: 1, EntryId: 1 });
	jest.restoreAllMocks();
	answer(200, {
		Success: 0,
		ErrorText: 'Errors have been <b>highlighted</b> below.',
		FieldErrors: [
			{ ID: 'Field2', ErrorText: 'Please enter a numeric value.' },
			{ ID: 'Field4', ErrorText: 'Please enter a valid email address.' },
		],
	});
	await expect(
		run(
			'entries.submit',
			{
				identifier: 'z151qtr10zonru0',
				fields: { Field2: 'forty-two', Field4: 'not-an-email' },
			},
			ctx('corsairplugintest'),
		),
	).rejects.toThrow(
		'Wufoo entries.submit refused the entry: Errors have been highlighted below. (Field2: Please enter a numeric value.; Field4: Please enter a valid email address.)',
	);
});

it('raises the live 402 a free plan gets for webhooks.add, and the 401 for a wrong key', async () => {
	answer(
		402,
		'{"Text":"Payment Required.","HTTPCode":402}',
		'text/html; charset=utf-8',
	);
	const paid = await run(
		'webhooks.add',
		{
			identifier: 'z151qtr10zonru0',
			url: 'https://hooks.wufoo.test/a',
		},
		ctx('corsairplugintest', 'k1-handshake'),
	).catch((e: unknown) => e);
	expect((paid as ApiError).message).toBe(
		'Wufoo 402: Payment Required. (this needs a paid Wufoo plan)',
	);
	jest.restoreAllMocks();
	answer(
		401,
		'You must authenticate to get at the goodies.',
		'text/html; charset=UTF-8',
	);
	const denied = await run('forms.list', {}, ctx('corsairplugintest')).catch(
		(e: unknown) => e,
	);
	expect((denied as ApiError).status).toBe(401);
	expect((denied as ApiError).message).toContain(
		'You must authenticate to get at the goodies.',
	);
});

describe('webhooks.add handshake key (X65)', () => {
	const input = {
		identifier: 's1afea8b1vk0jf7',
		url: 'https://hooks.wufoo.test/a',
	};

	it('sends the first stored key and keeps it out of a rebuilt error', async () => {
		answer(
			403,
			'{"Text":"Form already has 10 integrations: hook-a.","HTTPCode":403}',
			'text/html; charset=utf-8',
		);
		const error = await run(
			'webhooks.add',
			input,
			ctx('fishbowl', 'hook-a, hook-b'),
		).catch((e: unknown) => e);
		expect(sent[0]?.body).toBe(
			'url=https%3A%2F%2Fhooks.wufoo.test%2Fa&handshakeKey=hook-a',
		);
		expect((error as ApiError).status).toBe(403);
		expect((error as ApiError).message).not.toContain('hook-a');
		expect(JSON.stringify((error as ApiError).body)).not.toContain('hook-a');
	});

	it('refuses to add a webhook with no stored key, before sending anything', async () => {
		answer(200, { WebHookPutResult: { Hash: 'h1elg2i41wauer1' } });
		for (const stored of [null, '', ' , ']) {
			await expect(
				run('webhooks.add', input, ctx('fishbowl', stored)),
			).rejects.toThrow(/needs a handshake key stored first/);
		}
		expect(sent).toHaveLength(0);
	});

	it('uses the webhookSecret option for the default tenant only (rule 13)', async () => {
		answer(200, { WebHookPutResult: { Hash: 'h1elg2i41wauer1' } });
		await run(
			'webhooks.add',
			input,
			ctx('fishbowl', 'stored-key', 'default', {
				webhookSecret: ['option-key', 'older-key'],
			}),
		);
		expect(sent[0]?.body).toContain('handshakeKey=option-key');
		sent = [];
		// Another tenant ignores the plugin option and sends its own stored key.
		await run(
			'webhooks.add',
			input,
			ctx('fishbowl', 'tenant-key', 'acme', { webhookSecret: 'option-key' }),
		);
		expect(sent[0]?.body).toContain('handshakeKey=tenant-key');
		expect(sent[0]?.body).not.toContain('option-key');
	});
});

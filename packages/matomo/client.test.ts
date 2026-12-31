import { send, server } from './client';
import type { routes } from './endpoints/routes';

const key = 'c0ffee00c0ffee00c0ffee00c0ffee00';
const options = JSON.stringify({ baseUrl: 'https://stats.example.org', key });
type Id = keyof typeof routes;
// Answers differ per operation.
type Loose = Record<string, unknown>;
// Forms differ per operation, so each test looks at the fields it is about.
let calls: {
	method: string | null;
	url: string;
	form: Record<string, string>;
}[];
let replies: Response[];
// Some replies are broken on purpose.
const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), {
		status,
		headers: { 'Content-Type': 'application/json; charset=utf-8' },
	});
const ok = { result: 'success', message: 'ok' };
const no = (message: string, status = 200) =>
	json({ result: 'error', message }, status);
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
			url: String(url),
			method: new URL(String(url)).searchParams.get('method'),
			form: Object.fromEntries(new URLSearchParams(String(init?.body))),
		});
		return replies.shift() ?? json(ok);
	});
});
afterEach(() => jest.restoreAllMocks());

// Matomo has lists, records and bare values, and some bodies here are wrong on purpose.
const reply = (id: Id, args: object, body: unknown) => {
	replies.push(json(body));
	return send(options, id, { ...args });
};
const inside = { idSite: 1, idContainer: '6OMh6taM', idContainerVersion: 12 };
const container = (live: number | string, draft = 12) => ({
	idcontainer: '6OMh6taM',
	draft: { idcontainerversion: draft },
	releases: [
		{ idcontainerversion: draft, environment: 'preview' },
		{ idcontainerversion: live, environment: 'live' },
	],
});

test.each([
	['https://stats.example.org', 'https://stats.example.org'],
	['stats.example.org/', 'https://stats.example.org'],
	[
		'https://stats.example.org/index.php?module=CoreHome&idSite=1#?period=day',
		'https://stats.example.org',
	],
	['https://example.org/matomo/', 'https://example.org/matomo'],
	['https://example.org/stats/matomo.php', 'https://example.org/stats'],
	['https://stats.example.org/index.php/', 'https://stats.example.org'],
	['https://example.org/matomo//index.php//', 'https://example.org/matomo'],
	['http://localhost:8080', 'http://localhost:8080'],
])('reads the server address %s', (raw, expected) => {
	expect(server(raw)).toBe(expected);
});

test.each([
	'http://stats.example.org',
	'https://user:pass@stats.example.org',
	'https://stats.example.org\\@evil.example',
	'ftp://stats.example.org',
	'https://',
])('refuses the server address %s', (raw) => {
	expect(() => server(raw)).toThrow('Invalid server URL');
});

test('keeps the token out of the address', async () => {
	await reply('server.getVersion', {}, { value: '6.0.1' });
	expect(calls[0]?.url).not.toContain(key);
	expect(calls[0]?.form).toEqual({ filter_limit: '-1', token_auth: key });
});

test.each([
	[
		'Unable to authenticate with the provided token. It is either invalid, expired or is required to be sent as a POST parameter.',
		401,
		401,
		'access token was not accepted',
	],
	[
		"You can't access this resource as it requires 'view' access for the website id = 999.",
		401,
		403,
		'needs view access for this, or there is no website',
	],
	[
		"You can't access this resource as it requires a 'superuser' access.",
		401,
		403,
		'needs superuser access',
	],
	[
		'You must be logged in to access this functionality.',
		401,
		403,
		'does not allow this',
	],
	["Please specify a value for 'idSite'.", 400, 400, 'Check idSite'],
	[
		"The method 'getThings' does not exist or is not available in the module 'Actions'.",
		404,
		404,
		'does not have this',
	],
	[
		"There is no goal with id '9' for site with id '1'.",
		200,
		404,
		'no such record',
	],
	["User 'sam' doesn't exist.", 200, 404, 'no such record'],
	[
		'The requested container version does not exist.',
		200,
		404,
		'no such record',
	],
	["Username 'sam' already exists.", 200, 409, 'one like this already'],
	[
		'This trigger cannot be deleted as it is used in a tag. To remove this trigger, update any referenced tag first.',
		200,
		409,
		'still uses this one',
	],
	[
		"Date format must be: YYYY-MM-DD, or 'today' or 'yesterday' or any keyword supported by the strtotime function",
		200,
		422,
		'the date is not one',
	],
	[
		"The timezone 'Mars' is not valid. Please enter a valid timezone.",
		200,
		422,
		'has a form',
	],
	['Something nobody has seen before.', 200, 422, 'not a known one'],
])('puts "%s" in own words', async (message, status, expected, words) => {
	replies.push(no(message, status));
	const error = await failure(send(options, 'goals.list', { idSite: '1' }));
	expect(error).toMatchObject({ status: expected });
	expect(error.message).toContain(words);
	expect(error.message).toContain(`(${expected})`);
	expect(error.message).not.toContain(message);
	expect(error.message).not.toContain(key);
});

test('says when a change may have gone through', async () => {
	const invite = {
		userLogin: 'sam',
		email: 'sam@example.org',
		initialIdSite: 1,
	};
	replies.push(
		no(
			'The email could not be sent. Please contact your Matomo administrator.',
		),
	);
	expect(
		(await failure(send(options, 'users.invite', invite))).message,
	).toContain('Check the outcome before retrying');
	replies.push(no('Something nobody has seen before.'));
	expect(
		(await failure(send(options, 'users.invite', invite))).message,
	).toContain('Check the outcome before retrying');
});

test('gives each kind of reply one shape', async () => {
	const report = { idSite: 1, period: 'day', date: 'today' };
	const rows = [{ label: 'a', nb_visits: 1 }];
	const days = { '2026-12-01': rows, '2026-12-02': [] };
	expect(await reply('actions.listPageUrls', report, rows)).toEqual({
		items: rows,
	});
	expect(await reply('actions.listPageUrls', report, [])).toEqual({
		items: [],
	});
	expect(await reply('actions.listPageUrls', report, days)).toEqual(days);
	expect(await reply('visitsSummary.getVisits', report, { value: 7 })).toEqual({
		value: 7,
	});
	expect(
		await reply('goals.list', { idSite: 1 }, { 4: { idgoal: 4 } }),
	).toEqual({
		items: [{ idgoal: 4 }],
	});
	expect(await reply('goals.list', { idSite: 1 }, ok)).toEqual({ items: [] });
	expect(
		await reply('users.getLoginByEmail', { userEmail: 'a@example.org' }, ok),
	).toEqual({
		value: null,
	});
	expect(await reply('sms.listPhoneNumbers', {}, [])).toEqual({});
	expect(await reply('database.getOverview', {}, [3, 5, 2048])).toEqual({
		websites: 3,
		users: 5,
		sizeInBytes: 2048,
	});
	expect(await reply('segments.delete', { idSegment: 3 }, ok)).toEqual({
		done: true,
	});
});

// Matomo cuts at 100 when the request does not say how many.
const people = Array.from({ length: 130 }, (_, i) => ({
	login: `user${i + 1}`,
}));
const matomo = async (_: unknown, init?: RequestInit) => {
	const form = new URLSearchParams(String(init?.body));
	const limit = Number(form.get('filter_limit') ?? 100);
	const from = Number(form.get('filter_offset') ?? 0);
	return json(limit < 0 ? people : people.slice(from, from + limit));
};
test.each<[Id, object]>([
	['access.listUsersWithAccess', { idSite: 1, access: 'view' }],
	['access.listForUser', { userLogin: 'sam' }],
	['users.listLogins', {}],
	['users.listWithRole', { idSite: 1, limit: 500 }],
	['sites.listVisible', {}],
	['sites.listVisibleIds', {}],
	['alerts.list', { idSites: [1] }],
	['goals.list', { idSite: 1 }],
	['reports.listAvailable', { idSite: 1 }],
])('%s gives every row, not the first 100', async (id, args) => {
	jest.spyOn(globalThis, 'fetch').mockImplementation(matomo);
	expect(await send(options, id, { ...args })).toEqual({ items: people });
});

test('leaves the number of rows to the caller where there is an input for it', async () => {
	jest.spyOn(globalThis, 'fetch').mockImplementation(matomo);
	const rows = async (more: object) =>
		(await send(options, 'users.list', { ...more })) as { items: object[] };
	expect((await rows({})).items).toHaveLength(100);
	expect((await rows({ filter_offset: 100 })).items).toEqual(people.slice(100));
	expect((await rows({ filter_limit: -1 })).items).toEqual(people);
});

test('never adds a number of rows to a change', async () => {
	replies.push(json(ok));
	await send(options, 'users.delete', { userLogin: 'sam' });
	expect(calls[0]?.form).toEqual({ userLogin: 'sam', token_auth: key });
});

test.each([ok, [], { value: false }])(
	'takes %j for a record that is not there',
	async (body) => {
		expect(
			await failure(reply('goals.get', { idSite: 1, idGoal: 9 }, body)),
		).toMatchObject({
			status: 404,
		});
	},
);

test('takes a plain no for a change that was not made', async () => {
	const error = await failure(
		reply(
			'languages.setForUser',
			{ login: 'sam', languageCode: 'xx' },
			{ value: false },
		),
	);
	expect(error).toMatchObject({ status: 422 });
	expect(error.message).toContain('nothing was changed');
});

const lists = {
	sitesearch_keyword_parameters: 'q',
	sitesearch_category_parameters: '',
	excluded_ips: '192.0.2.1',
	excluded_parameters: 'sid',
	excluded_user_agents: '',
	excluded_referrers: '',
};
test('keeps the lists that Matomo would clear when a website changes', async () => {
	replies.push(json({ idsite: 1, name: 'Shop', ...lists }));
	await send(options, 'sites.update', {
		idSite: 1,
		siteName: 'Store',
		excludedQueryParameters: '',
		excludedIps: undefined,
	});
	expect(calls.map(({ method }) => method)).toEqual([
		'SitesManager.getSiteFromId',
		'SitesManager.updateSite',
	]);
	expect(calls[1]?.form).toEqual({
		token_auth: key,
		idSite: '1',
		siteName: 'Store',
		searchKeywordParameters: 'q',
		searchCategoryParameters: '',
		excludedIps: '192.0.2.1',
		excludedQueryParameters: '',
		excludedUserAgents: '',
		excludedReferrers: '',
	});
	calls = [];
	replies.push(json({ idsite: 1, name: 'Shop' }));
	const error = await failure(
		send(options, 'sites.update', { idSite: 1, siteName: 'Store' }),
	);
	expect(error.message).toContain('Nothing was changed');
	expect(calls).toHaveLength(1);
});

test.each<[Id, object, string]>([
	['goals.delete', { idSite: 1, idGoal: 4 }, 'Goals.deleteGoal'],
	[
		'tags.update',
		{ ...inside, idTag: 7, name: 'Hello' },
		'TagManager.updateContainerTag',
	],
	['tags.delete', { ...inside, idTag: 7 }, 'TagManager.deleteContainerTag'],
	[
		'triggers.delete',
		{ ...inside, idTrigger: 7 },
		'TagManager.deleteContainerTrigger',
	],
	[
		'variables.delete',
		{ ...inside, idVariable: 7 },
		'TagManager.deleteContainerVariable',
	],
	[
		'triggers.update',
		{ ...inside, idTrigger: 7, name: 'A' },
		'TagManager.updateContainerTrigger',
	],
	[
		'variables.update',
		{ ...inside, idVariable: 7, name: 'A' },
		'TagManager.updateContainerVariable',
	],
])('sends %s only for a record that exists', async (id, args, method) => {
	replies.push(json({ value: false }));
	expect(await failure(send(options, id, { ...args }))).toMatchObject({
		status: 404,
	});
	expect(calls).toHaveLength(1);
	calls = [];
	replies.push(json({ id: 7, name: 'Old' }));
	if (id !== 'goals.delete') replies.push(json(container(11)));
	expect(await send(options, id, { ...args })).toEqual({ done: true });
	expect(calls.at(-1)?.method).toBe(method);
	expect(calls.at(-1)?.form).toMatchObject(
		Object.fromEntries(
			Object.entries(args).map(([name, value]) => [name, String(value)]),
		),
	);
	// The question asks only for the record, not with the new values.
	expect(calls[0]?.form).not.toHaveProperty('name');
	expect(Object.keys(calls[0]?.form ?? {})).toEqual(
		expect.arrayContaining([
			'idSite',
			expect.stringMatching(/^id(Goal|Tag|Trigger|Variable)$/),
		]),
	);
});

const parts: [Id, object, Loose?][] = [
	['tags.create', { ...inside, type: 'CustomHtml', name: 'A' }, { value: 7 }],
	['tags.update', { ...inside, idTag: 7, name: 'A' }],
	['tags.pause', { ...inside, idTag: 7 }, { value: true }],
	['tags.resume', { ...inside, idTag: 7 }, { value: true }],
	['tags.delete', { ...inside, idTag: 7 }],
	['triggers.create', { ...inside, type: 'PageView', name: 'A' }, { value: 7 }],
	['triggers.update', { ...inside, idTrigger: 7, name: 'A' }],
	['triggers.delete', { ...inside, idTrigger: 7 }],
	[
		'variables.create',
		{ ...inside, type: 'DataLayer', name: 'A' },
		{ value: 7 },
	],
	['variables.update', { ...inside, idVariable: 7, name: 'A' }],
	['variables.delete', { ...inside, idVariable: 7 }],
	[
		'containerVersions.import',
		{
			idSite: 1,
			idContainer: '6OMh6taM',
			exportedContainerVersion: { tags: [] },
			backupName: 'B',
		},
	],
];
test.each(parts)(
	'sends %s only for a version that is not live',
	async (id, args, answer = ok) => {
		const reads = /update|pause|resume|delete/.test(id)
			? [{ id: 7, name: 'Old' }]
			: [];
		const start = (body: object) => {
			calls = [];
			replies = [...reads, body].map((v) => json(v));
		};
		for (const live of [12, '12']) {
			start(container(live));
			const error = await failure(send(options, id, { ...args }));
			expect(error).toMatchObject({ status: 409 });
			expect(error.message).toContain('this version is live');
			expect(calls).toHaveLength(reads.length + 1);
		}
		start({ idcontainer: '6OMh6taM', draft: { idcontainerversion: 12 } });
		expect((await failure(send(options, id, { ...args }))).message).toContain(
			'Nothing was changed',
		);
		expect(calls).toHaveLength(reads.length + 1);
		start(container(11));
		replies.push(json(answer));
		await send(options, id, { ...args });
		expect(calls).toHaveLength(reads.length + 2);
		expect(calls.at(-2)).toMatchObject({
			method: 'TagManager.getContainer',
			form: {
				token_auth: key,
				idSite: '1',
				idContainer: '6OMh6taM',
				filter_limit: '-1',
			},
		});
		// A wrong answer never counts as done.
		start(container(11));
		replies.push(json({ value: 0 }));
		expect((await failure(send(options, id, { ...args }))).message).toContain(
			'Check the outcome before retrying',
		);
	},
);

test('sends an import as text, and only the draft counts for it', async () => {
	const exportedContainerVersion = {
		context: 'web',
		tags: [{ name: 'A & B' }],
	};
	replies.push(json(container(11)));
	await send(options, 'containerVersions.import', {
		idSite: 1,
		idContainer: '6OMh6taM',
		exportedContainerVersion,
		backupName: 'Before',
	});
	expect(calls[1]?.form).toEqual({
		token_auth: key,
		idSite: '1',
		idContainer: '6OMh6taM',
		exportedContainerVersion: JSON.stringify(exportedContainerVersion),
		backupName: 'Before',
	});
});

test.each<[Id, object]>([
	['alerts.create', { additionalEmails: [], phoneNumbers: ['+4915112345678'] }],
	[
		'alerts.update',
		{ idAlert: 2, additionalEmails: [], phoneNumbers: ['+4915112345678'] },
	],
	[
		'scheduledReports.create',
		{ parameters: { phoneNumbers: ['+4915112345678'] } },
	],
	[
		'scheduledReports.update',
		{ idReport: 4, parameters: { phoneNumbers: ['+4915112345678'] } },
	],
])(
	'%s takes only phone numbers that will get the message',
	async (id, args) => {
		for (const known of [
			[],
			{ '+4915112345678': { verified: false } },
			{ '+491': { verified: true } },
		]) {
			calls = [];
			expect(await failure(reply(id, args, known))).toMatchObject({
				status: 422,
			});
			expect(calls.map(({ method }) => method)).toEqual([
				'MobileMessaging.getPhoneNumbers',
			]);
		}
		calls = [];
		replies.push(
			json({ '+4915112345678': { verified: true } }),
			json(id === 'scheduledReports.update' ? ok : { value: 2 }),
		);
		await send(options, id, { ...args });
		expect(calls).toHaveLength(2);
	},
);

test('resets only a dashboard that exists', async () => {
	const dashboards = [{ id: 2, name: 'Marketing' }];
	replies.push(json(dashboards), json(dashboards));
	const args = { idDashboard: 3, login: 'sam' };
	expect(await failure(send(options, 'dashboards.reset', args))).toMatchObject({
		status: 404,
	});
	expect(calls).toHaveLength(1);
	expect(calls[0]?.form).toMatchObject({
		login: 'sam',
		returnDefaultIfEmpty: '0',
	});
	await send(options, 'dashboards.reset', { ...args, idDashboard: '2' });
	expect(calls[2]).toMatchObject({
		method: 'Dashboard.resetDashboardLayout',
		form: { idDashboard: '2', login: 'sam' },
	});
});

test('sends lists, nested values and switches the way PHP reads them', async () => {
	replies.push(json(container(11)));
	await reply(
		'triggers.create',
		{
			...inside,
			type: 'PageView',
			name: 'Pricing',
			parameters: { once: false, words: ['a', 'b'], phoneNumbers: ['1'] },
			conditions: [
				{ actual: 'PageUrl', comparison: 'contains', expected: '/a' },
				{ actual: 'PageUrl', comparison: 'contains', expected: '/b' },
			],
		},
		{ value: 8 },
	);
	expect(calls[1]?.form).toMatchObject({
		'parameters[once]': '0',
		'parameters[words][1]': 'b',
		'conditions[0][expected]': '/a',
		'conditions[1][expected]': '/b',
	});
});

test.each<[Id, object[], object[]]>([
	['segments.delete', [ok], [{ value: true }, { value: 1 }, [], {}]],
	[
		'goals.create',
		[{ value: 4 }, { value: '4' }],
		[ok, { value: 0 }, { value: '' }, { value: false }],
	],
	['languages.setForUser', [{ value: true }], [ok, { value: 1 }]],
	['sites.addUrls', [{ value: 0 }, { value: 2 }], [ok, { value: false }]],
	['annotations.create', [{ id: 2, idNote: 2 }], [ok, { value: 2 }, [], {}]],
	[
		'privacy.deleteVisits',
		[{ log_visit: 1, log_conversion: 0 }],
		[ok, [], { value: false }],
	],
	[
		'aiProviders.setDataSettings',
		[[{ id: 'analytics', enabled: true }]],
		[ok, { value: true }],
	],
	[
		'aiProviders.disconnect',
		[{ defaultProviderId: '', providers: [] }],
		[ok, []],
	],
])(
	'%s is made only with the answer Matomo has for that',
	async (id, good, wrong) => {
		for (const body of good)
			await expect(reply(id, {}, body)).resolves.toBeDefined();
		for (const body of wrong)
			expect((await failure(reply(id, {}, body))).message).toContain(
				'Check the outcome before retrying',
			);
	},
);

test('sends what the page of Matomo sends for an empty value', async () => {
	await reply(
		'goals.create',
		{
			idSite: 1,
			name: 'Call',
			matchAttribute: 'manually',
			pattern: '',
			patternType: '',
		},
		{ value: 4 },
	);
	expect(calls[0]?.form).toMatchObject({ pattern: '.*', patternType: 'regex' });
	await reply(
		'alerts.create',
		{ additionalEmails: [], phoneNumbers: [] },
		{ value: 2 },
	);
	expect(calls[1]?.form).toMatchObject({
		'additionalEmails[0]': '',
		'phoneNumbers[0]': '',
	});
	await reply(
		'siteDefaults.setExcludedIps',
		{ excludedIps: '' },
		{ value: true },
	);
	expect(calls[2]?.form.excludedIps).toBe(',');
	await reply(
		'siteDefaults.setExcludedIps',
		{ excludedIps: '192.0.2.1' },
		{ value: true },
	);
	expect(calls[3]?.form.excludedIps).toBe('192.0.2.1');
});

test('shows no address that lets others post to a channel, and no sign-in values', async () => {
	const hook = 'https://example.webhook.office.com/secret';
	expect(
		await reply('alerts.list', { idSites: [1] }, [
			{ idalert: 2, ms_teams_webhook_url: hook, slack_channel_id: 'C1' },
			{ idalert: 3, ms_teams_webhook_url: null },
		]),
	).toEqual({
		items: [
			{ idalert: 2, ms_teams_webhook_url: '[set]', slack_channel_id: 'C1' },
			{ idalert: 3, ms_teams_webhook_url: null },
		],
	});
	expect(
		await reply(
			'users.get',
			{ userLogin: 'sam' },
			{ login: 'sam', invite_token: 'abc' },
		),
	).toEqual({ login: 'sam', invite_token: '[set]' });
});

test('returns a picture, and takes no refusal for one', async () => {
	const args = {
		idSite: 1,
		period: 'day',
		date: 'today',
		apiModule: 'Actions',
		apiAction: 'get',
	};
	replies.push(
		new Response('png', { headers: { 'Content-Type': 'image/png' } }),
		no(
			"You can't access this resource as it requires 'view' access for the website id = 1.",
		),
	);
	expect(await send(options, 'reports.getGraph', args)).toMatchObject({
		contentType: 'image/png',
	});
	expect(await failure(send(options, 'reports.getGraph', args))).toMatchObject({
		status: 403,
	});
});

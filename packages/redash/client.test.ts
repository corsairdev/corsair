import { send, server } from './client';
import type { routes } from './endpoints/routes';
import { redashEndpointInputSchemas as inputs } from './index';
import { filled, isSame } from './text';
import type { Raw } from './transport';

const ORIGIN = 'https://redash.example.org';
const options = JSON.stringify({ baseUrl: ORIGIN, key: 'fixture' });
type Id = keyof typeof routes;
// Each test checks its own body.
let calls: { method?: string; url: string; body: unknown }[];
// Some replies are broken on purpose.
const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), { status });
const done = () => new Response(null, { status: 204 });
const failure = async (call: Promise<unknown>): Promise<Error> =>
	call.then(
		() => {
			throw new Error('The call was expected to fail');
		},
		(error) => error,
	);
const run = (id: Id, args: object) => send(options, id, { ...args });

beforeEach(() => {
	calls = [];
	jest.spyOn(globalThis, 'fetch');
});
afterEach(() => jest.restoreAllMocks());

const NO = '00000000-0000-4000-8000-000000000000';
const JOB = '8b7c0f7e-5a0b-4c3d-9e61-0f6f0c1d2e3a';
const person = {
	id: 1,
	name: 'Kim Example',
	email: 'kim@example.org',
	api_key: 'key-of-user',
	groups: [1, 2],
	permissions: ['admin'],
};
const chart = {
	id: 21,
	type: 'CHART',
	name: 'Chart',
	options: { globalSeriesType: 'column', columnMapping: { a: 'x' } },
};
const query = {
	id: 12,
	name: 'Orders',
	query: 'select 1',
	data_source_id: 1,
	version: 3,
	api_key: 'key-of-query',
	user: person,
	latest_query_data_id: null,
	is_archived: false,
	options: {
		parameters: [{ name: 'state', type: 'text', value: 'paid' }],
		apply_auto_limit: true,
		other: 1,
	},
	visualizations: [
		chart,
		{ id: 22, type: 'TABLE', name: 'Table', options: {} },
	],
};
/** What a call to run or schedule this query has to carry. */
const seen = { queryId: 12, query: query.query, parameters: { state: 'paid' } };
const at = (col: number, row: number, sizeX: number, sizeY: number) => ({
	isHidden: false,
	position: { col, row, sizeX, sizeY },
});
const dashboard = {
	id: 3,
	name: 'Sales',
	version: 2,
	api_key: 'key-of-dashboard',
	user: person,
	widgets: [
		{
			id: 30,
			text: '',
			options: at(0, 0, 6, 8),
			visualization: { ...chart, query },
		},
		{ id: 31, text: '# Hello', options: at(6, 0, 6, 3) },
		{ id: 32, restricted: true, options: at(0, 20, 6, 3) },
	],
};
const alert = {
	id: 7,
	name: 'Low',
	query,
	rearm: null,
	user: person,
	options: {
		column: 'n',
		op: 'greater than',
		value: 1,
		selector: 'max',
		muted: true,
	},
};
const source = {
	id: 1,
	name: 'Shop',
	type: 'pg',
	options: { host: 'db', user: 'reader', password: 'key-of-database' },
	groups: { 2: true },
};
const mail = { id: 5, user: person };
const slack = {
	id: 2,
	name: 'Team',
	type: 'slack',
	options: { url: 'key-of-slack' },
};
const result = {
	query_result: {
		id: 345,
		runtime: 0.1,
		retrieved_at: '2026-01-01',
		data: {
			columns: [{ name: 'n', type: 'integer', friendly_name: 'n' }],
			rows: [{ n: 1 }, { n: 2 }, { n: 3 }],
		},
	},
};
const job = (status: number, more: object = {}) => ({
	job: { id: JOB, status, error: '', ...more },
});
const session = (config: object = {}) => ({
	user: person,
	org_slug: 'default',
	client_config: { version: '26.9.0', ...config },
});

/** A small Redash. A list of replies is used up one by one, and the last one stays. */
let redash: Record<string, unknown>;
class Status {
	constructor(
		readonly status: number,
		readonly body: unknown = { message: 'vendor words' },
	) {}
}
class Turns {
	constructor(readonly replies: unknown[]) {}
}
/** A reply as it is written. */
class Text {
	constructor(readonly text: string) {}
}
beforeEach(() => {
	redash = {
		'GET /api/session': session(),
		'GET /api/queries/12': query,
		'GET /api/dashboards/3': dashboard,
		'GET /api/alerts': [
			alert,
			{ ...alert, id: 8, state: 'ok', query: { id: 13 } },
		],
		'GET /api/alerts/7': alert,
		'GET /api/alerts/7/subscriptions': [mail],
		'GET /api/destinations': [slack],
		'GET /api/data_sources/1': source,
		'GET /api/groups': [
			{ id: 1, name: 'admin', type: 'builtin' },
			{ id: 4, name: 'Analysts', type: 'regular' },
		],
		'GET /api/groups/4/data_sources': [],
		'GET /api/users/1': person,
		'GET /api/users/9': { ...person, id: 9, groups: [2] },
		'GET /api/query_snippets': [{ id: 2, trigger: 'paid', snippet: 'x' }],
		'GET /api/query_results/345.json': result,
	};
	jest.mocked(globalThis.fetch).mockImplementation(async (url, init) => {
		const path = String(url).replace(ORIGIN, '');
		calls.push({
			method: init?.method,
			url: path,
			body: typeof init?.body === 'string' ? JSON.parse(init.body) : undefined,
		});
		const name = `${init?.method} ${path.split('?')[0]}`;
		let reply = redash[name];
		if (reply instanceof Turns)
			reply =
				reply.replies.length > 1 ? reply.replies.shift() : reply.replies[0];
		if (reply instanceof Status) return json(reply.body, reply.status);
		if (reply instanceof Text) return new Response(reply.text);
		return name in redash ? json(reply) : json({ message: 'not found' }, 404);
	});
});
/** What changed something on the server. */
const changes = () =>
	calls
		.filter(({ method }) => method !== 'GET')
		.map(({ method, url, body }) =>
			body === undefined ? [`${method} ${url}`] : [`${method} ${url}`, body],
		);

describe('address and key', () => {
	it.each([
		['redash.example.org', 'https://redash.example.org'],
		[
			'https://redash.example.org/queries/12/source?p_a=1#22',
			'https://redash.example.org',
		],
		[
			'https://example.org/redash/dashboards/3-sales',
			'https://example.org/redash',
		],
		['https://redash.example.org/acme/', 'https://redash.example.org/acme'],
		['http://127.0.0.1:5000/users/me', 'http://127.0.0.1:5000'],
	])('reads %s', (given, wanted) => expect(server(given)).toBe(wanted));
	it.each([
		'http://redash.example.org',
		'https://a:b@redash.example.org',
		'https://redash.example.org\\@evil.example',
		'ftp://127.0.0.1',
		'https://',
	])('refuses %s', (given) =>
		expect(() => server(given)).toThrow('Invalid server URL'),
	);

	it('takes the 404 for a wrong key as a refused key', async () => {
		redash['GET /api/session'] = new Status(404, {
			message: "Couldn't find resource. Please login and try again.",
		});
		expect(await failure(run('account.get', {}))).toMatchObject({
			status: 401,
			message: expect.stringMatching(/\(401\).*API key was not accepted/),
		});
	});
	it('refuses the key of a shared dashboard', async () => {
		redash['GET /api/session'] = {
			user: { permissions: [] },
			client_config: {},
		};
		expect(await failure(run('account.get', {}))).toMatchObject({
			status: 401,
		});
	});
});

describe('what never comes back', () => {
	it.each<[Id, object, string, unknown]>([
		['account.get', {}, 'GET /api/session', session()],
		['queries.get', { queryId: 12 }, 'GET /api/queries/12', query],
		['queries.list', {}, 'GET /api/queries', { count: 1, results: [query] }],
		[
			'dashboards.get',
			{ dashboardId: 3 },
			'GET /api/dashboards/3',
			{
				...dashboard,
				public_url: 'https://redash.example.org/public/dashboards/key-in-link',
			},
		],
		['alerts.get', { alertId: 7 }, 'GET /api/alerts/7', alert],
		[
			'alerts.listSubscribers',
			{ alertId: 7 },
			'GET /api/alerts/7/subscriptions',
			[mail, { id: 6, user: person, destination: slack }],
		],
		['destinations.list', {}, 'GET /api/destinations', [slack]],
		['dataSources.get', { dataSourceId: 1 }, 'GET /api/data_sources/1', source],
		[
			'users.get',
			{ userId: 1 },
			'GET /api/users/1',
			{ ...person, invite_link: 'key-in-link' },
		],
		[
			'users.invite',
			{ name: 'Kim', email: 'kim@example.org' },
			'POST /api/users',
			{ ...person, invite_link: 'key-in-link' },
		],
		[
			'users.sendPasswordReset',
			{ userId: 1 },
			'POST /api/users/1/reset_password',
			{ reset_link: 'key-in-link' },
		],
	])('%s leaves out keys and links', async (id, args, path, reply) => {
		redash[path] = reply;
		expect(JSON.stringify(await run(id, args))).not.toMatch(/key-(of|in)/);
	});
	it('names settings of a data source it leaves out', async () =>
		expect(await run('dataSources.get', { dataSourceId: 1 })).toMatchObject({
			dataSource: {
				settings: { host: 'db' },
				otherSettings: ['user', 'password'],
				groups: [{ id: 2, view_only: true }],
			},
		}));
	it.each([
		'https://bob:key-of-database@db.example.com',
		'bob@db',
		'host=db password=key-of-database',
		'db?token=key-of-database',
		{ a: 'key-of-database' },
	])('only names a host that is more than a name: %j', async (host) => {
		redash['GET /api/data_sources/1'] = {
			...source,
			options: { host, port: 5432, dbname: 'Größe_1' },
		};
		expect(await run('dataSources.get', { dataSourceId: 1 })).toMatchObject({
			dataSource: {
				settings: { port: 5432, dbname: 'Größe_1' },
				otherSettings: ['host'],
			},
		});
	});
	it('says when an invitation could not be sent', async () => {
		redash['POST /api/users'] = { ...person, invite_link: 'x' };
		expect(
			await run('users.invite', { name: 'Kim', email: 'kim@example.org' }),
		).toMatchObject({ emailed: false });
	});
});

/** JSON as it stands inside a text, and inside a text in that one. */
const inside = (text: string, times: number): string =>
	times ? inside(JSON.stringify(text).slice(1, -1), times - 1) : text;
const outside = (text: string, times: number): string =>
	times ? outside(JSON.parse(`"${text}"`), times - 1) : text;
async function hide(error: string) {
	redash['POST /api/query_results'] = job(4, { error });
	return String(
		Object(await run('sql.run', { dataSourceId: 1, sql: 'select nope' })).error,
	);
}

describe.each([0, 1, 2])('JSON escaped %i times', (times) => {
	it.each([
		'open sesame',
		'prefix,SecretTail9',
		'a"SECRETTAIL',
		"a'SECRETTAIL",
		'ends\\',
		'',
		'[hidden]',
	])('hides all of the password %j and nothing else', async (password) => {
		const record = { user: 'bob', password, id: 1 };
		const shown = await hide(inside(JSON.stringify(record), times));
		expect(JSON.parse(outside(shown, times))).toEqual({
			...record,
			password: '[hidden]',
		});
		expect(await hide(shown)).toBe(shown);
	});
});

describe('runs', () => {
	const start = 'POST /api/query_results';
	/** How a saved query is run by who may only look at its data source. */
	const byId = 'POST /api/queries/12/results';
	const look = `GET /api/jobs/${JOB}`;
	const own = { query: query.query, query_id: 12, data_source_id: 1 };
	it('waits for the rows', async () => {
		redash[start] = job(1);
		redash[look] = new Turns([job(2), job(3, { query_result_id: 345 })]);
		expect(await run('queries.run', { ...seen, limit: 2 })).toEqual({
			status: 'done',
			jobId: JOB,
			resultId: 345,
			columns: [{ name: 'n', type: 'integer' }],
			rows: [{ n: 1 }, { n: 2 }],
			total: 3,
			more: true,
			retrieved_at: '2026-01-01',
			runtime: 0.1,
		});
		expect(changes()).toEqual([
			[
				start,
				{
					...own,
					parameters: { state: 'paid' },
					max_age: 0,
					apply_auto_limit: true,
				},
			],
		]);
	});
	it('takes given values before saved ones', async () => {
		redash[start] = result;
		expect(
			await run('queries.run', {
				...seen,
				parameters: { state: 'open' },
				maxAgeSeconds: 60,
				offset: 2,
			}),
		).toMatchObject({ rows: [{ n: 3 }], more: false });
		expect(changes()).toEqual([
			[
				start,
				{
					...own,
					parameters: { state: 'open' },
					max_age: 60,
					apply_auto_limit: true,
				},
			],
		]);
	});
	it('gives the id of a run that takes longer', async () => {
		redash[start] = job(1);
		expect(await run('queries.run', { ...seen, waitSeconds: 0 })).toEqual({
			status: 'running',
			jobId: JOB,
		});
	});
	it('does not lose a run it cannot look at', async () => {
		redash[start] = job(1);
		redash[look] = new Status(502);
		expect(await run('queries.run', seen)).toMatchObject({
			status: 'running',
			jobId: JOB,
			note: expect.stringContaining('before you run it again'),
		});
	});
	it('reports a statement without rows as done', async () => {
		redash['POST /api/query_results'] = job(4, {
			error: 'Query completed but it returned no data.',
		});
		expect(
			await run('sql.run', {
				dataSourceId: 1,
				sql: 'insert into a values (1)',
			}),
		).toMatchObject({ status: 'done', rows: [], total: 0 });
	});
	it.each([
		'relation "returned no data" does not exist',
		'Query completed but it returned no data. Then it failed',
	])('does not take the error %j for one', async (error) => {
		redash['POST /api/query_results'] = job(4, { error });
		expect(await run('sql.run', { dataSourceId: 1, sql: 'select 1' })).toEqual({
			status: 'failed',
			jobId: JOB,
			error,
		});
	});
	it.each([
		[
			{ query_result: { id: 345, data: {} } },
			'results.get with resultId 345 reads them again. Check the outcome before retrying.',
		],
		[
			{ query_result: { data: { rows: 'x' } } },
			'its rows could not be read. Check the outcome before retrying.',
		],
		[
			{ query_result: { id: 345, data: { columns: 'x', rows: [] } } },
			'results.get with resultId 345 reads them again. Check the outcome before retrying.',
		],
	])('says that it ran when the rows are odd: %j', async (reply, words) => {
		redash['POST /api/query_results'] = reply;
		const error = await failure(
			run('sql.run', {
				dataSourceId: 1,
				sql: 'insert into a values (1) returning id',
			}),
		);
		expect(error.message).toContain(words);
		expect(error).not.toHaveProperty('status');
	});
	it('keeps whole numbers that would lose digits as text', async () => {
		redash['GET /api/queries/12/results.json'] = new Text(
			'{"query_result":{"id":1,"data":{"columns":[],"rows":[{"a":1000000000000000100,"b":9007199254740991,"c":9007199254740992,"d":-1.50,"e":1e30}]}}}',
		);
		expect(await run('queries.getResult', { queryId: 12 })).toMatchObject({
			rows: [
				{
					a: '1000000000000000100',
					b: 9007199254740991,
					c: '9007199254740992',
					d: -1.5,
				},
			],
		});
	});
	it('gives the error of the database without addresses', async () => {
		redash['POST /api/query_results'] = job(4, {
			error:
				'no column nope, see https://db.example.org/?token=abc or password=abc',
		});
		expect(
			await run('sql.run', { dataSourceId: 1, sql: 'select nope' }),
		).toEqual({
			status: 'failed',
			jobId: JOB,
			error: 'no column nope, see [address] or password=[hidden]',
		});
		expect(await hide(`password='pa'ss' and "token":"to"ken"}`)).toBe(
			`password='[hidden]' and "token":"[hidden]"`,
		);
		expect(await hide(String.raw`{\"at\":\"https://db.example.org/a\"}`)).toBe(
			String.raw`{\"at\":\"[address]\"}`,
		);
	});
	it('refuses a value only the page of Redash can work out', async () => {
		redash['GET /api/queries/12'] = {
			...query,
			options: {
				parameters: [{ name: 'day', type: 'date', value: 'd_yesterday' }],
			},
		};
		expect(
			(await failure(run('queries.run', { queryId: 12, query: query.query })))
				.message,
		).toContain('give a value for day');
		expect(
			(
				await failure(
					run('queries.setSchedule', {
						queryId: 12,
						query: query.query,
						everySeconds: 60,
					}),
				)
			).message,
		).toContain('day has no fixed value');
		expect(changes()).toEqual([]);
	});
	it('names the parameters without a value', async () => {
		redash[start] = new Status(400, {
			job: { status: 4, error: 'Missing parameter value for: a, b' },
		});
		expect((await failure(run('queries.run', seen))).message).toMatch(
			/a parameter has no value.*Check a, b/,
		);
	});
	it('fills in the saved numbers and dates', async () => {
		redash['GET /api/queries/12'] = {
			...query,
			options: {
				parameters: [
					{ name: 'least', type: 'number', value: 5 },
					{ name: 'day', type: 'date', value: '2026-01-02' },
					{ name: 'none', type: 'text', value: null },
				],
			},
		};
		redash[start] = result;
		await run('queries.run', { queryId: 12, query: query.query });
		expect(changes()).toEqual([
			[
				start,
				{
					...own,
					parameters: { least: 5, day: '2026-01-02' },
					max_age: 0,
					apply_auto_limit: false,
				},
			],
		]);
	});
	it.each<[string, Raw, Raw]>([
		['number', 5, '5; drop table a'],
		['number', '-1.5e3', 'nan'],
		['number', '5', { start: '2026-01-01', end: '2026-01-02' }],
		['date', '2026-01-31', "2026-01-31' or true --"],
		['datetime-local', '2026-01-31 10:00', 'yesterday'],
		[
			'date-range',
			{ start: '2026-01-01', end: '2026-01-31' },
			{ start: '2026-01-01', end: "x' --" },
		],
		['date-range', { start: '2026-01-01', end: '2026-01-31' }, '2026-01-01'],
		['enum', 'b', 'c'],
		['enum', 'a', ['a']],
		['query', 'paid', 'gone'],
		['text', "it's", 5],
	])(
		'checks a value as Redash does for a saved query: %s takes %j and not %j',
		async (type, good, bad) => {
			redash['GET /api/queries/12'] = {
				...query,
				options: {
					parameters: [
						{ name: 'p', type, enumOptions: 'a\nb', queryId: 7, value: null },
					],
				},
			};
			redash['GET /api/queries/12/dropdowns/7'] = [
				{ name: 'Paid', value: 'paid' },
			];
			redash[start] = result;
			await run('queries.run', {
				queryId: 12,
				query: query.query,
				parameters: { p: good },
			});
			expect(changes()).toEqual([
				[
					start,
					{
						...own,
						parameters: { p: good },
						max_age: 0,
						apply_auto_limit: false,
					},
				],
			]);
			calls = [];
			expect(
				await failure(
					run('queries.run', {
						queryId: 12,
						query: query.query,
						parameters: { p: bad },
					}),
				),
			).toMatchObject({
				status: 400,
				message: expect.stringContaining('the value of p does not fit'),
			});
			expect(changes()).toEqual([]);
		},
	);
	it('puts several values together with their quotes', async () => {
		redash['GET /api/queries/12'] = {
			...query,
			options: {
				parameters: [
					{
						name: 'p',
						type: 'enum',
						enumOptions: 'a\nb',
						multiValuesOptions: { prefix: "'", suffix: "'", separator: ',' },
					},
				],
			},
		};
		redash[start] = result;
		await run('queries.run', {
			queryId: 12,
			query: query.query,
			parameters: { p: ['a', 'b'] },
		});
		expect(changes()[0]).toMatchObject([
			start,
			{ parameters: { p: "'a','b'" } },
		]);
	});
	it.each([
		{ prefix: "x'; drop table a; select '" },
		{ suffix: ' or 1=1' },
		{ separator: ' or ' },
		{ prefix: "'" },
		{ prefix: null, suffix: null },
	])(
		'refuses values joined by signs that the call does not show: %j',
		async (multiValuesOptions) => {
			const parameters = [
				{
					name: 'p',
					type: 'enum',
					enumOptions: 'a\nb',
					value: ['a'],
					multiValuesOptions,
				},
			];
			redash['GET /api/queries/12'] = {
				...query,
				latest_query_data_id: 5,
				options: { parameters },
			};
			for (const [id, more] of [
				['queries.run', {}],
				['queries.setSchedule', { everySeconds: 60 }],
			] as const)
				expect(
					await failure(
						run(id, {
							queryId: 12,
							query: query.query,
							parameters: { p: ['a'] },
							...more,
						}),
					),
				).toMatchObject({
					status: 400,
					message: expect.stringContaining(
						'signs that this call does not show',
					),
				});
			expect(changes()).toEqual([]);
			expect(await run('queries.get', { queryId: 12 })).toMatchObject({
				query: { parameters: [{ multiple: 'other' }] },
			});
			// One value alone gets no signs.
			redash[start] = result;
			await run('queries.run', {
				queryId: 12,
				query: query.query,
				parameters: { p: 'a' },
			});
			expect(changes()[0]).toMatchObject([start, { parameters: { p: 'a' } }]);
		},
	);
	it('refuses a parameter that the query does not have', async () => {
		expect(
			(
				await failure(
					run('queries.run', {
						...seen,
						parameters: { state: 'paid', other: 1 },
					}),
				)
			).message,
		).toContain('there is no parameter other');
		expect(changes()).toEqual([]);
	});
	it('leaves a pattern to Redash, which alone can check it', async () => {
		redash['GET /api/queries/12'] = {
			...query,
			options: {
				parameters: [{ name: 'p', type: 'text-pattern', regex: '[a-z]+' }],
			},
		};
		redash[byId] = result;
		await run('queries.run', {
			queryId: 12,
			query: query.query,
			parameters: { p: 'abc' },
		});
		expect(changes()).toEqual([
			[byId, { parameters: { p: 'abc' }, max_age: 0, apply_auto_limit: false }],
		]);
	});
	it('runs the saved query for who may only look, and says when it was changed meanwhile', async () => {
		redash[start] = new Status(403, {
			job: {
				status: 4,
				error:
					'You do not have permission to run queries with this data source.',
			},
		});
		redash[byId] = {
			query_result: { ...result.query_result, query: query.query },
		};
		expect(await run('queries.run', seen)).not.toHaveProperty('note');
		expect(changes().map(([name]) => name)).toEqual([start, byId]);
		redash[byId] = {
			query_result: {
				...result.query_result,
				query: 'delete from orders returning id',
			},
		};
		expect(await run('queries.run', seen)).toMatchObject({
			status: 'done',
			ranQuery: 'delete from orders returning id',
			note: expect.stringContaining('another text than the one in this call'),
		});
		// Without rows nothing tells the text, but the query has another version now.
		redash[byId] = job(4, { error: 'No data was returned' });
		redash['GET /api/queries/12'] = new Turns([
			query,
			{ ...query, version: 9 },
		]);
		expect(await run('queries.run', seen)).toMatchObject({
			status: 'done',
			total: 0,
			note: expect.stringContaining('may have run'),
		});
	});
	it('does not run it another way after a fault', async () => {
		redash[start] = new Status(502);
		await failure(run('queries.run', seen));
		expect(changes()).toHaveLength(1);
	});
	it('says when Redash gives an older result of a text that only looks the same', async () => {
		redash[start] = {
			query_result: { ...result.query_result, query: "select 'a b'" },
		};
		expect(
			await run('sql.run', {
				dataSourceId: 1,
				sql: "select 'ab'",
				maxAgeSeconds: 60,
			}),
		).toMatchObject({
			ranQuery: "select 'a b'",
			note: expect.stringContaining('differs only in spaces'),
		});
	});
	it('names the text of a run that is read later', async () => {
		redash[look] = job(3, { query_result_id: 345 });
		redash['GET /api/query_results/345.json'] = {
			query_result: { ...result.query_result, query: 'select 2' },
		};
		expect(await run('jobs.get', { jobId: JOB })).toMatchObject({
			ranQuery: 'select 2',
		});
	});
	it.each<[string, string, boolean, boolean]>([
		['select 1 as n; -- the end', 'select 1 as n LIMIT 1000', true, true],
		['select 1 as n; -- the end', 'select 1 as n LIMIT 1000', false, false],
		[
			'select 1;\n\n-- why\nselect 2 /* b */ -- c\n',
			'select 1;\n-- why\nselect 2',
			true,
			true,
		],
		['select a from b', 'select TOP 1000 a from b', true, true],
		[
			'select a from b',
			'select a from b FETCH NEXT 1000 ROWS ONLY',
			true,
			true,
		],
		["select 'a b'", "select 'ab'", true, false],
		['select 1', 'select 1; drop table a', true, false],
		['select 1', 'select 1 /*! into outfile */', true, false],
		["select '--', a", "select '--', b", true, false],
		['select 1', 'select 1 -- LIMIT 1000', true, false],
		['select 1;select 2 ;', 'select 1;\nselect 2', false, true],
		['select 1 -- why\n;', 'select 1 -- why', false, true],
		['/* a; b */ select 1;', '/* a; b */ select 1', false, true],
		// Within a text, a name or a comment a sign is no sign.
		["select 'a;b'", "select 'a; b'", false, false],
		['select "a;b"', 'select "a; b"', false, false],
		['select [a;b]', 'select [a; b]', false, false],
		['select [a]]; b] from t', 'select [a]];b] from t', false, false],
		['select [a]]; b] from t', 'select [a]];b] from t', true, false],
		['select [a]]b]; -- c', 'select [a]]b]', false, true],
		['select $$a;b$$', 'select $$a; b$$', false, false],
		['select $a$ $$;b$a$', 'select $a$ $$; b$a$', false, false],
		["select '-- a' as b;", "select '-- a' as b", false, true],
		[
			"select 'it''s; ok' as a;",
			"select 'it''s; ok' as a LIMIT 1000",
			true,
			true,
		],
		["select 'x'", "select ' TOP 1000x'", true, false],
		['select 1 as a', 'select 1 TOP 1000 as a', true, false],
		['select 1 /* select */', 'select 1 /* select TOP 1000 */', true, false],
		[
			'select a from (select 1 as a) as b',
			'SELECT TOP 1000 a from (select 1 as a) as b',
			true,
			false,
		],
		[
			'SELECT a from (select 1 as a) as b -- c',
			'SELECT TOP 1000 a from (select 1 as a) as b',
			true,
			true,
		],
		// Redash puts TOP after the last SELECT outside of brackets, and nowhere else.
		[
			'select sum(a) from (select a from b) as c',
			'select TOP 1000 sum(a) from (select a from b) as c',
			true,
			true,
		],
		[
			'select sum(a) from (select a from b) as c',
			'select sum(a) from (select TOP 1000 a from b) as c',
			true,
			false,
		],
		[
			'select TOP 1000 sum(a) from (select a from b) as c',
			'select TOP 1000 sum(a) from (select TOP 1000 a from b) as c',
			true,
			false,
		],
		[
			'select a from b union select c from d',
			'select a from b union select TOP 1000 c from d',
			true,
			true,
		],
		[
			'select a from b union select c from d',
			'select TOP 1000 a from b union select c from d',
			true,
			false,
		],
		// Databases read these in different ways.
		['select 5 # 3', 'select 5', false, false],
		['select 5--3', 'select 5', false, false],
		['select 5 /*! + 1 */', 'select 5', false, false],
		["select 'a\\' as b, '; c'", "select 'a\\' as b, ';c'", false, false],
		["select 'a\\' as b;", "select 'a\\' as b LIMIT 1000", true, true],
		["select 'a", "select 'a;", false, true],
	])('compares %j with %j', (sent, ran, limited, same) =>
		expect(isSame(ran, sent, limited)).toBe(same),
	);
	it.each<[string, object, string | undefined]>([
		['select {{ n }}, {{{t}}}', { n: 5, t: "'x'" }, "select 5, 'x'"],
		["'{{p.start}}'", { p: { start: '2026-01-01' } }, "'2026-01-01'"],
		['{{#a}}x{{/a}}', { a: 1 }, undefined],
		['{{ missing }}', {}, undefined],
		['{{ n }}', { n: 1e30 }, undefined],
		['{{ constructor }}', {}, undefined],
	])('fills %j with %j', (text, values, whole) =>
		expect(filled(text, values as Record<string, Raw>)).toBe(whole),
	);
	it('is quick with long texts', () => {
		const before = process.cpuUsage();
		for (const one of [
			'/*',
			'--\n',
			';',
			' ',
			'{{',
			"'",
			'*/',
			'#',
			'{{a',
			' LIMIT 1000',
			'$$',
			'$a$',
			'$',
			'[',
			'[a',
			'[a]]',
			"\\'",
			'"',
			'`',
			'a',
			'select ',
			'a; ',
			'/**/',
		])
			isSame(one.repeat(150000), `${one.repeat(150000)}x`, true),
				filled(one.repeat(150000), {});
		expect(process.cpuUsage(before).user).toBeLessThan(5_000_000);
	});
	it('stays quick when a long list is compared again and again', () => {
		const ids = Array.from({ length: 40000 }, (_, i) => 100000 + i);
		const sent = `select a from b where id in (${ids.join(', ')})`;
		const before = process.cpuUsage();
		const used = () => process.cpuUsage(before).user;
		// The limit is far above the 0.4 seconds it takes, for a slow machine.
		for (let i = 0; i < 12 && used() < 15_000_000; i++)
			expect(isSame(`${sent} LIMIT 1000`, sent, true)).toBe(true);
		expect(used()).toBeLessThan(15_000_000);
	});
	it.each<[string, Id, object, string]>([
		[
			'another text',
			'queries.run',
			{ query: 'select 2' },
			'has another text than this call',
		],
		[
			'one more space',
			'queries.run',
			{ query: 'select 1 ' },
			'has another text than this call',
		],
		[
			'a saved text that is not in the call',
			'queries.run',
			{ parameters: {} },
			'give a value for state in parameters',
		],
		[
			'another text',
			'queries.setSchedule',
			{ everySeconds: 60, query: 'select 2' },
			'has another text than this call',
		],
		[
			'a saved text that is not in the call',
			'queries.setSchedule',
			{ everySeconds: 60, parameters: undefined },
			'the saved value of state',
		],
		[
			'a value of a parameter with the name of a method',
			'queries.setSchedule',
			{ everySeconds: 60, parameters: { state: 'paid', constructor: 1 } },
			'does not have',
		],
		[
			'a value that is not saved',
			'queries.setSchedule',
			{ everySeconds: 60, parameters: { state: 'open' } },
			'the saved value of state',
		],
		[
			'a parameter that is not there',
			'queries.setSchedule',
			{ everySeconds: 60, parameters: { state: 'paid', other: 1 } },
			'does not have',
		],
	])(
		'does not run what the call does not show: %s in %s',
		async (_, id, args, words) => {
			const error = await failure(run(id, { ...seen, ...args }));
			expect(error).toMatchObject({
				status: 400,
				message: expect.stringContaining(words),
			});
			// Values can hold anything, so they are not repeated.
			expect(error.message).not.toContain('paid');
			expect(changes()).toEqual([]);
		},
	);
	it('schedules a query with a number called constructor', async () => {
		redash['GET /api/queries/12'] = {
			...query,
			latest_query_data_id: 5,
			options: {
				parameters: [{ name: 'constructor', type: 'number', value: 5 }],
			},
		};
		redash['POST /api/queries/12'] = query;
		await run('queries.setSchedule', {
			queryId: 12,
			query: query.query,
			everySeconds: 60,
		});
		expect(changes()).toHaveLength(1);
	});
	it('has no schedule for a query that Redash 10 would never start', async () => {
		redash['POST /api/queries/12'] = query;
		redash['GET /api/session'] = session({ version: '10.1.0' });
		expect(
			(await failure(run('queries.setSchedule', { ...seen, everySeconds: 60 })))
				.message,
		).toContain('without a saved result');
		expect(changes()).toEqual([]);
		redash['GET /api/queries/12'] = { ...query, latest_query_data_id: 5 };
		await run('queries.setSchedule', { ...seen, everySeconds: 60 });
		expect(changes()).toHaveLength(1);
	});
	it('does not run on a data source that is not there', async () => {
		expect(
			await failure(run('sql.run', { dataSourceId: 5, sql: 'x' })),
		).toMatchObject({
			status: 404,
			message: expect.stringContaining('no such data source'),
		});
		expect(changes()).toEqual([]);
	});
});

describe('queries', () => {
	it('sends every kind of parameter as Redash keeps it', async () => {
		redash['POST /api/queries'] = query;
		await run('queries.create', {
			name: 'a',
			dataSourceId: 1,
			query: 'x',
			parameters: [
				{
					name: 'm',
					type: 'enum',
					options: ['a', 'b'],
					multiple: 'single',
					value: ['a'],
				},
			],
		});
		expect(changes()[0]?.[1]).toEqual({
			name: 'a',
			query: 'x',
			data_source_id: 1,
			schedule: null,
			options: {
				apply_auto_limit: true,
				parameters: [
					{
						name: 'm',
						title: 'm',
						type: 'enum',
						value: ['a'],
						global: false,
						locals: [],
						enumOptions: 'a\nb',
						multiValuesOptions: { prefix: "'", suffix: "'", separator: ',' },
					},
				],
			},
		});
	});
	it('shows parameters in the form it takes', async () => {
		const parameters = [
			{
				name: 'm',
				title: 'M',
				type: 'enum',
				value: ['a'],
				options: ['a', 'b'],
				multiple: 'double',
			},
		];
		redash['GET /api/queries/12'] = {
			...query,
			options: {
				parameters: [
					{
						name: 'm',
						title: 'M',
						type: 'enum',
						value: ['a'],
						enumOptions: 'a\nb',
						multiValuesOptions: { prefix: '"', suffix: '"', separator: ',' },
					},
				],
			},
		};
		expect(await run('queries.get', { queryId: 12 })).toMatchObject({
			query: { parameters },
		});
		expect(
			inputs['queries.update'].safeParse({ queryId: 12, parameters }).success,
		).toBe(true);
	});
	it.each<[object, object]>([
		[{ published: true }, { is_draft: false, version: 3 }],
		[{ description: null }, { description: null, version: 3 }],
		[
			{ autoLimit: false },
			{ options: { ...query.options, apply_auto_limit: false }, version: 3 },
		],
	])('changes only %j', async (change, body) => {
		redash['POST /api/queries/12'] = query;
		await run('queries.update', { queryId: 12, ...change });
		expect(changes()).toEqual([['POST /api/queries/12', body]]);
	});
	it('always sends all parts of a schedule', async () => {
		redash['POST /api/queries/12'] = query;
		await run('queries.setSchedule', { ...seen, everySeconds: 3600 });
		expect(changes()[0]?.[1]).toEqual({
			schedule: { interval: 3600, time: null, day_of_week: null, until: null },
			version: 3,
		});
	});
	it('keeps to what the user may do where an old Redash does not', async () => {
		redash['GET /api/dashboards/3'] = { ...dashboard, can_edit: false };
		expect(
			await failure(run('dashboards.archive', { dashboardId: 3 })),
		).toMatchObject({
			status: 403,
			message: expect.stringContaining('belongs to somebody else'),
		});
		expect(
			await failure(run('dashboards.fork', { dashboardId: 3 })),
		).toMatchObject({
			status: 403,
			message: expect.stringContaining('has no group for'),
		});
		expect(changes()).toEqual([]);
	});
	it('does not archive a query with two alerts', async () => {
		redash['GET /api/alerts'] = [alert, { ...alert, id: 8 }];
		expect(
			(await failure(run('queries.archive', { queryId: 12 }))).message,
		).toContain('alerts.delete: 7, 8');
		expect(changes()).toEqual([]);
	});
	it('merges the settings of a visualization', async () => {
		redash['POST /api/visualizations/21'] = chart;
		await run('visualizations.update', {
			queryId: 12,
			visualizationId: 21,
			options: { globalSeriesType: 'line' },
		});
		expect(changes()[0]?.[1]).toEqual({
			options: { globalSeriesType: 'line', columnMapping: { a: 'x' } },
		});
	});
});

describe('dashboards', () => {
	const add = { dashboardId: 3, queryId: 12, visualizationId: 22 };
	const place = () => Object(changes()[0]?.[1]).options.position;
	it('finds the first free place', async () => {
		redash['POST /api/widgets'] = { id: 33, options: at(6, 3, 6, 14) };
		await run('widgets.add', add);
		expect(place()).toEqual({
			autoHeight: true,
			col: 6,
			row: 3,
			sizeX: 6,
			sizeY: 14,
		});
	});
	it('counts 6 columns before version 25.2', async () => {
		redash['GET /api/session'] = session({ version: '10.1.0' });
		redash['POST /api/widgets'] = { id: 33, options: at(3, 1, 3, 4) };
		expect(
			await run('widgets.add', {
				...add,
				column: 6,
				row: 1,
				width: 6,
				height: 4,
			}),
		).toMatchObject({ widget: { column: 6, row: 1, width: 6, height: 4 } });
		expect(place()).toEqual({
			autoHeight: false,
			col: 3,
			row: 1,
			sizeX: 3,
			sizeY: 4,
		});
	});
	it.each<[Id, object, string]>([
		['dashboards.update', { name: 'x' }, 'POST /api/dashboards/3'],
		['dashboards.restore', {}, 'POST /api/dashboards/3'],
	])('%s counts the same way', async (id, args, path) => {
		redash['GET /api/session'] = session({ version: '10.1.0' });
		redash[path] = {
			...dashboard,
			widgets: [{ id: 31, text: '', options: at(3, 0, 3, 3) }],
		};
		expect(await run(id, { dashboardId: 3, ...args })).toMatchObject({
			dashboard: { widgets: [{ column: 6, width: 6 }] },
		});
		expect(calls.at(-1)!.method).toBe('POST');
	});
	it.each([
		[{ width: 5 }, true],
		[{ height: 5 }, false],
	])('goes on fitting the height for %j', async (args, fits) => {
		const fitted = {
			id: 31,
			text: '',
			options: { position: { ...at(0, 0, 6, 3).position, autoHeight: true } },
		};
		redash['GET /api/dashboards/3'] = { ...dashboard, widgets: [fitted] };
		redash['POST /api/widgets/31'] = fitted;
		await run('widgets.update', { dashboardId: 3, widgetId: 31, ...args });
		expect(place()).toMatchObject({ autoHeight: fits });
	});
	it('keeps the text and the rest of the place when a widget grows', async () => {
		redash['POST /api/widgets/31'] = dashboard.widgets[1];
		await run('widgets.update', { dashboardId: 3, widgetId: 31, height: 5 });
		expect(changes()).toEqual([
			[
				'POST /api/widgets/31',
				{
					text: '# Hello',
					options: {
						isHidden: false,
						position: { autoHeight: false, col: 6, row: 0, sizeX: 6, sizeY: 5 },
					},
				},
			],
		]);
	});
	it.each<[Id, object, string]>([
		['widgets.update', { widgetId: 30, text: 'x' }, 'not a text'],
		['widgets.update', { widgetId: 32, text: 'x' }, 'not a text'],
		['widgets.update', { widgetId: 31, width: 7 }, 'stand out'],
		['widgets.update', { widgetId: 99, width: 7 }, 'no such widget'],
		['widgets.remove', { widgetId: 99 }, 'no such widget'],
		[
			'widgets.add',
			{ queryId: 12, visualizationId: 99 },
			'no such visualization',
		],
		['widgets.add', { text: 'Note', column: 11, row: 0 }, 'this widget 6'],
	])('%s refuses %j', async (id, args, words) => {
		expect(
			(await failure(run(id, { dashboardId: 3, ...args }))).message,
		).toContain(words);
		expect(changes()).toEqual([]);
	});
	it('gives the link that is there', async () => {
		redash['GET /api/dashboards/3'] = {
			...dashboard,
			public_url: 'https://link',
		};
		expect(await run('dashboards.share', { dashboardId: 3 })).toEqual({
			url: 'https://link',
			created: false,
		});
		expect(changes()).toEqual([]);
	});
	it('does not share where public links are off', async () => {
		redash['GET /api/session'] = session({ disablePublicUrls: true });
		expect(
			(await failure(run('dashboards.share', { dashboardId: 3 }))).message,
		).toContain('turned off');
	});
	it('ends every link', async () => {
		const shared = { ...dashboard, public_url: 'https://link' };
		redash['GET /api/dashboards/3'] = new Turns([shared, shared, dashboard]);
		redash['DELETE /api/dashboards/3/share'] = null;
		expect(await run('dashboards.unshare', { dashboardId: 3 })).toEqual({
			done: true,
		});
		expect(changes()).toHaveLength(2);
	});
	it('does not copy where Redash cannot', async () => {
		redash['GET /api/session'] = session({ version: '10.1.0' });
		expect(
			(await failure(run('dashboards.fork', { dashboardId: 3 }))).message,
		).toContain('10.1.0 cannot copy');
	});
});

describe('alerts', () => {
	it('keeps what is left out', async () => {
		redash['POST /api/alerts/7'] = alert;
		expect(
			await run('alerts.update', {
				alertId: 7,
				value: 5,
				remindEverySeconds: 0,
			}),
		).toMatchObject({
			alert: { operator: '>', queryId: 12, remindEverySeconds: 0 },
		});
		expect(changes()[0]?.[1]).toEqual({
			rearm: null,
			options: { ...alert.options, value: 5 },
		});
	});
	it('refuses a text with a comparison that needs a number', async () => {
		expect(
			(await failure(run('alerts.update', { alertId: 7, value: 'abc' })))
				.message,
		).toContain('only goes with');
		expect(
			inputs['alerts.create'].safeParse({
				queryId: 1,
				name: 'a',
				column: 'b',
				operator: '>',
				value: 'abc',
			}).success,
		).toBe(false);
	});
	it('does not subscribe twice', async () => {
		expect(await run('alerts.subscribe', { alertId: 7 })).toMatchObject({
			created: false,
			subscription: { id: 5 },
		});
		redash['POST /api/alerts/7/subscriptions'] = {
			id: 6,
			user: person,
			destination: slack,
		};
		expect(
			await run('alerts.subscribe', { alertId: 7, destinationId: 2 }),
		).toMatchObject({ created: true });
		expect(changes()).toEqual([
			['POST /api/alerts/7/subscriptions', { destination_id: 2 }],
		]);
	});
	it('only ends a subscription of this alert', async () => {
		expect(
			(
				await failure(
					run('alerts.unsubscribe', { alertId: 7, subscriptionId: 6 }),
				)
			).message,
		).toContain('no such subscription');
		expect(changes()).toEqual([]);
	});
	it('filters the list', async () =>
		expect(
			await run('alerts.list', { queryId: 13, state: 'ok' }),
		).toMatchObject({ alerts: [{ id: 8 }] }));
});

describe('data sources', () => {
	const schema = 'GET /api/data_sources/1/schema';
	it('waits for the tables and searches in them', async () => {
		redash[schema] = job(1);
		redash[`GET /api/jobs/${JOB}`] = job(3, {
			result: [
				{ name: 'a', columns: ['id'] },
				{ name: 'orders', columns: [{ name: 'id', type: 'bigint' }] },
				{ name: 'ORDER_LINES' },
			],
		});
		expect(
			await run('dataSources.getSchema', {
				dataSourceId: 1,
				search: 'order',
				limit: 1,
			}),
		).toEqual({
			tables: [{ name: 'orders', columns: [{ name: 'id', type: 'bigint' }] }],
			total: 2,
		});
	});
	it.each<[object, string]>([
		[{ error: { code: 1, message: 'vendor words' } }, 'cannot list tables'],
		[
			{ error: { code: 2, message: 'Error retrieving schema.' } },
			'could not read the tables',
		],
	])('says why there are no tables: %j', async (more, words) => {
		redash[schema] = job(4, more);
		const { message } = await failure(
			run('dataSources.getSchema', { dataSourceId: 1 }),
		);
		expect(message).toContain(words);
		expect(message).not.toMatch(/vendor words|retrieving/);
	});
	it('gives the reason when a data source is out of reach', async () => {
		redash['POST /api/data_sources/1/test'] = { ok: false, message: 'no host' };
		expect(await run('dataSources.test', { dataSourceId: 1 })).toEqual({
			ok: false,
			error: 'no host',
		});
	});
});

describe('groups and users', () => {
	it.each<[Id, object, string]>([
		['groups.create', { name: 'Analysts' }, 'with this name already'],
		['groups.listMembers', { groupId: 5 }, 'no such group'],
		['groups.removeMember', { groupId: 4, userId: 9 }, 'not in the group'],
		['groups.removeMember', { groupId: 1, userId: 1 }, 'would lose all rights'],
		[
			'groups.removeAccess',
			{ groupId: 4, dataSourceId: 1 },
			'does not have this data source',
		],
		['users.resendInvite', { userId: 9 }, 'has accepted'],
		[
			'snippets.create',
			{ trigger: 'paid', snippet: 'x' },
			'with this trigger already',
		],
	])('%s refuses %j', async (id, args, words) => {
		expect((await failure(run(id, args))).message).toContain(words);
		expect(changes()).toEqual([]);
	});
	it('does not send a password link without a mail server', async () => {
		redash['GET /api/session'] = session({ mailSettingsMissing: true });
		expect(
			(await failure(run('users.sendPasswordReset', { userId: 9 }))).message,
		).toContain('no mail server');
	});
	it('gives a group access once, then limits it', async () => {
		redash['POST /api/groups/4/data_sources'] = source;
		redash['POST /api/groups/4/data_sources/1'] = {
			...source,
			view_only: true,
		};
		expect(
			await run('groups.setAccess', {
				groupId: 4,
				dataSourceId: 1,
				access: 'view',
			}),
		).toMatchObject({ dataSource: { view_only: true } });
		expect(changes()).toEqual([
			['POST /api/groups/4/data_sources', { data_source_id: 1 }],
			['POST /api/groups/4/data_sources/1', { view_only: true }],
		]);
	});
	const give = 'POST /api/groups/4/data_sources';
	const has = 'GET /api/groups/4/data_sources';
	const limit = 'POST /api/groups/4/data_sources/1';
	const back = 'DELETE /api/groups/4/data_sources/1';
	const full = [{ ...source, view_only: false }];
	const view = () =>
		failure(
			run('groups.setAccess', { groupId: 4, dataSourceId: 1, access: 'view' }),
		);
	it.each<[string, unknown, unknown, unknown[], string]>([
		[
			'a fault',
			new Status(500),
			null,
			[full],
			'so the group did not get the data source',
		],
		[
			'a refusal',
			new Status(403),
			null,
			[full],
			'so the group did not get the data source',
		],
		[
			'an odd answer',
			{ ...source, view_only: false },
			null,
			[full],
			'so the group did not get the data source',
		],
		[
			'a list that cannot be read',
			new Status(500),
			null,
			[new Status(500)],
			'so the group did not get the data source',
		],
		[
			'a list without ids',
			new Status(500),
			null,
			[[{ name: 'Shop' }]],
			'so the group did not get the data source',
		],
		[
			'a list without ids, and a fault',
			new Status(500),
			new Status(500),
			[[{ name: 'Shop' }]],
			'did not confirm that it was taken back',
		],
		[
			'no clear yes to the second, but it is gone',
			new Status(500),
			new Status(500),
			[full, []],
			'so the group did not get the data source',
		],
		[
			'a fault in both',
			new Status(500),
			new Status(500),
			[full],
			'did not confirm that it was taken back',
		],
		[
			'an odd answer to the second',
			new Status(500),
			false,
			[full],
			'did not confirm that it was taken back',
		],
		[
			'a refusal in a frame',
			new Status(500),
			{ message: 'Not saved' },
			[new Status(500)],
			'did not confirm that it was taken back',
		],
	])(
		'takes the access back when it cannot be limited: %s',
		async (_, limited, taken, lists, words) => {
			Object.assign(redash, {
				[give]: source,
				[limit]: limited,
				[back]: taken,
				[has]: new Turns([[], ...lists]),
			});
			const error = await view();
			expect(error.message).toContain(words);
			expect(error).not.toHaveProperty('status');
			expect(changes().at(-1)).toEqual([back]);
		},
	);
	it.each<[string, unknown]>([
		['a fault', new Status(502)],
		['an odd answer', {}],
	])(
		'also limits or takes back access that came without a clear answer: %s',
		async (_, answer) => {
			Object.assign(redash, {
				[give]: answer,
				[limit]: { ...source, view_only: true },
				[has]: new Turns([[], full]),
			});
			expect(
				await run('groups.setAccess', {
					groupId: 4,
					dataSourceId: 1,
					access: 'view',
				}),
			).toMatchObject({ dataSource: { view_only: true } });
			Object.assign(redash, {
				[limit]: new Status(500),
				[back]: null,
				[has]: new Turns([[], full]),
			});
			expect((await view()).message).toContain(
				'the group does not have the data source now',
			);
			expect(changes().at(-1)).toEqual([back]);
			// It never arrived, so there is nothing to take back.
			calls = [];
			redash[has] = new Turns([[]]);
			expect((await view()).message).toContain(
				'the group does not have the data source now',
			);
			expect(changes().map(([name]) => name)).toEqual([give, limit]);
		},
	);
	it('looks at the real access when full access came without an answer', async () => {
		Object.assign(redash, {
			[give]: new Status(502),
			[has]: new Turns([[], full]),
		});
		expect(
			await run('groups.setAccess', {
				groupId: 4,
				dataSourceId: 1,
				access: 'full',
			}),
		).toMatchObject({ dataSource: { view_only: false } });
		redash[has] = new Turns([[]]);
		expect(
			await failure(
				run('groups.setAccess', {
					groupId: 4,
					dataSourceId: 1,
					access: 'full',
				}),
			),
		).toMatchObject({ status: 502 });
	});
	it('stops when Redash refuses the access itself', async () => {
		redash[give] = new Status(403);
		expect(await view()).toMatchObject({ status: 403 });
		expect(changes()).toHaveLength(1);
	});
	it('does not call an odd answer a sent link', async () => {
		redash['POST /api/users/9/reset_password'] = false;
		expect(
			(await failure(run('users.sendPasswordReset', { userId: 9 }))).message,
		).toContain('Check the outcome before retrying');
	});
	it('adds nobody twice', async () => {
		redash['GET /api/users/9'] = { ...person, id: 9, groups: [4] };
		expect(
			await run('groups.addMember', { groupId: 4, userId: 9 }),
		).toMatchObject({ user: { id: 9 } });
		expect(changes()).toEqual([]);
	});
});

describe('odd answers', () => {
	it('says that something changed before the server went away', async () => {
		let looks = 0;
		const server = jest.mocked(globalThis.fetch).getMockImplementation()!;
		redash['GET /api/dashboards/3'] = {
			...dashboard,
			public_url: 'https://redash.example.org/public/dashboards/x',
		};
		redash['DELETE /api/dashboards/3/share'] = null;
		jest.mocked(globalThis.fetch).mockImplementation(async (url, init) => {
			if (init?.method === 'GET' && ++looks > 1)
				throw new TypeError('fetch failed');
			return server(url, init);
		});
		const error = await failure(run('dashboards.unshare', { dashboardId: 3 }));
		expect(error.message).toBe(
			'Redash dashboards.unshare: no answer from the server. An earlier step of this call went through.',
		);
		expect(error).not.toHaveProperty('status');
	});
	it.each<[Id, object, string]>([
		['queries.fork', { queryId: 12 }, 'POST /api/queries/12/fork'],
		['queries.favorite', { queryId: 12 }, 'POST /api/queries/12/favorite'],
		['alerts.delete', { alertId: 7 }, 'DELETE /api/alerts/7'],
	])('%s does not call an unknown answer a success', async (id, args, path) => {
		redash[path] = 'maintenance';
		expect((await failure(run(id, args))).message).toContain(
			'Check the outcome before retrying',
		);
	});
	it('does not take an odd list for an empty one', async () => {
		for (const odd of [{}, [{ name: 'Old' }], ['x']]) {
			redash['GET /api/groups'] = odd;
			expect(
				(await failure(run('groups.create', { name: 'New' }))).message,
			).toContain('could not be read');
		}
		expect(changes()).toEqual([]);
	});
	it('says a run is gone', async () => {
		redash[`GET /api/jobs/${NO}`] = new Status(500);
		expect((await failure(run('jobs.get', { jobId: NO }))).message).toContain(
			'no such run any more',
		);
	});
});

describe('input', () => {
	it.each<[Id, object]>([
		[
			'queries.setSchedule',
			{ queryId: 1, query: 'x', everySeconds: 3600, time: '08:00' },
		],
		[
			'queries.setSchedule',
			{
				queryId: 1,
				query: 'x',
				everySeconds: 86400,
				time: '08:00',
				weekday: 'Monday',
			},
		],
		[
			'queries.create',
			{
				name: 'a',
				dataSourceId: 1,
				query: 'x',
				parameters: [{ name: 'a', type: 'enum' }],
			},
		],
		[
			'visualizations.create',
			{
				queryId: 1,
				type: 'CHART',
				name: 'a',
				options: { customCode: 'alert(1)' },
			},
		],
		[
			'visualizations.update',
			{
				queryId: 1,
				visualizationId: 2,
				options: { globalSeriesType: 'custom' },
			},
		],
		['widgets.add', { dashboardId: 1 }],
		['widgets.add', { dashboardId: 1, text: 'a', column: 1 }],
		['widgets.add', { dashboardId: 1, text: 'a', column: 6, row: 0, width: 7 }],
		['queries.update', { queryId: 1 }],
	])('%s does not take %j', (id, args) =>
		expect(inputs[id].safeParse(args).success).toBe(false),
	);
});

import { send, server } from './client';
import type { routes } from './endpoints/routes';
import { routes as table } from './endpoints/routes';
import { budibaseEndpointInputSchemas as inputs } from './index';

const options = JSON.stringify({
	baseUrl: 'https://budibase.example.org',
	key: 'fixture-key',
});
type Id = keyof typeof routes;
type Args = Record<string, unknown>;
// Each test checks its own body.
let calls: {
	method?: string;
	url: string;
	body: unknown;
	headers: Record<string, string>;
}[];
let replies: Response[];
// Some replies are broken on purpose.
const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), { status });
// The reply a request gets: nothing for null, else JSON with data around it.
const replyOf = (look: unknown) =>
	look === null ? new Response(null, { status: 204 }) : json({ data: look });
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
			method: init?.method,
			url: String(url).replace(
				'https://budibase.example.org/api/public/v1/',
				'',
			),
			body: typeof init?.body === 'string' ? JSON.parse(init.body) : init?.body,
			headers: Object.fromEntries(new Headers(init?.headers)),
		});
		const reply = replies.shift();
		if (!reply) throw new Error('No reply was prepared for this request');
		return reply;
	});
});
afterEach(() => {
	expect(replies).toHaveLength(0);
	jest.restoreAllMocks();
});
const last = () => `${calls.at(-1)?.method} ${calls.at(-1)?.url}`;

const HEX = '44da2db79516495483bab8e48f0ff536';
const W = { workspace_id: `app_dev_${HEX}` };
const LIVE = { workspace_id: `app_${HEX}` };
const TA = `ta_${HEX}`;
const T = { ...W, table_id: TA };
const RO = `ro_${TA}_${HEX}`;
const R = { ...T, row_id: RO };
const VI = `view_${TA}_${HEX}`;
const V = { ...W, view_id: VI };
const DS = `datasource_plus_${HEX}`;
const X = { ...W, table_id: `${DS}__order%20items` };
const QU = `query_${DS}_${HEX}`;
const Q = { ...W, query_id: QU };
const US = `us_${HEX}`;
const U = { user_id: US };

const workspace = {
	_id: W.workspace_id,
	name: 'Shop',
	url: '/old%20shop',
	status: 'development',
};
const schema = {
	city: {
		type: 'string',
		name: 'city',
		constraints: { type: 'string', presence: { allowEmpty: false } },
	},
	amount: { type: 'number', name: 'amount', constraints: { type: 'number' } },
	state: {
		type: 'options',
		name: 'state',
		constraints: { type: 'string', inclusion: ['new', 'paid'] },
	},
	nr: { type: 'number', subtype: 'autoID', autocolumn: true, name: 'nr' },
	label: { type: 'formula', name: 'label', formula: '{{ city }}' },
	photo: { type: 'attachment_single', name: 'photo' },
	customer: {
		type: 'link',
		name: 'customer',
		tableId: 'ta_customers',
		fieldName: 'orders',
		relationshipType: 'one-to-many',
	},
};
const orders = { _id: TA, name: 'orders', primaryDisplay: 'city', schema };
const row = { _id: RO, city: 'Lyon', amount: 12 };
const view = {
	id: VI,
	name: 'Big',
	primaryDisplay: 'city',
	schema: {
		amount: {
			type: 'number',
			name: 'amount',
			visible: true,
			readonly: true,
			order: 0,
			width: 120,
		},
		city: { type: 'string', name: 'city', visible: true, order: 1 },
		state: { type: 'options', name: 'state', visible: false },
	},
	query: {
		onEmptyFilter: 'none',
		$or: {
			conditions: [
				{
					$and: {
						conditions: [
							{ equal: { '1:city': 'Lyon' } },
							{ empty: { state: null } },
						],
					},
				},
			],
		},
	},
	sort: { field: 'amount', order: 'descending' },
};
const sums = {
	...view,
	type: 'calculation',
	query: {},
	sort: undefined,
	schema: {
		city: { visible: true, type: 'string' },
		total: { visible: true, calculationType: 'sum', field: 'amount' },
		amount: { visible: false },
	},
};
const query = {
	_id: QU,
	name: 'By city',
	datasourceId: DS,
	queryVerb: 'read',
	parameters: [{ name: 'city', default: 'Lyon' }],
	fields: { sql: 'select * from orders where city = {{ city }}' },
};
const user = {
	_id: US,
	email: 'ana@example.org',
	firstName: 'Ana',
	status: 'active',
	roles: { [LIVE.workspace_id]: 'BASIC' },
	builder: { apps: [LIVE.workspace_id] },
	admin: { global: false },
};

/** What goes out with a table for each of its views, or the server deletes them. */
const views = {
	Big: {
		id: VI,
		name: 'Big',
		tableId: TA,
		version: 2,
		primaryDisplay: 'city',
		sort: view.sort,
		schema: {
			amount: { visible: true, readonly: true, order: 0, width: 120 },
			city: { visible: true },
			state: { visible: false },
		},
	},
};
const { nr: _nr, ...noNumber } = schema;
/** A view that needs no column to choose or sort its rows. */
const plain = { ...view, query: {}, sort: undefined };
const FILTER = { logicalOperator: 'all', onEmptyFilter: 'all' };

test.each([
	['https://budibase.example.org', 'https://budibase.example.org'],
	['budibase.example.org/', 'https://budibase.example.org'],
	[
		'https://budibase.example.org/builder/workspaces',
		'https://budibase.example.org',
	],
	[
		'https://budibase.example.org/app/shop#/orders',
		'https://budibase.example.org',
	],
	['https://example.org/tools/builder/', 'https://example.org/tools'],
	['http://localhost:10000', 'http://localhost:10000'],
])('reads the server address %s', (raw, expected) => {
	expect(server(raw)).toBe(expected);
});

test.each([
	'http://budibase.example.org',
	'https://user:pass@budibase.example.org',
	'https://budibase.example.org\\@evil.example',
	'ftp://budibase.example.org',
	'',
])('refuses the server address %s', (raw) => {
	expect(() => server(raw)).toThrow('Invalid server URL');
});

// The operation, its input, what the server answers to the requests before the last one and to
// the last one, the last request, and its body.
const wants: [Id, Args, unknown[], string, unknown?][] = [
	['workspaces.search', {}, [[workspace]], 'POST workspaces/search', {}],
	[
		'workspaces.search',
		{ name: 'Sh' },
		[[workspace]],
		'POST workspaces/search',
		{ name: 'Sh' },
	],
	['workspaces.get', W, [workspace], `GET workspaces/${W.workspace_id}`],
	[
		'workspaces.create',
		{ name: 'Shop', url: '/shop' },
		[workspace],
		'POST workspaces',
		{ name: 'Shop', url: '/shop' },
	],
	[
		'workspaces.update',
		{ ...W, name: 'New' },
		[workspace, workspace],
		`PUT workspaces/${W.workspace_id}`,
		{ name: 'New', url: '/old shop' },
	],
	[
		'workspaces.update',
		{ ...W, url: '/new' },
		[workspace, workspace],
		`PUT workspaces/${W.workspace_id}`,
		{ name: 'Shop', url: '/new' },
	],
	[
		'workspaces.publish',
		W,
		[workspace, { _id: 'x', status: 'SUCCESS' }],
		`POST workspaces/${W.workspace_id}/publish`,
	],
	[
		'workspaces.unpublish',
		W,
		[workspace, null],
		`POST workspaces/${W.workspace_id}/unpublish`,
	],
	[
		'workspaces.delete',
		W,
		[workspace, workspace],
		`DELETE workspaces/${W.workspace_id}`,
	],
	[
		'workspaces.listGroups',
		W,
		[[{ _id: 'gr_1', name: 'Shop', roles: {} }]],
		`GET workspaces/${W.workspace_id}/groups`,
	],
	['tables.search', W, [[orders]], 'POST tables/search', {}],
	['tables.get', T, [orders], `GET tables/${TA}`],
	[
		'tables.get',
		X,
		[{ ...orders, _id: X.table_id }],
		`GET tables/${DS}__order%20items`,
	],
	[
		'tables.create',
		{
			...W,
			name: 'orders',
			primary_display: 'city',
			columns: [{ name: 'city', type: 'string', required: true }],
		},
		[orders],
		'POST tables',
		{
			name: 'orders',
			primaryDisplay: 'city',
			schema: {
				city: {
					name: 'city',
					type: 'string',
					constraints: { type: 'string', presence: { allowEmpty: false } },
				},
			},
		},
	],
	[
		'tables.create',
		{
			...W,
			name: 'x',
			columns: [
				{ name: 'nr', type: 'auto_id' },
				{ name: 'due', type: 'datetime', date_only: true },
				{ name: 'tags', type: 'array', options: ['a'] },
				{ name: 'sum', type: 'formula', formula: '{{ nr }}' },
				{
					name: 'shop',
					type: 'link',
					to_table: 'ta_shops',
					to_column: 'x',
					relation: 'to_many',
				},
			],
		},
		[orders],
		'POST tables',
		{
			name: 'x',
			schema: {
				nr: {
					name: 'nr',
					type: 'number',
					subtype: 'autoID',
					autocolumn: true,
					constraints: { type: 'number', presence: false },
				},
				due: {
					name: 'due',
					type: 'datetime',
					constraints: { type: 'string' },
					dateOnly: true,
				},
				tags: {
					name: 'tags',
					type: 'array',
					constraints: { type: 'array', inclusion: ['a'] },
				},
				sum: {
					name: 'sum',
					type: 'formula',
					constraints: { type: 'string' },
					formula: '{{ nr }}',
					formulaType: 'dynamic',
				},
				shop: {
					name: 'shop',
					type: 'link',
					constraints: { type: 'array' },
					tableId: 'ta_shops',
					fieldName: 'x',
					relationshipType: 'many-to-one',
				},
			},
		},
	],
	[
		'tables.update',
		{ ...T, name: 'sales' },
		[orders, [view, { ...view, id: `view_ta_other_${HEX}` }], orders],
		`PUT tables/${TA}`,
		{ name: 'sales', primaryDisplay: 'city', schema, views },
	],
	[
		'tables.update',
		{ ...T, add_columns: [{ name: 'note', type: 'longform' }] },
		[orders, [], orders],
		`PUT tables/${TA}`,
		{
			name: 'orders',
			primaryDisplay: 'city',
			schema: {
				...schema,
				note: {
					name: 'note',
					type: 'longform',
					constraints: { type: 'string' },
				},
			},
			views: {},
		},
	],
	[
		'tables.updateColumn',
		{ ...T, column: 'state', options: ['new'], required: true },
		[orders, [view], orders],
		`PUT tables/${TA}`,
		{
			name: 'orders',
			primaryDisplay: 'city',
			schema: {
				...schema,
				state: {
					...schema.state,
					constraints: {
						type: 'string',
						inclusion: ['new'],
						presence: { allowEmpty: false },
					},
				},
			},
			views,
		},
	],
	[
		'tables.updateColumn',
		{ ...T, column: 'city', required: false },
		[orders, [], orders],
		`PUT tables/${TA}`,
		{
			name: 'orders',
			primaryDisplay: 'city',
			schema: {
				...schema,
				city: {
					...schema.city,
					constraints: { type: 'string', presence: false },
				},
			},
			views: {},
		},
	],
	[
		'tables.renameColumn',
		{ ...T, column: 'city', new_name: 'town' },
		[orders, [plain], [plain], orders],
		`PUT tables/${TA}`,
		{
			name: 'orders',
			primaryDisplay: 'town',
			schema: {
				town: { ...schema.city, name: 'town' },
				...Object.fromEntries(
					Object.entries(schema).filter(([name]) => name !== 'city'),
				),
			},
			views: {
				Big: {
					...views.Big,
					sort: undefined,
					schema: {
						...views.Big.schema,
						city: { visible: true, order: 1 },
						town: { visible: true },
					},
				},
			},
			_rename: { old: 'city', updated: 'town' },
		},
	],
	[
		'tables.deleteColumns',
		{ ...T, columns: ['nr'] },
		[orders, [view], [view], orders],
		`PUT tables/${TA}`,
		{ name: 'orders', primaryDisplay: 'city', schema: noNumber, views },
	],
	['tables.delete', T, [orders, [view], orders], `DELETE tables/${TA}`],
	[
		'rows.search',
		T,
		[[row]],
		`POST tables/${TA}/rows/search`,
		{ paginate: true, limit: 100 },
	],
	[
		'rows.search',
		{
			...LIVE,
			table_id: X.table_id,
			limit: 5,
			bookmark: 5,
			sort_by: 'city',
			sort_order: 'descending',
		},
		[[row]],
		`POST tables/${DS}__order%20items/rows/search`,
		{
			paginate: true,
			limit: 5,
			bookmark: 5,
			sort: { column: 'city', order: 'descending' },
		},
	],
	[
		'rows.searchView',
		{ ...V, sort_by: 'city' },
		[[row]],
		`POST views/${VI}/rows/search`,
		{
			paginate: true,
			limit: 100,
			sort: { column: 'city', order: 'ascending' },
		},
	],
	['rows.get', R, [row], `GET tables/${TA}/rows/${RO}`],
	[
		'rows.get',
		{ ...X, row_id: "%5B'x%2F1'%5D" },
		[{ ...row, _id: "%5B'x%2F1'%5D" }],
		`GET tables/${DS}__order%20items/rows/%255B'x%252F1'%255D`,
	],
	[
		'rows.create',
		{ ...T, values: { city: 'Lyon', amount: 0 } },
		[orders, row],
		`POST tables/${TA}/rows`,
		{ city: 'Lyon', amount: 0 },
	],
	[
		'rows.update',
		{ ...R, values: { amount: null, customer: [], photo: null } },
		[orders, row, row],
		`PUT tables/${TA}/rows/${RO}`,
		{ amount: null, customer: [], photo: null },
	],
	['rows.delete', R, [row, row], `DELETE tables/${TA}/rows/${RO}`],
	[
		'views.search',
		{ ...W, name: 'B' },
		[[view]],
		'POST views/search',
		{ name: 'B' },
	],
	['views.get', V, [view], `GET views/${VI}`],
	[
		'views.get',
		{ ...W, view_id: `view_${X.table_id}_${HEX}` },
		[view],
		`GET views/view_${DS}__order%2520items_${HEX}`,
	],
	[
		'views.create',
		{
			...T,
			name: 'Small',
			columns: [
				{ name: 'city' },
				{ name: 'amount', read_only: true, width: 90 },
			],
			filters: [
				{ column: 'amount', operator: 'not_empty' },
				{ column: 'state', operator: 'has_none', value: ['new', 'paid'] },
			],
			sort_by: 'amount',
			primary_display: 'city',
		},
		[orders, [view], view],
		'POST views',
		{
			tableId: TA,
			name: 'Small',
			schema: {
				city: { visible: true, order: 0 },
				amount: { visible: true, order: 1, readonly: true, width: 90 },
			},
			query: {
				...FILTER,
				groups: [
					{
						logicalOperator: 'all',
						filters: [
							{ operator: 'notEmpty', field: 'amount', value: null },
							{ operator: 'notContains', field: 'state', value: ['new'] },
							{ operator: 'notContains', field: 'state', value: ['paid'] },
						],
					},
				],
			},
			sort: { field: 'amount', order: 'ascending' },
			primaryDisplay: 'city',
		},
	],
	[
		'views.create',
		{
			...T,
			name: 'Sums',
			columns: [{ name: 'city' }],
			calculations: [
				{ name: 'n', type: 'count', column: 'state', distinct: true },
			],
			sort_by: 'n',
			sort_order: 'descending',
		},
		[orders, [], sums],
		'POST views',
		{
			tableId: TA,
			name: 'Sums',
			type: 'calculation',
			schema: {
				city: { visible: true, order: 0 },
				n: {
					visible: true,
					calculationType: 'count',
					field: 'state',
					distinct: true,
				},
			},
			sort: { field: 'n', order: 'descending' },
		},
	],
	[
		'views.update',
		{ ...V, name: 'Large' },
		[view, orders, [view], view],
		`PUT views/${VI}`,
		{
			id: VI,
			tableId: TA,
			name: 'Large',
			schema: {
				amount: { visible: true, readonly: true, order: 0, width: 120 },
				city: { visible: true, order: 1 },
			},
			query: {
				logicalOperator: 'any',
				onEmptyFilter: 'none',
				groups: [
					{
						logicalOperator: 'all',
						filters: [
							{ operator: 'equal', field: 'city', value: 'Lyon' },
							{ operator: 'empty', field: 'state', value: null },
						],
					},
				],
			},
			sort: view.sort,
			primaryDisplay: 'city',
		},
	],
	[
		'views.update',
		{ ...V, columns: [{ name: 'state' }], filters: [], sort_by: 'city' },
		[view, orders, view],
		`PUT views/${VI}`,
		{
			id: VI,
			tableId: TA,
			name: 'Big',
			schema: { state: { visible: true, order: 0 } },
			query: { ...FILTER, groups: [] },
			sort: { field: 'city', order: 'ascending' },
			primaryDisplay: 'city',
		},
	],
	[
		'views.update',
		{ ...V, calculations: [{ name: 'most', type: 'max', column: 'amount' }] },
		[sums, orders, sums],
		`PUT views/${VI}`,
		{
			id: VI,
			tableId: TA,
			name: 'Big',
			type: 'calculation',
			schema: {
				city: { visible: true },
				most: { visible: true, calculationType: 'max', field: 'amount' },
			},
			query: { ...FILTER, groups: [] },
			primaryDisplay: 'city',
		},
	],
	['views.delete', V, [view, null], `DELETE views/${VI}`],
	['queries.search', W, [[query]], 'POST queries/search', {}],
	[
		'queries.read',
		{ ...Q, parameters: { city: 'Nice' }, page: 2, limit: 10 },
		[[query], [row]],
		`POST queries/${QU}`,
		{ parameters: { city: 'Nice' }, pagination: { page: 2, limit: 10 } },
	],
	[
		'queries.execute',
		Q,
		[[{ ...query, queryVerb: 'delete' }], [{ deleted: true }]],
		`POST queries/${QU}`,
		{ parameters: {} },
	],
	[
		'users.search',
		{ email: 'ana' },
		[[user]],
		'POST users/search',
		{ name: 'ana' },
	],
	['users.get', U, [user], `GET users/${US}`],
	[
		'users.create',
		{
			email: 'ana@example.org',
			password: 'made-up passphrase',
			first_name: 'Ana',
			last_name: 'Lee',
		},
		[user],
		'POST users',
		{
			email: 'ana@example.org',
			password: 'made-up passphrase',
			firstName: 'Ana',
			lastName: 'Lee',
			forceResetPassword: true,
			roles: {},
		},
	],
	[
		'users.update',
		{ ...U, last_name: 'Lee' },
		[user, user],
		`PUT users/${US}`,
		{ email: 'ana@example.org', lastName: 'Lee' },
	],
	[
		'users.setPassword',
		{ ...U, password: 'made-up passphrase', must_change_password: false },
		[user, user],
		`PUT users/${US}`,
		{
			email: 'ana@example.org',
			password: 'made-up passphrase',
			forceResetPassword: false,
		},
	],
	['users.delete', U, [user, user], `DELETE users/${US}`],
	[
		'roles.assign',
		{ user_ids: [US, 'us_2'], access: 'role', role_id: 'POWER', ...W },
		[
			[user, { ...user, _id: 'us_2', roles: { [LIVE.workspace_id]: 'POWER' } }],
			{ userIds: [US] },
		],
		'POST roles/assign',
		{ userIds: [US], role: { appId: W.workspace_id, roleId: 'POWER' } },
	],
	[
		'roles.assign',
		{ user_ids: [US], access: 'global_admin' },
		[[user], { userIds: [US] }],
		'POST roles/assign',
		{ userIds: [US], admin: true },
	],
	[
		'roles.unassign',
		{ user_ids: [US], access: 'workspace_builder', ...W },
		[[user], { userIds: [US] }],
		'POST roles/unassign',
		{ userIds: [US], appBuilder: { appId: W.workspace_id } },
	],
	[
		'roles.unassign',
		{ user_ids: [US], access: 'role', role_id: 'BASIC', ...W },
		[[user], { userIds: [US] }],
		'POST roles/unassign',
		{ userIds: [US], role: { appId: W.workspace_id, roleId: 'BASIC' } },
	],
	[
		'roles.assign',
		{ user_ids: [US], access: 'global_builder' },
		[[user], { userIds: [US] }],
		'POST roles/assign',
		{ userIds: [US], builder: true },
	],
];
test('every operation is in the table of requests, or has a test of its own', () => {
	const tested = new Set(wants.map(([id]) => id));
	expect(Object.keys(table).filter((id) => !tested.has(id as Id))).toEqual([
		'server.getMetrics',
	]);
});
test.each(wants)(
	'%s %j sends what the server wants',
	async (id, args, looks, request, ...body) => {
		expect(inputs[id].safeParse(args)).toMatchObject({ success: true });
		replies = looks.map(replyOf);
		await send(options, id, args);
		expect(last()).toBe(request);
		expect([calls.at(-1)?.body]).toEqual(body.length ? body : [undefined]);
		// The header names the workspace of rows and tables, and must not come where the path names one.
		const inHeader = !/^(workspaces|users|roles)/.test(id);
		for (const { headers, url } of calls) {
			expect(headers['x-budibase-api-key']).toBe('fixture-key');
			expect(headers['x-budibase-app-id']).toBe(
				inHeader ? args.workspace_id : undefined,
			);
			expect(url).not.toContain('?');
		}
	},
);

const CHANGES = wants.filter(
	([id, , looks]) => table[id].riskLevel !== 'read' && looks.length > 1,
);
test('there are changes that look first', () => {
	expect(CHANGES.length).toBeGreaterThan(20);
});
test.each(CHANGES)(
	'%s %j changes nothing when the first look gives something else',
	async (id, args) => {
		for (const look of [
			{},
			{ _id: 'other', id: 'other', name: 'x', schema: {} },
			'done',
			['x'],
		]) {
			calls = [];
			replies = [json({ data: look })];
			expect((await failure(send(options, id, args))).message).toMatch(
				/nothing was|was not run|could not be read|no prepared|No reply|no answer/,
			);
			expect(
				calls.filter(
					({ method, url }) => method !== 'GET' && !url.endsWith('/search'),
				),
			).toHaveLength(0);
		}
		calls = [];
		replies = [json({ message: 'x' }, 500)];
		await failure(send(options, id, args));
		expect(calls).toHaveLength(1);
	},
);

const other = { ...query, queryVerb: 'read', parameters: [] };
test.each<[string, Id, Args, unknown[], string]>([
	[
		'a column that is not there',
		'rows.create',
		{ ...T, values: { town: 'x' } },
		[orders],
		'no column town',
	],
	[
		'a name every object has',
		'rows.create',
		{ ...T, values: { constructor: 'x' } },
		[orders],
		'no column constructor',
	],
	[
		'a number that Budibase gives',
		'rows.create',
		{ ...T, values: { nr: 1 } },
		[orders],
		'fills the column nr',
	],
	[
		'a value for a formula',
		'rows.update',
		{ ...R, values: { label: 'x' } },
		[orders],
		'fills the column label',
	],
	[
		'a file',
		'rows.create',
		{ ...T, values: { photo: { url: 'x' } } },
		[orders],
		'takes no files',
	],
	[
		'a row of another table',
		'rows.delete',
		{ ...R, row_id: `ro_ta_other_${HEX}` },
		[],
		'another table',
	],
	[
		'a row that is gone from the connected database',
		'rows.delete',
		{ ...X, row_id: '%5B7%5D' },
		[null],
		'no such row',
	],
	[
		'a column that is there already',
		'tables.update',
		{ ...T, add_columns: [{ name: 'City', type: 'string' }] },
		[orders],
		'already',
	],
	[
		'a main column that is not there',
		'tables.update',
		{ ...T, primary_display: 'town' },
		[orders],
		'no column town',
	],
	[
		'options for a text',
		'tables.updateColumn',
		{ ...T, column: 'city', options: ['x'] },
		[orders],
		'Only columns',
	],
	[
		'a relation that is required',
		'tables.updateColumn',
		{ ...T, column: 'customer', required: true },
		[orders],
		'cannot be required',
	],
	[
		'a new name for a relation',
		'tables.renameColumn',
		{ ...T, column: 'customer', new_name: 'x' },
		[orders],
		'cannot be renamed',
	],
	[
		'a name in use',
		'tables.renameColumn',
		{ ...T, column: 'city', new_name: 'Amount' },
		[orders],
		'already',
	],
	[
		'every column at once',
		'tables.deleteColumns',
		{ ...T, columns: Object.keys(schema) },
		[orders],
		'all columns',
	],
	[
		'a column a view filters by',
		'tables.renameColumn',
		{ ...T, column: 'city', new_name: 'town' },
		[orders, [view]],
		'Big (view_',
	],
	[
		'a column a view sorts by',
		'tables.deleteColumns',
		{ ...T, columns: ['amount'] },
		[orders, [view]],
		'Big (view_',
	],
	[
		'a column a view calculates with',
		'tables.deleteColumns',
		{ ...T, columns: ['amount'] },
		[orders, [sums]],
		'Big (view_',
	],
	[
		'a relation that a view of the other table filters by',
		'tables.deleteColumns',
		{ ...T, columns: ['customer'] },
		[
			orders,
			[
				{
					id: `view_ta_customers_${HEX}`,
					name: 'Buyers',
					schema: {},
					query: { $and: { conditions: [{ notEmpty: { orders: null } }] } },
				},
			],
		],
		'Buyers (view_',
	],
	[
		'a table that a view of another table filters by',
		'tables.delete',
		T,
		[
			orders,
			[
				view,
				{
					id: `view_ta_customers_${HEX}`,
					name: 'Buyers',
					schema: {},
					query: { $and: { conditions: [{ notEmpty: { orders: null } }] } },
				},
			],
		],
		'calculate with it: Buyers (view_',
	],
	[
		'a view in the place of another',
		'views.create',
		{ ...T, name: 'Big', columns: [{ name: 'city' }] },
		[orders, [view]],
		'already',
	],
	[
		'the name of another view',
		'views.update',
		{ ...V, name: 'Other' },
		[
			view,
			orders,
			[{ ...view, name: 'Other', id: `view_${TA}_${'0'.repeat(32)}` }],
		],
		'already',
	],
	[
		'a filter on a column that is not there',
		'views.create',
		{
			...T,
			name: 'x',
			columns: [{ name: 'city' }],
			filters: [{ column: 'town', operator: 'empty' }],
		},
		[orders],
		'no column town',
	],
	[
		'a result with the name of a column',
		'views.create',
		{
			...T,
			name: 'x',
			columns: [{ name: 'city' }],
			calculations: [{ name: 'city', type: 'sum', column: 'amount' }],
		},
		[orders],
		'twice',
	],
	[
		'a calculation in a plain view',
		'views.update',
		{ ...V, calculations: [{ name: 'x', type: 'sum', column: 'amount' }] },
		[view],
		'does not calculate',
	],
	[
		'filters it cannot send back',
		'views.update',
		{ ...V, name: 'x' },
		[
			{
				...view,
				query: {
					$and: {
						conditions: [
							{ $and: { conditions: [{ range: { amount: { low: 1 } } }] } },
						],
					},
				},
			},
			orders,
			[],
		],
		'Give filters',
	],
	[
		'several values that a view cannot leave out',
		'views.update',
		{
			...V,
			match: 'any',
			filters: [
				{ column: 'state', operator: 'has_none', value: ['new', 'paid'] },
			],
		},
		[view, orders],
		'takes one value',
	],
	['a query that is not there', 'queries.execute', Q, [[]], 'no such query'],
	[
		'a parameter that is not there',
		'queries.execute',
		{ ...Q, parameters: { town: 'x' } },
		[[query]],
		'It has: city',
	],
	[
		'a role somebody does not have',
		'roles.unassign',
		{ user_ids: [US], access: 'role', role_id: 'ADMIN', ...W },
		[[user]],
		'does not have this',
	],
	[
		'rights somebody does not have',
		'roles.unassign',
		{ user_ids: [US], access: 'global_admin' },
		[[user]],
		'does not have this',
	],
	[
		'a user who is not there',
		'roles.assign',
		{ user_ids: [US, 'us_none'], access: 'global_admin' },
		[[user]],
		'no user us_none',
	],
	[
		'a value that is not shown',
		'rows.create',
		{ ...T, values: { city: '[hidden]' } },
		[],
		'does not show',
	],
])('changes nothing for %s', async (_, id, args, looks, words) => {
	replies = looks.map(replyOf);
	await expect(send(options, id, args)).rejects.toThrow(words);
	expect(calls).toHaveLength(looks.length);
	expect(
		calls.filter(
			({ method, url }) => method !== 'GET' && !url.endsWith('/search'),
		),
	).toHaveLength(0);
});

test.each([
	['a query that changes data', { ...other, queryVerb: 'update' }],
	[
		'SQL that changes data behind a query that says it reads',
		{
			...other,
			fields: {
				sql: 'WITH x AS (DELETE FROM orders RETURNING *) SELECT * FROM x',
			},
		},
	],
	[
		'an update of documents behind a query that says it reads',
		{
			...other,
			fields: { json: '{}', extra: { actionType: 'findOneAndUpdate' } },
		},
	],
	[
		'SQL that hides a change behind a comment in a text',
		{ ...other, fields: { sql: "select '--'; delete from orders" } },
	],
	[
		'SQL that hides a change behind an escaped quote',
		{ ...other, fields: { sql: "select '\\'; delete from orders --'" } },
	],
	[
		'a comment that MySQL runs',
		{ ...other, fields: { sql: 'select 1 /*! into outfile "x" */' } },
	],
	[
		'a function that changes something',
		{ ...other, fields: { sql: "select setval('orders_id', 1)" } },
	],
	['a query without a kind', { ...other, queryVerb: undefined }],
])('does not run %s as a read', async (_, found) => {
	replies = [replyOf([found])];
	await expect(send(options, 'queries.read', Q)).rejects.toThrow(
		'may change something',
	);
	expect(calls).toHaveLength(1);
});

test.each([
	'select id, updated_at from orders where created_at > now()',
	"SELECT * FROM orders WHERE city = 'Lyon' -- the shop in Lyon",
])('runs %j as a read', async (sql) => {
	replies = [
		replyOf([{ ...other, fields: { sql } }]),
		json({
			data: [row],
			pagination: { cursor: 'x' },
			extra: { headers: { cookie: 'x' } },
		}),
	];
	expect(await send(options, 'queries.read', Q)).toEqual({
		data: [row],
		pagination: { cursor: 'x' },
	});
});

test('hides what is called a password or token in a saved query', async () => {
	replies = [
		replyOf([
			{
				...query,
				parameters: [
					{ name: 'api_token', default: 'secret1' },
					{ name: 'city', default: 'Lyon' },
				],
				fields: {
					path: 'https://kim:secret2@example.org/orders',
					queryString: 'api_key=secret3&city=Lyon&token={{ x }}',
					requestBody:
						'{"password":"secret4","city":"Lyon","list":[{"name":"client_secret","value":"secret5"}]}',
					sql: "select * from login('x') where password = 'secret 6' and city = 'Lyon'",
					doubled: `where password = 'my''secret 10' and token = "my""secret 11" and note = 'x'`,
					cut: "where password = 'secret 12",
					wide: `where password =${' '.repeat(40)}'secret 13'`,
					json: '{ "token": "secret7", "city": {{ city }} }',
					authorization: 'secret8',
					note: 'Bearer secret9.abc',
				},
			},
		]),
	];
	const found = JSON.stringify(await send(options, 'queries.search', W));
	expect(found).not.toMatch(/secret ?\d/);
	expect(found.match(/Lyon/g)).toHaveLength(4);
	expect(found.match(/\[hidden\]/g)?.length).toBeGreaterThanOrEqual(10);
});

test.each<[string, Args, unknown]>([
	['equal', { value: 'Lyon' }, { equal: { c: 'Lyon' } }],
	['equal', { value: false }, { equal: { c: false } }],
	['not_equal', { value: 0 }, { notEqual: { c: 0 } }],
	['starts_with', { value: 'L' }, { string: { c: 'L' } }],
	['contains_text', { value: 'yo' }, { fuzzy: { c: 'yo' } }],
	['one_of', { value: ['a'] }, { oneOf: { c: ['a'] } }],
	['not_one_of', { value: ['a'] }, { notOneOf: { c: ['a'] } }],
	['has_all', { value: ['a', 'b'] }, { contains: { c: ['a', 'b'] } }],
	['has_any', { value: ['a', 'b'] }, { containsAny: { c: ['a', 'b'] } }],
	[
		'has_none',
		{ value: ['a', 'b'] },
		{
			$and: {
				conditions: [
					{ notContains: { c: ['a'] } },
					{ notContains: { c: ['b'] } },
				],
			},
		},
	],
	['between', { from: 0, to: 5 }, { range: { c: { low: 0, high: 5 } } }],
	['between', { to: '2026-12-01' }, { range: { c: { high: '2026-12-01' } } }],
	['empty', {}, { empty: { c: null } }],
	['not_empty', {}, { notEmpty: { c: null } }],
])('sends the filter %s %j', async (operator, rest, condition) => {
	const args = {
		...T,
		filters: [{ column: 'c', operator, ...rest }],
		match: 'any',
	};
	expect(inputs['rows.search'].safeParse(args)).toMatchObject({
		success: true,
	});
	replies = [json({ data: [row], hasNextPage: true, bookmark: 100 })];
	expect(await send(options, 'rows.search', args)).toEqual({
		rows: [row],
		hasNextPage: true,
		bookmark: 100,
	});
	expect(calls[0]?.body).toMatchObject({
		query: { $or: { conditions: [condition] } },
	});
});

test('shows tables, views and counts in a short form', async () => {
	replies = [
		replyOf(orders),
		replyOf(sums),
		new Response(
			'# HELP users The number of users.\n# TYPE users gauge\nusers 3\nrows_limit 9007199254740991\nodd NaN\n',
		),
		new Response('<html>'),
	];
	expect(await send(options, 'tables.get', T)).toMatchObject({
		connected_database: false,
		columns: [
			{ name: 'city', type: 'string', required: true },
			{ name: 'amount' },
			{ options: ['new', 'paid'] },
			{ automatic: true },
			{ formula: '{{ city }}' },
			{ name: 'photo' },
			{ to_table: 'ta_customers', to_column: 'orders', relation: 'to_one' },
		],
	});
	expect(await send(options, 'views.get', V)).toMatchObject({
		table_id: TA,
		columns: [{ name: 'city' }],
		calculations: [{ name: 'total', type: 'sum', column: 'amount' }],
	});
	expect(await send(options, 'server.getMetrics', {})).toEqual({
		metrics: [
			{ name: 'users', value: 3, description: 'The number of users.' },
			{ name: 'rows_limit', unlimited: true },
		],
	});
	await expect(send(options, 'server.getMetrics', {})).rejects.toThrow(
		'could not be read',
	);
});

test.each<[number, unknown, number, string]>([
	[
		403,
		{
			message: "Invalid API key - may need re-generated, or user doesn't exist",
		},
		401,
		'the API key was not accepted',
	],
	[401, { message: 'No user info found' }, 401, 'the API key was not accepted'],
	[500, { message: "Usage limit exceeded: 'apps'" }, 402, 'the licence'],
	[
		500,
		{ message: 'Unable to assign roles - license required.' },
		402,
		'a paid licence',
	],
	[500, { message: 'No view found' }, 404, 'no such view'],
	[
		500,
		{ status: 500, validationErrors: { amount: ['private'] } },
		422,
		'Check amount.',
	],
	[
		500,
		{ message: 'Invalid number value "private"' },
		422,
		'does not fit the type',
	],
	[400, { message: '"body.name" is required' }, 400, 'Check body.name.'],
	[429, { message: 'private' }, 429, 'too many requests'],
	[500, { message: 'private' }, 500, 'Check the outcome before retrying.'],
])('explains %i %j', async (status, body, meant, words) => {
	replies = [json(body, status)];
	const error = await failure(
		send(options, 'workspaces.create', { name: 'Shop' }),
	);
	expect(error).toMatchObject({ status: meant });
	expect(error.message).toContain(words);
	expect(error.message).not.toContain('private');
});

const WRITES = wants.filter(([id]) => table[id].riskLevel !== 'read');
test('there are changes whose reply is checked', () => {
	expect(WRITES.length).toBeGreaterThan(30);
});
test.each(WRITES)(
	'%s %j takes no odd reply as done',
	async (id, args, looks) => {
		for (const odd of [
			false,
			0,
			true,
			'Failed',
			[],
			{ status: 'rejected' },
			{ message: 'Not saved' },
			{ data: false },
			...(id === 'queries.execute'
				? []
				: [
						{ data: { status: 'FAILURE' } },
						{ data: { message: 'Not saved' } },
					]),
		]) {
			// What a query gives is up to the connected database or service.
			replies = [...looks.slice(0, -1).map(replyOf), json(odd)];
			await expect(send(options, id, args)).rejects.toThrow(
				'Check the outcome before retrying.',
			);
		}
	},
);

test('says when a connected database kept the row', async () => {
	replies = [
		replyOf({ ...row, _id: '%5B7%5D' }),
		replyOf({ _id: '', tableId: X.table_id }),
	];
	await expect(
		send(options, 'rows.delete', { ...X, row_id: '%5B7%5D' }),
	).rejects.toThrow('Check the outcome before retrying.');
});

test('gives a right only to users who do not have it', async () => {
	replies = [replyOf([user])];
	expect(
		await send(options, 'roles.assign', {
			user_ids: [US],
			access: 'workspace_builder',
			...W,
		}),
	).toEqual({ user_ids: [], changed: false });
	expect(calls).toHaveLength(1);
});

test('says when a change went through but its reply cannot be read', async () => {
	for (const body of ['<html></html>', '{"data":']) {
		replies = [replyOf(orders), replyOf([]), new Response(body)];
		await expect(send(options, 'tables.delete', T)).rejects.toThrow(
			'Check the outcome before retrying.',
		);
	}
});

test.each<[string, Id, Args]>([
	[
		'the live workspace as one to change',
		'tables.create',
		{ ...LIVE, name: 'x', columns: [{ name: 'a', type: 'string' }] },
	],
	['the live workspace as one to delete', 'workspaces.delete', LIVE],
	['the table of the users', 'tables.delete', { ...W, table_id: 'ta_users' }],
	[
		'a table of a connected database',
		'tables.delete',
		{ ...W, table_id: `${DS}__orders` },
	],
	[
		'a row of the users',
		'rows.delete',
		{ ...W, table_id: 'ta_users', row_id: `ro_ta_users_${US}` },
	],
	['an id with a slash', 'rows.get', { ...T, row_id: 'ro_a/../b' }],
	[
		'another row in the values',
		'rows.create',
		{ ...T, values: { _id: RO, city: 'x' } },
	],
	['no values', 'rows.update', { ...R, values: {} }],
	[
		'an empty value',
		'rows.search',
		{ ...T, filters: [{ column: 'city', operator: 'equal', value: '' }] },
	],
	['no filters', 'rows.search', { ...T, filters: [] }],
	[
		'a filter without its value',
		'rows.search',
		{ ...T, filters: [{ column: 'city', operator: 'equal' }] },
	],
	[
		'an empty list',
		'rows.search',
		{ ...T, filters: [{ column: 'city', operator: 'one_of', value: [] }] },
	],
	[
		'one value for a list',
		'rows.search',
		{ ...T, filters: [{ column: 'city', operator: 'one_of', value: 'a' }] },
	],
	[
		'between without an end',
		'rows.search',
		{ ...T, filters: [{ column: 'city', operator: 'between' }] },
	],
	['a limit of 0', 'rows.search', { ...T, limit: 0 }],
	[
		'between in a view',
		'views.create',
		{
			...T,
			name: 'x',
			columns: [{ name: 'city' }],
			filters: [{ column: 'amount', operator: 'between', from: 1 }],
		},
	],
	[
		'an order without a column',
		'rows.search',
		{ ...T, sort_order: 'descending' },
	],
	[
		'options for a text',
		'tables.create',
		{
			...W,
			name: 'x',
			columns: [{ name: 'a', type: 'string', options: ['b'] }],
		},
	],
	[
		'a relation without its table',
		'tables.create',
		{ ...W, name: 'x', columns: [{ name: 'a', type: 'link' }] },
	],
	['nothing to change', 'tables.update', T],
	[
		'a role without its workspace',
		'roles.assign',
		{ user_ids: [US], access: 'role', role_id: 'BASIC' },
	],
	[
		'a workspace for rights that count for all',
		'roles.assign',
		{ user_ids: [US], access: 'global_admin', ...W },
	],
	['a name with other signs', 'workspaces.create', { name: 'a-b' }],
])('refuses %s', (_, id, args) => {
	expect(inputs[id].safeParse(args)).toMatchObject({ success: false });
});

const PEOPLE = 'ta_5b1649e42a5b41dea4ef7742a36a7a70';
const MIKE = `ro_${PEOPLE}_e6dc7e38cf1343b2b56760265201cda4`;
const people = {
	_id: PEOPLE,
	name: 'People',
	schema: {
		name: { type: 'string', name: 'name' },
		age: { type: 'number', name: 'age' },
		relationship: {
			type: 'link',
			name: 'relationship',
			tableId: 'ta_...',
			fieldName: 'relatedColumn',
			relationshipType: 'many-to-many',
		},
	},
};
// Requests from the API description and the API tests of Budibase 4.6.0, with the names of fields
// used here. The example of a view also has a range, which this plugin does not take there.
const examples: [Id, Args, unknown[], string, unknown?][] = [
	[
		'rows.create',
		{
			...W,
			table_id: PEOPLE,
			values: { name: 'Mike', age: 30, relationship: [MIKE] },
		},
		[people, { _id: MIKE }],
		`POST tables/${PEOPLE}/rows`,
		{ name: 'Mike', age: 30, relationship: [MIKE] },
	],
	[
		'rows.create',
		{ ...W, table_id: PEOPLE, values: { name: 'test row' } },
		[people, { _id: MIKE }],
		`POST tables/${PEOPLE}/rows`,
		{ name: 'test row' },
	],
	[
		'rows.update',
		{
			...W,
			table_id: PEOPLE,
			row_id: MIKE,
			values: { name: 'test row updated' },
		},
		[people, { _id: MIKE }, { _id: MIKE }],
		`PUT tables/${PEOPLE}/rows/${MIKE}`,
		{ name: 'test row updated' },
	],
	[
		'rows.get',
		{ ...W, table_id: PEOPLE, row_id: MIKE },
		[{ _id: MIKE }],
		`GET tables/${PEOPLE}/rows/${MIKE}`,
	],
	[
		'rows.delete',
		{ ...W, table_id: PEOPLE, row_id: MIKE },
		[{ _id: MIKE }, { _id: MIKE }],
		`DELETE tables/${PEOPLE}/rows/${MIKE}`,
	],
	[
		'tables.create',
		{
			...W,
			name: 'table name',
			primary_display: 'column1',
			columns: [{ name: 'column1', type: 'string' }],
		},
		[people],
		'POST tables',
		{
			name: 'table name',
			primaryDisplay: 'column1',
			schema: {
				column1: {
					type: 'string',
					name: 'column1',
					constraints: { type: 'string' },
				},
			},
		},
	],
	[
		'tables.update',
		{ ...W, table_id: PEOPLE, name: 'new name' },
		[people, [], people],
		`PUT tables/${PEOPLE}`,
		{ name: 'new name', schema: people.schema, views: {} },
	],
	[
		'views.create',
		{
			...W,
			table_id: PEOPLE,
			name: 'peopleView',
			columns: [
				{ name: 'name', width: 300 },
				{ name: 'age', read_only: true, width: 200 },
			],
			filters: [{ column: 'name', operator: 'starts_with', value: 'John' }],
			match: 'any',
			primary_display: 'name',
		},
		[people, [], view],
		'POST views',
		{
			name: 'peopleView',
			tableId: PEOPLE,
			schema: {
				name: { visible: true, order: 0, width: 300 },
				age: { visible: true, readonly: true, order: 1, width: 200 },
			},
			query: {
				logicalOperator: 'all',
				onEmptyFilter: 'all',
				groups: [
					{
						logicalOperator: 'any',
						filters: [{ operator: 'string', field: 'name', value: 'John' }],
					},
				],
			},
			primaryDisplay: 'name',
		},
	],
	[
		'workspaces.create',
		{ name: 'App name', url: '/url' },
		[workspace],
		'POST workspaces',
		{ name: 'App name', url: '/url' },
	],
	[
		'queries.search',
		{ ...W, name: 'Help' },
		[[query]],
		'POST queries/search',
		{ name: 'Help' },
	],
];
test('there are requests from the vendor to check', () => {
	expect(examples.length).toBeGreaterThan(8);
});
test.each(examples)(
	'%s %j sends the request of the vendor',
	async (id, request, looks, line, ...body) => {
		expect(inputs[id].safeParse(request)).toMatchObject({
			success: true,
			data: request,
		});
		replies = looks.map(replyOf);
		await send(options, id, request);
		expect(last()).toBe(line);
		expect([calls.at(-1)?.body]).toEqual(body.length ? body : [undefined]);
	},
);

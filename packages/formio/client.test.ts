import { createCorsair } from 'corsair/core';
import { send, server } from './client';
import { formio } from './index';

const origin = 'https://forms.example.org';
const options = JSON.stringify({ baseUrl: origin, key: 'long-key' });
// Mock replies have different shapes, so no single stricter body type fits them all.
const json = (body: unknown, status = 200) => Response.json(body, { status });
const text = (body: string, status: number) => new Response(body, { status });
const formId = '6b2e05fb0dc20655197b1bb8';
const submissionId = '6b2e05fb0dc20655197b1bca';
const actionId = '6b2e05fb0dc20655197b1bee';

// As Form.io 4.6 gave them, cut to the parts that are read.
const form = {
	_id: formId,
	machineName: 'contact',
	components: [
		{ type: 'textfield', key: 'name' },
		{
			type: 'panel',
			key: 'more',
			components: [{ type: 'number', key: 'age' }],
		},
		{
			type: 'columns',
			key: 'cols',
			columns: [{ components: [{ type: 'textfield', key: 'left' }] }],
		},
		{
			type: 'table',
			key: 'tab',
			rows: [[{ components: [{ type: 'textfield', key: 'cell' }] }]],
		},
		{
			type: 'container',
			key: 'address',
			components: [{ type: 'textfield', key: 'city' }],
		},
		{
			type: 'datagrid',
			key: 'items',
			components: [{ type: 'number', key: 'count' }],
		},
		{
			type: 'datamap',
			key: 'map',
			valueComponent: { type: 'textfield', key: 'value' },
		},
		{ type: 'textfield', key: 'user.first' },
	],
};
const accounts = {
	...form,
	components: [
		{ type: 'email', key: 'email' },
		{
			type: 'container',
			key: 'login',
			components: [{ type: 'password', key: 'password' }],
		},
	],
};
const store = {
	title: 'Save',
	name: 'save',
	form: 'contact',
	handler: ['before'],
	method: ['create', 'update'],
};
const mail = {
	title: 'Mail',
	name: 'email',
	form: 'contact',
	method: ['create'],
};
const copy = { ...store, settings: { resource: 'user' } };
const hook = {
	title: 'Hook',
	name: 'webhook',
	form: 'contact',
	method: ['create'],
	settings: {
		url: 'https://hooks.example.org/T1/token?k=1',
		password: 'hook-secret',
		headers: [{ header: 'Authorization', value: 'hook-secret' }],
	},
};
const row = { _id: submissionId, form: formId, data: { name: 'Ana' } };

let replies: Record<string, Response | Response[]> = {};
let calls: { at: string; init: RequestInit }[] = [];
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	calls = [];
	replies = {};
	mock.mockReset().mockImplementation(async (url, init) => {
		const at = `${init?.method} ${String(url).replace(origin, '')}`;
		calls.push({ at, init: init ?? {} });
		if (at === 'GET /role' && !replies[at]) return json([]);
		const reply = replies[at];
		if (!reply) throw new Error(`offline ${at}`);
		return Array.isArray(reply) ? (reply.shift() as Response) : reply;
	});
});
afterAll(() => {
	mock.mockRestore();
});
const seen = () => calls.map(({ at }) => at);
const body = (at: string) =>
	JSON.parse(String(calls.find((call) => call.at === at)?.init.body));
const F = `/form/${formId}`;
const S = `${F}/submission`;

test.each([
	['forms.example.org', origin],
	[`${origin}/`, origin],
	[`${origin}/myproject/`, `${origin}/myproject`],
	['http://127.0.0.1:3001', 'http://127.0.0.1:3001'],
])('takes the address %s', (raw, address) => {
	expect(server(raw)).toBe(address);
});

test.each([
	'http://forms.example.org',
	'https://a:b@example.org',
	'https://example.org\\@evil.example',
	'ftp://example.org',
	'https://',
])('refuses the address %s', (raw) => {
	expect(() => server(raw)).toThrow('Invalid server URL');
});

test.each([
	['forms.list', {}],
	['forms.get', { formId }],
	['submissions.list', { formId }],
	['submissions.submit', { formId, data: {} }],
	['submissions.replaceMany', { formId, entries: [{ data: {} }] }],
	['submissions.deleteAll', { formId }],
	['access.get', {}],
] as const)(
	'%s asks nothing else with a key the server treats as a visitor',
	async (id, args) => {
		replies = { 'GET /role': text('Unauthorized', 401) };
		await expect(send(options, id, args)).rejects.toThrow(
			`Form.io ${id} failed (401): the API key was not accepted`,
		);
		expect(seen()).toEqual(['GET /role']);
	},
);

test('lists entries with filters and paging', async () => {
	const at = `GET ${S}?data.age__gte=18&data.name__regex=%2F%5Ea%2Fi&limit=5&skip=10&sort=-created`;
	replies = { [`GET ${F}`]: json(form), [at]: json([row]) };
	await expect(
		send(options, 'submissions.list', {
			formId,
			limit: 5,
			skip: 10,
			sort: '-created',
			filter: { 'data.age__gte': 18, 'data.name__regex': '/^a/i' },
		}),
	).resolves.toEqual([row]);
	expect(seen()).toEqual(['GET /role', `GET ${F}`, at]);
	expect(new Headers(calls[2]?.init.headers).get('x-token')).toBe('long-key');
});

test('a page past the end is empty', async () => {
	replies = { [`GET ${S}?skip=50`]: json([], 416) };
	await expect(
		send(options, 'submissions.list', { formId, skip: 50 }),
	).resolves.toEqual([]);
});

test.each([
	['submissions.list', { 'data.name__regex': '(((' }, 'is not a pattern'],
	['submissions.list', { 'data.name__regex': 'a/b' }, 'is not a pattern'],
	['submissions.list', { 'data.name__like': 'x' }, 'has an unknown ending'],
	['submissions.list', { 'data.name__exists': 'yes' }, 'takes true or false'],
	['submissions.list', { limit: 5 }, 'is not a field that can be searched'],
	[
		'submissions.export',
		{ name: 'Ana' },
		'is not a field that can be searched',
	],
	['forms.list', { 'data.name': 'Ana' }, 'is not a field that can be searched'],
] as const)(
	'%s refuses the filter %j, which the server would skip',
	async (id, filter, words) => {
		await expect(send(options, id, { formId, filter })).rejects.toThrow(words);
		expect(seen()).toEqual(['GET /role']);
	},
);

test('exports a file', async () => {
	replies = {
		[`GET ${F}`]: json(form),
		[`GET ${F}/export?data.age__gte=18&format=csv`]: new Response('"_id"\n', {
			headers: {
				'Content-Type': 'text/csv',
				'Content-Disposition': 'attachment; filename=export.csv',
			},
		}),
	};
	await expect(
		send(options, 'submissions.export', {
			formId,
			format: 'csv',
			filter: { 'data.age__gte': 18 },
		}),
	).resolves.toMatchObject({ filename: 'export.csv', text: '"_id"\n' });
});

test('checks values without saving them', async () => {
	const at = `POST ${S}?dryrun=1`;
	replies = { [at]: json({ data: { name: 'Ana' } }) };
	await expect(
		send(options, 'submissions.check', { formId, data: { name: 'Ana' } }),
	).resolves.toEqual({ data: { name: 'Ana' } });
	expect(body(at)).toEqual({ data: { name: 'Ana' } });
});

test('names the fields that break a rule', async () => {
	replies = {
		[`POST ${S}?dryrun=1`]: json(
			{
				name: 'ValidationError',
				details: [
					{
						message: 'Name is required',
						path: ['name'],
						context: { validator: 'required' },
					},
					{
						message: 'secret text',
						path: ['address', 'city'],
						context: { validator: 'maxLength', value: 'secret text' },
					},
				],
			},
			400,
		),
	};
	await expect(
		send(options, 'submissions.check', { formId, data: {} }),
	).rejects.toThrow(
		'Form.io submissions.check failed (400): the values do not fit the rules of the form. Check name:required, address.city:maxLength.',
	);
});

test('adds an entry after reading the form and its actions', async () => {
	replies = {
		[`GET ${F}`]: json(form),
		[`GET ${F}/action`]: json([store]),
		[`POST ${S}`]: json(row, 201),
	};
	const data = {
		name: 'Ana',
		age: 3,
		left: 'l',
		cell: 'c',
		address: { city: 'Rome' },
		items: [{ count: 1 }, {}],
		map: { any: 'x' },
		user: { first: 'A' },
	};
	await expect(
		send(options, 'submissions.create', { formId, data }),
	).resolves.toEqual(row);
	expect(body(`POST ${S}`)).toEqual({ data });
});

test('reads the actions from the export where the server refuses the key', async () => {
	replies = {
		[`GET ${F}`]: [json(form), json(form)],
		[`GET ${F}/action`]: text('Unauthorized', 401),
		'GET /export': json({
			actions: {
				'contact:save': store,
				'other:email': { ...mail, form: 'other' },
			},
		}),
		[`POST ${S}`]: json(row, 201),
	};
	await expect(
		send(options, 'submissions.create', { formId, data: { name: 'Ana' } }),
	).resolves.toEqual(row);
});

test('writes nothing when the actions can not be read', async () => {
	for (const reply of [{}, null, [null], ['email']]) {
		replies = { [`GET ${F}`]: json(form), [`GET ${F}/action`]: json(reply) };
		await expect(
			send(options, 'submissions.create', { formId, data: {} }),
		).rejects.toThrow('the actions could not be read');
	}
	for (const [held, actions] of [
		[{ _id: formId }, {}],
		[form, null],
		[form, []],
		[form, { 'contact:save': 'save' }],
		[form, { 'contact:email': { name: 'email' } }],
	]) {
		replies = {
			[`GET ${F}`]: [json(form), json(held)],
			[`GET ${F}/action`]: text('Unauthorized', 401),
			'GET /export': json({ actions }),
		};
		await expect(
			send(options, 'submissions.create', { formId, data: {} }),
		).rejects.toThrow('the actions could not be read');
	}
	expect(seen().some((at) => at.startsWith('POST'))).toBe(false);
});

test.each([
	[
		'submissions.create',
		form,
		mail,
		{ data: { name: 'Ana' } },
		'the form also runs email. Use submissions.submit',
	],
	[
		'submissions.create',
		form,
		copy,
		{ data: { name: 'Ana' } },
		'a copy into another resource',
	],
	[
		'submissions.createMany',
		form,
		mail,
		{ entries: [{ data: { name: 'Ana' } }] },
		'Use submissions.submit',
	],
	[
		'submissions.create',
		accounts,
		store,
		{ data: { email: 'a@example.org' } },
		'holds passwords. Use submissions.submit',
	],
	[
		'submissions.update',
		accounts,
		store,
		{ submissionId, data: { email: 'a@example.org' } },
		'holds passwords. Use submissions.replace',
	],
	[
		'submissions.update',
		form,
		{ ...mail, method: ['update'] },
		{ submissionId, data: { name: 'Ana' } },
		'Use submissions.replace',
	],
	[
		'submissions.create',
		form,
		store,
		{ data: { nmae: 'Ana' } },
		'has no field "nmae"',
	],
	[
		'submissions.create',
		form,
		store,
		{ data: { 'ana@example.org': 1 } },
		'has no field of a name that was given',
	],
	[
		'submissions.create',
		{
			components: [
				{
					type: 'datamap',
					key: 'map',
					valueComponent: { type: 'password', key: 'v' },
				},
			],
		},
		store,
		{ data: { map: {} } },
		'holds passwords. Use submissions.submit',
	],
	[
		'submissions.create',
		form,
		store,
		{ data: { city: 'Rome' } },
		'has no field "city"',
	],
	[
		'submissions.createMany',
		form,
		store,
		{ entries: [{ data: {} }, { data: { zip: 1 } }] },
		'has no field "zip"',
	],
	[
		'submissions.create',
		form,
		store,
		{ data: { address: { zip: 1 } } },
		'address has no field "zip". Its fields are city.',
	],
	[
		'submissions.create',
		form,
		store,
		{ data: { items: [{ count: 1 }, { cuont: 2 }] } },
		'items has no field "cuont"',
	],
] as const)(
	'%s refuses what an ordinary write should not do (%#)',
	async (id, held, action, args, words) => {
		replies = { [`GET ${F}`]: json(held), [`GET ${F}/action`]: json([action]) };
		await expect(send(options, id, { formId, ...args })).rejects.toThrow(words);
		expect(calls.every(({ init }) => init.method === 'GET')).toBe(true);
	},
);

test('changes only the values that are given', async () => {
	replies = {
		[`GET ${F}`]: json(form),
		[`GET ${F}/action`]: json([store, mail]),
		[`GET ${S}/${submissionId}`]: json(row),
		[`PATCH ${S}/${submissionId}`]: json(row),
	};
	await send(options, 'submissions.update', {
		formId,
		submissionId,
		data: { name: null, age: 4 },
	});
	expect(body(`PATCH ${S}/${submissionId}`)).toEqual([
		{ op: 'add', path: '/data/name', value: null },
		{ op: 'add', path: '/data/age', value: 4 },
	]);
});

test('keeps the values beside the one that changes in a container', async () => {
	// What is stored can be an entry, or no entry at all.
	const update = async (stored: unknown, data: object) => {
		calls = [];
		replies = {
			[`GET ${F}`]: json(form),
			[`GET ${F}/action`]: json([store]),
			[`GET ${S}/${submissionId}`]: json(stored),
			[`PATCH ${S}/${submissionId}`]: json(row),
		};
		await send(options, 'submissions.update', { formId, submissionId, data });
		return body(`PATCH ${S}/${submissionId}`);
	};
	const full = {
		...row,
		data: {
			address: { city: 'Oslo', zip: '1' },
			items: [{ count: 1 }, { count: 2 }],
		},
	};
	await expect(update(full, { address: { city: 'Rome' } })).resolves.toEqual([
		{ op: 'add', path: '/data/address/city', value: 'Rome' },
	]);
	// There is nothing to keep, and a step inside it would fail.
	for (const data of [{}, { address: null }])
		await expect(
			update({ ...row, data }, { address: { city: 'Rome' } }),
		).resolves.toEqual([
			{ op: 'add', path: '/data/address', value: { city: 'Rome' } },
		]);
	await expect(
		update(full, { address: null, items: [{ count: 3 }] }),
	).resolves.toEqual([
		{ op: 'add', path: '/data/address', value: null },
		{ op: 'add', path: '/data/items', value: [{ count: 3 }] },
	]);
	await expect(update({}, { address: null })).rejects.toThrow(
		'the entry could not be read. Nothing was changed',
	);
	expect(seen().some((at) => at.startsWith('PATCH'))).toBe(false);
});

const child = (more = {}) => ({
	...form,
	components: [
		{
			type: 'panel',
			key: 'p',
			components: [{ type: 'form', key: 'child', form: actionId, ...more }],
		},
		{ type: 'textfield', key: 'name' },
	],
});
test('an ordinary write leaves forms inside a form alone, whatever is given', async () => {
	const nested = [
		child(),
		child({ reference: true }),
		{
			...form,
			components: [
				{
					type: 'datamap',
					key: 'map',
					valueComponent: { type: 'form', key: 'child' },
				},
			],
		},
	];
	for (const held of nested)
		for (const [id, args, other] of [
			[
				'submissions.create',
				{ data: { child: { data: { email: 'x@example.org' } } } },
				'submissions.submit',
			],
			['submissions.create', { data: {} }, 'submissions.submit'],
			[
				'submissions.createMany',
				{ entries: [{ data: {} }] },
				'submissions.submit',
			],
			[
				'submissions.update',
				{ submissionId, data: { name: 'A' } },
				'submissions.replace',
			],
		] as const) {
			replies = {
				[`GET ${F}`]: json(held),
				[`GET ${F}/action`]: json([store]),
			};
			await expect(send(options, id, { formId, ...args })).rejects.toThrow(
				`this form holds another form, which gets an entry of its own and runs its own actions. Use ${other}.`,
			);
		}
	expect(calls.every(({ init }) => init.method === 'GET')).toBe(true);
	replies = {
		[`GET ${F}`]: json(child({ reference: false })),
		[`GET ${F}/action`]: json([store]),
		[`POST ${S}`]: json(row, 201),
	};
	await expect(
		send(options, 'submissions.create', {
			formId,
			data: { child: { data: {} } },
		}),
	).resolves.toEqual(row);
});

test('finds nothing by a name the form does not have, and says so', async () => {
	for (const id of ['submissions.list', 'submissions.export'] as const)
		for (const name of [
			'data.0.name__ne',
			'data.address.0.city',
			'data.nmae__ne',
			'data.address.zip',
			'data.items.0.cuont',
			'data.box.x.y__exists',
			'data.name.typo__ne',
			'data.address.city.typo__ne',
			'data.items.0.count.typo',
			'data.user.first.typo',
		]) {
			replies = {
				[`GET ${F}`]: json({
					...form,
					components: [
						...form.components,
						{ type: 'container', key: 'box', components: [] },
					],
				}),
			};
			await expect(
				send(options, id, { formId, filter: { [name]: 'false' } }),
			).rejects.toThrow('the form has no field');
		}
	for (const name of [
		'data.address.city',
		'data.items.0.count',
		'data.items.count',
		'data.map.any',
		'data.user.first',
		'metadata.x',
		'owner',
	]) {
		replies = { [`GET ${F}`]: json(form), [`GET ${S}?${name}=a`]: json([row]) };
		await expect(
			send(options, 'submissions.list', { formId, filter: { [name]: 'a' } }),
		).resolves.toEqual([row]);
	}
});

test('does not call a bulk change done when the server lost count', async () => {
	const entries = [{ data: { name: 'Ben' } }, { _id: submissionId, data: {} }];
	for (const failures of [
		[{ originalIndex: 1, error: 'E11000 duplicate key' }],
		[],
	]) {
		replies = {
			[`PUT ${F}/submissions`]: json(
				{
					upsertedCount: 0,
					modifiedCount: 0,
					upserted: [],
					modified: [],
					failures,
				},
				207,
			),
		};
		await expect(
			send(options, 'submissions.replaceMany', { formId, entries }),
		).rejects.toThrow('does not say which others were saved');
	}
});

const template = {
	title: 'Export',
	forms: { feedback: { title: 'Feedback' }, 'two/b': {} },
};
const saved = (name: string) => ({ ...store, form: name });
test('imports no form that would lose its entries unless that is said', async () => {
	for (const actions of [
		undefined,
		{},
		{ a: saved('feedback') },
		{ a: saved('feedback'), b: { ...mail, form: 'two/b' } },
		...[
			{ method: ['update'] },
			{ method: undefined },
			{ handler: ['after'] },
			{ handler: undefined },
			{ settings: { resource: 'user' } },
		].map((odd) => ({
			a: saved('feedback'),
			b: { ...saved('two/b'), ...odd },
		})),
	]) {
		await expect(
			send(options, 'project.import', { template: { ...template, actions } }),
		).rejects.toThrow(
			'two/b would no longer store entries, as actions has no Save Submission for it with create in method, before in handler and no resource in settings',
		);
		await expect(
			send(options, 'project.import', {
				template: { ...template, actions },
				withoutSaving: false,
			}),
		).rejects.toThrow('Nothing was changed');
	}
	expect(calls).toHaveLength(0);
	const whole = {
		...template,
		actions: { a: saved('feedback'), b: saved('two/b') },
	};
	for (const args of [{ template: whole }, { template, withoutSaving: true }]) {
		calls = [];
		replies = { 'POST /import': text('Ok', 200) };
		await expect(send(options, 'project.import', args)).resolves.toBe('Ok');
		expect(body('POST /import')).toEqual({ template: args.template });
	}
});

test('takes only the OK of the server for a deletion or an import', async () => {
	const done = [
		['forms.delete', { formId }, `DELETE ${F}`],
		['actions.delete', { formId, actionId }, `DELETE ${F}/action/${actionId}`],
		['roles.delete', { roleId: actionId }, `DELETE /role/${actionId}`],
		['project.import', { template: {} }, 'POST /import'],
	] as const;
	for (const [id, args, at] of done) {
		for (const said of ['OK', 'ok', 'Ok', '', '{}']) {
			replies = { [`GET ${F}`]: json(form), [at]: text(said, 200) };
			await expect(send(options, id, args)).resolves.toBe(said);
		}
		for (const said of [
			'false',
			'0',
			'"Failed"',
			'Failed',
			'{"status":"rejected"}',
			'<html>Sign in</html>',
		]) {
			replies = { [`GET ${F}`]: json(form), [at]: text(said, 200) };
			await expect(send(options, id, args)).rejects.toThrow(
				'did not say that it is done. Check the outcome before retrying.',
			);
		}
	}
});

test('sends many entries as a list and gives back what failed', async () => {
	const reply = {
		insertedCount: 1,
		successes: [{ submission: { _id: submissionId } }],
		failures: [{ originalIndex: 1, errors: [{ type: 'validator' }] }],
	};
	replies = {
		[`GET ${F}`]: json(form),
		[`GET ${F}/action`]: json([store]),
		[`POST ${F}/submissions`]: json(reply, 207),
		[`PUT ${F}/submissions`]: json({ modifiedCount: 1 }),
	};
	const entries = [{ data: { name: 'Ben' } }, { data: { age: 1 } }];
	await expect(
		send(options, 'submissions.createMany', { formId, entries }),
	).resolves.toEqual(reply);
	expect(body(`POST ${F}/submissions`)).toEqual(entries);
	await send(options, 'submissions.replaceMany', { formId, entries });
	expect(body(`PUT ${F}/submissions`)).toEqual(entries);
});

test('sends an entry with all its actions', async () => {
	replies = {
		[`POST ${S}`]: json(row, 201),
		[`PUT ${S}/${submissionId}`]: json(row),
	};
	await send(options, 'submissions.submit', {
		formId,
		data: { password: 'x' },
		owner: 'o',
	});
	expect(body(`POST ${S}`)).toEqual({ data: { password: 'x' }, owner: 'o' });
	await send(options, 'submissions.replace', {
		formId,
		submissionId,
		data: { name: 'B' },
	});
	expect(body(`PUT ${S}/${submissionId}`)).toEqual({ data: { name: 'B' } });
});

test.each([
	['forms.delete', { formId }, `GET ${F}`],
	['submissions.delete', { formId, submissionId }, `GET ${S}/${submissionId}`],
	['submissions.deleteAll', { formId }, `GET ${F}`],
] as const)('%s first looks for what it deletes', async (id, args, at) => {
	replies = {
		[at]: json({ status: 404, errors: ['Resource not found'] }, 404),
	};
	await expect(send(options, id, args)).rejects.toThrow(
		`Form.io ${id} failed (404)`,
	);
	expect(calls.every(({ init }) => init.method === 'GET')).toBe(true);
});

test('deletes', async () => {
	replies = {
		[`GET ${F}`]: [json(form), json(form)],
		[`DELETE ${F}`]: text('OK', 200),
		[`GET ${S}/${submissionId}`]: json(row),
		[`DELETE ${S}/${submissionId}`]: json({}),
		[`DELETE ${S}`]: json({}),
	};
	await expect(send(options, 'forms.delete', { formId })).resolves.toBe('OK');
	await expect(
		send(options, 'submissions.delete', { formId, submissionId }),
	).resolves.toEqual({});
	await expect(
		send(options, 'submissions.deleteAll', { formId }),
	).resolves.toEqual({});
	expect(new Headers(calls.at(-1)?.init.headers).get('x-delete-confirm')).toBe(
		formId,
	);
});

test('keeps the password and the address of a webhook to itself', async () => {
	const shown = {
		...hook,
		settings: {
			url: 'https://hooks.example.org/[set]',
			password: '[set]',
			headers: '[set]',
		},
	};
	const login = {
		name: 'login',
		settings: { username: 'email', password: 'password' },
	};
	replies = {
		[`GET ${F}/action`]: json([hook, login]),
		[`GET ${F}/actions/webhook`]: json({ name: 'webhook' }),
		[`POST ${F}/action`]: json(hook, 201),
		[`PUT ${F}/action/${actionId}`]: json(hook),
		'GET /export': json({
			title: 'Export',
			actions: { 'contact:webhook': hook },
		}),
	};
	await expect(send(options, 'actions.list', { formId })).resolves.toEqual([
		shown,
		login,
	]);
	const settings = hook.settings;
	await expect(
		send(options, 'actions.create', {
			formId,
			name: 'webhook',
			title: 'Hook',
			handler: ['after'],
			method: ['create'],
			settings,
		}),
	).resolves.toEqual(shown);
	expect(body(`POST ${F}/action`).settings).toEqual(settings);
	await expect(
		send(options, 'actions.update', { formId, actionId, title: 'Hook' }),
	).resolves.toEqual(shown);
	expect(body(`PUT ${F}/action/${actionId}`)).toEqual({ title: 'Hook' });
	await expect(send(options, 'project.export', {})).resolves.toEqual({
		title: 'Export',
		actions: { 'contact:webhook': shown },
	});
	calls = [];
	for (const [id, args] of [
		['actions.create', { formId, name: 'webhook', settings: shown.settings }],
		['actions.update', { formId, actionId, settings: shown.settings }],
		[
			'actions.update',
			{
				formId,
				actionId,
				settings: { url: 'https://hooks.example.org', password: '[set]' },
			},
		],
		...[
			'https://hooks.example.org/%5Bset%5D',
			'https://hooks.example.org/%255bset%255d?a=1',
			'https://hooks.example.org/a?k=[set]',
		].map(
			(url) =>
				['actions.update', { formId, actionId, settings: { url } }] as const,
		),
		[
			'actions.update',
			{
				formId,
				actionId,
				settings: {
					url: 'https://hooks.example.org',
					headers: [{ header: 'a', value: '[set]' }],
				},
			},
		],
		[
			'project.import',
			{ template: { title: 'Export', actions: { 'contact:webhook': shown } } },
		],
	] as const)
		await expect(send(options, id, args)).rejects.toThrow(
			'give the real address, headers and password of the webhook',
		);
	expect(calls.every(({ init }) => init.method === 'GET')).toBe(true);
});

test('takes the text [set] anywhere else', async () => {
	replies = {
		[`PUT ${F}/action/${actionId}`]: json(mail),
		'POST /import': text('Ok', 200),
	};
	await send(options, 'actions.update', {
		formId,
		actionId,
		settings: { message: 'Status: [set]' },
	});
	await send(options, 'project.import', {
		template: { actions: { 'contact:email': { ...mail, title: '[set]' } } },
	});
	expect(calls).toHaveLength(2);
});

test('checks names with a dot together with the container they are in', async () => {
	const zip = { type: 'textfield', key: 'address.zip' };
	const address = {
		type: 'container',
		key: 'address',
		components: [{ type: 'textfield', key: 'city' }],
	};
	for (const components of [
		[zip, address],
		[address, zip],
	]) {
		const start = () => ({
			[`GET ${F}`]: json({ ...form, components }),
			[`GET ${F}/action`]: json([store]),
			[`POST ${S}`]: json(row, 201),
		});
		replies = start();
		await expect(
			send(options, 'submissions.create', {
				formId,
				data: { address: { city: 'Rome', zip: '1' } },
			}),
		).resolves.toEqual(row);
		replies = start();
		await expect(
			send(options, 'submissions.create', {
				formId,
				data: { address: { ctiy: 'Rome' } },
			}),
		).rejects.toThrow('address has no field "ctiy"');
	}
});

test.each([
	['https://hooks.example.org', 'https://hooks.example.org'],
	['https://ana:pw@hooks.example.org/a', '/[set]'],
	['https://hooks.example.org?key=1', 'https://hooks.example.org/[set]'],
	['{{ data.hook }}', '/[set]'],
])('shows the webhook address %s as %s', async (url, shown) => {
	replies = {
		[`GET ${F}/action`]: json([{ name: 'webhook', settings: { url } }]),
	};
	await expect(send(options, 'actions.list', { formId })).resolves.toEqual([
		{ name: 'webhook', settings: { url: shown } },
	]);
});

test('an export keeps no actions as they are, and is refused when they are odd', async () => {
	replies = { 'GET /export': json({ title: 'Export' }) };
	await expect(send(options, 'project.export', {})).resolves.toEqual({
		title: 'Export',
	});
	replies = { 'GET /export': json({ title: 'Export', actions: 'x' }) };
	await expect(send(options, 'project.export', {})).rejects.toThrow(
		'the actions could not be read',
	);
});

test('finds empty values', async () => {
	const at = `GET ${S}?data.name=&data.age__ne=`;
	replies = { [`GET ${F}`]: json(form), [at]: json([row]) };
	await expect(
		send(options, 'submissions.list', {
			formId,
			filter: { 'data.name': '', 'data.age__ne': '' },
		}),
	).resolves.toEqual([row]);
	for (const end of ['regex', 'in', 'gt', 'exists'])
		await expect(
			send(options, 'submissions.list', {
				formId,
				filter: { [`data.name__${end}`]: '' },
			}),
		).rejects.toThrow('needs a value');
});

test('refuses a kind of action the server does not have', async () => {
	replies = { [`GET ${F}/actions/webhok`]: text('Action not found', 400) };
	await expect(
		send(options, 'actions.create', { formId, name: 'webhok' }),
	).rejects.toThrow('(400)');
	expect(seen().some((at) => at.startsWith('POST'))).toBe(false);
});

test('creates a token for exact paths', async () => {
	replies = { 'GET /token': json({ token: 't' }) };
	await expect(
		send(options, 'tokens.create', {
			allow: [
				{ method: 'GET', path: F },
				{ method: 'POST', path: S },
			],
			seconds: 60,
		}),
	).resolves.toEqual({ token: 't' });
	const headers = new Headers(calls[1]?.init.headers);
	expect(headers.get('x-allow')).toBe(`GET:${F}$,POST:${S}$`);
	expect(headers.get('x-expire')).toBe('60');
});

test('runs a report that only reads', async () => {
	replies = { 'POST /report': json([{ n: 1 }]) };
	const pipeline = [{ $match: { form: formId } }];
	await expect(send(options, 'reports.run', { pipeline })).resolves.toEqual([
		{ n: 1 },
	]);
	expect(body('POST /report')).toEqual(pipeline);
	for (const stage of [
		{ $out: 'x' },
		{ $merge: { into: 'x' } },
		{ $facet: { a: [{ $out: 'x' }] } },
	])
		await expect(
			send(options, 'reports.run', { pipeline: [stage] }),
		).rejects.toThrow('write to the database');
	expect(calls).toHaveLength(1);
});

test.each([
	[
		'roles.create',
		{ title: 'Editor' },
		'POST /role',
		json(
			{
				message: 'role validation failed: title: Role title must be unique.',
				errors: { title: { name: 'ValidatorError' } },
			},
			400,
		),
		'is taken. Check title.',
	],
	[
		'forms.getDraft',
		{ formId },
		`GET ${F}/draft`,
		text('Not found', 404),
		'or this server is not the Enterprise edition',
	],
	[
		'roles.get',
		{ roleId: 'xx' },
		'GET /role/xx',
		json({ message: 'Cast to ObjectId failed for value "xx"' }, 400),
		'an id has 24 characters',
	],
	[
		'roles.delete',
		{ roleId: actionId },
		`DELETE /role/${actionId}`,
		text('Method Not Allowed', 405),
		'does not allow this for this record',
	],
	[
		'actions.delete',
		{ formId, actionId },
		`DELETE ${F}/action/${actionId}`,
		json({ message: 'Could not find the action' }, 400),
		'the form has no such action',
	],
] as const)('%s explains a refusal', async (id, args, at, reply, words) => {
	replies = { [at]: reply };
	await expect(send(options, id, args)).rejects.toThrow(words);
});

test('validates arguments before any call', async () => {
	const api = createCorsair({
		plugins: [
			formio({
				baseUrl: origin,
				key: 'long-key',
				permissions: { mode: 'open' },
			}),
		],
	}).formio.api;
	await expect(
		api.tokens.create({ allow: [{ method: 'GET', path: '/role' }] }),
	).rejects.toThrow();
	await expect(
		api.tokens.create({ allow: [{ method: 'GET', path: `${F}/.*` }] }),
	).rejects.toThrow();
	await expect(
		api.submissions.update({ formId, submissionId, data: {} }),
	).rejects.toThrow('at least one value');
	await expect(api.forms.update({ formId })).rejects.toThrow(
		'at least one value',
	);
	await expect(
		api.submissions.replace({ formId, submissionId, data: {}, roles: [] }),
	).rejects.toThrow('roles');
	expect(calls).toHaveLength(0);
	// An answer without the id of what was saved is no proof that it was.
	for (const reply of [
		{ status: 'rejected' },
		{ error: 'x' },
		{ success: false },
		false,
		'Failed',
	]) {
		for (const [call, words] of [
			[() => api.forms.update({ formId, title: 'a' }), 'PUT'],
			[() => api.submissions.submit({ formId, data: {} }), 'POST'],
			[
				() => api.submissions.replace({ formId, submissionId, data: {} }),
				'PUT',
			],
			[() => api.actions.update({ formId, actionId, title: 'a' }), 'PUT'],
			[() => api.roles.create({ title: 'a' }), 'POST'],
		] as const) {
			replies = {
				[`${words} ${F}`]: json(reply),
				[`${words} ${S}`]: json(reply),
				[`${words} ${S}/${submissionId}`]: json(reply),
				[`${words} ${F}/action/${actionId}`]: json(reply),
				[`${words} /role`]: json(reply),
			};
			await expect(call()).rejects.toThrow(
				'Check the outcome before retrying.',
			);
		}
	}
	// Without Save Submission the server answers with the values alone.
	replies = { [`POST ${S}`]: json({ data: { name: 'Ana' } }) };
	await expect(
		api.submissions.submit({ formId, data: { name: 'Ana' } }),
	).resolves.toEqual({ data: { name: 'Ana' } });
});

test('takes a name inside a field that can hold more than one text', async () => {
	const two = [
		{ type: 'textfield', key: 'both' },
		{ type: 'select', key: 'both' },
	];
	const dotted = [
		{ type: 'textfield', key: 'both' },
		{ type: 'textfield', key: 'both.x' },
	];
	const box = [
		{ type: 'textfield', key: 'both' },
		{
			type: 'container',
			key: 'both',
			components: [{ type: 'textfield', key: 'x' }],
		},
	];
	for (const components of [
		[{ type: 'select', key: 'both' }],
		[{ type: 'textarea', key: 'both', as: 'json' }],
		[{ type: 'phoneNumber', key: 'both', allowMultipleMasks: true }],
		[{ type: 'textfield', key: 'both', multiple: true }],
		...[two, dotted, box].flatMap((some) => [some, [...some].reverse()]),
	]) {
		const at = `GET ${S}?data.both.x=a`;
		replies = {
			[`GET ${F}`]: json({ ...form, components }),
			[at]: json([row]),
		};
		await expect(
			send(options, 'submissions.list', {
				formId,
				filter: { 'data.both.x': 'a' },
			}),
		).resolves.toEqual([row]);
	}
	// The next form starts from nothing again.
	replies = {
		[`GET ${F}`]: json({
			...form,
			components: [{ type: 'email', key: 'mail' }],
		}),
	};
	await expect(
		send(options, 'submissions.list', {
			formId,
			filter: { 'data.mail.x': 'a' },
		}),
	).rejects.toThrow('the form has no field mail.x. Its fields are mail.');
});

test('a text and a field inside its name are both known, whichever comes first', async () => {
	const some = [
		{ type: 'textfield', key: 'both' },
		{ type: 'textfield', key: 'both.x' },
	];
	for (const components of [some, [...some].reverse()]) {
		for (const both of ['Ana', { x: 'Ana' }]) {
			replies = {
				[`GET ${F}`]: json({ ...form, components }),
				[`GET ${F}/action`]: json([store]),
				[`POST ${S}`]: json(row, 201),
			};
			await expect(
				send(options, 'submissions.create', { formId, data: { both } }),
			).resolves.toEqual(row);
		}
		replies = { [`GET ${F}`]: json({ ...form, components }) };
		await expect(
			send(options, 'submissions.list', {
				formId,
				filter: { 'data.both.nope__ne': 'a' },
			}),
		).rejects.toThrow('the form has no field both.nope');
	}
});

test('an update replaces the whole value of a plain field', async () => {
	for (const name of [{}, { first: 'Ana' }]) {
		calls = [];
		replies = {
			[`GET ${F}`]: json(form),
			[`GET ${F}/action`]: json([store]),
			[`GET ${S}/${submissionId}`]: json({
				...row,
				data: { name: { first: 'B', last: 'C' } },
			}),
			[`PATCH ${S}/${submissionId}`]: json(row),
		};
		await send(options, 'submissions.update', {
			formId,
			submissionId,
			data: { name },
		});
		expect(body(`PATCH ${S}/${submissionId}`)).toEqual([
			{ op: 'add', path: '/data/name', value: name },
		]);
	}
});

test('a value of any shape in a plain field is left to the server', async () => {
	replies = {
		[`GET ${F}`]: json(form),
		[`GET ${F}/action`]: json([store]),
		[`POST ${S}`]: json(row, 201),
	};
	const data = { name: { first: 'Ana' }, age: 3 };
	await expect(
		send(options, 'submissions.create', { formId, data }),
	).resolves.toEqual(row);
	expect(body(`POST ${S}`)).toEqual({ data });
});

test('takes a row number of a grid that shares its name with a dotted field', async () => {
	const grid = {
		type: 'datagrid',
		key: 'items',
		components: [{ type: 'number', key: 'count' }],
	};
	const extra = { type: 'textfield', key: 'items.extra' };
	for (const components of [
		[grid, extra],
		[extra, grid],
	]) {
		const at = `GET ${S}?data.items.0.count=1`;
		replies = {
			[`GET ${F}`]: json({ ...form, components }),
			[at]: json([row]),
		};
		await expect(
			send(options, 'submissions.list', {
				formId,
				filter: { 'data.items.0.count': 1 },
			}),
		).resolves.toEqual([row]);
	}
});

// As the server gave them: https://github.com/formio/formio
const listed = {
	...form,
	title: 'Contact',
	name: 'contact',
	path: 'contact',
	type: 'form',
};
const role = { _id: actionId, title: 'Editor', admin: false, default: false };
test.each([
	[
		'forms.list',
		{ filter: { type: 'form' }, limit: 5 },
		'/form?type=form&limit=5',
		[listed],
	],
	['forms.get', { formId }, F, listed],
	['forms.getFields', { formId }, `${F}/components`, form.components],
	['forms.listVersions', { formId }, `${F}/v`, [{ ...listed, _vid: 1 }]],
	[
		'forms.getVersion',
		{ formId, version: 2 },
		`${F}/v/2`,
		{ ...listed, _vid: 2 },
	],
	['submissions.get', { formId, submissionId }, `${S}/${submissionId}`, row],
	[
		'submissions.listVersions',
		{ formId, submissionId },
		`${S}/${submissionId}/v`,
		[row],
	],
	[
		'actions.listTypes',
		{ formId },
		`${F}/actions`,
		[{ name: 'email', title: 'Email' }],
	],
	[
		'actions.getType',
		{ formId, name: 'email' },
		`${F}/actions/email`,
		{ name: 'email', title: 'Email', settingsForm: { components: [] } },
	],
	['access.get', {}, '/access', { roles: { editor: role }, forms: {} }],
	['roles.list', {}, '/role', [role]],
] as const)(
	'%s asks for the right address and gives the reply back',
	async (id, args, path, reply) => {
		replies = {
			[`GET ${path}`]: json(reply),
			'GET /role': json([role]),
			[`GET ${F}/actions/email`]: json({
				name: 'email',
				title: 'Email',
				settingsForm: { components: [] },
			}),
		};
		const { api } = createCorsair({
			plugins: [
				formio({
					baseUrl: origin,
					key: 'long-key',
					permissions: { mode: 'open' },
				}),
			],
		}).formio;
		const [group, name] = id.split('.') as [keyof typeof api, string];
		// Each operation takes its own arguments, so the call is not typed here.
		const run = (
			api[group] as unknown as Record<string, (args: object) => Promise<object>>
		)[name];
		await expect(run?.(args)).resolves.toEqual(reply);
		expect(seen().at(-1)).toBe(`GET ${path}`);
		expect(
			calls.every(
				({ init }) => new Headers(init.headers).get('x-token') === 'long-key',
			),
		).toBe(true);
	},
);

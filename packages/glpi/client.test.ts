import { createCorsair } from 'corsair/core';
import { connect, server } from './client';
import { glpi } from './index';

const B = 'https://help.example.org/glpi';
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});

let account = 0;
/** Every test signs in with an account of its own, so no token is shared. */
function client(key = 'pass word é') {
	const username = `robin${++account}`;
	return createCorsair({
		plugins: [
			glpi({
				baseUrl: B,
				clientId: 'id',
				clientSecret: 'secret',
				username,
				key,
				permissions: { mode: 'open' },
			}),
		],
	}).glpi.api;
}
const token = (access_token = 'first') =>
	Response.json({ token_type: 'Bearer', access_token, expires_in: 3600 });
const list = (items: object[], range?: string) =>
	Response.json(items, range ? { headers: { 'Content-Range': range } } : {});
const none = () => new Response(null, { status: 204 });
const missing = () =>
	Response.json(
		{ status: 'ERROR_ITEM_NOT_FOUND', title: 'Not found' },
		{ status: 404 },
	);
/** The requests after the sign-in, as method and address with the body. */
const sent = () =>
	mock.mock.calls
		.filter(([url]) => !String(url).endsWith('/api.php/token'))
		.map(([url, init]) => [
			init?.method,
			decodeURIComponent(
				String(url).replace(`${B}/api.php/v2.3`, '').replaceAll('+', ' '),
			),
			...(init?.body ? [JSON.parse(String(init.body))] : []),
		]);

describe('the server address', () => {
	it.each([
		['help.example.org/glpi/', B],
		[`${B}/front/ticket.form.php?id=4#x`, B],
		[`${B}/index.php?redirect=x`, B],
		[`${B}/api.php/v2.3/doc`, B],
		[`${B}/apirest.php`, B],
		[`${B}/Helpdesk`, B],
		[`${B}/marketplace/formcreator/front/x.php`, B],
		['https://help.example.org/Form/Render/2', 'https://help.example.org'],
		['https://help.example.org/formats', 'https://help.example.org/formats'],
		['http://localhost:8080', 'http://localhost:8080'],
	])('reads %s', (raw, clean) => {
		expect(server(raw)).toBe(clean);
	});
	it.each([
		'http://help.example.org',
		'http://localhost.example.org',
		'https://a:b@help.example.org',
		'https://help.example.org\\@evil.example',
		'ftp://help.example.org',
		'',
	])('refuses %s', (raw) => {
		expect(() => server(raw)).toThrow('Invalid server URL');
	});
});

describe('the sign-in', () => {
	it('trades the password for a token once, and uses it for the next calls', async () => {
		const api = client();
		mock.mockImplementation(async (url) =>
			String(url).endsWith('/token')
				? token()
				: Response.json({ id: 1, name: 'HQ' }),
		);
		await Promise.all([
			api.entities.get({ id: 1 }),
			api.entities.get({ id: 1 }),
		]);
		await api.entities.get({ id: 1 });
		const [first, ...rest] = mock.mock.calls;
		expect(String(first![0])).toBe(`${B}/api.php/token`);
		expect(Object.fromEntries(first![1]!.body as URLSearchParams)).toEqual({
			grant_type: 'password',
			client_id: 'id',
			client_secret: 'secret',
			username: `robin${account}`,
			password: 'pass word é',
			scope: 'api',
		});
		expect(rest).toHaveLength(3);
		for (const [, init] of rest) {
			expect(new Headers(init?.headers).get('Authorization')).toBe(
				'Bearer first',
			);
			expect(new Headers(init?.headers).has('Content-Type')).toBe(false);
		}
	});

	it.each([
		() => new Response('{}', { status: 401 }),
		() =>
			Response.json(
				{ status: 'ERROR', title: 'Invalid OAuth token' },
				{ status: 400 },
			),
	])('signs in again once when the token is refused', async (refusal) => {
		const api = client();
		mock
			.mockResolvedValueOnce(token())
			.mockResolvedValueOnce(refusal())
			.mockResolvedValueOnce(token('second'))
			.mockResolvedValueOnce(Response.json({ id: 9 }));
		await api.suppliers.create({ name: 'Nordic Print' });
		expect(sent()).toEqual([
			['POST', '/Management/Supplier', { name: 'Nordic Print' }],
			['POST', '/Management/Supplier', { name: 'Nordic Print' }],
		]);
		expect(
			new Headers(mock.mock.calls[3]![1]?.headers).get('Authorization'),
		).toBe('Bearer second');
	});

	it('gives up with 401 when the new token is refused too', async () => {
		const api = client();
		const refusal = () =>
			Response.json({ title: 'Invalid OAuth token' }, { status: 400 });
		mock
			.mockResolvedValueOnce(token())
			.mockResolvedValueOnce(refusal())
			.mockResolvedValueOnce(token('second'))
			.mockResolvedValueOnce(refusal());
		await expect(api.session.get({})).rejects.toMatchObject({ status: 401 });
		expect(mock).toHaveBeenCalledTimes(4);
	});

	it.each([
		[400, 'invalid_grant', 401, 'username or password'],
		[401, 'invalid_client', 401, 'client ID'],
		[400, 'unauthorized_client', 401, 'grant type Password'],
		[400, 'invalid_scope', 403, 'scope api'],
		[404, undefined, 404, 'no GLPI 11'],
		[503, undefined, 503, 'did not sign the account in'],
	])('says what is wrong with %s %s', async (status, error, shown, words) => {
		mock.mockResolvedValue(
			Response.json({ error, message: 'private text' }, { status }),
		);
		const failed = client('private-pass').session.get({});
		await expect(failed).rejects.toMatchObject({ status: shown });
		await expect(failed).rejects.toThrow(words);
		await expect(failed).rejects.not.toThrow('private');
		expect(mock).toHaveBeenCalledTimes(1);
	});

	it('takes no page of another site for a sign-in', async () => {
		mock.mockResolvedValue(new Response('<html></html>'));
		await expect(client().session.get({})).rejects.toThrow(
			'gave no access token',
		);
		mock.mockRejectedValue(new Error('private address'));
		const failed = client().session.get({});
		await expect(failed).rejects.toThrow('no answer from the server');
		await expect(failed).rejects.not.toThrow('private');
	});

	it('sends the token of a person signed in with OAuth as it is, and never a password', async () => {
		const ask = connect(
			JSON.stringify({ baseUrl: B, key: 'theirs', oauth: true }),
		);
		mock.mockResolvedValueOnce(new Response('{}', { status: 401 }));
		await expect(
			ask(
				'x',
				{ method: 'GET', path: '/session', riskLevel: 'read', description: '' },
				{},
			),
		).rejects.toMatchObject({ status: 401 });
		expect(mock).toHaveBeenCalledTimes(1);
		expect(
			new Headers(mock.mock.calls[0]![1]?.headers).get('Authorization'),
		).toBe('Bearer theirs');
	});
});

describe('filters', () => {
	const ask = async (args: object) => {
		const api = client();
		mock.mockResolvedValueOnce(token()).mockResolvedValueOnce(list([]));
		await api.tickets.list(args);
		return new URL(String(mock.mock.lastCall![0])).searchParams;
	};
	const F = (
		field: string,
		op: string,
		value?: string | number | boolean | (string | number)[],
	) => ({
		field,
		op,
		value,
	});
	it.each([
		[[F('status.id', 'in', [1, 2])], 'status.id=in=(1,2)'],
		[
			[F('status.id', 'ne', 6), F('urgency', 'gte', 4)],
			'status.id!=6;urgency=ge=4',
		],
		[[F('name', 'eq', 'a "b"')], `name=='a "b"'`],
		[[F('name', 'eq', "it's")], `name=="it's"`],
		[[F('name', 'eq', 'a\\b;c')], 'name=="a\\\\b;c"'],
		[[F('name', 'contains', '5%_a\\')], 'name=ilike="*5\\\\*\\\\_a\\\\\\\\*"'],
		[[F('external_id', 'in', ['CRM-1', '7'])], 'external_id=in=("CRM-1",7)'],
		[[F('external_id', 'isEmpty')], 'external_id=empty='],
		[[F('date', 'lt', '2027-01-15T10:00:00')], 'date=lt="2027-01-15T10:00:00"'],
	])('writes %j', async (filter, text) => {
		expect((await ask({ filter })).get('filter')).toBe(
			`${text};is_deleted==false`,
		);
	});
	it('leaves the trash out unless it is asked for', async () => {
		expect((await ask({})).get('filter')).toBe('is_deleted==false');
		expect(
			(await ask({ filter: [F('is_deleted', 'eq', true)] })).get('filter'),
		).toBe('is_deleted==true');
	});
	it('leaves templates out, and asks nothing of lists without a trash', async () => {
		const api = client();
		mock.mockResolvedValueOnce(token());
		mock.mockImplementation(async () => list([]));
		await api.assets.list({ itemtype: 'Computer' });
		await api.locations.list({});
		expect(sent()).toEqual([
			['GET', '/Assets/Computer?filter=is_deleted==false;is_template==false'],
			['GET', '/Dropdowns/Location'],
		]);
	});
	it('sorts', async () => {
		const query = await ask({
			sort: 'date',
			order: 'desc',
			start: 20,
			limit: 5,
		});
		expect([query.get('sort'), query.get('start'), query.get('limit')]).toEqual(
			['date:desc', '20', '5'],
		);
		expect((await ask({ sort: 'date' })).get('sort')).toBe('date:asc');
	});
	it.each([
		F('team.id', 'eq', 4),
		F('status.name', 'eq', 'New'),
		F('urgency', 'eq', '4'),
		F('urgency', 'contains', '4'),
		F('name', 'eq', ''),
		F('name', 'in', []),
		F('name', 'in', [1]),
		F('name', 'in', 'a'),
		F('name', 'isEmpty', 'a'),
		F('name', 'eq'),
		F('date', 'gte', 'yesterday'),
		F('date', 'gte', '2027-01-15T10:00:00Z'),
		F('is_deleted', 'gt', true),
		F('name', 'eq', `both ' and "`),
		F('name', 'eq', 'a\nb'),
		F('name', 'in', ['a,b']),
		F('name', 'in', ['a"']),
		F('name', 'contains', 'a*b'),
	])('refuses %j before anything is sent', async (one) => {
		await expect(
			client().tickets.list({ filter: [one] } as never),
		).rejects.toThrow('nvalid');
		expect(sent()).toEqual([]);
	});
});

describe('lists', () => {
	it('gives the place of a page in the whole', async () => {
		const api = client();
		mock
			.mockResolvedValueOnce(token())
			.mockResolvedValueOnce(list([{ id: 3 }], '20-20/245'))
			.mockResolvedValueOnce(list([], '0--1/0'))
			.mockResolvedValueOnce(list([]));
		expect(await api.budgets.list({ start: 20, limit: 1 })).toEqual({
			items: [{ id: 3 }],
			start: 20,
			total: 245,
		});
		expect(await api.budgets.list({})).toEqual({
			items: [],
			start: 0,
			total: 0,
		});
		expect(await api.budgets.list({})).toEqual({ items: [] });
	});
	it('takes the entries of a ticket out of their wrapping', async () => {
		const api = client();
		mock
			.mockResolvedValueOnce(token())
			.mockResolvedValueOnce(list([{ type: 'Followup', item: { id: 5 } }]));
		expect(
			await api.followups.list({ itemtype: 'Ticket', items_id: 41 }),
		).toEqual({ items: [{ id: 5 }] });
	});
	it('takes no part of an error for an entry', async () => {
		const api = client();
		const at = { itemtype: 'Ticket', items_id: 41 } as const;
		// What GLPI 12.0.3 sends to an account that may not read the documents.
		const broken = ['ERROR', 'An error occurred.', null].map((item) => ({
			type: 'Document',
			item,
		}));
		const good = { type: 'Followup', item: { id: 5 } };
		mock
			.mockResolvedValueOnce(token())
			.mockResolvedValueOnce(list([...broken, good]))
			.mockResolvedValueOnce(list([good]))
			.mockResolvedValueOnce(list(broken));
		expect(await api.timeline.list(at)).toEqual({
			items: [good],
			unread: ['Document'],
		});
		expect(await api.timeline.list(at)).toEqual({ items: [good] });
		await expect(api.attachments.list(at)).rejects.toThrow(
			'could not read this list for this account',
		);
	});
});

describe('writes', () => {
	it('sends 0 to empty a reference and leaves out what was not given', async () => {
		const api = client();
		mock
			.mockResolvedValueOnce(token())
			.mockResolvedValueOnce(Response.json({ id: 7 }));
		await api.assets.update({
			itemtype: 'Computer',
			id: 7,
			user: null,
			contact: '',
			serial: undefined,
		});
		expect(sent()).toEqual([
			['PATCH', '/Assets/Computer/7', { user: 0, contact: '' }],
		]);
	});
	it.each([
		['Ticket', '/Assistance/Ticket/7'],
		['User', '/Administration/User/7'],
		['Printer', '/Assets/Printer/7'],
		['Software', '/Assets/Software/7'],
		['License', '/Management/License/7'],
		['Certificate', '/Assets/Certificate/7'],
		['Project', '/Project/7'],
		['ProjectTask', '/Project/Task/7'],
	] as const)('restores and purges a %s', async (itemtype, path) => {
		const api = client();
		mock
			.mockResolvedValueOnce(token())
			.mockResolvedValueOnce(Response.json({ id: 7 }))
			.mockResolvedValueOnce(Response.json({ id: 7, is_deleted: true }))
			.mockResolvedValueOnce(none());
		await api.trash.restore({ itemtype, id: 7 });
		await api.trash.purge({ itemtype, id: 7 });
		expect(sent()).toEqual([
			['PATCH', path, { is_deleted: false }],
			['GET', path],
			['DELETE', `${path}?force=true`],
		]);
	});
	it.each([{ id: 7, is_deleted: false }, { id: 7 }, {}])(
		'purges nothing that is not in the trash: %j',
		async (record) => {
			const api = client();
			mock
				.mockResolvedValueOnce(token())
				.mockResolvedValueOnce(Response.json(record));
			await expect(
				api.trash.purge({ itemtype: 'User', id: 7 }),
			).rejects.toThrow('not in the trash. Nothing was changed.');
			expect(sent()).toHaveLength(1);
		},
	);
	it('does not lock or delete its own account', async () => {
		const api = client();
		mock.mockResolvedValueOnce(token());
		for (const work of [
			() => api.users.delete({ id: 2 }),
			() => api.users.setActive({ id: '2', is_active: false }),
		]) {
			mock.mockResolvedValueOnce(Response.json({ user_id: 2 }));
			await expect(work()).rejects.toThrow('the account Corsair uses');
		}
		expect(sent()).toEqual([
			['GET', '/session'],
			['GET', '/session'],
		]);
	});

	it('says refuse with the number GLPI has for it', async () => {
		const api = client();
		mock
			.mockResolvedValueOnce(token())
			.mockResolvedValueOnce(Response.json({ id: 3 }))
			.mockResolvedValueOnce(Response.json({ id: 3, status: 4 }));
		await api.approvals.answer({
			itemtype: 'Change',
			items_id: 2,
			id: 3,
			decision: 'refuse',
			approval_comment: 'Not now',
		});
		const path = '/Assistance/Change/2/Timeline/Validation/3';
		expect(sent()).toEqual([
			['GET', path],
			['PATCH', path, { status: 4, approval_comment: 'Not now' }],
		]);
	});
	it.each([
		[{ itemtype: 'Appliance', name: 'ERP', model: 2 }, 'no model'],
		[{ itemtype: 'Computer', name: 'PC', user: 0 }, 'user'],
	])('refuses %j', async (args, words) => {
		await expect(client().assets.create(args as never)).rejects.toThrow(words);
		expect(mock).not.toHaveBeenCalled();
	});
	it('refuses a time with a zone, a change without a value and half a plan', async () => {
		const api = client();
		for (const wrong of [
			() => api.tickets.update({ id: 1, date: '2027-01-15T10:00:00Z' }),
			() => api.tickets.update({ id: 1, date: '2027-02-30T10:00:00' }),
			() => api.tickets.update({ id: 1, date: '' }),
			() => api.tickets.update({ id: 1 }),
			() =>
				api.ticketTasks.create({
					itemtype: 'Ticket',
					items_id: 1,
					content: 'x',
					is_private: true,
					planned_begin: '2027-01-15T10:00:00',
				}),
			() =>
				api.team.add({
					itemtype: 'Ticket',
					items_id: 1,
					member_type: 'Supplier',
					member_id: 2,
					role: 'observer',
				}),
		])
			await expect(wrong()).rejects.toThrow('Invalid GLPI');
		expect(mock).not.toHaveBeenCalled();
	});
});

describe('an entry of another record', () => {
	const at = { itemtype: 'Ticket', items_id: 41 } as const;
	const base = '/Assistance/Ticket/41';
	it('is not changed when the server does not find it there', async () => {
		const api = client();
		mock.mockResolvedValueOnce(token());
		mock.mockImplementation(async () => missing());
		for (const work of [
			() => api.followups.update({ ...at, id: 5, content: 'x' }),
			() => api.solutions.delete({ ...at, id: 5 }),
			() => api.linkedArticles.unlink({ ...at, id: 5 }),
			() => api.costs.delete({ ...at, id: 5 }),
			() => api.notes.delete({ itemtype: 'Computer', items_id: 7, id: 5 }),
			() => api.articleComments.update({ article_id: 7, id: 5, comment: 'x' }),
			() => api.softwareVersions.delete({ software_id: 7, id: 5 }),
			() =>
				api.installations.remove({ itemtype: 'Computer', items_id: 7, id: 5 }),
			() =>
				api.assetContracts.unlink({ itemtype: 'Computer', items_id: 7, id: 5 }),
		])
			await expect(work()).rejects.toMatchObject({ status: 404 });
		expect(sent()).toEqual([
			['GET', `${base}/Timeline/Followup/5`],
			['GET', `${base}/Timeline/Solution/5`],
			['GET', `${base}/KBArticle/5`],
			['GET', `${base}/Cost/5`],
			['GET', '/Computer/7/Note/5'],
			['GET', '/Knowledgebase/Article/7/Comment/5'],
			['GET', '/Assets/Software/7/Version/5'],
			['GET', '/Assets/Computer/7/SoftwareInstallation/5'],
			['GET', '/Assets/Computer/7/Contract/5'],
		]);
	});
	it('is changed when it is there', async () => {
		const api = client();
		mock
			.mockResolvedValueOnce(token())
			.mockResolvedValueOnce(Response.json({ id: 5 }))
			.mockResolvedValueOnce(Response.json({ id: 5, content: 'x' }))
			.mockResolvedValueOnce(Response.json({ id: 5 }))
			.mockResolvedValueOnce(none());
		await api.followups.update({ ...at, id: 5, content: 'x' });
		await api.followups.delete({ ...at, id: 5 });
		const path = `${base}/Timeline/Followup/5`;
		expect(sent()).toEqual([
			['GET', path],
			['PATCH', path, { content: 'x' }],
			['GET', path],
			['DELETE', path],
		]);
	});
	it('is found out for a cost by the record it names', async () => {
		const api = client();
		mock.mockResolvedValueOnce(token());
		const cost = (id: number) => Response.json({ id: 5, ticket: { id } });
		mock.mockResolvedValueOnce(cost(40));
		await expect(api.costs.get({ ...at, id: 5 })).rejects.toThrow(
			/no such record here\.$/,
		);
		mock.mockResolvedValueOnce(cost(40));
		await expect(api.costs.update({ ...at, id: 5, name: 'x' })).rejects.toThrow(
			'Nothing was changed.',
		);
		mock.mockResolvedValueOnce(cost(41));
		expect(await api.costs.get({ ...at, id: '5' })).toMatchObject({ id: 5 });
		mock.mockResolvedValueOnce(cost(41)).mockResolvedValueOnce(none());
		expect(await api.costs.delete({ ...at, id: 5 })).toBeNull();
		expect(sent().map(([method]) => method)).toEqual([
			'GET',
			'GET',
			'GET',
			'GET',
			'DELETE',
		]);
	});
	it('is looked up in the team, which GLPI says nothing about', async () => {
		const api = client();
		mock.mockResolvedValueOnce(token());
		const team = () => list([{ type: 'User', id: 4, role: 'assigned' }]);
		const member = { ...at, member_type: 'User', member_id: 4 } as const;
		mock.mockResolvedValueOnce(team());
		await expect(
			api.team.remove({ ...member, role: 'observer' }),
		).rejects.toMatchObject({ status: 404 });
		mock.mockResolvedValueOnce(team()).mockResolvedValueOnce(none());
		await api.team.remove({ ...member, role: 'assigned' });
		mock
			.mockResolvedValueOnce(list([{ id: 3 }, { id: 4 }]))
			.mockResolvedValueOnce(list([]));
		await expect(
			api.projectTeam.remove({ project_id: 1, id: 2 }),
		).rejects.toMatchObject({ status: 404 });
		// On a later page of a large team.
		mock
			.mockResolvedValueOnce(list([{ id: 4 }]))
			.mockResolvedValueOnce(list([{ id: 3 }]))
			.mockResolvedValueOnce(none());
		await api.projectTeam.remove({ project_id: 1, id: 3 });
		expect(sent()).toEqual([
			['GET', `${base}/TeamMember`],
			['GET', `${base}/TeamMember`],
			[
				'DELETE',
				`${base}/TeamMember`,
				{ type: 'User', id: 4, role: 'assigned' },
			],
			['GET', '/Project/1/TeamMember?start=0&limit=1000'],
			['GET', '/Project/1/TeamMember?start=2&limit=1000'],
			['GET', '/Project/1/TeamMember?start=0&limit=1000'],
			['GET', '/Project/1/TeamMember?start=1&limit=1000'],
			['DELETE', '/Project/1/TeamMember/3'],
		]);
	});
	it('is not touched when the look before it cannot be read', async () => {
		const api = client();
		mock.mockResolvedValueOnce(token());
		mock.mockImplementation(async () => Response.json({}));
		await expect(
			api.projectTeam.remove({ project_id: 1, id: 3 }),
		).rejects.toMatchObject({ status: 404 });
		await expect(api.costs.delete({ ...at, id: 5 })).rejects.toMatchObject({
			status: 404,
		});
		expect(sent()).toHaveLength(2);
	});
});

describe('errors', () => {
	const fail = async <T>(
		status: number,
		body: object | null,
		work: (api: ReturnType<typeof client>) => Promise<T>,
	) => {
		const api = client();
		mock
			.mockResolvedValueOnce(token())
			.mockResolvedValueOnce(
				new Response(body && JSON.stringify(body), { status }),
			);
		return work(api).then(
			() => 'no failure',
			(error: Error) => error.message,
		);
	};
	it('says that the API is switched off', async () => {
		expect(
			await fail(
				403,
				{
					status: 'ERROR_RIGHT_MISSING',
					detail: 'The High-Level API is disabled',
				},
				(api) => api.session.get({}),
			),
		).toBe(
			'GLPI session.get failed (403): the API of this server is off. An administrator switches it on under Setup > General > API.',
		);
	});
	it('explains the 500 GLPI gives when it does not want to save', async () => {
		expect(
			await fail(
				500,
				{
					status: 'ERROR',
					title: 'Failed to create item(s)',
					additional_messages: [{ message: 'private name exists' }],
				},
				(api) => api.users.create({ username: 'kim' }),
			),
		).toBe(
			'GLPI users.create failed (500 ERROR): GLPI did not add the account. The username may be taken. Check the outcome before retrying.',
		);
		expect(
			await fail(500, null, (api) => api.documents.download({ id: 1 })),
		).toContain('only a link');
	});
});

it('keeps notes on the root entity, which has the id 0', async () => {
	const api = client();
	mock.mockResolvedValueOnce(token());
	mock.mockImplementation(async (_, init) =>
		init?.method === 'POST'
			? Response.json({ id: 5 }, { status: 201 })
			: Response.json({ id: 5 }),
	);
	const root = { itemtype: 'Entity', items_id: 0 } as const;
	await api.notes.create({ ...root, content: 'x' });
	await api.notes.update({ ...root, id: 5, content: 'y' });
	expect(sent().map(([method, path]) => [method, path])).toEqual([
		['POST', '/Entity/0/Note'],
		['GET', '/Entity/0/Note/5'],
		['PATCH', '/Entity/0/Note/5'],
	]);
	mock.mockClear();
	for (const items_id of [0, '0'])
		await expect(
			api.notes.list({ itemtype: 'Computer', items_id }),
		).rejects.toThrow('Only an Entity');
	expect(mock).not.toHaveBeenCalled();
});

describe('a 0 in place of a record', () => {
	const ticket = {
		id: 4,
		name: 'Printer',
		category: 0,
		location: '0',
		entity: 0,
		status: { id: 1, name: 'New' },
		actiontime: 0,
		team: [{ id: 2, name: 'glpi' }],
	};
	const clean = {
		...ticket,
		category: null,
		location: null,
		entity: { id: 0 },
	};
	it('is null when a ticket is read or listed, and stays where it counts something', async () => {
		const api = client();
		mock
			.mockResolvedValueOnce(token())
			.mockResolvedValueOnce(Response.json(ticket))
			.mockResolvedValueOnce(list([ticket]));
		expect(await api.tickets.get({ id: 4 })).toEqual(clean);
		expect((await api.tickets.list({})).items).toEqual([clean]);
	});
	it('does not make a saved change fail', async () => {
		const api = client();
		mock
			.mockResolvedValueOnce(token())
			.mockResolvedValueOnce(Response.json(ticket));
		expect(await api.tickets.update({ id: 4, category: null })).toEqual(clean);
	});
	it('is null inside the entries of a timeline too', async () => {
		const api = client();
		const item = {
			id: 5,
			items_id: 4,
			user: 0,
			source_item_id: 0,
			content: 'x',
		};
		mock
			.mockResolvedValueOnce(token())
			.mockResolvedValueOnce(list([{ type: 'Followup', item }]))
			.mockResolvedValueOnce(list([{ type: 'Followup', item }]));
		const at = { itemtype: 'Ticket', items_id: 4 } as const;
		const wanted = { ...item, user: null, source_item_id: null };
		expect((await api.timeline.list(at)).items).toEqual([
			{ type: 'Followup', item: wanted },
		]);
		expect((await api.followups.list(at)).items).toEqual([wanted]);
	});
	it('stays in a text of your own, and hides no broken reply', async () => {
		const api = client();
		mock
			.mockResolvedValueOnce(token())
			.mockResolvedValueOnce(Response.json({ ...ticket, external_id: '0' }))
			.mockResolvedValueOnce(Response.json([]));
		expect(await api.tickets.get({ id: 4 })).toEqual({
			...clean,
			external_id: '0',
		});
		await expect(api.session.get({})).rejects.toThrow('shape');
	});
	it('is the root when it stands for an entity', async () => {
		const api = client();
		mock
			.mockResolvedValueOnce(token())
			.mockResolvedValueOnce(
				Response.json({ id: 3, name: 'Berlin', parent: 0 }),
			)
			.mockResolvedValueOnce(Response.json({ id: 3, name: 'Hall', parent: 0 }));
		expect(await api.entities.get({ id: 3 })).toMatchObject({
			parent: { id: 0 },
		});
		expect(await api.locations.get({ id: 3 })).toMatchObject({ parent: null });
	});
});

import { readFileSync } from 'node:fs';
import type { ApiError } from 'corsair/http';
import type { z } from 'zod';
import {
	endpointMeta,
	endpointSchemas,
	endpoints as endpointTree,
} from './endpoints';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';
import { errorHandlers } from './error-handlers';

// Requests and replies differ by operation. Each one goes through its own schema.
type Value = z.infer<ReturnType<typeof z.json>>;
type Json = Record<string, Value>;
type Case = {
	id: string;
	method: string;
	url: string;
	args: Json;
	response: Value;
	/** Set when the plugin leaves a credential out of the reply. */
	result?: Value;
	status?: number;
	headers?: Record<string, string>;
	body?: Value;
	/** What the operation looks up before its change. */
	before?: { method: string; url: string; response: Value }[];
};
const load = (file: string) =>
	JSON.parse(readFileSync(__dirname + '/' + file, 'utf8'));
const cases: Case[] = load('wire.json');
const examples: { requests: [string, Json][]; replies: [string, Value][] } =
	load('examples.json');
const key = 'mock-access';
const reply = (body: Value, init?: ResponseInit) =>
	body === null
		? new Response(null, { status: 204, ...init })
		: Response.json(body, init);

function call(id: string, args: Json, ctx: object = { key }): Promise<Value> {
	const [group, action] = id.split('.') as [string, string];
	// The fixture names the operation, so its input type is only known at run time.
	const tree = endpointTree as unknown as Record<
		string,
		Record<string, (ctx: object, args: Json) => Promise<Value>>
	>;
	return tree[group]![action]!(ctx, args);
}
const mock = () => jest.spyOn(globalThis, 'fetch');
const byId: Record<string, Route> = routes;
const byRisk = (risk: string) =>
	cases.find((c) => byId[c.id]!.riskLevel === risk && !c.before)!;
// Lets every look-up before a change succeed, then answers the change itself.
function answer(c: Case, response: Response) {
	const spy = mock();
	for (const look of c.before ?? [])
		spy.mockResolvedValueOnce(reply(look.response));
	return spy.mockResolvedValueOnce(response);
}
// Resolves with the refusal, so its fields can be checked.
const refusal = (c: Case): Promise<ApiError> =>
	call(c.id, c.args).then(
		() => {
			throw new Error(c.id + ' was not refused');
		},
		(error: ApiError) => {
			// A caller gets to see the body. An error without a status says that the change went
			// out, so an approval for one call is not given back.
			if (error.status !== undefined)
				expect(error.body).toEqual({ message: error.message });
			else
				expect(error.message).toMatch(/Check the outcome|Look at the record/);
			return error;
		},
	);

it('has a request fixture for every route', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(Object.keys(routes).sort());
	expect(Object.keys(endpointMeta).sort()).toEqual(
		Object.keys(endpointSchemas).sort(),
	);
});

it.each(cases)('$id sends $method and reads the reply', async (c) => {
	const spy = answer(
		c,
		reply(c.response, c.status ? { status: c.status } : undefined),
	);
	expect(await call(c.id, c.args)).toEqual(
		byId[c.id]!.empty ? null : (c.result ?? c.response),
	);
	expect(
		spy.mock.calls
			.slice(0, -1)
			.map(([url, init]) => [init?.method, String(url)]),
	).toEqual((c.before ?? []).map((look) => [look.method, look.url]));
	// fetch refuses what a mock takes, such as a GET with a body.
	for (const [sentTo, options] of spy.mock.calls)
		expect(() => new Request(sentTo, options)).not.toThrow();
	const [url, init] = spy.mock.calls.at(-1)!;
	expect(String(url)).toBe(c.url);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe(key);
	expect(headers.get('Accept')).toBe(
		byId[c.id]!.binary ? '*/*' : 'application/json',
	);
	expect(headers.get('Content-Type')).toBe(
		byId[c.id]!.form
			? 'application/x-www-form-urlencoded'
			: c.method === 'GET'
				? null
				: 'application/json',
	);
	for (const [name, value] of Object.entries(c.headers ?? {}))
		expect(headers.get(name)).toBe(value);
	const text = String(init?.body ?? '');
	const sent = byId[c.id]!.form
		? Object.fromEntries(new URLSearchParams(text))
		: text && JSON.parse(text);
	expect(sent || undefined).toEqual(c.body);
});

it('takes the request examples in the reference', () => {
	expect(examples.requests.length).toBeGreaterThan(0);
	for (const [id, args] of examples.requests) {
		const { input } = endpointSchemas[id as keyof typeof endpointSchemas];
		expect([id, input.safeParse(args).error?.issues]).toEqual([id, undefined]);
	}
});
it('takes the reply examples in the reference', () => {
	expect(examples.replies.length).toBeGreaterThan(0);
	for (const [id, body] of examples.replies) {
		const { output } = endpointSchemas[id as keyof typeof endpointSchemas];
		expect([id, output.safeParse(body).error?.issues]).toEqual([id, undefined]);
	}
});

it('refuses a malformed token before a request and never repeats it', async () => {
	const spy = mock();
	const c = byRisk('read');
	for (const bad of ['bad key', 'bad\nkey', 'clé', '']) {
		const error = await call(c.id, c.args, { key: bad }).catch((e) => e);
		expect(error).toBeInstanceOf(Error);
		if (bad) expect(String(error)).not.toContain(bad);
	}
	expect(spy).not.toHaveBeenCalled();
});
it('keeps path values inside their segment', async () => {
	const spy = mock();
	const bad = [
		...['', '.', '..', '%2e%2e', '%252e%252e', '%2E.', 'a/b', '../a', 'a\\b'],
		...['a%2Fb', 'a%252Fb', 'a%5Cb', 'a?b=1', 'a#b', ' ', 'a\tb', 'a\nb', ' a'],
	];
	const paths: [string, Json, string][] = [
		...cases.map((c): [string, Json, string] => [
			c.id,
			c.args,
			byId[c.id]!.path,
		]),
	];
	let checked = 0;
	for (const [id, args, path] of paths)
		for (const [, field] of path.matchAll(/\{(\w+)\}/g))
			for (const value of bad) {
				checked++;
				await expect(call(id, { ...args, [field!]: value })).rejects.toThrow(
					'input at ' + field,
				);
			}
	expect(checked).toBeGreaterThan(0);
	expect(spy).not.toHaveBeenCalled();
});
it('sends forms and JSON the way each route wants them', async () => {
	const spy = mock().mockImplementation(async () => new Response(''));
	const form = 'application/x-www-form-urlencoded';
	const last = () => {
		const [url, init] = spy.mock.calls.at(-1)!;
		return [
			String(url).split('/dev/api')[1],
			new Headers(init?.headers).get('Content-Type'),
			init?.body,
		];
	};
	await call('contacts.addTagsByEmail', {
		email: 'samson@engagebay.com',
		tags: ['one', 'two'],
	});
	expect(last()).toEqual([
		'/panel/subscribers/email/tags/add',
		form,
		'email=samson%40engagebay.com&tags=%5B%22one%22%2C%22two%22%5D',
	]);
	// Both use one address. JSON would create a task where a list was asked for.
	await call('tasks.list', { page_size: 5 }).catch(() => {});
	expect(last()).toEqual(['/panel/tasks', form, 'page_size=5']);
	await call('tasks.create', {
		body: { name: 'Call', type: 'CALL', task_milestone: 'not_started' },
	}).catch(() => {});
	expect(last().slice(0, 2)).toEqual(['/panel/tasks', 'application/json']);
	expect(JSON.parse(String(last()[2]))).toEqual({
		entiy_group_name: 'task',
		name: 'Call',
		type: 'CALL',
		task_milestone: 'not_started',
	});
});
it('asks the second address of a read only when the first does not exist', async () => {
	const twice = cases.filter((c) => byId[c.id]!.alternate);
	expect(twice.map((c) => c.id)).toEqual(['forms.list', 'tickets.get']);
	for (const c of twice)
		for (const status of [404, 405]) {
			const spy = mock();
			spy.mockClear();
			spy
				.mockResolvedValueOnce(Response.json({}, { status }))
				.mockResolvedValueOnce(Response.json(c.response));
			await expect(call(c.id, c.args)).resolves.toEqual(c.response);
			expect(spy.mock.calls.map(([url]) => String(url))).toEqual([
				c.url,
				'https://app.engagebay.com/dev/api' +
					byId[c.id]!.alternate!.replace('{id}', String(c.args.id)),
			]);
			for (let i = 0; i < 2; i++)
				spy.mockResolvedValueOnce(Response.json({}, { status: 404 }));
			expect(await refusal(c)).toMatchObject({ status: 404 });
		}
});
it('keeps a missing right apart from a key that is not accepted', async () => {
	const c = cases.find((x) => x.id === 'contacts.delete')!;
	for (const [body, status] of [
		[{ message: 'Invalid Access', status: 401 }, 401],
		[{ error: 'UnAuthenticated User', status: '401' }, 401],
		[{}, 401],
		[{ message: 'private: not authorized', status: 401 }, 403],
	] as const) {
		mock().mockResolvedValueOnce(Response.json(body, { status: 401 }));
		const error = await refusal(c);
		expect(error).toMatchObject({ status });
		expect(error.message).not.toContain('private');
	}
});
it('gives every sentence of its own a status that says if something went out', async () => {
	const send = cases.find((x) => x.id === 'sequences.addContact')!;
	const read = cases.find((x) => x.id === 'tags.list')!;
	mock().mockRejectedValueOnce(new Error('private'));
	expect((await refusal(send)).status).toBeUndefined();
	mock().mockResolvedValueOnce(Response.json({ message: 'Not added' }));
	expect((await refusal(send)).status).toBeUndefined();
	// The vendor's own refusal, and anything before the request, leaves the approval unused.
	mock().mockResolvedValueOnce(Response.json({}, { status: 422 }));
	expect(await refusal(send)).toMatchObject({ status: 422 });
	mock().mockRejectedValueOnce(new Error('private'));
	expect(await refusal(read)).toMatchObject({ status: 503 });
	const wrong = { ...send, args: { ...send.args, sequenceId: 'delete' } };
	expect(await refusal(wrong)).toMatchObject({
		status: 400,
		statusText: 'Not sent',
	});
});
it('sends the ID of a product twice and leaves out an empty booking', async () => {
	const spy = mock();
	const body = (c: Case) => {
		answer(c, Response.json(c.response));
		return call(c.id, c.args).then(() =>
			JSON.parse(String(spy.mock.calls.at(-1)![1]?.body)),
		);
	};
	const product = cases.find((x) => x.id === 'products.replace')!;
	expect((await body(product)).id).toBe(product.args.id);
	const none = {
		...product,
		args: {
			...product.args,
			body: { ...(product.args.body as Json), quantity: null },
		},
	};
	expect('quantity' in (await body(none))).toBe(false);
	const event = cases.find((x) => x.id === 'events.update')!;
	expect(event.args.body).toMatchObject({ subscriber_id: null });
	expect('subscriber_id' in (await body(event))).toBe(false);
	answer(
		event,
		Response.json({ ...(event.response as Json), contact_ids: [] }),
	);
	expect((await refusal(event)).message).toContain('another contact_ids');
});
it('finds a contact among several of an event', async () => {
	const c = cases.find((x) => x.id === 'events.listForContact')!;
	for (const contact_ids of [[5], [5, 6], []]) {
		mock().mockResolvedValueOnce(Response.json([{ id: 1, contact_ids }]));
		expect(await call(c.id, { contactId: 5 })).toHaveLength(1);
	}
	mock().mockResolvedValueOnce(
		Response.json([{ id: 1, contact_ids: [6, 55] }]),
	);
	expect((await refusal({ ...c, args: { contactId: 5 } })).message).toContain(
		'do not fit',
	);
});
it('does not try again when the calls of the month can be used up', async () => {
	mock().mockResolvedValueOnce(
		Response.json({ error: 'private' }, { status: 429 }),
	);
	const error = await refusal(cases.find((x) => x.id === 'tags.list')!);
	expect(await errorHandlers.RATE_LIMIT.handler(error)).toEqual({
		maxRetries: 0,
	});
});
it('takes a field that people named like a part of JavaScript', () => {
	const { input } = endpointSchemas['contacts.update'];
	for (const name of ['constructor', 'toString', 'hasOwnProperty'])
		expect(
			input.safeParse({
				body: {
					id: 1,
					properties: [
						{
							name,
							value: 'x',
							subtype: 'primary',
							type: 'CUSTOM',
							field_type: 'TEXT',
						},
					],
				},
			}).success,
		).toBe(true);
});
it('sends nothing back that is not the record the read promises', async () => {
	const saved = cases.filter((c) => byId[c.id]!.saved);
	expect(saved).toHaveLength(4);
	for (const [id, wrong] of [
		['tracks.update', { milestones: { unexpected: 'object' } }],
		['deals.update', { name: ['x'] }],
		['tasks.update', { contact_ids: 'x' }],
	] as [string, Json][]) {
		const c = saved.find((x) => x.id === id)!;
		const spy = mock();
		spy.mockClear();
		spy.mockResolvedValueOnce(
			Response.json({ ...(c.before![0]!.response as Json), ...wrong }),
		);
		expect((await refusal(c)).message).toContain(
			'changed nothing: the saved record could not be read',
		);
		expect(spy).toHaveBeenCalledTimes(1);
	}
});
it('answers null for an email address that nobody has', async () => {
	mock().mockResolvedValueOnce(Response.json([]));
	const args = { email: 'nobody@example.org' };
	expect(await call('contacts.getByEmail', args)).toBeNull();
	mock().mockResolvedValueOnce(Response.json([]));
	await expect(call('contacts.get', { id: 1 })).rejects.toThrow(
		'Invalid or empty',
	);
});
it.each<[string, Json, Json]>([
	['deals.list', { track_id: 1 }, { id: 5, track_id: 2 }],
	[
		'tasks.list',
		{ taskStatus: 'waiting' },
		{ id: 5, task_milestone: 'completed' },
	],
	['tasks.list', { taskType: 'CALL' }, { id: 5, type: 'TODO' }],
	['contacts.listCalls', { contact_id: 1 }, { id: 5, contact_id: 2 }],
	['customFields.list', { type: 'DEAL' }, { id: 5, scope: 'CONTACT' }],
])('%s does not pass on rows outside %j', async (id, args, row) => {
	mock().mockResolvedValueOnce(Response.json([row]));
	await expect(call(id, args)).rejects.toThrow(
		'do not fit ' + Object.keys(args)[0],
	);
	// A row that does not name the field says nothing about the filter.
	mock().mockResolvedValueOnce(Response.json([{ id: 5 }]));
	expect(await call(id, args)).toEqual([{ id: 5 }]);
});
it('does not take a reply for done that contradicts the change', async () => {
	const change = (body: Json, reply: Json) => {
		mock().mockResolvedValueOnce(Response.json({ id: 5, ...reply }));
		return call('products.update', { body: { id: 5, ...body } });
	};
	const wrong: Json[] = [{ price: 90 }, { price: '90' }, { name: 'Old' }];
	for (const reply of wrong) {
		const error = await change({ price: '100', name: 'New' }, reply).catch(
			(e) => e,
		);
		expect(error).not.toHaveProperty('status');
		expect(error.message).toContain(
			'now shows another ' + Object.keys(reply)[0],
		);
	}
	// The same value in another form, or not shown at all, is no contradiction.
	const tagged = await change(
		{ name: '[Premium] Widget' },
		{ name: '[Basic] Widget' },
	).catch((e) => e);
	expect(tagged.message).toContain('now shows another name');
	const right: Json[] = [{ price: 100, name: ' new' }, { price: '100.00' }, {}];
	for (const reply of right)
		await expect(
			change({ price: '100', name: 'New' }, reply),
		).resolves.toBeTruthy();
});
it('compares the milestones and properties that were asked for', async () => {
	const track = cases.find((c) => c.id === 'tracks.update')!;
	const stage = (name: string, more: Json = {}): Json => ({
		labelName: name,
		labelActualName: name + '_Actual',
		probability: 0.1,
		...more,
	});
	const milestones = [
		stage('New', { probability: 0.5, isWon: false }),
		stage('Won'),
	];
	const body: Json = { ...(track.args.body as Json), milestones };
	const tracks = (reply: Json[]) => {
		answer(
			track,
			Response.json({
				...(track.response as Json),
				name: body.name!,
				milestones: reply,
			}),
		);
		return call(track.id, { body }).catch((e) => e);
	};
	for (const [reply, other] of [
		[[stage('New'), stage('Won')], 'value at milestones.0'],
		[
			[stage('New', { probability: 0.5, isWon: true }), stage('Won')],
			'value at milestones.0',
		],
		[[stage('Won'), stage('New', { probability: 0.5 })], 'order of milestones'],
	] as [Json[], string][])
		expect((await tracks(reply)).message).toContain(
			'now shows another ' + other + '. Look',
		);
	// Two names that read the same when they are only put in a row.
	const commas = [
		stage('a'),
		{ ...stage('b'), labelActualName: 'a_Actual,a_Actual' },
	];
	answer(
		track,
		Response.json({
			...(track.response as Json),
			name: body.name!,
			milestones: [...commas].reverse(),
		}),
	);
	await expect(
		call(track.id, { body: { ...body, milestones: commas } }),
	).rejects.toThrow('order of milestones');
	expect(
		await tracks([
			stage('New', { probability: '0.50', color: '#e2e0e0' }),
			stage('Won'),
		]),
	).toMatchObject({ name: body.name });

	// A new name alone sends the saved milestones back, and they have to stay as well.
	const kept = [stage('New'), stage('Won', { isWon: true })];
	const rename = (reply: Json[]) => {
		const before = [
			{
				...track.before![0]!,
				response: { id: body.id!, name: 'Old', milestones: kept },
			},
		];
		answer(
			{ ...track, before },
			Response.json({ id: body.id!, name: 'New', milestones: reply }),
		);
		return call(track.id, { body: { id: body.id!, name: 'New' } });
	};
	for (const [reply, other] of [
		[[stage('New'), stage('Won', { isWon: false })], 'value at milestones.1'],
		[[stage('New', { labelName: 'Fresh' }), kept[1]!], 'value at milestones.0'],
		[[...kept].reverse(), 'order of milestones'],
		[[kept[0]!], 'milestones'],
	] as [Json[], string][])
		await expect(rename(reply)).rejects.toThrow(
			'now shows another ' + other + '. Look',
		);
	await expect(rename(kept)).resolves.toMatchObject({ name: 'New' });

	const contact = (asked: Json[], shown: Json[]) => {
		mock().mockResolvedValueOnce(Response.json({ id: 5, properties: shown }));
		return call('contacts.update', {
			body: { id: 5, properties: asked },
		}).catch((e) => e);
	};
	const role = { name: 'role', value: 'Buyer' };
	const second = {
		name: 'email',
		value: 'sam@acme.test',
		subtype: 'secondary',
	};
	for (const [asked, row] of [
		[role, { ...role, value: 'Seller' }],
		[second, { ...second, value: 'jo@acme.test' }],
		[
			{ name: 'email', value: 'sam@acme.test' },
			{ ...second, subtype: 'primary', value: 'jo@acme.test' },
		],
	] as [Json, Json][]) {
		const error = await contact([asked], [row]);
		expect(error).not.toHaveProperty('status');
		expect(error.message).toContain('another value at properties.0.');
		// A custom field can be named after a customer.
		expect(error.message).not.toContain(asked.name);
	}
	// The same value in another form, a second row of that name, or no row at all.
	for (const [asked, shown] of [
		[[role], [{ ...role, value: 'buyer ', field_type: 'TEXT' }]],
		[
			[{ name: 'phone', value: '+1 555 010 9999' }],
			[{ name: 'phone', value: '+15550109999' }],
		],
		[
			[{ name: 'start', value: '31.07.2027', field_type: 'DATE' }],
			[{ name: 'start', value: '1816992000' }],
		],
		[
			[{ name: 'address', value: '{"city":"Rome","zip":"1"}' }],
			[{ name: 'address', value: '{"zip":"1","city":"Rome"}' }],
		],
		[
			[second],
			[{ ...second, subtype: 'primary', value: 'jo@acme.test' }, second],
		],
		[[role], []],
	] as [Json[], Json[]][])
		expect(await contact(asked, shown)).toMatchObject({ id: 5 });
});
it('takes an email address in a note, but nobody after a bare @', async () => {
	mock().mockResolvedValueOnce(Response.json({ id: 5, parentId: 1 }));
	const body = {
		parentId: 1,
		subject: 'Hi',
		content:
			'jo@acme.test, zoé@acme.test, 5 pieces @ 3 &euro; &#8226; &#99999999;',
	};
	await expect(call('notes.create', { body })).resolves.toBeTruthy();
});
it('does not take another record for the one it changed', async () => {
	const change = cases.find((c) => c.id === 'contacts.update')!;
	mock().mockResolvedValueOnce(Response.json({ id: 1 }));
	const { message } = await refusal(change);
	expect(message).toContain('now shows another id. Look at the record');
});
it('takes a change without a documented reply for done, but not other words', async () => {
	const record = cases.find((c) => c.id === 'contacts.update')!;
	const plain = cases.find((c) => c.id === 'contacts.addTags')!;
	for (const c of [record, plain])
		for (const body of ['', '{}', '{"status":"success"}']) {
			mock().mockResolvedValueOnce(new Response(body));
			expect(await call(c.id, c.args)).toBeNull();
		}
	mock().mockResolvedValueOnce(Response.json({ id: 5 }));
	expect(await call(plain.id, plain.args)).toBeNull();
	mock().mockResolvedValueOnce(Response.json({ id: 5, errors: {} }));
	expect(await call(plain.id, plain.args)).toBeNull();
	for (const c of [record, plain]) {
		mock().mockResolvedValueOnce(
			Response.json({ status: 'success', failed: 3 }),
		);
		expect((await refusal(c)).message).toContain('Check the outcome');
	}
});
it('keeps passwords out of every reply, also inside other records', async () => {
	const custom = { name: 'password', value: 'the word people chose' };
	mock().mockResolvedValueOnce(
		Response.json({
			id: 5,
			properties: [custom],
			owner: { id: 1, password_decrypted: 'secret', password: 'secret' },
		}),
	);
	expect(await call('companies.get', { id: 5 })).toEqual({
		id: 5,
		properties: [custom],
		owner: { id: 1 },
	});
	mock().mockResolvedValueOnce(
		Response.json([
			{ id: 1, name: 'Sam', rest_api_key: 'secret', misc_info: '1.2.3.4' },
		]),
	);
	expect(await call('users.list', {})).toEqual([{ id: 1, name: 'Sam' }]);
});
it('writes to nobody at a placeholder address', async () => {
	const spy = mock();
	spy.mockClear();
	const mailers = cases.filter((c) => byId[c.id]!.mails);
	expect(mailers).toHaveLength(7);
	for (const c of mailers) {
		const args = JSON.parse(
			JSON.stringify(c.args).replace(/@[\w.]+/, '@mail.example.org'),
		);
		await expect(call(c.id, args)).rejects.toThrow('sent nothing');
	}
	expect(spy).not.toHaveBeenCalled();
});
it('does not make a new custom field for an ID that is not there', async () => {
	const c = cases.find((x) => x.id === 'customFields.update')!;
	const spy = mock();
	spy.mockClear();
	spy.mockResolvedValueOnce(Response.json([{ id: 1, scope: 'CONTACT' }]));
	expect((await refusal(c)).message).toContain('changed nothing');
	expect(spy).toHaveBeenCalledTimes(1);
});
describe('a record that goes back whole', () => {
	const change = cases.find((c) => c.id === 'deals.update')!;
	const saved = change.before![0]!.response as Json;
	it('changes nothing when the saved one does not show its links', async () => {
		const { contact_ids: _, ...rest } = saved;
		const spy = mock();
		spy.mockClear();
		spy.mockResolvedValueOnce(Response.json(rest));
		const { message } = await refusal(change);
		expect(message).toContain(
			'changed nothing: deals.get does not show contact_ids. Ask the person',
		);
		expect(message).not.toMatch(/for none/);
		expect(spy).toHaveBeenCalledTimes(1);
		// With the links in the change it goes through.
		spy
			.mockResolvedValueOnce(Response.json(rest))
			.mockResolvedValueOnce(Response.json({ ...saved, name: 'New' }));
		const body = {
			id: saved.id!,
			name: 'New',
			contact_ids: saved.contact_ids!,
		};
		await call(change.id, { body });
		expect(JSON.parse(String(spy.mock.calls.at(-1)![1]?.body))).toEqual({
			...saved,
			...body,
			name_sort: 'New',
		});
	});
	it('changes nothing when the saved one can not be read', async () => {
		for (const body of [[], {}, { id: 77 }]) {
			const spy = mock();
			spy.mockClear();
			spy.mockResolvedValueOnce(Response.json(body));
			await refusal(change);
			expect(spy).toHaveBeenCalledTimes(1);
		}
	});
	it('says so when another value changed as well', async () => {
		const text = { ...saved, description: 'Terms: 30 days' };
		const good: Json = { ...text, amount: 60000 };
		const { closed_date: _, contact_ids: __, ...gone } = good;
		for (const [reply, lost] of [
			[
				{ ...good, closed_date: 0, contact_ids: [] },
				'closed_date, contact_ids',
			],
			[gone, 'closed_date, contact_ids'],
			[{ ...good, description: '' }, 'description'],
			[{ ...good, owner_id: 7 }, 'owner_id'],
		] as [Json, string][]) {
			mock()
				.mockResolvedValueOnce(Response.json(text))
				.mockResolvedValueOnce(Response.json(reply));
			const error = await refusal(change);
			expect(error.message).toContain('made the change of deals.update');
			expect(error.message).toContain('another ' + lost + '. Look at');
			expect(error.status).toBeUndefined();
		}
		// The owner can come as a record of its own, and an amount as 60000.0.
		const { owner_id: owner, ...named } = good;
		mock()
			.mockResolvedValueOnce(Response.json(text))
			.mockResolvedValueOnce(
				Response.json({ ...named, owner: { id: owner! } }),
			);
		await expect(call(change.id, change.args)).resolves.toBeTruthy();
	});
	it('takes a record whose other fields were worked out again for done', async () => {
		for (const [id, ask] of [
			['deals.update', { name: 'Yearly plan' }],
			['tasks.update', { closed_date: 1800453600 }],
		] as [string, Json][]) {
			const c = cases.find((x) => x.id === id)!;
			const old: Json = {
				...(c.before![0]!.response as Json),
				name_sort: 'old',
				is_due: true,
				probability: 0.1,
			};
			const spy = mock();
			spy.mockResolvedValueOnce(Response.json(old)).mockResolvedValueOnce(
				Response.json({
					...old,
					...ask,
					name_sort: 'yearly plan',
					is_due: false,
					probability: 0.5,
					updated_time: 1,
				}),
			);
			await expect(
				call(id, { body: { id: old.id!, ...ask } }),
			).resolves.toBeTruthy();
			expect(
				JSON.parse(String(spy.mock.calls.at(-1)![1]?.body)).name_sort,
			).toBe(ask.name ?? 'old');
		}
	});
	it('takes the links a person gave for saved when EngageBay never shows them', async () => {
		const { contact_ids: _, company_ids: __, ...plain } = saved;
		const body = {
			id: saved.id!,
			amount: 5,
			description: 'New',
			contact_ids: [77],
			company_ids: [],
		};
		mock()
			.mockResolvedValueOnce(Response.json(plain))
			.mockResolvedValueOnce(Response.json({ ...plain, amount: 5 }));
		await expect(call(change.id, { body })).resolves.toBeTruthy();
		// Shown and different is another matter.
		mock()
			.mockResolvedValueOnce(Response.json(plain))
			.mockResolvedValueOnce(
				Response.json({ ...plain, amount: 5, contact_ids: [] }),
			);
		const error = await refusal({ ...change, args: { body } });
		expect(error.message).toContain('another contact_ids');
	});
	it('says that nothing changed when the read before it fails', async () => {
		for (const [response, status] of [
			[Response.json({}, { status: 503 }), 400],
			[new Response('<html>'), 400],
			[Response.json({}, { status: 404 }), 404],
			[Response.json({}, { status: 429 }), 429],
		] as const) {
			const spy = mock();
			spy.mockClear();
			spy.mockResolvedValueOnce(response);
			const error = await refusal(change);
			expect(error).toMatchObject({ status });
			if (status === 400) expect(error.message).toContain('changed nothing');
			expect(spy).toHaveBeenCalledTimes(1);
			// Trying it again could take longer than an approval lasts.
			if (status === 429)
				expect(await errorHandlers.RATE_LIMIT.handler(error)).toEqual({
					maxRetries: 0,
				});
		}
	});
	it('asks for the key when the saved one can not be used', async () => {
		const spy = mock();
		spy.mockClear();
		await expect(call(change.id, change.args, { key: 'a b' })).rejects.toThrow(
			'auth-missing:engagebay',
		);
		expect(spy).not.toHaveBeenCalled();
	});
	// 3.2 and 6.2 of the reference show no links at all.
	it.each<[string, Json]>([
		['deals.update', { amount: 5 }],
		['tasks.update', { task_milestone: 'completed' }],
	])(
		'%s asks for the links on the reply the reference shows',
		async (id, body) => {
			const [, read] = examples.replies.find(
				([name]) => name === byId[id]!.saved,
			)!;
			const spy = mock();
			spy.mockClear();
			spy.mockResolvedValueOnce(Response.json(read));
			const error = await call(id, {
				body: { id: (read as Json).id!, ...body },
			}).catch((e: ApiError) => e);
			expect(spy).toHaveBeenCalledTimes(1);
			expect(error).toMatchObject({ status: 400, statusText: 'Not sent' });
			expect(String(error)).toContain('Ask the person what is linked');
			// Callers cut what they show at 200 letters.
			expect((error as ApiError).message.length).toBeLessThanOrEqual(200);
		},
	);
	it('keeps the owner that a record only shows by name', async () => {
		const task = cases.find((c) => c.id === 'tasks.update')!;
		const { owner_id: _, ...rest } = task.before![0]!.response as Json;
		const spy = mock();
		spy
			.mockResolvedValueOnce(Response.json(rest))
			.mockResolvedValueOnce(new Response(''));
		expect(await call(task.id, task.args)).toBeNull();
		const sent = JSON.parse(String(spy.mock.calls.at(-1)![1]?.body));
		expect(sent.owner_id).toBe(6192449487634432);
		expect(sent.owner).toBeUndefined();
	});
});
it('names an unknown field without sending it', async () => {
	const spy = mock();
	const c = byRisk('read');
	await expect(call(c.id, { ...c.args, unknownField: 1 })).rejects.toThrow(
		'Invalid EngageBay',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{ error: 'limit_reached', message: 'private' },
			{
				status: 429,
				headers: { 'Retry-After': '4' },
			},
		),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).toContain('limit_reached');
	expect(error.message).not.toContain('private');
	expect(await errorHandlers.RATE_LIMIT.handler(error)).toMatchObject({
		maxRetries: 3,
		headersRetryAfterMs: 4000,
	});
});
it('keeps the status and the wait of an error whose text breaks off', async () => {
	const broken = new ReadableStream({
		start: (stream) => stream.error(new Error('private')),
	});
	mock().mockResolvedValueOnce(
		new Response(broken, { status: 429, headers: { 'Retry-After': '4' } }),
	);
	const error = await refusal(byRisk('read'));
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).not.toContain('private');
});
it('names the refused fields and keeps their messages out', async () => {
	const c = cases.find(
		(x) => x.args.body && !Array.isArray(x.args.body) && !x.before,
	)!;
	const [name] = Object.keys(c.args.body as Json);
	// Sam_Doe is no field of ours, so it can be a customer's.
	const fields = {
		['4.' + name]: ['private'],
		Sam_Doe: [],
		['Sam_Doe.' + name]: [],
	};
	mock().mockResolvedValueOnce(
		Response.json({ error: { fields } }, { status: 422 }),
	);
	const { message } = await refusal(c);
	expect(message).toContain('Fields: 4.' + name + '.');
	expect(message).not.toMatch(/private|Sam_Doe/);
});
it('does not take an empty answer or a refused token for a working sign-in', async () => {
	const check = cases.find((c) => c.id === 'users.getProfile')!;
	mock()
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(
			Response.json(
				{ message: 'Invalid Access', status: 401 },
				{ status: 401 },
			),
		);
	for (let i = 0; i < 2; i++)
		await expect(call(check.id, check.args)).rejects.toThrow(
			'Invalid or empty',
		);
	expect(await refusal(check)).toMatchObject({ status: 401 });
});
it('never reports a finished change as failed', async () => {
	const change = cases.find(
		(c) => byId[c.id]!.riskLevel !== 'read' && !byId[c.id]!.empty && !c.before,
	)!;
	// One reply is not what the reference shows, the others can't be read at all.
	const replies: [string, string][] = [
		['{"unexpected":1}', 'Check the outcome'],
		['{"id":', "but its reply couldn't be read"],
		['<html>', "but its reply couldn't be read"],
	];
	for (const [body, text] of replies) {
		mock().mockResolvedValueOnce(new Response(body));
		const { message } = await refusal(change);
		expect(message).toContain(change.id);
		expect(message).toContain(text);
		expect(message).toContain('Check the outcome before retrying');
	}
});
it('does not return a refusal inside a 200 as a record', async () => {
	const some = cases.filter((c) => !byId[c.id]!.accept && !byId[c.id]!.binary);
	const write = some.find(
		(c) => byId[c.id]!.riskLevel !== 'read' && !byId[c.id]!.empty && !c.before,
	)!;
	const read = some.find((c) => byId[c.id]!.riskLevel === 'read')!;
	for (const c of [write, read])
		for (const [body, status] of [
			[{ status: 422, success: false, message: 'private' }, 422],
			[{ success: false }, 400],
			[{ error: { code: 'no_stock', message: 'private' } }, 400],
		] as const) {
			mock().mockResolvedValueOnce(Response.json(body));
			const error = await refusal(c);
			if (c === read) {
				expect(error).toMatchObject({ status });
				expect(error.message).toContain(c.id + ' failed with ' + status);
			} else {
				expect(error.status).toBeUndefined();
				expect(error.message).toContain(c.id + ' with a refusal');
			}
			expect(error.message).not.toContain('private');
		}
});
it('takes only the documented answer to a change for done', async () => {
	const changes = cases.filter((c) => byId[c.id]!.riskLevel !== 'read');
	expect(changes.length).toBeGreaterThan(0);
	for (const c of changes) {
		const { empty, mayBeEmpty } = byId[c.id]!;
		const words = [
			'{"status":"rejected"}',
			'{"message":"Not saved"}',
			'{"status":"error","message":"private"}',
			'{"id":1,"status":"FAILED"}',
			'{"id":1,"message":"Not saved"}',
			...['false', '0', '"Failed"', '["x"]'],
		];
		// Beside the record that the reference shows, a refusal counts as well. Without an
		// error in them, the same fields refuse nothing.
		if (
			c.response &&
			typeof c.response === 'object' &&
			!Array.isArray(c.response)
		) {
			for (const no of [
				{ errors: ['private'] },
				{ success: 'false' },
				{ success: true, errors: { name: 'private' } },
			])
				words.push(JSON.stringify({ ...c.response, ...no }));
			answer(c, Response.json({ ...c.response, errors: {}, error: '' }));
			await expect(call(c.id, c.args)).resolves.toBeDefined();
		}
		if (empty) words.push('{"id":0}');
		else if (!mayBeEmpty) words.push('{}');
		for (const body of words) {
			answer(c, new Response(body));
			const error = await refusal(c);
			const { message } = error;
			expect(error.status).toBeUndefined();
			expect(message).toContain(c.id);
			expect(message).toContain('Check the outcome before retrying');
			expect(message).not.toContain('private');
		}
	}
});
it('does not take an error beside a record for done', async () => {
	for (const c of cases.filter((x) => byId[x.id]!.riskLevel !== 'read')) {
		answer(c, Response.json({ id: 1, error: 'private words' }));
		const { message } = await refusal(c);
		expect(message).toContain('Check the outcome');
		expect(message).not.toContain('private');
	}
});
it('keeps a saved record whose own status is a failure', async () => {
	const saved = cases.filter(
		(c) => byId[c.id]!.tells && !Array.isArray(c.response),
	);
	expect(saved.length).toBeGreaterThan(0);
	for (const c of saved) {
		// Every reply here is an object, which the filter above can't tell TypeScript.
		const { status: _, ...record } = c.response as Json;
		answer(c, Response.json({ ...record, state: 'failed' }));
		await expect(call(c.id, c.args)).resolves.toBeTruthy();
	}
});

// Each of these publishes, shares, or replaces or removes something saved.
it.each([
	'contacts.createBatch',
	'contacts.delete',
	'companies.delete',
	'companies.addContact',
	'companies.addContactByEmail',
	'deals.moveToMilestone',
	'deals.delete',
	'tracks.update',
	'events.create',
	'events.update',
	'tasks.delete',
	'forms.addContact',
	'sequences.addContact',
	'lists.addContact',
	'customFields.update',
	'tickets.create',
	'tickets.delete',
	'products.replace',
	'products.delete',
	'products.removeFromContact',
	'broadcasts.send',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	[
		'contacts.create',
		{
			body: {
				properties: [{ name: 'email', value: 'a@example.org', type: 'SYSTEM' }],
				status: 'CONFIRMED',
			},
		},
		'body',
	],
	[
		'contacts.create',
		{
			body: {
				properties: [{ name: 'email', value: 'a@example.org', type: 'SYSTEM' }],
				tags: ['1st'],
			},
		},
		'body.tags.0',
	],
	['contacts.create', { body: { properties: [] } }, 'body.properties'],
	[
		'contacts.create',
		{ body: { properties: [{ name: 'Size', value: 'L', type: 'CUSTOM' }] } },
		'body.properties.0.field_type',
	],
	[
		'contacts.create',
		{
			body: {
				properties: [
					{
						name: 'email',
						value: 'a@example.org',
						type: 'SYSTEM',
						subtype: 'work',
					},
				],
			},
		},
		'body.properties.0.subtype',
	],
	[
		'contacts.create',
		{ body: { properties: [{ name: 'address', value: 'Main Street 1' }] } },
		'body.properties.0.value',
	],
	[
		'contacts.createBatch',
		{
			body: {
				contacts: [
					{
						properties: [
							{ name: 'email', value: 'a@example.org', type: 'SYSTEM' },
						],
					},
				],
				callbackURL: 'https://example.org',
			},
		},
		'body',
	],
	['contacts.update', { body: { id: 1, properties: [] } }, 'body.properties'],
	[
		'contacts.update',
		{
			body: {
				id: 0,
				properties: [{ name: 'email', value: 'a@example.org', type: 'SYSTEM' }],
			},
		},
		'body.id',
	],
	[
		'deals.create',
		{ body: { name: 'Sample', amount: 1, milestoneLabelName: 'New' } },
		'body.track_id',
	],
	[
		'deals.create',
		{
			body: {
				name: 'Sample',
				amount: 1,
				milestoneLabelName: 'New',
				track_id: 1,
				track_name: 'Default',
			},
		},
		'body.track_id',
	],
	[
		'deals.create',
		{
			body: {
				name: 'Sample',
				amount: 1,
				milestoneLabelName: 'New',
				track_id: 1,
				id: 7,
			},
		},
		'body',
	],
	['deals.update', { body: { id: 1 } }, 'body'],
	['deals.update', { body: { id: 1, milestoneLabelName: 'Won' } }, 'body'],
	[
		'deals.update',
		{ body: { id: 1, closed_date: 1542868560000 } },
		'body.closed_date',
	],
	['tracks.update', { body: { id: 1, milestones: [] } }, 'body.milestones'],
	[
		'events.create',
		{
			body: {
				name: 'Visit',
				start_time: 1542868560000,
				end_time: 1542868560,
				owner_id: 5,
			},
		},
		'body.start_time',
	],
	[
		'events.create',
		{
			body: {
				name: 'Visit',
				start_time: 1542868560,
				end_time: 1542868559,
				owner_id: 5,
			},
		},
		'body.end_time',
	],
	[
		'events.list',
		{ start_time: 1542220200, end_time: 1542824999 },
		'start_time',
	],
	['tasks.update', { body: { id: 1 } }, 'body'],
	[
		'notes.create',
		{
			body: { parentId: 1, subject: 'Hi', content: '<p>@sam please call</p>' },
		},
		'body.content',
	],
	['notes.create', { body: { parentId: 1, subject: '@sam' } }, 'body.subject'],
	[
		'customFields.create',
		{
			body: {
				field_label: 'Test field',
				scope: 'CONTACT',
				field_description: 'This is Test Field',
				field_type: 'TEXTAREA',
				is_required: 'true',
				is_searchable: 'true',
				id: 5,
			},
		},
		'body',
	],
	[
		'contacts.create',
		{ body: { properties: [{ name: 'email', value: 'not an email' }] } },
		'body.properties.0.value',
	],
	[
		'contacts.update',
		{
			body: {
				id: 1,
				properties: [{ name: 'unsubscribeList', value: '[]', type: 'SYSTEM' }],
			},
		},
		'body.properties.0.name',
	],
	[
		'contacts.update',
		{ body: { id: 1, properties: [{ name: 'Status', value: 'CONFIRMED' }] } },
		'body.properties.0.name',
	],
	[
		'contacts.update',
		{ body: { id: 1, properties: [{ name: 'email', value: '' }] } },
		'body.properties.0.value',
	],
	[
		'contacts.createBatch',
		{
			body: {
				contacts: [
					{
						properties: [
							{ name: 'email', value: 'a@example.org', type: 'SYSTEM' },
						],
					},
					{
						properties: [
							{ name: 'email', value: 'A@example.org', type: 'SYSTEM' },
						],
					},
				],
			},
		},
		'body.contacts',
	],
	[
		'events.update',
		{
			body: {
				id: '5270109991993344',
				name: 'sampleEvent',
				start_time: '1542868560',
				end_time: '1542868560',
				source_type: 'API',
				owner_id: '5676618345349120',
				created_time: '1542782746',
			},
		},
		'body.contact_ids',
	],
	[
		'notes.create',
		{ body: { parentId: 1, subject: 'Hi', content: 'hi &#64;sam' } },
		'body.content',
	],
	[
		'notes.create',
		{ body: { parentId: 1, subject: 'Hi', content: 'hi @<b>sam</b>' } },
		'body.content',
	],
	[
		'notes.create',
		{ body: { parentId: 1, subject: 'Hi', content: '<i>hi</i>&#x40;sam' } },
		'body.content',
	],
	[
		'notes.create',
		{ body: { parentId: 1, subject: 'Hi', content: '&amp;#64;sam' } },
		'body.content',
	],
	[
		'notes.create',
		{ body: { parentId: 1, subject: 'Hi', content: '&commat;sam' } },
		'body.content',
	],
	[
		'notes.create',
		{ body: { parentId: 1, subject: 'Hi', content: 'hi @Élodie' } },
		'body.content',
	],
	[
		'notes.create',
		{ body: { parentId: 1, subject: 'Hi', content: 'hi @Иван' } },
		'body.content',
	],
	[
		'notes.create',
		{ body: { parentId: 1, subject: 'Hi', content: 'hi @&#115;am' } },
		'body.content',
	],
	[
		'notes.create',
		{ body: { parentId: 1, subject: 'Hi', content: 'hi &#64;&#x73;am' } },
		'body.content',
	],
	[
		'notes.create',
		{ body: { parentId: 1, subject: 'Hi', content: 'cc-@sam' } },
		'body.content',
	],
	[
		'notes.create',
		{ body: { parentId: 1, subject: 'Hi', content: 'Sent.@sam' } },
		'body.content',
	],
	[
		'notes.create',
		{ body: { parentId: 1, subject: 'Hi', content: 'hi @&eacute;lodie' } },
		'body.content',
	],
	[
		'broadcasts.send',
		{
			recipients: 3,
			body: {
				emailIds: ['a@acme.test'],
				template_id: 1,
				from_email: 'b@acme.test',
			},
		},
		'recipients',
	],
	[
		'broadcasts.send',
		{
			body: {
				emailIds: ['a@acme.test'],
				template_id: 1,
				from_email: 'b@acme.test',
			},
		},
		'recipients',
	],
	[
		'broadcasts.send',
		{
			recipients: 101,
			body: {
				emailIds: [
					'a0@acme.test',
					'a1@acme.test',
					'a2@acme.test',
					'a3@acme.test',
					'a4@acme.test',
					'a5@acme.test',
					'a6@acme.test',
					'a7@acme.test',
					'a8@acme.test',
					'a9@acme.test',
					'a10@acme.test',
					'a11@acme.test',
					'a12@acme.test',
					'a13@acme.test',
					'a14@acme.test',
					'a15@acme.test',
					'a16@acme.test',
					'a17@acme.test',
					'a18@acme.test',
					'a19@acme.test',
					'a20@acme.test',
					'a21@acme.test',
					'a22@acme.test',
					'a23@acme.test',
					'a24@acme.test',
					'a25@acme.test',
					'a26@acme.test',
					'a27@acme.test',
					'a28@acme.test',
					'a29@acme.test',
					'a30@acme.test',
					'a31@acme.test',
					'a32@acme.test',
					'a33@acme.test',
					'a34@acme.test',
					'a35@acme.test',
					'a36@acme.test',
					'a37@acme.test',
					'a38@acme.test',
					'a39@acme.test',
					'a40@acme.test',
					'a41@acme.test',
					'a42@acme.test',
					'a43@acme.test',
					'a44@acme.test',
					'a45@acme.test',
					'a46@acme.test',
					'a47@acme.test',
					'a48@acme.test',
					'a49@acme.test',
					'a50@acme.test',
					'a51@acme.test',
					'a52@acme.test',
					'a53@acme.test',
					'a54@acme.test',
					'a55@acme.test',
					'a56@acme.test',
					'a57@acme.test',
					'a58@acme.test',
					'a59@acme.test',
					'a60@acme.test',
					'a61@acme.test',
					'a62@acme.test',
					'a63@acme.test',
					'a64@acme.test',
					'a65@acme.test',
					'a66@acme.test',
					'a67@acme.test',
					'a68@acme.test',
					'a69@acme.test',
					'a70@acme.test',
					'a71@acme.test',
					'a72@acme.test',
					'a73@acme.test',
					'a74@acme.test',
					'a75@acme.test',
					'a76@acme.test',
					'a77@acme.test',
					'a78@acme.test',
					'a79@acme.test',
					'a80@acme.test',
					'a81@acme.test',
					'a82@acme.test',
					'a83@acme.test',
					'a84@acme.test',
					'a85@acme.test',
					'a86@acme.test',
					'a87@acme.test',
					'a88@acme.test',
					'a89@acme.test',
					'a90@acme.test',
					'a91@acme.test',
					'a92@acme.test',
					'a93@acme.test',
					'a94@acme.test',
					'a95@acme.test',
					'a96@acme.test',
					'a97@acme.test',
					'a98@acme.test',
					'a99@acme.test',
					'a100@acme.test',
				],
				template_id: 1,
				from_email: 'b@acme.test',
			},
		},
		'recipients',
	],
	[
		'broadcasts.send',
		{
			recipients: 100,
			body: {
				emailIds: [
					'a0@acme.test',
					'a1@acme.test',
					'a2@acme.test',
					'a3@acme.test',
					'a4@acme.test',
					'a5@acme.test',
					'a6@acme.test',
					'a7@acme.test',
					'a8@acme.test',
					'a9@acme.test',
					'a10@acme.test',
					'a11@acme.test',
					'a12@acme.test',
					'a13@acme.test',
					'a14@acme.test',
					'a15@acme.test',
					'a16@acme.test',
					'a17@acme.test',
					'a18@acme.test',
					'a19@acme.test',
					'a20@acme.test',
					'a21@acme.test',
					'a22@acme.test',
					'a23@acme.test',
					'a24@acme.test',
					'a25@acme.test',
					'a26@acme.test',
					'a27@acme.test',
					'a28@acme.test',
					'a29@acme.test',
					'a30@acme.test',
					'a31@acme.test',
					'a32@acme.test',
					'a33@acme.test',
					'a34@acme.test',
					'a35@acme.test',
					'a36@acme.test',
					'a37@acme.test',
					'a38@acme.test',
					'a39@acme.test',
					'a40@acme.test',
					'a41@acme.test',
					'a42@acme.test',
					'a43@acme.test',
					'a44@acme.test',
					'a45@acme.test',
					'a46@acme.test',
					'a47@acme.test',
					'a48@acme.test',
					'a49@acme.test',
					'a50@acme.test',
					'a51@acme.test',
					'a52@acme.test',
					'a53@acme.test',
					'a54@acme.test',
					'a55@acme.test',
					'a56@acme.test',
					'a57@acme.test',
					'a58@acme.test',
					'a59@acme.test',
					'a60@acme.test',
					'a61@acme.test',
					'a62@acme.test',
					'a63@acme.test',
					'a64@acme.test',
					'a65@acme.test',
					'a66@acme.test',
					'a67@acme.test',
					'a68@acme.test',
					'a69@acme.test',
					'a70@acme.test',
					'a71@acme.test',
					'a72@acme.test',
					'a73@acme.test',
					'a74@acme.test',
					'a75@acme.test',
					'a76@acme.test',
					'a77@acme.test',
					'a78@acme.test',
					'a79@acme.test',
					'a80@acme.test',
					'a81@acme.test',
					'a82@acme.test',
					'a83@acme.test',
					'a84@acme.test',
					'a85@acme.test',
					'a86@acme.test',
					'a87@acme.test',
					'a88@acme.test',
					'a89@acme.test',
					'a90@acme.test',
					'a91@acme.test',
					'a92@acme.test',
					'a93@acme.test',
					'a94@acme.test',
					'a95@acme.test',
					'a96@acme.test',
					'a97@acme.test',
					'a98@acme.test',
					'a99@acme.test',
					'a100@acme.test',
				],
				template_id: 1,
				from_email: 'b@acme.test',
			},
		},
		'body.emailIds',
	],
	['customFields.update', { body: { id: 5, scope: 'DEAL' } }, 'body'],
	[
		'customFields.update',
		{ body: { id: 5, field_label: 'Size' } },
		'body.scope',
	],
	[
		'products.create',
		{ body: { name: 'Cup', discount: 5 } },
		'body.discount_type',
	],
	[
		'products.create',
		{ body: { name: 'Cup', discount: 150, discount_type: 'PERCENTAGE' } },
		'body.discount',
	],
	['products.replace', { id: 1, body: { name: 'Cup' } }, 'body.price'],
	[
		'products.addToContact',
		{ contactId: 1, body: { productId: 2 } },
		'body.isSubscribed',
	],
	[
		'broadcasts.send',
		{
			recipients: 1,
			body: { emailIds: [], template_id: 1, from_email: 'a@example.org' },
		},
		'body.emailIds',
	],
	[
		'broadcasts.send',
		{
			recipients: 2,
			body: {
				emailIds: ['a@example.org', 'A@example.org'],
				template_id: 1,
				from_email: 'a@example.org',
			},
		},
		'body.emailIds',
	],
])('%s refuses %j', async (id, args, place) => {
	const spy = mock();
	await expect(call(id, args)).rejects.toThrow('input at ' + place + '.');
	expect(spy).not.toHaveBeenCalled();
});

it('takes a blank answer where the reply says nothing', async () => {
	const change = cases.find((c) => byId[c.id]!.empty && !c.before)!;
	for (const body of ['', ' ', '{}', 'true', 'null']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect(await call(change.id, change.args)).toBeNull();
	}
	for (const body of ['false', '0', '"Failed"']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect((await refusal(change)).message).toContain(
			'in a way it does not document. Check the outcome before retrying',
		);
	}
	for (const body of ['<html>', '{"id":']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect((await refusal(change)).message).toContain(
			'accepted ' + change.id + ", but its reply couldn't be read",
		);
	}
	mock().mockResolvedValueOnce(
		Response.json({ error: { message: 'private' } }),
	);
	const { message } = await refusal(change);
	expect(message).toContain(change.id + ' with a refusal');
	expect(message).not.toContain('private');
});

it.each([
	[{ message: 'Invalid Access' }, 'The key is not accepted'],
	[
		{ message: 'A Contact with this email address already exists' },
		'There is one with this email address or name already',
	],
	[
		{ error: 'Invalid input. Please provide all the required fields.' },
		'A required field is missing',
	],
])('explains %j', async (body, text) => {
	mock().mockResolvedValueOnce(Response.json(body, { status: 403 }));
	const { message } = await refusal(byRisk('destructive'));
	expect(message).toContain(text);
});
it('repeats no name that this plugin does not know', async () => {
	const c = cases.find((x) => x.args.body && !Array.isArray(x.args.body))!;
	const wrong = { ...(c.args.body as Json), 'jo@acme.test': 1, Sam_Doe: 1 };
	const error = await call(c.id, { ...c.args, body: wrong }).catch((e) => e);
	expect(error.message).toContain('has a field that this does not know');
	expect(error.message).not.toMatch(/acme|Sam/);
});
it('never retries a throttled write and warns after an uncertain one', async () => {
	const c = byRisk('destructive');
	mock()
		.mockResolvedValueOnce(Response.json({}, { status: 429 }))
		.mockRejectedValueOnce(new Error('private'))
		.mockResolvedValueOnce(Response.json({}, { status: 502 }));
	const error = await refusal(c);
	expect(await errorHandlers.RATE_LIMIT.handler(error)).toEqual({
		maxRetries: 0,
	});
	for (let i = 0; i < 2; i++)
		await expect(call(c.id, c.args)).rejects.toThrow(
			'Check the outcome before retrying',
		);
});

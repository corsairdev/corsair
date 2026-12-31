import { createCorsair, processWebhook } from 'corsair';
import { awork } from './index';

const plugin = awork();
const contract = plugin.webhookContract!;
const secret = 'a-made-up-secret';
const HEADER = 'x-awork-secret';
const delivery = (value: object, by = secret) => ({
	rawBody: JSON.stringify(value),
	query: {},
	url: 'https://hooks.example.org/a',
	headers: { 'content-type': 'application/json', [HEADER]: by } as Record<
		string,
		string
	>,
});

// The envelope and the project are those of the guide of awork. The other records follow its API reference.
const id = '123e4567-e89b-12d3-a456-426614174000';
const other = '123e4567-e89b-12d3-a456-426614174001';
const project = {
	id,
	createdBy: id,
	projectStatus: {
		type: 'not-started',
		name: 'private',
		id: 'fb7de344-aa95-4d75-ae1b-c7c01393f267',
	},
	members: [{ id, userId: id, firstName: 'private', lastName: 'private' }],
	projectStatusId: other,
	companyId: other,
	name: 'private',
};
const projectIds = { statusId: other, companyId: other };
const task = {
	id,
	name: 'private',
	description: 'private',
	projectId: other,
	project: { id: other, name: 'private' },
	taskStatusId: other,
};
const taskIds = { projectId: other, statusId: other };
const comment = {
	id,
	message: 'private',
	userId: other,
	project: { id: other, name: 'private' },
	task: null,
};
const entry = {
	id,
	note: 'private',
	userId: other,
	projectId: other,
	taskId: id,
	duration: 60,
};
const absence = { id, userId: other, description: 'private', deletedBy: id };
const person = {
	id,
	firstName: 'private',
	lastName: 'private',
	userContactInfos: [{ value: 'private@example.org' }],
};
const company = { id, name: 'private', description: 'private' };
const samples: [string, string, object, object][] = [
	['absence_added', 'absence.added', absence, { userId: other }],
	['absence_updated', 'absence.updated', absence, { userId: other }],
	['absence_deleted', 'absence.deleted', absence, { userId: other }],
	['company_added', 'company.added', company, {}],
	['company_updated', 'company.updated', company, {}],
	['company_type_changed', 'company.typeChanged', company, {}],
	['company_deleted', 'company.deleted', company, {}],
	['project_added', 'project.added', project, projectIds],
	['project_updated', 'project.updated', project, projectIds],
	['project_status_changed', 'project.statusChanged', project, projectIds],
	['project_type_changed', 'project.typeChanged', project, projectIds],
	['project_deleted', 'project.deleted', project, projectIds],
	[
		'project_comment_added',
		'project.commentAdded',
		comment,
		{ userId: other, projectId: other },
	],
	[
		'projectmember_added',
		'project.memberAdded',
		{ id, userId: other, projectId: id },
		{ userId: other, projectId: id },
	],
	[
		'projectmember_deleted',
		'project.memberRemoved',
		{ id, userId: other, projectId: id },
		{ userId: other, projectId: id },
	],
	['task_added', 'task.added', task, taskIds],
	['task_updated', 'task.updated', task, taskIds],
	['task_status_changed', 'task.statusChanged', task, taskIds],
	['task_type_changed', 'task.typeChanged', task, taskIds],
	['task_deleted', 'task.deleted', task, taskIds],
	[
		'task_comment_added',
		'task.commentAdded',
		{ ...comment, task: { id: other, name: 'private' } },
		{ userId: other, projectId: other, taskId: other },
	],
	[
		'taskassignment_added',
		'task.assigneeAdded',
		{ id, userId: other, taskId: id },
		{ userId: other, taskId: id },
	],
	[
		'taskassignment_deleted',
		'task.assigneeRemoved',
		{ id, userId: other, taskId: id },
		{ userId: other, taskId: id },
	],
	[
		'tasklist_added',
		'taskList.added',
		{ id, name: 'private', projectId: other },
		{ projectId: other },
	],
	[
		'tasklist_updated',
		'taskList.updated',
		{ id, name: 'private', projectId: other },
		{ projectId: other },
	],
	[
		'tasklist_deleted',
		'taskList.deleted',
		{ id, name: 'private', projectId: other },
		{ projectId: other },
	],
	[
		'timetracking_added',
		'timeEntry.added',
		entry,
		{ userId: other, projectId: other, taskId: id },
	],
	[
		'timetracking_updated',
		'timeEntry.updated',
		entry,
		{ userId: other, projectId: other, taskId: id },
	],
	[
		'timetracking_type_changed',
		'timeEntry.typeChanged',
		entry,
		{ userId: other, projectId: other, taskId: id },
	],
	[
		'timetracking_deleted',
		'timeEntry.deleted',
		entry,
		{ userId: other, projectId: other, taskId: id },
	],
	['user_added', 'user.added', person, {}],
	['user_updated', 'user.updated', person, {}],
	['user_status_changed', 'user.statusChanged', person, {}],
	['user_activation_changed', 'user.activationChanged', person, {}],
	['user_deleted', 'user.deleted', person, {}],
];
const names = samples.map(([event]) => event);
const wrap = (eventType: string, entity: object | null) => ({
	timestamp: '2025-07-24T14:28:39.5966465+00:00',
	eventType,
	entity,
	entityId: id,
	entityType: 'project',
	entityLink: `https://example.awork.com/projects/${id}`,
	traceId: '5a8e9540f698455b48cd092811ade4e9',
	triggeredBy: { id: other, firstName: 'private', lastName: 'private' },
	changes: [
		{ property: 'ClosedBy', new: 'private' },
		{ property: 'Name', old: 'private', new: 'private' },
	],
});
const common = {
	id,
	entityType: 'project',
	time: '2025-07-24T14:28:39.5966465+00:00',
	link: `https://example.awork.com/projects/${id}`,
	actorId: other,
	changed: ['ClosedBy', 'Name'],
};
type Handler = {
	handler(ctx: object, request: object): Promise<{ data: object }>;
};
const handle = (path: string, value: object) => {
	const [group = '', name = ''] = path.split('.');
	const tree = plugin.webhooks as object as Record<
		string,
		Record<string, Handler>
	>;
	return tree[group]![name]!.handler(
		{ key: secret },
		{ ...delivery(value), payload: value },
	);
};
const receive = (value: object, by = secret, hooks = {}) => {
	const corsair = createCorsair({
		plugins: [awork({ webhookSecret: secret, webhookHooks: hooks })],
	});
	const { headers, rawBody } = delivery(value, by);
	return processWebhook(corsair, headers, rawBody);
};

it.each(samples)('reads %s as %s', async (event, path, entity, expected) => {
	const value = wrap(event, entity);
	const request = delivery(value);
	expect(await contract.verify(request, secret)).toBe(true);
	expect(contract.eventName(request)).toBe(path);
	expect(await receive(value)).toMatchObject({
		plugin: 'awork',
		action: path,
		response: { success: true },
	});
	const { data } = await handle(path, value);
	// Nothing beyond ids, states and names of fields.
	expect(JSON.parse(JSON.stringify(data))).toEqual({
		event,
		...common,
		...expected,
	});
	expect(plugin.webhookSchemas![path]!.payload!.safeParse(data).success).toBe(
		true,
	);
});

it('has a sample for every event', () => {
	expect(samples.map(([, path]) => path).sort()).toEqual(
		Object.keys(plugin.webhookSchemas!).sort(),
	);
});

it('keeps an event with odd or missing fields', async () => {
	for (const odd of [
		{ entity: null, changes: null, triggeredBy: null },
		{ entity: 'x', changes: 'x', triggeredBy: 7, entityLink: 7 },
		{ entity: { projectId: 7, project: 'x' }, changes: [{}] },
	])
		await expect(
			handle('task.updated', { ...wrap('task_updated', null), ...odd }),
		).resolves.toMatchObject({
			success: true,
			data: { id, projectId: undefined },
		});
});

it('refuses another secret, and a missing or doubled header', async () => {
	const good = delivery(wrap('task_added', task));
	for (const [request, by] of [
		[good, 'another'],
		[good, ''],
		[{ ...good, headers: {} }, secret],
		[{ ...good, headers: { [HEADER]: '' } }, ''],
		[
			{ ...good, headers: { ...good.headers, 'X-Awork-Secret': secret } },
			secret,
		],
		[{ ...good, headers: { [HEADER]: `${secret} ` } }, secret],
	] as const)
		expect(await contract.verify(request, by)).toBe(false);
	const result = await receive(wrap('task_added', task), 'another');
	expect(result.response).toMatchObject({ success: false, statusCode: 401 });
});

it('leaves alone what is not one of its events', () => {
	const matches = (headers: object, body: object) =>
		plugin.pluginWebhookMatcher!({ headers, body } as never);
	const value = wrap('task_added', task);
	const { headers } = delivery(value);
	expect(matches(headers, value)).toBe(true);
	expect(matches({}, value)).toBe(false);
	for (const wrong of [
		{ ...value, eventType: 'agent_run_completed' },
		{ ...value, entityId: '' },
		{ hello: 'world' },
	]) {
		expect(matches(headers, wrong)).toBe(false);
		expect(contract.eventName(delivery(wrong))).toBeNull();
	}
});

describe('hooks of your own', () => {
	it('get ids and states, and hand on what they change', async () => {
		const seen = jest.fn();
		const after = jest.fn();
		await receive(wrap('task_added', task), secret, {
			task: {
				added: {
					before: (ctx: object, args: { payload: object }) => {
						seen(args.payload);
						return {
							ctx,
							args: { ...args, payload: { ...args.payload, statusId: 'mine' } },
							continue: true,
						};
					},
					after: (_: object, response: { data: object }) =>
						after(response.data),
				},
			},
		});
		expect(seen).toHaveBeenCalledTimes(1);
		expect(JSON.stringify(seen.mock.calls)).not.toContain('private');
		expect(after).toHaveBeenCalledWith(
			expect.objectContaining({ id, statusId: 'mine' }),
		);
	});

	it('never see a delivery with a wrong secret', async () => {
		const before = jest.fn();
		await receive(wrap('task_added', task), 'another', {
			task: { added: { before } },
		});
		expect(before).not.toHaveBeenCalled();
	});
});

describe('setting up a webhook', () => {
	const ctx = { key: JSON.stringify({ key: 'fixture' }) };
	const target = 'https://hooks.example.org/ours';
	const form = {
		name: 'Corsair',
		uri: target,
		events: names.join(),
		isActive: true,
		onlyTriggerForMainEntityChanges: false,
		authenticationType: 'header',
		authentication: `${HEADER}=hub`,
	};
	const hook = (hookId: string, more = {}) => ({
		id: hookId,
		...form,
		...more,
	});
	const mine = {
		uri: 'https://example.org/mine',
		authentication: 'x=y',
		events: 'task_added',
	};
	let there: (ReturnType<typeof hook> | object)[];
	let offered: string[];
	let calls: string[];
	let answers: Record<string, () => Response>;
	beforeEach(() => {
		calls = [];
		answers = {};
		offered = [...names, 'agent_run_failed'];
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
			expect(init?.headers).toMatchObject({ Authorization: 'Bearer fixture' });
			const { pathname, searchParams } = new URL(String(url));
			const path = pathname.replace('/api/v1/webhooks', '');
			const call = `${init?.method} ${path}`.trim();
			if (init?.method !== 'GET') calls.push(call);
			if (answers[call]) return answers[call]();
			if (path === '/eventtypes') return Response.json(offered);
			const hookId = path.slice(1);
			const body = init?.body && JSON.parse(String(init.body));
			const has = (one: object) => 'id' in one && one.id === hookId;
			if (init?.method === 'POST') {
				there = [...there, { id: 'new', ...body }];
				return Response.json({ id: 'new', ...body });
			}
			if (init?.method === 'PUT') {
				there = there.map((one) => (has(one) ? { id: hookId, ...body } : one));
				return Response.json(there.find(has));
			}
			if (init?.method === 'DELETE') {
				const found = there.some(has);
				there = there.filter((one) => !has(one));
				return new Response(null, { status: found ? 204 : 404 });
			}
			const size = Number(searchParams.get('pageSize'));
			const from = (Number(searchParams.get('page')) - 1) * size;
			return Response.json(there.slice(from, from + size));
		});
	});
	afterEach(() => jest.restoreAllMocks());
	const subscribe = (current?: { vendorId: string }) =>
		contract.subscribe!(ctx, { target, secret: 'hub', resource: '', current });
	const saved = (hookId: string) => ({ vendorId: `${hookId} ${target}` });

	it('makes one that a delivery then fits', async () => {
		there = [hook('a', mine)];
		await expect(subscribe()).resolves.toEqual(saved('new'));
		expect(there).toEqual([hook('a', mine), hook('new')]);
		expect(
			await contract.verify(
				delivery({}, form.authentication.split('=')[1]),
				'hub',
			),
		).toBe(true);
	});

	it('takes the one that is there as it is', async () => {
		there = [
			hook('b', { events: [...names].reverse().join(', '), name: 'Renamed' }),
		];
		await expect(subscribe()).resolves.toEqual(saved('b'));
		expect(calls).toEqual([]);
	});

	it.each([
		['switched off', { isActive: false }],
		['with another secret', { authentication: `${HEADER}=old` }],
		['without a secret', { authenticationType: 'none', authentication: null }],
		['with too few events', { events: 'task_added' }],
	])('repairs one %s, and keeps its name', async (_, wrong) => {
		const own = { name: 'Renamed', onlyTriggerForMainEntityChanges: true };
		there = [hook('b', { ...own, ...wrong })];
		await expect(subscribe({ vendorId: `b ${target}` })).resolves.toEqual(
			saved('b'),
		);
		expect(calls).toEqual(['PUT /b']);
		expect(there).toEqual([hook('b', own)]);
	});

	it('looks at every page', async () => {
		there = [
			...Array.from({ length: 100 }, (_, n) => ({ id: `x${n}`, uri: null })),
			hook('b'),
		];
		await expect(subscribe()).resolves.toEqual(saved('b'));
		expect(calls).toEqual([]);
	});

	it('asks only for events the workspace has', async () => {
		there = [];
		offered = ['task_added', 'agent_run_failed'];
		await subscribe();
		expect(there).toEqual([hook('new', { events: 'task_added' })]);
		offered = ['agent_run_failed'];
		await expect(subscribe()).rejects.toMatchObject({ code: 'not_supported' });
	});

	it('keeps the saved one and removes a second one', async () => {
		there = [hook('b'), hook('c')];
		await expect(subscribe({ vendorId: `c ${target}` })).resolves.toEqual(
			saved('c'),
		);
		expect(there).toEqual([hook('c')]);
	});

	it('takes a changed one back without its ID', async () => {
		there = [hook('b', { isActive: false }), hook('c')];
		answers['PUT /b'] = () => Response.json(hook('b', { id: undefined }));
		await expect(subscribe()).resolves.toEqual(saved('b'));
		expect(calls).toEqual(['PUT /b', 'DELETE /c']);
	});

	it('does not count one that stays switched off', async () => {
		there = [];
		answers['POST'] = () => Response.json(hook('new', { isActive: false }));
		await expect(subscribe()).rejects.toThrow('could not be switched on');
		there = [hook('b', { isActive: false }), hook('c')];
		answers['PUT /b'] = () => Response.json(hook('b', { isActive: false }));
		await expect(subscribe()).rejects.toThrow('could not be switched on');
		expect(calls).toEqual(['POST', 'PUT /b']);
	});

	it('works when the second one cannot be removed', async () => {
		there = [hook('b'), hook('c')];
		answers['DELETE /c'] = () => new Response(null, { status: 500 });
		await expect(subscribe()).resolves.toEqual(saved('b'));
	});

	it('says which access is missing', async () => {
		there = [];
		answers.GET = () =>
			Response.json({ code: 'unauthorized' }, { status: 401 });
		await expect(subscribe()).rejects.toMatchObject({
			name: 'WebhookSubscribeError',
			code: 'missing_scope',
			scope: 'workspace:write',
		});
		answers.GET = () =>
			Response.json({ message: 'Unauthorized' }, { status: 401 });
		await expect(subscribe()).rejects.toMatchObject({ status: 401 });
	});

	it('removes every one at its own address, and no other', async () => {
		there = [hook('a', mine), hook('b'), hook('c')];
		await contract.unsubscribe!(ctx, { vendorId: `b ${target}`, resource: '' });
		expect(there).toEqual([hook('a', mine)]);
		await contract.unsubscribe!(ctx, { vendorId: `b ${target}`, resource: '' });
		expect(there).toEqual([hook('a', mine)]);
	});
});

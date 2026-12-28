import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { awork, aworkEndpointSchemas as schemas } from './index';

const api = createCorsair({
	plugins: [awork({ key: 'fixture', permissions: { mode: 'open' } })],
}).awork.api;
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const failure = (work: Promise<object | null>) =>
	work.then(
		() => new Error('no failure'),
		(error: Error) => error,
	);
const one = '5f0c2f6e-3f0b-4d57-9f0e-000000000001';
const two = '5f0c2f6e-3f0b-4d57-9f0e-000000000002';
const three = '5f0c2f6e-3f0b-4d57-9f0e-000000000003';
const sent = (call: number) => {
	const init = mock.mock.calls[call]![1];
	return init?.body ? JSON.parse(String(init.body)) : undefined;
};
/** Answers a read with the record, and a change with the record after it. */
const holds = (record: object) =>
	mock.mockImplementation(async (_, init) =>
		Response.json(
			init?.method === 'GET'
				? record
				: { ...record, ...JSON.parse(String(init?.body)) },
		),
	);

describe('a failed call', () => {
	const fail = (status: number, body: object | null, headers = {}) =>
		mock.mockResolvedValueOnce(
			new Response(body && JSON.stringify(body), { status, headers }),
		);
	it.each([
		[
			{ message: 'Unauthorized' },
			401,
			'the API key or the sign-in was not accepted',
		],
		[null, 401, 'the API key or the sign-in was not accepted'],
		[
			{ code: 'workspaceid-missing', description: 'private' },
			401,
			'was not accepted',
		],
		[
			{ code: 'something-new', description: 'private' },
			403,
			'do not allow this',
		],
		[{ code: '', description: 'private' }, 401, 'was not accepted'],
		[{ code: 'unauthorized', description: 'private' }, 403, 'may not do that'],
		[{ code: 'insufficient-subscription-level' }, 403, 'plan does not include'],
	])('with 401 and %j counts as %i', async (body, status, words) => {
		fail(401, body);
		const error = await failure(api.users.me({}));
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status });
		expect(error.message).toContain(words);
		expect(error.message).not.toContain('private');
	});
	it('names the fields that were not accepted, and no text of awork', async () => {
		fail(400, {
			code: 'validation-failed',
			description: 'private',
			validationErrors: [{ property: 'DueOn', message: 'private' }, null],
		});
		const error = await failure(api.tasks.create({ name: 'A' }));
		expect(error.message).toBe(
			'awork tasks.create failed (400 validation-failed): a value was not accepted. Check DueOn.',
		);
	});
	it('says how long to wait after too many calls', async () => {
		const change = () => failure(api.tasks.create({ name: 'A' }));
		fail(429, null, { 'RateLimit-Reset': '7' });
		expect(await change()).toMatchObject({ status: 429, retryAfter: 7000 });
		fail(500, null, { 'RateLimit-Reset': '7' });
		expect(await change()).toMatchObject({
			status: 500,
			retryAfter: undefined,
		});
	});
	it('says when only a part was done', async () => {
		mock.mockResolvedValueOnce(new Response(null, { status: 207 }));
		const error = await failure(
			api.tasks.delete({ taskIds: [one, two], deleteTimeTrackings: false }),
		);
		expect(error.message).toBe(
			'awork tasks.delete: only part of it was done. Check the outcome before retrying.',
		);
	});
});

it('asks for 100 at a time unless told otherwise', async () => {
	mock.mockImplementation(async () => Response.json([]));
	await api.projects.list({ filterby: "name eq 'R&D'" });
	await api.projects.list({ pageSize: 7, page: 2 });
	await api.projects.listMembers({ projectId: one });
	const queries = mock.mock.calls.map(
		([url]) => new URL(String(url)).searchParams,
	);
	expect(Object.fromEntries(queries[0]!)).toEqual({
		pageSize: '100',
		filterby: "name eq 'R&D'",
	});
	expect(Object.fromEntries(queries[1]!)).toEqual({ pageSize: '7', page: '2' });
	expect([...queries[2]!]).toEqual([]);
});

describe('a new task', () => {
	beforeEach(() => holds({ id: three }));
	it('is private without a project', async () => {
		await api.tasks.create({ name: 'A' });
		expect(sent(0)).toEqual({ name: 'A', baseType: 'private' });
	});
	it('belongs to the project it is made in', async () => {
		await api.tasks.create({ name: 'A', projectId: one });
		expect(sent(0)).toEqual({
			name: 'A',
			baseType: 'projecttask',
			entityId: one,
		});
	});
});

describe('an update', () => {
	const project = {
		id: one,
		name: 'A',
		timeBudget: 60,
		description: null,
		color: 'red',
	};
	it('leaves the budget of a retainer project alone', async () => {
		holds({ ...project, isRetainer: true });
		await api.projects.update({ projectId: one, color: 'blue' });
		expect(sent(1)).toEqual({ name: 'A', description: null, color: 'blue' });
		const error = await failure(
			api.projects.update({ projectId: one, timeBudget: 5 }),
		);
		expect(error.message).toContain(
			'comes from its retainers. Nothing was changed.',
		);
		expect(mock).toHaveBeenCalledTimes(3);
	});
	it('does not make a public project with tracked time private', async () => {
		const change = () =>
			api.projects.update({ projectId: one, isPrivate: true });
		holds({ ...project, isPrivate: false, trackedDuration: 60 });
		const error = await failure(change());
		expect(error.message).toBe(
			'awork projects.update: awork can delete the tracked time of a public project that becomes private. Move its time entries to another project first. Nothing was changed.',
		);
		expect(error).toHaveProperty('status', 400);
		expect(mock).toHaveBeenCalledTimes(1);
		await api.projects.update({ projectId: one, color: 'blue' });
		expect(sent(2)).toMatchObject({ isPrivate: false, color: 'blue' });
		for (const now of [
			{ isPrivate: false, trackedDuration: 0 },
			{ isPrivate: false, trackedDuration: null },
			{ isPrivate: true, trackedDuration: 60 },
		]) {
			holds({ ...project, ...now });
			await expect(change()).resolves.toMatchObject({ isPrivate: true });
		}
	});
	it('can take the client off a project', async () => {
		holds({ ...project, companyId: two });
		await api.projects.update({ projectId: one, companyId: null });
		expect(sent(1)).toMatchObject({ companyId: null });
	});
	it('does not touch a company of another workspace', async () => {
		holds({ id: one, name: 'A', isExternal: true });
		const error = await failure(
			api.companies.update({ companyId: one, name: 'B' }),
		);
		expect(error.message).toContain('belongs to another workspace');
		expect(mock).toHaveBeenCalledTimes(1);
	});
	it.each([[{}], [[]], [{ id: two, name: 'B' }]])(
		'stops when it reads %j',
		async (reply) => {
			mock.mockResolvedValueOnce(Response.json(reply));
			const error = await failure(api.tasks.update({ taskId: one, name: 'C' }));
			expect(error.message).toBe(
				'awork tasks.update: the record as it is now could not be read. Nothing was changed.',
			);
			expect(error).toHaveProperty('status', 400);
			expect(mock).toHaveBeenCalledTimes(1);
		},
	);
	it('does not say that a failed read may have changed something', async () => {
		mock.mockResolvedValueOnce(new Response(null, { status: 503 }));
		const error = await failure(api.tasks.update({ taskId: one, name: 'C' }));
		expect(error.message).not.toContain('Check the outcome');
		expect(error.message).toContain('Nothing was changed.');
		expect(error).toHaveProperty('status', 400);
	});
	it('waits for another one of the same record', async () => {
		let now: object = { id: one, name: 'A', description: 'old' };
		mock.mockImplementation(async (_, init) => {
			await new Promise((done) => setTimeout(done, 5));
			if (init?.method === 'PUT')
				now = { id: one, ...JSON.parse(String(init.body)) };
			return Response.json(now);
		});
		await Promise.all([
			api.tasks.update({ taskId: one, name: 'B' }),
			api.tasks.update({ taskId: one.toUpperCase(), description: 'new' }),
		]);
		expect(now).toEqual({ id: one, name: 'B', description: 'new' });
	});
	it('can hide a comment without changing its text or its author', async () => {
		holds({
			id: two,
			message: 'Hi',
			userId: three,
			previews: [],
			isHiddenForConnectUsers: false,
		});
		await api.tasks.updateComment({
			taskId: one,
			commentId: two,
			isHiddenForConnectUsers: true,
		});
		expect(sent(1)).toEqual({
			message: 'Hi',
			userId: three,
			previews: [],
			isHiddenForConnectUsers: true,
		});
	});
});

describe('the time of an entry', () => {
	const day = '2026-12-01T00:00:00Z';
	const whole = {
		id: one,
		timezone: 'Europe/Berlin',
		typeOfWorkId: two,
		startDateUtc: day,
		startTimeUtc: '22:00:00',
		endDateUtc: '2026-12-02T00:00:00Z',
		endTimeUtc: '01:00:00',
		duration: 9000,
		breakDuration: 1800,
	};
	const short = { ...whole, endDateUtc: null, endTimeUtc: null };
	const bare = { ...whole, startTimeUtc: null, endTimeUtc: null };
	const running = { ...short, duration: 0 };
	const TIMES = [
		'startDateUtc',
		'startTimeUtc',
		'endDateUtc',
		'endTimeUtc',
		'duration',
	];
	const start = '2026-12-03T10:00:00+02:00';
	const started = {
		startDateUtc: '2026-12-03T08:00:00Z',
		startTimeUtc: '08:00:00',
	};
	const kept = {
		startDateUtc: '2026-12-01T22:00:00Z',
		startTimeUtc: '22:00:00',
	};
	const end = '2026-12-03T12:00:00Z';
	const ended = { endDateUtc: end, endTimeUtc: '12:00:00' };
	const moved = { endDateUtc: '2026-12-03T11:00:00Z', endTimeUtc: '11:00:00' };
	it.each([
		[
			'stays without a new one',
			whole,
			{ note: 'x' },
			{ ...whole, duration: undefined },
		],
		['stays for a timer', running, { note: 'x' }, { ...running }],
		['moves with its breaks', whole, { start }, { ...started, ...moved }],
		[
			'moves without times of day',
			bare,
			{ start },
			{ ...started, duration: 9000 },
		],
		['moves for a timer', running, { start }, { ...started, duration: 0 }],
		['gets another end', whole, { end }, { ...kept, ...ended }],
		[
			'ends a paused timer when both are given',
			short,
			{ start, end },
			{ ...started, ...ended },
		],
		['gets a start and an end', bare, { start, end }, { ...started, ...ended }],
		[
			'gets another length',
			whole,
			{ duration: 60 },
			{ startDateUtc: day, startTimeUtc: '22:00:00', duration: 60 },
		],
		[
			'gets another length without a time of day',
			bare,
			{ duration: 60 },
			{ startDateUtc: day, startTimeUtc: null, duration: 60 },
		],
		[
			'gets a start and a length',
			whole,
			{ start, duration: 60 },
			{ ...started, duration: 60 },
		],
		[
			'gets an end and a length',
			whole,
			{ end, duration: 60 },
			{ ...ended, duration: 60 },
		],
	])('%s', async (_, before, change, expected) => {
		holds(before);
		await api.timeEntries.update({ timeEntryId: one, ...change });
		const body = sent(mock.mock.calls.length - 1);
		expect(
			Object.fromEntries(
				Object.entries(body).filter(([name]) => TIMES.includes(name)),
			),
		).toEqual(
			Object.fromEntries(
				Object.entries(expected).filter(([name]) => TIMES.includes(name)),
			),
		);
		if ('endDateUtc' in body && body.endDateUtc && 'startDateUtc' in body)
			expect(body).not.toHaveProperty('duration');
		expect(body).toMatchObject({
			timezone: 'Europe/Berlin',
			typeOfWorkId: two,
		});
		expect(body).not.toHaveProperty('start');
	});
	it.each([
		['the end of a timer', running, { end }, 'timer still runs'],
		[
			'the length of a timer',
			running,
			{ start, duration: 5 },
			'timer still runs',
		],
		[
			'a note on what may be a paused timer',
			short,
			{ note: 'x' },
			'timer.stop first',
		],
		[
			'a start for what may be a paused timer',
			short,
			{ start },
			'timer.stop first',
		],
		[
			'a length for what may be a paused timer',
			short,
			{ start, duration: 5 },
			'timer.stop first',
		],
		['an end without a start', bare, { end }, 'Give start too'],
		[
			'an end before the start',
			whole,
			{ end: '2026-12-01T21:00:00Z' },
			'end has to be after its start',
		],
	])('refuses %s', async (_, before, change, words) => {
		holds(before);
		const error = await failure(
			api.timeEntries.update({ timeEntryId: one, ...change }),
		);
		expect(error.message).toContain(words);
		expect(error.message).toContain('Nothing was changed.');
		expect(mock.mock.calls.every(([, init]) => init?.method === 'GET')).toBe(
			true,
		);
	});
	it('can be given as a length for a new entry', async () => {
		holds({ id: one });
		await api.timeEntries.create({
			userId: three,
			typeOfWorkId: two,
			timezone: 'Europe/Berlin',
			isBillable: true,
			start,
			duration: 60,
		});
		expect(sent(0)).toEqual({
			userId: three,
			typeOfWorkId: two,
			timezone: 'Europe/Berlin',
			isBillable: true,
			...started,
			duration: 60,
		});
	});
});

describe('an entry that was invoiced or belongs to a task', () => {
	const entry = {
		id: one,
		projectId: two,
		taskId: null,
		isBilled: true,
		isBillable: true,
		startDateUtc: '2026-12-01T00:00:00Z',
		startTimeUtc: '09:00:00',
		endDateUtc: '2026-12-01T00:00:00Z',
		endTimeUtc: '10:00:00',
		duration: 3600,
	};
	const start = '2026-12-01T08:00:00Z';
	const end = '2026-12-01T09:00:00Z';
	const update = (change: object) =>
		api.timeEntries.update({ timeEntryId: one, ...change });
	it.each([
		{ start },
		{ end: '2026-12-01T11:00:00Z' },
		{ duration: 60 },
		{ projectId: three },
		{ projectId: null },
		{ isBillable: false },
	])('needs isBilled for %j once it was invoiced', async (change) => {
		holds(entry);
		const error = await failure(update(change));
		expect(error.message).toContain(
			'it was invoiced already. Give isBilled too',
		);
		expect(error.message).toContain('Nothing was changed.');
		expect(error).toHaveProperty('status', 400);
		expect(mock).toHaveBeenCalledTimes(1);
		await update({ ...change, isBilled: true });
		expect(sent(2)).toMatchObject({ isBilled: true });
		holds({ ...entry, isBilled: false });
		await expect(update(change)).resolves.toBeTruthy();
	});
	it('takes a note without it', async () => {
		holds(entry);
		await update({ note: 'x' });
		expect(sent(1)).toMatchObject({ note: 'x', isBilled: true });
	});
	it('does not go to another project with its old task', async () => {
		holds({ ...entry, isBilled: false, taskId: three });
		for (const projectId of [one, null]) {
			const error = await failure(update({ projectId }));
			expect(error.message).toContain('Give taskId too');
			expect(error.message).toContain('Nothing was changed.');
		}
		expect(mock).toHaveBeenCalledTimes(2);
		await update({ projectId: one, taskId: null });
		expect(sent(3)).toMatchObject({ projectId: one, taskId: null });
		await update({ projectId: two.toUpperCase(), start, end });
		expect(sent(5)).toMatchObject({ taskId: three });
	});
});

it.each<[string, boolean, keyof typeof schemas, object]>([
	[
		'time that goes with its tasks',
		true,
		'taskLists.archive',
		{ openTasks: 'delete', deleteTimeTrackings: false },
	],
	[
		'tasks to delete without a word on their time',
		false,
		'taskLists.archive',
		{ openTasks: 'delete' },
	],
	[
		'time to delete with tasks that stay',
		false,
		'taskLists.archive',
		{ openTasks: 'keep', deleteTimeTrackings: false },
	],
	[
		'a list with its tasks and their time',
		true,
		'taskLists.delete',
		{ deleteTasks: true, deleteTimes: true },
	],
	[
		'a list with its tasks without a word on their time',
		false,
		'taskLists.delete',
		{ deleteTasks: true },
	],
	[
		'a list without its tasks',
		true,
		'taskLists.delete',
		{ deleteTasks: false },
	],
])('%s: accepted is %s', (_, accepted, id, args) => {
	expect(
		schemas[id].input.safeParse({ projectId: one, taskListId: two, ...args })
			.success,
	).toBe(accepted);
});

describe('time entries that change together', () => {
	const change = () =>
		api.timeEntries.setBilled({ timeEntryIds: [one, two], isBilled: true });
	it('count only when all of them are done', async () => {
		mock.mockResolvedValueOnce(
			Response.json({ ok: { ids: [two, one.toUpperCase()] } }, { status: 207 }),
		);
		await expect(change()).resolves.toBeTruthy();
		for (const reply of [
			{ ok: { ids: [one] }, unauthorized: { ids: [two] } },
			{ ok: { ids: [] }, notFound: { ids: [two] } },
			{ ok: null },
			{},
		]) {
			mock.mockResolvedValueOnce(Response.json(reply, { status: 207 }));
			const error = await failure(change());
			expect(error.message).toContain(two);
			expect(error.message).toContain('Check the outcome before retrying.');
		}
	});
});

it.each([
	['setBilled', 'isBilled'],
	['setBillable', 'isBillable'],
] as const)(
	'%s waits for a change of one of its entries',
	async (name, field) => {
		const entry: Record<string, boolean | string> = {
			id: one,
			isBilled: false,
			isBillable: false,
		};
		mock.mockImplementation(async (_url, init) => {
			// The old values are read here, before the other change is asked for.
			const reply = init?.method === 'GET' ? { ...entry } : undefined;
			await new Promise((done) => setTimeout(done, 5));
			if (reply) return Response.json(reply);
			const { timeEntryIds, ...sent } = JSON.parse(String(init?.body));
			Object.assign(entry, sent);
			return Response.json(
				timeEntryIds ? { ok: { ids: timeEntryIds } } : entry,
			);
		});
		await Promise.all([
			api.timeEntries.update({ timeEntryId: one.toUpperCase(), note: 'new' }),
			name === 'setBilled'
				? api.timeEntries.setBilled({
						timeEntryIds: [two, one],
						isBilled: true,
					})
				: api.timeEntries.setBillable({
						timeEntryIds: [two, one],
						isBillable: true,
					}),
		]);
		expect(entry).toMatchObject({ note: 'new', [field]: true });
	},
);

it.each(['stop', 'pause'] as const)(
	'a timer.%s and a change of the entry that runs do not undo each other',
	async (name) => {
		// The timer is changed before the update starts, or while its first, second or third request is on the way.
		for (const when of [0, 1, 2, 3]) {
			let entry: Record<string, string | number | boolean | null> = {
				id: one,
				userId: three,
				isBilled: false,
				note: 'old',
				startDateUtc: '2026-12-01T00:00:00Z',
				startTimeUtc: '09:00:00',
				endDateUtc: null,
				endTimeUtc: null,
				duration: 0,
			};
			let requests = 0;
			let timer: Promise<object | null> | undefined;
			const change = () =>
				(timer ??= api.timer[name]({ userId: three.toUpperCase() }));
			mock.mockReset().mockImplementation(async (url, init) => {
				if (++requests === when) change();
				const seen = { ...entry };
				await new Promise((done) => setTimeout(done, 5));
				if (init?.method === 'GET') return Response.json(seen);
				entry = String(url).includes('/timetracking/')
					? {
							...entry,
							endDateUtc: '2026-12-01T00:00:00Z',
							endTimeUtc: '10:00:00',
							duration: 3600,
						}
					: { ...entry, ...JSON.parse(String(init?.body)) };
				return Response.json(entry);
			});
			if (when === 0) change();
			await api.timeEntries.update({ timeEntryId: one, note: 'new' });
			await timer;
			expect(entry).toMatchObject({ note: 'new', endTimeUtc: '10:00:00' });
		}
	},
);

it('does not take an empty list for tags or tasks that were added', async () => {
	mock.mockImplementation(async () => Response.json([]));
	const tags = [{ name: 'Design' }];
	for (const work of [
		api.projects.addTags({ projectId: one, tags }),
		api.tasks.addTags({ taskId: one, tags }),
		api.taskLists.addTasks({
			projectId: one,
			taskListId: two,
			taskIds: [three],
		}),
	])
		expect((await failure(work)).message).toContain(
			'Check the outcome before retrying.',
		);
});

it('says null when no timer runs', async () => {
	mock.mockImplementation(async () => new Response(null, { status: 204 }));
	await expect(api.timer.stop({ userId: one })).resolves.toBeNull();
	await expect(api.timer.getLast({ userId: one })).resolves.toBeNull();
});

it.each([
	['done', 'task-to-done', {}],
	['keep', 'task-remove', {}],
	['delete', 'task-delete', { deleteTimeTrackings: true }],
] as const)(
	'archives a list with %s for its open tasks',
	async (openTasks, taskOperation, time) => {
		holds({ id: two });
		await api.taskLists.archive({
			projectId: one,
			taskListId: two,
			openTasks,
			...time,
		});
		expect(sent(0)).toEqual({ isArchived: true, taskOperation, ...time });
	},
);

it.each([
	['keep', 'delete-only-company'],
	['deleteButKeepTime', 'delete-all-without-timeentries'],
	['deleteAll', 'delete-all'],
] as const)(
	'deletes a company with %s for its projects',
	async (projects, deleteOperation) => {
		mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
		await api.companies.delete({ companyId: one, projects });
		expect(sent(0)).toEqual({ deleteOperation });
	},
);

it('marks a postal address as one', async () => {
	holds({ id: two });
	await api.companies.addContact({
		companyId: one,
		type: 'address',
		subType: 'central',
		city: 'Berlin',
	});
	expect(sent(0)).toEqual({
		type: 'address',
		subType: 'central',
		city: 'Berlin',
		isAddress: true,
	});
});

const entry = {
	userId: one,
	typeOfWorkId: two,
	timezone: 'Europe/Berlin',
	isBillable: true,
	start: '2026-12-01T09:00:00Z',
};
type Op = keyof typeof schemas;
const refused: [string, Op, object][] = [
	['an ID that is none', 'tasks.get', { taskId: '../users' }],
	['nothing to change', 'tasks.update', { taskId: one }],
	[
		'nothing to change in a comment',
		'projects.updateComment',
		{ projectId: one, commentId: two },
	],
	[
		'a template where none belongs',
		'projects.create',
		{ name: 'A', projectTemplateId: one },
	],
	[
		'a date for the template without its kind',
		'projects.createFromTemplate',
		{ name: 'A', projectTemplateId: one, customReferenceDate: '2026-12-01' },
	],
	[
		'a kind of date without the date',
		'projects.createFromTemplate',
		{ name: 'A', projectTemplateId: one, referenceDateType: 'custom' },
	],
	[
		'a deletion that does not say what happens to the time',
		'projects.delete',
		{ projectId: one },
	],
	[
		'a list for a private task',
		'tasks.create',
		{ name: 'A', taskListIds: [one] },
	],
	[
		'a task before itself',
		'tasks.addDependency',
		{ predecessorId: one, successorId: one.toUpperCase() },
	],
	[
		'a move without another list',
		'taskLists.archive',
		{ projectId: one, taskListId: two, openTasks: 'move' },
	],
	[
		'a move to the same list',
		'taskLists.archive',
		{
			projectId: one,
			taskListId: two,
			openTasks: 'move',
			moveToTaskListId: two,
		},
	],
	[
		'another list without a move',
		'taskLists.archive',
		{
			projectId: one,
			taskListId: two,
			openTasks: 'keep',
			moveToTaskListId: three,
		},
	],
	[
		'deleted time for tasks that stay',
		'taskLists.archive',
		{
			projectId: one,
			taskListId: two,
			openTasks: 'keep',
			deleteTimeTrackings: true,
		},
	],
	[
		'deleted time for tasks that stay in the project',
		'taskLists.delete',
		{ projectId: one, taskListId: two, deleteTasks: false, deleteTimes: true },
	],
	['time without a length', 'timeEntries.create', entry],
	[
		'time with an end and a length',
		'timeEntries.create',
		{ ...entry, end: '2026-12-01T10:00:00Z', duration: 60 },
	],
	[
		'an end before the start',
		'timeEntries.create',
		{ ...entry, end: '2026-12-01T08:00:00Z' },
	],
	[
		'three times for one entry',
		'timeEntries.update',
		{
			timeEntryId: one,
			start: entry.start,
			end: '2026-12-01T10:00:00Z',
			duration: 60,
		},
	],
	[
		'a field with two values',
		'tasks.setCustomFields',
		{
			taskId: one,
			values: [
				{ customFieldDefinitionId: two, textValue: 'a', numberValue: 1 },
			],
		},
	],
	[
		'a field without a value',
		'tasks.setCustomFields',
		{ taskId: one, values: [{ customFieldDefinitionId: two }] },
	],
	[
		'a company moved to itself',
		'companies.delete',
		{ companyId: one, projects: 'move', moveToCompanyId: one },
	],
	[
		'a company moved nowhere',
		'companies.delete',
		{ companyId: one, projects: 'move' },
	],
	[
		'a phone number for invoices',
		'companies.addContact',
		{ companyId: one, type: 'phone', subType: 'invoice', value: '1' },
	],
	[
		'an email address without a value',
		'companies.addContact',
		{ companyId: one, type: 'email', subType: 'central' },
	],
	[
		'an email address with a street',
		'companies.addContact',
		{
			companyId: one,
			type: 'email',
			subType: 'central',
			value: 'sam@example.org',
			city: 'Berlin',
		},
	],
	[
		'an address with nothing in it',
		'companies.addContact',
		{ companyId: one, type: 'address', subType: 'central' },
	],
	[
		'an own detail without a name',
		'companies.addContact',
		{ companyId: one, type: 'custom', value: '1' },
	],
	[
		'a comment as someone else',
		'tasks.addComment',
		{ taskId: one, message: 'A', userId: two },
	],
	['a search for too much', 'search.all', { searchTerm: 'a'.repeat(51) }],
];
it.each(refused)('refuses %s', (_, id, input) => {
	expect(schemas[id].input.safeParse(input).success).toBe(false);
});
it('takes an own contact detail with a name', () => {
	expect(
		schemas['companies.addContact'].input.safeParse({
			companyId: one,
			type: 'custom',
			label: 'Portal',
			value: '1',
		}).success,
	).toBe(true);
});

it.each([
	[
		'https://127.0.0.7/private/offer.png',
		'The file could not be read. Give a public https address',
	],
	[
		'http://private.example.org/offer.png',
		'The file could not be read. Give a public https address',
	],
	[
		{ base64: 'A'.repeat(4) + 'private!' },
		'The file could not be read. Give a public https address',
	],
])(
	'sends nothing for a file it cannot read, whose address is not repeated',
	async (file, words) => {
		const error = await failure(
			api.projects.uploadFile({ projectId: one, file }),
		);
		expect(error.message).toContain(words);
		expect(error.message).toContain('Nothing was changed.');
		expect(error.message).not.toMatch(/private|127/);
		expect(error).toHaveProperty('status', 400);
		expect(mock).not.toHaveBeenCalled();
	},
);

import { createCorsair } from 'corsair/core';
import { endpointMeta } from './endpoints';
import { ninetyEndpointInputSchemas as inputs, ninety } from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const api = createCorsair({
	plugins: [ninety({ key: 'private-token', permissions: { mode: 'open' } })],
}).ninety.api;
const sent = () =>
	mock.mock.calls.map(([address, init]) => ({
		url: String(address).replace('https://api.public.ninety.io/v1', ''),
		method: init?.method,
		body: init?.body ? JSON.parse(String(init.body)) : undefined,
	}));
const takes = (id: keyof typeof inputs, value: object) =>
	inputs[id].safeParse(value).success;

test('a new score never replaces one', async () => {
	const enter = () =>
		api.scores.create({
			kpiId: 'k1',
			periodStartDate: '2026-12-01T10:00:00Z',
			value: 42,
		});
	for (const [reply, words] of [
		[
			{ kpiId: 'k1', periodStartDate: '2026-11-30T00:00:00.000Z', value: 0 },
			'has a score already',
		],
		[
			{ kpiId: 'k1', periodStartDate: '2026-11-30T00:00:00.000Z', value: 7 },
			'Use scores.update to replace it.',
		],
		[
			{ kpiId: 'k1', periodStartDate: '2026-11-30T00:00:00.000Z' },
			'could not be read',
		],
		[{ kpiId: 'k1', value: null }, 'could not be read'],
	] as const) {
		mock.mockReset().mockResolvedValueOnce(Response.json(reply));
		await expect(enter()).rejects.toThrow(words);
		expect(sent()).toEqual([
			{ url: '/scorecard/kpis/k1/score?date=2026-12-01', method: 'GET' },
		]);
	}
	mock
		.mockReset()
		.mockResolvedValueOnce(
			Response.json({
				kpiId: 'k1',
				periodStartDate: '2026-11-30T00:00:00.000Z',
				value: null,
			}),
		)
		.mockResolvedValueOnce(
			Response.json({
				id: 's1',
				value: 42,
				periodStartDate: '2026-11-30T00:00:00.000Z',
			}),
		);
	await enter();
	expect(sent()[1]).toEqual({
		url: '/scorecard/kpis/k1/scores',
		method: 'POST',
		// The period that was looked at, not the day that was given.
		body: { periodStartDate: '2026-11-30T00:00:00.000Z', value: 42 },
	});
	for (const id of [
		'scores.update',
		'scores.enterMany',
		'scores.delete',
		'scores.deleteNote',
	] as const)
		expect(endpointMeta[id].riskLevel).toBe('destructive');
});

test('clears a value with null, and leaves out what was not given', async () => {
	mock.mockImplementation(async () =>
		Response.json({
			id: 's1',
			periodStartDate: 'x',
			value: null,
			note: null,
			goal: null,
		}),
	);
	await api.scores.update({
		kpiId: 'k1',
		periodStartDate: '2026-12-01',
		note: null,
	});
	expect(sent()[0]).toMatchObject({
		url: '/scorecard/kpis/k1/scores/2026-12-01',
		body: { note: null },
	});
	expect(sent()[0]!.body).not.toHaveProperty('value');
	const change = { kpiId: 'k1', periodStartDate: '2026-12-01' };
	expect(takes('scores.update', change)).toBe(false);
	expect(takes('scores.update', { ...change, goal: null })).toBe(true);
	expect(
		takes('scores.update', {
			...change,
			goal: { orientation: 'inside', value: 1 },
		}),
	).toBe(false);
	expect(
		takes('scores.update', {
			...change,
			periodStartDate: '2026-02-30',
			value: 1,
		}),
	).toBe(false);
});

test('says which scores of many were not written', async () => {
	const reply = {
		results: [
			{
				index: 0,
				kpiId: 'k1',
				status: 'written',
				score: { id: 's1', periodStartDate: 'x', value: 1, note: null },
			},
			{
				index: 1,
				kpiId: 'k2',
				status: 'failed',
				error: { code: 'calculated_measurable', message: 'It is calculated' },
			},
		],
		summary: { written: 1, failed: 1 },
	};
	mock.mockResolvedValueOnce(Response.json(reply));
	const item = { kpiId: 'k1', periodStartDate: '2026-12-01', value: 1 };
	await expect(
		api.scores.enterMany({ items: [item, { ...item, kpiId: 'k2' }] }),
	).resolves.toEqual(reply);
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(api.scores.enterMany({ items: [item] })).rejects.toThrow(
		'Check the outcome before retrying.',
	);
	expect(takes('scores.enterMany', { items: [] })).toBe(false);
	const many = (length: number) => ({
		items: Array.from({ length }, (_, n) => ({ ...item, kpiId: `k${n}` })),
	});
	expect(takes('scores.enterMany', many(100))).toBe(true);
	expect(takes('scores.enterMany', many(101))).toBe(false);
	expect(
		takes('scores.enterMany', {
			items: [item, { ...item, periodStartDate: '2026-12-01T00:00:00Z' }],
		}),
	).toBe(false);
});

test('who can see a Rock is changed on its own, with approval', () => {
	expect(takes('rocks.update', { id: 'r1', additionalTeamIds: ['t1'] })).toBe(
		false,
	);
	expect(takes('rocks.setTeams', { id: 'r1' })).toBe(false);
	expect(takes('rocks.setTeams', { id: 'r1', additionalTeamIds: [] })).toBe(
		true,
	);
	expect(
		takes('rocks.setTeams', { id: 'r1', additionalTeamIds: [], title: 'x' }),
	).toBe(false);
	expect(endpointMeta['rocks.setTeams'].riskLevel).toBe('destructive');
});

test('what people are told and cannot be taken back needs approval', () => {
	for (const id of ['issues.addComment', 'todos.addComment'] as const)
		expect(endpointMeta[id]).toMatchObject({
			riskLevel: 'destructive',
			irreversible: true,
		});
	expect(endpointMeta['headlines.create'].riskLevel).toBe('destructive');
	expect(takes('issues.addComment', { issueId: 'i1', text: '' })).toBe(false);
});

test('links, private To-Dos and milestones take only what fits together', () => {
	// A save that links as well can save and then report a failure.
	const link = { linkedItemId: 'r1', linkedItemType: 'rock' };
	for (const [id, args] of [
		['todos.create', { title: 'x' }],
		['todos.update', { id: 't1', title: 'x' }],
		['issues.create', { title: 'x', teamId: 't1' }],
		['issues.update', { issueId: 'i1', title: 'x' }],
		['rocks.update', { id: 'r2', title: 'x' }],
	] as const) {
		expect(takes(id, args)).toBe(true);
		expect(takes(id, { ...args, ...link })).toBe(false);
	}
	expect(takes('todos.link', { todoId: 't1', ...link })).toBe(true);
	expect(takes('todos.create', { title: 'x', teamId: '' })).toBe(false);
	expect(takes('todos.list', { isPersonal: true, teamId: 't1' })).toBe(false);
	expect(takes('todos.update', { id: 't1' })).toBe(false);
	expect(takes('milestones.update', { id: 'm1', isDone: true })).toBe(false);
	expect(takes('milestones.update', { id: 'm1', isDone: false })).toBe(true);
	expect(
		takes('scores.getScorecard', {
			teamId: 't1',
			date: '2026-12-01',
			window: 'ytd',
		}),
	).toBe(false);
});

test('gives the cursor back as the next call takes it', async () => {
	mock.mockImplementation(async () =>
		Response.json({ data: [], pagination: { nextToken: 'abc' } }),
	);
	const { pagination } = await api.rocks.listCompany({});
	await api.rocks.listCompany({ nextToken: String(pagination?.nextToken) });
	expect(sent()[1]!.url).toBe('/rocks/company?nextToken=abc');
});

test('says what a refusal means', async () => {
	for (const [status, words] of [
		[401, 'It may have run out'],
		[403, 'your role, team or plan'],
		[409, 'it is there already'],
	] as const) {
		mock.mockResolvedValueOnce(
			Response.json({ message: 'private' }, { status }),
		);
		const failed = api.issues.link({
			issueId: 'i1',
			linkedItemId: 'r1',
			linkedItemType: 'rock',
		});
		await expect(failed).rejects.toMatchObject({
			status,
			body: { message: expect.stringContaining(words) },
		});
		await expect(failed).rejects.toThrow(words);
		await expect(failed).rejects.not.toThrow('private');
	}
});

test('an ordinary change never moves an item to another team', async () => {
	for (const [id, key] of [
		['issues', 'issueId'],
		['todos', 'id'],
		['rocks', 'id'],
	] as const) {
		expect(
			takes(`${id}.update`, { [key]: 'x1', title: 'New', teamId: 't2' }),
		).toBe(false);
		expect(takes(`${id}.moveToTeam`, { [key]: 'x1' })).toBe(false);
		expect(takes(`${id}.moveToTeam`, { [key]: 'x1', teamId: 't2' })).toBe(true);
		expect(endpointMeta[`${id}.moveToTeam`].riskLevel).toBe('destructive');
	}
});

test('reads an Issue with a priority, and the other values the reference calls objects', async () => {
	const issue = {
		id: 'i1',
		title: 'Cash flow',
		teamId: 't1',
		rating: 3,
		priority: 3,
		completedDate: null,
	};
	mock.mockImplementation(async () => Response.json(issue));
	await expect(
		api.issues.create({ title: 'Cash flow', teamId: 't1', priority: 3 }),
	).resolves.toEqual(issue);
	const kpi = {
		id: 'k1',
		title: 'Sales',
		userId: 'u1',
		lastScoreUpdatedAt: '2024-03-15T10:30:00.000Z',
		defaultGoal: { orientation: 'gte', value: 40 },
	};
	mock.mockImplementation(async () => Response.json({ items: [kpi] }));
	await expect(api.kpis.list({})).resolves.toMatchObject({ items: [kpi] });
	const todo = {
		id: 't1',
		title: 'Call',
		createdDate: '2024-03-15T00:00:00.000Z',
		archivedDate: null,
		teamName: 'Sales',
	};
	mock.mockImplementation(async () =>
		Response.json({ data: [todo], pagination: { nextToken: null } }),
	);
	await expect(api.todos.listCompany({})).resolves.toMatchObject({
		data: [todo],
	});
});

test('handing a To-Do to somebody is its own decision, and the reply has to show it', async () => {
	expect(takes('todos.update', { id: 't1', title: 'x', userId: 'u2' })).toBe(
		false,
	);
	expect(endpointMeta['todos.assign'].riskLevel).toBe('destructive');
	const todo = (userId: string) => ({
		id: 't1',
		title: 'x',
		isPersonal: true,
		completed: false,
		archived: false,
		userId,
		companyId: 'c1',
		createdDate: 'x',
		updatedDate: 'x',
	});
	mock.mockImplementation(async () => Response.json(todo('u2')));
	await expect(
		api.todos.assign({ id: 't1', userId: 'u2' }),
	).resolves.toMatchObject({ userId: 'u2' });
	// Without a person asked for, whoever the reply names is right.
	await expect(api.todos.create({ title: 'x' })).resolves.toMatchObject({
		userId: 'u2',
	});
	mock.mockImplementation(async () => Response.json(todo('me')));
	await expect(api.todos.assign({ id: 't1', userId: 'u2' })).rejects.toThrow(
		'does not show userId as it was sent. Check the outcome',
	);
	await expect(api.todos.create({ title: 'x', userId: 'u2' })).rejects.toThrow(
		'does not show userId as it was sent. Check the outcome',
	);
	const headline = { title: 'x', teamId: 't1', isCascadedMessage: false };
	mock.mockImplementation(async () =>
		Response.json({ id: 'h1', ...headline, userId: 'me' }),
	);
	await expect(
		api.headlines.create({ ...headline, userId: 'u2' }),
	).rejects.toThrow('does not show userId as it was sent');
	await expect(api.headlines.create(headline)).resolves.toMatchObject({
		id: 'h1',
	});
	// A milestone names its owner in another field.
	const milestone = (ownedByUserId?: string) => ({
		_id: 'm1',
		title: 'x',
		isDone: false,
		ownedByUserId,
	});
	const give = () => api.milestones.update({ id: 'm1', ownedByUserId: 'u2' });
	mock.mockImplementation(async () => Response.json(milestone('u2')));
	await expect(give()).resolves.toMatchObject({ ownedByUserId: 'u2' });
	for (const wrong of ['me', undefined]) {
		mock.mockImplementation(async () => Response.json(milestone(wrong)));
		await expect(give()).rejects.toThrow(
			'does not show ownedByUserId as it was sent. Check the outcome',
		);
	}
	await expect(
		api.milestones.update({ id: 'm1', title: 'x' }),
	).resolves.toMatchObject({ _id: 'm1' });
});

test('scores that all failed are not done, and the codes say why', async () => {
	const item = { kpiId: 'k1', periodStartDate: '2026-12-01', value: 1 };
	const failed = (code: string, index = 0) => ({
		index,
		kpiId: 'k1',
		status: 'failed',
		error: { code, message: 'private' },
	});
	for (const [results, why] of [
		[[failed('future_period')], 'written (future_period).'],
		[
			[failed('forbidden'), failed('forbidden', 1), failed('not_found', 2)],
			'written (forbidden, not_found).',
		],
		[[failed('A private text')], 'written.'],
		[[{ index: 0, kpiId: 'k1', status: 'failed' }], 'written.'],
		[[], 'written.'],
	] as const) {
		mock.mockResolvedValueOnce(
			Response.json({
				results,
				summary: { written: 0, failed: results.length },
			}),
		);
		const error: Error = await api.scores.enterMany({ items: [item] }).then(
			() => new Error('no failure'),
			(e) => e,
		);
		expect(error.message).toContain('shows nothing that was ' + why);
		expect(error.message).toContain('Check the outcome before retrying.');
		expect(error.message).not.toContain('private');
		// Without a status, so nobody takes it for a call that never ran.
		expect(error).not.toHaveProperty('status');
	}
});

test('a new Rock or comment is done only when the list has it', async () => {
	for (const run of [
		() =>
			api.rocks.create({
				rock: {
					teamId: 't1',
					title: 'Launch',
					dueDate: '2026-12-31',
					statusCode: 'ON_TRACK',
					levelCode: 'USER',
					quarter: 'Q4',
				},
			}),
		() => api.issues.addComment({ issueId: 'i1', text: 'Agreed' }),
		() => api.todos.addComment({ id: 'd1', text: 'Agreed' }),
	]) {
		mock.mockResolvedValueOnce(Response.json([]));
		await expect(run()).rejects.toThrow('Check the outcome before retrying.');
		mock.mockResolvedValueOnce(
			Response.json([{ _id: 'r1', userId: 'u1', text: 'Agreed' }]),
		);
		await expect(run()).resolves.toHaveLength(1);
	}
});

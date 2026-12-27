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
		[{ kpiId: 'k1', value: 0 }, 'has a score already'],
		[{ kpiId: 'k1', value: 7 }, 'Use scores.update to replace it.'],
		[{ kpiId: 'k1' }, 'could not be read'],
	] as const) {
		mock.mockReset().mockResolvedValueOnce(Response.json(reply));
		await expect(enter()).rejects.toThrow(words);
		expect(sent()).toEqual([
			{ url: '/scorecard/kpis/k1/score?date=2026-12-01', method: 'GET' },
		]);
	}
	mock
		.mockReset()
		.mockResolvedValueOnce(Response.json({ kpiId: 'k1', value: null }))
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
		body: { periodStartDate: '2026-12-01T10:00:00Z', value: 42 },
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
	expect(takes('scores.enterMany', { items: Array(101).fill(item) })).toBe(
		false,
	);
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
	expect(takes('todos.create', { title: 'x', linkedItemId: 'r1' })).toBe(false);
	expect(
		takes('todos.create', {
			title: 'x',
			linkedItemId: 'r1',
			linkedItemType: 'rock',
		}),
	).toBe(true);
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
		await expect(failed).rejects.toMatchObject({ status });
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

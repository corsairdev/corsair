import { LinearIssue } from '../schema/database';
import { get, list } from './issues';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn(),
}));

const issue = (id: string, creator: { id: string; name: string } | null) => ({
	id,
	title: 'An issue',
	priority: 0,
	sortOrder: 1,
	number: 1,
	identifier: `ENG-${id}`,
	url: `https://linear.app/acme/issue/ENG-${id}`,
	state: { id: 's1', name: 'Todo', type: 'unstarted' },
	team: { id: 't1', name: 'Eng', key: 'ENG' },
	creator,
	labels: { nodes: [] },
	createdAt: '2026-12-23T10:00:00.000Z',
	updatedAt: '2026-12-23T10:00:00.000Z',
});

describe('an issue without a creator', () => {
	const saved: string[] = [];
	// The cast is safe: list and get read only these three fields, and a full
	// context would need a database and every other table's client. The upsert
	// refuses what the plugin's table refuses, as core does before it saves.
	const ctx = {
		key: 'test-key',
		options: {},
		db: {
			issues: {
				upsertByEntityId: async (id: string, data: object) => {
					LinearIssue.parse(data);
					saved.push(id);
				},
			},
		},
	} as unknown as Parameters<typeof list>[0];
	const originalFetch = global.fetch;
	const answer = (data: object) => {
		global.fetch = jest.fn(
			async () =>
				new Response(JSON.stringify({ data }), {
					headers: { 'Content-Type': 'application/json' },
				}),
		);
	};
	beforeEach(() => {
		saved.length = 0;
	});
	afterEach(() => {
		global.fetch = originalFetch;
	});

	it('is saved, and so are the issues after it in the list', async () => {
		answer({
			issues: {
				nodes: [
					issue('1', { id: 'u1', name: 'Ana' }),
					issue('2', null),
					issue('3', { id: 'u1', name: 'Ana' }),
				],
				pageInfo: { hasNextPage: false },
			},
		});
		const result = await list(ctx, {});
		expect(result.nodes).toHaveLength(3);
		expect(saved).toEqual(['1', '2', '3']);
	});

	it('is saved when it is read by itself', async () => {
		answer({ issue: issue('2', null) });
		await get(ctx, { id: '2' });
		expect(saved).toEqual(['2']);
	});
});

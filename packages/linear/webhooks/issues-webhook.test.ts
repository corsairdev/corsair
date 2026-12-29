import { commentUpdate } from './comments';
import { issueUpdate } from './issues';
import { projectUpdate } from './projects';

jest.mock('./types', () => ({
	...jest.requireActual('./types'),
	verifyLinearWebhookSignature: () => ({ valid: true }),
}));

const prevAssignee = { id: 'u1', name: 'Ada', email: 'ada@x.dev' };
const upsert = jest.fn().mockResolvedValue({ id: 'e1' });
const find = jest.fn();
const ctx = {
	key: 'k',
	database: {},
	db: { issues: { upsertByEntityId: upsert, findByEntityId: find } },
} as never;

const event = (data: object) => ({
	payload: {
		type: 'Issue',
		action: 'update',
		url: 'u',
		data: {
			id: 'i1',
			identifier: 'ENG-1',
			title: 'T',
			createdAt: '2026-01-01T00:00:00.000Z',
			updatedAt: '2026-01-02T00:00:00.000Z',
			stateId: 's1',
			state: { id: 's1', name: 'Done', type: 'completed', color: 'x' },
			...data,
		},
	},
});

const run = (data: object) => issueUpdate.handler(ctx, event(data) as never);
const written = () => upsert.mock.calls[0]?.[1];

beforeEach(() => {
	upsert.mockClear();
	find.mockReset();
	find.mockResolvedValue({ data: { assignee: prevAssignee } });
});

describe('linear issue webhook keeps stored assignee', () => {
	it('keeps the stored assignee while the assignee is unchanged', async () => {
		await run({ assigneeId: 'u1' });
		expect(written().assignee).toEqual(prevAssignee);
		expect(written().state).toEqual(
			expect.objectContaining({ type: 'completed' }),
		);
	});

	it('drops it when the issue is reassigned or unassigned', async () => {
		await run({ assigneeId: 'u9' });
		expect(written().assignee).toBeNull();
		upsert.mockClear();
		await run({ assigneeId: null });
		expect(written().assignee).toBeNull();
	});

	it('prefers an assignee carried by the payload', async () => {
		const assignee = { id: 'u9', name: 'Bo', email: 'bo@x.dev' };
		await run({ assigneeId: 'u9', assignee });
		expect(written().assignee).toEqual(assignee);
	});
});

describe('linear webhooks skip events older than the stored row', () => {
	const stored = { data: { updatedAt: new Date('2026-01-03T00:00:00.000Z') } };

	it('issueUpdate', async () => {
		find.mockResolvedValue(stored);
		await run({ assigneeId: null });
		expect(upsert).not.toHaveBeenCalled();
	});

	it('issueUpdate writes when the event is newer', async () => {
		find.mockResolvedValue({
			data: { updatedAt: new Date('2026-01-01T00:00:00.000Z') },
		});
		await run({ assigneeId: null });
		expect(upsert).toHaveBeenCalledTimes(1);
	});

	it('issueUpdate writes when the stored time does not parse', async () => {
		find.mockResolvedValue({ data: { updatedAt: 'garbage' } });
		await run({ assigneeId: null });
		expect(upsert).toHaveBeenCalledTimes(1);
	});

	it('commentUpdate and projectUpdate', async () => {
		const db = { upsertByEntityId: upsert, findByEntityId: async () => stored };
		const ctx2 = { key: 'k', database: {}, db: { comments: db, projects: db } };
		const payload = (type: string) => ({
			payload: {
				type,
				action: 'update',
				data: {
					id: 'x1',
					createdAt: '2026-01-01T00:00:00.000Z',
					updatedAt: '2026-01-02T00:00:00.000Z',
				},
			},
		});
		await commentUpdate.handler(ctx2 as never, payload('Comment') as never);
		await projectUpdate.handler(ctx2 as never, payload('Project') as never);
		expect(upsert).not.toHaveBeenCalled();
	});
});

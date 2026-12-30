import { makeTodoistRequest } from '../client';
import type { TodoistContext } from '../index';
import { getMany } from './tasks';
import {
	TodoistEndpointInputSchemas,
	TodoistEndpointOutputSchemas,
} from './types';

jest.mock('../client', () => ({ makeTodoistRequest: jest.fn() }));

jest.mock('corsair/core', () => ({
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const mockRequest = makeTodoistRequest as jest.MockedFunction<
	typeof makeTodoistRequest
>;

describe('todoist tasks.getMany', () => {
	beforeEach(() => {
		mockRequest.mockReset();
	});

	it('forwards the page cursor and stores tasks from the v1 results envelope', async () => {
		const upsertByEntityId = jest.fn().mockResolvedValue(undefined);
		// Only the task store is used. Logging and HTTP are mocked, so the binder and other stores are omitted.
		const ctx = {
			database: {},
			key: 'test-key',
			options: {},
			db: { tasks: { upsertByEntityId } },
		} as unknown as TodoistContext;
		const task = {
			id: '6XGgmFVcrG5RRjVr',
			content: 'Buy milk',
			checked: false,
		};
		mockRequest.mockResolvedValueOnce({
			results: [task],
			next_cursor: 'CURSOR_3',
		});

		const input = { project_id: 'p1', cursor: 'CURSOR_2', limit: 1 };
		const result = await getMany(ctx, input);

		expect(mockRequest).toHaveBeenCalledWith('tasks', 'test-key', {
			method: 'GET',
			query: {
				project_id: 'p1',
				cursor: 'CURSOR_2',
				limit: 1,
				ids: undefined,
			},
		});
		expect(upsertByEntityId).toHaveBeenCalledWith('6XGgmFVcrG5RRjVr', {
			...task,
			is_completed: false,
		});
		expect(result).toEqual({ results: [task], next_cursor: 'CURSOR_3' });
		expect(TodoistEndpointInputSchemas.tasksGetMany.parse(input)).toEqual(
			input,
		);
		expect(TodoistEndpointOutputSchemas.tasksGetMany.parse(result)).toEqual({
			results: [task],
			next_cursor: 'CURSOR_3',
		});
	});

	it('returns the last page without touching the store when no database is configured', async () => {
		const upsertByEntityId = jest
			.fn()
			.mockRejectedValue(new Error('Database not configured'));
		// The binder still exposes task methods without a database. Only that store and the key are read.
		const ctx = {
			key: 'test-key',
			db: { tasks: { upsertByEntityId } },
		} as unknown as TodoistContext;
		const page = {
			results: [{ id: 'task1', content: 'Read' }],
			next_cursor: null,
		};
		mockRequest.mockResolvedValueOnce(page);
		await expect(getMany(ctx, {})).resolves.toEqual(page);
		expect(upsertByEntityId).not.toHaveBeenCalled();
		expect(TodoistEndpointOutputSchemas.tasksGetMany.parse(page)).toEqual(page);
	});
	it.each([0, 1.5, 201])('rejects an invalid page size of %s', (limit) => {
		expect(
			TodoistEndpointInputSchemas.tasksGetMany.safeParse({ limit }).success,
		).toBe(false);
	});
});

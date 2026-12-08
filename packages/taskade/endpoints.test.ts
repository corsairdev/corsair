import { ZodError } from 'zod';
import { Agents, Projects, Tasks, Webhooks, Workspaces } from './endpoints';
import {
	agentsResponse,
	projectsResponse,
	spacesResponse,
	taskadeTestContext,
	tasksFilteredResponse,
	tasksResponse,
	webhookRegistration,
} from './test-fixtures';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const TOKEN = 'tskdp_test_token_123';
const BASE = 'https://www.taskade.com/api/v2';
const ctx = taskadeTestContext(TOKEN);

let fetchMock: jest.SpyInstance;

// unknown: each test answers with its own fixture shape.
function respond(body: unknown, status = 200) {
	fetchMock.mockResolvedValueOnce(
		new Response(JSON.stringify(body), {
			status,
			headers: { 'Content-Type': 'application/json' },
		}),
	);
}

function lastCall(): { url: string; method?: string; body: unknown } {
	const [url, init] = fetchMock.mock.calls.at(-1) as [string, RequestInit];
	return {
		url,
		method: init.method,
		body: typeof init.body === 'string' ? JSON.parse(init.body) : undefined,
	};
}

function lastHeaders(): Headers {
	const [, init] = fetchMock.mock.calls.at(-1) as [string, RequestInit];
	return new Headers(init.headers);
}

beforeEach(() => {
	fetchMock = jest.spyOn(globalThis, 'fetch');
});

afterEach(() => {
	fetchMock.mockRestore();
});

describe('workspaces.list', () => {
	it('posts to /listSpaces with the Bearer token', async () => {
		respond(spacesResponse);

		const result = await Workspaces.list(ctx, {});

		expect(result.items).toEqual([{ id: 'space1', name: 'Team' }]);
		expect(lastCall()).toEqual({
			url: `${BASE}/listSpaces`,
			method: 'POST',
			body: {},
		});
		expect(lastHeaders().get('authorization')).toBe(`Bearer ${TOKEN}`);
	});

	it('passes a name filter', async () => {
		respond(spacesResponse);

		await Workspaces.list(ctx, {
			filterBy: { name: { operator: 'contains', value: 'Team' } },
		});

		expect(lastCall().body).toEqual({
			filterBy: { name: { operator: 'contains', value: 'Team' } },
		});
	});
});

describe('projects', () => {
	it('lists the projects of a workspace', async () => {
		respond(projectsResponse);

		const result = await Projects.list(ctx, {
			spaceId: 'space1',
			completed: false,
		});

		expect(result.items[0]?.id).toBe('proj1');
		expect(lastCall()).toEqual({
			url: `${BASE}/listProjects`,
			method: 'POST',
			body: { spaceId: 'space1', completed: false },
		});
	});

	it('gets one project', async () => {
		respond({ ok: true, item: projectsResponse.items[0] });

		const result = await Projects.get(ctx, { projectId: 'proj1' });

		expect(result.item.name).toBe('Launch plan');
		expect(lastCall().url).toBe(`${BASE}/getProject`);
		expect(lastCall().body).toEqual({ projectId: 'proj1' });
	});

	it('creates a project from Markdown and sends the content type', async () => {
		respond({ ok: true, item: { id: 'proj2', name: 'Plan' } });

		const result = await Projects.create(ctx, {
			spaceId: 'space1',
			content: '# Plan\n\n- First task',
			view: 'board',
		});

		expect(result.item.id).toBe('proj2');
		expect(lastCall()).toEqual({
			url: `${BASE}/createProject`,
			method: 'POST',
			body: {
				spaceId: 'space1',
				content: '# Plan\n\n- First task',
				view: 'board',
				contentType: 'text/markdown',
			},
		});
	});

	it('archives and restores a project', async () => {
		respond({ ok: true, item: { id: 'proj1' } });
		await Projects.archive(ctx, { projectId: 'proj1' });
		expect(lastCall().url).toBe(`${BASE}/archiveProject`);

		respond({ ok: true, item: { id: 'proj1' } });
		const restored = await Projects.restore(ctx, { projectId: 'proj1' });
		expect(lastCall().url).toBe(`${BASE}/restoreProject`);
		expect(restored.item.id).toBe('proj1');
	});

	it('refuses an empty project id before any request', async () => {
		await expect(Projects.get(ctx, { projectId: '' })).rejects.toBeInstanceOf(
			ZodError,
		);
		expect(fetchMock).not.toHaveBeenCalled();
	});
});

describe('tasks', () => {
	it('lists tasks with cursor pagination', async () => {
		respond(tasksResponse);

		const result = await Tasks.list(ctx, {
			projectId: 'proj1',
			limit: 2,
			after: 'task0',
		});

		expect(result.items.map((task) => task.id)).toEqual(['task1', 'task2']);
		expect(result.items[1]?.parentId).toBe('task1');
		expect(lastCall()).toEqual({
			url: `${BASE}/listTasks`,
			method: 'POST',
			body: { projectId: 'proj1', limit: 2, after: 'task0' },
		});
	});

	it('returns field values and the next cursor for a filtered list', async () => {
		respond(tasksFilteredResponse);

		const result = await Tasks.list(ctx, {
			projectId: 'proj1',
			fields: true,
			filter: { Value: { $gte: 5000 } },
		});

		expect(result.items[0]?.fields).toEqual({ Value: 9500 });
		expect(result.fieldIds).toEqual({ Value: 'field1' });
		expect(result.hasNextPage).toBe(true);
		expect(result.nextCursor).toBe('task3');
	});

	it('refuses `after` and `before` together', async () => {
		await expect(
			Tasks.list(ctx, { projectId: 'proj1', after: 'a', before: 'b' }),
		).rejects.toBeInstanceOf(ZodError);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('creates tasks and fills in the content type and placement', async () => {
		respond({
			ok: true,
			items: [
				{ id: 'task9', text: 'Call Acme', completed: false },
				{ id: 'task10', text: 'Sub step', completed: false },
			],
		});

		const result = await Tasks.create(ctx, {
			projectId: 'proj1',
			tasks: [
				{ content: 'Call Acme' },
				{ content: 'Sub step', taskId: 'task9', placement: 'beforeend' },
			],
		});

		expect(result.items).toHaveLength(2);
		expect(lastCall().body).toEqual({
			projectId: 'proj1',
			tasks: [
				{
					content: 'Call Acme',
					contentType: 'text/markdown',
					placement: 'beforeend',
				},
				{
					content: 'Sub step',
					contentType: 'text/markdown',
					taskId: 'task9',
					placement: 'beforeend',
				},
			],
		});
	});

	it('refuses a task with taskId but no placement instead of adding it at the root', async () => {
		await expect(
			Tasks.create(ctx, {
				projectId: 'proj1',
				// @ts-expect-error: a task with taskId needs placement
				tasks: [{ content: 'Child', taskId: 'task9' }],
			}),
		).rejects.toBeInstanceOf(ZodError);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('refuses more than 20 tasks in one call', async () => {
		const tasks = Array.from({ length: 21 }, (_, i) => ({
			content: `Task ${i}`,
		}));
		await expect(
			Tasks.create(ctx, { projectId: 'proj1', tasks }),
		).rejects.toBeInstanceOf(ZodError);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it("replaces a task's text", async () => {
		respond({ ok: true, item: { id: 'task1', text: 'New text' } });

		const result = await Tasks.update(ctx, {
			projectId: 'proj1',
			taskId: 'task1',
			content: 'New text',
		});

		expect(result.item.text).toBe('New text');
		expect(lastCall()).toEqual({
			url: `${BASE}/updateTask`,
			method: 'POST',
			body: {
				projectId: 'proj1',
				taskId: 'task1',
				content: 'New text',
				contentType: 'text/markdown',
			},
		});
	});

	it('refuses task text with a line break', async () => {
		await expect(
			Tasks.update(ctx, {
				projectId: 'proj1',
				taskId: 'task1',
				content: 'two\nlines',
			}),
		).rejects.toBeInstanceOf(ZodError);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('completes a task and reports a recurrence', async () => {
		respond({
			ok: true,
			item: {
				id: 'task1',
				text: 'Weekly sync',
				completed: false,
				recurred: true,
			},
		});

		const result = await Tasks.complete(ctx, {
			projectId: 'proj1',
			taskId: 'task1',
		});

		expect(result.item.recurred).toBe(true);
		expect(lastCall().url).toBe(`${BASE}/completeTask`);
		expect(lastCall().body).toEqual({ projectId: 'proj1', taskId: 'task1' });
	});

	it('marks a task as incomplete', async () => {
		respond({ ok: true, item: { id: 'task1', completed: false } });

		const result = await Tasks.uncomplete(ctx, {
			projectId: 'proj1',
			taskId: 'task1',
		});

		expect(result.item.completed).toBe(false);
		expect(lastCall().url).toBe(`${BASE}/uncompleteTask`);
	});
});

describe('agents', () => {
	it('lists the agents of a workspace', async () => {
		respond(agentsResponse);

		const result = await Agents.list(ctx, { spaceId: 'space1' });

		expect(result.items[0]?.name).toBe('Support Agent');
		expect(lastCall()).toEqual({
			url: `${BASE}/listAgents`,
			method: 'POST',
			body: { spaceId: 'space1' },
		});
	});

	it("prompts an agent and returns the agent's reply", async () => {
		respond({ ok: true, summary: 'There are 3 open tickets.' });

		const result = await Agents.prompt(ctx, {
			spaceId: 'space1',
			agentId: 'agent1',
			prompt: 'How many tickets are open?',
		});

		expect(result.summary).toBe('There are 3 open tickets.');
		expect(lastCall()).toEqual({
			url: `${BASE}/promptAgent`,
			method: 'POST',
			body: {
				spaceId: 'space1',
				agentId: 'agent1',
				prompt: 'How many tickets are open?',
			},
		});
	});
});

describe('webhooks', () => {
	it('registers a webhook and returns the signing secret', async () => {
		respond({ ok: true, webhook: webhookRegistration, secret: 'whsec_1' });

		const result = await Webhooks.create(ctx, {
			targetUrl: 'https://hooks.example.com/taskade',
			events: ['task.due'],
		});

		expect(result.secret).toBe('whsec_1');
		expect(result.webhook.events).toEqual(['task.due']);
		expect(lastCall()).toEqual({
			url: `${BASE}/webhooks`,
			method: 'POST',
			body: {
				targetUrl: 'https://hooks.example.com/taskade',
				events: ['task.due'],
			},
		});
	});

	it('refuses an http target and an unknown event', async () => {
		await expect(
			Webhooks.create(ctx, {
				targetUrl: 'http://hooks.example.com/taskade',
				events: ['task.due'],
			}),
		).rejects.toBeInstanceOf(ZodError);
		await expect(
			Webhooks.create(ctx, {
				targetUrl: 'https://hooks.example.com/taskade',
				// @ts-expect-error: not a Taskade event name
				events: ['task.completed'],
			}),
		).rejects.toBeInstanceOf(ZodError);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('lists registrations with GET', async () => {
		respond({ ok: true, items: [webhookRegistration] });

		const result = await Webhooks.list(ctx, {});

		expect(result.items).toHaveLength(1);
		expect(lastCall()).toEqual({
			url: `${BASE}/webhooks`,
			method: 'GET',
			body: undefined,
		});
	});

	it('deletes a registration by its URL-encoded target URL', async () => {
		respond({ ok: true, deleted: true });

		const result = await Webhooks.delete(ctx, {
			id: 'https://hooks.example.com/taskade',
		});

		expect(result.deleted).toBe(true);
		expect(lastCall().method).toBe('DELETE');
		expect(lastCall().url).toBe(
			`${BASE}/webhooks/https%3A%2F%2Fhooks.example.com%2Ftaskade`,
		);
	});
});

describe('replies', () => {
	it('refuses a reply that does not match the documented shape', async () => {
		respond({ ok: true, items: [{ name: 'no id' }] });

		await expect(Workspaces.list(ctx, {})).rejects.toBeInstanceOf(ZodError);
	});
});

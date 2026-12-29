import { createCorsair } from 'corsair/core';
import { processstreet } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [processstreet({ key })] }).processstreet
	.api;

it('workflows.list sends the documented GET request', async () => {
	const fixture = {
		workflows: [
			{
				id: 'aaaaaaaaaaaaaaaaaaaaaa',
				name: 'Intake',
				folderId: 'dddddddddddddddddddddd',
				status: 'Active',
			},
		],
		links: [],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.workflows.list({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.process.st/api/v1.1/workflows',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('workflows.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.workflows.list({})).rejects.toThrow(/response/);
});

it('workflows.get sends the documented GET request', async () => {
	const fixture = {
		data: {
			id: 'aaaaaaaaaaaaaaaaaaaaaa',
			name: 'Intake',
			folderId: 'dddddddddddddddddddddd',
			status: 'Active',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.workflows.get({ workflowId: 'aaaaaaaaaaaaaaaaaaaaaa' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.process.st/api/v1.1/workflows/aaaaaaaaaaaaaaaaaaaaaa',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('workflows.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.workflows.get({ workflowId: 'aaaaaaaaaaaaaaaaaaaaaa' }),
	).rejects.toThrow(/response/);
});

it('workflows.listTasks sends the documented GET request', async () => {
	const fixture = {
		tasks: [
			{ id: 'cccccccccccccccccccccc', workflowId: 'aaaaaaaaaaaaaaaaaaaaaa' },
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.workflows.listTasks({
			workflowId: 'aaaaaaaaaaaaaaaaaaaaaa',
			_: 'page+/=',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.process.st/api/v1.1/workflows/aaaaaaaaaaaaaaaaaaaaaa/tasks',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({ _: 'page+/=' });
	expect(init?.body).toBeUndefined();
});
it('workflows.listTasks rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.workflows.listTasks({
			workflowId: 'aaaaaaaaaaaaaaaaaaaaaa',
			_: 'page+/=',
		}),
	).rejects.toThrow(/response/);
});

it('folders.list sends the documented GET request', async () => {
	const fixture = {
		data: [
			{ id: 'dddddddddddddddddddddd', name: 'Reports', folderType: 'Standard' },
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.folders.list({ name: 'Reports' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.process.st/api/v1.1/folders',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({ name: 'Reports' });
	expect(init?.body).toBeUndefined();
});
it('folders.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.folders.list({ name: 'Reports' })).rejects.toThrow(
		/response/,
	);
});

it('runs.list sends the documented GET request', async () => {
	const fixture = {
		data: [
			{
				id: 'bbbbbbbbbbbbbbbbbbbbbb',
				workflowId: 'aaaaaaaaaaaaaaaaaaaaaa',
				status: 'Active',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.runs.list({
			workflowId: 'aaaaaaaaaaaaaaaaaaaaaa',
			status: 'Active',
			_: 'page+2',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.process.st/api/v1.1/workflow-runs/list',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		workflowId: 'aaaaaaaaaaaaaaaaaaaaaa',
		status: 'Active',
		_: 'page+2',
	});
	expect(init?.body).toBeUndefined();
});
it('runs.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.runs.list({
			workflowId: 'aaaaaaaaaaaaaaaaaaaaaa',
			status: 'Active',
			_: 'page+2',
		}),
	).rejects.toThrow(/response/);
});

it('runs.get sends the documented GET request', async () => {
	const fixture = {
		id: 'bbbbbbbbbbbbbbbbbbbbbb',
		workflowId: 'aaaaaaaaaaaaaaaaaaaaaa',
		status: 'Active',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.runs.get({ workflowRunId: 'bbbbbbbbbbbbbbbbbbbbbb' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.process.st/api/v1.1/workflow-runs/bbbbbbbbbbbbbbbbbbbbbb',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('runs.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.runs.get({ workflowRunId: 'bbbbbbbbbbbbbbbbbbbbbb' }),
	).rejects.toThrow(/response/);
});

it('runs.listAssignees sends the documented GET request', async () => {
	const fixture = { assignees: [{ id: 'dddddddddddddddddddddd' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.runs.listAssignees({
			workflowRunId: 'bbbbbbbbbbbbbbbbbbbbbb',
			_: 'next',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.process.st/api/v1.1/workflow-runs/bbbbbbbbbbbbbbbbbbbbbb/assignees',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({ _: 'next' });
	expect(init?.body).toBeUndefined();
});
it('runs.listAssignees rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.runs.listAssignees({
			workflowRunId: 'bbbbbbbbbbbbbbbbbbbbbb',
			_: 'next',
		}),
	).rejects.toThrow(/response/);
});

it('runs.listApprovals sends the documented GET request', async () => {
	const fixture = {
		approvals: [
			{
				id: 'dddddddddddddddddddddd',
				workflowRunId: 'bbbbbbbbbbbbbbbbbbbbbb',
				approvalTaskId: 'cccccccccccccccccccccc',
				subjectTaskId: 'aaaaaaaaaaaaaaaaaaaaaa',
				status: 'Pending',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.runs.listApprovals({
			workflowRunId: 'bbbbbbbbbbbbbbbbbbbbbb',
			_: 'next',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.process.st/api/v1.1/workflow-runs/bbbbbbbbbbbbbbbbbbbbbb/approvals',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({ _: 'next' });
	expect(init?.body).toBeUndefined();
});
it('runs.listApprovals rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.runs.listApprovals({
			workflowRunId: 'bbbbbbbbbbbbbbbbbbbbbb',
			_: 'next',
		}),
	).rejects.toThrow(/response/);
});

it('tasks.list sends the documented GET request', async () => {
	const fixture = {
		tasks: [
			{
				id: 'cccccccccccccccccccccc',
				workflowRunId: 'bbbbbbbbbbbbbbbbbbbbbb',
				name: 'Check documents',
				status: 'NotCompleted',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.tasks.list({
			workflowRunId: 'bbbbbbbbbbbbbbbbbbbbbb',
			_: 'next',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.process.st/api/v1.1/workflow-runs/bbbbbbbbbbbbbbbbbbbbbb/tasks',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({ _: 'next' });
	expect(init?.body).toBeUndefined();
});
it('tasks.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.tasks.list({ workflowRunId: 'bbbbbbbbbbbbbbbbbbbbbb', _: 'next' }),
	).rejects.toThrow(/response/);
});

it('tasks.get sends the documented GET request', async () => {
	const fixture = {
		id: 'cccccccccccccccccccccc',
		workflowRunId: 'bbbbbbbbbbbbbbbbbbbbbb',
		name: 'Check documents',
		status: 'NotCompleted',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.tasks.get({
			workflowRunId: 'bbbbbbbbbbbbbbbbbbbbbb',
			taskId: 'cccccccccccccccccccccc',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.process.st/api/v1.1/workflow-runs/bbbbbbbbbbbbbbbbbbbbbb/tasks/cccccccccccccccccccccc',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('tasks.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.tasks.get({
			workflowRunId: 'bbbbbbbbbbbbbbbbbbbbbb',
			taskId: 'cccccccccccccccccccccc',
		}),
	).rejects.toThrow(/response/);
});

it('comments.list sends the documented GET request', async () => {
	const fixture = {
		data: [
			{
				id: 'dddddddddddddddddddddd',
				taskId: 'cccccccccccccccccccccc',
				workflowRunId: 'bbbbbbbbbbbbbbbbbbbbbb',
				text: 'Checked',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.comments.list({
			workflowRunId: 'bbbbbbbbbbbbbbbbbbbbbb',
			taskId: 'cccccccccccccccccccccc',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.process.st/api/v1.1/comments',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		workflowRunId: 'bbbbbbbbbbbbbbbbbbbbbb',
		taskId: 'cccccccccccccccccccccc',
	});
	expect(init?.body).toBeUndefined();
});
it('comments.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.comments.list({
			workflowRunId: 'bbbbbbbbbbbbbbbbbbbbbb',
			taskId: 'cccccccccccccccccccccc',
		}),
	).rejects.toThrow(/response/);
});

import { createCorsair } from 'corsair/core';
import { opik } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [opik({ key, workspace: 'demo' })] }).opik
	.api;

it('projects.list sends the documented GET request', async () => {
	const fixture = {
		content: [
			{ name: 'Evaluation', id: '12345678-1234-4123-8123-123456789012' },
		],
		page: 1,
		size: 1,
		total: 1,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.projects.list({ page: 1, size: 10 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://www.comet.com/opik/api/v1/private/projects',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Comet-Workspace')).toBe('demo');

	expect(Object.fromEntries(url.searchParams)).toEqual({
		page: '1',
		size: '10',
	});
	expect(init?.body).toBeUndefined();
});
it('projects.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.projects.list({ page: 1, size: 10 })).rejects.toThrow(
		/response/,
	);
});

it('projects.get sends the documented GET request', async () => {
	const fixture = {
		name: 'Evaluation',
		id: '12345678-1234-4123-8123-123456789012',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.projects.get({ id: '12345678-1234-4123-8123-123456789012' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://www.comet.com/opik/api/v1/private/projects/12345678-1234-4123-8123-123456789012',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Comet-Workspace')).toBe('demo');

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('projects.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.projects.get({ id: '12345678-1234-4123-8123-123456789012' }),
	).rejects.toThrow(/response/);
});

it('traces.list sends the documented GET request', async () => {
	const fixture = {
		content: [
			{
				name: 'Request',
				start_time: '2026-01-01T00:00:00Z',
				id: '12345678-1234-4123-8123-123456789012',
			},
		],
		page: 1,
		size: 1,
		total: 1,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.traces.list({
			page: 1,
			size: 10,
			project_id: '12345678-1234-4123-8123-123456789012',
			strip_attachments: true,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://www.comet.com/opik/api/v1/private/traces',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Comet-Workspace')).toBe('demo');

	expect(Object.fromEntries(url.searchParams)).toEqual({
		page: '1',
		size: '10',
		project_id: '12345678-1234-4123-8123-123456789012',
		strip_attachments: 'true',
	});
	expect(init?.body).toBeUndefined();
});
it('traces.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.traces.list({
			page: 1,
			size: 10,
			project_id: '12345678-1234-4123-8123-123456789012',
			strip_attachments: true,
		}),
	).rejects.toThrow(/response/);
});

it('traces.get sends the documented GET request', async () => {
	const fixture = {
		name: 'Request',
		start_time: '2026-01-01T00:00:00Z',
		id: '12345678-1234-4123-8123-123456789012',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.traces.get({ id: '12345678-1234-4123-8123-123456789012' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://www.comet.com/opik/api/v1/private/traces/12345678-1234-4123-8123-123456789012',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Comet-Workspace')).toBe('demo');

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('traces.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.traces.get({ id: '12345678-1234-4123-8123-123456789012' }),
	).rejects.toThrow(/response/);
});

it('spans.list sends the documented GET request', async () => {
	const fixture = {
		content: [
			{
				trace_id: '12345678-1234-4123-8123-123456789012',
				start_time: '2026-01-01T00:00:00Z',
				id: '12345678-1234-4123-8123-123456789012',
			},
		],
		page: 1,
		size: 1,
		total: 1,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.spans.list({
			page: 1,
			size: 10,
			trace_id: '12345678-1234-4123-8123-123456789012',
			project_id: '12345678-1234-4123-8123-123456789012',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://www.comet.com/opik/api/v1/private/spans',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Comet-Workspace')).toBe('demo');

	expect(Object.fromEntries(url.searchParams)).toEqual({
		page: '1',
		size: '10',
		trace_id: '12345678-1234-4123-8123-123456789012',
		project_id: '12345678-1234-4123-8123-123456789012',
	});
	expect(init?.body).toBeUndefined();
});
it('spans.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.spans.list({
			page: 1,
			size: 10,
			trace_id: '12345678-1234-4123-8123-123456789012',
			project_id: '12345678-1234-4123-8123-123456789012',
		}),
	).rejects.toThrow(/response/);
});

it('spans.get sends the documented GET request', async () => {
	const fixture = {
		trace_id: '12345678-1234-4123-8123-123456789012',
		start_time: '2026-01-01T00:00:00Z',
		id: '12345678-1234-4123-8123-123456789012',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.spans.get({ id: '12345678-1234-4123-8123-123456789012' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://www.comet.com/opik/api/v1/private/spans/12345678-1234-4123-8123-123456789012',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Comet-Workspace')).toBe('demo');

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('spans.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.spans.get({ id: '12345678-1234-4123-8123-123456789012' }),
	).rejects.toThrow(/response/);
});

it('datasets.list sends the documented GET request', async () => {
	const fixture = {
		content: [{ name: 'Example', id: '12345678-1234-4123-8123-123456789012' }],
		page: 1,
		size: 1,
		total: 1,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.datasets.list({
			page: 1,
			size: 10,
			project_id: '12345678-1234-4123-8123-123456789012',
			with_experiments_only: true,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://www.comet.com/opik/api/v1/private/datasets',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Comet-Workspace')).toBe('demo');

	expect(Object.fromEntries(url.searchParams)).toEqual({
		page: '1',
		size: '10',
		project_id: '12345678-1234-4123-8123-123456789012',
		with_experiments_only: 'true',
	});
	expect(init?.body).toBeUndefined();
});
it('datasets.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.datasets.list({
			page: 1,
			size: 10,
			project_id: '12345678-1234-4123-8123-123456789012',
			with_experiments_only: true,
		}),
	).rejects.toThrow(/response/);
});

it('datasets.get sends the documented GET request', async () => {
	const fixture = {
		name: 'Example',
		id: '12345678-1234-4123-8123-123456789012',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.datasets.get({ id: '12345678-1234-4123-8123-123456789012' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://www.comet.com/opik/api/v1/private/datasets/12345678-1234-4123-8123-123456789012',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Comet-Workspace')).toBe('demo');

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('datasets.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.datasets.get({ id: '12345678-1234-4123-8123-123456789012' }),
	).rejects.toThrow(/response/);
});

it('experiments.list sends the documented GET request', async () => {
	const fixture = {
		content: [
			{
				name: 'Run',
				dataset_name: 'Example',
				id: '12345678-1234-4123-8123-123456789012',
			},
		],
		page: 1,
		size: 1,
		total: 1,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.experiments.list({
			page: 1,
			size: 10,
			datasetId: '12345678-1234-4123-8123-123456789012',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://www.comet.com/opik/api/v1/private/experiments',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Comet-Workspace')).toBe('demo');

	expect(Object.fromEntries(url.searchParams)).toEqual({
		page: '1',
		size: '10',
		datasetId: '12345678-1234-4123-8123-123456789012',
	});
	expect(init?.body).toBeUndefined();
});
it('experiments.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.experiments.list({
			page: 1,
			size: 10,
			datasetId: '12345678-1234-4123-8123-123456789012',
		}),
	).rejects.toThrow(/response/);
});

it('experiments.get sends the documented GET request', async () => {
	const fixture = {
		name: 'Run',
		dataset_name: 'Example',
		id: '12345678-1234-4123-8123-123456789012',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.experiments.get({ id: '12345678-1234-4123-8123-123456789012' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://www.comet.com/opik/api/v1/private/experiments/12345678-1234-4123-8123-123456789012',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Comet-Workspace')).toBe('demo');

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('experiments.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.experiments.get({ id: '12345678-1234-4123-8123-123456789012' }),
	).rejects.toThrow(/response/);
});

it('prompts.list sends the documented GET request', async () => {
	const fixture = {
		content: [{ name: 'sample', id: '12345678-1234-4123-8123-123456789012' }],
		page: 1,
		size: 1,
		total: 1,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.prompts.list({ page: 1, size: 10, name: 'sample' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://www.comet.com/opik/api/v1/private/prompts',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Comet-Workspace')).toBe('demo');

	expect(Object.fromEntries(url.searchParams)).toEqual({
		page: '1',
		size: '10',
		name: 'sample',
	});
	expect(init?.body).toBeUndefined();
});
it('prompts.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.prompts.list({ page: 1, size: 10, name: 'sample' }),
	).rejects.toThrow(/response/);
});

it('prompts.get sends the documented GET request', async () => {
	const fixture = {
		name: 'sample',
		id: '12345678-1234-4123-8123-123456789012',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.prompts.get({ id: '12345678-1234-4123-8123-123456789012' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://www.comet.com/opik/api/v1/private/prompts/12345678-1234-4123-8123-123456789012',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Comet-Workspace')).toBe('demo');

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('prompts.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.prompts.get({ id: '12345678-1234-4123-8123-123456789012' }),
	).rejects.toThrow(/response/);
});

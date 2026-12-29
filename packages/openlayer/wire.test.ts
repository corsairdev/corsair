import { createCorsair } from 'corsair/core';
import { openlayer } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [openlayer({ key })] }).openlayer.api;

it('projects.list sends the documented GET request', async () => {
	const fixture = {
		items: [
			{
				id: '12345678-1234-4123-8123-123456789012',
				workspaceId: '12345678-1234-4123-8123-123456789012',
				name: 'Demo',
				taskType: 'llm-base',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.projects.list({ page: 1, perPage: 10 })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.openlayer.com/v1/projects',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		page: '1',
		perPage: '10',
	});
	expect(init?.body).toBeUndefined();
});
it('projects.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.projects.list({ page: 1, perPage: 10 })).rejects.toThrow(
		/response/,
	);
});

it('versions.list sends the documented GET request', async () => {
	const fixture = {
		items: [
			{
				id: '12345678-1234-4123-8123-123456789012',
				projectId: '12345678-1234-4123-8123-123456789012',
				status: 'completed',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.versions.list({
			page: 1,
			perPage: 10,
			projectId: '12345678-1234-4123-8123-123456789012',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.openlayer.com/v1/projects/12345678-1234-4123-8123-123456789012/versions',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		page: '1',
		perPage: '10',
	});
	expect(init?.body).toBeUndefined();
});
it('versions.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.versions.list({
			page: 1,
			perPage: 10,
			projectId: '12345678-1234-4123-8123-123456789012',
		}),
	).rejects.toThrow(/response/);
});

it('versions.get sends the documented GET request', async () => {
	const fixture = {
		id: '12345678-1234-4123-8123-123456789012',
		projectId: '12345678-1234-4123-8123-123456789012',
		status: 'completed',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.versions.get({
			projectVersionId: '12345678-1234-4123-8123-123456789012',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.openlayer.com/v1/versions/12345678-1234-4123-8123-123456789012',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('versions.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.versions.get({
			projectVersionId: '12345678-1234-4123-8123-123456789012',
		}),
	).rejects.toThrow(/response/);
});

it('pipelines.list sends the documented GET request', async () => {
	const fixture = {
		items: [
			{
				id: '12345678-1234-4123-8123-123456789012',
				name: 'Demo',
				projectId: '12345678-1234-4123-8123-123456789012',
				status: 'active',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.pipelines.list({
			page: 1,
			perPage: 10,
			projectId: '12345678-1234-4123-8123-123456789012',
			name: 'Demo',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.openlayer.com/v1/projects/12345678-1234-4123-8123-123456789012/inference-pipelines',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		page: '1',
		perPage: '10',
		name: 'Demo',
	});
	expect(init?.body).toBeUndefined();
});
it('pipelines.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.pipelines.list({
			page: 1,
			perPage: 10,
			projectId: '12345678-1234-4123-8123-123456789012',
			name: 'Demo',
		}),
	).rejects.toThrow(/response/);
});

it('pipelines.get sends the documented GET request', async () => {
	const fixture = {
		id: '12345678-1234-4123-8123-123456789012',
		name: 'Demo',
		projectId: '12345678-1234-4123-8123-123456789012',
		status: 'active',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.pipelines.get({
			inferencePipelineId: '12345678-1234-4123-8123-123456789012',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.openlayer.com/v1/inference-pipelines/12345678-1234-4123-8123-123456789012',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('pipelines.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.pipelines.get({
			inferencePipelineId: '12345678-1234-4123-8123-123456789012',
		}),
	).rejects.toThrow(/response/);
});

it('tests.list sends the documented GET request', async () => {
	const fixture = {
		items: [
			{
				id: '12345678-1234-4123-8123-123456789012',
				name: 'Completeness',
				type: 'integrity',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.tests.list({
			page: 1,
			perPage: 10,
			projectId: '12345678-1234-4123-8123-123456789012',
			type: 'integrity',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.openlayer.com/v1/projects/12345678-1234-4123-8123-123456789012/tests',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		page: '1',
		perPage: '10',
		type: 'integrity',
	});
	expect(init?.body).toBeUndefined();
});
it('tests.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.tests.list({
			page: 1,
			perPage: 10,
			projectId: '12345678-1234-4123-8123-123456789012',
			type: 'integrity',
		}),
	).rejects.toThrow(/response/);
});

it('versions.results sends the documented GET request', async () => {
	const fixture = {
		items: [
			{
				id: '12345678-1234-4123-8123-123456789012',
				projectVersionId: '12345678-1234-4123-8123-123456789012',
				status: 'failing',
				inferencePipelineId: null,
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.versions.results({
			page: 1,
			perPage: 10,
			projectVersionId: '12345678-1234-4123-8123-123456789012',
			status: 'failing',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.openlayer.com/v1/versions/12345678-1234-4123-8123-123456789012/results',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		page: '1',
		perPage: '10',
		status: 'failing',
	});
	expect(init?.body).toBeUndefined();
});
it('versions.results rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.versions.results({
			page: 1,
			perPage: 10,
			projectVersionId: '12345678-1234-4123-8123-123456789012',
			status: 'failing',
		}),
	).rejects.toThrow(/response/);
});

it('pipelines.results sends the documented GET request', async () => {
	const fixture = {
		items: [
			{
				id: '12345678-1234-4123-8123-123456789012',
				inferencePipelineId: '12345678-1234-4123-8123-123456789012',
				status: 'passing',
				projectVersionId: null,
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.pipelines.results({
			page: 1,
			perPage: 10,
			inferencePipelineId: '12345678-1234-4123-8123-123456789012',
			status: 'passing',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.openlayer.com/v1/inference-pipelines/12345678-1234-4123-8123-123456789012/results',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		page: '1',
		perPage: '10',
		status: 'passing',
	});
	expect(init?.body).toBeUndefined();
});
it('pipelines.results rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.pipelines.results({
			page: 1,
			perPage: 10,
			inferencePipelineId: '12345678-1234-4123-8123-123456789012',
			status: 'passing',
		}),
	).rejects.toThrow(/response/);
});

it('tests.results sends the documented GET request', async () => {
	const fixture = {
		items: [{ id: '12345678-1234-4123-8123-123456789012', status: 'passing' }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.tests.results({
			page: 1,
			perPage: 10,
			testId: '12345678-1234-4123-8123-123456789012',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.openlayer.com/v1/tests/12345678-1234-4123-8123-123456789012/results',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		page: '1',
		perPage: '10',
	});
	expect(init?.body).toBeUndefined();
});
it('tests.results rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.tests.results({
			page: 1,
			perPage: 10,
			testId: '12345678-1234-4123-8123-123456789012',
		}),
	).rejects.toThrow(/response/);
});

it('workspaces.get sends the documented GET request', async () => {
	const fixture = {
		id: '12345678-1234-4123-8123-123456789012',
		name: 'Demo',
		slug: 'demo',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.workspaces.get({
			workspaceId: '12345678-1234-4123-8123-123456789012',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.openlayer.com/v1/workspaces/12345678-1234-4123-8123-123456789012',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('workspaces.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.workspaces.get({ workspaceId: '12345678-1234-4123-8123-123456789012' }),
	).rejects.toThrow(/response/);
});
